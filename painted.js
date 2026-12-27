(()=>{globalThis.__PAINTED__=!0;var Gd=0,Qh=1,Vd=2;var cr=1,Wd=2,na=3,Oi=0,hn=1,Ct=2,lr=0,ia=1,oi=2,eu=3,tu=4,qd=5;var hr=100,Xd=101,jd=102,Kd=103,Yd=104,Jd=200,$d=201,Zd=202,Qd=203,nu=204,iu=205,ep=206,tp=207,np=208,ip=209,sp=210,rp=211,ap=212,op=213,cp=214,ac=0,oc=1,cc=2,kr=3,lc=4,hc=5,uc=6,fc=7,Oc=0,lp=1,hp=2,zi=0,su=1,ru=2,au=3,so=4,ou=5,cu=6,lu=7,zh="attached",up="detached",hu=300,ur=301,sa=302,zc=303,kc=304,Yn=1e3,si=1001,Br=1002,Vt=1003,Bc=1004;var fr=1005;var wt=1006,ra=1007;var Hn=1008;var qn=1009,uu=1010,fu=1011,aa=1012,Hc=1013,_i=1014,Qn=1015,ei=1016,Gc=1017,Vc=1018,dr=1020,du=35902,pu=35899,mu=1021,gu=1022,ci=1023,es=1026,ds=1027,Wc=1028,qc=1029,Fs=1030,Xc=1031;var jc=1033,ro=33776,ao=33777,oo=33778,co=33779,Kc=35840,Yc=35841,Jc=35842,$c=35843,Zc=36196,Qc=37492,el=37496,tl=37488,nl=37489,lo=37490,il=37491,sl=37808,rl=37809,al=37810,ol=37811,cl=37812,ll=37813,hl=37814,ul=37815,fl=37816,dl=37817,pl=37818,ml=37819,gl=37820,xl=37821,vl=36492,bl=36494,yl=36495,_l=36283,Ml=36284,ho=36285,Sl=36286;var Js=2300,$s=2301,sc=2302,kh=2303,Bh=2400,Hh=2401,Gh=2402,fp=2500;var xu=0,uo=1,oa=2,dp=3200;var fo=0,pp=1,ps="",kt="srgb",Un="srgb-linear",Ia="linear",St="srgb";var rc=7680;var mp=519,gp=512,xp=513,vp=514,vu=515,bp=516,yp=517,bu=518,yu=519,_u=35044,Us=35048;var Mu="300 es",ri=2e3,Hr=2001;function e0(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function t0(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function Gr(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function _p(){let s=Gr("canvas");return s.style.display="block",s}var Jf={},Vr=null;function La(...s){let e="THREE."+s.shift();Vr?Vr("log",e,...s):console.log(e,...s)}function Mp(s){let e=s[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=s[1];t&&t.isStackTrace?s[0]+=" "+t.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function ke(...s){s=Mp(s);let e="THREE."+s.shift();if(Vr)Vr("warn",e,...s);else{let t=s[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...s)}}function Ke(...s){s=Mp(s);let e="THREE."+s.shift();if(Vr)Vr("error",e,...s);else{let t=s[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...s)}}function Ys(...s){let e=s.join(" ");e in Jf||(Jf[e]=!0,ke(...s))}function Sp(s,e,t){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var wp={[ac]:ac,[cc]:uc,[lc]:lc,[kr]:hc,[oc]:oc,[uc]:cc,[fc]:fc,[hc]:kr},Ii=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let i=n[e];if(i!==void 0){let r=i.indexOf(t);r!==-1&&i.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let r=0,a=i.length;r<a;r++)i[r].call(this,e);e.target=null}}},Rn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],$f=1234567,Aa=Math.PI/180,Zs=180/Math.PI;function Mi(){let s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Rn[s&255]+Rn[s>>8&255]+Rn[s>>16&255]+Rn[s>>24&255]+"-"+Rn[e&255]+Rn[e>>8&255]+"-"+Rn[e>>16&15|64]+Rn[e>>24&255]+"-"+Rn[t&63|128]+Rn[t>>8&255]+"-"+Rn[t>>16&255]+Rn[t>>24&255]+Rn[n&255]+Rn[n>>8&255]+Rn[n>>16&255]+Rn[n>>24&255]).toLowerCase()}function st(s,e,t){return Math.max(e,Math.min(t,s))}function Su(s,e){return(s%e+e)%e}function n0(s,e,t,n,i){return n+(s-e)*(i-n)/(t-e)}function i0(s,e,t){return s!==e?(t-s)/(e-s):0}function Ra(s,e,t){return(1-t)*s+t*e}function s0(s,e,t,n){return Ra(s,e,1-Math.exp(-t*n))}function r0(s,e=1){return e-Math.abs(Su(s,e*2)-e)}function a0(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*(3-2*s))}function o0(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*s*(s*(s*6-15)+10))}function c0(s,e){return s+Math.floor(Math.random()*(e-s+1))}function l0(s,e){return s+Math.random()*(e-s)}function h0(s){return s*(.5-Math.random())}function u0(s){s!==void 0&&($f=s);let e=$f+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function f0(s){return s*Aa}function d0(s){return s*Zs}function p0(s){return s>0&&Number.isInteger(s)&&2**Math.round(Math.log2(s))===s}function m0(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function wu(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function g0(s,e,t,n,i){let r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+n)/2),u=a((e+n)/2),h=r((e-n)/2),f=a((e-n)/2),d=r((n-e)/2),p=a((n-e)/2);switch(i){case"XYX":s.set(o*u,l*h,l*f,o*c);break;case"YZY":s.set(l*f,o*u,l*h,o*c);break;case"ZXZ":s.set(l*h,l*f,o*u,o*c);break;case"XZX":s.set(o*u,l*p,l*d,o*c);break;case"YXY":s.set(l*d,o*u,l*p,o*c);break;case"ZYZ":s.set(l*p,l*d,o*u,o*c);break;default:ke("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function wl(s){switch(s.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Eu(s,e){if(e.constructor===Float32Array)return s;let t=wl(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(s/t,-1)}function Tu(s,e){if(e.constructor===Float32Array)return s;let t=wl(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(s*t)}var El={DEG2RAD:Aa,RAD2DEG:Zs,generateUUID:Mi,clamp:st,euclideanModulo:Su,mapLinear:n0,inverseLerp:i0,lerp:Ra,damp:s0,pingpong:r0,smoothstep:a0,smootherstep:o0,randInt:c0,randFloat:l0,randFloatSpread:h0,seededRandom:u0,degToRad:f0,radToDeg:d0,isPowerOfTwo:p0,ceilPowerOfTwo:m0,floorPowerOfTwo:wu,setQuaternionFromProperEuler:g0,normalize:Tu,denormalize:Eu},Lu=class Lu{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=st(this.x,e.x,t.x),this.y=st(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=st(this.x,e,t),this.y=st(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(st(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(st(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*i+e.x,this.y=r*i+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Lu.prototype.isVector2=!0;var ae=Lu,ut=class{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,r,a,o){let l=n[i+0],c=n[i+1],u=n[i+2],h=n[i+3],f=r[a+0],d=r[a+1],p=r[a+2],x=r[a+3];if(h!==x||l!==f||c!==d||u!==p){let m=l*f+c*d+u*p+h*x;m<0&&(f=-f,d=-d,p=-p,x=-x,m=-m);let g=1-o;if(m<.9995){let b=Math.acos(m),_=Math.sin(b);g=Math.sin(g*b)/_,o=Math.sin(o*b)/_,l=l*g+f*o,c=c*g+d*o,u=u*g+p*o,h=h*g+x*o}else{l=l*g+f*o,c=c*g+d*o,u=u*g+p*o,h=h*g+x*o;let b=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=b,c*=b,u*=b,h*=b}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,i,r,a){let o=n[i],l=n[i+1],c=n[i+2],u=n[i+3],h=r[a],f=r[a+1],d=r[a+2],p=r[a+3];return e[t]=o*p+u*h+l*d-c*f,e[t+1]=l*p+u*f+c*h-o*d,e[t+2]=c*p+u*d+o*f-l*h,e[t+3]=u*p-o*h-l*f-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,i=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),u=o(i/2),h=o(r/2),f=l(n/2),d=l(i/2),p=l(r/2);switch(a){case"XYZ":this._x=f*u*h+c*d*p,this._y=c*d*h-f*u*p,this._z=c*u*p+f*d*h,this._w=c*u*h-f*d*p;break;case"YXZ":this._x=f*u*h+c*d*p,this._y=c*d*h-f*u*p,this._z=c*u*p-f*d*h,this._w=c*u*h+f*d*p;break;case"ZXY":this._x=f*u*h-c*d*p,this._y=c*d*h+f*u*p,this._z=c*u*p+f*d*h,this._w=c*u*h-f*d*p;break;case"ZYX":this._x=f*u*h-c*d*p,this._y=c*d*h+f*u*p,this._z=c*u*p-f*d*h,this._w=c*u*h+f*d*p;break;case"YZX":this._x=f*u*h+c*d*p,this._y=c*d*h+f*u*p,this._z=c*u*p-f*d*h,this._w=c*u*h-f*d*p;break;case"XZY":this._x=f*u*h-c*d*p,this._y=c*d*h-f*u*p,this._z=c*u*p+f*d*h,this._w=c*u*h+f*d*p;break;default:ke("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],u=t[6],h=t[10],f=n+o+h;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(u-l)*d,this._y=(r-c)*d,this._z=(a-i)*d}else if(n>o&&n>h){let d=2*Math.sqrt(1+n-o-h);this._w=(u-l)/d,this._x=.25*d,this._y=(i+a)/d,this._z=(r+c)/d}else if(o>h){let d=2*Math.sqrt(1+o-n-h);this._w=(r-c)/d,this._x=(i+a)/d,this._y=.25*d,this._z=(l+u)/d}else{let d=2*Math.sqrt(1+h-n-o);this._w=(a-i)/d,this._x=(r+c)/d,this._y=(l+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(st(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,i=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,u=t._w;return this._x=n*u+a*o+i*c-r*l,this._y=i*u+a*l+r*o-n*c,this._z=r*u+a*c+n*l-i*o,this._w=a*u-n*o-i*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,i=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,i=-i,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),u=Math.sin(c);l=Math.sin(l*c)/u,t=Math.sin(t*c)/u,this._x=this._x*l+n*t,this._y=this._y*l+i*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+i*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Du=class Du{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Zf.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Zf.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*i,this.y=r[1]*t+r[4]*n+r[7]*i,this.z=r[2]*t+r[5]*n+r[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*i+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*i+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*i+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*i-o*n),u=2*(o*t-r*i),h=2*(r*n-a*t);return this.x=t+l*c+a*h-o*u,this.y=n+l*u+o*c-r*h,this.z=i+l*h+r*u-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i,this.y=r[1]*t+r[5]*n+r[9]*i,this.z=r[2]*t+r[6]*n+r[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=st(this.x,e.x,t.x),this.y=st(this.y,e.y,t.y),this.z=st(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=st(this.x,e,t),this.y=st(this.y,e,t),this.z=st(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(st(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,i=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=i*l-r*o,this.y=r*a-n*l,this.z=n*o-i*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return uh.copy(this).projectOnVector(e),this.sub(uh)}reflect(e){return this.sub(uh.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(st(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Du.prototype.isVector3=!0;var R=Du,uh=new R,Zf=new ut,Nu=class Nu{constructor(e,t,n,i,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,a,o,l,c)}set(e,t,n,i,r,a,o,l,c){let u=this.elements;return u[0]=e,u[1]=i,u[2]=o,u[3]=t,u[4]=r,u[5]=l,u[6]=n,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],u=n[4],h=n[7],f=n[2],d=n[5],p=n[8],x=i[0],m=i[3],g=i[6],b=i[1],_=i[4],y=i[7],M=i[2],w=i[5],v=i[8];return r[0]=a*x+o*b+l*M,r[3]=a*m+o*_+l*w,r[6]=a*g+o*y+l*v,r[1]=c*x+u*b+h*M,r[4]=c*m+u*_+h*w,r[7]=c*g+u*y+h*v,r[2]=f*x+d*b+p*M,r[5]=f*m+d*_+p*w,r[8]=f*g+d*y+p*v,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8];return t*a*u-t*o*c-n*r*u+n*o*l+i*r*c-i*a*l}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],h=u*a-o*c,f=o*l-u*r,d=c*r-a*l,p=t*h+n*f+i*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/p;return e[0]=h*x,e[1]=(i*c-u*n)*x,e[2]=(o*n-i*a)*x,e[3]=f*x,e[4]=(u*t-i*l)*x,e[5]=(i*r-o*t)*x,e[6]=d*x,e[7]=(n*l-c*t)*x,e[8]=(a*t-n*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-i*c,i*l,-i*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return Ys("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(fh.makeScale(e,t)),this}rotate(e){return Ys("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(fh.makeRotation(-e)),this}translate(e,t){return Ys("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(fh.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Nu.prototype.isMatrix3=!0;var Je=Nu,fh=new Je,Qf=new Je().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ed=new Je().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function x0(){let s={enabled:!0,workingColorSpace:Un,spaces:{},convert:function(i,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===St&&(i.r=Qi(i.r),i.g=Qi(i.g),i.b=Qi(i.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===St&&(i.r=zr(i.r),i.g=zr(i.g),i.b=zr(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===ps?Ia:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,a){return i.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[Un]:{primaries:e,whitePoint:n,transfer:Ia,toXYZ:Qf,fromXYZ:ed,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:kt},outputColorSpaceConfig:{drawingBufferColorSpace:kt}},[kt]:{primaries:e,whitePoint:n,transfer:St,toXYZ:Qf,fromXYZ:ed,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:kt}}}),s}var ot=x0();function Qi(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function zr(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var wr,dc=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{wr===void 0&&(wr=Gr("canvas")),wr.width=e.width,wr.height=e.height;let i=wr.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),n=wr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Gr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),r=i.data;for(let a=0;a<r.length;a++)r[a]=Qi(r[a]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Qi(t[n]/255)*255):t[n]=Qi(t[n]);return{data:t,width:e.width,height:e.height}}else return ke("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},v0=0,Wr=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:v0++}),this.uuid=Mi(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?r.push(dh(i[a].image)):r.push(dh(i[a]))}else r=dh(i);n.url=r}return t||(e.images[this.uuid]=n),n}};function dh(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?dc.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(ke("Texture: Unable to serialize Texture."),{})}var b0=0,ph=new R,ln=class s extends Ii{constructor(e=s.DEFAULT_IMAGE,t=s.DEFAULT_MAPPING,n=si,i=si,r=wt,a=Hn,o=ci,l=qn,c=s.DEFAULT_ANISOTROPY,u=ps){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:b0++}),this.uuid=Mi(),this.name="",this.source=new Wr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ae(0,0),this.repeat=new ae(1,1),this.center=new ae(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Je,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(ph).x}get height(){return this.source.getSize(ph).y}get depth(){return this.source.getSize(ph).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){ke(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){ke(`Texture.setValues(): property '${t}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==hu)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Yn:e.x=e.x-Math.floor(e.x);break;case si:e.x=e.x<0?0:1;break;case Br:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Yn:e.y=e.y-Math.floor(e.y);break;case si:e.y=e.y<0?0:1;break;case Br:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};ln.DEFAULT_IMAGE=null;ln.DEFAULT_MAPPING=hu;ln.DEFAULT_ANISOTROPY=1;var Fu=class Fu{constructor(e=0,t=0,n=0,i=1){this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*i+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*i+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*i+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*i+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,r,l=e.elements,c=l[0],u=l[4],h=l[8],f=l[1],d=l[5],p=l[9],x=l[2],m=l[6],g=l[10];if(Math.abs(u-f)<.01&&Math.abs(h-x)<.01&&Math.abs(p-m)<.01){if(Math.abs(u+f)<.1&&Math.abs(h+x)<.1&&Math.abs(p+m)<.1&&Math.abs(c+d+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let _=(c+1)/2,y=(d+1)/2,M=(g+1)/2,w=(u+f)/4,v=(h+x)/4,S=(p+m)/4;return _>y&&_>M?_<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(_),i=w/n,r=v/n):y>M?y<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(y),n=w/i,r=S/i):M<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(M),n=v/r,i=S/r),this.set(n,i,r,t),this}let b=Math.sqrt((m-p)*(m-p)+(h-x)*(h-x)+(f-u)*(f-u));return Math.abs(b)<.001&&(b=1),this.x=(m-p)/b,this.y=(h-x)/b,this.z=(f-u)/b,this.w=Math.acos((c+d+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=st(this.x,e.x,t.x),this.y=st(this.y,e.y,t.y),this.z=st(this.z,e.z,t.z),this.w=st(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=st(this.x,e,t),this.y=st(this.y,e,t),this.z=st(this.z,e,t),this.w=st(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(st(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Fu.prototype.isVector4=!0;var _t=Fu,pc=class extends Ii{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:wt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new _t(0,0,e,t),this.scissorTest=!1,this.viewport=new _t(0,0,e,t),this.textures=[];let i=n.count;for(let r=0;r<i;r++)this.textures[r]=new ln({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:wt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n,this.textures[i].isData3DTexture!==!0&&(this.textures[i].isArrayTexture=this.textures[i].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let i=Object.assign({},e.textures[t].image);this.textures[t].source=new Wr(i)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},On=class extends pc{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Da=class extends ln{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Vt,this.minFilter=Vt,this.wrapR=si,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var mc=class extends ln{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Vt,this.minFilter=Vt,this.wrapR=si,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Uc=class Uc{constructor(e,t,n,i,r,a,o,l,c,u,h,f,d,p,x,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,a,o,l,c,u,h,f,d,p,x,m)}set(e,t,n,i,r,a,o,l,c,u,h,f,d,p,x,m){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=i,g[1]=r,g[5]=a,g[9]=o,g[13]=l,g[2]=c,g[6]=u,g[10]=h,g[14]=f,g[3]=d,g[7]=p,g[11]=x,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Uc().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,i=1/Er.setFromMatrixColumn(e,0).length(),r=1/Er.setFromMatrixColumn(e,1).length(),a=1/Er.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,i=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(i),c=Math.sin(i),u=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){let f=a*u,d=a*h,p=o*u,x=o*h;t[0]=l*u,t[4]=-l*h,t[8]=c,t[1]=d+p*c,t[5]=f-x*c,t[9]=-o*l,t[2]=x-f*c,t[6]=p+d*c,t[10]=a*l}else if(e.order==="YXZ"){let f=l*u,d=l*h,p=c*u,x=c*h;t[0]=f+x*o,t[4]=p*o-d,t[8]=a*c,t[1]=a*h,t[5]=a*u,t[9]=-o,t[2]=d*o-p,t[6]=x+f*o,t[10]=a*l}else if(e.order==="ZXY"){let f=l*u,d=l*h,p=c*u,x=c*h;t[0]=f-x*o,t[4]=-a*h,t[8]=p+d*o,t[1]=d+p*o,t[5]=a*u,t[9]=x-f*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let f=a*u,d=a*h,p=o*u,x=o*h;t[0]=l*u,t[4]=p*c-d,t[8]=f*c+x,t[1]=l*h,t[5]=x*c+f,t[9]=d*c-p,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let f=a*l,d=a*c,p=o*l,x=o*c;t[0]=l*u,t[4]=x-f*h,t[8]=p*h+d,t[1]=h,t[5]=a*u,t[9]=-o*u,t[2]=-c*u,t[6]=d*h+p,t[10]=f-x*h}else if(e.order==="XZY"){let f=a*l,d=a*c,p=o*l,x=o*c;t[0]=l*u,t[4]=-h,t[8]=c*u,t[1]=f*h+x,t[5]=a*u,t[9]=d*h-p,t[2]=p*h-d,t[6]=o*u,t[10]=x*h+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(y0,e,_0)}lookAt(e,t,n){let i=this.elements;return jn.subVectors(e,t),jn.lengthSq()===0&&(jn.z=1),jn.normalize(),Ms.crossVectors(n,jn),Ms.lengthSq()===0&&(Math.abs(n.z)===1?jn.x+=1e-4:jn.z+=1e-4,jn.normalize(),Ms.crossVectors(n,jn)),Ms.normalize(),Io.crossVectors(jn,Ms),i[0]=Ms.x,i[4]=Io.x,i[8]=jn.x,i[1]=Ms.y,i[5]=Io.y,i[9]=jn.y,i[2]=Ms.z,i[6]=Io.z,i[10]=jn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],u=n[1],h=n[5],f=n[9],d=n[13],p=n[2],x=n[6],m=n[10],g=n[14],b=n[3],_=n[7],y=n[11],M=n[15],w=i[0],v=i[4],S=i[8],C=i[12],A=i[1],I=i[5],N=i[9],O=i[13],P=i[2],F=i[6],U=i[10],D=i[14],V=i[3],k=i[7],G=i[11],W=i[15];return r[0]=a*w+o*A+l*P+c*V,r[4]=a*v+o*I+l*F+c*k,r[8]=a*S+o*N+l*U+c*G,r[12]=a*C+o*O+l*D+c*W,r[1]=u*w+h*A+f*P+d*V,r[5]=u*v+h*I+f*F+d*k,r[9]=u*S+h*N+f*U+d*G,r[13]=u*C+h*O+f*D+d*W,r[2]=p*w+x*A+m*P+g*V,r[6]=p*v+x*I+m*F+g*k,r[10]=p*S+x*N+m*U+g*G,r[14]=p*C+x*O+m*D+g*W,r[3]=b*w+_*A+y*P+M*V,r[7]=b*v+_*I+y*F+M*k,r[11]=b*S+_*N+y*U+M*G,r[15]=b*C+_*O+y*D+M*W,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],u=e[2],h=e[6],f=e[10],d=e[14],p=e[3],x=e[7],m=e[11],g=e[15],b=l*d-c*f,_=o*d-c*h,y=o*f-l*h,M=a*d-c*u,w=a*f-l*u,v=a*h-o*u;return t*(x*b-m*_+g*y)-n*(p*b-m*M+g*w)+i*(p*_-x*M+g*v)-r*(p*y-x*w+m*v)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],i=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],u=e[10];return t*(a*u-o*c)-n*(r*u-o*l)+i*(r*c-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],h=e[9],f=e[10],d=e[11],p=e[12],x=e[13],m=e[14],g=e[15],b=t*o-n*a,_=t*l-i*a,y=t*c-r*a,M=n*l-i*o,w=n*c-r*o,v=i*c-r*l,S=u*x-h*p,C=u*m-f*p,A=u*g-d*p,I=h*m-f*x,N=h*g-d*x,O=f*g-d*m,P=b*O-_*N+y*I+M*A-w*C+v*S;if(P===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let F=1/P;return e[0]=(o*O-l*N+c*I)*F,e[1]=(i*N-n*O-r*I)*F,e[2]=(x*v-m*w+g*M)*F,e[3]=(f*w-h*v-d*M)*F,e[4]=(l*A-a*O-c*C)*F,e[5]=(t*O-i*A+r*C)*F,e[6]=(m*y-p*v-g*_)*F,e[7]=(u*v-f*y+d*_)*F,e[8]=(a*N-o*A+c*S)*F,e[9]=(n*A-t*N-r*S)*F,e[10]=(p*w-x*y+g*b)*F,e[11]=(h*y-u*w-d*b)*F,e[12]=(o*C-a*I-l*S)*F,e[13]=(t*I-n*C+i*S)*F,e[14]=(x*_-p*M-m*b)*F,e[15]=(u*M-h*_+f*b)*F,this}scale(e){let t=this.elements,n=e.x,i=e.y,r=e.z;return t[0]*=n,t[4]*=i,t[8]*=r,t[1]*=n,t[5]*=i,t[9]*=r,t[2]*=n,t[6]*=i,t[10]*=r,t[3]*=n,t[7]*=i,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,u=r*o;return this.set(c*a+n,c*o-i*l,c*l+i*o,0,c*o+i*l,u*o+n,u*l-i*a,0,c*l-i*o,u*l+i*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,r,a){return this.set(1,n,r,0,e,1,a,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,u=a+a,h=o+o,f=r*c,d=r*u,p=r*h,x=a*u,m=a*h,g=o*h,b=l*c,_=l*u,y=l*h,M=n.x,w=n.y,v=n.z;return i[0]=(1-(x+g))*M,i[1]=(d+y)*M,i[2]=(p-_)*M,i[3]=0,i[4]=(d-y)*w,i[5]=(1-(f+g))*w,i[6]=(m+b)*w,i[7]=0,i[8]=(p+_)*v,i[9]=(m-b)*v,i[10]=(1-(f+x))*v,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements;e.x=i[12],e.y=i[13],e.z=i[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=Er.set(i[0],i[1],i[2]).length(),o=Er.set(i[4],i[5],i[6]).length(),l=Er.set(i[8],i[9],i[10]).length();r<0&&(a=-a),gi.copy(this);let c=1/a,u=1/o,h=1/l;return gi.elements[0]*=c,gi.elements[1]*=c,gi.elements[2]*=c,gi.elements[4]*=u,gi.elements[5]*=u,gi.elements[6]*=u,gi.elements[8]*=h,gi.elements[9]*=h,gi.elements[10]*=h,t.setFromRotationMatrix(gi),n.x=a,n.y=o,n.z=l,this}makePerspective(e,t,n,i,r,a,o=ri,l=!1){let c=this.elements,u=2*r/(t-e),h=2*r/(n-i),f=(t+e)/(t-e),d=(n+i)/(n-i),p,x;if(l)p=r/(a-r),x=a*r/(a-r);else if(o===ri)p=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===Hr)p=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=h,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,i,r,a,o=ri,l=!1){let c=this.elements,u=2/(t-e),h=2/(n-i),f=-(t+e)/(t-e),d=-(n+i)/(n-i),p,x;if(l)p=1/(a-r),x=a/(a-r);else if(o===ri)p=-2/(a-r),x=-(a+r)/(a-r);else if(o===Hr)p=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=h,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};Uc.prototype.isMatrix4=!0;var Ae=Uc,Er=new R,gi=new Ae,y0=new R(0,0,0),_0=new R(1,1,1),Ms=new R,Io=new R,jn=new R,td=new Ae,nd=new ut,xn=class s{constructor(e=0,t=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,r=i[0],a=i[4],o=i[8],l=i[1],c=i[5],u=i[9],h=i[2],f=i[6],d=i[10];switch(t){case"XYZ":this._y=Math.asin(st(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-st(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(st(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-st(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(st(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-st(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,d),this._y=0);break;default:ke("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return td.makeRotationFromQuaternion(e),this.setFromRotationMatrix(td,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return nd.setFromEuler(this),this.setFromQuaternion(nd,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};xn.DEFAULT_ORDER="XYZ";var Na=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},M0=0,id=new R,Tr=new ut,ji=new Ae,Lo=new R,xa=new R,S0=new R,w0=new ut,sd=new R(1,0,0),rd=new R(0,1,0),ad=new R(0,0,1),od={type:"added"},E0={type:"removed"},Ar={type:"childadded",child:null},mh={type:"childremoved",child:null},Ot=class s extends Ii{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:M0++}),this.uuid=Mi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let e=new R,t=new xn,n=new ut,i=new R(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Ae},normalMatrix:{value:new Je}}),this.matrix=new Ae,this.matrixWorld=new Ae,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Na,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Tr.setFromAxisAngle(e,t),this.quaternion.multiply(Tr),this}rotateOnWorldAxis(e,t){return Tr.setFromAxisAngle(e,t),this.quaternion.premultiply(Tr),this}rotateX(e){return this.rotateOnAxis(sd,e)}rotateY(e){return this.rotateOnAxis(rd,e)}rotateZ(e){return this.rotateOnAxis(ad,e)}translateOnAxis(e,t){return id.copy(e).applyQuaternion(this.quaternion),this.position.add(id.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(sd,e)}translateY(e){return this.translateOnAxis(rd,e)}translateZ(e){return this.translateOnAxis(ad,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ji.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Lo.copy(e):Lo.set(e,t,n);let i=this.parent;this.updateWorldMatrix(!0,!1),xa.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ji.lookAt(xa,Lo,this.up):ji.lookAt(Lo,xa,this.up),this.quaternion.setFromRotationMatrix(ji),i&&(ji.extractRotation(i.matrixWorld),Tr.setFromRotationMatrix(ji),this.quaternion.premultiply(Tr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Ke("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(od),Ar.child=e,this.dispatchEvent(Ar),Ar.child=null):Ke("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(E0),mh.child=e,this.dispatchEvent(mh),mh.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ji.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ji.multiply(e.parent.matrixWorld)),e.applyMatrix4(ji),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(od),Ar.child=e,this.dispatchEvent(Ar),Ar.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(xa,e,S0),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(xa,w0,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,i=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*i,r[13]+=n-r[1]*t-r[5]*n-r[9]*i,r[14]+=i-r[2]*t-r[6]*n-r[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null&&(i.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(i.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(o=>({...o})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let h=l[c];r(e.shapes,h)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));i.material=o}else i.material=r(e.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];i.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),u=a(e.images),h=a(e.shapes),f=a(e.skeletons),d=a(e.animations),p=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),p.length>0&&(n.nodes=p)}return n.object=i,n;function a(o){let l=[];for(let c in o){let u=o[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Ot.DEFAULT_UP=new R(0,1,0);Ot.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ot.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Gt=class extends Ot{constructor(){super(),this.isGroup=!0,this.type="Group"}},T0={type:"move"},qr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Gt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Gt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new R,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new R),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Gt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new R,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new R,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let x of e.hand.values()){let m=t.getJointPose(x,n),g=this._getHandJoint(c,x);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],f=u.position.distanceTo(h.position),d=.02,p=.005;c.inputState.pinching&&f>d+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=d-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(T0)))}return o!==null&&(o.visible=i!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Gt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Ep={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ss={h:0,s:0,l:0},Do={h:0,s:0,l:0};function gh(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}var Fe=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=kt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ot.colorSpaceToWorking(this,t),this}setRGB(e,t,n,i=ot.workingColorSpace){return this.r=e,this.g=t,this.b=n,ot.colorSpaceToWorking(this,i),this}setHSL(e,t,n,i=ot.workingColorSpace){if(e=Su(e,1),t=st(t,0,1),n=st(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=gh(a,r,e+1/3),this.g=gh(a,r,e),this.b=gh(a,r,e-1/3)}return ot.colorSpaceToWorking(this,i),this}setStyle(e,t=kt){function n(r){r!==void 0&&parseFloat(r)<1&&ke("Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:ke("Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=i[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);ke("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=kt){let n=Ep[e.toLowerCase()];return n!==void 0?this.setHex(n,t):ke("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Qi(e.r),this.g=Qi(e.g),this.b=Qi(e.b),this}copyLinearToSRGB(e){return this.r=zr(e.r),this.g=zr(e.g),this.b=zr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=kt){return ot.workingToColorSpace(Cn.copy(this),e),Math.round(st(Cn.r*255,0,255))*65536+Math.round(st(Cn.g*255,0,255))*256+Math.round(st(Cn.b*255,0,255))}getHexString(e=kt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ot.workingColorSpace){ot.workingToColorSpace(Cn.copy(this),t);let n=Cn.r,i=Cn.g,r=Cn.b,a=Math.max(n,i,r),o=Math.min(n,i,r),l,c,u=(o+a)/2;if(o===a)l=0,c=0;else{let h=a-o;switch(c=u<=.5?h/(a+o):h/(2-a-o),a){case n:l=(i-r)/h+(i<r?6:0);break;case i:l=(r-n)/h+2;break;case r:l=(n-i)/h+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=ot.workingColorSpace){return ot.workingToColorSpace(Cn.copy(this),t),e.r=Cn.r,e.g=Cn.g,e.b=Cn.b,e}getStyle(e=kt){ot.workingToColorSpace(Cn.copy(this),e);let t=Cn.r,n=Cn.g,i=Cn.b;return e!==kt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(Ss),this.setHSL(Ss.h+e,Ss.s+t,Ss.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Ss),e.getHSL(Do);let n=Ra(Ss.h,Do.h,t),i=Ra(Ss.s,Do.s,t),r=Ra(Ss.l,Do.l,t);return this.setHSL(n,i,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*i,this.g=r[1]*t+r[4]*n+r[7]*i,this.b=r[2]*t+r[5]*n+r[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Cn=new Fe;Fe.NAMES=Ep;var ts=class s{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new Fe(e),this.near=t,this.far=n}clone(){return new s(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Li=class extends Ot{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new xn,this.environmentIntensity=1,this.environmentRotation=new xn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},xi=new R,Ki=new R,xh=new R,Yi=new R,Rr=new R,Cr=new R,cd=new R,vh=new R,bh=new R,yh=new R,_h=new _t,Mh=new _t,Sh=new _t,Rs=class s{constructor(e=new R,t=new R,n=new R){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),xi.subVectors(e,t),i.cross(xi);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(e,t,n,i,r){xi.subVectors(i,t),Ki.subVectors(n,t),xh.subVectors(e,t);let a=xi.dot(xi),o=xi.dot(Ki),l=xi.dot(xh),c=Ki.dot(Ki),u=Ki.dot(xh),h=a*c-o*o;if(h===0)return r.set(0,0,0),null;let f=1/h,d=(c*l-o*u)*f,p=(a*u-o*l)*f;return r.set(1-d-p,p,d)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,Yi)===null?!1:Yi.x>=0&&Yi.y>=0&&Yi.x+Yi.y<=1}static getInterpolation(e,t,n,i,r,a,o,l){return this.getBarycoord(e,t,n,i,Yi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Yi.x),l.addScaledVector(a,Yi.y),l.addScaledVector(o,Yi.z),l)}static getInterpolatedAttribute(e,t,n,i,r,a){return _h.setScalar(0),Mh.setScalar(0),Sh.setScalar(0),_h.fromBufferAttribute(e,t),Mh.fromBufferAttribute(e,n),Sh.fromBufferAttribute(e,i),a.setScalar(0),a.addScaledVector(_h,r.x),a.addScaledVector(Mh,r.y),a.addScaledVector(Sh,r.z),a}static isFrontFacing(e,t,n,i){return xi.subVectors(n,t),Ki.subVectors(e,t),xi.cross(Ki).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return xi.subVectors(this.c,this.b),Ki.subVectors(this.a,this.b),xi.cross(Ki).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return s.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return s.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,r){return s.getInterpolation(e,this.a,this.b,this.c,t,n,i,r)}containsPoint(e){return s.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return s.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,r=this.c,a,o;Rr.subVectors(i,n),Cr.subVectors(r,n),vh.subVectors(e,n);let l=Rr.dot(vh),c=Cr.dot(vh);if(l<=0&&c<=0)return t.copy(n);bh.subVectors(e,i);let u=Rr.dot(bh),h=Cr.dot(bh);if(u>=0&&h<=u)return t.copy(i);let f=l*h-u*c;if(f<=0&&l>=0&&u<=0&&l-u>0)return a=l/(l-u),t.copy(n).addScaledVector(Rr,a);yh.subVectors(e,r);let d=Rr.dot(yh),p=Cr.dot(yh);if(p>=0&&d<=p)return t.copy(r);let x=d*c-l*p;if(x<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(Cr,o);let m=u*p-d*h;if(m<=0&&h-u>=0&&d-p>=0)return cd.subVectors(r,i),o=(h-u)/(h-u+(d-p)),t.copy(i).addScaledVector(cd,o);let g=1/(m+x+f);return a=x*g,o=f*g,t.copy(n).addScaledVector(Rr,a).addScaledVector(Cr,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Jn=class{constructor(e=new R(1/0,1/0,1/0),t=new R(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(vi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(vi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=vi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,vi):vi.fromBufferAttribute(r,a),vi.applyMatrix4(e.matrixWorld),this.expandByPoint(vi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),No.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),No.copy(n.boundingBox)),No.applyMatrix4(e.matrixWorld),this.union(No)}let i=e.children;for(let r=0,a=i.length;r<a;r++)this.expandByObject(i[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,vi),vi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(va),Fo.subVectors(this.max,va),Pr.subVectors(e.a,va),Ir.subVectors(e.b,va),Lr.subVectors(e.c,va),ws.subVectors(Ir,Pr),Es.subVectors(Lr,Ir),Ws.subVectors(Pr,Lr);let t=[0,-ws.z,ws.y,0,-Es.z,Es.y,0,-Ws.z,Ws.y,ws.z,0,-ws.x,Es.z,0,-Es.x,Ws.z,0,-Ws.x,-ws.y,ws.x,0,-Es.y,Es.x,0,-Ws.y,Ws.x,0];return!wh(t,Pr,Ir,Lr,Fo)||(t=[1,0,0,0,1,0,0,0,1],!wh(t,Pr,Ir,Lr,Fo))?!1:(Uo.crossVectors(ws,Es),t=[Uo.x,Uo.y,Uo.z],wh(t,Pr,Ir,Lr,Fo))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,vi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(vi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ji[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ji[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ji[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ji[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ji[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ji[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ji[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ji[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ji),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Ji=[new R,new R,new R,new R,new R,new R,new R,new R],vi=new R,No=new Jn,Pr=new R,Ir=new R,Lr=new R,ws=new R,Es=new R,Ws=new R,va=new R,Fo=new R,Uo=new R,qs=new R;function wh(s,e,t,n,i){for(let r=0,a=s.length-3;r<=a;r+=3){qs.fromArray(s,r);let o=i.x*Math.abs(qs.x)+i.y*Math.abs(qs.y)+i.z*Math.abs(qs.z),l=e.dot(qs),c=t.dot(qs),u=n.dot(qs);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}var on=new R,Oo=new ae,A0=0,Ut=class extends Ii{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:A0++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=_u,this.updateRanges=[],this.gpuType=Qn,this.version=0,this._normalizationScale=e!==void 0?wl(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Oo.fromBufferAttribute(this,t),Oo.applyMatrix3(e),this.setXY(t,Oo.x,Oo.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)on.fromBufferAttribute(this,t),on.applyMatrix3(e),this.setXYZ(t,on.x,on.y,on.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)on.fromBufferAttribute(this,t),on.applyMatrix4(e),this.setXYZ(t,on.x,on.y,on.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)on.fromBufferAttribute(this,t),on.applyNormalMatrix(e),this.setXYZ(t,on.x,on.y,on.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)on.fromBufferAttribute(this,t),on.transformDirection(e),this.setXYZ(t,on.x,on.y,on.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Eu(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Tu(e,this.array)}};var Fa=class extends Ut{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Ua=class extends Ut{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Re=class extends Ut{constructor(e,t,n){super(new Float32Array(e),t,n)}},R0=new Jn,ba=new R,Eh=new R,Vn=class{constructor(e=new R,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):R0.setFromPoints(e).getCenter(n);let i=0;for(let r=0,a=e.length;r<a;r++)i=Math.max(i,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ba.subVectors(e,this.center);let t=ba.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(ba,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Eh.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ba.copy(e.center).add(Eh)),this.expandByPoint(ba.copy(e.center).sub(Eh))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},C0=0,ii=new Ae,Th=new Ot,Dr=new R,Kn=new Jn,ya=new Jn,gn=new R,rt=class s extends Ii{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:C0++}),this.uuid=Mi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(e0(e)?Ua:Fa)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Je().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return ii.makeRotationFromQuaternion(e),this.applyMatrix4(ii),this}rotateX(e){return ii.makeRotationX(e),this.applyMatrix4(ii),this}rotateY(e){return ii.makeRotationY(e),this.applyMatrix4(ii),this}rotateZ(e){return ii.makeRotationZ(e),this.applyMatrix4(ii),this}translate(e,t,n){return ii.makeTranslation(e,t,n),this.applyMatrix4(ii),this}scale(e,t,n){return ii.makeScale(e,t,n),this.applyMatrix4(ii),this}lookAt(e){return Th.lookAt(e),Th.updateMatrix(),this.applyMatrix4(Th.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Dr).negate(),this.translate(Dr.x,Dr.y,Dr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let i=0,r=e.length;i<r;i++){let a=e[i];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Re(n,3))}else{let n=Math.min(e.length,t.count);for(let i=0;i<n;i++){let r=e[i];t.setXYZ(i,r.x,r.y,r.z||0)}e.length>t.count&&ke("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Jn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ke("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new R(-1/0,-1/0,-1/0),new R(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let r=t[n];Kn.setFromBufferAttribute(r),this.morphTargetsRelative?(gn.addVectors(this.boundingBox.min,Kn.min),this.boundingBox.expandByPoint(gn),gn.addVectors(this.boundingBox.max,Kn.max),this.boundingBox.expandByPoint(gn)):(this.boundingBox.expandByPoint(Kn.min),this.boundingBox.expandByPoint(Kn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ke('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Vn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ke("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new R,1/0);return}if(e){let n=this.boundingSphere.center;if(Kn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];ya.setFromBufferAttribute(o),this.morphTargetsRelative?(gn.addVectors(Kn.min,ya.min),Kn.expandByPoint(gn),gn.addVectors(Kn.max,ya.max),Kn.expandByPoint(gn)):(Kn.expandByPoint(ya.min),Kn.expandByPoint(ya.max))}Kn.getCenter(n);let i=0;for(let r=0,a=e.count;r<a;r++)gn.fromBufferAttribute(e,r),i=Math.max(i,n.distanceToSquared(gn));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)gn.fromBufferAttribute(o,c),l&&(Dr.fromBufferAttribute(e,c),gn.add(Dr)),i=Math.max(i,n.distanceToSquared(gn))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&Ke('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Ke("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,i=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Ut(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let C=0;C<n.count;C++)o[C]=new R,l[C]=new R;let u=new R,h=new R,f=new R,d=new ae,p=new ae,x=new ae,m=new R,g=new R;function b(C,A,I){c[C]=c[A]=c[I]=1,u.fromBufferAttribute(n,C),h.fromBufferAttribute(n,A),f.fromBufferAttribute(n,I),d.fromBufferAttribute(r,C),p.fromBufferAttribute(r,A),x.fromBufferAttribute(r,I),h.sub(u),f.sub(u),p.sub(d),x.sub(d);let N=1/(p.x*x.y-x.x*p.y);isFinite(N)&&(m.copy(h).multiplyScalar(x.y).addScaledVector(f,-p.y).multiplyScalar(N),g.copy(f).multiplyScalar(p.x).addScaledVector(h,-x.x).multiplyScalar(N),o[C].add(m),o[A].add(m),o[I].add(m),l[C].add(g),l[A].add(g),l[I].add(g))}let _=this.groups;_.length===0&&(_=[{start:0,count:e.count}]);for(let C=0,A=_.length;C<A;++C){let I=_[C],N=I.start,O=I.count;for(let P=N,F=N+O;P<F;P+=3)b(e.getX(P+0),e.getX(P+1),e.getX(P+2))}let y=new R,M=new R,w=new R,v=new R;function S(C){w.fromBufferAttribute(i,C),v.copy(w);let A=o[C];y.copy(A),y.sub(w.multiplyScalar(w.dot(A))).normalize(),M.crossVectors(v,A);let N=M.dot(l[C])<0?-1:1;a.setXYZW(C,y.x,y.y,y.z,N)}for(let C=0,A=n.count;C<A;++C)c[C]&&S(C);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Ut(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let i=new R,r=new R,a=new R,o=new R,l=new R,c=new R,u=new R,h=new R;if(e)for(let f=0,d=e.count;f<d;f+=3){let p=e.getX(f+0),x=e.getX(f+1),m=e.getX(f+2);i.fromBufferAttribute(t,p),r.fromBufferAttribute(t,x),a.fromBufferAttribute(t,m),u.subVectors(a,r),h.subVectors(i,r),u.cross(h),o.fromBufferAttribute(n,p),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,m),o.add(u),l.add(u),c.add(u),n.setXYZ(p,o.x,o.y,o.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,d=t.count;f<d;f+=3)i.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),a.fromBufferAttribute(t,f+2),u.subVectors(a,r),h.subVectors(i,r),u.cross(h),n.setXYZ(f+0,u.x,u.y,u.z),n.setXYZ(f+1,u.x,u.y,u.z),n.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)gn.fromBufferAttribute(e,t),gn.normalize(),e.setXYZ(t,gn.x,gn.y,gn.z)}toNonIndexed(){function e(o,l){let c=o.array,u=o.itemSize,h=o.normalized,f=new c.constructor(l.length*u),d=0,p=0;for(let x=0,m=l.length;x<m;x++){o.isInterleavedBufferAttribute?d=l[x]*o.data.stride+o.offset:d=l[x]*u;for(let g=0;g<u;g++)f[p++]=c[d++]}return new Ut(f,u,h)}if(this.index===null)return ke("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new s,n=this.index.array,i=this.attributes;for(let o in i){let l=i[o],c=e(l,n);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let u=0,h=c.length;u<h;u++){let f=c[u],d=e(f,n);l.push(d)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let i={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let h=0,f=c.length;h<f;h++){let d=c[h];u.push(d.toJSON(e.data))}u.length>0&&(i[l]=u,r=!0)}r&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let i=e.attributes;for(let c in i){let u=i[c];this.setAttribute(c,u.clone(t))}let r=e.morphAttributes;for(let c in r){let u=[],h=r[c];for(let f=0,d=h.length;f<d;f++)u.push(h[f].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,u=a.length;c<u;c++){let h=a[c];this.addGroup(h.start,h.count,h.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Xr=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=_u,this.updateRanges=[],this.version=0,this.uuid=Mi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,r=this.stride;i<r;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=ld(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),i=new this.constructor(n,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=ld(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function ld(s){return s.buffer._uuid===void 0&&(s.buffer._uuid=Mi()),s.byteOffset===0&&s.byteLength===s.buffer.byteLength?s.buffer._uuid:s.buffer._uuid+":"+s.byteOffset+":"+s.byteLength}var Fn=new R,jr=class s{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i,this._normalizationScale=e!==void 0?wl(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Fn.fromBufferAttribute(this,t),Fn.applyMatrix4(e),this.setXYZ(t,Fn.x,Fn.y,Fn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Fn.fromBufferAttribute(this,t),Fn.applyNormalMatrix(e),this.setXYZ(t,Fn.x,Fn.y,Fn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Fn.fromBufferAttribute(this,t),Fn.transformDirection(e),this.setXYZ(t,Fn.x,Fn.y,Fn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=r,this}clone(e){if(e===void 0){La("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return new Ut(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new s(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){La("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Eu(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Tu(e,this.data.array)}},Ah=new R,P0=new R,I0=new Je,bi=class{constructor(e=new R(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=Ah.subVectors(n,t).cross(P0.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let i=e.delta(Ah),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(i,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||I0.getNormalMatrix(e),i=this.coplanarPoint(Ah).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},L0=0,zn=class extends Ii{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:L0++}),this.uuid=Mi(),this.name="",this.type="Material",this.blending=ia,this.side=Oi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=nu,this.blendDst=iu,this.blendEquation=hr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Fe(0,0,0),this.blendAlpha=0,this.depthFunc=kr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=mp,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=rc,this.stencilZFail=rc,this.stencilZPass=rc,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){ke(`Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){ke(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector2&&n&&n.isVector2||i&&i.isEuler&&n&&n.isEuler||i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=i(e.textures),a=i(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Fe().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new bi().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new ae().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ae().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var $i=new R,Rh=new R,zo=new R,ko=new R,Qs=class{constructor(e=new R,t=new R(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,$i)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=$i.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):($i.copy(this.origin).addScaledVector(this.direction,t),$i.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){Rh.copy(e).add(t).multiplyScalar(.5),zo.copy(t).sub(e).normalize(),ko.copy(this.origin).sub(Rh);let r=e.distanceTo(t)*.5,a=-this.direction.dot(zo),o=ko.dot(this.direction),l=-ko.dot(zo),c=ko.lengthSq(),u=Math.abs(1-a*a),h,f,d,p;if(u>0)if(h=a*l-o,f=a*o-l,p=r*u,h>=0)if(f>=-p)if(f<=p){let x=1/u;h*=x,f*=x,d=h*(h+a*f+2*o)+f*(a*h+f+2*l)+c}else f=r,h=Math.max(0,-(a*f+o)),d=-h*h+f*(f+2*l)+c;else f=-r,h=Math.max(0,-(a*f+o)),d=-h*h+f*(f+2*l)+c;else f<=-p?(h=Math.max(0,-(-a*r+o)),f=h>0?-r:Math.min(Math.max(-r,-l),r),d=-h*h+f*(f+2*l)+c):f<=p?(h=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(h=Math.max(0,-(a*r+o)),f=h>0?r:Math.min(Math.max(-r,-l),r),d=-h*h+f*(f+2*l)+c);else f=a>0?-r:r,h=Math.max(0,-(a*f+o)),d=-h*h+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,h),i&&i.copy(Rh).addScaledVector(zo,f),d}intersectSphere(e,t){if(e.radius<0)return null;$i.subVectors(e.center,this.origin);let n=$i.dot(this.direction),i=$i.dot($i)-n*n,r=e.radius*e.radius;if(i>r)return null;let a=Math.sqrt(r-i),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,r,a,o,l,c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,f=this.origin;return c>=0?(n=(e.min.x-f.x)*c,i=(e.max.x-f.x)*c):(n=(e.max.x-f.x)*c,i=(e.min.x-f.x)*c),u>=0?(r=(e.min.y-f.y)*u,a=(e.max.y-f.y)*u):(r=(e.max.y-f.y)*u,a=(e.min.y-f.y)*u),n>a||r>i||((r>n||isNaN(n))&&(n=r),(a<i||isNaN(i))&&(i=a),h>=0?(o=(e.min.z-f.z)*h,l=(e.max.z-f.z)*h):(o=(e.max.z-f.z)*h,l=(e.min.z-f.z)*h),n>l||o>i)||((o>n||n!==n)&&(n=o),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,$i)!==null}intersectTriangle(e,t,n,i,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,u=o.z,h=e.x-a.x,f=e.y-a.y,d=e.z-a.z,p=t.x-a.x,x=t.y-a.y,m=t.z-a.z,g=n.x-a.x,b=n.y-a.y,_=n.z-a.z,y=Math.abs(l),M=Math.abs(c),w=Math.abs(u),v,S,C,A,I,N,O,P,F,U,D,V;if(y>=M&&y>=w?(C=l,N=h,F=p,V=g,l>=0?(v=c,S=u,A=f,I=d,O=x,P=m,U=b,D=_):(v=u,S=c,A=d,I=f,O=m,P=x,U=_,D=b)):M>=w?(C=c,N=f,F=x,V=b,c>=0?(v=u,S=l,A=d,I=h,O=m,P=p,U=_,D=g):(v=l,S=u,A=h,I=d,O=p,P=m,U=g,D=_)):(C=u,N=d,F=m,V=_,u>=0?(v=l,S=c,A=h,I=f,O=p,P=x,U=g,D=b):(v=c,S=l,A=f,I=h,O=x,P=p,U=b,D=g)),C===0)return null;let k=v/C,G=S/C,W=1/C,ee=A-k*N,he=I-G*N,q=O-k*F,ie=P-G*F,ue=U-k*V,_e=D-G*V,fe=ue*ie-_e*q,Le=ee*_e-he*ue,dt=q*he-ie*ee;if(i){if(fe<0||Le<0||dt<0)return null}else if((fe<0||Le<0||dt<0)&&(fe>0||Le>0||dt>0))return null;let Ge=fe+Le+dt;if(Ge===0)return null;let $e=W*(fe*N+Le*F+dt*V);return(Ge>0?$e<0:$e>0)?null:this.at($e/Ge,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},jt=class extends zn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Fe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new xn,this.combine=Oc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},hd=new Ae,Xs=new Qs,Bo=new Vn,ud=new R,Ho=new R,Go=new R,Vo=new R,Ch=new R,Wo=new R,fd=new R,qo=new R,qe=class extends Ot{constructor(e=new rt,t=new jt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(i,e);let o=this.morphTargetInfluences;if(r&&o){Wo.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let u=o[l],h=r[l];u!==0&&(Ch.fromBufferAttribute(h,e),a?Wo.addScaledVector(Ch,u):Wo.addScaledVector(Ch.sub(t),u))}t.add(Wo)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Bo.copy(n.boundingSphere),Bo.applyMatrix4(r),Xs.copy(e.ray).recast(e.near),!(Bo.containsPoint(Xs.origin)===!1&&(Xs.intersectSphere(Bo,ud)===null||Xs.origin.distanceToSquared(ud)>(e.far-e.near)**2))&&(hd.copy(r).invert(),Xs.copy(e.ray).applyMatrix4(hd),!(n.boundingBox!==null&&Xs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Xs)))}_computeIntersections(e,t,n){let i,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,f=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,x=f.length;p<x;p++){let m=f[p],g=a[m.materialIndex],b=Math.max(m.start,d.start),_=Math.min(o.count,Math.min(m.start+m.count,d.start+d.count));for(let y=b,M=_;y<M;y+=3){let w=o.getX(y),v=o.getX(y+1),S=o.getX(y+2);i=Xo(this,g,e,n,c,u,h,w,v,S),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{let p=Math.max(0,d.start),x=Math.min(o.count,d.start+d.count);for(let m=p,g=x;m<g;m+=3){let b=o.getX(m),_=o.getX(m+1),y=o.getX(m+2);i=Xo(this,a,e,n,c,u,h,b,_,y),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}else if(l!==void 0)if(Array.isArray(a))for(let p=0,x=f.length;p<x;p++){let m=f[p],g=a[m.materialIndex],b=Math.max(m.start,d.start),_=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let y=b,M=_;y<M;y+=3){let w=y,v=y+1,S=y+2;i=Xo(this,g,e,n,c,u,h,w,v,S),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{let p=Math.max(0,d.start),x=Math.min(l.count,d.start+d.count);for(let m=p,g=x;m<g;m+=3){let b=m,_=m+1,y=m+2;i=Xo(this,a,e,n,c,u,h,b,_,y),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}}};function D0(s,e,t,n,i,r,a,o){let l;if(e.side===hn?l=n.intersectTriangle(a,r,i,!0,o):l=n.intersectTriangle(i,r,a,e.side===Oi,o),l===null)return null;qo.copy(o),qo.applyMatrix4(s.matrixWorld);let c=t.ray.origin.distanceTo(qo);return c<t.near||c>t.far?null:{distance:c,point:qo.clone(),object:s}}function Xo(s,e,t,n,i,r,a,o,l,c){s.getVertexPosition(o,Ho),s.getVertexPosition(l,Go),s.getVertexPosition(c,Vo);let u=D0(s,e,t,n,Ho,Go,Vo,fd);if(u){let h=new R;Rs.getBarycoord(fd,Ho,Go,Vo,h),i&&(u.uv=Rs.getInterpolatedAttribute(i,o,l,c,h,new ae)),r&&(u.uv1=Rs.getInterpolatedAttribute(r,o,l,c,h,new ae)),a&&(u.normal=Rs.getInterpolatedAttribute(a,o,l,c,h,new R),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let f={a:o,b:l,c,normal:new R,materialIndex:0};Rs.getNormal(Ho,Go,Vo,f.normal),u.face=f,u.barycoord=h}return u}var _a=new _t,dd=new _t,pd=new _t,N0=new _t,md=new Ae,jo=new R,Ph=new Vn,gd=new Ae,Ih=new Qs,Oa=class extends qe{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=zh,this.bindMatrix=new Ae,this.bindMatrixInverse=new Ae,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Jn),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,jo),this.boundingBox.expandByPoint(jo)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Vn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,jo),this.boundingSphere.expandByPoint(jo)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ph.copy(this.boundingSphere),Ph.applyMatrix4(i),e.ray.intersectsSphere(Ph)!==!1&&(gd.copy(i).invert(),Ih.copy(e.ray).applyMatrix4(gd),!(this.boundingBox!==null&&Ih.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Ih)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new _t,t=this.geometry.attributes.skinWeight;for(let n=0,i=t.count;n<i;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===zh?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===up?this.bindMatrixInverse.copy(this.bindMatrix).invert():ke("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,i=this.geometry;dd.fromBufferAttribute(i.attributes.skinIndex,e),pd.fromBufferAttribute(i.attributes.skinWeight,e),t.isVector4?(_a.copy(t),t.set(0,0,0,0)):(_a.set(t.x,t.y,t.z,1),t.set(0,0,0)),_a.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let a=pd.getComponent(r);if(a!==0){let o=dd.getComponent(r);md.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),t.addScaledVector(N0.copy(_a).applyMatrix4(md),a)}}return t.isVector4&&(t.w=_a.w),t.applyMatrix4(this.bindMatrixInverse)}},Kr=class extends Ot{constructor(){super(),this.isBone=!0,this.type="Bone"}},vn=class extends ln{constructor(e=null,t=1,n=1,i,r,a,o,l,c=Vt,u=Vt,h,f){super(null,a,o,l,c,u,i,r,h,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},xd=new Ae,F0=new Ae,za=class s{constructor(e=[],t=[]){this.uuid=Mi(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){ke("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new Ae)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new Ae;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let r=0,a=e.length;r<a;r++){let o=e[r]?e[r].matrixWorld:F0;xd.multiplyMatrices(o,t[r]),xd.toArray(n,r*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new s(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new vn(t,e,e,ci,Qn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let i=this.bones[t];if(i.name===e)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,i=e.bones.length;n<i;n++){let r=e.bones[n],a=t[r];a===void 0&&(ke("Skeleton: No bone found with UUID:",r),a=new Kr),this.bones.push(a),this.boneInverses.push(new Ae().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let i=0,r=t.length;i<r;i++){let a=t[i];e.bones.push(a.uuid);let o=n[i];e.boneInverses.push(o.toArray())}return e}},$n=class extends Ut{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Nr=new Ae,vd=new Ae,Ko=[],bd=new Jn,U0=new Ae,Ma=new qe,Sa=new Vn,Rt=class extends qe{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new $n(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,U0)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Jn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Nr),bd.copy(e.boundingBox).applyMatrix4(Nr),this.boundingBox.union(bd)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Vn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Nr),Sa.copy(e.boundingSphere).applyMatrix4(Nr),this.boundingSphere.union(Sa)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=i[a+o]}raycast(e,t){let n=this.matrixWorld,i=this.count;if(Ma.geometry=this.geometry,Ma.material=this.material,Ma.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Sa.copy(this.boundingSphere),Sa.applyMatrix4(n),e.ray.intersectsSphere(Sa)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,Nr),vd.multiplyMatrices(n,Nr),Ma.matrixWorld=vd,Ma.raycast(e,Ko);for(let a=0,o=Ko.length;a<o;a++){let l=Ko[a];l.instanceId=r,l.object=this,t.push(l)}Ko.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new $n(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new vn(new Float32Array(i*this.count),i,this.count,Wc,Qn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=i*e;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},js=new Vn,O0=new ae(.5,.5),Yo=new R,Cs=class{constructor(e=new bi,t=new bi,n=new bi,i=new bi,r=new bi,a=new bi){this.planes=[e,t,n,i,r,a]}set(e,t,n,i,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(i),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=ri,n=!1){let i=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],u=r[4],h=r[5],f=r[6],d=r[7],p=r[8],x=r[9],m=r[10],g=r[11],b=r[12],_=r[13],y=r[14],M=r[15];if(i[0].setComponents(c-a,d-u,g-p,M-b).normalize(),i[1].setComponents(c+a,d+u,g+p,M+b).normalize(),i[2].setComponents(c+o,d+h,g+x,M+_).normalize(),i[3].setComponents(c-o,d-h,g-x,M-_).normalize(),n)i[4].setComponents(l,f,m,y).normalize(),i[5].setComponents(c-l,d-f,g-m,M-y).normalize();else if(i[4].setComponents(c-l,d-f,g-m,M-y).normalize(),t===ri)i[5].setComponents(c+l,d+f,g+m,M+y).normalize();else if(t===Hr)i[5].setComponents(l,f,m,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),js.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),js.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(js)}intersectsSprite(e){js.center.set(0,0,0);let t=O0.distanceTo(e.center);return js.radius=.7071067811865476+t,js.applyMatrix4(e.matrixWorld),this.intersectsSphere(js)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(Yo.x=i.normal.x>0?e.max.x:e.min.x,Yo.y=i.normal.y>0?e.max.y:e.min.y,Yo.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(Yo)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},yd=new Ae,gc=class s{constructor(){this.coordinateSystem=ri,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let i=0;i<t.length;i++){let r=t[i];yd.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[i]===void 0&&(n[i]=new Cs),n[i].setFromProjectionMatrix(yd,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let i=0;i<e._count;i++)t[i]===void 0&&(t[i]=new Cs),t[i].copy(n[i]);return this._count=e._count,this}clone(){return new s().copy(this)}};var Ps=class extends zn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Fe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},xc=new R,vc=new R,_d=new Ae,wa=new Qs,Jo=new Vn,Lh=new R,Md=new R,er=class extends Ot{constructor(e=new rt,t=new Ps){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let i=1,r=t.count;i<r;i++)xc.fromBufferAttribute(t,i-1),vc.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=xc.distanceTo(vc);e.setAttribute("lineDistance",new Re(n,1))}else ke("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Jo.copy(n.boundingSphere),Jo.applyMatrix4(i),Jo.radius+=r,e.ray.intersectsSphere(Jo)===!1)return;_d.copy(i).invert(),wa.copy(e.ray).applyMatrix4(_d);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,u=n.index,f=n.attributes.position;if(u!==null){let d=Math.max(0,a.start),p=Math.min(u.count,a.start+a.count);for(let x=d,m=p-1;x<m;x+=c){let g=u.getX(x),b=u.getX(x+1),_=$o(this,e,wa,l,g,b,x);_&&t.push(_)}if(this.isLineLoop){let x=u.getX(p-1),m=u.getX(d),g=$o(this,e,wa,l,x,m,p-1);g&&t.push(g)}}else{let d=Math.max(0,a.start),p=Math.min(f.count,a.start+a.count);for(let x=d,m=p-1;x<m;x+=c){let g=$o(this,e,wa,l,x,x+1,x);g&&t.push(g)}if(this.isLineLoop){let x=$o(this,e,wa,l,p-1,d,p-1);x&&t.push(x)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function $o(s,e,t,n,i,r,a){let o=s.geometry.attributes.position;if(xc.fromBufferAttribute(o,i),vc.fromBufferAttribute(o,r),t.distanceSqToSegment(xc,vc,Lh,Md)>n)return;Lh.applyMatrix4(s.matrixWorld);let c=e.ray.origin.distanceTo(Lh);if(!(c<e.near||c>e.far))return{distance:c,point:Md.clone().applyMatrix4(s.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:s}}var Sd=new R,wd=new R,ns=class extends er{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let i=0,r=t.count;i<r;i+=2)Sd.fromBufferAttribute(t,i),wd.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+Sd.distanceTo(wd);e.setAttribute("lineDistance",new Re(n,1))}else ke("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},ka=class extends er{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Yr=class extends zn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Fe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Ed=new Ae,Vh=new Qs,Zo=new Vn,Qo=new R,yi=class extends Ot{constructor(e=new rt,t=new Yr){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Zo.copy(n.boundingSphere),Zo.applyMatrix4(i),Zo.radius+=r,e.ray.intersectsSphere(Zo)===!1)return;Ed.copy(i).invert(),Vh.copy(e.ray).applyMatrix4(Ed);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,h=n.attributes.position;if(c!==null){let f=Math.max(0,a.start),d=Math.min(c.count,a.start+a.count);for(let p=f,x=d;p<x;p++){let m=c.getX(p);Qo.fromBufferAttribute(h,m),Td(Qo,m,l,i,e,t,this)}}else{let f=Math.max(0,a.start),d=Math.min(h.count,a.start+a.count);for(let p=f,x=d;p<x;p++)Qo.fromBufferAttribute(h,p),Td(Qo,p,l,i,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Td(s,e,t,n,i,r,a){let o=Vh.distanceSqToPoint(s);if(o<t){let l=new R;Vh.closestPointToPoint(s,l),l.applyMatrix4(n);let c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var Ba=class extends ln{constructor(e=[],t=ur,n,i,r,a,o,l,c,u){super(e,t,n,i,r,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Jr=class extends ln{constructor(e,t,n,i,r,a,o,l,c){super(e,t,n,i,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var is=class extends ln{constructor(e,t,n=_i,i,r,a,o=Vt,l=Vt,c,u=es,h=1){if(u!==es&&u!==ds)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:h};super(f,i,r,a,o,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Wr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Ha=class extends is{constructor(e,t=_i,n=ur,i,r,a=Vt,o=Vt,l,c=es){let u={width:e,height:e,depth:1},h=[u,u,u,u,u,u];super(e,e,t,n,i,r,a,o,l,c),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Ga=class extends ln{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},kn=class s extends rt{constructor(e=1,t=1,n=1,i=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:r,depthSegments:a};let o=this;i=Math.floor(i),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],u=[],h=[],f=0,d=0;p("z","y","x",-1,-1,n,t,e,a,r,0),p("z","y","x",1,-1,n,t,-e,a,r,1),p("x","z","y",1,1,e,n,t,i,a,2),p("x","z","y",1,-1,e,n,-t,i,a,3),p("x","y","z",1,-1,e,t,n,i,r,4),p("x","y","z",-1,-1,e,t,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new Re(c,3)),this.setAttribute("normal",new Re(u,3)),this.setAttribute("uv",new Re(h,2));function p(x,m,g,b,_,y,M,w,v,S,C){let A=y/v,I=M/S,N=y/2,O=M/2,P=w/2,F=v+1,U=S+1,D=0,V=0,k=new R;for(let G=0;G<U;G++){let W=G*I-O;for(let ee=0;ee<F;ee++){let he=ee*A-N;k[x]=he*b,k[m]=W*_,k[g]=P,c.push(k.x,k.y,k.z),k[x]=0,k[m]=0,k[g]=w>0?1:-1,u.push(k.x,k.y,k.z),h.push(ee/v),h.push(1-G/S),D+=1}}for(let G=0;G<S;G++)for(let W=0;W<v;W++){let ee=f+W+F*G,he=f+W+F*(G+1),q=f+(W+1)+F*(G+1),ie=f+(W+1)+F*G;l.push(ee,he,ie),l.push(he,q,ie),V+=6}o.addGroup(d,V,C),d+=V,f+=D}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var ai=class s extends rt{constructor(e=1,t=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:i},t=Math.max(3,t);let r=[],a=[],o=[],l=[],c=new R,u=new ae;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let h=0,f=3;h<=t;h++,f+=3){let d=n+h/t*i;c.x=e*Math.cos(d),c.y=e*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),u.x=(a[f]/e+1)/2,u.y=(a[f+1]/e+1)/2,l.push(u.x,u.y)}for(let h=1;h<=t;h++)r.push(h,h+1,0);this.setIndex(r),this.setAttribute("position",new Re(a,3)),this.setAttribute("normal",new Re(o,3)),this.setAttribute("uv",new Re(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Zt=class s extends rt{constructor(e=1,t=1,n=1,i=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;i=Math.floor(i),r=Math.floor(r);let u=[],h=[],f=[],d=[],p=0,x=[],m=n/2,g=0;b(),a===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(u),this.setAttribute("position",new Re(h,3)),this.setAttribute("normal",new Re(f,3)),this.setAttribute("uv",new Re(d,2));function b(){let y=new R,M=new R,w=0,v=(t-e)/n;for(let S=0;S<=r;S++){let C=[],A=S/r,I=A*(t-e)+e;for(let N=0;N<=i;N++){let O=N/i,P=O*l+o,F=Math.sin(P),U=Math.cos(P);M.x=I*F,M.y=-A*n+m,M.z=I*U,h.push(M.x,M.y,M.z),y.set(F,v,U).normalize(),f.push(y.x,y.y,y.z),d.push(O,1-A),C.push(p++)}x.push(C)}for(let S=0;S<i;S++)for(let C=0;C<r;C++){let A=x[C][S],I=x[C+1][S],N=x[C+1][S+1],O=x[C][S+1];(e>0||C!==0)&&(u.push(A,I,O),w+=3),(t>0||C!==r-1)&&(u.push(I,N,O),w+=3)}c.addGroup(g,w,0),g+=w}function _(y){let M=p,w=new ae,v=new R,S=0,C=y===!0?e:t,A=y===!0?1:-1;for(let N=1;N<=i;N++)h.push(0,m*A,0),f.push(0,A,0),d.push(.5,.5),p++;let I=p;for(let N=0;N<=i;N++){let P=N/i*l+o,F=Math.cos(P),U=Math.sin(P);v.x=C*U,v.y=m*A,v.z=C*F,h.push(v.x,v.y,v.z),f.push(0,A,0),w.x=F*.5+.5,w.y=U*.5*A+.5,d.push(w.x,w.y),p++}for(let N=0;N<i;N++){let O=M+N,P=I+N;y===!0?u.push(P,P+1,O):u.push(P+1,P,O),S+=3}c.addGroup(g,S,y===!0?1:2),g+=S}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},tr=class s extends Zt{constructor(e=1,t=1,n=32,i=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,n,i,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new s(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},bc=class s extends rt{constructor(e=[],t=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:i};let r=[],a=[];o(i),c(n),u(),this.setAttribute("position",new Re(r,3)),this.setAttribute("normal",new Re(r.slice(),3)),this.setAttribute("uv",new Re(a,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function o(b){let _=new R,y=new R,M=new R;for(let w=0;w<t.length;w+=3)d(t[w+0],_),d(t[w+1],y),d(t[w+2],M),l(_,y,M,b)}function l(b,_,y,M){let w=M+1,v=[];for(let S=0;S<=w;S++){v[S]=[];let C=b.clone().lerp(y,S/w),A=_.clone().lerp(y,S/w),I=w-S;for(let N=0;N<=I;N++)N===0&&S===w?v[S][N]=C:v[S][N]=C.clone().lerp(A,N/I)}for(let S=0;S<w;S++)for(let C=0;C<2*(w-S)-1;C++){let A=Math.floor(C/2);C%2===0?(f(v[S][A+1]),f(v[S+1][A]),f(v[S][A])):(f(v[S][A+1]),f(v[S+1][A+1]),f(v[S+1][A]))}}function c(b){let _=new R;for(let y=0;y<r.length;y+=3)_.x=r[y+0],_.y=r[y+1],_.z=r[y+2],_.normalize().multiplyScalar(b),r[y+0]=_.x,r[y+1]=_.y,r[y+2]=_.z}function u(){let b=new R;for(let _=0;_<r.length;_+=3){b.x=r[_+0],b.y=r[_+1],b.z=r[_+2];let y=m(b)/2/Math.PI+.5,M=g(b)/Math.PI+.5;a.push(y,1-M)}p(),h()}function h(){for(let b=0;b<a.length;b+=6){let _=a[b+0],y=a[b+2],M=a[b+4],w=Math.max(_,y,M),v=Math.min(_,y,M);w>.9&&v<.1&&(_<.2&&(a[b+0]+=1),y<.2&&(a[b+2]+=1),M<.2&&(a[b+4]+=1))}}function f(b){r.push(b.x,b.y,b.z)}function d(b,_){let y=b*3;_.x=e[y+0],_.y=e[y+1],_.z=e[y+2]}function p(){let b=new R,_=new R,y=new R,M=new R,w=new ae,v=new ae,S=new ae;for(let C=0,A=0;C<r.length;C+=9,A+=6){b.set(r[C+0],r[C+1],r[C+2]),_.set(r[C+3],r[C+4],r[C+5]),y.set(r[C+6],r[C+7],r[C+8]),w.set(a[A+0],a[A+1]),v.set(a[A+2],a[A+3]),S.set(a[A+4],a[A+5]),M.copy(b).add(_).add(y).divideScalar(3);let I=m(M);x(w,A+0,b,I),x(v,A+2,_,I),x(S,A+4,y,I)}}function x(b,_,y,M){M<0&&b.x===1&&(a[_]=b.x-1),y.x===0&&y.z===0&&(a[_]=M/2/Math.PI+.5)}function m(b){return Math.atan2(b.z,-b.x)}function g(b){return Math.atan2(-b.y,Math.sqrt(b.x*b.x+b.z*b.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.vertices,e.indices,e.radius,e.detail)}};var Zn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){ke("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,i=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(i),t.push(r),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),i=0,r=n.length,a;t?a=t:a=e*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(i=Math.floor(o+(l-o)/2),c=n[i]-a,c<0)o=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===a)return i/(r-1);let u=n[i],f=n[i+1]-u,d=(a-u)/f;return(i+d)/(r-1)}getTangent(e,t){let i=e-1e-4,r=e+1e-4;i<0&&(i=0),r>1&&(r=1);let a=this.getPoint(i),o=this.getPoint(r),l=t||(a.isVector2?new ae:new R);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new R,i=[],r=[],a=[],o=new R,l=new Ae;for(let d=0;d<=e;d++){let p=d/e;i[d]=this.getTangentAt(p,new R)}r[0]=new R,a[0]=new R;let c=Number.MAX_VALUE,u=Math.abs(i[0].x),h=Math.abs(i[0].y),f=Math.abs(i[0].z);u<=c&&(c=u,n.set(1,0,0)),h<=c&&(c=h,n.set(0,1,0)),f<=c&&n.set(0,0,1),o.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],o),a[0].crossVectors(i[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(i[d-1],i[d]),o.length()>Number.EPSILON){o.normalize();let p=Math.acos(st(i[d-1].dot(i[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(o,p))}a[d].crossVectors(i[d],r[d])}if(t===!0){let d=Math.acos(st(r[0].dot(r[e]),-1,1));d/=e,i[0].dot(o.crossVectors(r[0],r[e]))>0&&(d=-d);for(let p=1;p<=e;p++)r[p].applyMatrix4(l.makeRotationAxis(i[p],d*p)),a[p].crossVectors(i[p],r[p])}return{tangents:i,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},$r=class extends Zn{constructor(e=0,t=0,n=1,i=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new ae){let n=t,i=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(a?r=0:r=i),this.aClockwise===!0&&!a&&(r===i?r=-i:r=r-i);let o=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*u-d*h+this.aX,c=f*h+d*u+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},yc=class extends $r{constructor(e,t,n,i,r,a){super(e,t,n,n,i,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Au(){let s=0,e=0,t=0,n=0;function i(r,a,o,l){s=r,e=o,t=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){i(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,u,h){let f=(a-r)/c-(o-r)/(c+u)+(o-a)/u,d=(o-a)/u-(l-a)/(u+h)+(l-o)/h;f*=u,d*=u,i(a,o,f,d)},calc:function(r){let a=r*r,o=a*r;return s+e*r+t*a+n*o}}}var Ad=new R,Rd=new R,Dh=new Au,Nh=new Au,Fh=new Au,Is=class extends Zn{constructor(e=[],t=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new R){let n=t,i=this.points,r=i.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,u;this.closed||o>0?c=i[(o-1)%r]:(Rd.subVectors(i[0],i[1]).add(i[0]),c=Rd);let h=i[o%r],f=i[(o+1)%r];if(this.closed||o+2<r?u=i[(o+2)%r]:(Ad.subVectors(i[r-1],i[r-2]).add(i[r-1]),u=Ad),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(h),d),x=Math.pow(h.distanceToSquared(f),d),m=Math.pow(f.distanceToSquared(u),d);x<1e-4&&(x=1),p<1e-4&&(p=x),m<1e-4&&(m=x),Dh.initNonuniformCatmullRom(c.x,h.x,f.x,u.x,p,x,m),Nh.initNonuniformCatmullRom(c.y,h.y,f.y,u.y,p,x,m),Fh.initNonuniformCatmullRom(c.z,h.z,f.z,u.z,p,x,m)}else this.curveType==="catmullrom"&&(Dh.initCatmullRom(c.x,h.x,f.x,u.x,this.tension),Nh.initCatmullRom(c.y,h.y,f.y,u.y,this.tension),Fh.initCatmullRom(c.z,h.z,f.z,u.z,this.tension));return n.set(Dh.calc(l),Nh.calc(l),Fh.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new R().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Cd(s,e,t,n,i){let r=(n-e)*.5,a=(i-t)*.5,o=s*s,l=s*o;return(2*t-2*n+r+a)*l+(-3*t+3*n-2*r-a)*o+r*s+t}function z0(s,e){let t=1-s;return t*t*e}function k0(s,e){return 2*(1-s)*s*e}function B0(s,e){return s*s*e}function Ca(s,e,t,n){return z0(s,e)+k0(s,t)+B0(s,n)}function H0(s,e){let t=1-s;return t*t*t*e}function G0(s,e){let t=1-s;return 3*t*t*s*e}function V0(s,e){return 3*(1-s)*s*s*e}function W0(s,e){return s*s*s*e}function Pa(s,e,t,n,i){return H0(s,e)+G0(s,t)+V0(s,n)+W0(s,i)}var Va=class extends Zn{constructor(e=new ae,t=new ae,n=new ae,i=new ae){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new ae){let n=t,i=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Pa(e,i.x,r.x,a.x,o.x),Pa(e,i.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},_c=class extends Zn{constructor(e=new R,t=new R,n=new R,i=new R){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new R){let n=t,i=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Pa(e,i.x,r.x,a.x,o.x),Pa(e,i.y,r.y,a.y,o.y),Pa(e,i.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Wa=class extends Zn{constructor(e=new ae,t=new ae){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ae){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ae){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Mc=class extends Zn{constructor(e=new R,t=new R){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new R){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new R){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},qa=class extends Zn{constructor(e=new ae,t=new ae,n=new ae){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new ae){let n=t,i=this.v0,r=this.v1,a=this.v2;return n.set(Ca(e,i.x,r.x,a.x),Ca(e,i.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Xa=class extends Zn{constructor(e=new R,t=new R,n=new R){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new R){let n=t,i=this.v0,r=this.v1,a=this.v2;return n.set(Ca(e,i.x,r.x,a.x),Ca(e,i.y,r.y,a.y),Ca(e,i.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ss=class extends Zn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ae){let n=t,i=this.points,r=(i.length-1)*e,a=Math.floor(r),o=r-a,l=i[a===0?a:a-1],c=i[a],u=i[a>i.length-2?i.length-1:a+1],h=i[a>i.length-3?i.length-1:a+2];return n.set(Cd(o,l.x,c.x,u.x,h.x),Cd(o,l.y,c.y,u.y,h.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new ae().fromArray(i))}return this}},Sc=Object.freeze({__proto__:null,ArcCurve:yc,CatmullRomCurve3:Is,CubicBezierCurve:Va,CubicBezierCurve3:_c,EllipseCurve:$r,LineCurve:Wa,LineCurve3:Mc,QuadraticBezierCurve:qa,QuadraticBezierCurve3:Xa,SplineCurve:ss}),wc=class extends Zn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Sc[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),i=this.getCurveLengths(),r=0;for(;r<i.length;){if(i[r]>=n){let a=i[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,i=this.curves.length;n<i;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let i=0,r=this.curves;i<r.length;i++){let a=r[i],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){let u=l[c];n&&n.equals(u)||(t.push(u),n=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(i.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let i=this.curves[t];e.curves.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(new Sc[i.type]().fromJSON(i))}return this.cacheLengths=null,this}},nr=class extends wc{constructor(e){super(),this.type="Path",this.currentPoint=new ae,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Wa(this.currentPoint.clone(),new ae(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,i){let r=new qa(this.currentPoint.clone(),new ae(e,t),new ae(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(e,t,n,i,r,a){let o=new Va(this.currentPoint.clone(),new ae(e,t),new ae(n,i),new ae(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new ss(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,i,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,n,i,r,a),this}absarc(e,t,n,i,r,a){return this.absellipse(e,t,n,n,i,r,a),this}ellipse(e,t,n,i,r,a,o,l){let c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+c,t+u,n,i,r,a,o,l),this}absellipse(e,t,n,i,r,a,o,l){let c=new $r(e,t,n,i,r,a,o,l);if(this.curves.length>0){let h=c.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(c);let u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},rs=class extends nr{constructor(e){super(e),this.uuid=Mi(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,i=this.holes.length;n<i;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let i=this.holes[t];e.holes.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(new nr().fromJSON(i))}return this}};function q0(s,e,t=2){let n=e&&e.length,i=n?e[0]*t:s.length,r=Tp(s,0,i,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=J0(s,e,r,t)),s.length>80*t){o=s[0],l=s[1];let u=o,h=l;for(let f=t;f<i;f+=t){let d=s[f],p=s[f+1];d<o&&(o=d),p<l&&(l=p),d>u&&(u=d),p>h&&(h=p)}c=Math.max(u-o,h-l),c=c!==0?32767/c:0}return ja(r,a,t,o,l,c,0),a}function Tp(s,e,t,n,i){let r;if(i===og(s,e,t,n)>0)for(let a=e;a<t;a+=n)r=Pd(a/n|0,s[a],s[a+1],r);else for(let a=t-n;a>=e;a-=n)r=Pd(a/n|0,s[a],s[a+1],r);return r&&Zr(r,r.next)&&(Ya(r),r=r.next),r}function ir(s,e){if(!s)return s;e||(e=s);let t=s,n;do if(n=!1,!t.steiner&&(Zr(t,t.next)||Xt(t.prev,t,t.next)===0)){if(Ya(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function ja(s,e,t,n,i,r,a){if(!s)return;!a&&r&&tg(s,n,i,r);let o=s;for(;s.prev!==s.next;){let l=s.prev,c=s.next;if(r?j0(s,n,i,r):X0(s)){e.push(l.i,s.i,c.i),Ya(s),s=c.next,o=c.next;continue}if(s=c,s===o){a?a===1?(s=K0(ir(s),e),ja(s,e,t,n,i,r,2)):a===2&&Y0(s,e,t,n,i,r):ja(ir(s),e,t,n,i,r,1);break}}}function X0(s){let e=s.prev,t=s,n=s.next;if(Xt(e,t,n)>=0)return!1;let i=e.x,r=t.x,a=n.x,o=e.y,l=t.y,c=n.y,u=Math.min(i,r,a),h=Math.min(o,l,c),f=Math.max(i,r,a),d=Math.max(o,l,c),p=n.next;for(;p!==e;){if(p.x>=u&&p.x<=f&&p.y>=h&&p.y<=d&&Ea(i,o,r,l,a,c,p.x,p.y)&&Xt(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function j0(s,e,t,n){let i=s.prev,r=s,a=s.next;if(Xt(i,r,a)>=0)return!1;let o=i.x,l=r.x,c=a.x,u=i.y,h=r.y,f=a.y,d=Math.min(o,l,c),p=Math.min(u,h,f),x=Math.max(o,l,c),m=Math.max(u,h,f),g=Wh(d,p,e,t,n),b=Wh(x,m,e,t,n),_=s.prevZ,y=s.nextZ;for(;_&&_.z>=g&&y&&y.z<=b;){if(_.x>=d&&_.x<=x&&_.y>=p&&_.y<=m&&_!==i&&_!==a&&Ea(o,u,l,h,c,f,_.x,_.y)&&Xt(_.prev,_,_.next)>=0||(_=_.prevZ,y.x>=d&&y.x<=x&&y.y>=p&&y.y<=m&&y!==i&&y!==a&&Ea(o,u,l,h,c,f,y.x,y.y)&&Xt(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;_&&_.z>=g;){if(_.x>=d&&_.x<=x&&_.y>=p&&_.y<=m&&_!==i&&_!==a&&Ea(o,u,l,h,c,f,_.x,_.y)&&Xt(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;y&&y.z<=b;){if(y.x>=d&&y.x<=x&&y.y>=p&&y.y<=m&&y!==i&&y!==a&&Ea(o,u,l,h,c,f,y.x,y.y)&&Xt(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function K0(s,e){let t=s;do{let n=t.prev,i=t.next.next;!Zr(n,i)&&Rp(n,t,t.next,i)&&Ka(n,i)&&Ka(i,n)&&(e.push(n.i,t.i,i.i),Ya(t),Ya(t.next),t=s=i),t=t.next}while(t!==s);return ir(t)}function Y0(s,e,t,n,i,r){let a=s;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&sg(a,o)){let l=Cp(a,o);a=ir(a,a.next),l=ir(l,l.next),ja(a,e,t,n,i,r,0),ja(l,e,t,n,i,r,0);return}o=o.next}a=a.next}while(a!==s)}function J0(s,e,t,n){let i=[];for(let r=0,a=e.length;r<a;r++){let o=e[r]*n,l=r<a-1?e[r+1]*n:s.length,c=Tp(s,o,l,n,!1);c===c.next&&(c.steiner=!0),i.push(ig(c))}i.sort($0);for(let r=0;r<i.length;r++)t=Z0(i[r],t);return t}function $0(s,e){let t=s.x-e.x;if(t===0&&(t=s.y-e.y,t===0)){let n=(s.next.y-s.y)/(s.next.x-s.x),i=(e.next.y-e.y)/(e.next.x-e.x);t=n-i}return t}function Z0(s,e){let t=Q0(s,e);if(!t)return e;let n=Cp(t,s);return ir(n,n.next),ir(t,t.next)}function Q0(s,e){let t=e,n=s.x,i=s.y,r=-1/0,a;if(Zr(s,t))return t;do{if(Zr(s,t.next))return t.next;if(i<=t.y&&i>=t.next.y&&t.next.y!==t.y){let h=t.x+(i-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(h<=n&&h>r&&(r=h,a=t.x<t.next.x?t:t.next,h===n))return a}t=t.next}while(t!==e);if(!a)return null;let o=a,l=a.x,c=a.y,u=1/0;t=a;do{if(n>=t.x&&t.x>=l&&n!==t.x&&Ap(i<c?n:r,i,l,c,i<c?r:n,i,t.x,t.y)){let h=Math.abs(i-t.y)/(n-t.x);Ka(t,s)&&(h<u||h===u&&(t.x>a.x||t.x===a.x&&eg(a,t)))&&(a=t,u=h)}t=t.next}while(t!==o);return a}function eg(s,e){return Xt(s.prev,s,e.prev)<0&&Xt(e.next,s,s.next)<0}function tg(s,e,t,n){let i=s;do i.z===0&&(i.z=Wh(i.x,i.y,e,t,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,ng(i)}function ng(s){let e,t=1;do{let n=s,i;s=null;let r=null;for(e=0;n;){e++;let a=n,o=0;for(let c=0;c<t&&(o++,a=a.nextZ,!!a);c++);let l=t;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(i=n,n=n.nextZ,o--):(i=a,a=a.nextZ,l--),r?r.nextZ=i:s=i,i.prevZ=r,r=i;n=a}r.nextZ=null,t*=2}while(e>1);return s}function Wh(s,e,t,n,i){return s=(s-t)*i|0,e=(e-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,s|e<<1}function ig(s){let e=s,t=s;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==s);return t}function Ap(s,e,t,n,i,r,a,o){return(i-a)*(e-o)>=(s-a)*(r-o)&&(s-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(i-a)*(n-o)}function Ea(s,e,t,n,i,r,a,o){return!(s===a&&e===o)&&Ap(s,e,t,n,i,r,a,o)}function sg(s,e){return s.next.i!==e.i&&s.prev.i!==e.i&&!rg(s,e)&&(Ka(s,e)&&Ka(e,s)&&ag(s,e)&&(Xt(s.prev,s,e.prev)||Xt(s,e.prev,e))||Zr(s,e)&&Xt(s.prev,s,s.next)>0&&Xt(e.prev,e,e.next)>0)}function Xt(s,e,t){return(e.y-s.y)*(t.x-e.x)-(e.x-s.x)*(t.y-e.y)}function Zr(s,e){return s.x===e.x&&s.y===e.y}function Rp(s,e,t,n){let i=tc(Xt(s,e,t)),r=tc(Xt(s,e,n)),a=tc(Xt(t,n,s)),o=tc(Xt(t,n,e));return!!(i!==r&&a!==o||i===0&&ec(s,t,e)||r===0&&ec(s,n,e)||a===0&&ec(t,s,n)||o===0&&ec(t,e,n))}function ec(s,e,t){return e.x<=Math.max(s.x,t.x)&&e.x>=Math.min(s.x,t.x)&&e.y<=Math.max(s.y,t.y)&&e.y>=Math.min(s.y,t.y)}function tc(s){return s>0?1:s<0?-1:0}function rg(s,e){let t=s;do{if(t.i!==s.i&&t.next.i!==s.i&&t.i!==e.i&&t.next.i!==e.i&&Rp(t,t.next,s,e))return!0;t=t.next}while(t!==s);return!1}function Ka(s,e){return Xt(s.prev,s,s.next)<0?Xt(s,e,s.next)>=0&&Xt(s,s.prev,e)>=0:Xt(s,e,s.prev)<0||Xt(s,s.next,e)<0}function ag(s,e){let t=s,n=!1,i=(s.x+e.x)/2,r=(s.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&i<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==s);return n}function Cp(s,e){let t=qh(s.i,s.x,s.y),n=qh(e.i,e.x,e.y),i=s.next,r=e.prev;return s.next=e,e.prev=s,t.next=i,i.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Pd(s,e,t,n){let i=qh(s,e,t);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function Ya(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function qh(s,e,t){return{i:s,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function og(s,e,t,n){let i=0;for(let r=e,a=t-n;r<t;r+=n)i+=(s[a]-s[r])*(s[r+1]+s[a+1]),a=r;return i}var Xh=class{static triangulate(e,t,n=2){return q0(e,t,n)}},Ks=class s{static area(e){let t=e.length,n=0;for(let i=t-1,r=0;r<t;i=r++)n+=e[i].x*e[r].y-e[r].x*e[i].y;return n*.5}static isClockWise(e){return s.area(e)<0}static triangulateShape(e,t){let n=[],i=[],r=[];Id(e),Ld(n,e);let a=e.length;t.forEach(Id);for(let l=0;l<t.length;l++)i.push(a),a+=t[l].length,Ld(n,t[l]);let o=Xh.triangulate(n,i);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function Id(s){let e=s.length;e>2&&s[e-1].equals(s[0])&&s.pop()}function Ld(s,e){for(let t=0;t<e.length;t++)s.push(e[t].x),s.push(e[t].y)}var Ls=class s extends rt{constructor(e=new rs([new ae(.5,.5),new ae(-.5,.5),new ae(-.5,-.5),new ae(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,i=[],r=[];for(let o=0,l=e.length;o<l;o++){let c=e[o];a(c)}this.setAttribute("position",new Re(i,3)),this.setAttribute("uv",new Re(r,2)),this.computeVertexNormals();function a(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,h=t.depth!==void 0?t.depth:1,f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,p=t.bevelSize!==void 0?t.bevelSize:d-.1,x=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,g=t.extrudePath,b=t.UVGenerator!==void 0?t.UVGenerator:cg,_,y=!1,M,w,v,S;if(g){_=g.getSpacedPoints(u),y=!0,f=!1;let ne=g.isCatmullRomCurve3?g.closed:!1;M=g.computeFrenetFrames(u,ne),w=new R,v=new R,S=new R}f||(m=0,d=0,p=0,x=0);let C=o.extractPoints(c),A=C.shape,I=C.holes;if(!Ks.isClockWise(A)){A=A.reverse();for(let ne=0,xe=I.length;ne<xe;ne++){let pe=I[ne];Ks.isClockWise(pe)&&(I[ne]=pe.reverse())}}function O(ne){let pe=10000000000000001e-36,De=ne[0];for(let Te=1;Te<=ne.length;Te++){let et=Te%ne.length,Be=ne[et],ht=Be.x-De.x,pt=Be.y-De.y,vt=ht*ht+pt*pt,H=Math.max(Math.abs(Be.x),Math.abs(Be.y),Math.abs(De.x),Math.abs(De.y)),rn=pe*H*H;if(vt<=rn){ne.splice(et,1),Te--;continue}De=Be}}O(A),I.forEach(O);let P=I.length,F=A;for(let ne=0;ne<P;ne++){let xe=I[ne];A=A.concat(xe)}function U(ne,xe,pe){return xe||Ke("ExtrudeGeometry: vec does not exist"),ne.clone().addScaledVector(xe,pe)}let D=A.length;function V(ne,xe,pe){let De,Te,et,Be=ne.x-xe.x,ht=ne.y-xe.y,pt=pe.x-ne.x,vt=pe.y-ne.y,H=Be*Be+ht*ht,rn=Be*vt-ht*pt;if(Math.abs(rn)>Number.EPSILON){let lt=Math.sqrt(H),It=Math.sqrt(pt*pt+vt*vt),Me=xe.x-ht/lt,$t=xe.y+Be/lt,je=pe.x-vt/It,Ye=pe.y+pt/It,L=((je-Me)*vt-(Ye-$t)*pt)/(Be*vt-ht*pt);De=Me+Be*L-ne.x,Te=$t+ht*L-ne.y;let E=De*De+Te*Te;if(E<=2)return new ae(De,Te);et=Math.sqrt(E/2)}else{let lt=!1;Be>Number.EPSILON?pt>Number.EPSILON&&(lt=!0):Be<-Number.EPSILON?pt<-Number.EPSILON&&(lt=!0):Math.sign(ht)===Math.sign(vt)&&(lt=!0),lt?(De=-ht,Te=Be,et=Math.sqrt(H)):(De=Be,Te=ht,et=Math.sqrt(H/2))}return new ae(De/et,Te/et)}let k=[];for(let ne=0,xe=F.length,pe=xe-1,De=ne+1;ne<xe;ne++,pe++,De++)pe===xe&&(pe=0),De===xe&&(De=0),k[ne]=V(F[ne],F[pe],F[De]);let G=[],W,ee=k.concat();for(let ne=0,xe=P;ne<xe;ne++){let pe=I[ne];W=[];for(let De=0,Te=pe.length,et=Te-1,Be=De+1;De<Te;De++,et++,Be++)et===Te&&(et=0),Be===Te&&(Be=0),W[De]=V(pe[De],pe[et],pe[Be]);G.push(W),ee=ee.concat(W)}let he;if(m===0)he=Ks.triangulateShape(F,I);else{let ne=[],xe=[];for(let pe=0;pe<m;pe++){let De=pe/m,Te=d*Math.cos(De*Math.PI/2),et=p*Math.sin(De*Math.PI/2)+x;for(let Be=0,ht=F.length;Be<ht;Be++){let pt=U(F[Be],k[Be],et);Le(pt.x,pt.y,-Te),De===0&&ne.push(pt)}for(let Be=0,ht=P;Be<ht;Be++){let pt=I[Be];W=G[Be];let vt=[];for(let H=0,rn=pt.length;H<rn;H++){let lt=U(pt[H],W[H],et);Le(lt.x,lt.y,-Te),De===0&&vt.push(lt)}De===0&&xe.push(vt)}}he=Ks.triangulateShape(ne,xe)}let q=he.length,ie=p+x;for(let ne=0;ne<D;ne++){let xe=f?U(A[ne],ee[ne],ie):A[ne];y?(v.copy(M.normals[0]).multiplyScalar(xe.x),w.copy(M.binormals[0]).multiplyScalar(xe.y),S.copy(_[0]).add(v).add(w),Le(S.x,S.y,S.z)):Le(xe.x,xe.y,0)}for(let ne=1;ne<=u;ne++)for(let xe=0;xe<D;xe++){let pe=f?U(A[xe],ee[xe],ie):A[xe];y?(v.copy(M.normals[ne]).multiplyScalar(pe.x),w.copy(M.binormals[ne]).multiplyScalar(pe.y),S.copy(_[ne]).add(v).add(w),Le(S.x,S.y,S.z)):Le(pe.x,pe.y,h/u*ne)}for(let ne=m-1;ne>=0;ne--){let xe=ne/m,pe=d*Math.cos(xe*Math.PI/2),De=p*Math.sin(xe*Math.PI/2)+x;for(let Te=0,et=F.length;Te<et;Te++){let Be=U(F[Te],k[Te],De);Le(Be.x,Be.y,h+pe)}for(let Te=0,et=I.length;Te<et;Te++){let Be=I[Te];W=G[Te];for(let ht=0,pt=Be.length;ht<pt;ht++){let vt=U(Be[ht],W[ht],De);y?Le(vt.x,vt.y+_[u-1].y,_[u-1].x+pe):Le(vt.x,vt.y,h+pe)}}}ue(),_e();function ue(){let ne=i.length/3;if(f){let xe=0,pe=D*xe;for(let De=0;De<q;De++){let Te=he[De];dt(Te[2]+pe,Te[1]+pe,Te[0]+pe)}xe=u+m*2,pe=D*xe;for(let De=0;De<q;De++){let Te=he[De];dt(Te[0]+pe,Te[1]+pe,Te[2]+pe)}}else{for(let xe=0;xe<q;xe++){let pe=he[xe];dt(pe[2],pe[1],pe[0])}for(let xe=0;xe<q;xe++){let pe=he[xe];dt(pe[0]+D*u,pe[1]+D*u,pe[2]+D*u)}}n.addGroup(ne,i.length/3-ne,0)}function _e(){let ne=i.length/3,xe=0;fe(F,xe),xe+=F.length;for(let pe=0,De=I.length;pe<De;pe++){let Te=I[pe];fe(Te,xe),xe+=Te.length}n.addGroup(ne,i.length/3-ne,1)}function fe(ne,xe){let pe=ne.length;for(;--pe>=0;){let De=pe,Te=pe-1;Te<0&&(Te=ne.length-1);for(let et=0,Be=u+m*2;et<Be;et++){let ht=D*et,pt=D*(et+1),vt=xe+De+ht,H=xe+Te+ht,rn=xe+Te+pt,lt=xe+De+pt;Ge(vt,H,rn,lt)}}}function Le(ne,xe,pe){l.push(ne),l.push(xe),l.push(pe)}function dt(ne,xe,pe){$e(ne),$e(xe),$e(pe);let De=i.length/3,Te=b.generateTopUV(n,i,De-3,De-2,De-1);tt(Te[0]),tt(Te[1]),tt(Te[2])}function Ge(ne,xe,pe,De){$e(ne),$e(xe),$e(De),$e(xe),$e(pe),$e(De);let Te=i.length/3,et=b.generateSideWallUV(n,i,Te-6,Te-3,Te-2,Te-1);tt(et[0]),tt(et[1]),tt(et[3]),tt(et[1]),tt(et[2]),tt(et[3])}function $e(ne){i.push(l[ne*3+0]),i.push(l[ne*3+1]),i.push(l[ne*3+2])}function tt(ne){r.push(ne.x),r.push(ne.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return lg(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];n.push(o)}let i=e.options.extrudePath;return i!==void 0&&(e.options.extrudePath=new Sc[i.type]().fromJSON(i)),new s(n,e.options)}},cg={generateTopUV:function(s,e,t,n,i){let r=e[t*3],a=e[t*3+1],o=e[n*3],l=e[n*3+1],c=e[i*3],u=e[i*3+1];return[new ae(r,a),new ae(o,l),new ae(c,u)]},generateSideWallUV:function(s,e,t,n,i,r){let a=e[t*3],o=e[t*3+1],l=e[t*3+2],c=e[n*3],u=e[n*3+1],h=e[n*3+2],f=e[i*3],d=e[i*3+1],p=e[i*3+2],x=e[r*3],m=e[r*3+1],g=e[r*3+2];return Math.abs(o-u)<Math.abs(a-c)?[new ae(a,1-l),new ae(c,1-h),new ae(f,1-p),new ae(x,1-g)]:[new ae(o,1-l),new ae(u,1-h),new ae(d,1-p),new ae(m,1-g)]}};function lg(s,e,t){if(t.shapes=[],Array.isArray(s))for(let n=0,i=s.length;n<i;n++){let r=s[n];t.shapes.push(r.uuid)}else t.shapes.push(s.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var as=class s extends bc{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new s(e.radius,e.detail)}},Di=class s extends rt{constructor(e=[new ae(0,-.5),new ae(.5,0),new ae(0,.5)],t=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:i},t=Math.floor(t),i=st(i,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],u=1/t,h=new R,f=new ae,d=new R,p=new R,x=new R,m=0,g=0;for(let b=0;b<=e.length-1;b++)switch(b){case 0:m=e[b+1].x-e[b].x,g=e[b+1].y-e[b].y,d.x=g*1,d.y=-m,d.z=g*0,x.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case e.length-1:x.normalize(),l.push(x.x,x.y,x.z);break;default:m=e[b+1].x-e[b].x,g=e[b+1].y-e[b].y,d.x=g*1,d.y=-m,d.z=g*0,p.copy(d),d.x+=x.x,d.y+=x.y,d.z+=x.z,d.normalize(),l.push(d.x,d.y,d.z),x.copy(p)}for(let b=0;b<=t;b++){let _=n+b*u*i,y=Math.sin(_),M=Math.cos(_);for(let w=0;w<=e.length-1;w++){h.x=e[w].x*y,h.y=e[w].y,h.z=e[w].x*M,a.push(h.x,h.y,h.z),f.x=b/t,f.y=w/(e.length-1),o.push(f.x,f.y);let v=l[3*w+0]*y,S=l[3*w+1],C=l[3*w+0]*M;c.push(v,S,C)}}for(let b=0;b<t;b++)for(let _=0;_<e.length-1;_++){let y=_+b*e.length,M=y,w=y+e.length,v=y+e.length+1,S=y+1;r.push(M,w,S),r.push(v,S,w)}this.setIndex(r),this.setAttribute("position",new Re(a,3)),this.setAttribute("uv",new Re(o,2)),this.setAttribute("normal",new Re(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.points,e.segments,e.phiStart,e.phiLength)}};var Ni=class s extends rt{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(i),c=o+1,u=l+1,h=e/o,f=t/l,d=[],p=[],x=[],m=[];for(let g=0;g<u;g++){let b=g*f-a;for(let _=0;_<c;_++){let y=_*h-r;p.push(y,-b,0),x.push(0,0,1),m.push(_/o),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let b=0;b<o;b++){let _=b+c*g,y=b+c*(g+1),M=b+1+c*(g+1),w=b+1+c*g;d.push(_,y,w),d.push(y,M,w)}this.setIndex(d),this.setAttribute("position",new Re(p,3)),this.setAttribute("normal",new Re(x,3)),this.setAttribute("uv",new Re(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.widthSegments,e.heightSegments)}},Ja=class s extends rt{constructor(e=.5,t=1,n=32,i=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:i,thetaStart:r,thetaLength:a},n=Math.max(3,n),i=Math.max(1,i);let o=[],l=[],c=[],u=[],h=e,f=(t-e)/i,d=new R,p=new ae;for(let x=0;x<=i;x++){for(let m=0;m<=n;m++){let g=r+m/n*a;d.x=h*Math.cos(g),d.y=h*Math.sin(g),l.push(d.x,d.y,d.z),c.push(0,0,1),p.x=(d.x/t+1)/2,p.y=(d.y/t+1)/2,u.push(p.x,p.y)}h+=f}for(let x=0;x<i;x++){let m=x*(n+1);for(let g=0;g<n;g++){let b=g+m,_=b,y=b+n+1,M=b+n+2,w=b+1;o.push(_,y,w),o.push(y,M,w)}}this.setIndex(o),this.setAttribute("position",new Re(l,3)),this.setAttribute("normal",new Re(c,3)),this.setAttribute("uv",new Re(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var Kt=class s extends rt{constructor(e=1,t=32,n=16,i=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,u=[],h=new R,f=new R,d=[],p=[],x=[],m=[];for(let g=0;g<=n;g++){let b=[],_=g/n,y=a+_*o,M=e*Math.cos(y),w=Math.sqrt(e*e-M*M),v=0;g===0&&a===0?v=.5/t:g===n&&l===Math.PI&&(v=-.5/t);for(let S=0;S<=t;S++){let C=S/t,A=i+C*r;h.x=-w*Math.cos(A),h.y=M,h.z=w*Math.sin(A),p.push(h.x,h.y,h.z),f.copy(h).normalize(),x.push(f.x,f.y,f.z),m.push(C+v,1-_),b.push(c++)}u.push(b)}for(let g=0;g<n;g++)for(let b=0;b<t;b++){let _=u[g][b+1],y=u[g][b],M=u[g+1][b],w=u[g+1][b+1];(g!==0||a>0)&&d.push(_,y,w),(g!==n-1||l<Math.PI)&&d.push(y,M,w)}this.setIndex(d),this.setAttribute("position",new Re(p,3)),this.setAttribute("normal",new Re(x,3)),this.setAttribute("uv",new Re(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Ds=class s extends rt{constructor(e=1,t=.4,n=12,i=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),i=Math.floor(i);let l=[],c=[],u=[],h=[],f=new R,d=new R,p=new R;for(let x=0;x<=n;x++){let m=a+x/n*o;for(let g=0;g<=i;g++){let b=g/i*r;d.x=(e+t*Math.cos(m))*Math.cos(b),d.y=(e+t*Math.cos(m))*Math.sin(b),d.z=t*Math.sin(m),c.push(d.x,d.y,d.z),f.x=e*Math.cos(b),f.y=e*Math.sin(b),p.subVectors(d,f).normalize(),u.push(p.x,p.y,p.z),h.push(g/i),h.push(x/n)}}for(let x=1;x<=n;x++)for(let m=1;m<=i;m++){let g=(i+1)*x+m-1,b=(i+1)*(x-1)+m-1,_=(i+1)*(x-1)+m,y=(i+1)*x+m;l.push(g,b,y),l.push(b,_,y)}this.setIndex(l),this.setAttribute("position",new Re(c,3)),this.setAttribute("normal",new Re(u,3)),this.setAttribute("uv",new Re(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};var sr=class s extends rt{constructor(e=new Xa(new R(-1,-1,0),new R(-1,1,0),new R(1,1,0)),t=64,n=1,i=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:i,closed:r};let a=e.computeFrenetFrames(t,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new R,l=new R,c=new ae,u=new R,h=[],f=[],d=[],p=[];x(),this.setIndex(p),this.setAttribute("position",new Re(h,3)),this.setAttribute("normal",new Re(f,3)),this.setAttribute("uv",new Re(d,2));function x(){for(let _=0;_<t;_++)m(_);m(r===!1?t:0),b(),g()}function m(_){u=e.getPointAt(_/t,u);let y=a.normals[_],M=a.binormals[_];for(let w=0;w<=i;w++){let v=w/i*Math.PI*2,S=Math.sin(v),C=-Math.cos(v);l.x=C*y.x+S*M.x,l.y=C*y.y+S*M.y,l.z=C*y.z+S*M.z,l.normalize(),f.push(l.x,l.y,l.z),o.x=u.x+n*l.x,o.y=u.y+n*l.y,o.z=u.z+n*l.z,h.push(o.x,o.y,o.z)}}function g(){for(let _=1;_<=t;_++)for(let y=1;y<=i;y++){let M=(i+1)*(_-1)+(y-1),w=(i+1)*_+(y-1),v=(i+1)*_+y,S=(i+1)*(_-1)+y;p.push(M,w,S),p.push(w,v,S)}}function b(){for(let _=0;_<=t;_++)for(let y=0;y<=i;y++)c.x=_/t,c.y=y/i,d.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new s(new Sc[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};function pr(s){let e={};for(let t in s){e[t]={};for(let n in s[t]){let i=s[t][n];if(Dd(i))i.isRenderTargetTexture?(ke("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone();else if(Array.isArray(i))if(Dd(i[0])){let r=[];for(let a=0,o=i.length;a<o;a++)r[a]=i[a].clone();e[t][n]=r}else e[t][n]=i.slice();else e[t][n]=i}}return e}function Pn(s){let e={};for(let t=0;t<s.length;t++){let n=pr(s[t]);for(let i in n)e[i]=n[i]}return e}function Dd(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function hg(s){let e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function Ru(s){let e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ot.workingColorSpace}var Pp={clone:pr,merge:Pn},ug=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,fg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,wn=class extends zn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=ug,this.fragmentShader=fg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=pr(e.uniforms),this.uniformsGroups=hg(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let a=this.uniforms[i].value;a&&a.isTexture?t.uniforms[i]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[i]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[i]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[i]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[i]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[i]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[i]={type:"m4",value:a.toArray()}:t.uniforms[i]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let i=e.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=t[i.value]||null;break;case"c":this.uniforms[n].value=new Fe().setHex(i.value);break;case"v2":this.uniforms[n].value=new ae().fromArray(i.value);break;case"v3":this.uniforms[n].value=new R().fromArray(i.value);break;case"v4":this.uniforms[n].value=new _t().fromArray(i.value);break;case"m3":this.uniforms[n].value=new Je().fromArray(i.value);break;case"m4":this.uniforms[n].value=new Ae().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Ec=class extends wn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},zt=class extends zn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Fe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Fe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=fo,this.normalScale=new ae(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new xn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Bn=class extends zt{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ae(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return st(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Fe(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Fe(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Fe(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return Ys('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){Ys('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var Qt=class extends zn{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Fe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Fe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=fo,this.normalScale=new ae(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new xn,this.combine=Oc,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Tc=class extends zn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=dp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Ac=class extends zn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function As(s,e){return!s||s.constructor===e?s:typeof e.BYTES_PER_ELEMENT=="number"?new e(s):Array.prototype.slice.call(s)}function Ta(s){return s!==void 0&&s.inTangents!==void 0&&s.outTangents!==void 0}function dg(s){function e(i,r){return s[i]-s[r]}let t=s.length,n=new Array(t);for(let i=0;i!==t;++i)n[i]=i;return n.sort(e),n}function Nd(s,e,t){let n=s.length,i=new s.constructor(n);for(let r=0,a=0;a!==n;++r){let o=t[r]*e;for(let l=0;l!==e;++l)i[a++]=s[o+l]}return i}function pg(s,e,t,n){let i=1,r=s[0];for(;r!==void 0&&r[n]===void 0;)r=s[i++];if(r===void 0)return;let a=r[n];if(a!==void 0)if(Array.isArray(a))do a=r[n],a!==void 0&&(e.push(r.time),t.push(...a)),r=s[i++];while(r!==void 0);else if(a.toArray!==void 0)do a=r[n],a!==void 0&&(e.push(r.time),a.toArray(t,t.length)),r=s[i++];while(r!==void 0);else do a=r[n],a!==void 0&&(e.push(r.time),t.push(a)),r=s[i++];while(r!==void 0)}var Fi=class{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<i)){for(let o=n+2;;){if(i===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=i,i=t[++n],e<i)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(i=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i;for(let a=0;a!==i;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Rc=class extends Fi{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Bh,endingEnd:Bh}}intervalChanged_(e,t,n){let i=this.parameterPositions,r=e-2,a=e+1,o=i[r],l=i[a];if(o===void 0)switch(this.getSettings_().endingStart){case Hh:r=e,o=2*t-n;break;case Gh:r=i.length-2,o=t+i[r]-i[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Hh:a=e,l=2*n-t;break;case Gh:a=1,l=n+i[1]-i[0];break;default:a=e-1,l=t}let c=(n-t)*.5,u=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=this._offsetPrev,h=this._offsetNext,f=this._weightPrev,d=this._weightNext,p=(n-t)/(i-t),x=p*p,m=x*p,g=-f*m+2*f*x-f*p,b=(1+f)*m+(-1.5-2*f)*x+(-.5+f)*p+1,_=(-1-d)*m+(1.5+d)*x+.5*p,y=d*m-d*x;for(let M=0;M!==o;++M)r[M]=g*a[u+M]+b*a[c+M]+_*a[l+M]+y*a[h+M];return r}},Cc=class extends Fi{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=(n-t)/(i-t),h=1-u;for(let f=0;f!==o;++f)r[f]=a[c+f]*h+a[l+f]*u;return r}},Pc=class extends Fi{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}},Ic=class extends Fi{interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=this.inTangents,h=this.outTangents;if(!u||!h){let p=(n-t)/(i-t),x=1-p;for(let m=0;m!==o;++m)r[m]=a[c+m]*x+a[l+m]*p;return r}let f=o*2,d=e-1;for(let p=0;p!==o;++p){let x=a[c+p],m=a[l+p],g=d*f+p*2,b=h[g],_=h[g+1],y=e*f+p*2,M=u[y],w=u[y+1],v=gg(n,t,b,M,i);r[p]=Ip(v,x,_,w,m)}return r}};function Ip(s,e,t,n,i){let r=1-s;return r*r*r*e+3*r*r*s*t+3*r*s*s*n+s*s*s*i}function mg(s,e,t,n,i){let r=1-s;return 3*r*r*(t-e)+6*r*s*(n-t)+3*s*s*(i-n)}function gg(s,e,t,n,i){let r=(s-e)/(i-e);for(let a=0;a<8;a++){let o=Ip(r,e,t,n,i)-s;if(Math.abs(o)<1e-10)break;let l=mg(r,e,t,n,i);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var Wn=class{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=As(t,this.TimeBufferType),this.values=As(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:As(e.times,Array),values:As(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i),Ta(e.settings)&&(n.settings={inTangents:As(e.settings.inTangents,Array),outTangents:As(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Pc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Cc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Rc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Ic(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Js:t=this.InterpolantFactoryMethodDiscrete;break;case $s:t=this.InterpolantFactoryMethodLinear;break;case sc:t=this.InterpolantFactoryMethodSmooth;break;case kh:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return ke("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Js;case this.InterpolantFactoryMethodLinear:return $s;case this.InterpolantFactoryMethodSmooth:return sc;case this.InterpolantFactoryMethodBezier:return kh}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e;Ta(this.settings)&&(Fd(this.settings.inTangents,e),Fd(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e;Ta(this.settings)&&(Ud(this.settings.inTangents,e),Ud(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,i=n.length,r=0,a=i-1;for(;r!==i&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==i){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Ke("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,i=this.values,r=n.length;r===0&&(Ke("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){Ke("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){Ke("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(i!==void 0&&t0(i))for(let o=0,l=i.length;o!==l;++o){let c=i[o];if(isNaN(c)){Ke("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===sc,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],u=e[o+1];if(c!==u&&(o!==1||c!==e[0]))if(i)l=!0;else{let h=o*n,f=h-n,d=h+n;for(let p=0;p!==n;++p){let x=t[h+p];if(x!==t[f+p]||x!==t[d+p]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let h=o*n,f=a*n;for(let d=0;d!==n;++d)t[f+d]=t[h+d]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,Ta(this.settings)&&(i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),i}};function Fd(s,e){for(let t=0,n=s.length;t!==n;t+=2)s[t]+=e}function Ud(s,e){for(let t=0,n=s.length;t!==n;t+=2)s[t]*=e}Wn.prototype.ValueTypeName="";Wn.prototype.TimeBufferType=Float32Array;Wn.prototype.ValueBufferType=Float32Array;Wn.prototype.DefaultInterpolation=$s;var os=class extends Wn{constructor(e,t,n){super(e,t,n)}};os.prototype.ValueTypeName="bool";os.prototype.ValueBufferType=Array;os.prototype.DefaultInterpolation=Js;os.prototype.InterpolantFactoryMethodLinear=void 0;os.prototype.InterpolantFactoryMethodSmooth=void 0;var $a=class extends Wn{constructor(e,t,n,i){super(e,t,n,i)}};$a.prototype.ValueTypeName="color";var cs=class extends Wn{constructor(e,t,n,i){super(e,t,n,i)}};cs.prototype.ValueTypeName="number";var Lc=class extends Fi{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(i-t),c=e*o;for(let u=c+o;c!==u;c+=4)ut.slerpFlat(r,0,a,c-o,a,c,l);return r}},ls=class extends Wn{constructor(e,t,n,i){super(e,t,n,i)}InterpolantFactoryMethodLinear(e){return new Lc(this.times,this.values,this.getValueSize(),e)}};ls.prototype.ValueTypeName="quaternion";ls.prototype.InterpolantFactoryMethodSmooth=void 0;var hs=class extends Wn{constructor(e,t,n){super(e,t,n)}};hs.prototype.ValueTypeName="string";hs.prototype.ValueBufferType=Array;hs.prototype.DefaultInterpolation=Js;hs.prototype.InterpolantFactoryMethodLinear=void 0;hs.prototype.InterpolantFactoryMethodSmooth=void 0;var Ns=class extends Wn{constructor(e,t,n,i){super(e,t,n,i)}};Ns.prototype.ValueTypeName="vector";var Za=class{constructor(e="",t=-1,n=[],i=fp){this.name=e,this.tracks=n,this.duration=t,this.blendMode=i,this.uuid=Mi(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,i=1/(e.fps||1);for(let a=0,o=n.length;a!==o;++a)t.push(vg(n[a]).scale(i));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],n=e.tracks,i={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,a=n.length;r!==a;++r)t.push(Wn.toJSON(n[r]));return i}static CreateFromMorphTargetSequence(e,t,n,i){let r=t.length,a=[];for(let o=0;o<r;o++){let l=[],c=[];l.push((o+r-1)%r,o,(o+1)%r),c.push(0,1,0);let u=dg(l);l=Nd(l,1,u),c=Nd(c,1,u),!i&&l[0]===0&&(l.push(r),c.push(c[0])),a.push(new cs(".morphTargetInfluences["+t[o].name+"]",l,c).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let i=e;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===t)return n[i];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let i={},r=/^([\w-]*?)([\d]+)$/;for(let o=0,l=e.length;o<l;o++){let c=e[o],u=c.name.match(r);if(u&&u.length>1){let h=u[1],f=i[h];f||(i[h]=f=[]),f.push(c)}}let a=[];for(let o in i)a.push(this.CreateFromMorphTargetSequence(o,i[o],t,n));return a}resetDuration(){let e=this.tracks,t=0;for(let n=0,i=e.length;n!==i;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function xg(s){switch(s.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return cs;case"vector":case"vector2":case"vector3":case"vector4":return Ns;case"color":return $a;case"quaternion":return ls;case"bool":case"boolean":return os;case"string":return hs}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+s)}function vg(s){if(s.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=xg(s.type);if(s.times===void 0){let n=[],i=[];pg(s.keys,n,i,"value"),s.times=n,s.values=i}let t;return e.parse!==void 0?t=e.parse(s):t=new e(s.name,s.times,s.values,s.interpolation),Ta(s.settings)&&(t.settings={inTangents:As(s.settings.inTangents,Float32Array),outTangents:As(s.settings.outTangents,Float32Array)}),t}var Pi={enabled:!1,files:{},add:function(s,e){this.enabled!==!1&&(Od(s)||(this.files[s]=e))},get:function(s){if(this.enabled!==!1&&!Od(s))return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}};function Od(s){try{let e=s.slice(s.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var Dc=class{constructor(e,t,n){let i=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(u){o++,r===!1&&i.onStart!==void 0&&i.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,i.onProgress!==void 0&&i.onProgress(u,a,o),a===o&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(u){i.onError!==void 0&&i.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){let h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,f=c.length;h<f;h+=2){let d=c[h],p=c[h+1];if(d.global&&(d.lastIndex=0),d.test(u))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Lp=new Dc,Ui=class{constructor(e){this.manager=e!==void 0?e:Lp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,r){n.load(e,i,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Ui.DEFAULT_MATERIAL_NAME="__DEFAULT";var Zi={},jh=class extends Error{constructor(e,t){super(e),this.response=t}},Qr=class extends Ui{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=Pi.get(`file:${e}`);if(r!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0);return}if(Zi[e]!==void 0){Zi[e].push({onLoad:t,onProgress:n,onError:i});return}Zi[e]=[],Zi[e].push({onLoad:t,onProgress:n,onError:i});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,l=this.responseType;fetch(a).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&ke("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let u=Zi[e],h=c.body.getReader(),f=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),d=f?parseInt(f):0,p=d!==0,x=0,m=new ReadableStream({start(g){b();function b(){h.read().then(({done:_,value:y})=>{if(_)g.close();else{x+=y.byteLength;let M=new ProgressEvent("progress",{lengthComputable:p,loaded:x,total:d});for(let w=0,v=u.length;w<v;w++){let S=u[w];S.onProgress&&S.onProgress(M)}g.enqueue(y),b()}},_=>{g.error(_)})}}});return new Response(m)}else throw new jh(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(u=>new DOMParser().parseFromString(u,o));case"json":return c.json();default:if(o==="")return c.text();{let h=/charset="?([^;"\s]*)"?/i.exec(o),f=h&&h[1]?h[1].toLowerCase():void 0,d=new TextDecoder(f);return c.arrayBuffer().then(p=>d.decode(p))}}}).then(c=>{Pi.add(`file:${e}`,c);let u=Zi[e];delete Zi[e];for(let h=0,f=u.length;h<f;h++){let d=u[h];d.onLoad&&d.onLoad(c)}}).catch(c=>{let u=Zi[e];if(u===void 0)throw this.manager.itemError(e),c;delete Zi[e];for(let h=0,f=u.length;h<f;h++){let d=u[h];d.onError&&d.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Fr=new WeakMap,Nc=class extends Ui{constructor(e){super(e)}load(e,t,n,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=Pi.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let h=Fr.get(a);h===void 0&&(h=[],Fr.set(a,h)),h.push({onLoad:t,onError:i})}return a}let o=Gr("img");function l(){u(),t&&t(this);let h=Fr.get(this)||[];for(let f=0;f<h.length;f++){let d=h[f];d.onLoad&&d.onLoad(this)}Fr.delete(this),r.manager.itemEnd(e)}function c(h){u(),i&&i(h),Pi.remove(`image:${e}`);let f=Fr.get(this)||[];for(let d=0;d<f.length;d++){let p=f[d];p.onError&&p.onError(h)}Fr.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Pi.add(`image:${e}`,o),r.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}};var Qa=class extends Ui{constructor(e){super(e)}load(e,t,n,i){let r=new ln,a=new Nc(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,i),r}},rr=class extends Ot{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Fe(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},ar=class extends rr{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ot.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Fe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Uh=new Ae,zd=new R,kd=new R,ea=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ae(512,512),this.mapType=qn,this.map=null,this.mapPass=null,this.matrix=new Ae,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Cs,this._frameExtents=new ae(1,1),this._viewportCount=1,this._viewports=[new _t(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;zd.setFromMatrixPosition(e.matrixWorld),t.position.copy(zd),kd.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(kd),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,i){Uh.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Uh,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=i?i.z/r.x:1,o=i?i.w/r.y:1,l=i?i.x/r.x:0,c=i?i.y/r.y:0;e.coordinateSystem===Hr||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(Uh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},nc=new R,ic=new ut,Ci=new R,eo=class extends Ot{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ae,this.projectionMatrix=new Ae,this.projectionMatrixInverse=new Ae,this.coordinateSystem=ri,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(nc,ic,Ci),Ci.x===1&&Ci.y===1&&Ci.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(nc,ic,Ci.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(nc,ic,Ci),Ci.x===1&&Ci.y===1&&Ci.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(nc,ic,Ci.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Ts=new R,Bd=new ae,Hd=new ae,sn=class extends eo{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Zs*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Aa*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Zs*2*Math.atan(Math.tan(Aa*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Ts.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ts.x,Ts.y).multiplyScalar(-e/Ts.z),Ts.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ts.x,Ts.y).multiplyScalar(-e/Ts.z)}getViewSize(e,t){return this.getViewBounds(e,Bd,Hd),t.subVectors(Hd,Bd)}setViewOffset(e,t,n,i,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Aa*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,r=-.5*i,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*i/l,t-=a.offsetY*n/c,i*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Kh=class extends ea{constructor(){super(new sn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=Zs*2*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||i!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=i,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},to=class extends rr{constructor(e,t,n=0,i=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Ot.DEFAULT_UP),this.updateMatrix(),this.target=new Ot,this.distance=n,this.angle=i,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new Kh}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},Yh=class extends ea{constructor(){super(new sn(90,1,.5,500)),this.isPointLightShadow=!0}},no=class extends rr{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new Yh}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},or=class extends eo{constructor(e=-1,t=1,n=1,i=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-e,a=n+e,o=i+t,l=i-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Jh=class extends ea{constructor(){super(new or(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},us=class extends rr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ot.DEFAULT_UP),this.updateMatrix(),this.target=new Ot,this.shadow=new Jh}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var fs=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var Oh=new WeakMap,io=class extends Ui{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&ke("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&ke("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=Pi.get(`image-bitmap:${e}`);if(a!==void 0){if(r.manager.itemStart(e),a.then){a.then(c=>{Oh.has(a)===!0?(i&&i(Oh.get(a)),r.manager.itemError(e),r.manager.itemEnd(e)):(t&&t(c),r.manager.itemEnd(e))});return}setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);return}let o={};o.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",o.headers=this.requestHeader,o.priority=this.priority,o.cache=this.cache,o.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let l=fetch(e,o).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign({},r.options,{colorSpaceConversion:"none"}))}).then(function(c){return Pi.add(`image-bitmap:${e}`,c),t&&t(c),r.manager.itemEnd(e),c}).catch(function(c){i&&i(c),Oh.set(l,c),Pi.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});Pi.add(`image-bitmap:${e}`,l),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Ur=-90,Or=1,ta=class extends Ot{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new sn(Ur,Or,e,t);i.layers=this.layers,this.add(i);let r=new sn(Ur,Or,e,t);r.layers=this.layers,this.add(r);let a=new sn(Ur,Or,e,t);a.layers=this.layers,this.add(a);let o=new sn(Ur,Or,e,t);o.layers=this.layers,this.add(o);let l=new sn(Ur,Or,e,t);l.layers=this.layers,this.add(l);let c=new sn(Ur,Or,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===ri)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Hr)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,u]=this.children,h=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(n,0,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=x,e.setRenderTarget(n,5,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(h,f,d),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},Fc=class extends sn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var Cu="\\[\\]\\.:\\/",bg=new RegExp("["+Cu+"]","g"),Pu="[^"+Cu+"]",yg="[^"+Cu.replace("\\.","")+"]",_g=/((?:WC+[\/:])*)/.source.replace("WC",Pu),Mg=/(WCOD+)?/.source.replace("WCOD",yg),Sg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Pu),wg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Pu),Eg=new RegExp("^"+_g+Mg+Sg+wg+"$"),Tg=["material","materials","bones","map"],$h=class{constructor(e,t,n){let i=n||Dt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Dt=class s{constructor(e,t,n){this.path=t,this.parsedPath=n||s.parseTrackName(t),this.node=s.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new s.Composite(e,t,n):new s(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(bg,"")}static parseTrackName(e){let t=Eg.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);Tg.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,i=t.propertyName,r=t.propertyIndex;if(e||(e=s.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){ke("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){Ke("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Ke("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Ke("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Ke("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Ke("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){Ke("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){Ke("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[i];if(a===void 0){let c=t.nodeName;Ke("PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){Ke("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Ke("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Dt.Composite=$h;Dt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Dt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Dt.prototype.GetterByBindingType=[Dt.prototype._getValue_direct,Dt.prototype._getValue_array,Dt.prototype._getValue_arrayElement,Dt.prototype._getValue_toArray];Dt.prototype.SetterByBindingTypeAndVersioning=[[Dt.prototype._setValue_direct,Dt.prototype._setValue_direct_setNeedsUpdate,Dt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Dt.prototype._setValue_array,Dt.prototype._setValue_array_setNeedsUpdate,Dt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Dt.prototype._setValue_arrayElement,Dt.prototype._setValue_arrayElement_setNeedsUpdate,Dt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Dt.prototype._setValue_fromArray,Dt.prototype._setValue_fromArray_setNeedsUpdate,Dt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var aM=new Float32Array(1);var Uu=class Uu{constructor(e,t,n,i){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,i){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=i,this}};Uu.prototype.isMatrix2=!0;var Zh=Uu;function Iu(s,e,t,n){let i=Ag(n);switch(t){case mu:return s*e;case Wc:return s*e/i.components*i.byteLength;case qc:return s*e/i.components*i.byteLength;case Fs:return s*e*2/i.components*i.byteLength;case Xc:return s*e*2/i.components*i.byteLength;case gu:return s*e*3/i.components*i.byteLength;case ci:return s*e*4/i.components*i.byteLength;case jc:return s*e*4/i.components*i.byteLength;case ro:case ao:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case oo:case co:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Yc:case $c:return Math.max(s,16)*Math.max(e,8)/4;case Kc:case Jc:return Math.max(s,8)*Math.max(e,8)/2;case Zc:case Qc:case tl:case nl:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case el:case lo:case il:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case sl:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case rl:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case al:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case ol:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case cl:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case ll:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case hl:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case ul:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case fl:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case dl:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case pl:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case ml:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case gl:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case xl:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case vl:case bl:case yl:return Math.ceil(s/4)*Math.ceil(e/4)*16;case _l:case Ml:return Math.ceil(s/4)*Math.ceil(e/4)*8;case ho:case Sl:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Ag(s){switch(s){case qn:case uu:return{byteLength:1,components:1};case aa:case fu:case ei:return{byteLength:2,components:1};case Gc:case Vc:return{byteLength:2,components:4};case _i:case Hc:case Qn:return{byteLength:4,components:1};case du:case pu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?ke("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function em(){let s=null,e=!1,t=null,n=null;function i(r,a){n=s.requestAnimationFrame(i),t(r,a)}return{start:function(){e!==!0&&t!==null&&s!==null&&(n=s.requestAnimationFrame(i),e=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){s=r}}}function Cg(s){let e=new WeakMap;function t(o,l){let c=o.array,u=o.usage,h=c.byteLength,f=s.createBuffer();s.bindBuffer(l,f),s.bufferData(l,c,u),o.onUploadCallback();let d;if(c instanceof Float32Array)d=s.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=s.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?d=s.HALF_FLOAT:d=s.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=s.SHORT;else if(c instanceof Uint32Array)d=s.UNSIGNED_INT;else if(c instanceof Int32Array)d=s.INT;else if(c instanceof Int8Array)d=s.BYTE;else if(c instanceof Uint8Array)d=s.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:h}}function n(o,l,c){let u=l.array,h=l.updateRanges;if(s.bindBuffer(c,o),h.length===0)s.bufferSubData(c,0,u);else{h.sort((d,p)=>d.start-p.start);let f=0;for(let d=1;d<h.length;d++){let p=h[f],x=h[d];x.start<=p.start+p.count+1?p.count=Math.max(p.count,x.start+x.count-p.start):(++f,h[f]=x)}h.length=f+1;for(let d=0,p=h.length;d<p;d++){let x=h[d];s.bufferSubData(c,x.start*u.BYTES_PER_ELEMENT,u,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(s.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let u=e.get(o);(!u||u.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:i,remove:r,update:a}}var Pg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Ig=`#ifdef USE_ALPHAHASH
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
#endif`,Lg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Dg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Ng=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Fg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Ug=`#ifdef USE_AOMAP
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
#endif`,Og=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,zg=`#ifdef USE_BATCHING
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
#endif`,kg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Bg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Hg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Gg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Vg=`#ifdef USE_IRIDESCENCE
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
#endif`,Wg=`#ifdef USE_BUMPMAP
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
#endif`,qg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Xg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,jg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Kg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Yg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Jg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,$g=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Zg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Qg=`#define PI 3.141592653589793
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
} // validated`,ex=`vec3 transformedNormal = objectNormal;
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
#endif`,tx=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,nx=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,ix=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,sx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,rx="gl_FragColor = linearToOutputTexel( gl_FragColor );",ax=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,ox=`#ifdef USE_ENVMAP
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
#endif`,cx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,lx=`#ifdef USE_ENVMAP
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
#endif`,hx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,ux=`#ifdef USE_ENVMAP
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
#endif`,fx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,dx=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,px=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,mx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gx=`#ifdef USE_GRADIENTMAP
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
}`,xx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,vx=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,bx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,yx=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,_x=`#ifdef USE_ENVMAP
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
#endif`,Mx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Sx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,wx=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Ex=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Tx=`PhysicalMaterial material;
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
#endif`,Ax=`uniform sampler2D dfgLUT;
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
}`,Rx=`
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
#endif`,Cx=`#if defined( RE_IndirectDiffuse )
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
#endif`,Px=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Ix=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Lx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Dx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Nx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Fx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Ux=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Ox=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,zx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,kx=`#if defined( USE_POINTS_UV )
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
#endif`,Bx=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Hx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Gx=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Vx=`#if defined( USE_MORPHCOLORS )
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
#endif`,Wx=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,qx=`#ifdef USE_MORPHTARGETS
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
#endif`,Xx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,jx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Kx=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Yx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Jx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,$x=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Zx=`#ifdef USE_NORMALMAP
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
#endif`,Qx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,ev=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,tv=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,nv=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,iv=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,sv=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,rv=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,av=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,ov=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,cv=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,lv=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,hv=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,uv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,fv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,dv=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,pv=`float getShadowMask() {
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
}`,mv=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,gv=`#ifdef USE_SKINNING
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
#endif`,xv=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,vv=`#ifdef USE_SKINNING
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
#endif`,bv=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,yv=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,_v=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Mv=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Sv=`#ifdef USE_TRANSMISSION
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
#endif`,wv=`#ifdef USE_TRANSMISSION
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
#endif`,Ev=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Tv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Av=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Rv=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Cv=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Pv=`uniform sampler2D t2D;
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
}`,Iv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Lv=`uniform float backgroundBlurriness;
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
}`,Dv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Nv=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Fv=`#include <common>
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
}`,Uv=`#if DEPTH_PACKING == 3200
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
}`,Ov=`#define DISTANCE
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
}`,zv=`#define DISTANCE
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
}`,kv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Bv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Hv=`uniform float scale;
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
}`,Gv=`uniform vec3 diffuse;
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
}`,Vv=`#include <common>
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
}`,Wv=`uniform vec3 diffuse;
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
}`,qv=`#define LAMBERT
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
}`,Xv=`#define LAMBERT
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
}`,jv=`#define MATCAP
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
}`,Kv=`#define MATCAP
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
}`,Yv=`#define NORMAL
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
}`,Jv=`#define NORMAL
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
}`,$v=`#define PHONG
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
}`,Zv=`#define PHONG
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
}`,Qv=`#define STANDARD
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
}`,eb=`#define STANDARD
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
}`,tb=`#define TOON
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
}`,nb=`#define TOON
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
}`,ib=`uniform float size;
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
}`,sb=`uniform vec3 diffuse;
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
}`,rb=`#include <common>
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
}`,ab=`uniform vec3 color;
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
}`,ob=`uniform float rotation;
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
}`,cb=`uniform vec3 diffuse;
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
}`,at={alphahash_fragment:Pg,alphahash_pars_fragment:Ig,alphamap_fragment:Lg,alphamap_pars_fragment:Dg,alphatest_fragment:Ng,alphatest_pars_fragment:Fg,aomap_fragment:Ug,aomap_pars_fragment:Og,batching_pars_vertex:zg,batching_vertex:kg,begin_vertex:Bg,beginnormal_vertex:Hg,bsdfs:Gg,iridescence_fragment:Vg,bumpmap_pars_fragment:Wg,clipping_planes_fragment:qg,clipping_planes_pars_fragment:Xg,clipping_planes_pars_vertex:jg,clipping_planes_vertex:Kg,color_fragment:Yg,color_pars_fragment:Jg,color_pars_vertex:$g,color_vertex:Zg,common:Qg,defaultnormal_vertex:ex,displacementmap_pars_vertex:tx,displacementmap_vertex:nx,emissivemap_fragment:ix,emissivemap_pars_fragment:sx,colorspace_fragment:rx,colorspace_pars_fragment:ax,envmap_fragment:ox,envmap_common_pars_fragment:cx,envmap_pars_fragment:lx,envmap_pars_vertex:hx,envmap_physical_pars_fragment:_x,envmap_vertex:ux,fog_vertex:fx,fog_pars_vertex:dx,fog_fragment:px,fog_pars_fragment:mx,gradientmap_pars_fragment:gx,lightmap_pars_fragment:xx,lights_lambert_fragment:vx,lights_lambert_pars_fragment:bx,lights_pars_begin:yx,lights_toon_fragment:Mx,lights_toon_pars_fragment:Sx,lights_phong_fragment:wx,lights_phong_pars_fragment:Ex,lights_physical_fragment:Tx,lights_physical_pars_fragment:Ax,lights_fragment_begin:Rx,lights_fragment_maps:Cx,lights_fragment_end:Px,lightprobes_pars_fragment:Ix,logdepthbuf_fragment:Lx,logdepthbuf_pars_fragment:Dx,logdepthbuf_pars_vertex:Nx,logdepthbuf_vertex:Fx,map_fragment:Ux,map_pars_fragment:Ox,map_particle_fragment:zx,map_particle_pars_fragment:kx,metalnessmap_fragment:Bx,metalnessmap_pars_fragment:Hx,morphinstance_vertex:Gx,morphcolor_vertex:Vx,morphnormal_vertex:Wx,morphtarget_pars_vertex:qx,morphtarget_vertex:Xx,normal_fragment_begin:jx,normal_fragment_maps:Kx,normal_pars_fragment:Yx,normal_pars_vertex:Jx,normal_vertex:$x,normalmap_pars_fragment:Zx,clearcoat_normal_fragment_begin:Qx,clearcoat_normal_fragment_maps:ev,clearcoat_pars_fragment:tv,iridescence_pars_fragment:nv,opaque_fragment:iv,packing:sv,premultiplied_alpha_fragment:rv,project_vertex:av,dithering_fragment:ov,dithering_pars_fragment:cv,roughnessmap_fragment:lv,roughnessmap_pars_fragment:hv,shadowmap_pars_fragment:uv,shadowmap_pars_vertex:fv,shadowmap_vertex:dv,shadowmask_pars_fragment:pv,skinbase_vertex:mv,skinning_pars_vertex:gv,skinning_vertex:xv,skinnormal_vertex:vv,specularmap_fragment:bv,specularmap_pars_fragment:yv,tonemapping_fragment:_v,tonemapping_pars_fragment:Mv,transmission_fragment:Sv,transmission_pars_fragment:wv,uv_pars_fragment:Ev,uv_pars_vertex:Tv,uv_vertex:Av,worldpos_vertex:Rv,background_vert:Cv,background_frag:Pv,backgroundCube_vert:Iv,backgroundCube_frag:Lv,cube_vert:Dv,cube_frag:Nv,depth_vert:Fv,depth_frag:Uv,distance_vert:Ov,distance_frag:zv,equirect_vert:kv,equirect_frag:Bv,linedashed_vert:Hv,linedashed_frag:Gv,meshbasic_vert:Vv,meshbasic_frag:Wv,meshlambert_vert:qv,meshlambert_frag:Xv,meshmatcap_vert:jv,meshmatcap_frag:Kv,meshnormal_vert:Yv,meshnormal_frag:Jv,meshphong_vert:$v,meshphong_frag:Zv,meshphysical_vert:Qv,meshphysical_frag:eb,meshtoon_vert:tb,meshtoon_frag:nb,points_vert:ib,points_frag:sb,shadow_vert:rb,shadow_frag:ab,sprite_vert:ob,sprite_frag:cb},Pe={common:{diffuse:{value:new Fe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Je},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Je}},envmap:{envMap:{value:null},envMapRotation:{value:new Je},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Je}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Je}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Je},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Je},normalScale:{value:new ae(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Je},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Je}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Je}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Je}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Fe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Fe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0},uvTransform:{value:new Je}},sprite:{diffuse:{value:new Fe(16777215)},opacity:{value:1},center:{value:new ae(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Je},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0}}},Bi={basic:{uniforms:Pn([Pe.common,Pe.specularmap,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.fog]),vertexShader:at.meshbasic_vert,fragmentShader:at.meshbasic_frag},lambert:{uniforms:Pn([Pe.common,Pe.specularmap,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.fog,Pe.lights,{emissive:{value:new Fe(0)},envMapIntensity:{value:1}}]),vertexShader:at.meshlambert_vert,fragmentShader:at.meshlambert_frag},phong:{uniforms:Pn([Pe.common,Pe.specularmap,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.fog,Pe.lights,{emissive:{value:new Fe(0)},specular:{value:new Fe(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:at.meshphong_vert,fragmentShader:at.meshphong_frag},standard:{uniforms:Pn([Pe.common,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.roughnessmap,Pe.metalnessmap,Pe.fog,Pe.lights,{emissive:{value:new Fe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:at.meshphysical_vert,fragmentShader:at.meshphysical_frag},toon:{uniforms:Pn([Pe.common,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.gradientmap,Pe.fog,Pe.lights,{emissive:{value:new Fe(0)}}]),vertexShader:at.meshtoon_vert,fragmentShader:at.meshtoon_frag},matcap:{uniforms:Pn([Pe.common,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.fog,{matcap:{value:null}}]),vertexShader:at.meshmatcap_vert,fragmentShader:at.meshmatcap_frag},points:{uniforms:Pn([Pe.points,Pe.fog]),vertexShader:at.points_vert,fragmentShader:at.points_frag},dashed:{uniforms:Pn([Pe.common,Pe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:at.linedashed_vert,fragmentShader:at.linedashed_frag},depth:{uniforms:Pn([Pe.common,Pe.displacementmap]),vertexShader:at.depth_vert,fragmentShader:at.depth_frag},normal:{uniforms:Pn([Pe.common,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,{opacity:{value:1}}]),vertexShader:at.meshnormal_vert,fragmentShader:at.meshnormal_frag},sprite:{uniforms:Pn([Pe.sprite,Pe.fog]),vertexShader:at.sprite_vert,fragmentShader:at.sprite_frag},background:{uniforms:{uvTransform:{value:new Je},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:at.background_vert,fragmentShader:at.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Je}},vertexShader:at.backgroundCube_vert,fragmentShader:at.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:at.cube_vert,fragmentShader:at.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:at.equirect_vert,fragmentShader:at.equirect_frag},distance:{uniforms:Pn([Pe.common,Pe.displacementmap,{referencePosition:{value:new R},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:at.distance_vert,fragmentShader:at.distance_frag},shadow:{uniforms:Pn([Pe.lights,Pe.fog,{color:{value:new Fe(0)},opacity:{value:1}}]),vertexShader:at.shadow_vert,fragmentShader:at.shadow_frag}};Bi.physical={uniforms:Pn([Bi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Je},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Je},clearcoatNormalScale:{value:new ae(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Je},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Je},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Je},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Je},sheen:{value:0},sheenColor:{value:new Fe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Je},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Je},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Je},transmissionSamplerSize:{value:new ae},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Je},attenuationDistance:{value:0},attenuationColor:{value:new Fe(0)},specularColor:{value:new Fe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Je},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Je},anisotropyVector:{value:new ae},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Je}}]),vertexShader:at.meshphysical_vert,fragmentShader:at.meshphysical_frag};var Tl={r:0,b:0,g:0},lb=new Ae,tm=new Je;tm.set(-1,0,0,0,1,0,0,0,1);function hb(s,e,t,n,i,r){let a=new Fe(0),o=i===!0?0:1,l,c,u=null,h=0,f=null;function d(b){let _=b.isScene===!0?b.background:null;if(_&&_.isTexture){let y=b.backgroundBlurriness>0;_=e.get(_,y)}return _}function p(b){let _=!1,y=d(b);y===null?m(a,o):y&&y.isColor&&(m(y,1),_=!0);let M=s.xr.getEnvironmentBlendMode();M==="additive"?t.buffers.color.setClear(0,0,0,1,r):M==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(s.autoClear||_)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function x(b,_){let y=d(_);y&&y.isCubeTexture?(c===void 0&&(c=new qe(new kn(1,1,1),new wn({name:"BackgroundCubeMaterial",uniforms:pr(Bi.backgroundCube.uniforms),vertexShader:Bi.backgroundCube.vertexShader,fragmentShader:Bi.backgroundCube.fragmentShader,side:hn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(M,w,v){this.matrixWorld.copyPosition(v.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=y,c.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(lb.makeRotationFromEuler(_.backgroundRotation)).transpose(),y.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(tm),c.material.toneMapped=ot.getTransfer(y.colorSpace)!==St,(u!==y||h!==y.version||f!==s.toneMapping)&&(c.material.needsUpdate=!0,u=y,h=y.version,f=s.toneMapping),c.layers.enableAll(),b.unshift(c,c.geometry,c.material,0,0,null)):y&&y.isTexture&&(l===void 0&&(l=new qe(new Ni(2,2),new wn({name:"BackgroundMaterial",uniforms:pr(Bi.background.uniforms),vertexShader:Bi.background.vertexShader,fragmentShader:Bi.background.fragmentShader,side:Oi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=y,l.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,l.material.toneMapped=ot.getTransfer(y.colorSpace)!==St,y.matrixAutoUpdate===!0&&y.updateMatrix(),l.material.uniforms.uvTransform.value.copy(y.matrix),(u!==y||h!==y.version||f!==s.toneMapping)&&(l.material.needsUpdate=!0,u=y,h=y.version,f=s.toneMapping),l.layers.enableAll(),b.unshift(l,l.geometry,l.material,0,0,null))}function m(b,_){b.getRGB(Tl,Ru(s)),t.buffers.color.setClear(Tl.r,Tl.g,Tl.b,_,r)}function g(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(b,_=1){a.set(b),o=_,m(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(b){o=b,m(a,o)},render:p,addToRenderList:x,dispose:g}}function ub(s,e){let t=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=f(null),r=i,a=!1;function o(I,N,O,P,F){let U=!1,D=h(I,P,O,N);r!==D&&(r=D,c(r.object)),U=d(I,P,O,F),U&&p(I,P,O,F),F!==null&&e.update(F,s.ELEMENT_ARRAY_BUFFER),(U||a)&&(a=!1,y(I,N,O,P),F!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(F).buffer))}function l(){return s.createVertexArray()}function c(I){return s.bindVertexArray(I)}function u(I){return s.deleteVertexArray(I)}function h(I,N,O,P){let F=P.wireframe===!0,U=n[N.id];U===void 0&&(U={},n[N.id]=U);let D=I.isInstancedMesh===!0?I.id:0,V=U[D];V===void 0&&(V={},U[D]=V);let k=V[O.id];k===void 0&&(k={},V[O.id]=k);let G=k[F];return G===void 0&&(G=f(l()),k[F]=G),G}function f(I){let N=[],O=[],P=[];for(let F=0;F<t;F++)N[F]=0,O[F]=0,P[F]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:N,enabledAttributes:O,attributeDivisors:P,object:I,attributes:{},index:null}}function d(I,N,O,P){let F=r.attributes,U=N.attributes,D=0,V=O.getAttributes();for(let k in V)if(V[k].location>=0){let W=F[k],ee=U[k];if(ee===void 0&&(k==="instanceMatrix"&&I.instanceMatrix&&(ee=I.instanceMatrix),k==="instanceColor"&&I.instanceColor&&(ee=I.instanceColor)),W===void 0||W.attribute!==ee||ee&&W.data!==ee.data)return!0;D++}return r.attributesNum!==D||r.index!==P}function p(I,N,O,P){let F={},U=N.attributes,D=0,V=O.getAttributes();for(let k in V)if(V[k].location>=0){let W=U[k];W===void 0&&(k==="instanceMatrix"&&I.instanceMatrix&&(W=I.instanceMatrix),k==="instanceColor"&&I.instanceColor&&(W=I.instanceColor));let ee={};ee.attribute=W,W&&W.data&&(ee.data=W.data),F[k]=ee,D++}r.attributes=F,r.attributesNum=D,r.index=P}function x(){let I=r.newAttributes;for(let N=0,O=I.length;N<O;N++)I[N]=0}function m(I){g(I,0)}function g(I,N){let O=r.newAttributes,P=r.enabledAttributes,F=r.attributeDivisors;O[I]=1,P[I]===0&&(s.enableVertexAttribArray(I),P[I]=1),F[I]!==N&&(s.vertexAttribDivisor(I,N),F[I]=N)}function b(){let I=r.newAttributes,N=r.enabledAttributes;for(let O=0,P=N.length;O<P;O++)N[O]!==I[O]&&(s.disableVertexAttribArray(O),N[O]=0)}function _(I,N,O,P,F,U,D){D===!0?s.vertexAttribIPointer(I,N,O,F,U):s.vertexAttribPointer(I,N,O,P,F,U)}function y(I,N,O,P){x();let F=P.attributes,U=O.getAttributes(),D=N.defaultAttributeValues;for(let V in U){let k=U[V];if(k.location>=0){let G=F[V];if(G===void 0&&(V==="instanceMatrix"&&I.instanceMatrix&&(G=I.instanceMatrix),V==="instanceColor"&&I.instanceColor&&(G=I.instanceColor)),G!==void 0){let W=G.normalized,ee=G.itemSize,he=e.get(G);if(he===void 0)continue;let q=he.buffer,ie=he.type,ue=he.bytesPerElement,_e=ie===s.INT||ie===s.UNSIGNED_INT||G.gpuType===Hc;if(G.isInterleavedBufferAttribute){let fe=G.data,Le=fe.isInterleavedBuffer===!0?fe.stride:fe.itemSize,dt=G.offset;if(fe.isInstancedInterleavedBuffer||fe.isInstancedBufferAttribute){for(let Ge=0;Ge<k.locationSize;Ge++)g(k.location+Ge,fe.meshPerAttribute);I.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=fe.meshPerAttribute*fe.count)}else for(let Ge=0;Ge<k.locationSize;Ge++)m(k.location+Ge);s.bindBuffer(s.ARRAY_BUFFER,q);for(let Ge=0;Ge<k.locationSize;Ge++)_(k.location+Ge,ee/k.locationSize,ie,W,Le*ue,(dt+ee/k.locationSize*Ge)*ue,_e)}else{if(G.isInstancedBufferAttribute){for(let fe=0;fe<k.locationSize;fe++)g(k.location+fe,G.meshPerAttribute);I.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=G.meshPerAttribute*G.count)}else for(let fe=0;fe<k.locationSize;fe++)m(k.location+fe);s.bindBuffer(s.ARRAY_BUFFER,q);for(let fe=0;fe<k.locationSize;fe++)_(k.location+fe,ee/k.locationSize,ie,W,ee*ue,ee/k.locationSize*fe*ue,_e)}}else if(D!==void 0){let W=D[V];if(W!==void 0)switch(W.length){case 2:s.vertexAttrib2fv(k.location,W);break;case 3:s.vertexAttrib3fv(k.location,W);break;case 4:s.vertexAttrib4fv(k.location,W);break;default:s.vertexAttrib1fv(k.location,W)}}}}b()}function M(){C();for(let I in n){let N=n[I];for(let O in N){let P=N[O];for(let F in P){let U=P[F];for(let D in U)u(U[D].object),delete U[D];delete P[F]}}delete n[I]}}function w(I){if(n[I.id]===void 0)return;let N=n[I.id];for(let O in N){let P=N[O];for(let F in P){let U=P[F];for(let D in U)u(U[D].object),delete U[D];delete P[F]}}delete n[I.id]}function v(I){for(let N in n){let O=n[N];for(let P in O){let F=O[P];if(F[I.id]===void 0)continue;let U=F[I.id];for(let D in U)u(U[D].object),delete U[D];delete F[I.id]}}}function S(I){for(let N in n){let O=n[N],P=I.isInstancedMesh===!0?I.id:0,F=O[P];if(F!==void 0){for(let U in F){let D=F[U];for(let V in D)u(D[V].object),delete D[V];delete F[U]}delete O[P],Object.keys(O).length===0&&delete n[N]}}}function C(){A(),a=!0,r!==i&&(r=i,c(r.object))}function A(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:C,resetDefaultState:A,dispose:M,releaseStatesOfGeometry:w,releaseStatesOfObject:S,releaseStatesOfProgram:v,initAttributes:x,enableAttribute:m,disableUnusedAttributes:b}}function fb(s,e,t){let n;function i(l){n=l}function r(l,c){s.drawArrays(n,l,c),t.update(c,n,1)}function a(l,c,u){u!==0&&(s.drawArraysInstanced(n,l,c,u),t.update(c,n,u))}function o(l,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,u);let f=0;for(let d=0;d<u;d++)f+=c[d];t.update(f,n,1)}this.setMode=i,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function db(s,e,t,n){let i;function r(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let v=e.get("EXT_texture_filter_anisotropic");i=s.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function a(v){return!(v!==ci&&n.convert(v)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(v){let S=v===ei&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(v!==qn&&v!==Qn&&!S&&n.convert(v)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE))}function l(v){if(v==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&(ke("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let h=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=t.logarithmicDepthBuffer===!0&&h===!1;t.reversedDepthBuffer===!0&&h===!1&&ke("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&h===!0&&ke("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),p=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=s.getParameter(s.MAX_TEXTURE_SIZE),m=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),g=s.getParameter(s.MAX_VERTEX_ATTRIBS),b=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),_=s.getParameter(s.MAX_VARYING_VECTORS),y=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),M=s.getParameter(s.MAX_SAMPLES),w=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:h,maxTextures:d,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:b,maxVaryings:_,maxFragmentUniforms:y,maxSamples:M,samples:w}}function pb(s){let e=this,t=null,n=0,i=!1,r=!1,a=new bi,o=new Je,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){let d=h.length!==0||f||n!==0||i;return i=f,n=h.length,d},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,f){t=u(h,f,0)},this.setState=function(h,f,d){let p=h.clippingPlanes,x=h.clipIntersection,m=h.clipShadows,g=s.get(h);if(!i||p===null||p.length===0||r&&!m)r?u(null):c();else{let b=r?0:n,_=b*4,y=g.clippingState||null;l.value=y,y=u(p,f,_,d);for(let M=0;M!==_;++M)y[M]=t[M];g.clippingState=y,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=b}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(h,f,d,p){let x=h!==null?h.length:0,m=null;if(x!==0){if(m=l.value,p!==!0||m===null){let g=d+x*4,b=f.matrixWorldInverse;o.getNormalMatrix(b),(m===null||m.length<g)&&(m=new Float32Array(g));for(let _=0,y=d;_!==x;++_,y+=4)a.copy(h[_]).applyMatrix4(b,o),a.normal.toArray(m,y),m[y+3]=a.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,m}}var go=class extends On{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new Ba(i),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new kn(5,5,5),r=new wn({name:"CubemapFromEquirect",uniforms:pr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:hn,blending:lr});r.uniforms.tEquirect.value=t;let a=new qe(i,r),o=t.minFilter;return t.minFilter===Hn&&(t.minFilter=wt),new ta(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,i=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,i);e.setRenderTarget(r)}},Dp=256,mb=3,gb=20,nm=256,im=16,xb=3,vb=new R,bb=new Fe,ms=class s{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new ta(1,10,null),this._boxMesh=new qe(new kn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,i=100,r={}){let{size:a=256,position:o=vb}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);let h=l.autoClear,f=l.autoClearColor,d=l.autoClearDepth,p=l.autoClearStencil,x=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(e.background=l.getClearColor(bb));let m=new ta(n,i,u);return m.position.copy(o),m.update(l,e),l.autoClear=h,l.autoClearColor=f,l.autoClearDepth=d,l.autoClearStencil=p,e.background=x,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Up(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Fp(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Dp,wu(e))}_fromTexture(e,t){e.mapping===ur||e.mapping===sa?this._setSize(e.image.length===0?Dp:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Np(e,!1,!1),n=Math.log2(e)-mb;for(let i=0;i<=n;i++)t.texture.mipmaps.push({width:e>>i,height:e>>i});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Np(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let i=this._boxMesh,r=this._cubeCamera;i.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,i),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===ur||e.mapping===sa?(this._cubemapMaterial===null&&(this._cubemapMaterial=Up()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Fp()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=yb(),this._integrationMaterial=_b());let t=this._cubeSize,n=e.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/im);for(let a=0;a<=n;a++){let o=s.lodToRoughness(a,n);if(a>n-xb)r.roughness.value=o,this._renderCube(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(nm*Math.pow(o,4)))+.5:0;i.roughness.value=o,i.lodBias.value=l,this._renderCube(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Mb());let n=this._blurMaterial,i=n.uniforms,r=this._sourceTarget;i.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,i.envMap.value=r.texture,this._renderCube(e,0,n),i.envMap.value=e.texture,this._renderCube(r,0,n)}};function Np(s,e,t){return new go(s,{minFilter:Hn,generateMipmaps:e,type:ei,colorSpace:Un,depthBuffer:t})}function xo(s,e,t){return new wn({name:s,uniforms:e,vertexShader:at.cube_vert,fragmentShader:t,side:hn,blending:lr,depthTest:!1,depthWrite:!1})}function yb(){return xo("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${nm}u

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
	`)}function _b(){return xo("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:im}},`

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
	`)}function Mb(){return xo("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${gb}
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
	`)}function Fp(){return xo("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Up(){return xo("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Sb(s){let e=new WeakMap,t=new WeakMap,n=null;function i(f,d=!1){return f==null?null:d?a(f):r(f)}function r(f){if(f&&f.isTexture){let d=f.mapping;if(d===zc||d===kc)if(e.has(f)){let p=e.get(f).texture;return o(p,f.mapping)}else{let p=f.image;if(p&&p.height>0){let x=new go(p.height);return x.fromEquirectangularTexture(s,f),e.set(f,x),f.addEventListener("dispose",c),o(x.texture,f.mapping)}else return null}}return f}function a(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let d=f.mapping,p=d===zc||d===kc,x=d===ur||d===sa;if(p||x){let m=t.get(f),g=m!==void 0?m.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==g)return n===null&&(n=new ms(s)),m=p?n.fromEquirectangular(f,m):n.fromCubemap(f,m),m.texture.pmremVersion=f.pmremVersion,t.set(f,m),m.texture;if(m!==void 0)return m.texture;{let b=f.image;return p&&b&&b.height>0||x&&b&&l(b)?(n===null&&(n=new ms(s)),m=p?n.fromEquirectangular(f):n.fromCubemap(f),m.texture.pmremVersion=f.pmremVersion,t.set(f,m),f.addEventListener("dispose",u),m.texture):null}}}return f}function o(f,d){return d===zc?f.mapping=ur:d===kc&&(f.mapping=sa),f}function l(f){let d=0,p=6;for(let x=0;x<p;x++)f[x]!==void 0&&d++;return d===p}function c(f){let d=f.target;d.removeEventListener("dispose",c);let p=e.get(d);p!==void 0&&(e.delete(d),p.dispose())}function u(f){let d=f.target;d.removeEventListener("dispose",u);let p=t.get(d);p!==void 0&&(t.delete(d),p.dispose())}function h(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:h}}function wb(s){let e={};function t(n){if(e[n]!==void 0)return e[n];let i=s.getExtension(n);return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let i=t(n);return i===null&&Ys("WebGLRenderer: "+n+" extension not supported."),i}}}function Eb(s,e,t,n){let i={},r=new WeakMap,a=new FinalizationRegistry(p=>delete i[p]);function o(p){l(p.target)}function l(p){p.index!==null&&e.remove(p.index);for(let m in p.attributes)e.remove(p.attributes[m]);p.removeEventListener("dispose",o),delete i[p.id],a.unregister(p);let x=r.get(p);x&&(e.remove(x),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function c(p,x){return i[x.id]!==void 0||(x.addEventListener("dispose",o),i[x.id]=new WeakRef(x),a.register(x,x.id,x),t.memory.geometries++),x}function u(p){let x=p.attributes;for(let m in x)e.update(x[m],s.ARRAY_BUFFER)}function h(p){let x=p.index,m=p.attributes.position,g=0;if(m===void 0)return;let b=x!==null?x.array.length:m.array.length/3-1,_=m.count>=65535?Ua:Fa,y=new _(Math.ceil(b/3)*6,1),M=y.array;if(x!==null){let v=x.array;g=x.version;for(let S=0,C=0;S<b;S+=3){let A=v[S+0],I=v[S+1],N=v[S+2];M[C++]=A,M[C++]=I,M[C++]=I,M[C++]=N,M[C++]=N,M[C++]=A}}else{g=m.version;for(let v=0,S=0;v<b;v+=3){let C=v+0,A=v+1,I=v+2;M[S++]=C,M[S++]=A,M[S++]=A,M[S++]=I,M[S++]=I,M[S++]=C}}y.version=g;let w=r.get(p);w&&e.remove(w),r.set(p,y)}function f(p){let x=r.get(p);if(x){let m=p.index;m!==null&&x.version<m.version&&h(p)}else h(p);return r.get(p)}function d(){for(let p in i){let x=i[p].deref();x!==void 0&&l(x)}}return{get:c,update:u,getWireframeAttribute:f,dispose:d}}function Tb(s,e,t){let n;function i(h){n=h}let r,a;function o(h){r=h.type,a=h.bytesPerElement}function l(h,f){s.drawElements(n,f,r,h*a),t.update(f,n,1)}function c(h,f,d){d!==0&&(s.drawElementsInstanced(n,f,r,h*a,d),t.update(f,n,d))}function u(h,f,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,h,0,d);let x=0;for(let m=0;m<d;m++)x+=f[m];t.update(x,n,1)}this.setMode=i,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function Ab(s){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case s.TRIANGLES:t.triangles+=o*(r/3);break;case s.LINES:t.lines+=o*(r/2);break;case s.LINE_STRIP:t.lines+=o*(r-1);break;case s.LINE_LOOP:t.lines+=o*r;break;case s.POINTS:t.points+=o*r;break;default:Ke("WebGLInfo: Unknown draw mode:",a);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function Rb(s,e,t){let n=new WeakMap,i=new _t;function r(a,o,l){let c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=u!==void 0?u.length:0,f=n.get(o);if(f===void 0||f.count!==h){let C=function(){v.dispose(),n.delete(o),o.removeEventListener("dispose",C)};f!==void 0&&f.texture.dispose();let d=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],b=o.morphAttributes.color||[],_=0;d===!0&&(_=1),p===!0&&(_=2),x===!0&&(_=3);let y=o.attributes.position.count*_,M=1;y>e.maxTextureSize&&(M=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let w=new Float32Array(y*M*4*h),v=new Da(w,y,M,h);v.type=Qn,v.needsUpdate=!0;let S=_*4;for(let A=0;A<h;A++){let I=m[A],N=g[A],O=b[A],P=y*M*4*A;for(let F=0;F<I.count;F++){let U=F*S;d===!0&&(i.fromBufferAttribute(I,F),w[P+U+0]=i.x,w[P+U+1]=i.y,w[P+U+2]=i.z,w[P+U+3]=0),p===!0&&(i.fromBufferAttribute(N,F),w[P+U+4]=i.x,w[P+U+5]=i.y,w[P+U+6]=i.z,w[P+U+7]=0),x===!0&&(i.fromBufferAttribute(O,F),w[P+U+8]=i.x,w[P+U+9]=i.y,w[P+U+10]=i.z,w[P+U+11]=O.itemSize===4?i.w:1)}}f={count:h,texture:v,size:new ae(y,M)},n.set(o,f),o.addEventListener("dispose",C)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",a.morphTexture,t);else{let d=0;for(let x=0;x<c.length;x++)d+=c[x];let p=o.morphTargetsRelative?1:1-d;l.getUniforms().setValue(s,"morphTargetBaseInfluence",p),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(s,"morphTargetsTextureSize",f.size)}return{update:r}}function Cb(s,e,t,n,i){let r=new WeakMap;function a(c){let u=i.render.frame,h=c.geometry,f=e.get(c,h);if(r.get(f)!==u&&(e.update(f),r.set(f,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==u&&(t.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,s.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==u&&(d.update(),r.set(d,u))}return f}function o(){r=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),n.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:a,dispose:o}}var Pb={[su]:"LINEAR_TONE_MAPPING",[ru]:"REINHARD_TONE_MAPPING",[au]:"CINEON_TONE_MAPPING",[so]:"ACES_FILMIC_TONE_MAPPING",[cu]:"AGX_TONE_MAPPING",[lu]:"NEUTRAL_TONE_MAPPING",[ou]:"CUSTOM_TONE_MAPPING"};function Ib(s,e,t,n,i,r){let a=new On(e,t,{type:s,depthBuffer:i,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,u=new rt;u.setAttribute("position",new Re([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new Re([0,2,0,0,2,0],2));let h=new Ec({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new qe(u,h),d=new or(-1,1,1,-1,0,1),p=null,x=null,m=!1,g,b=null,_=[],y=!1;this.setSize=function(M,w){a.setSize(M,w),o!==null&&o.setSize(M,w),l!==null&&l.setSize(M,w);for(let v=0;v<_.length;v++){let S=_[v];S.setSize&&S.setSize(M,w)}},this.setEffects=function(M){_=M,y=_.length>0&&_[0].isRenderPass===!0;let w=a.width,v=a.height;_.length>0&&o===null&&(o=new On(w,v,{type:ei,depthBuffer:!1,stencilBuffer:!1}),l=new On(w,v,{type:ei,depthBuffer:!1,stencilBuffer:!1}));let S=i===!0&&_.some(C=>C.needsDepthTexture===!0);S!==(a.depthTexture!==null)&&(S===!0&&c===null&&(c=new is(w,v),r===!0&&(c.format=ds,c.type=dr)),a.dispose(),a.depthTexture=S?c:null,a.resolveDepthBuffer=S,a.storeMultisampledDepthBuffer=S);for(let C=0;C<_.length;C++){let A=_[C];A.setSize&&A.setSize(w,v),S&&A.needsDepthTexture===!0&&A.setDepthTexture&&A.setDepthTexture(c)}},this.begin=function(M,w){if(m||M.toneMapping===zi&&_.length===0)return!1;if(b=w,w!==null){let v=w.width,S=w.height;(a.width!==v||a.height!==S)&&this.setSize(v,S)}return y===!1&&M.setRenderTarget(a),g=M.toneMapping,M.toneMapping=zi,!0},this.hasRenderPass=function(){return y},this.end=function(M,w){M.toneMapping=g,m=!0;let v=a,S=o;for(let C=0;C<_.length;C++){let A=_[C];A.enabled!==!1&&(A.render(M,S,v,w),A.needsSwap!==!1&&(v=S,S=S===o?l:o))}if(p!==M.outputColorSpace||x!==M.toneMapping){p=M.outputColorSpace,x=M.toneMapping,h.defines={},ot.getTransfer(p)===St&&(h.defines.SRGB_TRANSFER="");let C=Pb[x];C&&(h.defines[C]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=v.texture,M.setRenderTarget(b),M.render(f,d),b=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),u.dispose(),h.dispose()}}var sm=new ln,rm=new is(1,1),am=new Ha(1),om=new Da,cm=new mc,lm=new Ba,Op=[],zp=[],kp=new Float32Array(16),Bp=new Float32Array(9),Hp=new Float32Array(4);function la(s,e,t){let n=s[0];if(n<=0||n>0)return s;let i=e*t,r=Op[i];if(r===void 0&&(r=new Float32Array(i),Op[i]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,s[a].toArray(r,o)}return r}function un(s,e){if(s.length!==e.length)return!1;for(let t=0,n=s.length;t<n;t++)if(s[t]!==e[t])return!1;return!0}function fn(s,e){for(let t=0,n=e.length;t<n;t++)s[t]=e[t]}function Cl(s,e){let t=zp[e];t===void 0&&(t=new Int32Array(e),zp[e]=t);for(let n=0;n!==e;++n)t[n]=s.allocateTextureUnit();return t}function Lb(s,e){let t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function Db(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(un(t,e))return;s.uniform2fv(this.addr,e),fn(t,e)}}function Nb(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(un(t,e))return;s.uniform3fv(this.addr,e),fn(t,e)}}function Fb(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(un(t,e))return;s.uniform4fv(this.addr,e),fn(t,e)}}function Ub(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(un(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),fn(t,e)}else{if(un(t,n))return;Hp.set(n),s.uniformMatrix2fv(this.addr,!1,Hp),fn(t,n)}}function Ob(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(un(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),fn(t,e)}else{if(un(t,n))return;Bp.set(n),s.uniformMatrix3fv(this.addr,!1,Bp),fn(t,n)}}function zb(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(un(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),fn(t,e)}else{if(un(t,n))return;kp.set(n),s.uniformMatrix4fv(this.addr,!1,kp),fn(t,n)}}function kb(s,e){let t=this.cache;t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function Bb(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(un(t,e))return;s.uniform2iv(this.addr,e),fn(t,e)}}function Hb(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(un(t,e))return;s.uniform3iv(this.addr,e),fn(t,e)}}function Gb(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(un(t,e))return;s.uniform4iv(this.addr,e),fn(t,e)}}function Vb(s,e){let t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function Wb(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(un(t,e))return;s.uniform2uiv(this.addr,e),fn(t,e)}}function qb(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(un(t,e))return;s.uniform3uiv(this.addr,e),fn(t,e)}}function Xb(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(un(t,e))return;s.uniform4uiv(this.addr,e),fn(t,e)}}function Pl(s){return s.version===0&&(s.compareFunction=yu,s.needsUpdate=!0),s}function jb(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?r=Pl(rm):r=sm,t.setTexture2D(e||r,i)}function Kb(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||cm,i)}function Yb(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_CUBE_SHADOW?r=Pl(am):r=lm,t.setTextureCube(e||r,i)}function Jb(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||om,i)}function $b(s){switch(s){case 5126:return Lb;case 35664:return Db;case 35665:return Nb;case 35666:return Fb;case 35674:return Ub;case 35675:return Ob;case 35676:return zb;case 5124:case 35670:return kb;case 35667:case 35671:return Bb;case 35668:case 35672:return Hb;case 35669:case 35673:return Gb;case 5125:return Vb;case 36294:return Wb;case 36295:return qb;case 36296:return Xb;case 35678:case 36198:case 36298:case 36306:case 35682:return jb;case 35679:case 36299:case 36307:return Kb;case 35680:case 36300:case 36308:case 36293:return Yb;case 36289:case 36303:case 36311:case 36292:return Jb}}function Zb(s,e){s.uniform1fv(this.addr,e)}function Qb(s,e){let t=la(e,this.size,2);s.uniform2fv(this.addr,t)}function ey(s,e){let t=la(e,this.size,3);s.uniform3fv(this.addr,t)}function ty(s,e){let t=la(e,this.size,4);s.uniform4fv(this.addr,t)}function ny(s,e){let t=la(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function iy(s,e){let t=la(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function sy(s,e){let t=la(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function ry(s,e){s.uniform1iv(this.addr,e)}function ay(s,e){s.uniform2iv(this.addr,e)}function oy(s,e){s.uniform3iv(this.addr,e)}function cy(s,e){s.uniform4iv(this.addr,e)}function ly(s,e){s.uniform1uiv(this.addr,e)}function hy(s,e){s.uniform2uiv(this.addr,e)}function uy(s,e){s.uniform3uiv(this.addr,e)}function fy(s,e){s.uniform4uiv(this.addr,e)}function dy(s,e,t){let n=this.cache,i=e.length,r=Cl(t,i);un(n,r)||(s.uniform1iv(this.addr,r),fn(n,r));let a;this.type===s.SAMPLER_2D_SHADOW?a=Pl(rm):a=sm;for(let o=0;o!==i;++o)t.setTexture2D(e[o]||a,r[o])}function py(s,e,t){let n=this.cache,i=e.length,r=Cl(t,i);un(n,r)||(s.uniform1iv(this.addr,r),fn(n,r));for(let a=0;a!==i;++a)t.setTexture3D(e[a]||cm,r[a])}function my(s,e,t){let n=this.cache,i=e.length,r=Cl(t,i);un(n,r)||(s.uniform1iv(this.addr,r),fn(n,r));let a;this.type===s.SAMPLER_CUBE_SHADOW?a=Pl(am):a=lm;for(let o=0;o!==i;++o)t.setTextureCube(e[o]||a,r[o])}function gy(s,e,t){let n=this.cache,i=e.length,r=Cl(t,i);un(n,r)||(s.uniform1iv(this.addr,r),fn(n,r));for(let a=0;a!==i;++a)t.setTexture2DArray(e[a]||om,r[a])}function xy(s){switch(s){case 5126:return Zb;case 35664:return Qb;case 35665:return ey;case 35666:return ty;case 35674:return ny;case 35675:return iy;case 35676:return sy;case 5124:case 35670:return ry;case 35667:case 35671:return ay;case 35668:case 35672:return oy;case 35669:case 35673:return cy;case 5125:return ly;case 36294:return hy;case 36295:return uy;case 36296:return fy;case 35678:case 36198:case 36298:case 36306:case 35682:return dy;case 35679:case 36299:case 36307:return py;case 35680:case 36300:case 36308:case 36293:return my;case 36289:case 36303:case 36311:case 36292:return gy}}var ku=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=$b(t.type)}},Bu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=xy(t.type)}},Hu=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let r=0,a=i.length;r!==a;++r){let o=i[r];o.setValue(e,t[o.id],n)}}},Ou=/(\w+)(\])?(\[|\.)?/g;function Gp(s,e){s.seq.push(e),s.map[e.id]=e}function vy(s,e,t){let n=s.name,i=n.length;for(Ou.lastIndex=0;;){let r=Ou.exec(n),a=Ou.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===i){Gp(t,c===void 0?new ku(o,s,e):new Bu(o,s,e));break}else{let h=t.map[o];h===void 0&&(h=new Hu(o),Gp(t,h)),t=h}}}var ca=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);vy(o,l,this)}let i=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?i.push(a):r.push(a);i.length>0&&(this.seq=i.concat(r))}setValue(e,t,n,i){let r=this.map[t];r!==void 0&&r.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,r=e.length;i!==r;++i){let a=e[i];a.id in t&&n.push(a)}return n}};function Vp(s,e,t){let n=s.createShader(e);return s.shaderSource(n,t),s.compileShader(n),n}var by=37297,yy=0;function _y(s,e){let t=s.split(`
`),n=[],i=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=i;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var Wp=new Je;function My(s){ot._getMatrix(Wp,ot.workingColorSpace,s);let e=`mat3( ${Wp.elements.map(t=>t.toFixed(4))} )`;switch(ot.getTransfer(s)){case Ia:return[e,"LinearTransferOETF"];case St:return[e,"sRGBTransferOETF"];default:return ke("WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function qp(s,e,t){let n=s.getShaderParameter(e,s.COMPILE_STATUS),r=(s.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+_y(s.getShaderSource(e),o)}else return r}function Sy(s,e){let t=My(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var wy={[su]:"Linear",[ru]:"Reinhard",[au]:"Cineon",[so]:"ACESFilmic",[cu]:"AgX",[lu]:"Neutral",[ou]:"Custom"};function Ey(s,e){let t=wy[e];return t===void 0?(ke("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Al=new R;function Ty(){ot.getLuminanceCoefficients(Al);let s=Al.x.toFixed(4),e=Al.y.toFixed(4),t=Al.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Ay(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(mo).join(`
`)}function Ry(s){let e=[];for(let t in s){let n=s[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Cy(s,e){let t={},n=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(e,i),a=r.name,o=1;r.type===s.FLOAT_MAT2&&(o=2),r.type===s.FLOAT_MAT3&&(o=3),r.type===s.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:s.getAttribLocation(e,a),locationSize:o}}return t}function mo(s){return s!==""}function Xp(s,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function jp(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Py=/^[ \t]*#include +<([\w\d./]+)>/gm;function Gu(s){return s.replace(Py,Iy)}function Iy(s,e){let t=at[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Gu(t)}var Ly=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Kp(s){return s.replace(Ly,Dy)}function Dy(s,e,t,n){let i="";for(let r=parseInt(e);r<parseInt(t);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function Yp(s){let e=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?e+=`
#define HIGH_PRECISION`:s.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var Ny={[cr]:"SHADOWMAP_TYPE_PCF",[na]:"SHADOWMAP_TYPE_VSM"};function Fy(s){return Ny[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Uy={[sa]:"ENVMAP_MODE_REFRACTION"};function Oy(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":Uy[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}var zy={[Oc]:"ENVMAP_BLENDING_MULTIPLY",[lp]:"ENVMAP_BLENDING_MIX",[hp]:"ENVMAP_BLENDING_ADD"};function ky(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":zy[s.combine]||"ENVMAP_BLENDING_NONE"}function By(s,e,t,n){let i=s.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=Fy(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=Oy(t),h=ky(t),f=Ay(t),d=Ry(r),p=i.createProgram(),x,m,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(mo).join(`
`),x.length>0&&(x+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(mo).join(`
`),m.length>0&&(m+=`
`)):(x=[Yp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(mo).join(`
`),m=[Yp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==zi?"#define TONE_MAPPING":"",t.toneMapping!==zi?at.tonemapping_pars_fragment:"",t.toneMapping!==zi?Ey("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",at.colorspace_pars_fragment,Sy("linearToOutputTexel",t.outputColorSpace),Ty(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(mo).join(`
`)),a=Gu(a),a=Xp(a,t),a=jp(a,t),o=Gu(o),o=Xp(o,t),o=jp(o,t),a=Kp(a),o=Kp(o),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,x=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,m=["#define varying in",t.glslVersion===Mu?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Mu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let b=g+x+a,_=g+m+o,y=Vp(i,i.VERTEX_SHADER,b),M=Vp(i,i.FRAGMENT_SHADER,_);i.attachShader(p,y),i.attachShader(p,M),t.index0AttributeName!==void 0?i.bindAttribLocation(p,0,t.index0AttributeName):t.hasPositionAttribute===!0&&i.bindAttribLocation(p,0,"position"),i.linkProgram(p);function w(A){if(s.debug.checkShaderErrors){let I=i.getProgramInfoLog(p)||"",N=i.getShaderInfoLog(y)||"",O=i.getShaderInfoLog(M)||"",P=I.trim(),F=N.trim(),U=O.trim(),D=!0,V=!0;if(i.getProgramParameter(p,i.LINK_STATUS)===!1)if(D=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,p,y,M);else{let k=qp(i,y,"vertex"),G=qp(i,M,"fragment");Ke("WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(p,i.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+P+`
`+k+`
`+G)}else P!==""?ke("WebGLProgram: Program Info Log:",P):(F===""||U==="")&&(V=!1);V&&(A.diagnostics={runnable:D,programLog:P,vertexShader:{log:F,prefix:x},fragmentShader:{log:U,prefix:m}})}i.deleteShader(y),i.deleteShader(M),v=new ca(i,p),S=Cy(i,p)}let v;this.getUniforms=function(){return v===void 0&&w(this),v};let S;this.getAttributes=function(){return S===void 0&&w(this),S};let C=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=i.getProgramParameter(p,by)),C},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=yy++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=y,this.fragmentShader=M,this}var Hy=0,Vu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let i=this._getShaderCacheForMaterial(e);return i.has(t)===!1&&(i.add(t),t.usedTimes++),i.has(n)===!1&&(i.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Wu(e),t.set(e,n)),n}},Wu=class{constructor(e){this.id=Hy++,this.code=e,this.usedTimes=0}};function Gy(s){return s===Fs||s===lo||s===ho}function Vy(s,e,t,n,i,r){let a=new Na,o=new Vu,l=new Set,c=[],u=new Map,h=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(v){return l.add(v),v===0?"uv":`uv${v}`}function p(v,S,C,A,I,N){let O=A.fog,P=I.geometry,F=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?A.environment:null,U=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,D=e.get(v.envMap||F,U),V=f[v.type],k=n.precision;v.precision!==null&&(k=n.getMaxPrecision(v.precision),k!==v.precision&&ke("WebGLProgram.getParameters:",v.precision,"not supported, using",k,"instead."));let G=P.morphAttributes.position||P.morphAttributes.normal||P.morphAttributes.color,W=G!==void 0?G.length:0,ee=0;P.morphAttributes.position!==void 0&&(ee=1),P.morphAttributes.normal!==void 0&&(ee=2),P.morphAttributes.color!==void 0&&(ee=3);let he,q,ie,ue;if(V){let Ce=Bi[V];he=Ce.vertexShader,q=Ce.fragmentShader}else{he=v.vertexShader,q=v.fragmentShader;let Ce=o.getVertexShaderStage(v),At=o.getFragmentShaderStage(v);o.update(v,Ce,At),ie=Ce.id,ue=At.id}let _e=s.getRenderTarget(),fe=s.state.buffers.depth.getReversed(),Le=I.isInstancedMesh===!0,dt=I.isBatchedMesh===!0,Ge=!!v.map,$e=!!v.matcap,tt=!!D,ne=tt&&D.isPMREMTexture===!0,xe=!!v.aoMap,pe=!!v.lightMap,De=!!v.bumpMap&&v.wireframe===!1,Te=!!v.normalMap,et=!!v.displacementMap,Be=!!v.emissiveMap,ht=!!v.metalnessMap,pt=!!v.roughnessMap,vt=v.anisotropy>0,H=v.clearcoat>0,rn=v.diffuseRoughness>0,lt=v.dispersion>0,It=v.retroreflectivity>0,Me=v.iridescence>0,$t=v.sheen>0,je=v.transmission>0,Ye=vt&&!!v.anisotropyMap,L=H&&!!v.clearcoatMap,E=H&&!!v.clearcoatNormalMap,j=H&&!!v.clearcoatRoughnessMap,ce=rn&&!!v.diffuseRoughnessMap,te=Me&&!!v.iridescenceMap,me=Me&&!!v.iridescenceThicknessMap,Se=$t&&!!v.sheenColorMap,$=$t&&!!v.sheenRoughnessMap,Z=!!v.specularMap,ve=!!v.specularColorMap,z=!!v.specularIntensityMap,Q=je&&!!v.transmissionMap,J=je&&!!v.thicknessMap,be=!!v.gradientMap,de=!!v.alphaMap,ge=v.alphaTest>0,Ve=!!v.alphaHash,it=!!v.extensions,le=zi;v.toneMapped&&(_e===null||_e.isXRRenderTarget===!0)&&(le=s.toneMapping);let Xe=ne?D.isCompressedCubeTexture?D.image[0].mipmaps:D.mipmaps:null,nt={shaderID:V,shaderType:v.type,shaderName:v.name,vertexShader:he,fragmentShader:q,defines:v.defines,customVertexShaderID:ie,customFragmentShaderID:ue,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:k,batching:dt,batchingColor:dt&&I._colorsTexture!==null,instancing:Le,instancingColor:Le&&I.instanceColor!==null,instancingMorph:Le&&I.morphTexture!==null,outputColorSpace:_e===null?s.outputColorSpace:_e.isXRRenderTarget===!0?_e.texture.colorSpace:ot.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:Ge,matcap:$e,envMap:tt,envMapMode:tt&&D.mapping,envMapPMREM:ne,envMapMaxLod:ne?Xe.length-1:null,envMapSize:ne?Xe[0].width:null,aoMap:xe,lightMap:pe,bumpMap:De,normalMap:Te,displacementMap:et,emissiveMap:Be,normalMapObjectSpace:Te&&v.normalMapType===pp,normalMapTangentSpace:Te&&v.normalMapType===fo,packedNormalMap:Te&&v.normalMapType===fo&&Gy(v.normalMap.format),metalnessMap:ht,roughnessMap:pt,anisotropy:vt,anisotropyMap:Ye,clearcoat:H,clearcoatMap:L,clearcoatNormalMap:E,clearcoatRoughnessMap:j,diffuseRoughness:rn,diffuseRoughnessMap:ce,dispersion:lt,retroreflection:It,iridescence:Me,iridescenceMap:te,iridescenceThicknessMap:me,sheen:$t,sheenColorMap:Se,sheenRoughnessMap:$,specularMap:Z,specularColorMap:ve,specularIntensityMap:z,transmission:je,transmissionMap:Q,thicknessMap:J,gradientMap:be,opaque:v.transparent===!1&&v.blending===ia&&v.alphaToCoverage===!1,alphaMap:de,alphaTest:ge,alphaHash:Ve,combine:v.combine,mapUv:Ge&&d(v.map.channel),aoMapUv:xe&&d(v.aoMap.channel),lightMapUv:pe&&d(v.lightMap.channel),bumpMapUv:De&&d(v.bumpMap.channel),normalMapUv:Te&&d(v.normalMap.channel),displacementMapUv:et&&d(v.displacementMap.channel),emissiveMapUv:Be&&d(v.emissiveMap.channel),metalnessMapUv:ht&&d(v.metalnessMap.channel),roughnessMapUv:pt&&d(v.roughnessMap.channel),anisotropyMapUv:Ye&&d(v.anisotropyMap.channel),clearcoatMapUv:L&&d(v.clearcoatMap.channel),clearcoatNormalMapUv:E&&d(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:j&&d(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ce&&d(v.diffuseRoughnessMap.channel),iridescenceMapUv:te&&d(v.iridescenceMap.channel),iridescenceThicknessMapUv:me&&d(v.iridescenceThicknessMap.channel),sheenColorMapUv:Se&&d(v.sheenColorMap.channel),sheenRoughnessMapUv:$&&d(v.sheenRoughnessMap.channel),specularMapUv:Z&&d(v.specularMap.channel),specularColorMapUv:ve&&d(v.specularColorMap.channel),specularIntensityMapUv:z&&d(v.specularIntensityMap.channel),transmissionMapUv:Q&&d(v.transmissionMap.channel),thicknessMapUv:J&&d(v.thicknessMap.channel),alphaMapUv:de&&d(v.alphaMap.channel),vertexTangents:!!P.attributes.tangent&&(Te||vt),vertexNormals:!!P.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!P.attributes.color&&P.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!P.attributes.uv&&(Ge||de),fog:!!O,useFog:v.fog===!0,fogExp2:!!O&&O.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||P.attributes.normal===void 0&&Te===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:fe,skinning:I.isSkinnedMesh===!0,hasPositionAttribute:P.attributes.position!==void 0,morphTargets:P.morphAttributes.position!==void 0,morphNormals:P.morphAttributes.normal!==void 0,morphColors:P.morphAttributes.color!==void 0,morphTargetsCount:W,morphTextureStride:ee,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numLightProbeGrids:N.filter(Ce=>Ce.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:v.dithering,shadowMapEnabled:s.shadowMap.enabled&&C.length>0,shadowMapType:s.shadowMap.type,toneMapping:le,decodeVideoTexture:Ge&&v.map.isVideoTexture===!0&&ot.getTransfer(v.map.colorSpace)===St,decodeVideoTextureEmissive:Be&&v.emissiveMap.isVideoTexture===!0&&ot.getTransfer(v.emissiveMap.colorSpace)===St,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===Ct,flipSided:v.side===hn,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:it&&v.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(it&&v.extensions.multiDraw===!0||dt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return nt.vertexUv1s=l.has(1),nt.vertexUv2s=l.has(2),nt.vertexUv3s=l.has(3),l.clear(),nt}function x(v){let S=[];if(v.shaderID?S.push(v.shaderID):(S.push(v.customVertexShaderID),S.push(v.customFragmentShaderID)),v.defines!==void 0)for(let C in v.defines)S.push(C),S.push(v.defines[C]);return v.isRawShaderMaterial===!1&&(m(S,v),g(S,v),S.push(s.outputColorSpace)),S.push(v.customProgramCacheKey),S.join()}function m(v,S){v.push(S.precision),v.push(S.outputColorSpace),v.push(S.envMapMode),v.push(S.envMapPMREM),v.push(S.envMapMaxLod),v.push(S.envMapSize),v.push(S.mapUv),v.push(S.alphaMapUv),v.push(S.lightMapUv),v.push(S.aoMapUv),v.push(S.bumpMapUv),v.push(S.normalMapUv),v.push(S.displacementMapUv),v.push(S.emissiveMapUv),v.push(S.metalnessMapUv),v.push(S.roughnessMapUv),v.push(S.anisotropyMapUv),v.push(S.clearcoatMapUv),v.push(S.clearcoatNormalMapUv),v.push(S.clearcoatRoughnessMapUv),v.push(S.diffuseRoughnessMapUv),v.push(S.iridescenceMapUv),v.push(S.iridescenceThicknessMapUv),v.push(S.sheenColorMapUv),v.push(S.sheenRoughnessMapUv),v.push(S.specularMapUv),v.push(S.specularColorMapUv),v.push(S.specularIntensityMapUv),v.push(S.transmissionMapUv),v.push(S.thicknessMapUv),v.push(S.combine),v.push(S.fogExp2),v.push(S.sizeAttenuation),v.push(S.morphTargetsCount),v.push(S.numSunLights),v.push(S.numDirLights),v.push(S.numPointLights),v.push(S.numSpotLights),v.push(S.numSpotLightMaps),v.push(S.numHemiLights),v.push(S.numRectAreaLights),v.push(S.numSunLightShadows),v.push(S.numDirLightShadows),v.push(S.numPointLightShadows),v.push(S.numSpotLightShadows),v.push(S.numSpotLightShadowsWithMaps),v.push(S.numLightProbes),v.push(S.numLightProbeGrids),v.push(S.shadowMapType),v.push(S.toneMapping),v.push(S.numClippingPlanes),v.push(S.numClipIntersection),v.push(S.depthPacking)}function g(v,S){a.disableAll(),S.instancing&&a.enable(0),S.instancingColor&&a.enable(1),S.instancingMorph&&a.enable(2),S.matcap&&a.enable(3),S.envMap&&a.enable(4),S.normalMapObjectSpace&&a.enable(5),S.normalMapTangentSpace&&a.enable(6),S.clearcoat&&a.enable(7),S.iridescence&&a.enable(8),S.alphaTest&&a.enable(9),S.vertexColors&&a.enable(10),S.vertexAlphas&&a.enable(11),S.vertexUv1s&&a.enable(12),S.vertexUv2s&&a.enable(13),S.vertexUv3s&&a.enable(14),S.vertexTangents&&a.enable(15),S.anisotropy&&a.enable(16),S.alphaHash&&a.enable(17),S.batching&&a.enable(18),S.dispersion&&a.enable(19),S.retroreflection&&a.enable(24),S.diffuseRoughness&&a.enable(25),S.batchingColor&&a.enable(20),S.gradientMap&&a.enable(21),S.packedNormalMap&&a.enable(22),S.vertexNormals&&a.enable(23),v.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),S.numLightProbeGrids>0&&a.enable(22),S.hasPositionAttribute&&a.enable(23),v.push(a.mask)}function b(v){let S=f[v.type],C;if(S){let A=Bi[S];C=Pp.clone(A.uniforms)}else C=v.uniforms;return C}function _(v,S){let C=u.get(S);return C!==void 0?++C.usedTimes:(C=new By(s,S,v,i),c.push(C),u.set(S,C)),C}function y(v){if(--v.usedTimes===0){let S=c.indexOf(v);c[S]=c[c.length-1],c.pop(),u.delete(v.cacheKey),v.destroy()}}function M(v){o.remove(v)}function w(){o.dispose()}return{getParameters:p,getProgramCacheKey:x,getUniforms:b,acquireProgram:_,releaseProgram:y,releaseShaderCache:M,programs:c,dispose:w}}function Wy(){let s=new WeakMap;function e(a){return s.has(a)}function t(a){let o=s.get(a);return o===void 0&&(o={},s.set(a,o)),o}function n(a){s.delete(a)}function i(a,o,l){s.get(a)[o]=l}function r(){s=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:r}}function qy(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.materialVariant!==e.materialVariant?s.materialVariant-e.materialVariant:s.z!==e.z?s.z-e.z:s.id-e.id}function Jp(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function $p(){let s=[],e=0,t=[],n=[],i=[];function r(){e=0,t.length=0,n.length=0,i.length=0}function a(f){let d=0;return f.isInstancedMesh&&(d+=2),f.isSkinnedMesh&&(d+=1),d}function o(f,d,p,x,m,g){let b=s[e];return b===void 0?(b={id:f.id,object:f,geometry:d,material:p,materialVariant:a(f),groupOrder:x,renderOrder:f.renderOrder,z:m,group:g},s[e]=b):(b.id=f.id,b.object=f,b.geometry=d,b.material=p,b.materialVariant=a(f),b.groupOrder=x,b.renderOrder=f.renderOrder,b.z=m,b.group=g),e++,b}function l(f,d,p,x,m,g,b){b.reversedDepth===!0&&(m=-m);let _=o(f,d,p,x,m,g);p.transmission>0?n.push(_):p.transparent===!0?i.push(_):t.push(_)}function c(f,d,p,x,m,g){let b=o(f,d,p,x,m,g);p.transmission>0?n.unshift(b):p.transparent===!0?i.unshift(b):t.unshift(b)}function u(f,d){t.length>1&&t.sort(f||qy),n.length>1&&n.sort(d||Jp),i.length>1&&i.sort(d||Jp)}function h(){for(let f=e,d=s.length;f<d;f++){let p=s[f];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:i,init:r,push:l,unshift:c,finish:h,sort:u}}function Xy(){let s=new WeakMap;function e(n,i){let r=s.get(n),a;return r===void 0?(a=new $p,s.set(n,[a])):i>=r.length?(a=new $p,r.push(a)):a=r[i],a}function t(){s=new WeakMap}return{get:e,dispose:t}}function jy(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new R,color:new Fe};break;case"SpotLight":t={position:new R,direction:new R,color:new Fe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new R,color:new Fe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new R,skyColor:new Fe,groundColor:new Fe};break;case"RectAreaLight":t={color:new Fe,position:new R,halfWidth:new R,halfHeight:new R};break}return s[e.id]=t,t}}}function Ky(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ae};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ae};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ae,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}var Yy=0;function Jy(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function $y(s){let e=new jy,t=Ky(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new R);let i=new R,r=new Ae,a=new Ae;function o(c){let u=0,h=0,f=0;for(let N=0;N<9;N++)n.probe[N].set(0,0,0);let d=0,p=0,x=0,m=0,g=0,b=0,_=0,y=0,M=0,w=0,v=0,S=0,C=0,A=0;c.sort(Jy);for(let N=0,O=c.length;N<O;N++){let P=c[N],F=P.color,U=P.intensity,D=P.distance,V=null;if(P.shadow&&P.shadow.map&&(P.shadow.map.texture.format===Fs?V=P.shadow.map.texture:V=P.shadow.map.depthTexture||P.shadow.map.texture),P.isAmbientLight)u+=F.r*U,h+=F.g*U,f+=F.b*U;else if(P.isLightProbe){for(let k=0;k<9;k++)n.probe[k].addScaledVector(P.sh.coefficients[k],U);A++}else if(P.isSunLight){let k=e.get(P);if(k.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let G=P.shadow,W=t.get(P);W.shadowIntensity=G.intensity,W.shadowBias=G.bias,W.shadowNormalBias=G.normalBias,W.shadowRadius=G.radius,W.shadowMapSize.copy(G.mapSize).multiply(G.getFrameExtents()),n.sunShadow[p]=W,n.sunShadowMap[p]=V;let ee=G.getViewportCount();for(let he=0;he<ee;he++)n.sunShadowMatrix[x+he]=G.getMatrix(he),n.sunShadowCascade[x+he]=G._cascadeData[he];x+=ee,p++}n.sun[d]=k,d++}else if(P.isDirectionalLight){let k=e.get(P);if(k.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let G=P.shadow,W=t.get(P);W.shadowIntensity=G.intensity,W.shadowBias=G.bias,W.shadowNormalBias=G.normalBias,W.shadowRadius=G.radius,W.shadowMapSize=G.mapSize,n.directionalShadow[m]=W,n.directionalShadowMap[m]=V,n.directionalShadowMatrix[m]=P.shadow.matrix,M++}n.directional[m]=k,m++}else if(P.isSpotLight){let k=e.get(P);k.position.setFromMatrixPosition(P.matrixWorld),k.color.copy(F).multiplyScalar(U),k.distance=D,k.coneCos=Math.cos(P.angle),k.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),k.decay=P.decay,n.spot[b]=k;let G=P.shadow;if(P.map&&(n.spotLightMap[S]=P.map,S++,G.updateMatrices(P),P.castShadow&&C++),n.spotLightMatrix[b]=G.matrix,P.castShadow){let W=t.get(P);W.shadowIntensity=G.intensity,W.shadowBias=G.bias,W.shadowNormalBias=G.normalBias,W.shadowRadius=G.radius,W.shadowMapSize=G.mapSize,n.spotShadow[b]=W,n.spotShadowMap[b]=V,v++}b++}else if(P.isRectAreaLight){let k=e.get(P);k.color.copy(F).multiplyScalar(U),k.halfWidth.set(P.width*.5,0,0),k.halfHeight.set(0,P.height*.5,0),n.rectArea[_]=k,_++}else if(P.isPointLight){let k=e.get(P);if(k.color.copy(P.color).multiplyScalar(P.intensity),k.distance=P.distance,k.decay=P.decay,P.castShadow){let G=P.shadow,W=t.get(P);W.shadowIntensity=G.intensity,W.shadowBias=G.bias,W.shadowNormalBias=G.normalBias,W.shadowRadius=G.radius,W.shadowMapSize=G.mapSize,W.shadowCameraNear=G.camera.near,W.shadowCameraFar=G.camera.far,n.pointShadow[g]=W,n.pointShadowMap[g]=V,n.pointShadowMatrix[g]=P.shadow.matrix,w++}n.point[g]=k,g++}else if(P.isHemisphereLight){let k=e.get(P);k.skyColor.copy(P.color).multiplyScalar(U),k.groundColor.copy(P.groundColor).multiplyScalar(U),n.hemi[y]=k,y++}}_>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Pe.LTC_FLOAT_1,n.rectAreaLTC2=Pe.LTC_FLOAT_2):(n.rectAreaLTC1=Pe.LTC_HALF_1,n.rectAreaLTC2=Pe.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=f;let I=n.hash;(I.sunLength!==d||I.directionalLength!==m||I.pointLength!==g||I.spotLength!==b||I.rectAreaLength!==_||I.hemiLength!==y||I.numSunShadows!==p||I.numDirectionalShadows!==M||I.numPointShadows!==w||I.numSpotShadows!==v||I.numSpotMaps!==S||I.numLightProbes!==A)&&(n.sun.length=d,n.directional.length=m,n.spot.length=b,n.rectArea.length=_,n.point.length=g,n.hemi.length=y,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=M,n.directionalShadowMap.length=M,n.directionalShadowMatrix.length=M,n.pointShadow.length=w,n.pointShadowMap.length=w,n.pointShadowMatrix.length=w,n.spotShadow.length=v,n.spotShadowMap.length=v,n.spotLightMatrix.length=v+S-C,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=C,n.numLightProbes=A,I.sunLength=d,I.directionalLength=m,I.pointLength=g,I.spotLength=b,I.rectAreaLength=_,I.hemiLength=y,I.numSunShadows=p,I.numDirectionalShadows=M,I.numPointShadows=w,I.numSpotShadows=v,I.numSpotMaps=S,I.numLightProbes=A,n.version=Yy++)}function l(c,u){let h=0,f=0,d=0,p=0,x=0,m=0,g=u.matrixWorldInverse;for(let b=0,_=c.length;b<_;b++){let y=c[b];if(y.isSunLight){let M=n.sun[h];M.direction.setFromMatrixPosition(y.matrixWorld),M.direction.transformDirection(g),h++}else if(y.isDirectionalLight){let M=n.directional[f];M.direction.setFromMatrixPosition(y.matrixWorld),i.setFromMatrixPosition(y.target.matrixWorld),M.direction.sub(i),M.direction.transformDirection(g),f++}else if(y.isSpotLight){let M=n.spot[p];M.position.setFromMatrixPosition(y.matrixWorld),M.position.applyMatrix4(g),M.direction.setFromMatrixPosition(y.matrixWorld),i.setFromMatrixPosition(y.target.matrixWorld),M.direction.sub(i),M.direction.transformDirection(g),p++}else if(y.isRectAreaLight){let M=n.rectArea[x];M.position.setFromMatrixPosition(y.matrixWorld),M.position.applyMatrix4(g),a.identity(),r.copy(y.matrixWorld),r.premultiply(g),a.extractRotation(r),M.halfWidth.set(y.width*.5,0,0),M.halfHeight.set(0,y.height*.5,0),M.halfWidth.applyMatrix4(a),M.halfHeight.applyMatrix4(a),x++}else if(y.isPointLight){let M=n.point[d];M.position.setFromMatrixPosition(y.matrixWorld),M.position.applyMatrix4(g),d++}else if(y.isHemisphereLight){let M=n.hemi[m];M.direction.setFromMatrixPosition(y.matrixWorld),M.direction.transformDirection(g),m++}}}return{setup:o,setupView:l,state:n}}function Zp(s){let e=new $y(s),t=[],n=[],i=[];function r(h){u.camera=h,t.length=0,n.length=0,i.length=0}function a(h){h.isLightProbeGrid?i.push(h):t.push(h)}function o(h){n.push(h)}function l(){e.setup(t),i.sort((h,f)=>h.priority-f.priority||h.id-f.id)}function c(h){e.setupView(t,h)}let u={lightsArray:t,shadowsArray:n,lightProbeGridArray:i,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function Zy(s){let e=new WeakMap;function t(i,r=0){let a=e.get(i),o;return a===void 0?(o=new Zp(s),e.set(i,[o])):r>=a.length?(o=new Zp(s),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var Qy=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,e_=`uniform sampler2D shadow_pass;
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
}`,t_=[new R(1,0,0),new R(-1,0,0),new R(0,1,0),new R(0,-1,0),new R(0,0,1),new R(0,0,-1)],n_=[new R(0,-1,0),new R(0,-1,0),new R(0,0,1),new R(0,0,-1),new R(0,-1,0),new R(0,-1,0)],Qp=new Ae,po=new R,zu=new R;function i_(s,e,t){let n=new Cs,i=new ae,r=new ae,a=new _t,o=new Tc,l=new Ac,c={},u=t.maxTextureSize,h={[Oi]:hn,[hn]:Oi,[Ct]:Ct},f=new wn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ae},radius:{value:4}},vertexShader:Qy,fragmentShader:e_}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let p=new rt;p.setAttribute("position",new Ut(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new qe(p,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=cr;let g=this.type;this.render=function(w,v,S){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||w.length===0)return;this.type===Wd&&(ke("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=cr);let C=s.getRenderTarget(),A=s.getActiveCubeFace(),I=s.getActiveMipmapLevel(),N=s.state;N.setBlending(lr),N.buffers.depth.getReversed()===!0?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);let O=g!==this.type;O&&v.traverse(function(P){P.material&&(Array.isArray(P.material)?P.material.forEach(F=>F.needsUpdate=!0):P.material.needsUpdate=!0)});for(let P=0,F=w.length;P<F;P++){let U=w[P],D=U.shadow;if(D===void 0){ke("WebGLShadowMap:",U,"has no shadow.");continue}if(D.autoUpdate===!1&&D.needsUpdate===!1)continue;i.copy(D.mapSize);let V=D.getFrameExtents();i.multiply(V),r.copy(D.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(r.x=Math.floor(u/V.x),i.x=r.x*V.x,D.mapSize.x=r.x),i.y>u&&(r.y=Math.floor(u/V.y),i.y=r.y*V.y,D.mapSize.y=r.y));let k=s.state.buffers.depth.getReversed();if(D.camera._reversedDepth=k,D.map===null||O===!0){if(D.map!==null&&(D.map.depthTexture!==null&&(D.map.depthTexture.dispose(),D.map.depthTexture=null),D.map.dispose()),this.type===na){if(U.isPointLight){ke("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}D.map=new On(i.x,i.y,{format:Fs,type:ei,minFilter:wt,magFilter:wt,generateMipmaps:!1}),D.map.texture.name=U.name+".shadowMap",D.map.depthTexture=new is(i.x,i.y,Qn),D.map.depthTexture.name=U.name+".shadowMapDepth",D.map.depthTexture.format=es,D.map.depthTexture.compareFunction=null,D.map.depthTexture.minFilter=Vt,D.map.depthTexture.magFilter=Vt}else U.isPointLight?(D.map=new go(i.x),D.map.depthTexture=new Ha(i.x,_i)):(D.map=new On(i.x,i.y),D.map.depthTexture=new is(i.x,i.y,_i)),D.map.depthTexture.name=U.name+".shadowMap",D.map.depthTexture.format=es,this.type===cr?(D.map.depthTexture.compareFunction=k?bu:vu,D.map.depthTexture.minFilter=wt,D.map.depthTexture.magFilter=wt):(D.map.depthTexture.compareFunction=null,D.map.depthTexture.minFilter=Vt,D.map.depthTexture.magFilter=Vt);D.camera.updateProjectionMatrix()}D.map.isWebGLCubeRenderTarget!==!0&&(D.map.width!==i.x||D.map.height!==i.y)&&D.map.setSize(i.x,i.y);let G=D.map.isWebGLCubeRenderTarget?6:D.getViewportCount();U.isPointLight!==!0&&D.updateMatrices(U,S);let W=(D.camera.layers.mask&4294967294)!==0?D.camera.layers:S.layers;for(let ee=0;ee<G;ee++){let he=D.getCamera(ee);if(U.isPointLight){let q=D.camera,ie=D.matrix,ue=U.distance||q.far;ue!==q.far&&(q.far=ue,q.updateProjectionMatrix()),po.setFromMatrixPosition(U.matrixWorld),q.position.copy(po),zu.copy(q.position),zu.add(t_[ee]),q.up.copy(n_[ee]),q.lookAt(zu),q.updateMatrixWorld(),ie.makeTranslation(-po.x,-po.y,-po.z),Qp.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse),D._frustum.setFromProjectionMatrix(Qp,q.coordinateSystem,q.reversedDepth)}if(D.map.isWebGLCubeRenderTarget)s.setRenderTarget(D.map,ee),s.clear();else{ee===0&&(s.setRenderTarget(D.map),s.clear());let q=D.getViewport(ee);a.set(r.x*q.x,r.y*q.y,r.x*q.z,r.y*q.w),N.viewport(a)}n=D.getFrustum(ee),y(v,S,he,U,W,this.type)}D.isPointLightShadow!==!0&&this.type===na&&b(D,S),D.needsUpdate=!1}g=this.type,m.needsUpdate=!1,s.setRenderTarget(C,A,I)};function b(w,v){let S=e.update(x);f.defines.VSM_SAMPLES!==w.blurSamples&&(f.defines.VSM_SAMPLES=w.blurSamples,d.defines.VSM_SAMPLES=w.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),w.mapPass===null?w.mapPass=new On(i.x,i.y,{format:Fs,type:ei}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),f.uniforms.shadow_pass.value=w.map.depthTexture,f.uniforms.resolution.value.set(w.map.width,w.map.height),f.uniforms.radius.value=w.radius,s.setRenderTarget(w.mapPass),s.clear(),s.renderBufferDirect(v,null,S,f,x,null),d.uniforms.shadow_pass.value=w.mapPass.texture,d.uniforms.resolution.value.set(w.map.width,w.map.height),d.uniforms.radius.value=w.radius,s.setRenderTarget(w.map),s.clear(),s.renderBufferDirect(v,null,S,d,x,null)}function _(w,v,S,C){let A=null,I=S.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(I!==void 0)A=I;else if(A=S.isPointLight===!0?l:o,s.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){let N=A.uuid,O=v.uuid,P=c[N];P===void 0&&(P={},c[N]=P);let F=P[O];F===void 0&&(F=A.clone(),P[O]=F,v.addEventListener("dispose",M)),A=F}if(A.visible=v.visible,A.wireframe=v.wireframe,C===na?A.side=v.shadowSide!==null?v.shadowSide:v.side:A.side=v.shadowSide!==null?v.shadowSide:h[v.side],A.alphaMap=v.alphaMap,A.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,A.map=v.map,A.clipShadows=v.clipShadows,A.clippingPlanes=v.clippingPlanes,A.clipIntersection=v.clipIntersection,A.displacementMap=v.displacementMap,A.displacementScale=v.displacementScale,A.displacementBias=v.displacementBias,A.wireframeLinewidth=v.wireframeLinewidth,A.linewidth=v.linewidth,S.isPointLight===!0&&A.isMeshDistanceMaterial===!0){let N=s.properties.get(A);N.light=S}return A}function y(w,v,S,C,A,I){if(w.visible===!1)return;if(w.layers.test(A)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&I===na)&&(!w.frustumCulled||w.intersectsFrustum(n))){w.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,w.matrixWorld);let P=e.update(w),F=w.material;if(Array.isArray(F)){let U=P.groups;for(let D=0,V=U.length;D<V;D++){let k=U[D],G=F[k.materialIndex];if(G&&G.visible){let W=_(w,G,C,I);w.onBeforeShadow(s,w,v,S,P,W,k),s.renderBufferDirect(S,null,P,W,w,k),w.onAfterShadow(s,w,v,S,P,W,k)}}}else if(F.visible){let U=_(w,F,C,I);w.onBeforeShadow(s,w,v,S,P,U,null),s.renderBufferDirect(S,null,P,U,w,null),w.onAfterShadow(s,w,v,S,P,U,null)}}let O=w.children;for(let P=0,F=O.length;P<F;P++)y(O[P],v,S,C,A,I)}function M(w){w.target.removeEventListener("dispose",M);for(let S in c){let C=c[S],A=w.target.uuid;A in C&&(C[A].dispose(),delete C[A])}}}function s_(s,e){function t(){let z=!1,Q=new _t,J=null,be=new _t(0,0,0,0);return{setMask:function(de){J!==de&&!z&&(s.colorMask(de,de,de,de),J=de)},setLocked:function(de){z=de},setClear:function(de,ge,Ve,it,le){le===!0&&(de*=it,ge*=it,Ve*=it),Q.set(de,ge,Ve,it),be.equals(Q)===!1&&(s.clearColor(de,ge,Ve,it),be.copy(Q))},reset:function(){z=!1,J=null,be.set(-1,0,0,0)}}}function n(){let z=!1,Q=!1,J=null,be=null,de=null;return{setReversed:function(ge){if(Q!==ge){let Ve=e.get("EXT_clip_control");ge?Ve.clipControlEXT(Ve.LOWER_LEFT_EXT,Ve.ZERO_TO_ONE_EXT):Ve.clipControlEXT(Ve.LOWER_LEFT_EXT,Ve.NEGATIVE_ONE_TO_ONE_EXT),Q=ge;let it=de;de=null,this.setClear(it)}},getReversed:function(){return Q},setTest:function(ge){ge?fe(s.DEPTH_TEST):Le(s.DEPTH_TEST)},setMask:function(ge){J!==ge&&!z&&(s.depthMask(ge),J=ge)},setFunc:function(ge){if(Q&&(ge=wp[ge]),be!==ge){switch(ge){case ac:s.depthFunc(s.NEVER);break;case oc:s.depthFunc(s.ALWAYS);break;case cc:s.depthFunc(s.LESS);break;case kr:s.depthFunc(s.LEQUAL);break;case lc:s.depthFunc(s.EQUAL);break;case hc:s.depthFunc(s.GEQUAL);break;case uc:s.depthFunc(s.GREATER);break;case fc:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}be=ge}},setLocked:function(ge){z=ge},setClear:function(ge){de!==ge&&(de=ge,Q&&(ge=1-ge),s.clearDepth(ge))},reset:function(){z=!1,J=null,be=null,de=null,Q=!1}}}function i(){let z=!1,Q=null,J=null,be=null,de=null,ge=null,Ve=null,it=null,le=null;return{setTest:function(Xe){z||(Xe?fe(s.STENCIL_TEST):Le(s.STENCIL_TEST))},setMask:function(Xe){Q!==Xe&&!z&&(s.stencilMask(Xe),Q=Xe)},setFunc:function(Xe,nt,Ce){(J!==Xe||be!==nt||de!==Ce)&&(s.stencilFunc(Xe,nt,Ce),J=Xe,be=nt,de=Ce)},setOp:function(Xe,nt,Ce){(ge!==Xe||Ve!==nt||it!==Ce)&&(s.stencilOp(Xe,nt,Ce),ge=Xe,Ve=nt,it=Ce)},setLocked:function(Xe){z=Xe},setClear:function(Xe){le!==Xe&&(s.clearStencil(Xe),le=Xe)},reset:function(){z=!1,Q=null,J=null,be=null,de=null,ge=null,Ve=null,it=null,le=null}}}let r=new t,a=new n,o=new i,l={},c=new WeakMap,u={},h={},f={},d=new WeakMap,p=[],x=null,m=!1,g=null,b=null,_=null,y=null,M=null,w=null,v=null,S=new Fe(0,0,0),C=0,A=!1,I=null,N=null,O=null,P=null,F=null,U=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),D=!1,V=0,k=s.getParameter(s.VERSION);k.indexOf("WebGL")!==-1?(V=parseFloat(/^WebGL (\d)/.exec(k)[1]),D=V>=1):k.indexOf("OpenGL ES")!==-1&&(V=parseFloat(/^OpenGL ES (\d)/.exec(k)[1]),D=V>=2);let G=null,W={},ee=s.getParameter(s.SCISSOR_BOX),he=s.getParameter(s.VIEWPORT),q=new _t().fromArray(ee),ie=new _t().fromArray(he);function ue(z,Q,J,be){let de=new Uint8Array(4),ge=s.createTexture();s.bindTexture(z,ge),s.texParameteri(z,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(z,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Ve=0;Ve<J;Ve++)z===s.TEXTURE_3D||z===s.TEXTURE_2D_ARRAY?s.texImage3D(Q,0,s.RGBA,1,1,be,0,s.RGBA,s.UNSIGNED_BYTE,de):s.texImage2D(Q+Ve,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,de);return ge}let _e={};_e[s.TEXTURE_2D]=ue(s.TEXTURE_2D,s.TEXTURE_2D,1),_e[s.TEXTURE_CUBE_MAP]=ue(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),_e[s.TEXTURE_2D_ARRAY]=ue(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),_e[s.TEXTURE_3D]=ue(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),fe(s.DEPTH_TEST),a.setFunc(kr),De(!1),Te(Qh),fe(s.CULL_FACE),xe(lr);function fe(z){u[z]!==!0&&(s.enable(z),u[z]=!0)}function Le(z){u[z]!==!1&&(s.disable(z),u[z]=!1)}function dt(z,Q){return f[z]!==Q?(s.bindFramebuffer(z,Q),f[z]=Q,z===s.DRAW_FRAMEBUFFER&&(f[s.FRAMEBUFFER]=Q),z===s.FRAMEBUFFER&&(f[s.DRAW_FRAMEBUFFER]=Q),!0):!1}function Ge(z,Q){let J=p,be=!1;if(z){J=d.get(Q),J===void 0&&(J=[],d.set(Q,J));let de=z.textures;if(J.length!==de.length||J[0]!==s.COLOR_ATTACHMENT0){for(let ge=0,Ve=de.length;ge<Ve;ge++)J[ge]=s.COLOR_ATTACHMENT0+ge;J.length=de.length,be=!0}}else J[0]!==s.BACK&&(J[0]=s.BACK,be=!0);be&&s.drawBuffers(J)}function $e(z){return x!==z?(s.useProgram(z),x=z,!0):!1}let tt={[hr]:s.FUNC_ADD,[Xd]:s.FUNC_SUBTRACT,[jd]:s.FUNC_REVERSE_SUBTRACT};tt[Kd]=s.MIN,tt[Yd]=s.MAX;let ne={[Jd]:s.ZERO,[$d]:s.ONE,[Zd]:s.SRC_COLOR,[nu]:s.SRC_ALPHA,[sp]:s.SRC_ALPHA_SATURATE,[np]:s.DST_COLOR,[ep]:s.DST_ALPHA,[Qd]:s.ONE_MINUS_SRC_COLOR,[iu]:s.ONE_MINUS_SRC_ALPHA,[ip]:s.ONE_MINUS_DST_COLOR,[tp]:s.ONE_MINUS_DST_ALPHA,[rp]:s.CONSTANT_COLOR,[ap]:s.ONE_MINUS_CONSTANT_COLOR,[op]:s.CONSTANT_ALPHA,[cp]:s.ONE_MINUS_CONSTANT_ALPHA};function xe(z,Q,J,be,de,ge,Ve,it,le,Xe){if(z===lr){m===!0&&(Le(s.BLEND),m=!1);return}if(m===!1&&(fe(s.BLEND),m=!0),z!==qd){if(z!==g||Xe!==A){if((b!==hr||M!==hr)&&(s.blendEquation(s.FUNC_ADD),b=hr,M=hr),Xe)switch(z){case ia:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case oi:s.blendFunc(s.ONE,s.ONE);break;case eu:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case tu:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:Ke("WebGLState: Invalid blending: ",z);break}else switch(z){case ia:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case oi:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case eu:Ke("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case tu:Ke("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ke("WebGLState: Invalid blending: ",z);break}_=null,y=null,w=null,v=null,S.set(0,0,0),C=0,g=z,A=Xe}return}de=de||Q,ge=ge||J,Ve=Ve||be,(Q!==b||de!==M)&&(s.blendEquationSeparate(tt[Q],tt[de]),b=Q,M=de),(J!==_||be!==y||ge!==w||Ve!==v)&&(s.blendFuncSeparate(ne[J],ne[be],ne[ge],ne[Ve]),_=J,y=be,w=ge,v=Ve),(it.equals(S)===!1||le!==C)&&(s.blendColor(it.r,it.g,it.b,le),S.copy(it),C=le),g=z,A=!1}function pe(z,Q){z.side===Ct?Le(s.CULL_FACE):fe(s.CULL_FACE);let J=z.side===hn;Q&&(J=!J),De(J),z.blending===ia&&z.transparent===!1?xe(lr):xe(z.blending,z.blendEquation,z.blendSrc,z.blendDst,z.blendEquationAlpha,z.blendSrcAlpha,z.blendDstAlpha,z.blendColor,z.blendAlpha,z.premultipliedAlpha),a.setFunc(z.depthFunc),a.setTest(z.depthTest),a.setMask(z.depthWrite),r.setMask(z.colorWrite);let be=z.stencilWrite;o.setTest(be),be&&(o.setMask(z.stencilWriteMask),o.setFunc(z.stencilFunc,z.stencilRef,z.stencilFuncMask),o.setOp(z.stencilFail,z.stencilZFail,z.stencilZPass)),Be(z.polygonOffset,z.polygonOffsetFactor,z.polygonOffsetUnits),z.alphaToCoverage===!0?fe(s.SAMPLE_ALPHA_TO_COVERAGE):Le(s.SAMPLE_ALPHA_TO_COVERAGE)}function De(z){I!==z&&(z?s.frontFace(s.CW):s.frontFace(s.CCW),I=z)}function Te(z){z!==Gd?(fe(s.CULL_FACE),z!==N&&(z===Qh?s.cullFace(s.BACK):z===Vd?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Le(s.CULL_FACE),N=z}function et(z){z!==O&&(D&&s.lineWidth(z),O=z)}function Be(z,Q,J){z?(fe(s.POLYGON_OFFSET_FILL),(P!==Q||F!==J)&&(P=Q,F=J,a.getReversed()&&(Q=-Q,J=-J),s.polygonOffset(Q,J))):Le(s.POLYGON_OFFSET_FILL)}function ht(z){z?fe(s.SCISSOR_TEST):Le(s.SCISSOR_TEST)}function pt(z){z===void 0&&(z=s.TEXTURE0+U-1),G!==z&&(s.activeTexture(z),G=z)}function vt(z,Q,J){J===void 0&&(G===null?J=s.TEXTURE0+U-1:J=G);let be=W[J];be===void 0&&(be={type:void 0,texture:void 0},W[J]=be),(be.type!==z||be.texture!==Q)&&(G!==J&&(s.activeTexture(J),G=J),s.bindTexture(z,Q||_e[z]),be.type=z,be.texture=Q)}function H(){let z=W[G];z!==void 0&&z.type!==void 0&&(s.bindTexture(z.type,null),z.type=void 0,z.texture=void 0)}function rn(){try{s.compressedTexImage2D(...arguments)}catch(z){Ke("WebGLState:",z)}}function lt(){try{s.compressedTexImage3D(...arguments)}catch(z){Ke("WebGLState:",z)}}function It(){try{s.texSubImage2D(...arguments)}catch(z){Ke("WebGLState:",z)}}function Me(){try{s.texSubImage3D(...arguments)}catch(z){Ke("WebGLState:",z)}}function $t(){try{s.compressedTexSubImage2D(...arguments)}catch(z){Ke("WebGLState:",z)}}function je(){try{s.compressedTexSubImage3D(...arguments)}catch(z){Ke("WebGLState:",z)}}function Ye(){try{s.texStorage2D(...arguments)}catch(z){Ke("WebGLState:",z)}}function L(){try{s.texStorage3D(...arguments)}catch(z){Ke("WebGLState:",z)}}function E(){try{s.texImage2D(...arguments)}catch(z){Ke("WebGLState:",z)}}function j(){try{s.texImage3D(...arguments)}catch(z){Ke("WebGLState:",z)}}function ce(z){return h[z]!==void 0?h[z]:s.getParameter(z)}function te(z,Q){h[z]!==Q&&(s.pixelStorei(z,Q),h[z]=Q)}function me(z){q.equals(z)===!1&&(s.scissor(z.x,z.y,z.z,z.w),q.copy(z))}function Se(z){ie.equals(z)===!1&&(s.viewport(z.x,z.y,z.z,z.w),ie.copy(z))}function $(z,Q){let J=c.get(Q);J===void 0&&(J=new WeakMap,c.set(Q,J));let be=J.get(z);be===void 0&&(be=s.getUniformBlockIndex(Q,z.name),s.uniformBlockBinding(Q,be,be),J.set(z,be))}function Z(z,Q,J){let de=c.get(Q).get(z);l[de]!==J&&(s.bindBufferBase(s.UNIFORM_BUFFER,de,J),l[de]=J)}function ve(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),a.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),u={},h={},G=null,W={},f={},l={},d=new WeakMap,p=[],x=null,m=!1,g=null,b=null,_=null,y=null,M=null,w=null,v=null,S=new Fe(0,0,0),C=0,A=!1,I=null,N=null,O=null,P=null,F=null,q.set(0,0,s.canvas.width,s.canvas.height),ie.set(0,0,s.canvas.width,s.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:fe,disable:Le,bindFramebuffer:dt,drawBuffers:Ge,useProgram:$e,setBlending:xe,setMaterial:pe,setFlipSided:De,setCullFace:Te,setLineWidth:et,setPolygonOffset:Be,setScissorTest:ht,activeTexture:pt,bindTexture:vt,unbindTexture:H,compressedTexImage2D:rn,compressedTexImage3D:lt,texImage2D:E,texImage3D:j,pixelStorei:te,getParameter:ce,updateUBOMapping:$,uniformBlockBinding:Z,texStorage2D:Ye,texStorage3D:L,texSubImage2D:It,texSubImage3D:Me,compressedTexSubImage2D:$t,compressedTexSubImage3D:je,scissor:me,viewport:Se,reset:ve}}function r_(s,e,t,n,i,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ae,u=new WeakMap,h=new Set,f,d=new WeakMap,p=new Set,x=new FinalizationRegistry(L=>p.delete(L)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(L,E){return m?new OffscreenCanvas(L,E):Gr("canvas")}function b(L,E,j){let ce=1,te=Ye(L);if((te.width>j||te.height>j)&&(ce=j/Math.max(te.width,te.height)),ce<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){let me=Math.floor(ce*te.width),Se=Math.floor(ce*te.height);f===void 0&&(f=g(me,Se));let $=E?g(me,Se):f;return $.width=me,$.height=Se,$.getContext("2d").drawImage(L,0,0,me,Se),ke("WebGLRenderer: Texture has been resized from ("+te.width+"x"+te.height+") to ("+me+"x"+Se+")."),$}else return"data"in L&&ke("WebGLRenderer: Image in DataTexture is too big ("+te.width+"x"+te.height+")."),L;return L}function _(L){return L.generateMipmaps}function y(L){s.generateMipmap(L)}function M(L){return L.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?s.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function w(L,E,j,ce,te,me=!1){if(L!==null){if(s[L]!==void 0)return s[L];ke("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let Se;ce&&(Se=e.get("EXT_texture_norm16"),Se||ke("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let $=E;if(E===s.RED&&(j===s.FLOAT&&($=s.R32F),j===s.HALF_FLOAT&&($=s.R16F),j===s.UNSIGNED_BYTE&&($=s.R8),j===s.UNSIGNED_SHORT&&Se&&($=Se.R16_EXT),j===s.SHORT&&Se&&($=Se.R16_SNORM_EXT)),E===s.RED_INTEGER&&(j===s.UNSIGNED_BYTE&&($=s.R8UI),j===s.UNSIGNED_SHORT&&($=s.R16UI),j===s.UNSIGNED_INT&&($=s.R32UI),j===s.BYTE&&($=s.R8I),j===s.SHORT&&($=s.R16I),j===s.INT&&($=s.R32I)),E===s.RG&&(j===s.FLOAT&&($=s.RG32F),j===s.HALF_FLOAT&&($=s.RG16F),j===s.UNSIGNED_BYTE&&($=s.RG8),j===s.UNSIGNED_SHORT&&Se&&($=Se.RG16_EXT),j===s.SHORT&&Se&&($=Se.RG16_SNORM_EXT)),E===s.RG_INTEGER&&(j===s.UNSIGNED_BYTE&&($=s.RG8UI),j===s.UNSIGNED_SHORT&&($=s.RG16UI),j===s.UNSIGNED_INT&&($=s.RG32UI),j===s.BYTE&&($=s.RG8I),j===s.SHORT&&($=s.RG16I),j===s.INT&&($=s.RG32I)),E===s.RGB_INTEGER&&(j===s.UNSIGNED_BYTE&&($=s.RGB8UI),j===s.UNSIGNED_SHORT&&($=s.RGB16UI),j===s.UNSIGNED_INT&&($=s.RGB32UI),j===s.BYTE&&($=s.RGB8I),j===s.SHORT&&($=s.RGB16I),j===s.INT&&($=s.RGB32I)),E===s.RGBA_INTEGER&&(j===s.UNSIGNED_BYTE&&($=s.RGBA8UI),j===s.UNSIGNED_SHORT&&($=s.RGBA16UI),j===s.UNSIGNED_INT&&($=s.RGBA32UI),j===s.BYTE&&($=s.RGBA8I),j===s.SHORT&&($=s.RGBA16I),j===s.INT&&($=s.RGBA32I)),E===s.RGB&&(j===s.UNSIGNED_SHORT&&Se&&($=Se.RGB16_EXT),j===s.SHORT&&Se&&($=Se.RGB16_SNORM_EXT),j===s.UNSIGNED_INT_5_9_9_9_REV&&($=s.RGB9_E5),j===s.UNSIGNED_INT_10F_11F_11F_REV&&($=s.R11F_G11F_B10F)),E===s.RGBA){let Z=me?Ia:ot.getTransfer(te);j===s.FLOAT&&($=s.RGBA32F),j===s.HALF_FLOAT&&($=s.RGBA16F),j===s.UNSIGNED_BYTE&&($=Z===St?s.SRGB8_ALPHA8:s.RGBA8),j===s.UNSIGNED_SHORT&&Se&&($=Se.RGBA16_EXT),j===s.SHORT&&Se&&($=Se.RGBA16_SNORM_EXT),j===s.UNSIGNED_SHORT_4_4_4_4&&($=s.RGBA4),j===s.UNSIGNED_SHORT_5_5_5_1&&($=s.RGB5_A1)}return($===s.R16F||$===s.R32F||$===s.RG16F||$===s.RG32F||$===s.RGBA16F||$===s.RGBA32F)&&e.get("EXT_color_buffer_float"),$}function v(L,E){let j;return L?E===null||E===_i||E===dr?j=s.DEPTH24_STENCIL8:E===Qn?j=s.DEPTH32F_STENCIL8:E===aa&&(j=s.DEPTH24_STENCIL8,ke("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===_i||E===dr?j=s.DEPTH_COMPONENT24:E===Qn?j=s.DEPTH_COMPONENT32F:E===aa&&(j=s.DEPTH_COMPONENT16),j}function S(L,E){return _(L)===!0||L.isFramebufferTexture&&L.minFilter!==Vt&&L.minFilter!==wt?Math.log2(Math.max(E.width,E.height))+1:L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?E.mipmaps.length:1}function C(L){let E=new WeakRef(L);n.get(L).__ref=E,p.add(E),x.register(L,E,E)}function A(L){let E=n.get(L).__ref;E!==void 0&&(p.delete(E),x.unregister(E))}function I(L){O(L.target)}function N(L){P(L.target)}function O(L){L.removeEventListener("dispose",I),A(L),U(L),L.isVideoTexture&&u.delete(L),L.isHTMLTexture&&h.delete(L)}function P(L){L.removeEventListener("dispose",N),A(L),V(L)}function F(){for(let L of p){let E=L.deref();E!==void 0&&(E.isRenderTarget===!0?P(E):O(E))}p.clear(),h.clear()}function U(L){let E=n.get(L);if(E.__webglInit===void 0)return;let j=L.source,ce=d.get(j);if(ce){let te=ce[E.__cacheKey];te.usedTimes--,te.usedTimes===0&&D(L),Object.keys(ce).length===0&&d.delete(j)}n.remove(L)}function D(L){let E=n.get(L);s.deleteTexture(E.__webglTexture);let j=L.source,ce=d.get(j);delete ce[E.__cacheKey],a.memory.textures--}function V(L){let E=n.get(L);E.__depthDisposeCallback&&E.__depthDisposeCallback();let j=L.depthTexture;if(j&&j.renderTarget===L&&O(j),L.isWebGLCubeRenderTarget)for(let te=0;te<6;te++){if(Array.isArray(E.__webglFramebuffer[te]))for(let me=0;me<E.__webglFramebuffer[te].length;me++)s.deleteFramebuffer(E.__webglFramebuffer[te][me]);else s.deleteFramebuffer(E.__webglFramebuffer[te]);E.__webglDepthbuffer&&s.deleteRenderbuffer(E.__webglDepthbuffer[te])}else{if(Array.isArray(E.__webglFramebuffer))for(let te=0;te<E.__webglFramebuffer.length;te++)s.deleteFramebuffer(E.__webglFramebuffer[te]);else s.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&s.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&s.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let te=0;te<E.__webglColorRenderbuffer.length;te++)E.__webglColorRenderbuffer[te]&&s.deleteRenderbuffer(E.__webglColorRenderbuffer[te]);E.__webglDepthRenderbuffer&&s.deleteRenderbuffer(E.__webglDepthRenderbuffer)}let ce=L.textures;for(let te=0,me=ce.length;te<me;te++){let Se=n.get(ce[te]);Se.__webglTexture&&(s.deleteTexture(Se.__webglTexture),a.memory.textures--),n.remove(ce[te])}n.remove(L)}let k=0;function G(){k=0}function W(){return k}function ee(L){k=L}function he(){let L=k;return L>=i.maxTextures&&ke("WebGLTextures: Trying to use "+(L+1)+" texture units while this GPU supports only "+i.maxTextures),k+=1,L}function q(L){let E=[];return E.push(L.wrapS),E.push(L.wrapT),E.push(L.wrapR||0),E.push(L.magFilter),E.push(L.minFilter),E.push(L.anisotropy),E.push(L.internalFormat),E.push(L.format),E.push(L.type),E.push(L.generateMipmaps),E.push(L.mipmapsAutoUpdate),E.push(L.premultiplyAlpha),E.push(L.flipY),E.push(L.unpackAlignment),E.push(L.colorSpace),E.join()}function ie(L,E){let j=n.get(L);if(L.isVideoTexture&&$t(L),L.isRenderTargetTexture===!1&&L.isExternalTexture!==!0&&L.version>0&&j.__version!==L.version){let ce=L.image;if(ce===null)ke("WebGLRenderer: Texture marked for update but no image data found.");else if(ce.complete===!1)ke("WebGLRenderer: Texture marked for update but image is incomplete");else{pe(j,L,E);return}}else L.isExternalTexture&&(j.__webglTexture=L.sourceTexture?L.sourceTexture:null);t.bindTexture(s.TEXTURE_2D,j.__webglTexture,s.TEXTURE0+E)}function ue(L,E){let j=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&j.__version!==L.version){pe(j,L,E);return}else L.isExternalTexture&&(j.__webglTexture=L.sourceTexture?L.sourceTexture:null);t.bindTexture(s.TEXTURE_2D_ARRAY,j.__webglTexture,s.TEXTURE0+E)}function _e(L,E){let j=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&j.__version!==L.version){pe(j,L,E);return}t.bindTexture(s.TEXTURE_3D,j.__webglTexture,s.TEXTURE0+E)}function fe(L,E){let j=n.get(L);if(L.version>0&&j.__version!==L.version){De(j,L,E);return}t.bindTexture(s.TEXTURE_CUBE_MAP,j.__webglTexture,s.TEXTURE0+E)}let Le={[Yn]:s.REPEAT,[si]:s.CLAMP_TO_EDGE,[Br]:s.MIRRORED_REPEAT},dt={[Vt]:s.NEAREST,[Bc]:s.NEAREST_MIPMAP_NEAREST,[fr]:s.NEAREST_MIPMAP_LINEAR,[wt]:s.LINEAR,[ra]:s.LINEAR_MIPMAP_NEAREST,[Hn]:s.LINEAR_MIPMAP_LINEAR},Ge={[gp]:s.NEVER,[yu]:s.ALWAYS,[xp]:s.LESS,[vu]:s.LEQUAL,[vp]:s.EQUAL,[bu]:s.GEQUAL,[bp]:s.GREATER,[yp]:s.NOTEQUAL};function $e(L,E){if(E.type===Qn&&e.has("OES_texture_float_linear")===!1&&(E.magFilter===wt||E.magFilter===ra||E.magFilter===fr||E.magFilter===Hn||E.minFilter===wt||E.minFilter===ra||E.minFilter===fr||E.minFilter===Hn)&&ke("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(L,s.TEXTURE_WRAP_S,Le[E.wrapS]),s.texParameteri(L,s.TEXTURE_WRAP_T,Le[E.wrapT]),(L===s.TEXTURE_3D||L===s.TEXTURE_2D_ARRAY)&&s.texParameteri(L,s.TEXTURE_WRAP_R,Le[E.wrapR]),s.texParameteri(L,s.TEXTURE_MAG_FILTER,dt[E.magFilter]),s.texParameteri(L,s.TEXTURE_MIN_FILTER,dt[E.minFilter]),E.compareFunction&&(s.texParameteri(L,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(L,s.TEXTURE_COMPARE_FUNC,Ge[E.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===Vt||E.minFilter!==fr&&E.minFilter!==Hn||E.type===Qn&&e.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||n.get(E).__currentAnisotropy){let j=e.get("EXT_texture_filter_anisotropic");s.texParameterf(L,j.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,i.getMaxAnisotropy())),n.get(E).__currentAnisotropy=E.anisotropy}}}function tt(L,E){let j=!1;L.__webglInit===void 0&&(L.__webglInit=!0,E.addEventListener("dispose",I),C(E));let ce=E.source,te=d.get(ce);te===void 0&&(te={},d.set(ce,te));let me=q(E);if(me!==L.__cacheKey){te[me]===void 0&&(te[me]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,j=!0),te[me].usedTimes++;let Se=te[L.__cacheKey];Se!==void 0&&(te[L.__cacheKey].usedTimes--,Se.usedTimes===0&&D(E)),L.__cacheKey=me,L.__webglTexture=te[me].texture}return j}function ne(L,E,j){return Math.floor(Math.floor(L/j)/E)}function xe(L,E,j,ce){let me=L.updateRanges;if(me.length===0)t.texSubImage2D(s.TEXTURE_2D,0,0,0,E.width,E.height,j,ce,E.data);else{me.sort((z,Q)=>z.start-Q.start);let Se=0;for(let z=1;z<me.length;z++){let Q=me[Se],J=me[z],be=Q.start+Q.count,de=ne(J.start,E.width,4),ge=ne(Q.start,E.width,4);J.start<=be+1&&de===ge&&ne(J.start+J.count-1,E.width,4)===de?Q.count=Math.max(Q.count,J.start+J.count-Q.start):(++Se,me[Se]=J)}me.length=Se+1;let $=t.getParameter(s.UNPACK_ROW_LENGTH),Z=t.getParameter(s.UNPACK_SKIP_PIXELS),ve=t.getParameter(s.UNPACK_SKIP_ROWS);t.pixelStorei(s.UNPACK_ROW_LENGTH,E.width);for(let z=0,Q=me.length;z<Q;z++){let J=me[z],be=Math.floor(J.start/4),de=Math.ceil(J.count/4),ge=be%E.width,Ve=Math.floor(be/E.width),it=de,le=1;t.pixelStorei(s.UNPACK_SKIP_PIXELS,ge),t.pixelStorei(s.UNPACK_SKIP_ROWS,Ve),t.texSubImage2D(s.TEXTURE_2D,0,ge,Ve,it,le,j,ce,E.data)}L.clearUpdateRanges(),t.pixelStorei(s.UNPACK_ROW_LENGTH,$),t.pixelStorei(s.UNPACK_SKIP_PIXELS,Z),t.pixelStorei(s.UNPACK_SKIP_ROWS,ve)}}function pe(L,E,j){let ce=s.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(ce=s.TEXTURE_2D_ARRAY),E.isData3DTexture&&(ce=s.TEXTURE_3D);let te=tt(L,E),me=E.source;t.bindTexture(ce,L.__webglTexture,s.TEXTURE0+j);let Se=n.get(me);if(me.version!==Se.__version||te===!0){if(t.activeTexture(s.TEXTURE0+j),(typeof ImageBitmap<"u"&&E.image instanceof ImageBitmap)===!1){let le=ot.getPrimaries(ot.workingColorSpace),Xe=E.colorSpace===ps?null:ot.getPrimaries(E.colorSpace),nt=E.colorSpace===ps||le===Xe?s.NONE:s.BROWSER_DEFAULT_WEBGL;t.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,E.flipY),t.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),t.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,nt)}t.pixelStorei(s.UNPACK_ALIGNMENT,E.unpackAlignment);let Z=b(E.image,!1,i.maxTextureSize);Z=je(E,Z);let ve=r.convert(E.format,E.colorSpace),z=r.convert(E.type),Q=w(E.internalFormat,ve,z,E.normalized,E.colorSpace,E.isVideoTexture);$e(ce,E);let J,be=E.mipmaps,de=E.isVideoTexture!==!0,ge=Se.__version===void 0||te===!0,Ve=me.dataReady,it=S(E,Z);if(E.isDepthTexture)Q=v(E.format===ds,E.type),ge&&(de?t.texStorage2D(s.TEXTURE_2D,1,Q,Z.width,Z.height):t.texImage2D(s.TEXTURE_2D,0,Q,Z.width,Z.height,0,ve,z,null));else if(E.isDataTexture)if(be.length>0){de&&ge&&t.texStorage2D(s.TEXTURE_2D,it,Q,be[0].width,be[0].height);for(let le=0,Xe=be.length;le<Xe;le++)J=be[le],de?Ve&&t.texSubImage2D(s.TEXTURE_2D,le,0,0,J.width,J.height,ve,z,J.data):t.texImage2D(s.TEXTURE_2D,le,Q,J.width,J.height,0,ve,z,J.data);E.generateMipmaps=!1}else de?(ge&&t.texStorage2D(s.TEXTURE_2D,it,Q,Z.width,Z.height),Ve&&xe(E,Z,ve,z)):t.texImage2D(s.TEXTURE_2D,0,Q,Z.width,Z.height,0,ve,z,Z.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){de&&ge&&t.texStorage3D(s.TEXTURE_2D_ARRAY,it,Q,be[0].width,be[0].height,Z.depth);for(let le=0,Xe=be.length;le<Xe;le++)if(J=be[le],E.format!==ci)if(ve!==null)if(de){if(Ve)if(E.layerUpdates.size>0){let nt=Iu(J.width,J.height,E.format,E.type);for(let Ce of E.layerUpdates){let At=J.data.subarray(Ce*nt/J.data.BYTES_PER_ELEMENT,(Ce+1)*nt/J.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,le,0,0,Ce,J.width,J.height,1,ve,At)}}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,le,0,0,0,J.width,J.height,Z.depth,ve,J.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,le,Q,J.width,J.height,Z.depth,0,J.data,0,0);else ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else de?Ve&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,le,0,0,0,J.width,J.height,Z.depth,ve,z,J.data):t.texImage3D(s.TEXTURE_2D_ARRAY,le,Q,J.width,J.height,Z.depth,0,ve,z,J.data);E.layerUpdates.size>0&&E.clearLayerUpdates()}else{de&&ge&&t.texStorage2D(s.TEXTURE_2D,it,Q,be[0].width,be[0].height);for(let le=0,Xe=be.length;le<Xe;le++)J=be[le],E.format!==ci?ve!==null?de?Ve&&t.compressedTexSubImage2D(s.TEXTURE_2D,le,0,0,J.width,J.height,ve,J.data):t.compressedTexImage2D(s.TEXTURE_2D,le,Q,J.width,J.height,0,J.data):ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):de?Ve&&t.texSubImage2D(s.TEXTURE_2D,le,0,0,J.width,J.height,ve,z,J.data):t.texImage2D(s.TEXTURE_2D,le,Q,J.width,J.height,0,ve,z,J.data)}else if(E.isDataArrayTexture)if(de){if(ge&&t.texStorage3D(s.TEXTURE_2D_ARRAY,it,Q,Z.width,Z.height,Z.depth),Ve)if(E.layerUpdates.size>0){let le=Iu(Z.width,Z.height,E.format,E.type);for(let Xe of E.layerUpdates){let nt=Z.data.subarray(Xe*le/Z.data.BYTES_PER_ELEMENT,(Xe+1)*le/Z.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,Xe,Z.width,Z.height,1,ve,z,nt)}E.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,Z.width,Z.height,Z.depth,ve,z,Z.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,Q,Z.width,Z.height,Z.depth,0,ve,z,Z.data);else if(E.isData3DTexture)de?(ge&&t.texStorage3D(s.TEXTURE_3D,it,Q,Z.width,Z.height,Z.depth),Ve&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,Z.width,Z.height,Z.depth,ve,z,Z.data)):t.texImage3D(s.TEXTURE_3D,0,Q,Z.width,Z.height,Z.depth,0,ve,z,Z.data);else if(E.isFramebufferTexture){if(ge)if(de)t.texStorage2D(s.TEXTURE_2D,it,Q,Z.width,Z.height);else{let le=Z.width,Xe=Z.height;for(let nt=0;nt<it;nt++)t.texImage2D(s.TEXTURE_2D,nt,Q,le,Xe,0,ve,z,null),le>>=1,Xe>>=1}}else if(E.isHTMLTexture){if("texElementImage2D"in s){let le=s.canvas;if(le.hasAttribute("layoutsubtree")||le.setAttribute("layoutsubtree","true"),Z.parentNode!==le){le.appendChild(Z),h.add(E),le.onpaint=Xe=>{let nt=Xe.changedElements;for(let Ce of h)nt.includes(Ce.image)&&(Ce.needsUpdate=!0)},le.requestPaint();return}if(s.texElementImage2D.length===3)s.texElementImage2D(s.TEXTURE_2D,s.RGBA8,Z);else{let nt=s.RGBA,Ce=s.RGBA,At=s.UNSIGNED_BYTE;s.texElementImage2D(s.TEXTURE_2D,0,nt,Ce,At,Z)}s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(be.length>0){if(de&&ge){let le=Ye(be[0]);t.texStorage2D(s.TEXTURE_2D,it,Q,le.width,le.height)}for(let le=0,Xe=be.length;le<Xe;le++)J=be[le],de?Ve&&t.texSubImage2D(s.TEXTURE_2D,le,0,0,ve,z,J):t.texImage2D(s.TEXTURE_2D,le,Q,ve,z,J);E.generateMipmaps=!1}else if(de){if(ge){let le=Ye(Z);t.texStorage2D(s.TEXTURE_2D,it,Q,le.width,le.height)}Ve&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,ve,z,Z)}else t.texImage2D(s.TEXTURE_2D,0,Q,ve,z,Z);_(E)&&E.mipmapsAutoUpdate===!0&&y(ce),Se.__version=me.version,E.onUpdate&&E.onUpdate(E)}L.__version=E.version}function De(L,E,j){if(E.image.length!==6)return;let ce=tt(L,E),te=E.source;t.bindTexture(s.TEXTURE_CUBE_MAP,L.__webglTexture,s.TEXTURE0+j);let me=n.get(te);if(te.version!==me.__version||ce===!0){t.activeTexture(s.TEXTURE0+j);let Se=ot.getPrimaries(ot.workingColorSpace),$=E.colorSpace===ps?null:ot.getPrimaries(E.colorSpace),Z=E.colorSpace===ps||Se===$?s.NONE:s.BROWSER_DEFAULT_WEBGL;t.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,E.flipY),t.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),t.pixelStorei(s.UNPACK_ALIGNMENT,E.unpackAlignment),t.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Z);let ve=E.isCompressedTexture||E.image[0].isCompressedTexture,z=E.image[0]&&E.image[0].isDataTexture,Q=[];for(let Ce=0;Ce<6;Ce++)!ve&&!z?Q[Ce]=b(E.image[Ce],!0,i.maxCubemapSize):Q[Ce]=z?E.image[Ce].image:E.image[Ce],Q[Ce]=je(E,Q[Ce]);let J=Q[0],be=r.convert(E.format,E.colorSpace),de=r.convert(E.type),ge=w(E.internalFormat,be,de,E.normalized,E.colorSpace),Ve=E.isVideoTexture!==!0,it=me.__version===void 0||ce===!0,le=te.dataReady,Xe=S(E,J);$e(s.TEXTURE_CUBE_MAP,E);let nt;if(E.isDepthTexture){if(ge=v(E.format===ds,E.type),it)if(Ve)t.texStorage2D(s.TEXTURE_CUBE_MAP,1,ge,J.width,J.height);else for(let Ce=0;Ce<6;Ce++)t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,0,ge,J.width,J.height,0,be,de,null)}else if(ve){Ve&&it&&t.texStorage2D(s.TEXTURE_CUBE_MAP,Xe,ge,J.width,J.height);for(let Ce=0;Ce<6;Ce++){nt=Q[Ce].mipmaps;for(let At=0;At<nt.length;At++){let pn=nt[At];E.format!==ci?be!==null?Ve?le&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,At,0,0,pn.width,pn.height,be,pn.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,At,ge,pn.width,pn.height,0,pn.data):ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ve?le&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,At,0,0,pn.width,pn.height,be,de,pn.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,At,ge,pn.width,pn.height,0,be,de,pn.data)}}}else{if(nt=E.mipmaps,Ve&&it){nt.length>0&&Xe++;let Ce=Ye(Q[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,Xe,ge,Ce.width,Ce.height)}for(let Ce=0;Ce<6;Ce++)if(z){Ve?le&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,0,0,0,Q[Ce].width,Q[Ce].height,be,de,Q[Ce].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,0,ge,Q[Ce].width,Q[Ce].height,0,be,de,Q[Ce].data);for(let At=0;At<nt.length;At++){let ys=nt[At].image[Ce].image;Ve?le&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,At+1,0,0,ys.width,ys.height,be,de,ys.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,At+1,ge,ys.width,ys.height,0,be,de,ys.data)}}else{Ve?le&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,0,0,0,be,de,Q[Ce]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,0,ge,be,de,Q[Ce]);for(let At=0;At<nt.length;At++){let pn=nt[At];Ve?le&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,At+1,0,0,be,de,pn.image[Ce]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,At+1,ge,be,de,pn.image[Ce])}}}_(E)&&E.mipmapsAutoUpdate===!0&&y(s.TEXTURE_CUBE_MAP),me.__version=te.version,E.onUpdate&&E.onUpdate(E)}L.__version=E.version}function Te(L,E,j,ce,te,me){let Se=r.convert(j.format,j.colorSpace),$=r.convert(j.type),Z=w(j.internalFormat,Se,$,j.normalized,j.colorSpace),ve=n.get(E),z=n.get(j);if(z.__renderTarget=E,!ve.__hasExternalTextures){let Q=Math.max(1,E.width>>me),J=Math.max(1,E.height>>me);te===s.TEXTURE_3D||te===s.TEXTURE_2D_ARRAY?t.texImage3D(te,me,Z,Q,J,E.depth,0,Se,$,null):t.texImage2D(te,me,Z,Q,J,0,Se,$,null)}t.bindFramebuffer(s.FRAMEBUFFER,L),Me(E)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,ce,te,z.__webglTexture,0,It(E)):(te===s.TEXTURE_2D||te>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&te<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,ce,te,z.__webglTexture,me),t.bindFramebuffer(s.FRAMEBUFFER,null)}function et(L,E,j){if(s.bindRenderbuffer(s.RENDERBUFFER,L),E.depthBuffer){let ce=E.depthTexture,te=ce&&ce.isDepthTexture?ce.type:null,me=v(E.stencilBuffer,te),Se=E.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;Me(E)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,It(E),me,E.width,E.height):j?s.renderbufferStorageMultisample(s.RENDERBUFFER,It(E),me,E.width,E.height):s.renderbufferStorage(s.RENDERBUFFER,me,E.width,E.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,Se,s.RENDERBUFFER,L)}else{let ce=E.textures;for(let te=0;te<ce.length;te++){let me=ce[te],Se=r.convert(me.format,me.colorSpace),$=r.convert(me.type),Z=w(me.internalFormat,Se,$,me.normalized,me.colorSpace);Me(E)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,It(E),Z,E.width,E.height):j?s.renderbufferStorageMultisample(s.RENDERBUFFER,It(E),Z,E.width,E.height):s.renderbufferStorage(s.RENDERBUFFER,Z,E.width,E.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Be(L,E,j){let ce=E.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(s.FRAMEBUFFER,L),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let te=n.get(E.depthTexture);te.__renderTarget=E;let me=ce?E.depthTexture.image[0]:E.depthTexture.image;(!te.__webglTexture||me.width!==E.width||me.height!==E.height)&&(me.width=E.width,me.height=E.height,E.depthTexture.needsUpdate=!0),ce?fe(E.depthTexture,0):ie(E.depthTexture,0);let Se=te.__webglTexture,$=It(E),Z=ce?s.TEXTURE_CUBE_MAP_POSITIVE_X+j:s.TEXTURE_2D,ve=E.depthTexture.format===ds?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(E.depthTexture.format===es)Me(E)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,ve,Z,Se,0,$):s.framebufferTexture2D(s.FRAMEBUFFER,ve,Z,Se,0);else if(E.depthTexture.format===ds)Me(E)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,ve,Z,Se,0,$):s.framebufferTexture2D(s.FRAMEBUFFER,ve,Z,Se,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ht(L){let E=n.get(L),j=L.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==L.depthTexture){let ce=L.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),ce){let te=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,ce.removeEventListener("dispose",te)};ce.addEventListener("dispose",te),E.__depthDisposeCallback=te}E.__boundDepthTexture=ce}if(L.depthTexture&&!E.__autoAllocateDepthBuffer)if(j)for(let ce=0;ce<6;ce++)Be(E.__webglFramebuffer[ce],L,ce);else L.texture.mipmaps.length>0?Be(E.__webglFramebuffer[0],L,0):Be(E.__webglFramebuffer,L,0);else if(j){E.__webglDepthbuffer=[];for(let ce=0;ce<6;ce++)if(t.bindFramebuffer(s.FRAMEBUFFER,E.__webglFramebuffer[ce]),E.__webglDepthbuffer[ce]===void 0)E.__webglDepthbuffer[ce]=s.createRenderbuffer(),et(E.__webglDepthbuffer[ce],L,!1);else{let te=L.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,me=E.__webglDepthbuffer[ce];s.bindRenderbuffer(s.RENDERBUFFER,me),s.framebufferRenderbuffer(s.FRAMEBUFFER,te,s.RENDERBUFFER,me)}}else if(L.texture.mipmaps.length>0?t.bindFramebuffer(s.FRAMEBUFFER,E.__webglFramebuffer[0]):t.bindFramebuffer(s.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=s.createRenderbuffer(),et(E.__webglDepthbuffer,L,!1);else{let te=L.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,me=E.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,me),s.framebufferRenderbuffer(s.FRAMEBUFFER,te,s.RENDERBUFFER,me)}t.bindFramebuffer(s.FRAMEBUFFER,null)}function pt(L,E,j){let ce=n.get(L);E!==void 0&&Te(ce.__webglFramebuffer,L,L.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),j!==void 0&&ht(L)}function vt(L){let E=L.texture,j=n.get(L),ce=n.get(E);L.addEventListener("dispose",N),C(L);let te=L.textures,me=L.isWebGLCubeRenderTarget===!0,Se=te.length>1;if(Se||(ce.__webglTexture===void 0&&(ce.__webglTexture=s.createTexture()),ce.__version=E.version,a.memory.textures++),me){j.__webglFramebuffer=[];for(let $=0;$<6;$++)if(E.mipmaps.length>0){j.__webglFramebuffer[$]=[];for(let Z=0;Z<E.mipmaps.length;Z++)j.__webglFramebuffer[$][Z]=s.createFramebuffer()}else j.__webglFramebuffer[$]=s.createFramebuffer()}else{if(E.mipmaps.length>0){j.__webglFramebuffer=[];for(let $=0;$<E.mipmaps.length;$++)j.__webglFramebuffer[$]=s.createFramebuffer()}else j.__webglFramebuffer=s.createFramebuffer();if(Se)for(let $=0,Z=te.length;$<Z;$++){let ve=n.get(te[$]);ve.__webglTexture===void 0&&(ve.__webglTexture=s.createTexture(),a.memory.textures++)}if(L.samples>0&&Me(L)===!1){j.__webglMultisampledFramebuffer=s.createFramebuffer(),j.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,j.__webglMultisampledFramebuffer);for(let $=0;$<te.length;$++){let Z=te[$];j.__webglColorRenderbuffer[$]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,j.__webglColorRenderbuffer[$]);let ve=r.convert(Z.format,Z.colorSpace),z=r.convert(Z.type),Q=w(Z.internalFormat,ve,z,Z.normalized,Z.colorSpace,L.isXRRenderTarget===!0),J=It(L);s.renderbufferStorageMultisample(s.RENDERBUFFER,J,Q,L.width,L.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+$,s.RENDERBUFFER,j.__webglColorRenderbuffer[$])}s.bindRenderbuffer(s.RENDERBUFFER,null),L.depthBuffer&&(j.__webglDepthRenderbuffer=s.createRenderbuffer(),et(j.__webglDepthRenderbuffer,L,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(me){t.bindTexture(s.TEXTURE_CUBE_MAP,ce.__webglTexture),$e(s.TEXTURE_CUBE_MAP,E);for(let $=0;$<6;$++)if(E.mipmaps.length>0)for(let Z=0;Z<E.mipmaps.length;Z++)Te(j.__webglFramebuffer[$][Z],L,E,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+$,Z);else Te(j.__webglFramebuffer[$],L,E,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+$,0);_(E)?y(s.TEXTURE_CUBE_MAP):E.mipmaps.length>0&&s.texParameteri(s.TEXTURE_CUBE_MAP,s.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),t.unbindTexture()}else if(Se){for(let $=0,Z=te.length;$<Z;$++){let ve=te[$],z=n.get(ve),Q=s.TEXTURE_2D;(L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(Q=L.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(Q,z.__webglTexture),$e(Q,ve),Te(j.__webglFramebuffer,L,ve,s.COLOR_ATTACHMENT0+$,Q,0),_(ve)&&y(Q)}t.unbindTexture()}else{let $=s.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&($=L.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture($,ce.__webglTexture),$e($,E),E.mipmaps.length>0)for(let Z=0;Z<E.mipmaps.length;Z++)Te(j.__webglFramebuffer[Z],L,E,s.COLOR_ATTACHMENT0,$,Z);else Te(j.__webglFramebuffer,L,E,s.COLOR_ATTACHMENT0,$,0);_(E)?y($):E.mipmaps.length>0&&s.texParameteri($,s.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),t.unbindTexture()}L.depthBuffer&&ht(L)}function H(L){let E=L.textures;for(let j=0,ce=E.length;j<ce;j++){let te=E[j];if(_(te)&&te.mipmapsAutoUpdate===!0){let me=M(L),Se=n.get(te).__webglTexture;t.bindTexture(me,Se),y(me),t.unbindTexture()}}}let rn=[];function lt(L){if(L.samples>0){if(Me(L)===!1){let E=L.textures,j=L.width,ce=L.height,te=s.COLOR_BUFFER_BIT,me=L.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Se=n.get(L),$=E.length>1;if($)for(let ve=0;ve<E.length;ve++)t.bindFramebuffer(s.FRAMEBUFFER,Se.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ve,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,Se.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+ve,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,Se.__webglMultisampledFramebuffer),L.texture.mipmaps.length>0?t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Se.__webglFramebuffer[0]):t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Se.__webglFramebuffer);for(let ve=0;ve<E.length;ve++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(te|=s.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(te|=s.STENCIL_BUFFER_BIT)),$){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Se.__webglColorRenderbuffer[ve]);let z=n.get(E[ve]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,z,0)}s.blitFramebuffer(0,0,j,ce,0,0,j,ce,te,s.NEAREST),l===!0&&(rn.length=0,rn.push(s.COLOR_ATTACHMENT0+ve),L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&rn.push(me),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,rn))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),$)for(let ve=0;ve<E.length;ve++){t.bindFramebuffer(s.FRAMEBUFFER,Se.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ve,s.RENDERBUFFER,Se.__webglColorRenderbuffer[ve]);let z=n.get(E[ve]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,Se.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+ve,s.TEXTURE_2D,z,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Se.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&l){let E=L.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[E])}}}function It(L){return Math.min(i.maxSamples,L.samples)}function Me(L){let E=n.get(L);return L.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function $t(L){let E=a.render.frame;u.get(L)!==E&&(u.set(L,E),L.update())}function je(L,E){let j=L.colorSpace,ce=L.format,te=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||j!==Un&&j!==ps&&(ot.getTransfer(j)===St?(ce!==ci||te!==qn)&&ke("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ke("WebGLTextures: Unsupported texture color space:",j)),E}function Ye(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(c.width=L.naturalWidth||L.width,c.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(c.width=L.displayWidth,c.height=L.displayHeight):(c.width=L.width,c.height=L.height),c}this.allocateTextureUnit=he,this.resetTextureUnits=G,this.getTextureUnits=W,this.setTextureUnits=ee,this.setTexture2D=ie,this.setTexture2DArray=ue,this.setTexture3D=_e,this.setTextureCube=fe,this.rebindTextures=pt,this.setupRenderTarget=vt,this.updateRenderTargetMipmap=H,this.updateMultisampleRenderTarget=lt,this.setupDepthRenderbuffer=ht,this.setupFrameBufferTexture=Te,this.useMultisampledRTT=Me,this.dispose=F}function a_(s,e){function t(n,i=ps){let r,a=ot.getTransfer(i);if(n===qn)return s.UNSIGNED_BYTE;if(n===Gc)return s.UNSIGNED_SHORT_4_4_4_4;if(n===Vc)return s.UNSIGNED_SHORT_5_5_5_1;if(n===du)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===pu)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===uu)return s.BYTE;if(n===fu)return s.SHORT;if(n===aa)return s.UNSIGNED_SHORT;if(n===Hc)return s.INT;if(n===_i)return s.UNSIGNED_INT;if(n===Qn)return s.FLOAT;if(n===ei)return s.HALF_FLOAT;if(n===mu)return s.ALPHA;if(n===gu)return s.RGB;if(n===ci)return s.RGBA;if(n===es)return s.DEPTH_COMPONENT;if(n===ds)return s.DEPTH_STENCIL;if(n===Wc)return s.RED;if(n===qc)return s.RED_INTEGER;if(n===Fs)return s.RG;if(n===Xc)return s.RG_INTEGER;if(n===jc)return s.RGBA_INTEGER;if(n===ro||n===ao||n===oo||n===co)if(a===St)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ro)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ao)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===oo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===co)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ro)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ao)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===oo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===co)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Kc||n===Yc||n===Jc||n===$c)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Kc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Yc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Jc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===$c)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Zc||n===Qc||n===el||n===tl||n===nl||n===lo||n===il)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Zc||n===Qc)return a===St?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===el)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===tl)return r.COMPRESSED_R11_EAC;if(n===nl)return r.COMPRESSED_SIGNED_R11_EAC;if(n===lo)return r.COMPRESSED_RG11_EAC;if(n===il)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===sl||n===rl||n===al||n===ol||n===cl||n===ll||n===hl||n===ul||n===fl||n===dl||n===pl||n===ml||n===gl||n===xl)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===sl)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===rl)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===al)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===ol)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===cl)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===ll)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===hl)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ul)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===fl)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===dl)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===pl)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===ml)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===gl)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===xl)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===vl||n===bl||n===yl)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===vl)return a===St?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===bl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===yl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===_l||n===Ml||n===ho||n===Sl)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===_l)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Ml)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ho)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Sl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===dr?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:t}}var o_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,c_=`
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

}`,qu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Ga(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new wn({vertexShader:o_,fragmentShader:c_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new qe(new Ni(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Xu=class extends Ii{constructor(e,t){super();let n=this,i=null,r=1,a=null,o="local-floor",l=1,c=null,u=null,h=null,f=null,d=null,p=null,x=typeof XRWebGLBinding<"u",m=new qu,g={},b=t.getContextAttributes(),_=null,y=null,M=[],w=[],v=new ae,S=null,C=null,A=new sn;A.viewport=new _t;let I=new sn;I.viewport=new _t;let N=[A,I],O=new Fc,P=null,F=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let ie=M[q];return ie===void 0&&(ie=new qr,M[q]=ie),ie.getTargetRaySpace()},this.getControllerGrip=function(q){let ie=M[q];return ie===void 0&&(ie=new qr,M[q]=ie),ie.getGripSpace()},this.getHand=function(q){let ie=M[q];return ie===void 0&&(ie=new qr,M[q]=ie),ie.getHandSpace()};function U(q){let ie=w.indexOf(q.inputSource);if(ie===-1)return;let ue=M[ie];ue!==void 0&&(ue.update(q.inputSource,q.frame,c||a),ue.dispatchEvent({type:q.type,data:q.inputSource}))}function D(){i.removeEventListener("select",U),i.removeEventListener("selectstart",U),i.removeEventListener("selectend",U),i.removeEventListener("squeeze",U),i.removeEventListener("squeezestart",U),i.removeEventListener("squeezeend",U),i.removeEventListener("end",D),i.removeEventListener("inputsourceschange",V);for(let q=0;q<M.length;q++){let ie=w[q];ie!==null&&(w[q]=null,M[q].disconnect(ie))}P=null,F=null,m.reset();for(let q in g)delete g[q];if(e.setRenderTarget(_),d=null,f=null,h=null,i=null,y=null,he.stop(),n.isPresenting=!1,e.setPixelRatio(S),e.setSize(v.width,v.height,!1),C!==null){let q=C.camera;q.fov=C.fov,q.zoom=C.zoom,q.updateProjectionMatrix(),C=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){r=q,n.isPresenting===!0&&ke("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){o=q,n.isPresenting===!0&&ke("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(q){c=q},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return h===null&&x&&(h=new XRWebGLBinding(i,t)),h},this.getFrame=function(){return p},this.getSession=function(){return i},this.setSession=async function(q){if(i=q,i!==null){if(_=e.getRenderTarget(),i.addEventListener("select",U),i.addEventListener("selectstart",U),i.addEventListener("selectend",U),i.addEventListener("squeeze",U),i.addEventListener("squeezestart",U),i.addEventListener("squeezeend",U),i.addEventListener("end",D),i.addEventListener("inputsourceschange",V),b.xrCompatible!==!0&&await t.makeXRCompatible(),S=e.getPixelRatio(),e.getSize(v),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let ue=null,_e=null,fe=null;b.depth&&(fe=b.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ue=b.stencil?ds:es,_e=b.stencil?dr:_i);let Le={colorFormat:t.RGBA8,depthFormat:fe,scaleFactor:r};h=this.getBinding(),f=h.createProjectionLayer(Le),i.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),y=new On(f.textureWidth,f.textureHeight,{format:ci,type:qn,depthTexture:new is(f.textureWidth,f.textureHeight,_e,void 0,void 0,void 0,void 0,void 0,void 0,ue),stencilBuffer:b.stencil,colorSpace:e.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let ue={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(i,t,ue),i.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),y=new On(d.framebufferWidth,d.framebufferHeight,{format:ci,type:qn,colorSpace:e.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await i.requestReferenceSpace(o),he.setContext(i),he.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function V(q){for(let ie=0;ie<q.removed.length;ie++){let ue=q.removed[ie],_e=w.indexOf(ue);_e>=0&&(w[_e]=null,M[_e].disconnect(ue))}for(let ie=0;ie<q.added.length;ie++){let ue=q.added[ie],_e=w.indexOf(ue);if(_e===-1){for(let Le=0;Le<M.length;Le++)if(Le>=w.length){w.push(ue),_e=Le;break}else if(w[Le]===null){w[Le]=ue,_e=Le;break}if(_e===-1)break}let fe=M[_e];fe&&fe.connect(ue)}}function k(q,ie){ie===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(ie.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(i===null)return;let ie=q.near,ue=q.far;m.texture!==null&&(m.depthNear>0&&(ie=m.depthNear),m.depthFar>0&&(ue=m.depthFar)),O.near=I.near=A.near=ie,O.far=I.far=A.far=ue,(P!==O.near||F!==O.far)&&(i.updateRenderState({depthNear:O.near,depthFar:O.far}),P=O.near,F=O.far),O.layers.mask=q.layers.mask|6,A.layers.mask=O.layers.mask&-5,I.layers.mask=O.layers.mask&-3;let _e=q.parent,fe=O.cameras;k(O,_e);for(let Le=0;Le<fe.length;Le++)k(fe[Le],_e);O.projectionMatrix.copy(A.projectionMatrix),O.projectionMatrixInverse.copy(A.projectionMatrixInverse),C===null&&q.isPerspectiveCamera&&(C={camera:q,fov:q.fov,zoom:q.zoom}),G(q,O,_e)};function G(q,ie,ue){ue===null?q.matrix.copy(ie.matrixWorld):(q.matrix.copy(ue.matrixWorld),q.matrix.invert(),q.matrix.multiply(ie.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(ie.projectionMatrix),q.projectionMatrixInverse.copy(ie.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=Zs*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return O},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(q){l=q,f!==null&&(f.fixedFoveation=q),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=q)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(O)},this.getCameraTexture=function(q){return g[q]};let W=null;function ee(q,ie){if(u=ie.getViewerPose(c||a),p=ie,u!==null){let ue=u.views;d!==null&&(e.setRenderTargetFramebuffer(y,d.framebuffer),e.setRenderTarget(y));let _e=!1;ue.length!==O.cameras.length&&(O.cameras.length=0,_e=!0);for(let Ge=0;Ge<ue.length;Ge++){let $e=ue[Ge],tt=null;if(d!==null)tt=d.getViewport($e);else{let xe=h.getViewSubImage(f,$e);tt=xe.viewport,Ge===0&&(e.setRenderTargetTextures(y,xe.colorTexture,xe.depthStencilTexture),e.setRenderTarget(y))}let ne=N[Ge];ne===void 0&&(ne=new sn,ne.layers.enable(Ge),ne.viewport=new _t,N[Ge]=ne),ne.matrix.fromArray($e.transform.matrix),ne.matrix.decompose(ne.position,ne.quaternion,ne.scale),ne.projectionMatrix.fromArray($e.projectionMatrix),ne.projectionMatrixInverse.copy(ne.projectionMatrix).invert(),ne.viewport.set(tt.x,tt.y,tt.width,tt.height),Ge===0&&(O.matrix.copy(ne.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),_e===!0&&O.cameras.push(ne)}let fe=i.enabledFeatures;if(fe&&fe.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&x){h=n.getBinding();let Ge=h.getDepthInformation(ue[0]);Ge&&Ge.isValid&&Ge.texture&&m.init(Ge,i.renderState)}if(fe&&fe.includes("camera-access")&&x){e.state.unbindTexture(),h=n.getBinding();for(let Ge=0;Ge<ue.length;Ge++){let $e=ue[Ge].camera;if($e){let tt=g[$e];tt||(tt=new Ga,g[$e]=tt);let ne=h.getCameraImage($e);tt.sourceTexture=ne}}}}for(let ue=0;ue<M.length;ue++){let _e=w[ue],fe=M[ue];_e!==null&&fe!==void 0&&fe.update(_e,ie,c||a)}W&&W(q,ie),ie.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ie}),p=null}let he=new em;he.setAnimationLoop(ee),this.setAnimationLoop=function(q){W=q},this.dispose=function(){}}},l_=new Ae,hm=new Je;hm.set(-1,0,0,0,1,0,0,0,1);function h_(s,e){function t(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,Ru(s)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function i(m,g,b,_,y){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),h(m,g)):g.isMeshPhongMaterial?(r(m,g),u(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),f(m,g),g.isMeshPhysicalMaterial&&d(m,g,y)):g.isMeshMatcapMaterial?(r(m,g),p(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),x(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(a(m,g),g.isLineDashedMaterial&&o(m,g)):g.isPointsMaterial?l(m,g,b,_):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,t(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===hn&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,t(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===hn&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,t(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,t(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let b=e.get(g),_=b.envMap,y=b.envMapRotation;_&&(m.envMap.value=_,m.envMapRotation.value.setFromMatrix4(l_.makeRotationFromEuler(y)).transpose(),_.isCubeTexture&&_.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(hm),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,m.aoMapTransform))}function a(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform))}function o(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,b,_){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*b,m.scale.value=_*.5,g.map&&(m.map.value=g.map,t(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function u(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function h(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function f(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function d(m,g,b){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,t(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===hn&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=b.texture,m.transmissionSamplerSize.value.set(b.width,b.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function x(m,g){let b=e.get(g).light;m.referencePosition.value.setFromMatrixPosition(b.matrixWorld),m.nearDistance.value=b.shadow.camera.near,m.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function u_(s,e,t,n){let i={},r={};function a(b,_){let y=_.program;n.uniformBlockBinding(b,y,i[b.id])}function o(b,_){let y=i[b.id];y===void 0&&(p(b),y=l(b),i[b.id]=y,b.addEventListener("dispose",m));let M=_.program;n.updateUBOMapping(b,M);let w=e.render.frame;r[b.id]!==w&&(c(b),r[b.id]=w)}function l(b){let _=s.createBuffer(),y=b.__size,M=b.usage;return s.bindBuffer(s.UNIFORM_BUFFER,_),s.bufferData(s.UNIFORM_BUFFER,y,M),s.bindBuffer(s.UNIFORM_BUFFER,null),_}function c(b){let _=i[b.id],y=b.uniforms,M=b.__cache;s.bindBuffer(s.UNIFORM_BUFFER,_);for(let w=0,v=y.length;w<v;w++){let S=y[w];if(Array.isArray(S))for(let C=0,A=S.length;C<A;C++)u(S[C],w,C,M);else u(S,w,0,M)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function u(b,_,y,M){if(f(b,_,y,M)===!0){let w=b.__offset,v=b.value;if(Array.isArray(v)){let S=0;for(let C=0;C<v.length;C++){let A=v[C],I=x(A,!0);h(A,b.__data,S),S+=I.storage/Float32Array.BYTES_PER_ELEMENT}}else h(v,b.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,w,b.__data)}}function h(b,_,y){typeof b=="number"||typeof b=="boolean"?_[y]=b:b.isMatrix3?(_[y]=b.elements[0],_[y+1]=b.elements[1],_[y+2]=b.elements[2],_[y+3]=0,_[y+4]=b.elements[3],_[y+5]=b.elements[4],_[y+6]=b.elements[5],_[y+7]=0,_[y+8]=b.elements[6],_[y+9]=b.elements[7],_[y+10]=b.elements[8],_[y+11]=0):ArrayBuffer.isView(b)?_.set(b.subarray(0,_.length-y),y):b.toArray(_,y)}function f(b,_,y,M){let w=b.value,v=_+"_"+y;if(Array.isArray(w)){M[v]===void 0&&(M[v]=[]);let S=M[v],C=!1;for(let A=0;A<w.length;A++)d(w[A],S,A)===!0&&(C=!0);return C}return d(w,M,v)}function d(b,_,y){if(_[y]===void 0)return typeof b=="number"||typeof b=="boolean"?_[y]=b:ArrayBuffer.isView(b)?_[y]=b.slice():_[y]=b.clone(),!0;{let M=_[y];if(typeof b=="number"||typeof b=="boolean"){if(M!==b)return _[y]=b,!0}else{if(ArrayBuffer.isView(b))return!0;if(M.equals(b)===!1)return M.copy(b),!0}}return!1}function p(b){let _=b.uniforms,y=0,M=16;for(let v=0,S=_.length;v<S;v++){let C=Array.isArray(_[v])?_[v]:[_[v]];for(let A=0,I=C.length;A<I;A++){let N=C[A],O=Array.isArray(N.value)?N.value:[N.value],P=Array.isArray(_[v])||Array.isArray(N.value),F=y;for(let D=0,V=O.length;D<V;D++){let k=O[D],G=x(k,P),W=y%M,ee=W%G.boundary,he=W+ee;y+=ee,he!==0&&M-he<G.storage&&(y+=M-he),D===0&&(F=y),y+=G.storage}let U=N.type==="int"?Int32Array:N.type==="uint"?Uint32Array:Float32Array;N.__data=new U((y-F)/Float32Array.BYTES_PER_ELEMENT),N.__offset=F}}let w=y%M;return w>0&&(y+=M-w),b.__size=y,b.__cache={},this}function x(b,_){let y={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(y.boundary=4,y.storage=4):b.isVector2?(y.boundary=8,y.storage=8):b.isVector3||b.isColor?(y.boundary=16,y.storage=12):b.isVector4?(y.boundary=16,y.storage=16):b.isMatrix3?(y.boundary=16,y.storage=48):b.isMatrix4?(y.boundary=16,y.storage=64):b.isTexture?ke("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(b)?(y.boundary=16,y.storage=b.byteLength):ke("WebGLRenderer: Unsupported uniform value type.",b),_===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function m(b){let _=b.target;_.removeEventListener("dispose",m),s.deleteBuffer(i[_.id]),delete i[_.id],delete r[_.id]}function g(){for(let b in i)s.deleteBuffer(i[b]);i={},r={}}return{bind:a,update:o,dispose:g}}var f_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ki=null;function d_(){return ki===null&&(ki=new vn(f_,16,16,Fs,ei),ki.name="DFG_LUT",ki.minFilter=wt,ki.magFilter=wt,ki.wrapS=si,ki.wrapT=si,ki.generateMipmaps=!1,ki.needsUpdate=!0),ki}var Rl=class{constructor(e={}){let{canvas:t=_p(),context:n=null,depth:i=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:f=!1,outputBufferType:d=qn}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;let x=d,m=new Set([jc,Xc,qc]),g=new Set([qn,_i,aa,dr,Gc,Vc]),b=new Uint32Array(4),_=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[]},M=null,w=null,v=[],S=[],C=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=zi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let A=this,I=!1,N=null,O=null,P=null,F=null;this._outputColorSpace=kt;let U=0,D=0,V=null,k=-1,G=null,W=new _t,ee=new _t,he=null,q=new Fe(0),ie=0,ue=t.width,_e=t.height,fe=1,Le=null,dt=null,Ge=new _t(0,0,ue,_e),$e=new _t(0,0,ue,_e),tt=!1,ne=new Cs,xe=new gc,pe=!1,De=!1,Te=new Ae,et=new R,Be=new _t,ht={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},pt=!1;function vt(){return V===null?fe:1}let H=n;function rn(T,B){return t.getContext(T,B)}let lt,It,Me,$t,je,Ye,L,E,j,ce,te,me,Se,$,Z,ve,z,Q,J,be,de,ge,Ve;try{let T={alpha:!0,depth:i,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",Xe,!1),t.addEventListener("webglcontextrestored",nt,!1),t.addEventListener("webglcontextcreationerror",Ce,!1),H===null){let B="webgl2";if(H=rn(B,T),H===null)throw rn(B)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}it()}catch(T){throw t.removeEventListener("webglcontextlost",Xe,!1),t.removeEventListener("webglcontextrestored",nt,!1),t.removeEventListener("webglcontextcreationerror",Ce,!1),Ke("WebGLRenderer: "+T.message),T}function it(){lt=new wb(H),lt.init(),de=new a_(H,lt),It=new db(H,lt,e,de),Me=new s_(H,lt),It.reversedDepthBuffer&&f&&Me.buffers.depth.setReversed(!0),O=H.createFramebuffer(),P=H.createFramebuffer(),F=H.createFramebuffer(),$t=new Ab(H),je=new Wy,Ye=new r_(H,lt,Me,je,It,de,$t),L=new Sb(A),E=new Cg(H),ge=new ub(H,E),j=new Eb(H,E,$t,ge),ce=new Cb(H,j,E,ge,$t),Q=new Rb(H,It,Ye),Z=new pb(je),te=new Vy(A,L,lt,It,ge,Z),me=new h_(A,je),Se=new Xy,$=new Zy(lt),z=new hb(A,L,Me,ce,p,l),ve=new i_(A,ce,It),Ve=new u_(H,$t,It,Me),J=new fb(H,lt,$t),be=new Tb(H,lt,$t),$t.programs=te.programs,A.capabilities=It,A.extensions=lt,A.properties=je,A.renderLists=Se,A.shadowMap=ve,A.state=Me,A.info=$t}x!==qn&&(C=new Ib(x,t.width,t.height,o,i,r));let le=new Xu(A,H);this.xr=le,this.getContext=function(){return H},this.getContextAttributes=function(){return H.getContextAttributes()},this.forceContextLoss=function(){let T=lt.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=lt.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return fe},this.setPixelRatio=function(T){T!==void 0&&(fe=T,this.setSize(ue,_e,!1))},this.getSize=function(T){return T.set(ue,_e)},this.setSize=function(T,B,Y=!0){if(le.isPresenting){ke("WebGLRenderer: Can't change size while VR device is presenting.");return}ue=T,_e=B,t.width=Math.floor(T*fe),t.height=Math.floor(B*fe),Y===!0&&(t.style.width=T+"px",t.style.height=B+"px"),C!==null&&C.setSize(t.width,t.height),this.setViewport(0,0,T,B)},this.getDrawingBufferSize=function(T){return T.set(ue*fe,_e*fe).floor()},this.setDrawingBufferSize=function(T,B,Y){ue=T,_e=B,fe=Y,t.width=Math.floor(T*Y),t.height=Math.floor(B*Y),this.setViewport(0,0,T,B)},this.setEffects=function(T){if(x===qn){Ke("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(T){for(let B=0;B<T.length;B++)if(T[B].isOutputPass===!0){ke("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}C.setEffects(T||[])},this.getCurrentViewport=function(T){return T.copy(W)},this.getViewport=function(T){return T.copy(Ge)},this.setViewport=function(T,B,Y,X){T.isVector4?Ge.set(T.x,T.y,T.z,T.w):Ge.set(T,B,Y,X),Me.viewport(W.copy(Ge).multiplyScalar(vt()).round())},this.getScissor=function(T){return T.copy($e)},this.setScissor=function(T,B,Y,X){T.isVector4?$e.set(T.x,T.y,T.z,T.w):$e.set(T,B,Y,X),Me.scissor(ee.copy($e).multiplyScalar(vt()).round())},this.getScissorTest=function(){return tt},this.setScissorTest=function(T){Me.setScissorTest(tt=T)},this.setOpaqueSort=function(T){Le=T},this.setTransparentSort=function(T){dt=T},this.getClearColor=function(T){return T.copy(z.getClearColor())},this.setClearColor=function(){z.setClearColor(...arguments)},this.getClearAlpha=function(){return z.getClearAlpha()},this.setClearAlpha=function(){z.setClearAlpha(...arguments)},this.clear=function(T=!0,B=!0,Y=!0){let X=0;if(T){let K=!1;if(V!==null){let we=V.texture.format;K=m.has(we)}if(K){let we=V.texture.type,Ne=g.has(we),ye=z.getClearColor(),Ie=z.getClearAlpha(),ze=ye.r,Ze=ye.g,mt=ye.b;Ne?(b[0]=ze,b[1]=Ze,b[2]=mt,b[3]=Ie,H.clearBufferuiv(H.COLOR,0,b)):(_[0]=ze,_[1]=Ze,_[2]=mt,_[3]=Ie,H.clearBufferiv(H.COLOR,0,_))}else X|=H.COLOR_BUFFER_BIT}B&&(X|=H.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Y&&(X|=H.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),X!==0&&H.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(T){T.setRenderer(this),N=T},this.dispose=function(){t.removeEventListener("webglcontextlost",Xe,!1),t.removeEventListener("webglcontextrestored",nt,!1),t.removeEventListener("webglcontextcreationerror",Ce,!1),z.dispose(),Se.dispose(),$.dispose(),Ye.dispose(),je.dispose(),L.dispose(),ce.dispose(),j.dispose(),ge.dispose(),Ve.dispose(),te.dispose(),le.dispose(),le.removeEventListener("sessionstart",Bf),le.removeEventListener("sessionend",Hf),Hs.stop()};function Xe(T){T.preventDefault(),La("WebGLRenderer: Context Lost."),I=!0}function nt(){La("WebGLRenderer: Context Restored."),I=!1;let T=$t.autoReset,B=ve.enabled,Y=ve.autoUpdate,X=ve.needsUpdate,K=ve.type;it(),$t.autoReset=T,ve.enabled=B,ve.autoUpdate=Y,ve.needsUpdate=X,ve.type=K}function Ce(T){Ke("WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function At(T){let B=T.target;B.removeEventListener("dispose",At),pn(B)}function pn(T){ys(T),je.remove(T)}function ys(T){let B=je.get(T).programs;B!==void 0&&(B.forEach(function(Y){te.releaseProgram(Y)}),T.isShaderMaterial&&te.releaseShaderCache(T))}this.renderBufferDirect=function(T,B,Y,X,K,we){B===null&&(B=ht);let Ne=K.isMesh&&K.matrixWorld.determinantAffine()<0,ye=$m(T,B,Y,X,K);Me.setMaterial(X,Ne);let Ie=Y.index,ze=1;if(X.wireframe===!0){if(Ie=j.getWireframeAttribute(Y),Ie===void 0)return;ze=2}let Ze=Y.drawRange,mt=Y.attributes.position,Ue=Ze.start*ze,gt=(Ze.start+Ze.count)*ze;we!==null&&(Ue=Math.max(Ue,we.start*ze),gt=Math.min(gt,(we.start+we.count)*ze)),Ie!==null?(Ue=Math.max(Ue,0),gt=Math.min(gt,Ie.count)):mt!=null&&(Ue=Math.max(Ue,0),gt=Math.min(gt,mt.count));let an=gt-Ue;if(an<0||an===1/0)return;ge.setup(K,X,ye,Y,Ie);let Ft,Lt=J;if(Ie!==null&&(Ft=E.get(Ie),Lt=be,Lt.setIndex(Ft)),K.isMesh)X.wireframe===!0?(Me.setLineWidth(X.wireframeLinewidth*vt()),Lt.setMode(H.LINES)):Lt.setMode(H.TRIANGLES);else if(K.isLine){let Tn=X.linewidth;Tn===void 0&&(Tn=1),Me.setLineWidth(Tn*vt()),K.isLineSegments?Lt.setMode(H.LINES):K.isLineLoop?Lt.setMode(H.LINE_LOOP):Lt.setMode(H.LINE_STRIP)}else K.isPoints?Lt.setMode(H.POINTS):K.isSprite&&Lt.setMode(H.TRIANGLES);if(K.isBatchedMesh)if(lt.get("WEBGL_multi_draw"))Lt.renderMultiDraw(K._multiDrawStarts,K._multiDrawCounts,K._multiDrawCount);else{let Tn=K._multiDrawStarts,Oe=K._multiDrawCounts,Nn=K._multiDrawCount,yt=Ie?E.get(Ie).bytesPerElement:1,Gs=je.get(X).currentProgram.getUniforms();for(let An=0;An<Nn;An++)Gs.setValue(H,"_gl_DrawID",An),Lt.render(Tn[An]/yt,Oe[An])}else if(K.isInstancedMesh)Lt.renderInstances(Ue,an,K.count);else if(Y.isInstancedBufferGeometry){let Tn=Y._maxInstanceCount!==void 0?Y._maxInstanceCount:1/0,Oe=Math.min(Y.instanceCount,Tn);Lt.renderInstances(Ue,an,Oe)}else Lt.render(Ue,an)};function kf(T,B,Y,X){N!==null&&T.isNodeMaterial&&N.setObject(X,T),pe===!0&&Z.setState(T,Y,!1),T.transparent===!0&&T.side===Ct&&T.forceSinglePass===!1?(T.side=hn,T.needsUpdate=!0,ga(T,B,X),T.side=Oi,T.needsUpdate=!0,ga(T,B,X),T.side=Ct):ga(T,B,X)}this.compile=function(T,B,Y=null){Y===null&&(Y=T),N!==null&&N.renderStart(T,B,Y),w=$.get(Y),w.init(B),S.push(w),Y.traverseVisible(function(K){K.isLight&&K.layers.test(B.layers)&&(w.pushLight(K),K.castShadow&&w.pushShadow(K))}),T!==Y&&T.traverseVisible(function(K){K.isLight&&K.layers.test(B.layers)&&(w.pushLight(K),K.castShadow&&w.pushShadow(K))}),w.setupLights(),N!==null&&N.updateLights(w.state.lightsArray),De=this.localClippingEnabled,pe=Z.init(this.clippingPlanes,De),pe===!0&&Z.setGlobalState(this.clippingPlanes,B),N!==null&&ve.render(w.state.shadowsArray,Y,B);let X=new Set;return T.traverse(function(K){if(!(K.isMesh||K.isPoints||K.isLine||K.isSprite))return;let we=K.material;if(we)if(Array.isArray(we))for(let Ne=0;Ne<we.length;Ne++){let ye=we[Ne];kf(ye,Y,B,K),X.add(ye)}else kf(we,Y,B,K),X.add(we)}),w=S.pop(),N!==null&&N.renderEnd(),X},this.compileAsync=function(T,B,Y=null){let X=this.compile(T,B,Y);return new Promise(K=>{function we(){if(X.forEach(function(Ne){let Ie=je.get(Ne).currentProgram;(Ie===void 0||Ie.isReady())&&X.delete(Ne)}),X.size===0){K(T);return}setTimeout(we,10)}lt.get("KHR_parallel_shader_compile")!==null?we():setTimeout(we,10)})};let lh=null;function Ym(T){lh&&lh(T)}function Bf(){Hs.stop()}function Hf(){Hs.start()}let Hs=new em;Hs.setAnimationLoop(Ym),typeof self<"u"&&Hs.setContext(self),this.setAnimationLoop=function(T){lh=T,le.setAnimationLoop(T),T===null?Hs.stop():Hs.start()},le.addEventListener("sessionstart",Bf),le.addEventListener("sessionend",Hf),this.render=function(T,B){if(B!==void 0&&B.isCamera!==!0){Ke("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;N!==null&&N.renderStart(T,B);let Y=le.enabled===!0&&le.isPresenting===!0,X=C!==null&&(V===null||Y)&&C.begin(A,V);if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),le.enabled===!0&&le.isPresenting===!0&&(C===null||C.isCompositing()===!1)&&(le.cameraAutoUpdate===!0&&le.updateCamera(B),B=le.getCamera()),T.isScene===!0&&T.onBeforeRender(A,T,B,V),w=$.get(T,S.length),w.init(B),w.state.textureUnits=Ye.getTextureUnits(),S.push(w),Te.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),B.isArrayCamera?xe.setFromArrayCamera(B):ne.setFromProjectionMatrix(Te,ri,B.reversedDepth),De=this.localClippingEnabled,pe=Z.init(this.clippingPlanes,De),M=Se.get(T,v.length),M.init(),v.push(M),this.info.render.frame++,le.enabled===!0&&le.isPresenting===!0){let Ne=A.xr.getDepthSensingMesh();Ne!==null&&hh(Ne,B,-1/0,A.sortObjects)}hh(T,B,0,A.sortObjects),M.finish(),N!==null&&N.updateLights(w.state.lightsArray),A.sortObjects===!0&&M.sort(Le,dt),pt=le.enabled===!1||le.isPresenting===!1||le.hasDepthSensing()===!1,pt&&z.addToRenderList(M,T),this.info.autoReset===!0&&this.info.reset(),pe===!0&&Z.beginShadows();let K=w.state.shadowsArray;if(ve.render(K,T,B),pe===!0&&Z.endShadows(),(X&&C.hasRenderPass())===!1){let Ne=M.opaque,ye=M.transmissive;if(w.setupLights(),B.isArrayCamera){let Ie=B.cameras;if(ye.length>0)for(let ze=0,Ze=Ie.length;ze<Ze;ze++){let mt=Ie[ze];Vf(Ne,ye,T,mt)}pt&&z.render(T);for(let ze=0,Ze=Ie.length;ze<Ze;ze++){let mt=Ie[ze];Gf(M,T,mt,mt.viewport)}}else ye.length>0&&Vf(Ne,ye,T,B),pt&&z.render(T),Gf(M,T,B)}V!==null&&D===0&&(Ye.updateMultisampleRenderTarget(V),Ye.updateRenderTargetMipmap(V)),X&&C.end(A),T.isScene===!0&&T.onAfterRender(A,T,B),ge.resetDefaultState(),k=-1,G=null,S.pop(),S.length>0?(w=S[S.length-1],Ye.setTextureUnits(w.state.textureUnits),pe===!0&&Z.setGlobalState(A.clippingPlanes,w.state.camera)):w=null,v.pop(),v.length>0?M=v[v.length-1]:M=null,N!==null&&N.renderEnd()};function hh(T,B,Y,X){if(T.visible===!1)return;if(T.layers.test(B.layers)){if(T.isGroup)Y=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(B);else if(T.isLight)w.pushLight(T),T.castShadow&&w.pushShadow(T);else if(T.isSprite){let Ne=B.isArrayCamera?xe:ne;if(!T.frustumCulled||T.intersectsFrustum(Ne)){X&&Be.setFromMatrixPosition(T.matrixWorld).applyMatrix4(Te);let ye=ce.update(T),Ie=T.material;Ie.visible&&M.push(T,ye,Ie,Y,Be.z,null,B)}}else if(T.isMesh||T.isLine||T.isPoints){let Ne=B.isArrayCamera?xe:ne;if(!T.frustumCulled||T.intersectsFrustum(Ne)){let ye=ce.update(T),Ie=T.material;if(X&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),Be.copy(T.boundingSphere.center)):(ye.boundingSphere===null&&ye.computeBoundingSphere(),Be.copy(ye.boundingSphere.center)),Be.applyMatrix4(T.matrixWorld).applyMatrix4(Te)),Array.isArray(Ie)){let ze=ye.groups;for(let Ze=0,mt=ze.length;Ze<mt;Ze++){let Ue=ze[Ze],gt=Ie[Ue.materialIndex];gt&&gt.visible&&M.push(T,ye,gt,Y,Be.z,Ue,B)}}else Ie.visible&&M.push(T,ye,Ie,Y,Be.z,null,B)}}}let we=T.children;for(let Ne=0,ye=we.length;Ne<ye;Ne++)hh(we[Ne],B,Y,X)}function Gf(T,B,Y,X){let{opaque:K,transmissive:we,transparent:Ne}=T;w.setupLightsView(Y),pe===!0&&Z.setGlobalState(A.clippingPlanes,Y),X&&Me.viewport(W.copy(X)),K.length>0&&Co(K,B,Y),we.length>0&&Co(we,B,Y),Ne.length>0&&Co(Ne,B,Y),Me.buffers.depth.setTest(!0),Me.buffers.depth.setMask(!0),Me.buffers.color.setMask(!0),Me.setPolygonOffset(!1)}function Vf(T,B,Y,X){if((Y.isScene===!0?Y.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[X.id]===void 0){let Ue=lt.has("EXT_color_buffer_half_float")||lt.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[X.id]=new On(1,1,{generateMipmaps:!0,type:Ue?ei:qn,minFilter:Hn,samples:Math.max(4,It.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ot.workingColorSpace})}let we=w.state.transmissionRenderTarget[X.id],Ne=X.viewport||W;we.setSize(Ne.z*A.transmissionResolutionScale,Ne.w*A.transmissionResolutionScale);let ye=A.getRenderTarget(),Ie=A.getActiveCubeFace(),ze=A.getActiveMipmapLevel();A.setRenderTarget(we),A.getClearColor(q),ie=A.getClearAlpha(),ie<1&&A.setClearColor(16777215,.5),A.clear(),pt&&z.render(Y);let Ze=A.toneMapping;A.toneMapping=zi;let mt=X.viewport;if(X.viewport!==void 0&&(X.viewport=void 0),w.setupLightsView(X),pe===!0&&Z.setGlobalState(A.clippingPlanes,X),Co(T,Y,X),Ye.updateMultisampleRenderTarget(we),Ye.updateRenderTargetMipmap(we),lt.has("WEBGL_multisampled_render_to_texture")===!1){let Ue=!1;for(let gt=0,an=B.length;gt<an;gt++){let Ft=B[gt],{object:Lt,geometry:Tn,material:Oe,group:Nn}=Ft;if(Oe.side===Ct&&Lt.layers.test(X.layers)){let yt=Oe.side;Oe.side=hn,Oe.needsUpdate=!0,Wf(Lt,Y,X,Tn,Oe,Nn),Oe.side=yt,Oe.needsUpdate=!0,Ue=!0}}Ue===!0&&(Ye.updateMultisampleRenderTarget(we),Ye.updateRenderTargetMipmap(we))}A.setRenderTarget(ye,Ie,ze),A.setClearColor(q,ie),mt!==void 0&&(X.viewport=mt),A.toneMapping=Ze}function Co(T,B,Y){let X=B.isScene===!0?B.overrideMaterial:null;for(let K=0,we=T.length;K<we;K++){let Ne=T[K],{object:ye,geometry:Ie,group:ze}=Ne,Ze=Ne.material;Ze.allowOverride===!0&&X!==null&&(Ze=X),ye.layers.test(Y.layers)&&Wf(ye,B,Y,Ie,Ze,ze)}}function Wf(T,B,Y,X,K,we){N!==null&&K.isNodeMaterial&&N.setObject(T,K),T.onBeforeRender(A,B,Y,X,K,we),T.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),K.onBeforeRender(A,B,Y,X,T,we),K.transparent===!0&&K.side===Ct&&K.forceSinglePass===!1?(K.side=hn,K.needsUpdate=!0,A.renderBufferDirect(Y,B,X,K,T,we),K.side=Oi,K.needsUpdate=!0,A.renderBufferDirect(Y,B,X,K,T,we),K.side=Ct):A.renderBufferDirect(Y,B,X,K,T,we),T.onAfterRender(A,B,Y,X,K,we)}function qf(T){let B=0;for(let Y of T)Y.texture!==null&&B++;return B}function ga(T,B,Y){B.isScene!==!0&&(B=ht);let X=je.get(T),K=w.state.lights,we=w.state.shadowsArray,Ne=K.state.version,ye=te.getParameters(T,K.state,we,B,Y,w.state.lightProbeGridArray),Ie=te.getProgramCacheKey(ye),ze=X.programs;X.environment=T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial?B.environment:null,X.fog=B.fog;let Ze=T.isMeshStandardMaterial||T.isMeshLambertMaterial&&!T.envMap||T.isMeshPhongMaterial&&!T.envMap;X.envMap=L.get(T.envMap||X.environment,Ze),X.envMapRotation=X.environment!==null&&T.envMap===null?B.environmentRotation:T.envMapRotation,ze===void 0&&(T.addEventListener("dispose",At),ze=new Map,X.programs=ze,X.programVariants=new Map);let mt=ze.get(Ie);if(mt!==void 0){if(X.currentProgram===mt&&X.lightsStateVersion===Ne)return jf(T,ye),mt}else ye.uniforms=te.getUniforms(T),N!==null&&T.isNodeMaterial&&N.build(T,Y,ye),T.onBeforeCompile(ye,A),mt=te.acquireProgram(ye,Ie),ze.set(Ie,mt),X.uniforms=ye.uniforms;let Ue=X.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Ue.clippingPlanes=Z.uniform),jf(T,ye),X.needsLights=Qm(T),X.lightsStateVersion=Ne,X.needsLights&&(Ue.ambientLightColor.value=K.state.ambient,Ue.lightProbe.value=K.state.probe,Ue.sunLights.value=K.state.sun,Ue.sunLightShadows.value=K.state.sunShadow,Ue.directionalLights.value=K.state.directional,Ue.directionalLightShadows.value=K.state.directionalShadow,Ue.spotLights.value=K.state.spot,Ue.spotLightShadows.value=K.state.spotShadow,Ue.rectAreaLights.value=K.state.rectArea,Ue.ltc_1.value=K.state.rectAreaLTC1,Ue.ltc_2.value=K.state.rectAreaLTC2,Ue.pointLights.value=K.state.point,Ue.pointLightShadows.value=K.state.pointShadow,Ue.hemisphereLights.value=K.state.hemi,Ue.sunShadowMatrix.value=K.state.sunShadowMatrix,Ue.sunShadowCascade.value=K.state.sunShadowCascade,Ue.directionalShadowMatrix.value=K.state.directionalShadowMatrix,Ue.spotLightMatrix.value=K.state.spotLightMatrix,Ue.spotLightMap.value=K.state.spotLightMap,Ue.pointShadowMatrix.value=K.state.pointShadowMatrix),X.numLightProbeGrids=qf(w.state.lightProbeGridArray),X.currentProgram=mt,X.uniformsList=null,mt}function Jm(T,B,Y,X,K){let we=je.get(T),Ne=we.currentProgram.id+","+X+","+K,ye=we.programVariants.get(Ne);return ye===void 0?(ye=ga(T,B,Y),we.programVariants.set(Ne,ye)):(we.currentProgram=ye,we.uniformsList=null,we.outputColorSpace=X,we.toneMapping=K),ye}function Xf(T){if(T.uniformsList===null){let B=T.currentProgram.getUniforms();T.uniformsList=ca.seqWithValue(B.seq,T.uniforms)}return T.uniformsList}function jf(T,B){let Y=je.get(T);Y.outputColorSpace=B.outputColorSpace,Y.batching=B.batching,Y.batchingColor=B.batchingColor,Y.instancing=B.instancing,Y.instancingColor=B.instancingColor,Y.instancingMorph=B.instancingMorph,Y.skinning=B.skinning,Y.morphTargets=B.morphTargets,Y.morphNormals=B.morphNormals,Y.morphColors=B.morphColors,Y.morphTargetsCount=B.morphTargetsCount,Y.numClippingPlanes=B.numClippingPlanes,Y.numIntersection=B.numClipIntersection,Y.vertexAlphas=B.vertexAlphas,Y.vertexTangents=B.vertexTangents,Y.toneMapping=B.toneMapping}function $m(T,B,Y,X,K){B.isScene!==!0&&(B=ht),Ye.resetTextureUnits();let we=B.fog,Ne=X.isMeshStandardMaterial||X.isMeshLambertMaterial||X.isMeshPhongMaterial?B.environment:null,ye=V===null?A.outputColorSpace:V.isXRRenderTarget===!0?V.texture.colorSpace:ot.workingColorSpace,Ie=X.isMeshStandardMaterial||X.isMeshLambertMaterial&&!X.envMap||X.isMeshPhongMaterial&&!X.envMap,ze=L.get(X.envMap||Ne,Ie),Ze=X.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,mt=!!Y.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),Ue=!!Y.morphAttributes.position,gt=!!Y.morphAttributes.normal,an=!!Y.morphAttributes.color,Ft=zi;X.toneMapped&&(V===null||V.isXRRenderTarget===!0)&&(Ft=A.toneMapping);let Lt=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,Tn=Lt!==void 0?Lt.length:0,Oe=je.get(X),Nn=w.state.lights;if(pe===!0&&(De===!0||T!==G)){let qt=T===G&&X.id===k;Z.setState(X,T,qt)}let yt=!1,Gs=!1;X.version===Oe.__version?Oe.needsLights&&Oe.lightsStateVersion!==Nn.state.version||K.isBatchedMesh&&Oe.batching===!1||!K.isBatchedMesh&&Oe.batching===!0||K.isBatchedMesh&&Oe.batchingColor===!0&&K._colorsTexture===null||K.isBatchedMesh&&Oe.batchingColor===!1&&K._colorsTexture!==null||K.isInstancedMesh&&Oe.instancing===!1||!K.isInstancedMesh&&Oe.instancing===!0||K.isSkinnedMesh&&Oe.skinning===!1||!K.isSkinnedMesh&&Oe.skinning===!0||K.isInstancedMesh&&Oe.instancingColor===!0&&K.instanceColor===null||K.isInstancedMesh&&Oe.instancingColor===!1&&K.instanceColor!==null||K.isInstancedMesh&&Oe.instancingMorph===!0&&K.morphTexture===null||K.isInstancedMesh&&Oe.instancingMorph===!1&&K.morphTexture!==null||Oe.envMap!==ze||X.fog===!0&&Oe.fog!==we||Oe.numClippingPlanes!==void 0&&(Oe.numClippingPlanes!==Z.numPlanes||Oe.numIntersection!==Z.numIntersection)||Oe.vertexAlphas!==Ze||Oe.vertexTangents!==mt||Oe.morphTargets!==Ue||Oe.morphNormals!==gt||Oe.morphColors!==an||Oe.morphTargetsCount!==Tn||Oe.numLightProbeGrids!==qf(w.state.lightProbeGridArray)?yt=!0:(Oe.outputColorSpace!==ye||Oe.toneMapping!==Ft)&&(Gs=!0):(yt=!0,Oe.__version=X.version);let An=Oe.currentProgram;(yt===!0||Gs===!0)&&(An=Gs===!0?Jm(X,B,K,ye,Ft):ga(X,B,K),N&&X.isNodeMaterial&&N.onUpdateProgram(X,An,Oe));let Po=!1,_s=!1,Vs=!1,xt=An.getUniforms(),Sn=Oe.uniforms;if(Me.useProgram(An.program)&&(Po=!0,_s=!0,Vs=!0),X.id!==k&&(k=X.id,_s=!0),Po||G!==T){Me.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),xt.setValue(H,"projectionMatrix",T.projectionMatrix),xt.setValue(H,"viewMatrix",T.matrixWorldInverse);let mn=xt.map.cameraPosition;mn!==void 0&&mn.setValue(H,et.setFromMatrixPosition(T.matrixWorld)),It.logarithmicDepthBuffer&&xt.setValue(H,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&xt.setValue(H,"isOrthographic",T.isOrthographicCamera===!0),G!==T&&(G=T,_s=!0,Vs=!0)}if(Oe.needsLights&&(Nn.state.sunShadowMap.length>0&&xt.setValue(H,"sunShadowMap",Nn.state.sunShadowMap,Ye),Nn.state.directionalShadowMap.length>0&&xt.setValue(H,"directionalShadowMap",Nn.state.directionalShadowMap,Ye),Nn.state.spotShadowMap.length>0&&xt.setValue(H,"spotShadowMap",Nn.state.spotShadowMap,Ye),Nn.state.pointShadowMap.length>0&&xt.setValue(H,"pointShadowMap",Nn.state.pointShadowMap,Ye)),K.isSkinnedMesh){xt.setOptional(H,K,"bindMatrix"),xt.setOptional(H,K,"bindMatrixInverse");let qt=K.skeleton;qt&&(qt.boneTexture===null&&qt.computeBoneTexture(),xt.setValue(H,"boneTexture",qt.boneTexture,Ye))}K.isBatchedMesh&&(xt.setOptional(H,K,"batchingTexture"),xt.setValue(H,"batchingTexture",K._matricesTexture,Ye),xt.setOptional(H,K,"batchingIdTexture"),xt.setValue(H,"batchingIdTexture",K._indirectTexture,Ye),xt.setOptional(H,K,"batchingColorTexture"),K._colorsTexture!==null&&xt.setValue(H,"batchingColorTexture",K._colorsTexture,Ye));let mi=Y.morphAttributes;if((mi.position!==void 0||mi.normal!==void 0||mi.color!==void 0)&&Q.update(K,Y,An),(_s||Oe.receiveShadow!==K.receiveShadow)&&(Oe.receiveShadow=K.receiveShadow,xt.setValue(H,"receiveShadow",K.receiveShadow)),(X.isMeshStandardMaterial||X.isMeshLambertMaterial||X.isMeshPhongMaterial)&&X.envMap===null&&B.environment!==null&&(Sn.envMapIntensity.value=B.environmentIntensity),Sn.dfgLUT!==void 0&&(Sn.dfgLUT.value=d_()),_s){if(xt.setValue(H,"toneMappingExposure",A.toneMappingExposure),Oe.needsLights&&Zm(Sn,Vs),we&&X.fog===!0&&me.refreshFogUniforms(Sn,we),me.refreshMaterialUniforms(Sn,X,fe,_e,w.state.transmissionRenderTarget[T.id]),Oe.needsLights&&Oe.numLightProbeGrids>0){let qt=y,mn=0;for(let Xi of w.state.lightProbeGridArray)Xi.texture!==null&&(qt.textures[mn]=Xi.texture,qt.min[mn]=Xi.boundingBox.min,qt.max[mn]=Xi.boundingBox.max,qt.resolution[mn]=Xi.resolution,mn++);for(let Xi in qt)qt[Xi].length=mn;Sn.probesSH.value=qt.textures,Sn.probesMin.value=qt.min,Sn.probesMax.value=qt.max,Sn.probesResolution.value=qt.resolution}ca.upload(H,Xf(Oe),Sn,Ye)}if(X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&(ca.upload(H,Xf(Oe),Sn,Ye),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&xt.setValue(H,"center",K.center),xt.setValue(H,"modelViewMatrix",K.modelViewMatrix),xt.setValue(H,"normalMatrix",K.normalMatrix),xt.setValue(H,"modelMatrix",K.matrixWorld),X.uniformsGroups!==void 0){let qt=X.uniformsGroups;for(let mn=0,Xi=qt.length;mn<Xi;mn++){let Yf=qt[mn];Ve.update(Yf,An),Ve.bind(Yf,An)}}return An}function Zm(T,B){T.ambientLightColor.needsUpdate=B,T.lightProbe.needsUpdate=B,T.sunLights.needsUpdate=B,T.sunLightShadows.needsUpdate=B,T.directionalLights.needsUpdate=B,T.directionalLightShadows.needsUpdate=B,T.pointLights.needsUpdate=B,T.pointLightShadows.needsUpdate=B,T.spotLights.needsUpdate=B,T.spotLightShadows.needsUpdate=B,T.rectAreaLights.needsUpdate=B,T.hemisphereLights.needsUpdate=B}function Qm(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return U},this.getActiveMipmapLevel=function(){return D},this.getRenderTarget=function(){return V},this.setRenderTargetTextures=function(T,B,Y){let X=je.get(T);X.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,X.__autoAllocateDepthBuffer===!1&&(X.__useRenderToTexture=!1),je.get(T.texture).__webglTexture=B,je.get(T.depthTexture).__webglTexture=X.__autoAllocateDepthBuffer?void 0:Y,X.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,B){let Y=je.get(T);Y.__webglFramebuffer=B,Y.__useDefaultFramebuffer=B===void 0},this.setRenderTarget=function(T,B=0,Y=0){V=T,U=B,D=Y;let X=null,K=!1,we=!1;if(T){let ye=je.get(T);if(ye.__useDefaultFramebuffer!==void 0){Me.bindFramebuffer(H.FRAMEBUFFER,ye.__webglFramebuffer),W.copy(T.viewport),ee.copy(T.scissor),he=T.scissorTest,Me.viewport(W),Me.scissor(ee),Me.setScissorTest(he),k=-1;return}else if(ye.__webglFramebuffer===void 0)Ye.setupRenderTarget(T);else if(ye.__hasExternalTextures)Ye.rebindTextures(T,je.get(T.texture).__webglTexture,je.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let Ze=T.depthTexture;if(ye.__boundDepthTexture!==Ze){if(Ze!==null&&je.has(Ze)&&(T.width!==Ze.image.width||T.height!==Ze.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ye.setupDepthRenderbuffer(T)}}let Ie=T.texture;(Ie.isData3DTexture||Ie.isDataArrayTexture||Ie.isCompressedArrayTexture)&&(we=!0);let ze=je.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(ze[B])?X=ze[B][Y]:X=ze[B],K=!0):T.samples>0&&Ye.useMultisampledRTT(T)===!1?X=je.get(T).__webglMultisampledFramebuffer:Array.isArray(ze)?X=ze[Y]:X=ze,W.copy(T.viewport),ee.copy(T.scissor),he=T.scissorTest}else W.copy(Ge).multiplyScalar(fe).floor(),ee.copy($e).multiplyScalar(fe).floor(),he=tt;if(Y!==0&&(X=O),Me.bindFramebuffer(H.FRAMEBUFFER,X)&&Me.drawBuffers(T,X),Me.viewport(W),Me.scissor(ee),Me.setScissorTest(he),K){let ye=je.get(T.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_CUBE_MAP_POSITIVE_X+B,ye.__webglTexture,Y)}else if(we){let ye=B;for(let Ie=0;Ie<T.textures.length;Ie++){let ze=je.get(T.textures[Ie]);H.framebufferTextureLayer(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0+Ie,ze.__webglTexture,Y,ye)}}else if(T!==null&&Y!==0){let ye=je.get(T.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,ye.__webglTexture,Y)}k=-1};function Kf(T){let B=je.get(T);return(B.__readFormat!==T.format||B.__readType!==T.type)&&(B.__readFormat=T.format,B.__readType=T.type,B.__formatReadable=It.textureFormatReadable(T.format),B.__typeReadable=It.textureTypeReadable(T.type)),B}this.readRenderTargetPixels=function(T,B,Y,X,K,we,Ne,ye=0){if(!(T&&T.isWebGLRenderTarget)){Ke("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ie=je.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Ne!==void 0&&(Ie=Ie[Ne],Array.isArray(Ie)&&(Ie=Ie[0])),Ie){Me.bindFramebuffer(H.FRAMEBUFFER,Ie);try{let ze=T.textures[ye],Ze=ze.format,mt=ze.type;T.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+ye);let Ue=Kf(ze);if(Ue.__formatReadable===!1){Ke("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ue.__typeReadable===!1){Ke("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=T.width-X&&Y>=0&&Y<=T.height-K&&H.readPixels(B,Y,X,K,de.convert(Ze),de.convert(mt),we)}finally{let ze=V!==null?je.get(V).__webglFramebuffer:null;Me.bindFramebuffer(H.FRAMEBUFFER,ze)}}},this.readRenderTargetPixelsAsync=async function(T,B,Y,X,K,we,Ne,ye=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ie=je.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Ne!==void 0&&(Ie=Ie[Ne],Array.isArray(Ie)&&(Ie=Ie[0])),Ie)if(B>=0&&B<=T.width-X&&Y>=0&&Y<=T.height-K){Me.bindFramebuffer(H.FRAMEBUFFER,Ie);let ze=T.textures[ye],Ze=ze.format,mt=ze.type;T.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+ye);let Ue=Kf(ze);if(Ue.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ue.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let gt=H.createBuffer();H.bindBuffer(H.PIXEL_PACK_BUFFER,gt),H.bufferData(H.PIXEL_PACK_BUFFER,we.byteLength,H.STREAM_READ),H.readPixels(B,Y,X,K,de.convert(Ze),de.convert(mt),0),H.bindBuffer(H.PIXEL_PACK_BUFFER,null);let an=V!==null?je.get(V).__webglFramebuffer:null;Me.bindFramebuffer(H.FRAMEBUFFER,an);let Ft=H.fenceSync(H.SYNC_GPU_COMMANDS_COMPLETE,0);return H.flush(),await Sp(H,Ft,4),H.bindBuffer(H.PIXEL_PACK_BUFFER,gt),H.getBufferSubData(H.PIXEL_PACK_BUFFER,0,we),H.bindBuffer(H.PIXEL_PACK_BUFFER,null),H.deleteBuffer(gt),H.deleteSync(Ft),we}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,B=null,Y=0){let X=Math.pow(2,-Y),K=Math.floor(T.image.width*X),we=Math.floor(T.image.height*X),Ne=B!==null?B.x:0,ye=B!==null?B.y:0;Ye.setTexture2D(T,0),H.copyTexSubImage2D(H.TEXTURE_2D,Y,0,0,Ne,ye,K,we),Me.unbindTexture()},this.copyTextureToTexture=function(T,B,Y=null,X=null,K=0,we=0){let Ne,ye,Ie,ze,Ze,mt,Ue,gt,an,Ft=T.isCompressedTexture?T.mipmaps[we]:T.image;if(Y!==null)Ne=Y.max.x-Y.min.x,ye=Y.max.y-Y.min.y,Ie=Y.isBox3?Y.max.z-Y.min.z:1,ze=Y.min.x,Ze=Y.min.y,mt=Y.isBox3?Y.min.z:0;else{let xt=Math.pow(2,-K);Ne=Math.floor(Ft.width*xt),ye=Math.floor(Ft.height*xt),T.isDataArrayTexture?Ie=Ft.depth:T.isData3DTexture?Ie=Math.floor(Ft.depth*xt):Ie=1,ze=0,Ze=0,mt=0}X!==null?(Ue=X.x,gt=X.y,an=X.z):(Ue=0,gt=0,an=0);let Lt=de.convert(B.format),Tn=de.convert(B.type),Oe;B.isData3DTexture?(Ye.setTexture3D(B,0),Oe=H.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(Ye.setTexture2DArray(B,0),Oe=H.TEXTURE_2D_ARRAY):(Ye.setTexture2D(B,0),Oe=H.TEXTURE_2D),Me.activeTexture(H.TEXTURE0),Me.pixelStorei(H.UNPACK_FLIP_Y_WEBGL,B.flipY),Me.pixelStorei(H.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),Me.pixelStorei(H.UNPACK_ALIGNMENT,B.unpackAlignment);let Nn=Me.getParameter(H.UNPACK_ROW_LENGTH),yt=Me.getParameter(H.UNPACK_IMAGE_HEIGHT),Gs=Me.getParameter(H.UNPACK_SKIP_PIXELS),An=Me.getParameter(H.UNPACK_SKIP_ROWS),Po=Me.getParameter(H.UNPACK_SKIP_IMAGES);Me.pixelStorei(H.UNPACK_ROW_LENGTH,Ft.width),Me.pixelStorei(H.UNPACK_IMAGE_HEIGHT,Ft.height),Me.pixelStorei(H.UNPACK_SKIP_PIXELS,ze),Me.pixelStorei(H.UNPACK_SKIP_ROWS,Ze),Me.pixelStorei(H.UNPACK_SKIP_IMAGES,mt);let _s=T.isDataArrayTexture||T.isData3DTexture,Vs=B.isDataArrayTexture||B.isData3DTexture;if(T.isDepthTexture){let xt=je.get(T),Sn=je.get(B),mi=je.get(xt.__renderTarget),qt=je.get(Sn.__renderTarget);Me.bindFramebuffer(H.READ_FRAMEBUFFER,mi.__webglFramebuffer),Me.bindFramebuffer(H.DRAW_FRAMEBUFFER,qt.__webglFramebuffer);for(let mn=0;mn<Ie;mn++)_s&&(H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,je.get(T).__webglTexture,K,mt+mn),H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,je.get(B).__webglTexture,we,an+mn)),H.blitFramebuffer(ze,Ze,ze+Ne,Ze+ye,Ue,gt,Ue+Ne,gt+ye,H.DEPTH_BUFFER_BIT,H.NEAREST);Me.bindFramebuffer(H.READ_FRAMEBUFFER,null),Me.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else if(K!==0||T.isRenderTargetTexture||je.has(T)){let xt=je.get(T),Sn=je.get(B);Me.bindFramebuffer(H.READ_FRAMEBUFFER,P),Me.bindFramebuffer(H.DRAW_FRAMEBUFFER,F);for(let mi=0;mi<Ie;mi++)_s?H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,xt.__webglTexture,K,mt+mi):H.framebufferTexture2D(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,xt.__webglTexture,K),Vs?H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Sn.__webglTexture,we,an+mi):H.framebufferTexture2D(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,Sn.__webglTexture,we),K!==0?H.blitFramebuffer(ze,Ze,ze+Ne,Ze+ye,Ue,gt,Ue+Ne,gt+ye,H.COLOR_BUFFER_BIT,H.NEAREST):Vs?H.copyTexSubImage3D(Oe,we,Ue,gt,an+mi,ze,Ze,Ne,ye):H.copyTexSubImage2D(Oe,we,Ue,gt,ze,Ze,Ne,ye);Me.bindFramebuffer(H.READ_FRAMEBUFFER,null),Me.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else Vs?T.isDataTexture||T.isData3DTexture?H.texSubImage3D(Oe,we,Ue,gt,an,Ne,ye,Ie,Lt,Tn,Ft.data):B.isCompressedArrayTexture?H.compressedTexSubImage3D(Oe,we,Ue,gt,an,Ne,ye,Ie,Lt,Ft.data):H.texSubImage3D(Oe,we,Ue,gt,an,Ne,ye,Ie,Lt,Tn,Ft):T.isDataTexture?H.texSubImage2D(H.TEXTURE_2D,we,Ue,gt,Ne,ye,Lt,Tn,Ft.data):T.isCompressedTexture?H.compressedTexSubImage2D(H.TEXTURE_2D,we,Ue,gt,Ft.width,Ft.height,Lt,Ft.data):H.texSubImage2D(H.TEXTURE_2D,we,Ue,gt,Ne,ye,Lt,Tn,Ft);Me.pixelStorei(H.UNPACK_ROW_LENGTH,Nn),Me.pixelStorei(H.UNPACK_IMAGE_HEIGHT,yt),Me.pixelStorei(H.UNPACK_SKIP_PIXELS,Gs),Me.pixelStorei(H.UNPACK_SKIP_ROWS,An),Me.pixelStorei(H.UNPACK_SKIP_IMAGES,Po),we===0&&B.generateMipmaps===!0&&B.mipmapsAutoUpdate===!0&&H.generateMipmap(Oe),Me.unbindTexture()},this.initRenderTarget=function(T){je.get(T).__webglFramebuffer===void 0&&Ye.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?Ye.setTextureCube(T,0):T.isData3DTexture?Ye.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?Ye.setTexture2DArray(T,0):Ye.setTexture2D(T,0),Me.unbindTexture()},this.resetState=function(){U=0,D=0,V=null,Me.reset(),ge.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ri}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=ot._getDrawingBufferColorSpace(e),t.unpackColorSpace=ot._getUnpackColorSpace()}};var en=globalThis.__PAINTED__===!0,Mt={walkSpeed:3.7,jumpSpeed:6.9,gravity:20,honey:{sinkShallow:.17,sinkDeep:.1,drag:7.5,tapLift:.12,tapLiftDeep:.105,tapHold:.9,popDepth:.32,popJump:.82,speed:.3},sand:{sinkShallow:.21,sinkDeep:.12,drag:6.6,tapLift:.13,tapLiftDeep:.115,tapHold:.8,popDepth:.32,popJump:.86,speed:.36},get rainbow(){return this.sand},tapGap:.22,rimHelp:1.5,burpAfter:3.5,stickRate:7,washRate:.42,washHoney:.34,washMove:.9,dryTime:16,honeyRun:1.5,honeyFilm:.42,shotGravity:12,shotUp:9.5,shotLand:7.6,aimFor:10,caveHelp:100,orbit:90,swimSpeed:2.7,floatDepth:en?1.08:1.3,duckDepth:2.05},um=[["sinkShallow",.02,.6,.01,"\u4E0B\u9677\u901F\u5EA6\uFF08\u521A\u8FDB\u53BB\uFF09"],["sinkDeep",.02,.6,.01,"\u4E0B\u9677\u901F\u5EA6\uFF08\u5F88\u6DF1\u65F6\uFF09"],["drag",3,16,.5,"\u963B\u529B\uFF08\u8D8A\u5927\u9677\u5F97\u8D8A\u6D45\uFF09"],["tapLift",.03,.5,.005,"\u8DF3\u4E00\u4E0B\u62F1\u591A\u9AD8\uFF08\u6D45\uFF09"],["tapLiftDeep",.03,.5,.005,"\u8DF3\u4E00\u4E0B\u62F1\u591A\u9AD8\uFF08\u6DF1\uFF09"],["tapHold",0,2.5,.1,"\u8DF3\u5B8C\u4E00\u4E0B\uFF0C\u6B47\u591A\u4E45\u518D\u62FD"],["popDepth",.1,.8,.02,'\u591A\u6D45\u5C31\u80FD"\u5575"\u5730\u8DF3\u51FA\u6765'],["speed",.05,.9,.05,"\u91CC\u9762\u8D70\u8DEF\u901F\u5EA6"]],ju=[["\u8702\u871C",um.map(([s,...e])=>["honey."+s,...e])],["\u6D41\u6C99",um.map(([s,...e])=>["sand."+s,...e])],["\u5176\u4ED6",[["burpAfter",1,12,.5,"\u6C89\u5230\u5E95\u51E0\u79D2\u540E\u5410\u51FA\u6765"],["honeyRun",0,5,.1,"\u8702\u871C\u5F80\u4E0B\u6D41\u7684\u901F\u5EA6"],["washRate",.1,3,.02,"\u6D17\u6389\u6C99\u5B50\u7684\u901F\u5EA6"],["washHoney",.1,3,.02,"\u6D17\u6389\u8702\u871C\u7684\u901F\u5EA6"],["jumpSpeed",4,11,.1,"\u8DF3\u591A\u9AD8"],["walkSpeed",2,7,.1,"\u8D70\u8DEF\u901F\u5EA6"]]]],Si=1.8,Ll=.26;var wi=(s,e,t)=>{let n=Math.min(1,Math.max(0,(t-s)/(e-s)));return n*n*(3-2*n)},Dl=(s,e,t,n)=>({x:s,z:e,r:t,inside(i,r){let a=i-s,o=r-e,l=Math.atan2(o,a),c=t-Math.hypot(a,o);for(let[u,h,f]of n)c+=h*Math.sin(u*l+f);return c}}),Wt=[null,"#9a6be0","#f87fb2","#fb9640","#f9d53f","#3fc3d8"],[p_,fm,m_,g_,x_,v_]=[0,1,2,3,4,5],cn=Object.assign(Dl(0,0,4.3,[[3,.32,1],[5,.16,.4]]),{kind:"honey",depth:3.2,y:-.12,sag:0}),In=Object.assign(Dl(10.9,.4,4.4,[[2,.3,.6],[5,.15,2.1]]),{kind:"sand",grain:!0,depth:3.4,y:-.1,sag:.16});In.side=(s,e)=>{let t=s-In.x,n=e-In.z;return Math.sin(Math.atan2(n,t)-2-Math.hypot(t,n)*.42)*Math.min(1,Math.hypot(t,n)/.5)};In.hue=(s,e)=>In.side(s,e)>0?fm:p_;var Gn=en?Object.assign(Dl(14.9,-9.7,3.7,[[3,.2,2.2],[4,.13,.7]]),{kind:"rainbow",grain:!0,depth:3.2,y:-.1,sag:.12,layers:[m_,g_,x_,v_,fm],floors:[.42,.8,1.17,1.54]}):null,ti=Gn?[cn,In,Gn]:[cn,In];for(let s of ti)s.level=(e,t)=>s.sag?s.y-s.sag*wi(.2,3.4,s.inside(e,t)):s.y;var Yt=Object.assign(Dl(5.4,-8.7,3.9,[[2,.26,2],[5,.14,1.7]]),{depth:2.5,y:-.14}),We={x:5.4,z:-2.4},bn=en?16.4:14.6,ha={x:5.4,z:7,yaw:Math.PI},mr=(s,e)=>{for(let t of ti)if(t.inside(s,e)>0)return t;return null},gs=(s,e)=>Gn?Math.max(In.inside(s,e),Gn.inside(s,e)):In.inside(s,e),yn=Yt.inside;function b_(s,e){let t=s-We.x,n=e-We.z,i=Math.hypot(t,n),r=i-bn-.4;if(r<=0)return 0;let a=wi(.35,.9,-n/i),o=.5+.5*Math.sin(s*.13+1.7*Math.sin(e*.09))*Math.cos(e*.11-.6),l=.5+.5*Math.sin(s*.045+2)*Math.cos(e*.05+1);return wi(0,9,r)*(.35+o*1.5)*(1-a*.85)+wi(6,34,r)*(2+6*l)*(1-a)-a*wi(4,30,r)*3.4}function y_(s,e){if(Math.hypot(s-We.x,e-We.z)<bn+.4)return 0;let n=Math.floor(s/1.5),i=Math.floor(e/1.5),r=Math.sin(n*1.7+i*.9)*.5+Math.sin(n*.6-i*1.3+2)*.5,a=Math.hypot((n+.5)*1.5-We.x,(i+.5)*1.5-We.z),o=Math.floor(Math.max(0,(a-bn)*.42+r*.9+.5));return Math.min(6,o)*.75}function Ln(s,e){let t=mr(s,e);if(t)return-t.depth*wi(0,.55,t.inside(s,e));let n=yn(s,e);return n>0?-Yt.depth*wi(0,3,n):en?b_(s,e):y_(s,e)}var Qe=en?(()=>{let r=Math.cos(.42),a=Math.sin(.42),o=(l,c,u)=>({x:-4.4+(l*r+u*a)*4.1,y:(c+.954)*4.1-.04,z:-10.6+(u*r-l*a)*4.1});return{x:-4.4,z:-10.6,turn:.42,s:4.1,floor:.954,at:o,mouth:o(-.614,.7,-.225),hatch:{...o(-.3,0,.9),y:0,r:.62},chimneys:[[-.614,.726,-.225,.11],[-.313,.841,-.051,.11],[-.432,.951,-.333,.12],[-.216,.46,-.141,.07]],walls:[[-.42,.14,.42],[.3,.19,.43],[.24,-.24,.36],[-.36,-.14,.42],[.56,.25,.26]].map(([l,c,u])=>({...o(l,0,c),r:u*4.1,h:7}))}})():null,gr=Qe?[...ti,Yt].sort((s,e)=>Math.atan2(e.x-Qe.mouth.x,e.z-Qe.mouth.z)-Math.atan2(s.x-Qe.mouth.x,s.z-Qe.mouth.z)):[],oe=en?(()=>{let s=h=>12.6+.9*Math.sin(2*h+.6)+.55*Math.sin(5*h+2)+.35*Math.sin(9*h),e=(h,f)=>s(Math.atan2(f,h))-Math.hypot(h,f),t=h=>5.1+.45*Math.sin(3*h+1)+.22*Math.sin(5*h+.4),n={y:-.07,r:5.7,inside:(h,f)=>t(Math.atan2(f,h))-Math.hypot(h,f)},i=(h,f)=>{let d=Math.min(1,Math.hypot(h,f)/s(Math.atan2(f,h)));return 10.8*Math.pow(1-d**4,.6)},r={honey:{x:-6.5,z:4.1},sand:{x:6.8,z:3.7},rainbow:{x:.9,z:-7.7}},a=[{x:-5.5,z:-6.2,r:.95,h:.7,up:9.6},{x:6.5,z:-4.5,r:.92,h:.7,up:9.4},{x:8.5,z:-5.9,r:1.25,h:1.9,up:10.2}],o=[{x:.4,y:1,z:8.4},{x:-9.5,y:1,z:-1.7},{x:-5.5,y:3.7,z:-6.2},{x:3.3,y:.95,z:2.5},{x:8.5,y:5,z:-5.9}],l=[[-10.9,-3.6,1.25],[-11,.5,1.1],[-8.9,8.3,1.2],[-3.4,10.9,.95],[3.9,10.8,1.2],[10.9,5.6,1.1],[11.4,-1.2,1.35],[5.2,-10.2,1.1],[-2.6,-10.9,1.3],[-8,-9,1]].map(([h,f,d])=>({x:h,z:f,s:d,r:.62*d,h:2})),c=[[-10.4,4,3.6],[-6.2,9.8,4.4],[7.3,9,4],[11,2.2,3.2],[10.6,-5.9,5.6],[2.6,-11.4,4.8],[-5.6,-9.7,4.2],[-9.4,-6,3.4]].map(([h,f,d])=>({x:h,z:f,h:d,r:.2})),u=(h,f)=>{let d=Math.hypot(h,f),p=n.inside(h,f),x=e(h,f),m=.05*Math.sin(h*.9+f*.4)*Math.cos(f*.8-h*.3)+.9*wi(1.5,-.4,x);p>0&&(m=m*wi(1,0,p)-.34*wi(0,1.1,p)),d<2&&(m+=.46*wi(1.95,1.25,d));for(let g in r){let b=Math.hypot(h-r[g].x,f-r[g].z)/1.7;b<1&&(m+=.62*(1-b*b)**2)}return m};return{inside:e,lake:n,ceiling:i,holes:r,caps:a,stars:o,crystals:l,shrooms:c,ground:u,wall:s,solids:[...l,...c,...a.map(h=>({x:h.x,z:h.z,r:h.r*.82,h:h.h}))],shut:(h,f,d)=>e(h,d)<1.75||f<u(h,d)+.4||f>i(h,d)-1.9||l.some(p=>f<2.4*p.s&&Math.hypot(h-p.x,d-p.z)<p.s)||a.some(p=>f<p.h+.8&&f>p.h-.7&&Math.hypot(h-p.x,d-p.z)<p.r+.3)}})():null,xr=[...en?[{x:-8.4,z:-3.2,h:3.4,s:1.15},{x:1.6,z:-14.6,h:2.8,s:1}]:[{x:-3.9,z:-7.2,h:3.4,s:1.15},{x:.2,z:-12.6,h:2.8,s:1}],en?{x:9.6,z:-14.9,h:3.2,s:1.1}:{x:14.6,z:-9.6,h:3.2,s:1.1},{x:-3.6,z:7.4,h:2.9,s:1},{x:15.4,z:7,h:3.5,s:1.2}],vo=[{x:9.6,z:-5.6,r:.42,h:.5},{x:en?17.4:16.6,z:-2.8,r:.55,h:.7},{x:10.2,z:6.4,r:.45,h:.45},{x:9.9,z:-11.2,r:.5,h:.6},{x:1.4,z:7.6,r:.38,h:.4}],bo=[{x:-5.5,z:-2.2,s:1,n:2},{x:-5.9,z:-1.1,s:.9,n:1},{x:-4.7,z:-3.5,s:.85,n:1}],Ku=[...xr.map(s=>({x:s.x,z:s.z,r:.34,h:s.h})),...vo.map(s=>({x:s.x,z:s.z,r:s.r,h:s.h})),...bo.map(s=>({x:s.x,z:s.z,r:s.s*.56,h:s.s*s.n})),...Qe?Qe.walls:[]];var xs=class{constructor(e,t,n,i,r){this.cx=e,this.cz=t,this.half=n,this.n=i,this.dx=n*2/(i-1),this.h=new Float32Array(i*i),this.v=new Float32Array(i*i),this.tmp=new Float32Array(i*i),this.busy=0,this.tick=0,this.mask=new Float32Array(i*i);for(let a=0;a<i;a++)for(let o=0;o<i;o++){let l=r(this.wx(o),this.wz(a));this.mask[a*i+o]=Math.min(1,Math.max(0,l/.45))}}wx(e){return this.cx-this.half+e*this.dx}wz(e){return this.cz-this.half+e*this.dx}sample(e,t){let n=this.n,i=(e-this.cx+this.half)/this.dx,r=(t-this.cz+this.half)/this.dx;if(!(i>=0&&r>=0&&i<n-1&&r<n-1))return 0;let a=i|0,o=r|0,l=i-a,c=r-o,u=o*n+a,h=this.h;return(h[u]*(1-l)+h[u+1]*l)*(1-c)+(h[u+n]*(1-l)+h[u+n+1]*l)*c}near(e,t,n,i){let r=this.n,a=this.dx;this.busy=20;let o=Math.max(0,Math.ceil((e-n-this.cx+this.half)/a)),l=Math.min(r-1,Math.floor((e+n-this.cx+this.half)/a)),c=Math.max(0,Math.ceil((t-n-this.cz+this.half)/a)),u=Math.min(r-1,Math.floor((t+n-this.cz+this.half)/a));for(let h=c;h<=u;h++)for(let f=o;f<=l;f++){let d=Math.hypot(this.wx(f)-e,this.wz(h)-t);d<=n&&i(h*r+f,d)}}add(e,t,n,i){this.near(e,t,n,(r,a)=>{let o=1-a*a/(n*n);this.h[r]+=i*o*o*this.mask[r]})}slump(e,t,n,i){let r=this.n,a=this.h,o=this.v,l=t*this.dx;this.tick+=e*150;let c=Math.min(8,Math.floor(this.tick));for(this.tick-=Math.floor(this.tick);c-- >0;)for(let f=1;f<r-1;f++)for(let d=1;d<r-1;d++){let p=f*r+d,x=a[p]-a[p+1];if(x>l||x<-l){let m=(x>0?x-l:x+l)*.24;a[p]-=m,a[p+1]+=m,o[p]=Math.min(1,o[p]+Math.abs(m)*6)}if(x=a[p]-a[p+r],x>l||x<-l){let m=(x>0?x-l:x+l)*.24;a[p]-=m,a[p+r]+=m,o[p]=Math.min(1,o[p]+Math.abs(m)*6)}}let u=Math.exp(-n*e),h=Math.exp(-i*e);for(let f=0;f<a.length;f++)a[f]*=this.mask[f]>0?u:.8,o[f]*=h}ooze(e,t,n){let i=t*e/(this.dx*this.dx),r=Math.max(1,Math.ceil(i/.2)),a=i/r,o=this.n;for(let u=0;u<r;u++){let h=this.h,f=this.tmp;for(let d=1;d<o-1;d++)for(let p=1;p<o-1;p++){let x=d*o+p;f[x]=h[x]+a*(h[x-1]+h[x+1]+h[x-o]+h[x+o]-4*h[x])}this.h=f,this.tmp=h}let l=Math.exp(-n*e),c=this.h;for(let u=0;u<c.length;u++)c[u]*=this.mask[u]>0?l:.8}ripple(e,t,n){let i=Math.max(1,Math.ceil(t*e/(this.dx*.6))),r=e/i,a=t*t/(this.dx*this.dx),o=this.n,l=this.h,c=this.v,u=Math.exp(-n*r);for(let h=0;h<i;h++){for(let f=1;f<o-1;f++)for(let d=1;d<o-1;d++){let p=f*o+d;c[p]=(c[p]+r*a*(l[p-1]+l[p+1]+l[p-o]+l[p+o]-4*l[p]))*u}for(let f=0;f<l.length;f++)l[f]=Math.max(-.35,Math.min(.35,l[f]+c[f]*r))*(this.mask[f]>0?1:.9)}}};var Yu=Wt.map(s=>s?[1,3,5].map(e=>parseInt(s.slice(e,e+2),16)):[224,178,110]),dm=.04,__=[{name:"torso",parent:-1,pivot:[0,.72,0],at:[0,.31,0],size:[.56,.62,.32]},{name:"head",parent:0,pivot:[0,.62,0],at:[0,.23,0],size:[.5,.46,.46]},{name:"armL",parent:0,pivot:[.385,.56,0],at:[0,-.25,0],size:[.2,.62,.24]},{name:"armR",parent:0,pivot:[-.385,.56,0],at:[0,-.25,0],size:[.2,.62,.24]},{name:"legL",parent:-1,pivot:[.14,.72,0],at:[0,-.36,0],size:[.26,.72,.28]},{name:"legR",parent:-1,pivot:[-.14,.72,0],at:[0,-.36,0],size:[.26,.72,.28]},{name:"hair",parent:1,pivot:[0,0,0],at:[0,.4,-.015],size:[.55,.18,.53]},{name:"hairBack",parent:1,pivot:[0,0,0],at:[0,.23,-.21],size:[.55,.3,.14]},{name:"tail",parent:1,pivot:[0,.38,-.29],at:[0,-.17,-.04],size:[.17,.4,.15]}],Ei=(s,e,t)=>{let n=Math.min(1,Math.max(0,(t-s)/(e-s)));return n*n*(3-2*n)},pm=s=>{let e=Ei(-.13,-.2,s[1]),t=1.06-.16*Ei(.2,-.1,s[1])+.24*e;s[0]*=t,s[2]=s[2]*t+.035*e},mm=s=>{let e=Ei(-.08,-.17,s[1]),t=.86+.3*Ei(.2,-.02,s[1])*(1-e)+.12*e;s[0]*=t,s[2]*=t},gm=s=>e=>{let t=(.27-e[1])/.54,n=.32+.8*Ei(.08,.4,t)-.8*Ei(.5,1,t);e[0]=e[0]*n+s*(.1*Math.sin(t*2.2)-.05),e[2]*=n},M_=[{name:"torso",parent:-1,pivot:[0,.42,0],at:[0,.29,0],size:[.5,.6,.38],round:.15,shape:s=>{let e=(s[1]+.3)/.6,t=1.08-.4*Ei(.05,1,e)+.1*Ei(.3,0,e);s[0]*=t,s[2]*=t}},{name:"head",parent:0,pivot:[0,.55,0],at:[0,.32,.01],size:[.7,.64,.64],round:.29,shape:s=>{let e=1-.1*Ei(0,-.32,s[1]);s[0]*=e,s[2]*=e}},{name:"armL",parent:0,pivot:[.2,.47,0],at:[.015,-.19,0],size:[.17,.46,.17],round:.084,shape:mm},{name:"armR",parent:0,pivot:[-.2,.47,0],at:[-.015,-.19,0],size:[.17,.46,.17],round:.084,shape:mm},{name:"legL",parent:-1,pivot:[.12,.5,0],at:[0,-.25,0],size:[.19,.5,.2],round:.085,shape:pm},{name:"legR",parent:-1,pivot:[-.12,.5,0],at:[0,-.25,0],size:[.19,.5,.2],round:.085,shape:pm},{name:"hair",parent:1,pivot:[0,0,0],at:[0,.41,-.035],size:[.775,.7,.74],round:.31,shape:s=>{let e=Ei(-.12,-.34,s[1]);s[0]*=1-.1*e,s[2]*=1-.06*e}},{name:"hairBack",parent:1,pivot:[0,0,0],at:[0,.2,-.16],size:[.58,.36,.38],round:.17,shape:s=>{let e=1-.25*Ei(0,-.18,s[1]);s[0]*=e}},{name:"tail",parent:1,pivot:[.33,.45,-.1],at:[.055,-.2,0],size:[.27,.54,.25],round:.115,shape:gm(1)},{name:"tailR",parent:1,pivot:[-.33,.45,-.1],at:[-.055,-.2,0],size:[.27,.54,.25],round:.115,shape:gm(-1)}],Dn=en?M_:__,XS=Dn[0].pivot[1]+Dn[2].pivot[1],vs=Object.fromEntries(Dn.map((s,e)=>[s.name,e])),vr=[{n:"px",u:2,v:1,w:0,du:-1,dv:-1,out:1},{n:"nx",u:2,v:1,w:0,du:1,dv:-1,out:-1},{n:"py",u:0,v:2,w:1,du:1,dv:1,out:1},{n:"ny",u:0,v:2,w:1,du:1,dv:-1,out:-1},{n:"pz",u:0,v:1,w:2,du:1,dv:-1,out:1},{n:"nz",u:0,v:1,w:2,du:-1,dv:-1,out:-1}];function Os(s,e,t,n){let i=[0,0,0];i[e.u]=(t-.5)*s.size[e.u]*e.du,i[e.v]=(n-.5)*s.size[e.v]*e.dv,i[e.w]=.5*s.size[e.w]*e.out;let r=s.round,a=i.map((l,c)=>{let u=s.size[c]/2-r;return Math.max(-u,Math.min(u,l))}),o=Math.hypot(i[0]-a[0],i[1]-a[1],i[2]-a[2]);for(let l=0;l<3;l++)i[l]=a[l]+(i[l]-a[l])*r/o;return s.shape(i),i}var Et=(()=>{let e=[];Dn.forEach((r,a)=>vr.forEach((o,l)=>e.push({pi:a,fi:l,nu:Math.max(3,Math.round(r.size[o.u]/dm)),nv:Math.max(3,Math.round(r.size[o.v]/dm))})));let t=0,n=0,i=0;for(let r of[...e].sort((a,o)=>o.nv-a.nv))t+r.nu>128&&(t=0,n+=i,i=0),r.x=t,r.y=n,t+=r.nu,i=Math.max(i,r.nv);return{w:128,h:Math.ceil((n+i)/4)*4,tiles:e}})(),Fl=class{constructor(e){this.rnd=e;let t=this.n=Et.tiles.reduce((i,r)=>i+r.nu*r.nv,0);this.part=new Uint8Array(t),this.pos=new Float32Array(t*3),this.slot=new Uint32Array(t),this.world=new Float32Array(t*3),this.vary=new Float32Array(t),this.wave=new Float32Array(t),this.sand=new Float32Array(t),this.wet=new Float32Array(t),this.honey=new Float32Array(t),this.runT=0,this.gather=0,this.drops=[],this.hue=new Uint8Array(t),this.tint=new Float32Array(t*4),this.deep=new Float32Array(t),this.tints=new Uint8Array(Et.w*Et.h*4),this.by=new Float32Array(Wt.length),this.pixels=new Uint8Array(Et.w*Et.h*4),this.range=Dn.map(()=>[t,0]);let n=0;for(let i of Et.tiles){let r=Dn[i.pi],a=vr[i.fi];this.range[i.pi][0]=Math.min(this.range[i.pi][0],n);for(let o=0;o<i.nv;o++)for(let l=0;l<i.nu;l++,n++){let c=[0,0,0];en?c=Os(r,a,l/(i.nu-1),o/(i.nv-1)):(c[a.u]=(l/(i.nu-1)-.5)*r.size[a.u]*a.du,c[a.v]=(o/(i.nv-1)-.5)*r.size[a.v]*a.dv,c[a.w]=.5*r.size[a.w]*a.out),this.part[n]=i.pi,this.slot[n]=((i.y+o)*Et.w+i.x+l)*4,this.pos[n*3]=c[0],this.pos[n*3+1]=c[1],this.pos[n*3+2]=c[2],this.vary[n]=e(),this.wave[n]=.035*Math.sin(c[0]*13+i.pi*2)+.03*Math.sin(c[2]*16+c[0]*5+1)}this.range[i.pi][1]=n}}colour(e,t,n){this.hue[e]=t;let i=this.tint,r=e*4,a=Yu[t];if(t)if(i[r+3]<.02)i[r]=a[0],i[r+1]=a[1],i[r+2]=a[2];else for(let o=0;o<3;o++)i[r+o]+=(a[o]-i[r+o])*n;i[r+3]+=((t?1:0)-i[r+3])*n}forget(){this.deep.fill(0)}update(e,t,n,i,r){let{n:a,part:o,pos:l,world:c,sand:u,wet:h,honey:f,vary:d}=this,p=n.pit,x=!!p&&!p.grain,m=1-Math.exp(-7*e),g=this.by.fill(0),b=1-Math.exp(-i.stickRate*e),_=1-Math.exp(-3*e),y=1-Math.exp(-1.6*e),M=(1+i.washMove*r)*e,w=i.washRate*M,v=i.washHoney*M,S=e/i.dryTime,C=0,A=0,I=0,N=0;for(let O=0;O<a;O++){u[O]>.25&&I++,f[O]>.15&&N++;let P=t[o[O]].elements,F=O*3,U=l[F],D=l[F+1],V=l[F+2],k=c[F]=P[0]*U+P[4]*D+P[8]*V+P[12],G=c[F+1]=P[1]*U+P[5]*D+P[9]*V+P[13],W=c[F+2]=P[2]*U+P[6]*D+P[10]*V+P[14];if(n.gooAt&&G<.4&&G<n.gooAt(k,W)){if(x)f[O]+=(1-f[O])*b,u[O]>.5&&(u[O]+=(.5-u[O])*y),h[O]-=h[O]*_;else{let ee=u[O]<.06,he;if(p.layers){let q=p.level(k,W)-G;q>this.deep[O]&&(this.deep[O]=q);let ie=this.deep[O]+this.wave[O],ue=0;for(;ue<p.floors.length&&ie>p.floors[ue];)ue++;he=p.layers[ue]}else he=p.hue(k,W);this.colour(O,he,ee?1:m),u[O]+=(.8+.2*Math.max(h[O],Math.min(1,f[O]*3))-u[O])*b,f[O]>.3&&(f[O]+=(.3-f[O])*y),h[O]+=(.28-h[O])*_}continue}if(n.waterAt&&G<.6){let ee=G-n.waterAt(k,W);if(ee<.14){let he=(ee<0?1:.4)*(.6+.8*d[O]),q=Math.min(u[O],w*he),ie=Math.min(f[O],v*he);u[O]-=q,C+=q,g[this.hue[O]]+=q,u[O]<.04&&this.hue[O]&&(this.hue[O]=0,this.tint[O*4+3]=0),f[O]-=ie,A+=ie,h[O]=1;continue}}h[O]>0&&(h[O]=Math.max(0,h[O]-S*(.6+.8*d[O])))}this.sandy=I/a,this.sticky=N/a;for(let O=0;O<g.length;O++)g[O]/=a;return this.took={sand:C/a,honey:A/a,by:g},this.sticky>0&&this.run(e,i,n),this.took}run(e,t,n){if(this.runT+=e,this.runT<.05)return;let i=Math.min(.1,this.runT)*t.honeyRun;this.runT=0;let{honey:r,world:a,vary:o}=this,l=0;for(let c of Et.tiles){let u=c.nu*c.nv,h=l;if(l+=u,c.fi===2||c.fi===3){if(en)for(let g=h;g<l;g++)r[g]>t.honeyFilm&&(r[g]-=(r[g]-t.honeyFilm)*Math.min(1,i*1.1));continue}let f=a[h*3+1],d=a[(h+u-c.nu)*3+1],p=f-d;if(Math.abs(p)<.08)continue;let x=p>0?c.nu:-c.nu,m=Math.min(1,Math.abs(p)/(c.nv*.034));for(let g=0;g<c.nu;g++){let b=.15+1.7*o[c.pi*97+c.fi*31+(g>>1)]**2,_=p>0?h+(c.nv-1)*c.nu+g:h+g,y=r[_]-1.12;y>0&&!(n.gooAt&&a[_*3+1]<0)&&(r[_]-=y,(this.gather+=y)>26&&(this.gather=0,this.drops.push([a[_*3],a[_*3+1],a[_*3+2]])));for(let M=1;M<c.nv;M++){let w=_-x,v=r[w]-t.honeyFilm;if(v>0){let S=Math.min(v,i*9*b*m*v*(.4+v));r[w]-=S,r[_]+=S}_=w}}}}speckle(e,t,n,i,r){let a=i==="honey"?this.honey:this.sand;for(let o=0;o<e;o++){let l=-1;for(let x=0;x<12&&l<0;x++){let m=Math.floor(this.rnd()*this.n),g=this.world[m*3+1];g>t&&g<t+(n-t)*this.rnd()&&(l=m)}if(l<0)continue;let c=.045+.06*this.rnd(),u=this.pos,h=l*3,[f,d]=this.range[this.part[l]],p=r?r[Math.floor(this.rnd()*r.length)]:0;for(let x=f;x<d;x++){let m=Math.hypot(u[x*3]-u[h],u[x*3+1]-u[h+1],u[x*3+2]-u[h+2]);if(m<c){let g=.8*(1-(m/c)**3);i!=="honey"&&g>a[x]&&this.colour(x,p,1),a[x]=Math.max(a[x],g)}}}}douse(e,t){for(let n=0;n<this.n;n++)this.world[n*3+1]<e&&(this.wet[n]=1,this.sand[n]=Math.max(0,this.sand[n]-t*this.vary[n]),this.honey[n]=Math.max(0,this.honey[n]-t*.6*this.vary[n]))}coverage(e,t){let n=0,i=0;for(let r=0;r<this.n;r++)(!e||e(r))&&(i++,(t!=="honey"&&this.sand[r]>.25||t!=="sand"&&this.honey[r]>.15)&&n++);return i?n/i:0}toPixels(){let{pixels:e,slot:t,sand:n,wet:i,honey:r,n:a,tint:o,tints:l}=this;for(let c=0;c<a;c++){let u=t[c];e[u]=n[c]*255,e[u+1]=i[c]*255,e[u+2]=Math.min(255,r[c]*170),e[u+3]=255;let h=c*4;l[u]=o[h],l[u+1]=o[h+1],l[u+2]=o[h+2],l[u+3]=o[h+3]*255}return e}},S_=new xn,w_=new ut,E_=new R,T_=new R,A_=new R(1,1,1),Nl=new Ae,xm=(s,e,t,n,i,r,a,o,l)=>(Nl.compose(E_.set(t,n,i),w_.setFromEuler(S_.set(r,a,o,"YXZ")),l||A_),e?s.multiplyMatrices(e,Nl):s.copy(Nl)),Ul=class{constructor(){this.pivots=Dn.map(()=>new Ae),this.mats=Dn.map(()=>new Ae),this.root=new Ae,this.t=0,this.phase=0,this.up=0,this.swim=0,this.air=0,this.deep=0,this.stretch=0,this.stretchV=0,this.push=0,this.stride=0,this.tail=0,this.tailV=0}kick(e){this.stretchV+=e}update(e,t){this.t+=e;let n=(v,S,C)=>v+(S-v)*(1-Math.exp(-C*e)),i=(v,S,C)=>Math.min(C,Math.max(S,v)),r=t.goo>.1,a=t.water>.5,o=this.t;this.up=n(this.up,t.spit?1:r?i((t.goo-(en?.2:.45))/(en?.25:.35),0,1):0,7),this.swim=n(this.swim,a?1:0,8),this.air=n(this.air,!t.grounded&&!r&&!a?1:0,12),this.deep=n(this.deep,i((t.goo-1)/.4,0,1),6),this.push=n(this.push,0,6),this.stride=n(this.stride,i(t.speed/3.2,0,1),12),this.phase+=e*(r?2.2+t.speed*3:a?5:t.speed*2.9);let l=Math.max(1,Math.ceil(e/.012)),c=e/l;for(let v=0;v<l;v++)this.stretchV+=(-this.stretch*190-this.stretchV*15)*c,this.stretch=i(this.stretch+this.stretchV*c,-.3,.25),this.tailV+=(-(this.tail-i(-t.vy*.12+t.speed*.13,-1.3,1.6))*90-this.tailV*9)*c,this.tail+=this.tailV*c;let u=1+this.stretch,h=1-this.stretch*.45,f=r?Math.sin(o*9)*(.02+.09*this.push+.03*this.stride):0,d=Math.sin(this.phase),p=Math.cos(this.phase),x=Math.sin(o*2.2)*.012,m=t.tilt||0,g=Math.sin(m)*.9;xm(this.root,null,t.x-Math.sin(t.yaw)*g,t.y+.9*(1-Math.cos(m)),t.z-Math.cos(t.yaw)*g,m+(r?.03:.09)*this.stride+(t.spit?Math.sin(o*9)*(m?.08:.3):0),t.yaw,f,T_.set(h,u,h));let b=this.pivots,_=(v,S,C,A)=>{let I=vs[v],N=Dn[I];xm(b[I],N.parent<0?this.root:b[N.parent],...N.pivot,S,C,A)};_("torso",x+this.swim*.12*this.stride,f*1.5,0),_("head",-.3*this.deep-this.swim*.1-x+this.air*i(-t.vy*.03,-.15,.25),Math.sin(o*.7)*.12*(1-this.stride),f*-1.2);let y=1-Math.max(this.up,this.swim),M=Math.sin(o*6.5)*.22*this.up,w=this.push*.55;for(let v of[1,-1]){let S=v*d,C=y*(S*.85*this.stride+x)-this.up*(2.85+w*.5-M*v)-this.swim*(.75+p*v*.5),A=v*((en?.2:.05)+y*this.air*1.25+this.up*(en?.66+.25*this.push:.42+.3*this.push)+this.swim*(.75+.25*d));_(v>0?"armL":"armR",C,0,A);let I=this.swim*d*v*.55+(1-this.swim)*(-S*(r?.16:.85)*(r?.4+this.stride+this.push:this.stride))+this.air*v*.35;_(v>0?"legL":"legR",I,0,v*.02)}if(_("hair",0,0,0),_("hairBack",0,0,0),en)for(let v of[1,-1])_(v>0?"tail":"tailR",i(this.tail,-.5,1.4)*.7,0,v*(.22+i(this.tail,-.4,1.5)*.55+Math.sin(this.phase*2+v)*.07*this.stride));else _("tail",.12+i(this.tail,-.5,2.2),0,Math.sin(this.phase)*.18*this.stride);Dn.forEach((v,S)=>{this.mats[S].copy(b[S]).multiply(Nl.makeTranslation(...v.at))})}};var Ti=(s,e,t)=>Math.min(t,Math.max(e,s)),zs=(s,e,t)=>s+(e-s)*t;function Bt(s){return()=>{s=s+1831565813|0;let e=Math.imul(s^s>>>15,1|s);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}var vm={pitAt:mr,poolInside:yn,ground:Ln,solids:Ku,out:(s,e)=>Math.hypot(s-We.x,e-We.z)-bn},bm=oe&&{pitAt:()=>null,poolInside:()=>-9,ground:oe.ground,solids:oe.solids,out:(s,e)=>.8-oe.inside(s,e)},Ol=class{constructor(e=7){this.place=vm,this.trip=null,this.orbit=0,oe&&(this.lake=new xs(0,0,oe.lake.r,72,oe.lake.inside),this.glow=new xs(0,0,oe.lake.r,72,oe.lake.inside)),this.rnd=Bt(e),this.goo=Object.fromEntries(ti.map(t=>[t.kind,new xs(t.x,t.z,5.2,100,t.inside)])),this.water=new xs(Yt.x,Yt.z,4.6,72,yn),this.murk=new xs(Yt.x,Yt.z,4.6,40,yn),this.dye=[0,1,2].map(()=>new xs(Yt.x,Yt.z,4.6,40,yn)),this.coat=new Fl(this.rnd),this.pose=new Ul,this.events=[],this.time=0,this.p={x:ha.x,y:0,z:ha.z,vx:0,vy:0,vz:0,yaw:ha.yaw,grounded:!0,goo:0,kind:null,water:0,spit:!1},this.lag=0,this.tapT=9,this.coyote=0,this.want=0,this.heldT=0,this.underT=0,this.bubbleT=0,this.stepD=0,this.air=0,this.stirred=0,this.happy=0,this.drip=0,this.duck=0,this.dirty=!1,this.washing=0,this.away=0,this.tracks=0,this.trackD=0,this.foot=1,this.trickle=0,this.cannon=null,this.hatchT=0,this.gooAt=Object.fromEntries(ti.map(t=>[t.kind,(n,i)=>t.level(n,i)+this.goo[t.kind].sample(n,i)])),this.waterAt=(t,n)=>Yt.y+this.water.sample(t,n),this.pose.update(1/60,this.body()),this.coat.update(0,this.pose.mats,{},Mt,0)}get below(){return this.place===bm}body(){let e=this.p;return{x:e.x,y:e.y+this.lag,z:e.z,yaw:e.yaw,speed:Math.hypot(e.vx,e.vz),vy:e.vy,goo:e.goo,water:e.water,grounded:e.grounded,spit:e.spit||!!this.cannon||!!this.trip&&this.trip.phase!=="in",tilt:this.tilt||0}}emit(e,t){this.events.push({type:e,x:this.p.x,y:this.p.y,z:this.p.z,...t})}blocked(e,t,n,i,r){let a=this.p,o=Math.hypot(n,i)||1,l=e+n/o*Ll,c=t+i/o*Ll,u=this.place.out(e,t);if(u>0)return u>this.place.out(a.x,a.z);if(Math.max(this.place.ground(e,t),this.place.ground(l,c))>a.y+r)return!0;for(let h of this.place.solids){let f=Math.hypot(e-h.x,t-h.z),d=Math.hypot(a.x-h.x,a.z-h.z);if(f<h.r+Ll&&f<d&&a.y<h.h-.02)return!0}return!1}walk(e,t,n){if(!e&&!t)return!0;let i=this.p;for(let r of[0,.5,-.5,1,-1,1.4,-1.4]){let a=Math.cos(r),o=Math.sin(r),l=r?a*.9:1,c=(e*a-t*o)*l,u=(e*o+t*a)*l;if(!this.blocked(i.x+c,i.z+u,c,u,n))return i.x+=c,i.z+=u,r===0}return!1}step(e,t){if(this.events.length=0,this.time+=e,this.hatchT=Math.max(0,this.hatchT-e),this.orbit=Math.max(0,this.orbit-e),this.cannon)return this.ride(e,t);if(this.trip&&this.trip.phase!=="in")return this.travel(e);let{pitAt:n,poolInside:i,ground:r}=this.place,a=this.p,o=n(a.x,a.z),l=i(a.x,a.z)>0,c=a.y,u=o?Mt[o.kind]:null,h=a.goo,f=a.kind,d=a.water,p=a.vy,x=a.grounded;a.goo=o&&!a.spit?Math.max(0,o.level(a.x,a.z)-a.y):0,a.kind=a.goo>0?o.kind:null,a.water=l?Math.max(0,Yt.y-a.y):0;let m=a.goo,g=a.water;this.want=t.jump?.13:Math.max(0,this.want-e),this.heldT=t.held?this.heldT+e:0,this.heldT>.5&&(this.heldT=0,this.want=.13),this.tapT+=e,this.coyote=a.grounded?.1:Math.max(0,this.coyote-e);let b=t.x||0,_=t.z||0,y=Math.hypot(b,_);y>1&&(b/=y,_/=y);let M=m>0?Mt.walkSpeed/(1+(1/u.speed-1)/.85*m):g>.2?zs(Mt.walkSpeed,Mt.swimSpeed,Ti(g/.9,0,1)):Mt.walkSpeed;if(!a.spit){let U=1-Math.exp(-(m>0?9:g>.6?4.5:a.grounded?14:5)*e);if(a.vx+=(b*M-a.vx)*U,a.vz+=(_*M-a.vz)*U,y>.05){let D=Math.atan2(b,_)-a.yaw;D=Math.atan2(Math.sin(D),Math.cos(D)),a.yaw+=D*(1-Math.exp(-(m>.4?5:12)*e))}}let w=m>0||g>0||a.grounded?.36:.12,v=a.spit?(a.x+=a.vx*e,a.z+=a.vz*e,!0):this.walk(a.vx*e,a.vz*e,w),S=m>0&&y>.3&&o.inside(a.x+b*.6,a.z+_*.6)<0;if(!v&&!m&&!g&&(a.vx*=.8,a.vz*=.8),this.want>0&&!a.spit)if(m>0&&m>u.popDepth&&!a.grounded){if(this.tapT>=Mt.tapGap){let U=Ti(m/Si,0,1),D=zs(u.tapLift,u.tapLiftDeep,U)*(S?Mt.rimHelp:1);a.vy=Math.max(a.vy,D*u.drag),this.tapT=0,this.want=0,this.underT=0,this.pose.kick(1.5),this.pose.push=1,this.goo[o.kind].add(a.x,a.z,.95,.07),this.churn(o,.8,.5),this.emit("heave",{deep:U,pit:o,kind:o.kind})}}else m>0?(a.vy=Mt.jumpSpeed*u.popJump,this.want=0,this.tapT=0,a.grounded=!1,this.coyote=0,a.y=Math.max(a.y,o.level(a.x,a.z)-.02),this.pose.kick(2.4),this.pose.push=1,this.happy=1.2,this.goo[o.kind].add(a.x,a.z,.8,.1),this.churn(o,.8,1),this.emit("pop",{depth:m,pit:o,kind:o.kind})):g>.35&&!(a.grounded&&g<.6)?this.duck<=0&&g<1.65&&(a.vy=5.1,this.want=0,this.tapT=0,this.duck=1.7,this.pose.kick(1.4),this.emit("stroke",{}),this.water.add(a.x,a.z,.8,-.1)):(a.grounded||this.coyote>0)&&(a.vy=Mt.jumpSpeed,this.want=0,this.tapT=0,a.grounded=!1,this.coyote=0,this.pose.kick(1.8),this.emit("jump",{wet:g>0}));let C=r(a.x,a.z);if(a.spit)a.vy-=Mt.gravity*e,a.vy<0&&!n(a.x,a.z)&&a.y<=C+.02&&(a.spit=!1),a.vy<0&&a.y<-.45&&(a.spit=!1);else if(m>0&&a.y>C){let U=zs(u.sinkShallow,u.sinkDeep,Ti(m/Si,0,1))*Math.min(1,this.tapT/Math.max(.01,u.tapHold))*Ti((2-m)/.12,0,1);a.vy+=(-U-a.vy)*(1-Math.exp(-u.drag*e))}else if(g>0){this.duck=g>Mt.duckDepth?0:Math.max(0,this.duck-e);let U=this.duck>0&&a.vy<.5?.45:1;a.vy+=(-Mt.gravity+Mt.gravity*Math.min(1.6,g/Mt.floatDepth)*U)*e,a.vy*=Math.exp(-2.3*e)}else a.vy-=Mt.gravity*e;a.y+=a.vy*e;let A=r(a.x,a.z);a.grounded=!1,(a.y<=A+.001||x&&a.vy<=0&&m===0&&g===0&&a.y-A<.12&&!n(a.x,a.z))&&(A>a.y+.03&&(this.lag+=a.y-A),a.y=A,a.vy<0&&(a.vy=0),a.grounded=!0,!x&&p<-3&&!h&&!d&&(this.pose.kick(p*.35),this.emit("land",{speed:-p}))),this.lag*=Math.exp(-13*e),this.air=a.grounded||m||g?0:this.air+e;let I=n(a.x,a.z),N=I&&!a.spit?Math.max(0,I.level(a.x,a.z)-a.y):0,O=i(a.x,a.z)>0?Math.max(0,Yt.y-a.y):0;if(N>0&&h===0){let U=Math.max(0,-a.vy);if(U>3){let D=Ti(U/7,0,1.4),V=this.goo[I.kind];V.add(a.x,a.z,.8,-.3*D),this.churn(I,1.3,D),V.near(a.x,a.z,1.5,(k,G)=>{V.h[k]+=.11*D*Math.exp(-(((G-1)/.25)**2))*V.mask[k]}),this.pose.kick(-1.6*D),this.splats={n:Math.round((I.kind==="honey"?11:20)*D),at:.12,kind:I.kind,y:I.y,hues:I.layers?I.layers.slice(0,3):I.hue?[I.hue(a.x,a.z)]:null}}this.emit("plunge",{speed:U,pit:I,kind:I.kind})}if(this.splats&&(this.splats.at-=e)<=0&&(this.coat.speckle(this.splats.n,this.splats.y,1.5,this.splats.kind,this.splats.hues),this.splats=null),O>0&&d===0&&a.vy<-1.5){let U=Ti(-a.vy/7,0,1.4);this.water.add(a.x,a.z,.9,-.3*U),this.coat.douse(Yt.y+.3+.9*U,.25*U),this.emit("splash",{speed:-a.vy})}O===0&&d>0&&(this.drip=2.5),N===0&&h>0&&this.emit("out",{depth:h,kind:f}),a.goo=N,a.kind=N>0?I.kind:null,a.water=O;let P=a.goo>Si;if(P){if(this.underT+=e,this.bubbleT-=e,this.bubbleT<=0){this.bubbleT=.35+this.rnd()*.45;let U=this.rnd()*6.28,D=this.rnd()*.3,V=a.x+Math.cos(U)*D,k=a.z+Math.sin(U)*D;this.goo[a.kind].add(V,k,.34,.16),this.emit("bubble",{x:V,z:k,y:I.level(V,k),pit:I,kind:a.kind})}this.underT>Mt.burpAfter&&(oe?this.descend(I):this.burp())}else this.underT=0;if(a.goo>0&&!a.spit){let U=this.goo[a.kind],D=Ti(a.vy*.07,-.24,.1)-(P?.02:.06),V=1-Math.exp(-8*e);I.grain&&this.churn(I,.62,e*(.6+5*Math.hypot(a.vx,a.vz))),U.near(a.x,a.z,1.1,(k,G)=>{let W=G<.55?1:(1-((G-.55)/.55)**2)**2,ee=G<.42?D:D+(.05-D)*Math.min(1,(G-.42)/.25);U.h[k]+=(ee-U.h[k])*W*V*U.mask[k]})}let F=Math.hypot(a.vx,a.vz);return a.water>.1&&a.water<Si+.3&&(this.stirred+=e*(F*1.6+Math.abs(a.vy)*1.5+.25),this.stirred>.35&&(this.stirred=0,this.water.add(a.x+(this.rnd()-.5)*.3,a.z+(this.rnd()-.5)*.3,.55,-.035-.02*Math.min(2,F)))),a.grounded&&F>.6&&(this.stepD+=F*e,this.stepD>1.05&&(this.stepD=0,this.emit("step",{wet:a.water>.02||!!this.trip&&oe.lake.inside(a.x,a.z)>.1,cave:!!this.trip,sandy:gs(a.x,a.z)>-1.1||i(a.x,a.z)>-.6,honey:this.coat.sticky>.03}))),a.goo>.15&&F>.15&&(this.stepD+=e,this.stepD>.55&&(this.stepD=0,this.emit("wade",{deep:Ti(a.goo/Si,0,1),pit:I,kind:a.kind}))),a.goo>0?this.tracks=18:a.water>.1&&(this.tracks=0),this.trip&&(this.tracks=0),this.tracks>0&&a.grounded&&!I&&(this.trackD+=F*e)>.42&&(this.trackD=0,this.print()),a.goo>0||this.trip?this.away=0:!I&&(this.away+=e)>.4&&this.away-e<=.4&&this.coat.forget(),this.dress(e,I,F,P),this.trip?(this.trip.phase==="in"&&this.explore(e,c,F),this.events):(Qe&&a.grounded&&!a.spit&&!this.hatchT&&Math.hypot(a.x-Qe.hatch.x,a.z-Qe.hatch.z)<Qe.hatch.r&&(this.cannon={phase:"in",t:0,x:a.x,z:a.z,target:this.lastAim||ti[0]},this.coat.forget(),a.vx=a.vz=a.vy=0,a.grounded=!1,this.emit("suck",{})),this.events)}dress(e,t,n,i){let r=this.p;(this.goo.honey.busy-=e)>0&&this.goo.honey.ooze(e,.05,.36);for(let u of ti)u.grain&&(this.goo[u.kind].busy-=e)>0&&this.goo[u.kind].slump(e,.6,.3,.11);this.water.ripple(e,2.6,.9),this.happy=Math.max(0,this.happy-e),this.drip=Math.max(0,this.drip-e),this.pose.update(e,this.body());let a=Ti((n+Math.abs(r.vy))/2.5,0,1),o=r.kind||(r.spit&&r.y<0&&t?t.kind:null),l=this.coat.update(e,this.pose.mats,{pit:o?t:null,gooAt:o?this.gooAt[o]:null,waterAt:r.water>0?this.waterAt:null},Mt,a);if(this.washing=l.sand+l.honey,this.washing>0){let u=l.by.filter((h,f)=>f&&h>this.washing*.08).length>1;l.by.forEach((h,f)=>this.cloud(h,Yu[f],f,u&&f)),this.cloud(l.honey,[214,156,58],7)}for(let[u,h,f]of this.coat.drops.splice(0))this.emit("drip",{x:u,y:h,z:f});if(this.trickle+=e*this.coat.sandy*(r.kind||r.water>.3?0:3+n*9+Math.abs(r.vy)*6),this.trickle>1){this.trickle=0;let u=Math.floor(this.rnd()*this.coat.n);this.coat.sand[u]>.4&&this.emit("trickle",{hue:this.coat.hue[u],x:this.coat.world[u*3],y:this.coat.world[u*3+1],z:this.coat.world[u*3+2]})}this.murk.ooze(e,.07,.1);for(let u of this.dye)u.ooze(e,.07,.1);for(let u=0;u<this.murk.h.length;u++)if(this.murk.h[u]>1){for(let h of this.dye)h.h[u]/=this.murk.h[u];this.murk.h[u]=1}let c=Math.max(this.coat.sandy,this.coat.sticky);c>.12&&(this.dirty=!0),this.dirty&&c<.004&&r.water<1.5&&(this.dirty=!1,this.happy=2,this.emit("clean",{})),this.mood=i||r.water>Si-.1?"shut":r.spit||r.goo>.55||this.air>.35&&r.vy<-3?"oh":this.happy>0||r.water>.4?"happy":"calm"}descend(e){this.trip||(this.trip={phase:"slip",t:0,from:e,got:oe.stars.map(()=>!1),left:oe.stars.length,open:!1,since:0,next:0},this.underT=0,this.emit("slip",{pit:e,kind:e.kind}))}travel(e){let t=this.trip,n=this.p,i=t.t;t.t+=e,n.goo=n.water=0,n.kind=null,n.grounded=!1,n.vx=n.vz=0;let r=a=>i<a&&t.t>=a;if(t.phase==="slip"){if(n.vy=-.9,n.y+=n.vy*e,r(.25)&&this.emit("veil",{on:!0}),t.t>.8){let a=oe.holes[t.from.kind];this.place=bm,n.x=a.x,n.z=a.z,n.y=oe.ceiling(a.x,a.z)-1.2,n.yaw=Math.atan2(-a.x,-a.z),this.lag=0,t.phase="fall",t.t=0,this.emit("arrive",{pit:t.from}),this.emit("veil",{on:!1})}}else if(t.phase==="fall"){n.vy+=(-4.2-n.vy)*(1-Math.exp(-2.5*e)),n.y+=n.vy*e;let a=oe.ground(n.x,n.z);n.y<=a&&(n.y=a,n.vy=0,n.grounded=!0,t.phase="in",t.t=0,this.happy=2,this.pose.kick(-1.8),this.emit("thud",{pit:t.from}))}else{let a=1-Math.exp(-6*e);if(n.x+=-n.x*a,n.z+=-n.z*a,n.vy=Math.min(9,n.vy+7*e),n.y+=n.vy*e,n.yaw+=e*Math.min(9,2+t.t*5),this.happy=1,r(1.35)&&this.emit("veil",{on:!0,light:!0}),t.t>1.9){let o=t.from;this.place=vm,n.x=o.x,n.z=o.z,n.y=o.level(o.x,o.z)-Si,this.trip=null,this.orbit=Mt.orbit,this.emit("back",{pit:o}),this.emit("veil",{on:!1}),this.burp()}}return this.dress(e,null,0,!1),this.ripples(e),t.phase!=="in"&&(this.mood=t.phase==="lift"?"happy":t.phase==="fall"?"oh":"shut"),this.events}ripples(e){this.lake.ripple(e,2.2,.8),this.glow.ooze(e,.05,.75)}explore(e,t,n){let i=this.trip,r=this.p,a=oe.lake.inside(r.x,r.z)>.05&&r.y<.02;if(i.since+=e,oe.caps.forEach((o,l)=>{r.vy<=0&&t>=o.h-.03&&r.y<=o.h+.02&&Math.hypot(r.x-o.x,r.z-o.z)<o.r&&(r.y=o.h,r.vy=o.up,r.grounded=!1,this.coyote=0,this.want=0,this.pose.kick(2.6),this.happy=1,this.emit("boing",{i:l}))}),a&&n>.3){this.glow.add(r.x,r.z,.75,e*(.6+n*.9));for(let o=0;o<this.glow.h.length;o++)this.glow.h[o]>1&&(this.glow.h[o]=1);this.stirred+=e*n,this.stirred>.45&&(this.stirred=0,this.lake.add(r.x,r.z,.5,-.045),this.emit("stir",{}))}a&&r.grounded&&t>r.y+.02&&!this.wasWet&&(this.lake.add(r.x,r.z,.9,-.16),this.glow.add(r.x,r.z,1.5,.9),this.emit("plash",{})),this.wasWet=a&&r.grounded,oe.stars.forEach((o,l)=>{!i.got[l]&&Math.hypot(r.x-o.x,r.y+.9-o.y,r.z-o.z)<1.25&&this.take(l)}),!i.open&&i.since>Mt.caveHelp&&(i.next-=e)<0&&(i.next=3,this.take(i.got.indexOf(!1))),i.open&&(i.bloom+=e)>1.6&&Math.hypot(r.x,r.z)<1.15&&r.grounded&&(i.phase="lift",i.t=0,r.vy=1,r.grounded=!1,this.emit("lift",{})),this.ripples(e)}take(e){let t=this.trip;e<0||t.got[e]||(t.got[e]=!0,t.left--,this.happy=1.6,this.emit("star",{i:e,left:t.left,sx:oe.stars[e].x,sy:oe.stars[e].y,sz:oe.stars[e].z}),t.left||(t.open=!0,t.bloom=0,this.emit("bloom",{})))}ride(e,t){let n=this.cannon,i=this.p,r=Qe,a=r.mouth,o=c=>c*c*(3-2*c);n.t+=e,i.goo=i.water=0,i.kind=null,i.grounded=!1,this.tilt=0;let l=c=>{n.phase=c,n.t=0};if(n.phase==="in"){let c=Math.min(1,n.t/.55);i.x=zs(n.x,r.hatch.x,o(Math.min(1,c*2))),i.z=zs(n.z,r.hatch.z,o(Math.min(1,c*2))),i.y=.35*Math.sin(Math.min(1,c*2.2)*Math.PI)-2.4*c*c,c===1&&(l("up"),this.emit("rumble",{}))}else if(n.phase==="up"){let c=Math.min(1,n.t/1.1);i.x=zs(r.hatch.x,a.x,o(c)),i.z=zs(r.hatch.z,a.z,o(c)),i.y=zs(-2.4,a.y-2.4,o(c)),c===1&&(l("aim"),this.want=0,this.emit("peek",{y:a.y}))}else if(n.phase==="aim"){let c=Math.min(1,n.t/.3);i.x=a.x,i.z=a.z,i.y=a.y-2.4+(2.4-.92)*(c+.35*Math.sin(c*Math.PI));{let h=gr.indexOf(n.target),f=t.aim?gr.find(d=>(d.kind||"water")===t.aim):gr[Ti(h+(t.pick||0),0,gr.length-1)];f&&f!==n.target&&(n.target=this.lastAim=f,this.emit("tick",{}))}let u=Math.atan2(n.target.x-a.x,n.target.z-a.z)-i.yaw;i.yaw+=Math.atan2(Math.sin(u),Math.cos(u))*(1-Math.exp(-9*e)),n.t>.45&&(t.jump||n.t>Mt.aimFor)&&(l("fuse"),this.emit("fuse",{y:a.y}))}else if(n.phase==="fuse"){if(i.y=a.y-.92-.75*o(Math.min(1,n.t/.4)),n.t>.5){let c=this.shot(n.target);i.x=c.x,i.y=c.y,i.z=c.z,i.vx=c.vx,i.vy=c.vy,i.vz=c.vz,n.time=c.time,l("fly"),this.pose.kick(3),this.happy=4,this.emit("boom",{x:a.x,y:a.y,z:a.z})}}else{i.vy-=Mt.shotGravity*e,i.x+=i.vx*e,i.y+=i.vy*e,i.z+=i.vz*e,i.yaw=Math.atan2(i.vx,i.vz),this.tilt=Math.min(1.35,Math.atan2(Math.hypot(i.vx,i.vz),Math.max(-2,i.vy)+2))*Math.min(1,n.t/.25)*Ti((n.time-n.t)/.45,0,1);let c=mr(i.x,i.z),u=c?c.level(i.x,i.z):yn(i.x,i.z)>0?Yt.y:Ln(i.x,i.z);i.vy<0&&i.y<u&&(i.vy=Math.max(i.vy,-Mt.shotLand),i.vx*=.25,i.vz*=.25,this.tilt=0,this.cannon=null,this.hatchT=.8,this.want=0)}return this.dress(e,null,0,!1),n.phase==="fly"?this.mood="happy":n.phase!=="aim"&&(this.mood="oh"),this.events}shot(e){let t=Qe.mouth,n=Mt.shotGravity,i=t.y-.3,r=Mt.shotUp,a=(r+Math.sqrt(r*r+2*n*(i+.1)))/n;return{x:t.x,y:i,z:t.z,vx:(e.x-t.x)/a,vy:r,vz:(e.z-t.z)/a,time:a}}churn(e,t,n){if(!e.grain)return;let i=this.goo[e.kind];i.near(this.p.x,this.p.z,t,(r,a)=>{i.v[r]=Math.min(1,i.v[r]+n*(1-a/t))})}cloud(e,t,n,i){if(e<=0)return;let r=this.p,a=n*1.2566+this.time*.5,o=i?.95:.25,l=r.x+Math.cos(a)*o,c=r.z+Math.sin(a)*o,u=o>.5?.8:1;this.murk.add(l,c,u,e*16);for(let h=0;h<3;h++)this.dye[h].add(l,c,u,e*16*t[h]/255)}cloudAt(e,t){let n=this.murk.sample(e,t);return{much:n,rgb:this.dye.map(i=>n>.001?i.sample(e,t)/n*255:0)}}print(){let e=this.coat,t=this.foot=-this.foot,[n,i]=e.range[t>0?vs.legL:vs.legR],r=n;for(let o=n;o<i;o++)e.world[o*3+1]<e.world[r*3+1]&&(r=o);this.tracks--;let a=e.sand[r]>.3?"sand":e.honey[r]>.15?"honey":null;a&&this.emit("print",{what:a,hue:e.hue[r],x:this.p.x+Math.cos(this.p.yaw)*.12*t,z:this.p.z-Math.sin(this.p.yaw)*.12*t,yaw:this.p.yaw,left:this.tracks/18})}burp(){let e=this.p,t=mr(e.x,e.z);if(!t)return;let n=null;for(let o=0;o<32;o++){let l=o/32*Math.PI*2,c=Math.sin(l),u=Math.cos(l),h=0;for(;h<12&&t.inside(e.x+c*h,e.z+u*h)>-1;)h+=.1;let f=e.x+c*h,d=e.z+u*h;yn(f,d)>-.4||ti.some(p=>p!==t&&p.inside(f,d)>-.35)||Ku.some(p=>Math.hypot(p.x-f,p.z-d)<p.r+.9)||Ln(f,d)!==0||Math.hypot(f-We.x,d-We.z)>bn-.5||(!n||h<n.d)&&(n={d:h,s:c,c:u,a:l})}if(!n)return;let i=11.5,r=Mt.gravity,a=(i+Math.sqrt(Math.max(0,i*i+2*r*e.y)))/r;e.vy=i,e.vx=n.s*n.d/a,e.vz=n.c*n.d/a,e.yaw=n.a,e.spit=!0,e.goo=0,e.kind=null,e.grounded=!1,this.underT=0,this.goo[t.kind].add(e.x,e.z,1.3,.3),this.churn(t,1.4,1),this.pose.kick(3),this.happy=2.5,this.emit("burp",{pit:t,kind:t.kind})}};var Ee=s=>new Fe(s),se=s=>{let e=Ee(s);return`vec3(${e.r.toFixed(4)},${e.g.toFixed(4)},${e.b.toFixed(4)})`},Hi={value:0},R_=(()=>{let e=new Uint8Array(262144),t=Bt(11),n=c=>{let u=Array.from({length:c*c},t);return(h,f)=>{let d=h/256*c,p=f/256*c,x=d|0,m=p|0,g=d-x,b=p-m,_=g*g*(3-2*g),y=b*b*(3-2*b),M=(w,v)=>u[v%c*c+w%c];return(M(x,m)*(1-_)+M(x+1,m)*_)*(1-y)+(M(x,m+1)*(1-_)+M(x+1,m+1)*_)*y}},i=[n(8),n(16),n(32)],r=[n(32),n(64),n(128)],a=[n(6),n(13),n(27)],o=(c,u,h)=>c[0](u,h)*.55+c[1](u,h)*.3+c[2](u,h)*.15;for(let c=0;c<256;c++)for(let u=0;u<256;u++){let h=(c*256+u)*4;e[h]=o(i,u,c)*255,e[h+1]=o(r,u,c)*255,e[h+2]=t()*255,e[h+3]=o(a,u,c)*255}let l=new vn(e,256,256);return l.wrapS=l.wrapT=Yn,l.magFilter=wt,l.minFilter=Hn,l.generateMipmaps=!0,l.anisotropy=4,l.needsUpdate=!0,l})(),Ju={value:R_},ym=.012,C_=(()=>{let e=new Uint8Array(262144),t=Bt(77);for(let i=0;i<e.length;i++)e[i]=t()*256;let n=new vn(e,256,256);return n.wrapS=n.wrapT=Yn,n.magFilter=Vt,n.minFilter=Hn,n.generateMipmaps=!0,n.anisotropy=4,n.needsUpdate=!0,n})(),P_={value:C_},I_=new R(-16,18,14.5).normalize(),Nt=s=>s.toFixed(3),L_=s=>`vec3(${Nt(s.x)}, ${Nt(s.y)}, ${Nt(s.z)})`,zl=`
uniform sampler2D uGrain; vec4 gG; vec4 gG2;
void grains(vec2 p) { gG = texture2D(uGrain, p * ${Nt(1/(256*ym))}); gG2 = texture2D(uGrain, p.yx * ${Nt(1/(256*ym*.62))} + .37); }
vec3 sandy(vec3 base) { vec3 c = base * (.85 + .20 * gG.r + .10 * gG2.r); c = mix(c, ${se("#96693a")}, smoothstep(.92, .95, gG.g) * .6); c = mix(c, ${se("#fff0cf")}, smoothstep(.90, .93, gG.b) * .5); return mix(c, ${se("#cf8d4a")}, smoothstep(.93, .95, gG2.g) * .45); }
vec3 tinted(vec3 h) { vec3 c = h * (.78 + .30 * gG.r + .16 * gG2.r); c = mix(c, h * .52, smoothstep(.92, .95, gG.g) * .6); return mix(c, mix(h, vec3(1.), .62), smoothstep(.86, .91, gG.b) * .75); }      // the same for coloured sand
float glint(vec3 w) { vec3 v = cameraPosition - w; float d = length(v); vec3 h = normalize(v / d + ${L_(I_)}), n = normalize(vec3(gG.r - .5, .42, gG2.b - .5)); return step(.80, gG2.a) * pow(max(dot(n, h), 0.), 90.) * smoothstep(13., 3., d); }`,yo={value:0},Sm={value:null},_m=5.2,Mm=`
uniform sampler2D uHoneyH; uniform float uBelow;
vec3 throughHoney(vec3 c, vec3 w) {
  if (uBelow > .5) return c;
  vec2 q = w.xz - vec2(${Nt(cn.x)}, ${Nt(cn.z)}); if (max(abs(q.x), abs(q.y)) > ${Nt(_m-.1)}) return c;
  float d = ${Nt(cn.y)} + (texture2D(uHoneyH, q / ${Nt(_m*2)} + .5).r - .502) * .8 - w.y; if (d <= 0.) return c;
  float path = d / max(.38, normalize(cameraPosition - w).y);
  vec3 glow = mix(${se("#eda21c")}, ${se("#b8690a")}, smoothstep(0., 2.4, path)) * vec3(1.02, 1.06, 1.);
  return c * .66 * exp(-path * vec3(1.5, 2.9, 9.)) + glow * (1. - exp(-path * 2.6));
}`,D_=`
uniform sampler2D uNoise; uniform float uTime;
vec3 bumpIt(vec3 n, vec3 p, float h) {
  vec3 sx = dFdx(p), sy = dFdy(p), r1 = cross(sy, n), r2 = cross(n, sx); float det = dot(sx, r1) * (gl_FrontFacing ? 1. : -1.);
  vec3 g = sign(det) * (dFdx(h) * r1 + dFdy(h) * r2); return normalize(abs(det) * n - g);
}
// The bright windows you always see reflected in something wet and thick: one ahead of the viewer for flat surfaces, one up to the left for her
float pane(vec3 r, vec3 at, vec2 size) { vec3 x = normalize(cross(vec3(0., 1., 0.), at)), y = cross(at, x); if (dot(r, at) < 0.) return 0.; vec2 q = abs(vec2(dot(r, x), dot(r, y))) / size; float d = pow(pow(q.x, 4.) + pow(q.y, 4.), .25); return smoothstep(1., .72, d); }
float gloss(vec3 n, vec3 v) { vec3 r = reflect(-v, n); return pane(r, normalize(vec3(-.30, .60, -.74)), vec2(.34, .13)) + .55 * pane(r, normalize(vec3(.46, .50, -.74)), vec2(.10, .12)) + pane(r, normalize(vec3(-.50, .72, .48)), vec2(.30, .22)); }`;function tn(s,{uniforms:e={},vPars:t="",vMain:n="",fPars:i="",color:r="",rough:a="",bump:o="",end:l="",key:c}){return s.onBeforeCompile=u=>{Object.assign(u.uniforms,{uNoise:Ju,uTime:Hi,uGrain:P_,uHoneyH:Sm,uBelow:yo},e),u.vertexShader=u.vertexShader.replace("#include <common>",`#include <common>
`+t).replace("#include <begin_vertex>",`#include <begin_vertex>
`+n),u.fragmentShader=u.fragmentShader.replace("#include <common>",`#include <common>
`+D_+i).replace("#include <color_fragment>",`#include <color_fragment>
`+r).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
`+a).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
`+o).replace("#include <opaque_fragment>",l+`
#include <opaque_fragment>`)},s.customProgramCacheKey=()=>c,s}var ua=class{constructor(e,t){this.sim=t;let n=this.renderer=new Rl({canvas:e,antialias:!0,powerPreference:"high-performance"});n.shadowMap.enabled=!0,n.shadowMap.type=cr,n.toneMapping=so,n.toneMappingExposure=1.08,this.scale=Math.min(2,window.devicePixelRatio||1);let i=this.scene=new Li;i.fog=new ts(13625070,30,66),this.camera=new sn(50,1,.1,140),this.sky(),this.lights(),this.ground(),this.hills(),this.plants(),this.mirror(),this.honey(),this.quicksand(),this.water(),this.girl(),this.bits(),this.goop(),this.bees(),this.resize()}resize(e=window.innerWidth,t=window.innerHeight){this.renderer.setPixelRatio(this.scale),this.renderer.setSize(e,t,!1),this.camera.aspect=e/t,this.camera.fov=e<t?64:50,this.camera.updateProjectionMatrix()}sky(){let e=new wn({side:hn,depthWrite:!1,fog:!1,vertexShader:"varying vec3 d; void main(){ d = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",fragmentShader:`varying vec3 d; void main(){ vec3 n = normalize(d); float y = n.y; vec3 c = mix(${se("#dcecea")}, ${se("#7fc0e6")}, smoothstep(-.02, .28, y)); c = mix(c, ${se("#3f8fd0")}, smoothstep(.22, .85, y));
        float s = max(0., dot(n, normalize(vec3(-.55, .62, .5)))); c += vec3(1., .82, .55) * (pow(s, 6.) * .12 + pow(s, 420.) * 3.); gl_FragColor = vec4(c, 1.);
#include <colorspace_fragment>
}`}),t=new qe(new Kt(100,24,16),e);t.renderOrder=-1,this.scene.add(t),this.dome=t;let n=new Li;n.add(new qe(new Kt(40,24,16),e));let i=new qe(new ai(40,24),new jt({color:10135658}));i.rotation.x=-Math.PI/2,i.position.y=-3,n.add(i);let r=new ms(this.renderer);this.scene.environment=r.fromScene(n,.02).texture,this.scene.environmentIntensity=.55,r.dispose();let a=new Rt(new kn(1,1,1),new jt({color:16777215,transparent:!0,opacity:.82,fog:!1}),26),o=Bt(5),l=new Ae;for(let c=0;c<26;c++){let u=c%9,h=u/9*6.28+.3;l.makeScale(6+o()*7,1.1,4+o()*5),l.setPosition(We.x+Math.cos(h)*58+o()*9,24+u%3*4+(o()<.4?1:0),Math.sin(h)*58+o()*9),a.setMatrixAt(c,l)}this.clouds=a,a.frustumCulled=!1,this.scene.add(a)}lights(){let e=this.sun=new us(16771524,3.1);e.position.set(We.x-17.6,19.8,We.z+15.95),e.target.position.set(We.x,0,We.z),e.castShadow=!0,e.shadow.mapSize.set(2048,2048);let t=e.shadow.camera;t.left=t.bottom=-bn-2.4,t.right=t.top=bn+2.4,t.near=4,t.far=58,e.shadow.bias=-6e-4,e.shadow.normalBias=.035,e.shadow.radius=3,this.scene.add(e,e.target,new ar(13625599,9149013,.55))}get lawn(){return`vec2 px = floor(vW.xz * 8.) / 8.; vec4 nA = texture2D(uNoise, px * .11), nB = texture2D(uNoise, vW.xz * .9), nC = texture2D(uNoise, px * .43 + .3);
        vec3 grass = mix(${se("#5f9c3c")}, ${se("#86bf4e")}, smoothstep(.3, .7, nA.r)); grass *= .86 + .3 * nC.g; grass = mix(grass, ${se("#a9c65a")}, step(.72, nC.b) * .25);`}height(e,t){return 0}get groundMore(){return["","",""]}ground(){let e=d=>{let p=.1;for(let x=0;x<6;x++)p-=(p*p*(3-2*p)+d.y/d.depth)/(6*p-6*p*p);return p*.55},t=this.fineness||236,n=bn+2.8,i=n*2/t,r=[],a=[],o=[],l=[],c=[];for(let d=0;d<=t;d++)for(let p=0;p<=t;p++){let x=We.x-n+p*i,m=We.z-n+d*i;for(let y of ti){let M=y.inside(x,m)-e(y);if(Math.abs(M)<i*.74){let w=Math.hypot(x-y.x,m-y.z),v=(w+M)/w;x=y.x+(x-y.x)*v,m=y.z+(m-y.z)*v}}let g=cn.inside(x,m),b=gs(x,m),_=yn(x,m);r.push(x,g>0||b>0||_>0?Ln(x,m):this.height(x,m),m),a.push(g),o.push(b),l.push(_)}for(let d=0;d<t;d++)for(let p=0;p<t;p++){let x=d*(t+1)+p,m=x+t+1;c.push(x,m,x+1,m,m+1,x+1)}let u=new rt;for(let[d,p,x]of[["position",r,3],["aHoney",a,1],["aSand",o,1],["aPool",l,1]])u.setAttribute(d,new Re(p,x));u.setIndex(c),u.computeVertexNormals();let h=this.groundMat=tn(new zt({roughness:.95}),{key:"ground",vPars:"attribute float aHoney; attribute float aSand; attribute float aPool; varying vec3 vIn; varying vec3 vW;"+this.groundMore[0],vMain:"vIn = vec3(aHoney, aSand, aPool); vW = (modelMatrix * vec4(position, 1.)).xyz;"+this.groundMore[1],fPars:this.groundMore[2]+"varying vec3 vIn; varying vec3 vW; float gSand; float gWax; float gSyrup; float gHex;"+zl+Mm+`
        float hex(vec2 p) { vec2 s = vec2(1., 1.7320508), a = mod(p, s) - s * .5, b = mod(p - s * .5, s) - s * .5, g = abs(dot(a, a) < dot(b, b) ? a : b); return .5 - max(dot(g, s * .5), g.x); }`,color:`
        ${this.lawn}
        float edge = (nA.a - .5) * .9 + (nC.b - .5) * .3;
        // dry sand round the quicksand and the water
        gSand = max(smoothstep(-1.55, -1.1, vIn.y + edge * 1.3), smoothstep(-.8, -.5, vIn.z + edge)); grains(vW.xz);
        vec3 dry = sandy(mix(${se("#efcf92")}, ${se("#f8e2b2")}, nB.r)) * (.92 + .12 * nA.g); vec3 c = mix(grass, dry, gSand); c *= 1. - .3 * smoothstep(-.1, .1, vIn.y);
        // honeycomb round the honey: wax walls, some cells still full
        gWax = smoothstep(-1.02, -.98, vIn.x + (nC.b - .5) * .34); gHex = hex(vW.xz * 3.1); vec2 cell = floor(vW.xz * 1.55 + .5); float full = step(.5, texture2D(uNoise, cell * .137 + .05).b);
        float wall = smoothstep(.10, .05, gHex); vec3 wax = mix(mix(${se("#e2a93c")}, ${se("#c07a10")}, full), ${se("#f3cd72")}, wall) * (.9 + .2 * nB.g); c = mix(c, wax, gWax);
        // honey that has slopped over the edge
        gSyrup = smoothstep(-.02, .05, vIn.x + .10 + (texture2D(uNoise, vW.xz * .23).r - .5) * 1.1) * step(0., vIn.x + 1.); c = mix(c, ${se("#d17c0c")}, gSyrup * .88); gSyrup = max(gSyrup, gWax * full * (1. - wall) * .8);
        if (vIn.z > -.15) { float dep = clamp(-(vW.y + ${Nt(-Yt.y)}) / 2.2, 0., 1.); vec2 q = vW.xz * .16;
          float ca = texture2D(uNoise, q + uTime * vec2(.011, .006)).r - texture2D(uNoise, q * 1.17 - uTime * vec2(.008, .012) + .4).r; ca = pow(1. - clamp(abs(ca) * 5.5, 0., 1.), 4.);
          c = mix(c, c * vec3(.62, .93, .98), smoothstep(0., .5, dep)) + ca * .4 * smoothstep(.02, .2, dep) * vec3(.8, 1., .95); }
        diffuseColor.rgb = c;`,rough:"roughnessFactor = mix(roughnessFactor, .12, gSyrup);",bump:"normal = bumpIt(normal, -vViewPosition, (gG.r * .0035 * gSand + smoothstep(.02, .12, gHex) * -.018 * gWax * (1. - gSyrup)) * smoothstep(16., 4., length(vViewPosition)));",end:"outgoingLight += glint(vW) * gSand * (1. - gWax) * 2.5; outgoingLight = throughHoney(outgoingLight, vW);"}),f=this.groundMesh=new qe(u,h);f.receiveShadow=!0,this.scene.add(f)}blockMat(e,t,n){return tn(new zt({roughness:.95}),{key:e,vPars:"varying vec3 vW; varying vec3 vN; varying float vTop;",vMain:`vec4 wp = vec4(position, 1.);
#ifdef USE_INSTANCING
wp = instanceMatrix * wp;
vTop = (.5 - position.y) * length(instanceMatrix[1].xyz);
#endif
vW = (modelMatrix * wp).xyz; vN = normal;`,fPars:"varying vec3 vW; varying vec3 vN; varying float vTop;",color:`vec3 sP = floor(vW * 8. + .01) / 8.; vec4 nA = texture2D(uNoise, vec2(sP.x + sP.y * .7, sP.z + sP.y * 1.3) * .43 + .3), nL = texture2D(uNoise, sP.xz * .11);
        ${t?`vec3 grass = mix(${se("#5f9c3c")}, ${se("#86bf4e")}, smoothstep(.3, .7, nL.r)) * (.86 + .3 * nA.g), dirt = mix(${se("#8a6040")}, ${se("#a97a50")}, nA.g); diffuseColor.rgb = mix(dirt, grass, step(vTop, .12 + .22 * nA.b));`:n?`vec3 an = abs(vN); vec2 hp = (an.y > .5 ? vW.xz : an.x > .5 ? vW.zy : vW.xy) * 3.4; vec2 hs = vec2(1., 1.7320508), ha = mod(hp, hs) - hs * .5, hb = mod(hp - hs * .5, hs) - hs * .5, hg = abs(dot(ha, ha) < dot(hb, hb) ? ha : hb); float he = .5 - max(dot(hg, hs * .5), hg.x); diffuseColor.rgb = mix(${se("#c67a12")}, ${se("#f5cf74")}, smoothstep(.13, .07, he)) * (.86 + .24 * nA.g);`:"diffuseColor.rgb *= .78 + .4 * nA.g + .1 * nA.b;"}`})}hills(){let e=[];for(let r=-23;r<20;r++)for(let a=-18;a<26;a++){let o=(a+.5)*1.5,l=(r+.5)*1.5,c=Math.hypot(o-We.x,l-We.z);if(c<bn-.8||c>30)continue;let u=Ln(o,l);(u>0||c>16)&&e.push([o,l,Math.max(.02,u)])}let n=new Rt(new kn(1,1,1),this.blockMat("hill",!0),e.length),i=new Ae;e.forEach(([r,a,o],l)=>{i.makeScale(1.5,o+1,1.5),i.setPosition(r,(o-1)/2,a),n.setMatrixAt(l,i)}),n.receiveShadow=!0,n.castShadow=!0,this.scene.add(n)}plants(){let e=[],t=Bt(21),n=(c,u,h,f,d,p,x,m=0)=>e.push([c,u,h,f,d,p,Ee(x),m]);for(let c of xr){n(c.x,c.h/2,c.z,.46*c.s,c.h,.46*c.s,"#7a5436");let u=["#4f8f3a","#5da045","#6cb04e"],h=(f,d,p,x,m)=>n(c.x+f*c.s,c.h+d*c.s,c.z+p*c.s,x*c.s,x*.8*c.s,x*c.s,u[m%3]);h(0,.1,0,1.9,0),h(.55,.5,.4,1.2,1),h(-.6,.35,-.3,1.25,2),h(.1,.95,-.1,1.25,2),h(-.3,-.05,.65,1,1),h(.5,.05,-.6,1.05,2)}for(let c of vo)n(c.x,c.h*.42,c.z,c.r*1.7,c.h,c.r*1.5,"#9a9a94",t()),n(c.x+c.r*.5,c.h*.25,c.z+c.r*.4,c.r,c.h*.6,c.r,"#aaa9a0",t());let i=(c,u,h)=>{let f=new Rt(new kn(1,1,1),u,c.length),d=new Ae,p=new ut,x=new R(0,1,0);c.forEach(([m,g,b,_,y,M,w,v],S)=>{d.compose(new R(m,g,b),p.setFromAxisAngle(x,v),new R(_,y,M)),f.setMatrixAt(S,d),f.setColorAt(S,w)}),f.castShadow=h,f.receiveShadow=!0,this.scene.add(f)};i(e,this.blockMat("block",!1),!0);let r=[];for(let c of bo)for(let u=0;u<c.n;u++)r.push([c.x+(u?.12:0),c.s*(u+.5),c.z-(u?.08:0),c.s,c.s,c.s,Ee("#ffffff"),(c.x*7+u)%.7]);let a=this.blockMat("comb",!1,!0);a.roughness=.5,i(r,a,!0);let o=[],l=0;for(;o.length<520&&l++<4e3;){let c=t()*6.28,u=Math.sqrt(t())*(bn+.2),h=We.x+Math.cos(c)*u,f=We.z+Math.sin(c)*u;if(!(cn.inside(h,f)>-1.35||In.inside(h,f)>-2||yn(h,f)>-1.1))if(t()<.13){let d=["#fff3d6","#ffd257","#f28ba8","#b99cf0"][t()*4|0];o.push([h,.13,f,.035,.26,.035,Ee("#5a9440"),0],[h,.29,f,.13,.08,.13,Ee(d),t()])}else for(let d=0;d<3;d++){let p=.1+t()*.17;o.push([h+(t()-.5)*.22,p/2,f+(t()-.5)*.22,.045,p,.045,Ee(["#6aa843","#7dbb50","#93cb5e"][d]),t()])}}i(o,new zt({roughness:1}),!1)}mirror(){let e=new ms(this.renderer);this.shine=e.fromScene(this.scene,0,.1,120,{size:256,position:new R(We.x,1.6,We.z)}).texture,e.dispose()}sheet(e,t,n,i,r){let a=e.n,o=new Float32Array(a*a*3),l=new Float32Array(a*a*3),c=new Float32Array(a*a),u=new Float32Array(a*a),h=[];for(let x=0;x<a;x++)for(let m=0;m<a;m++){let g=x*a+m,b=e.wx(m),_=e.wz(x);o[g*3]=b,o[g*3+1]=u[g]=t(b,_),o[g*3+2]=_,l[g*3+1]=1,c[g]=n(b,_)}for(let x=0;x<a-1;x++)for(let m=0;m<a-1;m++){let g=x*a+m,b=g+a;Math.max(c[g],c[g+1],c[b],c[b+1])>-.25&&h.push(g,b,g+1,b,b+1,g+1)}let f=new rt,d=(x,m)=>new Ut(x,m).setUsage(Us);f.setAttribute("position",d(o,3)),f.setAttribute("normal",d(l,3)),f.setAttribute("aIn",new Ut(c,1)),r&&(f.setAttribute("aChurn",d(e.v,1)),f.setAttribute("aBase",new Ut(u,1))),f.setIndex(h);let p=new qe(f,i);return p.frustumCulled=!1,this.scene.add(p),p.userData.follow=()=>{let x=e.h,m=1/(2*e.dx);for(let g=0;g<x.length;g++)o[g*3+1]=u[g]+x[g];for(let g=1;g<a-1;g++)for(let b=1;b<a-1;b++){let _=g*a+b,y=(o[_*3-2]-o[_*3+4])*m,M=(o[(_-a)*3+1]-o[(_+a)*3+1])*m,w=1/Math.sqrt(1+y*y+M*M);l[_*3]=y*w,l[_*3+1]=w,l[_*3+2]=M*w}for(let g of r?["position","normal","aChurn"]:["position","normal"])f.attributes[g].needsUpdate=!0},p.userData.follow(),p}get glassy(){return"float shineA = clamp(max(max(totalSpecular.r, totalSpecular.g), totalSpecular.b), 0., 1.), bodyA = diffuseColor.a; diffuseColor.a = bodyA + (1. - bodyA) * shineA; outgoingLight = (totalDiffuse * bodyA + totalSpecular) / max(.001, diffuseColor.a);"}honey(){this.uMe={value:new R(0,0,0)};let e=this.sim.goo.honey;this.honeyPx=new Uint8Array(e.n*e.n*4).fill(128);let t=Sm.value=this.honeyTex=new vn(this.honeyPx,e.n,e.n);t.magFilter=t.minFilter=wt,t.needsUpdate=!0;let n=tn(new zt({roughness:.05,transparent:!0,depthWrite:!1,envMap:this.shine,envMapIntensity:1.5}),{key:"honey",uniforms:{uMe:this.uMe},vPars:"attribute float aIn; varying float vIn; varying vec3 vW; varying vec3 vNormal2;",vMain:"vIn = min(1., aIn); vW = position; vNormal2 = normal;",fPars:`uniform vec3 uMe; varying float vIn; varying vec3 vW; varying vec3 vNormal2;
        // little air bubbles hanging in it, some way under the surface: a dark rim and a bright spot
        vec2 air(vec2 p, float size) { vec2 c = floor(p), f = fract(p); vec4 r = texture2D(uNoise, c * .0371 + .013); vec2 o = .3 + .4 * vec2(fract(r.r * 37.), fract(r.g * 53.)); float s = size * (.35 + .65 * fract(r.a * 91.)), d = length(f - o) / s; float on = step(.52, fract(r.b * 17.31 + c.x * .37 + c.y * .71)); return on * vec2(smoothstep(1., .82, d) * smoothstep(.55, .95, d), smoothstep(.42, .1, length(f - o + s * vec2(.32, -.3)) / s)); }`,color:`
        vec3 V = normalize(cameraPosition - vW); vec2 lean = -V.xz / max(.3, V.y), p = vW.xz - vec2(${Nt(cn.x)}, ${Nt(cn.z)});
        vec2 slow = vec2(-p.y, p.x) * .004 * uTime * .12; vec4 st = texture2D(uNoise, vW.xz * vec2(.085, .055) + slow * .1 + lean * .02), st2 = texture2D(uNoise, vW.xz * .16 + st.rg * .22 + lean * .05);
        vec3 c = mix(${se("#dc9110")}, ${se("#ffcb45")}, smoothstep(.35, .68, st2.r)); float a = mix(.16, .44, smoothstep(.3, .7, st.a));
        vec2 b1 = air((vW.xz + lean * .16 + uTime * .006) * 2.3, .20), b2 = air((vW.xz + lean * .42 - uTime * .004) * 1.5 + 7., .13); vec2 b = b1 * smoothstep(.45, .6, st.b * .0 + st2.a) + b2 * .7;
        c = mix(c, ${se("#8f4a06")}, b.x * .55); c += vec3(1., .85, .5) * b.y * 1.3; a = clamp(a + b.x * .35 + b.y * .6, 0., 1.);
        a = mix(a, .72, smoothstep(.5, .0, vIn)); float q = distance(vW.xz, uMe.xy); c *= mix(1., mix(.55, 1., smoothstep(.2, .7, q)), uMe.z);
        diffuseColor = vec4(c, a);`,bump:"normal = bumpIt(normal, -vViewPosition, (texture2D(uNoise, vW.xz * .045 + uTime * vec2(.0016, .0011)).r + texture2D(uNoise, vW.xz * .11 - uTime * vec2(.0012, .002)).a * .35) * .16);",end:"totalSpecular = mix(totalSpecular * vec3(1., .80, .42), totalSpecular, smoothstep(.5, 1.6, max(totalSpecular.r, totalSpecular.g))) + vec3(1., .90, .66) * gloss(normal, normalize(vViewPosition)) * mix(.05, .75, smoothstep(.0012, .02, 1. - normalize(vNormal2).y)) * (.6 + .4 * vIn);"+this.glassy});this.honeyMesh=this.sheet(e,cn.level,cn.inside,n),this.honeyMesh.receiveShadow=!0,this.honeyMesh.renderOrder=2}quicksand(){this.uMe2={value:new R(0,0,0)},this.sandMesh=this.sandPool(In,"quicksand",`c = sandy(mix(${se("#dfa95c")}, ${se("#f1c983")}, n2.r * .6 + n1.a * .4));
        float side = sin(atan(p.y, p.x) - 2. - rr * .42) * min(1., rr / .5), pu = smoothstep(-.07, .07, side + (n2.g - .5) * .20 + (gG.r - .5) * .16); c = mix(c, tinted(${se(Wt[1])} * (.86 + .28 * n2.r)), pu);`)}sandPool(e,t,n){let i=tn(new zt({roughness:.96}),{key:t,uniforms:{uMe:this.uMe2},vPars:"attribute float aIn; attribute float aChurn; attribute float aBase; varying float vIn; varying float vCh; varying float vDent; varying vec3 vW;",vMain:"vIn = aIn; vCh = aChurn; vDent = aBase - position.y; vW = position;",fPars:"uniform vec3 uMe; varying float vIn; varying float vCh; varying float vDent; varying vec3 vW; float gB;"+zl,color:`
        vec2 p = vW.xz - vec2(${Nt(e.x)}, ${Nt(e.z)}); float rr = length(p); grains(vW.xz); vec4 n1 = texture2D(uNoise, vW.xz * .13), n2 = texture2D(uNoise, vW.xz * .41);
        // ripples like the wind makes, wound into a slow whirl that creeps to the middle; wiped out where the sand has been dug about in
        float ph = rr * 15. + atan(p.y, p.x) * 3. + (n1.r - .5) * 15. + (n2.r - .5) * 3.5 + uTime * .32, s = fract(ph / 6.28318), rip = smoothstep(0., .72, s) * (1. - smoothstep(.74, 1., s));
        float churn = smoothstep(.05, .55, vCh + (n2.g - .5) * .25), amp = (1. - churn) * smoothstep(.12, .75, vIn) * smoothstep(.25, 1.1, rr) * (.55 + .7 * n1.a);
        float lumps = texture2D(uNoise, vW.xz * 1.1).g * .6 + texture2D(uNoise, vW.xz * 2.7).g * .4;
        gB = rip * .034 * amp + lumps * churn * .075 + gG.r * .0045 + gG2.r * .002;
        vec3 c; ${n} c *= mix(1., .80 + .28 * rip, amp); c *= mix(1., .80 + .22 * lumps, churn);
        c *= mix(.80, 1., smoothstep(0., .5, vIn)); float q = distance(vW.xz, uMe.xy); c *= mix(1., mix(.5, 1., smoothstep(.22, .62, q)), uMe.z); diffuseColor.rgb = c;`,bump:"normal = bumpIt(normal, -vViewPosition, gB * smoothstep(26., 5., length(vViewPosition)));",end:"outgoingLight += glint(vW) * 3.2;"}),r=this.sheet(this.sim.goo[e.kind],e.level,e.inside,i,!0);return r.receiveShadow=!0,r}water(){let e=this.sim.murk;this.murkPx=new Uint8Array(e.n*e.n*4);let t=this.murkTex=new vn(this.murkPx,e.n,e.n);t.magFilter=t.minFilter=wt;let n=tn(new zt({roughness:.07,transparent:!0,depthWrite:!1,envMap:this.shine,envMapIntensity:1.3}),{key:"water",end:this.glassy,uniforms:{uMurk:{value:t}},vPars:"attribute float aIn; varying float vIn; varying vec3 vW;",vMain:"vIn = aIn; vW = position;",fPars:"uniform sampler2D uMurk; varying float vIn; varying vec3 vW; float gFoam; float gMurk;",color:`
        vec4 mk = texture2D(uMurk, (vW.xz - vec2(${(e.cx-e.half).toFixed(3)}, ${(e.cz-e.half).toFixed(3)})) / ${(e.half*2).toFixed(3)}); gMurk = mk.a; vec3 stain = pow(mk.rgb, vec3(2.2)); stain = max(vec3(0.), mix(vec3(dot(stain, vec3(.3, .6, .1))), stain, 1.35)) * .95 + .02;      // colours thin out in water; this keeps them clear
        vec4 n1 = texture2D(uNoise, vW.xz * .23 + uTime * vec2(.012, .007)), n2 = texture2D(uNoise, vW.xz * .31 - uTime * vec2(.009, .013));
        float murk = smoothstep(.02, .75, gMurk * (.75 + .6 * n1.r)); vec3 clear = mix(${se("#7fdcd6")}, ${se("#2aa6b8")}, smoothstep(0., 2.6, vIn));
        gFoam = smoothstep(.55, .8, n2.g + .55 * smoothstep(.38, .04, vIn) - .12) * smoothstep(.5, .1, vIn);
        float facing = clamp(dot(normalize(vNormal), normalize(vViewPosition)), 0., 1.);
        diffuseColor.rgb = mix(mix(clear, stain, murk), vec3(1.), gFoam * .8);
        diffuseColor.a = clamp(mix(.3 + .22 * smoothstep(0., 2.5, vIn), .86, murk) + .5 * pow(1. - facing, 3.) + gFoam * .5, 0., 1.);`,rough:"roughnessFactor = mix(roughnessFactor, .6, gFoam);",bump:"vec4 b1 = texture2D(uNoise, vW.xz * .19 + uTime * vec2(.021, .013)), b2 = texture2D(uNoise, vW.xz * .33 - uTime * vec2(.017, .024)); normal = bumpIt(normal, -vViewPosition, (b1.r + b2.r * .6 + b1.g * .1) * .11);"});this.waterMesh=this.sheet(this.sim.water,()=>Yt.y,yn,n),this.waterMesh.renderOrder=2}get glow(){return""}get herLight(){return{}}get cut(){return["","","",""]}skin(){let e=Et.w,t=Et.h,n=this.skinPx=new Uint8Array(e*t*4),i=Bt(3),r={skin:[246,200,164],shirt:[38,166,160],stripe:[250,243,226],pants:[78,84,176],shoe:[248,238,232],sole:[232,104,120],hair:[92,52,34],tie:[240,98,112]};this.dot=(o,l,c,u=0,h=255)=>{let f=(l*e+o)*4,d=1+(i()-.5)*u;for(let p=0;p<3;p++)n[f+p]=Math.min(255,c[p]*d);n[f+3]=h};for(let o of Et.tiles)for(let l=0;l<o.nv;l++)for(let c=0;c<o.nu;c++){let u=Dn[o.pi].name,h=o.fi!==2&&o.fi!==3,f=h?(l+.5)/o.nv:o.fi===2?0:1,d=r.skin,p=.035;u==="torso"?d=h&&(l===5||l===6)?r.stripe:r.shirt:u.startsWith("arm")?d=f<.36?r.shirt:f<.42?r.stripe:r.skin:u.startsWith("leg")?d=f>.95?r.sole:f>.8?r.shoe:r.pants:u.startsWith("hair")?(d=r.hair,p=.22):u==="tail"&&(d=f<.16?r.tie:r.hair,p=.18),this.dot(o.x+c,o.y+l,d,p)}this.faceTile=Et.tiles.find(o=>o.pi===vs.head&&o.fi===4),this.face("calm");let a=this.skinTex=new vn(n,e,t);return a.colorSpace=kt,a.magFilter=a.minFilter=Vt,a.needsUpdate=!0,a}girl(){let e=Et.w,t=Et.h,n=this.skin(),i=this.coatTex=new vn(this.sim.coat.pixels,e,t);i.magFilter=i.minFilter=wt,i.needsUpdate=!0;let r=this.tintTex=new vn(this.sim.coat.tints,e,t);r.magFilter=r.minFilter=wt,r.needsUpdate=!0;let a=tn(new zt({map:n,roughness:.72,envMap:this.shine,envMapIntensity:.6}),{key:"girl",uniforms:{uCoat:{value:i},uTints:{value:r},...this.herLight},vPars:this.cut[0]+"uniform sampler2D uCoat; uniform sampler2D uNoise; attribute vec2 aCoat; varying vec2 vCoat; varying vec3 vW;",vMain:`${this.cut[1]}vCoat = aCoat; { vec4 s = texture2D(uCoat, aCoat); vec2 q = position.xy + position.zx * vec2(.83, .61); transformed += objectNormal * (smoothstep(.15, .85, s.r) * (.006 + .034 * smoothstep(.25, .8, texture2D(uNoise, q * .9).r)) + s.b * .034);      /* by place on her, not by place on the map: two sides that meet must swell alike */ } vW = (modelMatrix * vec4(transformed, 1.)).xyz;`,fPars:this.cut[2]+"uniform sampler2D uCoat; uniform sampler2D uTints; varying vec2 vCoat; varying vec3 vW; float gCov; float gWetS; float gGr; float gHon; float gH;"+zl+Mm,color:`${this.cut[3]}
        vec2 nu = vCoat * vec2(${Nt(e*.04)}, ${Nt(t*.04)}); vec4 m = texture2D(uCoat, vCoat), g1 = texture2D(uNoise, nu * .62), g3 = texture2D(uNoise, nu * 1.7); grains(nu * 1.7 + .5);
        float open = step(.5, diffuseColor.a); diffuseColor.a = 1.; gWetS = m.g;                // open eyes stay clear
        gCov = smoothstep(-.03, .05, m.r - .2 - (g1.g - .5) * .55 - (gG.b - .5) * .30) * smoothstep(.04, .16, m.r) * open; gGr = gG.r * .6 + gG2.r * .4;
        vec3 sandC = sandy(mix(${se("#e9b368")}, ${se("#f7d796")}, g1.r)) * (.82 + .32 * g3.g);
        vec4 ti = texture2D(uTints, vCoat + (gG.rg - .5) * vec2(${(1.5/e).toFixed(5)}, ${(1.5/t).toFixed(5)})); if (ti.a > .01) sandC = mix(sandC, tinted(pow(ti.rgb, vec3(2.2))) * (.88 + .24 * g3.g), ti.a);      // single grains stray over the edge between two colours sandC = mix(sandC, sandC * vec3(.72, .60, .47), smoothstep(.12, .8, gWetS));
        vec3 bare = diffuseColor.rgb * mix(1., .8, gWetS); vec3 c = mix(bare, sandC, gCov);
        gH = m.b * 1.5; gHon = smoothstep(.05, .13, gH) * mix(.35, 1., open); float thick = smoothstep(.05, 1.15, gH);      // honey: clothes shine through where it is thin
        vec3 tint = c * mix(vec3(1., .80, .42), vec3(.95, .50, .08), thick) + vec3(.05, .02, 0.); c = mix(c, mix(tint, ${se("#efa31a")}, .34 + thick * .54), gHon); diffuseColor.rgb = c;`,rough:"roughnessFactor = mix(mix(mix(.72, .2, gWetS), mix(1., .7, smoothstep(.2, .8, gWetS)), gCov), .07 + gCov * .12, gHon);",bump:"normal = bumpIt(normal, -vViewPosition, (gCov * .014 + gCov * gGr * .006 * (1. - gHon * .75) + gH * .020 * gHon) * smoothstep(15., 3., length(vViewPosition)));",end:`${this.glow}outgoingLight += totalSpecular * gHon * 1.4 + vec3(1., .92, .72) * gloss(normal, normalize(vViewPosition)) * gHon * .6 + ${se("#ff9a1a")} * gHon * smoothstep(.2, 1.3, gH) * .16; outgoingLight += glint(vW) * gCov * (1. - gHon) * 2.2; outgoingLight = throughHoney(outgoingLight, vW);`});this.parts=Dn.map((o,l)=>{let c=new qe(this.boxFor(o,l),a);return c.castShadow=c.receiveShadow=!0,c.matrixAutoUpdate=!1,c.frustumCulled=!1,this.scene.add(c),c}),this.blink=2}boxFor(e,t){let n=[],i=[],r=[],a=[],o=[],l=e.size.map(h=>h/2),c=Math.min(...l)*.32;for(let h of Et.tiles)if(h.pi===t){let f=vr[h.fi],d=Math.max(4,h.nu),p=Math.max(4,h.nv),x=n.length/3;for(let m=0;m<=p;m++)for(let g=0;g<=d;g++){let b=[0,0,0],_=g/d,y=m/p;b[f.u]=(_-.5)*e.size[f.u]*f.du,b[f.v]=(y-.5)*e.size[f.v]*f.dv,b[f.w]=l[f.w]*f.out;let M=b.map((v,S)=>v-Math.max(-(l[S]-c),Math.min(l[S]-c,v))),w=Math.hypot(...M);b.forEach((v,S)=>{M[S]/=w,n.push(v-M[S]*(w-c))}),i.push(...M),r.push((h.x+Math.min(h.nu-.02,Math.max(.02,_*h.nu)))/Et.w,(h.y+Math.min(h.nv-.02,Math.max(.02,y*h.nv)))/Et.h),a.push((h.x+.5+_*(h.nu-1))/Et.w,(h.y+.5+y*(h.nv-1))/Et.h)}for(let m=0;m<p;m++)for(let g=0;g<d;g++){let b=x+m*(d+1)+g,_=b+d+1;o.push(b,_,b+1,_,_+1,b+1)}}let u=new rt;return u.setAttribute("position",new Re(n,3)),u.setAttribute("normal",new Re(i,3)),u.setAttribute("uv",new Re(r,2)),u.setAttribute("aCoat",new Re(a,2)),u.setIndex(o),u}face(e){if(this.mood===e)return;this.mood=e;let t=this.faceTile,n=[246,200,164],i=[58,36,40],r=[255,255,255],a=[176,62,66],o=[242,160,144],l=(c,u,h,f)=>this.dot(t.x+c,t.y+u,h,0,f?0:255);for(let c=0;c<t.nv;c++)for(let u=0;u<t.nu;u++)l(u,c,n);for(let c of[1,2,10,11])l(c,8,o);if(e==="shut")for(let c of[2,3,4,8,9,10])l(c,7,i);else for(let c of[3,8]){for(let u of[5,6,7])l(c,u,i,1),l(c+1,u,i,1);l(c,5,r,1),e==="oh"&&(l(c,4,i,1),l(c+1,4,i,1))}if(e==="oh")for(let c of[9,10])for(let u of[5,6,7])l(u,c,a);else if(e==="happy"){for(let c of[4,5,6,7,8])l(c,9,a);for(let c of[5,6,7])l(c,10,a)}else{l(4,9,a),l(8,9,a);for(let c of[5,6,7])l(c,10,a)}this.skinTex&&(this.skinTex.needsUpdate=!0)}floorAt(e,t){let n=this.sim.place,i=n.pitAt(e,t);return i?i.level(e,t)+(i===cn?this.sim.goo.honey.sample(e,t):0):n.poolInside(e,t)>0?Yt.y:yo.value?n.ground(e,t):0}dryAt(e,t){let n=this.sim.place;return!n.pitAt(e,t)&&!(n.poolInside(e,t)>0)}bits(){let e=this.bN=1200;this.b={p:new Float32Array(e*3),v:new Float32Array(e*3),c:new Float32Array(e*4),s:new Float32Array(e),life:new Float32Array(e),max:new Float32Array(e),kind:new Uint8Array(e)},this.bi=0;let t=new rt;for(let[r,a,o]of[["position",this.b.p,3],["aCol",this.b.c,4],["aSize",this.b.s,1]])t.setAttribute(r,new Ut(a,o).setUsage(Us));this.uPx={value:1};let n=new wn({transparent:!0,depthWrite:!1,uniforms:{uPx:this.uPx},vertexShader:"attribute vec4 aCol; attribute float aSize; uniform float uPx; varying vec4 vC; void main(){ vC = aCol; vec4 p = modelViewMatrix * vec4(position, 1.); gl_PointSize = aSize * uPx / -p.z; gl_Position = projectionMatrix * p; }",fragmentShader:`varying vec4 vC; void main(){ float d = length(gl_PointCoord - .5); float a = vC.a > .36 ? vC.a * smoothstep(.5, .38, d) : vC.a * smoothstep(.5, .0, d); if (a < .01) discard;   /* the faint ones are clouds of sand in the water: soft all through */ gl_FragColor = vec4(vC.rgb * (1.12 - d * .5), a);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`}),i=this.bitsMesh=new yi(t,n);i.frustumCulled=!1,i.renderOrder=3,this.scene.add(i),this.bGeo=t}bit(e,t,n,i,r,a,o,l,c,u,h=1){let f=this.b,d=this.bi=(this.bi+1)%this.bN;f.p.set([t,n,i],d*3),f.v.set([r,a,o],d*3),f.c.set([u.r,u.g,u.b,h],d*4),f.s[d]=l,f.life[d]=f.max[d]=c,f.kind[d]=e}spray(e,t,n,i,r,a,o,l,c,u,h){for(let f=0;f<t;f++){let d=Math.random()*6.283,p=a*Math.sqrt(Math.random()),x=o*(.4+Math.random()*.8);this.bit(e,n+Math.cos(d)*p,i+Math.random()*.06,r+Math.sin(d)*p,Math.cos(d)*x,l*(.35+Math.random()*.8),Math.sin(d)*x,c*(.6+Math.random()*.8),u*(.7+Math.random()*.6),h[Math.random()*h.length|0])}}goop(){let e=this.goopMat=tn(new zt({color:15770140,roughness:.06,envMap:this.shine,envMapIntensity:1.6,emissive:10113536,emissiveIntensity:.3}),{key:"goop",end:"outgoingLight += vec3(1., .92, .72) * gloss(normal, normalize(vViewPosition)) * .7;"}),t=this.threadMat=tn(new zt({color:16100906,roughness:.06,envMap:this.shine,envMapIntensity:1.6,emissive:10111488,emissiveIntensity:.5}),{key:"thread",end:"outgoingLight += vec3(1., .92, .72) * gloss(normal, normalize(vViewPosition)) * .5;",vMain:"float pin = abs(position.y * 2. - 1.); transformed.xz *= .22 + .78 * pin * pin * pin;"}),n=new Zt(1,1,1,8,14,!0);n.translate(0,.5,0),this.blobs=new Rt(new Kt(1,12,9),e,90),this.threads=new Rt(n,t,18),this.bl=Array.from({length:90},()=>({on:!1})),this.th=Array.from({length:18},()=>({on:!1})),this.bli=0;for(let i of[this.blobs,this.threads])i.frustumCulled=!1,i.castShadow=i===this.blobs,i.instanceMatrix.setUsage(Us),this.scene.add(i)}blob(e,t,n,i,r,a,o){this.bli=(this.bli+1)%this.bl.length,Object.assign(this.bl[this.bli],{on:!0,x:e,y:t,z:n,vx:i,vy:r,vz:a,r:o,lie:0})}thread(e,t){let n=this.sim.coat,i=n.world,r=this.th.find(a=>!a.on);if(r)for(let a=0;a<40;a++){let o=Math.random()*n.n|0,l=i[o*3+1];if(n.honey[o]<.5||l<e||l>t)continue;let c=i[o*3],u=i[o*3+2];Object.assign(r,{on:!0,k:o,x:c+(c-this.sim.p.x)*.5,z:u+(u-this.sim.p.z)*.5,age:0,off:0,r:.02+Math.random()*.03,len:.7+Math.random()*1.1});return}}drawGoop(e){let t=new Ae,n=new ut,i=new R,r=new R,a=new R(0,1,0),o=new R,l=new Ae().makeScale(0,0,0),c=(h,f)=>this.floorAt(h,f);this.bl.forEach((h,f)=>{if(!h.on){this.blobs.setMatrixAt(f,l);return}if(h.lie){h.lie+=e;let d=Math.min(1,h.lie*5),p=Math.max(0,1-Math.max(0,h.lie-7)/3);p||(h.on=!1),n.identity(),o.set(h.r*(1+1.3*d)*p,h.r*(1-.72*d)*p,h.r*(1+1.3*d)*p)}else{h.vy-=9*e,h.x+=h.vx*e,h.y+=h.vy*e,h.z+=h.vz*e;let d=c(h.x,h.z);if(h.y<d&&h.vy<0){if(!this.dryAt(h.x,h.z)){h.on=!1,!yo.value&&cn.inside(h.x,h.z)>0&&h.r>.035&&this.sim.goo.honey.add(h.x,h.z,.3,.03),this.blobs.setMatrixAt(f,l);return}h.y=d+.004,h.lie=.001}let p=Math.hypot(h.vx,h.vy,h.vz);i.set(h.vx,h.vy,h.vz).normalize(),n.setFromUnitVectors(a,i);let x=1+Math.min(1.1,p*.16);o.set(h.r/Math.sqrt(x),h.r*x,h.r/Math.sqrt(x))}this.blobs.setMatrixAt(f,t.compose(r.set(h.x,h.y,h.z),n,o))});let u=this.sim.coat.world;this.th.forEach((h,f)=>{if(!h.on){this.threads.setMatrixAt(f,l);return}h.age+=e,i.set(u[h.k*3],u[h.k*3+1],u[h.k*3+2]),r.set(h.x,c(h.x,h.z)-.01,h.z);let d=i.distanceTo(r);if(!h.off&&(d>h.len||h.age>2.6)&&(h.off=.001,d>.25&&this.blob((i.x+r.x)/2,(i.y+r.y)/2,(i.z+r.z)/2,0,0,0,.018+h.r*.35)),h.off){if(h.off+=e*4,h.off>=1||i.y<r.y){h.on=!1,this.threads.setMatrixAt(f,l);return}i.lerp(r,h.off*h.off)}let p=i.distanceTo(r),x=h.r/(1+p*1.3);if(i.y<r.y||p<.02){this.threads.setMatrixAt(f,l);return}i.sub(r).normalize(),n.setFromUnitVectors(a,i),this.threads.setMatrixAt(f,t.compose(r,n,o.set(x,p,x)))}),this.blobs.instanceMatrix.needsUpdate=this.threads.instanceMatrix.needsUpdate=!0}print(e){if(!this.prints){let r=this.printN=44,a=new ai(1,14);a.rotateX(-Math.PI/2),a.setAttribute("aFade",this.fades=new $n(new Float32Array(r),1).setUsage(Us));let o=tn(new Qt({color:"#ffffff",polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),{key:"print",vPars:"attribute float aFade; varying float vFade; varying vec3 vP; varying vec3 vW;",vMain:"vFade = aFade; vP = position; vW = (instanceMatrix * vec4(position, 1.)).xyz;",fPars:"varying float vFade; varying vec3 vP; varying vec3 vW;"+zl,color:"grains(vW.xz); if (gG2.b * .55 + texture2D(uNoise, vW.xz * 2.).g * .75 + dot(vP.xz, vP.xz) * .45 > vFade * 1.25) discard; diffuseColor.rgb = tinted(diffuseColor.rgb);"});this.prints=new Rt(a,o,r),this.prints.frustumCulled=!1,this.prints.receiveShadow=!0,this.scene.add(this.prints),this.pt=new Float32Array(r),this.pn=0;for(let l=0;l<r;l++)this.prints.setMatrixAt(l,new Ae().makeScale(0,0,0)),this.prints.setColorAt(l,Ee("#ffffff"))}let t=this.pn=(this.pn+1)%this.printN,n=e.what==="honey"?Ee("#e09a20"):e.hue?Ee(Wt[e.hue]):Ee("#e6bd7c"),i=e.what==="honey"?[n]:this.shades(e.hue);this.prints.setMatrixAt(t,new Ae().makeRotationY(e.yaw).scale(new R(.095,1,.155)).setPosition(e.x,.022,e.z)),this.prints.setColorAt(t,n),this.prints.instanceMatrix.needsUpdate=this.prints.instanceColor.needsUpdate=!0,this.pt[t]=14*(.35+.65*e.left);for(let r=0;r<9;r++){let a=Math.random()*6.283,o=.16*Math.sqrt(Math.random());this.bit(4,e.x+Math.cos(a)*o,.03+Math.random()*.13,e.z+Math.sin(a)*o,0,0,0,.026+Math.random()*.016,5+Math.random()*5,i[Math.random()*i.length|0])}}drawPrints(e){if(!this.prints)return;let t=this.fades.array;for(let n=0;n<this.printN;n++)this.pt[n]>0&&(this.pt[n]-=e),t[n]=Math.min(1,Math.max(0,this.pt[n])/5);this.fades.needsUpdate=!0}bees(){let e=[[0,0,.09,.15,.13,.09,"#f7c53b"],[0,0,.01,.152,.132,.07,"#4a3222"],[0,0,-.06,.15,.13,.07,"#f7c53b"],[0,0,-.12,.13,.11,.05,"#4a3222"],[0,.01,.155,.11,.1,.05,"#4a3222"],[.1,.09,0,.17,.012,.09,"#f4fbff"],[-.1,.09,0,.17,.012,.09,"#f4fbff"]];this.beeP=e;let t=this.beeM=new Rt(this.beeShape||new kn(1,1,1),new zt({roughness:.8}),e.length*3);for(let n=0;n<3;n++)e.forEach((i,r)=>t.setColorAt(n*e.length+r,Ee(i[6])));t.castShadow=!0,t.frustumCulled=!1,this.scene.add(t)}drawBees(e){let t=new Ae,n=new Ae,i=this.beeP,r=(a,o)=>{let l=o*(.23+a*.05)+a*2.1;return[cn.x+Math.sin(l)*(3.6+a*.8)+Math.sin(l*2.7)*.5,2.15+a*.3+Math.sin(l*3.1)*.22,cn.z-1+Math.cos(l*1.3+a)*(3+a*.6)]};for(let a=0;a<3;a++){let o=r(a,e),l=r(a,e+.1);t.makeRotationY(Math.atan2(l[0]-o[0],l[2]-o[2])).setPosition(o[0],o[1]+Math.sin(e*9+a)*.012,o[2]),i.forEach((c,u)=>{n.makeScale(c[3],c[4],c[5]),u>4&&n.premultiply(new Ae().makeRotationZ(Math.sin(e*70+a)*.6*Math.sign(c[0]))),n.setPosition(c[0],c[1],c[2]),this.beeM.setMatrixAt(a*i.length+u,n.premultiply(t))})}this.beeM.instanceMatrix.needsUpdate=!0}shades(e){var t;return(t=this.sh||(this.sh={}))[e]||(t[e]=e==="all"?Wt.slice(1).flatMap(n=>[Ee(n),Ee(n).lerp(Ee("#ffffff"),.35)]):e?[Ee(Wt[e]),Ee(Wt[e]).multiplyScalar(.7),Ee(Wt[e]).lerp(Ee("#ffffff"),.4),Ee(Wt[e])]:["#e8c284","#cf9f5c","#f7e0b0","#b98a4b","#fff0d2"].map(Ee))}happened(e){let t=e.pit,n=this.shades(t&&t.layers?"all":t&&t.hue?t.hue(e.x,e.z):e.hue||0),i=this.Wc||(this.Wc=["#e9fbff","#b5ecf2","#ffffff"].map(Ee)),r=this.Gc||(this.Gc=["#fff6c9","#ffffff","#ffe08a"].map(Ee)),a=Yt.y+.03;if(e.kind==="honey"){let o=cn.y+.03,l=(c,u,h,f,d)=>{for(let p=0;p<c;p++){let x=Math.random()*6.283,m=h*(.5+Math.random()*.8);this.blob(e.x+Math.cos(x)*u,o,e.z+Math.sin(x)*u,Math.cos(x)*m,f*(.5+Math.random()*.6),Math.sin(x)*m,d*(.6+Math.random()*.8))}};if(e.type==="plunge"&&e.speed>2.5&&l(4+e.speed*1.6|0,.42,.5+e.speed*.13,.8+e.speed*.27,.05),e.type==="heave"){l(2,.4,.5,1.1,.035);for(let c=0;c<3;c++)this.thread(o-.05,o+.3)}if(e.type==="pop"){l(6,.36,.9,2.4,.045);for(let c=0;c<11;c++)this.thread(o-.4,o+.5)}if(e.type==="out")for(let c=0;c<4;c++)this.thread(-.2,.5);if(e.type==="burp"){l(22,.45,1.7,6,.065);for(let c=0;c<8;c++)this.thread(-3,.3)}return}if(t){let o=t.level(e.x,e.z)+.03,l=(c,u)=>{for(let h=0;h<c;h++){let f=Math.random()*6.283;this.bit(2,e.x+Math.cos(f)*.4,o+.1,e.z+Math.sin(f)*.4,Math.cos(f)*.9,u*Math.random(),Math.sin(f)*.9,.3,1.1,n[2])}};e.type==="plunge"&&e.speed>2.5&&(this.spray(0,40+e.speed*22|0,e.x,o,e.z,.42,.5+e.speed*.22,1+e.speed*.4,.036,1,n),l(6,.8)),e.type==="heave"&&this.spray(0,26,e.x,o,e.z,.4,.75,1.7,.032,.7,n),e.type==="pop"&&(this.spray(0,95,e.x,o,e.z,.36,1.3,3.4,.036,1,n),l(4,.8)),e.type==="wade"&&this.spray(0,8,e.x,o,e.z,.4,.4,.7,.03,.5,n),e.type==="bubble"&&this.spray(0,14,e.x,o+.05,e.z,.08,.5,1.3,.03,.5,n),e.type==="burp"&&(this.spray(0,330,e.x,o,e.z,.5,2,8,.042,1.6,n),l(9,2));return}if(e.type==="drip"&&this.blob(e.x,e.y,e.z,0,-.1,0,.022+Math.random()*.014),e.type==="trickle")for(let o=0;o<3;o++)this.bit(0,e.x+(Math.random()-.5)*.05,e.y,e.z+(Math.random()-.5)*.05,(Math.random()-.5)*.2,0,(Math.random()-.5)*.2,.024+Math.random()*.014,.9,n[Math.random()*n.length|0]);if(e.type==="land"&&this.sim.coat.sandy>.05&&this.spray(0,10+this.sim.coat.sandy*40|0,e.x,.25,e.z,.3,.6,.6,.03,.7,this.shades(this.sim.coat.hue[this.sim.coat.range[4][0]])),e.type==="print"&&this.print(e),e.type==="step"&&e.sandy&&this.spray(0,4,e.x,.03,e.z,.15,.4,.6,.026,.4,n),e.type==="step"&&this.sim.coat.sticky>.05&&this.thread(0,.12),e.type==="splash"&&this.spray(1,24+e.speed*10|0,e.x,a,e.z,.4,.8+e.speed*.2,1.4+e.speed*.45,.06,1,i),e.type==="stroke"&&this.spray(1,26,e.x,a,e.z,.4,1.1,2.6,.05,.8,i),e.type==="clean")for(let o=0;o<26;o++){let l=o/26*6.283;this.bit(3,e.x+Math.cos(l)*.45,Math.max(0,e.y)+.3+o%5*.35,e.z+Math.sin(l)*.45,Math.cos(l)*.5,.5+o%3*.2,Math.sin(l)*.5,.075,1.3,r[o%3])}}drawBits(e){let t=this.b;for(let n=0;n<this.bN;n++){if(t.life[n]<=0){t.s[n]=0;continue}t.life[n]-=e;let i=n*3,r=t.kind[n];if(r<2)t.v[i+1]-=9.5*e;else if(r<4){let o=Math.exp(-1.6*e);t.v[i]*=o,t.v[i+1]*=o,t.v[i+2]*=o}if(t.p[i]+=t.v[i]*e,t.p[i+1]+=t.v[i+1]*e,t.p[i+2]+=t.v[i+2]*e,r<2&&t.v[i+1]<0){let o=t.p[i],l=t.p[i+2],c=this.floorAt(o,l)+.004;t.p[i+1]<c&&(t.p[i+1]=c+.004,t.v.fill(0,i,i+3),t.life[n]=Math.min(t.life[n],r?.06:.35))}let a=Math.max(0,t.life[n]/t.max[n]);t.c[n*4+3]=r===2?.26*Math.min(1,a*2)*Math.min(1,(1-a)*6):Math.min(1,a*4),r===2&&(t.s[n]+=e*.35)}for(let n of["position","aCol","aSize"])this.bGeo.attributes[n].needsUpdate=!0}draw(e,t){let n=this.sim,i=n.p;Hi.value=n.time,this.parts.forEach((f,d)=>{f.matrix.copy(n.pose.mats[d]),f.matrixWorldNeedsUpdate=!0}),n.coat.toPixels(),this.coatTex.needsUpdate=this.tintTex.needsUpdate=!0,this.blink-=e,this.blink<-.12&&(this.blink=1.8+Math.random()*3.5),this.face(this.blink<0&&n.mood!=="shut"?"shut":n.mood);let r=n.goo.honey;if(r.busy>-.5){this.honeyMesh.userData.follow();for(let f=0;f<r.h.length;f++)this.honeyPx[f*4]=Math.max(0,Math.min(255,128+r.h[f]*318.75));this.honeyTex.needsUpdate=!0}n.goo.sand.busy>-.5&&this.sandMesh.userData.follow(),this.waterMesh.userData.follow();let a=n.murk.h,[o,l,c]=n.dye.map(f=>f.h),u=this.murkPx;for(let f=0;f<a.length;f++){let d=a[f],p=f*4;d>.004&&(u[p]=o[f]/d*255,u[p+1]=l[f]/d*255,u[p+2]=c[f]/d*255),u[p+3]=d*255}this.murkTex.needsUpdate=!0;let h=Math.min(1,i.goo*3)*(i.goo>Si?Math.max(.35,1-(i.goo-Si)*3):1);if(this.uMe.value.set(i.x,i.z,i.kind==="honey"?h:0),this.uMe2.value.set(i.x,i.z,i.kind&&i.kind!=="honey"?h:0),n.washing>4e-4&&Math.random()<e*40){let f=i.x+(Math.random()-.5)*1.1,d=i.z+(Math.random()-.5)*1.1,[p,x,m]=n.cloudAt(f,d).rgb;this.bit(2,f,Yt.y-Math.random()*.9,d,(Math.random()-.5)*.6,-.1,(Math.random()-.5)*.6,.26,1.8,new Fe().setRGB(p/255,x/255,m/255,kt))}n.drip>0&&Math.random()<e*14*n.drip&&this.bit(1,i.x+(Math.random()-.5)*.5,i.y+.3+Math.random()*1.1,i.z+(Math.random()-.5)*.4,0,0,0,.035,.6,Ee("#d8f6fb")),this.drawBits(e),this.drawPrints(e),this.drawGoop(e),this.drawBees(n.time),this.clouds.position.x=Math.sin(n.time*.01)*6,this.camera.position.copy(t.pos),this.camera.lookAt(t.at),this.dome.position.copy(t.pos),this.uPx.value=this.renderer.domElement.height/(2*Math.tan(this.camera.fov*Math.PI/360)),this.renderer.render(this.stage||this.scene,this.camera)}};function $u(s,e){if(e===xu)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),s;if(e===oa||e===uo){let t=s.getIndex();if(t===null){let r=[],a=s.getAttribute("position");if(a!==void 0){for(let o=0;o<a.count;o++)r.push(o);s.setIndex(r),t=s.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),s}let n=t.count-2,i=[];if(e===oa)for(let r=1;r<=n;r++)i.push(t.getX(0)),i.push(t.getX(r)),i.push(t.getX(r+1));else for(let r=0;r<n;r++)r%2===0?(i.push(t.getX(r)),i.push(t.getX(r+1)),i.push(t.getX(r+2))):(i.push(t.getX(r+2)),i.push(t.getX(r+1)),i.push(t.getX(r)));return i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),s.setIndex(i),s.clearGroups(),s}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),s}function wm(s){let e=new Map,t=new Map,n=s.clone();return Em(s,n,function(i,r){e.set(r,i),t.set(i,r)}),n.traverse(function(i){if(!i.isSkinnedMesh)return;let r=i,a=e.get(i),o=a.skeleton.bones;r.skeleton=a.skeleton.clone(),r.bindMatrix.copy(a.bindMatrix),r.skeleton.bones=o.map(function(l){return t.get(l)}),r.bind(r.skeleton,r.bindMatrix)}),n}function Em(s,e,t){t(s,e);for(let n=0;n<s.children.length;n++)Em(s.children[n],e.children[n],t)}var kl=class extends Ui{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new rf(t)}),this.register(function(t){return new af(t)}),this.register(function(t){return new of(t)}),this.register(function(t){return new gf(t)}),this.register(function(t){return new xf(t)}),this.register(function(t){return new vf(t)}),this.register(function(t){return new lf(t)}),this.register(function(t){return new hf(t)}),this.register(function(t){return new uf(t)}),this.register(function(t){return new ff(t)}),this.register(function(t){return new sf(t)}),this.register(function(t){return new df(t)}),this.register(function(t){return new cf(t)}),this.register(function(t){return new mf(t)}),this.register(function(t){return new pf(t)}),this.register(function(t){return new tf(t)}),this.register(function(t){return new Bl(t,ct.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new Bl(t,ct.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new bf(t)})}load(e,t,n,i){let r=this,a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){let c=fs.extractUrlBase(e);a=fs.resolveURL(c,this.path)}else a=fs.extractUrlBase(e);this.manager.itemStart(e);let o=function(c){i?i(c):console.error(c),r.manager.itemError(e),r.manager.itemEnd(e)},l=new Qr(this.manager);l.setPriority(this.priority),l.setCache(this.cache),l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{r.parse(c,a,function(u){t(u),r.manager.itemEnd(e)},o)}catch(u){o(u)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,i){let r,a={},o={},l=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===Pm){try{a[ct.KHR_BINARY_GLTF]=new yf(e)}catch(h){i&&i(h);return}r=JSON.parse(a[ct.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new Af(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){let h=this.pluginCallbacks[u](c);h.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[h.name]=h,a[h.name]=!0}if(r.extensionsUsed)for(let u=0;u<r.extensionsUsed.length;++u){let h=r.extensionsUsed[u],f=r.extensionsRequired||[];switch(h){case ct.KHR_MATERIALS_UNLIT:a[h]=new nf;break;case ct.KHR_DRACO_MESH_COMPRESSION:a[h]=new _f(r,this.dracoLoader);break;case ct.KHR_TEXTURE_TRANSFORM:a[h]=new Mf;break;case ct.KHR_MESH_QUANTIZATION:a[h]=new Sf;break;default:f.indexOf(h)>=0&&o[h]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+h+'".')}}c.setExtensions(a),c.setPlugins(o),c.parse(n,i)}parseAsync(e,t){let n=this;return new Promise(function(i,r){n.parse(e,t,i,r)})}};function N_(){let s={};return{get:function(e){return s[e]},add:function(e,t){s[e]=t},remove:function(e){delete s[e]},removeAll:function(){s={}}}}function Jt(s,e,t){let n=s.json.materials[e];return n.extensions&&n.extensions[t]?n.extensions[t]:null}var ct={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},tf=class{constructor(e){this.parser=e,this.name=ct.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,i=t.length;n<i;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,i=t.cache.get(n);if(i)return i;let r=t.json,l=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],c,u=new Fe(16777215);l.color!==void 0&&u.setRGB(l.color[0],l.color[1],l.color[2],Un);let h=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new us(u),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new no(u),c.distance=h;break;case"spot":c=new to(u),c.distance=h,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),Gi(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),i=Promise.resolve(c),t.cache.add(n,i),i}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],o=(r.extensions&&r.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(l){return n._getNodeRef(t.cache,o,l)})}},nf=class{constructor(){this.name=ct.KHR_MATERIALS_UNLIT}getMaterialType(){return jt}extendParams(e,t,n){let i=[];e.color=new Fe(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let a=r.baseColorFactor;e.color.setRGB(a[0],a[1],a[2],Un),e.opacity=a[3]}r.baseColorTexture!==void 0&&i.push(n.assignTexture(e,"map",r.baseColorTexture,kt))}return Promise.all(i)}},sf=class{constructor(e){this.parser=e,this.name=ct.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=Jt(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},rf=class{constructor(e){this.parser=e,this.name=ct.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return Jt(this.parser,e,this.name)!==null?Bn:null}extendMaterialParams(e,t){let n=Jt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&i.push(this.parser.assignTexture(t,"clearcoatMap",n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&i.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(i.push(this.parser.assignTexture(t,"clearcoatNormalMap",n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let r=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new ae(r,r)}return Promise.all(i)}},af=class{constructor(e){this.parser=e,this.name=ct.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return Jt(this.parser,e,this.name)!==null?Bn:null}extendMaterialParams(e,t){let n=Jt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];return t.diffuseRoughness=n.diffuseRoughnessFactor!==void 0?n.diffuseRoughnessFactor:0,n.diffuseRoughnessTexture!==void 0&&i.push(this.parser.assignTexture(t,"diffuseRoughnessMap",n.diffuseRoughnessTexture)),Promise.all(i)}},of=class{constructor(e){this.parser=e,this.name=ct.KHR_MATERIALS_DISPERSION}getMaterialType(e){return Jt(this.parser,e,this.name)!==null?Bn:null}extendMaterialParams(e,t){let n=Jt(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion!==void 0?n.dispersion:0),Promise.resolve()}},cf=class{constructor(e){this.parser=e,this.name=ct.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return Jt(this.parser,e,this.name)!==null?Bn:null}extendMaterialParams(e,t){let n=Jt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&i.push(this.parser.assignTexture(t,"iridescenceMap",n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&i.push(this.parser.assignTexture(t,"iridescenceThicknessMap",n.iridescenceThicknessTexture)),Promise.all(i)}},lf=class{constructor(e){this.parser=e,this.name=ct.KHR_MATERIALS_SHEEN}getMaterialType(e){return Jt(this.parser,e,this.name)!==null?Bn:null}extendMaterialParams(e,t){let n=Jt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];if(t.sheenColor=new Fe(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){let r=n.sheenColorFactor;t.sheenColor.setRGB(r[0],r[1],r[2],Un)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&i.push(this.parser.assignTexture(t,"sheenColorMap",n.sheenColorTexture,kt)),n.sheenRoughnessTexture!==void 0&&i.push(this.parser.assignTexture(t,"sheenRoughnessMap",n.sheenRoughnessTexture)),Promise.all(i)}},hf=class{constructor(e){this.parser=e,this.name=ct.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return Jt(this.parser,e,this.name)!==null?Bn:null}extendMaterialParams(e,t){let n=Jt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&i.push(this.parser.assignTexture(t,"transmissionMap",n.transmissionTexture)),Promise.all(i)}},uf=class{constructor(e){this.parser=e,this.name=ct.KHR_MATERIALS_VOLUME}getMaterialType(e){return Jt(this.parser,e,this.name)!==null?Bn:null}extendMaterialParams(e,t){let n=Jt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];t.thickness=n.thicknessFactor!==void 0?n.thicknessFactor:0,n.thicknessTexture!==void 0&&i.push(this.parser.assignTexture(t,"thicknessMap",n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;let r=n.attenuationColor||[1,1,1];return t.attenuationColor=new Fe().setRGB(r[0],r[1],r[2],Un),Promise.all(i)}},ff=class{constructor(e){this.parser=e,this.name=ct.KHR_MATERIALS_IOR}getMaterialType(e){return Jt(this.parser,e,this.name)!==null?Bn:null}extendMaterialParams(e,t){let n=Jt(this.parser,e,this.name);return n===null||(t.ior=n.ior!==void 0?n.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},df=class{constructor(e){this.parser=e,this.name=ct.KHR_MATERIALS_SPECULAR}getMaterialType(e){return Jt(this.parser,e,this.name)!==null?Bn:null}extendMaterialParams(e,t){let n=Jt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];t.specularIntensity=n.specularFactor!==void 0?n.specularFactor:1,n.specularTexture!==void 0&&i.push(this.parser.assignTexture(t,"specularIntensityMap",n.specularTexture));let r=n.specularColorFactor||[1,1,1];return t.specularColor=new Fe().setRGB(r[0],r[1],r[2],Un),n.specularColorTexture!==void 0&&i.push(this.parser.assignTexture(t,"specularColorMap",n.specularColorTexture,kt)),Promise.all(i)}},pf=class{constructor(e){this.parser=e,this.name=ct.EXT_MATERIALS_BUMP}getMaterialType(e){return Jt(this.parser,e,this.name)!==null?Bn:null}extendMaterialParams(e,t){let n=Jt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];return t.bumpScale=n.bumpFactor!==void 0?n.bumpFactor:1,n.bumpTexture!==void 0&&i.push(this.parser.assignTexture(t,"bumpMap",n.bumpTexture)),Promise.all(i)}},mf=class{constructor(e){this.parser=e,this.name=ct.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return Jt(this.parser,e,this.name)!==null?Bn:null}extendMaterialParams(e,t){let n=Jt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&i.push(this.parser.assignTexture(t,"anisotropyMap",n.anisotropyTexture)),Promise.all(i)}},gf=class{constructor(e){this.parser=e,this.name=ct.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,i=n.textures[e];if(!i.extensions||!i.extensions[this.name])return null;let r=i.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,a)}},xf=class{constructor(e){this.parser=e,this.name=ct.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=i.images[a.source],l=n.textureLoader;if(o.uri){let c=n.options.manager.getHandler(o.uri);c!==null&&(l=c)}return n.loadTextureImage(e,a.source,l)}},vf=class{constructor(e){this.parser=e,this.name=ct.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=i.images[a.source],l=n.textureLoader;if(o.uri){let c=n.options.manager.getHandler(o.uri);c!==null&&(l=c)}return n.loadTextureImage(e,a.source,l)}},Bl=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let i=n.extensions[this.name],r=this.parser.getDependency("buffer",i.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(o){let l=i.byteOffset||0,c=i.byteLength||0,u=i.count,h=i.byteStride,f=new Uint8Array(o,l,c);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(u,h,f,i.mode,i.filter).then(function(d){return d.buffer}):a.ready.then(function(){let d=new ArrayBuffer(u*h);return a.decodeGltfBuffer(new Uint8Array(d),u,h,f,i.mode,i.filter),d})})}else return null}},bf=class{constructor(e){this.name=ct.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let i=t.meshes[n.mesh];for(let c of i.primitives)if(c.mode!==li.TRIANGLES&&c.mode!==li.TRIANGLE_STRIP&&c.mode!==li.TRIANGLE_FAN&&c.mode!==void 0)return null;let a=n.extensions[this.name].attributes,o=[],l={};for(let c in a)o.push(this.parser.getDependency("accessor",a[c]).then(u=>(l[c]=u,l[c])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(c=>{let u=c.pop(),h=u.isGroup?u.children:[u],f=c[0].count,d=[];for(let p of h){let x=new Ae,m=new R,g=new ut,b=new R(1,1,1),_=new Rt(p.geometry,p.material,f);for(let M=0;M<f;M++)l.TRANSLATION&&m.fromBufferAttribute(l.TRANSLATION,M),l.ROTATION&&g.fromBufferAttribute(l.ROTATION,M),l.SCALE&&b.fromBufferAttribute(l.SCALE,M),_.setMatrixAt(M,x.compose(m,g,b));let y=null;for(let M in l)if(M==="_COLOR_0"){let w=l[M];_.instanceColor=new $n(w.array,w.itemSize,w.normalized)}else if(M!=="TRANSLATION"&&M!=="ROTATION"&&M!=="SCALE"){if(y===null){let v=_.geometry;y=new rt,y.name=v.name;for(let S in v.attributes)y.setAttribute(S,v.attributes[S]);for(let S in v.morphAttributes)y.morphAttributes[S]=v.morphAttributes[S];v.index!==null&&y.setIndex(v.index),y.morphTargetsRelative=v.morphTargetsRelative;for(let S of v.groups)y.addGroup(S.start,S.count,S.materialIndex);v.boundingBox!==null&&(y.boundingBox=v.boundingBox.clone()),v.boundingSphere!==null&&(y.boundingSphere=v.boundingSphere.clone()),y.drawRange.start=v.drawRange.start,y.drawRange.count=v.drawRange.count,y.userData=Object.assign({},v.userData),_.geometry=y}let w=l[M];y.setAttribute(M,new $n(w.array,w.itemSize,w.normalized))}Ot.prototype.copy.call(_,p),this.parser.assignFinalMaterial(_),d.push(_)}return u.isGroup?(u.clear(),u.add(...d),u):d[0]}))}},Pm="glTF",_o=12,Tm={JSON:1313821514,BIN:5130562},yf=class{constructor(e){this.name=ct.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,_o),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Pm)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let i=this.header.length-_o,r=new DataView(e,_o),a=0;for(;a<i;){let o=r.getUint32(a,!0);a+=4;let l=r.getUint32(a,!0);if(a+=4,l===Tm.JSON){let c=new Uint8Array(e,_o+a,o);this.content=n.decode(c)}else if(l===Tm.BIN){let c=_o+a;this.body=e.slice(c,c+o)}a+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},_f=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=ct.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,i=this.dracoLoader,r=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},l={},c={};for(let u in a){let h=Ef[u]||u.toLowerCase();o[h]=a[u]}for(let u in e.attributes){let h=Ef[u]||u.toLowerCase();if(a[u]!==void 0){let f=n.accessors[e.attributes[u]],d=fa[f.componentType];c[h]=d.name,l[h]=f.normalized===!0}}return t.getDependency("bufferView",r).then(function(u){return new Promise(function(h,f){i.decodeDracoFile(u,function(d){for(let p in d.attributes){let x=d.attributes[p],m=l[p];m!==void 0&&(x.normalized=m)}h(d)},o,c,Un,f)})})}},Mf=class{constructor(){this.name=ct.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let n=Math.cos(e.rotation),i=Math.sin(e.rotation);e.matrix.set(e.repeat.x*n,e.repeat.y*i,e.offset.x,-e.repeat.x*i,e.repeat.y*n,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},Sf=class{constructor(){this.name=ct.KHR_MESH_QUANTIZATION}},Hl=class extends Fi{constructor(e,t,n,i){super(e,t,n,i)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i*3+i;for(let a=0;a!==i;a++)t[a]=n[r+a];return t}interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=o*2,c=o*3,u=i-t,h=(n-t)/u,f=h*h,d=f*h,p=e*c,x=p-c,m=-2*d+3*f,g=d-f,b=1-m,_=g-f+h;for(let y=0;y!==o;y++){let M=a[x+y+o],w=a[x+y+l]*u,v=a[p+y+o],S=a[p+y]*u;r[y]=b*M+_*w+m*v+g*S}return r}},F_=new ut,wf=class extends Hl{interpolate_(e,t,n,i){let r=super.interpolate_(e,t,n,i);return F_.fromArray(r).normalize().toArray(r),r}},li={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},fa={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Am={9728:Vt,9729:wt,9984:Bc,9985:ra,9986:fr,9987:Hn},Rm={33071:si,33648:Br,10497:Yn},Zu={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Ef={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},ks={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},U_={CUBICSPLINE:void 0,LINEAR:$s,STEP:Js},Qu={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function O_(s){return s.DefaultMaterial===void 0&&(s.DefaultMaterial=new zt({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Oi})),s.DefaultMaterial}function br(s,e,t){for(let n in t.extensions)s[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Gi(s,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(s.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function z_(s,e,t){let n=!1,i=!1,r=!1;for(let c=0,u=e.length;c<u;c++){let h=e[c];if(h.POSITION!==void 0&&(n=!0),h.NORMAL!==void 0&&(i=!0),h.COLOR_0!==void 0&&(r=!0),n&&i&&r)break}if(!n&&!i&&!r)return Promise.resolve(s);let a=[],o=[],l=[];for(let c=0,u=e.length;c<u;c++){let h=e[c];if(n){let f=h.POSITION!==void 0?t.getDependency("accessor",h.POSITION):s.attributes.position;a.push(f)}if(i){let f=h.NORMAL!==void 0?t.getDependency("accessor",h.NORMAL):s.attributes.normal;o.push(f)}if(r){let f=h.COLOR_0!==void 0?t.getDependency("accessor",h.COLOR_0):s.attributes.color;l.push(f)}}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l)]).then(function(c){let u=c[0],h=c[1],f=c[2];return n&&(s.morphAttributes.position=u),i&&(s.morphAttributes.normal=h),r&&(s.morphAttributes.color=f),s.morphTargetsRelative=!0,s})}function k_(s,e){if(s.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)s.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(s.morphTargetInfluences.length===t.length){s.morphTargetDictionary={};for(let n=0,i=t.length;n<i;n++)s.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function B_(s){let e,t=s.extensions&&s.extensions[ct.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+ef(t.attributes):e=s.indices+":"+ef(s.attributes)+":"+s.mode,s.targets!==void 0)for(let n=0,i=s.targets.length;n<i;n++)e+=":"+ef(s.targets[n]);return e}function ef(s){let e="",t=Object.keys(s).sort();for(let n=0,i=t.length;n<i;n++)e+=t[n]+":"+s[t[n]]+";";return e}function Tf(s){switch(s){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function H_(s){return s.search(/\.jpe?g($|\?)/i)>0||s.search(/^data\:image\/jpeg/)===0?"image/jpeg":s.search(/\.webp($|\?)/i)>0||s.search(/^data\:image\/webp/)===0?"image/webp":s.search(/\.ktx2($|\?)/i)>0||s.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var G_=new Ae,Af=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new N_,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,i=-1,r=!1,a=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){let o=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(o)===!0;let l=o.match(/Version\/(\d+)/);i=n&&l?parseInt(l[1],10):-1,r=o.indexOf("Firefox")>-1,a=r?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&i<17||r&&a<98?(this.textureLoader=new Qa(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new io(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Qr(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),(this.options.withCredentials||this.options.crossOrigin==="use-credentials")&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,i=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(a){let o={scene:a[0][i.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:i.asset,parser:n,userData:{}};return br(r,o,i),Gi(o,i),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(o)})).then(function(){for(let l of o.scenes)l.updateMatrixWorld();e(o)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let i=0,r=t.length;i<r;i++){let a=t[i].joints;for(let o=0,l=a.length;o<l;o++)e[a[o]].isBone=!0}for(let i=0,r=e.length;i<r;i++){let a=e[i];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(n[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let i=n.clone(),r=(a,o)=>{let l=this.associations.get(a);l!=null&&this.associations.set(o,l);for(let[c,u]of a.children.entries())r(u,o.children[c])};return r(n,i),i.name+="_instance_"+e.uses[t]++,i}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let i=e(t[n]);if(i)return i}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let i=0;i<t.length;i++){let r=e(t[i]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,i=this.cache.get(n);if(!i){switch(e){case"scene":i=this.loadScene(t);break;case"node":i=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":i=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":i=this.loadAccessor(t);break;case"bufferView":i=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":i=this.loadBuffer(t);break;case"material":i=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":i=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":i=this.loadSkin(t);break;case"animation":i=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":i=this.loadCamera(t);break;default:if(i=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!i)throw new Error("Unknown type: "+e);break}this.cache.add(n,i)}return i}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,i=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(i.map(function(r,a){return n.getDependency(e,a)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[ct.KHR_BINARY_GLTF].body);let i=this.options;return new Promise(function(r,a){n.load(fs.resolveURL(t.uri,i.path),r,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let i=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+i)})}loadAccessor(e){let t=this,n=this.json,i=this.json.accessors[e];if(i.bufferView===void 0&&i.sparse===void 0){let a=Zu[i.type],o=fa[i.componentType],l=i.normalized===!0,c=new o(i.count*a);return Promise.resolve(new Ut(c,a,l))}let r=[];return i.bufferView!==void 0?r.push(this.getDependency("bufferView",i.bufferView)):r.push(null),i.sparse!==void 0&&(r.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(r).then(function(a){let o=a[0],l=Zu[i.type],c=fa[i.componentType],u=c.BYTES_PER_ELEMENT,h=u*l,f=i.byteOffset||0,d=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,p=i.normalized===!0,x,m;if(d&&d!==h){let g=Math.floor(f/d),b="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+g+":"+i.count,_=t.cache.get(b);_||(x=new c(o,g*d,i.count*d/u),_=new Xr(x,d/u),t.cache.add(b,_)),m=new jr(_,l,f%d/u,p)}else o===null?x=new c(i.count*l):x=new c(o,f,i.count*l),m=new Ut(x,l,p);if(i.sparse!==void 0){let g=Zu.SCALAR,b=fa[i.sparse.indices.componentType],_=i.sparse.indices.byteOffset||0,y=i.sparse.values.byteOffset||0,M=new b(a[1],_,i.sparse.count*g),w=new c(a[2],y,i.sparse.count*l);o!==null&&(m=new Ut(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let v=0,S=M.length;v<S;v++){let C=M[v];if(m.setX(C,w[v*l]),l>=2&&m.setY(C,w[v*l+1]),l>=3&&m.setZ(C,w[v*l+2]),l>=4&&m.setW(C,w[v*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=p}return m})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,a=t.images[r],o=this.textureLoader;if(a.uri){let l=n.manager.getHandler(a.uri);l!==null&&(o=l)}return this.loadTextureImage(e,r,o)}loadTextureImage(e,t,n){let i=this,r=this.json,a=r.textures[e],o=r.images[t],l=(o.uri||o.bufferView)+":"+a.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(t,n).then(function(u){u.flipY=!1,u.name=a.name||o.name||"",u.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(u.name=o.uri);let f=(r.samplers||{})[a.sampler]||{};return u.magFilter=Am[f.magFilter]||wt,u.minFilter=Am[f.minFilter]||Hn,u.wrapS=Rm[f.wrapS]||Yn,u.wrapT=Rm[f.wrapT]||Yn,u.generateMipmaps=!u.isCompressedTexture&&u.minFilter!==Vt&&u.minFilter!==wt,i.associations.set(u,{textures:e}),u}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){let n=this,i=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(f=>f.clone());let a=i.images[e],o=self.URL||self.webkitURL,l=a.uri||"",c=!1,u;if(t.isKTX2Loader===!0&&a.bufferView!==void 0)u=n.getDependency("bufferView",a.bufferView).then(function(f){return new Promise(function(d,p){t.parse(f,d,p)})});else{if(a.bufferView!==void 0)l=n.getDependency("bufferView",a.bufferView).then(function(f){c=!0;let d=new Blob([f],{type:a.mimeType});return l=o.createObjectURL(d),l});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");u=Promise.resolve(l).then(function(f){return new Promise(function(d,p){let x=d;t.isImageBitmapLoader===!0&&(x=function(m){let g=new ln(m);g.needsUpdate=!0,d(g)}),t.load(fs.resolveURL(f,r.path),x,void 0,p)})})}let h=u.then(function(f){return c===!0&&o.revokeObjectURL(l),Gi(f,a),f.userData.mimeType=a.mimeType||H_(a.uri),f}).catch(function(f){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),f});return this.sourceCache[e]=h,h}assignTexture(e,t,n,i){let r=this;return this.getDependency("texture",n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),r.extensions[ct.KHR_TEXTURE_TRANSFORM]){let o=n.extensions!==void 0?n.extensions[ct.KHR_TEXTURE_TRANSFORM]:void 0;if(o){let l=r.associations.get(a);a=r.extensions[ct.KHR_TEXTURE_TRANSFORM].extendTexture(a,o),r.associations.set(a,l)}}return i!==void 0&&(a.colorSpace=i),e[t]=a,a})}assignFinalMaterial(e){let t=e.geometry,n=e.material,i=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){let o="PointsMaterial:"+n.uuid,l=this.cache.get(o);l||(l=new Yr,zn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(o,l)),n=l}else if(e.isLine){let o="LineBasicMaterial:"+n.uuid,l=this.cache.get(o);l||(l=new Ps,zn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(o,l)),n=l}if(i||r||a){let o="ClonedMaterial:"+n.uuid+":";i&&(o+="derivative-tangents:"),r&&(o+="vertex-colors:"),a&&(o+="flat-shading:");let l=this.cache.get(o);l||(l=n.clone(),r&&(l.vertexColors=!0),a&&(l.flatShading=!0),i&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(o,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return zt}loadMaterial(e){let t=this,n=this.json,i=this.extensions,r=n.materials[e],a,o={},l=r.extensions||{},c=[];if(l[ct.KHR_MATERIALS_UNLIT]){let h=i[ct.KHR_MATERIALS_UNLIT];a=h.getMaterialType(),c.push(h.extendParams(o,r,t))}else{let h=r.pbrMetallicRoughness||{};if(o.color=new Fe(1,1,1),o.opacity=1,Array.isArray(h.baseColorFactor)){let f=h.baseColorFactor;o.color.setRGB(f[0],f[1],f[2],Un),o.opacity=f[3]}h.baseColorTexture!==void 0&&c.push(t.assignTexture(o,"map",h.baseColorTexture,kt)),o.metalness=h.metallicFactor!==void 0?h.metallicFactor:1,o.roughness=h.roughnessFactor!==void 0?h.roughnessFactor:1,h.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(o,"metalnessMap",h.metallicRoughnessTexture)),c.push(t.assignTexture(o,"roughnessMap",h.metallicRoughnessTexture))),a=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(e,o)})))}r.doubleSided===!0&&(o.side=Ct);let u=r.alphaMode||Qu.OPAQUE;if(u===Qu.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,u===Qu.MASK&&(o.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&a!==jt&&(c.push(t.assignTexture(o,"normalMap",r.normalTexture)),o.normalScale=new ae(1,1),r.normalTexture.scale!==void 0)){let h=r.normalTexture.scale;o.normalScale.set(h,h)}if(r.occlusionTexture!==void 0&&a!==jt&&(c.push(t.assignTexture(o,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&a!==jt){let h=r.emissiveFactor;o.emissive=new Fe().setRGB(h[0],h[1],h[2],Un)}return r.emissiveTexture!==void 0&&a!==jt&&c.push(t.assignTexture(o,"emissiveMap",r.emissiveTexture,kt)),Promise.all(c).then(function(){let h=new a(o);return r.name&&(h.name=r.name),Gi(h,r),t.associations.set(h,{materials:e}),r.extensions&&br(i,h,r),h})}createUniqueName(e){let t=Dt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,i=this.primitiveCache;function r(o){return n[ct.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(l){return Cm(l,o,t)})}let a=[];for(let o=0,l=e.length;o<l;o++){let c=e[o],u=B_(c),h=i[u];if(h)a.push(h.promise);else{let f;c.extensions&&c.extensions[ct.KHR_DRACO_MESH_COMPRESSION]?f=r(c):f=Cm(new rt,c,t),c.mode===li.TRIANGLE_STRIP?f=f.then(d=>$u(d,uo)):c.mode===li.TRIANGLE_FAN&&(f=f.then(d=>$u(d,oa))),i[u]={primitive:c,promise:f},a.push(f)}}return Promise.all(a)}loadMesh(e){let t=this,n=this.json,i=this.extensions,r=n.meshes[e],a=r.primitives,o=[];for(let l=0,c=a.length;l<c;l++){let u=a[l].material===void 0?O_(this.cache):this.getDependency("material",a[l].material);o.push(u)}return o.push(t.loadGeometries(a)),Promise.all(o).then(async function(l){let c=l.slice(0,l.length-1),u=l[l.length-1],h=[];for(let d=0,p=u.length;d<p;d++){let x=u[d],m=a[d],g,b=c[d];if(m.mode===li.TRIANGLES||m.mode===li.TRIANGLE_STRIP||m.mode===li.TRIANGLE_FAN||m.mode===void 0){let _=r.isSkinnedMesh===!0,y=x.hasAttribute("skinIndex")&&x.hasAttribute("skinWeight");_&&y===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),g=_&&y?new Oa(x,b):new qe(x,b),g.isSkinnedMesh===!0&&g.normalizeSkinWeights()}else if(m.mode===li.LINES)g=new ns(x,b);else if(m.mode===li.LINE_STRIP)g=new er(x,b);else if(m.mode===li.LINE_LOOP)g=new ka(x,b);else if(m.mode===li.POINTS)g=new yi(x,b);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(g.geometry.morphAttributes).length>0&&k_(g,r),g.name=t.createUniqueName(r.name||"mesh_"+e),Gi(g,r),m.extensions&&br(i,g,m),t.assignFinalMaterial(g),h.push(g)}for(let d=0,p=h.length;d<p;d++)t.associations.set(h[d],{meshes:e,primitives:d});if(h.length===1)return r.extensions&&br(i,h[0],r),h[0];let f=new Gt;r.extensions&&br(i,f,r),t.associations.set(f,{meshes:e});for(let d=0,p=h.length;d<p;d++)f.add(h[d]);return f})}loadCamera(e){let t,n=this.json.cameras[e],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new sn(El.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(t=new or(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Gi(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let i=0,r=t.joints.length;i<r;i++)n.push(this._loadNodeShallow(t.joints[i]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){let r=i.pop(),a=i,o=[],l=[];for(let c=0,u=a.length;c<u;c++){let h=a[c];if(h){o.push(h);let f=new Ae;r!==null&&f.fromArray(r.array,c*16),l.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new za(o,l)})}loadAnimation(e){let t=this.json,n=this,i=t.animations[e],r=i.name?i.name:"animation_"+e,a=[],o=[],l=[],c=[],u=[];for(let h=0,f=i.channels.length;h<f;h++){let d=i.channels[h],p=i.samplers[d.sampler],x=d.target,m=x.node,g=i.parameters!==void 0?i.parameters[p.input]:p.input,b=i.parameters!==void 0?i.parameters[p.output]:p.output;x.node!==void 0&&(a.push(this.getDependency("node",m)),o.push(this.getDependency("accessor",g)),l.push(this.getDependency("accessor",b)),c.push(p),u.push(x))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l),Promise.all(c),Promise.all(u)]).then(function(h){let f=h[0],d=h[1],p=h[2],x=h[3],m=h[4],g=[];for(let _=0,y=f.length;_<y;_++){let M=f[_],w=d[_],v=p[_],S=x[_],C=m[_];if(M===void 0)continue;M.updateMatrix&&M.updateMatrix();let A=n._createAnimationTracks(M,w,v,S,C);if(A)for(let I=0;I<A.length;I++)g.push(A[I])}let b=new Za(r,void 0,g);return Gi(b,i),b})}createNodeMesh(e){let t=this.json,n=this,i=t.nodes[e];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(r){let a=n._getNodeRef(n.meshCache,i.mesh,r);return i.weights!==void 0&&a.traverse(function(o){if(o.isMesh)for(let l=0,c=i.weights.length;l<c;l++)o.morphTargetInfluences[l]=i.weights[l]}),a})}loadNode(e){let t=this.json,n=this,i=t.nodes[e],r=n._loadNodeShallow(e),a=[],o=i.children||[];for(let c=0,u=o.length;c<u;c++)a.push(n.getDependency("node",o[c]));let l=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([r,Promise.all(a),l]).then(function(c){let u=c[0],h=c[1],f=c[2];f!==null&&u.traverse(function(d){d.isSkinnedMesh&&d.bind(f,G_)});for(let d=0,p=h.length;d<p;d++)u.add(h[d]);if(u.userData.pivot!==void 0&&h.length>0){let d=u.userData.pivot,p=h[0];u.pivot=new R().fromArray(d),u.position.x-=d[0],u.position.y-=d[1],u.position.z-=d[2],p.position.set(0,0,0),delete u.userData.pivot}return u})}_loadNodeShallow(e){let t=this.json,n=this.extensions,i=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],a=r.name?i.createUniqueName(r.name):"",o=[],l=i._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&o.push(l),r.camera!==void 0&&o.push(i.getDependency("camera",r.camera).then(function(c){return i._getNodeRef(i.cameraCache,r.camera,c)})),i._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){o.push(c)}),this.nodeCache[e]=Promise.all(o).then(function(c){let u;if(r.isBone===!0?u=new Kr:c.length>1?u=new Gt:c.length===1?u=c[0]:u=new Ot,u!==c[0])for(let h=0,f=c.length;h<f;h++)u.add(c[h]);if(r.name&&(u.userData.name=r.name,u.name=a),Gi(u,r),r.extensions&&br(n,u,r),r.matrix!==void 0){let h=new Ae;h.fromArray(r.matrix),u.applyMatrix4(h)}else r.translation!==void 0&&u.position.fromArray(r.translation),r.rotation!==void 0&&u.quaternion.fromArray(r.rotation),r.scale!==void 0&&u.scale.fromArray(r.scale);if(!i.associations.has(u))i.associations.set(u,{});else if(r.mesh!==void 0&&i.meshCache.refs[r.mesh]>1){let h=i.associations.get(u);i.associations.set(u,{...h})}return i.associations.get(u).nodes=e,u}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],i=this,r=new Gt;n.name&&(r.name=i.createUniqueName(n.name)),Gi(r,n),n.extensions&&br(t,r,n);let a=n.nodes||[],o=[];for(let l=0,c=a.length;l<c;l++)o.push(i.getDependency("node",a[l]));return Promise.all(o).then(function(l){for(let u=0,h=l.length;u<h;u++){let f=l[u];f.parent!==null?r.add(wm(f)):r.add(f)}let c=u=>{let h=new Map;for(let[f,d]of i.associations)(f instanceof zn||f instanceof ln)&&h.set(f,d);return u.traverse(f=>{let d=i.associations.get(f);d!=null&&h.set(f,d)}),h};return i.associations=c(r),r})}_createAnimationTracks(e,t,n,i,r){let a=[],o=e.name?e.name:e.uuid,l=[];function c(d){d.morphTargetInfluences&&l.push(d.name?d.name:d.uuid)}ks[r.path]===ks.weights?(c(e),e.isGroup&&e.children.forEach(c)):l.push(o);let u;switch(ks[r.path]){case ks.weights:u=cs;break;case ks.rotation:u=ls;break;case ks.translation:case ks.scale:u=Ns;break;default:n.itemSize===1?u=cs:u=Ns;break}let h=i.interpolation!==void 0?U_[i.interpolation]:$s,f=this._getArrayFromAccessor(n);for(let d=0,p=l.length;d<p;d++){let x=new u(l[d]+"."+ks[r.path],t.array,f,h);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(x),a.push(x)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=Tf(t.constructor),i=new Float32Array(t.length);for(let r=0,a=t.length;r<a;r++)i[r]=t[r]*n;t=i}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let i=this instanceof ls?wf:Hl;return new i(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function V_(s,e,t){let n=e.attributes,i=new Jn;if(n.POSITION!==void 0){let o=t.json.accessors[n.POSITION],l=o.min,c=o.max;if(l!==void 0&&c!==void 0){if(i.set(new R(l[0],l[1],l[2]),new R(c[0],c[1],c[2])),o.normalized){let u=Tf(fa[o.componentType]);i.min.multiplyScalar(u),i.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let o=new R,l=new R;for(let c=0,u=r.length;c<u;c++){let h=r[c];if(h.POSITION!==void 0){let f=t.json.accessors[h.POSITION],d=f.min,p=f.max;if(d!==void 0&&p!==void 0){if(l.setX(Math.max(Math.abs(d[0]),Math.abs(p[0]))),l.setY(Math.max(Math.abs(d[1]),Math.abs(p[1]))),l.setZ(Math.max(Math.abs(d[2]),Math.abs(p[2]))),f.normalized){let x=Tf(fa[f.componentType]);l.multiplyScalar(x)}o.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(o)}s.boundingBox=i;let a=new Vn;i.getCenter(a.center),a.radius=i.min.distanceTo(i.max)/2,s.boundingSphere=a}function Cm(s,e,t){let n=e.attributes,i=[];function r(a,o){return t.getDependency("accessor",a).then(function(l){s.setAttribute(o,l)})}for(let a in n){let o=Ef[a]||a.toLowerCase();o in s.attributes||i.push(r(n[a],o))}if(e.indices!==void 0&&!s.index){let a=t.getDependency("accessor",e.indices).then(function(o){s.setIndex(o)});i.push(a)}return ot.workingColorSpace!==Un&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${ot.workingColorSpace}" not supported.`),Gi(s,e),V_(s,e,t),Promise.all(i).then(function(){return e.targets!==void 0?z_(s,e.targets,t):s})}var Im=(function(){var s="b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuixkbeeeddddillviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WboY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbrl79IV9Rbwq:VZkdbk:XYi5ud9:du8Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaicefhxcj;abad9Uc;WFbGcjdadca0EhmaialfgPar9Rgoadfhsavaoadz:jjjjbgzceVhHcbhOdndninaeaO9nmeaPax9RaD6mdamaeaO9RaOamfgoae6EgAcsfglc9WGhCabaOad2fhXaAcethQaxaDfhiaOaeaoaeao6E9RhLalcl4cifcd4hKazcj;cbfaAfhYcbh8AazcjdfhEaHh3incbh5dnawTmbaxa8Acd4fRbbh5kcbh8Eazcj;cbfhqinaih8Fdndndndna5a8Ecet4ciGgoc9:fPdebdkaPa8F9RaA6mrazcj;cbfa8EaA2fa8FaAz:jjjjb8Aa8FaAfhixdkazcj;cbfa8EaA2fcbaAz:kjjjb8Aa8FhixekaPa8F9RaK6mva8FaKfhidnaCTmbaPai9RcK6mbaocdtc:q:G:cjbfcj:G:cjbawEhaczhrcbhlinargoc9Wfghaqfhrdndndndndndnaaa8Fahco4fRbbalcoG4ciGcdtfydbPDbedvivvvlvkar9cb83bwar9cb83bbxlkarcbaiRbdai8Xbb9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbaqaofgrcGfcbaicdfa8J9c8N1:NfghRbbag9cjjjjjw:dg8J9qE86bbarcVfcbaha8J9c8M1:NfghRbbag9cjjjjjl:dg8J9qE86bbarc7fcbaha8J9c8L1:NfghRbbag9cjjjjjd:dg8J9qE86bbarctfcbaha8J9c8K1:NfghRbbag9cjjjjje:dg8J9qE86bbarc91fcbaha8J9c8J1:NfghRbbag9cjjjj;ab:dg8J9qE86bbarc4fcbaha8J9cg1:NfghRbbag9cjjjja:dg8J9qE86bbarc93fcbaha8J9ch1:NfghRbbag9cjjjjz:dgg9qE86bbarc94fcbahag9ca1:NfghRbbai8Xbe9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbarc95fcbaha8J9c8N1:NfgiRbbag9cjjjjjw:dg8J9qE86bbarc96fcbaia8J9c8M1:NfgiRbbag9cjjjjjl:dg8J9qE86bbarc97fcbaia8J9c8L1:NfgiRbbag9cjjjjjd:dg8J9qE86bbarc98fcbaia8J9c8K1:NfgiRbbag9cjjjjje:dg8J9qE86bbarc99fcbaia8J9c8J1:NfgiRbbag9cjjjj;ab:dg8J9qE86bbarc9:fcbaia8J9cg1:NfgiRbbag9cjjjja:dg8J9qE86bbarcufcbaia8J9ch1:NfgiRbbag9cjjjjz:dgg9qE86bbaiag9ca1:NfhixikaraiRblaiRbbghco4g8Ka8KciSg8KE86bbaqaofgrcGfaiclfa8Kfg8KRbbahcl4ciGg8La8LciSg8LE86bbarcVfa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc7fa8Ka8Lfg8KRbbahciGghahciSghE86bbarctfa8Kahfg8KRbbaiRbeghco4g8La8LciSg8LE86bbarc91fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc4fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc93fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc94fa8Kahfg8KRbbaiRbdghco4g8La8LciSg8LE86bbarc95fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc96fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc97fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc98fa8KahfghRbbaiRbigico4g8Ka8KciSg8KE86bbarc99faha8KfghRbbaicl4ciGg8Ka8KciSg8KE86bbarc9:faha8KfghRbbaicd4ciGg8Ka8KciSg8KE86bbarcufaha8KfgrRbbaiciGgiaiciSgiE86bbaraifhixdkaraiRbwaiRbbghcl4g8Ka8KcsSg8KE86bbaqaofgrcGfaicwfa8Kfg8KRbbahcsGghahcsSghE86bbarcVfa8KahfghRbbaiRbeg8Kcl4g8La8LcsSg8LE86bbarc7faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarctfaha8KfghRbbaiRbdg8Kcl4g8La8LcsSg8LE86bbarc91faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc4faha8KfghRbbaiRbig8Kcl4g8La8LcsSg8LE86bbarc93faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc94faha8KfghRbbaiRblg8Kcl4g8La8LcsSg8LE86bbarc95faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc96faha8KfghRbbaiRbvg8Kcl4g8La8LcsSg8LE86bbarc97faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc98faha8KfghRbbaiRbog8Kcl4g8La8LcsSg8LE86bbarc99faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc9:faha8KfghRbbaiRbrgicl4g8Ka8KcsSg8KE86bbarcufaha8KfgrRbbaicsGgiaicsSgiE86bbaraifhixekarai8Pbw83bwarai8Pbb83bbaiczfhikdnaoaC9pmbalcdfhlaoczfhraPai9RcL0mekkaoaC6moaimexokaCmva8FTmvkaqaAfhqa8Ecefg8Ecl9hmbkdndndndnawTmbasa8Acd4fRbbgociGPlbedrbkaATmdaza8Afh8Fazcj;cbfhhcbh8EaEhaina8FRbbhraahocbhlinaoahalfRbbgqce4cbaqceG9R7arfgr86bbaoadfhoaAalcefgl9hmbkaacefhaa8Fcefh8FahaAfhha8Ecefg8Ecl9hmbxikkaATmeaza8Afhaazcj;cbfhhcbhoceh8EaYh8FinaEaofhlaa8Vbbhrcbhoinala8FaofRbbcwtahaofRbbgqVc;:FiGce4cbaqceG9R7arfgr87bbaladfhlaLaocefgofmbka8FaQfh8FcdhoaacdfhaahaQfhha8EceGhlcbh8EalmbxdkkaATmbaocl4h8Eaza8AfRbbhqcwhoa3hlinalRbbaotaqVhqalcefhlaocwfgoca9hmbkcbhhaEh8FaYhainazcj;cbfahfRbbhrcwhoaahlinalRbbaotarVhralaAfhlaocwfgoca9hmbkara8E94aq7hqcbhoa8Fhlinalaqao486bbalcefhlaocwfgoca9hmbka8Fadfh8FaacefhaahcefghaA9hmbkkaEclfhEa3clfh3a8Aclfg8Aad6mbkaXazcjdfaAad2z:jjjjb8AazazcjdfaAcufad2fadz:jjjjb8AaAaOfhOaihxaimbkc9:hoxdkcbc99aPax9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaok:ysezu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgDce0mbavc;abfcFecjez:kjjjb8Aav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhqaicefgwarfhldnaeTmbcmcsaDceSEhkcbhxcbhmcbhrcbhicbhoindnalaq9nmbc9:hoxikdndnawRbbgDc;Ve0mbavc;abfaoaDcu7gPcl4fcsGcitfgsydlhzasydbhHdndnaDcsGgsak9pmbavaiaPfcsGcdtfydbaxasEhDaxasTgOfhxxekdndnascsSmbcehOasc987asamffcefhDxekalcefhDal8SbbgscFeGhPdndnascu9mmbaDhlxekalcvfhlaPcFbGhPcrhsdninaD8SbbgOcFbGastaPVhPaOcu9kmeaDcefhDascrfgsc8J9hmbxdkkaDcefhlkcehOaPce4cbaPceG9R7amfhDkaDhmkavc;abfaocitfgsaDBdbasazBdlavaicdtfaDBdbavc;abfaocefcsGcitfgsaHBdbasaDBdlaocdfhoaOaifhidnadcd9hmbabarcetfgsaH87ebasclfaD87ebascdfaz87ebxdkabarcdtfgsaHBdbascwfaDBdbasclfazBdbxekdnaDcpe0mbavaiaqaDcsGfRbbgscl4gP9RcsGcdtfydbaxcefgOaPEhDavaias9RcsGcdtfydbaOaPTgzfgOascsGgPEhsaPThPdndnadcd9hmbabarcetfgHax87ebaHclfas87ebaHcdfaD87ebxekabarcdtfgHaxBdbaHcwfasBdbaHclfaDBdbkavaicdtfaxBdbavc;abfaocitfgHaDBdbaHaxBdlavaicefgicsGcdtfaDBdbavc;abfaocefcsGcitfgHasBdbaHaDBdlavaiazfgicsGcdtfasBdbavc;abfaocdfcsGcitfgDaxBdbaDasBdlaocifhoaiaPfhiaOaPfhxxekaxcbalRbbgsEgHaDc;:eSgDfhOascsGhAdndnascl4gCmbaOcefhzxekaOhzavaiaC9RcsGcdtfydbhOkdndnaAmbazcefhxxekazhxavaias9RcsGcdtfydbhzkdndnaDTmbalcefhDxekalcdfhDal8SbegPcFeGhsdnaPcu9kmbalcofhHascFbGhscrhldninaD8SbbgPcFbGaltasVhsaPcu9kmeaDcefhDalcrfglc8J9hmbkaHhDxekaDcefhDkasce4cbasceG9R7amfgmhHkdndnaCcsSmbaDhsxekaDcefhsaD8SbbglcFeGhPdnalcu9kmbaDcvfhOaPcFbGhPcrhldninas8SbbgDcFbGaltaPVhPaDcu9kmeascefhsalcrfglc8J9hmbkaOhsxekascefhskaPce4cbaPceG9R7amfgmhOkdndnaAcsSmbashlxekascefhlas8SbbgDcFeGhPdnaDcu9kmbascvfhzaPcFbGhPcrhDdninal8SbbgscFbGaDtaPVhPascu9kmealcefhlaDcrfgDc8J9hmbkazhlxekalcefhlkaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabarcetfgDaH87ebaDclfaz87ebaDcdfaO87ebxekabarcdtfgDaHBdbaDcwfazBdbaDclfaOBdbkavc;abfaocitfgDaOBdbaDaHBdlavaicdtfaHBdbavc;abfaocefcsGcitfgDazBdbaDaOBdlavaicefgicsGcdtfaOBdbavc;abfaocdfcsGcitfgDaHBdbaDazBdlavaiaCTaCcsSVfgicsGcdtfazBdbaiaATaAcsSVfhiaocifhokawcefhwaocsGhoaicsGhiarcifgrae6mbkkcbc99alaqSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk:4ioiue99dud99dud99dnaeTmbcbhiabhlindndnal8Uebgv:YgoJ:ji:1Salcof8UebgrciVgw:Y:vgDNJbbbZJbbb:;avcu9kEMgq:lJbbb9p9DTmbaq:Ohkxekcjjjj94hkkalclf8Uebhvalcdf8UebhxalarcefciGcetfak87ebdndnax:YgqaDNJbbbZJbbb:;axcu9kEMgm:lJbbb9p9DTmbam:Ohxxekcjjjj94hxkabaiarciGgkfcd7cetfax87ebdndnav:YgmaDNJbbbZJbbb:;avcu9kEMgP:lJbbb9p9DTmbaP:Ohvxekcjjjj94hvkalarcufciGcetfav87ebdndnawaw2:ZgPaPMaoaoN:taqaqN:tamamN:tgoJbbbbaoJbbbb9GE:raDNJbbbZMgD:lJbbb9p9DTmbaD:Ohrxekcjjjj94hrkalakcetfar87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2gdTmbinababydbgecwtcw91:Yaece91cjjj98Gcjjj;8if::NUdbabclfhbadcufgdmbkkk:Tvirud99eudndnadcl9hmbaeTmeindndnabRbbgiabcefgl8Sbbgvabcdfgo8Sbbgrf9R:YJbbuJabcifgwRbbgdce4adVgDcd4aDVgDcl4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax86bbdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao86bbdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai86bbdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad86bbabclfhbaecufgembxdkkaeTmbindndnab8Vebgiabcdfgl8Uebgvabclfgo8Uebgrf9R:YJbFu9habcofgw8Vebgdce4adVgDcd4aDVgDcl4aDVgDcw4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax87ebdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao87ebdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai87ebdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad87ebabcwfhbaecufgembkkk9teiucbcbyd:K:G:cjbgeabcifc98GfgbBd:K:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkk83dbcj:Gdk8Kbbbbdbbblbbbwbbbbbbbebbbdbbblbbbwbbbbc:K:Gdkl8W:qbb",e="b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuixkbbebeeddddilve9Weeeviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WbwY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbDl79IV9Rbqq:W9Dklbzik94evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaeai86b:q:W:cjbaecitab8Piw83i:q:G:cjbaecefgecjd9hmbkk:JBl8Aud97dur978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaialfgxar9RhodnadTgmmbavaoad;8qbbkaicefhPcj;abad9Uc;WFbGcjdadca0EhsdndndnadTmbaoadfhzcbhHinaeaH9nmdaxaP9RaD6miabaHad2fhOaPaDfhAasaeaH9RaHasfae6EgCcsfgocl4cifcd4hXavcj;cbfaoc9WGgQcetfhLavcj;cbfaQci2fhKavcj;cbfaQfhYcbh8Aaoc;ab6hEincbh3dnawTmbaPa8Acd4fRbbh3kcbh5avcj;cbfh8Eindndndndna3a5cet4ciGgoc9:fPdebdkaxaA9RaQ6mwdnaQTmbavcj;cbfa5aQ2faAaQ;8qbbkaAaCfhAxdkaQTmeavcj;cbfa5aQ2fcbaQ;8kbxekaxaA9RaX6moaoclVcbawEhraAaXfhocbhidnaEmbaxao9Rc;Gb6mbcbhlina8EalfhidndndndndndnaAalco4fRbbgqciGarfPDbedibledibkaipxbbbbbbbbbbbbbbbbpklbxlkaiaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaoclffagRb:q:W:cjbfhoxikaiaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaocwffagRb:q:W:cjbfhoxdkaiaopbbbpklbaoczfhoxekaiaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbahaocdffagRb:q:W:cjbfhokdndndndndndnaqcd4ciGarfPDbedibledibkaiczfpxbbbbbbbbbbbbbbbbpklbxlkaiczfaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaoclffagRb:q:W:cjbfhoxikaiczfaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaocwffagRb:q:W:cjbfhoxdkaiczfaopbbbpklbaoczfhoxekaiczfaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbahaocdffagRb:q:W:cjbfhokdndndndndndnaqcl4ciGarfPDbedibledibkaicafpxbbbbbbbbbbbbbbbbpklbxlkaicafaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaoclffagRb:q:W:cjbfhoxikaicafaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaocwffagRb:q:W:cjbfhoxdkaicafaopbbbpklbaoczfhoxekaicafaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbahaocdffagRb:q:W:cjbfhokdndndndndndnaqco4arfPDbedibledibkaic8Wfpxbbbbbbbbbbbbbbbbpklbxlkaic8Wfaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbaiaoclffaqRb:q:W:cjbfhoxikaic8Wfaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbaiaocwffaqRb:q:W:cjbfhoxdkaic8Wfaopbbbpklbaoczfhoxekaic8WfaopbbdaoRbbgicitpbi:q:G:cjbaiRb:q:W:cjbgipsaoRbegqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbaiaocdffaqRb:q:W:cjbfhokalc;abfhialcjefaQ0meaihlaxao9Rc;Fb0mbkkdnaiaQ9pmbaici4hlinaxao9RcK6mwa8EaifhqdndndndndndnaAaico4fRbbalcoG4ciGarfPDbedibledibkaqpxbbbbbbbbbbbbbbbbpkbbxlkaqaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spkbbahaoclffagRb:q:W:cjbfhoxikaqaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spkbbahaocwffagRb:q:W:cjbfhoxdkaqaopbbbpkbbaoczfhoxekaqaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpkbbahaocdffagRb:q:W:cjbfhokalcdfhlaiczfgiaQ6mbkkaohAaoTmoka8EaQfh8Ea5cefg5cl9hmbkdndndndnawTmbaza8Acd4fRbbglciGPlbedwbkaQTmdavcjdfa8Afhlava8Afpbdbh8Jcbhoinalavcj;cbfaofpblbg8KaYaofpblbg8LpmbzeHdOiAlCvXoQrLg8MaLaofpblbg8NaKaofpblbgypmbzeHdOiAlCvXoQrLg8PpmbezHdiOAlvCXorQLg8Fcep9Ta8Fpxeeeeeeeeeeeeeeeegap9op9Hp9rg8Fa8Jp9Ug8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9Abbbaladfgla8Ja8Ma8PpmwDKYqk8AExm35Ps8E8Fg8Fcep9Ta8Faap9op9Hp9rg8Fp9Ug8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9Abbbaladfgla8Ja8Ka8LpmwKDYq8AkEx3m5P8Es8Fg8Ka8NaypmwKDYq8AkEx3m5P8Es8Fg8LpmbezHdiOAlvCXorQLg8Fcep9Ta8Faap9op9Hp9rg8Fp9Ug8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9Abbbaladfgla8Ja8Ka8LpmwDKYqk8AExm35Ps8E8Fg8Fcep9Ta8Faap9op9Hp9rg8Fp9Ugap9Abbbaladfglaaa8Fa8Fpmlvorlvorlvorlvorp9Ugap9Abbbaladfglaaa8Fa8FpmwDqkwDqkwDqkwDqkp9Ugap9Abbbaladfglaaa8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9AbbbaladfhlaoczfgoaQ6mbxikkaQTmeavcjdfa8Afhlava8Afpbdbh8Jcbhoinalavcj;cbfaofpblbg8KaYaofpblbg8LpmbzeHdOiAlCvXoQrLg8MaLaofpblbg8NaKaofpblbgypmbzeHdOiAlCvXoQrLg8PpmbezHdiOAlvCXorQLg8Fcep:nea8Fpxebebebebebebebebgap9op:bep9rg8Fa8Jp:oeg8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9Abbbaladfgla8Ja8Ma8PpmwDKYqk8AExm35Ps8E8Fg8Fcep:nea8Faap9op:bep9rg8Fp:oeg8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9Abbbaladfgla8Ja8Ka8LpmwKDYq8AkEx3m5P8Es8Fg8Ka8NaypmwKDYq8AkEx3m5P8Es8Fg8LpmbezHdiOAlvCXorQLg8Fcep:nea8Faap9op:bep9rg8Fp:oeg8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9Abbbaladfgla8Ja8Ka8LpmwDKYqk8AExm35Ps8E8Fg8Fcep:nea8Faap9op:bep9rg8Fp:oegap9Abbbaladfglaaa8Fa8Fpmlvorlvorlvorlvorp:oegap9Abbbaladfglaaa8Fa8FpmwDqkwDqkwDqkwDqkp:oegap9Abbbaladfglaaa8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9AbbbaladfhlaoczfgoaQ6mbxdkkaQTmbcbhocbalcl4gl9Rc8FGhiavcjdfa8Afhrava8Afpbdbhainaravcj;cbfaofpblbg8JaYaofpblbg8KpmbzeHdOiAlCvXoQrLg8LaLaofpblbg8MaKaofpblbg8NpmbzeHdOiAlCvXoQrLgypmbezHdiOAlvCXorQLg8Faip:Rea8Falp:Tep9qg8Faap9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9Abbbaradfgraaa8LaypmwDKYqk8AExm35Ps8E8Fg8Faip:Rea8Falp:Tep9qg8Fp9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9Abbbaradfgraaa8Ja8KpmwKDYq8AkEx3m5P8Es8Fg8Ja8Ma8NpmwKDYq8AkEx3m5P8Es8Fg8KpmbezHdiOAlvCXorQLg8Faip:Rea8Falp:Tep9qg8Fp9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9Abbbaradfgraaa8Ja8KpmwDKYqk8AExm35Ps8E8Fg8Faip:Rea8Falp:Tep9qg8Fp9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9AbbbaradfhraoczfgoaQ6mbkka8Aclfg8Aad6mbkdnaCad2goTmbaOavcjdfao;8qbbkdnammbavavcjdfaCcufad2fad;8qbbkaCaHfhHc9:hoaAhPaAmbxlkkaeTmbaDalfhrcbhocuhlinaralaD9RglfaD6mdasaeao9Raoasfae6Eaofgoae6mbkaial9RhPkcbc99axaP9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaokwbz:bjjjbkNsezu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgDce0mbavc;abfcFecje;8kbav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhqaicefgwarfhldnaeTmbcmcsaDceSEhkcbhxcbhmcbhrcbhicbhoindnalaq9nmbc9:hoxikdndnawRbbgDc;Ve0mbavc;abfaoaDcu7gPcl4fcsGcitfgsydlhzasydbhHdndnaDcsGgsak9pmbavaiaPfcsGcdtfydbaxasEhDaxasTgOfhxxekdndnascsSmbcehOasc987asamffcefhDxekalcefhDal8SbbgscFeGhPdndnascu9mmbaDhlxekalcvfhlaPcFbGhPcrhsdninaD8SbbgOcFbGastaPVhPaOcu9kmeaDcefhDascrfgsc8J9hmbxdkkaDcefhlkcehOaPce4cbaPceG9R7amfhDkaDhmkavc;abfaocitfgsaDBdbasazBdlavaicdtfaDBdbavc;abfaocefcsGcitfgsaHBdbasaDBdlaocdfhoaOaifhidnadcd9hmbabarcetfgsaH87ebasclfaD87ebascdfaz87ebxdkabarcdtfgsaHBdbascwfaDBdbasclfazBdbxekdnaDcpe0mbavaiaqaDcsGfRbbgscl4gP9RcsGcdtfydbaxcefgOaPEhDavaias9RcsGcdtfydbaOaPTgzfgOascsGgPEhsaPThPdndnadcd9hmbabarcetfgHax87ebaHclfas87ebaHcdfaD87ebxekabarcdtfgHaxBdbaHcwfasBdbaHclfaDBdbkavaicdtfaxBdbavc;abfaocitfgHaDBdbaHaxBdlavaicefgicsGcdtfaDBdbavc;abfaocefcsGcitfgHasBdbaHaDBdlavaiazfgicsGcdtfasBdbavc;abfaocdfcsGcitfgDaxBdbaDasBdlaocifhoaiaPfhiaOaPfhxxekaxcbalRbbgsEgHaDc;:eSgDfhOascsGhAdndnascl4gCmbaOcefhzxekaOhzavaiaC9RcsGcdtfydbhOkdndnaAmbazcefhxxekazhxavaias9RcsGcdtfydbhzkdndnaDTmbalcefhDxekalcdfhDal8SbegPcFeGhsdnaPcu9kmbalcofhHascFbGhscrhldninaD8SbbgPcFbGaltasVhsaPcu9kmeaDcefhDalcrfglc8J9hmbkaHhDxekaDcefhDkasce4cbasceG9R7amfgmhHkdndnaCcsSmbaDhsxekaDcefhsaD8SbbglcFeGhPdnalcu9kmbaDcvfhOaPcFbGhPcrhldninas8SbbgDcFbGaltaPVhPaDcu9kmeascefhsalcrfglc8J9hmbkaOhsxekascefhskaPce4cbaPceG9R7amfgmhOkdndnaAcsSmbashlxekascefhlas8SbbgDcFeGhPdnaDcu9kmbascvfhzaPcFbGhPcrhDdninal8SbbgscFbGaDtaPVhPascu9kmealcefhlaDcrfgDc8J9hmbkazhlxekalcefhlkaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabarcetfgDaH87ebaDclfaz87ebaDcdfaO87ebxekabarcdtfgDaHBdbaDcwfazBdbaDclfaOBdbkavc;abfaocitfgDaOBdbaDaHBdlavaicdtfaHBdbavc;abfaocefcsGcitfgDazBdbaDaOBdlavaicefgicsGcdtfaOBdbavc;abfaocdfcsGcitfgDaHBdbaDazBdlavaiaCTaCcsSVfgicsGcdtfazBdbaiaATaAcsSVfhiaocifhokawcefhwaocsGhoaicsGhiarcifgrae6mbkkcbc99alaqSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk;Toio97eue97aec98Ghedndnadcl9hmbaeTmecbhdinababpbbbgicKp:RecKp:Sep;6eglaicwp:RecKp:Sep;6ealp;Geaiczp:RecKp:Sep;6egvp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgwp9op9rp;Keglpxbb;:9cbb;:9cbb;:9cbb;:9calalp;Meaoaop;Meavaravawp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFbbbFbbbFbbbFbbbp9oaipxbbbFbbbFbbbFbbbFp9op9qalavp;Mearp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaoavp;Mearp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgDaDpbbbgipxbbbbbbFFbbbbbbFFgwp9oabpbbbgoaipmbediwDqkzHOAKY8AEgvczp:Reczp:Sep;6eglaoaipmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eavczp:Sep;6egvp;Gealp;Gep;Kep;Legipxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgqp9op9rp;Keglpxb;:FSb;:FSb;:FSb;:FSalalp;Meaiaip;Meavaravaqp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbp9oaiavp;Mearp;Keczp:Rep9qgialavp;Mearp;KepxFFbbFFbbFFbbFFbbp9oglpmwDKYqk8AExm35Ps8E8Fp9qpkbbabaoawp9oaialpmbezHdiOAlvCXorQLp9qpkbbabcafhbadclfgdae6mbkkk;2ileue97euo97dnaec98GgiTmbcbheinabcKfpx:ji:1S:ji:1S:ji:1S:ji:1SabpbbbglabczfgvpbbbgopmlvorxmPsCXQL358E8Fgrczp:Segwpxibbbibbbibbbibbbp9qp;6egDp;NegqaDaDp;MegDaDp;KealaopmbediwDqkzHOAKY8AEgDczp:Reczp:Sep;6eglalp;MeaDczp:Sep;6egoaop;Mearczp:Reczp:Sep;6egrarp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jep;Mepxbbn0bbn0bbn0bbn0gDp;KepxFFbbFFbbFFbbFFbbgkp9oaqaop;MeaDp;Keczp:Rep9qgoaqalp;MeaDp;Keakp9oaqarp;MeaDp;Keczp:Rep9qgDpmwDKYqk8AExm35Ps8E8Fglp5eawclp:RegqpEi:T:j83ibavalp5baqpEd:T:j83ibabcwfaoaDpmbezHdiOAlvCXorQLgDp5eaqpEe:T:j83ibabaDp5baqpEb:T:j83ibabcafhbaeclfgeai6mbkkkuee97dnadcd4ae2c98GgeTmbcbhdinababpbbbgicwp:Recwp:Sep;6eaicep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepkbbabczfhbadclfgdae6mbkkk:Sodw97euaec98Ghedndnadcl9hmbaeTmecbhdinabpxbbuJbbuJbbuJbbuJabpbbbgicKp:TeglaicYp:Tep9qgvcdp:Teavp9qgvclp:Teavp9qgop;6ep;Negvaicwp:RecKp:SegraipxFbbbFbbbFbbbFbbbgwp9ogDp:Uep;6ep;Mepxbbn0bbn0bbn0bbn0gqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9oavaDarp:Xeaiczp:RecKp:Segip:Uep;6ep;Meaqp;Keawp9op9qavaDaraip:Uep:Xep;6ep;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qavaoalcep:Rep9oalpxebbbebbbebbbebbbp9op9qp;6ep;Meaqp;KecKp:Rep9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgkpxbFu9hbFu9hbFu9hbFu9habpbbbglakpbbbgrpmlvorxmPsCXQL358E8Fgvczp:TegqavcHp:Tep9qgicdp:Teaip9qgiclp:Teaip9qgicwp:Teaip9qgop;6ep;NegialarpmbediwDqkzHOAKY8AEgDpxFFbbFFbbFFbbFFbbglp9ograDczp:Segwp:Ueavczp:Reczp:SegDp:Xep;6ep;Mepxbbn0bbn0bbn0bbn0gvp;Kealp9oaiarawaDp:Uep:Xep;6ep;Meavp;Keczp:Rep9qgwaiaoaqcep:Rep9oaqpxebbbebbbebbbebbbp9op9qp;6ep;Meavp;Keczp:ReaiaDarp:Uep;6ep;Meavp;Kealp9op9qgipmwDKYqk8AExm35Ps8E8FpkbbabawaipmbezHdiOAlvCXorQLpkbbabcafhbadclfgdae6mbkkk9teiucbcbydj:G:cjbgeabcifc98GfgbBdj:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkxebcj:Gdklz:zbb",t=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,3,2,0,0,5,3,1,0,1,12,1,0,10,22,2,12,0,65,0,65,0,65,0,252,10,0,0,11,7,0,65,0,253,15,26,11]),n=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var i=WebAssembly.validate(t)?o(e):o(s),r,a=WebAssembly.instantiate(i,{}).then(function(g){r=g.instance,r.exports.__wasm_call_ctors()});function o(g){for(var b=new Uint8Array(g.length),_=0;_<g.length;++_){var y=g.charCodeAt(_);b[_]=y>96?y-97:y>64?y-39:y+4}for(var M=0,_=0;_<g.length;++_)b[M++]=b[_]<60?n[b[_]]:(b[_]-60)*64+b[++_];return b.buffer.slice(0,M)}function l(g,b,_,y,M,w,v){var S=g.exports.sbrk,C=y+3&-4,A=S(C*M),I=S(w.length),N=new Uint8Array(g.exports.memory.buffer);N.set(w,I);var O=b(A,y,M,I,w.length);if(O==0&&v&&v(A,C,M),_.set(N.subarray(A,A+y*M)),S(A-S(0)),O!=0)throw new Error("Malformed buffer data: "+O)}var c={NONE:"",OCTAHEDRAL:"meshopt_decodeFilterOct",QUATERNION:"meshopt_decodeFilterQuat",EXPONENTIAL:"meshopt_decodeFilterExp",COLOR:"meshopt_decodeFilterColor"},u={ATTRIBUTES:"meshopt_decodeVertexBuffer",TRIANGLES:"meshopt_decodeIndexBuffer",INDICES:"meshopt_decodeIndexSequence"},h=[],f=0;function d(g){var b={object:new Worker(g),pending:0,requests:{}};return b.object.onmessage=function(_){var y=_.data;b.pending-=y.count,b.requests[y.id][y.action](y.value),delete b.requests[y.id]},b}function p(g){for(var b="self.ready = WebAssembly.instantiate(new Uint8Array(["+new Uint8Array(i)+"]), {}).then(function(result) { result.instance.exports.__wasm_call_ctors(); return result.instance; });self.onmessage = "+m.name+";"+l.toString()+m.toString(),_=new Blob([b],{type:"text/javascript"}),y=URL.createObjectURL(_),M=h.length;M<g;++M)h[M]=d(y);for(var M=g;M<h.length;++M)h[M].object.postMessage({});h.length=g,URL.revokeObjectURL(y)}function x(g,b,_,y,M){for(var w=h[0],v=1;v<h.length;++v)h[v].pending<w.pending&&(w=h[v]);return new Promise(function(S,C){var A=new Uint8Array(_),I=++f;w.pending+=g,w.requests[I]={resolve:S,reject:C},w.object.postMessage({id:I,count:g,size:b,source:A,mode:y,filter:M},[A.buffer])})}function m(g){var b=g.data;self.ready.then(function(_){if(!b.id)return self.close();try{var y=new Uint8Array(b.count*b.size);l(_,_.exports[b.mode],y,b.count,b.size,b.source,_.exports[b.filter]),self.postMessage({id:b.id,count:b.count,action:"resolve",value:y},[y.buffer])}catch(M){self.postMessage({id:b.id,count:b.count,action:"reject",value:M})}})}return{ready:a,supported:!0,useWorkers:function(g){p(g)},decodeVertexBuffer:function(g,b,_,y,M){l(r,r.exports.meshopt_decodeVertexBuffer,g,b,_,y,r.exports[c[M]])},decodeIndexBuffer:function(g,b,_,y){l(r,r.exports.meshopt_decodeIndexBuffer,g,b,_,y)},decodeIndexSequence:function(g,b,_,y){l(r,r.exports.meshopt_decodeIndexSequence,g,b,_,y)},decodeGltfBuffer:function(g,b,_,y,M,w){l(r,r.exports[u[M]],g,b,_,y,r.exports[c[w]])},decodeGltfBufferAsync:function(g,b,_,y,M){return h.length>0?x(g,b,_,u[y],c[M]):a.then(function(){var w=new Uint8Array(g*b);return l(r,r.exports[u[y]],w,g,b,_,r.exports[c[M]]),w})}}})();var W_="#d39a45",Gl=class{constructor(e){this.look=e,this.sim=e.sim,this.scene=e.scene,this.shake=0,this.glow={value:1},this.wind=0,this.fast=0;let t=this.group=new Gt;t.position.set(Qe.x,Qe.floor*Qe.s-.04,Qe.z),t.rotation.y=Qe.turn,t.scale.setScalar(Qe.s),t.visible=!1,this.scene.add(t),this.metal=new zt({color:W_,metalness:.45,roughness:.38,envMap:e.shine,envMapIntensity:1.1}),this.parts(),this.smoke(),this.hatch(),this.aiming();let n=new kl;n.setMeshoptDecoder(Im),n.load("assets/steamhouse.glb",i=>this.arrive(i),void 0,i=>console.warn("steam house",i))}arrive(e){let t=this.group,n=e.scene.getObjectByName("house"),i=e.scene.getObjectByName("vane");t.add(e.scene),e.scene.updateMatrixWorld(!0);let r=this.vane=new Gt;r.position.set(.724,-.086,.459),t.add(r),r.updateMatrixWorld(!0),r.attach(i);let a=n.isMesh?n:n.getObjectByProperty("isMesh",!0),o=i.isMesh?i:i.getObjectByProperty("isMesh",!0),l=a.geometry.attributes.position,c=new Float32Array(l.count),u=new R,h=new Ae().copy(t.matrixWorld).invert().multiply(a.matrixWorld),f=[.303,.297];for(let b=0;b<l.count;b++)u.fromBufferAttribute(l,b).applyMatrix4(h),u.y>.515&&u.y<.645&&u.x<.3&&u.x>.17&&u.z>.02&&u.z<.33&&(c[b]=Math.max(0,Math.hypot(u.x-f[0],u.z-f[1])-.018));a.geometry.setAttribute("aFlag",new Ut(c,1));let d=new R().setFromMatrixScale(h),p=a.material,x={map:p.map,normalMap:p.normalMap,roughnessMap:p.roughnessMap,metalnessMap:p.metalnessMap,metalness:.5,roughness:1,envMap:this.look.shine,envMapIntensity:.9};x.map&&(x.map.anisotropy=4);let m="vec3 raw = diffuseColor.rgb; float lamp = smoothstep(.24, .36, raw.b) * smoothstep(.50, .66, raw.r) * smoothstep(.02, .10, raw.r - raw.b); diffuseColor.rgb = pow(raw, vec3(.80)) * vec3(1.16, 1.12, 1.10);",g=b=>tn(new zt(x),{key:b?"steam":"vane",uniforms:{uGlow:this.glow},vPars:b?"attribute float aFlag; uniform float uTime;":"",vMain:b?`transformed += vec3(.6, 0., .8) * sin(uTime * 5. - aFlag * 38.) * aFlag * .16 / ${d.x.toFixed(6)}; transformed.y += sin(uTime * 3.7 - aFlag * 25.) * aFlag * .05 / ${d.y.toFixed(6)};`:"",fPars:"uniform float uGlow;",color:m,end:`outgoingLight += diffuseColor.rgb * vec3(.10, .11, .14) + ${se("#ffd98a")} * lamp * (.42 + .10 * sin(uTime * 2.3 + raw.g * 40.)) * uGlow;`});a.material=g(!0),o.material=g(!1);for(let b of[a,o])b.castShadow=b.receiveShadow=!0;t.visible=!0,this.t0=this.sim.time}parts(){let e=(x,m)=>(x.castShadow=!0,x.receiveShadow=!0,m.add(x),x),t=this.metal,n=new zt({color:"#2b6f92",roughness:.45,metalness:.3}),i=(x,m,g,b,_)=>{let y=new Gt,M=new rs,w=m*4;if(m)for(let N=0;N<w;N++){let O=(N+(N%4===0?.12:N%4===1?-.12:0))/w*Math.PI*2,P=N%4<2?x:x*.885;M[N?"lineTo":"moveTo"](Math.cos(O)*P,Math.sin(O)*P)}else M.absarc(0,0,x,0,Math.PI*2);M.closePath();let v=new nr;v.absarc(0,0,x*_,0,Math.PI*2,!0),M.holes.push(v);let S=new Ls(M,{depth:b,bevelEnabled:!0,bevelSize:x*.012,bevelThickness:x*.012,bevelSegments:1,curveSegments:28});S.translate(0,0,-b/2),e(new qe(S,t),y);let C=new kn(x*_*1.02,x*.075,b*.62);C.translate(x*_*.51,0,0);let A=new Rt(C,t,g),I=new Ae;for(let N=0;N<g;N++)A.setMatrixAt(N,I.makeRotationZ(N/g*Math.PI*2));return e(A,y),y},r=this.gear=i(.193,26,12,.026,.735);r.position.set(.205,-.5,.522),this.group.add(r);let a=e(new qe(new Ds(.119,.0042,6,48),this.metal),r);a.position.z=.006;let o=e(new qe(new Zt(.041,.046,.046,20),this.metal),r);o.rotation.x=Math.PI/2,o.position.z=.006;let l=e(new qe(new Zt(.022,.024,.03,8),n),r);l.rotation.x=Math.PI/2,l.position.z=.036;let c=this.wheel=i(.052,0,6,.012,.8);c.position.set(.012,-.612,.522),this.group.add(c);let u=e(new qe(new Kt(.011,10,8),this.metal),c);u.scale.z=1.4;let h=this.orrery=new Gt;h.position.set(.24,.497,-.193),this.group.add(h),this.rings=[.14,.118,.098].map((x,m)=>{let g=e(new qe(new Ds(x,.0048,7,52),this.metal),h);g.userData.a=m;for(let b of[1,-1])e(new qe(new Kt(.009,8,6),m===1?new zt({color:"#d8403a",roughness:.4}):this.metal),g).position.set(x*b,0,0);return g}),e(new qe(new Kt(.03,18,14),new zt({color:"#e2402f",roughness:.25,envMap:this.look.shine,emissive:"#6a1208",emissiveIntensity:.5})),h);let f=e(new qe(new Zt(.0045,.0045,.3,8),this.metal),h);f.rotation.z=.41;let d=e(new qe(new Zt(.007,.018,.075,12),this.metal),h);d.position.y=-.118;let p=e(new qe(new Kt(.03,14,10),this.metal),h);p.position.y=-.15,p.scale.y=.6}smoke(){let e=this.puffN=60,t=tn(new Qt({color:"#ffffff"}),{key:"puff",vPars:"varying vec3 vP;",vMain:"vP = position;",fPars:"varying vec3 vP;",color:"diffuseColor.rgb *= mix(vec3(.62, .70, .84), vec3(.96, .95, .93), smoothstep(-.9, .7, vP.y + vP.x * -.4));",end:"outgoingLight = outgoingLight * .62 + diffuseColor.rgb * .26;"}),n=new as(1,2),i=n.attributes.position;for(let r=0;r<i.count;r++){let a=i.getX(r),o=i.getY(r),l=i.getZ(r),c=1+.09*Math.sin(a*5+o*3)+.08*Math.sin(l*6-o*4+1);i.setXYZ(r,a*c,o*c,l*c)}this.puffs=new Rt(this.look.weld(n),t,e),this.puffs.frustumCulled=!1,this.scene.add(this.puffs),this.pf=Array.from({length:e},()=>({life:0})),this.pi=0,this.due=Qe.chimneys.map((r,a)=>a*.4),this.mouths=Qe.chimneys.map(([r,a,o,l])=>({...Qe.at(r,a,o),r:l*Qe.s}))}puff(e,t,n,i,r,a,o,l,c=1.5){this.pi=(this.pi+1)%this.puffN,Object.assign(this.pf[this.pi],{x:e,y:t,z:n,vx:i,vy:r,vz:a,r:o,life:l,max:l,grow:c,a:Math.random()*6})}hatch(){let e=Qe.hatch,t=new Gt;t.position.set(e.x,0,e.z),t.rotation.y=Qe.turn,this.scene.add(t);let n=(h,f,d=0,p=0,x=0)=>{let m=new qe(h,f);return m.position.set(d,p,x),m.castShadow=m.receiveShadow=!0,t.add(m),m},i=new zt({color:"#2f8f94",roughness:.5,metalness:.2,envMap:this.look.shine}),r=n(new Ds(.8,.105,12,40),this.metal,0,.09,0);r.rotation.x=Math.PI/2;let a=n(new Zt(.98,1.08,.1,40),i,0,.03,0);a.castShadow=!1;let o=n(new ai(.78,36),new jt({color:"#171018"}),0,.088,0);o.rotation.x=-Math.PI/2;for(let h=0;h<10;h++){let f=h/10*6.2832;n(new Kt(.045,8,6),this.metal,Math.cos(f)*.97,.1,Math.sin(f)*.97)}let l=new Is([[0,-.1,-.85],[0,.42,-1.15],[0,.62,-1.55],[0,.62,-2.3],[0,.62,-3]].map(h=>new R(...h)));n(new sr(l,24,.33,14),i);for(let h of[.12,.5,.8]){let f=n(new Ds(.345,.05,9,24),this.metal);f.position.copy(l.getPointAt(h)),f.lookAt(t.localToWorld(l.getPointAt(h).add(l.getTangentAt(h))))}let c=new rs;[[0,-.34],[.36,.04],[.15,.04],[.15,.36],[-.15,.36],[-.15,.04],[-.36,.04]].forEach(([h,f],d)=>c[d?"lineTo":"moveTo"](h,f)),c.closePath();let u=new Ls(c,{depth:.12,bevelEnabled:!0,bevelSize:.035,bevelThickness:.035,bevelSegments:3});u.translate(0,0,-.06),this.arrow=new qe(u,new zt({color:"#ffcf4a",roughness:.4,emissive:"#c97a10",emissiveIntensity:.55})),this.arrow.castShadow=!0,this.arrow.position.set(e.x,1.9,e.z),this.scene.add(this.arrow)}aiming(){this.dots=new Rt(new Kt(1,10,8),new jt({color:"#fff7dc"}),26),this.dots.frustumCulled=!1,this.dots.visible=!1,this.scene.add(this.dots);let e=new jt({color:"#fff3c0",transparent:!0,opacity:.9,depthWrite:!1});this.ring=new Gt;for(let[t,n]of[[.95,1.18],[.42,.58]]){let i=new qe(new Ja(t,n,48),e);i.rotation.x=-Math.PI/2,this.ring.add(i)}this.ring.visible=!1,this.ring.renderOrder=4,this.ring.children.forEach(t=>{t.renderOrder=4}),this.scene.add(this.ring)}happened(e){let t=Qe.mouth,n=()=>Math.random()-.5;if(e.type==="suck"&&(this.look.spray(3,18,e.x,.2,e.z,.5,.5,1.6,.05,.6,[Ee("#ffffff"),Ee("#ffe9b0")]),this.fast=1),e.type==="rumble"&&(this.shake=.6),e.type==="peek"){this.shake=0;for(let i=0;i<5;i++)this.puff(t.x+n()*.6,t.y+.1,t.z+n()*.6,n()*1.6,1+Math.random(),n()*1.6,.2,1,1)}if(e.type==="fuse"){this.shake=.35;for(let i of this.mouths)for(let r=0;r<2;r++)this.puff(i.x,i.y,i.z,n(),2.4,n(),i.r*.7,1.4,1.6)}if(e.type==="boom"){this.shake=1;for(let i=0;i<20;i++){let r=i/20*6.283,a=2.4+Math.random()*1.8;this.puff(e.x,e.y+.1,e.z,Math.cos(r)*a,.7+Math.random()*1.8,Math.sin(r)*a,.34+Math.random()*.2,1.5+Math.random()*.7,1.4)}this.look.spray(3,40,e.x,e.y+.3,e.z,.3,3.2,5,.09,1,[Ee("#ffd257"),Ee("#ff9a3c"),Ee("#fff6d8")])}}draw(e){let t=this.sim,n=t.time,i=t.cannon,r=new Ae,a=this.group;this.shake=Math.max(0,this.shake-e*1.4),this.fast+=((i?1:0)-this.fast)*(1-Math.exp(-2*e));let o=a.visible?Math.min(1,(n-this.t0)/.7):0,l=1-Math.pow(1-o,3)*Math.cos(o*5),c=this.shake*.02;a.scale.set(Qe.s,Qe.s*Math.max(.01,l),Qe.s),a.position.y=Qe.floor*Qe.s*Math.max(.01,l)-.04,a.rotation.set(Math.sin(n*47)*c*.5,Qe.turn,Math.sin(n*53+1)*c),this.spin=(this.spin||0)+e*(.32+2.6*this.fast),this.gear.rotation.z=-this.spin,this.wheel.rotation.z=this.spin*3.4,this.rings.forEach((h,f)=>{h.rotation.set(1.571+Math.sin(n*.21+f)*.35*f+f*.6,this.spin*[.8,-1.2,1.7][f]+f,0)}),this.vane&&(this.wind+=(Math.sin(n*.23)*1.1+Math.sin(n*.61+2)*.5-this.wind)*(1-Math.exp(-1.2*e)),this.vane.rotation.y=this.wind+Math.sin(n*2.1)*.05),this.glow.value=1+.8*this.fast,this.metal.emissiveIntensity=0,a.visible&&this.mouths.forEach((h,f)=>{i&&(f===0||i.phase==="aim")||(this.due[f]-=e*(1+2.5*this.fast))<0&&(this.due[f]=[1.7,1.3,1.1,1][f]*(.7+Math.random()*.6),this.puff(h.x,h.y-.05,h.z,.15,.95+Math.random()*.35,-.05,h.r*(.42+Math.random()*.2),3.6+Math.random()*1.6,1.6))}),this.pf.forEach((h,f)=>{if(h.life<=0){this.puffs.setMatrixAt(f,r.makeScale(0,0,0));return}h.life-=e;let d=1-Math.max(0,h.life)/h.max,p=Math.exp(-1.1*e);h.vx=h.vx*p+.42*e,h.vz=h.vz*p-.1*e,h.vy=h.vy*p+.42*e,h.x+=h.vx*e,h.y+=h.vy*e,h.z+=h.vz*e;let x=h.r*(.45+h.grow*Math.sqrt(d))*Math.min(1,d*9)*Math.min(1,(1-d)*2.6);r.makeRotationY(h.a+n*.2).scale(new R(x,x*.92,x)).setPosition(h.x,h.y,h.z),this.puffs.setMatrixAt(f,r)}),this.puffs.instanceMatrix.needsUpdate=!0,this.arrow.visible=!i&&a.visible,this.arrow.position.y=1.75+Math.abs(Math.sin(n*2.6))*.32,this.arrow.rotation.y=n*1.3;let u=!!i&&i.phase==="aim"&&i.t>.3;if(this.dots.visible=this.ring.visible=u,i&&i.phase==="fly"&&(this.ring.visible=!0),this.ring.visible){let h=i.target,f=(h.level?h.level(h.x,h.z):Yt.y)+.07,d=1.15+.12*Math.sin(n*6);this.ring.position.set(h.x,f,h.z),this.ring.scale.set(d,1,d),this.ring.rotation.y=n*.6}if(u){let h=t.shot(i.target),f=-(2*(h.vy*h.time+h.y+.1))/(h.time*h.time);for(let d=0;d<26;d++){let p=(d+n*1.6%1)/26*h.time,x=.075*Math.min(1,p*3)*Math.min(1,(h.time-p)*4+.3);this.dots.setMatrixAt(d,r.makeScale(x,x,x).setPosition(h.x+h.vx*p,h.y+h.vy*p+.5*f*p*p,h.z+h.vz*p))}this.dots.instanceMatrix.needsUpdate=!0}if(i&&i.phase==="fly"&&i.t>.12&&Math.random()<e*24){let h=t.p,f=.13;this.puff(h.x-h.vx*f+(Math.random()-.5)*.25,h.y+.5-h.vy*f,h.z-h.vz*f+(Math.random()-.5)*.25,0,.1,0,.1,.8,.8)}}};var Vi=(s,e,t)=>s+(e-s)*t,Rf=(s,e,t)=>Math.min(t,Math.max(e,s)),Ai=(s,e,t)=>{let n=Rf((t-s)/(e-s),0,1);return n*n*(3-2*n)},Vl=(()=>{let s=Bt(909),e=Float32Array.from({length:4096},s);return(t,n)=>e[(t&63)<<6|n&63]})(),Cf=(s,e)=>{let t=Math.floor(s),n=Math.floor(e),i=Ai(0,1,s-t),r=Ai(0,1,e-n);return Vi(Vi(Vl(t,n),Vl(t+1,n),i),Vi(Vl(t,n+1),Vl(t+1,n+1),i),r)},yr=(s,e,t=4)=>{let n=0,i=.5,r=0;for(let a=0;a<t;a++)n+=Cf(s,e)*i,r+=i,i*=.5,s=s*2.03+11.3,e=e*2.03+4.7;return n/r},nn=["#46dcff","#3dffc0","#a870ff","#ff6ec4","#ffb14a","#5a86ff"],Bs=[Wt[2],Wt[3],Wt[4],Wt[5],Wt[1]],q_="#1a1550",X_=`
varying vec3 vW; varying vec3 vN; varying vec3 vP; varying vec3 vK; uniform float uTime; uniform vec3 uHer; uniform sampler2D uNoise;
vec4 put(vec3 p, vec3 n) { mat4 m = modelMatrix;
#ifdef USE_INSTANCING
  m = m * instanceMatrix;
#endif
  vec4 w = m * vec4(p, 1.); vW = w.xyz; vN = normalize(mat3(m) * n); vP = p; vK = vec3(1.);
#ifdef USE_INSTANCING_COLOR
  vK = instanceColor;
#endif
  return projectionMatrix * viewMatrix * w; }
`,j_=`
varying vec3 vW; varying vec3 vN; varying vec3 vP; varying vec3 vK; uniform float uTime; uniform vec3 uHer; uniform float uBloom; uniform sampler2D uNoise; uniform vec4 uSteps[6];
float far(vec3 w) { return 1. - exp(-length(w - cameraPosition) * .030); }
vec3 air(vec3 c, vec3 w) { vec3 haze = mix(${se("#141046")}, ${se("#3a2a86")}, smoothstep(0., 9., w.y)) + ${se("#1b6f8c")} * .35 * smoothstep(3.5, -.5, w.y) + vec3(.5, .42, .8) * uBloom * .10; return mix(c, haze, far(w)); }
vec3 bumpW(vec3 n, vec3 p, float h) { vec3 sx = dFdx(p), sy = dFdy(p), r1 = cross(sy, n), r2 = cross(n, sx); float det = dot(sx, r1); return normalize(abs(det) * n - sign(det) * (dFdx(h) * r1 + dFdy(h) * r2)); }
float h21(vec2 p) { p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
// round points of light, one here and there in a grid; more is rarer
float speck(vec2 p, float more) { vec2 c = floor(p); float h = h21(c); vec2 o = fract(p) - .5 - (vec2(h21(c + 7.), h21(c + 13.)) - .5) * .5; return step(more, h) * smoothstep(.24, .06, length(o)); }
// the light her feet leave behind: a spot that fades and a ring that runs outwards
float trod(vec2 p) { float s = 0.; for (int i = 0; i < 6; i++) { float age = uTime - uSteps[i].z; if (age > 3.) continue; float r = distance(p, uSteps[i].xy); s += exp(-age * 1.5) * (smoothstep(.62, .05, r) + .75 * smoothstep(.16, 0., abs(r - age * 1.25))); } return s; }
`,K_=`
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`,Wl=class{constructor(e){this.look=e,this.sim=e.sim,this.on=!1;let t=this.scene=new Li;t.background=Ee("#0d0a2c"),this.U={uTime:Hi,uNoise:Ju,uHer:{value:new R(0,-99,0)},uBloom:{value:0},uSteps:{value:Array.from({length:6},()=>new _t(0,0,-99,0))}},this.stepN=0;let n=this.sun=new us("#9f9bff",.9);n.castShadow=!0,n.shadow.mapSize.set(1024,1024);let i=n.shadow.camera;i.left=i.bottom=-4,i.right=i.top=4,i.near=1,i.far=24,n.shadow.bias=-6e-4,n.shadow.normalBias=.03,t.add(n,n.target,new ar("#6a5ce8","#1f8a8e",1)),t.environment=e.scene.environment,t.environmentIntensity=.1,t.fog=new ts(q_,14,60),this.lamps=this.places(),this.halos=[],this.rock(),this.floor(),this.crystals(),this.mushrooms(),this.roof(),this.plants(),this.streams(),this.lake(),this.lotus(),this.jellies(),this.starlets(),this.halo(),this.dust()}mat(e,t,n={},i={}){return new wn({uniforms:{...this.U,...n},vertexShader:X_+e,fragmentShader:j_+t+K_,...i})}add(e,t,n=0){let i=new qe(e,t);return i.renderOrder=n,i.frustumCulled=!1,this.scene.add(i),i}many(e,t,n,i=0){let r=new Rt(e,t,n.length),a=new Ae;return n.forEach((o,l)=>{r.setMatrixAt(l,a.compose(o.p,o.q||new ut,o.s)),r.setColorAt(l,o.c||Ee("#ffffff"))}),r.renderOrder=i,r.frustumCulled=!1,this.scene.add(r),r}geo(e){let t=new rt;for(let n in e)n!=="index"&&t.setAttribute(n,new Re(e[n][0],e[n][1]));return e.index&&t.setIndex(e.index),t}places(){let e=[],t=(n,i,r,a,o,l=1)=>e.push({x:n,y:i,z:r,r:a,c:Ee(o).multiplyScalar(l),hex:o});return oe.crystals.forEach((n,i)=>t(n.x*.95,1.2*n.s,n.z*.95,3.4*n.s,this.crystalHue(i),.95)),oe.shrooms.forEach((n,i)=>t(n.x*.97,n.h*.8,n.z*.97,3.6,this.shroomHue(i),.9)),oe.caps.forEach((n,i)=>t(n.x,n.h*.7,n.z,2.2+n.r,["#ffb14a","#3dffc0","#ff6ec4"][i],.95)),t(oe.holes.honey.x,4.5,oe.holes.honey.z,3.6,"#ffb23c",1.1),t(oe.holes.sand.x,4.5,oe.holes.sand.z,3.6,"#ffd9a0",.55),t(oe.holes.rainbow.x,4.5,oe.holes.rainbow.z,3.6,"#ff9adf",.5),t(0,1,0,3.4,"#8fd8ff",1),e}crystalHue(e){return[nn[0],nn[2],nn[4],nn[3],nn[0],nn[5],nn[2],nn[1],nn[3],nn[0]][e]}shroomHue(e){return[nn[1],nn[3],nn[0],nn[2],nn[0],nn[1],nn[2],nn[3]][e]}lightAt(e,t,n,i=0,r=0,a=0){let o=0,l=0,c=0,u=0,h=0,f=0;for(let p of this.lamps){let x=p.x-e,m=p.y-t,g=p.z-n,b=x*x+m*m+g*g,_=Math.sqrt(b)+1e-4,y=1/(1+b/(p.r*p.r)*2.2)**2*(i||r||a?.35+.65*Math.max(0,(x*i+m*r+g*a)/_*.6+.4):1);o+=p.c.r*y,l+=p.c.g*y,c+=p.c.b*y;let M=y*(p.c.r+p.c.g+p.c.b);u+=x/_*M,h+=m/_*M,f+=g/_*M}let d=Math.hypot(u,h,f)||1;return[o,l,c,u/d,h/d,f/d]}bake(e){let t=e.attributes.position,n=e.attributes.normal,i=[],r=[];for(let a=0;a<t.count;a++){let o=this.lightAt(t.getX(a),t.getY(a),t.getZ(a),n.getX(a),n.getY(a),n.getZ(a));i.push(o[0],o[1],o[2]),r.push(o[3],o[4],o[5])}return e.setAttribute("aLight",new Re(i,3)),e.setAttribute("aFrom",new Re(r,3)),e}rock(){let n=[],i=[],r=new R;for(let f=0;f<=70;f++)for(let d=0;d<=220;d++){let p=d%220/220*Math.PI*2,x=f/70*Math.PI/2,m=Math.sqrt(Math.max(0,Math.cos(x))),g=oe.wall(p),b=10.8*Math.sin(x)**1.2,_=Math.cos(p),y=Math.sin(p),M=[_*5,y*5],w=Math.abs(Math.sin(p*15+5*Cf(M[0]*.5+9,b*.16+y)))**.6,v=yr(M[0]*.7+20,M[1]*.7+b*.35+20,3),S=yr(M[0]*2.6+40,M[1]*2.6+b*1.1+40,3),C=Ai(.98,.5,m),A=Math.min(1.35,.05+v*.95+w*.42*Ai(.4,3,b)+S*.35),I=Math.max(0,g*m-A*(.35+.65*m)),N=C*(Math.max(0,yr(_*m*9+60,y*m*9+60,3)-.52)*5.2);n.push(_*I,Math.max(-.4,b-A*.55*(1-m)-N+(f===0?-.4:0)),y*I)}for(let f=0;f<70;f++)for(let d=0;d<220;d++){let p=f*221+d,x=p+220+1;i.push(p,p+1,x,x,p+1,x+1)}let a=this.geo({position:[n,3],index:i});a.computeVertexNormals();{let f=a.attributes.normal;for(let p=0;p<=70;p++){let x=p*221,m=x+220;r.set(f.getX(x)+f.getX(m),f.getY(x)+f.getY(m),f.getZ(x)+f.getZ(m)).normalize(),f.setXYZ(x,r.x,r.y,r.z),f.setXYZ(m,r.x,r.y,r.z)}let d=Math.floor(70*.3)*221;if(f.getX(d)*n[d*3]+f.getZ(d)*n[d*3+2]>0)for(let p=0;p<f.count;p++)f.setXYZ(p,-f.getX(p),-f.getY(p),-f.getZ(p))}this.bake(a),this.rockMat=this.mat("attribute vec3 aLight; attribute vec3 aFrom; varying vec3 vL; varying vec3 vD; void main() { vL = aLight; vD = aFrom; gl_Position = put(position, normal); }",`varying vec3 vL; varying vec3 vD; void main() {
      vec3 n = normalize(vN), an = abs(n); an /= an.x + an.y + an.z; vec4 t1 = texture2D(uNoise, vW.zy * .16) * an.x + texture2D(uNoise, vW.xz * .16) * an.y + texture2D(uNoise, vW.xy * .16) * an.z, t2 = texture2D(uNoise, vW.zy * .62) * an.x + texture2D(uNoise, vW.xz * .62) * an.y + texture2D(uNoise, vW.xy * .62) * an.z;
      n = bumpW(n, vW, (t2.r * .10 + t2.g * .05 + t1.r * .18)); float wrap = dot(n, normalize(vD)) * .5 + .5; vec3 stone = mix(${se("#38306e")}, ${se("#7a68b4")}, t1.r * .5 + t2.g * .5);
      vec3 c = stone * (vL * (.25 + 1.05 * wrap * wrap) * 1.5 + ${se("#2a2378")} * (.35 + .4 * n.y * .5 + .2)) ;
      // threads of ore that glow, with a pulse wandering along them
      float vein = smoothstep(.030, .0, abs(t1.a - .5)) * smoothstep(.45, .62, t1.r) , beat = .35 + .65 * smoothstep(.2, 1., sin(uTime * .55 - vW.y * .9 + t1.g * 9.)); c += mix(${se("#35e0ff")}, ${se("#b06bff")}, smoothstep(.4, .6, t2.a)) * vein * beat * .85;
      vec2 gp = floor((vW.xy + vW.zx * 1.7) * 26.); float gl = step(.9965, h21(gp)); c += vec3(.8, .9, 1.) * gl * pow(.5 + .5 * sin(uTime * 1.7 + h21(gp + 3.) * 40.), 6.) * smoothstep(16., 4., distance(vW, cameraPosition)) * 1.6;
      c += stone * vec3(.75, .66, 1.) * uBloom * .9 * smoothstep(12., 0., length(vW.xz)); gl_FragColor = vec4(air(c, vW), 1.);`,{},{side:Ct}),this.shell=this.add(a,this.rockMat);let o=new tr(1,1,9,6,!0);{let f=o.attributes.position;for(let d=0;d<f.count;d++){let p=.5-f.getY(d),x=(.35+.65*p)*(1+.16*Math.sin(f.getY(d)*21));f.setXYZ(d,f.getX(d)*x,f.getY(d)-.5,f.getZ(d)*x)}o.computeVertexNormals()}let l=Bt(5),c=[],u=new ut().setFromAxisAngle(new R(1,0,0),Math.PI),h=(f,d,p)=>new R(f,d,p);this.tips=[];for(let f=0;f<120&&c.length<74;f++){let d=l()*6.283,p=Math.sqrt(l())*10.6,x=Math.cos(d)*p,m=Math.sin(d)*p;if(p<1.6||Object.values(oe.holes).some(M=>Math.hypot(M.x-x,M.z-m)<1.6)||Math.hypot(x-8.5,m+5.9)<2.4||Math.hypot(x+5.5,m+6.2)<1.8)continue;let g=oe.ceiling(x,m)-.25,b=Math.min(g-5.2,.9+l()*l()*3.6),_=.14+b*.1;if(b<.5)continue;let y=this.lightAt(x,g-b*.6,m);c.push({p:h(x,g,m),q:u,s:h(_,b,_),c:new Fe(y[0],y[1],y[2])}),l()<.6&&this.tips.push([x,g-b,m])}for(let f=0;f<60;f++){let d=l()*6.283,p=oe.wall(d)-.7-l()*1.1,x=Math.cos(d)*p,m=Math.sin(d)*p,g=.5+l()*l()*2.4;if(oe.solids.some(_=>Math.hypot(_.x-x,_.z-m)<1.1))continue;let b=this.lightAt(x,g*.5,m);c.push({p:h(x,oe.ground(x,m)+g-.1,m),q:null,s:h(.16+g*.17,g,.16+g*.17),c:new Fe(b[0],b[1],b[2])})}this.many(o,this.mat("void main() { gl_Position = put(position, normal); }",`void main() { vec3 n = normalize(vN), V = normalize(cameraPosition - vW); vec4 t = texture2D(uNoise, vec2(atan(vP.x, vP.z) * .4, vW.y * .5)); vec3 stone = mix(${se("#3c3476")}, ${se("#8a78c4")}, t.r); float rim = pow(1. - abs(dot(n, V)), 2.); vec3 c = stone * (vK * (.55 + .5 * t.g + .4 * n.y) * 1.3 + ${se("#2a2378")} * .6) + vK * rim * .30; gl_FragColor = vec4(air(c, vW), 1.);`,{},{side:Ct}),c)}floor(){let n=.16705882352941176,i=[],r=[],a=[],o=[];for(let u=0;u<=170;u++)for(let h=0;h<=170;h++){let f=-14.2+h*n,d=-14.2+u*n,p=oe.ground(f,d),x=oe.inside(f,d);i.push(f,p+(x<0?Math.min(2,-x)*.8:0),d);let m=oe.holes,g=[m.honey,m.sand,m.rainbow].map(b=>Ai(2.1,.9,Math.hypot(f-b.x,d-b.z)+(Cf(f*1.7,d*1.7)-.5)*.9));a.push(...g),o.push(oe.lake.inside(f,d))}for(let u=0;u<170;u++)for(let h=0;h<170;h++){let f=u*171+h,d=f+170+1;oe.inside(i[f*3],i[f*3+2])>-1.2&&r.push(f,d,f+1,d,d+1,f+1)}let l=this.geo({position:[i,3],aHeap:[a,3],aShore:[o,1],index:r});l.computeVertexNormals(),this.bake(l);let c=Gn.layers.map(u=>se(Wt[u]));this.ground=this.add(l,this.mat("attribute vec3 aLight; attribute vec3 aFrom; attribute vec3 aHeap; attribute float aShore; varying vec3 vL; varying vec3 vD; varying vec3 vH; varying float vS; void main() { vL = aLight; vD = aFrom; vH = aHeap; vS = aShore; gl_Position = put(position, normal); }",`varying vec3 vL; varying vec3 vD; varying vec3 vH; varying float vS; void main() {
      vec4 a = texture2D(uNoise, vW.xz * .11), b = texture2D(uNoise, vW.xz * .47), g = texture2D(uNoise, vW.xz * 2.1); vec3 n = bumpW(normalize(vN), vW, b.r * .10 + g.g * .02); float wrap = dot(n, normalize(vD)) * .5 + .5; vec3 light = vL * (.35 + .9 * wrap) * 1.5 + ${se("#2c2684")} * .5;
      vec3 soil = mix(${se("#3a3168")}, ${se("#6f5fa0")}, b.r * .6 + g.g * .4); float dry = smoothstep(.15, -.35, vS); vec3 c = soil * light;
      // moss: hardly there until she comes near; under her feet it lights up
      float moss = smoothstep(.42, .60, a.r + (b.g - .5) * .3) * dry, near = smoothstep(2.6, .2, distance(vW.xz, uHer.xz)) * smoothstep(3., 0., uHer.y - vW.y), tread = trod(vW.xz); vec3 mc = mix(${se("#19e0b4")}, ${se("#3fa8ff")}, smoothstep(.35, .65, a.a)); vec4 g2 = texture2D(uNoise, vW.xz * .95 + .4); float tuft = .25 + 1.1 * smoothstep(.40, .72, g.g * .6 + g2.g * .4);
      c = mix(c, mc * .30 * light + mc * .035, moss * .75); c += mc * tuft * (moss * (near * .55 + tread * .9) + tread * .30 * dry); { vec2 cell = floor(vW.xz * 9.); float hh = h21(cell); vec2 o = fract(vW.xz * 9.) - .5 - (vec2(h21(cell + 7.), h21(cell + 13.)) - .5) * .6; c += mix(mc, vec3(1.), .4) * step(.90, hh) * smoothstep(.16, .02, length(o)) * (.30 + near) * dry * (.55 + .45 * sin(uTime * 1.3 + hh * 90.)); }      // scattered points of light
      // what trickles in from above lies in heaps
      vec2 q = vW.xz; float gr = g.b; vec3 gold = mix(${se("#e0ad62")}, ${se("#f7dba0")}, gr), vio = ${se(Wt[1])} * (.8 + .5 * gr); vec3 sand = mix(gold, vio, smoothstep(-.12, .12, sin(atan(q.y - ${Nt(oe.holes.sand.z)}, q.x - ${Nt(oe.holes.sand.x)}) * 1. + 1.) + (b.g - .5) * .5)); vec3 R[5]; R[0] = ${c[0]}; R[1] = ${c[1]}; R[2] = ${c[2]}; R[3] = ${c[3]}; R[4] = ${c[4]};
      int ri = int(mod(distance(q, vec2(${Nt(oe.holes.rainbow.x)}, ${Nt(oe.holes.rainbow.z)})) * 3.4 + (gr - .5) * .7 + (b.r - .5) * 1.6 + 5., 5.)); vec3 rain = R[ri] * (.85 + .4 * gr), hon = ${se("#e8960f")};
      c = mix(c, sand * (light * .75 + .16), vH.y); c = mix(c, rain * (light * .75 + .20), vH.z); { vec3 V = normalize(cameraPosition - vW); float sh = pow(max(0., dot(reflect(-V, normalize(vN + (b.rgb - .5) * .16)), normalize(vec3(-.3, .8, .5)))), 24.); c = mix(c, hon * (light * .6 + .28) + vec3(1., .85, .5) * sh * .8, vH.x); }
      float under = smoothstep(.55, .12, distance(vW.xz, uHer.xz)) * smoothstep(1.6, 0., uHer.y - vW.y); c *= 1. - .5 * under;
      c += (soil + .08) * vec3(.75, .66, 1.) * uBloom * .62 * smoothstep(9., 0., length(vW.xz)); gl_FragColor = vec4(air(c, vW), 1.);`))}crystals(){let e=(()=>{let o=[],l=[],c=(h,f,d)=>{let p=d/6*Math.PI*2;return[Math.cos(p)*h,f,Math.sin(p)*h]},u=(...h)=>{let[f,d,p]=h.map(m=>new R(...m)),x=d.clone().sub(f).cross(p.clone().sub(f)).normalize();for(let m of h)o.push(...m),l.push(x.x,x.y,x.z)};for(let h=0;h<6;h++){let f=c(.13,0,h),d=c(.13,0,h+1),p=c(.185,.68,h),x=c(.185,.68,h+1),m=[.02,1,.01];u(f,p,d),u(d,p,x),u(p,m,x)}return this.geo({position:[o,3],normal:[l,3]})})(),t=Bt(77),n=[],i=new R(0,1,0),r=new R,a=(o,l,c,u,h)=>{for(let f=0;f<h;f++){let d=t()*6.283,p=f?.25+t()*.75:.08,x=(f?.45+t()*.75:1.65)*c*1.35,m=f?.12+t()*.42:0;r.set(Math.cos(d)*p,1,Math.sin(d)*p).normalize();let g=x*(.52+t()*.34);n.push({p:new R(o+Math.cos(d)*m*c,oe.ground(o,l)-.12,l+Math.sin(d)*m*c),q:new ut().setFromUnitVectors(i,r).multiply(new ut().setFromAxisAngle(i,t()*6)),s:new R(g,x,g),c:Ee(u).offsetHSL((t()-.5)*.05,0,(t()-.5)*.08)})}};oe.crystals.forEach((o,l)=>a(o.x,o.z,o.s,this.crystalHue(l),13));for(let o=0;o<34;o++){let l=t()*6.283,c=oe.wall(l)-.7-t()*2.4,u=Math.cos(l)*c,h=Math.sin(l)*c;Object.values(oe.holes).some(f=>Math.hypot(f.x-u,f.z-h)<2.2)||oe.solids.some(f=>Math.hypot(f.x-u,f.z-h)<f.r+.4)||a(u,h,.28+t()*.25,nn[t()*6|0],4)}for(let o=0;o<9;o++){let l=o/9*6.283+t()*.5,c=4+t()*5,u=Math.cos(l)*c,h=Math.sin(l)*c,f=nn[(o*5+2)%6];if(!Object.values(oe.holes).some(d=>Math.hypot(d.x-u,d.z-h)<2)){for(let d=0;d<6;d++){let p=t()*6.283,x=.2+t()*.6,m=.7+t()*1;r.set(Math.cos(p)*x,-1,Math.sin(p)*x).normalize(),n.push({p:new R(u+Math.cos(p)*.3,oe.ceiling(u,h)-.5,h+Math.sin(p)*.3),q:new ut().setFromUnitVectors(i,r),s:new R(m*.7,m,m*.7),c:Ee(f)})}this.halos.push([u,oe.ceiling(u,h)-1,h,3,f,.3])}}this.many(e,this.mat("varying vec3 vO; void main() { vO = instanceMatrix[3].xyz; gl_Position = put(position, normal); }",`varying vec3 vO; void main() {
      vec3 n = normalize(vN), V = normalize(cameraPosition - vW); if (dot(n, V) < 0.) n = -n; float h = vP.y, fr = pow(1. - max(0., dot(n, V)), 2.4), beat = .82 + .18 * sin(uTime * .8 + vO.x * 1.7 + vO.z);
      // light that wanders about inside: the same cloud seen shifted through every face
      vec3 q = vW * .9 - V * .55 + n * .35; float in1 = texture2D(uNoise, q.xy * .55 + q.z * .31).r, in2 = texture2D(uNoise, q.zy * 1.1 + uTime * .01).g; float core = smoothstep(.35, .75, in1 * .65 + in2 * .5);
      vec3 c = vK * (.13 + .52 * pow(h, 1.4) + .55 * core) * beat; c += mix(vK, vec3(1.), .30) * fr * .62; vec3 r = reflect(-V, n); float sp = smoothstep(.90, .97, dot(r, normalize(vec3(-.35, .8, .45)))) + .6 * smoothstep(.93, .985, dot(r, normalize(vec3(.6, .5, -.3)))); c += vec3(1., .98, .95) * sp * .45; c = mix(c, vec3(1.), .16 * smoothstep(.86, 1., h) * core);
      float edge = smoothstep(.02, .0, abs(fract(atan(vP.z, vP.x) / 6.28318 * 6. + .5) - .5) - .47); c += vK * edge * .25; gl_FragColor = vec4(air(c * 1.05, vW), 1.);`),n),oe.crystals.forEach((o,l)=>this.halos.push([o.x*.97,1.35*o.s,o.z*.97,5.4*o.s,this.crystalHue(l),.38]))}mushrooms(){let e=this.capGeo=(u,h,f=!0)=>{let d=[],p=[],x=[],m=[],g=[],b=ae;for(let S=0;S<=10;S++){let C=S/10*1.62;g.push([new b(Math.sin(C),Math.cos(C)*.62),0])}g.push([new b(.93,-.09),1],[new b(.6,.05),1],[new b(.16,.1),1]);let _=new Di(g.map(S=>S[0]),u),y=_.attributes.position,M=_.attributes.normal;for(let S=0;S<y.count;S++)d.push(y.getX(S),y.getY(S),y.getZ(S)),p.push(M.getX(S),M.getY(S),M.getZ(S)),x.push(g[S%g.length][1]);m.push(..._.index.array);let w=Bt(31),v=[];for(let S=0,C=0;S<200&&C<h;S++){let A=w()*6.283,I=.12+w()*1.18,N=.07+w()*.1,O=new R(Math.sin(I)*Math.cos(A),Math.cos(I)*.62,Math.sin(I)*Math.sin(A));if(v.some(D=>D[0].distanceTo(O)<D[1]+N+.05))continue;v.push([O,N]),C++;let P=new Kt(N,f?9:5,f?6:3),F=new Ae().compose(O,new ut().setFromUnitVectors(new R(0,1,0),new R(O.x,O.y*2.2,O.z).normalize()),new R(1,.34,1));P.applyMatrix4(F);let U=d.length/3;d.push(...P.attributes.position.array),p.push(...P.attributes.normal.array);for(let D=0;D<P.attributes.position.count;D++)x.push(2);for(let D of P.index.array)m.push(U+D)}return this.geo({position:[d,3],normal:[p,3],aPart:[x,1],index:m})},t=(()=>{let u=[[.3,0],[.24,.06],[.165,.22],[.135,.5],[.13,.8],[.17,1]].map(f=>new ae(...f)),h=new Di(new ss(u).getPoints(14),14);return h.setAttribute("aPart",new Re(new Float32Array(h.attributes.position.count).fill(3),1)),h})();this.shroomMat=this.mat(`attribute float aPart; varying float vQ; varying vec3 vO; void main() { vQ = aPart; vO = (modelMatrix * vec4(0., 0., 0., 1.)).xyz;
#ifdef USE_INSTANCING
 vO = instanceMatrix[3].xyz;
#endif
 vec3 p = position; float sway = sin(uTime * .7 + vO.x + vO.z) * .02; p.x += sway * (aPart > 2.5 ? p.y * p.y : 1.); gl_Position = put(p, normal); }`,`varying float vQ; varying vec3 vO; void main() {
      vec3 n = normalize(vN), V = normalize(cameraPosition - vW); float beat = .86 + .14 * sin(uTime * .9 + vO.x * 2. + vO.z * 1.3), fr = pow(1. - abs(dot(n, V)), 2.), near = smoothstep(3.2, .8, distance(vW, uHer + vec3(0., .9, 0.))); vec3 c, h = vK; vec4 t = texture2D(uNoise, vP.xz * .8 + vP.y * .4);
      if (vQ < .5) { float r = length(vP.xz); c = h * mix(.16, .62, smoothstep(.25, 1., r)) * (.75 + .5 * t.r); c += h * smoothstep(.86, 1., r) * .75 * beat; c += mix(h, vec3(1.), .4) * fr * .45; vec3 R = reflect(-V, n); c += vec3(1.) * smoothstep(.92, .98, dot(R, normalize(vec3(-.3, .85, .4)))) * .35; }
      else if (vQ < 1.5) { float a = atan(vP.z, vP.x), g = .55 + .45 * sin(a * 72.), r = length(vP.xz); c = h * (.45 + 1.05 * g * smoothstep(1., .2, r)) * beat * 1.15; }
      else if (vQ < 2.5) c = mix(h, vec3(1.), .62) * (.95 + .25 * beat);
      else { float y = vP.y; c = mix(${se("#5a4a92")}, mix(h, vec3(1.), .35), .15 + .55 * smoothstep(.35, 1., y)) * (.35 + .55 * smoothstep(.2, 1., y)) * (.8 + .4 * texture2D(uNoise, vec2(atan(vP.z, vP.x) * .8, y * .3)).g) + h * fr * .30; }
      c *= 1. + near * .45; gl_FragColor = vec4(air(c, vW), 1.);`,{},{side:Ct});let n=(u,h,f)=>new R(u,h,f),i=Bt(12),r=[],a=[],o=(u,h)=>new ut().setFromEuler(new xn(u,i()*6,h)),l=(u,h,f,d,p,x=.05)=>{let m=oe.ground(u,h)-.03,g=(i()-.5)*x*2,b=(i()-.5)*x*2;a.push({p:n(u,m,h),q:new ut().setFromEuler(new xn(g,0,b)),s:n(d*1.15,f*.86,d*1.15),c:Ee(p)}),r.push({p:n(u-b*f*.86,m+f*.86,h+g*f*.86),q:o(g,b),s:n(d,d*.92,d),c:Ee(p)})};oe.shrooms.forEach((u,h)=>{let f=this.shroomHue(h);l(u.x,u.z,u.h,u.h*.36,f,.04),this.halos.push([u.x,u.h*.86,u.z,u.h*1.5,f,.42]);for(let d=0;d<4;d++){let p=i()*6.283,x=.6+i()*.8,m=u.h*(.16+i()*.26);oe.inside(u.x+Math.cos(p)*x,u.z+Math.sin(p)*x)>.4&&l(u.x+Math.cos(p)*x,u.z+Math.sin(p)*x,m,m*.4,f,.16)}});for(let u=0;u<90;u++){let h=i()*6.283,f=oe.wall(h)-.5-i()*i()*5.5,d=Math.cos(h)*f,p=Math.sin(h)*f,x=.14+i()*.36;oe.lake.inside(d,p)>-.4||Object.values(oe.holes).some(m=>Math.hypot(m.x-d,m.z-p)<1.7)||oe.stars.some(m=>Math.hypot(m.x-d,m.z-p)<.8&&m.y<2)||l(d,p,x,x*.46,nn[i()*6|0],.2)}let c=r.filter(u=>u.s.x<.42);this.many(e(26,14),this.shroomMat,r.filter(u=>u.s.x>=.42)),this.tiny=this.many(e(14,6,!1),this.shroomMat,c),this.many(t,this.shroomMat,a),this.springs=oe.caps.map((u,h)=>{let f=["#ffb14a","#3dffc0","#ff6ec4"][h],d=new Gt,p=oe.ground(u.x,u.z),x=u.h-p,m=(b,_,y)=>{let M=new Rt(b,this.shroomMat,1);return M.setMatrixAt(0,new Ae),M.setColorAt(0,Ee(f)),M.scale.copy(_),M.position.y=y,M.frustumCulled=!1,d.add(M),M};m(t,n(u.r*1.5,x-u.r*.38,u.r*1.5),0);let g=m(e(36,17),n(u.r*1.06,u.r*.72,u.r*1.06),x-u.r*.44);return d.position.set(u.x,p,u.z),this.scene.add(d),this.halos.push([u.x,u.h*.7,u.z,u.r*4.4,f,.55]),{o:d,top:g,y0:x-u.r*.44,s0:u.r*.72,v:0,k:0}})}roof(){let e=Bt(41),t=[],n=[],i=[],r=[];for(let c=0;c<2600;c++){let u=e()*6.283,h=Math.sqrt(e())*11.6,f=Math.cos(u)*h,d=Math.sin(u)*h;if(yr(f*.3+5,d*.3+5,3)+e()*.25<.56)continue;let p=oe.ceiling(f,d)-.55-e()*.9;if(t.push(f,p,d),n.push(e(),.5+e()*e()*1.6),e()<.34&&p>3.5){let x=.4+e()*1.7;for(let m=0;m<7;m++)t.push(f,p-x*(m+1)/7,d),n.push(e(),.32+.2*e());i.push(f,p,d,f,p-x,d),r.push(.5,.05)}}for(let[c,u,h]of this.tips)t.push(c,u-.03,h),n.push(e(),1.9);let a=this.geo({position:[t,3],aSeed:[n,2]});this.worms=new yi(a,this.mat("attribute vec2 aSeed; varying float vA; varying float vH; uniform float uPx; void main() { gl_Position = put(position, vec3(0., 1., 0.)); vA = .45 + .55 * sin(uTime * (.5 + aSeed.x) + aSeed.x * 40.); vH = aSeed.x; gl_PointSize = min(26., aSeed.y * .15 * uPx / gl_Position.w); }",`varying float vA; varying float vH; void main() { float d = length(gl_PointCoord - .5) * 2., k = pow(max(0., 1. - d), 2.2) + smoothstep(.34, .10, d) * 1.4; vec3 c = mix(${se("#38b6ff")}, ${se("#a8fff0")}, vH); if (vH > .86) c = ${se("#d9a8ff")}; gl_FragColor = vec4(c * k * (.45 + .75 * vA) * (1. - far(vW) * .55), 1.);`,{uPx:this.look.uPx},{transparent:!0,blending:oi,depthWrite:!1})),this.worms.frustumCulled=!1,this.worms.renderOrder=3,this.scene.add(this.worms);let o=this.geo({position:[i,3],aA:[r,1]}),l=new ns(o,this.mat("attribute float aA; varying float vA; void main() { vA = aA; gl_Position = put(position, vec3(0., 1., 0.)); }",`varying float vA; void main() { gl_FragColor = vec4(${se("#6fd8ff")} * vA * .5 * (1. - far(vW)), 1.);`,{},{transparent:!0,blending:oi,depthWrite:!1}));l.frustumCulled=!1,l.renderOrder=3,this.scene.add(l)}plants(){let e=Bt(66),t=[],n=[],i=6;for(let g=0;g<i;g++){let b=e()*6.283,_=Math.sqrt(e())*.13,y=Math.cos(b)*_,M=Math.sin(b)*_,w=e()*6.283,v=.014,S=.6+e()*.5,C=(e()-.5)*.5,A=(e()-.5)*.5,I=(N,O)=>[y+Math.cos(w)*v*O*(1-N*N)+C*N*N,S*N,M+Math.sin(w)*v*O*(1-N*N)+A*N*N,N];for(let[N,O,P]of[[[0,-1],[0,1],[.45,1]],[[0,-1],[.45,1],[.45,-1]],[[.45,-1],[.45,1],[.8,1]],[[.45,-1],[.8,1],[.8,-1]],[[.8,-1],[.8,1],[1,0]]])for(let[F,U]of[N,O,P]){let D=I(F,U);t.push(D[0],D[1],D[2]),n.push(D[3])}}let r=[],a=(g,b,_)=>new R(g,b,_),o=a(0,1,0);for(let g=0;g<5200&&r.length<1500;g++){let b=e()*6.283,_=4.4+Math.sqrt(e())*8.4,y=Math.cos(b)*_,M=Math.sin(b)*_,w=oe.lake.inside(y,M),v=oe.inside(y,M);if(w>-.15||v<.2||Object.values(oe.holes).some(A=>Math.hypot(A.x-y,A.z-M)<1.7))continue;let S=Ai(-1.7,-.2,w)*.9+Ai(.45,.62,yr(y*.3+3,M*.3+8,3))*.8+Ai(2.2,.4,v)*.6;if(e()>S)continue;let C=.16+e()*.2;r.push({p:a(y,oe.ground(y,M)-.01,M),q:new ut().setFromAxisAngle(o,e()*6),s:a(.9+e()*.5,C,.9+e()*.5),c:Ee(yr(y*.24+40,M*.24,2)>.52?"#46ffd0":e()<.2?"#c08bff":"#4cc4ff")})}this.grass=this.many(this.geo({position:[t,3],normal:[t.map((g,b)=>b%3===1?1:0),3],aT:[n,1]}),this.mat("attribute float aT; varying float vT; varying float vNear; void main() { vT = aT; vec3 at = instanceMatrix[3].xyz; vec2 d = at.xz - uHer.xz; float l = length(d); vNear = smoothstep(2.4, .3, l) * smoothstep(2.4, .4, uHer.y); vec3 p = position; mat3 m = mat3(instanceMatrix); vec3 o = vec3(sin(uTime * 1.1 + at.x) * .025, 0., cos(uTime * .9 + at.z) * .02) * aT * aT; o.xz += d / max(l, .05) * smoothstep(.65, .15, l) * step(uHer.y, .8) * .2 * aT; p += transpose(m) * o / vec3(dot(m[0], m[0]), dot(m[1], m[1]), dot(m[2], m[2])); gl_Position = put(p, normal); }","varying float vT; varying float vNear; void main() { float g = trod(vW.xz); vec3 c = vK * (.05 + .30 * vT * vT + (vNear * .95 + g * .8) * (.15 + .95 * vT * vT)); c += vec3(1.) * smoothstep(.86, 1., vT) * (.12 + .5 * vNear); gl_FragColor = vec4(air(c, vW), 1.);",{},{side:Ct}),r);let l=new Is([[0,0,0],[.02,.45,0],[.1,.82,0],[.24,.96,0],[.34,.88,0]].map(g=>a(...g))),c=new sr(l,14,.012,5),u=new Di([[.004,.1],[.05,.085],[.085,.03],[.078,-.03],[.095,-.07]].map(g=>new ae(...g)),10);u.translate(.34,.78,0);let h=new Kt(.034,8,6);h.translate(.34,.72,0);let f=[],d=[],p=[],x=[];for(let[g,b]of[[c,0],[u,1],[h,2]]){let _=f.length/3;f.push(...g.attributes.position.array),d.push(...g.attributes.normal.array);for(let y=0;y<g.attributes.position.count;y++)p.push(b);for(let y of g.index.array)x.push(_+y)}let m=[];for(let g=0;g<700&&m.length<76;g++){let b=e()*6.283,_=5.2+e()*7,y=Math.cos(b)*_,M=Math.sin(b)*_;if(oe.lake.inside(y,M)>-.25||oe.inside(y,M)<.5||Object.values(oe.holes).some(v=>Math.hypot(v.x-y,v.z-M)<1.8)||oe.solids.some(v=>Math.hypot(v.x-y,v.z-M)<v.r+.3)||yr(y*.4,M*.4+30,2)<.47)continue;let w=.55+e()*.65;m.push({p:a(y,oe.ground(y,M)-.02,M),q:new ut().setFromAxisAngle(o,e()*6.283),s:a(w,w,w),c:Ee(nn[[0,2,3,4,1][e()*5|0]])})}this.many(this.geo({position:[f,3],normal:[d,3],aPart:[p,1],index:x}),this.mat("attribute float aPart; varying float vQ; varying float vNear; void main() { vQ = aPart; vec3 at = instanceMatrix[3].xyz; vNear = smoothstep(3., .6, distance(at.xz, uHer.xz)); vec3 p = position; float k = p.y * p.y; p.x += sin(uTime * 1.2 + at.x * 2.) * .03 * k; p.z += cos(uTime + at.z * 2.) * .03 * k; gl_Position = put(p, normal); }",`varying float vQ; varying float vNear; void main() { vec3 n = normalize(vN), V = normalize(cameraPosition - vW); float fr = pow(1. - abs(dot(n, V)), 1.6), b = .55 + .8 * vNear + .1 * sin(uTime * 1.4 + vW.x * 3.); vec3 c = vQ < .5 ? ${se("#2f6f7a")} * (.35 + .5 * vP.y) + vK * .06 : vQ < 1.5 ? vK * (.30 + .6 * fr) * b : mix(vK, vec3(1.), .6) * b * 1.5; gl_FragColor = vec4(air(c, vW), 1.);`,{},{side:Ct}),m),this.lanterns=m;for(let g of m)e()<.6&&this.halos.push([g.p.x,g.p.y+.75*g.s.y,g.p.z,.9*g.s.y,"#"+g.c.getHexString(),.3])}streams(){let e=Gn.layers.map(t=>se(Wt[t]));this.scene.add(this.flow=new Gt),this.falls={};for(let[t,n]of[["honey",.13],["sand",.24],["rainbow",.25]]){let i=oe.holes[t],r=oe.ground(i.x,i.z)-.05,a=oe.ceiling(i.x,i.z),o=a-r,l=new Zt(n*.8,n*1.15,o,26,30,!0);l.translate(0,o/2,0);let c=t==="honey"?`float u = atan(vP.z, vP.x) / 6.28318, f = texture2D(uNoise, vec2(u * 2., vP.y * .10 + uTime * .10)).r; vec3 c = mix(${se("#d97a08")}, ${se("#ffc044")}, f) * .85; vec3 r = reflect(-V, n); c += vec3(1., .9, .6) * smoothstep(.80, .95, dot(r, normalize(vec3(-.5, .3, .6)))) * .9; float a = 1.;`:`float u = atan(vP.z, vP.x) / 6.28318; vec4 f = texture2D(uNoise, vec2(u * 3., vP.y * .22 + uTime * .85)), f2 = texture2D(uNoise, vec2(u * 9. + .3, vP.y * .7 + uTime * 1.6)); ${t==="sand"?`vec3 c = mix(mix(${se("#e8b86c")}, ${se("#ffe6b0")}, f2.g), ${se(Wt[1])} * (.85 + .5 * f2.g), smoothstep(-.1, .1, sin(u * 6.28318 + 1.) + (f.r - .5) * .6));`:`vec3 R[5]; R[0] = ${e[0]}; R[1] = ${e[1]}; R[2] = ${e[2]}; R[3] = ${e[3]}; R[4] = ${e[4]}; vec3 c = R[int(mod(u * 5. + (f.r - .5) * 1.4 + vP.y * .10 + uTime * .16 + 20., 5.))] * (.85 + .45 * f2.g);`} float f3 = texture2D(uNoise, vec2(u * 17., vP.y * 1.1 + uTime * 2.0)).g; c *= .45 + .85 * smoothstep(.3, .75, f3); float a = smoothstep(.34, .56, f.r * .45 + f2.g * .35 + f3 * .30 + .25 * (1. - abs(dot(n, V)) * .0) - .18 * pow(1. - abs(dot(n, V)), 2.));`,u=this.add(l,this.mat(`void main() { vec3 p = position; float wob = ${t==="honey"?".05":".02"}; p.x += sin(p.y * 1.1 + uTime * .8) * wob; p.z += cos(p.y * .9 + uTime * .6) * wob; ${t==="honey"?"p.xz *= 1. + .9 * exp(-p.y * 3.) + .10 * sin(p.y * 5. + uTime * 2.);":""} gl_Position = put(p, normal); }`,`void main() { vec3 n = normalize(vN), V = normalize(cameraPosition - vW); ${c} a *= max(smoothstep(.45, 1.1, distance(vW.xz, uHer.xz)), smoothstep(1.7, 2.3, vW.y - uHer.y));      /* it parts where she stands in it */ if (a < .10 + .8 * texture2D(uNoise, vec2(atan(vP.z, vP.x) * 1.4, vP.y * .8 + uTime * .9)).b) discard; gl_FragColor = vec4(air(c, vW), 1.);`,{},{side:Ct}),0);u.position.set(i.x,r,i.z),this.falls[t]=u;let h=new Zt(.55,2.3,o,28,1,!0);h.translate(0,o/2,0),this.add(h,this.mat("void main() { gl_Position = put(position, normal); }",`void main() { vec3 n = normalize(vN), V = normalize(cameraPosition - vW); float e = pow(abs(dot(n, V)), 1.6), y = vP.y / ${Nt(o)}, st = texture2D(uNoise, vec2(atan(vP.z, vP.x) * .7 + uTime * .006, y * .12)).r; vec3 c = ${se({honey:"#ffb23c",sand:"#ffe2ac",rainbow:"#ffb4ea"}[t])}; gl_FragColor = vec4(c * e * (.03 + .085 * y) * smoothstep(.0, .22, y) * (.4 + 1.1 * smoothstep(.35, .7, st)), 1.);`,{},{transparent:!0,blending:oi,depthWrite:!1,side:Ct}),3).position.set(i.x,r,i.z),this.halos.push([i.x,a-.7,i.z,3.6,{honey:"#ffb23c",sand:"#ffe6b8",rainbow:"#ffc0ee"}[t],.32])}}lake(){let e=this.sim,t=e.lake.n;this.lakePx=new Uint8Array(t*t*4);let n=this.lakeTex=new vn(this.lakePx,t,t);n.magFilter=n.minFilter=wt,n.needsUpdate=!0,this.rt=new On(16,16,{type:ei,samples:0}),this.eye=new sn,this.uMirror={value:1},this.uRefl={value:new Ae};let i=new Ni(oe.lake.r*2.1,oe.lake.r*2.1,1,1);i.rotateX(-Math.PI/2);let r=this.water=this.add(i,this.mat("uniform mat4 uRefl; varying vec4 vR; void main() { gl_Position = put(position, normal); vR = uRefl * vec4(vW, 1.); }",`uniform sampler2D uLake; uniform sampler2D uSky; uniform float uMirror; varying vec4 vR; void main() {
      vec2 uv = vW.xz / ${Nt(oe.lake.r*2)} + .5; vec4 L = texture2D(uLake, uv); float e = 1. / ${t}.; vec2 gr = vec2(texture2D(uLake, uv + vec2(e, 0.)).r - texture2D(uLake, uv - vec2(e, 0.)).r, texture2D(uLake, uv + vec2(0., e)).r - texture2D(uLake, uv - vec2(0., e)).r);
      vec4 w1 = texture2D(uNoise, vW.xz * .16 + uTime * vec2(.010, .007)), w2 = texture2D(uNoise, vW.xz * .37 - uTime * vec2(.012, .015)); vec2 sl = gr * 2.6 + (w1.rg - .5) * .10 + (w2.rg - .5) * .06; vec3 V = normalize(cameraPosition - vW); float fr = .16 + .84 * pow(1. - max(0., V.y), 3.);
      vec2 q = vR.xy / vR.w + sl * vec2(.30, .55); vec3 sky = mix(${se("#2a2170")}, texture2D(uSky, clamp(q, .002, .998)).rgb, uMirror);
      float bed = texture2D(uNoise, vW.xz * .28 + sl * .5).r, li = 1. - abs(texture2D(uNoise, vW.xz * .13 + uTime * .006).r - texture2D(uNoise, vW.xz * .15 - uTime * .008 + .4).r) * 6.; vec3 deep = mix(${se("#0a1f55")}, ${se("#0f5f86")}, bed) * .55 + ${se("#2bd9e8")} * pow(clamp(li, 0., 1.), 5.) * .16;
      vec3 c = mix(deep, sky * 1.12, clamp(fr, 0., 1.)); c += vec3(.7, .9, 1.) * smoothstep(.03, .16, length(gr)) * .10;
      // blue tears: tiny lights in the water that flare up when it moves
      float glow = L.g, big = texture2D(uNoise, vW.xz * .9 + sl).g, dots = speck(vW.xz * 21. + sl * 4., .80), dots2 = speck(vW.xz * 9. + 7. + sl * 2., .86); c += ${se("#1e8bff")} * glow * (.55 + .6 * big) + ${se("#5ff2ff")} * pow(glow, 1.5) * .75 + ${se("#d2fbff")} * (dots * smoothstep(.12, .7, glow) * 1.1 + dots2 * smoothstep(.05, .4, glow) * .8); c += ${se("#54e6ff")} * dots2 * .10 * (.5 + .5 * sin(uTime * 1.5 + vW.x * 9.));
      c += vec3(.7, .85, 1.) * uBloom * .26 * smoothstep(5., .6, length(vW.xz)); gl_FragColor = vec4(mix(c, air(c, vW), .6), clamp(.62 + fr * .5 + glow * .3, 0., 1.));`,{uLake:{value:n},uSky:{value:this.rt.texture},uMirror:this.uMirror,uRefl:this.uRefl},{transparent:!0,depthWrite:!1}),1);r.position.y=oe.lake.y}reflect(e){let t=this.look.renderer,n=oe.lake.y,i=this.eye,r=t.getDrawingBufferSize(new ae),a=Math.min(1100,Math.round(r.x*.5)),o=Math.round(a*r.y/r.x);(this.rt.width!==a||this.rt.height!==o)&&this.rt.setSize(a,o),i.fov=e.fov,i.aspect=e.aspect,i.near=.1,i.far=60,i.updateProjectionMatrix();let l=new R(0,1,0).applyQuaternion(e.quaternion),c=new R(0,0,-1).applyQuaternion(e.quaternion);i.position.set(e.position.x,2*n-e.position.y,e.position.z),i.up.set(l.x,-l.y,l.z),i.lookAt(i.position.x+c.x,i.position.y-c.y,i.position.z+c.z),i.updateMatrixWorld(),i.matrixWorldInverse.copy(i.matrixWorld).invert(),this.uRefl.value.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1).multiply(i.projectionMatrix).multiply(i.matrixWorldInverse);let u=[this.water,this.ground,this.grass,this.tiny,this.worms];for(let f of u)f.visible=f===this.worms;let h=t.shadowMap.autoUpdate;t.shadowMap.autoUpdate=!1,t.setRenderTarget(this.rt),t.render(this.scene,i),t.setRenderTarget(null),t.shadowMap.autoUpdate=h;for(let f of u)f.visible=!0}lotus(){let n=[],i=[],r=[];for(let m=0;m<=14;m++)for(let g=0;g<=9;g++){let b=g/9*2-1,_=m/14,y=Math.sin(Math.min(1,_*1.08+.06)*Math.PI)**.75*.3*(1-.25*_);n.push(b*y,_,-(b*b)*y*.75+Math.sin(_*2.4)*.16),r.push(b,_)}for(let m=0;m<14;m++)for(let g=0;g<9;g++){let b=m*10+g,_=b+9+1;i.push(b,b+1,_,_,b+1,_+1)}let a=this.geo({position:[n,3],uv:[r,2],index:i});a.computeVertexNormals(),this.petalG=a,this.uLit={value:0};let o=this.mat("attribute vec3 aOwn; varying vec2 vU; varying float vLit; void main() { vU = uv; vLit = aOwn.x; gl_Position = put(position, normal); }",`varying vec2 vU; varying float vLit; void main() { vec3 n = normalize(vN), V = normalize(cameraPosition - vW); if (dot(n, V) < 0.) n = -n; float fr = pow(1. - max(0., dot(n, V)), 2.), rib = smoothstep(.10, .0, abs(fract(vU.x * 3.5 + .5) - .5)) * .4 + smoothstep(.08, 0., abs(vU.x)) * .6, tip = smoothstep(.35, 1., vU.y), t = texture2D(uNoise, vU * vec2(.3, .5) + uTime * .01).r;
      vec3 dim = ${se("#6d63c8")} * (.22 + .25 * tip) + ${se("#9fb4ff")} * fr * .45, lit = vK * (.30 + .50 * tip + .35 * t) + mix(vK, vec3(1.), .40) * (rib * .22 + fr * .38 + smoothstep(.92, 1., vU.y) * .35); vec3 c = mix(dim, lit, vLit); c *= 1. + uBloom * .12; vec3 R = reflect(-V, n); c += vec3(1.) * smoothstep(.92, .985, dot(R, normalize(vec3(-.35, .8, .45)))) * .5; gl_FragColor = vec4(air(c, vW), 1.);`,{},{side:Ct}),l=this.petalN=18,c=this.own=new $n(new Float32Array(l*3),3);c.setUsage(Us);let u=a.clone();u.setAttribute("aOwn",c),this.petals=new Rt(u,o,l);for(let m=0;m<l;m++)this.petals.setColorAt(m,Ee(m<10?Bs[m%5]:"#46e0d0"));this.petals.frustumCulled=!1,this.scene.add(this.petals),this.lit=[0,0,0,0,0],this.open=0,this.heart=this.add(new Kt(.16,20,14),this.mat("void main() { gl_Position = put(position, normal); }",`void main() { vec3 n = normalize(vN), V = normalize(cameraPosition - vW); float f = max(0., dot(n, V)); gl_FragColor = vec4(mix(${se("#8fb4ff")}, vec3(1., .98, .9), .35 + .65 * uBloom) * (.55 + .6 * f + uBloom * .35), 1.);`)),this.heart.position.set(0,.42,0),this.heart.scale.setScalar(1.25);let h=new Zt(.95,1.15,11,40,1,!0);h.translate(0,5.5,0),this.column=this.add(h,this.mat("void main() { gl_Position = put(position, normal); }","void main() { vec3 n = normalize(vN), V = normalize(cameraPosition - vW); float e = pow(abs(dot(n, V)), 1.3), u = atan(vP.z, vP.x) / 6.28318, s = texture2D(uNoise, vec2(u * 2. + vP.y * .05, vP.y * .06 - uTime * .55)).r, s2 = texture2D(uNoise, vec2(u * 5., vP.y * .10 - uTime * 1.1)).g, ring = smoothstep(.80, 1., sin(vP.y * 2.2 - uTime * 6.)) * .35; vec3 h = .5 + .5 * cos(6.28318 * (u + vP.y * .07 - uTime * .10 + vec3(0., .33, .67))); vec3 c = mix(vec3(.75, .85, 1.), h, .80) * (.12 + .9 * smoothstep(.5, .78, s) + .7 * smoothstep(.58, .8, s2) + ring) * e; gl_FragColor = vec4(c * uBloom * smoothstep(11., 8., vP.y) * .30, 1.);",{},{transparent:!0,blending:oi,depthWrite:!1,side:Ct}),4),this.column.visible=!1;let f=260,d=Bt(9),p=[],x=[];for(let m=0;m<f;m++)p.push(0,0,0),x.push(d(),d(),d());this.sparks=new yi(this.geo({position:[p,3],aSeed:[x,3]}),this.mat("attribute vec3 aSeed; varying vec3 vC; varying float vA; uniform float uPx; uniform float uBloom; void main() { float t = fract(aSeed.x + uTime * (.16 + .14 * aSeed.y)), a = aSeed.y * 6.283 + t * 9.; float R = (.35 + 1.15 * aSeed.z) * (1. + .3 * sin(t * 9.)); gl_Position = put(vec3(cos(a) * R, t * 10.5, sin(a) * R), vec3(0., 1., 0.)); vA = sin(t * 3.14159) * uBloom; vC = .6 + .4 * cos(6.283 * (aSeed.z + vec3(0., .33, .67))); gl_PointSize = min(30., (.05 + .09 * aSeed.y) * uPx / gl_Position.w); }","varying vec3 vC; varying float vA; void main() { float d = length(gl_PointCoord - .5) * 2.; gl_FragColor = vec4(vC * (pow(max(0., 1. - d), 2.) + smoothstep(.3, .1, d)) * vA * 1.4, 1.);",{uPx:this.look.uPx},{transparent:!0,blending:oi,depthWrite:!1})),this.sparks.frustumCulled=!1,this.sparks.visible=!1,this.sparks.renderOrder=5,this.scene.add(this.sparks),this.halos.push([0,.55,0,3.4,"#9fc4ff",.45])}setLotus(e){let t=this.sim.trip,n=new Ae,i=new ut,r=new xn,a=t&&t.open?1:0;this.open+=(a-this.open)*(1-Math.exp(-1.5*e));let o=this.open,l=Math.sin(Hi.value*.9)*.02;for(let h=0;h<this.petalN;h++){let f=h<5,d=h>=10,p=d?h-10:h%5,x=d?p/8*6.2832+.2:p/5*6.2832+(f?0:.628),m=d?1.18+o*.22:Vi(f?.1:.34,f?.78:1.12,o)+l,g=d?.95:f?1.12:1.28,b=d?.26:.13;i.setFromEuler(r.set(m,x,0,"YXZ")),this.petals.setMatrixAt(h,n.compose(new R(Math.sin(x)*b,.13,Math.cos(x)*b),i,new R(g*1.35,g,g))),this.own.array[h*3]=d?.25+.6*o:this.lit[p]}this.petals.instanceMatrix.needsUpdate=this.own.needsUpdate=!0;let c=this.U.uBloom,u=t&&(t.open&&t.bloom>.6||t.phase==="lift")?1:0;c.value+=(u-c.value)*(1-Math.exp(-1.3*e)),this.column.visible=this.sparks.visible=c.value>.02,this.column.scale.set(.35+.65*c.value,1,.35+.65*c.value)}jellies(){let e=(()=>{let n=new Kt(1,30,14,0,Math.PI*2,0,Math.PI*.56),i=[...n.attributes.position.array],r=[...n.attributes.normal.array],a=Array(n.attributes.position.count).fill(0),o=[...n.index.array],l=9;for(let c=0;c<l;c++){let u=c/l*6.2832,h=c%3?.72:.3,f=c%3?.035:.11,d=c%3?2.7:1.9;for(let x=0;x<=16;x++)for(let m of[-1,1])i.push(Math.cos(u)*h-Math.sin(u)*f*m,-.05-x/16*d,Math.sin(u)*h+Math.cos(u)*f*m),r.push(Math.cos(u),0,Math.sin(u)),a.push(1+c*.1);let p=i.length/3-34;for(let x=0;x<16;x++){let m=p+x*2;o.push(m,m+1,m+2,m+1,m+3,m+2)}}return this.geo({position:[i,3],normal:[r,3],aPart:[a,1],index:o})})(),t=this.mat("attribute float aPart; varying float vQ; void main() { vQ = aPart; float ph = instanceMatrix[3].w * 0. + instanceColor.r * 9. + instanceColor.b * 5., t = uTime * 1.7 + ph; vec3 p = position; if (aPart < .5) { float k = 1. + .13 * sin(t - p.y * 1.6) * (1.1 - p.y); p.xz *= k; p.y *= 1. - .10 * sin(t); } else { float y = -p.y; p.x += sin(uTime * 1.3 + y * 1.8 + aPart * 40.) * .13 * y; p.z += cos(uTime * 1.1 + y * 1.6 + aPart * 60.) * .13 * y; p.xz *= 1. + .13 * sin(t) * exp(-y); p.y *= 1. + .06 * sin(t + 1.); } gl_Position = put(p, normal); }","varying float vQ; void main() { vec3 n = normalize(vN), V = normalize(cameraPosition - vW); float fr = pow(1. - abs(dot(n, V)), 1.7); vec3 c; float a; if (vQ < .5) { float an = atan(vP.z, vP.x), rib = smoothstep(.75, 1., abs(sin(an * 8.))) * .35, spots = smoothstep(.62, .8, texture2D(uNoise, vec2(an * .6, vP.y * .7)).g); c = vK * (.22 + 1.1 * fr + rib + spots * .7) + vec3(1.) * fr * fr * .35 + mix(vK, vec3(1.), .5) * smoothstep(.12, -.12, vP.y) * .55; } else c = vK * (.55 * exp(vP.y * .75) + .10) * 1.2; gl_FragColor = vec4(c * .46 * (1. - far(vW) * .5), 1.);",{},{transparent:!0,blending:oi,depthWrite:!1,side:Ct});this.jelly=new Rt(e,t,6),this.jellyC=["#7fb8ff","#ff9ae0","#8affd8","#c49aff","#ffc98a","#8fe9ff"],this.jellyC.forEach((n,i)=>this.jelly.setColorAt(i,Ee(n))),this.jelly.frustumCulled=!1,this.jelly.renderOrder=4,this.scene.add(this.jelly),this.jellyAt=this.jellyC.map(()=>new R)}drift(e){let t=new Ae,n=new ut,i=new xn;this.jellyAt.forEach((r,a)=>{let o=e*(.045+a*.006)+a*1.05,l=4.2+2.6*Math.sin(a*2.1+e*.03),c=Math.max(0,Math.sin(e*1.7+a*2))*.1;r.set(Math.cos(o)*l,4.1+a%3*.85+Math.sin(e*.35+a*1.7)*.7+c,Math.sin(o)*l);let u=.34+a%3*.13;this.jelly.setMatrixAt(a,t.compose(r,n.setFromEuler(i.set(Math.sin(e*.3+a)*.22,o,Math.cos(e*.26+a)*.22)),new R(u,u,u)))}),this.jelly.instanceMatrix.needsUpdate=!0}starlets(){let e=new rs;for(let i=0;i<10;i++){let r=i/10*6.2832+Math.PI/2,a=i%2?.145:.3;e[i?"lineTo":"moveTo"](Math.cos(r)*a,Math.sin(r)*a)}e.closePath();let t=new Ls(e,{depth:.05,bevelEnabled:!0,bevelSize:.05,bevelThickness:.06,bevelSegments:4});t.translate(0,0,-.025),t.computeVertexNormals(),this.starG=t,this.starM=this.mat("void main() { gl_Position = put(position, normal); }","void main() { vec3 n = normalize(vN), V = normalize(cameraPosition - vW); float f = abs(dot(n, V)), fr = pow(1. - f, 1.6); vec3 c = vK * (.50 + .30 * f) + mix(vK, vec3(1.), .55) * (fr * .55 + .06); vec3 R = reflect(-V, n); c += vec3(1.) * smoothstep(.86, .97, dot(R, normalize(vec3(-.35, .7, .6)))) * .5; gl_FragColor = vec4(c, 1.);");let n=()=>{let i=new Rt(t,this.starM,5);return Bs.forEach((r,a)=>i.setColorAt(a,Ee(r))),i.frustumCulled=!1,i};this.stars=n(),this.scene.add(this.stars),this.crown=n(),this.crown.visible=!1,this.look.scene.add(this.crown),this.fly=Array.from({length:5},()=>({t:-1})),this.starHalo=Bs.map((i,r)=>{let a=oe.stars[r];return this.halos.push([a.x,a.y,a.z,2.6,i,.4,r]),this.halos.length-1})}setStars(e,t){let n=this.sim.trip,i=this.sim.p,r=new Ae,a=new ut,o=new xn,l=new R,c=new R;oe.stars.forEach((u,h)=>{let f=this.fly[h],d=1;if(c.set(u.x,u.y+Math.sin(t*1.6+h*1.3)*.12,u.z),f.t>=0){f.t+=e;let p=Math.min(1,f.t/1.5),x=Ai(0,1,p),m=h/5*6.2832;c.set(Vi(f.x,Math.sin(m)*.35,x),Vi(f.y,.75,x)+Math.sin(p*Math.PI)*2.6,Vi(f.z,Math.cos(m)*.35,x)),d=1-.55*x,p<1&&Math.random()<e*60&&this.look.bit(3,c.x,c.y,c.z,(Math.random()-.5)*.5,-.2,(Math.random()-.5)*.5,.09,.8,Ee(Bs[h])),p>=1&&(f.done||(f.done=!0,this.look.spray(3,26,c.x,.7,c.z,.15,1.3,1.8,.07,.9,[Ee(Bs[h]),Ee("#ffffff")])),d=0)}n&&n.got[h]&&f.t<0&&(d=0),this.lit[h]+=((f.done?1:0)-this.lit[h])*(1-Math.exp(-3*e)),this.stars.setMatrixAt(h,r.compose(c,a.setFromEuler(o.set(0,Math.atan2(this.look.camera.position.x-c.x,this.look.camera.position.z-c.z)+Math.sin(t*1.1+h)*.55,Math.sin(t*.8+h)*.22)),l.set(d,d,d))),this.haloAt(this.starHalo[h],c,d*(2.5+.35*Math.sin(t*3+h)))}),this.stars.instanceMatrix.needsUpdate=!0}setCrown(e){let t=this.sim,n=t.orbit>0&&!t.trip;if(this.crown.visible=n,!n)return;let i=new Ae,r=new ut,a=.42*Math.min(1,t.orbit/4),o=new R(a,a,a),l=t.p;for(let c=0;c<5;c++){let u=e*1.5+c/5*6.2832;if(this.crown.setMatrixAt(c,i.compose(new R(l.x+Math.cos(u)*.9,Math.max(l.y,-.6)+1.45+Math.sin(e*2.1+c*1.7)*.16,l.z+Math.sin(u)*.9),r.setFromAxisAngle(new R(0,1,0),-u+e),o)),Math.random()<.02){let h=Ee(Bs[c]);this.look.bit(3,l.x+Math.cos(u)*.9,Math.max(l.y,-.6)+1.45,l.z+Math.sin(u)*.9,0,-.35,0,.055,1.1,h)}}this.crown.instanceMatrix.needsUpdate=!0}halo(){let e=new Ni(1,1),t=this.halos.length,n=this.mat("varying vec2 vU; void main() { vU = uv * 2. - 1.; vec4 w = modelMatrix * instanceMatrix * vec4(0., 0., 0., 1.); float s = length(instanceMatrix[0].xyz); vW = w.xyz; vK = instanceColor; vN = vP = vec3(0.); vec4 v = viewMatrix * w; v.xy += position.xy * s; v.z += min(.6, s * .12); gl_Position = projectionMatrix * v; }","varying vec2 vU; void main() { float d = length(vU), k = pow(max(0., 1. - d), 2.4); gl_FragColor = vec4(vK * k * (.9 + .1 * sin(uTime * 1.1 + vW.x * 3. + vW.z)) * (1. - far(vW) * .35), 1.);",{},{transparent:!0,blending:oi,depthWrite:!1});this.haloM=new Rt(e,n,t);let i=new Ae;this.halos.forEach(([r,a,o,l,c,u],h)=>{this.haloM.setMatrixAt(h,i.makeScale(l,l,l).setPosition(r,a,o)),this.haloM.setColorAt(h,Ee(c).multiplyScalar(u*.62))}),this.haloM.frustumCulled=!1,this.haloM.renderOrder=3,this.scene.add(this.haloM)}haloAt(e,t,n){this.haloM.setMatrixAt(e,new Ae().makeScale(n,n,n).setPosition(t.x,t.y,t.z)),this.haloM.instanceMatrix.needsUpdate=!0}dust(){let e=Bt(23),t=[],n=[];for(let i=0;i<420;i++){let r=e()*6.283,a=Math.sqrt(e())*11;t.push(Math.cos(r)*a,.2+e()*e()*7,Math.sin(r)*a),n.push(e(),e(),e())}this.motes=new yi(this.geo({position:[t,3],aSeed:[n,3]}),this.mat("attribute vec3 aSeed; varying float vA; varying float vH; uniform float uPx; void main() { float t = uTime * (.12 + .15 * aSeed.x); vec3 p = position + vec3(sin(t * 2.1 + aSeed.y * 9.) * .9, sin(t * 1.3 + aSeed.z * 9.) * .6, cos(t * 1.7 + aSeed.x * 9.) * .9); vec3 d = p - uHer - vec3(0., .9, 0.); float l = length(d); p += d / max(l, .1) * smoothstep(1.4, .2, l) * .7; gl_Position = put(p, vec3(0., 1., 0.)); vA = pow(.5 + .5 * sin(uTime * (.8 + aSeed.y * 1.6) + aSeed.z * 30.), 2.5); vH = aSeed.y; gl_PointSize = min(22., (.05 + .07 * aSeed.z) * uPx / gl_Position.w); }",`varying float vA; varying float vH; void main() { float d = length(gl_PointCoord - .5) * 2.; vec3 c = vH < .4 ? ${se("#8ff5ff")} : vH < .7 ? ${se("#ffe59a")} : ${se("#e7a8ff")}; gl_FragColor = vec4(c * (pow(max(0., 1. - d), 2.) + .8 * smoothstep(.32, .1, d)) * vA * (1. - far(vW) * .5), 1.);`,{uPx:this.look.uPx},{transparent:!0,blending:oi,depthWrite:!1})),this.motes.frustumCulled=!1,this.motes.renderOrder=4,this.scene.add(this.motes)}enter(e){let t=this.look,n=e?this.scene:t.scene;this.on=e,yo.value=e?1:0,t.stage=e?this.scene:null;for(let i of[...t.parts,t.blobs,t.threads,t.bitsMesh])n.add(i);t.parts[0].material.envMapIntensity=e?.1:.6;for(let i of[t.goopMat,t.threadMat])i&&(i.envMapIntensity=e?.3:1.6);e&&(this.fly.forEach(i=>{i.t=-1,i.done=!1}),this.lit.fill(0),this.open=0,this.U.uBloom.value=0,this.guideT=6,this.last=Hi.value)}happened(e){let t=this.sim,n=this.look;if(e.type==="arrive"&&this.enter(!0),e.type==="back"&&this.enter(!1),!!this.on){if((e.type==="step"||e.type==="thud"||e.type==="land")&&this.U.uSteps.value[this.stepN=(this.stepN+1)%6].set(e.x,e.z,t.time,0),e.type==="thud"){let i=n.shades(e.pit.layers?"all":0);if(e.pit.grain)n.spray(0,90,e.x,e.y+.05,e.z,.5,1.4,2.2,.036,.9,i);else for(let r=0;r<12;r++){let a=r/12*6.283;n.blob(e.x+Math.cos(a)*.4,e.y+.1,e.z+Math.sin(a)*.4,Math.cos(a)*1.3,1.5+Math.random(),Math.sin(a)*1.3,.05)}}if(e.type==="stir"&&n.spray(3,5,e.x,oe.lake.y+.04,e.z,.3,.5,.9,.034,.6,[Ee("#7ff4ff"),Ee("#4aa8ff")]),e.type==="plash"&&n.spray(3,40,e.x,oe.lake.y+.05,e.z,.35,1.5,2.6,.046,.9,[Ee("#9ff8ff"),Ee("#4aa8ff"),Ee("#ffffff")]),e.type==="boing"){let i=oe.caps[e.i],r=["#ffb14a","#3dffc0","#ff6ec4"][e.i];this.springs[e.i].v=-9,n.spray(3,26,i.x,i.h+.1,i.z,i.r*.8,.9,1.6,.075,1.1,[Ee(r),Ee("#ffffff")])}if(e.type==="star"){let i=this.fly[e.i];i.t=0,i.done=!1,i.x=e.sx,i.y=e.sy,i.z=e.sz,this.last=Hi.value,n.spray(3,34,e.sx,e.sy,e.sz,.1,1.7,1.6,.085,1,[Ee(Bs[e.i]),Ee("#ffffff")])}e.type==="bloom"&&(this.last=Hi.value+999)}}guide(e){let t=this.sim.trip,n=this.sim.p;if(!t||t.phase!=="in"||t.open)t&&t.open&&t.phase==="in"&&(this.guideT-=e,this.guideT<0&&(this.guideT=3,this.gd={t:0,x:n.x,y:n.y+1.2,z:n.z,to:{x:0,y:.9,z:0},c:"#ffffff"}));else if(this.guideT-=e,this.guideT<0){let c=null;oe.stars.forEach((u,h)=>{if(!t.got[h]){let f=Math.hypot(u.x-n.x,u.z-n.z)+(u.y>2?3:0);(!c||f<c.d)&&(c={d:f,s:u,i:h})}}),c&&(this.guideT=6.5,this.gd={t:0,x:n.x,y:n.y+1.2,z:n.z,to:c.s,c:Bs[c.i]})}let i=this.gd;if(!i)return;if(i.t+=e/1.8,i.t>=1){this.gd=null;return}let r=Ai(0,1,i.t),a=Vi(i.x,i.to.x,r),o=Vi(i.y,i.to.y,r)+Math.sin(i.t*Math.PI)*.9+Math.sin(i.t*14)*.12,l=Vi(i.z,i.to.z,r);for(let c=0;c<2;c++)this.look.bit(3,a+(Math.random()-.5)*.08,o,l+(Math.random()-.5)*.08,0,-.15,0,.1+Math.random()*.05,.9,Ee(c?"#ffffff":i.c))}draw(e){let t=this.sim,n=t.p,i=t.time,r=this.look;this.U.uHer.value.set(n.x,n.y,n.z),this.sun.target.position.set(n.x,n.y,n.z),this.sun.position.set(n.x-3,n.y+9,n.z+4);let a=t.lake.h,o=t.glow.h,l=this.lakePx;for(let f=0;f<a.length;f++)l[f*4]=Rf(128+a[f]*600,0,255),l[f*4+1]=Math.min(255,o[f]*255);this.lakeTex.needsUpdate=!0;for(let f of this.springs){let d=Math.max(1,Math.ceil(e/.01));for(let x=0;x<d;x++)f.v+=(-f.k*260-f.v*11)*e/d,f.k+=f.v*e/d;let p=Rf(f.k,-.55,.5);f.top.position.y=f.y0+p*.42,f.top.scale.y=f.s0*(1+p*.5),f.top.scale.x=f.top.scale.z=f.s0/.72*1.06*(1-p*.12)}this.drift(i),this.setStars(e,i),this.setLotus(e),this.guide(e);for(let f of["sand","rainbow","honey"])if(Math.random()<e*(f==="honey"?1.6:34)){let d=oe.holes[f],p=Math.random()*6.283,x=.3;if(f==="honey")r.blob(d.x+Math.cos(p)*.25,1.3,d.z+Math.sin(p)*.25,Math.cos(p)*.3,.4,Math.sin(p)*.3,.03);else{let m=r.shades(f==="rainbow"?"all":Math.sin(p+1)>0?1:0);r.bit(0,d.x+Math.cos(p)*x,.75,d.z+Math.sin(p)*x,Math.cos(p)*.9,.9+Math.random(),Math.sin(p)*.9,.034,.9,m[Math.random()*m.length|0])}}let c=this.lightAt(n.x,n.y+.9,n.z),u=r.her,h=f=>.95*f/(.75+f);u.uCaveC.value.setRGB(h(c[0])+.1,h(c[1])+.1,h(c[2])+.15).addScalar(this.U.uBloom.value*.32*Ai(6,0,Math.hypot(n.x,n.z))),u.uCaveD.value.set(c[3],c[4],c[5]).transformDirection(r.camera.matrixWorldInverse),this.uMirror.value&&this.reflect(r.camera)}warm(){let e=this.look.renderer;return e.compileAsync?e.compileAsync(this.scene,this.look.camera).catch(()=>{}):Promise.resolve()}};var Pf=(s,e,t)=>s+(e-s)*t,hi=(s,e,t)=>Math.min(t,Math.max(e,s)),Ht=(s,e,t)=>{let n=hi((t-s)/(e-s),0,1);return n*n*(3-2*n)},ql="#bfdcea",Xl=(()=>{let s=Bt(404),e=Float32Array.from({length:4096},s);return(t,n)=>e[(t&63)<<6|n&63]})(),ui=(s,e)=>{let t=Math.floor(s),n=Math.floor(e),i=Ht(0,1,s-t),r=Ht(0,1,e-n);return Pf(Pf(Xl(t,n),Xl(t+1,n),i),Pf(Xl(t,n+1),Xl(t+1,n+1),i),r)},ni=(s,e,t=4)=>{let n=0,i=.5,r=0;for(let a=0;a<t;a++)n+=ui(s,e)*i,r+=i,i*=.5,s=s*2.03+11.3,e=e*2.03+4.7;return n/r},If=[[5.6,19],[5,12.5],[5.4,7],[5.75,2.5],[5.5,-1.5],[5.3,-5]],jl=(s,e)=>{let t=9;for(let n=1;n<If.length;n++){let[i,r]=If[n-1],[a,o]=If[n],l=a-i,c=o-r,u=hi(((s-i)*l+(e-r)*c)/(l*l+c*c),0,1);t=Math.min(t,Math.hypot(s-i-l*u,e-r-c*u))}return Ht(.95,.35,t+(ui(s*1.3,e*1.3)-.5)*.55)},Lm=(s,e)=>Math.max(cn.inside(s,e)+1.1,gs(s,e)+1.35,yn(s,e)+.75,1.25-Math.hypot(s-Qe.hatch.x,e-Qe.hatch.z),...Qe.walls.map(t=>t.r+.12-Math.hypot(s-t.x,e-t.z))),Y_=(s,e)=>Ht(.56,.66,ni(s*.13+3,e*.13+8,3))*Ht(-1.1,-2.2,Math.max(cn.inside(s,e),gs(s,e),yn(s,e)))*(1-jl(s,e)),Dm=`
uniform vec3 uWho; uniform float uTime;
vec3 blow(vec3 at, float t, float stiff) {
  float g = sin(uTime * 1.5 + at.x * .45 + at.z * .3) * .5 + sin(uTime * 2.7 + at.x * 1.1 - at.z * .8) * .25 + sin(uTime * .6 + at.x * .12) * .6; vec2 o = vec2(.8, .35) * g * .10 * t * t * stiff;
  vec2 d = at.xz - uWho.xz; float l = length(d), near = smoothstep(.75, .15, l) * step(abs(uWho.y - at.y), 1.2); o += d / max(l, .05) * near * .22 * t; return vec3(o.x, -dot(o, o) * 1.2 - near * t * .07, o.y);
}
// the same push, turned into the plant's own directions
vec3 mine(mat4 m, vec3 v) { mat3 r = mat3(m); return transpose(r) * v / dot(r[0], r[0]); }`,Kl=class extends ua{get lawn(){return`vec4 nA = texture2D(uNoise, vW.xz * .11), nB = texture2D(uNoise, vW.xz * .9), nC = texture2D(uNoise, vW.xz * .43 + .3);
        vec3 grass = mix(${se("#4c8a34")}, ${se("#7fb044")}, smoothstep(.3, .7, nA.r)); grass = mix(grass, ${se("#a5b84e")}, smoothstep(.55, .75, nA.a) * .5); grass *= .82 + .36 * nB.g;
        float way = smoothstep(.25, .75, vWay + (nB.r - .5) * .5); grass = mix(grass, mix(${se("#b98d5c")}, ${se("#dcb987")}, nB.g) * (.85 + .3 * nC.r), way);`}height(e,t){return Math.hypot(e-We.x,t-We.z)>bn+.4?Ln(e,t):0}constructor(e,t){super(e,t),this.steam=new Gl(this),this.cave=new Wl(this)}happened(e){e.type==="arrive"&&this.cave.happened(e),super.happened(e),e.type!=="arrive"&&this.cave.happened(e),this.steam.happened(e)}sky(){let n=document.createElement("canvas");n.width=2048,n.height=640;let i=n.getContext("2d"),r=Bt(12),a=i.createLinearGradient(0,0,0,640);[[0,"#2f7fd0"],[.38,"#5aa8e2"],[.7,"#a5d5ee"],[.88,"#dcEEF0"],[1,ql]].forEach(([x,m])=>a.addColorStop(x,m)),i.fillStyle=a,i.fillRect(0,0,2048,640);let o=(x,m,g,b,_,y=.86)=>{for(let M of[0,-2048,2048])if(x+M>-g&&x+M<2048+g){i.save(),i.translate(x+M,m),i.scale(1,y);let w=i.createRadialGradient(0,0,0,0,0,g);w.addColorStop(0,`rgba(${b},${_})`),w.addColorStop(.62,`rgba(${b},${_*.92})`),w.addColorStop(.86,`rgba(${b},${_*.32})`),w.addColorStop(1,`rgba(${b},0)`),i.fillStyle=w,i.beginPath(),i.arc(0,0,g,0,7),i.fill(),i.restore()}};for(let x=0;x<46;x++){let m=r()*2048,g=640*(.12+r()*.5),b=60+r()*220;for(let _=0;_<9;_++)o(m+(_/8-.5)*b,g+(r()-.5)*10,14+r()*26,"255,255,255",.1,.28)}let l=(x,m,g,b)=>{let _=16+g/9|0,y=[];for(let M=0;M<_;M++){let w=r()*2-1,v=(1-w*w)*g*b*(.55+.6*r());y.push([x+w*g*.5,m-r()*v,g*(.055+.085*r()*(1-Math.abs(w)*.55))])}y.sort((M,w)=>w[1]-M[1]);for(let[M,w,v]of y)o(M,w+v*.06,v*1.05,"196,215,239",.8);for(let[M,w,v]of y)o(M-v*.06,w-v*.12,v*1,"221,232,246",.92);for(let[M,w,v]of y)o(M-v*.16,w-v*.3,v*.8,"255,253,247",.96);for(let M=0;M<7;M++)o(x+(M/6-.5)*g*1.15,m+g*.05,g*.13,"205,228,238",.5,.35)};for(let x=0;x<15;x++)l((x+r()*.7)/15*2048,640*(.7+r()*.13),110+r()*150,.3);for(let x=0;x<9;x++)l((x+.2+r()*.6)/9*2048,640*(.5+r()*.22),190+r()*240,.36);let c=new Jr(n);c.colorSpace=kt,c.wrapS=Yn,c.generateMipmaps=!1,c.minFilter=wt;let u=new wn({side:hn,depthWrite:!1,fog:!1,uniforms:{map:{value:c},uTime:Hi},vertexShader:"varying vec3 d; void main(){ d = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",fragmentShader:`uniform sampler2D map; uniform float uTime; varying vec3 d; void main(){ vec3 n = normalize(d); float el = asin(clamp(n.y, -1., 1.)), a = atan(n.x, -n.z) / 6.283185 + .5 + uTime * .00018; vec3 c = texture2D(map, vec2(a, clamp((el + .06) / 1.31, .002, .998))).rgb;
        c = mix(${se(ql)}, c, smoothstep(-.05, .05, n.y)); float s = max(0., dot(n, normalize(vec3(-.55, .62, .5)))); c += vec3(1., .86, .6) * (pow(s, 5.) * .16 + pow(s, 500.) * 4.); gl_FragColor = vec4(c, 1.);
#include <colorspace_fragment>
}`}),h=this.dome=new qe(new Kt(260,32,20),u);h.renderOrder=-1,this.scene.add(h);let f=new Li;f.add(new qe(new Kt(40,24,16),u));let d=new qe(new ai(40,24),new jt({color:10466410}));d.rotation.x=-Math.PI/2,d.position.y=-3,f.add(d);let p=new ms(this.renderer);this.scene.environment=p.fromScene(f,.02).texture,this.scene.environmentIntensity=.62,p.dispose(),this.clouds=new Ot,this.scene.fog=new ts(new Fe(ql),28,185),this.camera.far=320,this.uWho={value:new R}}lights(){super.lights(),this.sun.color.set("#ffe6bd"),this.sun.intensity=3.3;for(let e of this.scene.children)e.isHemisphereLight&&(e.color.set("#c5dcff"),e.groundColor.set("#a9b574"),e.intensity=.75)}ground(){this.fineness=212,super.ground();let e=this.groundMesh.geometry,t=e.attributes.position,n=new Float32Array(t.count);for(let a=0;a<t.count;a++)n[a]=jl(t.getX(a),t.getZ(a));e.setAttribute("aWay",new Ut(n,1));let i=e.index.array,r=[];for(let a=0;a<i.length;a+=3)Math.hypot(t.getX(i[a])-We.x,t.getZ(i[a])-We.z)<bn+2.6&&r.push(i[a],i[a+1],i[a+2]);e.setIndex(r)}get groundMore(){return["attribute float aWay; varying float vWay;","vWay = aWay;","varying float vWay;"]}hills(){let n=[],i=[];for(let l=0;l<=46;l++)for(let c=0;c<=150;c++){let u=bn+2+(l/46)**1.7*92,h=c/150*Math.PI*2,f=We.x+Math.sin(h)*u,d=We.z+Math.cos(h)*u;n.push(f,Ln(f,d)-(l<2?.03:0),d)}for(let l=0;l<46;l++)for(let c=0;c<150;c++){let u=l*151+c,h=u+150+1;i.push(u,h,u+1,h,h+1,u+1)}let r=new rt;r.setAttribute("position",new Re(n,3)),r.setIndex(i),r.computeVertexNormals();let a=tn(new Qt,{key:"country",vPars:"varying vec3 vW;",vMain:"vW = position;",fPars:"varying vec3 vW;",color:`
        vec4 a = texture2D(uNoise, vW.xz * .021), b = texture2D(uNoise, vW.xz * .13), c = texture2D(uNoise, vW.xz * .9); vec3 g = mix(${se("#5c9a3c")}, ${se("#93bd52")}, smoothstep(.3, .7, a.r)); g = mix(g, ${se("#b9c464")}, smoothstep(.55, .72, b.r) * .55);
        float far = smoothstep(24., 40., length(vW.xz - vec2(${Nt(We.x)}, ${Nt(We.z)})));
        g = mix(g, ${se("#8d6fd0")}, smoothstep(.60, .66, a.a + (b.g - .5) * .12) * far * .8); g = mix(g, ${se("#e2c45c")}, smoothstep(.62, .67, a.g + (b.r - .5) * .12) * far * .75);      // fields of lavender and of corn
        diffuseColor.rgb = g * (.80 + .3 * c.g + .12 * b.g);`}),o=new qe(r,a);o.receiveShadow=!0,this.scene.add(o),this.mountains(),this.valley()}mountains(){let e=new R(-.55,.62,.5).normalize(),t=Ee(ql);for(let n of[{R:118,h:14,f:5,base:-7,lo:"#4f8a72",hi:"#83b57c",fog:.2,snow:9,s:1},{R:160,h:34,f:4,base:-8,lo:"#4a75a4",hi:"#86aac8",fog:.18,snow:.74,s:5},{R:215,h:62,f:3,base:-8,lo:"#5b88bd",hi:"#a3c0dc",fog:.36,snow:.58,s:9}]){let a=[],o=[],l=(M,w,v)=>[Math.cos(M)*w+20+v,Math.sin(M)*w+20+v*1.7],c=M=>{let w=1-Math.abs(2*ui(...l(M,n.f*.72,n.s))-1),v=1-Math.abs(2*ui(...l(M,n.f*2.1,n.s+9))-1),S=ui(...l(M,n.f*5.5,n.s+3));return n.h*(.22+.52*w+.24*v+.1*S)};for(let M=0;M<=16;M++)for(let w=0;w<=420;w++){let v=w/420*Math.PI*2,S=M/16,C=c(v),[A,I]=l(v,11,n.s),N=(ni(A+S*2.3,I-S*3.1,3)-.5)*(1-S*.6),O=n.R-(1-S)*C*.95+N*n.h*.42;a.push(We.x+Math.sin(v)*O,n.base+C*S**1.15,We.z-Math.cos(v)*O)}for(let M=0;M<16;M++)for(let w=0;w<420;w++){let v=M*421+w,S=v+420+1;o.push(v,v+1,S,S,v+1,S+1)}let u=new rt;u.setAttribute("position",new Re(a,3)),u.setIndex(o),u.computeVertexNormals();let h=u.attributes.normal,f=[],d=Ee(n.lo),p=Ee(n.hi),x=Ee("#ffffff"),m=Ee("#5d7fae"),g=new Fe,b=new R,_=1;{b.set(h.getX(420*8),0,h.getZ(420*8));let M=420*8,w=We.x-a[M*3],v=We.z-a[M*3+2];b.x*w+b.z*v<0&&(_=-1)}for(let M=0;M<h.count;M++){b.set(h.getX(M),h.getY(M),h.getZ(M)).multiplyScalar(_);let w=hi(b.dot(e)*.5+.5,0,1),v=Math.floor(M/421)/16,S=(a[M*3+1]-n.base)/n.h;g.copy(d).lerp(p,Ht(.35,.85,w));let C=Ht(n.snow-.06,n.snow+.08,S+(ni(...l(M%421/420*6.28318,16,v*7),2)-.5)*.4+(b.y-.5)*.25);g.lerp(w>.5?x:Ee("#c3d6ee"),C*.92),g.lerp(m,(1-Ht(.2,.6,w))*.45),g.lerp(t,hi(n.fog+(1-Ht(0,.6,v))*.45,0,1)),f.push(g.r,g.g,g.b)}u.setAttribute("color",new Re(f,3));let y=new qe(u,new jt({vertexColors:!0,fog:!1,side:Ct}));y.renderOrder=-.5,this.scene.add(y)}}valley(){let e=new Ae,t=new ut,n=new R,i=new R,r=new R(0,1,0),a=Bt(31),o=(M,w,v,S)=>{let C=new Rt(M,w,v.length);return v.forEach(([A,I,N,O,P,F,U,D=0],V)=>{C.setMatrixAt(V,e.compose(n.set(A,I,N),t.setFromAxisAngle(r,D),i.set(O,P,F))),C.setColorAt(V,Ee(U))}),C.castShadow=!!S,this.scene.add(C),C},l=new qe(new ai(30,48),tn(new jt({color:"#a9d8e6"}),{key:"lake",vPars:"varying vec3 vW;",vMain:"vW = (modelMatrix * vec4(position, 1.)).xyz;",fPars:"varying vec3 vW;",color:"float w = texture2D(uNoise, vec2(vW.x * .05, vW.z * .22) + uTime * vec2(.004, .01)).r; diffuseColor.rgb = mix(diffuseColor.rgb, vec3(1.), smoothstep(.62, .74, w) * .6); diffuseColor.rgb = mix(diffuseColor.rgb, "+se("#6fb4d4")+", smoothstep(.5, .3, w) * .35);"}));l.rotation.x=-Math.PI/2,l.scale.set(1.5,.75,1),l.position.set(-3,-2.75,-64),this.scene.add(l);let c=[],u=[];for(let M=0;M<74;M++){let w=-52+a()*62,v=-88-a()*13,S=1.9+a()*1.3,C=2.1+a()*2.6,A=Math.max(-2.8,Ln(w,v))-.2+(v<-92?(-92-v)*.32:0),I=(a()-.5)*.8;c.push([w,A+C/2,v,S,C,S,["#f7e6cc","#f3d3bf","#efe3da","#f6dcb0"][a()*4|0],I]),u.push([w,A+C,v,S*.86,1.2+a()*.9,S*.86,["#c9685a","#d98468","#b8596a","#7f8fae"][a()*4|0],I+Math.PI/4])}c.push([-20,2.2,-90,2.4,10,2.4,"#f3e2cc"]),u.push([-20,7.2,-90,2,4.4,2,"#5f86a8",Math.PI/4]),o(new kn(1,1,1),new Qt,c);let h=new tr(1,1,4);h.translate(0,.5,0),o(h,new Qt({flatShading:!0}),u);let f=(M,w,v,S,C)=>{let A=new Zt(v*.86,v*1.1,S,26,12),I=A.attributes.position,N=[];for(let P=0;P<I.count;P++){let F=I.getX(P),U=I.getY(P),D=I.getZ(P),V=Math.atan2(D,F),k=1+(ni(Math.cos(V)*2.2+C,Math.sin(V)*2.2+U*.1,3)-.5)*.7;I.setXYZ(P,F*k,U+(U>S*.49?ni(F*.3+C,D*.3,2)*1.6:0),D*k);let G=Ee(U>S*.36?"#79a65a":"#8fa0a0").lerp(Ee("#6f8f86"),ni(V*3+C,U*.5,2)*.7);N.push(G.r,G.g,G.b)}A.computeVertexNormals(),A.setAttribute("color",new Re(N,3));let O=new qe(A,new Qt({vertexColors:!0}));O.position.set(M,S/2-4,w),this.scene.add(O)};f(34,-66,9,21,2),f(46,-56,10,15,8),f(24,-78,8,17,14);let d=tn(new jt({transparent:!0,depthWrite:!1,side:Ct}),{key:"fall",vPars:"varying vec2 vU;",vMain:"vU = uv;",fPars:"varying vec2 vU;",color:"float s = texture2D(uNoise, vec2(vU.x * .55, vU.y * .5 + uTime * .16)).g, e = smoothstep(0., .22, vU.x) * smoothstep(1., .78, vU.x); diffuseColor = vec4(mix("+se("#bfe0ee")+", vec3(1.), smoothstep(.35, .6, s)), e * (.72 + .28 * s) * smoothstep(0., .1, vU.y + s * .06));"});for(let[M,w,v,S,C]of[[31.5,-56.2,2.6,17,5.2],[36.4,-56.6,1.5,16,5],[41.5,-45.6,2,11,1.8],[21.5,-69.6,2,13,3]]){let A=new qe(new Ni(v,S,1,1),d);A.position.set(M,C,w),A.rotation.y=-.45,this.scene.add(A)}this.balloons=[[-19,15,-46,"#e9604f","#fff0d8",1],[25,20,-58,"#f3b13e","#fff3dc",1.1],[4,27,-84,"#5fa8b8","#fdf0da",1.2],[-38,23,22,"#e988a4","#fff0e4",1.1]].map(([M,w,v,S,C,A],I)=>{let N=[[.3,-2.6],[.55,-2.3],[1.25,-1.35],[1.9,-.2],[2.12,.7],[1.95,1.6],[1.35,2.4],[.6,2.85],[.01,2.95]].map(G=>new ae(...G)),O=new Di(new ss(N).getPoints(22),32).toNonIndexed(),P=O.attributes.position,F=[];for(let G=0;G<P.count;G+=3){let W=(O.attributes.uv.getX(G)+O.attributes.uv.getX(G+1)+O.attributes.uv.getX(G+2))/3,ee=(P.getY(G)+P.getY(G+1)+P.getY(G+2))/3,he=Ee(ee>.45&&ee<.95?"#c9903a":Math.floor(W*16)%2?S:C);for(let q=0;q<3;q++)F.push(he.r,he.g,he.b)}O.setAttribute("color",new Re(F,3));let U=new Gt;U.add(new qe(O,new Qt({vertexColors:!0})));let D=new qe(new Zt(.42,.34,.6,10),new Qt({color:"#8d5f38"}));D.position.y=-3.9,U.add(D);let V=new rt,k=[];for(let G=0;G<6;G++){let W=G/6*6.283;k.push(Math.cos(W)*.42,-2.5,Math.sin(W)*.42,Math.cos(W)*.38,-3.6,Math.sin(W)*.38)}return V.setAttribute("position",new Re(k,3)),U.add(new ns(V,new Ps({color:"#6d4a30"}))),U.position.set(M,w,v),U.scale.setScalar(A),U.userData={y:w,x:M,n:I},this.scene.add(U),U});let p=[],x=(M,w,v,S)=>{let C=Ln(M,w);p.push([M,C+v*.62,w,v,v*.95,v,S,a()*6],[M+v*.62,C+v*.42,w+v*.25,v*.68,v*.62,v*.68,S,a()*6],[M-v*.5,C+v*.4,w-v*.35,v*.7,v*.66,v*.7,S,a()*6])};for(let M=0;M<1500&&p.length<780;M++){let w=a()*6.283,v=30+a()*68,S=We.x+Math.sin(w)*v,C=We.z+Math.cos(w)*v;Math.hypot((S+3)/47,(C+64)/25)<1||S>-56&&S<14&&C<-84||ui(S*.07,C*.07)<.44||x(S,C,1.7+a()*1.8,["#5a9446","#6ea64c","#4b8550","#86b356","#e8a3b6","#e9c78a"][Math.min(5,a()*6.6|0)%(a()<.8?4:6)])}let m=M=>{let w=new as(1,M),v=w.attributes.position;for(let S=0;S<v.count;S++){let C=v.getX(S),A=v.getY(S),I=v.getZ(S),N=1+(ni(C*2.4+5+I,A*2.4+I*2.4,3)-.5)*.5;v.setXYZ(S,C*N,A*N,I*N)}return w},g=m(2),b=m(1),_=Array.from({length:8},()=>[]);for(let M of p)_[Math.floor((Math.atan2(M[0]-We.x,M[2]-We.z)/6.28319+1)*8)%8].push(M);let y=tn(new Qt,{key:"wood",vPars:"varying vec3 vP; varying vec3 vN2;",vMain:"vP = position; vN2 = mat3(instanceMatrix) * normal;",fPars:"varying vec3 vP; varying vec3 vN2;",bump:"normal = normalize((viewMatrix * vec4(normalize(vP * vec3(1., 1.3, 1.) + vec3(0., .25, 0.)), 0.)).xyz);",color:"vec4 t = texture2D(uNoise, vec2(atan(vP.x, vP.z) * .42, vP.y * .55)), t2 = texture2D(uNoise, vP.xz * 1.1 + vP.y * .7); float lf = t.g * .55 + t2.g * .45; diffuseColor.rgb *= mix(.46, 1.24, smoothstep(-.6, .9, vP.y + (lf - .5) * 2.2)) * (.74 + .52 * lf);"});for(let M of _)for(let[w,v]of[[g,M.filter(S=>Math.hypot(S[0]-We.x,S[2]-We.z)<60)],[b,M.filter(S=>Math.hypot(S[0]-We.x,S[2]-We.z)>=60)]])v.length&&o(w,y,v).computeBoundingSphere()}quicksand(){super.quicksand();let[e,t,n,i,r]=Gn.layers.map(a=>se(Wt[a]));this.rainbowMesh=this.sandPool(Gn,"rainbow",`
        vec3 L[5]; L[0] = ${e}; L[1] = ${t}; L[2] = ${n}; L[3] = ${i}; L[4] = ${r}; float dith = (gG.r - .5) * .34 + (n2.g - .5) * .5;
        float w = fract(atan(p.y, p.x) / 6.28318 + rr * .19 + (n1.r - .5) * .42 - uTime * .0035) * 5. + dith; int i = int(mod(w, 5.));
        float g = clamp((vDent - .015) / .20, 0., .999) * 5. + dith * .7; int j = int(clamp(g, 0., 4.9)); float dug = smoothstep(.012, .035, vDent + (gG.r - .5) * .012);
        c = tinted(mix(L[i], L[j], step(.5, dug)) * (.90 + .20 * n2.r));`)}plants(){this.trees(),this.meadow(),this.stones()}sprig(){let t=document.createElement("canvas");t.width=t.height=128;let n=t.getContext("2d"),i=Bt(8);n.translate(128/2,128/2);for(let a=0;a<26;a++){let o=a<14?1:.5,l=a*2.4+i()*.5,c=38*o*(.75+.35*i()),u=15+i()*7,h=7.5+i()*3,f=176+o*-20+i()*74|0;n.save(),n.rotate(l),n.translate(c,0),n.rotate((i()-.5)*1.1),n.fillStyle=`rgb(${f},${f},${f})`,n.beginPath(),n.moveTo(-u,0),n.quadraticCurveTo(0,-h*1.5,u,0),n.quadraticCurveTo(0,h*1.5,-u,0),n.fill(),n.restore()}let r=new Jr(t);return r.anisotropy=4,r}trees(){let e=Bt(17),t=new Ae,n=new ut,i=new R,r=new R,a=new R(0,1,0),o=this.sprig(),l=xr.map((f,d)=>[f.x,f.z,f.h*.4,["#7dbb4a","#ef9fbc","#67ab50","#f0b7c9","#8cc152"][d]]);for(let[f,d,p,x]of[[-13.5,-12,1.5,"#6fb04a"],[-14,3,1.35,"#f3cf94"],[-9.5,14,1.5,"#74b54e"],[24,-13,1.6,"#f0a4be"],[26,1,1.5,"#6cae4a"],[21,14.5,1.4,"#8fc255"],[2.5,18.6,1.4,"#efa6c0"],[13,20,1.5,"#6dad4c"],[-17,-5,1.6,"#64a44c"],[30,-8,1.7,"#78b651"],[-20,12,1.7,"#ee9dbb"],[31,10,1.7,"#6aab4b"]])l.push([f,d,p,x]);let c=tn(new Qt({map:o,alphaTest:.42,side:Ct,alphaToCoverage:!0}),{key:"leaf",uniforms:{uWho:this.uWho},vPars:"attribute float aIn; varying float vAo; varying vec3 vUpN;"+Dm,vMain:"vAo = aIn; vec3 at = (instanceMatrix * vec4(position, 1.)).xyz; float sw = sin(uTime * 1.7 + at.x * 1.3 + at.y * 2.1) * .5 + sin(uTime * 3.1 + at.z * 2.3) * .3; transformed += mine(instanceMatrix, vec3(sw, sw * .4, sw * .5) * .035);",fPars:"varying float vAo;",bump:"normal = normalize(vNormal);",color:"diffuseColor.rgb *= mix(vec3(.42, .50, .55), vec3(1.16, 1.12, .98), vAo);"}),u=tn(new Qt,{key:"core",color:"diffuseColor.rgb *= vec3(.40, .46, .46);"}),h=tn(new Qt({color:"#8a6244"}),{key:"bark",vPars:"varying vec3 vP;",vMain:"vP = position;",fPars:"varying vec3 vP;",color:"diffuseColor.rgb *= .62 + .75 * texture2D(uNoise, vec2(atan(vP.x, vP.z) * .35, vP.y * .12)).g;"});for(let f=0;f<3;f++){let d=l.filter((P,F)=>F%3===f),p=[[0,2.75,0,1]];for(let P=0;P<7;P++){let F=P/7*6.283+e()*.5,U=.72+e()*.3;p.push([Math.cos(F)*U,2.15+e()*.75,Math.sin(F)*U,.62+e()*.24])}p.push([.2-e()*.4,3.45,.2-e()*.4,.68]);let x=[],m=[],g=[],b=[],_=[],y=new R(0,2.55,0),M=new R,w=new R,v=new R,S=new R,C=new R;for(let[P,F,U,D]of p){let V=74*D|0;for(let k=0;k<V;k++){if(M.set(e()*2-1,e()*2-1,e()*2-1).normalize(),S.set(P,F,U).addScaledVector(M,D*(.8+e()*.26)),p.some(([q,ie,ue,_e])=>(q!==P||ie!==F)&&Math.hypot(S.x-q,S.y-ie,S.z-ue)<_e*.74))continue;C.copy(S).sub(y).normalize().lerp(M,.45).normalize(),w.set(e()-.5,e()-.5,e()-.5).cross(M).normalize(),v.crossVectors(M,w);let G=(e()-.5)*.9;w.addScaledVector(M,G).normalize();let W=.25+e()*.13,ee=x.length/3,he=hi(Ht(1.5,3.7,S.y)*.65+Ht(-.5,.9,C.dot(this.sunDir))*.5+(e()-.5)*.22,0,1);for(let[q,ie]of[[-1,-1],[1,-1],[1,1],[-1,1]])x.push(S.x+(w.x*q+v.x*ie)*W,S.y+(w.y*q+v.y*ie)*W,S.z+(w.z*q+v.z*ie)*W),m.push(C.x,C.y,C.z),g.push(q*.5+.5,ie*.5+.5),b.push(he);_.push(ee,ee+1,ee+2,ee,ee+2,ee+3)}}let A=new rt;A.setAttribute("position",new Re(x,3)),A.setAttribute("normal",new Re(m,3)),A.setAttribute("uv",new Re(g,2)),A.setAttribute("aIn",new Re(b,1)),A.setIndex(_);let I=this.merge(p.map(([P,F,U,D])=>{let V=new as(D*.8,2);return V.translate(P,F,U),V})),N=new Zt(.13,.27,2.5,9,7),O=N.attributes.position;for(let P=0;P<O.count;P++){let F=(O.getY(P)+1.25)/2.5,U=Math.atan2(O.getZ(P),O.getX(P)),D=1+Math.max(0,.22-F)*2.4*(1+.5*Math.sin(U*4+f));O.setXYZ(P,O.getX(P)*D+Math.sin(F*3+f*2)*.1,O.getY(P)+1.2,O.getZ(P)*D+Math.cos(F*2.6+f)*.07)}N.computeVertexNormals();for(let[P,F,U,D]of[[A,c,!1,!0],[I,u,!0,!0],[N,h,!0,!1]]){let V=new Rt(P,F,d.length);d.forEach(([k,G,W,ee],he)=>{V.setMatrixAt(he,t.compose(i.set(k,Ln(k,G),G),n.setFromAxisAngle(a,he*1.9+f),r.set(W,W,W))),D&&V.setColorAt(he,Ee(ee))}),V.castShadow=U,V.receiveShadow=!0,this.scene.add(V)}}}merge(e){let t=[],n=[];for(let r of e)r.index&&(r=r.toNonIndexed()),t.push(...r.attributes.position.array),n.push(...r.attributes.normal.array);let i=new rt;return i.setAttribute("position",new Re(t,3)),i.setAttribute("normal",new Re(n,3)),i}get sunDir(){return this._sd||(this._sd=new R(-.55,.62,.5).normalize())}meadow(){let e=Bt(55),t="normal = normalize((viewMatrix * vec4(0., 1., 0., 0.)).xyz);",n=new Ae,i=new ut,r=new R,a=new R,o=new R(0,1,0),l=F=>{let U=[],D=[],V=[],k=[];F((...ee)=>{for(let[he,q,ie,ue,_e]of ee)k.push(U.length/3),U.push(he,q,ie),D.push(ue),V.push(_e||0)});let W=new rt;return W.setAttribute("position",new Re(U,3)),W.setAttribute("normal",new Re(U.map((ee,he)=>he%3===1?1:0),3)),W.setAttribute("aT",new Re(D,1)),W.setAttribute("aTone",new Re(V,1)),W},c=(F,U,D,V,k,G,W,ee=0)=>{let he=Math.cos(V)*k,q=Math.sin(V)*k,ie=-Math.sin(V)*W,ue=Math.cos(V)*W,_e=(fe,Le,dt)=>[U+he*fe*Le+ie*dt*dt,G*dt,D+q*fe*Le+ue*dt*dt,dt,ee];F(_e(1,-1,0),_e(1,1,0),_e(.82,1,.5)),F(_e(1,-1,0),_e(.82,1,.5),_e(.82,-1,.5)),F(_e(.82,-1,.5),_e(.82,1,.5),_e(0,0,1))},u=l(F=>{for(let U=0;U<7;U++){let D=e()*6.283,V=Math.sqrt(e())*.16;c(F,Math.cos(D)*V,Math.sin(D)*V,e()*6.283,.011+e()*.007,.6+e()*.5,(e()-.5)*.7,e())}}),h=l(F=>{for(let U=0;U<8;U++){let D=e()*6.283,V=Math.sqrt(e())*.15,k=Math.cos(D)*V,G=Math.sin(D)*V,W=.78+e()*.3,ee=(e()-.5)*.16,he=(e()-.5)*.16;c(F,k,G,e()*6.283,.007,W*.72,.05);for(let q=0;q<2;q++){let ie=W*(.48+q*.21),ue=ie+W*.3,_e=.029-q*.007,fe=(ie/W)**2,Le=(ue/W)**2;for(let dt=0;dt<3;dt++){let Ge=dt/3*6.283+D,$e=Ge+2.094,tt=ie+(ue-ie)*.35;F([k+ee*fe,ie,G+he*fe,.9,1],[k+ee*Le+Math.cos(Ge)*_e,tt,G+he*Le+Math.sin(Ge)*_e,.95,1.3+q*.2],[k+ee*Le+Math.cos($e)*_e,tt,G+he*Le+Math.sin($e)*_e,.95,1.3+q*.2]),F([k+ee*Le+Math.cos(Ge)*_e,tt,G+he*Le+Math.sin(Ge)*_e,.95,1.4+q*.2],[k+ee*Le,ue,G+he*Le,1,2],[k+ee*Le+Math.cos($e)*_e,tt,G+he*Le+Math.sin($e)*_e,.95,1.4+q*.2])}}}}),f=l(F=>{for(let U=0;U<5;U++){let D=e()*6.283,V=Math.sqrt(e())*.17,k=Math.cos(D)*V,G=Math.sin(D)*V,W=.8+e()*.3,ee=.04,he=W*.42,q=W*.62;F([k-.008,0,G,0,0],[k+.008,0,G,0,0],[k,he,G,.8,0]);for(let ie=0;ie<3;ie++){let ue=ie/3*6.283+D,_e=ue+2.094,fe=[k+Math.cos(ue)*ee,q,G+Math.sin(ue)*ee,.95,1.5],Le=[k+Math.cos(_e)*ee,q,G+Math.sin(_e)*ee,.95,1.5];F([k,he,G,.9,1],fe,Le),F(fe,[k,W,G,1,2],Le)}}}),d=l(F=>{for(let U=0;U<6;U++){let D=e()*6.283,V=Math.sqrt(e())*.17,k=Math.cos(D)*V,G=Math.sin(D)*V,W=e()*6.283,ee=.017,he=.62+e()*.5,q=e(),ie=(e()-.5)*.35,ue=(e()-.5)*.35;F([k-Math.cos(W)*ee,0,G-Math.sin(W)*ee,0,q],[k+Math.cos(W)*ee,0,G+Math.sin(W)*ee,0,q],[k+ie,he,G+ue,1,q])}}),p=l(F=>{c(F,0,0,.4,.008,.9,.04),c(F,.02,0,2,.02,.4,.2);for(let U=0;U<8;U++){let D=U/8*6.283,V=.26,k=.3,G=.9;F([0,G,0,1,1.05],[Math.cos(D-k)*V*.8,G+.06,Math.sin(D-k)*V*.8,1,1.5],[Math.cos(D)*V,G+.03,Math.sin(D)*V,1,1.7]),F([0,G,0,1,1.05],[Math.cos(D)*V,G+.03,Math.sin(D)*V,1,1.7],[Math.cos(D+k)*V*.8,G+.06,Math.sin(D+k)*V*.8,1,1.5]);let W=D+.39;F([0,G+.1,0,1,3],[Math.cos(D)*.075,G+.06,Math.sin(D)*.075,1,3],[Math.cos(W*1)*.075,G+.06,Math.sin(W)*.075,1,3])}}),x=(F,U)=>tn(new Qt({side:Ct}),{key:F,uniforms:{uWho:this.uWho},vPars:"attribute float aT; attribute float aTone; varying float vT; varying float vTone; varying vec3 vAt;"+Dm,vMain:"vT = aT; vTone = aTone; vec3 at = instanceMatrix[3].xyz; vAt = at; transformed += mine(instanceMatrix, blow(at, aT, "+(F==="lav"?"1.3":"1.")+"));",fPars:"varying float vT; varying float vTone; varying vec3 vAt;",bump:t,color:U}),m=x("tuft","vec3 tip = diffuseColor.rgb; diffuseColor.rgb = mix(tip * vec3(.42, .52, .40), tip * vec3(1.18, 1.14, .95), vT) * (.86 + .28 * vTone);"),g=x("lav",`diffuseColor.rgb = vTone < .5 ? mix(${se("#4b7a3c")}, ${se("#7ba65a")}, vT) : mix(${se("#6a4bc4")}, ${se("#c3a8f6")}, clamp(vTone - 1., 0., 1.)) * diffuseColor.rgb;`),b=x("daisy",`vec3 petal = diffuseColor.rgb; diffuseColor.rgb = vTone < .5 ? mix(${se("#3f7a30")}, ${se("#7fae4a")}, vT) : vTone > 2.5 ? ${se("#f4b52e")} : petal * mix(.72, 1.05, clamp((vTone - 1.) * 1.4, 0., 1.));`);this.patches=[];let _=(F,U,D,V,k)=>{let G=new Map;for(let W of D){let ee=Math.floor(W[0]/V)+","+Math.floor(W[1]/V);(G.get(ee)||G.set(ee,[]).get(ee)).push(W)}for(let W of G.values()){W.sort(()=>e()-.5);let ee=new Rt(F,U,W.length);W.forEach(([he,q,ie,ue,_e],fe)=>{ee.setMatrixAt(fe,n.compose(r.set(he,Ln(he,q)-.01,q),i.setFromAxisAngle(o,e()*6.283),a.set(ie,ue,ie))),ee.setColorAt(fe,_e)}),ee.receiveShadow=!0,ee.computeBoundingSphere(),this.scene.add(ee),this.patches.push({m:ee,all:W.length,far:k,at:ee.boundingSphere.center.clone()})}},y=Ee("#6faa3e"),M=Ee("#a6cf56"),w=Ee("#d3d46c"),v=Ee("#4f9a4a"),S=(F,U)=>{let D=ni(F*.22,U*.22,3);return y.clone().lerp(M,Ht(.3,.7,D)).lerp(w,Ht(.58,.75,ui(F*.35+9,U*.35))*.6).lerp(v,Ht(.62,.8,ui(F*.18+30,U*.18+5))*.6)},C=[],A=[],I=[],N=[],O=[],P=bn+2.4;for(let F=We.z-P;F<We.z+P;F+=.235)for(let U=We.x-P;U<We.x+P;U+=.235){let D=U+(e()-.5)*.23,V=F+(e()-.5)*.23;if(Math.hypot(D-We.x,V-We.z)>P||Lm(D,V)>(ui(D*2,V*2)-.5)*.35||jl(D,V)>.25+e()*.5)continue;let G=Y_(D,V);if(e()<G*.85){e()<.55&&A.push([D,V,.9+e()*.35,.4+e()*.17,Ee("#ffffff").multiplyScalar(.85+e()*.3)]);continue}let W=.15+e()*.08+ui(D*.5,V*.5)*.09;C.push([D,V,.95+e()*.35,W,S(D,V)])}for(let F=0;F<9e3&&I.length<640;F++){let U=e()*6.283,D=Math.sqrt(e())*P,V=We.x+Math.cos(U)*D,k=We.z+Math.sin(U)*D;if(Lm(V,k)>-.15||jl(V,k)>.2||ui(V*.55+50,k*.55)<.56)continue;let G=.26+e()*.12;I.push([V,k,G,.26+e()*.14,Ee(["#ffffff","#fff6e0","#ffe27a","#ff9db4","#ff8068","#bcd0ff"][ui(V*.4,k*.4+70)*7.5%6|0])])}for(let F=0;F<9500;F++){let U=e()*6.283,D=bn+2.2+e()**1.35*24,V=We.x+Math.cos(U)*D,k=We.z+Math.sin(U)*D,G=1.5+(D-16)*.05;ni(V*.13+3,k*.13+8,3)>.6?O.push([V,k,G*1.1,.5+e()*.2,Ee("#ffffff")]):N.push([V,k,G*1.25,.3+e()*.16,S(V,k)])}_(u,m,C,6.9,26),_(d,m,N,21,60),_(h,g,A,12,26),_(f,g,O,21,60),_(p,b,I,17,30),this.lush=1}stones(){let e={pos:[],nor:[],col:[]},t=(c,u,h,f,d=.72,p=null)=>{let x=new as(1,h>.2?4:p?2:1),m=x.attributes.position,g=[],b=new Fe;for(let v=0;v<m.count;v++){let S=m.getX(v),C=m.getY(v),A=m.getZ(v),I=.86+(ni(S*1.3+f,C*1.3+A*1.1+f,3)-.4)*.75;m.setXYZ(v,S*I*h,Math.max(-.3,C)*I*h*d,A*I*h)}let _=this.weld(x),y=_.attributes.normal,M=_.attributes.position;for(let v=0;v<M.count;v++){let S=Ht(.55,.85,y.getY(v)+(ni(M.getX(v)*5+f,M.getZ(v)*5,2)-.5)*.7);b.set("#a7a39b").lerp(Ee("#7d7f86"),ni(M.getX(v)*3,M.getY(v)*6+f,2)*.8).lerp(Ee("#87a951"),S*.85),p&&b.copy(p).multiplyScalar(.86+.28*y.getY(v)),g.push(b.r,b.g,b.b)}_.setAttribute("color",new Re(g,3)),_.rotateY(f),_.translate(c,.02,u);let w=_.toNonIndexed();e.pos.push(...w.attributes.position.array),e.nor.push(...w.attributes.normal.array),e.col.push(...w.attributes.color.array)};vo.forEach((c,u)=>{t(c.x,c.z,c.r*1.25,u*3.1+1,c.h/c.r*.72),t(c.x+c.r*1.15,c.z+c.r*.5,c.r*.5,u*2.3+5)});let n=Bt(91);for(let c=0;c<34;c++){let u=n()*6.283,h=In.x+Math.cos(u)*5.3,f=In.z+Math.sin(u)*5.3,d=In.inside(h,f);d<-.2&&d>-1.5&&t(h,f,.05+n()*.1,c)}for(let c=0;c<46;c++){let u=c/46*6.283+n()*.08,h=Gn.r+.52+n()*.5,f=Gn.x+Math.cos(u)*h,d=Gn.z+Math.sin(u)*h,p=Gn.inside(f,d);p<-.25&&p>-1.3&&t(f,d,.1+n()*.09,c+3,.7,Ee(Wt[Gn.layers[c%5]]).lerp(Ee("#ffffff"),.18))}{let c=new rt;c.setAttribute("position",new Re(e.pos,3)),c.setAttribute("normal",new Re(e.nor,3)),c.setAttribute("color",new Re(e.col,3));let u=new qe(c,new Qt({vertexColors:!0}));u.castShadow=u.receiveShadow=!0,this.scene.add(u)}let i=[];for(let c=0;c<=44;c++){let u=c/44,h=Math.sqrt(Math.max(0,1-Math.max(0,u*1.02-.02)**2.6));i.push(new ae(Math.max(.001,.5*h*(1+.055*Math.abs(Math.sin(u*22)))),u*.86))}let r=new Di(i,36),a=tn(new Qt({color:"#e2ac4c"}),{key:"straw",vPars:"varying vec3 vP;",vMain:"vP = position;",fPars:"varying vec3 vP;",color:"float turn = atan(vP.x, vP.z); diffuseColor.rgb *= (.70 + .55 * texture2D(uNoise, vec2(turn * 1.6 + vP.y * 3., vP.y * 1.2)).g) * (.72 + .36 * abs(sin(vP.y / .86 * 22.)));"}),o=new Qt({color:"#94683f"}),l=new jt({color:"#3a2412"});for(let[c,u]of bo.entries()){let h=u.s*(c?.95:1.25),f=new Gt,d=new qe(r,a),p=new qe(new Zt(.56,.56,.07,20),o),x=new qe(new ai(.095,16),l);d.position.y=.42,p.position.y=.39,x.position.set(0,.62,.522),f.add(d,p,x);for(let m=0;m<4;m++){let g=new qe(new Zt(.045,.055,.4,7),o);g.position.set(Math.cos(m*1.571+.78)*.4,.19,Math.sin(m*1.571+.78)*.4),f.add(g)}f.traverse(m=>{m.castShadow=m.receiveShadow=!0}),f.position.set(u.x,0,u.z),f.rotation.y=.9+c*.35,f.scale.setScalar(h),this.scene.add(f)}}weld(e){let t=e.attributes.position,n=new Map,i=[],r=[];for(let o=0;o<t.count;o++){let l=[t.getX(o),t.getY(o),t.getZ(o)].map(c=>Math.round(c*1e4)).join();n.has(l)||(n.set(l,i.length/3),i.push(t.getX(o),t.getY(o),t.getZ(o))),r.push(n.get(l))}let a=new rt;return a.setAttribute("position",new Re(i,3)),a.setIndex(r),a.computeVertexNormals(),a}bees(){this.beeShape=new Kt(.62,12,9),super.bees()}get herLight(){return this.her||(this.her={uCaveC:{value:new Fe},uCaveD:{value:new R(0,1,0)}})}get glow(){return`float rim = pow(1. - clamp(dot(normal, normalize(vViewPosition)), 0., 1.), 3.);
        if (uBelow < .5) outgoingLight += diffuseColor.rgb * (vec3(.13, .14, .17) + vec3(1., .93, .8) * rim * .55);
        else { float w = dot(normal, uCaveD) * .5 + .5; outgoingLight = outgoingLight * .55 + diffuseColor.rgb * uCaveC * (.30 + 1.15 * w * w) + (uCaveC * .6 + vec3(.10, .22, .34)) * rim * .8;
          vec3 own = mix(vec3(.62, .40, .16) * .55, pow(ti.rgb, vec3(2.2)) * .95, ti.a); outgoingLight += own * gCov * (1. - gHon) * (.42 + .75 * smoothstep(.55, .95, gG2.b)) + vec3(1., .52, .07) * gHon * (.30 + .25 * smoothstep(.2, 1.2, gH)); }
        `}get cut(){return["attribute float aHair; varying vec4 vLock;","vLock = vec4(position, aHair);","varying vec4 vLock; uniform vec3 uCaveC; uniform vec3 uCaveD;",`
        if (vLock.w > .5 && vLock.z > .02) { float ax = abs(vLock.x), x = vLock.x, line = .015 + .042 * cos(x * 13. + .9) + .020 * abs(sin(x * 27. + .6)) - smoothstep(.185, .285, ax) * .36; if (vLock.y < line) discard; }`]}girl(){super.girl(),this.parts[vs.hair].castShadow=!1}skin(){let e=this.fine=7,t=Et.w*e,n=Et.h*e,i=this.skinPx=new Uint8Array(t*n*4),r=(d,p)=>ni(d*9+3,p*9+5,2)-.5;this.faceTile=Et.tiles.find(d=>d.pi===vs.head&&d.fi===4);let a={skin:"#fbd3b0",shirt:"#2fa79c",deep:"#1f8a86",cream:"#fff1da",pants:"#5a62b8",shoe:"#e9695f",sole:"#fff1da",hair:"#5b3422",shine:"#a3663c",tie:"#f0626f"};for(let d in a){let p=parseInt(a[d].slice(1),16);a[d]=[p>>16,p>>8&255,p&255]}let o=(d,p,x)=>d.map((m,g)=>m+(p[g]-m)*x),l=.006,c=(d,p)=>Ht(p-l,p+l,d);this.paint=(d,p)=>{for(let x=0;x<d.nv*e;x++)for(let m=0;m<d.nu*e;m++){let[g,b]=p(Os(Dn[d.pi],vr[d.fi],hi((m-e/2+.5)/((d.nu-1)*e),0,1),hi((x-e/2+.5)/((d.nv-1)*e),0,1))),_=((d.y*e+x)*t+d.x*e+m)*4;i[_]=g[0],i[_+1]=g[1],i[_+2]=g[2],i[_+3]=b}};let u=(d,p)=>o(o(a.hair,a.shine,hi(.35+r(Math.atan2(d[0],d[2])*1.5,d[1]*.12)*1.5,0,1)*.6),a.shine,Ht(.1,.02,Math.abs(d[1]-p))*.35),h={torso:d=>{let p=d[1]+.3,x=o(a.deep,a.shirt,Ht(0,.35,p));return x=o(x,a.cream,c(p,.075)-c(p,.115)),x=o(x,a.cream,c(p,.52)),o(x,a.cream,d[2]>0?Ht(.021,.015,Math.hypot(d[0],(p-.42)%.12-.02))*c(p,.2):0)},head:()=>a.skin,arm:d=>{let p=d[1]+.23,x=o(a.skin,a.shirt,c(p,.19));return o(x,a.cream,c(p,.165)-c(p,.2))},leg:d=>{let p=d[1]+.25,x=o(a.shoe,a.pants,c(p,.145));return x=o(x,a.cream,c(p,.13)-c(p,.165)),o(a.sole,x,c(p,.03))},hair:d=>u(d,.16),hairBack:d=>u(d,0),tai:d=>{let p=.27-d[1];return o(a.tie,u(d,.03),c(p,.085))}};for(let d of Et.tiles)if(d!==this.faceTile){let p=Dn[d.pi].name,x=h[p]||h[p.slice(0,3)];this.paint(d,m=>{let g=x(m),b=1+r(m[0]+m[2],m[1])*.05;return[[hi(g[0]*b,0,255),hi(g[1]*b,0,255),hi(g[2]*b,0,255)],255]})}this.K=a,this.face("calm");let f=this.skinTex=new vn(i,t,n);return f.colorSpace=kt,f.magFilter=f.minFilter=wt,f.needsUpdate=!0,f}face(e){if(this.mood===e)return;this.mood=e;let t=this.K,n=(d,p,x)=>d.map((m,g)=>m+(p[g]-m)*x),i=(d,p)=>Ht(p+.004,p-.004,d),r=[58,34,34],a=[126,74,44],o=[255,255,255],l=[186,66,72],c=[246,134,134],u=[246,150,136],h=e==="oh"?1.12:1,f=(d,p,x,m,g,b,_,y)=>{let M=Math.atan2(p-m,d-x);return M>_&&M<y?i(Math.abs(Math.hypot(d-x,p-m)-g),b):0};this.paint(this.faceTile,([d,p])=>{let x=n(t.skin,[255,226,200],Ht(-.2,.25,p)*.25),m=255,g=Math.abs(d),b=Math.sign(d)||1;if(x=n(x,u,Ht(.085,.02,Math.hypot((g-.225)*.85,p+.135))*.62),e==="shut")x=n(x,r,f(g,p,.14,-.045,.058,.009,.35,2.8));else{let _=(g-.14)/(.052*h),y=(p+.035)/(.078*h),M=Math.hypot(_,y)*.06,w=i(M,.06);if(w>0){let v=n(r,a,Ht(.2,-.9,y));v=n(v,o,i(Math.hypot(d-b*.14+.018,p+.004),.019)),v=n(v,o,i(Math.hypot(d-b*.14-.018,p+.068),.009)*.85),x=n(x,v,w),w>.5&&(m=0)}x=n(x,r,f(g,p,.143,-.04,.083*h,.0075,.45,2.45))}if(x=n(x,t.hair,f(g,p,.145,e==="oh"?.055:.03,.075,.006,1,2.1)*.75),e==="oh"){let _=Math.hypot(d/.034,(p+.175)/.042)*.04;x=n(x,l,i(_,.04)),x=n(x,c,i(_,.04)*Ht(-.18,-.205,p))}else if(e==="happy"){let _=Math.hypot(d,p+.135);p<-.135&&(x=n(x,l,i(_,.062)),x=n(x,c,i(_,.062)*Ht(-.165,-.185,p)))}else x=n(x,l,f(d,p,0,-.105,.058,.0065,-2.55,-.6));return[x,m]}),this.skinTex&&(this.skinTex.needsUpdate=!0)}boxFor(e,t){let n=[],i=[],r=[],a=[],o=[],l=this.fine,c=new R,u=new R;for(let p of Et.tiles)if(p.pi===t){let x=vr[p.fi],m=Math.max(8,Math.round(p.nu*1.3)),g=Math.max(8,Math.round(p.nv*1.3)),b=n.length/3,_=.004;for(let y=0;y<=g;y++)for(let M=0;M<=m;M++){let w=M/m,v=y/g,S=Os(e,x,w,v),C=Os(e,x,Math.max(0,w-_),v),A=Os(e,x,Math.min(1,w+_),v),I=Os(e,x,w,Math.max(0,v-_)),N=Os(e,x,w,Math.min(1,v+_));c.set(A[0]-C[0],A[1]-C[1],A[2]-C[2]),u.set(N[0]-I[0],N[1]-I[1],N[2]-I[2]),c.crossVectors(u,c).normalize(),n.push(...S),i.push(c.x,c.y,c.z),r.push((p.x+(.5+w*(p.nu-1)))/Et.w,(p.y+(.5+v*(p.nv-1)))/Et.h),a.push((p.x+.5+w*(p.nu-1))/Et.w,(p.y+.5+v*(p.nv-1))/Et.h)}for(let y=0;y<g;y++)for(let M=0;M<m;M++){let w=b+y*(m+1)+M,v=w+m+1;o.push(w,v,w+1,v,v+1,w+1)}}let h=new Map,f=p=>Math.round(n[p]*2e3)+","+Math.round(n[p+1]*2e3)+","+Math.round(n[p+2]*2e3);for(let p=0;p<n.length;p+=3){let x=f(p),m=h.get(x)||h.set(x,[0,0,0]).get(x);for(let g=0;g<3;g++)m[g]+=i[p+g]}for(let p=0;p<n.length;p+=3){let x=h.get(f(p)),m=Math.hypot(...x)||1;for(let g=0;g<3;g++)i[p+g]=x[g]/m}let d=new rt;return d.setAttribute("position",new Re(n,3)),d.setAttribute("normal",new Re(i,3)),d.setAttribute("uv",new Re(r,2)),d.setAttribute("aCoat",new Re(a,2)),d.setAttribute("aHair",new Re(new Float32Array(n.length/3).fill(e.name==="hair"?1:0),1)),d.setIndex(o),d}lighten(){if(this.cave.on){let e=this.cave.uMirror.value;return this.cave.uMirror.value=0,!!e}return this.lush<.5?!1:(this.lush*=.72,!0)}draw(e,t){if(this.cave.on){this.camera.position.copy(t.pos),this.camera.lookAt(t.at),this.camera.updateMatrixWorld();for(let a of this.parts)a.visible=!0;return this.cave.draw(e),super.draw(e,t)}this.cave.setCrown(this.sim.time);let n=this.sim.p,i=this.sim.time;this.uWho.value.set(n.x,n.y,n.z);for(let a of this.patches){let o=Math.hypot(a.at.x-t.pos.x,a.at.z-t.pos.z);a.m.count=Math.ceil(a.all*this.lush*hi(1.25-o/a.far,.3,1))}for(let a of this.balloons){let{y:o,x:l,n:c}=a.userData;a.position.y=o+Math.sin(i*.25+c*2)*.7,a.position.x=l+Math.sin(i*.03+c)*5,a.rotation.y=i*.03+c}let r=this.sim.cannon&&this.sim.cannon.phase==="up";for(let a of this.parts)a.visible=!r;this.sim.goo.rainbow.busy>-.5&&this.rainbowMesh.userData.follow(),this.steam.draw(e),super.draw(e,t)}};var He,Ri,Jl,Wi,$l,Zl,di={},Df=!1,Tt=(s,e)=>s+Math.random()*(e-s);function da(){if(!He){let s=window.AudioContext||window.webkitAudioContext;if(!s)return;try{navigator.audioSession&&(navigator.audioSession.type="playback")}catch{}He=new s;let e=He.createDynamicsCompressor();e.threshold.value=-16,e.ratio.value=5,e.connect(He.destination),Ri=He.createGain(),Ri.gain.value=Df?0:.9,Ri.connect(e),Jl=He.createGain(),Jl.gain.value=0;let t=He.createConvolver(),n=He.createBuffer(2,He.sampleRate*3,He.sampleRate);for(let a=0;a<2;a++){let o=n.getChannelData(a),l=0;for(let c=0;c<o.length;c++){let u=c/o.length;l+=(Math.random()*2-1-l)*(.55-.42*u),o[c]=l*(1-u)**2.6*(c<He.sampleRate*.02?c/(He.sampleRate*.02):1)}}t.buffer=n,Ri.connect(Jl).connect(t).connect(e),$l=He.createBuffer(1,He.sampleRate*2,He.sampleRate);let i=$l.getChannelData(0);for(let a=0;a<i.length;a++)i[a]=Math.random()*2-1;Zl=He.createBuffer(1,He.sampleRate*2,He.sampleRate);let r=Zl.getChannelData(0);for(let a=0;a<r.length;a++)r[a]*=0;for(let a=0;a<5200;a++){let o=Math.random()*(r.length-60)|0,l=Math.random()**3*(Math.random()<.5?-1:1),c=8+Math.random()*40|0;for(let u=0;u<c;u++)r[o+u]+=l*Math.exp(-u/(c*.3))*(Math.random()*2-1)}di.wind=Yl("lowpass",420,.4),di.honey=Yl("bandpass",210,1.6),di.sand=Yl("bandpass",2600,.5,!0),di.water=Yl("bandpass",900,.6),di.wind.gain.value=.02}He.state!=="running"&&He.resume().catch(()=>{})}function Fm(s){Df=s,Ri&&Ri.gain.setTargetAtTime(s?0:.9,He.currentTime,.03)}function Um(s){He&&(s?He.suspend():He.resume()).catch(()=>{})}function Yl(s,e,t,n){let i=He.createBufferSource(),r=He.createBiquadFilter(),a=He.createGain();return i.buffer=n?Zl:$l,i.loop=!0,r.type=s,r.frequency.value=e,r.Q.value=t,a.gain.value=0,i.connect(r).connect(a).connect(Ri),i.start(0,Math.random()),a.filter=r,Object.assign(a,{f:r})}var qi=(s,e,t,n,i=0,r=.6)=>bt("bandpass",s,e,t,n,r,i,!0);function bt(s,e,t,n,i,r=1,a=0,o){let l=He.currentTime+a,c=He.createBufferSource(),u=He.createBiquadFilter(),h=He.createGain();c.buffer=o?Zl:$l,u.type=s,u.Q.value=r,u.frequency.setValueAtTime(e,l),u.frequency.exponentialRampToValueAtTime(t,l+n),h.gain.setValueAtTime(1e-4,l),h.gain.linearRampToValueAtTime(i,l+Math.min(.02,n*.2)),h.gain.exponentialRampToValueAtTime(1e-4,l+n),c.connect(u).connect(h).connect(Ri),c.start(l,Math.random()*1.5,n+.05)}function ft(s,e,t,n,i,r=0,a){let o=He.currentTime+r,l=He.createOscillator(),c=He.createGain();l.type=s,l.frequency.setValueAtTime(e,o),l.frequency.exponentialRampToValueAtTime(t,o+(a||n)),c.gain.setValueAtTime(1e-4,o),c.gain.linearRampToValueAtTime(i,o+.008),c.gain.exponentialRampToValueAtTime(1e-4,o+n),l.connect(c).connect(Ri),l.start(o),l.stop(o+n+.05)}var _r=(s,e,t)=>ft("sine",s,s*Tt(1.7,2.3),.07,t,e),J_=[0,2,4,7,9],Om=s=>293.66*2**((J_[(s%5+5)%5]+12*Math.floor(s/5))/12),fi=(s,e,t=0,n=1.3)=>{let i=Om(s);ft("sine",i,i*.999,n,e,t),ft("sine",i*2.76,i*2.75,n*.35,e*.28,t),ft("sine",i*5.4,i*5.38,n*.14,e*.12,t)},Mo=s=>!!s.kind&&s.kind!=="honey",Lf={heave(s){let e=1-.45*s.deep;if(Mo(s)){qi(1500,3400,.26,1.5),bt("lowpass",700,220,.16,.3,1,.02),ft("sine",78*e,130*e,.15,.35);return}bt("bandpass",210*e,640*e,.24,.55,6),bt("lowpass",420,130,.2,.3,1,.06),ft("sine",70*e,150*e,.24,.55);for(let t=0;t<3;t++)_r(Tt(170,330)*e,.07+t*Tt(.04,.08),.12)},pop(s){if(Mo(s)){ft("sine",150,420,.11,.55,0,.07),qi(1800,4200,.5,1.4,.02),qi(3e3,1600,.5,.8,.3);return}ft("sine",150,700,.15,.8,0,.08),bt("bandpass",420,1500,.11,.5,3);for(let e=0;e<5;e++)ft("sine",Tt(300,420)+e*60,Tt(140,200),.09,.09,.12+e*.06)},plunge(s){let e=Math.min(1,s.speed/7);if(Mo(s)){qi(3600,1300,.3+.4*e,.5+1.7*e),bt("lowpass",1100,200,.2+.15*e,.12+.5*e),e>.35&&(ft("sine",120,50,.2,.6*e),qi(2600,1500,.6,.6*e,.3));return}if(bt("lowpass",900,130,.3+.35*e,.2+.75*e),e>.35){ft("sine",115,40,.38,.75*e);for(let t=0;t<4;t++)_r(Tt(110,230),.22+t*Tt(.07,.13),.12)}},wade(s){if(Mo(s)){qi(1700,2800,.34,.9);return}bt("bandpass",Tt(200,280),420,.26,.24,4),Math.random()<.6&&_r(Tt(140,240),.1,.09)},bubble(s){if(Mo(s)){qi(1400,2600,.16,.9),ft("sine",Tt(110,150),Tt(210,280),.09,.25);return}ft("sine",Tt(95,150),Tt(260,380),.14,.38),bt("bandpass",380,800,.06,.12,3,.1)},drip(){Math.random()<.5&&_r(Tt(380,620),0,.03)},burp(s){let e=He.currentTime,t=He.createOscillator(),n=He.createOscillator(),i=He.createGain(),r=He.createBiquadFilter(),a=He.createGain();t.type="sawtooth",t.frequency.setValueAtTime(74,e),t.frequency.linearRampToValueAtTime(118,e+.16),t.frequency.linearRampToValueAtTime(68,e+.6),n.frequency.value=27,i.gain.value=16,n.connect(i).connect(t.frequency),r.type="lowpass",r.frequency.setValueAtTime(340,e),r.frequency.linearRampToValueAtTime(860,e+.2),r.frequency.linearRampToValueAtTime(260,e+.6),r.Q.value=5,a.gain.setValueAtTime(1e-4,e),a.gain.linearRampToValueAtTime(.5,e+.04),a.gain.setValueAtTime(.5,e+.4),a.gain.exponentialRampToValueAtTime(1e-4,e+.62),t.connect(r).connect(a).connect(Ri),t.start(e),n.start(e),t.stop(e+.7),n.stop(e+.7),Lf.pop(s),ft("sine",260,900,.5,.16,.05),bt("bandpass",700,2400,.6,.2,1,.02)},splash(s){let e=Math.min(1,s.speed/7);bt("bandpass",2600,700,.35+.35*e,.7*e,.7),bt("highpass",3e3,5200,.6,.16*e,1,.08),ft("sine",190,70,.2,.4*e);for(let t=0;t<5;t++)_r(Tt(420,950),.15+t*Tt(.04,.09),.07)},stroke(){bt("bandpass",1300,2600,.28,.35,.8);for(let s=0;s<3;s++)_r(Tt(500,900),.1+s*.06,.06)},jump(s){ft("triangle",230,430,.12,.16),s.wet&&bt("bandpass",1500,2500,.18,.2,1)},land(s){ft("sine",120,55,.12,Math.min(.5,s.speed*.06)),bt("lowpass",900,250,.1,.22)},slip(){bt("lowpass",1500,130,1.1,.5),qi(2600,700,1,1.1),ft("sine",320,60,1,.35)},arrive(){for(let s=0;s<9;s++)fi(12-s,.05,.25+s*.13);bt("highpass",5200,2600,1.6,.05)},thud(){ft("sine",110,48,.2,.55),qi(2400,1200,.45,1.2),fi(0,.1,.08),fi(2,.08,.16)},star(s){let e=5+(4-s.left)*1;[0,2,4,7].forEach((t,n)=>fi(e+t,.15,n*.09)),fi(e+9,.08,.42,1.8)},boing(){ft("sine",150,430,.32,.6,0,.14),ft("triangle",300,620,.22,.14,.02,.1),fi(7+Math.random()*4|0,.09,.1)},stir(){fi(9+Math.random()*6|0,.035),bt("bandpass",Tt(900,1500),2300,.16,.08,1)},plash(){bt("bandpass",2200,700,.45,.4,.7);for(let s=0;s<6;s++)fi(8+Math.random()*8|0,.045,s*.05)},bloom(){[0,2,4,5,7,9,10,12,14].forEach((s,e)=>fi(s,.13,e*.14,2.4)),bt("bandpass",400,3200,2.2,.16,.7),ft("sine",146.8,147.2,3.2,.22,.2),ft("sine",220,220.4,3,.14,.5)},lift(){for(let s=0;s<16;s++)fi(s,.09,s*.09,1.2);bt("bandpass",500,5200,1.8,.3,.8),ft("sine",150,900,1.8,.14)},step(s){if(s.cave){fi((Math.random()*5|0)+(s.wet?6:1),s.wet?.05:.04,0,.8),bt("bandpass",s.wet?1500:700,s.wet?2500:420,.08,.1,1);return}s.honey&&(bt("bandpass",Tt(900,1300),2100,.07,.12,4,.04),ft("sine",180,320,.05,.05,.05)),s.wet?bt("bandpass",1400,2300,.12,.16,1):s.sandy?qi(2600,1500,.12,.6):bt("bandpass",Tt(700,900),480,.07,.13,1)},suck(){bt("bandpass",500,2600,.5,.5,2),ft("sine",170,620,.5,.35),ft("sine",620,150,.16,.4,.5)},rumble(){for(let s=0;s<9;s++)ft("triangle",Tt(90,170)+s*12,Tt(60,90),.09,.32,s*.115),bt("bandpass",Tt(700,1500),500,.05,.22,3,s*.115);bt("lowpass",160,420,1.1,.35,1)},peek(){ft("sine",220,760,.12,.5,0,.08),bt("highpass",1800,4200,.3,.1)},tick(){ft("square",900,700,.03,.05),ft("sine",1500,1300,.05,.08)},fuse(){bt("bandpass",1400,4200,.5,.4,1.4),ft("triangle",130,300,.5,.3)},boom(){ft("sine",130,34,.6,1),bt("lowpass",2600,110,.55,1,.7),bt("bandpass",900,300,.25,.5,1),ft("sine",500,1500,.55,.1,.12),ft("sine",1500,420,1.35,.09,.67)},clean(){[784,988,1175,1568].forEach((s,e)=>ft("sine",s,s*1.002,.55,.13,e*.085))}};function zm(s){He&&He.state==="running"&&!Df&&Lf[s.type]&&Lf[s.type](s)}var Nm=3;function km(s,e){if(!He||He.state!=="running")return;let t=!!e.below;if(Jl.gain.setTargetAtTime(t?.55:0,He.currentTime,.4),di.wind.gain.setTargetAtTime(t?0:.02,He.currentTime,.3),t&&!Wi){let l=He.createBiquadFilter(),c=He.createGain();l.type="lowpass",l.frequency.value=700,c.gain.value=0,l.connect(c).connect(Ri),Wi={g:c,v:[0,1,2,3].map(u=>{let h=He.createOscillator();return h.type=u%2?"triangle":"sine",h.detune.value=(u-1.5)*5,h.connect(l),h.start(),h}),t:0,n:0,b:2}}if(Wi&&(Wi.g.gain.setTargetAtTime(t?.035+.012*Math.sin(He.currentTime*.5):0,He.currentTime,1.2),t)){if((Wi.t-=s)<0){Wi.t=7.5;let l=[[-5,-2,0,2],[-6,-3,-1,2],[-4,-1,1,3],[-5,-3,0,4]][Wi.n++%4];Wi.v.forEach((c,u)=>c.frequency.setTargetAtTime(Om(l[u]),He.currentTime,1.4))}(Wi.b-=s)<0&&(Wi.b=Tt(1.4,4.2),fi(4+Math.random()*9|0,.03,0,2.2),Math.random()<.4&&_r(Tt(900,1500),.3,.03))}if(t){di.honey.gain.setTargetAtTime(0,He.currentTime,.1),di.sand.gain.setTargetAtTime(.03,He.currentTime,.4),di.water.gain.setTargetAtTime(.012,He.currentTime,.4);return}if(!He||He.state!=="running")return;let n=e.p,i=He.currentTime,r=(l,c)=>l.gain.setTargetAtTime(c,i,.12),a=Math.hypot(n.vx,n.vz),o=.035+Math.min(.1,Math.abs(n.vy)*.12+a*.08);if(r(di.honey,n.kind==="honey"?o:0),r(di.sand,n.kind&&n.kind!=="honey"?o*3.2:Math.min(.12,e.coat.sandy*a*.05)),r(di.water,n.water>.1?.03+Math.min(.12,a*.04+(e.washing||0)*14):.006),(Nm-=s)<0){Nm=Tt(4,11);let l=Tt(2300,3400),c=2+(Math.random()*3|0);for(let u=0;u<c;u++)ft("sine",l*Tt(.94,1.06),l*Tt(1.05,1.3),.08,.014,u*Tt(.1,.15))}}var pi=s=>document.getElementById(s),Sr=(s,e,t)=>Math.min(t,Math.max(e,s)),ch={get:s=>{try{return localStorage.getItem(s)}catch{return null}},set:(s,e)=>{try{localStorage.setItem(s,e)}catch{}}},Bm=new URLSearchParams(location.search),Ff=s=>{let[e,t]=s.split(".");return t?[Mt[e],t]:[Mt,e]},Hm=ju.flatMap(([,s])=>s.map(([e])=>e));if(Bm.has("tune"))try{let s=JSON.parse(ch.get("quicksandTune2")||"{}");for(let e of Hm)if(typeof s[e]=="number"){let[t,n]=Ff(e);t[n]=s[e]}}catch{}var _n=new Ol,Mn=new(en?Kl:ua)(pi("c"),_n),re={yaw:ha.yaw,pitch:en?.21:.4,dist:6.4,pos:new R,at:new R(_n.p.x,1.1,_n.p.z),near:6.4,touched:9},dn={pick:0,to:null,drag:0,rest:0,down:null},Of=()=>!!_n.cannon&&_n.cannon.phase==="aim",Pt={id:null,x0:0,y0:0,x:0,y:0},Mr=new Map,Eo=new Set,To=!1,ma=!1,wo=0,rh=()=>Sr(Math.min(innerWidth,innerHeight)*.085,44,78),Ro=()=>{let s=pi("stick"),e=pi("knob"),t=rh();if(s.style.width=s.style.height=t*2+"px",Pt.id===null){s.classList.remove("on"),s.style.left=s.style.top="",e.style.transform="";return}s.classList.add("on"),s.style.left=Pt.x0-t+"px",s.style.top=Pt.y0-t+"px",e.style.transform=`translate(${Pt.x*t}px,${Pt.y*t}px)`},Ao=pi("touch");Ao.addEventListener("pointerdown",s=>{da();try{Ao.setPointerCapture(s.pointerId)}catch{}s.pointerType!=="mouse"&&Pt.id===null&&s.clientX<innerWidth*.45&&s.clientY>innerHeight*.25?(Pt.id=s.pointerId,Pt.x0=Sr(s.clientX,rh()+6,innerWidth),Pt.y0=Sr(s.clientY,0,innerHeight-rh()-6),Pt.x=Pt.y=0,Gm(s)):(Mr.set(s.pointerId,[s.clientX,s.clientY]),wo=0),dn.down=[s.pointerId,s.clientX,s.clientY,performance.now()],dn.drag=0});function Gm(s){let e=rh(),t=(s.clientX-Pt.x0)/e,n=(s.clientY-Pt.y0)/e,i=Math.hypot(t,n);i>1&&(Pt.x0+=(t-t/i)*e*.25,Pt.y0+=(n-n/i)*e*.25,t/=i,n/=i),Pt.x=t,Pt.y=n,Ro()}Ao.addEventListener("pointermove",s=>{if(s.pointerId===Pt.id)return Gm(s);let e=Mr.get(s.pointerId);if(!e)return;let t=s.clientX-e[0],n=s.clientY-e[1];if(Mr.set(s.pointerId,[s.clientX,s.clientY]),Mr.size>=2){let[r,a]=[...Mr.values()],o=Math.hypot(r[0]-a[0],r[1]-a[1]);wo&&(re.dist=Sr(re.dist*wo/o,3,11)),wo=o;return}if(Of()){dn.drag+=t;let r=Math.min(innerWidth,innerHeight)*.13;Math.abs(dn.drag)>r&&(dn.pick=Math.sign(dn.drag),dn.drag=0);return}let i=3.6/Math.min(innerWidth,innerHeight);re.yaw-=t*i,re.pitch=Sr(re.pitch+n*i*.7,.08,1.25),re.touched=0});var So=new R;function Z_(s){let e=dn.down;if(dn.down=null,!e||e[0]!==s.pointerId||!Of()||performance.now()-e[3]>400||Math.hypot(s.clientX-e[1],s.clientY-e[2])>14)return;let t=pi("c").getBoundingClientRect();if(So.set((s.clientX-t.left)/t.width*2-1,1-(s.clientY-t.top)/t.height*2,.5).unproject(Mn.camera).sub(Mn.camera.position),So.y>-.01)return;let n=-Mn.camera.position.y/So.y,i=Mn.camera.position.x+So.x*n,r=Mn.camera.position.z+So.z*n;for(let a of gr)a.inside(i,r)>-1&&(dn.to=a.kind||"water")}var Q_=s=>{s.type==="pointerup"&&Z_(s),s.pointerId===Pt.id&&(Pt.id=null,Pt.x=Pt.y=0,Ro()),Mr.delete(s.pointerId),wo=0};for(let s of["pointerup","pointercancel","lostpointercapture"])Ao.addEventListener(s,Q_);Ao.addEventListener("wheel",s=>{re.dist=Sr(re.dist*Math.exp(s.deltaY*.001),3,11)},{passive:!0});var bs=pi("jump"),ah=new Set;bs.addEventListener("pointerdown",s=>{s.preventDefault(),da();try{bs.setPointerCapture(s.pointerId)}catch{}ah.add(s.pointerId),To=ma=!0,bs.classList.add("on")});var eM=s=>{ah.delete(s.pointerId),ah.size||(ma=!1,bs.classList.remove("on"))};for(let s of["pointerup","pointercancel","lostpointercapture"])bs.addEventListener(s,eM);var Uf=pi("sound"),pa=ch.get("quicksandQuiet")==="1",Vm=()=>{Uf.classList.toggle("off",pa),Uf.setAttribute("aria-pressed",String(!pa)),Fm(pa)};Vm();Uf.addEventListener("click",()=>{pa=!pa,ch.set("quicksandQuiet",pa?"1":"0"),da(),Vm()});var sh={KeyW:[0,-1],ArrowUp:[0,-1],KeyS:[0,1],ArrowDown:[0,1],KeyA:[-1,0],ArrowLeft:[-1,0],KeyD:[1,0],ArrowRight:[1,0]};addEventListener("keydown",s=>{s.target.tagName==="INPUT"&&s.code!=="Space"||(da(),s.code==="Space"?(s.preventDefault(),s.repeat||(To=ma=!0,bs.classList.add("on"))):sh[s.code]&&(s.preventDefault(),Eo.add(s.code)))});addEventListener("keyup",s=>{s.code==="Space"&&(ma=!1,bs.classList.remove("on")),Eo.delete(s.code)});var Wm=()=>{Eo.clear(),ah.clear(),ma=To=!1,Pt.id=null,Pt.x=Pt.y=0,Mr.clear(),Ro(),bs.classList.remove("on")};addEventListener("blur",Wm);for(let s of["gesturestart","gesturechange","dblclick","contextmenu","selectstart"])document.addEventListener(s,e=>e.preventDefault());document.addEventListener("touchmove",s=>{(!s.target.closest||!s.target.closest("#tune"))&&s.preventDefault()},{passive:!1});document.addEventListener("touchend",s=>{(!s.target.closest||!s.target.closest("#sound,#tune"))&&s.preventDefault(),da()},{passive:!1});var zf=document.createElement("div");zf.style.cssText="position:fixed;top:0;left:0;width:0;height:100lvh;visibility:hidden;pointer-events:none";document.body.append(zf);var qm=()=>{let s=Math.max(innerHeight,zf.offsetHeight);Mn.resize(innerWidth,s),pi("c").style.height=s+"px",Ro()},Ql=new R,eh="";function tM(){if(_n.below){eh!=="cave"&&(eh="cave",document.documentElement.style.backgroundColor=document.body.style.backgroundColor="#171143");return}Ql.set(0,-1,.5).unproject(Mn.camera).sub(re.pos);let s=-re.pos.y/Math.min(-.01,Ql.y),e=re.pos.x+Ql.x*s,t=re.pos.z+Ql.z*s,n=mr(e,t),i=n?{honey:"#cf8a22",sand:n.side&&n.side(e,t)>0?"#9c7bd2":"#d9b476",rainbow:"#dba0b4"}[n.kind]:yn(e,t)>0?"#7cc4c8":gs(e,t)>-1.2||yn(e,t)>-.6?"#ddcaa0":ti[0].inside(e,t)>-1?"#cf9440":"#74ad47";i!==eh&&(eh=i,document.documentElement.style.backgroundColor=document.body.style.backgroundColor=i)}setInterval(tM,250);for(let s of[0,150,500,1200])setTimeout(()=>qm(),s);var th=new R,Xn=new R;function Xm(s){let e=_n.p,t=Math.hypot(e.vx,e.vz);if(re.touched+=s,re.touched>1.4&&t>.7){let x=Math.atan2(e.vx,e.vz)-re.yaw;re.yaw+=Math.sin(x)*s*.75*Math.min(1,t/3)}let n=_n.cannon;if(n){if(re.gun=!0,n.phase!=="in"){let x=n.target.x-Qe.mouth.x,m=n.target.z-Qe.mouth.z,g=Math.atan2(x,m)-re.yaw,b=1-Math.exp(-3.4*s);re.yaw+=Math.atan2(Math.sin(g),Math.cos(g))*b,re.pitch+=(.16+.55*Math.atan2(Qe.mouth.y,Math.hypot(x,m))-re.pitch)*b}}else re.gun&&(re.gun=!1,re.touched=.5);let i=_n.trip,r=_n.below;if(i&&i.phase!==re.trip){if(re.trip=i.phase,i.phase==="fall"){re.pitch=.13;let x=oe.ground(e.x,e.z)+1.12,m=Math.cos(re.pitch),g=0;for(let b of[.85,-.85,1.25,-1.25,.45,-.45,0]){let _=e.yaw+b,y=1;for(;y<5.4&&!oe.shut(e.x-Math.sin(_)*m*(y+.3),x+Math.sin(re.pitch)*y,e.z-Math.cos(_)*m*(y+.3));)y+=.2;y>g+.25&&(g=y,re.yaw=_)}re.near=g}i.phase==="in"&&(re.settle=2.2)}else!i&&re.trip&&(re.trip=null,re.at.set(e.x,.4,e.z),re.pitch=.3);if(i&&i.phase==="fall"){let x=oe.ground(e.x,e.z)+1.12,m=Math.cos(re.pitch);re.pos.set(e.x-Math.sin(re.yaw)*m*re.near,x+Math.sin(re.pitch)*re.near,e.z-Math.cos(re.yaw)*m*re.near),re.at.set(e.x,Math.max(x,e.y+.9),e.z),re.touched=0;return}if(i&&i.phase==="lift"){let x=1-Math.exp(-7*s),m=Math.hypot(re.pos.x,re.pos.z)||1,g=Math.max(0,5.2-m)*s*1.5;re.pos.x+=re.pos.x/m*g,re.pos.z+=re.pos.z/m*g,re.pos.y+=(1.5-re.pos.y)*x*.3,re.at.x+=(e.x-re.at.x)*x,re.at.z+=(e.z-re.at.z)*x,re.at.y+=(e.y+.9-re.at.y)*x;return}re.settle>0&&(re.settle-=s,re.touched>.3&&(re.pitch+=(.17-re.pitch)*(1-Math.exp(-2*s))));let a=i&&i.phase!=="in"?8:n?{in:re.dist,up:9,aim:5.6,fuse:6.4,fly:8.5}[n.phase]:re.dist,o=n&&(n.phase==="aim"||n.phase==="fuse")?1.7:0;re.side=(re.side||0)+(o-(re.side||0))*(1-Math.exp(-3.5*s));let l=Math.max(e.y+_n.lag+1.12,.42),c=1-Math.exp(-10*s);th.set(e.x-Math.cos(re.yaw)*re.side,l+re.side*.25,e.z+Math.sin(re.yaw)*re.side),re.at.x+=(th.x-re.at.x)*(1-Math.exp(-14*s)),re.at.z+=(th.z-re.at.z)*(1-Math.exp(-14*s)),re.at.y+=(th.y-re.at.y)*c;let u=Math.cos(re.pitch),h=-Math.sin(re.yaw)*u,f=Math.sin(re.pitch),d=-Math.cos(re.yaw)*u,p=.8;for(;p<a&&!n&&(Xn.set(re.at.x+h*p,re.at.y+f*p,re.at.z+d*p),!(r?oe.shut(Xn.x,Xn.y,Xn.z):Xn.y<Math.max(0,Ln(Xn.x,Xn.z))+.35||xr.some(x=>Math.abs(Xn.x-x.x)<1.25*x.s&&Math.abs(Xn.z-x.z)<1.25*x.s&&Xn.y>x.h-1.1*x.s&&Xn.y<x.h+1.7*x.s)||Qe&&Xn.y<7&&Qe.walls.some(x=>Math.hypot(Xn.x-x.x,Xn.z-x.z)<x.r+.3)));p+=.2);p=n?a:Math.min(a,p),re.near+=(p-re.near)*(1-Math.exp(-(p<re.near?18:4)*s)),re.pos.set(re.at.x+h*re.near,re.at.y+f*re.near,re.at.z+d*re.near)}function nM(){if(Of()){let a=Pt.x;for(let o of Eo)a+=sh[o][0];dn.rest-=1/60,Math.abs(a)<.3?dn.rest=0:Math.abs(a)>.5&&dn.rest<=0&&(dn.pick=Math.sign(a),dn.rest=.6)}let s=Pt.x,e=Pt.y;Math.hypot(s,e)<.16&&(s=e=0);for(let a of Eo)s+=sh[a][0],e+=sh[a][1];let n=Math.sin(re.yaw),i=Math.cos(re.yaw),r={x:-e*n-s*i,z:-e*i+s*n,jump:To,held:ma,pick:dn.pick,aim:dn.to};return To=!1,dn.pick=0,dn.to=null,r}var En={t:0,n:0,skip:90,full:Mn.scale,first:0,off:!1};function iM(s){if(En.off)return;if(En.skip>0){En.skip--;return}if(En.t+=s,++En.n<75)return;let e=En.t/En.n;if(En.t=En.n=0,e<=21)return;let t=n=>{Mn.scale=n,qm(),En.skip=40};if(En.first||(En.first=e),Mn.lighten&&Mn.lighten()){En.skip=40;return}Mn.scale>.95?t(Math.max(.95,Mn.scale*.82)):(En.off=!0,e>En.first*.9&&t(En.full))}var Nf=pi("veil"),nh=pi("stars");function sM(s){s.type==="veil"&&(s.on?(Nf.classList.toggle("light",!!s.light),Nf.classList.add("on")):Nf.classList.remove("on")),s.type==="arrive"&&(nh.classList.add("on"),[...nh.children].forEach(e=>e.classList.remove("got"))),s.type==="star"&&setTimeout(()=>nh.children[s.i].classList.add("got"),250),s.type==="lift"&&nh.classList.remove("on")}var oh=0,ih=0;function jm(s){requestAnimationFrame(jm);let e=s-oh;if(oh=s,document.hidden)return;let t=Sr(e/1e3,.001,.05);e<200&&iM(e),Km(t),Mn.draw(t,re)}function Km(s){let e=s>.022222222222222223?2:1,t=nM();for(let n=0;n<e;n++){for(let i of _n.step(s/e,t))Mn.happened(i),zm(i),sM(i),(i.type==="heave"||i.type==="pop")&&(ih=0);t.jump=!1}ih=_n.p.goo>.5?ih+s:0,bs.classList.toggle("hint",ih>2.2||!!(_n.cannon&&_n.cannon.phase==="aim"&&_n.cannon.t>.6)),km(s,_n),Xm(s)}document.addEventListener("visibilitychange",()=>{Um(document.hidden),Wm(),oh=performance.now(),En.skip=90});Bm.has("tune")&&rM();function rM(){let s=pi("tune");s.hidden=!1;let e=()=>Object.fromEntries(Hm.map(i=>{let[r,a]=Ff(i);return[i,r[a]]}));for(let[i,r]of ju){let a=document.createElement("details"),o=document.createElement("summary");o.textContent=i,a.open=i!=="\u5176\u4ED6",a.append(o),s.append(a);for(let[l,c,u,h,f]of r){let[d,p]=Ff(l),x=document.createElement("label"),m=document.createElement("span"),g=document.createElement("input"),b=document.createElement("b");m.textContent=f,Object.assign(g,{type:"range",min:c,max:u,step:h}),g.value=d[p],b.textContent=d[p],g.oninput=()=>{d[p]=+g.value,b.textContent=g.value,ch.set("quicksandTune2",JSON.stringify(e()))},x.append(m,g,b),a.append(x)}}let t=document.createElement("button");t.textContent="\u590D\u5236\u8FD9\u4E9B\u6570\u5B57",t.onclick=async()=>{let i=Object.entries(e()).map(([r,a])=>`${r}: ${a}`).join(", ");try{await navigator.clipboard.writeText(i),t.textContent="\u590D\u5236\u597D\u4E86"}catch{prompt("",i)}setTimeout(()=>{t.textContent="\u590D\u5236\u8FD9\u4E9B\u6570\u5B57"},1500)};let n=document.createElement("button");n.textContent="\u6062\u590D\u539F\u6837",n.onclick=()=>{try{localStorage.removeItem("quicksandTune2")}catch{}location.reload()},s.append(t,n)}pi("c").addEventListener("webglcontextrestored",()=>location.reload());window.game={CAVE:oe,sim:_n,look:Mn,cam:re,advance:Km,T:Mt};Ro();Xm(1);Mn.cave&&setTimeout(()=>Mn.cave.warm(),1500);requestAnimationFrame(s=>{oh=s,jm(s)});document.body.classList.add("ready");"serviceWorker"in navigator&&location.protocol==="https:"&&navigator.serviceWorker.register("sw.js").catch(()=>{});})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/

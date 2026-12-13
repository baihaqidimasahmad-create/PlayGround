(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))i(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&i(a)}).observe(document,{childList:!0,subtree:!0});function e(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function i(s){if(s.ep)return;s.ep=!0;const r=e(s);fetch(s.href,r)}})();const Eo="187",Ru=0,Qo=1,Cu=2,Mr=1,Pu=2,ms=3,Ei=0,an=1,yn=2,Ki=0,xs=1,Rr=2,jo=3,tl=4,Lu=5,Yi=100,Iu=101,Du=102,Nu=103,Uu=104,Fu=200,Ou=201,Bu=202,zu=203,lc=204,cc=205,Gu=206,ku=207,Hu=208,Vu=209,Wu=210,Xu=211,qu=212,Yu=213,Ku=214,Ca=0,Pa=1,La=2,As=3,Ia=4,Da=5,Na=6,Ua=7,bo=0,Zu=1,$u=2,qn=0,uc=1,dc=2,hc=3,To=4,fc=5,pc=6,mc=7,gc=300,$i=301,ws=302,Qr=303,jr=304,Rs=1e3,Xn=1001,Fa=1002,He=1003,Ju=1004,Ys=1005,rn=1006,ta=1007,ri=1008,fn=1009,_c=1010,xc=1011,Cs=1012,Ao=1013,Nn=1014,Pn=1015,Un=1016,wo=1017,Ro=1018,Ji=1020,vc=35902,Mc=35899,Sc=1021,yc=1022,Ln=1023,li=1026,ai=1027,Ec=1028,Co=1029,bi=1030,Po=1031,Lo=1033,Sr=33776,yr=33777,Er=33778,br=33779,Oa=35840,Ba=35841,za=35842,Ga=35843,ka=36196,Ha=37492,Va=37496,Wa=37488,Xa=37489,Cr=37490,qa=37491,Ya=37808,Ka=37809,Za=37810,$a=37811,Ja=37812,Qa=37813,ja=37814,to=37815,eo=37816,no=37817,io=37818,so=37819,ro=37820,ao=37821,oo=36492,lo=36494,co=36495,uo=36283,ho=36284,Pr=36285,fo=36286,Qu=3200,po=0,ju=1,si="",Ke="srgb",Lr="srgb-linear",Ir="linear",ue="srgb",ea=7680,td=519,ed=512,nd=513,id=514,bc=515,sd=516,rd=517,Tc=518,Ac=519,wc=35044,el="300 es",En=2e3,Ps=2001;function ad(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function Dr(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function od(){const n=Dr("canvas");return n.style.display="block",n}const nl={};function Nr(...n){const t="THREE."+n.shift();console.log(t,...n)}function Rc(n){const t=n[0];if(typeof t=="string"&&t.startsWith("TSL:")){const e=n[1];e&&e.isStackTrace?n[0]+=" "+e.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function kt(...n){n=Rc(n);const t="THREE."+n.shift();{const e=n[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...n)}}function ae(...n){n=Rc(n);const t="THREE."+n.shift();{const e=n[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...n)}}function Tr(...n){const t=n.join(" ");t in nl||(nl[t]=!0,kt(...n))}function ld(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}const cd={[Ca]:Ca,[La]:Na,[Ia]:Ia,[As]:Da,[Pa]:Pa,[Na]:La,[Ua]:Ua,[Da]:As};class Ai{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){const i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){const i=this._listeners;if(i===void 0)return;const s=i[t];if(s!==void 0){const r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const i=e[t.type];if(i!==void 0){t.target=this;const s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}}const qe=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let il=1234567;const vs=Math.PI/180,Qi=180/Math.PI;function fi(){const n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(qe[n&255]+qe[n>>8&255]+qe[n>>16&255]+qe[n>>24&255]+"-"+qe[t&255]+qe[t>>8&255]+"-"+qe[t>>16&15|64]+qe[t>>24&255]+"-"+qe[e&63|128]+qe[e>>8&255]+"-"+qe[e>>16&255]+qe[e>>24&255]+qe[i&255]+qe[i>>8&255]+qe[i>>16&255]+qe[i>>24&255]).toLowerCase()}function te(n,t,e){return Math.max(t,Math.min(e,n))}function Io(n,t){return(n%t+t)%t}function ud(n,t,e,i,s){return i+(n-t)*(s-i)/(e-t)}function dd(n,t,e){return n!==t?(e-n)/(t-n):0}function Ms(n,t,e){return(1-e)*n+e*t}function hd(n,t,e,i){return Ms(n,t,1-Math.exp(-e*i))}function fd(n,t=1){return t-Math.abs(Io(n,t*2)-t)}function pd(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function md(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function gd(n,t){return n+Math.floor(Math.random()*(t-n+1))}function _d(n,t){return n+Math.random()*(t-n)}function xd(n){return n*(.5-Math.random())}function vd(n){n!==void 0&&(il=n);let t=il+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Md(n){return n*vs}function Sd(n){return n*Qi}function yd(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function Ed(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function Cc(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function bd(n,t,e,i,s){const r=Math.cos,a=Math.sin,o=r(e/2),l=a(e/2),c=r((t+i)/2),d=a((t+i)/2),f=r((t-i)/2),h=a((t-i)/2),p=r((i-t)/2),_=a((i-t)/2);switch(s){case"XYX":n.set(o*d,l*f,l*h,o*c);break;case"YZY":n.set(l*h,o*d,l*f,o*c);break;case"ZXZ":n.set(l*f,l*h,o*d,o*c);break;case"XZX":n.set(o*d,l*_,l*p,o*c);break;case"YXY":n.set(l*p,o*d,l*_,o*c);break;case"ZYZ":n.set(l*_,l*p,o*d,o*c);break;default:kt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Gr(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Do(n,t){if(t.constructor===Float32Array)return n;const e=Gr(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/e,-1)}function No(n,t){if(t.constructor===Float32Array)return n;const e=Gr(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*e)}const Wn={DEG2RAD:vs,RAD2DEG:Qi,generateUUID:fi,clamp:te,euclideanModulo:Io,mapLinear:ud,inverseLerp:dd,lerp:Ms,damp:hd,pingpong:fd,smoothstep:pd,smootherstep:md,randInt:gd,randFloat:_d,randFloatSpread:xd,seededRandom:vd,degToRad:Md,radToDeg:Sd,isPowerOfTwo:yd,ceilPowerOfTwo:Ed,floorPowerOfTwo:Cc,setQuaternionFromProperEuler:bd,normalize:No,denormalize:Do},Yo=class Yo{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=te(this.x,t.x,e.x),this.y=te(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=te(this.x,t,e),this.y=te(this.y,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(te(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(te(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*i-a*s+t.x,this.y=r*s+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Yo.prototype.isVector2=!0;let qt=Yo;class is{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,a,o){let l=i[s+0],c=i[s+1],d=i[s+2],f=i[s+3],h=r[a+0],p=r[a+1],_=r[a+2],x=r[a+3];if(f!==x||l!==h||c!==p||d!==_){let g=l*h+c*p+d*_+f*x;g<0&&(h=-h,p=-p,_=-_,x=-x,g=-g);let m=1-o;if(g<.9995){const E=Math.acos(g),P=Math.sin(E);m=Math.sin(m*E)/P,o=Math.sin(o*E)/P,l=l*m+h*o,c=c*m+p*o,d=d*m+_*o,f=f*m+x*o}else{l=l*m+h*o,c=c*m+p*o,d=d*m+_*o,f=f*m+x*o;const E=1/Math.sqrt(l*l+c*c+d*d+f*f);l*=E,c*=E,d*=E,f*=E}}t[e]=l,t[e+1]=c,t[e+2]=d,t[e+3]=f}static multiplyQuaternionsFlat(t,e,i,s,r,a){const o=i[s],l=i[s+1],c=i[s+2],d=i[s+3],f=r[a],h=r[a+1],p=r[a+2],_=r[a+3];return t[e]=o*_+d*f+l*p-c*h,t[e+1]=l*_+d*h+c*f-o*p,t[e+2]=c*_+d*p+o*h-l*f,t[e+3]=d*_-o*f-l*h-c*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const i=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(i/2),d=o(s/2),f=o(r/2),h=l(i/2),p=l(s/2),_=l(r/2);switch(a){case"XYZ":this._x=h*d*f+c*p*_,this._y=c*p*f-h*d*_,this._z=c*d*_+h*p*f,this._w=c*d*f-h*p*_;break;case"YXZ":this._x=h*d*f+c*p*_,this._y=c*p*f-h*d*_,this._z=c*d*_-h*p*f,this._w=c*d*f+h*p*_;break;case"ZXY":this._x=h*d*f-c*p*_,this._y=c*p*f+h*d*_,this._z=c*d*_+h*p*f,this._w=c*d*f-h*p*_;break;case"ZYX":this._x=h*d*f-c*p*_,this._y=c*p*f+h*d*_,this._z=c*d*_-h*p*f,this._w=c*d*f+h*p*_;break;case"YZX":this._x=h*d*f+c*p*_,this._y=c*p*f+h*d*_,this._z=c*d*_-h*p*f,this._w=c*d*f-h*p*_;break;case"XZY":this._x=h*d*f-c*p*_,this._y=c*p*f-h*d*_,this._z=c*d*_+h*p*f,this._w=c*d*f+h*p*_;break;default:kt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,i=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],d=e[6],f=e[10],h=i+o+f;if(h>0){const p=.5/Math.sqrt(h+1);this._w=.25/p,this._x=(d-l)*p,this._y=(r-c)*p,this._z=(a-s)*p}else if(i>o&&i>f){const p=2*Math.sqrt(1+i-o-f);this._w=(d-l)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+c)/p}else if(o>f){const p=2*Math.sqrt(1+o-i-f);this._w=(r-c)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(l+d)/p}else{const p=2*Math.sqrt(1+f-i-o);this._w=(a-s)/p,this._x=(r+c)/p,this._y=(l+d)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(te(this.dot(t),-1,1)))}rotateTowards(t,e){const i=this.angleTo(t);if(i===0)return this;const s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const i=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,d=e._w;return this._x=i*d+a*o+s*c-r*l,this._y=s*d+a*l+r*o-i*c,this._z=r*d+a*c+i*l-s*o,this._w=a*d-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(i=-i,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){const c=Math.acos(o),d=Math.sin(c);l=Math.sin(l*c)/d,e=Math.sin(e*c)/d,this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const Ko=class Ko{constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(sl.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(sl.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,i=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(t){const e=this.x,i=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*i),d=2*(o*e-r*s),f=2*(r*i-a*e);return this.x=e+l*c+a*f-o*d,this.y=i+l*d+o*c-r*f,this.z=s+l*f+r*d-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=te(this.x,t.x,e.x),this.y=te(this.y,t.y,e.y),this.z=te(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=te(this.x,t,e),this.y=te(this.y,t,e),this.z=te(this.z,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(te(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const i=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return na.copy(this).projectOnVector(t),this.sub(na)}reflect(t){return this.sub(na.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(te(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){const s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Ko.prototype.isVector3=!0;let W=Ko;const na=new W,sl=new is,Zo=class Zo{constructor(t,e,i,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,c)}set(t,e,i,s,r,a,o,l,c){const d=this.elements;return d[0]=t,d[1]=s,d[2]=o,d[3]=e,d[4]=r,d[5]=l,d[6]=i,d[7]=a,d[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],d=i[4],f=i[7],h=i[2],p=i[5],_=i[8],x=s[0],g=s[3],m=s[6],E=s[1],P=s[4],T=s[7],R=s[2],w=s[5],u=s[8];return r[0]=a*x+o*E+l*R,r[3]=a*g+o*P+l*w,r[6]=a*m+o*T+l*u,r[1]=c*x+d*E+f*R,r[4]=c*g+d*P+f*w,r[7]=c*m+d*T+f*u,r[2]=h*x+p*E+_*R,r[5]=h*g+p*P+_*w,r[8]=h*m+p*T+_*u,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],d=t[8];return e*a*d-e*o*c-i*r*d+i*o*l+s*r*c-s*a*l}invert(){const t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],d=t[8],f=d*a-o*c,h=o*l-d*r,p=c*r-a*l,_=e*f+i*h+s*p;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);const x=1/_;return t[0]=f*x,t[1]=(s*c-d*i)*x,t[2]=(o*i-s*a)*x,t[3]=h*x,t[4]=(d*e-s*l)*x,t[5]=(s*r-o*e)*x,t[6]=p*x,t[7]=(i*l-c*e)*x,t[8]=(a*e-i*r)*x,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,a,o){const l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return Tr("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(ia.makeScale(t,e)),this}rotate(t){return Tr("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(ia.makeRotation(-t)),this}translate(t,e){return Tr("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(ia.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Zo.prototype.isMatrix3=!0;let Vt=Zo;const ia=new Vt,rl=new Vt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),al=new Vt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Td(){const n={enabled:!0,workingColorSpace:Lr,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===ue&&(s.r=Yn(s.r),s.g=Yn(s.g),s.b=Yn(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ue&&(s.r=Zi(s.r),s.g=Zi(s.g),s.b=Zi(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===si?Ir:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Lr]:{primaries:t,whitePoint:i,transfer:Ir,toXYZ:rl,fromXYZ:al,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Ke},outputColorSpaceConfig:{drawingBufferColorSpace:Ke}},[Ke]:{primaries:t,whitePoint:i,transfer:ue,toXYZ:rl,fromXYZ:al,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Ke}}}),n}const ee=Td();function Yn(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Zi(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let Li;class Ad{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{Li===void 0&&(Li=Dr("canvas")),Li.width=t.width,Li.height=t.height;const s=Li.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=Li}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Dr("canvas");e.width=t.width,e.height=t.height;const i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);const s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Yn(r[a]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Yn(e[i]/255)*255):e[i]=Yn(e[i]);return{data:e,width:t.width,height:t.height}}else return kt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let wd=0;class Uo{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:wd++}),this.uuid=fi(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(sa(s[a].image)):r.push(sa(s[a]))}else r=sa(s);i.url=r}return e||(t.images[this.uuid]=i),i}}function sa(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Ad.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(kt("Texture: Unable to serialize Texture."),{})}let Rd=0;const ra=new W;class Ze extends Ai{constructor(t=Ze.DEFAULT_IMAGE,e=Ze.DEFAULT_MAPPING,i=Xn,s=Xn,r=rn,a=ri,o=Ln,l=fn,c=Ze.DEFAULT_ANISOTROPY,d=si){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Rd++}),this.uuid=fi(),this.name="",this.source=new Uo(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new qt(0,0),this.repeat=new qt(1,1),this.center=new qt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Vt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(ra).x}get height(){return this.source.getSize(ra).y}get depth(){return this.source.getSize(ra).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const i=t[e];if(i===void 0){kt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){kt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==gc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Rs:t.x=t.x-Math.floor(t.x);break;case Xn:t.x=t.x<0?0:1;break;case Fa:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Rs:t.y=t.y-Math.floor(t.y);break;case Xn:t.y=t.y<0?0:1;break;case Fa:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Ze.DEFAULT_IMAGE=null;Ze.DEFAULT_MAPPING=gc;Ze.DEFAULT_ANISOTROPY=1;const $o=class $o{constructor(t=0,e=0,i=0,s=1){this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,i=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*i+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r;const l=t.elements,c=l[0],d=l[4],f=l[8],h=l[1],p=l[5],_=l[9],x=l[2],g=l[6],m=l[10];if(Math.abs(d-h)<.01&&Math.abs(f-x)<.01&&Math.abs(_-g)<.01){if(Math.abs(d+h)<.1&&Math.abs(f+x)<.1&&Math.abs(_+g)<.1&&Math.abs(c+p+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const P=(c+1)/2,T=(p+1)/2,R=(m+1)/2,w=(d+h)/4,u=(f+x)/4,y=(_+g)/4;return P>T&&P>R?P<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(P),s=w/i,r=u/i):T>R?T<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(T),i=w/s,r=y/s):R<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(R),i=u/r,s=y/r),this.set(i,s,r,e),this}let E=Math.sqrt((g-_)*(g-_)+(f-x)*(f-x)+(h-d)*(h-d));return Math.abs(E)<.001&&(E=1),this.x=(g-_)/E,this.y=(f-x)/E,this.z=(h-d)/E,this.w=Math.acos((c+p+m-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=te(this.x,t.x,e.x),this.y=te(this.y,t.y,e.y),this.z=te(this.z,t.z,e.z),this.w=te(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=te(this.x,t,e),this.y=te(this.y,t,e),this.z=te(this.z,t,e),this.w=te(this.w,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(te(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};$o.prototype.isVector4=!0;let be=$o;class Cd extends Ai{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:rn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new be(0,0,t,e),this.scissorTest=!1,this.viewport=new be(0,0,t,e),this.textures=[];const s=i.count;for(let r=0;r<s;r++)this.textures[r]=new Ze({width:t,height:e,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){const e={minFilter:rn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const s=Object.assign({},t.textures[e].image);this.textures[e].source=new Uo(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){const e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class In extends Cd{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}}class Pc extends Ze{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=He,this.minFilter=He,this.wrapR=Xn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Pd extends Ze{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=He,this.minFilter=He,this.wrapR=Xn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}}const zr=class zr{constructor(t,e,i,s,r,a,o,l,c,d,f,h,p,_,x,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,c,d,f,h,p,_,x,g)}set(t,e,i,s,r,a,o,l,c,d,f,h,p,_,x,g){const m=this.elements;return m[0]=t,m[4]=e,m[8]=i,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=d,m[10]=f,m[14]=h,m[3]=p,m[7]=_,m[11]=x,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new zr().fromArray(this.elements)}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){const e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();const e=this.elements,i=t.elements,s=1/Ii.setFromMatrixColumn(t,0).length(),r=1/Ii.setFromMatrixColumn(t,1).length(),a=1/Ii.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,i=t.x,s=t.y,r=t.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),d=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){const h=a*d,p=a*f,_=o*d,x=o*f;e[0]=l*d,e[4]=-l*f,e[8]=c,e[1]=p+_*c,e[5]=h-x*c,e[9]=-o*l,e[2]=x-h*c,e[6]=_+p*c,e[10]=a*l}else if(t.order==="YXZ"){const h=l*d,p=l*f,_=c*d,x=c*f;e[0]=h+x*o,e[4]=_*o-p,e[8]=a*c,e[1]=a*f,e[5]=a*d,e[9]=-o,e[2]=p*o-_,e[6]=x+h*o,e[10]=a*l}else if(t.order==="ZXY"){const h=l*d,p=l*f,_=c*d,x=c*f;e[0]=h-x*o,e[4]=-a*f,e[8]=_+p*o,e[1]=p+_*o,e[5]=a*d,e[9]=x-h*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){const h=a*d,p=a*f,_=o*d,x=o*f;e[0]=l*d,e[4]=_*c-p,e[8]=h*c+x,e[1]=l*f,e[5]=x*c+h,e[9]=p*c-_,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){const h=a*l,p=a*c,_=o*l,x=o*c;e[0]=l*d,e[4]=x-h*f,e[8]=_*f+p,e[1]=f,e[5]=a*d,e[9]=-o*d,e[2]=-c*d,e[6]=p*f+_,e[10]=h-x*f}else if(t.order==="XZY"){const h=a*l,p=a*c,_=o*l,x=o*c;e[0]=l*d,e[4]=-f,e[8]=c*d,e[1]=h*f+x,e[5]=a*d,e[9]=p*f-_,e[2]=_*f-p,e[6]=o*d,e[10]=x*f+h}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Ld,t,Id)}lookAt(t,e,i){const s=this.elements;return ln.subVectors(t,e),ln.lengthSq()===0&&(ln.z=1),ln.normalize(),Qn.crossVectors(i,ln),Qn.lengthSq()===0&&(Math.abs(i.z)===1?ln.x+=1e-4:ln.z+=1e-4,ln.normalize(),Qn.crossVectors(i,ln)),Qn.normalize(),Ks.crossVectors(ln,Qn),s[0]=Qn.x,s[4]=Ks.x,s[8]=ln.x,s[1]=Qn.y,s[5]=Ks.y,s[9]=ln.y,s[2]=Qn.z,s[6]=Ks.z,s[10]=ln.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],d=i[1],f=i[5],h=i[9],p=i[13],_=i[2],x=i[6],g=i[10],m=i[14],E=i[3],P=i[7],T=i[11],R=i[15],w=s[0],u=s[4],y=s[8],z=s[12],N=s[1],B=s[5],V=s[9],q=s[13],D=s[2],Y=s[6],J=s[10],F=s[14],H=s[3],k=s[7],tt=s[11],rt=s[15];return r[0]=a*w+o*N+l*D+c*H,r[4]=a*u+o*B+l*Y+c*k,r[8]=a*y+o*V+l*J+c*tt,r[12]=a*z+o*q+l*F+c*rt,r[1]=d*w+f*N+h*D+p*H,r[5]=d*u+f*B+h*Y+p*k,r[9]=d*y+f*V+h*J+p*tt,r[13]=d*z+f*q+h*F+p*rt,r[2]=_*w+x*N+g*D+m*H,r[6]=_*u+x*B+g*Y+m*k,r[10]=_*y+x*V+g*J+m*tt,r[14]=_*z+x*q+g*F+m*rt,r[3]=E*w+P*N+T*D+R*H,r[7]=E*u+P*B+T*Y+R*k,r[11]=E*y+P*V+T*J+R*tt,r[15]=E*z+P*q+T*F+R*rt,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],d=t[2],f=t[6],h=t[10],p=t[14],_=t[3],x=t[7],g=t[11],m=t[15],E=l*p-c*h,P=o*p-c*f,T=o*h-l*f,R=a*p-c*d,w=a*h-l*d,u=a*f-o*d;return e*(x*E-g*P+m*T)-i*(_*E-g*R+m*w)+s*(_*P-x*R+m*u)-r*(_*T-x*w+g*u)}determinantAffine(){const t=this.elements,e=t[0],i=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],d=t[10];return e*(a*d-o*c)-i*(r*d-o*l)+s*(r*c-a*l)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){const t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],d=t[8],f=t[9],h=t[10],p=t[11],_=t[12],x=t[13],g=t[14],m=t[15],E=e*o-i*a,P=e*l-s*a,T=e*c-r*a,R=i*l-s*o,w=i*c-r*o,u=s*c-r*l,y=d*x-f*_,z=d*g-h*_,N=d*m-p*_,B=f*g-h*x,V=f*m-p*x,q=h*m-p*g,D=E*q-P*V+T*B+R*N-w*z+u*y;if(D===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const Y=1/D;return t[0]=(o*q-l*V+c*B)*Y,t[1]=(s*V-i*q-r*B)*Y,t[2]=(x*u-g*w+m*R)*Y,t[3]=(h*w-f*u-p*R)*Y,t[4]=(l*N-a*q-c*z)*Y,t[5]=(e*q-s*N+r*z)*Y,t[6]=(g*T-_*u-m*P)*Y,t[7]=(d*u-h*T+p*P)*Y,t[8]=(a*V-o*N+c*y)*Y,t[9]=(i*N-e*V-r*y)*Y,t[10]=(_*w-x*T+m*E)*Y,t[11]=(f*T-d*w-p*E)*Y,t[12]=(o*z-a*B-l*y)*Y,t[13]=(e*B-i*z+s*y)*Y,t[14]=(x*P-_*R-g*E)*Y,t[15]=(d*R-f*P+h*E)*Y,this}scale(t){const e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const i=Math.cos(e),s=Math.sin(e),r=1-i,a=t.x,o=t.y,l=t.z,c=r*a,d=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,d*o+i,d*l-s*a,0,c*l-s*o,d*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,a){return this.set(1,i,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){const s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,d=a+a,f=o+o,h=r*c,p=r*d,_=r*f,x=a*d,g=a*f,m=o*f,E=l*c,P=l*d,T=l*f,R=i.x,w=i.y,u=i.z;return s[0]=(1-(x+m))*R,s[1]=(p+T)*R,s[2]=(_-P)*R,s[3]=0,s[4]=(p-T)*w,s[5]=(1-(h+m))*w,s[6]=(g+E)*w,s[7]=0,s[8]=(_+P)*u,s[9]=(g-E)*u,s[10]=(1-(h+x))*u,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){const s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];const r=this.determinantAffine();if(r===0)return i.set(1,1,1),e.identity(),this;let a=Ii.set(s[0],s[1],s[2]).length();const o=Ii.set(s[4],s[5],s[6]).length(),l=Ii.set(s[8],s[9],s[10]).length();r<0&&(a=-a),xn.copy(this);const c=1/a,d=1/o,f=1/l;return xn.elements[0]*=c,xn.elements[1]*=c,xn.elements[2]*=c,xn.elements[4]*=d,xn.elements[5]*=d,xn.elements[6]*=d,xn.elements[8]*=f,xn.elements[9]*=f,xn.elements[10]*=f,e.setFromRotationMatrix(xn),i.x=a,i.y=o,i.z=l,this}makePerspective(t,e,i,s,r,a,o=En,l=!1){const c=this.elements,d=2*r/(e-t),f=2*r/(i-s),h=(e+t)/(e-t),p=(i+s)/(i-s);let _,x;if(l)_=r/(a-r),x=a*r/(a-r);else if(o===En)_=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===Ps)_=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=d,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=f,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=_,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,s,r,a,o=En,l=!1){const c=this.elements,d=2/(e-t),f=2/(i-s),h=-(e+t)/(e-t),p=-(i+s)/(i-s);let _,x;if(l)_=1/(a-r),x=a/(a-r);else if(o===En)_=-2/(a-r),x=-(a+r)/(a-r);else if(o===Ps)_=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=d,c[4]=0,c[8]=0,c[12]=h,c[1]=0,c[5]=f,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=_,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}};zr.prototype.isMatrix4=!0;let xe=zr;const Ii=new W,xn=new xe,Ld=new W(0,0,0),Id=new W(1,1,1),Qn=new W,Ks=new W,ln=new W,ol=new xe,ll=new is;class ci{constructor(t=0,e=0,i=0,s=ci.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){const s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],d=s[9],f=s[2],h=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(te(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-d,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-te(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(te(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-f,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-te(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(h,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(te(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-d,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-te(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-d,p),this._y=0);break;default:kt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return ol.makeRotationFromQuaternion(t),this.setFromRotationMatrix(ol,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return ll.setFromEuler(this),this.setFromQuaternion(ll,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}ci.DEFAULT_ORDER="XYZ";class Lc{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let Dd=0;const cl=new W,Di=new is,zn=new xe,Zs=new W,os=new W,Nd=new W,Ud=new is,ul=new W(1,0,0),dl=new W(0,1,0),hl=new W(0,0,1),fl={type:"added"},Fd={type:"removed"},Ni={type:"childadded",child:null},aa={type:"childremoved",child:null};class Ce extends Ai{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Dd++}),this.uuid=fi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Ce.DEFAULT_UP.clone();const t=new W,e=new ci,i=new is,s=new W(1,1,1);function r(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new xe},normalMatrix:{value:new Vt}}),this.matrix=new xe,this.matrixWorld=new xe,this.matrixAutoUpdate=Ce.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Ce.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Lc,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Di.setFromAxisAngle(t,e),this.quaternion.multiply(Di),this}rotateOnWorldAxis(t,e){return Di.setFromAxisAngle(t,e),this.quaternion.premultiply(Di),this}rotateX(t){return this.rotateOnAxis(ul,t)}rotateY(t){return this.rotateOnAxis(dl,t)}rotateZ(t){return this.rotateOnAxis(hl,t)}translateOnAxis(t,e){return cl.copy(t).applyQuaternion(this.quaternion),this.position.add(cl.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(ul,t)}translateY(t){return this.translateOnAxis(dl,t)}translateZ(t){return this.translateOnAxis(hl,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(zn.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Zs.copy(t):Zs.set(t,e,i);const s=this.parent;this.updateWorldMatrix(!0,!1),os.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?zn.lookAt(os,Zs,this.up):zn.lookAt(Zs,os,this.up),this.quaternion.setFromRotationMatrix(zn),s&&(zn.extractRotation(s.matrixWorld),Di.setFromRotationMatrix(zn),this.quaternion.premultiply(Di.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(ae("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(fl),Ni.child=t,this.dispatchEvent(Ni),Ni.child=null):ae("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Fd),aa.child=t,this.dispatchEvent(aa),aa.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),zn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),zn.multiply(t.parent.matrixWorld)),t.applyMatrix4(zn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(fl),Ni.child=t,this.dispatchEvent(Ni),Ni.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){const a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(os,t,Nd),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(os,Ud,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const t=this.pivot;if(t!==null){const e=t.x,i=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*s,r[13]+=i-r[1]*e-r[5]*i-r[9]*s,r[14]+=s-r[2]*e-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){const s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){const r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}}toJSON(t){const e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,d=l.length;c<d;c++){const f=l[c];r(t.shapes,f)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){const o=a(t.geometries),l=a(t.materials),c=a(t.textures),d=a(t.images),f=a(t.shapes),h=a(t.skeletons),p=a(t.animations),_=a(t.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),d.length>0&&(i.images=d),f.length>0&&(i.shapes=f),h.length>0&&(i.skeletons=h),p.length>0&&(i.animations=p),_.length>0&&(i.nodes=_)}return i.object=s,i;function a(o){const l=[];for(const c in o){const d=o[c];delete d.metadata,l.push(d)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){const s=t.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}Ce.DEFAULT_UP=new W(0,1,0);Ce.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ce.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class Ft extends Ce{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Od={type:"move"};class oa{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ft,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ft,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new W,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new W),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ft,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new W,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new W,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(const x of t.hand.values()){const g=e.getJointPose(x,i),m=this._getHandJoint(c,x);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}const d=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],h=d.position.distanceTo(f.position),p=.02,_=.005;c.inputState.pinching&&h>p+_?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&h<=p-_&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Od)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const i=new Ft;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}}const Ic={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},jn={h:0,s:0,l:0},$s={h:0,s:0,l:0};function la(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}class Qt{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ke){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ee.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=ee.workingColorSpace){return this.r=t,this.g=e,this.b=i,ee.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=ee.workingColorSpace){if(t=Io(t,1),e=te(e,0,1),i=te(i,0,1),e===0)this.r=this.g=this.b=i;else{const r=i<=.5?i*(1+e):i+e-i*e,a=2*i-r;this.r=la(a,r,t+1/3),this.g=la(a,r,t),this.b=la(a,r,t-1/3)}return ee.colorSpaceToWorking(this,s),this}setStyle(t,e=Ke){function i(r){r!==void 0&&parseFloat(r)<1&&kt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:kt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);kt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ke){const i=Ic[t.toLowerCase()];return i!==void 0?this.setHex(i,e):kt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Yn(t.r),this.g=Yn(t.g),this.b=Yn(t.b),this}copyLinearToSRGB(t){return this.r=Zi(t.r),this.g=Zi(t.g),this.b=Zi(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ke){return ee.workingToColorSpace(Ye.copy(this),t),Math.round(te(Ye.r*255,0,255))*65536+Math.round(te(Ye.g*255,0,255))*256+Math.round(te(Ye.b*255,0,255))}getHexString(t=Ke){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ee.workingColorSpace){ee.workingToColorSpace(Ye.copy(this),e);const i=Ye.r,s=Ye.g,r=Ye.b,a=Math.max(i,s,r),o=Math.min(i,s,r);let l,c;const d=(o+a)/2;if(o===a)l=0,c=0;else{const f=a-o;switch(c=d<=.5?f/(a+o):f/(2-a-o),a){case i:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-i)/f+2;break;case r:l=(i-s)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=d,t}getRGB(t,e=ee.workingColorSpace){return ee.workingToColorSpace(Ye.copy(this),e),t.r=Ye.r,t.g=Ye.g,t.b=Ye.b,t}getStyle(t=Ke){ee.workingToColorSpace(Ye.copy(this),t);const e=Ye.r,i=Ye.g,s=Ye.b;return t!==Ke?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(jn),this.setHSL(jn.h+t,jn.s+e,jn.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(jn),t.getHSL($s);const i=Ms(jn.h,$s.h,e),s=Ms(jn.s,$s.s,e),r=Ms(jn.l,$s.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Ye=new Qt;Qt.NAMES=Ic;class Fo{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Qt(t),this.density=e}clone(){return new Fo(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class Bd extends Ce{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ci,this.environmentIntensity=1,this.environmentRotation=new ci,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}}const vn=new W,Gn=new W,ca=new W,kn=new W,Ui=new W,Fi=new W,pl=new W,ua=new W,da=new W,ha=new W,fa=new be,pa=new be,ma=new be;class gn{constructor(t=new W,e=new W,i=new W){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),vn.subVectors(t,e),s.cross(vn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){vn.subVectors(s,e),Gn.subVectors(i,e),ca.subVectors(t,e);const a=vn.dot(vn),o=vn.dot(Gn),l=vn.dot(ca),c=Gn.dot(Gn),d=Gn.dot(ca),f=a*c-o*o;if(f===0)return r.set(0,0,0),null;const h=1/f,p=(c*l-o*d)*h,_=(a*d-o*l)*h;return r.set(1-p-_,_,p)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,kn)===null?!1:kn.x>=0&&kn.y>=0&&kn.x+kn.y<=1}static getInterpolation(t,e,i,s,r,a,o,l){return this.getBarycoord(t,e,i,s,kn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,kn.x),l.addScaledVector(a,kn.y),l.addScaledVector(o,kn.z),l)}static getInterpolatedAttribute(t,e,i,s,r,a){return fa.setScalar(0),pa.setScalar(0),ma.setScalar(0),fa.fromBufferAttribute(t,e),pa.fromBufferAttribute(t,i),ma.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(fa,r.x),a.addScaledVector(pa,r.y),a.addScaledVector(ma,r.z),a}static isFrontFacing(t,e,i,s){return vn.subVectors(i,e),Gn.subVectors(t,e),vn.cross(Gn).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return vn.subVectors(this.c,this.b),Gn.subVectors(this.a,this.b),vn.cross(Gn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return gn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return gn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return gn.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return gn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return gn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const i=this.a,s=this.b,r=this.c;let a,o;Ui.subVectors(s,i),Fi.subVectors(r,i),ua.subVectors(t,i);const l=Ui.dot(ua),c=Fi.dot(ua);if(l<=0&&c<=0)return e.copy(i);da.subVectors(t,s);const d=Ui.dot(da),f=Fi.dot(da);if(d>=0&&f<=d)return e.copy(s);const h=l*f-d*c;if(h<=0&&l>=0&&d<=0&&l-d>0)return a=l/(l-d),e.copy(i).addScaledVector(Ui,a);ha.subVectors(t,r);const p=Ui.dot(ha),_=Fi.dot(ha);if(_>=0&&p<=_)return e.copy(r);const x=p*c-l*_;if(x<=0&&c>=0&&_<=0)return o=c/(c-_),e.copy(i).addScaledVector(Fi,o);const g=d*_-p*f;if(g<=0&&f-d>=0&&p-_>=0)return pl.subVectors(r,s),o=(f-d)/(f-d+(p-_)),e.copy(s).addScaledVector(pl,o);const m=1/(g+x+h);return a=x*m,o=h*m,e.copy(i).addScaledVector(Ui,a).addScaledVector(Fi,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}class Us{constructor(t=new W(1/0,1/0,1/0),e=new W(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Mn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Mn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const i=Mn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const i=t.geometry;if(i!==void 0){const r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Mn):Mn.fromBufferAttribute(r,a),Mn.applyMatrix4(t.matrixWorld),this.expandByPoint(Mn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Js.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Js.copy(i.boundingBox)),Js.applyMatrix4(t.matrixWorld),this.union(Js)}const s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Mn),Mn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(ls),Qs.subVectors(this.max,ls),Oi.subVectors(t.a,ls),Bi.subVectors(t.b,ls),zi.subVectors(t.c,ls),ti.subVectors(Bi,Oi),ei.subVectors(zi,Bi),vi.subVectors(Oi,zi);let e=[0,-ti.z,ti.y,0,-ei.z,ei.y,0,-vi.z,vi.y,ti.z,0,-ti.x,ei.z,0,-ei.x,vi.z,0,-vi.x,-ti.y,ti.x,0,-ei.y,ei.x,0,-vi.y,vi.x,0];return!ga(e,Oi,Bi,zi,Qs)||(e=[1,0,0,0,1,0,0,0,1],!ga(e,Oi,Bi,zi,Qs))?!1:(js.crossVectors(ti,ei),e=[js.x,js.y,js.z],ga(e,Oi,Bi,zi,Qs))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Mn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Mn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Hn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Hn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Hn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Hn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Hn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Hn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Hn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Hn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Hn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const Hn=[new W,new W,new W,new W,new W,new W,new W,new W],Mn=new W,Js=new Us,Oi=new W,Bi=new W,zi=new W,ti=new W,ei=new W,vi=new W,ls=new W,Qs=new W,js=new W,Mi=new W;function ga(n,t,e,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){Mi.fromArray(n,r);const o=s.x*Math.abs(Mi.x)+s.y*Math.abs(Mi.y)+s.z*Math.abs(Mi.z),l=t.dot(Mi),c=e.dot(Mi),d=i.dot(Mi);if(Math.max(-Math.max(l,c,d),Math.min(l,c,d))>o)return!1}return!0}const Ie=new W,tr=new qt;let zd=0;class Dn extends Ai{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:zd++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=wc,this.updateRanges=[],this.gpuType=Pn,this.version=0,this._normalizationScale=t!==void 0?Gr(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)tr.fromBufferAttribute(this,e),tr.applyMatrix3(t),this.setXY(e,tr.x,tr.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Ie.fromBufferAttribute(this,e),Ie.applyMatrix3(t),this.setXYZ(e,Ie.x,Ie.y,Ie.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Ie.fromBufferAttribute(this,e),Ie.applyMatrix4(t),this.setXYZ(e,Ie.x,Ie.y,Ie.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Ie.fromBufferAttribute(this,e),Ie.applyNormalMatrix(t),this.setXYZ(e,Ie.x,Ie.y,Ie.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Ie.fromBufferAttribute(this,e),Ie.transformDirection(t),this.setXYZ(e,Ie.x,Ie.y,Ie.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){const e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Do(t,this.array)}_normalize(t){const e=this._normalizationScale;return e!==void 0?Math.round(t*e):No(t,this.array)}}class Dc extends Dn{constructor(t,e,i){super(new Uint16Array(t),e,i)}}class Nc extends Dn{constructor(t,e,i){super(new Uint32Array(t),e,i)}}class Pe extends Dn{constructor(t,e,i){super(new Float32Array(t),e,i)}}const Gd=new Us,cs=new W,_a=new W;class kr{constructor(t=new W,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const i=this.center;e!==void 0?i.copy(e):Gd.setFromPoints(t).getCenter(i);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;cs.subVectors(t,this.center);const e=cs.lengthSq();if(e>this.radius*this.radius){const i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(cs,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(_a.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(cs.copy(t.center).add(_a)),this.expandByPoint(cs.copy(t.center).sub(_a))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}let kd=0;const pn=new xe,xa=new Ce,Gi=new W,cn=new Us,us=new Us,ze=new W;class en extends Ai{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:kd++}),this.uuid=fi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(ad(t)?Nc:Dc)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const r=new Vt().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return pn.makeRotationFromQuaternion(t),this.applyMatrix4(pn),this}rotateX(t){return pn.makeRotationX(t),this.applyMatrix4(pn),this}rotateY(t){return pn.makeRotationY(t),this.applyMatrix4(pn),this}rotateZ(t){return pn.makeRotationZ(t),this.applyMatrix4(pn),this}translate(t,e,i){return pn.makeTranslation(t,e,i),this.applyMatrix4(pn),this}scale(t,e,i){return pn.makeScale(t,e,i),this.applyMatrix4(pn),this}lookAt(t){return xa.lookAt(t),xa.updateMatrix(),this.applyMatrix4(xa.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Gi).negate(),this.translate(Gi.x,Gi.y,Gi.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const i=[];for(let s=0,r=t.length;s<r;s++){const a=t[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Pe(i,3))}else{const i=Math.min(t.length,e.count);for(let s=0;s<i;s++){const r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&kt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Us);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ae("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new W(-1/0,-1/0,-1/0),new W(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){const r=e[i];cn.setFromBufferAttribute(r),this.morphTargetsRelative?(ze.addVectors(this.boundingBox.min,cn.min),this.boundingBox.expandByPoint(ze),ze.addVectors(this.boundingBox.max,cn.max),this.boundingBox.expandByPoint(ze)):(this.boundingBox.expandByPoint(cn.min),this.boundingBox.expandByPoint(cn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ae('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new kr);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ae("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new W,1/0);return}if(t){const i=this.boundingSphere.center;if(cn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){const o=e[r];us.setFromBufferAttribute(o),this.morphTargetsRelative?(ze.addVectors(cn.min,us.min),cn.expandByPoint(ze),ze.addVectors(cn.max,us.max),cn.expandByPoint(ze)):(cn.expandByPoint(us.min),cn.expandByPoint(us.max))}cn.getCenter(i);let s=0;for(let r=0,a=t.count;r<a;r++)ze.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(ze));if(e)for(let r=0,a=e.length;r<a;r++){const o=e[r],l=this.morphTargetsRelative;for(let c=0,d=o.count;c<d;c++)ze.fromBufferAttribute(o,c),l&&(Gi.fromBufferAttribute(t,c),ze.add(Gi)),s=Math.max(s,i.distanceToSquared(ze))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&ae('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){ae("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=e.position,s=e.normal,r=e.uv;let a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new Dn(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));const o=[],l=[],c=new Uint8Array(i.count);for(let z=0;z<i.count;z++)o[z]=new W,l[z]=new W;const d=new W,f=new W,h=new W,p=new qt,_=new qt,x=new qt,g=new W,m=new W;function E(z,N,B){c[z]=c[N]=c[B]=1,d.fromBufferAttribute(i,z),f.fromBufferAttribute(i,N),h.fromBufferAttribute(i,B),p.fromBufferAttribute(r,z),_.fromBufferAttribute(r,N),x.fromBufferAttribute(r,B),f.sub(d),h.sub(d),_.sub(p),x.sub(p);const V=1/(_.x*x.y-x.x*_.y);isFinite(V)&&(g.copy(f).multiplyScalar(x.y).addScaledVector(h,-_.y).multiplyScalar(V),m.copy(h).multiplyScalar(_.x).addScaledVector(f,-x.x).multiplyScalar(V),o[z].add(g),o[N].add(g),o[B].add(g),l[z].add(m),l[N].add(m),l[B].add(m))}let P=this.groups;P.length===0&&(P=[{start:0,count:t.count}]);for(let z=0,N=P.length;z<N;++z){const B=P[z],V=B.start,q=B.count;for(let D=V,Y=V+q;D<Y;D+=3)E(t.getX(D+0),t.getX(D+1),t.getX(D+2))}const T=new W,R=new W,w=new W,u=new W;function y(z){w.fromBufferAttribute(s,z),u.copy(w);const N=o[z];T.copy(N),T.sub(w.multiplyScalar(w.dot(N))).normalize(),R.crossVectors(u,N);const V=R.dot(l[z])<0?-1:1;a.setXYZW(z,T.x,T.y,T.z,V)}for(let z=0,N=i.count;z<N;++z)c[z]&&y(z);this._transformed=!0}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new Dn(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let h=0,p=i.count;h<p;h++)i.setXYZ(h,0,0,0);const s=new W,r=new W,a=new W,o=new W,l=new W,c=new W,d=new W,f=new W;if(t)for(let h=0,p=t.count;h<p;h+=3){const _=t.getX(h+0),x=t.getX(h+1),g=t.getX(h+2);s.fromBufferAttribute(e,_),r.fromBufferAttribute(e,x),a.fromBufferAttribute(e,g),d.subVectors(a,r),f.subVectors(s,r),d.cross(f),o.fromBufferAttribute(i,_),l.fromBufferAttribute(i,x),c.fromBufferAttribute(i,g),o.add(d),l.add(d),c.add(d),i.setXYZ(_,o.x,o.y,o.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(g,c.x,c.y,c.z)}else for(let h=0,p=e.count;h<p;h+=3)s.fromBufferAttribute(e,h+0),r.fromBufferAttribute(e,h+1),a.fromBufferAttribute(e,h+2),d.subVectors(a,r),f.subVectors(s,r),d.cross(f),i.setXYZ(h+0,d.x,d.y,d.z),i.setXYZ(h+1,d.x,d.y,d.z),i.setXYZ(h+2,d.x,d.y,d.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)ze.fromBufferAttribute(t,e),ze.normalize(),t.setXYZ(e,ze.x,ze.y,ze.z)}toNonIndexed(){function t(o,l){const c=o.array,d=o.itemSize,f=o.normalized,h=new c.constructor(l.length*d);let p=0,_=0;for(let x=0,g=l.length;x<g;x++){o.isInterleavedBufferAttribute?p=l[x]*o.data.stride+o.offset:p=l[x]*d;for(let m=0;m<d;m++)h[_++]=c[p++]}return new Dn(h,d,f)}if(this.index===null)return kt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new en,i=this.index.array,s=this.attributes;for(const o in s){const l=s[o],c=t(l,i);e.setAttribute(o,c)}const r=this.morphAttributes;for(const o in r){const l=[],c=r[o];for(let d=0,f=c.length;d<f;d++){const h=c[d],p=t(h,i);l.push(p)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const i=this.attributes;for(const l in i){const c=i[l];t.data.attributes[l]=c.toJSON(t.data)}const s={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],d=[];for(let f=0,h=c.length;f<h;f++){const p=c[f];d.push(p.toJSON(t.data))}d.length>0&&(s[l]=d,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const i=t.index;i!==null&&this.setIndex(i.clone());const s=t.attributes;for(const c in s){const d=s[c];this.setAttribute(c,d.clone(e))}const r=t.morphAttributes;for(const c in r){const d=[],f=r[c];for(let h=0,p=f.length;h<p;h++)d.push(f[h].clone(e));this.morphAttributes[c]=d}this.morphTargetsRelative=t.morphTargetsRelative;const a=t.groups;for(let c=0,d=a.length;c<d;c++){const f=a[c];this.addGroup(f.start,f.count,f.materialIndex)}const o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Hd{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=wc,this.updateRanges=[],this.version=0,this.uuid=fi()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[i+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});const e=ml(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);const i=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(i,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});const e=ml(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));const i={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}}function ml(n){return n.buffer._uuid===void 0&&(n.buffer._uuid=fi()),n.byteOffset===0&&n.byteLength===n.buffer.byteLength?n.buffer._uuid:n.buffer._uuid+":"+n.byteOffset+":"+n.byteLength}const Qe=new W;class Ur{constructor(t,e,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=s,this._normalizationScale=t!==void 0?Gr(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)Qe.fromBufferAttribute(this,e),Qe.applyMatrix4(t),this.setXYZ(e,Qe.x,Qe.y,Qe.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Qe.fromBufferAttribute(this,e),Qe.applyNormalMatrix(t),this.setXYZ(e,Qe.x,Qe.y,Qe.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Qe.fromBufferAttribute(this,e),Qe.transformDirection(t),this.setXYZ(e,Qe.x,Qe.y,Qe.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){Nr("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let i=0;i<this.count;i++){const s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Dn(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new Ur(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){Nr("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let i=0;i<this.count;i++){const s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){const e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Do(t,this.data.array)}_normalize(t){const e=this._normalizationScale;return e!==void 0?Math.round(t*e):No(t,this.data.array)}}const va=new W,Vd=new W,Wd=new Vt;class ii{constructor(t=new W(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){const s=va.subVectors(i,e).cross(Vd.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){const s=t.delta(va),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const a=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){const e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const i=e||Wd.getNormalMatrix(t),s=this.coplanarPoint(va).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}}let Xd=0;class wi extends Ai{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Xd++}),this.uuid=fi(),this.name="",this.type="Material",this.blending=xs,this.side=Ei,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=lc,this.blendDst=cc,this.blendEquation=Yi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Qt(0,0,0),this.blendAlpha=0,this.depthFunc=As,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=td,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ea,this.stencilZFail=ea,this.stencilZPass=ea,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const i=t[e];if(i===void 0){kt(`Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){kt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){const a=[];for(const o in r){const l=r[o];delete l.metadata,a.push(l)}return a}if(e){const r=s(t.textures),a=s(t.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Qt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new ii().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new qt().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new qt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let i=null;if(e!==null){const s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class Fr extends wi{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Qt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let ki;const ds=new W,Hi=new W,Vi=new W,Wi=new qt,hs=new qt,Uc=new xe,er=new W,fs=new W,nr=new W,gl=new qt,Ma=new qt,_l=new qt;class mo extends Ce{constructor(t=new Fr){if(super(),this.isSprite=!0,this.type="Sprite",ki===void 0){ki=new en;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new Hd(e,5);ki.setIndex([0,1,2,0,2,3]),ki.setAttribute("position",new Ur(i,3,0,!1)),ki.setAttribute("uv",new Ur(i,2,3,!1))}this.geometry=ki,this.material=t,this.center=new qt(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&ae('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Hi.setFromMatrixScale(this.matrixWorld),Uc.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Vi.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Hi.multiplyScalar(-Vi.z);const i=this.material.rotation;let s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));const a=this.center;ir(er.set(-.5,-.5,0),Vi,a,Hi,s,r),ir(fs.set(.5,-.5,0),Vi,a,Hi,s,r),ir(nr.set(.5,.5,0),Vi,a,Hi,s,r),gl.set(0,0),Ma.set(1,0),_l.set(1,1);let o=t.ray.intersectTriangle(er,fs,nr,!1,ds);if(o===null&&(ir(fs.set(-.5,.5,0),Vi,a,Hi,s,r),Ma.set(0,1),o=t.ray.intersectTriangle(er,nr,fs,!1,ds),o===null))return;const l=t.ray.origin.distanceTo(ds);l<t.near||l>t.far||e.push({distance:l,point:ds.clone(),uv:gn.getInterpolation(ds,er,fs,nr,gl,Ma,_l,new qt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}toJSON(t){const e=super.toJSON(t);return e.object.center=this.center.toArray(),e}}function ir(n,t,e,i,s,r){Wi.subVectors(n,e).addScalar(.5).multiply(i),s!==void 0?(hs.x=r*Wi.x-s*Wi.y,hs.y=s*Wi.x+r*Wi.y):hs.copy(Wi),n.copy(t),n.x+=hs.x,n.y+=hs.y,n.applyMatrix4(Uc)}const Vn=new W,Sa=new W,sr=new W,rr=new W;class Fc{constructor(t=new W,e=new W(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Vn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Vn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Vn.copy(this.origin).addScaledVector(this.direction,e),Vn.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){Sa.copy(t).add(e).multiplyScalar(.5),sr.copy(e).sub(t).normalize(),rr.copy(this.origin).sub(Sa);const r=t.distanceTo(e)*.5,a=-this.direction.dot(sr),o=rr.dot(this.direction),l=-rr.dot(sr),c=rr.lengthSq(),d=Math.abs(1-a*a);let f,h,p,_;if(d>0)if(f=a*l-o,h=a*o-l,_=r*d,f>=0)if(h>=-_)if(h<=_){const x=1/d;f*=x,h*=x,p=f*(f+a*h+2*o)+h*(a*f+h+2*l)+c}else h=r,f=Math.max(0,-(a*h+o)),p=-f*f+h*(h+2*l)+c;else h=-r,f=Math.max(0,-(a*h+o)),p=-f*f+h*(h+2*l)+c;else h<=-_?(f=Math.max(0,-(-a*r+o)),h=f>0?-r:Math.min(Math.max(-r,-l),r),p=-f*f+h*(h+2*l)+c):h<=_?(f=0,h=Math.min(Math.max(-r,-l),r),p=h*(h+2*l)+c):(f=Math.max(0,-(a*r+o)),h=f>0?r:Math.min(Math.max(-r,-l),r),p=-f*f+h*(h+2*l)+c);else h=a>0?-r:r,f=Math.max(0,-(a*h+o)),p=-f*f+h*(h+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(Sa).addScaledVector(sr,h),p}intersectSphere(t,e){if(t.radius<0)return null;Vn.subVectors(t.center,this.origin);const i=Vn.dot(this.direction),s=Vn.dot(Vn)-i*i,r=t.radius*t.radius;if(s>r)return null;const a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){const i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,a,o,l;const c=1/this.direction.x,d=1/this.direction.y,f=1/this.direction.z,h=this.origin;return c>=0?(i=(t.min.x-h.x)*c,s=(t.max.x-h.x)*c):(i=(t.max.x-h.x)*c,s=(t.min.x-h.x)*c),d>=0?(r=(t.min.y-h.y)*d,a=(t.max.y-h.y)*d):(r=(t.max.y-h.y)*d,a=(t.min.y-h.y)*d),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),f>=0?(o=(t.min.z-h.z)*f,l=(t.max.z-h.z)*f):(o=(t.max.z-h.z)*f,l=(t.min.z-h.z)*f),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,Vn)!==null}intersectTriangle(t,e,i,s,r){const a=this.origin,o=this.direction,l=o.x,c=o.y,d=o.z,f=t.x-a.x,h=t.y-a.y,p=t.z-a.z,_=e.x-a.x,x=e.y-a.y,g=e.z-a.z,m=i.x-a.x,E=i.y-a.y,P=i.z-a.z,T=Math.abs(l),R=Math.abs(c),w=Math.abs(d);let u,y,z,N,B,V,q,D,Y,J,F,H;if(T>=R&&T>=w?(z=l,V=f,Y=_,H=m,l>=0?(u=c,y=d,N=h,B=p,q=x,D=g,J=E,F=P):(u=d,y=c,N=p,B=h,q=g,D=x,J=P,F=E)):R>=w?(z=c,V=h,Y=x,H=E,c>=0?(u=d,y=l,N=p,B=f,q=g,D=_,J=P,F=m):(u=l,y=d,N=f,B=p,q=_,D=g,J=m,F=P)):(z=d,V=p,Y=g,H=P,d>=0?(u=l,y=c,N=f,B=h,q=_,D=x,J=m,F=E):(u=c,y=l,N=h,B=f,q=x,D=_,J=E,F=m)),z===0)return null;const k=u/z,tt=y/z,rt=1/z,bt=N-k*V,At=B-tt*V,j=q-k*Y,mt=D-tt*Y,Tt=J-k*H,Dt=F-tt*H,Mt=Tt*mt-Dt*j,zt=bt*Dt-At*Tt,Se=j*At-mt*bt;if(s){if(Mt<0||zt<0||Se<0)return null}else if((Mt<0||zt<0||Se<0)&&(Mt>0||zt>0||Se>0))return null;const Nt=Mt+zt+Se;if(Nt===0)return null;const re=rt*(Mt*V+zt*Y+Se*H);return(Nt>0?re<0:re>0)?null:this.at(re/Nt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Ss extends wi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Qt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ci,this.combine=bo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const xl=new xe,Si=new Fc,ar=new kr,vl=new W,or=new W,lr=new W,cr=new W,ya=new W,ur=new W,Ml=new W,dr=new W;class Et extends Ce{constructor(t=new en,e=new Ss){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){const i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;e.fromBufferAttribute(s,t);const o=this.morphTargetInfluences;if(r&&o){ur.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const d=o[l],f=r[l];d!==0&&(ya.fromBufferAttribute(f,t),a?ur.addScaledVector(ya,d):ur.addScaledVector(ya.sub(e),d))}e.add(ur)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){const i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),ar.copy(i.boundingSphere),ar.applyMatrix4(r),Si.copy(t.ray).recast(t.near),!(ar.containsPoint(Si.origin)===!1&&(Si.intersectSphere(ar,vl)===null||Si.origin.distanceToSquared(vl)>(t.far-t.near)**2))&&(xl.copy(r).invert(),Si.copy(t.ray).applyMatrix4(xl),!(i.boundingBox!==null&&Si.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Si)))}_computeIntersections(t,e,i){let s;const r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,d=r.attributes.uv1,f=r.attributes.normal,h=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let _=0,x=h.length;_<x;_++){const g=h[_],m=a[g.materialIndex],E=Math.max(g.start,p.start),P=Math.min(o.count,Math.min(g.start+g.count,p.start+p.count));for(let T=E,R=P;T<R;T+=3){const w=o.getX(T),u=o.getX(T+1),y=o.getX(T+2);s=hr(this,m,t,i,c,d,f,w,u,y),s&&(s.faceIndex=Math.floor(T/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{const _=Math.max(0,p.start),x=Math.min(o.count,p.start+p.count);for(let g=_,m=x;g<m;g+=3){const E=o.getX(g),P=o.getX(g+1),T=o.getX(g+2);s=hr(this,a,t,i,c,d,f,E,P,T),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let _=0,x=h.length;_<x;_++){const g=h[_],m=a[g.materialIndex],E=Math.max(g.start,p.start),P=Math.min(l.count,Math.min(g.start+g.count,p.start+p.count));for(let T=E,R=P;T<R;T+=3){const w=T,u=T+1,y=T+2;s=hr(this,m,t,i,c,d,f,w,u,y),s&&(s.faceIndex=Math.floor(T/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{const _=Math.max(0,p.start),x=Math.min(l.count,p.start+p.count);for(let g=_,m=x;g<m;g+=3){const E=g,P=g+1,T=g+2;s=hr(this,a,t,i,c,d,f,E,P,T),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}}function qd(n,t,e,i,s,r,a,o){let l;if(t.side===an?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,t.side===Ei,o),l===null)return null;dr.copy(o),dr.applyMatrix4(n.matrixWorld);const c=e.ray.origin.distanceTo(dr);return c<e.near||c>e.far?null:{distance:c,point:dr.clone(),object:n}}function hr(n,t,e,i,s,r,a,o,l,c){n.getVertexPosition(o,or),n.getVertexPosition(l,lr),n.getVertexPosition(c,cr);const d=qd(n,t,e,i,or,lr,cr,Ml);if(d){const f=new W;gn.getBarycoord(Ml,or,lr,cr,f),s&&(d.uv=gn.getInterpolatedAttribute(s,o,l,c,f,new qt)),r&&(d.uv1=gn.getInterpolatedAttribute(r,o,l,c,f,new qt)),a&&(d.normal=gn.getInterpolatedAttribute(a,o,l,c,f,new W),d.normal.dot(i.direction)>0&&d.normal.multiplyScalar(-1));const h={a:o,b:l,c,normal:new W,materialIndex:0};gn.getNormal(or,lr,cr,h.normal),d.face=h,d.barycoord=f}return d}class Yd extends Ze{constructor(t=null,e=1,i=1,s,r,a,o,l,c=He,d=He,f,h){super(null,a,o,l,c,d,s,r,f,h),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const yi=new kr,Kd=new qt(.5,.5),fr=new W;class Ls{constructor(t=new ii,e=new ii,i=new ii,s=new ii,r=new ii,a=new ii){this.planes=[t,e,i,s,r,a]}set(t,e,i,s,r,a){const o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){const e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=En,i=!1){const s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],d=r[4],f=r[5],h=r[6],p=r[7],_=r[8],x=r[9],g=r[10],m=r[11],E=r[12],P=r[13],T=r[14],R=r[15];if(s[0].setComponents(c-a,p-d,m-_,R-E).normalize(),s[1].setComponents(c+a,p+d,m+_,R+E).normalize(),s[2].setComponents(c+o,p+f,m+x,R+P).normalize(),s[3].setComponents(c-o,p-f,m-x,R-P).normalize(),i)s[4].setComponents(l,h,g,T).normalize(),s[5].setComponents(c-l,p-h,m-g,R-T).normalize();else if(s[4].setComponents(c-l,p-h,m-g,R-T).normalize(),e===En)s[5].setComponents(c+l,p+h,m+g,R+T).normalize();else if(e===Ps)s[5].setComponents(l,h,g,T).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),yi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),yi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(yi)}intersectsSprite(t){yi.center.set(0,0,0);const e=Kd.distanceTo(t.center);return yi.radius=.7071067811865476+e,yi.applyMatrix4(t.matrixWorld),this.intersectsSphere(yi)}intersectsSphere(t){const e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let i=0;i<6;i++){const s=e[i];if(fr.x=s.normal.x>0?t.max.x:t.min.x,fr.y=s.normal.y>0?t.max.y:t.min.y,fr.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(fr)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const Sl=new xe;class Oo{constructor(){this.coordinateSystem=En,this._frustums=[],this._count=0}setFromArrayCamera(t){const e=t.cameras,i=this._frustums;for(let s=0;s<e.length;s++){const r=e[s];Sl.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new Ls),i[s].setFromProjectionMatrix(Sl,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){const e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){const e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){const e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){const e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){const e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;const e=this._frustums,i=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Ls),e[s].copy(i[s]);return this._count=t._count,this}clone(){return new Oo().copy(this)}}class Oc extends wi{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Qt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const yl=new xe,go=new Fc,pr=new kr,mr=new W;class Zd extends Ce{constructor(t=new en,e=new Oc){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){const i=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),pr.copy(i.boundingSphere),pr.applyMatrix4(s),pr.radius+=r,t.ray.intersectsSphere(pr)===!1)return;yl.copy(s).invert(),go.copy(t.ray).applyMatrix4(yl);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=i.index,f=i.attributes.position;if(c!==null){const h=Math.max(0,a.start),p=Math.min(c.count,a.start+a.count);for(let _=h,x=p;_<x;_++){const g=c.getX(_);mr.fromBufferAttribute(f,g),El(mr,g,l,s,t,e,this)}}else{const h=Math.max(0,a.start),p=Math.min(f.count,a.start+a.count);for(let _=h,x=p;_<x;_++)mr.fromBufferAttribute(f,_),El(mr,_,l,s,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function El(n,t,e,i,s,r,a){const o=go.distanceSqToPoint(n);if(o<e){const l=new W;go.closestPointToPoint(n,l),l.applyMatrix4(i);const c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}class Bc extends Ze{constructor(t=[],e=$i,i,s,r,a,o,l,c,d){super(t,e,i,s,r,a,o,l,c,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Hr extends Ze{constructor(t,e,i,s,r,a,o,l,c){super(t,e,i,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class ji extends Ze{constructor(t,e,i=Nn,s,r,a,o=He,l=He,c,d=li,f=1){if(d!==li&&d!==ai)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const h={width:t,height:e,depth:f};super(h,s,r,a,o,l,d,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Uo(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}}class zc extends ji{constructor(t,e=Nn,i=$i,s,r,a=He,o=He,l,c=li){const d={width:t,height:t,depth:1},f=[d,d,d,d,d,d];super(t,t,e,i,s,r,a,o,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}}class Gc extends Ze{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class ui extends en{constructor(t=1,e=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};const o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);const l=[],c=[],d=[],f=[];let h=0,p=0;_("z","y","x",-1,-1,i,e,t,a,r,0),_("z","y","x",1,-1,i,e,-t,a,r,1),_("x","z","y",1,1,t,i,e,s,a,2),_("x","z","y",1,-1,t,i,-e,s,a,3),_("x","y","z",1,-1,t,e,i,s,r,4),_("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new Pe(c,3)),this.setAttribute("normal",new Pe(d,3)),this.setAttribute("uv",new Pe(f,2));function _(x,g,m,E,P,T,R,w,u,y,z){const N=T/u,B=R/y,V=T/2,q=R/2,D=w/2,Y=u+1,J=y+1;let F=0,H=0;const k=new W;for(let tt=0;tt<J;tt++){const rt=tt*B-q;for(let bt=0;bt<Y;bt++){const At=bt*N-V;k[x]=At*E,k[g]=rt*P,k[m]=D,c.push(k.x,k.y,k.z),k[x]=0,k[g]=0,k[m]=w>0?1:-1,d.push(k.x,k.y,k.z),f.push(bt/u),f.push(1-tt/y),F+=1}}for(let tt=0;tt<y;tt++)for(let rt=0;rt<u;rt++){const bt=h+rt+Y*tt,At=h+rt+Y*(tt+1),j=h+(rt+1)+Y*(tt+1),mt=h+(rt+1)+Y*tt;l.push(bt,At,mt),l.push(At,j,mt),H+=6}o.addGroup(p,H,z),p+=H,h+=F}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ui(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}class Vr extends en{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);const r=[],a=[],o=[],l=[],c=new W,d=new qt;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let f=0,h=3;f<=e;f++,h+=3){const p=i+f/e*s;c.x=t*Math.cos(p),c.y=t*Math.sin(p),a.push(c.x,c.y,c.z),o.push(0,0,1),d.x=(a[h]/t+1)/2,d.y=(a[h+1]/t+1)/2,l.push(d.x,d.y)}for(let f=1;f<=e;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new Pe(a,3)),this.setAttribute("normal",new Pe(o,3)),this.setAttribute("uv",new Pe(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Vr(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class mn extends en{constructor(t=1,e=1,i=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};const c=this;s=Math.floor(s),r=Math.floor(r);const d=[],f=[],h=[],p=[];let _=0;const x=[],g=i/2;let m=0;E(),a===!1&&(t>0&&P(!0),e>0&&P(!1)),this.setIndex(d),this.setAttribute("position",new Pe(f,3)),this.setAttribute("normal",new Pe(h,3)),this.setAttribute("uv",new Pe(p,2));function E(){const T=new W,R=new W;let w=0;const u=(e-t)/i;for(let y=0;y<=r;y++){const z=[],N=y/r,B=N*(e-t)+t;for(let V=0;V<=s;V++){const q=V/s,D=q*l+o,Y=Math.sin(D),J=Math.cos(D);R.x=B*Y,R.y=-N*i+g,R.z=B*J,f.push(R.x,R.y,R.z),T.set(Y,u,J).normalize(),h.push(T.x,T.y,T.z),p.push(q,1-N),z.push(_++)}x.push(z)}for(let y=0;y<s;y++)for(let z=0;z<r;z++){const N=x[z][y],B=x[z+1][y],V=x[z+1][y+1],q=x[z][y+1];(t>0||z!==0)&&(d.push(N,B,q),w+=3),(e>0||z!==r-1)&&(d.push(B,V,q),w+=3)}c.addGroup(m,w,0),m+=w}function P(T){const R=_,w=new qt,u=new W;let y=0;const z=T===!0?t:e,N=T===!0?1:-1;for(let V=1;V<=s;V++)f.push(0,g*N,0),h.push(0,N,0),p.push(.5,.5),_++;const B=_;for(let V=0;V<=s;V++){const D=V/s*l+o,Y=Math.cos(D),J=Math.sin(D);u.x=z*J,u.y=g*N,u.z=z*Y,f.push(u.x,u.y,u.z),h.push(0,N,0),w.x=Y*.5+.5,w.y=J*.5*N+.5,p.push(w.x,w.y),_++}for(let V=0;V<s;V++){const q=R+V,D=B+V;T===!0?d.push(D,D+1,q):d.push(D+1,D,q),y+=3}c.addGroup(m,y,T===!0?1:2),m+=y}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new mn(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Bo extends mn{constructor(t=1,e=1,i=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,i,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new Bo(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Re extends en{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};const r=t/2,a=e/2,o=Math.floor(i),l=Math.floor(s),c=o+1,d=l+1,f=t/o,h=e/l,p=[],_=[],x=[],g=[];for(let m=0;m<d;m++){const E=m*h-a;for(let P=0;P<c;P++){const T=P*f-r;_.push(T,-E,0),x.push(0,0,1),g.push(P/o),g.push(1-m/l)}}for(let m=0;m<l;m++)for(let E=0;E<o;E++){const P=E+c*m,T=E+c*(m+1),R=E+1+c*(m+1),w=E+1+c*m;p.push(P,T,w),p.push(T,R,w)}this.setIndex(p),this.setAttribute("position",new Pe(_,3)),this.setAttribute("normal",new Pe(x,3)),this.setAttribute("uv",new Pe(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Re(t.width,t.height,t.widthSegments,t.heightSegments)}}class ge extends en{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));const l=Math.min(a+o,Math.PI);let c=0;const d=[],f=new W,h=new W,p=[],_=[],x=[],g=[];for(let m=0;m<=i;m++){const E=[],P=m/i,T=a+P*o,R=t*Math.cos(T),w=Math.sqrt(t*t-R*R);let u=0;m===0&&a===0?u=.5/e:m===i&&l===Math.PI&&(u=-.5/e);for(let y=0;y<=e;y++){const z=y/e,N=s+z*r;f.x=-w*Math.cos(N),f.y=R,f.z=w*Math.sin(N),_.push(f.x,f.y,f.z),h.copy(f).normalize(),x.push(h.x,h.y,h.z),g.push(z+u,1-P),E.push(c++)}d.push(E)}for(let m=0;m<i;m++)for(let E=0;E<e;E++){const P=d[m][E+1],T=d[m][E],R=d[m+1][E],w=d[m+1][E+1];(m!==0||a>0)&&p.push(P,T,w),(m!==i-1||l<Math.PI)&&p.push(T,R,w)}this.setIndex(p),this.setAttribute("position",new Pe(_,3)),this.setAttribute("normal",new Pe(x,3)),this.setAttribute("uv",new Pe(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ge(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class oi extends en{constructor(t=1,e=.4,i=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},i=Math.floor(i),s=Math.floor(s);const l=[],c=[],d=[],f=[],h=new W,p=new W,_=new W;for(let x=0;x<=i;x++){const g=a+x/i*o;for(let m=0;m<=s;m++){const E=m/s*r;p.x=(t+e*Math.cos(g))*Math.cos(E),p.y=(t+e*Math.cos(g))*Math.sin(E),p.z=e*Math.sin(g),c.push(p.x,p.y,p.z),h.x=t*Math.cos(E),h.y=t*Math.sin(E),_.subVectors(p,h).normalize(),d.push(_.x,_.y,_.z),f.push(m/s),f.push(x/i)}}for(let x=1;x<=i;x++)for(let g=1;g<=s;g++){const m=(s+1)*x+g-1,E=(s+1)*(x-1)+g-1,P=(s+1)*(x-1)+g,T=(s+1)*x+g;l.push(m,E,T),l.push(E,P,T)}this.setIndex(l),this.setAttribute("position",new Pe(c,3)),this.setAttribute("normal",new Pe(d,3)),this.setAttribute("uv",new Pe(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new oi(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}}function ts(n){const t={};for(const e in n){t[e]={};for(const i in n[e]){const s=n[e][i];if(bl(s))s.isRenderTargetTexture?(kt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone();else if(Array.isArray(s))if(bl(s[0])){const r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][i]=r}else t[e][i]=s.slice();else t[e][i]=s}}return t}function je(n){const t={};for(let e=0;e<n.length;e++){const i=ts(n[e]);for(const s in i)t[s]=i[s]}return t}function bl(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function $d(n){const t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function kc(n){const t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ee.workingColorSpace}const Jd={clone:ts,merge:je};var Qd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,jd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Ti extends wi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Qd,this.fragmentShader=jd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ts(t.uniforms),this.uniformsGroups=$d(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const i={};for(const s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(const i in t.uniforms){const s=t.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=e[s.value]||null;break;case"c":this.uniforms[i].value=new Qt().setHex(s.value);break;case"v2":this.uniforms[i].value=new qt().fromArray(s.value);break;case"v3":this.uniforms[i].value=new W().fromArray(s.value);break;case"v4":this.uniforms[i].value=new be().fromArray(s.value);break;case"m3":this.uniforms[i].value=new Vt().fromArray(s.value);break;case"m4":this.uniforms[i].value=new xe().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(const i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}}class th extends Ti{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Hc extends wi{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Qt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Qt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=po,this.normalScale=new qt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ci,this.combine=bo,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class eh extends wi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Qu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class nh extends wi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class Fs extends Ce{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Qt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}}class ih extends Fs{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ce.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Qt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){const e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}}const Ea=new xe,Tl=new W,Al=new W;class zo{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new qt(512,512),this.mapType=fn,this.map=null,this.mapPass=null,this.matrix=new xe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ls,this._frameExtents=new qt(1,1),this._viewportCount=1,this._viewports=[new be(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera;Tl.setFromMatrixPosition(t.matrixWorld),e.position.copy(Tl),Al.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Al),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,i,s){Ea.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),i.setFromProjectionMatrix(Ea,t.coordinateSystem,t.reversedDepth);const r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===Ps||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(Ea)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const gr=new W,_r=new is,wn=new W;class Vc extends Ce{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new xe,this.projectionMatrix=new xe,this.projectionMatrixInverse=new xe,this.coordinateSystem=En,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(gr,_r,wn),wn.x===1&&wn.y===1&&wn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(gr,_r,wn.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){super.updateWorldMatrix(t,e,i),this.matrixWorld.decompose(gr,_r,wn),wn.x===1&&wn.y===1&&wn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(gr,_r,wn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const ni=new W,wl=new qt,Rl=new qt;class hn extends Vc{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Qi*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(vs*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Qi*2*Math.atan(Math.tan(vs*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){ni.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ni.x,ni.y).multiplyScalar(-t/ni.z),ni.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(ni.x,ni.y).multiplyScalar(-t/ni.z)}getViewSize(t,e){return this.getViewBounds(t,wl,Rl),e.subVectors(Rl,wl)}setViewOffset(t,e,i,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(vs*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}const o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}class sh extends zo{constructor(){super(new hn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(t){const e=this.camera,i=Qi*2*t.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=t.distance||e.far;(i!==e.fov||s!==e.aspect||r!==e.far)&&(e.fov=i,e.aspect=s,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this.aspect=t.aspect,this}toJSON(){const t=super.toJSON();return t.focus=this.focus,t.aspect=this.aspect,t}}class Wc extends Fs{constructor(t,e,i=0,s=Math.PI/3,r=0,a=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Ce.DEFAULT_UP),this.updateMatrix(),this.target=new Ce,this.distance=i,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new sh}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.map=t.map,this.shadow=t.shadow.clone(),this}toJSON(t){const e=super.toJSON(t);return e.object.distance=this.distance,e.object.angle=this.angle,e.object.decay=this.decay,e.object.penumbra=this.penumbra,e.object.target=this.target.uuid,this.map&&this.map.isTexture&&(e.object.map=this.map.toJSON(t).uuid),e.object.shadow=this.shadow.toJSON(),e}}class rh extends zo{constructor(){super(new hn(90,1,.5,500)),this.isPointLightShadow=!0}}class Is extends Fs{constructor(t,e,i=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new rh}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){const e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}}class Xc extends Vc{constructor(t=-1,e=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=i-t,a=i+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=d*this.view.offsetY,l=o-d*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class ah extends zo{constructor(){super(new Xc(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class oh extends Fs{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ce.DEFAULT_UP),this.updateMatrix(),this.target=new Ce,this.shadow=new ah}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){const e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}}class lh extends Fs{constructor(t,e){super(t,e),this.isAmbientLight=!0,this.type="AmbientLight"}}const Xi=-90,qi=1;class _o extends Ce{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new hn(Xi,qi,t,e);s.layers=this.layers,this.add(s);const r=new hn(Xi,qi,t,e);r.layers=this.layers,this.add(r);const a=new hn(Xi,qi,t,e);a.layers=this.layers,this.add(a);const o=new hn(Xi,qi,t,e);o.layers=this.layers,this.add(o);const l=new hn(Xi,qi,t,e);l.layers=this.layers,this.add(l);const c=new hn(Xi,qi,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[i,s,r,a,o,l]=e;for(const c of e)this.remove(c);if(t===En)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Ps)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,l,c,d]=this.children,f=t.getRenderTarget(),h=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),_=t.xr.enabled;t.xr.enabled=!1;const x=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let g=!1;t.isWebGLRenderer===!0?g=t.state.buffers.depth.getReversed():g=t.reversedDepthBuffer,t.setRenderTarget(i,0,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,2,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,3,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(i,4,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),i.texture.mipmapsAutoUpdate=x,t.setRenderTarget(i,5,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,d),t.setRenderTarget(f,h,p),t.xr.enabled=_,i.texture.needsPMREMUpdate=!0}}class ch extends hn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}}function Cl(n,t,e,i){const s=uh(i);switch(e){case Sc:return n*t;case Ec:return n*t/s.components*s.byteLength;case Co:return n*t/s.components*s.byteLength;case bi:return n*t*2/s.components*s.byteLength;case Po:return n*t*2/s.components*s.byteLength;case yc:return n*t*3/s.components*s.byteLength;case Ln:return n*t*4/s.components*s.byteLength;case Lo:return n*t*4/s.components*s.byteLength;case Sr:case yr:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Er:case br:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Ba:case Ga:return Math.max(n,16)*Math.max(t,8)/4;case Oa:case za:return Math.max(n,8)*Math.max(t,8)/2;case ka:case Ha:case Wa:case Xa:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Va:case Cr:case qa:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Ya:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Ka:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case Za:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case $a:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case Ja:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case Qa:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case ja:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case to:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case eo:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case no:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case io:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case so:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case ro:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case ao:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case oo:case lo:case co:return Math.ceil(n/4)*Math.ceil(t/4)*16;case uo:case ho:return Math.ceil(n/4)*Math.ceil(t/4)*8;case Pr:case fo:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function uh(n){switch(n){case fn:case _c:return{byteLength:1,components:1};case Cs:case xc:case Un:return{byteLength:2,components:1};case wo:case Ro:return{byteLength:2,components:4};case Nn:case Ao:case Pn:return{byteLength:4,components:1};case vc:case Mc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Eo}}));typeof window<"u"&&(window.__THREE__?kt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Eo);function qc(){let n=null,t=!1,e=null,i=null;function s(r,a){i=n.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&n!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function dh(n){const t=new WeakMap;function e(o,l){const c=o.array,d=o.usage,f=c.byteLength,h=n.createBuffer();n.bindBuffer(l,h),n.bufferData(l,c,d),o.onUploadCallback();let p;if(c instanceof Float32Array)p=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)p=n.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?p=n.HALF_FLOAT:p=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=n.SHORT;else if(c instanceof Uint32Array)p=n.UNSIGNED_INT;else if(c instanceof Int32Array)p=n.INT;else if(c instanceof Int8Array)p=n.BYTE;else if(c instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:h,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:f}}function i(o,l,c){const d=l.array,f=l.updateRanges;if(n.bindBuffer(c,o),f.length===0)n.bufferSubData(c,0,d);else{f.sort((p,_)=>p.start-_.start);let h=0;for(let p=1;p<f.length;p++){const _=f[h],x=f[p];x.start<=_.start+_.count+1?_.count=Math.max(_.count,x.start+x.count-_.start):(++h,f[h]=x)}f.length=h+1;for(let p=0,_=f.length;p<_;p++){const x=f[p];n.bufferSubData(c,x.start*d.BYTES_PER_ELEMENT,d,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=t.get(o);l&&(n.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const d=t.get(o);(!d||d.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var hh=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,fh=`#ifdef USE_ALPHAHASH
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
#endif`,ph=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,mh=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,gh=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,_h=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,xh=`#ifdef USE_AOMAP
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
#endif`,vh=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Mh=`#ifdef USE_BATCHING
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
#endif`,Sh=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,yh=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Eh=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bh=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Th=`#ifdef USE_IRIDESCENCE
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
#endif`,Ah=`#ifdef USE_BUMPMAP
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
#endif`,wh=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Rh=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Ch=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Ph=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Lh=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Ih=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Dh=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Nh=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Uh=`#define PI 3.141592653589793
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
} // validated`,Fh=`vec3 transformedNormal = objectNormal;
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
#endif`,Oh=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Bh=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,zh=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Gh=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,kh="gl_FragColor = linearToOutputTexel( gl_FragColor );",Hh=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Vh=`#ifdef USE_ENVMAP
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
#endif`,Wh=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Xh=`#ifdef USE_ENVMAP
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
#endif`,qh=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Yh=`#ifdef USE_ENVMAP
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
#endif`,Kh=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Zh=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,$h=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Jh=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Qh=`#ifdef USE_GRADIENTMAP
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
}`,jh=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,tf=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,ef=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,nf=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,sf=`#ifdef USE_ENVMAP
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
#endif`,rf=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,af=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,of=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,cf=`PhysicalMaterial material;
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
#endif`,uf=`uniform sampler2D dfgLUT;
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
}`,df=`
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
#endif`,hf=`#if defined( RE_IndirectDiffuse )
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
#endif`,ff=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,pf=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,mf=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,gf=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,_f=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,xf=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,vf=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Mf=`#ifdef USE_MAP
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
#endif`,yf=`#if defined( USE_POINTS_UV )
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
#endif`,Ef=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,bf=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Tf=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Af=`#if defined( USE_MORPHCOLORS )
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
#endif`,wf=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Rf=`#ifdef USE_MORPHTARGETS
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
#endif`,Cf=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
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
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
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
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Uf=`#ifdef USE_NORMALMAP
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
#endif`,Gf=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,kf=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Hf=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Vf=`vec4 mvPosition = vec4( transformed, 1.0 );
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
#endif`,Kf=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Zf=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,$f=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Jf=`float getShadowMask() {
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
}`,Qf=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,jf=`#ifdef USE_SKINNING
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
#endif`,ep=`#ifdef USE_SKINNING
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
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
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
#endif`,dp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const hp=`varying vec2 vUv;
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
}`,mp=`uniform float backgroundBlurriness;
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
}`,gp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,_p=`uniform samplerCube tCube;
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
}`,vp=`#if DEPTH_PACKING == 3200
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
}`,Sp=`#define DISTANCE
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
}`,yp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Ep=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,bp=`uniform float scale;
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
}`,Tp=`uniform vec3 diffuse;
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
}`,wp=`uniform vec3 diffuse;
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
}`,Cp=`#define LAMBERT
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
}`,Dp=`#define NORMAL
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
}`,Up=`#define PHONG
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
}`,zp=`#define TOON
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
}`,Gp=`uniform float size;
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
}`,kp=`uniform vec3 diffuse;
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
}`,Vp=`uniform vec3 color;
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
}`,Wp=`uniform float rotation;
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
}`,Kt={alphahash_fragment:hh,alphahash_pars_fragment:fh,alphamap_fragment:ph,alphamap_pars_fragment:mh,alphatest_fragment:gh,alphatest_pars_fragment:_h,aomap_fragment:xh,aomap_pars_fragment:vh,batching_pars_vertex:Mh,batching_vertex:Sh,begin_vertex:yh,beginnormal_vertex:Eh,bsdfs:bh,iridescence_fragment:Th,bumpmap_pars_fragment:Ah,clipping_planes_fragment:wh,clipping_planes_pars_fragment:Rh,clipping_planes_pars_vertex:Ch,clipping_planes_vertex:Ph,color_fragment:Lh,color_pars_fragment:Ih,color_pars_vertex:Dh,color_vertex:Nh,common:Uh,defaultnormal_vertex:Fh,displacementmap_pars_vertex:Oh,displacementmap_vertex:Bh,emissivemap_fragment:zh,emissivemap_pars_fragment:Gh,colorspace_fragment:kh,colorspace_pars_fragment:Hh,envmap_fragment:Vh,envmap_common_pars_fragment:Wh,envmap_pars_fragment:Xh,envmap_pars_vertex:qh,envmap_physical_pars_fragment:sf,envmap_vertex:Yh,fog_vertex:Kh,fog_pars_vertex:Zh,fog_fragment:$h,fog_pars_fragment:Jh,gradientmap_pars_fragment:Qh,lightmap_pars_fragment:jh,lights_lambert_fragment:tf,lights_lambert_pars_fragment:ef,lights_pars_begin:nf,lights_toon_fragment:rf,lights_toon_pars_fragment:af,lights_phong_fragment:of,lights_phong_pars_fragment:lf,lights_physical_fragment:cf,lights_physical_pars_fragment:uf,lights_fragment_begin:df,lights_fragment_maps:hf,lights_fragment_end:ff,lightprobes_pars_fragment:pf,logdepthbuf_fragment:mf,logdepthbuf_pars_fragment:gf,logdepthbuf_pars_vertex:_f,logdepthbuf_vertex:xf,map_fragment:vf,map_pars_fragment:Mf,map_particle_fragment:Sf,map_particle_pars_fragment:yf,metalnessmap_fragment:Ef,metalnessmap_pars_fragment:bf,morphinstance_vertex:Tf,morphcolor_vertex:Af,morphnormal_vertex:wf,morphtarget_pars_vertex:Rf,morphtarget_vertex:Cf,normal_fragment_begin:Pf,normal_fragment_maps:Lf,normal_pars_fragment:If,normal_pars_vertex:Df,normal_vertex:Nf,normalmap_pars_fragment:Uf,clearcoat_normal_fragment_begin:Ff,clearcoat_normal_fragment_maps:Of,clearcoat_pars_fragment:Bf,iridescence_pars_fragment:zf,opaque_fragment:Gf,packing:kf,premultiplied_alpha_fragment:Hf,project_vertex:Vf,dithering_fragment:Wf,dithering_pars_fragment:Xf,roughnessmap_fragment:qf,roughnessmap_pars_fragment:Yf,shadowmap_pars_fragment:Kf,shadowmap_pars_vertex:Zf,shadowmap_vertex:$f,shadowmask_pars_fragment:Jf,skinbase_vertex:Qf,skinning_pars_vertex:jf,skinning_vertex:tp,skinnormal_vertex:ep,specularmap_fragment:np,specularmap_pars_fragment:ip,tonemapping_fragment:sp,tonemapping_pars_fragment:rp,transmission_fragment:ap,transmission_pars_fragment:op,uv_pars_fragment:lp,uv_pars_vertex:cp,uv_vertex:up,worldpos_vertex:dp,background_vert:hp,background_frag:fp,backgroundCube_vert:pp,backgroundCube_frag:mp,cube_vert:gp,cube_frag:_p,depth_vert:xp,depth_frag:vp,distance_vert:Mp,distance_frag:Sp,equirect_vert:yp,equirect_frag:Ep,linedashed_vert:bp,linedashed_frag:Tp,meshbasic_vert:Ap,meshbasic_frag:wp,meshlambert_vert:Rp,meshlambert_frag:Cp,meshmatcap_vert:Pp,meshmatcap_frag:Lp,meshnormal_vert:Ip,meshnormal_frag:Dp,meshphong_vert:Np,meshphong_frag:Up,meshphysical_vert:Fp,meshphysical_frag:Op,meshtoon_vert:Bp,meshtoon_frag:zp,points_vert:Gp,points_frag:kp,shadow_vert:Hp,shadow_frag:Vp,sprite_vert:Wp,sprite_frag:Xp},St={common:{diffuse:{value:new Qt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Vt},alphaMap:{value:null},alphaMapTransform:{value:new Vt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Vt}},envmap:{envMap:{value:null},envMapRotation:{value:new Vt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Vt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Vt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Vt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Vt},normalScale:{value:new qt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Vt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Vt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Vt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Vt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Qt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Qt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Vt},alphaTest:{value:0},uvTransform:{value:new Vt}},sprite:{diffuse:{value:new Qt(16777215)},opacity:{value:1},center:{value:new qt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Vt},alphaMap:{value:null},alphaMapTransform:{value:new Vt},alphaTest:{value:0}}},Cn={basic:{uniforms:je([St.common,St.specularmap,St.envmap,St.aomap,St.lightmap,St.fog]),vertexShader:Kt.meshbasic_vert,fragmentShader:Kt.meshbasic_frag},lambert:{uniforms:je([St.common,St.specularmap,St.envmap,St.aomap,St.lightmap,St.emissivemap,St.bumpmap,St.normalmap,St.displacementmap,St.fog,St.lights,{emissive:{value:new Qt(0)},envMapIntensity:{value:1}}]),vertexShader:Kt.meshlambert_vert,fragmentShader:Kt.meshlambert_frag},phong:{uniforms:je([St.common,St.specularmap,St.envmap,St.aomap,St.lightmap,St.emissivemap,St.bumpmap,St.normalmap,St.displacementmap,St.fog,St.lights,{emissive:{value:new Qt(0)},specular:{value:new Qt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Kt.meshphong_vert,fragmentShader:Kt.meshphong_frag},standard:{uniforms:je([St.common,St.envmap,St.aomap,St.lightmap,St.emissivemap,St.bumpmap,St.normalmap,St.displacementmap,St.roughnessmap,St.metalnessmap,St.fog,St.lights,{emissive:{value:new Qt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Kt.meshphysical_vert,fragmentShader:Kt.meshphysical_frag},toon:{uniforms:je([St.common,St.aomap,St.lightmap,St.emissivemap,St.bumpmap,St.normalmap,St.displacementmap,St.gradientmap,St.fog,St.lights,{emissive:{value:new Qt(0)}}]),vertexShader:Kt.meshtoon_vert,fragmentShader:Kt.meshtoon_frag},matcap:{uniforms:je([St.common,St.bumpmap,St.normalmap,St.displacementmap,St.fog,{matcap:{value:null}}]),vertexShader:Kt.meshmatcap_vert,fragmentShader:Kt.meshmatcap_frag},points:{uniforms:je([St.points,St.fog]),vertexShader:Kt.points_vert,fragmentShader:Kt.points_frag},dashed:{uniforms:je([St.common,St.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Kt.linedashed_vert,fragmentShader:Kt.linedashed_frag},depth:{uniforms:je([St.common,St.displacementmap]),vertexShader:Kt.depth_vert,fragmentShader:Kt.depth_frag},normal:{uniforms:je([St.common,St.bumpmap,St.normalmap,St.displacementmap,{opacity:{value:1}}]),vertexShader:Kt.meshnormal_vert,fragmentShader:Kt.meshnormal_frag},sprite:{uniforms:je([St.sprite,St.fog]),vertexShader:Kt.sprite_vert,fragmentShader:Kt.sprite_frag},background:{uniforms:{uvTransform:{value:new Vt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Kt.background_vert,fragmentShader:Kt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Vt}},vertexShader:Kt.backgroundCube_vert,fragmentShader:Kt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Kt.cube_vert,fragmentShader:Kt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Kt.equirect_vert,fragmentShader:Kt.equirect_frag},distance:{uniforms:je([St.common,St.displacementmap,{referencePosition:{value:new W},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Kt.distance_vert,fragmentShader:Kt.distance_frag},shadow:{uniforms:je([St.lights,St.fog,{color:{value:new Qt(0)},opacity:{value:1}}]),vertexShader:Kt.shadow_vert,fragmentShader:Kt.shadow_frag}};Cn.physical={uniforms:je([Cn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Vt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Vt},clearcoatNormalScale:{value:new qt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Vt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Vt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Vt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Vt},sheen:{value:0},sheenColor:{value:new Qt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Vt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Vt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Vt},transmissionSamplerSize:{value:new qt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Vt},attenuationDistance:{value:0},attenuationColor:{value:new Qt(0)},specularColor:{value:new Qt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Vt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Vt},anisotropyVector:{value:new qt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Vt}}]),vertexShader:Kt.meshphysical_vert,fragmentShader:Kt.meshphysical_frag};const xr={r:0,b:0,g:0},qp=new xe,Yc=new Vt;Yc.set(-1,0,0,0,1,0,0,0,1);function Yp(n,t,e,i,s,r){const a=new Qt(0);let o=s===!0?0:1,l,c,d=null,f=0,h=null;function p(E){let P=E.isScene===!0?E.background:null;if(P&&P.isTexture){const T=E.backgroundBlurriness>0;P=t.get(P,T)}return P}function _(E){let P=!1;const T=p(E);T===null?g(a,o):T&&T.isColor&&(g(T,1),P=!0);const R=n.xr.getEnvironmentBlendMode();R==="additive"?e.buffers.color.setClear(0,0,0,1,r):R==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(n.autoClear||P)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function x(E,P){const T=p(P);T&&T.isCubeTexture?(c===void 0&&(c=new Et(new ui(1,1,1),new Ti({name:"BackgroundCubeMaterial",uniforms:ts(Cn.backgroundCube.uniforms),vertexShader:Cn.backgroundCube.vertexShader,fragmentShader:Cn.backgroundCube.fragmentShader,side:an,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(R,w,u){this.matrixWorld.copyPosition(u.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=T,c.material.uniforms.backgroundBlurriness.value=P.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=P.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(qp.makeRotationFromEuler(P.backgroundRotation)).transpose(),T.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Yc),c.material.toneMapped=ee.getTransfer(T.colorSpace)!==ue,(d!==T||f!==T.version||h!==n.toneMapping)&&(c.material.needsUpdate=!0,d=T,f=T.version,h=n.toneMapping),c.layers.enableAll(),E.unshift(c,c.geometry,c.material,0,0,null)):T&&T.isTexture&&(l===void 0&&(l=new Et(new Re(2,2),new Ti({name:"BackgroundMaterial",uniforms:ts(Cn.background.uniforms),vertexShader:Cn.background.vertexShader,fragmentShader:Cn.background.fragmentShader,side:Ei,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=T,l.material.uniforms.backgroundIntensity.value=P.backgroundIntensity,l.material.toneMapped=ee.getTransfer(T.colorSpace)!==ue,T.matrixAutoUpdate===!0&&T.updateMatrix(),l.material.uniforms.uvTransform.value.copy(T.matrix),(d!==T||f!==T.version||h!==n.toneMapping)&&(l.material.needsUpdate=!0,d=T,f=T.version,h=n.toneMapping),l.layers.enableAll(),E.unshift(l,l.geometry,l.material,0,0,null))}function g(E,P){E.getRGB(xr,kc(n)),e.buffers.color.setClear(xr.r,xr.g,xr.b,P,r)}function m(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(E,P=1){a.set(E),o=P,g(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(E){o=E,g(a,o)},render:_,addToRenderList:x,dispose:m}}function Kp(n,t){const e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=h(null);let r=s,a=!1;function o(B,V,q,D,Y){let J=!1;const F=f(B,D,q,V);r!==F&&(r=F,c(r.object)),J=p(B,D,q,Y),J&&_(B,D,q,Y),Y!==null&&t.update(Y,n.ELEMENT_ARRAY_BUFFER),(J||a)&&(a=!1,T(B,V,q,D),Y!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(Y).buffer))}function l(){return n.createVertexArray()}function c(B){return n.bindVertexArray(B)}function d(B){return n.deleteVertexArray(B)}function f(B,V,q,D){const Y=D.wireframe===!0;let J=i[V.id];J===void 0&&(J={},i[V.id]=J);const F=B.isInstancedMesh===!0?B.id:0;let H=J[F];H===void 0&&(H={},J[F]=H);let k=H[q.id];k===void 0&&(k={},H[q.id]=k);let tt=k[Y];return tt===void 0&&(tt=h(l()),k[Y]=tt),tt}function h(B){const V=[],q=[],D=[];for(let Y=0;Y<e;Y++)V[Y]=0,q[Y]=0,D[Y]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:V,enabledAttributes:q,attributeDivisors:D,object:B,attributes:{},index:null}}function p(B,V,q,D){const Y=r.attributes,J=V.attributes;let F=0;const H=q.getAttributes();for(const k in H)if(H[k].location>=0){const rt=Y[k];let bt=J[k];if(bt===void 0&&(k==="instanceMatrix"&&B.instanceMatrix&&(bt=B.instanceMatrix),k==="instanceColor"&&B.instanceColor&&(bt=B.instanceColor)),rt===void 0||rt.attribute!==bt||bt&&rt.data!==bt.data)return!0;F++}return r.attributesNum!==F||r.index!==D}function _(B,V,q,D){const Y={},J=V.attributes;let F=0;const H=q.getAttributes();for(const k in H)if(H[k].location>=0){let rt=J[k];rt===void 0&&(k==="instanceMatrix"&&B.instanceMatrix&&(rt=B.instanceMatrix),k==="instanceColor"&&B.instanceColor&&(rt=B.instanceColor));const bt={};bt.attribute=rt,rt&&rt.data&&(bt.data=rt.data),Y[k]=bt,F++}r.attributes=Y,r.attributesNum=F,r.index=D}function x(){const B=r.newAttributes;for(let V=0,q=B.length;V<q;V++)B[V]=0}function g(B){m(B,0)}function m(B,V){const q=r.newAttributes,D=r.enabledAttributes,Y=r.attributeDivisors;q[B]=1,D[B]===0&&(n.enableVertexAttribArray(B),D[B]=1),Y[B]!==V&&(n.vertexAttribDivisor(B,V),Y[B]=V)}function E(){const B=r.newAttributes,V=r.enabledAttributes;for(let q=0,D=V.length;q<D;q++)V[q]!==B[q]&&(n.disableVertexAttribArray(q),V[q]=0)}function P(B,V,q,D,Y,J,F){F===!0?n.vertexAttribIPointer(B,V,q,Y,J):n.vertexAttribPointer(B,V,q,D,Y,J)}function T(B,V,q,D){x();const Y=D.attributes,J=q.getAttributes(),F=V.defaultAttributeValues;for(const H in J){const k=J[H];if(k.location>=0){let tt=Y[H];if(tt===void 0&&(H==="instanceMatrix"&&B.instanceMatrix&&(tt=B.instanceMatrix),H==="instanceColor"&&B.instanceColor&&(tt=B.instanceColor)),tt!==void 0){const rt=tt.normalized,bt=tt.itemSize,At=t.get(tt);if(At===void 0)continue;const j=At.buffer,mt=At.type,Tt=At.bytesPerElement,Dt=mt===n.INT||mt===n.UNSIGNED_INT||tt.gpuType===Ao;if(tt.isInterleavedBufferAttribute){const Mt=tt.data,zt=Mt.isInterleavedBuffer===!0?Mt.stride:Mt.itemSize,Se=tt.offset;if(Mt.isInstancedInterleavedBuffer||Mt.isInstancedBufferAttribute){for(let Nt=0;Nt<k.locationSize;Nt++)m(k.location+Nt,Mt.meshPerAttribute);B.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=Mt.meshPerAttribute*Mt.count)}else for(let Nt=0;Nt<k.locationSize;Nt++)g(k.location+Nt);n.bindBuffer(n.ARRAY_BUFFER,j);for(let Nt=0;Nt<k.locationSize;Nt++)P(k.location+Nt,bt/k.locationSize,mt,rt,zt*Tt,(Se+bt/k.locationSize*Nt)*Tt,Dt)}else{if(tt.isInstancedBufferAttribute){for(let Mt=0;Mt<k.locationSize;Mt++)m(k.location+Mt,tt.meshPerAttribute);B.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=tt.meshPerAttribute*tt.count)}else for(let Mt=0;Mt<k.locationSize;Mt++)g(k.location+Mt);n.bindBuffer(n.ARRAY_BUFFER,j);for(let Mt=0;Mt<k.locationSize;Mt++)P(k.location+Mt,bt/k.locationSize,mt,rt,bt*Tt,bt/k.locationSize*Mt*Tt,Dt)}}else if(F!==void 0){const rt=F[H];if(rt!==void 0)switch(rt.length){case 2:n.vertexAttrib2fv(k.location,rt);break;case 3:n.vertexAttrib3fv(k.location,rt);break;case 4:n.vertexAttrib4fv(k.location,rt);break;default:n.vertexAttrib1fv(k.location,rt)}}}}E()}function R(){z();for(const B in i){const V=i[B];for(const q in V){const D=V[q];for(const Y in D){const J=D[Y];for(const F in J)d(J[F].object),delete J[F];delete D[Y]}}delete i[B]}}function w(B){if(i[B.id]===void 0)return;const V=i[B.id];for(const q in V){const D=V[q];for(const Y in D){const J=D[Y];for(const F in J)d(J[F].object),delete J[F];delete D[Y]}}delete i[B.id]}function u(B){for(const V in i){const q=i[V];for(const D in q){const Y=q[D];if(Y[B.id]===void 0)continue;const J=Y[B.id];for(const F in J)d(J[F].object),delete J[F];delete Y[B.id]}}}function y(B){for(const V in i){const q=i[V],D=B.isInstancedMesh===!0?B.id:0,Y=q[D];if(Y!==void 0){for(const J in Y){const F=Y[J];for(const H in F)d(F[H].object),delete F[H];delete Y[J]}delete q[D],Object.keys(q).length===0&&delete i[V]}}}function z(){N(),a=!0,r!==s&&(r=s,c(r.object))}function N(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:z,resetDefaultState:N,dispose:R,releaseStatesOfGeometry:w,releaseStatesOfObject:y,releaseStatesOfProgram:u,initAttributes:x,enableAttribute:g,disableUnusedAttributes:E}}function Zp(n,t,e){let i;function s(l){i=l}function r(l,c){n.drawArrays(i,l,c),e.update(c,i,1)}function a(l,c,d){d!==0&&(n.drawArraysInstanced(i,l,c,d),e.update(c,i,d))}function o(l,c,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,d);let h=0;for(let p=0;p<d;p++)h+=c[p];e.update(h,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function $p(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const u=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(u.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(u){return!(u!==Ln&&i.convert(u)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(u){const y=u===Un&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(u!==fn&&u!==Pn&&!y&&i.convert(u)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(u){if(u==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";u="mediump"}return u==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const d=l(c);d!==c&&(kt("WebGLRenderer:",c,"not supported, using",d,"instead."),c=d);const f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),h=e.logarithmicDepthBuffer===!0&&f===!1;e.reversedDepthBuffer===!0&&f===!1&&kt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&f===!0&&kt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const p=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),m=n.getParameter(n.MAX_VERTEX_ATTRIBS),E=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),P=n.getParameter(n.MAX_VARYING_VECTORS),T=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),R=n.getParameter(n.MAX_SAMPLES),w=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:f,maxTextures:p,maxVertexTextures:_,maxTextureSize:x,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:E,maxVaryings:P,maxFragmentUniforms:T,maxSamples:R,samples:w}}function Jp(n){const t=this;let e=null,i=0,s=!1,r=!1;const a=new ii,o=new Vt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,h){const p=f.length!==0||h||i!==0||s;return s=h,i=f.length,p},this.beginShadows=function(){r=!0,d(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,h){e=d(f,h,0)},this.setState=function(f,h,p){const _=f.clippingPlanes,x=f.clipIntersection,g=f.clipShadows,m=n.get(f);if(!s||_===null||_.length===0||r&&!g)r?d(null):c();else{const E=r?0:i,P=E*4;let T=m.clippingState||null;l.value=T,T=d(_,h,P,p);for(let R=0;R!==P;++R)T[R]=e[R];m.clippingState=T,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=E}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function d(f,h,p,_){const x=f!==null?f.length:0;let g=null;if(x!==0){if(g=l.value,_!==!0||g===null){const m=p+x*4,E=h.matrixWorldInverse;o.getNormalMatrix(E),(g===null||g.length<m)&&(g=new Float32Array(m));for(let P=0,T=p;P!==x;++P,T+=4)a.copy(f[P]).applyMatrix4(E,o),a.normal.toArray(g,T),g[T+3]=a.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,g}}class Go extends In{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new Bc(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ui(5,5,5),r=new Ti({name:"CubemapFromEquirect",uniforms:ts(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:an,blending:Ki});r.uniforms.tEquirect.value=e;const a=new Et(s,r),o=e.minFilter;return e.minFilter===ri&&(e.minFilter=rn),new _o(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){const r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,s);t.setRenderTarget(r)}}const Pl=256,Qp=3,jp=20,Kc=256,Zc=16,tm=3,em=new W,nm=new Qt;class Or{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new _o(1,10,null),this._boxMesh=new Et(new ui(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,s=100,r={}){const{size:a=256,position:o=em}=r,l=this._renderer;this._setSize(a);const c=this._allocateTarget(),d=this._getSourceTarget(!0);e>0&&(d.texture.mipmapsAutoUpdate=!1);const f=l.autoClear,h=l.autoClearColor,p=l.autoClearDepth,_=l.autoClearStencil,x=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(t.background=l.getClearColor(nm));const g=new _o(i,s,d);return g.position.copy(o),g.update(l,t),l.autoClear=f,l.autoClearColor=h,l.autoClearDepth=p,l.autoClearStencil=_,t.background=x,e>0&&(d.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Dl(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Il(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Pl,Cc(t))}_fromTexture(t,e){t.mapping===$i||t.mapping===ws?this._setSize(t.image.length===0?Pl:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);const i=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(i),i}_allocateTarget(){const t=this._cubeSize,e=Ll(t,!1,!1),i=Math.log2(t)-Qp;for(let s=0;s<=i;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){const e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Ll(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,i){const s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=t,r.activeMipmapLevel=e;const a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===$i||t.mapping===ws?(this._cubemapMaterial===null&&(this._cubemapMaterial=Dl()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Il()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=im(),this._integrationMaterial=sm());const e=this._cubeSize,i=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;const r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Zc);for(let a=0;a<=i;a++){const o=Or.lodToRoughness(a,i);if(a>i-tm)r.roughness.value=o,this._renderCube(t,a,this._integrationMaterial);else{const l=o>0?Math.log2(e)+.5*Math.log2(6/(Kc*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._renderCube(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=rm());const i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(t,0,i),s.envMap.value=t.texture,this._renderCube(r,0,i)}}function Ll(n,t,e){return new Go(n,{minFilter:ri,generateMipmaps:t,type:Un,colorSpace:Lr,depthBuffer:e})}function Os(n,t,e){return new Ti({name:n,uniforms:t,vertexShader:Kt.cube_vert,fragmentShader:e,side:an,blending:Ki,depthTest:!1,depthWrite:!1})}function im(){return Os("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Kc}u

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
	`)}function sm(){return Os("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Zc}},`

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
	`)}function rm(){return Os("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${jp}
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
	`)}function Il(){return Os("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Dl(){return Os("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function am(n){let t=new WeakMap,e=new WeakMap,i=null;function s(h,p=!1){return h==null?null:p?a(h):r(h)}function r(h){if(h&&h.isTexture){const p=h.mapping;if(p===Qr||p===jr)if(t.has(h)){const _=t.get(h).texture;return o(_,h.mapping)}else{const _=h.image;if(_&&_.height>0){const x=new Go(_.height);return x.fromEquirectangularTexture(n,h),t.set(h,x),h.addEventListener("dispose",c),o(x.texture,h.mapping)}else return null}}return h}function a(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){const p=h.mapping,_=p===Qr||p===jr,x=p===$i||p===ws;if(_||x){let g=e.get(h);const m=g!==void 0?g.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==m)return i===null&&(i=new Or(n)),g=_?i.fromEquirectangular(h,g):i.fromCubemap(h,g),g.texture.pmremVersion=h.pmremVersion,e.set(h,g),g.texture;if(g!==void 0)return g.texture;{const E=h.image;return _&&E&&E.height>0||x&&E&&l(E)?(i===null&&(i=new Or(n)),g=_?i.fromEquirectangular(h):i.fromCubemap(h),g.texture.pmremVersion=h.pmremVersion,e.set(h,g),h.addEventListener("dispose",d),g.texture):null}}}return h}function o(h,p){return p===Qr?h.mapping=$i:p===jr&&(h.mapping=ws),h}function l(h){let p=0;const _=6;for(let x=0;x<_;x++)h[x]!==void 0&&p++;return p===_}function c(h){const p=h.target;p.removeEventListener("dispose",c);const _=t.get(p);_!==void 0&&(t.delete(p),_.dispose())}function d(h){const p=h.target;p.removeEventListener("dispose",d);const _=e.get(p);_!==void 0&&(e.delete(p),_.dispose())}function f(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:f}}function om(n){const t={};function e(i){if(t[i]!==void 0)return t[i];const s=n.getExtension(i);return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){const s=e(i);return s===null&&Tr("WebGLRenderer: "+i+" extension not supported."),s}}}function lm(n,t,e,i){const s={},r=new WeakMap,a=new FinalizationRegistry(_=>delete s[_]);function o(_){l(_.target)}function l(_){_.index!==null&&t.remove(_.index);for(const g in _.attributes)t.remove(_.attributes[g]);_.removeEventListener("dispose",o),delete s[_.id],a.unregister(_);const x=r.get(_);x&&(t.remove(x),r.delete(_)),i.releaseStatesOfGeometry(_),_.isInstancedBufferGeometry===!0&&delete _._maxInstanceCount,e.memory.geometries--}function c(_,x){return s[x.id]!==void 0||(x.addEventListener("dispose",o),s[x.id]=new WeakRef(x),a.register(x,x.id,x),e.memory.geometries++),x}function d(_){const x=_.attributes;for(const g in x)t.update(x[g],n.ARRAY_BUFFER)}function f(_){const x=_.index,g=_.attributes.position;let m=0;if(g===void 0)return;const E=x!==null?x.array.length:g.array.length/3-1,P=g.count>=65535?Nc:Dc,T=new P(Math.ceil(E/3)*6,1),R=T.array;if(x!==null){const u=x.array;m=x.version;for(let y=0,z=0;y<E;y+=3){const N=u[y+0],B=u[y+1],V=u[y+2];R[z++]=N,R[z++]=B,R[z++]=B,R[z++]=V,R[z++]=V,R[z++]=N}}else{m=g.version;for(let u=0,y=0;u<E;u+=3){const z=u+0,N=u+1,B=u+2;R[y++]=z,R[y++]=N,R[y++]=N,R[y++]=B,R[y++]=B,R[y++]=z}}T.version=m;const w=r.get(_);w&&t.remove(w),r.set(_,T)}function h(_){const x=r.get(_);if(x){const g=_.index;g!==null&&x.version<g.version&&f(_)}else f(_);return r.get(_)}function p(){for(const _ in s){const x=s[_].deref();x!==void 0&&l(x)}}return{get:c,update:d,getWireframeAttribute:h,dispose:p}}function cm(n,t,e){let i;function s(f){i=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function l(f,h){n.drawElements(i,h,r,f*a),e.update(h,i,1)}function c(f,h,p){p!==0&&(n.drawElementsInstanced(i,h,r,f*a,p),e.update(h,i,p))}function d(f,h,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,h,0,r,f,0,p);let x=0;for(let g=0;g<p;g++)x+=h[g];e.update(x,i,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=d}function um(n){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(e.calls++,a){case n.TRIANGLES:e.triangles+=o*(r/3);break;case n.LINES:e.lines+=o*(r/2);break;case n.LINE_STRIP:e.lines+=o*(r-1);break;case n.LINE_LOOP:e.lines+=o*r;break;case n.POINTS:e.points+=o*r;break;default:ae("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function dm(n,t,e){const i=new WeakMap,s=new be;function r(a,o,l){const c=a.morphTargetInfluences,d=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=d!==void 0?d.length:0;let h=i.get(o);if(h===void 0||h.count!==f){let N=function(){y.dispose(),i.delete(o),o.removeEventListener("dispose",N)};var p=N;h!==void 0&&h.texture.dispose();const _=o.morphAttributes.position!==void 0,x=o.morphAttributes.normal!==void 0,g=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],E=o.morphAttributes.normal||[],P=o.morphAttributes.color||[];let T=0;_===!0&&(T=1),x===!0&&(T=2),g===!0&&(T=3);let R=o.attributes.position.count*T,w=1;R>t.maxTextureSize&&(w=Math.ceil(R/t.maxTextureSize),R=t.maxTextureSize);const u=new Float32Array(R*w*4*f),y=new Pc(u,R,w,f);y.type=Pn,y.needsUpdate=!0;const z=T*4;for(let B=0;B<f;B++){const V=m[B],q=E[B],D=P[B],Y=R*w*4*B;for(let J=0;J<V.count;J++){const F=J*z;_===!0&&(s.fromBufferAttribute(V,J),u[Y+F+0]=s.x,u[Y+F+1]=s.y,u[Y+F+2]=s.z,u[Y+F+3]=0),x===!0&&(s.fromBufferAttribute(q,J),u[Y+F+4]=s.x,u[Y+F+5]=s.y,u[Y+F+6]=s.z,u[Y+F+7]=0),g===!0&&(s.fromBufferAttribute(D,J),u[Y+F+8]=s.x,u[Y+F+9]=s.y,u[Y+F+10]=s.z,u[Y+F+11]=D.itemSize===4?s.w:1)}}h={count:f,texture:y,size:new qt(R,w)},i.set(o,h),o.addEventListener("dispose",N)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,e);else{let _=0;for(let g=0;g<c.length;g++)_+=c[g];const x=o.morphTargetsRelative?1:1-_;l.getUniforms().setValue(n,"morphTargetBaseInfluence",x),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",h.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",h.size)}return{update:r}}function hm(n,t,e,i,s){let r=new WeakMap;function a(c){const d=s.render.frame,f=c.geometry,h=t.get(c,f);if(r.get(h)!==d&&(t.update(h),r.set(h,d)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==d&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,d))),c.isSkinnedMesh){const p=c.skeleton;r.get(p)!==d&&(p.update(),r.set(p,d))}return h}function o(){r=new WeakMap}function l(c){const d=c.target;d.removeEventListener("dispose",l),i.releaseStatesOfObject(d),e.remove(d.instanceMatrix),d.instanceColor!==null&&e.remove(d.instanceColor)}return{update:a,dispose:o}}const fm={[uc]:"LINEAR_TONE_MAPPING",[dc]:"REINHARD_TONE_MAPPING",[hc]:"CINEON_TONE_MAPPING",[To]:"ACES_FILMIC_TONE_MAPPING",[pc]:"AGX_TONE_MAPPING",[mc]:"NEUTRAL_TONE_MAPPING",[fc]:"CUSTOM_TONE_MAPPING"};function pm(n,t,e,i,s,r){const a=new In(t,e,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let o=null,l=null,c=null;const d=new en;d.setAttribute("position",new Pe([-1,3,0,-1,-1,0,3,-1,0],3)),d.setAttribute("uv",new Pe([0,2,0,0,2,0],2));const f=new th({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),h=new Et(d,f),p=new Xc(-1,1,1,-1,0,1);let _=null,x=null,g=!1,m,E=null,P=[],T=!1;this.setSize=function(R,w){a.setSize(R,w),o!==null&&o.setSize(R,w),l!==null&&l.setSize(R,w);for(let u=0;u<P.length;u++){const y=P[u];y.setSize&&y.setSize(R,w)}},this.setEffects=function(R){P=R,T=P.length>0&&P[0].isRenderPass===!0;const w=a.width,u=a.height;P.length>0&&o===null&&(o=new In(w,u,{type:Un,depthBuffer:!1,stencilBuffer:!1}),l=new In(w,u,{type:Un,depthBuffer:!1,stencilBuffer:!1}));const y=s===!0&&P.some(z=>z.needsDepthTexture===!0);y!==(a.depthTexture!==null)&&(y===!0&&c===null&&(c=new ji(w,u),r===!0&&(c.format=ai,c.type=Ji)),a.dispose(),a.depthTexture=y?c:null,a.resolveDepthBuffer=y,a.storeMultisampledDepthBuffer=y);for(let z=0;z<P.length;z++){const N=P[z];N.setSize&&N.setSize(w,u),y&&N.needsDepthTexture===!0&&N.setDepthTexture&&N.setDepthTexture(c)}},this.begin=function(R,w){if(g||R.toneMapping===qn&&P.length===0)return!1;if(E=w,w!==null){const u=w.width,y=w.height;(a.width!==u||a.height!==y)&&this.setSize(u,y)}return T===!1&&R.setRenderTarget(a),m=R.toneMapping,R.toneMapping=qn,!0},this.hasRenderPass=function(){return T},this.end=function(R,w){R.toneMapping=m,g=!0;let u=a,y=o;for(let z=0;z<P.length;z++){const N=P[z];N.enabled!==!1&&(N.render(R,y,u,w),N.needsSwap!==!1&&(u=y,y=y===o?l:o))}if(_!==R.outputColorSpace||x!==R.toneMapping){_=R.outputColorSpace,x=R.toneMapping,f.defines={},ee.getTransfer(_)===ue&&(f.defines.SRGB_TRANSFER="");const z=fm[x];z&&(f.defines[z]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=u.texture,R.setRenderTarget(E),R.render(h,p),E=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),d.dispose(),f.dispose()}}const $c=new Ze,Jc=new ji(1,1),Qc=new zc(1),jc=new Pc,tu=new Pd,eu=new Bc,Nl=[],Ul=[],Fl=new Float32Array(16),Ol=new Float32Array(9),Bl=new Float32Array(4);function ss(n,t,e){const i=n[0];if(i<=0||i>0)return n;const s=t*e;let r=Nl[s];if(r===void 0&&(r=new Float32Array(s),Nl[s]=r),t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,n[a].toArray(r,o)}return r}function Ue(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function Fe(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function Wr(n,t){let e=Ul[t];e===void 0&&(e=new Int32Array(t),Ul[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function mm(n,t){const e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function gm(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ue(e,t))return;n.uniform2fv(this.addr,t),Fe(e,t)}}function _m(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ue(e,t))return;n.uniform3fv(this.addr,t),Fe(e,t)}}function xm(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ue(e,t))return;n.uniform4fv(this.addr,t),Fe(e,t)}}function vm(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(Ue(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),Fe(e,t)}else{if(Ue(e,i))return;Bl.set(i),n.uniformMatrix2fv(this.addr,!1,Bl),Fe(e,i)}}function Mm(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(Ue(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),Fe(e,t)}else{if(Ue(e,i))return;Ol.set(i),n.uniformMatrix3fv(this.addr,!1,Ol),Fe(e,i)}}function Sm(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(Ue(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),Fe(e,t)}else{if(Ue(e,i))return;Fl.set(i),n.uniformMatrix4fv(this.addr,!1,Fl),Fe(e,i)}}function ym(n,t){const e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function Em(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ue(e,t))return;n.uniform2iv(this.addr,t),Fe(e,t)}}function bm(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ue(e,t))return;n.uniform3iv(this.addr,t),Fe(e,t)}}function Tm(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ue(e,t))return;n.uniform4iv(this.addr,t),Fe(e,t)}}function Am(n,t){const e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function wm(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ue(e,t))return;n.uniform2uiv(this.addr,t),Fe(e,t)}}function Rm(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ue(e,t))return;n.uniform3uiv(this.addr,t),Fe(e,t)}}function Cm(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ue(e,t))return;n.uniform4uiv(this.addr,t),Fe(e,t)}}function Xr(n){return n.version===0&&(n.compareFunction=Ac,n.needsUpdate=!0),n}function Pm(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=Xr(Jc):r=$c,e.setTexture2D(t||r,s)}function Lm(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||tu,s)}function Im(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=Xr(Qc):r=eu,e.setTextureCube(t||r,s)}function Dm(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||jc,s)}function Nm(n){switch(n){case 5126:return mm;case 35664:return gm;case 35665:return _m;case 35666:return xm;case 35674:return vm;case 35675:return Mm;case 35676:return Sm;case 5124:case 35670:return ym;case 35667:case 35671:return Em;case 35668:case 35672:return bm;case 35669:case 35673:return Tm;case 5125:return Am;case 36294:return wm;case 36295:return Rm;case 36296:return Cm;case 35678:case 36198:case 36298:case 36306:case 35682:return Pm;case 35679:case 36299:case 36307:return Lm;case 35680:case 36300:case 36308:case 36293:return Im;case 36289:case 36303:case 36311:case 36292:return Dm}}function Um(n,t){n.uniform1fv(this.addr,t)}function Fm(n,t){const e=ss(t,this.size,2);n.uniform2fv(this.addr,e)}function Om(n,t){const e=ss(t,this.size,3);n.uniform3fv(this.addr,e)}function Bm(n,t){const e=ss(t,this.size,4);n.uniform4fv(this.addr,e)}function zm(n,t){const e=ss(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function Gm(n,t){const e=ss(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function km(n,t){const e=ss(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function Hm(n,t){n.uniform1iv(this.addr,t)}function Vm(n,t){n.uniform2iv(this.addr,t)}function Wm(n,t){n.uniform3iv(this.addr,t)}function Xm(n,t){n.uniform4iv(this.addr,t)}function qm(n,t){n.uniform1uiv(this.addr,t)}function Ym(n,t){n.uniform2uiv(this.addr,t)}function Km(n,t){n.uniform3uiv(this.addr,t)}function Zm(n,t){n.uniform4uiv(this.addr,t)}function $m(n,t,e){const i=this.cache,s=t.length,r=Wr(e,s);Ue(i,r)||(n.uniform1iv(this.addr,r),Fe(i,r));let a;this.type===n.SAMPLER_2D_SHADOW?a=Xr(Jc):a=$c;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function Jm(n,t,e){const i=this.cache,s=t.length,r=Wr(e,s);Ue(i,r)||(n.uniform1iv(this.addr,r),Fe(i,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||tu,r[a])}function Qm(n,t,e){const i=this.cache,s=t.length,r=Wr(e,s);Ue(i,r)||(n.uniform1iv(this.addr,r),Fe(i,r));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=Xr(Qc):a=eu;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function jm(n,t,e){const i=this.cache,s=t.length,r=Wr(e,s);Ue(i,r)||(n.uniform1iv(this.addr,r),Fe(i,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||jc,r[a])}function t0(n){switch(n){case 5126:return Um;case 35664:return Fm;case 35665:return Om;case 35666:return Bm;case 35674:return zm;case 35675:return Gm;case 35676:return km;case 5124:case 35670:return Hm;case 35667:case 35671:return Vm;case 35668:case 35672:return Wm;case 35669:case 35673:return Xm;case 5125:return qm;case 36294:return Ym;case 36295:return Km;case 36296:return Zm;case 35678:case 36198:case 36298:case 36306:case 35682:return $m;case 35679:case 36299:case 36307:return Jm;case 35680:case 36300:case 36308:case 36293:return Qm;case 36289:case 36303:case 36311:case 36292:return jm}}class e0{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=Nm(e.type)}}class n0{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=t0(e.type)}}class i0{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){const s=this.seq;for(let r=0,a=s.length;r!==a;++r){const o=s[r];o.setValue(t,e[o.id],i)}}}const ba=/(\w+)(\])?(\[|\.)?/g;function zl(n,t){n.seq.push(t),n.map[t.id]=t}function s0(n,t,e){const i=n.name,s=i.length;for(ba.lastIndex=0;;){const r=ba.exec(i),a=ba.lastIndex;let o=r[1];const l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){zl(e,c===void 0?new e0(o,n,t):new n0(o,n,t));break}else{let f=e.map[o];f===void 0&&(f=new i0(o),zl(e,f)),e=f}}}class Ar{constructor(t,e){this.seq=[],this.map={};const i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){const o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);s0(o,l,this)}const s=[],r=[];for(const a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,i,s){const r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){const s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,a=e.length;r!==a;++r){const o=e[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){const i=[];for(let s=0,r=t.length;s!==r;++s){const a=t[s];a.id in e&&i.push(a)}return i}}function Gl(n,t,e){const i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}const r0=37297;let a0=0;function o0(n,t){const e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){const o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}const kl=new Vt;function l0(n){ee._getMatrix(kl,ee.workingColorSpace,n);const t=`mat3( ${kl.elements.map(e=>e.toFixed(4))} )`;switch(ee.getTransfer(n)){case Ir:return[t,"LinearTransferOETF"];case ue:return[t,"sRGBTransferOETF"];default:return kt("WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function Hl(n,t,e){const i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";const a=/ERROR: 0:(\d+)/.exec(r);if(a){const o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+o0(n.getShaderSource(t),o)}else return r}function c0(n,t){const e=l0(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const u0={[uc]:"Linear",[dc]:"Reinhard",[hc]:"Cineon",[To]:"ACESFilmic",[pc]:"AgX",[mc]:"Neutral",[fc]:"Custom"};function d0(n,t){const e=u0[t];return e===void 0?(kt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const vr=new W;function h0(){ee.getLuminanceCoefficients(vr);const n=vr.x.toFixed(4),t=vr.y.toFixed(4),e=vr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function f0(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(gs).join(`
`)}function p0(n){const t=[];for(const e in n){const i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function m0(n,t){const e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){const r=n.getActiveAttrib(t,s),a=r.name;let o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:n.getAttribLocation(t,a),locationSize:o}}return e}function gs(n){return n!==""}function Vl(n,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Wl(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const g0=/^[ \t]*#include +<([\w\d./]+)>/gm;function xo(n){return n.replace(g0,_0)}function _0(n,t){const e=Kt[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return xo(e)}const x0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Xl(n){return n.replace(x0,v0)}function v0(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function ql(n){let t=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?t+=`
#define HIGH_PRECISION`:n.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}const M0={[Mr]:"SHADOWMAP_TYPE_PCF",[ms]:"SHADOWMAP_TYPE_VSM"};function S0(n){return M0[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const y0={[ws]:"ENVMAP_MODE_REFRACTION"};function E0(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":y0[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}const b0={[bo]:"ENVMAP_BLENDING_MULTIPLY",[Zu]:"ENVMAP_BLENDING_MIX",[$u]:"ENVMAP_BLENDING_ADD"};function T0(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":b0[n.combine]||"ENVMAP_BLENDING_NONE"}function A0(n,t,e,i){const s=n.getContext(),r=e.defines;let a=e.vertexShader,o=e.fragmentShader;const l=S0(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",d=E0(e),f=T0(e),h=f0(e),p=p0(r),_=s.createProgram();let x,g,m=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(gs).join(`
`),x.length>0&&(x+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(gs).join(`
`),g.length>0&&(g+=`
`)):(x=[ql(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+d:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(gs).join(`
`),g=[ql(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+d:"",e.envMap?"#define "+f:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==qn?"#define TONE_MAPPING":"",e.toneMapping!==qn?Kt.tonemapping_pars_fragment:"",e.toneMapping!==qn?d0("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Kt.colorspace_pars_fragment,c0("linearToOutputTexel",e.outputColorSpace),h0(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(gs).join(`
`)),a=xo(a),a=Vl(a,e),a=Wl(a,e),o=xo(o),o=Vl(o,e),o=Wl(o,e),a=Xl(a),o=Xl(o),e.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,x=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,g=["#define varying in",e.glslVersion===el?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===el?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);const E=m+x+a,P=m+g+o,T=Gl(s,s.VERTEX_SHADER,E),R=Gl(s,s.FRAGMENT_SHADER,P);s.attachShader(_,T),s.attachShader(_,R),e.index0AttributeName!==void 0?s.bindAttribLocation(_,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function w(N){if(n.debug.checkShaderErrors){const B=s.getProgramInfoLog(_)||"",V=s.getShaderInfoLog(T)||"",q=s.getShaderInfoLog(R)||"",D=B.trim(),Y=V.trim(),J=q.trim();let F=!0,H=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(F=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,_,T,R);else{const k=Hl(s,T,"vertex"),tt=Hl(s,R,"fragment");ae("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+N.name+`
Material Type: `+N.type+`

Program Info Log: `+D+`
`+k+`
`+tt)}else D!==""?kt("WebGLProgram: Program Info Log:",D):(Y===""||J==="")&&(H=!1);H&&(N.diagnostics={runnable:F,programLog:D,vertexShader:{log:Y,prefix:x},fragmentShader:{log:J,prefix:g}})}s.deleteShader(T),s.deleteShader(R),u=new Ar(s,_),y=m0(s,_)}let u;this.getUniforms=function(){return u===void 0&&w(this),u};let y;this.getAttributes=function(){return y===void 0&&w(this),y};let z=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return z===!1&&(z=s.getProgramParameter(_,r0)),z},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=a0++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=T,this.fragmentShader=R,this}let w0=0;class R0{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){const s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){const e=this.shaderCache;let i=e.get(t);return i===void 0&&(i=new C0(t),e.set(t,i)),i}}class C0{constructor(t){this.id=w0++,this.code=t,this.usedTimes=0}}function P0(n){return n===bi||n===Cr||n===Pr}function L0(n,t,e,i,s,r){const a=new Lc,o=new R0,l=new Set,c=[],d=new Map,f=i.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(u){return l.add(u),u===0?"uv":`uv${u}`}function _(u,y,z,N,B,V){const q=N.fog,D=B.geometry,Y=u.isMeshStandardMaterial||u.isMeshLambertMaterial||u.isMeshPhongMaterial?N.environment:null,J=u.isMeshStandardMaterial||u.isMeshLambertMaterial&&!u.envMap||u.isMeshPhongMaterial&&!u.envMap,F=t.get(u.envMap||Y,J),H=h[u.type];let k=i.precision;u.precision!==null&&(k=i.getMaxPrecision(u.precision),k!==u.precision&&kt("WebGLProgram.getParameters:",u.precision,"not supported, using",k,"instead."));const tt=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,rt=tt!==void 0?tt.length:0;let bt=0;D.morphAttributes.position!==void 0&&(bt=1),D.morphAttributes.normal!==void 0&&(bt=2),D.morphAttributes.color!==void 0&&(bt=3);let At,j,mt,Tt;if(H){const vt=Cn[H];At=vt.vertexShader,j=vt.fragmentShader}else{At=u.vertexShader,j=u.fragmentShader;const vt=o.getVertexShaderStage(u),oe=o.getFragmentShaderStage(u);o.update(u,vt,oe),mt=vt.id,Tt=oe.id}const Dt=n.getRenderTarget(),Mt=n.state.buffers.depth.getReversed(),zt=B.isInstancedMesh===!0,Se=B.isBatchedMesh===!0,Nt=!!u.map,re=!!u.matcap,ne=!!F,Zt=ne&&F.isPMREMTexture===!0,Te=!!u.aoMap,Ae=!!u.lightMap,Ge=!!u.bumpMap&&u.wireframe===!1,me=!!u.normalMap,on=!!u.displacementMap,ve=!!u.emissiveMap,De=!!u.metalnessMap,Oe=!!u.roughnessMap,$e=u.anisotropy>0,G=u.clearcoat>0,Me=u.diffuseRoughness>0,de=u.dispersion>0,he=u.retroreflectivity>0,ft=u.iridescence>0,ye=u.sheen>0,Ut=u.transmission>0,Gt=$e&&!!u.anisotropyMap,A=G&&!!u.clearcoatMap,v=G&&!!u.clearcoatNormalMap,X=G&&!!u.clearcoatRoughnessMap,ot=Me&&!!u.diffuseRoughnessMap,st=ft&&!!u.iridescenceMap,dt=ft&&!!u.iridescenceThicknessMap,xt=ye&&!!u.sheenColorMap,nt=ye&&!!u.sheenRoughnessMap,it=!!u.specularMap,gt=!!u.specularColorMap,I=!!u.specularIntensityMap,et=Ut&&!!u.transmissionMap,Q=Ut&&!!u.thicknessMap,ht=!!u.gradientMap,ut=!!u.alphaMap,pt=u.alphaTest>0,Lt=!!u.alphaHash,Wt=!!u.extensions;let lt=qn;u.toneMapped&&(Dt===null||Dt.isXRRenderTarget===!0)&&(lt=n.toneMapping);const Rt=Zt?F.isCompressedCubeTexture?F.image[0].mipmaps:F.mipmaps:null,Xt={shaderID:H,shaderType:u.type,shaderName:u.name,vertexShader:At,fragmentShader:j,defines:u.defines,customVertexShaderID:mt,customFragmentShaderID:Tt,isRawShaderMaterial:u.isRawShaderMaterial===!0,glslVersion:u.glslVersion,precision:k,batching:Se,batchingColor:Se&&B._colorsTexture!==null,instancing:zt,instancingColor:zt&&B.instanceColor!==null,instancingMorph:zt&&B.morphTexture!==null,outputColorSpace:Dt===null?n.outputColorSpace:Dt.isXRRenderTarget===!0?Dt.texture.colorSpace:ee.workingColorSpace,alphaToCoverage:!!u.alphaToCoverage,map:Nt,matcap:re,envMap:ne,envMapMode:ne&&F.mapping,envMapPMREM:Zt,envMapMaxLod:Zt?Rt.length-1:null,envMapSize:Zt?Rt[0].width:null,aoMap:Te,lightMap:Ae,bumpMap:Ge,normalMap:me,displacementMap:on,emissiveMap:ve,normalMapObjectSpace:me&&u.normalMapType===ju,normalMapTangentSpace:me&&u.normalMapType===po,packedNormalMap:me&&u.normalMapType===po&&P0(u.normalMap.format),metalnessMap:De,roughnessMap:Oe,anisotropy:$e,anisotropyMap:Gt,clearcoat:G,clearcoatMap:A,clearcoatNormalMap:v,clearcoatRoughnessMap:X,diffuseRoughness:Me,diffuseRoughnessMap:ot,dispersion:de,retroreflection:he,iridescence:ft,iridescenceMap:st,iridescenceThicknessMap:dt,sheen:ye,sheenColorMap:xt,sheenRoughnessMap:nt,specularMap:it,specularColorMap:gt,specularIntensityMap:I,transmission:Ut,transmissionMap:et,thicknessMap:Q,gradientMap:ht,opaque:u.transparent===!1&&u.blending===xs&&u.alphaToCoverage===!1,alphaMap:ut,alphaTest:pt,alphaHash:Lt,combine:u.combine,mapUv:Nt&&p(u.map.channel),aoMapUv:Te&&p(u.aoMap.channel),lightMapUv:Ae&&p(u.lightMap.channel),bumpMapUv:Ge&&p(u.bumpMap.channel),normalMapUv:me&&p(u.normalMap.channel),displacementMapUv:on&&p(u.displacementMap.channel),emissiveMapUv:ve&&p(u.emissiveMap.channel),metalnessMapUv:De&&p(u.metalnessMap.channel),roughnessMapUv:Oe&&p(u.roughnessMap.channel),anisotropyMapUv:Gt&&p(u.anisotropyMap.channel),clearcoatMapUv:A&&p(u.clearcoatMap.channel),clearcoatNormalMapUv:v&&p(u.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:X&&p(u.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ot&&p(u.diffuseRoughnessMap.channel),iridescenceMapUv:st&&p(u.iridescenceMap.channel),iridescenceThicknessMapUv:dt&&p(u.iridescenceThicknessMap.channel),sheenColorMapUv:xt&&p(u.sheenColorMap.channel),sheenRoughnessMapUv:nt&&p(u.sheenRoughnessMap.channel),specularMapUv:it&&p(u.specularMap.channel),specularColorMapUv:gt&&p(u.specularColorMap.channel),specularIntensityMapUv:I&&p(u.specularIntensityMap.channel),transmissionMapUv:et&&p(u.transmissionMap.channel),thicknessMapUv:Q&&p(u.thicknessMap.channel),alphaMapUv:ut&&p(u.alphaMap.channel),vertexTangents:!!D.attributes.tangent&&(me||$e),vertexNormals:!!D.attributes.normal,vertexColors:u.vertexColors,vertexAlphas:u.vertexColors===!0&&!!D.attributes.color&&D.attributes.color.itemSize===4,pointsUvs:B.isPoints===!0&&!!D.attributes.uv&&(Nt||ut),fog:!!q,useFog:u.fog===!0,fogExp2:!!q&&q.isFogExp2,flatShading:u.wireframe===!1&&(u.flatShading===!0||D.attributes.normal===void 0&&me===!1&&(u.isMeshLambertMaterial||u.isMeshPhongMaterial||u.isMeshStandardMaterial||u.isMeshPhysicalMaterial)),sizeAttenuation:u.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:Mt,skinning:B.isSkinnedMesh===!0,hasPositionAttribute:D.attributes.position!==void 0,morphTargets:D.morphAttributes.position!==void 0,morphNormals:D.morphAttributes.normal!==void 0,morphColors:D.morphAttributes.color!==void 0,morphTargetsCount:rt,morphTextureStride:bt,numSunLights:y.sun.length,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numSunLightShadows:y.sunShadowMap.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numLightProbeGrids:V.filter(vt=>vt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:u.dithering,shadowMapEnabled:n.shadowMap.enabled&&z.length>0,shadowMapType:n.shadowMap.type,toneMapping:lt,decodeVideoTexture:Nt&&u.map.isVideoTexture===!0&&ee.getTransfer(u.map.colorSpace)===ue,decodeVideoTextureEmissive:ve&&u.emissiveMap.isVideoTexture===!0&&ee.getTransfer(u.emissiveMap.colorSpace)===ue,premultipliedAlpha:u.premultipliedAlpha,doubleSided:u.side===yn,flipSided:u.side===an,useDepthPacking:u.depthPacking>=0,depthPacking:u.depthPacking||0,index0AttributeName:u.index0AttributeName,extensionClipCullDistance:Wt&&u.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Wt&&u.extensions.multiDraw===!0||Se)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:u.customProgramCacheKey()};return Xt.vertexUv1s=l.has(1),Xt.vertexUv2s=l.has(2),Xt.vertexUv3s=l.has(3),l.clear(),Xt}function x(u){const y=[];if(u.shaderID?y.push(u.shaderID):(y.push(u.customVertexShaderID),y.push(u.customFragmentShaderID)),u.defines!==void 0)for(const z in u.defines)y.push(z),y.push(u.defines[z]);return u.isRawShaderMaterial===!1&&(g(y,u),m(y,u),y.push(n.outputColorSpace)),y.push(u.customProgramCacheKey),y.join()}function g(u,y){u.push(y.precision),u.push(y.outputColorSpace),u.push(y.envMapMode),u.push(y.envMapPMREM),u.push(y.envMapMaxLod),u.push(y.envMapSize),u.push(y.mapUv),u.push(y.alphaMapUv),u.push(y.lightMapUv),u.push(y.aoMapUv),u.push(y.bumpMapUv),u.push(y.normalMapUv),u.push(y.displacementMapUv),u.push(y.emissiveMapUv),u.push(y.metalnessMapUv),u.push(y.roughnessMapUv),u.push(y.anisotropyMapUv),u.push(y.clearcoatMapUv),u.push(y.clearcoatNormalMapUv),u.push(y.clearcoatRoughnessMapUv),u.push(y.diffuseRoughnessMapUv),u.push(y.iridescenceMapUv),u.push(y.iridescenceThicknessMapUv),u.push(y.sheenColorMapUv),u.push(y.sheenRoughnessMapUv),u.push(y.specularMapUv),u.push(y.specularColorMapUv),u.push(y.specularIntensityMapUv),u.push(y.transmissionMapUv),u.push(y.thicknessMapUv),u.push(y.combine),u.push(y.fogExp2),u.push(y.sizeAttenuation),u.push(y.morphTargetsCount),u.push(y.numSunLights),u.push(y.numDirLights),u.push(y.numPointLights),u.push(y.numSpotLights),u.push(y.numSpotLightMaps),u.push(y.numHemiLights),u.push(y.numRectAreaLights),u.push(y.numSunLightShadows),u.push(y.numDirLightShadows),u.push(y.numPointLightShadows),u.push(y.numSpotLightShadows),u.push(y.numSpotLightShadowsWithMaps),u.push(y.numLightProbes),u.push(y.numLightProbeGrids),u.push(y.shadowMapType),u.push(y.toneMapping),u.push(y.numClippingPlanes),u.push(y.numClipIntersection),u.push(y.depthPacking)}function m(u,y){a.disableAll(),y.instancing&&a.enable(0),y.instancingColor&&a.enable(1),y.instancingMorph&&a.enable(2),y.matcap&&a.enable(3),y.envMap&&a.enable(4),y.normalMapObjectSpace&&a.enable(5),y.normalMapTangentSpace&&a.enable(6),y.clearcoat&&a.enable(7),y.iridescence&&a.enable(8),y.alphaTest&&a.enable(9),y.vertexColors&&a.enable(10),y.vertexAlphas&&a.enable(11),y.vertexUv1s&&a.enable(12),y.vertexUv2s&&a.enable(13),y.vertexUv3s&&a.enable(14),y.vertexTangents&&a.enable(15),y.anisotropy&&a.enable(16),y.alphaHash&&a.enable(17),y.batching&&a.enable(18),y.dispersion&&a.enable(19),y.retroreflection&&a.enable(24),y.diffuseRoughness&&a.enable(25),y.batchingColor&&a.enable(20),y.gradientMap&&a.enable(21),y.packedNormalMap&&a.enable(22),y.vertexNormals&&a.enable(23),u.push(a.mask),a.disableAll(),y.fog&&a.enable(0),y.useFog&&a.enable(1),y.flatShading&&a.enable(2),y.logarithmicDepthBuffer&&a.enable(3),y.reversedDepthBuffer&&a.enable(4),y.skinning&&a.enable(5),y.morphTargets&&a.enable(6),y.morphNormals&&a.enable(7),y.morphColors&&a.enable(8),y.premultipliedAlpha&&a.enable(9),y.shadowMapEnabled&&a.enable(10),y.doubleSided&&a.enable(11),y.flipSided&&a.enable(12),y.useDepthPacking&&a.enable(13),y.dithering&&a.enable(14),y.transmission&&a.enable(15),y.sheen&&a.enable(16),y.opaque&&a.enable(17),y.pointsUvs&&a.enable(18),y.decodeVideoTexture&&a.enable(19),y.decodeVideoTextureEmissive&&a.enable(20),y.alphaToCoverage&&a.enable(21),y.numLightProbeGrids>0&&a.enable(22),y.hasPositionAttribute&&a.enable(23),u.push(a.mask)}function E(u){const y=h[u.type];let z;if(y){const N=Cn[y];z=Jd.clone(N.uniforms)}else z=u.uniforms;return z}function P(u,y){let z=d.get(y);return z!==void 0?++z.usedTimes:(z=new A0(n,y,u,s),c.push(z),d.set(y,z)),z}function T(u){if(--u.usedTimes===0){const y=c.indexOf(u);c[y]=c[c.length-1],c.pop(),d.delete(u.cacheKey),u.destroy()}}function R(u){o.remove(u)}function w(){o.dispose()}return{getParameters:_,getProgramCacheKey:x,getUniforms:E,acquireProgram:P,releaseProgram:T,releaseShaderCache:R,programs:c,dispose:w}}function I0(){let n=new WeakMap;function t(a){return n.has(a)}function e(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,l){n.get(a)[o]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function D0(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.materialVariant!==t.materialVariant?n.materialVariant-t.materialVariant:n.z!==t.z?n.z-t.z:n.id-t.id}function Yl(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function Kl(){const n=[];let t=0;const e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function a(h){let p=0;return h.isInstancedMesh&&(p+=2),h.isSkinnedMesh&&(p+=1),p}function o(h,p,_,x,g,m){let E=n[t];return E===void 0?(E={id:h.id,object:h,geometry:p,material:_,materialVariant:a(h),groupOrder:x,renderOrder:h.renderOrder,z:g,group:m},n[t]=E):(E.id=h.id,E.object=h,E.geometry=p,E.material=_,E.materialVariant=a(h),E.groupOrder=x,E.renderOrder=h.renderOrder,E.z=g,E.group=m),t++,E}function l(h,p,_,x,g,m,E){E.reversedDepth===!0&&(g=-g);const P=o(h,p,_,x,g,m);_.transmission>0?i.push(P):_.transparent===!0?s.push(P):e.push(P)}function c(h,p,_,x,g,m){const E=o(h,p,_,x,g,m);_.transmission>0?i.unshift(E):_.transparent===!0?s.unshift(E):e.unshift(E)}function d(h,p){e.length>1&&e.sort(h||D0),i.length>1&&i.sort(p||Yl),s.length>1&&s.sort(p||Yl)}function f(){for(let h=t,p=n.length;h<p;h++){const _=n[h];if(_.id===null)break;_.id=null,_.object=null,_.geometry=null,_.material=null,_.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:f,sort:d}}function N0(){let n=new WeakMap;function t(i,s){const r=n.get(i);let a;return r===void 0?(a=new Kl,n.set(i,[a])):s>=r.length?(a=new Kl,r.push(a)):a=r[s],a}function e(){n=new WeakMap}return{get:t,dispose:e}}function U0(){const n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new W,color:new Qt};break;case"SpotLight":e={position:new W,direction:new W,color:new Qt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new W,color:new Qt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new W,skyColor:new Qt,groundColor:new Qt};break;case"RectAreaLight":e={color:new Qt,position:new W,halfWidth:new W,halfHeight:new W};break}return n[t.id]=e,e}}}function F0(){const n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new qt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new qt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new qt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}let O0=0;function B0(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function z0(n){const t=new U0,e=F0(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new W);const s=new W,r=new xe,a=new xe;function o(c){let d=0,f=0,h=0;for(let V=0;V<9;V++)i.probe[V].set(0,0,0);let p=0,_=0,x=0,g=0,m=0,E=0,P=0,T=0,R=0,w=0,u=0,y=0,z=0,N=0;c.sort(B0);for(let V=0,q=c.length;V<q;V++){const D=c[V],Y=D.color,J=D.intensity,F=D.distance;let H=null;if(D.shadow&&D.shadow.map&&(D.shadow.map.texture.format===bi?H=D.shadow.map.texture:H=D.shadow.map.depthTexture||D.shadow.map.texture),D.isAmbientLight)d+=Y.r*J,f+=Y.g*J,h+=Y.b*J;else if(D.isLightProbe){for(let k=0;k<9;k++)i.probe[k].addScaledVector(D.sh.coefficients[k],J);N++}else if(D.isSunLight){const k=t.get(D);if(k.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){const tt=D.shadow,rt=e.get(D);rt.shadowIntensity=tt.intensity,rt.shadowBias=tt.bias,rt.shadowNormalBias=tt.normalBias,rt.shadowRadius=tt.radius,rt.shadowMapSize.copy(tt.mapSize).multiply(tt.getFrameExtents()),i.sunShadow[_]=rt,i.sunShadowMap[_]=H;const bt=tt.getViewportCount();for(let At=0;At<bt;At++)i.sunShadowMatrix[x+At]=tt.getMatrix(At),i.sunShadowCascade[x+At]=tt._cascadeData[At];x+=bt,_++}i.sun[p]=k,p++}else if(D.isDirectionalLight){const k=t.get(D);if(k.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){const tt=D.shadow,rt=e.get(D);rt.shadowIntensity=tt.intensity,rt.shadowBias=tt.bias,rt.shadowNormalBias=tt.normalBias,rt.shadowRadius=tt.radius,rt.shadowMapSize=tt.mapSize,i.directionalShadow[g]=rt,i.directionalShadowMap[g]=H,i.directionalShadowMatrix[g]=D.shadow.matrix,R++}i.directional[g]=k,g++}else if(D.isSpotLight){const k=t.get(D);k.position.setFromMatrixPosition(D.matrixWorld),k.color.copy(Y).multiplyScalar(J),k.distance=F,k.coneCos=Math.cos(D.angle),k.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),k.decay=D.decay,i.spot[E]=k;const tt=D.shadow;if(D.map&&(i.spotLightMap[y]=D.map,y++,tt.updateMatrices(D),D.castShadow&&z++),i.spotLightMatrix[E]=tt.matrix,D.castShadow){const rt=e.get(D);rt.shadowIntensity=tt.intensity,rt.shadowBias=tt.bias,rt.shadowNormalBias=tt.normalBias,rt.shadowRadius=tt.radius,rt.shadowMapSize=tt.mapSize,i.spotShadow[E]=rt,i.spotShadowMap[E]=H,u++}E++}else if(D.isRectAreaLight){const k=t.get(D);k.color.copy(Y).multiplyScalar(J),k.halfWidth.set(D.width*.5,0,0),k.halfHeight.set(0,D.height*.5,0),i.rectArea[P]=k,P++}else if(D.isPointLight){const k=t.get(D);if(k.color.copy(D.color).multiplyScalar(D.intensity),k.distance=D.distance,k.decay=D.decay,D.castShadow){const tt=D.shadow,rt=e.get(D);rt.shadowIntensity=tt.intensity,rt.shadowBias=tt.bias,rt.shadowNormalBias=tt.normalBias,rt.shadowRadius=tt.radius,rt.shadowMapSize=tt.mapSize,rt.shadowCameraNear=tt.camera.near,rt.shadowCameraFar=tt.camera.far,i.pointShadow[m]=rt,i.pointShadowMap[m]=H,i.pointShadowMatrix[m]=D.shadow.matrix,w++}i.point[m]=k,m++}else if(D.isHemisphereLight){const k=t.get(D);k.skyColor.copy(D.color).multiplyScalar(J),k.groundColor.copy(D.groundColor).multiplyScalar(J),i.hemi[T]=k,T++}}P>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=St.LTC_FLOAT_1,i.rectAreaLTC2=St.LTC_FLOAT_2):(i.rectAreaLTC1=St.LTC_HALF_1,i.rectAreaLTC2=St.LTC_HALF_2)),i.ambient[0]=d,i.ambient[1]=f,i.ambient[2]=h;const B=i.hash;(B.sunLength!==p||B.directionalLength!==g||B.pointLength!==m||B.spotLength!==E||B.rectAreaLength!==P||B.hemiLength!==T||B.numSunShadows!==_||B.numDirectionalShadows!==R||B.numPointShadows!==w||B.numSpotShadows!==u||B.numSpotMaps!==y||B.numLightProbes!==N)&&(i.sun.length=p,i.directional.length=g,i.spot.length=E,i.rectArea.length=P,i.point.length=m,i.hemi.length=T,i.sunShadow.length=_,i.sunShadowMap.length=_,i.sunShadowMatrix.length=x,i.sunShadowCascade.length=x,i.directionalShadow.length=R,i.directionalShadowMap.length=R,i.directionalShadowMatrix.length=R,i.pointShadow.length=w,i.pointShadowMap.length=w,i.pointShadowMatrix.length=w,i.spotShadow.length=u,i.spotShadowMap.length=u,i.spotLightMatrix.length=u+y-z,i.spotLightMap.length=y,i.numSpotLightShadowsWithMaps=z,i.numLightProbes=N,B.sunLength=p,B.directionalLength=g,B.pointLength=m,B.spotLength=E,B.rectAreaLength=P,B.hemiLength=T,B.numSunShadows=_,B.numDirectionalShadows=R,B.numPointShadows=w,B.numSpotShadows=u,B.numSpotMaps=y,B.numLightProbes=N,i.version=O0++)}function l(c,d){let f=0,h=0,p=0,_=0,x=0,g=0;const m=d.matrixWorldInverse;for(let E=0,P=c.length;E<P;E++){const T=c[E];if(T.isSunLight){const R=i.sun[f];R.direction.setFromMatrixPosition(T.matrixWorld),R.direction.transformDirection(m),f++}else if(T.isDirectionalLight){const R=i.directional[h];R.direction.setFromMatrixPosition(T.matrixWorld),s.setFromMatrixPosition(T.target.matrixWorld),R.direction.sub(s),R.direction.transformDirection(m),h++}else if(T.isSpotLight){const R=i.spot[_];R.position.setFromMatrixPosition(T.matrixWorld),R.position.applyMatrix4(m),R.direction.setFromMatrixPosition(T.matrixWorld),s.setFromMatrixPosition(T.target.matrixWorld),R.direction.sub(s),R.direction.transformDirection(m),_++}else if(T.isRectAreaLight){const R=i.rectArea[x];R.position.setFromMatrixPosition(T.matrixWorld),R.position.applyMatrix4(m),a.identity(),r.copy(T.matrixWorld),r.premultiply(m),a.extractRotation(r),R.halfWidth.set(T.width*.5,0,0),R.halfHeight.set(0,T.height*.5,0),R.halfWidth.applyMatrix4(a),R.halfHeight.applyMatrix4(a),x++}else if(T.isPointLight){const R=i.point[p];R.position.setFromMatrixPosition(T.matrixWorld),R.position.applyMatrix4(m),p++}else if(T.isHemisphereLight){const R=i.hemi[g];R.direction.setFromMatrixPosition(T.matrixWorld),R.direction.transformDirection(m),g++}}}return{setup:o,setupView:l,state:i}}function Zl(n){const t=new z0(n),e=[],i=[],s=[];function r(f){d.camera=f,e.length=0,i.length=0,s.length=0}function a(f){f.isLightProbeGrid?s.push(f):e.push(f)}function o(f){i.push(f)}function l(){t.setup(e),s.sort((f,h)=>f.priority-h.priority||f.id-h.id)}function c(f){t.setupView(e,f)}const d={lightsArray:e,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:d,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function G0(n){let t=new WeakMap;function e(s,r=0){const a=t.get(s);let o;return a===void 0?(o=new Zl(n),t.set(s,[o])):r>=a.length?(o=new Zl(n),a.push(o)):o=a[r],o}function i(){t=new WeakMap}return{get:e,dispose:i}}const k0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,H0=`uniform sampler2D shadow_pass;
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
}`,V0=[new W(1,0,0),new W(-1,0,0),new W(0,1,0),new W(0,-1,0),new W(0,0,1),new W(0,0,-1)],W0=[new W(0,-1,0),new W(0,-1,0),new W(0,0,1),new W(0,0,-1),new W(0,-1,0),new W(0,-1,0)],$l=new xe,ps=new W,Ta=new W;function X0(n,t,e){let i=new Ls;const s=new qt,r=new qt,a=new be,o=new eh,l=new nh,c={},d=e.maxTextureSize,f={[Ei]:an,[an]:Ei,[yn]:yn},h=new Ti({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new qt},radius:{value:4}},vertexShader:k0,fragmentShader:H0}),p=h.clone();p.defines.HORIZONTAL_PASS=1;const _=new en;_.setAttribute("position",new Dn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const x=new Et(_,h),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Mr;let m=this.type;this.render=function(w,u,y){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||w.length===0)return;this.type===Pu&&(kt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Mr);const z=n.getRenderTarget(),N=n.getActiveCubeFace(),B=n.getActiveMipmapLevel(),V=n.state;V.setBlending(Ki),V.buffers.depth.getReversed()===!0?V.buffers.color.setClear(0,0,0,0):V.buffers.color.setClear(1,1,1,1),V.buffers.depth.setTest(!0),V.setScissorTest(!1);const q=m!==this.type;q&&u.traverse(function(D){D.material&&(Array.isArray(D.material)?D.material.forEach(Y=>Y.needsUpdate=!0):D.material.needsUpdate=!0)});for(let D=0,Y=w.length;D<Y;D++){const J=w[D],F=J.shadow;if(F===void 0){kt("WebGLShadowMap:",J,"has no shadow.");continue}if(F.autoUpdate===!1&&F.needsUpdate===!1)continue;s.copy(F.mapSize);const H=F.getFrameExtents();s.multiply(H),r.copy(F.mapSize),(s.x>d||s.y>d)&&(s.x>d&&(r.x=Math.floor(d/H.x),s.x=r.x*H.x,F.mapSize.x=r.x),s.y>d&&(r.y=Math.floor(d/H.y),s.y=r.y*H.y,F.mapSize.y=r.y));const k=n.state.buffers.depth.getReversed();if(F.camera._reversedDepth=k,F.map===null||q===!0){if(F.map!==null&&(F.map.depthTexture!==null&&(F.map.depthTexture.dispose(),F.map.depthTexture=null),F.map.dispose()),this.type===ms){if(J.isPointLight){kt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}F.map=new In(s.x,s.y,{format:bi,type:Un,minFilter:rn,magFilter:rn,generateMipmaps:!1}),F.map.texture.name=J.name+".shadowMap",F.map.depthTexture=new ji(s.x,s.y,Pn),F.map.depthTexture.name=J.name+".shadowMapDepth",F.map.depthTexture.format=li,F.map.depthTexture.compareFunction=null,F.map.depthTexture.minFilter=He,F.map.depthTexture.magFilter=He}else J.isPointLight?(F.map=new Go(s.x),F.map.depthTexture=new zc(s.x,Nn)):(F.map=new In(s.x,s.y),F.map.depthTexture=new ji(s.x,s.y,Nn)),F.map.depthTexture.name=J.name+".shadowMap",F.map.depthTexture.format=li,this.type===Mr?(F.map.depthTexture.compareFunction=k?Tc:bc,F.map.depthTexture.minFilter=rn,F.map.depthTexture.magFilter=rn):(F.map.depthTexture.compareFunction=null,F.map.depthTexture.minFilter=He,F.map.depthTexture.magFilter=He);F.camera.updateProjectionMatrix()}F.map.isWebGLCubeRenderTarget!==!0&&(F.map.width!==s.x||F.map.height!==s.y)&&F.map.setSize(s.x,s.y);const tt=F.map.isWebGLCubeRenderTarget?6:F.getViewportCount();J.isPointLight!==!0&&F.updateMatrices(J,y);const rt=(F.camera.layers.mask&4294967294)!==0?F.camera.layers:y.layers;for(let bt=0;bt<tt;bt++){const At=F.getCamera(bt);if(J.isPointLight){const j=F.camera,mt=F.matrix,Tt=J.distance||j.far;Tt!==j.far&&(j.far=Tt,j.updateProjectionMatrix()),ps.setFromMatrixPosition(J.matrixWorld),j.position.copy(ps),Ta.copy(j.position),Ta.add(V0[bt]),j.up.copy(W0[bt]),j.lookAt(Ta),j.updateMatrixWorld(),mt.makeTranslation(-ps.x,-ps.y,-ps.z),$l.multiplyMatrices(j.projectionMatrix,j.matrixWorldInverse),F._frustum.setFromProjectionMatrix($l,j.coordinateSystem,j.reversedDepth)}if(F.map.isWebGLCubeRenderTarget)n.setRenderTarget(F.map,bt),n.clear();else{bt===0&&(n.setRenderTarget(F.map),n.clear());const j=F.getViewport(bt);a.set(r.x*j.x,r.y*j.y,r.x*j.z,r.y*j.w),V.viewport(a)}i=F.getFrustum(bt),T(u,y,At,J,rt,this.type)}F.isPointLightShadow!==!0&&this.type===ms&&E(F,y),F.needsUpdate=!1}m=this.type,g.needsUpdate=!1,n.setRenderTarget(z,N,B)};function E(w,u){const y=t.update(x);h.defines.VSM_SAMPLES!==w.blurSamples&&(h.defines.VSM_SAMPLES=w.blurSamples,p.defines.VSM_SAMPLES=w.blurSamples,h.needsUpdate=!0,p.needsUpdate=!0),w.mapPass===null?w.mapPass=new In(s.x,s.y,{format:bi,type:Un}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),h.uniforms.shadow_pass.value=w.map.depthTexture,h.uniforms.resolution.value.set(w.map.width,w.map.height),h.uniforms.radius.value=w.radius,n.setRenderTarget(w.mapPass),n.clear(),n.renderBufferDirect(u,null,y,h,x,null),p.uniforms.shadow_pass.value=w.mapPass.texture,p.uniforms.resolution.value.set(w.map.width,w.map.height),p.uniforms.radius.value=w.radius,n.setRenderTarget(w.map),n.clear(),n.renderBufferDirect(u,null,y,p,x,null)}function P(w,u,y,z){let N=null;const B=y.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(B!==void 0)N=B;else if(N=y.isPointLight===!0?l:o,n.localClippingEnabled&&u.clipShadows===!0&&Array.isArray(u.clippingPlanes)&&u.clippingPlanes.length!==0||u.displacementMap&&u.displacementScale!==0||u.alphaMap&&u.alphaTest>0||u.map&&u.alphaTest>0||u.alphaToCoverage===!0){const V=N.uuid,q=u.uuid;let D=c[V];D===void 0&&(D={},c[V]=D);let Y=D[q];Y===void 0&&(Y=N.clone(),D[q]=Y,u.addEventListener("dispose",R)),N=Y}if(N.visible=u.visible,N.wireframe=u.wireframe,z===ms?N.side=u.shadowSide!==null?u.shadowSide:u.side:N.side=u.shadowSide!==null?u.shadowSide:f[u.side],N.alphaMap=u.alphaMap,N.alphaTest=u.alphaToCoverage===!0?.5:u.alphaTest,N.map=u.map,N.clipShadows=u.clipShadows,N.clippingPlanes=u.clippingPlanes,N.clipIntersection=u.clipIntersection,N.displacementMap=u.displacementMap,N.displacementScale=u.displacementScale,N.displacementBias=u.displacementBias,N.wireframeLinewidth=u.wireframeLinewidth,N.linewidth=u.linewidth,y.isPointLight===!0&&N.isMeshDistanceMaterial===!0){const V=n.properties.get(N);V.light=y}return N}function T(w,u,y,z,N,B){if(w.visible===!1)return;if(w.layers.test(N)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&B===ms)&&(!w.frustumCulled||w.intersectsFrustum(i))){w.modelViewMatrix.multiplyMatrices(y.matrixWorldInverse,w.matrixWorld);const D=t.update(w),Y=w.material;if(Array.isArray(Y)){const J=D.groups;for(let F=0,H=J.length;F<H;F++){const k=J[F],tt=Y[k.materialIndex];if(tt&&tt.visible){const rt=P(w,tt,z,B);w.onBeforeShadow(n,w,u,y,D,rt,k),n.renderBufferDirect(y,null,D,rt,w,k),w.onAfterShadow(n,w,u,y,D,rt,k)}}}else if(Y.visible){const J=P(w,Y,z,B);w.onBeforeShadow(n,w,u,y,D,J,null),n.renderBufferDirect(y,null,D,J,w,null),w.onAfterShadow(n,w,u,y,D,J,null)}}const q=w.children;for(let D=0,Y=q.length;D<Y;D++)T(q[D],u,y,z,N,B)}function R(w){w.target.removeEventListener("dispose",R);for(const y in c){const z=c[y],N=w.target.uuid;N in z&&(z[N].dispose(),delete z[N])}}}function q0(n,t){function e(){let I=!1;const et=new be;let Q=null;const ht=new be(0,0,0,0);return{setMask:function(ut){Q!==ut&&!I&&(n.colorMask(ut,ut,ut,ut),Q=ut)},setLocked:function(ut){I=ut},setClear:function(ut,pt,Lt,Wt,lt){lt===!0&&(ut*=Wt,pt*=Wt,Lt*=Wt),et.set(ut,pt,Lt,Wt),ht.equals(et)===!1&&(n.clearColor(ut,pt,Lt,Wt),ht.copy(et))},reset:function(){I=!1,Q=null,ht.set(-1,0,0,0)}}}function i(){let I=!1,et=!1,Q=null,ht=null,ut=null;return{setReversed:function(pt){if(et!==pt){const Lt=t.get("EXT_clip_control");pt?Lt.clipControlEXT(Lt.LOWER_LEFT_EXT,Lt.ZERO_TO_ONE_EXT):Lt.clipControlEXT(Lt.LOWER_LEFT_EXT,Lt.NEGATIVE_ONE_TO_ONE_EXT),et=pt;const Wt=ut;ut=null,this.setClear(Wt)}},getReversed:function(){return et},setTest:function(pt){pt?Mt(n.DEPTH_TEST):zt(n.DEPTH_TEST)},setMask:function(pt){Q!==pt&&!I&&(n.depthMask(pt),Q=pt)},setFunc:function(pt){if(et&&(pt=cd[pt]),ht!==pt){switch(pt){case Ca:n.depthFunc(n.NEVER);break;case Pa:n.depthFunc(n.ALWAYS);break;case La:n.depthFunc(n.LESS);break;case As:n.depthFunc(n.LEQUAL);break;case Ia:n.depthFunc(n.EQUAL);break;case Da:n.depthFunc(n.GEQUAL);break;case Na:n.depthFunc(n.GREATER);break;case Ua:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}ht=pt}},setLocked:function(pt){I=pt},setClear:function(pt){ut!==pt&&(ut=pt,et&&(pt=1-pt),n.clearDepth(pt))},reset:function(){I=!1,Q=null,ht=null,ut=null,et=!1}}}function s(){let I=!1,et=null,Q=null,ht=null,ut=null,pt=null,Lt=null,Wt=null,lt=null;return{setTest:function(Rt){I||(Rt?Mt(n.STENCIL_TEST):zt(n.STENCIL_TEST))},setMask:function(Rt){et!==Rt&&!I&&(n.stencilMask(Rt),et=Rt)},setFunc:function(Rt,Xt,vt){(Q!==Rt||ht!==Xt||ut!==vt)&&(n.stencilFunc(Rt,Xt,vt),Q=Rt,ht=Xt,ut=vt)},setOp:function(Rt,Xt,vt){(pt!==Rt||Lt!==Xt||Wt!==vt)&&(n.stencilOp(Rt,Xt,vt),pt=Rt,Lt=Xt,Wt=vt)},setLocked:function(Rt){I=Rt},setClear:function(Rt){lt!==Rt&&(n.clearStencil(Rt),lt=Rt)},reset:function(){I=!1,et=null,Q=null,ht=null,ut=null,pt=null,Lt=null,Wt=null,lt=null}}}const r=new e,a=new i,o=new s;let l={};const c=new WeakMap;let d={},f={},h={},p=new WeakMap,_=[],x=null,g=!1,m=null,E=null,P=null,T=null,R=null,w=null,u=null,y=new Qt(0,0,0),z=0,N=!1,B=null,V=null,q=null,D=null,Y=null;const J=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let F=!1,H=0;const k=n.getParameter(n.VERSION);k.indexOf("WebGL")!==-1?(H=parseFloat(/^WebGL (\d)/.exec(k)[1]),F=H>=1):k.indexOf("OpenGL ES")!==-1&&(H=parseFloat(/^OpenGL ES (\d)/.exec(k)[1]),F=H>=2);let tt=null,rt={};const bt=n.getParameter(n.SCISSOR_BOX),At=n.getParameter(n.VIEWPORT),j=new be().fromArray(bt),mt=new be().fromArray(At);function Tt(I,et,Q,ht){const ut=new Uint8Array(4),pt=n.createTexture();n.bindTexture(I,pt),n.texParameteri(I,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(I,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Lt=0;Lt<Q;Lt++)I===n.TEXTURE_3D||I===n.TEXTURE_2D_ARRAY?n.texImage3D(et,0,n.RGBA,1,1,ht,0,n.RGBA,n.UNSIGNED_BYTE,ut):n.texImage2D(et+Lt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,ut);return pt}const Dt={};Dt[n.TEXTURE_2D]=Tt(n.TEXTURE_2D,n.TEXTURE_2D,1),Dt[n.TEXTURE_CUBE_MAP]=Tt(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Dt[n.TEXTURE_2D_ARRAY]=Tt(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Dt[n.TEXTURE_3D]=Tt(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),Mt(n.DEPTH_TEST),a.setFunc(As),Ge(!1),me(Qo),Mt(n.CULL_FACE),Te(Ki);function Mt(I){d[I]!==!0&&(n.enable(I),d[I]=!0)}function zt(I){d[I]!==!1&&(n.disable(I),d[I]=!1)}function Se(I,et){return h[I]!==et?(n.bindFramebuffer(I,et),h[I]=et,I===n.DRAW_FRAMEBUFFER&&(h[n.FRAMEBUFFER]=et),I===n.FRAMEBUFFER&&(h[n.DRAW_FRAMEBUFFER]=et),!0):!1}function Nt(I,et){let Q=_,ht=!1;if(I){Q=p.get(et),Q===void 0&&(Q=[],p.set(et,Q));const ut=I.textures;if(Q.length!==ut.length||Q[0]!==n.COLOR_ATTACHMENT0){for(let pt=0,Lt=ut.length;pt<Lt;pt++)Q[pt]=n.COLOR_ATTACHMENT0+pt;Q.length=ut.length,ht=!0}}else Q[0]!==n.BACK&&(Q[0]=n.BACK,ht=!0);ht&&n.drawBuffers(Q)}function re(I){return x!==I?(n.useProgram(I),x=I,!0):!1}const ne={[Yi]:n.FUNC_ADD,[Iu]:n.FUNC_SUBTRACT,[Du]:n.FUNC_REVERSE_SUBTRACT};ne[Nu]=n.MIN,ne[Uu]=n.MAX;const Zt={[Fu]:n.ZERO,[Ou]:n.ONE,[Bu]:n.SRC_COLOR,[lc]:n.SRC_ALPHA,[Wu]:n.SRC_ALPHA_SATURATE,[Hu]:n.DST_COLOR,[Gu]:n.DST_ALPHA,[zu]:n.ONE_MINUS_SRC_COLOR,[cc]:n.ONE_MINUS_SRC_ALPHA,[Vu]:n.ONE_MINUS_DST_COLOR,[ku]:n.ONE_MINUS_DST_ALPHA,[Xu]:n.CONSTANT_COLOR,[qu]:n.ONE_MINUS_CONSTANT_COLOR,[Yu]:n.CONSTANT_ALPHA,[Ku]:n.ONE_MINUS_CONSTANT_ALPHA};function Te(I,et,Q,ht,ut,pt,Lt,Wt,lt,Rt){if(I===Ki){g===!0&&(zt(n.BLEND),g=!1);return}if(g===!1&&(Mt(n.BLEND),g=!0),I!==Lu){if(I!==m||Rt!==N){if((E!==Yi||R!==Yi)&&(n.blendEquation(n.FUNC_ADD),E=Yi,R=Yi),Rt)switch(I){case xs:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Rr:n.blendFunc(n.ONE,n.ONE);break;case jo:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case tl:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:ae("WebGLState: Invalid blending: ",I);break}else switch(I){case xs:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Rr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case jo:ae("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case tl:ae("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ae("WebGLState: Invalid blending: ",I);break}P=null,T=null,w=null,u=null,y.set(0,0,0),z=0,m=I,N=Rt}return}ut=ut||et,pt=pt||Q,Lt=Lt||ht,(et!==E||ut!==R)&&(n.blendEquationSeparate(ne[et],ne[ut]),E=et,R=ut),(Q!==P||ht!==T||pt!==w||Lt!==u)&&(n.blendFuncSeparate(Zt[Q],Zt[ht],Zt[pt],Zt[Lt]),P=Q,T=ht,w=pt,u=Lt),(Wt.equals(y)===!1||lt!==z)&&(n.blendColor(Wt.r,Wt.g,Wt.b,lt),y.copy(Wt),z=lt),m=I,N=!1}function Ae(I,et){I.side===yn?zt(n.CULL_FACE):Mt(n.CULL_FACE);let Q=I.side===an;et&&(Q=!Q),Ge(Q),I.blending===xs&&I.transparent===!1?Te(Ki):Te(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),a.setFunc(I.depthFunc),a.setTest(I.depthTest),a.setMask(I.depthWrite),r.setMask(I.colorWrite);const ht=I.stencilWrite;o.setTest(ht),ht&&(o.setMask(I.stencilWriteMask),o.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),o.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass)),ve(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?Mt(n.SAMPLE_ALPHA_TO_COVERAGE):zt(n.SAMPLE_ALPHA_TO_COVERAGE)}function Ge(I){B!==I&&(I?n.frontFace(n.CW):n.frontFace(n.CCW),B=I)}function me(I){I!==Ru?(Mt(n.CULL_FACE),I!==V&&(I===Qo?n.cullFace(n.BACK):I===Cu?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):zt(n.CULL_FACE),V=I}function on(I){I!==q&&(F&&n.lineWidth(I),q=I)}function ve(I,et,Q){I?(Mt(n.POLYGON_OFFSET_FILL),(D!==et||Y!==Q)&&(D=et,Y=Q,a.getReversed()&&(et=-et,Q=-Q),n.polygonOffset(et,Q))):zt(n.POLYGON_OFFSET_FILL)}function De(I){I?Mt(n.SCISSOR_TEST):zt(n.SCISSOR_TEST)}function Oe(I){I===void 0&&(I=n.TEXTURE0+J-1),tt!==I&&(n.activeTexture(I),tt=I)}function $e(I,et,Q){Q===void 0&&(tt===null?Q=n.TEXTURE0+J-1:Q=tt);let ht=rt[Q];ht===void 0&&(ht={type:void 0,texture:void 0},rt[Q]=ht),(ht.type!==I||ht.texture!==et)&&(tt!==Q&&(n.activeTexture(Q),tt=Q),n.bindTexture(I,et||Dt[I]),ht.type=I,ht.texture=et)}function G(){const I=rt[tt];I!==void 0&&I.type!==void 0&&(n.bindTexture(I.type,null),I.type=void 0,I.texture=void 0)}function Me(){try{n.compressedTexImage2D(...arguments)}catch(I){ae("WebGLState:",I)}}function de(){try{n.compressedTexImage3D(...arguments)}catch(I){ae("WebGLState:",I)}}function he(){try{n.texSubImage2D(...arguments)}catch(I){ae("WebGLState:",I)}}function ft(){try{n.texSubImage3D(...arguments)}catch(I){ae("WebGLState:",I)}}function ye(){try{n.compressedTexSubImage2D(...arguments)}catch(I){ae("WebGLState:",I)}}function Ut(){try{n.compressedTexSubImage3D(...arguments)}catch(I){ae("WebGLState:",I)}}function Gt(){try{n.texStorage2D(...arguments)}catch(I){ae("WebGLState:",I)}}function A(){try{n.texStorage3D(...arguments)}catch(I){ae("WebGLState:",I)}}function v(){try{n.texImage2D(...arguments)}catch(I){ae("WebGLState:",I)}}function X(){try{n.texImage3D(...arguments)}catch(I){ae("WebGLState:",I)}}function ot(I){return f[I]!==void 0?f[I]:n.getParameter(I)}function st(I,et){f[I]!==et&&(n.pixelStorei(I,et),f[I]=et)}function dt(I){j.equals(I)===!1&&(n.scissor(I.x,I.y,I.z,I.w),j.copy(I))}function xt(I){mt.equals(I)===!1&&(n.viewport(I.x,I.y,I.z,I.w),mt.copy(I))}function nt(I,et){let Q=c.get(et);Q===void 0&&(Q=new WeakMap,c.set(et,Q));let ht=Q.get(I);ht===void 0&&(ht=n.getUniformBlockIndex(et,I.name),n.uniformBlockBinding(et,ht,ht),Q.set(I,ht))}function it(I,et,Q){const ut=c.get(et).get(I);l[ut]!==Q&&(n.bindBufferBase(n.UNIFORM_BUFFER,ut,Q),l[ut]=Q)}function gt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),d={},f={},tt=null,rt={},h={},l={},p=new WeakMap,_=[],x=null,g=!1,m=null,E=null,P=null,T=null,R=null,w=null,u=null,y=new Qt(0,0,0),z=0,N=!1,B=null,V=null,q=null,D=null,Y=null,j.set(0,0,n.canvas.width,n.canvas.height),mt.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:Mt,disable:zt,bindFramebuffer:Se,drawBuffers:Nt,useProgram:re,setBlending:Te,setMaterial:Ae,setFlipSided:Ge,setCullFace:me,setLineWidth:on,setPolygonOffset:ve,setScissorTest:De,activeTexture:Oe,bindTexture:$e,unbindTexture:G,compressedTexImage2D:Me,compressedTexImage3D:de,texImage2D:v,texImage3D:X,pixelStorei:st,getParameter:ot,updateUBOMapping:nt,uniformBlockBinding:it,texStorage2D:Gt,texStorage3D:A,texSubImage2D:he,texSubImage3D:ft,compressedTexSubImage2D:ye,compressedTexSubImage3D:Ut,scissor:dt,viewport:xt,reset:gt}}function Y0(n,t,e,i,s,r,a){const o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new qt,d=new WeakMap,f=new Set;let h;const p=new WeakMap,_=new Set,x=new FinalizationRegistry(A=>_.delete(A));let g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(A,v){return g?new OffscreenCanvas(A,v):Dr("canvas")}function E(A,v,X){let ot=1;const st=Gt(A);if((st.width>X||st.height>X)&&(ot=X/Math.max(st.width,st.height)),ot<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){const dt=Math.floor(ot*st.width),xt=Math.floor(ot*st.height);h===void 0&&(h=m(dt,xt));const nt=v?m(dt,xt):h;return nt.width=dt,nt.height=xt,nt.getContext("2d").drawImage(A,0,0,dt,xt),kt("WebGLRenderer: Texture has been resized from ("+st.width+"x"+st.height+") to ("+dt+"x"+xt+")."),nt}else return"data"in A&&kt("WebGLRenderer: Image in DataTexture is too big ("+st.width+"x"+st.height+")."),A;return A}function P(A){return A.generateMipmaps}function T(A){n.generateMipmap(A)}function R(A){return A.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?n.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function w(A,v,X,ot,st,dt=!1){if(A!==null){if(n[A]!==void 0)return n[A];kt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let xt;ot&&(xt=t.get("EXT_texture_norm16"),xt||kt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let nt=v;if(v===n.RED&&(X===n.FLOAT&&(nt=n.R32F),X===n.HALF_FLOAT&&(nt=n.R16F),X===n.UNSIGNED_BYTE&&(nt=n.R8),X===n.UNSIGNED_SHORT&&xt&&(nt=xt.R16_EXT),X===n.SHORT&&xt&&(nt=xt.R16_SNORM_EXT)),v===n.RED_INTEGER&&(X===n.UNSIGNED_BYTE&&(nt=n.R8UI),X===n.UNSIGNED_SHORT&&(nt=n.R16UI),X===n.UNSIGNED_INT&&(nt=n.R32UI),X===n.BYTE&&(nt=n.R8I),X===n.SHORT&&(nt=n.R16I),X===n.INT&&(nt=n.R32I)),v===n.RG&&(X===n.FLOAT&&(nt=n.RG32F),X===n.HALF_FLOAT&&(nt=n.RG16F),X===n.UNSIGNED_BYTE&&(nt=n.RG8),X===n.UNSIGNED_SHORT&&xt&&(nt=xt.RG16_EXT),X===n.SHORT&&xt&&(nt=xt.RG16_SNORM_EXT)),v===n.RG_INTEGER&&(X===n.UNSIGNED_BYTE&&(nt=n.RG8UI),X===n.UNSIGNED_SHORT&&(nt=n.RG16UI),X===n.UNSIGNED_INT&&(nt=n.RG32UI),X===n.BYTE&&(nt=n.RG8I),X===n.SHORT&&(nt=n.RG16I),X===n.INT&&(nt=n.RG32I)),v===n.RGB_INTEGER&&(X===n.UNSIGNED_BYTE&&(nt=n.RGB8UI),X===n.UNSIGNED_SHORT&&(nt=n.RGB16UI),X===n.UNSIGNED_INT&&(nt=n.RGB32UI),X===n.BYTE&&(nt=n.RGB8I),X===n.SHORT&&(nt=n.RGB16I),X===n.INT&&(nt=n.RGB32I)),v===n.RGBA_INTEGER&&(X===n.UNSIGNED_BYTE&&(nt=n.RGBA8UI),X===n.UNSIGNED_SHORT&&(nt=n.RGBA16UI),X===n.UNSIGNED_INT&&(nt=n.RGBA32UI),X===n.BYTE&&(nt=n.RGBA8I),X===n.SHORT&&(nt=n.RGBA16I),X===n.INT&&(nt=n.RGBA32I)),v===n.RGB&&(X===n.UNSIGNED_SHORT&&xt&&(nt=xt.RGB16_EXT),X===n.SHORT&&xt&&(nt=xt.RGB16_SNORM_EXT),X===n.UNSIGNED_INT_5_9_9_9_REV&&(nt=n.RGB9_E5),X===n.UNSIGNED_INT_10F_11F_11F_REV&&(nt=n.R11F_G11F_B10F)),v===n.RGBA){const it=dt?Ir:ee.getTransfer(st);X===n.FLOAT&&(nt=n.RGBA32F),X===n.HALF_FLOAT&&(nt=n.RGBA16F),X===n.UNSIGNED_BYTE&&(nt=it===ue?n.SRGB8_ALPHA8:n.RGBA8),X===n.UNSIGNED_SHORT&&xt&&(nt=xt.RGBA16_EXT),X===n.SHORT&&xt&&(nt=xt.RGBA16_SNORM_EXT),X===n.UNSIGNED_SHORT_4_4_4_4&&(nt=n.RGBA4),X===n.UNSIGNED_SHORT_5_5_5_1&&(nt=n.RGB5_A1)}return(nt===n.R16F||nt===n.R32F||nt===n.RG16F||nt===n.RG32F||nt===n.RGBA16F||nt===n.RGBA32F)&&t.get("EXT_color_buffer_float"),nt}function u(A,v){let X;return A?v===null||v===Nn||v===Ji?X=n.DEPTH24_STENCIL8:v===Pn?X=n.DEPTH32F_STENCIL8:v===Cs&&(X=n.DEPTH24_STENCIL8,kt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===Nn||v===Ji?X=n.DEPTH_COMPONENT24:v===Pn?X=n.DEPTH_COMPONENT32F:v===Cs&&(X=n.DEPTH_COMPONENT16),X}function y(A,v){return P(A)===!0||A.isFramebufferTexture&&A.minFilter!==He&&A.minFilter!==rn?Math.log2(Math.max(v.width,v.height))+1:A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?v.mipmaps.length:1}function z(A){const v=new WeakRef(A);i.get(A).__ref=v,_.add(v),x.register(A,v,v)}function N(A){const v=i.get(A).__ref;v!==void 0&&(_.delete(v),x.unregister(v))}function B(A){q(A.target)}function V(A){D(A.target)}function q(A){A.removeEventListener("dispose",B),N(A),J(A),A.isVideoTexture&&d.delete(A),A.isHTMLTexture&&f.delete(A)}function D(A){A.removeEventListener("dispose",V),N(A),H(A)}function Y(){for(const A of _){const v=A.deref();v!==void 0&&(v.isRenderTarget===!0?D(v):q(v))}_.clear(),f.clear()}function J(A){const v=i.get(A);if(v.__webglInit===void 0)return;const X=A.source,ot=p.get(X);if(ot){const st=ot[v.__cacheKey];st.usedTimes--,st.usedTimes===0&&F(A),Object.keys(ot).length===0&&p.delete(X)}i.remove(A)}function F(A){const v=i.get(A);n.deleteTexture(v.__webglTexture);const X=A.source,ot=p.get(X);delete ot[v.__cacheKey],a.memory.textures--}function H(A){const v=i.get(A);v.__depthDisposeCallback&&v.__depthDisposeCallback();const X=A.depthTexture;if(X&&X.renderTarget===A&&q(X),A.isWebGLCubeRenderTarget)for(let st=0;st<6;st++){if(Array.isArray(v.__webglFramebuffer[st]))for(let dt=0;dt<v.__webglFramebuffer[st].length;dt++)n.deleteFramebuffer(v.__webglFramebuffer[st][dt]);else n.deleteFramebuffer(v.__webglFramebuffer[st]);v.__webglDepthbuffer&&n.deleteRenderbuffer(v.__webglDepthbuffer[st])}else{if(Array.isArray(v.__webglFramebuffer))for(let st=0;st<v.__webglFramebuffer.length;st++)n.deleteFramebuffer(v.__webglFramebuffer[st]);else n.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&n.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&n.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let st=0;st<v.__webglColorRenderbuffer.length;st++)v.__webglColorRenderbuffer[st]&&n.deleteRenderbuffer(v.__webglColorRenderbuffer[st]);v.__webglDepthRenderbuffer&&n.deleteRenderbuffer(v.__webglDepthRenderbuffer)}const ot=A.textures;for(let st=0,dt=ot.length;st<dt;st++){const xt=i.get(ot[st]);xt.__webglTexture&&(n.deleteTexture(xt.__webglTexture),a.memory.textures--),i.remove(ot[st])}i.remove(A)}let k=0;function tt(){k=0}function rt(){return k}function bt(A){k=A}function At(){const A=k;return A>=s.maxTextures&&kt("WebGLTextures: Trying to use "+(A+1)+" texture units while this GPU supports only "+s.maxTextures),k+=1,A}function j(A){const v=[];return v.push(A.wrapS),v.push(A.wrapT),v.push(A.wrapR||0),v.push(A.magFilter),v.push(A.minFilter),v.push(A.anisotropy),v.push(A.internalFormat),v.push(A.format),v.push(A.type),v.push(A.generateMipmaps),v.push(A.mipmapsAutoUpdate),v.push(A.premultiplyAlpha),v.push(A.flipY),v.push(A.unpackAlignment),v.push(A.colorSpace),v.join()}function mt(A,v){const X=i.get(A);if(A.isVideoTexture&&ye(A),A.isRenderTargetTexture===!1&&A.isExternalTexture!==!0&&A.version>0&&X.__version!==A.version){const ot=A.image;if(ot===null)kt("WebGLRenderer: Texture marked for update but no image data found.");else if(ot.complete===!1)kt("WebGLRenderer: Texture marked for update but image is incomplete");else{Ae(X,A,v);return}}else A.isExternalTexture&&(X.__webglTexture=A.sourceTexture?A.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,X.__webglTexture,n.TEXTURE0+v)}function Tt(A,v){const X=i.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&X.__version!==A.version){Ae(X,A,v);return}else A.isExternalTexture&&(X.__webglTexture=A.sourceTexture?A.sourceTexture:null);e.bindTexture(n.TEXTURE_2D_ARRAY,X.__webglTexture,n.TEXTURE0+v)}function Dt(A,v){const X=i.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&X.__version!==A.version){Ae(X,A,v);return}e.bindTexture(n.TEXTURE_3D,X.__webglTexture,n.TEXTURE0+v)}function Mt(A,v){const X=i.get(A);if(A.version>0&&X.__version!==A.version){Ge(X,A,v);return}e.bindTexture(n.TEXTURE_CUBE_MAP,X.__webglTexture,n.TEXTURE0+v)}const zt={[Rs]:n.REPEAT,[Xn]:n.CLAMP_TO_EDGE,[Fa]:n.MIRRORED_REPEAT},Se={[He]:n.NEAREST,[Ju]:n.NEAREST_MIPMAP_NEAREST,[Ys]:n.NEAREST_MIPMAP_LINEAR,[rn]:n.LINEAR,[ta]:n.LINEAR_MIPMAP_NEAREST,[ri]:n.LINEAR_MIPMAP_LINEAR},Nt={[ed]:n.NEVER,[Ac]:n.ALWAYS,[nd]:n.LESS,[bc]:n.LEQUAL,[id]:n.EQUAL,[Tc]:n.GEQUAL,[sd]:n.GREATER,[rd]:n.NOTEQUAL};function re(A,v){if(v.type===Pn&&t.has("OES_texture_float_linear")===!1&&(v.magFilter===rn||v.magFilter===ta||v.magFilter===Ys||v.magFilter===ri||v.minFilter===rn||v.minFilter===ta||v.minFilter===Ys||v.minFilter===ri)&&kt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(A,n.TEXTURE_WRAP_S,zt[v.wrapS]),n.texParameteri(A,n.TEXTURE_WRAP_T,zt[v.wrapT]),(A===n.TEXTURE_3D||A===n.TEXTURE_2D_ARRAY)&&n.texParameteri(A,n.TEXTURE_WRAP_R,zt[v.wrapR]),n.texParameteri(A,n.TEXTURE_MAG_FILTER,Se[v.magFilter]),n.texParameteri(A,n.TEXTURE_MIN_FILTER,Se[v.minFilter]),v.compareFunction&&(n.texParameteri(A,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(A,n.TEXTURE_COMPARE_FUNC,Nt[v.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===He||v.minFilter!==Ys&&v.minFilter!==ri||v.type===Pn&&t.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||i.get(v).__currentAnisotropy){const X=t.get("EXT_texture_filter_anisotropic");n.texParameterf(A,X.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,s.getMaxAnisotropy())),i.get(v).__currentAnisotropy=v.anisotropy}}}function ne(A,v){let X=!1;A.__webglInit===void 0&&(A.__webglInit=!0,v.addEventListener("dispose",B),z(v));const ot=v.source;let st=p.get(ot);st===void 0&&(st={},p.set(ot,st));const dt=j(v);if(dt!==A.__cacheKey){st[dt]===void 0&&(st[dt]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,X=!0),st[dt].usedTimes++;const xt=st[A.__cacheKey];xt!==void 0&&(st[A.__cacheKey].usedTimes--,xt.usedTimes===0&&F(v)),A.__cacheKey=dt,A.__webglTexture=st[dt].texture}return X}function Zt(A,v,X){return Math.floor(Math.floor(A/X)/v)}function Te(A,v,X,ot){const dt=A.updateRanges;if(dt.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,v.width,v.height,X,ot,v.data);else{dt.sort((I,et)=>I.start-et.start);let xt=0;for(let I=1;I<dt.length;I++){const et=dt[xt],Q=dt[I],ht=et.start+et.count,ut=Zt(Q.start,v.width,4),pt=Zt(et.start,v.width,4);Q.start<=ht+1&&ut===pt&&Zt(Q.start+Q.count-1,v.width,4)===ut?et.count=Math.max(et.count,Q.start+Q.count-et.start):(++xt,dt[xt]=Q)}dt.length=xt+1;const nt=e.getParameter(n.UNPACK_ROW_LENGTH),it=e.getParameter(n.UNPACK_SKIP_PIXELS),gt=e.getParameter(n.UNPACK_SKIP_ROWS);e.pixelStorei(n.UNPACK_ROW_LENGTH,v.width);for(let I=0,et=dt.length;I<et;I++){const Q=dt[I],ht=Math.floor(Q.start/4),ut=Math.ceil(Q.count/4),pt=ht%v.width,Lt=Math.floor(ht/v.width),Wt=ut,lt=1;e.pixelStorei(n.UNPACK_SKIP_PIXELS,pt),e.pixelStorei(n.UNPACK_SKIP_ROWS,Lt),e.texSubImage2D(n.TEXTURE_2D,0,pt,Lt,Wt,lt,X,ot,v.data)}A.clearUpdateRanges(),e.pixelStorei(n.UNPACK_ROW_LENGTH,nt),e.pixelStorei(n.UNPACK_SKIP_PIXELS,it),e.pixelStorei(n.UNPACK_SKIP_ROWS,gt)}}function Ae(A,v,X){let ot=n.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(ot=n.TEXTURE_2D_ARRAY),v.isData3DTexture&&(ot=n.TEXTURE_3D);const st=ne(A,v),dt=v.source;e.bindTexture(ot,A.__webglTexture,n.TEXTURE0+X);const xt=i.get(dt);if(dt.version!==xt.__version||st===!0){if(e.activeTexture(n.TEXTURE0+X),(typeof ImageBitmap<"u"&&v.image instanceof ImageBitmap)===!1){const lt=ee.getPrimaries(ee.workingColorSpace),Rt=v.colorSpace===si?null:ee.getPrimaries(v.colorSpace),Xt=v.colorSpace===si||lt===Rt?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,v.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Xt)}e.pixelStorei(n.UNPACK_ALIGNMENT,v.unpackAlignment);let it=E(v.image,!1,s.maxTextureSize);it=Ut(v,it);const gt=r.convert(v.format,v.colorSpace),I=r.convert(v.type);let et=w(v.internalFormat,gt,I,v.normalized,v.colorSpace,v.isVideoTexture);re(ot,v);let Q;const ht=v.mipmaps,ut=v.isVideoTexture!==!0,pt=xt.__version===void 0||st===!0,Lt=dt.dataReady,Wt=y(v,it);if(v.isDepthTexture)et=u(v.format===ai,v.type),pt&&(ut?e.texStorage2D(n.TEXTURE_2D,1,et,it.width,it.height):e.texImage2D(n.TEXTURE_2D,0,et,it.width,it.height,0,gt,I,null));else if(v.isDataTexture)if(ht.length>0){ut&&pt&&e.texStorage2D(n.TEXTURE_2D,Wt,et,ht[0].width,ht[0].height);for(let lt=0,Rt=ht.length;lt<Rt;lt++)Q=ht[lt],ut?Lt&&e.texSubImage2D(n.TEXTURE_2D,lt,0,0,Q.width,Q.height,gt,I,Q.data):e.texImage2D(n.TEXTURE_2D,lt,et,Q.width,Q.height,0,gt,I,Q.data);v.generateMipmaps=!1}else ut?(pt&&e.texStorage2D(n.TEXTURE_2D,Wt,et,it.width,it.height),Lt&&Te(v,it,gt,I)):e.texImage2D(n.TEXTURE_2D,0,et,it.width,it.height,0,gt,I,it.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){ut&&pt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Wt,et,ht[0].width,ht[0].height,it.depth);for(let lt=0,Rt=ht.length;lt<Rt;lt++)if(Q=ht[lt],v.format!==Ln)if(gt!==null)if(ut){if(Lt)if(v.layerUpdates.size>0){const Xt=Cl(Q.width,Q.height,v.format,v.type);for(const vt of v.layerUpdates){const oe=Q.data.subarray(vt*Xt/Q.data.BYTES_PER_ELEMENT,(vt+1)*Xt/Q.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,lt,0,0,vt,Q.width,Q.height,1,gt,oe)}}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,lt,0,0,0,Q.width,Q.height,it.depth,gt,Q.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,lt,et,Q.width,Q.height,it.depth,0,Q.data,0,0);else kt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ut?Lt&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,lt,0,0,0,Q.width,Q.height,it.depth,gt,I,Q.data):e.texImage3D(n.TEXTURE_2D_ARRAY,lt,et,Q.width,Q.height,it.depth,0,gt,I,Q.data);v.layerUpdates.size>0&&v.clearLayerUpdates()}else{ut&&pt&&e.texStorage2D(n.TEXTURE_2D,Wt,et,ht[0].width,ht[0].height);for(let lt=0,Rt=ht.length;lt<Rt;lt++)Q=ht[lt],v.format!==Ln?gt!==null?ut?Lt&&e.compressedTexSubImage2D(n.TEXTURE_2D,lt,0,0,Q.width,Q.height,gt,Q.data):e.compressedTexImage2D(n.TEXTURE_2D,lt,et,Q.width,Q.height,0,Q.data):kt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ut?Lt&&e.texSubImage2D(n.TEXTURE_2D,lt,0,0,Q.width,Q.height,gt,I,Q.data):e.texImage2D(n.TEXTURE_2D,lt,et,Q.width,Q.height,0,gt,I,Q.data)}else if(v.isDataArrayTexture)if(ut){if(pt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Wt,et,it.width,it.height,it.depth),Lt)if(v.layerUpdates.size>0){const lt=Cl(it.width,it.height,v.format,v.type);for(const Rt of v.layerUpdates){const Xt=it.data.subarray(Rt*lt/it.data.BYTES_PER_ELEMENT,(Rt+1)*lt/it.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Rt,it.width,it.height,1,gt,I,Xt)}v.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,it.width,it.height,it.depth,gt,I,it.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,et,it.width,it.height,it.depth,0,gt,I,it.data);else if(v.isData3DTexture)ut?(pt&&e.texStorage3D(n.TEXTURE_3D,Wt,et,it.width,it.height,it.depth),Lt&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,it.width,it.height,it.depth,gt,I,it.data)):e.texImage3D(n.TEXTURE_3D,0,et,it.width,it.height,it.depth,0,gt,I,it.data);else if(v.isFramebufferTexture){if(pt)if(ut)e.texStorage2D(n.TEXTURE_2D,Wt,et,it.width,it.height);else{let lt=it.width,Rt=it.height;for(let Xt=0;Xt<Wt;Xt++)e.texImage2D(n.TEXTURE_2D,Xt,et,lt,Rt,0,gt,I,null),lt>>=1,Rt>>=1}}else if(v.isHTMLTexture){if("texElementImage2D"in n){const lt=n.canvas;if(lt.hasAttribute("layoutsubtree")||lt.setAttribute("layoutsubtree","true"),it.parentNode!==lt){lt.appendChild(it),f.add(v),lt.onpaint=Rt=>{const Xt=Rt.changedElements;for(const vt of f)Xt.includes(vt.image)&&(vt.needsUpdate=!0)},lt.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,it);else{const Xt=n.RGBA,vt=n.RGBA,oe=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,Xt,vt,oe,it)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(ht.length>0){if(ut&&pt){const lt=Gt(ht[0]);e.texStorage2D(n.TEXTURE_2D,Wt,et,lt.width,lt.height)}for(let lt=0,Rt=ht.length;lt<Rt;lt++)Q=ht[lt],ut?Lt&&e.texSubImage2D(n.TEXTURE_2D,lt,0,0,gt,I,Q):e.texImage2D(n.TEXTURE_2D,lt,et,gt,I,Q);v.generateMipmaps=!1}else if(ut){if(pt){const lt=Gt(it);e.texStorage2D(n.TEXTURE_2D,Wt,et,lt.width,lt.height)}Lt&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,gt,I,it)}else e.texImage2D(n.TEXTURE_2D,0,et,gt,I,it);P(v)&&v.mipmapsAutoUpdate===!0&&T(ot),xt.__version=dt.version,v.onUpdate&&v.onUpdate(v)}A.__version=v.version}function Ge(A,v,X){if(v.image.length!==6)return;const ot=ne(A,v),st=v.source;e.bindTexture(n.TEXTURE_CUBE_MAP,A.__webglTexture,n.TEXTURE0+X);const dt=i.get(st);if(st.version!==dt.__version||ot===!0){e.activeTexture(n.TEXTURE0+X);const xt=ee.getPrimaries(ee.workingColorSpace),nt=v.colorSpace===si?null:ee.getPrimaries(v.colorSpace),it=v.colorSpace===si||xt===nt?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,v.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),e.pixelStorei(n.UNPACK_ALIGNMENT,v.unpackAlignment),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,it);const gt=v.isCompressedTexture||v.image[0].isCompressedTexture,I=v.image[0]&&v.image[0].isDataTexture,et=[];for(let vt=0;vt<6;vt++)!gt&&!I?et[vt]=E(v.image[vt],!0,s.maxCubemapSize):et[vt]=I?v.image[vt].image:v.image[vt],et[vt]=Ut(v,et[vt]);const Q=et[0],ht=r.convert(v.format,v.colorSpace),ut=r.convert(v.type);let pt=w(v.internalFormat,ht,ut,v.normalized,v.colorSpace);const Lt=v.isVideoTexture!==!0,Wt=dt.__version===void 0||ot===!0,lt=st.dataReady;let Rt=y(v,Q);re(n.TEXTURE_CUBE_MAP,v);let Xt;if(v.isDepthTexture){if(pt=u(v.format===ai,v.type),Wt)if(Lt)e.texStorage2D(n.TEXTURE_CUBE_MAP,1,pt,Q.width,Q.height);else for(let vt=0;vt<6;vt++)e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,pt,Q.width,Q.height,0,ht,ut,null)}else if(gt){Lt&&Wt&&e.texStorage2D(n.TEXTURE_CUBE_MAP,Rt,pt,Q.width,Q.height);for(let vt=0;vt<6;vt++){Xt=et[vt].mipmaps;for(let oe=0;oe<Xt.length;oe++){const fe=Xt[oe];v.format!==Ln?ht!==null?Lt?lt&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+vt,oe,0,0,fe.width,fe.height,ht,fe.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+vt,oe,pt,fe.width,fe.height,0,fe.data):kt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Lt?lt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+vt,oe,0,0,fe.width,fe.height,ht,ut,fe.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+vt,oe,pt,fe.width,fe.height,0,ht,ut,fe.data)}}}else{if(Xt=v.mipmaps,Lt&&Wt){Xt.length>0&&Rt++;const vt=Gt(et[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,Rt,pt,vt.width,vt.height)}for(let vt=0;vt<6;vt++)if(I){Lt?lt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,0,0,et[vt].width,et[vt].height,ht,ut,et[vt].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,pt,et[vt].width,et[vt].height,0,ht,ut,et[vt].data);for(let oe=0;oe<Xt.length;oe++){const nn=Xt[oe].image[vt].image;Lt?lt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+vt,oe+1,0,0,nn.width,nn.height,ht,ut,nn.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+vt,oe+1,pt,nn.width,nn.height,0,ht,ut,nn.data)}}else{Lt?lt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,0,0,ht,ut,et[vt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,pt,ht,ut,et[vt]);for(let oe=0;oe<Xt.length;oe++){const fe=Xt[oe];Lt?lt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+vt,oe+1,0,0,ht,ut,fe.image[vt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+vt,oe+1,pt,ht,ut,fe.image[vt])}}}P(v)&&v.mipmapsAutoUpdate===!0&&T(n.TEXTURE_CUBE_MAP),dt.__version=st.version,v.onUpdate&&v.onUpdate(v)}A.__version=v.version}function me(A,v,X,ot,st,dt){const xt=r.convert(X.format,X.colorSpace),nt=r.convert(X.type),it=w(X.internalFormat,xt,nt,X.normalized,X.colorSpace),gt=i.get(v),I=i.get(X);if(I.__renderTarget=v,!gt.__hasExternalTextures){const et=Math.max(1,v.width>>dt),Q=Math.max(1,v.height>>dt);st===n.TEXTURE_3D||st===n.TEXTURE_2D_ARRAY?e.texImage3D(st,dt,it,et,Q,v.depth,0,xt,nt,null):e.texImage2D(st,dt,it,et,Q,0,xt,nt,null)}e.bindFramebuffer(n.FRAMEBUFFER,A),ft(v)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ot,st,I.__webglTexture,0,he(v)):(st===n.TEXTURE_2D||st>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&st<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,ot,st,I.__webglTexture,dt),e.bindFramebuffer(n.FRAMEBUFFER,null)}function on(A,v,X){if(n.bindRenderbuffer(n.RENDERBUFFER,A),v.depthBuffer){const ot=v.depthTexture,st=ot&&ot.isDepthTexture?ot.type:null,dt=u(v.stencilBuffer,st),xt=v.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;ft(v)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,he(v),dt,v.width,v.height):X?n.renderbufferStorageMultisample(n.RENDERBUFFER,he(v),dt,v.width,v.height):n.renderbufferStorage(n.RENDERBUFFER,dt,v.width,v.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,xt,n.RENDERBUFFER,A)}else{const ot=v.textures;for(let st=0;st<ot.length;st++){const dt=ot[st],xt=r.convert(dt.format,dt.colorSpace),nt=r.convert(dt.type),it=w(dt.internalFormat,xt,nt,dt.normalized,dt.colorSpace);ft(v)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,he(v),it,v.width,v.height):X?n.renderbufferStorageMultisample(n.RENDERBUFFER,he(v),it,v.width,v.height):n.renderbufferStorage(n.RENDERBUFFER,it,v.width,v.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function ve(A,v,X){const ot=v.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(n.FRAMEBUFFER,A),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const st=i.get(v.depthTexture);st.__renderTarget=v;const dt=ot?v.depthTexture.image[0]:v.depthTexture.image;(!st.__webglTexture||dt.width!==v.width||dt.height!==v.height)&&(dt.width=v.width,dt.height=v.height,v.depthTexture.needsUpdate=!0),ot?Mt(v.depthTexture,0):mt(v.depthTexture,0);const xt=st.__webglTexture,nt=he(v),it=ot?n.TEXTURE_CUBE_MAP_POSITIVE_X+X:n.TEXTURE_2D,gt=v.depthTexture.format===ai?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(v.depthTexture.format===li)ft(v)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,gt,it,xt,0,nt):n.framebufferTexture2D(n.FRAMEBUFFER,gt,it,xt,0);else if(v.depthTexture.format===ai)ft(v)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,gt,it,xt,0,nt):n.framebufferTexture2D(n.FRAMEBUFFER,gt,it,xt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function De(A){const v=i.get(A),X=A.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==A.depthTexture){const ot=A.depthTexture;if(v.__depthDisposeCallback&&v.__depthDisposeCallback(),ot){const st=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,ot.removeEventListener("dispose",st)};ot.addEventListener("dispose",st),v.__depthDisposeCallback=st}v.__boundDepthTexture=ot}if(A.depthTexture&&!v.__autoAllocateDepthBuffer)if(X)for(let ot=0;ot<6;ot++)ve(v.__webglFramebuffer[ot],A,ot);else A.texture.mipmaps.length>0?ve(v.__webglFramebuffer[0],A,0):ve(v.__webglFramebuffer,A,0);else if(X){v.__webglDepthbuffer=[];for(let ot=0;ot<6;ot++)if(e.bindFramebuffer(n.FRAMEBUFFER,v.__webglFramebuffer[ot]),v.__webglDepthbuffer[ot]===void 0)v.__webglDepthbuffer[ot]=n.createRenderbuffer(),on(v.__webglDepthbuffer[ot],A,!1);else{const st=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,dt=v.__webglDepthbuffer[ot];n.bindRenderbuffer(n.RENDERBUFFER,dt),n.framebufferRenderbuffer(n.FRAMEBUFFER,st,n.RENDERBUFFER,dt)}}else if(A.texture.mipmaps.length>0?e.bindFramebuffer(n.FRAMEBUFFER,v.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=n.createRenderbuffer(),on(v.__webglDepthbuffer,A,!1);else{const st=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,dt=v.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,dt),n.framebufferRenderbuffer(n.FRAMEBUFFER,st,n.RENDERBUFFER,dt)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function Oe(A,v,X){const ot=i.get(A);v!==void 0&&me(ot.__webglFramebuffer,A,A.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),X!==void 0&&De(A)}function $e(A){const v=A.texture,X=i.get(A),ot=i.get(v);A.addEventListener("dispose",V),z(A);const st=A.textures,dt=A.isWebGLCubeRenderTarget===!0,xt=st.length>1;if(xt||(ot.__webglTexture===void 0&&(ot.__webglTexture=n.createTexture()),ot.__version=v.version,a.memory.textures++),dt){X.__webglFramebuffer=[];for(let nt=0;nt<6;nt++)if(v.mipmaps.length>0){X.__webglFramebuffer[nt]=[];for(let it=0;it<v.mipmaps.length;it++)X.__webglFramebuffer[nt][it]=n.createFramebuffer()}else X.__webglFramebuffer[nt]=n.createFramebuffer()}else{if(v.mipmaps.length>0){X.__webglFramebuffer=[];for(let nt=0;nt<v.mipmaps.length;nt++)X.__webglFramebuffer[nt]=n.createFramebuffer()}else X.__webglFramebuffer=n.createFramebuffer();if(xt)for(let nt=0,it=st.length;nt<it;nt++){const gt=i.get(st[nt]);gt.__webglTexture===void 0&&(gt.__webglTexture=n.createTexture(),a.memory.textures++)}if(A.samples>0&&ft(A)===!1){X.__webglMultisampledFramebuffer=n.createFramebuffer(),X.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,X.__webglMultisampledFramebuffer);for(let nt=0;nt<st.length;nt++){const it=st[nt];X.__webglColorRenderbuffer[nt]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,X.__webglColorRenderbuffer[nt]);const gt=r.convert(it.format,it.colorSpace),I=r.convert(it.type),et=w(it.internalFormat,gt,I,it.normalized,it.colorSpace,A.isXRRenderTarget===!0),Q=he(A);n.renderbufferStorageMultisample(n.RENDERBUFFER,Q,et,A.width,A.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+nt,n.RENDERBUFFER,X.__webglColorRenderbuffer[nt])}n.bindRenderbuffer(n.RENDERBUFFER,null),A.depthBuffer&&(X.__webglDepthRenderbuffer=n.createRenderbuffer(),on(X.__webglDepthRenderbuffer,A,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(dt){e.bindTexture(n.TEXTURE_CUBE_MAP,ot.__webglTexture),re(n.TEXTURE_CUBE_MAP,v);for(let nt=0;nt<6;nt++)if(v.mipmaps.length>0)for(let it=0;it<v.mipmaps.length;it++)me(X.__webglFramebuffer[nt][it],A,v,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+nt,it);else me(X.__webglFramebuffer[nt],A,v,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0);P(v)?T(n.TEXTURE_CUBE_MAP):v.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,v.mipmaps.length-1),e.unbindTexture()}else if(xt){for(let nt=0,it=st.length;nt<it;nt++){const gt=st[nt],I=i.get(gt);let et=n.TEXTURE_2D;(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(et=A.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(et,I.__webglTexture),re(et,gt),me(X.__webglFramebuffer,A,gt,n.COLOR_ATTACHMENT0+nt,et,0),P(gt)&&T(et)}e.unbindTexture()}else{let nt=n.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(nt=A.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(nt,ot.__webglTexture),re(nt,v),v.mipmaps.length>0)for(let it=0;it<v.mipmaps.length;it++)me(X.__webglFramebuffer[it],A,v,n.COLOR_ATTACHMENT0,nt,it);else me(X.__webglFramebuffer,A,v,n.COLOR_ATTACHMENT0,nt,0);P(v)?T(nt):v.mipmaps.length>0&&n.texParameteri(nt,n.TEXTURE_MAX_LEVEL,v.mipmaps.length-1),e.unbindTexture()}A.depthBuffer&&De(A)}function G(A){const v=A.textures;for(let X=0,ot=v.length;X<ot;X++){const st=v[X];if(P(st)&&st.mipmapsAutoUpdate===!0){const dt=R(A),xt=i.get(st).__webglTexture;e.bindTexture(dt,xt),T(dt),e.unbindTexture()}}}const Me=[];function de(A){if(A.samples>0){if(ft(A)===!1){const v=A.textures,X=A.width,ot=A.height;let st=n.COLOR_BUFFER_BIT;const dt=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,xt=i.get(A),nt=v.length>1;if(nt)for(let gt=0;gt<v.length;gt++)e.bindFramebuffer(n.FRAMEBUFFER,xt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+gt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,xt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+gt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,xt.__webglMultisampledFramebuffer),A.texture.mipmaps.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,xt.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,xt.__webglFramebuffer);for(let gt=0;gt<v.length;gt++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(st|=n.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(st|=n.STENCIL_BUFFER_BIT)),nt){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,xt.__webglColorRenderbuffer[gt]);const I=i.get(v[gt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,I,0)}n.blitFramebuffer(0,0,X,ot,0,0,X,ot,st,n.NEAREST),l===!0&&(Me.length=0,Me.push(n.COLOR_ATTACHMENT0+gt),A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&Me.push(dt),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Me))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),nt)for(let gt=0;gt<v.length;gt++){e.bindFramebuffer(n.FRAMEBUFFER,xt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+gt,n.RENDERBUFFER,xt.__webglColorRenderbuffer[gt]);const I=i.get(v[gt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,xt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+gt,n.TEXTURE_2D,I,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,xt.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&l){const v=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[v])}}}function he(A){return Math.min(s.maxSamples,A.samples)}function ft(A){const v=i.get(A);return A.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function ye(A){const v=a.render.frame;d.get(A)!==v&&(d.set(A,v),A.update())}function Ut(A,v){const X=A.colorSpace,ot=A.format,st=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||X!==Lr&&X!==si&&(ee.getTransfer(X)===ue?(ot!==Ln||st!==fn)&&kt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ae("WebGLTextures: Unsupported texture color space:",X)),v}function Gt(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(c.width=A.naturalWidth||A.width,c.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(c.width=A.displayWidth,c.height=A.displayHeight):(c.width=A.width,c.height=A.height),c}this.allocateTextureUnit=At,this.resetTextureUnits=tt,this.getTextureUnits=rt,this.setTextureUnits=bt,this.setTexture2D=mt,this.setTexture2DArray=Tt,this.setTexture3D=Dt,this.setTextureCube=Mt,this.rebindTextures=Oe,this.setupRenderTarget=$e,this.updateRenderTargetMipmap=G,this.updateMultisampleRenderTarget=de,this.setupDepthRenderbuffer=De,this.setupFrameBufferTexture=me,this.useMultisampledRTT=ft,this.dispose=Y}function K0(n,t){function e(i,s=si){let r;const a=ee.getTransfer(s);if(i===fn)return n.UNSIGNED_BYTE;if(i===wo)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Ro)return n.UNSIGNED_SHORT_5_5_5_1;if(i===vc)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Mc)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===_c)return n.BYTE;if(i===xc)return n.SHORT;if(i===Cs)return n.UNSIGNED_SHORT;if(i===Ao)return n.INT;if(i===Nn)return n.UNSIGNED_INT;if(i===Pn)return n.FLOAT;if(i===Un)return n.HALF_FLOAT;if(i===Sc)return n.ALPHA;if(i===yc)return n.RGB;if(i===Ln)return n.RGBA;if(i===li)return n.DEPTH_COMPONENT;if(i===ai)return n.DEPTH_STENCIL;if(i===Ec)return n.RED;if(i===Co)return n.RED_INTEGER;if(i===bi)return n.RG;if(i===Po)return n.RG_INTEGER;if(i===Lo)return n.RGBA_INTEGER;if(i===Sr||i===yr||i===Er||i===br)if(a===ue)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Sr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===yr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Er)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===br)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Sr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===yr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Er)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===br)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Oa||i===Ba||i===za||i===Ga)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Oa)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Ba)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===za)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Ga)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===ka||i===Ha||i===Va||i===Wa||i===Xa||i===Cr||i===qa)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===ka||i===Ha)return a===ue?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Va)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===Wa)return r.COMPRESSED_R11_EAC;if(i===Xa)return r.COMPRESSED_SIGNED_R11_EAC;if(i===Cr)return r.COMPRESSED_RG11_EAC;if(i===qa)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Ya||i===Ka||i===Za||i===$a||i===Ja||i===Qa||i===ja||i===to||i===eo||i===no||i===io||i===so||i===ro||i===ao)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Ya)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Ka)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Za)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===$a)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Ja)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Qa)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===ja)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===to)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===eo)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===no)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===io)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===so)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===ro)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===ao)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===oo||i===lo||i===co)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===oo)return a===ue?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===lo)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===co)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===uo||i===ho||i===Pr||i===fo)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===uo)return r.COMPRESSED_RED_RGTC1_EXT;if(i===ho)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Pr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===fo)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Ji?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}const Z0=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,$0=`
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

}`;class J0{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const i=new Gc(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,i=new Ti({vertexShader:Z0,fragmentShader:$0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Et(new Re(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Q0 extends Ai{constructor(t,e){super();const i=this;let s=null,r=1,a=null,o="local-floor",l=1,c=null,d=null,f=null,h=null,p=null,_=null;const x=typeof XRWebGLBinding<"u",g=new J0,m={},E=e.getContextAttributes();let P=null,T=null;const R=[],w=[],u=new qt;let y=null,z=null;const N=new hn;N.viewport=new be;const B=new hn;B.viewport=new be;const V=[N,B],q=new ch;let D=null,Y=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(j){let mt=R[j];return mt===void 0&&(mt=new oa,R[j]=mt),mt.getTargetRaySpace()},this.getControllerGrip=function(j){let mt=R[j];return mt===void 0&&(mt=new oa,R[j]=mt),mt.getGripSpace()},this.getHand=function(j){let mt=R[j];return mt===void 0&&(mt=new oa,R[j]=mt),mt.getHandSpace()};function J(j){const mt=w.indexOf(j.inputSource);if(mt===-1)return;const Tt=R[mt];Tt!==void 0&&(Tt.update(j.inputSource,j.frame,c||a),Tt.dispatchEvent({type:j.type,data:j.inputSource}))}function F(){s.removeEventListener("select",J),s.removeEventListener("selectstart",J),s.removeEventListener("selectend",J),s.removeEventListener("squeeze",J),s.removeEventListener("squeezestart",J),s.removeEventListener("squeezeend",J),s.removeEventListener("end",F),s.removeEventListener("inputsourceschange",H);for(let j=0;j<R.length;j++){const mt=w[j];mt!==null&&(w[j]=null,R[j].disconnect(mt))}D=null,Y=null,g.reset();for(const j in m)delete m[j];if(t.setRenderTarget(P),p=null,h=null,f=null,s=null,T=null,At.stop(),i.isPresenting=!1,t.setPixelRatio(y),t.setSize(u.width,u.height,!1),z!==null){const j=z.camera;j.fov=z.fov,j.zoom=z.zoom,j.updateProjectionMatrix(),z=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(j){r=j,i.isPresenting===!0&&kt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(j){o=j,i.isPresenting===!0&&kt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(j){c=j},this.getBaseLayer=function(){return h!==null?h:p},this.getBinding=function(){return f===null&&x&&(f=new XRWebGLBinding(s,e)),f},this.getFrame=function(){return _},this.getSession=function(){return s},this.setSession=async function(j){if(s=j,s!==null){if(P=t.getRenderTarget(),s.addEventListener("select",J),s.addEventListener("selectstart",J),s.addEventListener("selectend",J),s.addEventListener("squeeze",J),s.addEventListener("squeezestart",J),s.addEventListener("squeezeend",J),s.addEventListener("end",F),s.addEventListener("inputsourceschange",H),E.xrCompatible!==!0&&await e.makeXRCompatible(),y=t.getPixelRatio(),t.getSize(u),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let Tt=null,Dt=null,Mt=null;E.depth&&(Mt=E.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Tt=E.stencil?ai:li,Dt=E.stencil?Ji:Nn);const zt={colorFormat:e.RGBA8,depthFormat:Mt,scaleFactor:r};f=this.getBinding(),h=f.createProjectionLayer(zt),s.updateRenderState({layers:[h]}),t.setPixelRatio(1),t.setSize(h.textureWidth,h.textureHeight,!1),T=new In(h.textureWidth,h.textureHeight,{format:Ln,type:fn,depthTexture:new ji(h.textureWidth,h.textureHeight,Dt,void 0,void 0,void 0,void 0,void 0,void 0,Tt),stencilBuffer:E.stencil,colorSpace:t.outputColorSpace,samples:E.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{const Tt={antialias:E.antialias,alpha:!0,depth:E.depth,stencil:E.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,e,Tt),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),T=new In(p.framebufferWidth,p.framebufferHeight,{format:Ln,type:fn,colorSpace:t.outputColorSpace,stencilBuffer:E.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}T.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),At.setContext(s),At.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function H(j){for(let mt=0;mt<j.removed.length;mt++){const Tt=j.removed[mt],Dt=w.indexOf(Tt);Dt>=0&&(w[Dt]=null,R[Dt].disconnect(Tt))}for(let mt=0;mt<j.added.length;mt++){const Tt=j.added[mt];let Dt=w.indexOf(Tt);if(Dt===-1){for(let zt=0;zt<R.length;zt++)if(zt>=w.length){w.push(Tt),Dt=zt;break}else if(w[zt]===null){w[zt]=Tt,Dt=zt;break}if(Dt===-1)break}const Mt=R[Dt];Mt&&Mt.connect(Tt)}}function k(j,mt){mt===null?j.matrixWorld.copy(j.matrix):j.matrixWorld.multiplyMatrices(mt.matrixWorld,j.matrix),j.matrixWorldInverse.copy(j.matrixWorld).invert()}this.updateCamera=function(j){if(s===null)return;let mt=j.near,Tt=j.far;g.texture!==null&&(g.depthNear>0&&(mt=g.depthNear),g.depthFar>0&&(Tt=g.depthFar)),q.near=B.near=N.near=mt,q.far=B.far=N.far=Tt,(D!==q.near||Y!==q.far)&&(s.updateRenderState({depthNear:q.near,depthFar:q.far}),D=q.near,Y=q.far),q.layers.mask=j.layers.mask|6,N.layers.mask=q.layers.mask&-5,B.layers.mask=q.layers.mask&-3;const Dt=j.parent,Mt=q.cameras;k(q,Dt);for(let zt=0;zt<Mt.length;zt++)k(Mt[zt],Dt);q.projectionMatrix.copy(N.projectionMatrix),q.projectionMatrixInverse.copy(N.projectionMatrixInverse),z===null&&j.isPerspectiveCamera&&(z={camera:j,fov:j.fov,zoom:j.zoom}),tt(j,q,Dt)};function tt(j,mt,Tt){Tt===null?j.matrix.copy(mt.matrixWorld):(j.matrix.copy(Tt.matrixWorld),j.matrix.invert(),j.matrix.multiply(mt.matrixWorld)),j.matrix.decompose(j.position,j.quaternion,j.scale),j.updateMatrixWorld(!0),j.projectionMatrix.copy(mt.projectionMatrix),j.projectionMatrixInverse.copy(mt.projectionMatrixInverse),j.isPerspectiveCamera&&(j.fov=Qi*2*Math.atan(1/j.projectionMatrix.elements[5]),j.zoom=1)}this.getCamera=function(){return q},this.getFoveation=function(){if(!(h===null&&p===null))return l},this.setFoveation=function(j){l=j,h!==null&&(h.fixedFoveation=j),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=j)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(q)},this.getCameraTexture=function(j){return m[j]};let rt=null;function bt(j,mt){if(d=mt.getViewerPose(c||a),_=mt,d!==null){const Tt=d.views;p!==null&&(t.setRenderTargetFramebuffer(T,p.framebuffer),t.setRenderTarget(T));let Dt=!1;Tt.length!==q.cameras.length&&(q.cameras.length=0,Dt=!0);for(let Nt=0;Nt<Tt.length;Nt++){const re=Tt[Nt];let ne=null;if(p!==null)ne=p.getViewport(re);else{const Te=f.getViewSubImage(h,re);ne=Te.viewport,Nt===0&&(t.setRenderTargetTextures(T,Te.colorTexture,Te.depthStencilTexture),t.setRenderTarget(T))}let Zt=V[Nt];Zt===void 0&&(Zt=new hn,Zt.layers.enable(Nt),Zt.viewport=new be,V[Nt]=Zt),Zt.matrix.fromArray(re.transform.matrix),Zt.matrix.decompose(Zt.position,Zt.quaternion,Zt.scale),Zt.projectionMatrix.fromArray(re.projectionMatrix),Zt.projectionMatrixInverse.copy(Zt.projectionMatrix).invert(),Zt.viewport.set(ne.x,ne.y,ne.width,ne.height),Nt===0&&(q.matrix.copy(Zt.matrix),q.matrix.decompose(q.position,q.quaternion,q.scale)),Dt===!0&&q.cameras.push(Zt)}const Mt=s.enabledFeatures;if(Mt&&Mt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){f=i.getBinding();const Nt=f.getDepthInformation(Tt[0]);Nt&&Nt.isValid&&Nt.texture&&g.init(Nt,s.renderState)}if(Mt&&Mt.includes("camera-access")&&x){t.state.unbindTexture(),f=i.getBinding();for(let Nt=0;Nt<Tt.length;Nt++){const re=Tt[Nt].camera;if(re){let ne=m[re];ne||(ne=new Gc,m[re]=ne);const Zt=f.getCameraImage(re);ne.sourceTexture=Zt}}}}for(let Tt=0;Tt<R.length;Tt++){const Dt=w[Tt],Mt=R[Tt];Dt!==null&&Mt!==void 0&&Mt.update(Dt,mt,c||a)}rt&&rt(j,mt),mt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:mt}),_=null}const At=new qc;At.setAnimationLoop(bt),this.setAnimationLoop=function(j){rt=j},this.dispose=function(){}}}const j0=new xe,nu=new Vt;nu.set(-1,0,0,0,1,0,0,0,1);function tg(n,t){function e(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function i(g,m){m.color.getRGB(g.fogColor.value,kc(n)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function s(g,m,E,P,T){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(g,m):m.isMeshLambertMaterial?(r(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(g,m),f(g,m)):m.isMeshPhongMaterial?(r(g,m),d(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(g,m),h(g,m),m.isMeshPhysicalMaterial&&p(g,m,T)):m.isMeshMatcapMaterial?(r(g,m),_(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),x(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(a(g,m),m.isLineDashedMaterial&&o(g,m)):m.isPointsMaterial?l(g,m,E,P):m.isSpriteMaterial?c(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,e(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===an&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,e(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===an&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,e(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,e(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);const E=t.get(m),P=E.envMap,T=E.envMapRotation;P&&(g.envMap.value=P,g.envMapRotation.value.setFromMatrix4(j0.makeRotationFromEuler(T)).transpose(),P.isCubeTexture&&P.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(nu),g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,g.aoMapTransform))}function a(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform))}function o(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function l(g,m,E,P){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*E,g.scale.value=P*.5,m.map&&(g.map.value=m.map,e(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function c(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function d(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function f(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function h(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function p(g,m,E){g.ior.value=m.ior,m.diffuseRoughness>0&&(g.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=m.diffuseRoughnessMap,e(m.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===an&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.retroreflectivity>0&&(g.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=E.texture,g.transmissionSamplerSize.value.set(E.width,E.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,g.specularIntensityMapTransform))}function _(g,m){m.matcap&&(g.matcap.value=m.matcap)}function x(g,m){const E=t.get(m).light;g.referencePosition.value.setFromMatrixPosition(E.matrixWorld),g.nearDistance.value=E.shadow.camera.near,g.farDistance.value=E.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function eg(n,t,e,i){let s={},r={};function a(E,P){const T=P.program;i.uniformBlockBinding(E,T,s[E.id])}function o(E,P){let T=s[E.id];T===void 0&&(_(E),T=l(E),s[E.id]=T,E.addEventListener("dispose",g));const R=P.program;i.updateUBOMapping(E,R);const w=t.render.frame;r[E.id]!==w&&(c(E),r[E.id]=w)}function l(E){const P=n.createBuffer(),T=E.__size,R=E.usage;return n.bindBuffer(n.UNIFORM_BUFFER,P),n.bufferData(n.UNIFORM_BUFFER,T,R),n.bindBuffer(n.UNIFORM_BUFFER,null),P}function c(E){const P=s[E.id],T=E.uniforms,R=E.__cache;n.bindBuffer(n.UNIFORM_BUFFER,P);for(let w=0,u=T.length;w<u;w++){const y=T[w];if(Array.isArray(y))for(let z=0,N=y.length;z<N;z++)d(y[z],w,z,R);else d(y,w,0,R)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function d(E,P,T,R){if(h(E,P,T,R)===!0){const w=E.__offset,u=E.value;if(Array.isArray(u)){let y=0;for(let z=0;z<u.length;z++){const N=u[z],B=x(N,!0);f(N,E.__data,y),y+=B.storage/Float32Array.BYTES_PER_ELEMENT}}else f(u,E.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,w,E.__data)}}function f(E,P,T){typeof E=="number"||typeof E=="boolean"?P[T]=E:E.isMatrix3?(P[T]=E.elements[0],P[T+1]=E.elements[1],P[T+2]=E.elements[2],P[T+3]=0,P[T+4]=E.elements[3],P[T+5]=E.elements[4],P[T+6]=E.elements[5],P[T+7]=0,P[T+8]=E.elements[6],P[T+9]=E.elements[7],P[T+10]=E.elements[8],P[T+11]=0):ArrayBuffer.isView(E)?P.set(E.subarray(0,P.length-T),T):E.toArray(P,T)}function h(E,P,T,R){const w=E.value,u=P+"_"+T;if(Array.isArray(w)){R[u]===void 0&&(R[u]=[]);const y=R[u];let z=!1;for(let N=0;N<w.length;N++)p(w[N],y,N)===!0&&(z=!0);return z}return p(w,R,u)}function p(E,P,T){if(P[T]===void 0)return typeof E=="number"||typeof E=="boolean"?P[T]=E:ArrayBuffer.isView(E)?P[T]=E.slice():P[T]=E.clone(),!0;{const R=P[T];if(typeof E=="number"||typeof E=="boolean"){if(R!==E)return P[T]=E,!0}else{if(ArrayBuffer.isView(E))return!0;if(R.equals(E)===!1)return R.copy(E),!0}}return!1}function _(E){const P=E.uniforms;let T=0;const R=16;for(let u=0,y=P.length;u<y;u++){const z=Array.isArray(P[u])?P[u]:[P[u]];for(let N=0,B=z.length;N<B;N++){const V=z[N],q=Array.isArray(V.value)?V.value:[V.value],D=Array.isArray(P[u])||Array.isArray(V.value);let Y=T;for(let F=0,H=q.length;F<H;F++){const k=q[F],tt=x(k,D),rt=T%R,bt=rt%tt.boundary,At=rt+bt;T+=bt,At!==0&&R-At<tt.storage&&(T+=R-At),F===0&&(Y=T),T+=tt.storage}const J=V.type==="int"?Int32Array:V.type==="uint"?Uint32Array:Float32Array;V.__data=new J((T-Y)/Float32Array.BYTES_PER_ELEMENT),V.__offset=Y}}const w=T%R;return w>0&&(T+=R-w),E.__size=T,E.__cache={},this}function x(E,P){const T={boundary:0,storage:0};return typeof E=="number"||typeof E=="boolean"?(T.boundary=4,T.storage=4):E.isVector2?(T.boundary=8,T.storage=8):E.isVector3||E.isColor?(T.boundary=16,T.storage=12):E.isVector4?(T.boundary=16,T.storage=16):E.isMatrix3?(T.boundary=16,T.storage=48):E.isMatrix4?(T.boundary=16,T.storage=64):E.isTexture?kt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(E)?(T.boundary=16,T.storage=E.byteLength):kt("WebGLRenderer: Unsupported uniform value type.",E),P===!0&&(T.boundary=16,T.storage=Math.ceil(T.storage/16)*16),T}function g(E){const P=E.target;P.removeEventListener("dispose",g),n.deleteBuffer(s[P.id]),delete s[P.id],delete r[P.id]}function m(){for(const E in s)n.deleteBuffer(s[E]);s={},r={}}return{bind:a,update:o,dispose:m}}const ng=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Rn=null;function ig(){return Rn===null&&(Rn=new Yd(ng,16,16,bi,Un),Rn.name="DFG_LUT",Rn.minFilter=rn,Rn.magFilter=rn,Rn.wrapS=Xn,Rn.wrapT=Xn,Rn.generateMipmaps=!1,Rn.needsUpdate=!0),Rn}class sg{constructor(t={}){const{canvas:e=od(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:h=!1,outputBufferType:p=fn}=t;this.isWebGLRenderer=!0;let _;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");_=i.getContextAttributes().alpha}else _=a;const x=p,g=new Set([Lo,Po,Co]),m=new Set([fn,Nn,Cs,Ji,wo,Ro]),E=new Uint32Array(4),P=new Int32Array(4),T={textures:[],min:[],max:[],resolution:[]};let R=null,w=null;const u=[],y=[];let z=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=qn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const N=this;let B=!1,V=null,q=null,D=null,Y=null;this._outputColorSpace=Ke;let J=0,F=0,H=null,k=-1,tt=null;const rt=new be,bt=new be;let At=null;const j=new Qt(0);let mt=0,Tt=e.width,Dt=e.height,Mt=1,zt=null,Se=null;const Nt=new be(0,0,Tt,Dt),re=new be(0,0,Tt,Dt);let ne=!1;const Zt=new Ls,Te=new Oo;let Ae=!1,Ge=!1;const me=new xe,on=new W,ve=new be,De={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Oe=!1;function $e(){return H===null?Mt:1}let G=i;function Me(M,O){return e.getContext(M,O)}let de,he,ft,ye,Ut,Gt,A,v,X,ot,st,dt,xt,nt,it,gt,I,et,Q,ht,ut,pt,Lt;try{const M={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:d,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Eo}`),e.addEventListener("webglcontextlost",Rt,!1),e.addEventListener("webglcontextrestored",Xt,!1),e.addEventListener("webglcontextcreationerror",vt,!1),G===null){const O="webgl2";if(G=Me(O,M),G===null)throw Me(O)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Wt()}catch(M){throw e.removeEventListener("webglcontextlost",Rt,!1),e.removeEventListener("webglcontextrestored",Xt,!1),e.removeEventListener("webglcontextcreationerror",vt,!1),ae("WebGLRenderer: "+M.message),M}function Wt(){de=new om(G),de.init(),ut=new K0(G,de),he=new $p(G,de,t,ut),ft=new q0(G,de),he.reversedDepthBuffer&&h&&ft.buffers.depth.setReversed(!0),q=G.createFramebuffer(),D=G.createFramebuffer(),Y=G.createFramebuffer(),ye=new um(G),Ut=new I0,Gt=new Y0(G,de,ft,Ut,he,ut,ye),A=new am(N),v=new dh(G),pt=new Kp(G,v),X=new lm(G,v,ye,pt),ot=new hm(G,X,v,pt,ye),et=new dm(G,he,Gt),it=new Jp(Ut),st=new L0(N,A,de,he,pt,it),dt=new tg(N,Ut),xt=new N0,nt=new G0(de),I=new Yp(N,A,ft,ot,_,l),gt=new X0(N,ot,he),Lt=new eg(G,ye,he,ft),Q=new Zp(G,de,ye),ht=new cm(G,de,ye),ye.programs=st.programs,N.capabilities=he,N.extensions=de,N.properties=Ut,N.renderLists=xt,N.shadowMap=gt,N.state=ft,N.info=ye}x!==fn&&(z=new pm(x,e.width,e.height,o,s,r));const lt=new Q0(N,G);this.xr=lt,this.getContext=function(){return G},this.getContextAttributes=function(){return G.getContextAttributes()},this.forceContextLoss=function(){const M=de.get("WEBGL_lose_context");M&&M.loseContext()},this.forceContextRestore=function(){const M=de.get("WEBGL_lose_context");M&&M.restoreContext()},this.getPixelRatio=function(){return Mt},this.setPixelRatio=function(M){M!==void 0&&(Mt=M,this.setSize(Tt,Dt,!1))},this.getSize=function(M){return M.set(Tt,Dt)},this.setSize=function(M,O,S=!0){if(lt.isPresenting){kt("WebGLRenderer: Can't change size while VR device is presenting.");return}Tt=M,Dt=O,e.width=Math.floor(M*Mt),e.height=Math.floor(O*Mt),S===!0&&(e.style.width=M+"px",e.style.height=O+"px"),z!==null&&z.setSize(e.width,e.height),this.setViewport(0,0,M,O)},this.getDrawingBufferSize=function(M){return M.set(Tt*Mt,Dt*Mt).floor()},this.setDrawingBufferSize=function(M,O,S){Tt=M,Dt=O,Mt=S,e.width=Math.floor(M*S),e.height=Math.floor(O*S),this.setViewport(0,0,M,O)},this.setEffects=function(M){if(x===fn){ae("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(M){for(let O=0;O<M.length;O++)if(M[O].isOutputPass===!0){kt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}z.setEffects(M||[])},this.getCurrentViewport=function(M){return M.copy(rt)},this.getViewport=function(M){return M.copy(Nt)},this.setViewport=function(M,O,S,b){M.isVector4?Nt.set(M.x,M.y,M.z,M.w):Nt.set(M,O,S,b),ft.viewport(rt.copy(Nt).multiplyScalar($e()).round())},this.getScissor=function(M){return M.copy(re)},this.setScissor=function(M,O,S,b){M.isVector4?re.set(M.x,M.y,M.z,M.w):re.set(M,O,S,b),ft.scissor(bt.copy(re).multiplyScalar($e()).round())},this.getScissorTest=function(){return ne},this.setScissorTest=function(M){ft.setScissorTest(ne=M)},this.setOpaqueSort=function(M){zt=M},this.setTransparentSort=function(M){Se=M},this.getClearColor=function(M){return M.copy(I.getClearColor())},this.setClearColor=function(){I.setClearColor(...arguments)},this.getClearAlpha=function(){return I.getClearAlpha()},this.setClearAlpha=function(){I.setClearAlpha(...arguments)},this.clear=function(M=!0,O=!0,S=!0){let b=0;if(M){let C=!1;if(H!==null){const U=H.texture.format;C=g.has(U)}if(C){const U=H.texture.type,$=m.has(U),K=I.getClearColor(),at=I.getClearAlpha(),ct=K.r,wt=K.g,Bt=K.b;$?(E[0]=ct,E[1]=wt,E[2]=Bt,E[3]=at,G.clearBufferuiv(G.COLOR,0,E)):(P[0]=ct,P[1]=wt,P[2]=Bt,P[3]=at,G.clearBufferiv(G.COLOR,0,P))}else b|=G.COLOR_BUFFER_BIT}O&&(b|=G.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),S&&(b|=G.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),b!==0&&G.clear(b)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(M){M.setRenderer(this),V=M},this.dispose=function(){e.removeEventListener("webglcontextlost",Rt,!1),e.removeEventListener("webglcontextrestored",Xt,!1),e.removeEventListener("webglcontextcreationerror",vt,!1),I.dispose(),xt.dispose(),nt.dispose(),Gt.dispose(),Ut.dispose(),A.dispose(),ot.dispose(),X.dispose(),pt.dispose(),Lt.dispose(),st.dispose(),lt.dispose(),lt.removeEventListener("sessionstart",An),lt.removeEventListener("sessionend",as),Fn.stop()};function Rt(M){M.preventDefault(),Nr("WebGLRenderer: Context Lost."),B=!0}function Xt(){Nr("WebGLRenderer: Context Restored."),B=!1;const M=ye.autoReset,O=gt.enabled,S=gt.autoUpdate,b=gt.needsUpdate,C=gt.type;Wt(),ye.autoReset=M,gt.enabled=O,gt.autoUpdate=S,gt.needsUpdate=b,gt.type=C}function vt(M){ae("WebGLRenderer: A WebGL context could not be created. Reason: ",M.statusMessage)}function oe(M){const O=M.target;O.removeEventListener("dispose",oe),fe(O)}function fe(M){nn(M),Ut.remove(M)}function nn(M){const O=Ut.get(M).programs;O!==void 0&&(O.forEach(function(S){st.releaseProgram(S)}),M.isShaderMaterial&&st.releaseShaderCache(M))}this.renderBufferDirect=function(M,O,S,b,C,U){O===null&&(O=De);const $=C.isMesh&&C.matrixWorld.determinantAffine()<0,K=Zr(M,O,S,b,C);ft.setMaterial(b,$);let at=S.index,ct=1;if(b.wireframe===!0){if(at=X.getWireframeAttribute(S),at===void 0)return;ct=2}const wt=S.drawRange,Bt=S.attributes.position;let yt=wt.start*ct,$t=(wt.start+wt.count)*ct;U!==null&&(yt=Math.max(yt,U.start*ct),$t=Math.min($t,(U.start+U.count)*ct)),at!==null?(yt=Math.max(yt,0),$t=Math.min($t,at.count)):Bt!=null&&(yt=Math.max(yt,0),$t=Math.min($t,Bt.count));const we=$t-yt;if(we<0||we===1/0)return;pt.setup(C,b,K,S,at);let ce,pe=Q;if(at!==null&&(ce=v.get(at),pe=ht,pe.setIndex(ce)),C.isMesh)b.wireframe===!0?(ft.setLineWidth(b.wireframeLinewidth*$e()),pe.setMode(G.LINES)):pe.setMode(G.TRIANGLES);else if(C.isLine){let We=b.linewidth;We===void 0&&(We=1),ft.setLineWidth(We*$e()),C.isLineSegments?pe.setMode(G.LINES):C.isLineLoop?pe.setMode(G.LINE_LOOP):pe.setMode(G.LINE_STRIP)}else C.isPoints?pe.setMode(G.POINTS):C.isSprite&&pe.setMode(G.TRIANGLES);if(C.isBatchedMesh)if(de.get("WEBGL_multi_draw"))pe.renderMultiDraw(C._multiDrawStarts,C._multiDrawCounts,C._multiDrawCount);else{const We=C._multiDrawStarts,Ct=C._multiDrawCounts,Je=C._multiDrawCount,le=at?v.get(at).bytesPerElement:1,_i=Ut.get(b).currentProgram.getUniforms();for(let Xe=0;Xe<Je;Xe++)_i.setValue(G,"_gl_DrawID",Xe),pe.render(We[Xe]/le,Ct[Xe])}else if(C.isInstancedMesh)pe.renderInstances(yt,we,C.count);else if(S.isInstancedBufferGeometry){const We=S._maxInstanceCount!==void 0?S._maxInstanceCount:1/0,Ct=Math.min(S.instanceCount,We);pe.renderInstances(yt,we,Ct)}else pe.render(yt,we)};function pi(M,O,S,b){V!==null&&M.isNodeMaterial&&V.setObject(b,M),Ae===!0&&it.setState(M,S,!1),M.transparent===!0&&M.side===yn&&M.forceSinglePass===!1?(M.side=an,M.needsUpdate=!0,$n(M,O,b),M.side=Ei,M.needsUpdate=!0,$n(M,O,b),M.side=yn):$n(M,O,b)}this.compile=function(M,O,S=null){S===null&&(S=M),V!==null&&V.renderStart(M,O,S),w=nt.get(S),w.init(O),y.push(w),S.traverseVisible(function(C){C.isLight&&C.layers.test(O.layers)&&(w.pushLight(C),C.castShadow&&w.pushShadow(C))}),M!==S&&M.traverseVisible(function(C){C.isLight&&C.layers.test(O.layers)&&(w.pushLight(C),C.castShadow&&w.pushShadow(C))}),w.setupLights(),V!==null&&V.updateLights(w.state.lightsArray),Ge=this.localClippingEnabled,Ae=it.init(this.clippingPlanes,Ge),Ae===!0&&it.setGlobalState(this.clippingPlanes,O),V!==null&&gt.render(w.state.shadowsArray,S,O);const b=new Set;return M.traverse(function(C){if(!(C.isMesh||C.isPoints||C.isLine||C.isSprite))return;const U=C.material;if(U)if(Array.isArray(U))for(let $=0;$<U.length;$++){const K=U[$];pi(K,S,O,C),b.add(K)}else pi(U,S,O,C),b.add(U)}),w=y.pop(),V!==null&&V.renderEnd(),b},this.compileAsync=function(M,O,S=null){const b=this.compile(M,O,S);return new Promise(C=>{function U(){if(b.forEach(function($){const at=Ut.get($).currentProgram;(at===void 0||at.isReady())&&b.delete($)}),b.size===0){C(M);return}setTimeout(U,10)}de.get("KHR_parallel_shader_compile")!==null?U():setTimeout(U,10)})};let rs=null;function Tn(M){rs&&rs(M)}function An(){Fn.stop()}function as(){Fn.start()}const Fn=new qc;Fn.setAnimationLoop(Tn),typeof self<"u"&&Fn.setContext(self),this.setAnimationLoop=function(M){rs=M,lt.setAnimationLoop(M),M===null?Fn.stop():Fn.start()},lt.addEventListener("sessionstart",An),lt.addEventListener("sessionend",as),this.render=function(M,O){if(O!==void 0&&O.isCamera!==!0){ae("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(B===!0)return;V!==null&&V.renderStart(M,O);const S=lt.enabled===!0&&lt.isPresenting===!0,b=z!==null&&(H===null||S)&&z.begin(N,H);if(M.matrixWorldAutoUpdate===!0&&M.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),lt.enabled===!0&&lt.isPresenting===!0&&(z===null||z.isCompositing()===!1)&&(lt.cameraAutoUpdate===!0&&lt.updateCamera(O),O=lt.getCamera()),M.isScene===!0&&M.onBeforeRender(N,M,O,H),w=nt.get(M,y.length),w.init(O),w.state.textureUnits=Gt.getTextureUnits(),y.push(w),me.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),O.isArrayCamera?Te.setFromArrayCamera(O):Zt.setFromProjectionMatrix(me,En,O.reversedDepth),Ge=this.localClippingEnabled,Ae=it.init(this.clippingPlanes,Ge),R=xt.get(M,u.length),R.init(),u.push(R),this.info.render.frame++,lt.enabled===!0&&lt.isPresenting===!0){const $=N.xr.getDepthSensingMesh();$!==null&&On($,O,-1/0,N.sortObjects)}On(M,O,0,N.sortObjects),R.finish(),V!==null&&V.updateLights(w.state.lightsArray),N.sortObjects===!0&&R.sort(zt,Se),Oe=lt.enabled===!1||lt.isPresenting===!1||lt.hasDepthSensing()===!1,Oe&&I.addToRenderList(R,M),this.info.autoReset===!0&&this.info.reset(),Ae===!0&&it.beginShadows();const C=w.state.shadowsArray;if(gt.render(C,M,O),Ae===!0&&it.endShadows(),(b&&z.hasRenderPass())===!1){const $=R.opaque,K=R.transmissive;if(w.setupLights(),O.isArrayCamera){const at=O.cameras;if(K.length>0)for(let ct=0,wt=at.length;ct<wt;ct++){const Bt=at[ct];Vs($,K,M,Bt)}Oe&&I.render(M);for(let ct=0,wt=at.length;ct<wt;ct++){const Bt=at[ct];Hs(R,M,Bt,Bt.viewport)}}else K.length>0&&Vs($,K,M,O),Oe&&I.render(M),Hs(R,M,O)}H!==null&&F===0&&(Gt.updateMultisampleRenderTarget(H),Gt.updateRenderTargetMipmap(H)),b&&z.end(N),M.isScene===!0&&M.onAfterRender(N,M,O),pt.resetDefaultState(),k=-1,tt=null,y.pop(),y.length>0?(w=y[y.length-1],Gt.setTextureUnits(w.state.textureUnits),Ae===!0&&it.setGlobalState(N.clippingPlanes,w.state.camera)):w=null,u.pop(),u.length>0?R=u[u.length-1]:R=null,V!==null&&V.renderEnd()};function On(M,O,S,b){if(M.visible===!1)return;if(M.layers.test(O.layers)){if(M.isGroup)S=M.renderOrder;else if(M.isLOD)M.autoUpdate===!0&&M.update(O);else if(M.isLight)w.pushLight(M),M.castShadow&&w.pushShadow(M);else if(M.isSprite){const $=O.isArrayCamera?Te:Zt;if(!M.frustumCulled||M.intersectsFrustum($)){b&&ve.setFromMatrixPosition(M.matrixWorld).applyMatrix4(me);const K=ot.update(M),at=M.material;at.visible&&R.push(M,K,at,S,ve.z,null,O)}}else if(M.isMesh||M.isLine||M.isPoints){const $=O.isArrayCamera?Te:Zt;if(!M.frustumCulled||M.intersectsFrustum($)){const K=ot.update(M),at=M.material;if(b&&(M.boundingSphere!==void 0?(M.boundingSphere===null&&M.computeBoundingSphere(),ve.copy(M.boundingSphere.center)):(K.boundingSphere===null&&K.computeBoundingSphere(),ve.copy(K.boundingSphere.center)),ve.applyMatrix4(M.matrixWorld).applyMatrix4(me)),Array.isArray(at)){const ct=K.groups;for(let wt=0,Bt=ct.length;wt<Bt;wt++){const yt=ct[wt],$t=at[yt.materialIndex];$t&&$t.visible&&R.push(M,K,$t,S,ve.z,yt,O)}}else at.visible&&R.push(M,K,at,S,ve.z,null,O)}}}const U=M.children;for(let $=0,K=U.length;$<K;$++)On(U[$],O,S,b)}function Hs(M,O,S,b){const{opaque:C,transmissive:U,transparent:$}=M;w.setupLightsView(S),Ae===!0&&it.setGlobalState(N.clippingPlanes,S),b&&ft.viewport(rt.copy(b)),C.length>0&&mi(C,O,S),U.length>0&&mi(U,O,S),$.length>0&&mi($,O,S),ft.buffers.depth.setTest(!0),ft.buffers.depth.setMask(!0),ft.buffers.color.setMask(!0),ft.setPolygonOffset(!1)}function Vs(M,O,S,b){if((S.isScene===!0?S.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[b.id]===void 0){const yt=de.has("EXT_color_buffer_half_float")||de.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[b.id]=new In(1,1,{generateMipmaps:!0,type:yt?Un:fn,minFilter:ri,samples:Math.max(4,he.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ee.workingColorSpace})}const U=w.state.transmissionRenderTarget[b.id],$=b.viewport||rt;U.setSize($.z*N.transmissionResolutionScale,$.w*N.transmissionResolutionScale);const K=N.getRenderTarget(),at=N.getActiveCubeFace(),ct=N.getActiveMipmapLevel();N.setRenderTarget(U),N.getClearColor(j),mt=N.getClearAlpha(),mt<1&&N.setClearColor(16777215,.5),N.clear(),Oe&&I.render(S);const wt=N.toneMapping;N.toneMapping=qn;const Bt=b.viewport;if(b.viewport!==void 0&&(b.viewport=void 0),w.setupLightsView(b),Ae===!0&&it.setGlobalState(N.clippingPlanes,b),mi(M,S,b),Gt.updateMultisampleRenderTarget(U),Gt.updateRenderTargetMipmap(U),de.has("WEBGL_multisampled_render_to_texture")===!1){let yt=!1;for(let $t=0,we=O.length;$t<we;$t++){const ce=O[$t],{object:pe,geometry:We,material:Ct,group:Je}=ce;if(Ct.side===yn&&pe.layers.test(b.layers)){const le=Ct.side;Ct.side=an,Ct.needsUpdate=!0,Ci(pe,S,b,We,Ct,Je),Ct.side=le,Ct.needsUpdate=!0,yt=!0}}yt===!0&&(Gt.updateMultisampleRenderTarget(U),Gt.updateRenderTargetMipmap(U))}N.setRenderTarget(K,at,ct),N.setClearColor(j,mt),Bt!==void 0&&(b.viewport=Bt),N.toneMapping=wt}function mi(M,O,S){const b=O.isScene===!0?O.overrideMaterial:null;for(let C=0,U=M.length;C<U;C++){const $=M[C],{object:K,geometry:at,group:ct}=$;let wt=$.material;wt.allowOverride===!0&&b!==null&&(wt=b),K.layers.test(S.layers)&&Ci(K,O,S,at,wt,ct)}}function Ci(M,O,S,b,C,U){V!==null&&C.isNodeMaterial&&V.setObject(M,C),M.onBeforeRender(N,O,S,b,C,U),M.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,M.matrixWorld),M.normalMatrix.getNormalMatrix(M.modelViewMatrix),C.onBeforeRender(N,O,S,b,M,U),C.transparent===!0&&C.side===yn&&C.forceSinglePass===!1?(C.side=an,C.needsUpdate=!0,N.renderBufferDirect(S,O,b,C,M,U),C.side=Ei,C.needsUpdate=!0,N.renderBufferDirect(S,O,b,C,M,U),C.side=yn):N.renderBufferDirect(S,O,b,C,M,U),M.onAfterRender(N,O,S,b,C,U)}function gi(M){let O=0;for(const S of M)S.texture!==null&&O++;return O}function $n(M,O,S){O.isScene!==!0&&(O=De);const b=Ut.get(M),C=w.state.lights,U=w.state.shadowsArray,$=C.state.version,K=st.getParameters(M,C.state,U,O,S,w.state.lightProbeGridArray),at=st.getProgramCacheKey(K);let ct=b.programs;b.environment=M.isMeshStandardMaterial||M.isMeshLambertMaterial||M.isMeshPhongMaterial?O.environment:null,b.fog=O.fog;const wt=M.isMeshStandardMaterial||M.isMeshLambertMaterial&&!M.envMap||M.isMeshPhongMaterial&&!M.envMap;b.envMap=A.get(M.envMap||b.environment,wt),b.envMapRotation=b.environment!==null&&M.envMap===null?O.environmentRotation:M.envMapRotation,ct===void 0&&(M.addEventListener("dispose",oe),ct=new Map,b.programs=ct,b.programVariants=new Map);let Bt=ct.get(at);if(Bt!==void 0){if(b.currentProgram===Bt&&b.lightsStateVersion===$)return Ws(M,K),Bt}else K.uniforms=st.getUniforms(M),V!==null&&M.isNodeMaterial&&V.build(M,S,K),M.onBeforeCompile(K,N),Bt=st.acquireProgram(K,at),ct.set(at,Bt),b.uniforms=K.uniforms;const yt=b.uniforms;return(!M.isShaderMaterial&&!M.isRawShaderMaterial||M.clipping===!0)&&(yt.clippingPlanes=it.uniform),Ws(M,K),b.needsLights=Jr(M),b.lightsStateVersion=$,b.needsLights&&(yt.ambientLightColor.value=C.state.ambient,yt.lightProbe.value=C.state.probe,yt.sunLights.value=C.state.sun,yt.sunLightShadows.value=C.state.sunShadow,yt.directionalLights.value=C.state.directional,yt.directionalLightShadows.value=C.state.directionalShadow,yt.spotLights.value=C.state.spot,yt.spotLightShadows.value=C.state.spotShadow,yt.rectAreaLights.value=C.state.rectArea,yt.ltc_1.value=C.state.rectAreaLTC1,yt.ltc_2.value=C.state.rectAreaLTC2,yt.pointLights.value=C.state.point,yt.pointLightShadows.value=C.state.pointShadow,yt.hemisphereLights.value=C.state.hemi,yt.sunShadowMatrix.value=C.state.sunShadowMatrix,yt.sunShadowCascade.value=C.state.sunShadowCascade,yt.directionalShadowMatrix.value=C.state.directionalShadowMatrix,yt.spotLightMatrix.value=C.state.spotLightMatrix,yt.spotLightMap.value=C.state.spotLightMap,yt.pointShadowMatrix.value=C.state.pointShadowMatrix),b.numLightProbeGrids=gi(w.state.lightProbeGridArray),b.currentProgram=Bt,b.uniformsList=null,Bt}function Kr(M,O,S,b,C){const U=Ut.get(M),$=U.currentProgram.id+","+b+","+C;let K=U.programVariants.get($);return K===void 0?(K=$n(M,O,S),U.programVariants.set($,K)):(U.currentProgram=K,U.uniformsList=null,U.outputColorSpace=b,U.toneMapping=C),K}function Pi(M){if(M.uniformsList===null){const O=M.currentProgram.getUniforms();M.uniformsList=Ar.seqWithValue(O.seq,M.uniforms)}return M.uniformsList}function Ws(M,O){const S=Ut.get(M);S.outputColorSpace=O.outputColorSpace,S.batching=O.batching,S.batchingColor=O.batchingColor,S.instancing=O.instancing,S.instancingColor=O.instancingColor,S.instancingMorph=O.instancingMorph,S.skinning=O.skinning,S.morphTargets=O.morphTargets,S.morphNormals=O.morphNormals,S.morphColors=O.morphColors,S.morphTargetsCount=O.morphTargetsCount,S.numClippingPlanes=O.numClippingPlanes,S.numIntersection=O.numClipIntersection,S.vertexAlphas=O.vertexAlphas,S.vertexTangents=O.vertexTangents,S.toneMapping=O.toneMapping}function Zr(M,O,S,b,C){O.isScene!==!0&&(O=De),Gt.resetTextureUnits();const U=O.fog,$=b.isMeshStandardMaterial||b.isMeshLambertMaterial||b.isMeshPhongMaterial?O.environment:null,K=H===null?N.outputColorSpace:H.isXRRenderTarget===!0?H.texture.colorSpace:ee.workingColorSpace,at=b.isMeshStandardMaterial||b.isMeshLambertMaterial&&!b.envMap||b.isMeshPhongMaterial&&!b.envMap,ct=A.get(b.envMap||$,at),wt=b.vertexColors===!0&&!!S.attributes.color&&S.attributes.color.itemSize===4,Bt=!!S.attributes.tangent&&(!!b.normalMap||b.anisotropy>0),yt=!!S.morphAttributes.position,$t=!!S.morphAttributes.normal,we=!!S.morphAttributes.color;let ce=qn;b.toneMapped&&(H===null||H.isXRRenderTarget===!0)&&(ce=N.toneMapping);const pe=S.morphAttributes.position||S.morphAttributes.normal||S.morphAttributes.color,We=pe!==void 0?pe.length:0,Ct=Ut.get(b),Je=w.state.lights;if(Ae===!0&&(Ge===!0||M!==tt)){const Ee=M===tt&&b.id===k;it.setState(b,M,Ee)}let le=!1,_i=!1;b.version===Ct.__version?Ct.needsLights&&Ct.lightsStateVersion!==Je.state.version||C.isBatchedMesh&&Ct.batching===!1||!C.isBatchedMesh&&Ct.batching===!0||C.isBatchedMesh&&Ct.batchingColor===!0&&C._colorsTexture===null||C.isBatchedMesh&&Ct.batchingColor===!1&&C._colorsTexture!==null||C.isInstancedMesh&&Ct.instancing===!1||!C.isInstancedMesh&&Ct.instancing===!0||C.isSkinnedMesh&&Ct.skinning===!1||!C.isSkinnedMesh&&Ct.skinning===!0||C.isInstancedMesh&&Ct.instancingColor===!0&&C.instanceColor===null||C.isInstancedMesh&&Ct.instancingColor===!1&&C.instanceColor!==null||C.isInstancedMesh&&Ct.instancingMorph===!0&&C.morphTexture===null||C.isInstancedMesh&&Ct.instancingMorph===!1&&C.morphTexture!==null||Ct.envMap!==ct||b.fog===!0&&Ct.fog!==U||Ct.numClippingPlanes!==void 0&&(Ct.numClippingPlanes!==it.numPlanes||Ct.numIntersection!==it.numIntersection)||Ct.vertexAlphas!==wt||Ct.vertexTangents!==Bt||Ct.morphTargets!==yt||Ct.morphNormals!==$t||Ct.morphColors!==we||Ct.morphTargetsCount!==We||Ct.numLightProbeGrids!==gi(w.state.lightProbeGridArray)?le=!0:(Ct.outputColorSpace!==K||Ct.toneMapping!==ce)&&(_i=!0):(le=!0,Ct.__version=b.version);let Xe=Ct.currentProgram;(le===!0||_i===!0)&&(Xe=_i===!0?Kr(b,O,C,K,ce):$n(b,O,C),V&&b.isNodeMaterial&&V.onUpdateProgram(b,Xe,Ct));let qs=!1,Jn=!1,xi=!1;const ie=Xe.getUniforms(),ke=Ct.uniforms;if(ft.useProgram(Xe.program)&&(qs=!0,Jn=!0,xi=!0),b.id!==k&&(k=b.id,Jn=!0),qs||tt!==M){ft.buffers.depth.getReversed()&&M.reversedDepth!==!0&&(M._reversedDepth=!0,M.updateProjectionMatrix()),ie.setValue(G,"projectionMatrix",M.projectionMatrix),ie.setValue(G,"viewMatrix",M.matrixWorldInverse);const Be=ie.map.cameraPosition;Be!==void 0&&Be.setValue(G,on.setFromMatrixPosition(M.matrixWorld)),he.logarithmicDepthBuffer&&ie.setValue(G,"logDepthBufFC",2/(Math.log(M.far+1)/Math.LN2)),(b.isMeshPhongMaterial||b.isMeshToonMaterial||b.isMeshLambertMaterial||b.isMeshBasicMaterial||b.isMeshStandardMaterial||b.isShaderMaterial)&&ie.setValue(G,"isOrthographic",M.isOrthographicCamera===!0),tt!==M&&(tt=M,Jn=!0,xi=!0)}if(Ct.needsLights&&(Je.state.sunShadowMap.length>0&&ie.setValue(G,"sunShadowMap",Je.state.sunShadowMap,Gt),Je.state.directionalShadowMap.length>0&&ie.setValue(G,"directionalShadowMap",Je.state.directionalShadowMap,Gt),Je.state.spotShadowMap.length>0&&ie.setValue(G,"spotShadowMap",Je.state.spotShadowMap,Gt),Je.state.pointShadowMap.length>0&&ie.setValue(G,"pointShadowMap",Je.state.pointShadowMap,Gt)),C.isSkinnedMesh){ie.setOptional(G,C,"bindMatrix"),ie.setOptional(G,C,"bindMatrixInverse");const Ee=C.skeleton;Ee&&(Ee.boneTexture===null&&Ee.computeBoneTexture(),ie.setValue(G,"boneTexture",Ee.boneTexture,Gt))}C.isBatchedMesh&&(ie.setOptional(G,C,"batchingTexture"),ie.setValue(G,"batchingTexture",C._matricesTexture,Gt),ie.setOptional(G,C,"batchingIdTexture"),ie.setValue(G,"batchingIdTexture",C._indirectTexture,Gt),ie.setOptional(G,C,"batchingColorTexture"),C._colorsTexture!==null&&ie.setValue(G,"batchingColorTexture",C._colorsTexture,Gt));const _n=S.morphAttributes;if((_n.position!==void 0||_n.normal!==void 0||_n.color!==void 0)&&et.update(C,S,Xe),(Jn||Ct.receiveShadow!==C.receiveShadow)&&(Ct.receiveShadow=C.receiveShadow,ie.setValue(G,"receiveShadow",C.receiveShadow)),(b.isMeshStandardMaterial||b.isMeshLambertMaterial||b.isMeshPhongMaterial)&&b.envMap===null&&O.environment!==null&&(ke.envMapIntensity.value=O.environmentIntensity),ke.dfgLUT!==void 0&&(ke.dfgLUT.value=ig()),Jn){if(ie.setValue(G,"toneMappingExposure",N.toneMappingExposure),Ct.needsLights&&$r(ke,xi),U&&b.fog===!0&&dt.refreshFogUniforms(ke,U),dt.refreshMaterialUniforms(ke,b,Mt,Dt,w.state.transmissionRenderTarget[M.id]),Ct.needsLights&&Ct.numLightProbeGrids>0){const Ee=T;let Be=0;for(const Bn of w.state.lightProbeGridArray)Bn.texture!==null&&(Ee.textures[Be]=Bn.texture,Ee.min[Be]=Bn.boundingBox.min,Ee.max[Be]=Bn.boundingBox.max,Ee.resolution[Be]=Bn.resolution,Be++);for(const Bn in Ee)Ee[Bn].length=Be;ke.probesSH.value=Ee.textures,ke.probesMin.value=Ee.min,ke.probesMax.value=Ee.max,ke.probesResolution.value=Ee.resolution}Ar.upload(G,Pi(Ct),ke,Gt)}if(b.isShaderMaterial&&b.uniformsNeedUpdate===!0&&(Ar.upload(G,Pi(Ct),ke,Gt),b.uniformsNeedUpdate=!1),b.isSpriteMaterial&&ie.setValue(G,"center",C.center),ie.setValue(G,"modelViewMatrix",C.modelViewMatrix),ie.setValue(G,"normalMatrix",C.normalMatrix),ie.setValue(G,"modelMatrix",C.matrixWorld),b.uniformsGroups!==void 0){const Ee=b.uniformsGroups;for(let Be=0,Bn=Ee.length;Be<Bn;Be++){const Jo=Ee[Be];Lt.update(Jo,Xe),Lt.bind(Jo,Xe)}}return Xe}function $r(M,O){M.ambientLightColor.needsUpdate=O,M.lightProbe.needsUpdate=O,M.sunLights.needsUpdate=O,M.sunLightShadows.needsUpdate=O,M.directionalLights.needsUpdate=O,M.directionalLightShadows.needsUpdate=O,M.pointLights.needsUpdate=O,M.pointLightShadows.needsUpdate=O,M.spotLights.needsUpdate=O,M.spotLightShadows.needsUpdate=O,M.rectAreaLights.needsUpdate=O,M.hemisphereLights.needsUpdate=O}function Jr(M){return M.isMeshLambertMaterial||M.isMeshToonMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isShadowMaterial||M.isShaderMaterial&&M.lights===!0}this.getActiveCubeFace=function(){return J},this.getActiveMipmapLevel=function(){return F},this.getRenderTarget=function(){return H},this.setRenderTargetTextures=function(M,O,S){const b=Ut.get(M);b.__autoAllocateDepthBuffer=M.resolveDepthBuffer===!1,b.__autoAllocateDepthBuffer===!1&&(b.__useRenderToTexture=!1),Ut.get(M.texture).__webglTexture=O,Ut.get(M.depthTexture).__webglTexture=b.__autoAllocateDepthBuffer?void 0:S,b.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(M,O){const S=Ut.get(M);S.__webglFramebuffer=O,S.__useDefaultFramebuffer=O===void 0},this.setRenderTarget=function(M,O=0,S=0){H=M,J=O,F=S;let b=null,C=!1,U=!1;if(M){const K=Ut.get(M);if(K.__useDefaultFramebuffer!==void 0){ft.bindFramebuffer(G.FRAMEBUFFER,K.__webglFramebuffer),rt.copy(M.viewport),bt.copy(M.scissor),At=M.scissorTest,ft.viewport(rt),ft.scissor(bt),ft.setScissorTest(At),k=-1;return}else if(K.__webglFramebuffer===void 0)Gt.setupRenderTarget(M);else if(K.__hasExternalTextures)Gt.rebindTextures(M,Ut.get(M.texture).__webglTexture,Ut.get(M.depthTexture).__webglTexture);else if(M.depthBuffer){const wt=M.depthTexture;if(K.__boundDepthTexture!==wt){if(wt!==null&&Ut.has(wt)&&(M.width!==wt.image.width||M.height!==wt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Gt.setupDepthRenderbuffer(M)}}const at=M.texture;(at.isData3DTexture||at.isDataArrayTexture||at.isCompressedArrayTexture)&&(U=!0);const ct=Ut.get(M).__webglFramebuffer;M.isWebGLCubeRenderTarget?(Array.isArray(ct[O])?b=ct[O][S]:b=ct[O],C=!0):M.samples>0&&Gt.useMultisampledRTT(M)===!1?b=Ut.get(M).__webglMultisampledFramebuffer:Array.isArray(ct)?b=ct[S]:b=ct,rt.copy(M.viewport),bt.copy(M.scissor),At=M.scissorTest}else rt.copy(Nt).multiplyScalar(Mt).floor(),bt.copy(re).multiplyScalar(Mt).floor(),At=ne;if(S!==0&&(b=q),ft.bindFramebuffer(G.FRAMEBUFFER,b)&&ft.drawBuffers(M,b),ft.viewport(rt),ft.scissor(bt),ft.setScissorTest(At),C){const K=Ut.get(M.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_CUBE_MAP_POSITIVE_X+O,K.__webglTexture,S)}else if(U){const K=O;for(let at=0;at<M.textures.length;at++){const ct=Ut.get(M.textures[at]);G.framebufferTextureLayer(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0+at,ct.__webglTexture,S,K)}}else if(M!==null&&S!==0){const K=Ut.get(M.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,K.__webglTexture,S)}k=-1};function Xs(M){const O=Ut.get(M);return(O.__readFormat!==M.format||O.__readType!==M.type)&&(O.__readFormat=M.format,O.__readType=M.type,O.__formatReadable=he.textureFormatReadable(M.format),O.__typeReadable=he.textureTypeReadable(M.type)),O}this.readRenderTargetPixels=function(M,O,S,b,C,U,$,K=0){if(!(M&&M.isWebGLRenderTarget)){ae("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let at=Ut.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&$!==void 0&&(at=at[$],Array.isArray(at)&&(at=at[0])),at){ft.bindFramebuffer(G.FRAMEBUFFER,at);try{const ct=M.textures[K],wt=ct.format,Bt=ct.type;M.textures.length>1&&G.readBuffer(G.COLOR_ATTACHMENT0+K);const yt=Xs(ct);if(yt.__formatReadable===!1){ae("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(yt.__typeReadable===!1){ae("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=M.width-b&&S>=0&&S<=M.height-C&&G.readPixels(O,S,b,C,ut.convert(wt),ut.convert(Bt),U)}finally{const ct=H!==null?Ut.get(H).__webglFramebuffer:null;ft.bindFramebuffer(G.FRAMEBUFFER,ct)}}},this.readRenderTargetPixelsAsync=async function(M,O,S,b,C,U,$,K=0){if(!(M&&M.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let at=Ut.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&$!==void 0&&(at=at[$],Array.isArray(at)&&(at=at[0])),at)if(O>=0&&O<=M.width-b&&S>=0&&S<=M.height-C){ft.bindFramebuffer(G.FRAMEBUFFER,at);const ct=M.textures[K],wt=ct.format,Bt=ct.type;M.textures.length>1&&G.readBuffer(G.COLOR_ATTACHMENT0+K);const yt=Xs(ct);if(yt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(yt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const $t=G.createBuffer();G.bindBuffer(G.PIXEL_PACK_BUFFER,$t),G.bufferData(G.PIXEL_PACK_BUFFER,U.byteLength,G.STREAM_READ),G.readPixels(O,S,b,C,ut.convert(wt),ut.convert(Bt),0),G.bindBuffer(G.PIXEL_PACK_BUFFER,null);const we=H!==null?Ut.get(H).__webglFramebuffer:null;ft.bindFramebuffer(G.FRAMEBUFFER,we);const ce=G.fenceSync(G.SYNC_GPU_COMMANDS_COMPLETE,0);return G.flush(),await ld(G,ce,4),G.bindBuffer(G.PIXEL_PACK_BUFFER,$t),G.getBufferSubData(G.PIXEL_PACK_BUFFER,0,U),G.bindBuffer(G.PIXEL_PACK_BUFFER,null),G.deleteBuffer($t),G.deleteSync(ce),U}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(M,O=null,S=0){const b=Math.pow(2,-S),C=Math.floor(M.image.width*b),U=Math.floor(M.image.height*b),$=O!==null?O.x:0,K=O!==null?O.y:0;Gt.setTexture2D(M,0),G.copyTexSubImage2D(G.TEXTURE_2D,S,0,0,$,K,C,U),ft.unbindTexture()},this.copyTextureToTexture=function(M,O,S=null,b=null,C=0,U=0){let $,K,at,ct,wt,Bt,yt,$t,we;const ce=M.isCompressedTexture?M.mipmaps[U]:M.image;if(S!==null)$=S.max.x-S.min.x,K=S.max.y-S.min.y,at=S.isBox3?S.max.z-S.min.z:1,ct=S.min.x,wt=S.min.y,Bt=S.isBox3?S.min.z:0;else{const ie=Math.pow(2,-C);$=Math.floor(ce.width*ie),K=Math.floor(ce.height*ie),M.isDataArrayTexture?at=ce.depth:M.isData3DTexture?at=Math.floor(ce.depth*ie):at=1,ct=0,wt=0,Bt=0}b!==null?(yt=b.x,$t=b.y,we=b.z):(yt=0,$t=0,we=0);const pe=ut.convert(O.format),We=ut.convert(O.type);let Ct;O.isData3DTexture?(Gt.setTexture3D(O,0),Ct=G.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(Gt.setTexture2DArray(O,0),Ct=G.TEXTURE_2D_ARRAY):(Gt.setTexture2D(O,0),Ct=G.TEXTURE_2D),ft.activeTexture(G.TEXTURE0),ft.pixelStorei(G.UNPACK_FLIP_Y_WEBGL,O.flipY),ft.pixelStorei(G.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),ft.pixelStorei(G.UNPACK_ALIGNMENT,O.unpackAlignment);const Je=ft.getParameter(G.UNPACK_ROW_LENGTH),le=ft.getParameter(G.UNPACK_IMAGE_HEIGHT),_i=ft.getParameter(G.UNPACK_SKIP_PIXELS),Xe=ft.getParameter(G.UNPACK_SKIP_ROWS),qs=ft.getParameter(G.UNPACK_SKIP_IMAGES);ft.pixelStorei(G.UNPACK_ROW_LENGTH,ce.width),ft.pixelStorei(G.UNPACK_IMAGE_HEIGHT,ce.height),ft.pixelStorei(G.UNPACK_SKIP_PIXELS,ct),ft.pixelStorei(G.UNPACK_SKIP_ROWS,wt),ft.pixelStorei(G.UNPACK_SKIP_IMAGES,Bt);const Jn=M.isDataArrayTexture||M.isData3DTexture,xi=O.isDataArrayTexture||O.isData3DTexture;if(M.isDepthTexture){const ie=Ut.get(M),ke=Ut.get(O),_n=Ut.get(ie.__renderTarget),Ee=Ut.get(ke.__renderTarget);ft.bindFramebuffer(G.READ_FRAMEBUFFER,_n.__webglFramebuffer),ft.bindFramebuffer(G.DRAW_FRAMEBUFFER,Ee.__webglFramebuffer);for(let Be=0;Be<at;Be++)Jn&&(G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,Ut.get(M).__webglTexture,C,Bt+Be),G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,Ut.get(O).__webglTexture,U,we+Be)),G.blitFramebuffer(ct,wt,ct+$,wt+K,yt,$t,yt+$,$t+K,G.DEPTH_BUFFER_BIT,G.NEAREST);ft.bindFramebuffer(G.READ_FRAMEBUFFER,null),ft.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else if(C!==0||M.isRenderTargetTexture||Ut.has(M)){const ie=Ut.get(M),ke=Ut.get(O);ft.bindFramebuffer(G.READ_FRAMEBUFFER,D),ft.bindFramebuffer(G.DRAW_FRAMEBUFFER,Y);for(let _n=0;_n<at;_n++)Jn?G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,ie.__webglTexture,C,Bt+_n):G.framebufferTexture2D(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,ie.__webglTexture,C),xi?G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,ke.__webglTexture,U,we+_n):G.framebufferTexture2D(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,ke.__webglTexture,U),C!==0?G.blitFramebuffer(ct,wt,ct+$,wt+K,yt,$t,yt+$,$t+K,G.COLOR_BUFFER_BIT,G.NEAREST):xi?G.copyTexSubImage3D(Ct,U,yt,$t,we+_n,ct,wt,$,K):G.copyTexSubImage2D(Ct,U,yt,$t,ct,wt,$,K);ft.bindFramebuffer(G.READ_FRAMEBUFFER,null),ft.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else xi?M.isDataTexture||M.isData3DTexture?G.texSubImage3D(Ct,U,yt,$t,we,$,K,at,pe,We,ce.data):O.isCompressedArrayTexture?G.compressedTexSubImage3D(Ct,U,yt,$t,we,$,K,at,pe,ce.data):G.texSubImage3D(Ct,U,yt,$t,we,$,K,at,pe,We,ce):M.isDataTexture?G.texSubImage2D(G.TEXTURE_2D,U,yt,$t,$,K,pe,We,ce.data):M.isCompressedTexture?G.compressedTexSubImage2D(G.TEXTURE_2D,U,yt,$t,ce.width,ce.height,pe,ce.data):G.texSubImage2D(G.TEXTURE_2D,U,yt,$t,$,K,pe,We,ce);ft.pixelStorei(G.UNPACK_ROW_LENGTH,Je),ft.pixelStorei(G.UNPACK_IMAGE_HEIGHT,le),ft.pixelStorei(G.UNPACK_SKIP_PIXELS,_i),ft.pixelStorei(G.UNPACK_SKIP_ROWS,Xe),ft.pixelStorei(G.UNPACK_SKIP_IMAGES,qs),U===0&&O.generateMipmaps===!0&&O.mipmapsAutoUpdate===!0&&G.generateMipmap(Ct),ft.unbindTexture()},this.initRenderTarget=function(M){Ut.get(M).__webglFramebuffer===void 0&&Gt.setupRenderTarget(M)},this.initTexture=function(M){M.isCubeTexture?Gt.setTextureCube(M,0):M.isData3DTexture?Gt.setTexture3D(M,0):M.isDataArrayTexture||M.isCompressedArrayTexture?Gt.setTexture2DArray(M,0):Gt.setTexture2D(M,0),ft.unbindTexture()},this.resetState=function(){J=0,F=0,H=null,ft.reset(),pt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return En}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=ee._getDrawingBufferColorSpace(t),e.unpackColorSpace=ee._getUnpackColorSpace()}}function rg(n,t=!1){const e=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},a={},o=n[0].morphTargetsRelative,l=new en;l.morphTargetsRelative=o;let c=0;for(let d=0;d<n.length;++d){const f=n[d];let h=0,p=0;if(e!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const _ in f.attributes){if(!i.has(_))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+'. All geometries must have compatible attributes; make sure "'+_+'" attribute exists among all geometries, or in none of them.'),null;r[_]===void 0&&(r[_]=[]),r[_].push(f.attributes[_]),h++}if(h!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". Make sure all geometries have the same number of attributes."),null;if(o!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const _ in f.morphAttributes){if(!s.has(_))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+".  .morphAttributes must be consistent throughout all geometries."),null;if(f.morphAttributes[_].length!==n[0].morphAttributes[_].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+'. All geometries must have the same number of morph targets for the "'+_+'" morph attribute.'),null;a[_]===void 0&&(a[_]=[]),a[_].push(f.morphAttributes[_]),p++}if(p!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". Make sure all geometries have the same number of morph attributes."),null;if(t){let _;if(e)_=f.index.count;else if(f.attributes.position!==void 0)_=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,_,d),c+=_}}if(e){let d=0;const f=[];for(let h=0;h<n.length;++h){const p=n[h].index;for(let _=0;_<p.count;++_)f.push(p.getX(_)+d);d+=n[h].attributes.position.count}l.setIndex(f)}for(const d in r){const f=Jl(r[d]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+d+" attribute."),null;l.setAttribute(d,f)}for(const d in a){const f=a[d][0].length;if(f!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[d]=[];for(let h=0;h<f;++h){const p=[];for(let x=0;x<a[d].length;++x)p.push(a[d][x][h]);const _=Jl(p);if(!_)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+d+" morphAttribute."),null;l.morphAttributes[d].push(_)}}}return l}function Jl(n){let t,e,i,s=-1,r=0;for(let c=0;c<n.length;++c){const d=n[c];if(t===void 0&&(t=d.array.constructor),t!==d.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=d.itemSize),e!==d.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=d.normalized),i!==d.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=d.gpuType),s!==d.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=d.count*e}const a=new t(r),o=new Dn(a,e,i);let l=0;for(let c=0;c<n.length;++c){const d=n[c];if(d.isInterleavedBufferAttribute){const f=l/e;for(let h=0,p=d.count;h<p;h++)for(let _=0;_<e;_++){const x=d.getComponent(h,_);o.setComponent(h+f,_,x)}}else a.set(d.array,l);l+=d.count*e}return s!==void 0&&(o.gpuType=s),o}const Ne=Math.PI*2,dn={minX:-21.55,maxX:21.55,minZ:-12.55,maxZ:12.55};function It(n={}){const{roughness:t,metalness:e,...i}=n;return new Hc(i)}function tn(n,t,e,i=1,s=1){const r=document.createElement("canvas");r.width=n,r.height=t;const a=r.getContext("2d");e(a,n,t);const o=new Hr(r);return o.colorSpace=Ke,o.wrapS=Rs,o.wrapT=Rs,o.repeat.set(i,s),o.anisotropy=4,o}function Kn(n,t,e,i,s=.05){for(let r=0;r<i;r++){const a=Math.random()*255;n.fillStyle=`rgba(${a},${a},${a},${Math.random()*s})`;const o=Math.random()*2.4;n.fillRect(Math.random()*t,Math.random()*e,o,o)}}function ag(){return tn(512,512,(n,t,e)=>{n.fillStyle="#4a554b",n.fillRect(0,0,t,e);const i=128;for(let s=0;s<4;s++)for(let r=0;r<4;r++){const a=(r+s)%2===0;n.fillStyle=a?"#4f5b50":"#3f4a43",n.fillRect(r*i,s*i,i,i),n.fillStyle="rgba(15,23,19,.2)";for(let o=0;o<7;o++)n.beginPath(),n.ellipse(r*i+Math.random()*i,s*i+Math.random()*i,Math.random()*24+3,Math.random()*5+1,Math.random()*3,0,Ne),n.fill()}n.strokeStyle="rgba(18,26,22,.55)",n.lineWidth=3;for(let s=0;s<=4;s++)n.beginPath(),n.moveTo(s*i,0),n.lineTo(s*i,e),n.stroke(),n.beginPath(),n.moveTo(0,s*i),n.lineTo(t,s*i),n.stroke();Kn(n,t,e,1400,.08)},11,7)}function og(){return tn(256,256,(n,t,e)=>{n.fillStyle="#7c816d",n.fillRect(0,0,t,e),Kn(n,t,e,900,.09),n.globalAlpha=.08;for(let i=0;i<24;i++){n.strokeStyle="#2e382f",n.lineWidth=Math.random()*1.5+.3,n.beginPath();const s=Math.random()*t;n.moveTo(s,0),n.bezierCurveTo(s+8,e*.3,s-12,e*.7,s+3,e),n.stroke()}n.globalAlpha=1},2,2)}function lg(){return tn(256,256,(n,t,e)=>{n.fillStyle="#6e4a2e",n.fillRect(0,0,t,e);for(let i=0;i<55;i++){n.strokeStyle=`rgba(${30+Math.random()*30},${18+Math.random()*20},${8+Math.random()*15},${.12+Math.random()*.3})`,n.lineWidth=Math.random()*2.2+.4,n.beginPath();const s=Math.random()*e;n.moveTo(0,s),n.bezierCurveTo(t*.3,s+Math.random()*7,t*.6,s-Math.random()*8,t,s+Math.random()*4),n.stroke()}n.fillStyle="rgba(20,10,4,.23)",n.fillRect(0,0,t,4)},1,1)}function cg(){return tn(1024,320,(n,t,e)=>{n.fillStyle="#16221d",n.fillRect(0,0,t,e);for(let i=0;i<130;i++)n.fillStyle=`rgba(190,205,190,${Math.random()*.028})`,n.fillRect(Math.random()*t,Math.random()*e,Math.random()*90,Math.random()*24);n.strokeStyle="rgba(211,220,204,.14)",n.lineWidth=2,n.strokeRect(18,16,t-36,e-32),n.fillStyle="rgba(225,229,213,.79)",n.font="italic 48px Georgia, serif",n.fillText("DETENTION IS FOREVER.",50,92),n.font='30px "Courier New", monospace',n.fillStyle="rgba(222,225,207,.57)",n.fillText("Do not run. Do not speak. Do not look back.",50,144),n.font='bold 34px "Courier New", monospace',n.fillStyle="rgba(196,49,49,.66)",n.fillText("SHE SEES ALL",55,214),n.strokeStyle="rgba(206,209,193,.5)",n.lineWidth=3;for(let i=0;i<4;i++)n.beginPath(),n.moveTo(56+i*28,236),n.lineTo(68+i*28,292),n.stroke();n.beginPath(),n.arc(885,208,48,0,Ne),n.stroke(),n.beginPath(),n.arc(868,199,5,0,Ne),n.fillStyle="rgba(210,50,50,.8)",n.fill(),n.beginPath(),n.arc(902,199,5,0,Ne),n.fill(),n.beginPath(),n.arc(885,214,26,.2,Math.PI-.2),n.strokeStyle="rgba(206,209,193,.55)",n.stroke(),Kn(n,t,e,900,.13)})}function Aa(n,t,e="#c5b889"){return tn(256,384,(i,s,r)=>{i.fillStyle=e,i.fillRect(0,0,s,r),i.fillStyle="rgba(255,255,255,.17)",i.fillRect(14,14,s-28,r-28),i.strokeStyle="rgba(20,24,20,.48)",i.lineWidth=3,i.strokeRect(14,14,s-28,r-28),i.fillStyle="#1a231e",i.textAlign="center",i.font='bold 28px "Courier New", monospace',i.fillText(n,s/2,62),i.font='15px "Courier New", monospace',t.split(`
`).forEach((o,l)=>i.fillText(o,s/2,110+l*24)),i.strokeStyle="rgba(130,27,27,.55)",i.lineWidth=4,i.beginPath(),i.arc(s/2,268,56,0,Ne),i.stroke(),i.font='bold 19px "Courier New", monospace',i.fillStyle="rgba(130,27,27,.75)",i.fillText("MISS GRADY",s/2,262),i.fillText("IS WATCHING",s/2,286),Kn(i,s,r,500,.16)})}function Ql(n,t="#b43a32",e="#111814"){return tn(512,160,(i,s,r)=>{i.fillStyle=e,i.fillRect(0,0,s,r),i.strokeStyle="rgba(255,255,255,.12)",i.lineWidth=8,i.strokeRect(12,12,s-24,r-24),i.fillStyle=t,i.font='bold 84px "Oswald", "Arial Narrow", sans-serif',i.textAlign="center",i.textBaseline="middle",i.fillText(n,s/2,r/2+5)})}function ug(){return tn(256,256,(n,t,e)=>{n.translate(t/2,e/2),n.fillStyle="#ded9c6",n.beginPath(),n.arc(0,0,114,0,Ne),n.fill(),n.strokeStyle="#1b1f1b",n.lineWidth=8,n.stroke();for(let i=0;i<12;i++){const s=i/12*Ne;n.strokeStyle="#242c26",n.lineWidth=i%3===0?6:3,n.beginPath(),n.moveTo(Math.sin(s)*84,-Math.cos(s)*84),n.lineTo(Math.sin(s)*99,-Math.cos(s)*99),n.stroke()}n.strokeStyle="#181d19",n.lineWidth=7,n.lineCap="round",n.beginPath(),n.moveTo(0,0),n.lineTo(-34,-50),n.stroke(),n.lineWidth=4,n.beginPath(),n.moveTo(0,0),n.lineTo(45,26),n.stroke(),n.strokeStyle="#a52424",n.lineWidth=2,n.beginPath(),n.moveTo(0,0),n.lineTo(0,-78),n.stroke(),n.beginPath(),n.arc(0,0,8,0,Ne),n.fillStyle="#1b211d",n.fill(),n.setTransform(1,0,0,1,0,0)})}function dg(){return tn(128,160,(n,t,e)=>{n.fillStyle="#e2dcc5",n.fillRect(0,0,t,e),n.strokeStyle="rgba(83,78,57,.5)",n.lineWidth=2,n.strokeRect(8,8,t-16,e-16),n.fillStyle="#552020",n.font='bold 16px "Courier New", monospace',n.textAlign="center",n.fillText("DETENTION",t/2,32),n.fillStyle="rgba(40,46,38,.5)",n.font='8px "Courier New", monospace',n.fillText("R A V E N W O O D  H I G H",t/2,48);for(let i=0;i<4;i++)n.fillStyle="rgba(40,46,38,.25)",n.fillRect(19,70+i*14,t-38,1.5);n.fillStyle="rgba(137,30,30,.72)",n.save(),n.translate(93,134),n.rotate(-.2),n.strokeStyle="rgba(137,30,30,.72)",n.lineWidth=2,n.strokeRect(-22,-10,44,20),n.font='bold 9px "Courier New" monospace',n.fillText("LATE",0,2),n.restore(),Kn(n,t,e,200,.14)})}function jl(){return tn(256,256,(n,t,e)=>{n.clearRect(0,0,t,e),n.fillStyle="rgba(77,17,17,.46)",n.beginPath(),n.ellipse(128,150,46,58,.1,0,Ne),n.fill();for(let i=0;i<5;i++)n.save(),n.translate(83+i*21,112),n.rotate(-.5+i*.25),n.beginPath(),n.ellipse(0,0,12,55,0,0,Ne),n.fill(),n.restore();n.globalCompositeOperation="destination-out";for(let i=0;i<50;i++)n.beginPath(),n.arc(Math.random()*t,Math.random()*e,Math.random()*4,0,Ne),n.fill()})}function hg(){return tn(640,360,(n,t,e)=>{n.fillStyle="#9ca58d",n.fillRect(0,0,t,e),n.fillStyle="#748b86",n.beginPath(),n.ellipse(145,125,95,66,-.1,0,Ne),n.fill(),n.beginPath(),n.ellipse(305,255,30,80,.1,0,Ne),n.fill(),n.fillStyle="#9b9b70",n.beginPath(),n.ellipse(360,120,85,56,.2,0,Ne),n.fill(),n.beginPath(),n.ellipse(470,240,76,42,-.12,0,Ne),n.fill(),n.fillStyle="#b7ad80",n.beginPath(),n.ellipse(488,107,54,35,.1,0,Ne),n.fill(),n.strokeStyle="rgba(40,53,46,.37)",n.lineWidth=2;for(let i=0;i<11;i++)n.beginPath(),n.moveTo(0,i*e/10),n.lineTo(t,i*e/10),n.stroke();for(let i=0;i<19;i++)n.beginPath(),n.moveTo(i*t/18,0),n.lineTo(i*t/18,e),n.stroke();n.strokeStyle="rgba(55,39,26,.8)",n.lineWidth=12,n.strokeRect(5,5,t-10,e-10),n.fillStyle="rgba(31,39,32,.76)",n.font='bold 30px "Courier New", monospace',n.textAlign="center",n.fillText("THE WORLD",t/2,44),n.font='15px "Courier New", monospace',n.fillText("MR. HOLLOWAY — GEOGRAPHY",t/2,e-22),Kn(n,t,e,400,.12)})}function fg(){return tn(1024,96,(n,t,e)=>{n.fillStyle="#ded6b6",n.fillRect(0,0,t,e),n.strokeStyle="rgba(55,63,45,.3)",n.lineWidth=3,n.strokeRect(7,7,t-14,e-14);const i="A B C D E F G H I J K L M N O P Q R S T U V W X Y Z";n.fillStyle="#2e3d32",n.font='bold 41px "Courier New", monospace',n.textAlign="center",n.textBaseline="middle",n.fillText(i,t/2,e/2+2,t-35),Kn(n,t,e,240,.1)})}function pg(){return tn(320,440,(n,t,e)=>{n.fillStyle="#c8bd9b",n.fillRect(0,0,t,e),n.strokeStyle="rgba(34,41,32,.6)",n.lineWidth=5,n.strokeRect(14,14,t-28,e-28),n.fillStyle="#263229",n.textAlign="center",n.font='bold 31px "Courier New", monospace',n.fillText("CLASSROOM",t/2,76),n.fillText("RULES",t/2,113),n.font='19px "Courier New", monospace',["1. SIT DOWN","2. STAY QUIET","3. NO RUNNING","4. NO QUESTIONS","5. NEVER LEAVE","   AFTER DARK"].forEach((i,s)=>n.fillText(i,t/2,175+s*35)),n.strokeStyle="rgba(127,33,28,.65)",n.lineWidth=4,n.beginPath(),n.arc(t/2,370,38,0,Ne),n.stroke(),n.fillStyle="rgba(127,33,28,.75)",n.font='bold 13px "Courier New", monospace',n.fillText("APPROVED",t/2,365),n.fillText("M. GRADY",t/2,383),Kn(n,t,e,300,.13)})}function mg(){return tn(1024,320,(n,t,e)=>{n.fillStyle="#263a31",n.fillRect(0,0,t,e),n.strokeStyle="rgba(203,190,143,.6)",n.lineWidth=6,n.strokeRect(15,15,t-30,e-30),n.strokeStyle="rgba(203,190,143,.24)",n.lineWidth=2,n.strokeRect(27,27,t-54,e-54),n.fillStyle="#d0c69f",n.textAlign="center",n.font='bold 89px "Oswald", "Arial Narrow", sans-serif',n.fillText("RAVENWOOD HIGH",t/2,146),n.font='25px "Courier New", monospace',n.fillStyle="rgba(214,203,166,.66)",n.fillText("HOME OF THE RAVENS  •  EST. 1923",t/2,198),n.save(),n.translate(t/2,257),n.fillStyle="rgba(216,205,170,.63)",n.beginPath(),n.moveTo(-58,8),n.quadraticCurveTo(-25,-20,0,0),n.quadraticCurveTo(25,-20,58,8),n.quadraticCurveTo(21,2,9,15),n.lineTo(18,33),n.lineTo(0,22),n.lineTo(-18,33),n.lineTo(-9,15),n.quadraticCurveTo(-21,2,-58,8),n.fill(),n.restore(),Kn(n,t,e,500,.14)})}function gg(n){const t=[],e=[],i=[],s=[],r=new Ft;n.add(r);const a=ag(),o=og(),l=lg(),c=dg(),d=It({map:a,color:9081992,roughness:.94,metalness:.02}),f=It({map:o,color:10331021,roughness:.95}),h=It({color:3425340,roughness:.92}),p=It({map:l,color:10189397,roughness:.78}),_=It({map:l,color:5978919,roughness:.85}),x=It({color:5792862,roughness:.58,metalness:.55}),g=It({color:2436907,roughness:.66,metalness:.35}),m=It({color:724493,roughness:.94}),E=It({map:c,color:14472637,roughness:.92}),P=It({map:cg(),roughness:1}),T=It({color:2567464,roughness:.98}),R=new Et(new Re(44,26),d);R.rotation.x=-Math.PI/2,R.position.set(0,0,0),R.receiveShadow=!0,r.add(R);const w=new Et(new Re(44,26),T);w.rotation.x=Math.PI/2,w.position.y=3.38,r.add(w);function u(S,b,C,U,$,K,at,ct=r){const wt=new Et(new ui(S,b,C),U);return wt.position.set($,K,at),ct.add(wt),wt}function y(S,b,C,U,$="prop"){const K={minX:S-C/2,maxX:S+C/2,minZ:b-U/2,maxZ:b+U/2,tag:$};return t.push(K),($==="wall"||$==="tall")&&e.push(K),K}function z(S,b,C,U,$=3.4){u(C,$,U,f,S,$/2,b),u(C,1.02,U+.035,h,S,.51,b),u(C+.035,.08,U+.035,g,S,1.04,b),u(C+.02,.12,U+.04,_,S,.06,b),y(S,b,C,U,"wall")}function N(S,b,C,U=.34){z((S+b)/2,C,b-S,U)}function B(S,b,C,U=.34){z(C,(S+b)/2,U,b-S)}N(-22,22,-13),N(-22,22,13),B(-13,13,-22),B(-13,-1.45,22),B(1.45,13,22),N(-22,-16.55,-2.72),N(-13.85,4.35,-2.72),N(7.15,22,-2.72),N(-22,-16.55,2.72),N(-13.85,8.35,2.72),N(11.15,22,2.72),B(-13,-2.72,-1),B(2.72,13,-5);function V(S,b,C=0,U=2.7){const $=new Ft;$.position.set(S,0,b),$.rotation.y=C;const K=_;return u(.16,2.66,.46,K,-U/2,1.33,0,$),u(.16,2.66,.46,K,U/2,1.33,0,$),u(U+.32,.18,.46,K,0,2.64,0,$),u(.11,2.43,.05,f,-U/2+.16,1.21,0,$),u(.11,2.43,.05,f,U/2-.16,1.21,0,$),r.add($),$}V(-15.2,-2.72,0),V(5.75,-2.72,0),V(-15.2,2.72,0),V(9.75,2.72,0);function q(S,b,C=7.5,U=0){const $=new Ft;$.position.set(S,1.94,b),$.rotation.y=U,u(C+.25,2.45,.11,_,0,0,0,$);const K=new Et(new Re(C,2.08),P);K.position.z=.062,$.add(K),u(C+.45,.09,.22,_,0,-1.27,.05,$);const at=u(.09,.05,.03,It({color:14868687,roughness:1}),C*.26,-1.19,.11,$);return at.rotation.z=.08,r.add($),$}q(-11,-12.78,8.2),q(15,-12.78,5.6),q(-11,12.78,6,Math.PI);const D=It({color:9414317,emissive:5401978,emissiveIntensity:.85,roughness:.35});function Y(S){const b=new Ft;b.position.set(-21.78,2.04,S),b.rotation.y=Math.PI/2,u(2.3,1.75,.06,D,0,0,0,b);for(let C=-1;C<=1;C++)u(.065,1.8,.13,g,C*.76,0,.02,b);u(2.42,.08,.14,g,0,.9,.02,b),u(2.42,.1,.16,_,0,-.92,.02,b),u(2.5,.1,.15,_,0,.96,.02,b),r.add(b)}Y(-9.4),Y(-6.3);const J=It({color:7090727,roughness:.88}),F=It({color:12826505,roughness:1});function H(S,b,C=0,U=!1){const $=new Ft;$.position.set(S,0,b),$.rotation.y=C,u(1.35,.09,.7,p,0,.76,0,$);for(const at of[-1,1])for(const ct of[-1,1])u(.07,.73,.07,x,at*.58,.37,ct*.26,$);u(.5,.025,.32,F,-.1,.815,.02,$).rotation.y=.12,u(.24,.03,.17,J,.38,.82,-.12,$).rotation.z=-.05;const K=new Ft;K.position.set(0,0,.72),u(.48,.075,.45,p,0,.49,0,K),u(.46,.55,.07,p,0,.8,.23,K);for(const at of[-1,1])for(const ct of[-1,1])u(.055,.49,.055,x,at*.19,.245,ct*.16,K);return $.add(K),U&&($.rotation.z=Math.PI*.42,$.position.y=.28),r.add($),y(S,b+(U?0:.25),1.55,1.45,"prop"),$}H(-17,-6.4,.04),H(-17,-9.1,-.03),H(-17,-11.35,.05),H(-9.6,-6.4,-.07),H(-9.6,-9.1,.02),H(-9.6,-11.35,.04),H(2.8,-9.8,.5,!0);const k=new Ft;k.position.set(-3.9,0,-10.55),k.rotation.y=.05,u(2.3,.12,1.02,_,0,.82,0,k),u(2.1,.8,.86,_,0,.41,0,k),u(1.7,.42,.04,p,0,.45,-.45,k),u(.17,.08,.04,x,0,.58,-.48,k),u(.17,.08,.04,x,0,.42,-.48,k),u(.36,.03,.27,F,-.45,.9,.06,k).rotation.y=-.12;const tt=new Et(new ge(.11,12,10),It({color:7610911,roughness:.55}));tt.scale.y=.86,tt.position.set(.57,.93,.12),k.add(tt),u(.02,.1,.02,_,.57,1.02,.12,k),r.add(k),y(-3.9,-10.55,2.5,1.2,"prop");const rt=new Ft;rt.position.set(-3.9,0,-9.35),u(.58,.09,.55,_,0,.52,0,rt),u(.56,.85,.08,_,0,.95,.27,rt),u(.08,.5,.08,x,-.24,.25,.2,rt),u(.08,.5,.08,x,.24,.25,.2,rt),u(.08,.25,.08,x,0,.13,-.2,rt),r.add(rt),y(-3.9,-9.35,.72,.75,"prop");function bt(S,b,C=0,U=1.8){const $=new Ft;$.position.set(S,0,b),$.rotation.y=C,u(U,2.4,.44,_,0,1.2,0,$),u(U-.16,2.2,.05,m,0,1.22,.2,$);for(let K=0;K<4;K++){u(U-.1,.07,.4,p,0,.38+K*.55,.02,$);let at=-U/2+.14;for(let ct=0;ct<7;ct++){const wt=.07+Math.random()*.06,Bt=.32+Math.random()*.19,yt=[8138539,2902096,7826741,4017464,5651549,10192720];u(wt,Bt,.27,It({color:yt[(ct+K)%yt.length],roughness:.9}),at,.42+K*.55+Bt/2,.08,$),at+=wt+.015}}r.add($),y(S,b,Math.abs(Math.cos(C))*U+.5,Math.abs(Math.sin(C))*U+.5,"tall")}bt(-21.35,-7.8,Math.PI/2,2.1),bt(-21.35,-5.3,Math.PI/2,1.4);const At=new Ft;At.position.set(-19.8,0,-11.4),u(.8,.08,.8,_,0,.8,0,At),u(.09,.8,.09,x,0,.4,0,At);const j=new Et(new ge(.38,20,14),It({color:4681071,roughness:.7}));j.position.y=1.24,At.add(j),r.add(At),y(-19.8,-11.4,.9,.9,"prop");const mt=It({map:c,color:12366744,roughness:1,side:yn});for(let S=0;S<16;S++){const b=new Et(new Re(.28+Math.random()*.3,.4+Math.random()*.28),mt);b.rotation.x=-Math.PI/2,b.rotation.z=Math.random()*Ne,b.position.set(-20+Math.random()*16,.012,-12+Math.random()*8),r.add(b)}const Tt=new Ss({map:jl(),transparent:!0,opacity:.7,depthWrite:!1}),Dt=new Et(new Re(1.25,1.25),Tt);Dt.rotation.x=-Math.PI/2,Dt.rotation.z=-.7,Dt.position.set(-2.2,.018,-6.1),r.add(Dt);const Mt=new Et(new Re(3.25,1.86),It({map:hg(),roughness:.94}));Mt.position.set(-1.19,2.03,-7.9),Mt.rotation.y=-Math.PI/2,r.add(Mt);const zt=new Et(new Re(1.18,1.62),It({map:pg(),roughness:.94}));zt.position.set(-1.19,2.04,-5.6),zt.rotation.y=-Math.PI/2,r.add(zt);const Se=new Et(new Re(8.15,.32),It({map:fg(),roughness:.9}));Se.position.set(-11,3.24,-12.74),r.add(Se);const Nt=new Ft;Nt.position.set(-1.55,0,-8.1),u(1.42,1.55,.55,_,0,.78,0,Nt);for(let S=0;S<3;S++)for(let b=0;b<3;b++)u(.38,.4,.05,m,-.45+b*.44,.45+S*.44,-.3,Nt);u(1.5,.07,.62,_,0,1.58,0,Nt),u(.28,.32,.18,It({color:7617071,roughness:.95}),-.44,.66,-.22,Nt).rotation.z=.1;const re=new Et(new ge(.11,10,8),It({color:13880498,roughness:.9}));re.position.set(.43,1.1,-.22),Nt.add(re),r.add(Nt),y(-1.55,-8.1,1.5,.66,"tall");const ne=new Ft;ne.position.set(-20.9,0,-4.2),u(.22,.55,.22,It({color:9120292,roughness:.55}),0,.3,0,ne),u(.08,.16,.08,m,0,.64,0,ne),u(.18,.05,.06,m,.06,.72,.02,ne),r.add(ne);const Zt=new Et(new mn(.24,.2,.58,12),It({color:3359288,roughness:.8}));Zt.position.set(-2,.29,-4),r.add(Zt);const Te=new Ft;Te.position.set(.1,2.63,-12.76);const Ae=new Et(new mn(.32,.32,.08,24),g);Ae.rotation.x=Math.PI/2,Te.add(Ae);const Ge=new Et(new Vr(.28,24),It({map:ug(),roughness:.8}));Ge.position.z=.05,Te.add(Ge),r.add(Te);const me=It({color:10471618,transparent:!0,opacity:.32,roughness:.15,metalness:.1}),on=[8374981,14266958,10898248,6986831,12830390];function ve(S,b,C=0){const U=new Ft;U.position.set(S,0,b),U.rotation.y=C,u(2.7,.08,.9,p,0,.88,0,U),u(2.45,.76,.72,m,0,.4,0,U);for(let K=0;K<5;K++){const at=-1+K*.48;u(.08,.26,.08,me,at,1.08,-.2,U),u(.06,.13,.06,It({color:on[K],emissive:on[K],emissiveIntensity:.25,transparent:!0,opacity:.8}),at,1.02,-.2,U).scale.set(1,1,1),u(.09,.02,.09,me,at,1.22,-.2,U)}u(.2,.03,.16,x,.65,.94,.1,U),u(.04,.33,.04,x,.65,1.08,.11,U);const $=new Et(new mn(.055,.04,.27,10),g);$.rotation.z=.65,$.position.set(.59,1.26,.11),U.add($),r.add(U),y(S,b,C?.95:2.85,C?2.85:.95,"prop")}ve(3.5,-6.6),ve(9.6,-6.6),ve(15.7,-6.6),ve(3.5,-10.1),ve(9.6,-10.1);const De=new Ft;De.position.set(16.2,0,-10.8),u(1.9,.09,.85,_,0,.86,0,De),u(1.7,.78,.68,m,0,.39,0,De),u(.36,.04,.28,F,-.3,.94,.1,De).rotation.y=.2;const Oe=new Ft;Oe.position.set(.36,1.05,.05);const $e=new Et(new ge(.17,14,10),It({color:14012342,roughness:1}));$e.scale.set(.86,1,.9),Oe.add($e),u(.17,.1,.16,It({color:12564122,roughness:1}),0,-.13,.06,Oe);for(const S of[-1,1]){const b=new Et(new ge(.048,8,6),m);b.position.set(S*.07,.02,.135),Oe.add(b)}De.add(Oe),r.add(De),y(16.2,-10.8,2.05,1,"prop");const G=It({color:13222824,roughness:.9}),Me=new Ft;Me.position.set(19.6,0,-11.4),Me.rotation.y=-.4,u(.06,1.45,.06,x,0,.72,0,Me),u(.5,.06,.4,x,0,.03,0,Me);const de=new Et(new ge(.21,14,10),G);de.position.y=2.03,de.scale.set(.84,1,.9),Me.add(de),u(.18,.16,.18,G,0,1.8,0,Me);for(let S=0;S<4;S++){const b=new Et(new oi(.25-S*.018,.022,5,16,Math.PI),G);b.rotation.x=Math.PI/2,b.rotation.z=Math.PI,b.position.set(0,1.63-S*.13,0),Me.add(b)}u(.055,.72,.055,G,0,1.3,0,Me),u(.055,.52,.055,G,-.27,1.43,0,Me).rotation.z=-.18,u(.055,.52,.055,G,.27,1.43,0,Me).rotation.z=.18,r.add(Me),y(19.6,-11.4,.8,.8,"prop");const he=new Et(new Re(1.25,1.85),It({map:Aa("LAB RULES",`1. GOGGLES ON
2. NO SCREAMING
3. NEVER STAY
   AFTER DARK`,"#a9af8d"),roughness:.9}));he.position.set(1.4,2.05,-12.76),r.add(he);const ft=new Ft;ft.position.set(-18.4,0,9.7),ft.rotation.y=-.06,u(3.1,1.16,1.12,It({color:1316886,roughness:.38,metalness:.1}),0,.62,0,ft),u(3.05,.07,.4,It({color:14209977,roughness:.5}),0,.93,.62,ft);for(let S=0;S<16;S++)u(.13,.08,.33,S%7===2||S%7===6?m:It({color:14078915,roughness:.6}),-1.36+S*.18,.99,.64,ft);u(1.55,.13,.85,_,0,.55,1.1,ft),u(.1,.6,.1,m,-.29,.27,1.06,ft),u(.1,.6,.1,m,.29,.27,1.06,ft),u(.46,.02,.33,E,-.6,.99,-.28,ft).rotation.y=.06,r.add(ft),y(-18.4,9.7,3.25,2.25,"prop");function ye(S,b,C){const U=new Ft;U.position.set(S,0,b),U.rotation.y=C,u(.06,1.45,.06,x,0,.72,0,U),u(.5,.02,.34,x,0,1.42,0,U).rotation.x=-.4,u(.43,.01,.27,E,0,1.43,.01,U).rotation.x=-.4,u(.45,.06,.32,x,0,.03,0,U),r.add(U),y(S,b,.55,.55,"prop")}ye(-12.5,7.3,.9),ye(-9.5,9.8,-.7),ye(-13.8,11.1,2.1);const Ut=new Ft;Ut.position.set(-7.2,0,11.8);for(let S=0;S<4;S++){u(1.15,.06,.5,p,0,.14+S*.15,0,Ut),u(1.1,.5,.06,p,0,.39+S*.15,.22,Ut);for(const b of[-1,1])u(.055,.14,.055,x,b*.47,.07+S*.15,-.2,Ut)}r.add(Ut),y(-7.2,11.8,1.3,.72,"prop");function Gt(S,b,C=0){const U=new Ft;U.position.set(S,0,b),U.rotation.y=C;const $=It({color:4930354,roughness:1});u(2.35,.38,.85,$,0,.45,0,U),u(2.35,.78,.26,$,0,.86,.38,U),u(.22,.58,.86,$,-1.19,.68,0,U),u(.22,.58,.86,$,1.19,.68,0,U);for(const K of[-1,1])for(const at of[-1,1])u(.1,.25,.1,_,K*1.01,.12,at*.3,U);r.add(U),y(S,b,C?1.05:2.55,C?2.55:1.05,"prop")}Gt(7.1,10.9,0);const A=new Ft;A.position.set(7.1,0,8.4),u(1.5,.08,.78,p,0,.44,0,A);for(const S of[-1,1])u(.08,.42,.08,_,S*.62,.21,0,A);u(.18,.23,.18,It({color:12301466,roughness:.8}),-.2,.6,0,A),r.add(A),y(7.1,8.4,1.65,.9,"prop");const v=new Ft;v.position.set(18.3,0,11.6),u(5.2,.9,1.1,_,0,.45,0,v),u(5.3,.07,1.18,It({color:10262920,roughness:.32}),0,.93,0,v);for(let S=0;S<3;S++)u(.06,.38,.02,x,-1.4+S*1.4,.55,-.56,v);const X=new Et(new mn(.13,.15,.3,12),x);X.position.set(-1.4,1.12,0),v.add(X),u(1,1.95,.88,It({color:10462618,roughness:.6,metalness:.2}),20.8,.975,9.5),u(.04,.7,.03,x,20.25,1.16,8.98),r.add(v),y(18.3,11.6,5.4,1.25,"prop"),y(20.8,9.5,1.1,1,"prop");const ot=new Ft;ot.position.set(20.55,0,5.4),u(1.45,2.05,.82,It({color:2107683,roughness:.5,metalness:.3}),0,1.02,0,ot),u(1.15,1.34,.04,It({color:7050371,emissive:3561290,emissiveIntensity:.7,transparent:!0,opacity:.62,roughness:.2}),0,1.22,-.43,ot);for(let S=0;S<3;S++)for(let b=0;b<4;b++)u(.13,.18,.06,It({color:[8402222,12820298,5008203][S],roughness:.5}),-.42+b*.29,.76+S*.38,-.5,ot);u(.72,.22,.12,m,0,.35,-.43,ot),r.add(ot),y(20.55,5.4,1.55,.95,"tall");const st=new Ft;st.position.set(2.2,0,8.9),u(2.2,.1,1.05,p,0,.78,0,st);for(const S of[-1,1])for(const b of[-1,1])u(.08,.76,.08,x,S*.9,.38,b*.38,st);u(.3,.02,.22,E,-.2,.84,.12,st).rotation.y=-.15,r.add(st),y(2.2,8.9,2.35,1.2,"prop");const dt=new Ft;dt.position.set(16.9,0,11.1),u(1.9,1.55,.65,_,0,.78,0,dt);for(let S=0;S<4;S++)u(.38,.22,.02,x,-.66+S*.44,1.12,-.34,dt);for(let S=0;S<4;S++)u(.38,.42,.02,x,-.66+S*.44,.62,-.34,dt);u(.26,.4,.02,E,.42,.62,-.355,dt).rotation.z=-.1,r.add(dt),y(16.9,11.1,2.05,.8,"prop");const xt=It({color:4281420,roughness:.55,metalness:.35}),nt=It({color:2504240,roughness:.6,metalness:.3});function it(S,b,C,U=1){const $=b*.66,K=new Ft;K.position.set(S-$/2+.33,0,C);for(let at=0;at<b;at++){const ct=at*.66;u(.63,2.25,.46,xt,ct,1.125,0,K),u(.52,2.05,.02,nt,ct,1.12,.24*U,K);for(let wt=0;wt<3;wt++)u(.31,.025,.02,m,ct,1.95-wt*.075,.252*U,K);u(.055,.12,.035,x,ct+.22,1.14,.265*U,K),u(.22,.055,.012,E,ct,1.72,.262*U,K)}return r.add(K),y(S,C,$,.55,"tall"),{x:S,z:C,total:$,facing:U}}it(-8.8,7,-2.42,1),it(15.7,5,-2.42,1),it(-2.7,4,2.42,-1);const gt=tn(512,320,(S,b,C)=>{S.fillStyle="#68553c",S.fillRect(0,0,b,C),S.strokeStyle="#3b2c1d",S.lineWidth=12,S.strokeRect(6,6,b-12,C-12);const U=["#d6cba7","#c9bd97","#d8d0b2"];for(let $=0;$<8;$++){S.save(),S.translate(40+Math.random()*(b-120),38+Math.random()*(C-120)),S.rotate((Math.random()-.5)*.3),S.fillStyle=U[$%U.length],S.fillRect(0,0,72+Math.random()*45,58+Math.random()*35),S.fillStyle="rgba(35,38,30,.45)";for(let K=0;K<4;K++)S.fillRect(10,16+K*9,42+Math.random()*20,2);S.fillStyle="rgba(136,25,25,.75)",S.beginPath(),S.arc(48,18,5,0,Ne),S.fill(),S.restore()}}),I=new Et(new Re(3.7,2.1),It({map:gt,roughness:.95}));I.position.set(-1.2,1.95,-2.53),I.rotation.y=Math.PI,r.add(I);const et=new Ft;et.position.set(4.3,0,2.38),u(3.8,.16,.55,_,0,1.48,0,et),u(3.8,.16,.55,_,0,.3,0,et);for(const S of[-1,1])u(.16,1.34,.55,_,S*1.82,.85,0,et);u(3.5,1.04,.05,It({color:9150618,transparent:!0,opacity:.22,roughness:.15}),0,.88,-.18,et);for(let S=0;S<3;S++){const b=new Et(new mn(.09,.13,.42,8),It({color:12097864,metalness:.75,roughness:.28}));b.position.set(-1.05+S*1.05,.72,0),et.add(b),u(.3,.07,.3,_,-1.05+S*1.05,.46,0,et)}r.add(et),y(4.3,2.38,3.9,.7,"tall");const Q=new Ft;Q.position.set(-11.8,0,1.65),u(2.4,.09,.48,p,0,.46,0,Q),u(.1,.46,.45,x,-.95,.23,0,Q),u(.1,.46,.45,x,.95,.23,0,Q),u(2.3,.06,.07,x,0,.08,0,Q),r.add(Q),y(-11.8,1.65,2.55,.62,"prop");const ht=new Ft;ht.position.set(18.7,0,1.8),ht.rotation.y=-.35;const ut=It({color:12559675,roughness:.8});u(.45,.8,.04,ut,0,.45,-.1,ht).rotation.x=.25,u(.45,.8,.04,ut,0,.45,.1,ht).rotation.x=-.25,u(.05,.8,.05,ut,0,.45,0,ht),r.add(ht);const pt=new Et(new mn(.24,.2,.38,12),It({color:5135185,roughness:.5,metalness:.2}));pt.position.set(19.5,.19,2.1),r.add(pt),u(.04,1.5,.04,p,19.6,.82,2.1),u(.3,.2,.12,It({color:7433302,roughness:1}),19.6,.13,2.1);const Lt=new Et(new Re(1.05,1.55),It({map:Aa("QUIET PLEASE",`AFTER 3 PM
NO RUNNING
NO TALKING
NO SCREAMING`,"#c4b68f"),roughness:.9}));Lt.position.set(1.9,2,2.52),Lt.rotation.y=Math.PI,r.add(Lt);const Wt=new Et(new Re(1.05,1.55),It({map:Aa("MISSING",`TOMMY REID
AGE 12
LAST SEEN IN
CLASSROOM 13`,"#b7ad8c"),roughness:.9}));Wt.position.set(-12.7,2,2.52),Wt.rotation.y=Math.PI,r.add(Wt);const lt=new Et(new Re(5.1,1.59),It({map:mg(),roughness:.94}));lt.position.set(-7.8,2.07,2.53),lt.rotation.y=Math.PI,r.add(lt);for(const S of[-10.12,-5.48])u(.1,1.8,.08,_,S,2.07,2.5);const Rt=new Ft;Rt.position.set(21.68,0,0);const Xt=It({color:4666923,map:l,roughness:.7});for(const S of[-.72,.72])u(.13,2.56,1.34,Xt,0,1.28,S,Rt),u(.04,1.9,.08,x,-.08,1.2,S+(S<0?.45:-.45),Rt),u(.15,.32,1.31,x,-.02,.18,S,Rt);u(.2,3,.2,_,0,1.5,-1.5,Rt),u(.2,3,.2,_,0,1.5,1.5,Rt),u(.2,.2,3.2,_,0,2.98,0,Rt),r.add(Rt);const vt=Ql("EXIT","#bf3b31","#101714"),oe=Ql("EXIT","#d7f18d","#142116"),fe=It({map:vt,emissive:8002067,emissiveIntensity:.7,roughness:.6}),nn=new Et(new Re(1.65,.52),fe);nn.position.set(21.48,3,0),nn.userData.noMerge=!0,nn.rotation.y=-Math.PI/2,r.add(nn);const pi=new Is(11743524,0,1,2);pi.position.set(20.2,2.6,0);const rs=It({color:9079933,metalness:.75,roughness:.42}),Tn=new Ft;Tn.position.set(21.52,1.3,0);for(let S=0;S<5;S++){const b=new Et(new oi(.11,.025,5,8),rs);b.rotation.z=S%2?0:Math.PI/2,b.position.set(0,0,-.44+S*.22),Tn.add(b)}u(.32,.4,.16,It({color:10062140,metalness:.6,roughness:.4}),0,-.1,.02,Tn),u(.16,.15,.05,m,0,.06,.1,Tn),Tn.userData.noMerge=!0,r.add(Tn);function An(S,b,C=14279883,U=16,$=0){const K=new Ft;K.position.set(S,3.3,b),u(2.3,.09,.42,g,0,0,0,K);const at=u(2.05,.025,.27,It({color:15264210,emissive:C,emissiveIntensity:1.15,roughness:.45}),0,-.06,0,K);at.userData.noMerge=!0,r.add(K);const ct=new Is(C,U,11,2);return ct.position.set(S,2.98,b),r.add(ct),i.push({light:ct,panel:at,base:U,flicker:$,phase:Math.random()*100}),ct}An(-11,-8.2,14410178,20,.14),An(10.5,-8.2,13623234,18,0),An(-11.5,7.9,14080444,18,.2),An(9.7,7.9,14735030,18,0),An(-8,0,12570809,16,.55),An(4.4,0,13359290,16,0),An(16.2,0,13819074,18,.04);const as=new oh(7902626,1.25);as.position.set(-15,8,-5),r.add(as);const Fn=tn(128,128,(S,b,C)=>{const U=S.createRadialGradient(b/2,C/2,0,b/2,C/2,b/2);U.addColorStop(0,"rgba(238,224,151,.9)"),U.addColorStop(.3,"rgba(208,188,92,.36)"),U.addColorStop(1,"rgba(160,130,30,0)"),S.fillStyle=U,S.fillRect(0,0,b,C)});function On(S,b,C,U,$){const K=new Ft;K.position.set(b,C,U);const at=new Et(new ui(.36,.48,.012),It({map:c,color:15130560,emissive:5327400,emissiveIntensity:.35,roughness:.8}));at.rotation.x=-.1,K.add(at);const ct=new mo(new Fr({map:Fn,color:16769162,transparent:!0,opacity:.62,depthWrite:!1,blending:Rr}));ct.scale.set(2.15,2.15,1),ct.position.z=-.04,K.add(ct),u(.05,.35,.005,It({color:8264475,roughness:.8}),0,.12,.01,K),K.userData.noMerge=!0,r.add(K);const wt={id:S,pos:new W(b,C,U),group:K,quote:$,collected:!1,baseY:C};return s.push(wt),wt}const Hs=[On(0,-4.3,1.12,-10.45,"“You forgot to be quiet.”"),On(1,16,1.22,-10.75,"“The lab is no place to hide.”"),On(2,-17,1.34,9.75,"“I can hear your heartbeat.”"),On(3,16.7,1.72,10.98,"“Teachers never stop watching.”"),On(4,.8,.62,-.95,"“One more slip and you disappear.”")],Vs=new Ss({color:9812357,transparent:!0,opacity:.18,side:yn,depthWrite:!1}),mi=[{id:"lockerA",pos:new W(-8.15,0,-1.55),stand:new W(-8.15,0,-1.55),yaw:-2.2,label:"LOCKER 06"},{id:"lockerB",pos:new W(15.4,0,-1.55),stand:new W(15.4,0,-1.55),yaw:2.2,label:"LOCKER 31"},{id:"lockerC",pos:new W(-2.75,0,1.78),stand:new W(-2.75,0,1.78),yaw:-.85,label:"LOCKER 12"}];for(const S of mi){const b=new Et(new Re(.72,2),Vs);b.position.set(S.pos.x,1.15,S.pos.z+(S.pos.z>0?-.28:.28)),b.rotation.y=S.pos.z>0?Math.PI:0,r.add(b),u(.06,.15,.04,x,S.pos.x+.2,1.1,S.pos.z+(S.pos.z>0?-.2:.2))}const Ci=320,gi=new Float32Array(Ci*3);for(let S=0;S<Ci;S++)gi[S*3]=-21+Math.random()*42,gi[S*3+1]=.2+Math.random()*2.8,gi[S*3+2]=-12+Math.random()*24;const $n=new en;$n.setAttribute("position",new Dn(gi,3));const Kr=new Oc({color:14277822,size:.025,transparent:!0,opacity:.3,depthWrite:!1,sizeAttenuation:!0}),Pi=new Zd($n,Kr);r.add(Pi);const Ws=new Ss({map:jl(),color:6100759,transparent:!0,opacity:.24,depthWrite:!1});for(let S=0;S<4;S++){const b=new Et(new Re(.42,.42),Ws);b.rotation.x=-Math.PI/2,b.rotation.z=Math.random(),b.position.set(-14.2+S*.4,.016,-3.1-S*.26),r.add(b)}const Zr=xg(t);function $r(S,b,C=.46){if(S<dn.minX+C||S>dn.maxX-C||b<dn.minZ+C||b>dn.maxZ-C)return!1;for(const U of t){const $=Math.max(U.minX,Math.min(S,U.maxX)),K=Math.max(U.minZ,Math.min(b,U.maxZ)),at=S-$,ct=b-K;if(at*at+ct*ct<C*C)return!1}return!0}function Jr(S,b=.35){for(let C=0;C<3;C++)for(const U of t){const $=Math.max(U.minX,Math.min(S.x,U.maxX)),K=Math.max(U.minZ,Math.min(S.z,U.maxZ));let at=S.x-$,ct=S.z-K;const wt=at*at+ct*ct;if(wt<b*b)if(wt>1e-5){const Bt=Math.sqrt(wt);S.x+=at/Bt*(b-Bt),S.z+=ct/Bt*(b-Bt)}else{const Bt=S.x-U.minX,yt=U.maxX-S.x,$t=S.z-U.minZ,we=U.maxZ-S.z,ce=Math.min(Bt,yt,$t,we);ce===Bt?S.x=U.minX-b:ce===yt?S.x=U.maxX+b:ce===$t?S.z=U.minZ-b:S.z=U.maxZ+b}}S.x=Wn.clamp(S.x,dn.minX+b,dn.maxX-b),S.z=Wn.clamp(S.z,dn.minZ+b,dn.maxZ-b)}function Xs(S,b){const C=b.x-S.x,U=b.z-S.z,$=Math.hypot(C,U);if($<.001)return!0;const K=Math.ceil($/.22);for(let at=1;at<K;at++){const ct=at/K,wt=S.x+C*ct,Bt=S.z+U*ct;for(const yt of e)if(wt>yt.minX&&wt<yt.maxX&&Bt>yt.minZ&&Bt<yt.maxZ)return!1}return!0}function M(S,b){for(const U of i){const $=Math.sin(S*(2.2+U.flicker)+U.phase)*Math.sin(S*17.3+U.phase*2.7);let K=1;U.flicker>0?(K=.82+.18*Math.sin(S*5+U.phase),$>.78&&(K=Math.random()>.5?.12:1.1),U.flicker>2&&(K*=.75+.25*Math.sin(S*2.1+U.phase))):K=.96+.04*Math.sin(S*6+U.phase),U.light.intensity=U.base*3.45*K,U.panel.material.emissiveIntensity=.55+K*.55}for(const U of s){if(U.collected)continue;U.group.position.y=U.baseY+Math.sin(S*1.7+U.id*2.1)*.055,U.group.rotation.y=Math.sin(S*.7+U.id)*.23;const $=U.group.children[1];$.material.opacity=.42+.18*Math.sin(S*2+U.id)}pi.intensity=12+Math.sin(S*1.5)*5.2;const C=Pi.geometry.attributes.position.array;for(let U=0;U<Ci;U++)C[U*3+1]+=b*.02*(1+U%5),C[U*3+1]>3.1&&(C[U*3+1]=.15),C[U*3]+=Math.sin(S*.2+U)*b*.01;Pi.geometry.attributes.position.needsUpdate=!0}function O(S){S?(fe.map=oe,fe.emissive.set(6983486),fe.emissiveIntensity=1.4,pi.color.set(10473822),Tn.visible=!1):(fe.map=vt,fe.emissive.set(8002067),fe.emissiveIntensity=.7,pi.color.set(11743524),Tn.visible=!0),fe.needsUpdate=!0}return _g(r),{root:r,colliders:t,wallColliders:e,slips:Hs,hidingSpots:mi,lights:i,nav:Zr,bounds:dn,playerStart:new W(-12.4,0,-4.7),playerStartYaw:Math.PI*.63,teacherStart:new W(13.2,0,0),exitPos:new W(20.7,0,0),isWalkable:$r,resolveCollisions:Jr,lineOfSight:Xs,update:M,setExitUnlocked:O,exitSign:nn,roomAt(S,b){return b>-2.72&&b<2.72?S>19?"EAST EXIT":"SECOND FLOOR HALL":b<=-2.72?S<-1?"CLASSROOM 13":"SCIENCE LAB":S<-5?"MUSIC ROOM":"STAFF LOUNGE"}}}function _g(n){n.updateMatrixWorld(!0);const t=new Map,e=[];n.traverse(i=>{if(!i.isMesh)return;let s=i;for(;s;){if(s.userData&&s.userData.noMerge)return;s=s.parent}const r=i.material;if(!r||Array.isArray(r))return;let a;r.map||r.alphaMap||r.emissiveMap||r.normalMap?a=`tex:${r.uuid}`:a=`mat:${r.type}:${r.color?r.color.getHexString():""}:${r.roughness||0}:${r.metalness||0}:${r.emissive?r.emissive.getHexString():""}:${r.emissiveIntensity||0}:${r.transparent?1:0}:${r.opacity}:${r.side}`;let o=t.get(a);o||(o={material:r,geoms:[]},t.set(a,o));let l=i.geometry.index?i.geometry.toNonIndexed():i.geometry.clone();l.applyMatrix4(i.matrixWorld),o.geoms.push(l),e.push(i)});for(const i of e)i.parent&&i.parent.remove(i);for(const i of t.values()){if(!i.geoms.length)continue;const s=i.geoms.length===1?i.geoms[0]:rg(i.geoms,!1);if(!s){for(const a of i.geoms){const o=new Et(a,i.material);o.matrixAutoUpdate=!1,n.add(o)}continue}const r=new Et(s,i.material);r.matrixAutoUpdate=!1,n.add(r)}}function xg(n){const e=dn.minX,i=dn.maxX,s=dn.minZ,r=dn.maxZ,a=Math.floor((i-e)/.6)+1,o=Math.floor((r-s)/.6)+1,l=new Uint8Array(a*o),c=.43,d=(x,g)=>{for(const m of n){const E=Math.max(m.minX,Math.min(x,m.maxX)),P=Math.max(m.minZ,Math.min(g,m.maxZ)),T=x-E,R=g-P;if(T*T+R*R<c*c)return!0}return!1};for(let x=0;x<o;x++)for(let g=0;g<a;g++){const m=e+g*.6,E=s+x*.6;l[x*a+g]=d(m,E)?0:1}function f(x,g){return g*a+x}function h(x){return{x:e+x%a*.6,z:s+Math.floor(x/a)*.6}}function p(x,g){let m=-1,E=1/0;const P=Math.round((x-e)/.6),T=Math.round((g-s)/.6);for(let R=0;R<15&&m<0;R++)for(let w=T-R;w<=T+R;w++)for(let u=P-R;u<=P+R;u++){if(u<0||w<0||u>=a||w>=o||!l[f(u,w)])continue;const y=h(f(u,w)),z=(y.x-x)**2+(y.z-g)**2;z<E&&(E=z,m=f(u,w))}return m}function _(x,g){if(x<0||g<0)return[];const m=[x],E=new Int32Array(a*o).fill(-1),P=new Float32Array(a*o).fill(1/0),T=new Float32Array(a*o).fill(1/0),R=new Uint8Array(a*o);P[x]=0;const w=h(g),u=z=>{const N=h(z);return Math.hypot(N.x-w.x,N.z-w.z)};T[x]=u(x);let y=0;for(;m.length&&y++<18e3;){let z=0;for(let q=1;q<m.length;q++)T[m[q]]<T[m[z]]&&(z=q);const N=m.splice(z,1)[0];if(N===g){const q=[];let D=N;for(;D!==-1;)q.push(D),D=E[D];return q.reverse()}R[N]=1;const B=N%a,V=Math.floor(N/a);for(let q=-1;q<=1;q++)for(let D=-1;D<=1;D++){if(!q&&!D)continue;const Y=B+D,J=V+q;if(Y<0||J<0||Y>=a||J>=o)continue;const F=f(Y,J);if(!l[F]||R[F]||D&&q&&(!l[f(B+D,V)]||!l[f(B,V+q)]))continue;const H=D&&q?1.414:1,k=P[N]+H;k<P[F]&&(E[F]=N,P[F]=k,T[F]=k+u(F)*1.08,m.includes(F)||m.push(F))}}return[]}return{cell:.6,cols:a,rows:o,walk:l,point(x){return h(x)},nearest:p,path(x,g){const m=p(x.x,x.z),E=p(g.x,g.z);return m<0||E<0?[]:_(m,E).map(h)}}}const Br=Math.PI*2;function Jt(n={}){const{roughness:t,metalness:e,...i}=n;return new Hc(i)}function vg(){const n=document.createElement("canvas");n.width=n.height=128;const t=n.getContext("2d"),e=t.createRadialGradient(64,64,4,64,64,60);return e.addColorStop(0,"rgba(0,0,0,.78)"),e.addColorStop(.45,"rgba(0,0,0,.38)"),e.addColorStop(1,"rgba(0,0,0,0)"),t.fillStyle=e,t.fillRect(0,0,128,128),new Hr(n)}const Mg=vg();function iu(n=1.1){const t=new Ss({map:Mg,transparent:!0,opacity:.6,depthWrite:!1}),e=new Et(new Re(n,n),t);return e.rotation.x=-Math.PI/2,e.position.y=.013,e.renderOrder=1,e}function Yt(n,t,e,i,s,r,a,o){const l=new Et(new ui(n,t,e),i);return l.position.set(s,r,a),o.add(l),l}function wa(n,t){const e=document.createElement("canvas");e.width=e.height=128;const i=e.getContext("2d");i.clearRect(0,0,128,128),i.fillStyle="rgba(7,11,9,.75)",i.beginPath(),i.arc(64,64,44,0,Br),i.fill(),i.strokeStyle=t,i.lineWidth=4,i.beginPath(),i.arc(64,64,45,0,Br),i.stroke(),i.fillStyle=t,i.font='bold 66px "Courier New", monospace',i.textAlign="center",i.textBaseline="middle",i.fillText(n,64,68);const s=new Hr(e);return s.colorSpace=Ke,s}const Ra={question:wa("?","#d9cf94"),alert:wa("!","#e65140"),hunt:wa("!!","#e02f2f")};function Sg(){const n=new Ft,t=new Ft;t.scale.setScalar(.78),n.add(t);const e=iu(1.05);n.add(e);const i=Jt({color:13214079,roughness:.92}),s=Jt({color:3361880,roughness:.92}),r=Jt({color:2241598,roughness:.95}),a=Jt({color:2699581,roughness:.95}),o=Jt({color:1776923,roughness:.8}),l=Jt({color:2826521,roughness:1}),c=Jt({color:7159087,roughness:.92}),d=new Ft;d.position.y=.88,t.add(d);const f=new Ft;f.position.set(-.17,0,0),d.add(f),Yt(.22,.76,.25,a,0,-.38,0,f),Yt(.24,.13,.37,o,0,-.79,.08,f);const h=new Ft;h.position.set(.17,0,0),d.add(h),Yt(.22,.76,.25,a,0,-.38,0,h),Yt(.24,.13,.37,o,0,-.79,.08,h);const p=new Ft;p.position.y=.36,d.add(p),Yt(.58,.67,.34,s,0,.28,0,p);const _=new Et(new oi(.2,.075,7,14,Math.PI),r);_.rotation.x=Math.PI/2,_.position.set(0,.63,-.14),p.add(_),Yt(.29,.16,.025,r,0,.1,-.18,p),Yt(.44,.04,.02,r,0,.57,-.18,p);const x=new Et(new mn(.075,.087,.16,10),i);x.position.set(0,.68,0),p.add(x);for(const H of[-1,1]){const k=new Et(new ge(.11,10,8),s);k.position.set(H*.275,.55,0),p.add(k)}const g=new Ft;g.position.set(0,.94,.015),p.add(g);const m=new Et(new ge(.18,18,14),i);m.scale.set(.94,1.04,.96),g.add(m);const E=new Et(new ge(.179,16,12),l);E.position.set(0,.005,-.062),E.scale.set(.99,1.03,.93),g.add(E);const P=new Et(new ge(.185,16,12,0,Br,0,Math.PI*.58),l);P.position.y=.035,g.add(P);const T=Yt(.26,.09,.08,l,0,.1,.14,g);T.rotation.x=-.35;const R=Jt({color:1448216,roughness:.7});for(const H of[-1,1]){const k=new Et(new ge(.024,8,6),R);k.position.set(H*.064,.015,.166),g.add(k)}Yt(.07,.012,.02,R,0,-.065,.166,g);const w=new Ft;w.position.set(0,.3,-.26),p.add(w),Yt(.34,.42,.13,c,0,0,0,w),Yt(.28,.12,.07,c,0,-.07,-.05,w),Yt(.25,.04,.025,Jt({color:12887660,roughness:.8}),0,.1,.075,w);const u=new Ft;u.position.set(-.36,1.48,0),t.add(u),Yt(.13,.48,.13,s,0,-.22,0,u);const y=new Et(new ge(.065,8,6),i);y.position.set(0,-.49,.015),u.add(y),Yt(.14,.09,.14,r,0,-.43,0,u);const z=new Ft;z.position.set(.36,1.48,0),t.add(z),Yt(.13,.48,.13,s,0,-.22,0,z);const N=new Et(new ge(.065,8,6),i);N.position.set(0,-.49,.015),z.add(N),Yt(.14,.09,.14,r,0,-.43,0,z),Yt(.025,.16,.025,Jt({color:14137421,roughness:.5,metalness:.3}),.09,-.5,.08,z);const B=new Ft;B.position.set(0,-.5,.09),z.add(B);const V=new Et(new mn(.035,.043,.2,10),Jt({color:1778464,roughness:.5,metalness:.5}));V.rotation.x=Math.PI/2,B.add(V);const q=Jt({color:14541495,emissive:15917731,emissiveIntensity:2.2}),D=new Et(new Vr(.033,12),q);D.position.z=.104,B.add(D);const Y=new Wc(16770736,16,13,.4,.62,1.7);Y.position.set(0,1,.1),Y.target.position.set(0,.15,8),n.add(Y),n.add(Y.target);const J=new Is(14278844,1.6,3.2,2);J.position.set(0,1.6,.8),n.add(J);const F={root:n,visual:t,hips:d,head:g,torso:p,leftArm:u,rightArm:z,leftLeg:f,rightLeg:h,flashlight:Y,lensMat:q,fill:J,walkPhase:0,moveAmount:0,yaw:0,visible:!0};return F.update=(H,k,tt,rt)=>{const bt=Math.min(1,k/Math.max(.5,tt));F.moveAmount+=(bt-F.moveAmount)*Math.min(1,H*8),F.walkPhase+=H*(3.5+k*1.1);const At=F.moveAmount*Math.min(1,k/3.3),j=Math.sin(F.walkPhase),mt=Math.cos(F.walkPhase);f.rotation.x=j*.62*At,h.rotation.x=-j*.62*At,u.rotation.x=-j*.52*At-.08,z.rotation.x=j*.34*At-.36,u.rotation.z=.05,z.rotation.z=-.08,d.position.y=.88+Math.abs(mt)*.035*At,p.rotation.x=.035*At,g.rotation.y=Math.sin(rt*.8)*.03,g.rotation.z=Math.sin(rt*.6)*.015,t.rotation.z=j*.012*At},F.setVisible=H=>{t.visible=H,e.visible=H,Y.visible=H},F.reset=(H,k,tt)=>{n.position.set(H,0,k),n.rotation.y=tt,F.walkPhase=0,F.moveAmount=0},F}function yg(){const n=document.createElement("canvas");n.width=n.height=64;const t=n.getContext("2d"),e=t.createRadialGradient(32,32,0,32,32,32);e.addColorStop(0,"rgba(255,240,190,1)"),e.addColorStop(.25,"rgba(255,190,70,.8)"),e.addColorStop(.6,"rgba(255,150,30,.2)"),e.addColorStop(1,"rgba(255,120,0,0)"),t.fillStyle=e,t.fillRect(0,0,64,64);const i=new Hr(n);return i.colorSpace=Ke,i}const Eg=yg();function bg(){const n=new Ft,t=new Ft;n.add(t),n.add(iu(1.5));const e=Jt({color:13090988,roughness:.96}),i=Jt({color:9406324,roughness:1}),s=Jt({color:3877682,roughness:.92}),r=Jt({color:6314830,roughness:.98}),a=Jt({color:10197383,roughness:.95}),o=Jt({color:2564898,roughness:1}),l=Jt({color:6775386,roughness:1}),c=Jt({color:723979,roughness:.8});Jt({color:13946548,roughness:.8});const d=new Et(new mn(.3,.58,1.35,18,1,!1),s);d.position.y=.77,t.add(d);const f=new Et(new oi(.54,.028,5,30),Jt({color:1512470,roughness:1}));f.rotation.x=Math.PI/2,f.position.y=.11,t.add(f);for(let H=0;H<4;H++){const k=new Et(new ge(.02,6,5),c);k.position.set(0,.72+H*.17,.31-H*.025),t.add(k)}const h=new Ft;h.position.y=1.42,t.add(h),Yt(.56,.62,.34,a,0,0,0,h);const p=Yt(.21,.65,.37,r,-.27,.01,0,h);p.rotation.z=-.04;const _=Yt(.21,.65,.37,r,.27,.01,0,h);_.rotation.z=.04,Yt(.22,.03,.02,l,-.15,.27,.185,h),Yt(.14,.18,.012,Jt({color:14143922,roughness:.8}),-.19,-.02,.18,h),Yt(.05,.06,.005,Jt({color:5382177,roughness:.8}),-.19,.012,.188,h),Yt(.16,.16,.16,i,0,.72,0,h);const x=new Ft;x.position.set(0,.92,.025),h.add(x);const g=new Et(new ge(.235,20,16),e);g.scale.set(.86,1.06,.92),x.add(g);for(const H of[-1,1]){const k=new Et(new ge(.1,10,8),i);k.scale.set(.55,.8,.35),k.position.set(H*.135,-.075,.12),x.add(k)}const m=new Et(new ge(.247,18,14,0,Br,0,Math.PI*.6),o);m.scale.set(.9,1.02,.95),m.position.set(0,.04,-.025),x.add(m);const E=new Et(new ge(.14,12,10),l);E.position.set(0,.17,-.215),E.scale.set(1,.85,.9),x.add(E);for(let H=0;H<4;H++){const k=.1+Math.random()*.06,tt=Yt(.022+H%2*.008,k,.01,H===2?l:o,-.14+H*.093,.17-k*.5,.222+Math.random()*.008,x);tt.rotation.z=-.22+H*.14}for(const H of[-1,1]){const k=Yt(.04,.36,.055,H<0?l:o,H*.208,-.12,.07,x);k.rotation.z=H*.07}for(const H of[-1,1]){const k=new Et(new ge(.074,12,8),c);k.scale.set(1,1.16,.42),k.position.set(H*.087,.01,.196),x.add(k);const tt=new Et(new ge(.026,10,8),Jt({color:16765562,emissive:16749592,emissiveIntensity:2.7,roughness:.2}));tt.position.set(H*.087,.012,.232),x.add(tt);const rt=new mo(new Fr({map:Eg,color:16747551,transparent:!0,opacity:.3,depthWrite:!1,blending:Rr}));rt.scale.set(.115,.115,1),rt.position.set(H*.087,.012,.252),x.add(rt);const bt=Yt(.13,.026,.03,o,H*.088,.095,.21,x);bt.rotation.z=H*-.22;const At=Yt(.11,.03,.02,i,H*.087,-.065,.216,x);At.rotation.z=H*.12;const j=new Et(new oi(.09,.006,4,18),Jt({color:4867385,metalness:.5,roughness:.6}));j.position.set(H*.087,.01,.236),x.add(j)}Yt(.075,.009,.009,Jt({color:4867385,metalness:.5,roughness:.6}),0,.01,.236,x);const P=new Et(new Bo(.034,.13,6),i);P.rotation.x=Math.PI*.52,P.position.set(0,-.035,.235),x.add(P);const T=Yt(.2,.062,.016,Jt({color:1771273,roughness:.95}),0,-.147,.218,x);T.rotation.z=.045,Yt(.17,.012,.009,Jt({color:4992042,roughness:.95}),0,-.187,.219,x);const R=Jt({color:11116676,roughness:.9});for(let H=0;H<5;H++){const k=.014+(H%3===0?.008:0),tt=Yt(k,.022+H%2*.012,.007,R,-.066+H*.032,-.138-H%2*.005,.2275,x);tt.rotation.z=-.1+H%2*.22}for(let H=0;H<3;H++){const k=Yt(.09,.008,.006,i,0,-.095+H*.015,.226,x);k.rotation.z=-.06+H*.06}for(const H of[-1,1]){const k=new Et(new ge(.026,6,5),Jt({color:9141327,metalness:.6,roughness:.5}));k.position.set(H*.215,-.03,.02),x.add(k)}const w=new Ft;w.position.set(-.33,1.72,0),t.add(w);const u=Yt(.15,.68,.15,r,0,-.31,0,w);u.rotation.z=.02;const y=new Et(new ge(.085,10,8),e);y.scale.set(.8,1.35,.65),y.position.set(0,-.72,.02),w.add(y);for(let H=0;H<4;H++){const k=Yt(.018,.15,.018,e,-.045+H*.029,-.81,.035,w);k.rotation.z=-.08+H*.04}const z=new Ft;z.position.set(.33,1.72,0),t.add(z),Yt(.15,.68,.15,r,0,-.31,0,z);const N=new Et(new ge(.085,10,8),e);N.scale.set(.8,1.35,.65),N.position.set(0,-.72,.02),z.add(N);const B=new Ft;B.position.set(.02,-.77,.09),B.rotation.z=.12,z.add(B),Yt(.09,.78,.025,Jt({color:9069372,roughness:.62}),0,-.27,0,B);for(let H=0;H<8;H++)Yt(.045,.005,.003,Jt({color:3023897,roughness:.7}),-.012,-.06-H*.07,.015,B);Yt(.1,.14,.03,Jt({color:9342330,metalness:.5,roughness:.45}),0,-.73,0,B);const V=new Et(new oi(.055,.006,4,10),Jt({color:10723460,metalness:.7,roughness:.4}));V.position.set(.3,1.18,.19),t.add(V);for(let H=0;H<3;H++)Yt(.025,.11,.012,Jt({color:10131582,metalness:.6,roughness:.45}),.3+(H-1)*.035,1.09,.19,t);const q=new Ft;q.position.set(-.02,-.78,.1),w.add(q),Yt(.12,.2,.12,Jt({color:1909791,roughness:.5,metalness:.5}),0,0,0,q),Yt(.1,.13,.025,Jt({color:15259798,emissive:16175720,emissiveIntensity:2.5}),0,0,.068,q);const D=new Wc(16768409,22,13,.27,.62,1.8);D.position.set(-.35,1.05,.2),D.target.position.set(-.1,.1,6),n.add(D),n.add(D.target);const Y=new Is(16742948,.55,.9,2);Y.position.set(0,-.02,.36),x.add(Y);const J=new mo(new Fr({map:Ra.question,transparent:!0,depthTest:!1,opacity:.92}));J.position.set(0,2.65,0),J.scale.set(.7,.7,1),J.visible=!1,n.add(J);const F={root:n,visual:t,head:x,torso:h,dressMesh:d,leftArm:w,rightArm:z,mark:J,spot:D,walkPhase:0,yaw:0,alert:"none",moveAmount:0,twitch:Math.random()*10};return F.setAlert=H=>{F.alert=H,H==="none"?J.visible=!1:(J.visible=!0,J.material.map=Ra[H]||Ra.question,J.material.needsUpdate=!0)},F.update=(H,k,tt,rt=!1)=>{const bt=Math.min(1,k/3.8);F.moveAmount+=(bt-F.moveAmount)*Math.min(1,H*6),F.walkPhase+=H*(2.2+k*2);const At=Math.sin(F.walkPhase),j=Math.cos(F.walkPhase),mt=F.moveAmount;F.leftArm.rotation.x=-At*.42*mt,F.rightArm.rotation.x=At*.26*mt+.06,F.leftArm.rotation.z=-.04,F.rightArm.rotation.z=.05,F.visual.rotation.z=At*.025*mt,F.dressMesh.rotation.y=At*.04*mt,F.dressMesh.rotation.z=At*.012*mt,F.torso.rotation.x=.03+mt*.05,F.torso.position.y=1.42+Math.abs(j)*.015*mt,F.twitch+=H;const Tt=Math.sin(F.twitch*.7)*.06,Dt=Math.sin(F.twitch*10.7)>.995?(Math.random()-.5)*.3:0;F.head.rotation.z=Tt+Dt,F.head.rotation.y=Math.sin(tt*.45+1.7)*.08+(rt?Math.sin(tt*2.2)*.035:0),F.head.rotation.x=rt?-.05:Math.sin(tt*.37)*.03,J.material.opacity=.65+Math.sin(tt*4)*.24,J.position.y=2.64+Math.sin(tt*2.4)*.035,D.target.position.z=6,D.intensity=20+Math.sin(tt*8.3)*2},F.reset=(H,k,tt)=>{n.position.set(H,0,k),n.rotation.y=tt,F.walkPhase=0,F.moveAmount=0,F.setAlert("none")},F}class Tg{constructor(){this.ctx=null,this.master=null,this.ambient=null,this.enabled=!0,this.stepFlip=!1,this.lastHeart=0,this.lastCreak=0}init(){if(this.ctx){this.ctx.state==="suspended"&&this.ctx.resume();return}const t=window.AudioContext||window.webkitAudioContext;t&&(this.ctx=new t,this.master=this.ctx.createGain(),this.master.gain.value=this.enabled?.72:0,this.master.connect(this.ctx.destination),this.startAmbient())}setMuted(t){this.enabled=!t,this.master&&(this.master.gain.cancelScheduledValues(this.ctx.currentTime),this.master.gain.linearRampToValueAtTime(t?0:.72,this.ctx.currentTime+.15))}startAmbient(){if(!this.ctx||this.ambient)return;const t=this.ctx,e=t.createGain();e.gain.value=.16;const i=t.createBiquadFilter();i.type="lowpass",i.frequency.value=170,i.Q.value=1.4;const s=t.createOscillator();s.type="sawtooth",s.frequency.value=41;const r=t.createOscillator();r.type="sine",r.frequency.value=55.4;const a=t.createOscillator();a.type="sine",a.frequency.value=82.7;const o=t.createGain();o.gain.value=.36;const l=t.createGain();l.gain.value=.16;const c=t.createOscillator();c.type="sine",c.frequency.value=.11;const d=t.createGain();d.gain.value=.055,c.connect(d).connect(e.gain),s.connect(i),r.connect(o).connect(i),a.connect(l).connect(i),i.connect(e).connect(this.master),s.start(),r.start(),a.start(),c.start();const f=t.createBuffer(1,t.sampleRate*3,t.sampleRate),h=f.getChannelData(0);for(let g=0;g<h.length;g++)h[g]=(Math.random()*2-1)*.08;const p=t.createBufferSource();p.buffer=f,p.loop=!0;const _=t.createBiquadFilter();_.type="bandpass",_.frequency.value=420,_.Q.value=.5;const x=t.createGain();x.gain.value=.055,p.connect(_).connect(x).connect(this.master),p.start(),this.ambient={bus:e,o1:s,o2:r,o3:a,lfo:c,noise:p}}stopAmbient(){if(this.ambient){try{this.ambient.o1.stop(),this.ambient.o2.stop(),this.ambient.o3.stop(),this.ambient.lfo.stop(),this.ambient.noise.stop()}catch{}this.ambient=null}}noiseBurst(t=.12,e=.14,i=900,s=1,r="lowpass"){if(!this.ctx||!this.enabled)return;const a=this.ctx,o=Math.max(1,Math.floor(a.sampleRate*t)),l=a.createBuffer(1,o,a.sampleRate),c=l.getChannelData(0);for(let p=0;p<o;p++)c[p]=(Math.random()*2-1)*(1-p/o);const d=a.createBufferSource();d.buffer=l;const f=a.createBiquadFilter();f.type=r,f.frequency.value=i,f.Q.value=s;const h=a.createGain();h.gain.value=e,d.connect(f).connect(h).connect(this.master),d.start()}tone(t,e,i="sine",s=.1,r=0,a=0){if(!this.ctx||!this.enabled)return;const o=this.ctx,l=o.currentTime+a,c=o.createOscillator();c.type=i,c.frequency.setValueAtTime(t,l),r&&c.frequency.exponentialRampToValueAtTime(Math.max(20,t+r),l+e);const d=o.createGain();d.gain.setValueAtTime(0,l),d.gain.linearRampToValueAtTime(s,l+.012),d.gain.exponentialRampToValueAtTime(1e-4,l+e),c.connect(d).connect(this.master),c.start(l),c.stop(l+e+.02)}footstep(t=!1,e=!1){if(!this.ctx||!this.enabled)return;const i=this.ctx;this.stepFlip=!this.stepFlip;const s=t?.15:.075,r=Math.floor(i.sampleRate*.075),a=i.createBuffer(1,r,i.sampleRate),o=a.getChannelData(0);for(let _=0;_<r;_++)o[_]=(Math.random()*2-1)*Math.pow(1-_/r,2.6);const l=i.createBufferSource();l.buffer=a;const c=i.createBiquadFilter();c.type="lowpass",c.frequency.value=e?420:320;const d=i.createGain();d.gain.value=s;const f=i.createStereoPanner();f.pan.value=this.stepFlip?-.14:.14,l.connect(c).connect(d).connect(f).connect(this.master),l.start();const h=i.createOscillator();h.type="sine",h.frequency.setValueAtTime(e?115:78,i.currentTime),h.frequency.exponentialRampToValueAtTime(45,i.currentTime+.06);const p=i.createGain();p.gain.setValueAtTime(s*.9,i.currentTime),p.gain.exponentialRampToValueAtTime(.001,i.currentTime+.08),h.connect(p).connect(f),h.start(),h.stop(i.currentTime+.09)}pickup(){[659.25,987.77,1318.5].forEach((e,i)=>this.tone(e,1.7,"sine",.075,0,i*.07)),this.tone(329.63,2.2,"triangle",.05,0,.05),this.noiseBurst(.18,.03,3200,2,"highpass")}alert(){this.tone(118,.7,"sawtooth",.075,-40),this.tone(156,.8,"triangle",.06,15),this.noiseBurst(.35,.04,1200,.7)}suspicious(){this.tone(392,.45,"triangle",.035,-30)}teacherFootstep(t,e=0){if(!this.ctx||!this.enabled)return;const i=this.ctx,s=Math.max(0,.11*Math.pow(1-Math.min(1,t/15),2));if(s<.002)return;const r=Math.floor(i.sampleRate*.09),a=i.createBuffer(1,r,i.sampleRate),o=a.getChannelData(0);for(let _=0;_<r;_++)o[_]=(Math.random()*2-1)*Math.pow(1-_/r,3);const l=i.createBufferSource();l.buffer=a;const c=i.createBiquadFilter();c.type="lowpass",c.frequency.value=310;const d=i.createGain();d.gain.value=s;const f=i.createStereoPanner();f.pan.value=Math.max(-.8,Math.min(.8,e)),l.connect(c).connect(d).connect(f).connect(this.master),l.start();const h=i.createOscillator();h.type="sine",h.frequency.setValueAtTime(58,i.currentTime),h.frequency.exponentialRampToValueAtTime(38,i.currentTime+.11);const p=i.createGain();p.gain.setValueAtTime(s*1.2,i.currentTime),p.gain.exponentialRampToValueAtTime(.001,i.currentTime+.13),h.connect(p).connect(f),h.start(),h.stop(i.currentTime+.14)}heartbeat(t=1,e=0){if(!this.ctx||!this.enabled||e-this.lastHeart<.55-t*.25)return;this.lastHeart=e;const i=this.ctx;for(let s=0;s<2;s++){const r=i.currentTime+s*.13,a=i.createOscillator();a.type="sine",a.frequency.setValueAtTime(62-s*5,r),a.frequency.exponentialRampToValueAtTime(35,r+.16);const o=i.createGain();o.gain.setValueAtTime(0,r),o.gain.linearRampToValueAtTime(.08*t,r+.014),o.gain.exponentialRampToValueAtTime(1e-4,r+.21),a.connect(o).connect(this.master),a.start(r),a.stop(r+.23)}}hideBreath(){this.noiseBurst(.55,.022,800,.6,"bandpass"),this.tone(180,.5,"sine",.015,20)}creak(){if(!this.ctx||!this.enabled)return;const t=this.ctx,e=t.createOscillator();e.type="sawtooth",e.frequency.setValueAtTime(120+Math.random()*100,t.currentTime),e.frequency.linearRampToValueAtTime(55+Math.random()*40,t.currentTime+.7);const i=t.createBiquadFilter();i.type="bandpass",i.frequency.value=620,i.Q.value=8;const s=t.createGain();s.gain.setValueAtTime(0,t.currentTime),s.gain.linearRampToValueAtTime(.022,t.currentTime+.08),s.gain.exponentialRampToValueAtTime(1e-4,t.currentTime+.75),e.connect(i).connect(s).connect(this.master),e.start(),e.stop(t.currentTime+.8)}scream(){if(!this.ctx)return;const t=this.ctx,e=t.currentTime;for(const[i,s,r]of[[880,"sawtooth",.12],[1120,"square",.055],[443,"sawtooth",.09]]){const a=t.createOscillator();a.type=s,a.frequency.setValueAtTime(i,e),a.frequency.exponentialRampToValueAtTime(i*.34,e+.48);const o=t.createGain();o.gain.setValueAtTime(0,e),o.gain.linearRampToValueAtTime(r,e+.035),o.gain.exponentialRampToValueAtTime(1e-4,e+.95);const l=t.createStereoPanner();l.pan.value=(Math.random()-.5)*.6,a.connect(o).connect(l).connect(this.master),a.start(e),a.stop(e+1)}this.noiseBurst(.7,.2,1900,.7,"bandpass"),this.tone(49,1.5,"sine",.13,-10)}caughtDistant(){this.scream()}locked(){this.tone(1320,.07,"square",.03),this.tone(880,.1,"square",.025,0,.08),this.noiseBurst(.08,.05,2200,3,"highpass")}unlock(){this.tone(520,.3,"triangle",.055),this.tone(780,.5,"sine",.055,0,.11),this.tone(1040,.8,"sine",.04,0,.24),this.noiseBurst(.15,.03,1600,2)}win(){[261.63,329.63,392,523.25,659.25].forEach((e,i)=>this.tone(e,2.2,"triangle",.05,0,i*.22)),this.tone(130.81,3.5,"sine",.055)}lose(){this.tone(130.81,3.2,"sawtooth",.06,-70),this.tone(98,3.8,"sine",.08,-30),this.noiseBurst(1.4,.035,480,.5)}ui(){this.tone(720,.06,"sine",.03)}}const Ht=n=>document.querySelector(n),ys=Math.PI*2,Bs=Ht("#app"),Ag=Ht("#render-host"),su=Ht("#start-screen"),zs=Ht("#pause-screen"),ko=Ht("#end-screen"),tc=Ht("#loading-screen"),di=Ht("#hud"),Es=Ht("#prompt"),wg=Ht("#prompt-action"),Rg=Ht("#prompt-detail"),ru=Ht("#prompt-key"),_s=Ht("#toast"),Cg=Ht("#toast-kicker"),Pg=Ht("#toast-text"),bs=Ht("#danger-meter"),ec=Ht("#danger-fill"),nc=Ht(".danger-label"),Lg=Ht("#map-floor"),au=Ht("#objective-title"),vo=Ht("#objective-sub"),Mo=[...document.querySelectorAll("#slip-pips i")],ic=[...document.querySelectorAll("#nerves .nerve")],sc=Ht("#stamina-fill"),Ri=Ht("#hide-overlay"),Ts=Ht("#crosshair"),bn=Ht("#vignette"),Ds=Ht("#flash"),Gs=Ht("#caught-caption"),ou=()=>window.matchMedia("(pointer: coarse)").matches||window.innerWidth<=900;function lu(){const n=ou();ru.textContent=n?"USE":"E";const t=Ht("#hide-overlay small");t&&(t.textContent=n?"Tap USE to leave the locker":"Press E to leave the locker")}lu();const Ve=new sg({antialias:!0,powerPreference:"high-performance",alpha:!1});let Ho=Math.min(window.devicePixelRatio||1,1.7);{const n=Ve.getContext(),t=n.getExtension("WEBGL_debug_renderer_info"),e=t?String(n.getParameter(t.UNMASKED_RENDERER_WEBGL)):"";/llvmpipe|swiftshader|software/i.test(e)&&(Ho=.5)}Ve.setPixelRatio(Ho);Ve.setSize(window.innerWidth,window.innerHeight);Ve.outputColorSpace=Ke;Ve.toneMapping=To;Ve.toneMappingExposure=1.46;Ve.setClearColor(461577,1);Ag.appendChild(Ve.domElement);const Zn=new Bd;Zn.background=new Qt(461577);Zn.fog=new Fo(528397,.022);const _e=new hn(61,window.innerWidth/window.innerHeight,.05,90);_e.position.set(-6,2,1);Zn.add(_e);const ks=new Is(13161141,7,11,2);ks.position.set(0,.1,.6);_e.add(ks);const Ig=new ih(7901323,1777944,1.78);Zn.add(Ig);const Dg=new lh(4281933,1);Zn.add(Dg);const se=gg(Zn),jt=Sg();Zn.add(jt.root);const _t=bg();Zn.add(_t.root);const Le=new Tg;jt.root.position.copy(se.playerStart);jt.reset(se.playerStart.x,se.playerStart.z,Math.PI/2);_t.reset(se.teacherStart.x,se.teacherStart.z,-Math.PI/2);jt.setVisible(!1);const rc=[{x:8.3,z:0},{x:9.75,z:0},{x:9.75,z:4.7},{x:8.2,z:7.8},{x:9.75,z:4.7},{x:9.75,z:0},{x:5.75,z:0},{x:5.75,z:-4.4},{x:9.5,z:-5},{x:15.2,z:-5},{x:5.75,z:-4.4},{x:5.75,z:0},{x:-7.5,z:0},{x:-15.2,z:0},{x:-15.2,z:-4.3},{x:-18,z:-5.1},{x:-12,z:-5.1},{x:-15.2,z:-4.3},{x:-15.2,z:0},{x:-15.2,z:4.8},{x:-15.2,z:8.3},{x:-18.5,z:7.3},{x:-12.5,z:8},{x:-15.2,z:4.8},{x:-15.2,z:0},{x:-6,z:0},{x:2,z:0},{x:10,z:0},{x:18,z:0}],L={state:"menu",elapsed:0,collected:0,nervesMax:3,nervesLeft:3,caughtCount:0,stamina:1,exhausted:!1,stepping:0,sprinting:!1,hiding:null,interact:null,invuln:0,catchTimer:0,toastUntil:0,lastChaseToast:0,camYaw:-Math.PI/2,camPitch:.16,lookId:null,lookLastX:0,lookLastY:0,joystickId:null,touchX:0,touchY:0,touchSprint:!1,frame:0,teacherStepTimer:0,creakTimer:18},Z={mode:"patrol",patrolIndex:0,wait:1.2,path:[],pathIndex:0,pathGoal:new W(9999,0,9999),repathTimer:0,suspicion:0,lastSeen:new W,lostSight:0,searchTimer:0,staring:!1,hearCooldown:0,speed:0,target:new W,chaseNotified:!1},sn=new Set,Ot=jt.root.position,Sn=new W,un=new W;window.addEventListener("resize",()=>{_e.aspect=window.innerWidth/window.innerHeight,_e.updateProjectionMatrix(),Ve.setPixelRatio(Ho),Ve.setSize(window.innerWidth,window.innerHeight),lu()});setTimeout(()=>{tc.style.opacity="0",setTimeout(()=>tc.classList.add("hidden"),800)},650);let ac=performance.now();function cu(n){requestAnimationFrame(cu);const t=(n-ac)/1e3;ac=n;const e=Math.min(.05,Math.max(1e-4,t)),i=n/1e3;L.frame++,se.update(i,e),L.state==="menu"?Ng(i,e):L.state==="playing"?(L.elapsed+=e,uu(e,i),hu(e,i),pu(),mu(),Su(),L.invuln>0&&(L.invuln-=e),Yg(i)):L.state==="paused"?(_t.update(e,0,i,!1),Ug()):L.state==="caught"?(Xg(e,i),_t.update(e,0,i,!0)):(L.state==="won"||L.state==="over")&&Fg(i,e),Kg(n),Ve.render(Zn,_e)}requestAnimationFrame(cu);function Ng(n,t){jt.root.visible=!1,jt.setVisible(!1),_t.root.visible=!0,_t.root.position.set(9.3,0,0),_t.root.rotation.y=-Math.PI/2+Math.sin(n*.12)*.14,_t.update(t,0,n,!1),_t.setAlert("none"),_t.spot.intensity=52+Math.sin(n*1.9)*8;const e=Math.sin(n*.055)*.7;_e.position.set(1.05+e,1.82+Math.sin(n*.3)*.022,1.12+Math.cos(n*.07)*.12),_e.lookAt(9.1,1.55+Math.sin(n*.2)*.035,0),_e.fov=58,_e.updateProjectionMatrix(),_t.visual.rotation.z=Math.sin(n*.37)*.008}function Ug(n){_e.lookAt(Sn)}function Fg(n,t){_t.update(t,0,n,!1),_t.root.rotation.y+=Math.sin(n*.5)*3e-4,Sn.set(Ot.x,1.25,Ot.z),_e.lookAt(Sn)}function uu(n,t){if(L.hiding){jt.setVisible(!1),jt.root.position.copy(L.hiding.stand),jt.update(n,0,3,t),jt.flashlight.visible=!1,L.sprinting=!1,L.stamina=Math.min(1,L.stamina+n*.2),So();return}jt.root.visible=!0,jt.setVisible(!0),jt.flashlight.visible=!0;let e=0,i=0;(sn.has("KeyW")||sn.has("ArrowUp"))&&(e+=1),(sn.has("KeyS")||sn.has("ArrowDown"))&&(e-=1),(sn.has("KeyD")||sn.has("ArrowRight"))&&(i+=1),(sn.has("KeyA")||sn.has("ArrowLeft"))&&(i-=1),(Math.abs(L.touchX)>.04||Math.abs(L.touchY)>.04)&&(e+=-L.touchY,i+=L.touchX);let s=Math.hypot(e,i);s>1&&(e/=s,i/=s,s=1);const r=s>.08;(sn.has("ShiftLeft")||sn.has("ShiftRight")||L.touchSprint)&&r&&L.stamina>.015&&!L.exhausted?L.sprinting=!0:L.sprinting=!1,L.sprinting?(L.stamina=Math.max(0,L.stamina-n*.26),L.stamina<=0&&(L.exhausted=!0,L.sprinting=!1)):(L.stamina=Math.min(1,L.stamina+n*(r?.12:.18)),L.stamina>.27&&(L.exhausted=!1)),So();const o=L.sprinting?5.15:3.05;if(r){const l=L.camYaw,c=-Math.sin(l),d=-Math.cos(l),f=Math.cos(l),h=-Math.sin(l);let p=c*e+f*i,_=d*e+h*i;const x=Math.hypot(p,_)||1;p/=x,_/=x,Ot.x+=p*o*n,Ot.z+=_*o*n,se.resolveCollisions(Ot,.34);const g=Math.atan2(p,_);jt.root.rotation.y=Ns(jt.root.rotation.y,g,12,n),L.stepping-=n,L.stepping<=0&&(L.stepping=L.sprinting?.255:.42,Le.footstep(L.sprinting,Og(Ot.x,Ot.z)),Hg(L.sprinting?9.8:3.2),jt.root.position.y=0)}else L.stepping=Math.min(L.stepping,.12);jt.update(n,r?o:0,5.2,t),jt.root.position.set(Ot.x,0,Ot.z),Ot.x>19.6&&Math.abs(Ot.z)<2.5&&!L.hiding&&bn.classList.toggle("danger",Z.mode==="chase")}function Og(n,t){return!(t>-2.72&&t<2.72)||Math.abs(n)<1}function du(){Z.mode="patrol",Z.patrolIndex=0,Z.wait=1.5,Z.path=[],Z.pathIndex=0,Z.pathGoal.set(9999,0,9999),Z.repathTimer=0,Z.suspicion=0,Z.lastSeen.copy(Ot),Z.lostSight=0,Z.searchTimer=0,Z.staring=!1,Z.hearCooldown=1.5,Z.speed=0,Z.target.set(8.3,0,0),Z.chaseNotified=!1,_t.setAlert("none"),bs.classList.add("hidden"),bn.classList.remove("danger")}function hu(n,t){Z.hearCooldown=Math.max(0,Z.hearCooldown-n);const e=Math.hypot(Ot.x-_t.root.position.x,Ot.z-_t.root.position.z),i=Ot.x-_t.root.position.x,s=Ot.z-_t.root.position.z,r=Math.sin(_t.root.rotation.y),a=Math.cos(_t.root.rotation.y),o=e>.001?i/e*r+s/e*a:1,l=e<18&&se.lineOfSight(_t.root.position,Ot),c=o>.33||e<2.9,d=!L.hiding&&L.invuln<=0&&l&&c&&e<17,f=d&&o>.83&&e<14,h=L.sprinting?1.35:1,p=jt.flashlight.visible?1.15:1,_=Math.max(.15,1-e/16);if(d){const g=.26+_*1.25;Z.suspicion=Math.min(1,Z.suspicion+n*g*h*p*(f?1.12:1)),Z.lastSeen.copy(Ot),Z.lostSight=0}else Z.suspicion=Math.max(0,Z.suspicion-n*(Z.mode==="chase"?.015:.2)),Z.mode==="chase"&&(Z.lostSight+=n);if(Z.mode==="chase"?Gg(n,e,d):Z.mode==="investigate"?zg(n,d,e,t):Bg(n,d,e,t),d&&Z.mode!=="chase"&&Z.suspicion>.16){Z.staring=!0;const g=Math.atan2(i,s);_t.root.rotation.y=Ns(_t.root.rotation.y,g,6,n),Z.suspicion>.43&&L.invuln<=0&&fu()}if(Z.mode!=="chase"&&(Z.suspicion<.03&&(Z.staring=!1),Z.suspicion>.14&&Z.mode==="patrol"&&!Z.staring)){const g=Math.atan2(i,s);_t.root.rotation.y=Ns(_t.root.rotation.y,g,2.2,n)}const x=Z.speed;if(_t.update(n,x,t,Z.mode==="chase"),_t.spot.intensity=Z.mode==="chase"?95:58,L.teacherStepTimer-=n,x>.2&&L.teacherStepTimer<=0&&e<15){L.teacherStepTimer=Z.mode==="chase"?.38:.72;const g=Math.max(-.85,Math.min(.85,(_t.root.position.x-Ot.x)/8));Le.teacherFootstep(e,g)}L.creakTimer-=n,L.creakTimer<=0&&(L.creakTimer=18+Math.random()*24,Le.creak()),Z.mode==="chase"?(bs.classList.remove("hidden"),ec.style.width="100%",nc.textContent="SHE SEES YOU",bn.classList.add("danger"),e<1.22&&d&&Wg()):Z.mode==="investigate"||Z.suspicion>.02?(bs.classList.remove("hidden"),ec.style.width=`${Math.round(Math.max(Z.suspicion,Z.mode==="investigate"?.25:0)*100)}%`,nc.textContent=Z.mode==="investigate"?"DID SHE HEAR THAT?":"SHE IS WATCHING",bn.classList.toggle("danger",Z.suspicion>.58)):(bs.classList.add("hidden"),bn.classList.remove("danger")),L.hiding&&Math.hypot(Ot.x-_t.root.position.x,Ot.z-_t.root.position.z)<3.3&&un.set(0,0,0)}function Bg(n,t,e,i){if(Z.staring){Z.speed=0;return}if(Z.speed=1.5,Z.wait>0){Z.wait-=n,Z.speed=0,_t.root.rotation.y+=Math.sin(i*.9)*n*.16;return}const s=rc[Z.patrolIndex];Vo(s,1.5,n)&&(Z.patrolIndex=(Z.patrolIndex+1)%rc.length,Z.wait=1.1+Math.random()*2.1,Z.path=[])}function zg(n,t,e,i){if(Z.staring){Z.speed=0,Z.suspicion>.43&&L.invuln<=0&&fu();return}const s=Vo(Z.target,2.15,n);Z.speed=2.15,s&&(Z.speed=0,Z.searchTimer+=n,_t.root.rotation.y+=Math.sin(i*1.4)*n*.65,Z.searchTimer>3.8&&(Z.mode="patrol",Z.searchTimer=0,Z.wait=.7,_t.setAlert("none"),Z.chaseNotified=!1)),t&&Z.suspicion>.28&&(Z.searchTimer=0,Z.staring=!0)}function Gg(n,t,e){e&&(Z.lastSeen.copy(Ot),Z.staring=!1);const i=4.02;e&&t<7&&se.lineOfSight(_t.root.position,Ot)?wr(Ot,i,n):Vo(Z.lastSeen,i,n),Z.speed=i,Z.lostSight>(L.hiding?1.9:4.3)&&(Z.mode="investigate",Z.target.copy(Z.lastSeen),Z.searchTimer=0,Z.path=[],Z.suspicion=.34,Z.lostSight=0,Z.staring=!1,_t.setAlert("question"),Z.chaseNotified=!1,setTimeout(()=>{L.state==="playing"&&hi("MISS GRADY","The footsteps stop. She is still close.",2600)},200))}function fu(){Z.mode!=="chase"&&(Z.mode="chase",Z.lostSight=0,Z.path=[],Z.repathTimer=0,Z.staring=!1,_t.setAlert("hunt"),Le.alert(),Ds.classList.add("fire"),setTimeout(()=>Ds.classList.remove("fire"),460),Z.chaseNotified||(Z.chaseNotified=!0,hi("MISS GRADY SAW YOU","RUN. HIDE. DO NOT LOOK BACK.",2800)))}function kg(n,t=!1){Z.mode!=="chase"&&(Z.mode="investigate",Z.target.set(n.x+(Math.random()-.5)*1.4,0,n.z+(Math.random()-.5)*1.4),Z.path=[],Z.pathGoal.set(9999,0,9999),Z.searchTimer=0,Z.staring=!1,_t.setAlert("question"),t&&Le.suspicious())}function Hg(n){Z.mode==="chase"||L.hiding||L.invuln>0||Z.hearCooldown>0||Math.hypot(Ot.x-_t.root.position.x,Ot.z-_t.root.position.z)>n||(Z.hearCooldown=2.1,kg(Ot,!1))}function wr(n,t,e){const i=n.x-_t.root.position.x,s=n.z-_t.root.position.z,r=Math.hypot(i,s);if(r<.03)return!0;const a=Math.min(r,t*e);_t.root.position.x+=i/r*a,_t.root.position.z+=s/r*a,se.resolveCollisions(_t.root.position,.38);const o=Math.atan2(i,s);return _t.root.rotation.y=Ns(_t.root.rotation.y,o,8,e),r<.3}function Vo(n,t,e){Z.repathTimer-=e;const i=n.x-_t.root.position.x,s=n.z-_t.root.position.z,r=Math.hypot(i,s);if(se.lineOfSight(_t.root.position,n)&&r<11)return wr(n,t,e);const o=Z.pathGoal.distanceToSquared(new W(n.x,0,n.z))>1.2;if((!Z.path.length||o||Z.repathTimer<=0||Z.pathIndex>=Z.path.length)&&(Z.path=se.nav.path(_t.root.position,n),Z.pathIndex=0,Z.pathGoal.set(n.x,0,n.z),Z.repathTimer=.55),!Z.path.length)return wr(n,t,e);for(;Z.pathIndex<Z.path.length;){const x=Z.path[Z.pathIndex];if(Math.hypot(x.x-_t.root.position.x,x.z-_t.root.position.z)>.48)break;Z.pathIndex++}if(Z.pathIndex>=Z.path.length)return wr(n,t,e);let l=Z.pathIndex;for(let x=Z.pathIndex+1;x<Math.min(Z.path.length,Z.pathIndex+5)&&se.lineOfSight(_t.root.position,Z.path[x]);x++)l=x;const c=Z.path[l],d=c.x-_t.root.position.x,f=c.z-_t.root.position.z,h=Math.hypot(d,f);if(h<.001)return!1;const p=Math.min(h,t*e);_t.root.position.x+=d/h*p,_t.root.position.z+=f/h*p,se.resolveCollisions(_t.root.position,.38);const _=Math.atan2(d,f);return _t.root.rotation.y=Ns(_t.root.rotation.y,_,6,e),!1}function Ns(n,t,e,i){let s=((t-n+Math.PI)%ys+ys)%ys-Math.PI;return n+s*Math.min(1,e*i)}function pu(n){if(L.hiding){const l=L.hiding,c=-Math.sin(L.camYaw),d=-Math.cos(L.camYaw),f=Math.sin(performance.now()*.0014)*.012;_e.position.set(l.stand.x+c*.12,1.62+f,l.stand.z+d*.12),Sn.set(l.stand.x+c*5,1.36+Math.sin(performance.now()*7e-4)*.04,l.stand.z+d*5),_e.lookAt(Sn),_e.fov=64,_e.updateProjectionMatrix();return}const t=Math.max(.055,Math.min(.9,.035+L.camPitch)),e=window.innerWidth/window.innerHeight<.78,i=e?5.9:4.55,s=Math.cos(t)*i,r=1.22+Math.sin(t)*i;Sn.set(Ot.x,1.28,Ot.z),un.set(Ot.x+Math.sin(L.camYaw)*s,r,Ot.z+Math.cos(L.camYaw)*s);let a=1;const o=18;for(let l=3;l<=o;l++){const c=l/o,d=Wn.lerp(Sn.x,un.x,c),f=Wn.lerp(Sn.z,un.z,c);let h=!1;for(const p of se.wallColliders)if(d>p.minX-.11&&d<p.maxX+.11&&f>p.minZ-.11&&f<p.maxZ+.11){h=!0;break}if(h){a=Math.max(.24,(l-1)/o);break}}a<1&&(un.x=Wn.lerp(Sn.x,un.x,a),un.z=Wn.lerp(Sn.z,un.z,a),un.y=Wn.lerp(1.55,un.y,a)),un.y=Math.max(.95,un.y),_e.position.copy(un),_e.lookAt(Sn),_e.fov=e?L.sprinting?73:69:L.sprinting?64:61,_e.updateProjectionMatrix()}function mu(){if(L.hiding){Es.classList.add("hidden"),Ts.classList.remove("active");return}let n=null;if(Math.hypot(Ot.x-21,Ot.z),Ot.x>19.2&&Math.abs(Ot.z)<2.1&&(n={type:"exit",action:L.collected===5?"OPEN THE EXIT":"CHAINED",detail:L.collected===5?"The east doors are unlocked.":`${5-L.collected} detention slip${5-L.collected===1?"":"s"} still missing`}),!n){let t=null,e=1.75;for(const i of se.slips){if(i.collected)continue;const s=Math.hypot(Ot.x-i.pos.x,Ot.z-i.pos.z);s<e&&(e=s,t=i)}t&&(n={type:"slip",target:t,action:"PICK UP SLIP",detail:t.quote})}if(!n){let t=null,e=1.55;for(const i of se.hidingSpots){const s=Math.hypot(Ot.x-i.stand.x,Ot.z-i.stand.z);s<e&&(e=s,t=i)}t&&(n={type:"hide",target:t,action:"HIDE INSIDE",detail:t.label})}L.interact=n,n?(ru.textContent=ou()?"USE":"E",Es.classList.remove("hidden"),wg.textContent=n.action,Rg.textContent=n.detail,Ts.classList.add("active")):(Es.classList.add("hidden"),Ts.classList.remove("active"))}function gu(){if(L.state!=="playing")return;if(L.hiding){vu();return}const n=L.interact;n&&(n.type==="slip"?_u(n.target):n.type==="hide"?xu(n.target):n.type==="exit"&&Vg())}function _u(n){if(!n.collected){n.collected=!0,n.group.visible=!1,L.collected++,Le.pickup();for(let t=0;t<Mo.length;t++)Mo[t].classList.toggle("got",t<L.collected);L.collected>=5?(au.innerHTML="GET TO THE <span>EAST EXIT</span>",vo.textContent="The chain just fell off the doors.",se.setExitUnlocked(!0),Le.unlock(),setTimeout(()=>{L.state==="playing"&&hi("ALL FIVE DETENTION SLIPS","“You finally learned to listen. Now run.”",4200)},500),Z.mode==="patrol"&&(Z.target.copy(Ot),Z.mode="investigate",_t.setAlert("question"),Z.searchTimer=0,Z.path=[])):(vo.textContent=`${5-L.collected} slip${5-L.collected===1?"":"s"} left. Then the east exit.`,hi(`DETENTION SLIP ${L.collected} / 5`,n.quote,3400))}}function xu(n){L.hiding=n,L.camYaw=n.yaw,jt.root.position.copy(n.stand),jt.setVisible(!1),Ri.classList.remove("hidden"),di.classList.add("hiding-ui"),Es.classList.add("hidden"),Ts.classList.remove("active"),Le.hideBreath(),L.touchX=0,L.touchY=0}function vu(){L.hiding&&(L.hiding=null,Ri.classList.add("hidden"),di.classList.remove("hiding-ui"),jt.setVisible(!0),jt.root.position.copy(Ot),L.invuln=Math.max(L.invuln,.3),Le.ui())}function Vg(){L.collected>=5?(L.state="won",Le.win(),se.setExitUnlocked(!0),document.exitPointerLock?.(),Eu(!0)):(Le.locked(),hi("LOCKED FROM THE OUTSIDE",`The chain is still on. ${5-L.collected} slip${5-L.collected===1?"":"s"} unaccounted for.`,3e3))}function Wg(){L.state==="playing"&&(L.state="caught",L.catchTimer=0,L.hiding=null,Ri.classList.add("hidden"),jt.setVisible(!1),L.touchX=0,L.touchY=0,L.touchSprint=!1,L.sprinting=!1,document.exitPointerLock?.(),Le.scream(),ks.intensity=2.1,Bs.classList.add("jumpscare","caught-shake"),Ds.classList.add("fire"),bn.classList.add("danger"),_t.setAlert("none"),_t.root.rotation.y=Math.atan2(Ot.x-_t.root.position.x,Ot.z-_t.root.position.z),Gs.classList.remove("hidden"),setTimeout(()=>Ds.classList.remove("fire"),540))}function Xg(n,t){L.catchTimer+=n;const e=_t.root.rotation.y,i=Math.sin(e),s=Math.cos(e),r=L.catchTimer<.55?1.5-L.catchTimer*.5:1.14,a=Math.max(0,.06-L.catchTimer*.03);_e.position.set(_t.root.position.x+i*r+(Math.random()-.5)*a,2.34+(Math.random()-.5)*a*.7,_t.root.position.z+s*r+(Math.random()-.5)*a),_e.lookAt(_t.root.position.x+(Math.random()-.5)*a*.3,2.3+Math.sin(t*9)*.015,_t.root.position.z),_e.fov=55,_e.updateProjectionMatrix(),L.catchTimer>2.35&&qg()}function qg(){if(ks.intensity=7,Bs.classList.remove("jumpscare","caught-shake"),Gs.classList.add("hidden"),bn.classList.remove("danger"),Ds.classList.remove("fire"),L.nervesLeft--,L.caughtCount++,Mu(),L.nervesLeft<=0){L.state="over",Le.lose(),Eu(!1);return}L.state="playing",L.invuln=2.8,L.stamina=1,L.exhausted=!1,Z.suspicion=0,L.hiding=null,Ri.classList.add("hidden"),di.classList.remove("hiding-ui"),jt.setVisible(!0),jt.reset(se.playerStart.x,se.playerStart.z,Math.PI/2),Ot.copy(jt.root.position),L.camYaw=-Math.PI/2,L.camPitch=.16,_t.root.position.copy(se.teacherStart),_t.root.rotation.y=-Math.PI/2,du(),hi("SHE FOUND YOU",`One nerve left behind. ${L.nervesLeft} remaining. The slips are still yours.`,4e3)}function So(){sc.style.width=`${Math.round(L.stamina*100)}%`,sc.classList.toggle("tired",L.stamina<.28||L.exhausted)}function Mu(){for(let n=0;n<ic.length;n++)ic[n].classList.toggle("lost",n>=L.nervesLeft)}function Su(n){const t=se.roomAt(Ot.x,Ot.z);Lg.textContent=t==="SECOND FLOOR HALL"?"HALL":t.replace("CLASSROOM","CLASS"),L.frame%4===0&&Zg()}function Yg(n){const t=Math.hypot(Ot.x-_t.root.position.x,Ot.z-_t.root.position.z);let e=0;Z.mode==="chase"?e=.95:Z.mode==="investigate"?e=.24+Math.max(0,1-t/13)*.35:t<8&&(e=Math.max(0,1-t/8)*.4),L.hiding&&t<4&&(e=Math.max(e,.65)),e>.05&&Le.heartbeat(e,n)}function hi(n,t,e=3200){Cg.textContent=n,Pg.textContent=t,_s.classList.remove("hidden"),_s.style.animation="none",_s.offsetWidth,_s.style.animation="",L.toastUntil=performance.now()+e}function Kg(n){L.toastUntil&&n>L.toastUntil&&(_s.classList.add("hidden"),L.toastUntil=0)}const yo=Ht("#minimap"),Pt=yo.getContext("2d");function Zg(){const n=yo.width,t=yo.height,e=9,i=8,s=f=>e+(f+22)/44*(n-e*2),r=f=>i+(f+13)/26*(t-i*2);Pt.clearRect(0,0,n,t),Pt.fillStyle="#cfc5a6",Pt.fillRect(0,0,n,t),Pt.fillStyle="#c9bfa0",Pt.fillRect(s(-22),r(-13),s(22)-s(-22),r(2.72)-r(-13)),Pt.fillRect(s(-22),r(2.72),s(22)-s(-22),r(13)-r(2.72)),Pt.fillStyle="#d7ceb0",Pt.fillRect(s(-22),r(-2.72),s(22)-s(-22),r(2.72)-r(-2.72)),Pt.fillStyle="rgba(37,45,37,.45)",Pt.font='bold 6px "Courier New", monospace',Pt.textAlign="center",Pt.fillText("CLASS 13",s(-11.5),r(-7.5)),Pt.fillText("LAB",s(10),r(-7.5)),Pt.fillText("MUSIC",s(-13),r(8)),Pt.fillText("STAFF",s(7),r(8)),Pt.strokeStyle="rgba(27,37,30,.72)",Pt.lineWidth=2;const a=(f,h,p,_)=>{Pt.beginPath(),Pt.moveTo(s(f),r(h)),Pt.lineTo(s(p),r(_)),Pt.stroke()};a(-22,-13,22,-13),a(-22,13,22,13),a(-22,-13,-22,13),a(22,-13,22,-1.45),a(22,1.45,22,13),a(-22,-2.72,-16.55,-2.72),a(-13.85,-2.72,4.35,-2.72),a(7.15,-2.72,22,-2.72),a(-22,2.72,-16.55,2.72),a(-13.85,2.72,8.35,2.72),a(11.15,2.72,22,2.72),a(-1,-13,-1,-2.72),a(-5,2.72,-5,13),Pt.strokeStyle=L.collected>=5?"#4f7e35":"#8a3c30",Pt.lineWidth=3.5,a(22,-1.45,22,1.45),L.collected>=5&&(Pt.fillStyle="rgba(86,133,57,.2)",Pt.fillRect(s(19),r(-1.4),s(22)-s(19),r(1.4)-r(-1.4)));for(const f of se.slips)f.collected||(Pt.save(),Pt.translate(s(f.pos.x),r(f.pos.z)),Pt.rotate(Math.PI/4),Pt.fillStyle="#8f241f",Pt.fillRect(-2.6,-2.6,5.2,5.2),Pt.restore());const o=s(Ot.x),l=r(Ot.z);Pt.save(),Pt.translate(o,l),Pt.rotate(-jt.root.rotation.y),Pt.fillStyle="#1e5846",Pt.beginPath(),Pt.moveTo(0,-6),Pt.lineTo(4.4,4.6),Pt.lineTo(0,2.4),Pt.lineTo(-4.4,4.6),Pt.closePath(),Pt.fill(),Pt.restore();const c=s(_t.root.position.x),d=r(_t.root.position.z);Pt.save(),Pt.translate(c,d),Pt.rotate(Math.PI-_t.root.rotation.y),Pt.fillStyle=Z.mode==="chase"?"rgba(151,25,20,.34)":"rgba(70,50,40,.16)",Pt.beginPath(),Pt.moveTo(0,0),Pt.arc(0,0,Z.mode==="chase"?24:16,-.48,.48),Pt.closePath(),Pt.fill(),Pt.restore(),Pt.beginPath(),Pt.fillStyle=Z.mode==="chase"?"#a51d18":"#26211c",Pt.arc(c,d,Z.mode==="chase"?4.4:3.4,0,ys),Pt.fill(),Z.mode==="chase"&&(Pt.strokeStyle="rgba(155,25,20,.8)",Pt.lineWidth=1.2,Pt.beginPath(),Pt.arc(c,d,7+Math.sin(performance.now()*.008)*2,0,ys),Pt.stroke())}function qr(){Le.init(),Le.startAmbient(),Wo(),L.state="playing",su.classList.add("hidden"),ko.classList.add("hidden"),zs.classList.add("hidden"),di.classList.remove("hidden"),Bs.classList.remove("jumpscare","caught-shake"),Gs.classList.add("hidden"),bn.classList.remove("danger"),hi("3:13 AM — DETENTION","Find five slips. The east exit is your only way out.",3800),setTimeout(()=>{L.state==="playing"&&!L.hiding&&Ve.domElement.requestPointerLock?.().catch?.(()=>{})},120)}function Wo(){ks.intensity=7,L.elapsed=0,L.collected=0,L.nervesLeft=L.nervesMax,L.caughtCount=0,L.stamina=1,L.exhausted=!1,L.stepping=0,L.teacherStepTimer=0,L.creakTimer=18+Math.random()*10,L.sprinting=!1,L.hiding=null,L.interact=null,L.invuln=3,L.catchTimer=0,L.toastUntil=0,L.camYaw=-Math.PI/2,L.camPitch=.16,L.touchX=0,L.touchY=0,L.touchSprint=!1;for(const n of se.slips)n.collected=!1,n.group.visible=!0;se.setExitUnlocked(!1),jt.root.visible=!0,jt.setVisible(!0),jt.reset(se.playerStart.x,se.playerStart.z,Math.PI/2),Ot.copy(jt.root.position),_t.root.visible=!0,_t.reset(se.teacherStart.x,se.teacherStart.z,-Math.PI/2),du();for(const n of Mo)n.classList.remove("got");au.innerHTML="FIND THE <span>5</span> SLIPS",vo.textContent="Then get to the east exit.",Mu(),So(),Ri.classList.add("hidden"),di.classList.remove("hiding-ui"),Es.classList.add("hidden"),Ts.classList.remove("active"),bs.classList.add("hidden"),bn.classList.remove("danger"),_t.root.position.copy(se.teacherStart)}function Yr(){L.state==="playing"&&(L.state="paused",zs.classList.remove("hidden"),document.exitPointerLock?.(),Le.ui())}function Xo(){L.state==="paused"&&(L.state="playing",zs.classList.add("hidden"),Le.ui(),setTimeout(()=>{L.state==="playing"&&Ve.domElement.requestPointerLock?.().catch?.(()=>{})},100))}function yu(){L.state="menu",di.classList.add("hidden"),su.classList.remove("hidden"),ko.classList.add("hidden"),zs.classList.add("hidden"),Ri.classList.add("hidden"),di.classList.remove("hiding-ui"),bn.classList.remove("danger"),Bs.classList.remove("jumpscare","caught-shake"),Gs.classList.add("hidden"),jt.setVisible(!1),_t.root.position.set(13.2,0,0),_t.root.rotation.y=-Math.PI/2,_t.setAlert("none"),document.exitPointerLock?.(),L.camYaw=-Math.PI/2}function Eu(n){di.classList.add("hidden"),ko.classList.remove("hidden"),Ri.classList.add("hidden"),document.exitPointerLock?.(),Bs.classList.remove("jumpscare","caught-shake"),Gs.classList.add("hidden"),bn.classList.remove("danger");const t=Ht("#end-title"),e=Ht("#end-kicker"),i=Ht("#end-copy"),s=Ht("#end-stats");n?(e.textContent="THE BELL RINGS TOMORROW",t.textContent="YOU ESCAPED",t.className="",i.textContent="You shoulder through the east doors and don’t look back. Behind you, the hallway lights go out one by one. Miss Grady is already writing your name on tomorrow’s detention slip.",s.innerHTML=`
      <div class="stat">TIME<b>${oc(L.elapsed)}</b></div>
      <div class="stat">SLIPS<b>${L.collected} / 5</b></div>
      <div class="stat">NERVE<b>${L.nervesLeft} / 3</b></div>`):(e.textContent="SHE KEPT YOU AFTER CLASS",t.textContent="DETENTION FOREVER",t.className="bad",i.textContent="The bell never rang. The door never opened. Somewhere in Classroom 13, a new desk has been added. It has your name on it.",s.innerHTML=`
      <div class="stat">TIME<b>${oc(L.elapsed)}</b></div>
      <div class="stat">SLIPS<b>${L.collected} / 5</b></div>
      <div class="stat">CAUGHT<b>×${L.caughtCount}</b></div>`)}function oc(n){const t=Math.floor(n/60),e=Math.floor(n%60);return`${String(t).padStart(2,"0")}:${String(e).padStart(2,"0")}`}window.addEventListener("keydown",n=>{if(["KeyW","KeyA","KeyS","KeyD","ArrowUp","ArrowDown","ArrowLeft","ArrowRight","Space"].includes(n.code)&&n.preventDefault(),n.repeat){["KeyW","KeyA","KeyS","KeyD"].includes(n.code)&&sn.add(n.code);return}sn.add(n.code),(n.code==="Escape"||n.code==="KeyP")&&(L.state==="playing"?Yr():L.state==="paused"&&Xo()),n.code==="KeyE"&&gu(),n.code==="KeyM"&&wu(),n.code==="Enter"&&L.state==="menu"&&qr()});window.addEventListener("keyup",n=>{sn.delete(n.code)});window.addEventListener("blur",()=>{sn.clear(),L.touchX=0,L.touchY=0,L.touchSprint=!1,L.state==="playing"&&Yr()});let qo=!1;document.addEventListener("pointerlockchange",()=>{qo=document.pointerLockElement===Ve.domElement});Ve.domElement.addEventListener("mousedown",n=>{L.state!=="playing"||n.button!==0||(!qo&&!("ontouchstart"in window)&&Ve.domElement.requestPointerLock?.(),L.dragging=!0,L.lookLastX=n.clientX,L.lookLastY=n.clientY)});window.addEventListener("mouseup",()=>{L.dragging=!1});window.addEventListener("mousemove",n=>{if(L.state!=="playing")return;let t=0,e=0;if(qo)t=n.movementX,e=n.movementY;else if(L.dragging)t=n.clientX-L.lookLastX,e=n.clientY-L.lookLastY,L.lookLastX=n.clientX,L.lookLastY=n.clientY;else return;L.camYaw-=t*.00235,L.camPitch+=e*.00195,L.hiding&&(L.camPitch=.16),L.camPitch=Wn.clamp(L.camPitch,-.08,.76)});window.addEventListener("pointerdown",n=>{n.pointerType!=="touch"||L.state!=="playing"||n.target.closest("button, #joystick, #touch-buttons")||n.clientX<window.innerWidth*.24||(L.lookId=n.pointerId,L.lookLastX=n.clientX,L.lookLastY=n.clientY)},{passive:!0});window.addEventListener("pointermove",n=>{if(n.pointerType!=="touch"||n.pointerId!==L.lookId||L.state!=="playing")return;const t=n.clientX-L.lookLastX,e=n.clientY-L.lookLastY;L.lookLastX=n.clientX,L.lookLastY=n.clientY,L.camYaw-=t*.005,L.camPitch+=e*.004,L.camPitch=Wn.clamp(L.camPitch,-.08,.76)},{passive:!0});window.addEventListener("pointerup",n=>{n.pointerId===L.lookId&&(L.lookId=null)},{passive:!0});const es=Ht("#joystick"),bu=Ht("#joystick-knob");function Tu(n){const t=es.getBoundingClientRect(),e=t.left+t.width/2,i=t.top+t.height/2;let s=n.clientX-e,r=n.clientY-i;const a=t.width*.34,o=Math.hypot(s,r);o>a&&(s=s/o*a,r=r/o*a),bu.style.transform=`translate(${s}px, ${r}px)`,L.touchX=s/a,L.touchY=r/a}es.addEventListener("pointerdown",n=>{n.stopPropagation(),es.setPointerCapture?.(n.pointerId),L.joystickId=n.pointerId,Tu(n)});es.addEventListener("pointermove",n=>{n.pointerId===L.joystickId&&(n.stopPropagation(),Tu(n))});function Au(n){n.pointerId===L.joystickId&&(L.joystickId=null,L.touchX=0,L.touchY=0,bu.style.transform="translate(0px, 0px)")}es.addEventListener("pointerup",Au);es.addEventListener("pointercancel",Au);const ns=Ht("#touch-run"),$g=Ht("#touch-use");ns.addEventListener("pointerdown",n=>{n.preventDefault(),n.stopPropagation(),L.touchSprint=!0,ns.classList.add("pressed")});ns.addEventListener("pointerup",n=>{n.preventDefault(),L.touchSprint=!1,ns.classList.remove("pressed")});ns.addEventListener("pointercancel",()=>{L.touchSprint=!1,ns.classList.remove("pressed")});$g.addEventListener("pointerdown",n=>{n.preventDefault(),n.stopPropagation(),gu()});function wu(){const n=Ht("#mute-btn").textContent.includes("ON");Le.setMuted(n),Ht("#mute-btn").textContent=n?"SOUND OFF":"SOUND ON",Le.ui()}Ht("#start-btn").addEventListener("click",qr);Ht("#resume-btn").addEventListener("click",Xo);Ht("#pause-restart-btn").addEventListener("click",()=>{zs.classList.add("hidden"),Wo(),L.state="playing",hi("A FRESH DETENTION","The clock has not moved. Find the five slips.",2500)});Ht("#pause-quit-btn").addEventListener("click",yu);Ht("#title-btn").addEventListener("click",yu);Ht("#again-btn").addEventListener("click",qr);Ht("#pause-btn").addEventListener("click",Yr);Ht("#mute-btn").addEventListener("click",wu);window.addEventListener("pointerdown",()=>Le.init(),{once:!0});window.__detention={game:L,ai:Z,world:se,player:jt,teacher:_t,camera:_e,renderer:Ve,startGame:qr,resetGame:Wo,collectSlip:_u,enterHide:xu,leaveHide:vu,pauseGame:Yr,resumeGame:Xo,get playerPos(){return Ot},teleport(n,t){Ot.set(n,0,t),jt.root.position.copy(Ot),se.resolveCollisions(Ot,.34),jt.root.position.copy(Ot)},tick(n=1){let t=Math.min(n,30);const e=1/30;for(;t>0&&L.state==="playing";){const i=Math.min(e,t);L.elapsed+=i,uu(i,performance.now()/1e3),hu(i,performance.now()/1e3),pu(),mu(),Su(performance.now()/1e3),L.invuln>0&&(L.invuln=Math.max(0,L.invuln-i)),t-=i}return{state:L.state,mode:Z.mode,pos:Ot.toArray(),teacher:_t.root.position.toArray(),suspicion:Z.suspicion}}};

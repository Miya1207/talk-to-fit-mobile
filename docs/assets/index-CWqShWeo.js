var e=Object.create,t=Object.defineProperty,n=Object.getOwnPropertyDescriptor,r=Object.getOwnPropertyNames,i=Object.getPrototypeOf,a=Object.prototype.hasOwnProperty,o=(e,t)=>()=>(t||(e((t={exports:{}}).exports,t,t.exports),e=null),t.exports),s=(e,i,o,s)=>{if(i&&typeof i==`object`||typeof i==`function`)for(let c of r(i))!a.call(e,c)&&c!==o&&(s=n(i,c),t(e,c,{get:s&&s.get&&!s.configurable?s.get:()=>i[c],enumerable:!s||s.enumerable}));return e},c=(n,r,o)=>(o=n==null?{}:e(i(n)),s(r||!n||!n.__esModule||!a.call(n,`default`)?t(o,`default`,{value:n,enumerable:!0}):o,n));(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n)}})();var l={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},u={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},d=1e3,f=1001,p=1002,m=1003,h=1004,g=1005,_=1006,v=1007,y=1008,b=1009,x=1010,S=1011,C=1012,w=1013,T=1014,E=1015,D=1016,O=1017,k=1018,A=1020,j=35902,M=35899,N=1021,ee=1022,P=1023,te=1026,ne=1027,re=1028,ie=1029,ae=1030,oe=1031,se=1033,ce=33776,le=33777,ue=33778,de=33779,fe=35840,pe=35841,me=35842,he=35843,F=36196,ge=37492,_e=37496,I=37488,ve=37489,ye=37490,be=37491,xe=37808,Se=37809,Ce=37810,we=37811,Te=37812,Ee=37813,et=37814,tt=37815,nt=37816,rt=37817,it=37818,at=37819,L=37820,ot=37821,st=36492,ct=36494,R=36495,lt=36283,z=36284,B=36285,ut=36286,dt=2300,ft=2301,V=2302,pt=2303,mt=2400,ht=2401,H=2402,gt=3200,_t=`srgb`,vt=`srgb-linear`,yt=`linear`,bt=`srgb`,xt=7680,St=35044,Ct=2e3;function wt(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function Tt(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function Et(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}function en(){let e=Et(`canvas`);return e.style.display=`block`,e}var tn={};function nn(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function U(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function W(...e){e=U(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function G(...e){e=U(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function rn(...e){let t=e.join(` `);t in tn||(tn[t]=!0,W(...e))}function an(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}var on={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},sn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},cn=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),ln=1234567,un=Math.PI/180,dn=180/Math.PI;function fn(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(cn[e&255]+cn[e>>8&255]+cn[e>>16&255]+cn[e>>24&255]+`-`+cn[t&255]+cn[t>>8&255]+`-`+cn[t>>16&15|64]+cn[t>>24&255]+`-`+cn[n&63|128]+cn[n>>8&255]+`-`+cn[n>>16&255]+cn[n>>24&255]+cn[r&255]+cn[r>>8&255]+cn[r>>16&255]+cn[r>>24&255]).toLowerCase()}function K(e,t,n){return Math.max(t,Math.min(n,e))}function pn(e,t){return(e%t+t)%t}function mn(e,t,n){return(1-n)*e+n*t}function hn(e){return 2**Math.floor(Math.log2(e))}function gn(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127}}function _n(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=gn(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}function vn(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=gn(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}var yn={DEG2RAD:un,RAD2DEG:dn,generateUUID:fn,clamp:K,euclideanModulo:pn,mapLinear:function(e,t,n,r,i){return r+(e-t)*(i-r)/(n-t)},inverseLerp:function(e,t,n){return e===t?0:(n-e)/(t-e)},lerp:mn,damp:function(e,t,n,r){return mn(e,t,1-Math.exp(-n*r))},pingpong:function(e,t=1){return t-Math.abs(pn(e,t*2)-t)},smoothstep:function(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t))*e*(3-2*e)},smootherstep:function(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t))*e*e*(e*(e*6-15)+10)},randInt:function(e,t){return e+Math.floor(Math.random()*(t-e+1))},randFloat:function(e,t){return e+Math.random()*(t-e)},randFloatSpread:function(e){return e*(.5-Math.random())},seededRandom:function(e){e!==void 0&&(ln=e);let t=ln+=0x6d2b79f5;return t=Math.imul(t^t>>>15,t|1),(((t^=t+Math.imul(t^t>>>7,t|61))^t>>>14)>>>0)/4294967296},degToRad:function(e){return e*un},radToDeg:function(e){return e*dn},isPowerOfTwo:function(e){return e>0&&Number.isInteger(e)&&2**Math.round(Math.log2(e))===e},ceilPowerOfTwo:function(e){return 2**Math.ceil(Math.log2(e))},floorPowerOfTwo:hn,setQuaternionFromProperEuler:function(e,t,n,r,i){let a=Math.cos,o=Math.sin,s=a(n/2),c=o(n/2),l=a((t+r)/2),u=o((t+r)/2),d=a((t-r)/2),f=o((t-r)/2),p=a((r-t)/2),m=o((r-t)/2);switch(i){case`XYX`:e.set(s*u,c*d,c*f,s*l);break;case`YZY`:e.set(c*f,s*u,c*d,s*l);break;case`ZXZ`:e.set(c*d,c*f,s*u,s*l);break;case`XZX`:e.set(s*u,c*m,c*p,s*l);break;case`YXY`:e.set(c*p,s*u,c*m,s*l);break;case`ZYZ`:e.set(c*m,c*p,s*u,s*l);break;default:W(`MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: `+i)}},normalize:vn,denormalize:_n},q=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=K(this.x,e.x,t.x),this.y=K(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=K(this.x,e,t),this.y=K(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(K(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(K(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},bn=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:W(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(K(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},J=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Sn.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Sn.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=K(this.x,e.x,t.x),this.y=K(this.y,e.y,t.y),this.z=K(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=K(this.x,e,t),this.y=K(this.y,e,t),this.z=K(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(K(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return xn.copy(this).projectOnVector(e),this.sub(xn)}reflect(e){return this.sub(xn.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(K(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},xn=new J,Sn=new bn,Y=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return rn(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(Cn.makeScale(e,t)),this}rotate(e){return rn(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(Cn.makeRotation(-e)),this}translate(e,t){return rn(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(Cn.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Cn=new Y,wn=new Y().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Tn=new Y().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715),X=function(){let e={enabled:!0,workingColorSpace:vt,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=En(e.r),e.g=En(e.g),e.b=En(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=er(e.r),e.g=er(e.g),e.b=er(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?yt:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[vt]:{primaries:t,whitePoint:r,transfer:yt,toXYZ:wn,fromXYZ:Tn,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:_t},outputColorSpaceConfig:{drawingBufferColorSpace:_t}},[_t]:{primaries:t,whitePoint:r,transfer:bt,toXYZ:wn,fromXYZ:Tn,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:_t}}}),e}();function En(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function er(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var tr,nr=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{tr===void 0&&(tr=Et(`canvas`)),tr.width=e.width,tr.height=e.height;let t=tr.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=tr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=Et(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=En(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(En(t[e]/255)*255):t[e]=En(t[e]);return{data:t,width:e.width,height:e.height}}return W(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},rr=0,ir=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:rr++}),this.uuid=fn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(ar(r[t].image)):e.push(ar(r[t]))}else e=ar(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function ar(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?nr.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(W(`Texture: Unable to serialize Texture.`),{})}var or=0,sr=new J,cr=class e extends sn{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,r=f,i=f,a=_,o=y,s=P,c=b,l=e.DEFAULT_ANISOTROPY,u=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:or++}),this.uuid=fn(),this.name=``,this.source=new ir(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=i,this.magFilter=a,this.minFilter=o,this.anisotropy=l,this.format=s,this.internalFormat=null,this.type=c,this.offset=new q(0,0),this.repeat=new q(1,1),this.center=new q(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Y,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(sr).x}get height(){return this.source.getSize(sr).y}get depth(){return this.source.getSize(sr).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){W(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?W(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case d:e.x-=Math.floor(e.x);break;case f:e.x=e.x<0?0:1;break;case p:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case d:e.y-=Math.floor(e.y);break;case f:e.y=e.y<0?0:1;break;case p:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};cr.DEFAULT_IMAGE=null,cr.DEFAULT_MAPPING=300,cr.DEFAULT_ANISOTROPY=1;var lr=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=K(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=.01,o=.1,s=e.elements,c=s[0],l=s[4],u=s[8],d=s[1],f=s[5],p=s[9],m=s[2],h=s[6],g=s[10];if(Math.abs(l-d)<a&&Math.abs(u-m)<a&&Math.abs(p-h)<a){if(Math.abs(l+d)<o&&Math.abs(u+m)<o&&Math.abs(p+h)<o&&Math.abs(c+f+g-3)<o)return this.set(1,0,0,0),this;t=Math.PI;let e=(c+1)/2,s=(f+1)/2,_=(g+1)/2,v=(l+d)/4,y=(u+m)/4,b=(p+h)/4;return e>s&&e>_?e<a?(n=0,i=r=.707106781):(n=Math.sqrt(e),r=v/n,i=y/n):s>_?s<a?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(s),n=v/r,i=b/r):_<a?(r=n=.707106781,i=0):(i=Math.sqrt(_),n=y/i,r=b/i),this.set(n,r,i,t),this}let _=Math.sqrt((h-p)*(h-p)+(u-m)*(u-m)+(d-l)*(d-l));return Math.abs(_)<.001&&(_=1),this.x=(h-p)/_,this.y=(u-m)/_,this.z=(d-l)/_,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=K(this.x,e.x,t.x),this.y=K(this.y,e.y,t.y),this.z=K(this.z,e.z,t.z),this.w=K(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=K(this.x,e,t),this.y=K(this.y,e,t),this.z=K(this.z,e,t),this.w=K(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(K(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ur=class extends sn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:_,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new lr(0,0,e,t),this.scissorTest=!1,this.viewport=new lr(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new cr({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:_,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++){let i=this.textures[r],a=i.images?i.images[0]:i.image;a.width=e,a.height=t,a.depth=n,i.isData3DTexture!==!0&&(i.isArrayTexture=a.depth>1)}let r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=e,r.image.height=t,r.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new ir(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},dr=class extends ur{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},fr=class extends cr{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=m,this.minFilter=m,this.wrapR=f,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},pr=class extends cr{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=m,this.minFilter=m,this.wrapR=f,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},mr=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/hr.setFromMatrixColumn(e,0).length(),i=1/hr.setFromMatrixColumn(e,1).length(),a=1/hr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(_r,e,vr)}lookAt(e,t,n){let r=this.elements;return xr.subVectors(e,t),xr.lengthSq()===0&&(xr.z=1),xr.normalize(),yr.crossVectors(n,xr),yr.lengthSq()===0&&(Math.abs(n.z)===1?xr.x+=1e-4:xr.z+=1e-4,xr.normalize(),yr.crossVectors(n,xr)),yr.normalize(),br.crossVectors(xr,yr),r[0]=yr.x,r[4]=br.x,r[8]=xr.x,r[1]=yr.y,r[5]=br.y,r[9]=xr.y,r[2]=yr.z,r[6]=br.z,r[10]=xr.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],A=r[6],j=r[10],M=r[14],N=r[3],ee=r[7],P=r[11],te=r[15];return i[0]=a*x+o*T+s*k+c*N,i[4]=a*S+o*E+s*A+c*ee,i[8]=a*C+o*D+s*j+c*P,i[12]=a*w+o*O+s*M+c*te,i[1]=l*x+u*T+d*k+f*N,i[5]=l*S+u*E+d*A+f*ee,i[9]=l*C+u*D+d*j+f*P,i[13]=l*w+u*O+d*M+f*te,i[2]=p*x+m*T+h*k+g*N,i[6]=p*S+m*E+h*A+g*ee,i[10]=p*C+m*D+h*j+g*P,i[14]=p*w+m*O+h*M+g*te,i[3]=_*x+v*T+y*k+b*N,i[7]=_*S+v*E+y*A+b*ee,i[11]=_*C+v*D+y*j+b*P,i[15]=_*w+v*O+y*M+b*te,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,k=_*O-v*D+y*E+b*T-x*w+S*C;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/k;return e[0]=(o*O-s*D+c*E)*A,e[1]=(r*D-n*O-i*E)*A,e[2]=(m*S-h*x+g*b)*A,e[3]=(d*x-u*S-f*b)*A,e[4]=(s*T-a*O-c*w)*A,e[5]=(t*O-r*T+i*w)*A,e[6]=(h*y-p*S-g*v)*A,e[7]=(l*S-d*y+f*v)*A,e[8]=(a*D-o*T+c*C)*A,e[9]=(n*T-t*D-i*C)*A,e[10]=(p*x-m*y+g*_)*A,e[11]=(u*y-l*x-f*_)*A,e[12]=(o*w-a*E-s*C)*A,e[13]=(t*E-n*w+r*C)*A,e[14]=(m*v-p*b-h*_)*A,e[15]=(l*b-u*v+d*_)*A,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=hr.set(r[0],r[1],r[2]).length(),o=hr.set(r[4],r[5],r[6]).length(),s=hr.set(r[8],r[9],r[10]).length();i<0&&(a=-a),gr.copy(this);let c=1/a,l=1/o,u=1/s;return gr.elements[0]*=c,gr.elements[1]*=c,gr.elements[2]*=c,gr.elements[4]*=l,gr.elements[5]*=l,gr.elements[6]*=l,gr.elements[8]*=u,gr.elements[9]*=u,gr.elements[10]*=u,t.setFromRotationMatrix(gr),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=Ct,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=Ct,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},hr=new J,gr=new mr,_r=new J(0,0,0),vr=new J(1,1,1),yr=new J,br=new J,xr=new J,Sr=new mr,Cr=new bn,wr=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(K(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-K(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(K(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-K(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(K(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-K(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:W(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Sr.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Sr,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Cr.setFromEuler(this),this.setFromQuaternion(Cr,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};wr.DEFAULT_ORDER=`XYZ`;var Tr=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},Er=0,ei=new J,ti=new bn,ni=new mr,ri=new J,ii=new J,ai=new J,oi=new bn,si=new J(1,0,0),ci=new J(0,1,0),li=new J(0,0,1),ui={type:`added`},di={type:`removed`},fi={type:`childadded`,child:null},pi={type:`childremoved`,child:null},mi=!0,hi=!0,gi=class e extends sn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Er++}),this.uuid=fn(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new J,n=new wr,r=new bn,i=new J(1,1,1);n._onChange(function(){r.setFromEuler(n,!1)}),r._onChange(function(){n.setFromQuaternion(r,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new mr},normalMatrix:{value:new Y}}),this.matrix=new mr,this.matrixWorld=new mr,this.matrixAutoUpdate=mi,this.matrixWorldAutoUpdate=hi,this.matrixWorldNeedsUpdate=!1,this.layers=new Tr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ti.setFromAxisAngle(e,t),this.quaternion.multiply(ti),this}rotateOnWorldAxis(e,t){return ti.setFromAxisAngle(e,t),this.quaternion.premultiply(ti),this}rotateX(e){return this.rotateOnAxis(si,e)}rotateY(e){return this.rotateOnAxis(ci,e)}rotateZ(e){return this.rotateOnAxis(li,e)}translateOnAxis(e,t){return ei.copy(e).applyQuaternion(this.quaternion),this.position.add(ei.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(si,e)}translateY(e){return this.translateOnAxis(ci,e)}translateZ(e){return this.translateOnAxis(li,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ni.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?ri.copy(e):ri.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),ii.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ni.lookAt(ii,ri,this.up):ni.lookAt(ri,ii,this.up),this.quaternion.setFromRotationMatrix(ni),r&&(ni.extractRotation(r.matrixWorld),ti.setFromRotationMatrix(ni),this.quaternion.premultiply(ti.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?(G(`Object3D.add: object can't be added as a child of itself.`,e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(ui),fi.child=e,this.dispatchEvent(fi),fi.child=null):G(`Object3D.add: object not an instance of THREE.Object3D.`,e),this)}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(di),pi.child=e,this.dispatchEvent(pi),pi.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ni.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ni.multiply(e.parent.matrixWorld)),e.applyMatrix4(ni),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(ui),fi.child=e,this.dispatchEvent(fi),fi.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ii,e,ai),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ii,oi,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,r.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(r.count=this.count),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(r.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return rn(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),mi}static set DEFAULT_MATRIX_AUTO_UPDATE(e){rn(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),mi=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return rn(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),hi}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){rn(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),hi=e}};gi.DEFAULT_UP=new J(0,1,0);var _i=class extends gi{constructor(){super(),this.isGroup=!0,this.type=`Group`}},vi={type:`move`},yi=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new _i,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new _i,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new J,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new J),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new _i,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new J,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new J,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n))!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this}));o!==null&&((r=t.getPose(e.targetRaySpace,n))===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(vi)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new _i;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},bi={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},xi={h:0,s:0,l:0},Si={h:0,s:0,l:0};function Ci(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var wi=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let t=e;t&&t.isColor?this.copy(t):typeof t==`number`?this.setHex(t):typeof t==`string`&&this.setStyle(t)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=_t){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,X.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=X.workingColorSpace){return this.r=e,this.g=t,this.b=n,X.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=X.workingColorSpace){if(e=pn(e,1),t=K(t,0,1),n=K(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=Ci(i,r,e+1/3),this.g=Ci(i,r,e),this.b=Ci(i,r,e-1/3)}return X.colorSpaceToWorking(this,r),this}setStyle(e,t=_t){function n(t){t!==void 0&&parseFloat(t)<1&&W(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:W(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);W(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=_t){let n=bi[e.toLowerCase()];return n===void 0?W(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=En(e.r),this.g=En(e.g),this.b=En(e.b),this}copyLinearToSRGB(e){return this.r=er(e.r),this.g=er(e.g),this.b=er(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=_t){return X.workingToColorSpace(Ti.copy(this),e),Math.round(K(Ti.r*255,0,255))*65536+Math.round(K(Ti.g*255,0,255))*256+Math.round(K(Ti.b*255,0,255))}getHexString(e=_t){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=X.workingColorSpace){X.workingToColorSpace(Ti.copy(this),t);let n=Ti.r,r=Ti.g,i=Ti.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)c=s=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=X.workingColorSpace){return X.workingToColorSpace(Ti.copy(this),t),e.r=Ti.r,e.g=Ti.g,e.b=Ti.b,e}getStyle(e=_t){X.workingToColorSpace(Ti.copy(this),e);let t=Ti.r,n=Ti.g,r=Ti.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(xi),this.setHSL(xi.h+e,xi.s+t,xi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(xi),e.getHSL(Si),xi.s===0&&(xi.h=Si.h),Si.s===0&&(Si.h=xi.h);let n=mn(xi.h,Si.h,t),r=mn(xi.s,Si.s,t),i=mn(xi.l,Si.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ti=new wi;wi.NAMES=bi;var Ei=class extends gi{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new wr,this.environmentIntensity=1,this.environmentRotation=new wr,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},ea=new J,ta=new J,na=new J,ra=new J,ia=new J,aa=new J,oa=new J,sa=new J,ca=new J,la=new J,ua=new lr,da=new lr,fa=new lr,pa=class e{constructor(e=new J,t=new J,n=new J){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),ea.subVectors(e,t),r.cross(ea);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){ea.subVectors(r,t),ta.subVectors(n,t),na.subVectors(e,t);let a=ea.dot(ea),o=ea.dot(ta),s=ea.dot(na),c=ta.dot(ta),l=ta.dot(na),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,ra)!==null&&ra.x>=0&&ra.y>=0&&ra.x+ra.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,ra)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,ra.x),s.addScaledVector(a,ra.y),s.addScaledVector(o,ra.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return ua.setScalar(0),da.setScalar(0),fa.setScalar(0),ua.fromBufferAttribute(e,t),da.fromBufferAttribute(e,n),fa.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(ua,i.x),a.addScaledVector(da,i.y),a.addScaledVector(fa,i.z),a}static isFrontFacing(e,t,n,r){return ea.subVectors(n,t),ta.subVectors(e,t),ea.cross(ta).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ea.subVectors(this.c,this.b),ta.subVectors(this.a,this.b),ea.cross(ta).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;ia.subVectors(r,n),aa.subVectors(i,n),sa.subVectors(e,n);let s=ia.dot(sa),c=aa.dot(sa);if(s<=0&&c<=0)return t.copy(n);ca.subVectors(e,r);let l=ia.dot(ca),u=aa.dot(ca);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(ia,a);la.subVectors(e,i);let f=ia.dot(la),p=aa.dot(la);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(aa,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return oa.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(oa,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(ia,a).addScaledVector(aa,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},ma=class{constructor(e=new J(1/0,1/0,1/0),t=new J(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(ga.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(ga.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=ga.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,ga):ga.fromBufferAttribute(r,t),ga.applyMatrix4(e.matrixWorld),this.expandByPoint(ga);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),_a.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),_a.copy(e.boundingBox)),_a.applyMatrix4(e.matrixWorld),this.union(_a)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return!e.isEmpty()&&(this.clampPoint(e.center,ga),ga.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(wa),Ta.subVectors(this.max,wa),va.subVectors(e.a,wa),ya.subVectors(e.b,wa),ba.subVectors(e.c,wa),!no(to,va,ya,ba,Ta)))return!1;xa.subVectors(ya,va),Sa.subVectors(ba,ya),Ca.subVectors(va,ba);let t=[0,-xa.z,xa.y,0,-Sa.z,Sa.y,0,-Ca.z,Ca.y,xa.z,0,-xa.x,Sa.z,0,-Sa.x,Ca.z,0,-Ca.x,-xa.y,xa.x,0,-Sa.y,Sa.x,0,-Ca.y,Ca.x,0];return no(t,va,ya,ba,Ta)?(Ea.crossVectors(xa,Sa),t=[Ea.x,Ea.y,Ea.z],no(t,va,ya,ba,Ta)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ga).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ga).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(ha[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ha[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ha[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ha[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ha[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ha[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ha[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ha[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ha)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},ha=[new J,new J,new J,new J,new J,new J,new J,new J],ga=new J,_a=new ma,va=new J,ya=new J,ba=new J,xa=new J,Sa=new J,Ca=new J,wa=new J,Ta=new J,Ea=new J,eo=new J,to=[1,0,0,0,1,0,0,0,1];function no(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){eo.fromArray(e,a);let o=i.x*Math.abs(eo.x)+i.y*Math.abs(eo.y)+i.z*Math.abs(eo.z),s=t.dot(eo),c=n.dot(eo),l=r.dot(eo);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var ro=new J,io=new q,ao=0,oo=class extends sn{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:ao++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=St,this.updateRanges=[],this.gpuType=E,this.version=0,this._normalizationScale=e===void 0?void 0:gn(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)io.fromBufferAttribute(this,t),io.applyMatrix3(e),this.setXY(t,io.x,io.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)ro.fromBufferAttribute(this,t),ro.applyMatrix3(e),this.setXYZ(t,ro.x,ro.y,ro.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)ro.fromBufferAttribute(this,t),ro.applyMatrix4(e),this.setXYZ(t,ro.x,ro.y,ro.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)ro.fromBufferAttribute(this,t),ro.applyNormalMatrix(e),this.setXYZ(t,ro.x,ro.y,ro.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)ro.fromBufferAttribute(this,t),ro.transformDirection(e),this.setXYZ(t,ro.x,ro.y,ro.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?_n(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?vn(e,this.array):Math.round(e*t)}},so=class extends oo{constructor(e,t,n){super(new Uint16Array(e),t,n)}},co=class extends oo{constructor(e,t,n){super(new Uint32Array(e),t,n)}},lo=class extends oo{constructor(e,t,n){super(new Float32Array(e),t,n)}},uo=new ma,fo=new J,po=new J,mo=class{constructor(e=new J,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?uo.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;fo.subVectors(e,this.center);let t=fo.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(fo,n/e),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(po.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(fo.copy(e.center).add(po)),this.expandByPoint(fo.copy(e.center).sub(po))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},ho=0,go=new mr,_o=new gi,vo=new J,yo=new ma,bo=new ma,xo=new J,So=new J,Co=new J,wo=class e extends sn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ho++}),this.uuid=fn(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(wt(e)?co:so)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new Y().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return go.makeRotationFromQuaternion(e),this.applyMatrix4(go),this}rotateX(e){return go.makeRotationX(e),this.applyMatrix4(go),this}rotateY(e){return go.makeRotationY(e),this.applyMatrix4(go),this}rotateZ(e){return go.makeRotationZ(e),this.applyMatrix4(go),this}translate(e,t,n){return go.makeTranslation(e,t,n),this.applyMatrix4(go),this}scale(e,t,n){return go.makeScale(e,t,n),this.applyMatrix4(go),this}lookAt(e){return _o.lookAt(e),_o.updateMatrix(),this.applyMatrix4(_o.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(vo).negate(),this.translate(vo.x,vo.y,vo.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new lo(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&W(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ma);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)G(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new J(-1/0,-1/0,-1/0),new J(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];yo.setFromBufferAttribute(n),this.morphTargetsRelative?(So.addVectors(this.boundingBox.min,yo.min),Co.addVectors(this.boundingBox.max,yo.max),this.boundingBox.expandByPoint(So),this.boundingBox.expandByPoint(Co)):(this.boundingBox.expandByPoint(yo.min),this.boundingBox.expandByPoint(yo.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&G(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new mo);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)G(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new J,1/0);else if(e){let n=this.boundingSphere.center;if(yo.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];bo.setFromBufferAttribute(n),this.morphTargetsRelative?(So.addVectors(yo.min,bo.min),Co.addVectors(yo.max,bo.max),yo.expandByPoint(So),yo.expandByPoint(Co)):(yo.expandByPoint(bo.min),yo.expandByPoint(bo.max))}yo.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)xo.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(xo));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)xo.fromBufferAttribute(a,t),o&&(vo.fromBufferAttribute(e,t),xo.add(vo)),r=Math.max(r,n.distanceToSquared(xo))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&G(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){G(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new oo(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new J,s[e]=new J;let l=new J,u=new J,d=new J,f=new q,p=new q,m=new q,h=new J,g=new J;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=Math.min(e.count,r+i);t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new J,b=new J,x=new J,S=new J;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),y.lengthSq()===0&&(Math.abs(S.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(S,y).normalize()),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new oo(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new J,i=new J,a=new J,o=new J,s=new J,c=new J,l=new J,u=new J;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)xo.fromBufferAttribute(e,t),xo.normalize(),e.setXYZ(t,xo.x,xo.y,xo.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new oo(a,r,i)}if(this.index===null)return W(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},To=new J,Eo=new J,es=new Y,ts=class{constructor(e=new J(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=To.subVectors(n,t).cross(Eo.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(To),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||es.getNormalMatrix(e),r=this.coplanarPoint(To).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},ns=0,rs=class extends sn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ns++}),this.uuid=fn(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new wi(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=xt,this.stencilZFail=xt,this.stencilZPass=xt,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){W(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?W(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new wi().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new ts().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new q().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new q().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},is=new J,as=new J,os=new J,ss=new J,cs=class{constructor(e=new J,t=new J(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,is)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=is.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(is.copy(this.origin).addScaledVector(this.direction,t),is.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){as.copy(e).add(t).multiplyScalar(.5),os.copy(t).sub(e).normalize(),ss.copy(this.origin).sub(as);let i=e.distanceTo(t)*.5,a=-this.direction.dot(os),o=ss.dot(this.direction),s=-ss.dot(os),c=ss.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(as).addScaledVector(os,d),f}intersectSphere(e,t){if(e.radius<0)return null;is.subVectors(e.center,this.origin);let n=is.dot(this.direction),r=is.dot(is)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,is)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,k,A,j,M,N;if(y>=b&&y>=x?(w=s,D=u,A=p,N=g,s>=0?(S=c,C=l,T=d,E=f,O=m,k=h,j=_,M=v):(S=l,C=c,T=f,E=d,O=h,k=m,j=v,M=_)):b>=x?(w=c,D=d,A=m,N=_,c>=0?(S=l,C=s,T=f,E=u,O=h,k=p,j=v,M=g):(S=s,C=l,T=u,E=f,O=p,k=h,j=g,M=v)):(w=l,D=f,A=h,N=v,l>=0?(S=s,C=c,T=u,E=d,O=p,k=m,j=g,M=_):(S=c,C=s,T=d,E=u,O=m,k=p,j=_,M=g)),w===0)return null;let ee=S/w,P=C/w,te=1/w,ne=T-ee*D,re=E-P*D,ie=O-ee*A,ae=k-P*A,oe=j-ee*N,se=M-P*N,ce=oe*ae-se*ie,le=ne*se-re*oe,ue=ie*re-ae*ne;if(r){if(ce<0||le<0||ue<0)return null}else if((ce<0||le<0||ue<0)&&(ce>0||le>0||ue>0))return null;let de=ce+le+ue;if(de===0)return null;let fe=te*(ce*D+le*A+ue*N);return(de>0?fe<0:fe>0)?null:this.at(fe/de,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ls=class extends rs{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new wi(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new wr,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},us=new mr,ds=new cs,fs=new mo,ps=new J,ms=new J,hs=new J,gs=new J,_s=new J,vs=new J,ys=new J,bs=new q,xs=new q,Ss=new q,Cs=new lr,ws=new lr,Ts=new J,Es=new J,ec=class extends gi{constructor(e=new wo,t=new ls){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){return this.getVertexAttribute(`position`,e,t)}getVertexAttribute(e,t,n){let r=this.geometry,i=r.attributes[e],a=r.morphAttributes[e],o=r.morphTargetsRelative;n.fromBufferAttribute(i,t);let s=this.morphTargetInfluences;if(a&&s){ws.setScalar(0);for(let e=0,r=a.length;e<r;e++){let r=s[e];r!==0&&(Cs.fromBufferAttribute(a[e],t),o?ws.addScaledVector(Cs,r):ws.addScaledVector(Cs.sub(n),r))}n.add(ws)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),fs.copy(n.boundingSphere),fs.applyMatrix4(i),ds.copy(e.ray).recast(e.near),fs.containsPoint(ds.origin)===!1&&(ds.intersectSphere(fs,ps)===null||ds.origin.distanceToSquared(ps)>(e.far-e.near)**2)||(us.copy(i).invert(),ds.copy(e.ray).applyMatrix4(us),(n.boundingBox===null||ds.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,ds)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);(r=nc(this,p,e,n,c,l,u,a,d,f))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);(r=nc(this,a,e,n,c,l,u,i,s,f))&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;(r=nc(this,p,e,n,c,l,u,a,s,d))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;(r=nc(this,a,e,n,c,l,u,i,o,d))&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function tc(e,t,n,r,i,a,o,s){if((t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s))===null)return null;Es.copy(s),Es.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(Es);return c<n.near||c>n.far?null:{distance:c,point:Es.clone(),object:e}}function nc(e,t,n,r,i,a,o,s,c,l){e.getVertexAttribute(`position`,s,ms),e.getVertexAttribute(`position`,c,hs),e.getVertexAttribute(`position`,l,gs);let u=tc(e,t,n,r,ms,hs,gs,Ts);if(u){let t=new J;pa.getBarycoord(Ts,ms,hs,gs,t),i&&(e.getVertexAttribute(`uv`,s,bs),e.getVertexAttribute(`uv`,c,xs),e.getVertexAttribute(`uv`,l,Ss),u.uv=new q().addScaledVector(bs,t.x).addScaledVector(xs,t.y).addScaledVector(Ss,t.z)),a&&(e.getVertexAttribute(`uv1`,s,bs),e.getVertexAttribute(`uv1`,c,xs),e.getVertexAttribute(`uv1`,l,Ss),u.uv1=new q().addScaledVector(bs,t.x).addScaledVector(xs,t.y).addScaledVector(Ss,t.z)),o&&(e.getVertexAttribute(`normal`,s,_s),e.getVertexAttribute(`normal`,c,vs),e.getVertexAttribute(`normal`,l,ys),u.normal=new J().addScaledVector(_s,t.x).addScaledVector(vs,t.y).addScaledVector(ys,t.z),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let n={a:s,b:c,c:l,normal:new J,materialIndex:0};pa.getNormal(ms,hs,gs,n.normal),u.face=n,u.barycoord=t}return u}var rc=class extends cr{constructor(e=null,t=1,n=1,r,i,a,o,s,c=m,l=m,u,d){super(null,a,o,s,c,l,r,i,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},ic=new mo,ac=new q(.5,.5),oc=new J,sc=class{constructor(e=new ts,t=new ts,n=new ts,r=new ts,i=new ts,a=new ts){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Ct,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ic.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ic.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ic)}intersectsSprite(e){return ic.center.set(0,0,0),ic.radius=.7071067811865476+ac.distanceTo(e.center),ic.applyMatrix4(e.matrixWorld),this.intersectsSphere(ic)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(oc.x=r.normal.x>0?e.max.x:e.min.x,oc.y=r.normal.y>0?e.max.y:e.min.y,oc.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(oc)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},cc=new mr,lc=class e{constructor(){this.coordinateSystem=Ct,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];cc.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new sc),n[e].setFromProjectionMatrix(cc,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new sc),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},uc=class extends cr{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},dc=class extends cr{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},fc=class extends cr{constructor(e,t,n=T,r,i,a,o=m,s=m,c,l=te,u=1){if(l!==1026&&l!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:u},r,i,a,o,s,l,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new ir(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},pc=class extends fc{constructor(e,t=T,n=301,r,i,a=m,o=m,s,c=te){let l={width:e,height:e,depth:1},u=[l,l,l,l,l,l];super(e,e,t,n,r,i,a,o,s,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},mc=class extends cr{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},hc=class e extends wo{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new lo(c,3)),this.setAttribute(`normal`,new lo(l,3)),this.setAttribute(`uv`,new lo(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new J;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},gc=class e extends wo{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;(function(){let a=new J,_=new J,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v})(),a===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(l),this.setAttribute(`position`,new lo(u,3)),this.setAttribute(`normal`,new lo(d,3)),this.setAttribute(`uv`,new lo(f,2));function _(n){let i=p,a=new q,m=new J,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},_c=class e extends wo{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new lo(p,3)),this.setAttribute(`normal`,new lo(m,3)),this.setAttribute(`uv`,new lo(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},vc=class e extends wo{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new J,d=new J,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=a+_*o,y=e*Math.cos(v),b=Math.sqrt(e*e-y*y),x=0;f===0&&a===0?x=.5/t:f===n&&s===Math.PI&&(x=-.5/t);for(let e=0;e<=t;e++){let n=e/t,a=r+n*i;u.x=-b*Math.cos(a),u.y=y,u.z=b*Math.sin(a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(n+x,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new lo(p,3)),this.setAttribute(`normal`,new lo(m,3)),this.setAttribute(`uv`,new lo(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};function yc(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(xc(i))i.isRenderTargetTexture?(W(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(xc(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function bc(e){let t={};for(let n=0;n<e.length;n++){let r=yc(e[n]);for(let e in r)t[e]=r[e]}return t}function xc(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function Sc(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function Cc(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:X.workingColorSpace}var wc={clone:yc,merge:bc},Tc=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Ec=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,el=class extends rs{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Tc,this.fragmentShader=Ec,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=yc(e.uniforms),this.uniformsGroups=Sc(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new wi().setHex(r.value);break;case`v2`:this.uniforms[n].value=new q().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new J().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new lr().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new Y().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new mr().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},tl=class extends el{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},nl=class extends rs{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type=`MeshStandardMaterial`,this.defines={STANDARD:``},this.color=new wi(0xffffff),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new wi(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new q(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new wr,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:``},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},rl=class extends rs{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=gt,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},il=class extends rs{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function al(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function ol(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var sl=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],(i=t[n-1])===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},cl=class extends sl{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:mt,endingEnd:mt}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case ht:i=e,o=2*t-n;break;case H:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case ht:a=e,s=2*n-t;break;case H:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},ll=class extends sl{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},ul=class extends sl{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},dl=class extends sl{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=ml(n,t,g,y,r);i[p]=fl(x,o,_,b,m)}return i}};function fl(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function pl(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function ml(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=fl(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=pl(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var hl=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=al(t,this.TimeBufferType),this.values=al(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:al(e.times,Array),values:al(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),ol(e.settings)&&(n.settings={inTangents:al(e.settings.inTangents,Array),outTangents:al(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new ul(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new ll(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new cl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new dl(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case dt:t=this.InterpolantFactoryMethodDiscrete;break;case ft:t=this.InterpolantFactoryMethodLinear;break;case V:t=this.InterpolantFactoryMethodSmooth;break;case pt:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return W(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return dt;case this.InterpolantFactoryMethodLinear:return ft;case this.InterpolantFactoryMethodSmooth:return V;case this.InterpolantFactoryMethodBezier:return pt}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;ol(this.settings)&&(gl(this.settings.inTangents,e),gl(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;ol(this.settings)&&(_l(this.settings.inTangents,e),_l(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(G(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(G(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){G(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){G(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&Tt(r))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){G(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===V,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,ol(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function gl(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function _l(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}hl.prototype.ValueTypeName=``,hl.prototype.TimeBufferType=Float32Array,hl.prototype.ValueBufferType=Float32Array,hl.prototype.DefaultInterpolation=ft;var vl=class extends hl{constructor(e,t,n){super(e,t,n)}};vl.prototype.ValueTypeName=`bool`,vl.prototype.ValueBufferType=Array,vl.prototype.DefaultInterpolation=dt,vl.prototype.InterpolantFactoryMethodLinear=void 0,vl.prototype.InterpolantFactoryMethodSmooth=void 0;var yl=class extends hl{constructor(e,t,n,r){super(e,t,n,r)}};yl.prototype.ValueTypeName=`color`;var bl=class extends hl{constructor(e,t,n,r){super(e,t,n,r)}};bl.prototype.ValueTypeName=`number`;var xl=class extends sl{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)bn.slerpFlat(i,0,a,c-o,a,c,s);return i}},Sl=class extends hl{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new xl(this.times,this.values,this.getValueSize(),e)}};Sl.prototype.ValueTypeName=`quaternion`,Sl.prototype.InterpolantFactoryMethodSmooth=void 0;var Cl=class extends hl{constructor(e,t,n){super(e,t,n)}};Cl.prototype.ValueTypeName=`string`,Cl.prototype.ValueBufferType=Array,Cl.prototype.DefaultInterpolation=dt,Cl.prototype.InterpolantFactoryMethodLinear=void 0,Cl.prototype.InterpolantFactoryMethodSmooth=void 0;var wl=class extends hl{constructor(e,t,n,r){super(e,t,n,r)}};wl.prototype.ValueTypeName=`vector`;var Tl={enabled:!1,files:{},add:function(e,t){this.enabled!==!1&&(El(e)||(this.files[e]=t))},get:function(e){if(this.enabled!==!1&&!El(e))return this.files[e]},remove:function(e){delete this.files[e]},clear:function(){this.files={}}};function El(e){try{let t=e.slice(e.indexOf(`:`)+1);return new URL(t).protocol===`blob:`}catch{return!1}}var eu=new class{constructor(e,t,n){let r=this,i=!1,a=0,o=0,s,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(e){o++,i===!1&&r.onStart!==void 0&&r.onStart(e,a,o),i=!0},this.itemEnd=function(e){a++,r.onProgress!==void 0&&r.onProgress(e,a,o),a===o&&(i=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(e){r.onError!==void 0&&r.onError(e)},this.resolveURL=function(e){return e=e.normalize(`NFC`),s?s(e):e},this.setURLModifier=function(e){return s=e,this},this.addHandler=function(e,t){return c.push(e,t),this},this.removeHandler=function(e){let t=c.indexOf(e);return t!==-1&&c.splice(t,2),this},this.getHandler=function(e){for(let t=0,n=c.length;t<n;t+=2){let n=c[t],r=c[t+1];if(n.global&&(n.lastIndex=0),n.test(e))return r}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||=new AbortController,this._abortController}},tu=class{constructor(e){this.manager=e===void 0?eu:e,this.crossOrigin=`anonymous`,this.withCredentials=!1,this.path=``,this.resourcePath=``,this.requestHeader={},this.priority=`auto`,this.cache=`default`,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,i){n.load(e,r,t,i)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};tu.DEFAULT_MATERIAL_NAME=`__DEFAULT`;var nu=new WeakMap,ru=class extends tu{constructor(e){super(e)}load(e,t,n,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=this,a=Tl.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)i.manager.itemStart(e),setTimeout(function(){t&&t(a),i.manager.itemEnd(e)},0);else{let e=nu.get(a);e===void 0&&(e=[],nu.set(a,e)),e.push({onLoad:t,onError:r})}return a}let o=Et(`img`);function s(){l(),t&&t(this);let n=nu.get(this)||[];for(let e=0;e<n.length;e++){let t=n[e];t.onLoad&&t.onLoad(this)}nu.delete(this),i.manager.itemEnd(e)}function c(t){l(),r&&r(t),Tl.remove(`image:${e}`);let n=nu.get(this)||[];for(let e=0;e<n.length;e++){let r=n[e];r.onError&&r.onError(t)}nu.delete(this),i.manager.itemError(e),i.manager.itemEnd(e)}function l(){o.removeEventListener(`load`,s,!1),o.removeEventListener(`error`,c,!1)}return o.addEventListener(`load`,s,!1),o.addEventListener(`error`,c,!1),e.slice(0,5)!==`data:`&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Tl.add(`image:${e}`,o),i.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}},iu=class extends tu{constructor(e){super(e)}load(e,t,n,r){let i=new cr,a=new ru(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(e){i.image=e,i.needsUpdate=!0,t!==void 0&&t(i)},n,r),i}},au=class extends gi{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new wi(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},ou=class extends au{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type=`HemisphereLight`,this.position.copy(gi.DEFAULT_UP),this.updateMatrix(),this.groundColor=new wi(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},su=new mr,cu=new J,lu=new J,uu=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new q(512,512),this.mapType=b,this.map=null,this.mapPass=null,this.matrix=new mr,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new sc,this._frameExtents=new q(1,1),this._viewportCount=1,this._viewports=[new lr(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;cu.setFromMatrixPosition(e.matrixWorld),t.position.copy(cu),lu.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(lu),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){su.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(su,e.coordinateSystem,e.reversedDepth);let i=this._frameExtents,a=r?r.z/i.x:1,o=r?r.w/i.y:1,s=r?r.x/i.x:0,c=r?r.y/i.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(su)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},du=new J,fu=new bn,pu=new J,mu=class extends gi{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new mr,this.projectionMatrix=new mr,this.projectionMatrixInverse=new mr,this.coordinateSystem=Ct,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(du,fu,pu),pu.x===1&&pu.y===1&&pu.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(du,fu,pu.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let r=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(du,fu,pu),pu.x===1&&pu.y===1&&pu.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(du,fu,pu.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}},hu=new J,gu=new q,_u=new q,vu=class extends mu{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=dn*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(un*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return dn*2*Math.atan(Math.tan(un*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){hu.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(hu.x,hu.y).multiplyScalar(-e/hu.z),hu.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(hu.x,hu.y).multiplyScalar(-e/hu.z)}getViewSize(e,t){return this.getViewBounds(e,gu,_u),t.subVectors(_u,gu)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(un*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},yu=class extends mu{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},bu=class extends uu{constructor(){super(new yu(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},xu=class extends au{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(gi.DEFAULT_UP),this.updateMatrix(),this.target=new gi,this.shadow=new bu}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},Su=-90,Cu=1,wu=class extends gi{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new vu(Su,Cu,e,t);r.layers=this.layers,this.add(r);let i=new vu(Su,Cu,e,t);i.layers=this.layers,this.add(i);let a=new vu(Su,Cu,e,t);a.layers=this.layers,this.add(a);let o=new vu(Su,Cu,e,t);o.layers=this.layers,this.add(o);let s=new vu(Su,Cu,e,t);s.layers=this.layers,this.add(s);let c=new vu(Su,Cu,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},Tu=class extends vu{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},Eu=RegExp(`[\\[\\]\\.:\\/]`,`g`),ed=`[^\\[\\]\\.:\\/]`,td=`((?:WC+[\\/:])*)`.replace(`WC`,ed),nd=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,ed),rd=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,ed),id=RegExp(`^`+td+`([^\\[\\]:\\/]+)?`+nd+rd+`$`),ad=[`material`,`materials`,`bones`,`map`],od=[`__proto__`,`constructor`,`prototype`],sd=class{constructor(e,t,n){let r=n||cd.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},cd=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(Eu,``)}static parseTrackName(e){let t=id.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);ad.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){W(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(od.includes(r)||od.includes(n.objectIndex)||od.includes(i)||od.includes(a)){G(`PropertyBinding: Can not bind to unsafe property for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){G(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){G(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){G(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){G(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){G(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){G(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){G(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){G(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){G(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){G(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}if(o[a]===void 0){G(`PropertyBinding: Trying to update property index for track: `+this.path+` but it wasn't found.`,t);return}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};cd.Composite=sd,cd.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},cd.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},cd.prototype.GetterByBindingType=[cd.prototype._getValue_direct,cd.prototype._getValue_array,cd.prototype._getValue_arrayElement,cd.prototype._getValue_toArray],cd.prototype.SetterByBindingTypeAndVersioning=[[cd.prototype._setValue_direct,cd.prototype._setValue_direct_setNeedsUpdate,cd.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[cd.prototype._setValue_array,cd.prototype._setValue_array_setNeedsUpdate,cd.prototype._setValue_array_setMatrixWorldNeedsUpdate],[cd.prototype._setValue_arrayElement,cd.prototype._setValue_arrayElement_setNeedsUpdate,cd.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[cd.prototype._setValue_fromArray,cd.prototype._setValue_fromArray_setNeedsUpdate,cd.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var ld=new mr,ud=class{constructor(e,t,n=0,r=1/0){this.ray=new cs(e,t),this.near=n,this.far=r,this.camera=null,this.layers=new Tr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):G(`Raycaster: Unsupported camera type: `+t.type)}setFromXRController(e){return ld.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(ld),this}intersectObject(e,t=!0,n=[]){return fd(e,this,n,t),n.sort(dd),n}intersectObjects(e,t=!0,n=[]){for(let r=0,i=e.length;r<i;r++)fd(e[r],this,n,t);return n.sort(dd),n}};function dd(e,t){return e.distance-t.distance}function fd(e,t,n,r){let i=!0;if(e.layers.test(t.layers)&&e.raycast(t,n)===!1&&(i=!1),i===!0&&r===!0){let r=e.children;for(let e=0,i=r.length;e<i;e++)fd(r[e],t,n,!0)}}var pd=class{constructor(e=1,t=0,n=0){this.radius=e,this.phi=t,this.theta=n}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){let e=1e-6;return this.phi=K(this.phi,e,Math.PI-e),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(K(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};(class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}});var md=class extends sn{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}};function hd(e,t,n,r){let i=gd(r);switch(n){case N:return e*t;case re:case ie:return e*t/i.components*i.byteLength;case ae:case oe:return e*t*2/i.components*i.byteLength;case ee:return e*t*3/i.components*i.byteLength;case P:case se:return e*t*4/i.components*i.byteLength;case ce:case le:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case ue:case de:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case pe:case he:return Math.max(e,16)*Math.max(t,8)/4;case fe:case me:return Math.max(e,8)*Math.max(t,8)/2;case F:case ge:case I:case ve:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case _e:case ye:case be:case xe:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case Se:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case Ce:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case we:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case Te:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case Ee:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case et:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case tt:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case nt:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case rt:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case it:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case at:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case L:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case ot:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case st:case ct:case R:return Math.ceil(e/4)*Math.ceil(t/4)*16;case lt:case z:return Math.ceil(e/4)*Math.ceil(t/4)*8;case B:case ut:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function gd(e){switch(e){case b:case x:return{byteLength:1,components:1};case C:case S:case D:return{byteLength:2,components:1};case O:case k:return{byteLength:2,components:4};case T:case w:case E:return{byteLength:4,components:1};case j:case M:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`188`}})),typeof window<`u`&&(window.__THREE__?W(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`188`);function _d(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function vd(e){let t=new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer(),s;if(e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback(),r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let a=n.array,o=n.updateRanges;if(e.bindBuffer(r,t),o.length===0)e.bufferSubData(r,0,a);else{o.sort(i);let t=0;for(let e=1;e<o.length;e++){let n=o[t],r=o[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,o[t]=r)}o.length=t+1;for(let t=0,n=o.length;t<n;t++){let n=o[t];e.bufferSubData(r,n.start*a.BYTES_PER_ELEMENT,a,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}function i(e,t){return e.start-t.start}return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))},update:function(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}}}var yd={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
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
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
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
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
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
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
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
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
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
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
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
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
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
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,common:`#define PI 3.141592653589793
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
} // validated`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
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
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ANISOTROPY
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
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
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
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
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
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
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
#endif`,lights_physical_pars_fragment:`uniform sampler2D dfgLUT;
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
}`,lights_fragment_begin:`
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
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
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
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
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
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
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
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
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
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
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
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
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
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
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
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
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
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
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
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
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
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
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
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`uniform float backgroundBlurriness;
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
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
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
}`,depth_frag:`#if DEPTH_PACKING == 3200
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
}`,distance_vert:`#define DISTANCE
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
}`,distance_frag:`#define DISTANCE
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
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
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
}`,linedashed_frag:`uniform vec3 diffuse;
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
}`,meshbasic_vert:`#include <common>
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
}`,meshbasic_frag:`uniform vec3 diffuse;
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
}`,meshlambert_vert:`#define LAMBERT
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
}`,meshlambert_frag:`#define LAMBERT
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
}`,meshmatcap_vert:`#define MATCAP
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
}`,meshmatcap_frag:`#define MATCAP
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
}`,meshnormal_vert:`#define NORMAL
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
}`,meshnormal_frag:`#define NORMAL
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
}`,meshphong_vert:`#define PHONG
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
}`,meshphong_frag:`#define PHONG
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
}`,meshphysical_vert:`#define STANDARD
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
}`,meshphysical_frag:`#define STANDARD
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
}`,meshtoon_vert:`#define TOON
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
}`,meshtoon_frag:`#define TOON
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
}`,points_vert:`uniform float size;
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
}`,points_frag:`uniform vec3 diffuse;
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
}`,shadow_vert:`#include <common>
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
}`,shadow_frag:`uniform vec3 color;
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
}`,sprite_vert:`uniform float rotation;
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
}`,sprite_frag:`uniform vec3 diffuse;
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
}`},bd=class extends dr{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new uc(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new hc(5,5,5),i=new el({name:`CubemapFromEquirect`,uniforms:yc(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new ec(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=_),new wu(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},xd=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new wu(1,10,null),this._boxMesh=new ec(new hc(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=Td(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=wd(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Td(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=wd(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Sd(e,t,n){return new bd(e,{minFilter:y,generateMipmaps:t,type:D,colorSpace:vt,depthBuffer:n})}function Cd(e,t,n){return new el({name:e,uniforms:t,vertexShader:yd.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function wd(e){return Cd(e+`EquirectangularToCubemap`,{envMap:{value:null}},`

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
	`)}function Td(e){return Cd(e+`CubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Ed=256,ef=256,tf=512,nf=class{constructor(e){this._cubeMapGenerator=new xd(e,`BackgroundBlur`),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let r=t*9-1,i=(r<0?Math.max(r+1,0):2**r)/64,a=Math.min(Math.max(hn(6/i),16),Ed),o=Math.min(2*a,ef),s=2/o,c=2/a,l=Math.max(Math.sqrt(Math.max(i*i-c*c/3-s*s/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=Sd(a,!1,!1),n.texture.minFilter=_);let u=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=rf());let d=this._blurMaterial.uniforms;return d.envMap.value=u.texture,d.falloff.value=-.5/(l*l),d.level.value=Math.log2(u.width/o),d.sourceSize.value=o,d.radius.value=a>16?Math.ceil(4*l/s):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,n=e.mapping===301||e.mapping===302?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(hn(n),ef),tf);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Sd(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function rf(){return Cd(`BackgroundBlur`,{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Z={common:{diffuse:{value:new wi(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new Y},alphaMap:{value:null},alphaMapTransform:{value:new Y},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Y}},envmap:{envMap:{value:null},envMapRotation:{value:new Y},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Y}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Y}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Y},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Y},normalScale:{value:new q(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Y},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Y}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Y}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Y}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new wi(0xffffff)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new wi(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Y},alphaTest:{value:0},uvTransform:{value:new Y}},sprite:{diffuse:{value:new wi(0xffffff)},opacity:{value:1},center:{value:new q(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Y},alphaMap:{value:null},alphaMapTransform:{value:new Y},alphaTest:{value:0}}},af={basic:{uniforms:bc([Z.common,Z.specularmap,Z.envmap,Z.aomap,Z.lightmap,Z.fog]),vertexShader:yd.meshbasic_vert,fragmentShader:yd.meshbasic_frag},lambert:{uniforms:bc([Z.common,Z.specularmap,Z.envmap,Z.aomap,Z.lightmap,Z.emissivemap,Z.bumpmap,Z.normalmap,Z.displacementmap,Z.fog,Z.lights,{emissive:{value:new wi(0)},envMapIntensity:{value:1}}]),vertexShader:yd.meshlambert_vert,fragmentShader:yd.meshlambert_frag},phong:{uniforms:bc([Z.common,Z.specularmap,Z.envmap,Z.aomap,Z.lightmap,Z.emissivemap,Z.bumpmap,Z.normalmap,Z.displacementmap,Z.fog,Z.lights,{emissive:{value:new wi(0)},specular:{value:new wi(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:yd.meshphong_vert,fragmentShader:yd.meshphong_frag},standard:{uniforms:bc([Z.common,Z.envmap,Z.aomap,Z.lightmap,Z.emissivemap,Z.bumpmap,Z.normalmap,Z.displacementmap,Z.roughnessmap,Z.metalnessmap,Z.fog,Z.lights,{emissive:{value:new wi(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:yd.meshphysical_vert,fragmentShader:yd.meshphysical_frag},toon:{uniforms:bc([Z.common,Z.aomap,Z.lightmap,Z.emissivemap,Z.bumpmap,Z.normalmap,Z.displacementmap,Z.gradientmap,Z.fog,Z.lights,{emissive:{value:new wi(0)}}]),vertexShader:yd.meshtoon_vert,fragmentShader:yd.meshtoon_frag},matcap:{uniforms:bc([Z.common,Z.bumpmap,Z.normalmap,Z.displacementmap,Z.fog,{matcap:{value:null}}]),vertexShader:yd.meshmatcap_vert,fragmentShader:yd.meshmatcap_frag},points:{uniforms:bc([Z.points,Z.fog]),vertexShader:yd.points_vert,fragmentShader:yd.points_frag},dashed:{uniforms:bc([Z.common,Z.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:yd.linedashed_vert,fragmentShader:yd.linedashed_frag},depth:{uniforms:bc([Z.common,Z.displacementmap]),vertexShader:yd.depth_vert,fragmentShader:yd.depth_frag},normal:{uniforms:bc([Z.common,Z.bumpmap,Z.normalmap,Z.displacementmap,{opacity:{value:1}}]),vertexShader:yd.meshnormal_vert,fragmentShader:yd.meshnormal_frag},sprite:{uniforms:bc([Z.sprite,Z.fog]),vertexShader:yd.sprite_vert,fragmentShader:yd.sprite_frag},background:{uniforms:{uvTransform:{value:new Y},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:yd.background_vert,fragmentShader:yd.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Y}},vertexShader:yd.backgroundCube_vert,fragmentShader:yd.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:yd.cube_vert,fragmentShader:yd.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:yd.equirect_vert,fragmentShader:yd.equirect_frag},distance:{uniforms:bc([Z.common,Z.displacementmap,{referencePosition:{value:new J},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:yd.distance_vert,fragmentShader:yd.distance_frag},shadow:{uniforms:bc([Z.lights,Z.fog,{color:{value:new wi(0)},opacity:{value:1}}]),vertexShader:yd.shadow_vert,fragmentShader:yd.shadow_frag}};af.physical={uniforms:bc([af.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Y},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Y},clearcoatNormalScale:{value:new q(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Y},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Y},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Y},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Y},sheen:{value:0},sheenColor:{value:new wi(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Y},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Y},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Y},transmissionSamplerSize:{value:new q},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Y},attenuationDistance:{value:0},attenuationColor:{value:new wi(0)},specularColor:{value:new wi(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Y},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Y},anisotropyVector:{value:new q},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Y}}]),vertexShader:yd.meshphysical_vert,fragmentShader:yd.meshphysical_frag};var of={r:0,b:0,g:0},sf=new mr,cf=new Y;cf.set(-1,0,0,0,1,0,0,0,1);function lf(e,t,n,r,i,a){let o=new wi(0),s=i===!0?0:1,c,l,u=null,d=0,f=null,p=new WeakMap,m=null;function h(e){let n=e.isScene===!0?e.background:null;if(n&&n.isTexture){let r=n.mapping;n=(r===301||r===302||r===303||r===304)&&e.backgroundBlurriness>0&&n.isPMREMTexture===!1?g(e):t.get(n)}return n}function g(t){let n=t.background,r=p.get(t);r===void 0&&(r={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){r.texture.removeEventListener(`dispose`,r.onTextureDispose),r.texture=null,r.renderTarget.dispose(),r.renderTarget=null}},p.set(t,r));let i=t.backgroundBlurriness;if(r.texture!==n||r.version!==n.pmremVersion||r.blurriness!==i){let t=n.image;if(!(t&&(n.isCubeTexture===!0?t.length===6&&t.includes(void 0)===!1:t.height>0)))return null;m===null&&(m=new nf(e)),r.renderTarget=m.fromTexture(n,i,r.renderTarget),r.texture!==n&&(r.texture!==null&&r.texture.removeEventListener(`dispose`,r.onTextureDispose),n.addEventListener(`dispose`,r.onTextureDispose),r.texture=n),r.version=n.pmremVersion,r.blurriness=i}return r.renderTarget.texture}function _(t,r){t.getRGB(of,Cc(e)),n.buffers.color.setClear(of.r,of.g,of.b,r,a)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,_(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,_(o,s)},render:function(t){let r=!1,i=h(t);i===null?_(o,s):i&&i.isColor&&(_(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))},addToRenderList:function(t,n){let i=h(n);i&&i.isCubeTexture?(l===void 0&&(l=new ec(new hc(1,1,1),new el({name:`BackgroundCubeMaterial`,uniforms:yc(af.backgroundCube.uniforms),vertexShader:af.backgroundCube.vertexShader,fragmentShader:af.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(sf.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(cf),l.material.toneMapped=X.getTransfer(i.colorSpace)!==bt,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new ec(new _c(2,2),new el({name:`BackgroundMaterial`,uniforms:yc(af.background.uniforms),vertexShader:af.background.vertexShader,fragmentShader:af.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=X.getTransfer(i.colorSpace)!==bt,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),p=new WeakMap,m!==null&&(m.dispose(),m=null)}}}function uf(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=u(null),a=i,o=!1;function s(t){return e.bindVertexArray(t)}function c(t){return e.deleteVertexArray(t)}function l(t,n,i,a){let o=a.wireframe===!0,s=r[n.id];s===void 0&&(s={},r[n.id]=s);let c=t.isInstancedMesh===!0?t.id:0,l=s[c];l===void 0&&(l={},s[c]=l);let d=l[i.id];d===void 0&&(d={},l[i.id]=d);let f=d[o];return f===void 0&&(f=u(e.createVertexArray()),d[o]=f),f}function u(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function d(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function f(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function p(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function m(e){h(e,0)}function h(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function g(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function _(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function v(n,r,i,a){p();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,p=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)h(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)m(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)_(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)h(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)m(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)_(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}g()}function y(){b(),o=!0,a!==i&&(a=i,s(a.object))}function b(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(n,r,i,c,u){let p=!1,m=l(n,c,i,r);a!==m&&(a=m,s(a.object)),(p=d(n,c,i,u))&&f(n,c,i,u),u!==null&&t.update(u,e.ELEMENT_ARRAY_BUFFER),(p||o)&&(o=!1,v(n,r,i,c),u!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(u).buffer))},reset:y,resetDefaultState:b,dispose:function(){y();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e]}},releaseStatesOfGeometry:function(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e.id]},releaseStatesOfObject:function(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)c(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}},releaseStatesOfProgram:function(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)c(i[e].object),delete i[e];delete r[e.id]}}},initAttributes:p,enableAttribute:m,disableUnusedAttributes:g}}function df(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function ff(e,t,n,r){let i;function a(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let o=n.precision===void 0?`highp`:n.precision,s=a(o);s!==o&&(W(`WebGLRenderer:`,o,`not supported, using`,s,`instead.`),o=s);let c=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),l=n.logarithmicDepthBuffer===!0&&c===!1;n.reversedDepthBuffer===!0&&c===!1&&W(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&c===!0&&W(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let u=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),d=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),h=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),g=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),v=e.getParameter(e.MAX_SAMPLES),y=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:a,textureFormatReadable:function(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))},precision:o,logarithmicDepthBuffer:l,reversedDepthBuffer:c,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:h,maxVaryings:g,maxFragmentUniforms:_,maxSamples:v,samples:y}}function pf(e){let t=this,n=null,r=0,i=!1,a=!1,o=new ts,s=new Y,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,l(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=l(e,t,0)},this.setState=function(o,s,u){let d=o.clippingPlanes,f=o.clipIntersection,p=o.clipShadows,m=e.get(o);if(!i||d===null||d.length===0||a&&!p)a?l(null):(c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0);else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=l(d,s,t,u);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var mf=256,hf=3,gf=20,_f=256,vf=16,yf=3,bf=new J,xf=new wi,Sf=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new xd(e,`PMREM`),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=bf}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(xf));let h=new wu(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(mf,hn(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?mf:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Sd(e,!1,!1),n=Math.log2(e)-hf;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Sd(t,!0,e)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Cf(),this._integrationMaterial=wf());let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/vf);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-yf)a.roughness.value=s,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(_f*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Tf());let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._cubeMapGenerator.render(e,0,n),r.envMap.value=e.texture,this._cubeMapGenerator.render(i,0,n)}};function Cf(){return Cd(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${_f}u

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
	`)}function wf(){return Cd(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:vf}},`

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
	`)}function Tf(){return Cd(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${gf}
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
	`)}function Ef(e){let t=new WeakMap,n=new WeakMap,r=null;function i(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return o(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let i=new bd(r.height);return i.fromEquirectangularTexture(e,n),t.set(n,i),n.addEventListener(`dispose`,c),o(i.texture,n.mapping)}return null}}}return n}function a(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,o=i===301||i===302;if(a||o){let i=n.get(t),c=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==c)return r===null&&(r=new Sf(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let c=t.image;return a&&c&&c.height>0||o&&c&&s(c)?(r===null&&(r=new Sf(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,l),i.texture):null}}}return t}function o(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function s(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function c(e){let n=e.target;n.removeEventListener(`dispose`,c);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function l(e){let t=e.target;t.removeEventListener(`dispose`,l);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}return{get:function(e,t=!1){return e==null?null:t?a(e):i(e)},dispose:function(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}}}function ep(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&rn(`WebGLRenderer: `+e+` extension not supported.`),t}}}function tp(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.count-1:n.count,s=new(r.count>=65535?co:so)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}return{get:function(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t},update:function(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)},getWireframeAttribute:function(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)},dispose:function(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}}}function np(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function rp(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:t,render:n,programs:null,autoReset:!0,reset:function(){n.calls=0,n.triangles=0,n.points=0,n.lines=0},update:function(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:G(`WebGLInfo: Unknown draw mode:`,r)}}}}function ip(e,t,n){let r=new WeakMap,i=new lr;return{update:function(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),g=new fr(h,p,m,u);g.type=E,g.needsUpdate=!0;let _=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*_;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}d={count:u,texture:g,size:new q(p,m)},r.set(o,d);function v(){g.dispose(),r.delete(o),o.removeEventListener(`dispose`,v)}o.addEventListener(`dispose`,v)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}}}function ap(e,t,n,r,i){let a=new WeakMap;function o(e){let t=e.target;t.removeEventListener(`dispose`,o),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:function(r){let s=i.render.frame,c=r.geometry,l=t.get(r,c);if(a.get(l)!==s&&(t.update(l),a.set(l,s)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,o)===!1&&r.addEventListener(`dispose`,o),a.get(r)!==s&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,s))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==s&&(e.update(),a.set(e,s))}return l},dispose:function(){a=new WeakMap}}}var op={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function sp(e,t,n,r,i,a){let o=new dr(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new wo;u.setAttribute(`position`,new lo([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new lo([0,2,0,0,2,0],2));let d=new tl({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new ec(u,d),p=new yu(-1,1,1,-1,0,1),m=null,h=null,g=!1,_,v=null,y=[],b=!1,x=performance.now();this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<y.length;n++){let r=y[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){y=e,b=y.length>0&&y[0].isRenderPass===!0;let t=o.width,n=o.height;y.length>0&&s===null&&(s=new dr(t,n,{type:D,depthBuffer:!1,stencilBuffer:!1}),c=new dr(t,n,{type:D,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&y.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new fc(t,n),a===!0&&(l.format=ne,l.type=A)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<y.length;e++){let i=y[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(g||e.toneMapping===0&&y.length===0)return!1;if(v=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return b===!1&&e.setRenderTarget(o),_=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return b},this.end=function(e){e.toneMapping=_,g=!0;let t=performance.now(),n=(t-x)/1e3;x=t;let r=o,i=s;for(let t=0;t<y.length;t++){let a=y[t];a.enabled!==!1&&(a.render(e,i,r,n),a.needsSwap!==!1&&(r=i,i=i===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},X.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=op[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=r.texture,e.setRenderTarget(v),e.render(f,p),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),u.dispose(),d.dispose()}}var cp=new cr,lp=new fc(1,1),up=new pc(1),dp=new fr,fp=new pr,pp=new uc,mp=[],hp=[],gp=new Float32Array(16),_p=new Float32Array(9),vp=new Float32Array(4);function yp(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=mp[i];if(a===void 0&&(a=new Float32Array(i),mp[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function bp(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function xp(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function Sp(e,t){let n=hp[t];n===void 0&&(n=new Int32Array(t),hp[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function Cp(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function wp(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(bp(n,t))return;e.uniform2fv(this.addr,t),xp(n,t)}}function Tp(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(bp(n,t))return;e.uniform3fv(this.addr,t),xp(n,t)}}function Ep(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(bp(n,t))return;e.uniform4fv(this.addr,t),xp(n,t)}}function em(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(bp(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),xp(n,t)}else{if(bp(n,r))return;vp.set(r),e.uniformMatrix2fv(this.addr,!1,vp),xp(n,r)}}function tm(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(bp(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),xp(n,t)}else{if(bp(n,r))return;_p.set(r),e.uniformMatrix3fv(this.addr,!1,_p),xp(n,r)}}function nm(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(bp(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),xp(n,t)}else{if(bp(n,r))return;gp.set(r),e.uniformMatrix4fv(this.addr,!1,gp),xp(n,r)}}function rm(e,t){let n=this.cache;t=Number(t),n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function im(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(bp(n,t))return;e.uniform2iv(this.addr,t),xp(n,t)}}function am(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(bp(n,t))return;e.uniform3iv(this.addr,t),xp(n,t)}}function om(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(bp(n,t))return;e.uniform4iv(this.addr,t),xp(n,t)}}function sm(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function cm(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(bp(n,t))return;e.uniform2uiv(this.addr,t),xp(n,t)}}function lm(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(bp(n,t))return;e.uniform3uiv(this.addr,t),xp(n,t)}}function um(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(bp(n,t))return;e.uniform4uiv(this.addr,t),xp(n,t)}}function dm(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function fm(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_2D_SHADOW?dm(lp):cp,n.setTexture2D(t||a,i)}function pm(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||fp,i)}function mm(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_CUBE_SHADOW?dm(up):pp,n.setTextureCube(t||a,i)}function hm(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||dp,i)}function gm(e){switch(e){case 5126:return Cp;case 35664:return wp;case 35665:return Tp;case 35666:return Ep;case 35674:return em;case 35675:return tm;case 35676:return nm;case 5124:case 35670:return rm;case 35667:case 35671:return im;case 35668:case 35672:return am;case 35669:case 35673:return om;case 5125:return sm;case 36294:return cm;case 36295:return lm;case 36296:return um;case 35678:case 36198:case 36298:case 36306:case 35682:return fm;case 35679:case 36299:case 36307:return pm;case 35680:case 36300:case 36308:case 36293:return mm;case 36289:case 36303:case 36311:case 36292:return hm}}function _m(e,t){e.uniform1fv(this.addr,t)}function vm(e,t){let n=yp(t,this.size,2);e.uniform2fv(this.addr,n)}function ym(e,t){let n=yp(t,this.size,3);e.uniform3fv(this.addr,n)}function bm(e,t){let n=yp(t,this.size,4);e.uniform4fv(this.addr,n)}function xm(e,t){let n=yp(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function Sm(e,t){let n=yp(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function Cm(e,t){let n=yp(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function wm(e,t){e.uniform1iv(this.addr,t)}function Tm(e,t){e.uniform2iv(this.addr,t)}function Em(e,t){e.uniform3iv(this.addr,t)}function eh(e,t){e.uniform4iv(this.addr,t)}function th(e,t){e.uniform1uiv(this.addr,t)}function nh(e,t){e.uniform2uiv(this.addr,t)}function rh(e,t){e.uniform3uiv(this.addr,t)}function ih(e,t){e.uniform4uiv(this.addr,t)}function ah(e,t,n){let r=this.cache,i=t.length,a=Sp(n,i),o;bp(r,a)||(e.uniform1iv(this.addr,a),xp(r,a)),o=this.type===e.SAMPLER_2D_SHADOW?dm(lp):cp;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function oh(e,t,n){let r=this.cache,i=t.length,a=Sp(n,i);bp(r,a)||(e.uniform1iv(this.addr,a),xp(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||fp,a[e])}function sh(e,t,n){let r=this.cache,i=t.length,a=Sp(n,i),o;bp(r,a)||(e.uniform1iv(this.addr,a),xp(r,a)),o=this.type===e.SAMPLER_CUBE_SHADOW?dm(up):pp;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function ch(e,t,n){let r=this.cache,i=t.length,a=Sp(n,i);bp(r,a)||(e.uniform1iv(this.addr,a),xp(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||dp,a[e])}function lh(e){switch(e){case 5126:return _m;case 35664:return vm;case 35665:return ym;case 35666:return bm;case 35674:return xm;case 35675:return Sm;case 35676:return Cm;case 5124:case 35670:return wm;case 35667:case 35671:return Tm;case 35668:case 35672:return Em;case 35669:case 35673:return eh;case 5125:return th;case 36294:return nh;case 36295:return rh;case 36296:return ih;case 35678:case 36198:case 36298:case 36306:case 35682:return ah;case 35679:case 36299:case 36307:return oh;case 35680:case 36300:case 36308:case 36293:return sh;case 36289:case 36303:case 36311:case 36292:return ch}}var uh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=gm(t.type)}},dh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=lh(t.type)}},fh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},ph=/(\w+)(\])?(\[|\.)?/g;function mh(e,t){e.seq.push(t),e.map[t.id]=t}function hh(e,t,n){let r=e.name,i=r.length;for(ph.lastIndex=0;;){let a=ph.exec(r),o=ph.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){mh(n,l===void 0?new uh(s,e,t):new dh(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new fh(s),mh(n,e)),n=e}}}var gh=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);hh(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function _h(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var vh=37297,yh=0;function bh(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}var xh=new Y;function Sh(e){X._getMatrix(xh,X.workingColorSpace,e);let t=`mat3( ${xh.elements.map(e=>e.toFixed(4))} )`;switch(X.getTransfer(e)){case yt:return[t,`LinearTransferOETF`];case bt:return[t,`sRGBTransferOETF`];default:return W(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function Ch(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+bh(e.getShaderSource(t),r)}return i}var wh={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`},Th=new J;function Eh(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function eg(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function tg(e){return e!==``}function ng(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function rg(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var ig=/^[ \t]*#include +<([\w\d./]+)>/gm;function ag(e){return e.replace(ig,og)}function og(e,t){let n=yd[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return ag(n)}var sg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function cg(e){return e.replace(sg,lg)}function lg(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function ug(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision===`highp`?t+=`
#define HIGH_PRECISION`:e.precision===`mediump`?t+=`
#define MEDIUM_PRECISION`:e.precision===`lowp`&&(t+=`
#define LOW_PRECISION`),t}var dg={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`},fg={302:`ENVMAP_MODE_REFRACTION`},pg={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function mg(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=function(e){return dg[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=n.envMap===!1?`ENVMAP_MODE_REFLECTION`:fg[n.envMapMode]||`ENVMAP_MODE_REFLECTION`,d=n.envMap===!1?`ENVMAP_BLENDING_NONE`:pg[n.combine]||`ENVMAP_BLENDING_NONE`,f=[n.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,n.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(tg).join(`
`),p=Eh(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?((h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(tg).join(`
`)).length>0&&(h+=`
`),(g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(tg).join(`
`)).length>0&&(g+=`
`)):(h=[ug(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(tg).join(`
`),g=[ug(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:yd.tonemapping_pars_fragment,n.toneMapping===0?``:function(e,t){let n=wh[t];return n===void 0?(W(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 toneMapping( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 toneMapping( vec3 color ) { return `+n+`ToneMapping( color ); }`}(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,yd.colorspace_pars_fragment,function(e,t){let n=Sh(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}(`linearToOutputTexel`,n.outputColorSpace),(X.getLuminanceCoefficients(Th),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${Th.x.toFixed(4)}, ${Th.y.toFixed(4)}, ${Th.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(tg).join(`
`)),o=ag(o),o=ng(o,n),o=rg(o,n),s=ag(s),s=ng(s,n),s=rg(s,n),o=cg(o),s=cg(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=_h(i,i.VERTEX_SHADER,v),x=_h(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=Ch(i,b,`vertex`),n=Ch(i,x,`fragment`);G(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):W(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new gh(i,m),w=eg(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,vh)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=yh++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var hg=0,gg=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new _g(e),t.set(e,n)),n}},_g=class{constructor(e){this.id=hg++,this.code=e,this.usedTimes=0}};function vg(e,t,n,r,i,a){let o=new Tr,s=new gg,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}function m(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapPMREM),e.push(t.envMapMaxLod),e.push(t.envMapSize),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.diffuseRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.numSunLights),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numSunLightShadows),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbeGrids),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function h(e,t){o.disableAll(),t.instancing&&o.enable(0),t.instancingColor&&o.enable(1),t.instancingMorph&&o.enable(2),t.matcap&&o.enable(3),t.envMap&&o.enable(4),t.normalMapObjectSpace&&o.enable(5),t.normalMapTangentSpace&&o.enable(6),t.clearcoat&&o.enable(7),t.iridescence&&o.enable(8),t.alphaTest&&o.enable(9),t.vertexColors&&o.enable(10),t.vertexAlphas&&o.enable(11),t.vertexUv1s&&o.enable(12),t.vertexUv2s&&o.enable(13),t.vertexUv3s&&o.enable(14),t.vertexTangents&&o.enable(15),t.anisotropy&&o.enable(16),t.alphaHash&&o.enable(17),t.batching&&o.enable(18),t.dispersion&&o.enable(19),t.retroreflection&&o.enable(24),t.diffuseRoughness&&o.enable(25),t.batchingColor&&o.enable(20),t.gradientMap&&o.enable(21),t.packedNormalMap&&o.enable(22),t.vertexNormals&&o.enable(23),e.push(o.mask),o.disableAll(),t.fog&&o.enable(0),t.useFog&&o.enable(1),t.flatShading&&o.enable(2),t.logarithmicDepthBuffer&&o.enable(3),t.reversedDepthBuffer&&o.enable(4),t.skinning&&o.enable(5),t.morphTargets&&o.enable(6),t.morphNormals&&o.enable(7),t.morphColors&&o.enable(8),t.premultipliedAlpha&&o.enable(9),t.shadowMapEnabled&&o.enable(10),t.doubleSided&&o.enable(11),t.flipSided&&o.enable(12),t.useDepthPacking&&o.enable(13),t.dithering&&o.enable(14),t.transmission&&o.enable(15),t.sheen&&o.enable(16),t.opaque&&o.enable(17),t.pointsUvs&&o.enable(18),t.decodeVideoTexture&&o.enable(19),t.decodeVideoTextureEmissive&&o.enable(20),t.alphaToCoverage&&o.enable(21),t.numLightProbeGrids>0&&o.enable(22),t.hasPositionAttribute&&o.enable(23),e.push(o.mask)}return{getParameters:function(i,o,l,u,m,h){var g;let _=u.fog,v=m.geometry,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,b=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,x=t.get(i.envMap||y,b),S=f[i.type],C=r.precision;i.precision!==null&&(C=r.getMaxPrecision(i.precision))!==i.precision&&W(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,C,`instead.`);let w=v.morphAttributes.position||v.morphAttributes.normal||v.morphAttributes.color,T=w===void 0?0:w.length,E=0,D,O,k,A;if(v.morphAttributes.position!==void 0&&(E=1),v.morphAttributes.normal!==void 0&&(E=2),v.morphAttributes.color!==void 0&&(E=3),S){let e=af[S];D=e.vertexShader,O=e.fragmentShader}else{D=i.vertexShader,O=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),k=e.id,A=t.id}let j=e.getRenderTarget(),M=e.state.buffers.depth.getReversed(),N=m.isInstancedMesh===!0,ee=m.isBatchedMesh===!0,P=!!i.map,te=!!i.matcap,ne=!!x,re=ne&&x.isPMREMTexture===!0,ie=!!i.aoMap,ae=!!i.lightMap,oe=!!i.bumpMap&&i.wireframe===!1,se=!!i.normalMap,ce=!!i.displacementMap,le=!!i.emissiveMap,ue=!!i.metalnessMap,de=!!i.roughnessMap,fe=i.anisotropy>0,pe=i.clearcoat>0,me=i.diffuseRoughness>0,he=i.dispersion>0,F=i.retroreflectivity>0,ge=i.iridescence>0,_e=i.sheen>0,I=i.transmission>0,ve=fe&&!!i.anisotropyMap,ye=pe&&!!i.clearcoatMap,be=pe&&!!i.clearcoatNormalMap,xe=pe&&!!i.clearcoatRoughnessMap,Se=me&&!!i.diffuseRoughnessMap,Ce=ge&&!!i.iridescenceMap,we=ge&&!!i.iridescenceThicknessMap,Te=_e&&!!i.sheenColorMap,Ee=_e&&!!i.sheenRoughnessMap,et=!!i.specularMap,tt=!!i.specularColorMap,nt=!!i.specularIntensityMap,rt=I&&!!i.transmissionMap,it=I&&!!i.thicknessMap,at=!!i.gradientMap,L=!!i.alphaMap,ot=i.alphaTest>0,st=!!i.alphaHash,ct=!!i.extensions,R=0;i.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(R=e.toneMapping);let lt=re?x.isCompressedCubeTexture?x.image[0].mipmaps:x.mipmaps:null,z={shaderID:S,shaderType:i.type,shaderName:i.name,vertexShader:D,fragmentShader:O,defines:i.defines,customVertexShaderID:k,customFragmentShaderID:A,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:C,batching:ee,batchingColor:ee&&m._colorsTexture!==null,instancing:N,instancingColor:N&&m.instanceColor!==null,instancingMorph:N&&m.morphTexture!==null,outputColorSpace:j===null?e.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:X.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:P,matcap:te,envMap:ne,envMapMode:ne&&x.mapping,envMapPMREM:re,envMapMaxLod:re?lt.length-1:null,envMapSize:re?lt[0].width:null,aoMap:ie,lightMap:ae,bumpMap:oe,normalMap:se,displacementMap:ce,emissiveMap:le,normalMapObjectSpace:se&&i.normalMapType===1,normalMapTangentSpace:se&&i.normalMapType===0,packedNormalMap:se&&i.normalMapType===0&&((g=i.normalMap.format)===1030||g===37490||g===36285),metalnessMap:ue,roughnessMap:de,anisotropy:fe,anisotropyMap:ve,clearcoat:pe,clearcoatMap:ye,clearcoatNormalMap:be,clearcoatRoughnessMap:xe,diffuseRoughness:me,diffuseRoughnessMap:Se,dispersion:he,retroreflection:F,iridescence:ge,iridescenceMap:Ce,iridescenceThicknessMap:we,sheen:_e,sheenColorMap:Te,sheenRoughnessMap:Ee,specularMap:et,specularColorMap:tt,specularIntensityMap:nt,transmission:I,transmissionMap:rt,thicknessMap:it,gradientMap:at,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:L,alphaTest:ot,alphaHash:st,combine:i.combine,mapUv:P&&p(i.map.channel),aoMapUv:ie&&p(i.aoMap.channel),lightMapUv:ae&&p(i.lightMap.channel),bumpMapUv:oe&&p(i.bumpMap.channel),normalMapUv:se&&p(i.normalMap.channel),displacementMapUv:ce&&p(i.displacementMap.channel),emissiveMapUv:le&&p(i.emissiveMap.channel),metalnessMapUv:ue&&p(i.metalnessMap.channel),roughnessMapUv:de&&p(i.roughnessMap.channel),anisotropyMapUv:ve&&p(i.anisotropyMap.channel),clearcoatMapUv:ye&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:be&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:xe&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Se&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:Ce&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:we&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:Te&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:Ee&&p(i.sheenRoughnessMap.channel),specularMapUv:et&&p(i.specularMap.channel),specularColorMapUv:tt&&p(i.specularColorMap.channel),specularIntensityMapUv:nt&&p(i.specularIntensityMap.channel),transmissionMapUv:rt&&p(i.transmissionMap.channel),thicknessMapUv:it&&p(i.thicknessMap.channel),alphaMapUv:L&&p(i.alphaMap.channel),vertexTangents:!!v.attributes.tangent&&(se||fe),vertexNormals:!!v.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!v.attributes.color&&v.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!v.attributes.uv&&(P||L),fog:!!_,useFog:i.fog===!0,fogExp2:!!_&&_.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||v.attributes.normal===void 0&&se===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:M,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:v.attributes.position!==void 0,morphTargets:v.morphAttributes.position!==void 0,morphNormals:v.morphAttributes.normal!==void 0,morphColors:v.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:E,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:R,decodeVideoTexture:P&&i.map.isVideoTexture===!0&&X.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:le&&i.emissiveMap.isVideoTexture===!0&&X.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:ct&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(ct&&i.extensions.multiDraw===!0||ee)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return z.vertexUv1s=c.has(1),z.vertexUv2s=c.has(2),z.vertexUv3s=c.has(3),c.clear(),z},getProgramCacheKey:function(e){let t=[];if(e.shaderID?t.push(e.shaderID):(t.push(e.customVertexShaderID),t.push(e.customFragmentShaderID)),e.defines!==void 0)for(let n in e.defines)t.push(n),t.push(e.defines[n]);return e.isRawShaderMaterial===!1&&(m(t,e),h(t,e)),t.push(e.customProgramCacheKey),t.join()},getUniforms:function(e){let t=f[e.type],n;if(t){let e=af[t];n=wc.clone(e.uniforms)}else n=e.uniforms;return n},acquireProgram:function(t,n){let r=u.get(n);return r===void 0?(r=new mg(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r},releaseProgram:function(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}},releaseShaderCache:function(e){s.remove(e)},programs:l,dispose:function(){s.dispose()}}}function yg(){let e=new WeakMap;return{has:function(t){return e.has(t)},get:function(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n},remove:function(t){e.delete(t)},update:function(t,n,r){e.get(t)[n]=r},dispose:function(){e=new WeakMap}}}function bg(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function xg(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function Sg(){let e=[],t=0,n=[],r=[],i=[];function a(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function o(n,r,i,o,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:a(n),groupOrder:o,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=a(n),l.groupOrder=o,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}return{opaque:n,transmissive:r,transparent:i,init:function(){t=0,n.length=0,r.length=0,i.length=0},push:function(e,t,a,s,c,l,u){u.reversedDepth===!0&&(c=-c);let d=o(e,t,a,s,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)},unshift:function(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)},finish:function(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}},sort:function(e,t){n.length>1&&n.sort(e||bg),r.length>1&&r.sort(t||xg),i.length>1&&i.sort(t||xg)}}}function Cg(){let e=new WeakMap;return{get:function(t,n){let r=e.get(t),i;return r===void 0?(i=new Sg,e.set(t,[i])):n>=r.length?(i=new Sg,r.push(i)):i=r[n],i},dispose:function(){e=new WeakMap}}}function wg(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new J,color:new wi};break;case`SpotLight`:n={position:new J,direction:new J,color:new wi,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new J,color:new wi,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new J,skyColor:new wi,groundColor:new wi};break;case`RectAreaLight`:n={color:new wi,position:new J,halfWidth:new J,halfHeight:new J}}return e[t.id]=n,n}}}function Tg(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new q};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new q,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}var Eg=0;function e_(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function t_(e){let t=new wg,n=Tg(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new J,a=new mr,o=new mr;return{setup:function(i){let a=0,o=0,s=0,c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0;i.sort(e_);for(let e=0,x=i.length;e<x;e++){let x=i[e],S=x.color,C=x.intensity,w=x.distance,T=null;if(x.shadow&&x.shadow.map&&(T=x.shadow.map.texture.format===1030?x.shadow.map.texture:x.shadow.map.depthTexture||x.shadow.map.texture),x.isAmbientLight)a+=S.r*C,o+=S.g*C,s+=S.b*C;else if(x.isSunLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=T;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(x.isDirectionalLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=T,r.directionalShadowMatrix[d]=x.shadow.matrix,g++}r.directional[d]=e,d++}else if(x.isSpotLight){let e=t.get(x);e.position.setFromMatrixPosition(x.matrixWorld),e.color.copy(S).multiplyScalar(C),e.distance=w,e.coneCos=Math.cos(x.angle),e.penumbraCos=Math.cos(x.angle*(1-x.penumbra)),e.decay=x.decay,r.spot[p]=e;let i=x.shadow;if(x.map&&(r.spotLightMap[y]=x.map,y++,i.updateMatrices(x),x.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,x.castShadow){let e=n.get(x);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=T,v++}p++}else if(x.isRectAreaLight){let e=t.get(x);e.color.copy(S).multiplyScalar(C),e.halfWidth.set(x.width*.5,0,0),e.halfHeight.set(0,x.height*.5,0),r.rectArea[m]=e,m++}else if(x.isPointLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),e.distance=x.distance,e.decay=x.decay,x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=T,r.pointShadowMatrix[f]=x.shadow.matrix,_++}r.point[f]=e,f++}else if(x.isHemisphereLight){let e=t.get(x);e.skyColor.copy(x.color).multiplyScalar(C),e.groundColor.copy(x.groundColor).multiplyScalar(C),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=Z.LTC_FLOAT_1,r.rectAreaLTC2=Z.LTC_FLOAT_2):(r.rectAreaLTC1=Z.LTC_HALF_1,r.rectAreaLTC2=Z.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let x=r.hash;(x.sunLength!==c||x.directionalLength!==d||x.pointLength!==f||x.spotLength!==p||x.rectAreaLength!==m||x.hemiLength!==h||x.numSunShadows!==l||x.numDirectionalShadows!==g||x.numPointShadows!==_||x.numSpotShadows!==v||x.numSpotMaps!==y)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,x.sunLength=c,x.directionalLength=d,x.pointLength=f,x.spotLength=p,x.rectAreaLength=m,x.hemiLength=h,x.numSunShadows=l,x.numDirectionalShadows=g,x.numPointShadows=_,x.numSpotShadows=v,x.numSpotMaps=y,r.version=Eg++)},setupView:function(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}},state:r}}function n_(e){let t=new t_(e),n=[],r=[],i=[],a={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:function(e){a.camera=e,n.length=0,r.length=0,i.length=0},state:a,setupLights:function(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)},setupLightsView:function(e){t.setupView(n,e)},pushLight:function(e){e.isLightProbeGrid?i.push(e):n.push(e)},pushShadow:function(e){r.push(e)}}}function r_(e){let t=new WeakMap;return{get:function(n,r=0){let i=t.get(n),a;return i===void 0?(a=new n_(e),t.set(n,[a])):r>=i.length?(a=new n_(e),i.push(a)):a=i[r],a},dispose:function(){t=new WeakMap}}}var i_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,a_=`uniform sampler2D shadow_pass;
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
}`,o_=[new J(1,0,0),new J(-1,0,0),new J(0,1,0),new J(0,-1,0),new J(0,0,1),new J(0,0,-1)],s_=[new J(0,-1,0),new J(0,-1,0),new J(0,0,1),new J(0,0,-1),new J(0,-1,0),new J(0,-1,0)],c_=new mr,l_=new J,u_=new J;function d_(e,t,n){let r=new sc,i=new q,a=new q,o=new lr,s=new rl,c=new il,l={},u=n.maxTextureSize,d={0:1,1:0,2:2},f=new el({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new q},radius:{value:4}},vertexShader:i_,fragmentShader:a_}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let h=new wo;h.setAttribute(`position`,new oo(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new ec(h,f),v=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let y=this.type;this.render=function(t,n,s){if(v.enabled===!1||v.autoUpdate===!1&&v.needsUpdate===!1||t.length===0)return;this.type===2&&(W(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let c=e.getRenderTarget(),l=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),f=e.state;f.setBlending(0),f.buffers.depth.getReversed()===!0?f.buffers.color.setClear(0,0,0,0):f.buffers.color.setClear(1,1,1,1),f.buffers.depth.setTest(!0),f.setScissorTest(!1);let p=y!==this.type;p&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let c=0,l=t.length;c<l;c++){let l=t[c],d=l.shadow;if(d===void 0){W(`WebGLShadowMap:`,l,`has no shadow.`);continue}if(d.autoUpdate===!1&&d.needsUpdate===!1)continue;i.copy(d.mapSize);let h=d.getFrameExtents();i.multiply(h),a.copy(d.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(a.x=Math.floor(u/h.x),i.x=a.x*h.x,d.mapSize.x=a.x),i.y>u&&(a.y=Math.floor(u/h.y),i.y=a.y*h.y,d.mapSize.y=a.y));let g=e.state.buffers.depth.getReversed();if(d.camera._reversedDepth=g,d.map===null||p===!0){if(d.map!==null&&(d.map.depthTexture!==null&&(d.map.depthTexture.dispose(),d.map.depthTexture=null),d.map.dispose()),this.type===3){if(l.isPointLight){W(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}d.map=new dr(i.x,i.y,{format:ae,type:D,minFilter:_,magFilter:_,generateMipmaps:!1}),d.map.texture.name=l.name+`.shadowMap`,d.map.depthTexture=new fc(i.x,i.y,E),d.map.depthTexture.name=l.name+`.shadowMapDepth`,d.map.depthTexture.format=te,d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=m,d.map.depthTexture.magFilter=m}else l.isPointLight?(d.map=new bd(i.x),d.map.depthTexture=new pc(i.x,T)):(d.map=new dr(i.x,i.y),d.map.depthTexture=new fc(i.x,i.y,T)),d.map.depthTexture.name=l.name+`.shadowMap`,d.map.depthTexture.format=te,this.type===1?(d.map.depthTexture.compareFunction=g?518:515,d.map.depthTexture.minFilter=_,d.map.depthTexture.magFilter=_):(d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=m,d.map.depthTexture.magFilter=m);d.camera.updateProjectionMatrix()}d.map.isWebGLCubeRenderTarget!==!0&&(d.map.width!==i.x||d.map.height!==i.y)&&d.map.setSize(i.x,i.y);let v=d.map.isWebGLCubeRenderTarget?6:d.getViewportCount();l.isPointLight!==!0&&d.updateMatrices(l,s);let y=d.camera.layers.mask&0xfffffffe?d.camera.layers:s.layers;for(let t=0;t<v;t++){let i=d.getCamera(t);if(l.isPointLight){let e=d.camera,n=d.matrix,r=l.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),l_.setFromMatrixPosition(l.matrixWorld),e.position.copy(l_),u_.copy(e.position),u_.add(o_[t]),e.up.copy(s_[t]),e.lookAt(u_),e.updateMatrixWorld(),n.makeTranslation(-l_.x,-l_.y,-l_.z),c_.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),d._frustum.setFromProjectionMatrix(c_,e.coordinateSystem,e.reversedDepth)}if(d.map.isWebGLCubeRenderTarget)e.setRenderTarget(d.map,t),e.clear();else{t===0&&(e.setRenderTarget(d.map),e.clear());let n=d.getViewport(t);o.set(a.x*n.x,a.y*n.y,a.x*n.z,a.y*n.w),f.viewport(o)}r=d.getFrustum(t),S(n,s,i,l,y,this.type)}d.isPointLightShadow!==!0&&this.type===3&&b(d,s),d.needsUpdate=!1}y=this.type,v.needsUpdate=!1,e.setRenderTarget(c,l,d)};function b(n,r){let a=t.update(g);f.defines.VSM_SAMPLES!==n.blurSamples&&(f.defines.VSM_SAMPLES=n.blurSamples,p.defines.VSM_SAMPLES=n.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),n.mapPass===null?n.mapPass=new dr(i.x,i.y,{format:ae,type:D}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),f.uniforms.shadow_pass.value=n.map.depthTexture,f.uniforms.resolution.value.set(n.map.width,n.map.height),f.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,f,g,null),p.uniforms.shadow_pass.value=n.mapPass.texture,p.uniforms.resolution.value.set(n.map.width,n.map.height),p.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,p,g,null)}function x(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?c:s,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=l[e];r===void 0&&(r={},l[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,C)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?d[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function S(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=x(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=x(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)S(l[e],i,a,o,s,c)}function C(e){e.target.removeEventListener(`dispose`,C);for(let t in l){let n=l[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function f_(e,t){let n=new function(){let t=!1,n=new lr,r=null,i=new lr(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}},r=new function(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?oe(e.DEPTH_TEST):se(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=on[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}},i=new function(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?oe(e.STENCIL_TEST):se(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}},a={},o=new WeakMap,s={},c={},l={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new wi(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,k=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),A=!1,j=0,M=e.getParameter(e.VERSION);M.indexOf(`WebGL`)===-1?M.indexOf(`OpenGL ES`)!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(M)[1]),A=j>=2):(j=parseFloat(/^WebGL (\d)/.exec(M)[1]),A=j>=1);let N=null,ee={},P=e.getParameter(e.SCISSOR_BOX),te=e.getParameter(e.VIEWPORT),ne=new lr().fromArray(P),re=new lr().fromArray(te);function ie(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let ae={};ae[e.TEXTURE_2D]=ie(e.TEXTURE_2D,e.TEXTURE_2D,1),ae[e.TEXTURE_CUBE_MAP]=ie(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),ae[e.TEXTURE_2D_ARRAY]=ie(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),ae[e.TEXTURE_3D]=ie(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),r.setClear(1),i.setClear(0),oe(e.DEPTH_TEST),r.setFunc(3),de(!1),fe(1),oe(e.CULL_FACE),ue(0);function oe(t){s[t]!==!0&&(e.enable(t),s[t]=!0)}function se(t){s[t]!==!1&&(e.disable(t),s[t]=!1)}let ce={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};ce[103]=e.MIN,ce[104]=e.MAX;let le={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function ue(t,n,r,i,a,o,s,c,l,u){if(t===0)p===!0&&(se(e.BLEND),p=!1);else if(p===!1&&(oe(e.BLEND),p=!0),t!==5){if(t!==m||u!==C){if((h!==100||v!==100)&&(e.blendEquation(e.FUNC_ADD),h=100,v=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:G(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:G(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:G(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:G(`WebGLState: Invalid blending: `,t)}g=null,_=null,y=null,b=null,x.set(0,0,0),S=0,m=t,C=u}}else a||=n,o||=r,s||=i,(n!==h||a!==v)&&(e.blendEquationSeparate(ce[n],ce[a]),h=n,v=a),(r!==g||i!==_||o!==y||s!==b)&&(e.blendFuncSeparate(le[r],le[i],le[o],le[s]),g=r,_=i,y=o,b=s),(c.equals(x)===!1||l!==S)&&(e.blendColor(c.r,c.g,c.b,l),x.copy(c),S=l),m=t,C=!1}function de(t){w!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),w=t)}function fe(t){t===0?se(e.CULL_FACE):(oe(e.CULL_FACE),t!==T&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),T=t}function pe(t,n,i){t?(oe(e.POLYGON_OFFSET_FILL),(D!==n||O!==i)&&(D=n,O=i,r.getReversed()&&(n=-n,i=-i),e.polygonOffset(n,i))):se(e.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:r,stencil:i},enable:oe,disable:se,bindFramebuffer:function(t,n){return t===e.FRAMEBUFFER?l[e.DRAW_FRAMEBUFFER]===n&&l[e.READ_FRAMEBUFFER]===n?!1:(e.bindFramebuffer(e.FRAMEBUFFER,n),l[e.DRAW_FRAMEBUFFER]=n,l[e.READ_FRAMEBUFFER]=n,!0):l[t]!==n&&(e.bindFramebuffer(t,n),l[t]=n,!0)},getBoundFramebuffer:function(t){return t===e.FRAMEBUFFER&&(t=e.DRAW_FRAMEBUFFER),l[t]||null},drawBuffers:function(t,n){let r=d,i=!1;if(t){(r=u.get(n))===void 0&&(r=[],u.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)},useProgram:function(t){return f!==t&&(e.useProgram(t),f=t,!0)},setBlending:ue,setMaterial:function(t,a){t.side===2?se(e.CULL_FACE):oe(e.CULL_FACE);let o=t.side===1;a&&(o=!o),de(o),t.blending===1&&t.transparent===!1?ue(0):ue(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),r.setFunc(t.depthFunc),r.setTest(t.depthTest),r.setMask(t.depthWrite),n.setMask(t.colorWrite);let s=t.stencilWrite;i.setTest(s),s&&(i.setMask(t.stencilWriteMask),i.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),i.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),pe(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?oe(e.SAMPLE_ALPHA_TO_COVERAGE):se(e.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:de,setCullFace:fe,setLineWidth:function(t){t!==E&&(A&&e.lineWidth(t),E=t)},setPolygonOffset:pe,setScissorTest:function(t){t?oe(e.SCISSOR_TEST):se(e.SCISSOR_TEST)},activeTexture:function(t){t===void 0&&(t=e.TEXTURE0+k-1),N!==t&&(e.activeTexture(t),N=t)},bindTexture:function(t,n,r){r===void 0&&(r=N===null?e.TEXTURE0+k-1:N);let i=ee[r];i===void 0&&(i={type:void 0,texture:void 0},ee[r]=i),(i.type!==t||i.texture!==n)&&(N!==r&&(e.activeTexture(r),N=r),e.bindTexture(t,n||ae[t]),i.type=t,i.texture=n)},unbindTexture:function(){let t=ee[N];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)},compressedTexImage2D:function(){try{e.compressedTexImage2D(...arguments)}catch(e){G(`WebGLState:`,e)}},compressedTexImage3D:function(){try{e.compressedTexImage3D(...arguments)}catch(e){G(`WebGLState:`,e)}},texImage2D:function(){try{e.texImage2D(...arguments)}catch(e){G(`WebGLState:`,e)}},texImage3D:function(){try{e.texImage3D(...arguments)}catch(e){G(`WebGLState:`,e)}},pixelStorei:function(t,n){c[t]!==n&&(e.pixelStorei(t,n),c[t]=n)},getParameter:function(t){return c[t]===void 0?e.getParameter(t):c[t]},updateUBOMapping:function(t,n){let r=o.get(n);r===void 0&&(r=new WeakMap,o.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))},uniformBlockBinding:function(t,n,r){let i=o.get(n).get(t);a[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),a[i]=r)},texStorage2D:function(){try{e.texStorage2D(...arguments)}catch(e){G(`WebGLState:`,e)}},texStorage3D:function(){try{e.texStorage3D(...arguments)}catch(e){G(`WebGLState:`,e)}},texSubImage2D:function(){try{e.texSubImage2D(...arguments)}catch(e){G(`WebGLState:`,e)}},texSubImage3D:function(){try{e.texSubImage3D(...arguments)}catch(e){G(`WebGLState:`,e)}},compressedTexSubImage2D:function(){try{e.compressedTexSubImage2D(...arguments)}catch(e){G(`WebGLState:`,e)}},compressedTexSubImage3D:function(){try{e.compressedTexSubImage3D(...arguments)}catch(e){G(`WebGLState:`,e)}},scissor:function(t){ne.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),ne.copy(t))},viewport:function(t){re.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),re.copy(t))},reset:function(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),s={},c={},N=null,ee={},l={},a={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new wi(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,ne.set(0,0,e.canvas.width,e.canvas.height),re.set(0,0,e.canvas.width,e.canvas.height),n.reset(),r.reset(),i.reset()}}}function p_(e,t,n,r,i,a,o){let s=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,c=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),l=new q,u=new WeakMap,b=new Set,x,S=new WeakMap,C=new Set,w=new FinalizationRegistry(e=>C.delete(e)),T=!1;try{T=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function E(e,t){return T?new OffscreenCanvas(e,t):Et(`canvas`)}function D(e,t,n){let r=1,i=tt(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);x===void 0&&(x=E(n,a));let o=t?E(n,a):x;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),W(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&W(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function O(e){return e.type===1015&&(t.has(`OES_texture_float_linear`)===!1||t.has(`EXT_color_buffer_float`)===!1)?!1:e.generateMipmaps}function k(t){e.generateMipmap(t)}function A(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function j(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];W(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&((c=t.get(`EXT_texture_norm16`))||W(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?yt:X.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function M(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,W(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function N(e,t){return O(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function ee(e){let t=new WeakRef(e);r.get(e).__ref=t,C.add(t),w.register(e,t,t)}function P(e){let t=r.get(e).__ref;t!==void 0&&(C.delete(t),w.unregister(t))}function te(e){ie(e.target)}function re(e){ae(e.target)}function ie(e){e.removeEventListener(`dispose`,te),P(e),oe(e),e.isVideoTexture&&u.delete(e),e.isHTMLTexture&&b.delete(e)}function ae(e){e.removeEventListener(`dispose`,re),P(e),ce(e)}function oe(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=S.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&se(e),Object.keys(i).length===0&&S.delete(n)}r.remove(e)}function se(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=S.get(i);delete a[n.__cacheKey],o.memory.textures--}function ce(t){let n=r.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let i=t.depthTexture;if(i&&i.renderTarget===t&&ie(i),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=r.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),o.memory.textures--),r.remove(a[t])}r.remove(t)}let le=0;function ue(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function de(t,i){let a=r.get(t);if(t.isVideoTexture&&function(e){let t=o.render.frame;u.get(e)!==t&&(u.set(e,t),e.update())}(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)W(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)W(`WebGLRenderer: Texture marked for update but image is incomplete`);else{ve(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function fe(t,i){let a=r.get(t);t.version>0&&a.__version!==t.version?ye(a,t,i):n.bindTexture(e.TEXTURE_CUBE_MAP,a.__webglTexture,e.TEXTURE0+i)}let pe={[d]:e.REPEAT,[f]:e.CLAMP_TO_EDGE,[p]:e.MIRRORED_REPEAT},me={[m]:e.NEAREST,[h]:e.NEAREST_MIPMAP_NEAREST,[g]:e.NEAREST_MIPMAP_LINEAR,[_]:e.LINEAR,[v]:e.LINEAR_MIPMAP_NEAREST,[y]:e.LINEAR_MIPMAP_LINEAR},he={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function F(n,a){let o=a.magFilter,s=a.minFilter;if(a.type===1015&&a.format!==1026&&a.format!==1027&&t.has(`OES_texture_float_linear`)===!1&&((o!==1003||s!==1003&&s!==1004)&&rn(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering.`),o=m,s=s!==1003&&s!==1006&&a.mipmaps.length>0?h:m),e.texParameteri(n,e.TEXTURE_WRAP_S,pe[a.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,pe[a.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,pe[a.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,me[o]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,me[s]),a.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,he[a.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(a.magFilter===1003||a.minFilter!==1005&&a.minFilter!==1008||a.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(a.anisotropy>1||r.get(a).__currentAnisotropy){let o=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,o.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(a.anisotropy,i.getMaxAnisotropy())),r.get(a).__currentAnisotropy=a.anisotropy}}}function ge(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,te),ee(n));let i=n.source,a=S.get(i);a===void 0&&(a={},S.set(i,a));let s=ue(n);if(s!==t.__cacheKey){a[s]===void 0&&(a[s]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,r=!0),a[s].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&se(n)),t.__cacheKey=s,t.__webglTexture=a[s].texture}return r}function _e(e,t,n){return Math.floor(Math.floor(e/n)/t)}function I(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=_e(n.start,r.width,4),c=_e(t.start,r.width,4);n.start<=i+1&&a===c&&_e(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width),f=l;n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,f,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}function ve(t,o,s){let c=e.TEXTURE_2D;(o.isDataArrayTexture||o.isCompressedArrayTexture)&&(c=e.TEXTURE_2D_ARRAY),o.isData3DTexture&&(c=e.TEXTURE_3D);let l=ge(t,o),u=o.source;n.bindTexture(c,t.__webglTexture,e.TEXTURE0+s);let d=r.get(u);if(u.version!==d.__version||l===!0){if(n.activeTexture(e.TEXTURE0+s),!(typeof ImageBitmap<`u`&&o.image instanceof ImageBitmap)){let t=X.getPrimaries(X.workingColorSpace),r=o.colorSpace===``?null:X.getPrimaries(o.colorSpace),i=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,i)}n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment);let r=D(o.image,!1,i.maxTextureSize);r=et(o,r);let f=a.convert(o.format,o.colorSpace),p=a.convert(o.type),m=j(o.internalFormat,f,p,o.normalized,o.colorSpace,o.isVideoTexture);F(c,o);let h,g=o.mipmaps,_=o.isVideoTexture!==!0,v=d.__version===void 0||l===!0,y=u.dataReady,x=N(o,r);if(o.isDepthTexture)m=M(o.format===ne,o.type),v&&(_?n.texStorage2D(e.TEXTURE_2D,1,m,r.width,r.height):n.texImage2D(e.TEXTURE_2D,0,m,r.width,r.height,0,f,p,null));else if(o.isDataTexture){if(g.length>0){_&&v&&n.texStorage2D(e.TEXTURE_2D,x,m,g[0].width,g[0].height);for(let t=0,r=g.length;t<r;t++)h=g[t],_?y&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,f,p,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,f,p,h.data);o.generateMipmaps=!1}else _?(v&&n.texStorage2D(e.TEXTURE_2D,x,m,r.width,r.height),y&&I(o,r,f,p)):n.texImage2D(e.TEXTURE_2D,0,m,r.width,r.height,0,f,p,r.data)}else if(o.isCompressedTexture){if(o.isCompressedArrayTexture){_&&v&&n.texStorage3D(e.TEXTURE_2D_ARRAY,x,m,g[0].width,g[0].height,r.depth);for(let t=0,i=g.length;t<i;t++)if(h=g[t],o.format!==1023){if(f!==null){if(_){if(y){if(o.layerUpdates.size>0){let r=hd(h.width,h.height,o.format,o.type);for(let i of o.layerUpdates){let a=h.data.subarray(i*r/h.data.BYTES_PER_ELEMENT,(i+1)*r/h.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,i,h.width,h.height,1,f,a)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,h.width,h.height,r.depth,f,h.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,t,m,h.width,h.height,r.depth,0,h.data,0,0)}else W(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else _?y&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,h.width,h.height,r.depth,f,p,h.data):n.texImage3D(e.TEXTURE_2D_ARRAY,t,m,h.width,h.height,r.depth,0,f,p,h.data);o.layerUpdates.size>0&&o.clearLayerUpdates()}else{_&&v&&n.texStorage2D(e.TEXTURE_2D,x,m,g[0].width,g[0].height);for(let t=0,r=g.length;t<r;t++)h=g[t],o.format===1023?_?y&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,f,p,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,f,p,h.data):f===null?W(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):_?y&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,f,h.data):n.compressedTexImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,h.data)}}else if(o.isDataArrayTexture){if(_){if(v&&n.texStorage3D(e.TEXTURE_2D_ARRAY,x,m,r.width,r.height,r.depth),y){if(o.layerUpdates.size>0){let t=hd(r.width,r.height,o.format,o.type);for(let i of o.layerUpdates){let a=r.data.subarray(i*t/r.data.BYTES_PER_ELEMENT,(i+1)*t/r.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,i,r.width,r.height,1,f,p,a)}o.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,r.width,r.height,r.depth,f,p,r.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,m,r.width,r.height,r.depth,0,f,p,r.data)}else if(o.isData3DTexture)_?(v&&n.texStorage3D(e.TEXTURE_3D,x,m,r.width,r.height,r.depth),y&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,r.width,r.height,r.depth,f,p,r.data)):n.texImage3D(e.TEXTURE_3D,0,m,r.width,r.height,r.depth,0,f,p,r.data);else if(o.isFramebufferTexture){if(v){if(_)n.texStorage2D(e.TEXTURE_2D,x,m,r.width,r.height);else{let t=r.width,i=r.height;for(let r=0;r<x;r++)n.texImage2D(e.TEXTURE_2D,r,m,t,i,0,f,p,null),t>>=1,i>>=1}}}else if(o.isHTMLTexture){if(typeof e.texElementSubImage2D==`function`){let i=e.canvas,a;if(i.getAttribute(`content`)!==`drawable`&&i.setAttribute(`content`,`drawable`),r.hasAttribute(`drawable`)||r.setAttribute(`drawable`,``),r.parentNode!==i){i.appendChild(r),b.add(o),i.onpaint=e=>{let t=e.changedElements;for(let e of b)t.includes(e.image)&&(e.needsUpdate=!0)},i.requestPaint();return}try{a=i.getElementImageDefaultSize(r)}catch(e){if(e.name!==`InvalidStateError`)throw e;i.requestPaint();return}let s=Math.ceil(a.width),c=Math.ceil(a.height);if(s===0||c===0)return;(v||t.__width!==s||t.__height!==c)&&(n.texImage2D(e.TEXTURE_2D,0,e.RGBA8,s,c,0,e.RGBA,e.UNSIGNED_BYTE,null),t.__width=s,t.__height=c),e.texElementSubImage2D(e.TEXTURE_2D,0,0,0,r,{width:s,height:c}),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(g.length>0){if(_&&v){let t=tt(g[0]);n.texStorage2D(e.TEXTURE_2D,x,m,t.width,t.height)}for(let t=0,r=g.length;t<r;t++)h=g[t],_?y&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,f,p,h):n.texImage2D(e.TEXTURE_2D,t,m,f,p,h);o.generateMipmaps=!1}else if(_){if(v){let t=tt(r);n.texStorage2D(e.TEXTURE_2D,x,m,t.width,t.height)}y&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,f,p,r)}else n.texImage2D(e.TEXTURE_2D,0,m,f,p,r);O(o)&&o.mipmapsAutoUpdate===!0&&k(c),d.__version=u.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function ye(t,o,s){if(o.image.length!==6)return;let c=ge(t,o),l=o.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+s);let u=r.get(l);if(l.version!==u.__version||c===!0){n.activeTexture(e.TEXTURE0+s);let t=X.getPrimaries(X.workingColorSpace),r=o.colorSpace===``?null:X.getPrimaries(o.colorSpace),d=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,d);let f=o.isCompressedTexture||o.image[0].isCompressedTexture,p=o.image[0]&&o.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=D(o.image[e],!0,i.maxCubemapSize):m[e]=p?o.image[e].image:o.image[e],m[e]=et(o,m[e]);let h=m[0],g=a.convert(o.format,o.colorSpace),_=a.convert(o.type),v=j(o.internalFormat,g,_,o.normalized,o.colorSpace),y=o.isVideoTexture!==!0,b=u.__version===void 0||c===!0,x=l.dataReady,S=N(o,h),C;if(F(e.TEXTURE_CUBE_MAP,o),o.isDepthTexture){if(v=M(o.format===ne,o.type),b){if(y)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,v,h.width,h.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,h.width,h.height,0,g,_,null)}}else if(f){y&&b&&n.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,h.width,h.height);for(let t=0;t<6;t++){C=m[t].mipmaps;for(let r=0;r<C.length;r++){let i=C[r];o.format===1023?y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,i.width,i.height,0,g,_,i.data):g===null?W(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):y?x&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,i.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,i.width,i.height,0,i.data)}}}else{if(C=o.mipmaps,y&&b){C.length>0&&S++;let t=tt(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,t.width,t.height)}for(let t=0;t<6;t++)if(p){y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,g,_,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,m[t].width,m[t].height,0,g,_,m[t].data);for(let r=0;r<C.length;r++){let i=C[r].image[t].image;y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,i.width,i.height,0,g,_,i.data)}}else{y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,g,_,m[t]);for(let r=0;r<C.length;r++){let i=C[r];y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,g,_,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,g,_,i.image[t])}}}O(o)&&o.mipmapsAutoUpdate===!0&&k(e.TEXTURE_CUBE_MAP),u.__version=l.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function be(t,i,o,c,l,u){let d=a.convert(o.format,o.colorSpace),f=a.convert(o.type),p=j(o.internalFormat,d,f,o.normalized,o.colorSpace),m=r.get(i),h=r.get(o);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>u),r=Math.max(1,i.height>>u);l===e.TEXTURE_3D||l===e.TEXTURE_2D_ARRAY?n.texImage3D(l,u,p,t,r,i.depth,0,d,f,null):n.texImage2D(l,u,p,t,r,0,d,f,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),Ee(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,c,l,h.__webglTexture,0,Te(i)):(l===e.TEXTURE_2D||l>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&l<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,c,l,h.__webglTexture,u),n.bindFramebuffer(e.FRAMEBUFFER,null)}function xe(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=M(n.stencilBuffer,a),c=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;Ee(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Te(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,Te(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,c,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let o=t[i],c=a.convert(o.format,o.colorSpace),l=a.convert(o.type),u=j(o.internalFormat,c,l,o.normalized,o.colorSpace);Ee(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Te(n),u,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,Te(n),u,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,u,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function Se(t,i,a){let o=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let c=r.get(i.depthTexture);c.__renderTarget=i;let l=o?i.depthTexture.image[0]:i.depthTexture.image;c.__webglTexture&&l.width===i.width&&l.height===i.height||(l.width=i.width,l.height=i.height,i.depthTexture.needsUpdate=!0),o?fe(i.depthTexture,0):de(i.depthTexture,0);let u=c.__webglTexture,d=Te(i),f=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,p=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)Ee(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else if(i.depthTexture.format===1027)Ee(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function Ce(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)Se(i.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?Se(i.__webglFramebuffer[0],t,0):Se(i.__webglFramebuffer,t,0)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),xe(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),xe(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}n.bindFramebuffer(e.FRAMEBUFFER,null)}let we=[];function Te(e){return Math.min(i.maxSamples,e.samples)}function Ee(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function et(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(X.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&W(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):G(`WebGLTextures: Unsupported texture color space:`,n)),t}function tt(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(l.width=e.naturalWidth||e.width,l.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(l.width=e.displayWidth,l.height=e.displayHeight):(l.width=e.width,l.height=e.height),l}this.allocateTextureUnit=function(){let e=le;return e>=i.maxTextures&&W(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+i.maxTextures),le+=1,e},this.resetTextureUnits=function(){le=0},this.getTextureUnits=function(){return le},this.setTextureUnits=function(e){le=e},this.setTexture2D=de,this.setTexture2DArray=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?ve(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))},this.setTexture3D=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?ve(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)},this.setTextureCube=fe,this.rebindTextures=function(t,n,i){let a=r.get(t);n!==void 0&&be(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&Ce(t)},this.setupRenderTarget=function(t){let i=t.texture,s=r.get(t),c=r.get(i);t.addEventListener(`dispose`,re),ee(t);let l=t.textures,u=t.isWebGLCubeRenderTarget===!0,d=l.length>1;if(d||(c.__webglTexture===void 0&&(c.__webglTexture=e.createTexture()),c.__version=i.version,o.memory.textures++),u){s.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps.length>0){s.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)s.__webglFramebuffer[t][n]=e.createFramebuffer()}else s.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps.length>0){s.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)s.__webglFramebuffer[t]=e.createFramebuffer()}else s.__webglFramebuffer=e.createFramebuffer();if(d)for(let t=0,n=l.length;t<n;t++){let n=r.get(l[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),o.memory.textures++)}if(t.samples>0&&Ee(t)===!1){s.__webglMultisampledFramebuffer=e.createFramebuffer(),s.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer);for(let n=0;n<l.length;n++){let r=l[n];s.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,s.__webglColorRenderbuffer[n]);let i=a.convert(r.format,r.colorSpace),o=a.convert(r.type),c=j(r.internalFormat,i,o,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),u=Te(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,u,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,s.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(s.__webglDepthRenderbuffer=e.createRenderbuffer(),xe(s.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(u){n.bindTexture(e.TEXTURE_CUBE_MAP,c.__webglTexture),F(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)be(s.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else be(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);O(i)?k(e.TEXTURE_CUBE_MAP):i.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}else if(d){for(let i=0,a=l.length;i<a;i++){let a=l[i],o=r.get(a),c=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(c=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(c,o.__webglTexture),F(c,a),be(s.__webglFramebuffer,t,a,e.COLOR_ATTACHMENT0+i,c,0),O(a)&&k(c)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,c.__webglTexture),F(r,i),i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)be(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else be(s.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);O(i)?k(r):i.mipmaps.length>0&&e.texParameteri(r,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&Ce(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(O(a)&&a.mipmapsAutoUpdate===!0){let t=A(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),k(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(Ee(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,l=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,u=r.get(t),d=i.length>1;if(d)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,u.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),d){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,u.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),c===!0&&(we.length=0,we.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&we.push(l),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,we))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),d)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,u.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&c){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=Ce,this.setupFrameBufferTexture=be,this.useMultisampledRTT=Ee,this.dispose=function(){for(let e of C){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?ae(t):ie(t))}C.clear(),b.clear()}}function m_(e,t){return{convert:function(n,r=``){let i,a=X.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if((i=t.get(`WEBGL_compressed_texture_s3tc_srgb`))!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if((i=t.get(`WEBGL_compressed_texture_s3tc`))!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if((i=t.get(`WEBGL_compressed_texture_pvrtc`))!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if((i=t.get(`WEBGL_compressed_texture_etc`))!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if((i=t.get(`WEBGL_compressed_texture_astc`))!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if((i=t.get(`EXT_texture_compression_bptc`))!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if((i=t.get(`EXT_texture_compression_rgtc`))!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}}}var h_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,g_=`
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

}`,__=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new mc(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new el({vertexShader:h_,fragmentShader:g_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ec(new _c(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},v_=class extends sn{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,u=null,d=null,f=null,p=null,m=typeof XRWebGLBinding<`u`,h=new __,g={},_=t.getContextAttributes(),v=null,y=null,x=[],S=[],C=new q,w=null,E=null,D=new vu;D.viewport=new lr;let O=new vu;O.viewport=new lr;let k=[D,O],j=new Tu,M=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=x[e];return t===void 0&&(t=new yi,x[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=x[e];return t===void 0&&(t=new yi,x[e]=t),t.getGripSpace()},this.getHand=function(e){let t=x[e];return t===void 0&&(t=new yi,x[e]=t),t.getHandSpace()};function ee(e){let t=S.indexOf(e.inputSource);if(t===-1)return;let n=x[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function re(){r.removeEventListener(`select`,ee),r.removeEventListener(`selectstart`,ee),r.removeEventListener(`selectend`,ee),r.removeEventListener(`squeeze`,ee),r.removeEventListener(`squeezestart`,ee),r.removeEventListener(`squeezeend`,ee),r.removeEventListener(`end`,re),r.removeEventListener(`inputsourceschange`,ie);for(let e=0;e<x.length;e++){let t=S[e];t!==null&&(S[e]=null,x[e].disconnect(t))}M=null,N=null,h.reset();for(let e in g)delete g[e];if(e.setRenderTarget(v),f=null,d=null,u=null,r=null,y=null,ce.stop(),n.isPresenting=!1,e.setPixelRatio(w),e.setSize(C.width,C.height,!1),E!==null){let e=E.camera;e.fov=E.fov,e.zoom=E.zoom,e.updateProjectionMatrix(),E=null}n.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&W(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&W(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return d===null?f:d},this.getBinding=function(){return u===null&&m&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(l){if((r=l)!==null){if(v=e.getRenderTarget(),r.addEventListener(`select`,ee),r.addEventListener(`selectstart`,ee),r.addEventListener(`selectend`,ee),r.addEventListener(`squeeze`,ee),r.addEventListener(`squeezestart`,ee),r.addEventListener(`squeezeend`,ee),r.addEventListener(`end`,re),r.addEventListener(`inputsourceschange`,ie),_.xrCompatible!==!0&&await t.makeXRCompatible(),w=e.getPixelRatio(),e.getSize(C),m&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;_.depth&&(o=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=_.stencil?ne:te,a=_.stencil?A:T);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};u=this.getBinding(),d=u.createProjectionLayer(s),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new dr(d.textureWidth,d.textureHeight,{format:P,type:b,depthTexture:new fc(d.textureWidth,d.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let n={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:i};f=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new dr(f.framebufferWidth,f.framebufferHeight,{format:P,type:b,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),ce.setContext(r),ce.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return h.getDepthTexture()};function ie(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=S.indexOf(n);r>=0&&(S[r]=null,x[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=S.indexOf(n);if(r===-1){for(let e=0;e<x.length;e++)if(e>=S.length){S.push(n),r=e;break}else if(S[e]===null){S[e]=n,r=e;break}if(r===-1)break}let i=x[r];i&&i.connect(n)}}function ae(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;h.texture!==null&&(h.depthNear>0&&(t=h.depthNear),h.depthFar>0&&(n=h.depthFar)),j.near=O.near=D.near=t,j.far=O.far=D.far=n,(M!==j.near||N!==j.far)&&(r.updateRenderState({depthNear:j.near,depthFar:j.far}),M=j.near,N=j.far),j.layers.mask=e.layers.mask|6,D.layers.mask=j.layers.mask&-5,O.layers.mask=j.layers.mask&-3;let i=e.parent,a=j.cameras;ae(j,i);for(let e=0;e<a.length;e++)ae(a[e],i);j.projectionMatrix.copy(D.projectionMatrix),j.projectionMatrixInverse.copy(D.projectionMatrixInverse),E===null&&e.isPerspectiveCamera&&(E={camera:e,fov:e.fov,zoom:e.zoom}),oe(e,j,i)};function oe(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=dn*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return j},this.getFoveation=function(){if(d!==null||f!==null)return s},this.setFoveation=function(e){s=e,d!==null&&(d.fixedFoveation=e),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=e)},this.hasDepthSensing=function(){return h.texture!==null},this.getDepthSensingMesh=function(){return h.getMesh(j)},this.getCameraTexture=function(e){return g[e]};let se=null,ce=new _d;ce.setAnimationLoop(function(t,i){if(l=i.getViewerPose(c||a),p=i,l!==null){let t=l.views;f!==null&&(e.setRenderTargetFramebuffer(y,f.framebuffer),e.setRenderTarget(y));let i=!1;t.length!==j.cameras.length&&(j.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(f!==null)a=f.getViewport(r);else{let t=u.getViewSubImage(d,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(y,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(y))}let o=k[n];o===void 0&&(o=new vu,o.layers.enable(n),o.viewport=new lr,k[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(j.matrix.copy(o.matrix),j.matrix.decompose(j.position,j.quaternion,j.scale)),i===!0&&j.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&m){u=n.getBinding();let e=u.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&h.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&m){e.state.unbindTexture(),u=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=g[n];e||(e=new mc,g[n]=e);let t=u.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<x.length;e++){let t=S[e],n=x[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}se&&se(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),p=null}),this.setAnimationLoop=function(e){se=e},this.dispose=function(){}}},y_=new mr,b_=new Y;b_.set(-1,0,0,0,1,0,0,0,1);function x_(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(y_.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(b_),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}function i(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function a(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function o(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function s(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}return{refreshFogUniforms:function(t,n){n.color.getRGB(t.fogColor.value,Cc(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)},refreshMaterialUniforms:function(e,c,l,u,d){c.isNodeMaterial?c.uniformsNeedUpdate=!1:c.isMeshBasicMaterial?r(e,c):c.isMeshLambertMaterial?(r(e,c),c.envMap&&(e.envMapIntensity.value=c.envMapIntensity)):c.isMeshToonMaterial?(r(e,c),function(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}(e,c)):c.isMeshPhongMaterial?(r(e,c),function(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}(e,c),c.envMap&&(e.envMapIntensity.value=c.envMapIntensity)):c.isMeshStandardMaterial?(r(e,c),o(e,c),c.isMeshPhysicalMaterial&&s(e,c,d)):c.isMeshMatcapMaterial?(r(e,c),function(e,t){t.matcap&&(e.matcap.value=t.matcap)}(e,c)):c.isMeshDepthMaterial?r(e,c):c.isMeshDistanceMaterial?(r(e,c),function(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}(e,c)):c.isMeshNormalMaterial?r(e,c):c.isLineBasicMaterial?(function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}(e,c),c.isLineDashedMaterial&&function(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}(e,c)):c.isPointsMaterial?i(e,c,l,u):c.isSpriteMaterial?a(e,c):c.isShadowMaterial?(e.color.value.copy(c.color),e.opacity.value=c.opacity):c.isShaderMaterial&&(c.uniformsNeedUpdate=!1)}}}function S_(e,t,n,r){let i={},a={};function o(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)s(t[n],e,n,a);else s(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function s(t,n,r,i){if(l(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=f(i,!0);c(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else c(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function c(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function l(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)u(i[n],e,n)===!0&&(t=!0);return t}return u(i,r,a)}function u(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function d(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=f(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function f(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?W(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):W(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function p(t){let n=t.target;n.removeEventListener(`dispose`,p),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}return{bind:function(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])},update:function(n,s){let c=i[n.id];c===void 0&&(d(n),c=function(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}(n),i[n.id]=c,n.addEventListener(`dispose`,p));let l=s.program;r.updateUBOMapping(n,l);let u=t.render.frame;a[n.id]!==u&&(o(n),a[n.id]=u)},dispose:function(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}}}var C_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),w_=null;function T_(){return w_===null&&(w_=new rc(C_,16,16,ae,D),w_.name=`DFG_LUT`,w_.minFilter=_,w_.magFilter=_,w_.wrapS=f,w_.wrapT=f,w_.generateMipmaps=!1,w_.needsUpdate=!0),w_}var E_=class{constructor(e={}){let{canvas:t=en(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:c=!1,powerPreference:l=`default`,failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=b}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);p=n.getContextAttributes().alpha}else p=a;let m=f,h=new Set([se,oe,ie]),g=new Set([b,T,C,A,O,k]),_=new Uint32Array(4),v=new Int32Array(4),x={textures:[],min:[],max:[],resolution:[],intensity:[]},S=null,w=null,E=[],j=[],M=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let N=this,ee=!1,P=null,te=null,ne=null,re=null;this._outputColorSpace=_t;let ae=0,ce=0,le=null,ue=-1,de=null,fe=new lr,pe=new lr,me=null,he=new wi(0),F=0,ge=t.width,_e=t.height,I=1,ve=null,ye=null,be=new lr(0,0,ge,_e),xe=new lr(0,0,ge,_e),Se=!1,Ce=new sc,we=new lc,Te=!1,Ee=!1,et=new mr,tt=new J,nt=new lr,rt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},it=!1;function at(){return le===null?I:1}let L=n;function ot(e,n){return t.getContext(e,n)}let st,ct,R,lt,z,B,ut,dt,ft,V,pt,mt,ht,H,gt,vt,yt,bt,xt,St,wt,Tt,Et;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:c,powerPreference:l,failIfMajorPerformanceCaveat:u};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r188`),t.addEventListener(`webglcontextlost`,rn,!1),t.addEventListener(`webglcontextrestored`,on,!1),t.addEventListener(`webglcontextcreationerror`,sn,!1),L===null){let t=`webgl2`;if((L=ot(t,e))===null)throw ot(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}tn()}catch(e){throw t.removeEventListener(`webglcontextlost`,rn,!1),t.removeEventListener(`webglcontextrestored`,on,!1),t.removeEventListener(`webglcontextcreationerror`,sn,!1),G(`WebGLRenderer: `+e.message),e}function tn(){st=new ep(L),st.init(),wt=new m_(L,st),ct=new ff(L,st,e,wt),R=new f_(L,st),ct.reversedDepthBuffer&&d&&R.buffers.depth.setReversed(!0),te=L.createFramebuffer(),ne=L.createFramebuffer(),re=L.createFramebuffer(),lt=new rp(L),z=new yg,B=new p_(L,st,R,z,ct,wt,lt),ut=new Ef(N),dt=new vd(L),Tt=new uf(L,dt),ft=new tp(L,dt,lt,Tt),V=new ap(L,ft,dt,Tt,lt),bt=new ip(L,ct,B),gt=new pf(z),pt=new vg(N,ut,st,ct,Tt,gt),mt=new x_(N,z),ht=new Cg,H=new r_(st),yt=new lf(N,ut,R,V,p,s),vt=new d_(N,V,ct),Et=new S_(L,lt,ct,R),xt=new df(L,st,lt),St=new np(L,st,lt),lt.programs=pt.programs,N.capabilities=ct,N.extensions=st,N.properties=z,N.renderLists=ht,N.shadowMap=vt,N.state=R,N.info=lt}m!==1009&&(M=new sp(m,t.width,t.height,o,r,i));let U=new v_(N,L);this.xr=U,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){let e=st.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=st.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return I},this.setPixelRatio=function(e){e!==void 0&&e!==I&&(I=e,this.setSize(ge,_e,!1))},this.getSize=function(e){return e.set(ge,_e)},this.setSize=function(e,n,r=!0){U.isPresenting?W(`WebGLRenderer: Can't change size while VR device is presenting.`):(ge=e,_e=n,t.width=Math.floor(e*I),t.height=Math.floor(n*I),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),M!==null&&M.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(ge*I,_e*I).floor()},this.setDrawingBufferSize=function(e,n,r){ge=e,_e=n,I=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),M!==null&&M.setSize(t.width,t.height),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(m===1009)G(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){W(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}M.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(fe)},this.getViewport=function(e){return e.copy(be)},this.setViewport=function(e,t,n,r){e.isVector4?be.set(e.x,e.y,e.z,e.w):be.set(e,t,n,r),R.viewport(fe.copy(be).multiplyScalar(at()).round())},this.getScissor=function(e){return e.copy(xe)},this.setScissor=function(e,t,n,r){e.isVector4?xe.set(e.x,e.y,e.z,e.w):xe.set(e,t,n,r),R.scissor(pe.copy(xe).multiplyScalar(at()).round())},this.getScissorTest=function(){return Se},this.setScissorTest=function(e){R.setScissorTest(Se=e)},this.setOpaqueSort=function(e){ve=e},this.setTransparentSort=function(e){ye=e},this.getClearColor=function(e){return e.copy(yt.getClearColor())},this.setClearColor=function(){yt.setClearColor(...arguments)},this.getClearAlpha=function(){return yt.getClearAlpha()},this.setClearAlpha=function(){yt.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(le!==null){let t=le.texture.format;e=h.has(t)}if(e){let e=le.texture.type,t=g.has(e),n=yt.getClearColor(),r=yt.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(_[0]=i,_[1]=a,_[2]=o,_[3]=r,L.clearBufferuiv(L.COLOR,0,_)):(v[0]=i,v[1]=a,v[2]=o,v[3]=r,L.clearBufferiv(L.COLOR,0,v))}else r|=L.COLOR_BUFFER_BIT}t&&(r|=L.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&L.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),P=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,rn,!1),t.removeEventListener(`webglcontextrestored`,on,!1),t.removeEventListener(`webglcontextcreationerror`,sn,!1),M!==null&&M.dispose(),yt.dispose(),ht.dispose(),H.dispose(),B.dispose(),z.dispose(),ut.dispose(),V.dispose(),ft.dispose(),Tt.dispose(),Et.dispose(),pt.dispose(),U.dispose(),U.removeEventListener(`sessionstart`,dn),U.removeEventListener(`sessionend`,fn),K.stop()};function rn(e){e.preventDefault(),nn(`WebGLRenderer: Context Lost.`),ee=!0}function on(){nn(`WebGLRenderer: Context Restored.`),ee=!1;let e=lt.autoReset,t=vt.enabled,n=vt.autoUpdate,r=vt.needsUpdate,i=vt.type;tn(),lt.autoReset=e,vt.enabled=t,vt.autoUpdate=n,vt.needsUpdate=r,vt.type=i}function sn(e){G(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function cn(e){let t=e.target;t.removeEventListener(`dispose`,cn),function(e){(function(e){let t=z.get(e).programs;t!==void 0&&(t.forEach(function(e){pt.releaseProgram(e)}),e.isShaderMaterial||e.isNodeMaterial)&&pt.releaseShaderCache(e)})(e),z.remove(e)}(t)}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=rt);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=Sn(e,t,n,r,i);R.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if((c=ft.getWireframeAttribute(n))===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;Tt.setup(i,r,s,n,c);let h,g=xt;if(c!==null&&(h=dt.get(c),(g=St).setIndex(h)),i.isMesh)r.wireframe===!0?(R.setLineWidth(r.wireframeLinewidth*at()),g.setMode(L.LINES)):g.setMode(L.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),R.setLineWidth(e*at()),i.isLineSegments?g.setMode(L.LINES):i.isLineLoop?g.setMode(L.LINE_LOOP):g.setMode(L.LINE_STRIP)}else i.isPoints?g.setMode(L.POINTS):i.isSprite&&g.setMode(L.TRIANGLES);if(i.isBatchedMesh){if(st.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?dt.get(c).bytesPerElement:1,o=z.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(L,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function ln(e,t,n,r){P!==null&&e.isNodeMaterial&&P.setObject(r,e),Te===!0&&gt.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,yn(e,t,r),e.side=0,e.needsUpdate=!0,yn(e,t,r),e.side=2):yn(e,t,r)}this.compile=function(e,t,n=null){n===null&&(n=e),P!==null&&P.renderStart(e,t,n),w=H.get(n),w.init(t),j.push(w),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(w.pushLight(e),e.castShadow&&w.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(w.pushLight(e),e.castShadow&&w.pushShadow(e))}),w.setupLights(),P!==null&&P.updateLights(w.state.lightsArray),Ee=this.localClippingEnabled,(Te=gt.init(this.clippingPlanes,Ee))===!0&&gt.setGlobalState(this.clippingPlanes,t),P!==null&&vt.render(w.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];ln(o,n,t,e),r.add(o)}else ln(i,n,t,e),r.add(i)}}),w=j.pop(),P!==null&&P.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=z.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}st.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let un=null;function dn(){K.stop()}function fn(){K.start()}let K=new _d;K.setAnimationLoop(function(e){un&&un(e)}),typeof self<`u`&&K.setContext(self),this.setAnimationLoop=function(e){un=e,U.setAnimationLoop(e),e===null?K.stop():K.start()},U.addEventListener(`sessionstart`,dn),U.addEventListener(`sessionend`,fn),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){G(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(ee===!0)return;P!==null&&P.renderStart(e,t);let n=U.enabled===!0&&U.isPresenting===!0,r=M!==null&&(le===null||n)&&M.begin(N,le);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),U.enabled===!0&&U.isPresenting===!0&&(M===null||M.isCompositing()===!1)&&(U.cameraAutoUpdate===!0&&U.updateCamera(t),t=U.getCamera()),e.isScene===!0&&e.onBeforeRender(N,e,t,le),w=H.get(e,j.length),w.init(t),w.state.textureUnits=B.getTextureUnits(),j.push(w),et.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?we.setFromArrayCamera(t):Ce.setFromProjectionMatrix(et,Ct,t.reversedDepth),Ee=this.localClippingEnabled,Te=gt.init(this.clippingPlanes,Ee),S=ht.get(e,E.length),S.init(),E.push(S),this.info.render.frame++,U.enabled===!0&&U.isPresenting===!0){let e=N.xr.getDepthSensingMesh();e!==null&&pn(e,t,-1/0,N.sortObjects)}pn(e,t,0,N.sortObjects),S.finish(),P!==null&&P.updateLights(w.state.lightsArray),N.sortObjects===!0&&S.sort(ve,ye),(it=U.enabled===!1||U.isPresenting===!1||U.hasDepthSensing()===!1)&&yt.addToRenderList(S,e),this.info.autoReset===!0&&this.info.reset(),Te===!0&&gt.beginShadows();let i=w.state.shadowsArray;if(vt.render(i,e,t),Te===!0&&gt.endShadows(),(r&&M.hasRenderPass())===!1){let n=S.opaque,r=S.transmissive;if(w.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)hn(n,r,e,i[t]);it&&yt.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];mn(S,e,n,n.viewport)}}else r.length>0&&hn(n,r,e,t),it&&yt.render(e),mn(S,e,t)}le!==null&&ce===0&&(B.updateMultisampleRenderTarget(le),B.updateRenderTargetMipmap(le)),r&&M.end(N),e.isScene===!0&&e.onAfterRender(N,e,t),Tt.resetDefaultState(),ue=-1,de=null,j.pop(),j.length>0?(w=j[j.length-1],B.setTextureUnits(w.state.textureUnits),Te===!0&&gt.setGlobalState(N.clippingPlanes,w.state.camera)):w=null,E.pop(),S=E.length>0?E[E.length-1]:null,P!==null&&P.renderEnd()};function pn(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)w.pushLight(e),e.castShadow&&w.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?we:Ce;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&nt.setFromMatrixPosition(e.matrixWorld).applyMatrix4(et);let i=V.update(e),a=e.material;a.visible&&S.push(e,i,a,n,nt.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?we:Ce;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=V.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),nt.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),nt.copy(e.boundingSphere.center)),nt.applyMatrix4(e.matrixWorld).applyMatrix4(et)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&S.push(e,i,c,n,nt.z,s,t)}}else a.visible&&S.push(e,i,a,n,nt.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)pn(i[e],t,n,r)}function mn(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;w.setupLightsView(n),Te===!0&&gt.setGlobalState(N.clippingPlanes,n),r&&R.viewport(fe.copy(r)),i.length>0&&gn(i,t,n),a.length>0&&gn(a,t,n),o.length>0&&gn(o,t,n),R.buffers.depth.setTest(!0),R.buffers.depth.setMask(!0),R.buffers.color.setMask(!0),R.setPolygonOffset(!1)}function hn(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[r.id]===void 0){let e=st.has(`EXT_color_buffer_half_float`)||st.has(`EXT_color_buffer_float`);w.state.transmissionRenderTarget[r.id]=new dr(1,1,{generateMipmaps:!0,type:e?D:b,minFilter:y,samples:Math.max(4,ct.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:X.workingColorSpace})}let a=w.state.transmissionRenderTarget[r.id],o=r.viewport||fe;a.setSize(o.z*N.transmissionResolutionScale,o.w*N.transmissionResolutionScale);let s=N.getRenderTarget(),c=N.getActiveCubeFace(),l=N.getActiveMipmapLevel();N.setRenderTarget(a),N.getClearColor(he),(F=N.getClearAlpha())<1&&N.setClearColor(0xffffff,.5),N.clear(),it&&yt.render(n);let u=N.toneMapping;N.toneMapping=0;let d=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),w.setupLightsView(r),Te===!0&&gt.setGlobalState(N.clippingPlanes,r),gn(e,n,r),B.updateMultisampleRenderTarget(a),B.updateRenderTargetMipmap(a),st.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,_n(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(B.updateMultisampleRenderTarget(a),B.updateRenderTargetMipmap(a))}N.setRenderTarget(s,c,l),N.setClearColor(he,F),d!==void 0&&(r.viewport=d),N.toneMapping=u}function gn(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&_n(o,t,n,s,l,c)}}function _n(e,t,n,r,i,a){P!==null&&i.isNodeMaterial&&P.setObject(e,i),e.onBeforeRender(N,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(N,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,N.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,N.renderBufferDirect(n,t,r,i,e,a),i.side=2):N.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(N,t,n,r,i,a)}function vn(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function yn(e,t,n){t.isScene!==!0&&(t=rt);let r=z.get(e),i=w.state.lights,a=w.state.shadowsArray,o=i.state.version,s=pt.getParameters(e,i.state,a,t,n,w.state.lightProbeGridArray),c=pt.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=ut.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,cn),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return xn(e,s),d}else s.uniforms=pt.getUniforms(e),P!==null&&e.isNodeMaterial&&P.build(e,n,s),e.onBeforeCompile(s,N),d=pt.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=gt.uniform),xn(e,s),r.needsLights=e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0,r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=vn(w.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function q(e,t,n,r,i){let a=z.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=yn(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}function bn(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=gh.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function xn(e,t){let n=z.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function Sn(e,t,n,r,i){t.isScene!==!0&&(t=rt),B.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=le===null?N.outputColorSpace:le.isXRRenderTarget===!0?le.texture.colorSpace:X.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=ut.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(le===null||le.isXRRenderTarget===!0)&&(h=N.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=z.get(r),y=w.state.lights;if(Te===!0&&(Ee===!0||e!==de)){let t=e===de&&r.id===ue;gt.setState(r,e,t)}let b=!1,S=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==y.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?b=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==gt.numPlanes||v.numIntersection!==gt.numIntersection)?b=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===vn(w.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(S=!0):b=!0:b=!0:(b=!0,v.__version=r.version);let C=v.currentProgram;(b===!0||S===!0)&&(C=S===!0?q(r,t,i,s,h):yn(r,t,i),P&&r.isNodeMaterial&&P.onUpdateProgram(r,C,v));let T=!1,E=!1,D=!1,O=C.getUniforms(),k=v.uniforms;if(R.useProgram(C.program)&&(D=E=T=!0),r.id!==ue&&(ue=r.id,E=!0),T||de!==e){R.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),O.setValue(L,`projectionMatrix`,e.projectionMatrix),O.setValue(L,`viewMatrix`,e.matrixWorldInverse);let t=O.map.cameraPosition;t!==void 0&&t.setValue(L,tt.setFromMatrixPosition(e.matrixWorld)),ct.logarithmicDepthBuffer&&O.setValue(L,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&O.setValue(L,`isOrthographic`,e.isOrthographicCamera===!0),de!==e&&(de=e,D=E=!0)}if(v.needsLights&&(y.state.sunShadowMap.length>0&&O.setValue(L,`sunShadowMap`,y.state.sunShadowMap,B),y.state.directionalShadowMap.length>0&&O.setValue(L,`directionalShadowMap`,y.state.directionalShadowMap,B),y.state.spotShadowMap.length>0&&O.setValue(L,`spotShadowMap`,y.state.spotShadowMap,B),y.state.pointShadowMap.length>0&&O.setValue(L,`pointShadowMap`,y.state.pointShadowMap,B)),i.isSkinnedMesh){O.setOptional(L,i,`bindMatrix`),O.setOptional(L,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),O.setValue(L,`boneTexture`,e.boneTexture,B))}i.isBatchedMesh&&(O.setOptional(L,i,`batchingTexture`),O.setValue(L,`batchingTexture`,i._matricesTexture,B),O.setOptional(L,i,`batchingIdTexture`),O.setValue(L,`batchingIdTexture`,i._indirectTexture,B),O.setOptional(L,i,`batchingColorTexture`),i._colorsTexture!==null&&O.setValue(L,`batchingColorTexture`,i._colorsTexture,B));let A=n.morphAttributes;if((A.position!==void 0||A.normal!==void 0||A.color!==void 0)&&bt.update(i,n,C),(E||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,O.setValue(L,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(k.envMapIntensity.value=t.environmentIntensity),k.dfgLUT!==void 0&&(k.dfgLUT.value=T_()),E){if(O.setValue(L,`toneMappingExposure`,N.toneMappingExposure),v.needsLights&&Y(k,D),a&&r.fog===!0&&mt.refreshFogUniforms(k,a),mt.refreshMaterialUniforms(k,r,I,_e,w.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=x,t=0;for(let n of w.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,e.intensity[t]=n.intensity,t++);for(let n in e)e[n].length=t;k.probesSH.value=e.textures,k.probesMin.value=e.min,k.probesMax.value=e.max,k.probesResolution.value=e.resolution,k.probesIntensity.value=e.intensity}gh.upload(L,bn(v),k,B)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(gh.upload(L,bn(v),k,B),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&O.setValue(L,`center`,i.center),O.setValue(L,`modelViewMatrix`,i.modelViewMatrix),O.setValue(L,`normalMatrix`,i.normalMatrix),O.setValue(L,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];Et.update(n,C),Et.bind(n,C)}}return C}function Y(e,t){e.ambientLightColor.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}this.getActiveCubeFace=function(){return ae},this.getActiveMipmapLevel=function(){return ce},this.getRenderTarget=function(){return le},this.setRenderTargetTextures=function(e,t,n){let r=z.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),z.get(e.texture).__webglTexture=t,z.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=z.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){le=e,ae=t,ce=n;let r=null,i=!1,a=!1;if(e){let o=z.get(e);if(o.__useDefaultFramebuffer!==void 0){R.bindFramebuffer(L.FRAMEBUFFER,o.__webglFramebuffer),fe.copy(e.viewport),pe.copy(e.scissor),me=e.scissorTest,R.viewport(fe),R.scissor(pe),R.setScissorTest(me),ue=-1;return}if(o.__webglFramebuffer===void 0)B.setupRenderTarget(e);else if(o.__hasExternalTextures)B.rebindTextures(e,z.get(e.texture).__webglTexture,z.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&z.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);B.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=z.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&B.useMultisampledRTT(e)===!1?z.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,fe.copy(e.viewport),pe.copy(e.scissor),me=e.scissorTest}else fe.copy(be).multiplyScalar(I).round(),pe.copy(xe).multiplyScalar(I).round(),me=Se;if(n!==0&&(r=te),R.bindFramebuffer(L.FRAMEBUFFER,r)&&R.drawBuffers(e,r),R.viewport(fe),R.scissor(pe),R.setScissorTest(me),i){let r=z.get(e.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a){let r=t;for(let t=0;t<e.textures.length;t++){let i=z.get(e.textures[t]);L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0+t,i.__webglTexture,n,r)}}else if(e!==null&&n!==0){let t=z.get(e.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,t.__webglTexture,n)}ue=-1};function Cn(e){let t=z.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=ct.textureFormatReadable(e.format),t.__typeReadable=ct.textureTypeReadable(e.type)),t}this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){G(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=z.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){let o=R.getBoundFramebuffer(L.READ_FRAMEBUFFER);R.bindFramebuffer(L.READ_FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+s);let u=Cn(o);if(u.__formatReadable===!1){G(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){G(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&L.readPixels(t,n,r,i,wt.convert(c),wt.convert(l),a)}finally{R.bindFramebuffer(L.READ_FRAMEBUFFER,o)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=z.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){let o=R.getBoundFramebuffer(L.READ_FRAMEBUFFER);R.bindFramebuffer(L.READ_FRAMEBUFFER,c);let l=e.textures[s],u=l.format,d=l.type;e.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+s);let f=Cn(l);if(f.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(f.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let p=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,p),L.bufferData(L.PIXEL_PACK_BUFFER,a.byteLength,L.STREAM_READ),L.readPixels(t,n,r,i,wt.convert(u),wt.convert(d),0),L.bindBuffer(L.PIXEL_PACK_BUFFER,null),R.bindFramebuffer(L.READ_FRAMEBUFFER,o);let m=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await an(L,m,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,p),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,a),L.bindBuffer(L.PIXEL_PACK_BUFFER,null),L.deleteBuffer(p),L.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;B.setTexture2D(e,0),R.activeTexture(L.TEXTURE0),L.copyTexSubImage2D(L.TEXTURE_2D,n,0,0,o,s,i,a),R.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(e.width*t),s=Math.floor(e.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,d=u=l=0}r===null?m=p=f=0:(f=r.x,p=r.y,m=r.z);let g=wt.convert(t.format),_=wt.convert(t.type),v;t.isData3DTexture?(B.setTexture3D(t,0),v=L.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(B.setTexture2DArray(t,0),v=L.TEXTURE_2D_ARRAY):(B.setTexture2D(t,0),v=L.TEXTURE_2D),R.activeTexture(L.TEXTURE0),R.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,t.flipY),R.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),R.pixelStorei(L.UNPACK_ALIGNMENT,t.unpackAlignment);let y=R.getParameter(L.UNPACK_ROW_LENGTH),b=R.getParameter(L.UNPACK_IMAGE_HEIGHT),x=R.getParameter(L.UNPACK_SKIP_PIXELS),S=R.getParameter(L.UNPACK_SKIP_ROWS),C=R.getParameter(L.UNPACK_SKIP_IMAGES);R.pixelStorei(L.UNPACK_ROW_LENGTH,h.width),R.pixelStorei(L.UNPACK_IMAGE_HEIGHT,h.height),R.pixelStorei(L.UNPACK_SKIP_PIXELS,l),R.pixelStorei(L.UNPACK_SKIP_ROWS,u),R.pixelStorei(L.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=z.get(e),r=z.get(t),h=z.get(n.__renderTarget),g=z.get(r.__renderTarget);R.bindFramebuffer(L.READ_FRAMEBUFFER,h.__webglFramebuffer),R.bindFramebuffer(L.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,z.get(e).__webglTexture,i,d+n),L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,z.get(t).__webglTexture,a,m+n)),L.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,L.DEPTH_BUFFER_BIT,L.NEAREST);R.bindFramebuffer(L.READ_FRAMEBUFFER,null),R.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||z.has(e)){let n=z.get(e),r=z.get(t);R.bindFramebuffer(L.READ_FRAMEBUFFER,ne),R.bindFramebuffer(L.DRAW_FRAMEBUFFER,re);for(let e=0;e<c;e++)w?L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):L.framebufferTexture2D(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,n.__webglTexture,i),T?L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):L.framebufferTexture2D(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,r.__webglTexture,a),i===0?T?L.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):L.copyTexSubImage2D(v,a,f,p,l,u,o,s):L.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,L.COLOR_BUFFER_BIT,L.NEAREST);R.bindFramebuffer(L.READ_FRAMEBUFFER,null),R.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?L.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?L.compressedTexSubImage3D(v,a,f,p,m,h.width,h.height,c,g,h.data):L.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):L.texSubImage2D(L.TEXTURE_2D,a,f,p,o,s,g,_,h);R.pixelStorei(L.UNPACK_ROW_LENGTH,y),R.pixelStorei(L.UNPACK_IMAGE_HEIGHT,b),R.pixelStorei(L.UNPACK_SKIP_PIXELS,x),R.pixelStorei(L.UNPACK_SKIP_ROWS,S),R.pixelStorei(L.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&L.generateMipmap(v),R.unbindTexture()},this.initRenderTarget=function(e){z.get(e).__webglFramebuffer===void 0&&B.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?B.setTextureCube(e,0):e.isData3DTexture?B.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?B.setTexture2DArray(e,0):B.setTexture2D(e,0),R.unbindTexture()},this.resetState=function(){ae=0,ce=0,le=null,R.reset(),Tt.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return Ct}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=X._getDrawingBufferColorSpace(e),t.unpackColorSpace=X._getUnpackColorSpace()}},e1={type:`change`},t1={type:`start`},n1={type:`end`},r1=new cs,i1=new ts,a1=Math.cos(70*yn.DEG2RAD),o1=new J,s1=2*Math.PI,c1={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},l1=1e-6,u1=class extends md{constructor(e,t=null){super(e,t),this.state=c1.NONE,this.target=new J,this.cursor=new J,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:`ArrowLeft`,UP:`ArrowUp`,RIGHT:`ArrowRight`,BOTTOM:`ArrowDown`},this.mouseButtons={LEFT:l.ROTATE,MIDDLE:l.DOLLY,RIGHT:l.PAN},this.touches={ONE:u.ROTATE,TWO:u.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle=``,this._domElementKeyEvents=null,this._lastPosition=new J,this._lastQuaternion=new bn,this._lastTargetPosition=new J,this._quat=new bn().setFromUnitVectors(e.up,new J(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new pd,this._sphericalDelta=new pd,this._scale=1,this._panOffset=new J,this._rotateStart=new q,this._rotateEnd=new q,this._rotateDelta=new q,this._panStart=new q,this._panEnd=new q,this._panDelta=new q,this._dollyStart=new q,this._dollyEnd=new q,this._dollyDelta=new q,this._dollyDirection=new J,this._mouse=new q,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=f1.bind(this),this._onPointerDown=d1.bind(this),this._onPointerUp=p1.bind(this),this._onContextMenu=b1.bind(this),this._onMouseWheel=g1.bind(this),this._onKeyDown=_1.bind(this),this._onTouchStart=v1.bind(this),this._onTouchMove=y1.bind(this),this._onMouseDown=m1.bind(this),this._onMouseMove=h1.bind(this),this._interceptControlDown=x1.bind(this),this._interceptControlUp=S1.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(e){this._cursorStyle=e,e===`grab`?this.domElement.style.cursor=`grab`:this.domElement.style.cursor=``}get cursorStyle(){return this._cursorStyle}connect(e){super.connect(e),this.domElement.addEventListener(`pointerdown`,this._onPointerDown),this.domElement.addEventListener(`pointercancel`,this._onPointerUp),this.domElement.addEventListener(`contextmenu`,this._onContextMenu),this.domElement.addEventListener(`wheel`,this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener(`keydown`,this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction=`none`}disconnect(){this.state=c1.NONE,this.domElement.removeEventListener(`pointerdown`,this._onPointerDown),this.domElement.ownerDocument.removeEventListener(`pointermove`,this._onPointerMove),this.domElement.ownerDocument.removeEventListener(`pointerup`,this._onPointerUp),this.domElement.removeEventListener(`pointercancel`,this._onPointerUp),this.domElement.removeEventListener(`wheel`,this._onMouseWheel),this.domElement.removeEventListener(`contextmenu`,this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener(`keydown`,this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener(`keyup`,this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction=``,this._cursorStyle===`grab`&&(this.domElement.style.cursor=``)}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener(`keydown`,this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener(`keydown`,this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0),this.object.updateProjectionMatrix(),this.dispatchEvent(e1),this.update(),this.state=c1.NONE}pan(e,t){this._pan(e,t),this.update()}dollyIn(e){this._dollyIn(e),this.update()}dollyOut(e){this._dollyOut(e),this.update()}rotateLeft(e){this._rotateLeft(e),this.update()}rotateUp(e){this._rotateUp(e),this.update()}update(e=null){let t=this.object.position;o1.copy(t).sub(this.target),o1.applyQuaternion(this._quat),this._spherical.setFromVector3(o1),this.autoRotate&&this.state===c1.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,r=this.maxAzimuthAngle;isFinite(n)&&isFinite(r)&&(n<-Math.PI?n+=s1:n>Math.PI&&(n-=s1),r<-Math.PI?r+=s1:r>Math.PI&&(r-=s1),n<=r?this._spherical.theta=Math.max(n,Math.min(r,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+r)/2?Math.max(n,this._spherical.theta):Math.min(r,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let i=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let e=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),i=e!=this._spherical.radius}if(o1.setFromSpherical(this._spherical),o1.applyQuaternion(this._quatInverse),t.copy(this.target).add(o1),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let e=null;if(this.object.isPerspectiveCamera){let t=o1.length();e=this._clampDistance(t*this._scale);let n=t-e;this.object.position.addScaledVector(this._dollyDirection,n),this.object.updateMatrixWorld(),i=!!n}else if(this.object.isOrthographicCamera){let t=new J(this._mouse.x,this._mouse.y,0);t.unproject(this.object);let n=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),i=n!==this.object.zoom;let r=new J(this._mouse.x,this._mouse.y,0);r.unproject(this.object),this.object.position.sub(r).add(t),this.object.updateMatrixWorld(),e=o1.length()}else console.warn(`WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled.`),this.zoomToCursor=!1;e!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(e).add(this.object.position):(r1.origin.copy(this.object.position),r1.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(r1.direction))<a1?this.object.lookAt(this.target):(i1.setFromNormalAndCoplanarPoint(this.object.up,this.target),r1.intersectPlane(i1,this.target))))}else if(this.object.isOrthographicCamera){let e=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),e!==this.object.zoom&&(this.object.updateProjectionMatrix(),i=!0)}return this._scale=1,this._performCursorZoom=!1,i||this._lastPosition.distanceToSquared(this.object.position)>l1||8*(1-this._lastQuaternion.dot(this.object.quaternion))>l1||this._lastTargetPosition.distanceToSquared(this.target)>l1?(this.dispatchEvent(e1),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e===null?s1/60/60*this.autoRotateSpeed:s1/60*this.autoRotateSpeed*e}_getZoomScale(e){let t=Math.abs(e*.01);return .95**(this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){o1.setFromMatrixColumn(t,0),o1.multiplyScalar(-e),this._panOffset.add(o1)}_panUp(e,t){this.screenSpacePanning===!0?o1.setFromMatrixColumn(t,1):(o1.setFromMatrixColumn(t,0),o1.crossVectors(this.object.up,o1)),o1.multiplyScalar(e),this._panOffset.add(o1)}_pan(e,t){let n=this.domElement;if(this.object.isPerspectiveCamera){let r=this.object.position;o1.copy(r).sub(this.target);let i=o1.length();i*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*i/n.clientHeight,this.object.matrix),this._panUp(2*t*i/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn(`WARNING: OrbitControls.js encountered an unknown camera type - pan disabled.`),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn(`WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled.`),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn(`WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled.`),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),r=e-n.left,i=t-n.top,a=n.width,o=n.height;this._mouse.x=r/a*2-1,this._mouse.y=-(i/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientY),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(s1*this._rotateDelta.x/t.clientHeight),this._rotateUp(s1*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(s1*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-s1*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(s1*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-s1*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._rotateStart.set(n,r)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._panStart.set(n,r)}}_handleTouchStartDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,r=e.pageY-t.y,i=Math.sqrt(n*n+r*r);this._dollyStart.set(0,i)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._rotateEnd.set(n,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(s1*this._rotateDelta.x/t.clientHeight),this._rotateUp(s1*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._panEnd.set(n,r)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,r=e.pageY-t.y,i=Math.sqrt(n*n+r*r);this._dollyEnd.set(0,i),this._dollyDelta.set(0,(this._dollyEnd.y/this._dollyStart.y)**+this.zoomSpeed),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let a=(e.pageX+t.x)*.5,o=(e.pageY+t.y)*.5;this._updateZoomParameters(a,o)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new q,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){let t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){let t=e.deltaMode,n={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100}return e.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function d1(e){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(e.pointerId),this.domElement.ownerDocument.addEventListener(`pointermove`,this._onPointerMove),this.domElement.ownerDocument.addEventListener(`pointerup`,this._onPointerUp)),this._isTrackingPointer(e)||(this._addPointer(e),e.pointerType===`touch`?this._onTouchStart(e):this._onMouseDown(e),this._cursorStyle===`grab`&&(this.domElement.style.cursor=`grabbing`)))}function f1(e){this.enabled!==!1&&(e.pointerType===`touch`?this._onTouchMove(e):this._onMouseMove(e))}function p1(e){switch(this._removePointer(e),this._pointers.length){case 0:this.domElement.releasePointerCapture(e.pointerId),this.domElement.ownerDocument.removeEventListener(`pointermove`,this._onPointerMove),this.domElement.ownerDocument.removeEventListener(`pointerup`,this._onPointerUp),this.dispatchEvent(n1),this.state=c1.NONE,this._cursorStyle===`grab`&&(this.domElement.style.cursor=`grab`);break;case 1:let t=this._pointers[0],n=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:n.x,pageY:n.y})}}function m1(e){let t;switch(e.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case l.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(e),this.state=c1.DOLLY;break;case l.ROTATE:if(e.ctrlKey||e.metaKey||e.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(e),this.state=c1.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(e),this.state=c1.ROTATE}break;case l.PAN:if(e.ctrlKey||e.metaKey||e.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(e),this.state=c1.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(e),this.state=c1.PAN}break;default:this.state=c1.NONE}this.state!==c1.NONE&&this.dispatchEvent(t1)}function h1(e){switch(this.state){case c1.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(e);break;case c1.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(e);break;case c1.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(e)}}function g1(e){this.enabled!==!1&&this.enableZoom!==!1&&this.state===c1.NONE&&(e.preventDefault(),this.dispatchEvent(t1),this._handleMouseWheel(this._customWheelEvent(e)),this.dispatchEvent(n1))}function _1(e){this.enabled!==!1&&this._handleKeyDown(e)}function v1(e){switch(this._trackPointer(e),this._pointers.length){case 1:switch(this.touches.ONE){case u.ROTATE:if(this.enableRotate===!1){this.state=c1.NONE;break}this._handleTouchStartRotate(e),this.state=c1.TOUCH_ROTATE;break;case u.PAN:if(this.enablePan===!1){this.state=c1.NONE;break}this._handleTouchStartPan(e),this.state=c1.TOUCH_PAN;break;default:this.state=c1.NONE}break;case 2:switch(this.touches.TWO){case u.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(e),this.state=c1.TOUCH_DOLLY_PAN;break;case u.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(e),this.state=c1.TOUCH_DOLLY_ROTATE;break;default:this.state=c1.NONE}break;default:this.state=c1.NONE}this.state!==c1.NONE&&this.dispatchEvent(t1)}function y1(e){switch(this._trackPointer(e),this.state){case c1.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(e),this.update();break;case c1.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(e),this.update();break;case c1.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(e),this.update();break;case c1.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(e),this.update();break;default:this.state=c1.NONE}}function b1(e){this.enabled!==!1&&e.preventDefault()}function x1(e){e.key===`Control`&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener(`keyup`,this._interceptControlUp,{passive:!0,capture:!0}))}function S1(e){e.key===`Control`&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener(`keyup`,this._interceptControlUp,{passive:!0,capture:!0}))}var C1=class{header;bytes;start;constructor(e,t,n=0){this.header=e,this.bytes=t,this.start=n}has(e){return e in this.header.layout}array(e,t){let n=this.header.layout[e];if(!n)throw Error(`Missing section "${e}"`);let[r,i]=n,a=this.start+r;if(r<0||a+i>this.bytes.byteLength||i%t.BYTES_PER_ELEMENT)throw Error(`Damaged section "${e}"`);return new t(this.bytes,a,i/t.BYTES_PER_ELEMENT)}floats(e){return this.array(e,Float32Array)}};function w1(e){let t=new DataView(e);if(e.byteLength<16||t.getUint32(0)!==0x54544631)throw Error(`Not a TTF1 clip`);let n=t.getUint32(4,!0);if(n<16||n%16||n>=e.byteLength)throw Error(`Damaged TTF1 clip`);return new C1(JSON.parse(new TextDecoder().decode(new Uint8Array(e,8,n-8))),e,n)}var T1={urgent:0};async function E1(e,t){let n=await fetch(e,{signal:t});if(!n.ok)throw Error(`${n.status} for ${e}`);return n}async function e0(e){T1.urgent++;try{return await t0(e)}finally{T1.urgent--}}async function t0(e){let t=(await E1(e)).body.pipeThrough(new DecompressionStream(`gzip`)),n=await new Response(t).arrayBuffer(),r=new DataView(n).getUint32(0,!0);return{index:JSON.parse(new TextDecoder().decode(new Uint8Array(n,4,r))),bytes:n.slice(4+r)}}var n0=class{base;shared=new Map;packs=new Map;ready=[];order=new Map;perPack=6;constructor(e){this.base=e}async clip(e,t,n){let r=await this.pack(`${t[0]}${Math.floor(this.order.get(e)/this.perPack)}`);return n?.throwIfAborted(),w1(r0(r,`clips/${e}-${t}.bin`))}rig(e){return this.pair(`rigs`,e,e)}equipment(e){return this.pair(`equipment`,e,`e-${e}`)}async skin(e){return URL.createObjectURL(await(await E1(`${this.base}/${e}-1024.jpg`)).blob())}pack(e){let t=this.packs.get(e);return t?this.packs.delete(e):(t=e0(`${this.base}/${e}.bin`)).then(e=>this.ready=[e,...this.ready].slice(0,14),()=>this.packs.delete(e)),this.packs.set(e,t),this.packs.size>14&&this.packs.delete(this.packs.keys().next().value),t}pair(e,t,n){let r=`${e}/${t}`,i=this.shared.get(r);return i||((i=this.find(r,n)).catch(()=>this.shared.delete(r)),this.shared.set(r,i)),i}async find(e,t){let n=this.ready.find(t=>`${e}.bin`in t.index)??await this.pack(t);return new C1(JSON.parse(new TextDecoder().decode(r0(n,`${e}.json`))),r0(n,`${e}.bin`))}};function r0({index:e,bytes:t},n){let r=e[n];if(!r)throw Error(`Missing ${n}`);return t.slice(r[0],r[0]+r[1])}function i0(e,t,n=0){let{triangles:r}=e,i=e.points.length/3,a=new Float32Array(i),o=new Float32Array(i),s=0;e.clip.header.counts.forEach((e,i)=>{let c=Math.min(1,Math.max(0,(i>0&&(n===0||n===i)?t[i-1]??0:0)/.8)),l=c===0?0:.5-Math.sin(Math.asin(1-2*c)/3);for(let t=s;t<s+e;t++)a[r[t]]+=l,o[r[t]]++;s+=e});for(let e=0;e<i;e++)o[e]=1/Math.max(1,o[e]),a[e]*=o[e];let c=new Float32Array(i);for(let e=0;e<6;e++){for(let e=0;e<r.length;e+=3){let t=(a[r[e]]+a[r[e+1]]+a[r[e+2]])/3;for(let n=0;n<3;n++)c[r[e+n]]+=t}for(let e=0;e<i;e++)a[e]=c[e]*o[e];c.fill(0)}return a}function a0(e,t,n){let{points:r,triangles:i,clip:a}=e,o=r.length/3,s=new Float32Array(o).fill(1/0),c=[];for(let e of[`L`,`R`])a.has(t+e)&&c.push(...a.array(t+e,Uint16Array));if(!c.length)return null;for(let e of c)s[e]=0;let l=Array.from({length:o},()=>[]);for(let e=0;e<i.length;e+=3){let[t,n,r]=i.subarray(e,e+3);l[t].push(n),l[n].push(r),l[r].push(t)}for(;c.length;){let e=[];for(let t of c)for(let i of l[t]){let a=s[t]+Math.hypot(r[3*t]-r[3*i],r[3*t+1]-r[3*i+1],r[3*t+2]-r[3*i+2]);a<n&&a<s[i]&&(s[i]=a,e.push(i))}c=e}return s.map(e=>Math.max(0,1-e/n))}var o0=new mr,s0=new bn,c0=new bn,l0=new J,u0=new J;function d0(e,t,n){return o0.set(e[t],e[t+1],e[t+2],0,e[t+4],e[t+5],e[t+6],0,e[t+8],e[t+9],e[t+10],0,0,0,0,1),n.setFromRotationMatrix(o0).normalize()}function f0(e,t,n,r){return r.set(e[t]*n.x+e[t+1]*n.y+e[t+2]*n.z+e[t+3],e[t+4]*n.x+e[t+5]*n.y+e[t+6]*n.z+e[t+7],e[t+8]*n.x+e[t+9]*n.y+e[t+10]*n.z+e[t+11])}function p0(e,t,n,r,i,a,o,s){if(i<=0||i>=1){let[a,c]=i<=0?[e,t]:[n,r];for(let e=0;e<12;e++)o[s+e]=a[c+e];return}d0(e,t,s0),d0(n,r,c0),f0(e,t,a,l0),f0(n,r,a,u0),s0.slerp(c0,i),l0.lerp(u0,i).sub(u0.copy(a).applyQuaternion(s0));let c=o0.makeRotationFromQuaternion(s0).elements;for(let e=0;e<3;e++)o[s+4*e]=c[e],o[s+4*e+1]=c[4+e],o[s+4*e+2]=c[8+e],o[s+4*e+3]=l0.getComponent(e)}function m0(e,t,n){let r=t.endsWith(`-female`),i=t.includes(`-palm-`),a=r?1.71:1.82,o=e.endsWith(`L`)?-1:1,s=(e,t,n)=>new J(o*e,t,n).multiplyScalar(a),c={name:e,pivot:null,rest:new bn,origin:new J};if(e.startsWith(`upper`)&&(c.pivot=r?s(.081,.795,-.039):s(.106,.782,-.029)),e.startsWith(`fore`)&&(c.pivot=r?s(.132,.646,-.035):s(.162,.641,-.032)),e.startsWith(`grip`)){let e=new J(o*(i?.38:r?.43:.35),-1,i?.12:.1).normalize(),t=new J().crossVectors(e,new J(0,0,i?-1:1)).normalize();c.rest.setFromRotationMatrix(new mr().makeBasis(t,e,new J().crossVectors(t,e))),c.origin.copy(r?s(.184,.541,0):s(.212,.52,-.004)).add(new J(0,.09,i?0:.015).applyQuaternion(c.rest)),c.pivot=new J}return n&&(e===`spine`||e===`pelvis`)&&(c.origin.y=.6*a),c}var h0=class{clip;frames;points;normals;weld;indices;triangles;bar=new J;ends;places;propJoints;depth;timings=new Map;paths=new Map;ramps=new Map;joints;now;spans;bones;bind;arm;rest;real;dual;constructor(e,t){this.clip=e;let n=e.header,r=t.header.joints,i=r.length;this.joints=r.map(e=>m0(e,n.rig,r.includes(`spine`))),this.propJoints=(n.propJoints??[]).map(e=>{let t=r.indexOf(e);if(t<0)throw Error(`Unknown joint "${e}"`);return this.joints[t].pivot??=new J,t}),this.now=new Float64Array(i*12),this.real=new Float64Array(i*4),this.dual=new Float64Array(i*4),this.depth=e.floats(`depth`),this.frames=this.depth.length;for(let[t,r]of Object.entries(n.timings??{}))this.timings.set(t,e.floats(r));let a=(n.parts??[]).filter(e=>e.length===4).length;this.ends=new Float32Array(a*6),this.places=new Float32Array((n.rigid??[]).length*7);for(let[t,r]of Object.entries(n.paths)){let o=e.floats(r),s=o.length/(12*i);if(!Number.isInteger(s)||s<2)throw Error(`Damaged path "${r}"`);this.paths.set(t,{samples:o,keys:s,bar:n.prop&&!n.propJoints?e.floats(r+`Bar`):null,parts:a?e.floats(r+`Parts`):null,rigid:n.rigid?e.floats(r+`Rigid`):null})}for(let t of n.offsets??[]){let n=e.has(t+`Ramp`)?e.floats(t+`Ramp`):new Float32Array,r=e.floats(t),i=new Float32Array(r.length+n.length+r.length);i.set(n,r.length),i.set(r,r.length+n.length),this.ramps.set(t,i)}this.spans=t.array(`spans`,Uint8Array),this.bones=t.array(`bones`,Uint8Array),this.bind=t.floats(`bind`),this.weld=t.array(`weld`,Uint16Array),this.points=new Float32Array(this.spans.length*3),this.normals=new Float32Array(this.spans.length*3),this.arm=new Uint8Array(this.spans.length),this.rest=new Float32Array(this.spans.length*3);for(let e=0,t=0;e<this.spans.length;e++){l0.set(0,0,0);for(let n=0;n<this.spans[e];n++,t++){let n=this.joints[this.bones[t]],r=this.bind[4*t+3];l0.add(u0.fromArray(this.bind,4*t).applyQuaternion(n.rest)).addScaledVector(n.origin,r),this.spans[e]>1&&r>0&&/^(upper|fore)/.test(n.name)&&(this.arm[e]=1)}l0.toArray(this.rest,3*e)}let o=t.array(`indices`,Uint16Array),s=e.array(`faces`,Uint16Array),c=new Set(s),l=[];for(let e=0;e<o.length/3;e++)c.has(e)||l.push(e);l.push(...s),this.indices=new Uint16Array(o.length),l.forEach((e,t)=>this.indices.set(o.subarray(3*e,3*e+3),3*t)),this.triangles=this.indices.map(e=>this.weld[e])}get modes(){let{paths:e,offsets:t,timings:n}=this.clip.header;return[...new Set([...Object.keys(e),...t??[],...Object.keys(n??{})])].filter(e=>e!==`good`)}get rushes(){return this.paths.has(`tempo`)&&!this.timings.has(`tempo`)}pose(e,t={good:1}){let{joints:n,now:r,ends:i,places:a}=this,o=n.length;r.fill(0),i.fill(0),a.fill(0),this.bar.set(0,0,0);let s=0;for(let[c,l]of Object.entries(t)){if(!(l>0))continue;let u=this.paths.get(c)??this.paths.get(`good`),d=this.depthAt(c,e,t)*(u.keys-1),f=Math.min(Math.floor(d),u.keys-2),p=d-f;for(let e=0;e<o;e++){let t=12*(o*f+e),i=t+12*o,a=12*e,c=n[e].pivot;if(c&&s===0)p0(u.samples,t,u.samples,i,p,c,r,a);else if(c)p0(u.samples,t,u.samples,i,p,c,g0,0),p0(r,a,g0,0,l/(s+l),c,r,a);else for(let e=0;e<12;e++)r[a+e]+=l*(u.samples[t+e]+p*(u.samples[i+e]-u.samples[t+e]))}if(s+=l,u.bar&&(l0.fromArray(u.bar,3*f).lerp(u0.fromArray(u.bar,3*f+3),p),this.bar.addScaledVector(l0,l)),u.parts){let e=i.length*f;for(let t=0;t<i.length;t++){let n=u.parts[e+t];i[t]+=l*(n+p*(u.parts[e+i.length+t]-n))}}if(u.rigid){let e=a.length*f;for(let t=0;t<a.length;t++){let n=u.rigid[e+t];a[t]+=l*(n+p*(u.rigid[e+a.length+t]-n))}}let m=this.ramps.get(c);if(m){let e=12*o,t=l*(m.length/e-1),n=Math.min(Math.floor(t),m.length/e-2);for(let i=0;i<e;i++){let a=m[n*e+i];r[i]+=a+(t-n)*(m[(n+1)*e+i]-a)}}}this.bend(),this.shade()}hold(e,t,n){let r=12*e;t.set(this.now[r+3],this.now[r+7],this.now[r+11]),d0(this.now,r,n)}depthAt(e,t,n){let r=(this.timings.get(e)??this.depth)[t],i=n[this.clip.header.overheadSwitch??``]??0;if(i<=0||i>=1)return r;let a=Math.min(1,Math.min(i,1-i)/.29);return r*(1-a*a*(3-2*a))}bend(){let{joints:e,now:t,real:n,dual:r,spans:i,bones:a,bind:o,arm:s,rest:c,points:l}=this;for(let i=0;i<e.length;i++){let a=12*i;d0(t,a,s0).multiply(c0.copy(e[i].rest).conjugate()),l0.set(t[a+3],t[a+7],t[a+11]).sub(u0.copy(e[i].origin).applyQuaternion(s0)),s0.toArray(n,4*i),c0.set(l0.x/2,l0.y/2,l0.z/2,0).multiply(s0).toArray(r,4*i)}for(let e=0,u=0;e<i.length;e++){let d=u+i[e],f=0,p=0,m=0;if(s[e]){let t=0,i=0,s=0,l=0,h=0,g=0,_=0,v=0;for(;u<d;u++){let e=4*a[u],c=o[4*u+3];t*n[e]+i*n[e+1]+s*n[e+2]+l*n[e+3]<0&&(c=-c),t+=c*n[e],i+=c*n[e+1],s+=c*n[e+2],l+=c*n[e+3],h+=c*r[e],g+=c*r[e+1],_+=c*r[e+2],v+=c*r[e+3]}let y=Math.hypot(t,i,s,l)||1;s0.set(t/y,i/y,s/y,l/y),l0.fromArray(c,3*e).applyQuaternion(s0),c0.set(h/y,g/y,_/y,v/y).multiply(s0.conjugate()),f=l0.x+2*c0.x,p=l0.y+2*c0.y,m=l0.z+2*c0.z}else for(;u<d;u++){let e=12*a[u],n=o[4*u],r=o[4*u+1],i=o[4*u+2],s=o[4*u+3];f+=t[e]*n+t[e+1]*r+t[e+2]*i+t[e+3]*s,p+=t[e+4]*n+t[e+5]*r+t[e+6]*i+t[e+7]*s,m+=t[e+8]*n+t[e+9]*r+t[e+10]*i+t[e+11]*s}l[3*e]=f,l[3*e+1]=p,l[3*e+2]=m}}shade(){let{points:e,normals:t,triangles:n}=this;t.fill(0);for(let r=0;r<n.length;r+=3){let i=3*n[r],a=3*n[r+1],o=3*n[r+2],s=e[a]-e[i],c=e[a+1]-e[i+1],l=e[a+2]-e[i+2],u=e[o]-e[i],d=e[o+1]-e[i+1],f=e[o+2]-e[i+2],p=c*f-l*d,m=l*u-s*f,h=s*d-c*u;for(let e of[i,a,o])t[e]+=p,t[e+1]+=m,t[e+2]+=h}for(let e=0;e<t.length;e+=3){let n=Math.hypot(t[e],t[e+1],t[e+2])||1;t[e]/=n,t[e+1]/=n,t[e+2]/=n}}},g0=new Float64Array(12),_0=6,v0=250227,y0=0xff2417,b0=[0xd4dcde,0xbac1c2],x0=e=>e*e*(3-2*e),S0=()=>matchMedia(`(prefers-reduced-motion: reduce)`).matches,C0=class{canvas;options;library;renderer;scene=new Ei;camera=new vu(_0,1,.1,200);controls;size;paint={tint:{value:new wi},bias:{value:0},gain:{value:0},most:{value:0}};accent=new wi;skins=new Map;loaded=null;request=null;raf=0;last=0;clock=0;running=!0;weights={good:1};change=null;move=null;home=null;opacity=[];muscle=0;mistake=null;wrong=!1;speed=1;constructor(e,t){this.canvas=e,this.options=t,this.library=new n0(t.data.replace(/\/$/,``)),this.renderer=new E_({canvas:e,antialias:!0,alpha:!0}),this.renderer.setPixelRatio(Math.min(2,devicePixelRatio)),this.setColors(t.accent??0xff5a4e,t.background??null),this.scene.add(new ou(0xffffff,0xb9c3cf,1.5));for(let[e,...t]of[[2.1,-2.5,5,3.5],[.9,2,2,-3],[.5,1,0,2]]){let n=new xu(0xffffff,e);n.position.set(t[0],t[1],t[2]),this.scene.add(n)}this.controls=new u1(this.camera,e),this.controls.enablePan=!1,this.controls.autoRotateSpeed=1,this.controls.addEventListener(`start`,()=>{this.move=null,this.controls.autoRotate=!1}),this.controls.addEventListener(`change`,()=>this.wake()),this.size=new ResizeObserver(()=>this.resize()),this.size.observe(e);let n=[0,0];e.addEventListener(`pointerdown`,e=>n=[e.clientX,e.clientY]),e.addEventListener(`pointerup`,e=>{Math.hypot(e.clientX-n[0],e.clientY-n[1])<5&&this.pick(e)})}get playing(){return this.running}get frame(){return Math.floor(this.clock)}get frames(){return this.loaded?.skin.frames??0}get fps(){return this.loaded?.skin.clip.header.fps??30}async load(e,t,n=[]){this.request?.abort();let r=this.request=new AbortController,i=await this.library.clip(e,t,r.signal),{rig:a,prop:o,stationary:s,pieces:c=[],rigid:l=[]}=i.header,[u,d,f,p,...m]=await Promise.all([this.library.rig(a),o?this.library.equipment(o):null,s?this.library.equipment(s):null,this.texture(t),...[...c.map(([e])=>e),...l].map(e=>this.library.equipment(e))]);if(r.signal.aborted)return!1;let h=new h0(i,u);this.clear();let g=new _i,_=new wo,v=h.weld.length;for(let[e,t]of[[`position`,3],[`normal`,3],[`paint`,1]])_.setAttribute(e,new oo(new Float32Array(v*t),t));_.setAttribute(`uv`,new oo(u.array(`uv`,Uint16Array),2,!0)),_.setIndex(new oo(h.indices,1));let y=new ec(_,this.skinMaterial(p));y.frustumCulled=!1,g.add(y),f&&g.add(w0(f));let b=[];if(d){let e=w0(d);(h.propJoints.length?h.propJoints:[null]).forEach((t,n)=>b.push([t,n?e.clone():e])),g.add(...b.map(([,e])=>e))}let x=[];for(let e of i.header.parts??[]){let t=T0(e);g.add(t),e.length===4?x.push(t):nv(t,e,4)}m.forEach((e,t)=>{let n=w0(e);t<c.length&&rv(n,c[t].slice(1),0),g.add(n)});let S=l.length?g.children.slice(-l.length):[];return i.header.water&&g.add(iv(i.header.water)),i.header.shadows&&!i.header.water&&g.add(av(i.header.shadows)),this.scene.add(g),this.loaded={skin:h,group:g,body:_,props:b,parts:x,rigid:S},this.clock=0,this.last=0,this.weights={good:1},this.change=this.move=this.mistake=null,this.wrong=!1,this.muscle=0,this.opacity=n.map(e=>.8*e),this.home=this.view(i.header.camera),this.controls.autoRotate=!S0(),this.look(this.home),this.draw(),this.repaint(),this.wake(),!0}turn(e){this.move=null,this.controls.autoRotate=!1;let t=this.camera.position.clone().sub(this.controls.target);t.applyAxisAngle(E0,yn.degToRad(e)-Math.atan2(t.x,t.z)),this.camera.position.copy(this.controls.target).add(t),this.controls.update(),this.wake()}spin(e){this.controls.autoRotate=e,this.wake()}play(){this.running=!0,this.wake()}pause(){this.running=!1,this.wake()}seek(e){this.frames&&(this.clock=(Math.round(e)%this.frames+this.frames)%this.frames,this.draw(),this.wake())}select(e){this.muscle=e,this.repaint(),this.wake()}compare(e,t=!0){if(!this.loaded)return;let n=e?.id!==this.mistake?.id;this.mistake=e,this.wrong=!!e&&t;let r=this.wrong?e.id:`good`;if(S0()?(this.change=null,this.weights={[r]:1},this.draw()):this.change=this.weights[r]===1?null:{from:{...this.weights},to:r,time:0},n){let t=e&&this.loaded.skin.clip.header.guides?.[e.id],n=t?this.view(t):this.home;n&&this.go(n)}this.repaint(),this.wake()}setColors(e,t){this.accent.set(e),this.scene.background=t===null?null:new wi(t),this.repaint(),this.wake()}dispose(){this.request?.abort(),cancelAnimationFrame(this.raf),this.size.disconnect(),this.controls.dispose(),this.clear();for(let e of this.skins.values())e.then(e=>e.dispose());this.renderer.dispose()}clear(){this.loaded&&=(this.scene.remove(this.loaded.group),this.loaded.group.traverse(e=>{if(e instanceof ec){e.geometry.dispose();for(let t of[e.material].flat())t instanceof ls&&t.map?.dispose(),t.dispose()}}),null)}texture(e){let t=this.skins.get(e);return t||((t=this.library.skin(e).then(e=>new iu().loadAsync(e).finally(()=>URL.revokeObjectURL(e))).then(e=>(e.colorSpace=_t,e.flipY=!1,e.needsUpdate=!0,e.anisotropy=4,e))).catch(()=>this.skins.delete(e)),this.skins.set(e,t)),t}skinMaterial(e){let t=new nl({map:e,color:0xcad5e1,roughness:.6,side:2});return t.onBeforeCompile=e=>{for(let[t,n]of Object.entries(this.paint))e.uniforms[`paint_`+t]=n;e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
attribute float paint;
varying float vPaint;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
vPaint = paint;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
varying float vPaint;
uniform vec3 paint_tint;
uniform float paint_bias, paint_gain, paint_most;`).replace(`#include <map_fragment>`,`#include <map_fragment>
          float mark = smoothstep(0.0, 1.0, clamp(paint_bias + vPaint * paint_gain, 0.0, 1.0));
          diffuseColor.rgb = mix(diffuseColor.rgb, paint_tint, paint_most * mark);`)},t}repaint(){if(!this.loaded)return;let{skin:e,body:t}=this.loaded,n=this.mistake&&e.clip.header.guides?.[this.mistake.id]?.radius,r=this.mistake&&n?a0(e,this.mistake.region,n):null,i=r??i0(e,this.opacity,this.muscle),{tint:a,bias:o,gain:s,most:c}=this.paint;r?(a.value.set(this.wrong?y0:v0),c.value=.9,o.value=0,s.value=1.2):(a.value.copy(this.accent),c.value=.8,o.value=0,s.value=1);let l=t.getAttribute(`paint`);e.weld.forEach((e,t)=>l.setX(t,i[e])),l.needsUpdate=!0}draw(){if(!this.loaded)return;let{skin:e,body:t,props:n,parts:r,rigid:i}=this.loaded;e.pose(this.frame,this.weights);let a=t.getAttribute(`position`).array,o=t.getAttribute(`normal`).array;for(let t=0;t<e.weld.length;t++){let n=3*e.weld[t];for(let r=0;r<3;r++)a[3*t+r]=e.points[n+r],o[3*t+r]=e.normals[n+r]}t.getAttribute(`position`).needsUpdate=!0,t.getAttribute(`normal`).needsUpdate=!0;for(let[t,r]of n)t===null?r.position.copy(e.bar):e.hold(t,r.position,r.quaternion);r.forEach((t,n)=>nv(t,e.ends,6*n)),i.forEach((t,n)=>rv(t,e.places,7*n)),this.options.onFrame?.(this.frame)}wake(){this.raf||=requestAnimationFrame(e=>this.tick(e))}tick(e){this.raf=0;let t=Math.min(1/12,this.last?(e-this.last)/1e3:0);this.last=e;let n=!1;if(this.loaded){if(this.change){let e=this.change;e.time+=t;let r=Math.min(1,e.time/.6);this.weights=Object.fromEntries(Object.entries(e.from).map(([e,t])=>[e,t*(1-x0(r))])),this.weights[e.to]=(this.weights[e.to]??0)+x0(r),r===1&&(this.weights={[e.to]:1},this.change=null),n=!0}if(this.move){let e=this.move;e.time+=t;let n=x0(Math.min(1,e.time/.44));this.look({target:e.from.target.clone().lerp(e.to.target,n),from:e.from.from.clone().lerp(e.to.from,n).normalize(),distance:e.from.distance+(e.to.distance-e.from.distance)*n}),n===1&&(this.move=null)}if(this.running){let e=this.frame,r=this.loaded.skin.rushes?this.weights.tempo??0:0;this.clock=(this.clock+t*this.fps*this.speed*(1+r))%this.frames,n||=e!==this.frame}n&&this.draw(),this.running&&!this.mistake&&!this.move&&this.controls.update(t)}this.renderer.render(this.scene,this.camera);let{x:r,z:i}=this.camera.position.clone().sub(this.controls.target);this.options.onTurn?.(yn.radToDeg(Math.atan2(r,i)),this.controls.autoRotate),this.loaded&&(this.running||this.change||this.move)?this.wake():this.last=0}view({center:e,from:t,height:n,width:r}){let i=Math.max(n,r/this.camera.aspect);return{target:new J(...e),from:new J(...t).normalize(),distance:i/(2*Math.tan(yn.degToRad(_0/2)))}}look({target:e,from:t,distance:n}){this.controls.target.copy(e),this.camera.position.copy(e).addScaledVector(t,n),this.camera.lookAt(e)}go(e){if(S0())return this.look(e);let t=this.camera.position.clone().sub(this.controls.target),n=t.length();this.move={from:{target:this.controls.target.clone(),from:t.normalize(),distance:n},to:e,time:0}}resize(){let{clientWidth:e,clientHeight:t}=this.canvas;if(!e||!t)return;this.renderer.setSize(e,t,!1),this.camera.aspect=e/t,this.camera.updateProjectionMatrix();let n=this.loaded?.skin.clip.header;if(n){this.home=this.view(n.camera);let e=this.mistake&&n.guides?.[this.mistake.id];this.move=null,this.look(e?this.view(e):this.home)}this.wake()}pick(e){if(!this.loaded||!this.options.onMuscle)return;let t=this.canvas.getBoundingClientRect(),n=new ud;n.setFromCamera(new q((e.clientX-t.left)/t.width*2-1,1-(e.clientY-t.top)/t.height*2),this.camera);let{points:r,triangles:i,clip:a}=this.loaded.skin,[o,s,c,l]=[0,0,0,0].map(()=>new J),u=1/0,d=0,f=0;a.header.counts.forEach((e,t)=>{for(let a=f;a<f+e;a+=3){if(o.fromArray(r,3*i[a]),s.fromArray(r,3*i[a+1]),c.fromArray(r,3*i[a+2]),!n.ray.intersectTriangle(o,s,c,!1,l))continue;let e=l.distanceTo(n.ray.origin);e<u&&(u=e,d=t)}f+=e}),this.options.onMuscle(d)}};function w0(e){let t=new wo;t.setAttribute(`position`,new oo(e.floats(`positions`),3)),t.setAttribute(`normal`,new oo(e.floats(`normals`),3)),t.setIndex(new oo(e.array(`indices`,Uint16Array),1));let n=0;return new ec(t,e.header.colors.map((r,i)=>(t.addGroup(n,e.header.counts[i],i),n+=e.header.counts[i],new nl({color:r,roughness:.6,side:2}))))}function T0([e,t,n,r]){let i=new ec(e===0?new gc(.5,.5,1,24):e===1?new hc:new vc(.5,24,16),new nl({color:r,roughness:b0.includes(r)?.35:.72}));return i.scale.set(t,1,n),i}var E0=new J(0,1,0),ev=new J,tv=new J;function nv(e,t,n){tv.set(t[n],t[n+1],t[n+2]),ev.set(t[n+3],t[n+4],t[n+5]);let r=tv.distanceTo(ev);e.visible=r>1e-4,e.visible&&(e.position.lerpVectors(tv,ev,.5),e.scale.y=r,e.quaternion.setFromUnitVectors(E0,ev.sub(tv).divideScalar(r)))}function rv(e,t,n){e.position.set(t[n],t[n+1],t[n+2]),e.quaternion.set(t[n+3],t[n+4],t[n+5],t[n+6]).normalize()}function iv(e){let t=new nl({color:4891608,roughness:.15,transparent:!0,opacity:.32,depthWrite:!1,side:2}),n=new ec(new _c(1.6,3.3),t);return n.rotation.x=-Math.PI/2,n.position.y=e,n.renderOrder=5,n}function av(e){let t=document.createElement(`canvas`);t.width=t.height=512;let n=t.getContext(`2d`);for(let[t,r,i,a]of e){let[e,o,s]=[(t+1.25)*204.8,(r+1.25)*204.8,i*204.8],c=n.createRadialGradient(e,o,0,e,o,s);c.addColorStop(0,`rgba(0, 0, 0, ${a})`),c.addColorStop(1,`rgba(0, 0, 0, 0)`),n.fillStyle=c,n.fillRect(0,0,512,512)}let r=new dc(t),i=new ec(new _c(2.5,2.5),new ls({map:r,transparent:!0,depthWrite:!1}));return i.rotation.x=-Math.PI/2,i}var ov=c(o(((e,t,n)=>{var r;(function(n,i){typeof e==`object`&&t!==void 0?t.exports=i():typeof r==`function`&&r.amd?r(i):(n=typeof globalThis<`u`?globalThis:n||self,n.Dexie=i())})(n,(function(){var e=function(t,n){return e=Object.setPrototypeOf||{__proto__:[]}instanceof Array&&function(e,t){e.__proto__=t}||function(e,t){for(var n in t)Object.prototype.hasOwnProperty.call(t,n)&&(e[n]=t[n])},e(t,n)};function t(t,n){if(typeof n!=`function`&&n!==null)throw TypeError(`Class extends value `+String(n)+` is not a constructor or null`);e(t,n);function r(){this.constructor=t}t.prototype=n===null?Object.create(n):(r.prototype=n.prototype,new r)}var n=function(){return(n=Object.assign||function(e){for(var t,n=1,r=arguments.length;n<r;n++)for(var i in t=arguments[n])Object.prototype.hasOwnProperty.call(t,i)&&(e[i]=t[i]);return e}).apply(this,arguments)};function r(e,t,n){if(n||arguments.length===2)for(var r=0,i=t.length,a;r<i;r++)(a||!(r in t))&&(a||=Array.prototype.slice.call(t,0,r),a[r]=t[r]);return e.concat(a||Array.prototype.slice.call(t))}var i=typeof globalThis<`u`?globalThis:typeof self<`u`?self:typeof window<`u`?window:global,a=Object.keys,o=Array.isArray;typeof Promise<`u`&&!i.Promise&&(i.Promise=Promise);function s(e,t){return typeof t==`object`&&a(t).forEach(function(n){e[n]=t[n]}),e}var c=Object.getPrototypeOf,l={}.hasOwnProperty;function u(e,t){return l.call(e,t)}function d(e,t){typeof t==`function`&&(t=t(c(e))),(typeof Reflect>`u`?a:Reflect.ownKeys)(t).forEach(function(n){p(e,n,t[n])})}var f=Object.defineProperty;function p(e,t,n,r){f(e,t,s(n&&u(n,`get`)&&typeof n.get==`function`?{get:n.get,set:n.set,configurable:!0}:{value:n,configurable:!0,writable:!0},r))}function m(e){return{from:function(t){return e.prototype=Object.create(t.prototype),p(e.prototype,`constructor`,e),{extend:d.bind(null,e.prototype)}}}}var h=Object.getOwnPropertyDescriptor;function g(e,t){var n=h(e,t),r;return n||(r=c(e))&&g(r,t)}var _=[].slice;function v(e,t,n){return _.call(e,t,n)}function y(e,t){return t(e)}function b(e){if(!e)throw Error(`Assertion Failed`)}function x(e){i.setImmediate?setImmediate(e):setTimeout(e,0)}function S(e,t){if(typeof t==`string`&&u(e,t))return e[t];if(!t)return e;if(typeof t!=`string`){for(var n=[],r=0,i=t.length;r<i;++r){var a=S(e,t[r]);n.push(a)}return n}var o=t.indexOf(`.`);if(o!==-1){var s=e[t.substr(0,o)];return s==null?void 0:S(s,t.substr(o+1))}}function C(e,t,n){if(e&&t!==void 0&&!(`isFrozen`in Object&&Object.isFrozen(e))){if(typeof t!=`string`&&`length`in t){b(typeof n!=`string`&&`length`in n);for(var r=0,i=t.length;r<i;++r)C(e,t[r],n[r])}else{var a=t.indexOf(`.`);if(a!==-1){var s=t.substr(0,a),c=t.substr(a+1);if(c===``)n===void 0?o(e)&&!isNaN(parseInt(s))?e.splice(s,1):delete e[s]:e[s]=n;else{var l=e[s];if(!l||!u(e,s)){if(n===void 0)return;l=e[s]={}}C(l,c,n)}}else n===void 0?o(e)&&!isNaN(parseInt(t))?e.splice(t,1):delete e[t]:e[t]=n}}}function w(e){var t={};for(var n in e)u(e,n)&&(t[n]=e[n]);return t}var T=[].concat;function E(e){return T.apply([],e)}var D=`BigUint64Array,BigInt64Array,Array,Boolean,String,Date,RegExp,Blob,File,FileList,FileSystemFileHandle,FileSystemDirectoryHandle,ArrayBuffer,DataView,Uint8ClampedArray,ImageBitmap,ImageData,Map,Set,CryptoKey`.split(`,`).concat(E([8,16,32,64].map(function(e){return[`Int`,`Uint`,`Float`].map(function(t){return t+e+`Array`})}))).filter(function(e){return i[e]}),O=new Set(D.map(function(e){return i[e]}));function k(e){var t={};for(var n in e)if(u(e,n)){var r=e[n];t[n]=!r||typeof r!=`object`||O.has(r.constructor)?r:k(r)}return t}var A=null;function j(e){A=new WeakMap;var t=M(e);return A=null,t}function M(e){if(!e||typeof e!=`object`)return e;var t=A.get(e);if(t)return t;if(o(e)){t=[],A.set(e,t);for(var n=0,r=e.length;n<r;++n)t.push(M(e[n]))}else if(O.has(e.constructor))t=e;else{var i=c(e);for(var a in t=i===Object.prototype?{}:Object.create(i),A.set(e,t),e)u(e,a)&&(t[a]=M(e[a]))}return t}var N={}.toString;function ee(e){return N.call(e).slice(8,-1)}var P=typeof Symbol<`u`?Symbol.iterator:`@@iterator`,te=typeof P==`symbol`?function(e){var t;return e!=null&&(t=e[P])&&t.apply(e)}:function(){return null};function ne(e,t){var n=e.indexOf(t);return n>=0&&e.splice(n,1),n>=0}var re={};function ie(e){var t,n,r,i;if(arguments.length===1){if(o(e))return e.slice();if(this===re&&typeof e==`string`)return[e];if(i=te(e)){for(n=[];!(r=i.next()).done;)n.push(r.value);return n}if(e==null)return[e];if(typeof(t=e.length)==`number`){for(n=Array(t);t--;)n[t]=e[t];return n}return[e]}for(t=arguments.length,n=Array(t);t--;)n[t]=arguments[t];return n}var ae=typeof Symbol<`u`?function(e){return e[Symbol.toStringTag]===`AsyncFunction`}:function(){return!1},oe=[`Modify`,`Bulk`,`OpenFailed`,`VersionChange`,`Schema`,`Upgrade`,`InvalidTable`,`MissingAPI`,`NoSuchDatabase`,`InvalidArgument`,`SubTransaction`,`Unsupported`,`Internal`,`DatabaseClosed`,`PrematureCommit`,`ForeignAwait`],se=[`Unknown`,`Constraint`,`Data`,`TransactionInactive`,`ReadOnly`,`Version`,`NotFound`,`InvalidState`,`InvalidAccess`,`Abort`,`Timeout`,`QuotaExceeded`,`Syntax`,`DataClone`],ce=oe.concat(se),le={VersionChanged:`Database version changed by other database connection`,DatabaseClosed:`Database has been closed`,Abort:`Transaction aborted`,TransactionInactive:`Transaction has already completed or failed`,MissingAPI:`IndexedDB API missing. Please visit https://tinyurl.com/y2uuvskb`};function ue(e,t){this.name=e,this.message=t}m(ue).from(Error).extend({toString:function(){return this.name+`: `+this.message}});function de(e,t){return e+`. Errors: `+Object.keys(t).map(function(e){return t[e].toString()}).filter(function(e,t,n){return n.indexOf(e)===t}).join(`
`)}function fe(e,t,n,r){this.failures=t,this.failedKeys=r,this.successCount=n,this.message=de(e,t)}m(fe).from(ue);function pe(e,t){this.name=`BulkError`,this.failures=Object.keys(t).map(function(e){return t[e]}),this.failuresByPos=t,this.message=de(e,this.failures)}m(pe).from(ue);var me=ce.reduce(function(e,t){return e[t]=t+`Error`,e},{}),he=ue,F=ce.reduce(function(e,t){var n=t+`Error`;function r(e,r){this.name=n,e?typeof e==`string`?(this.message=`${e}${r?`
 `+r:``}`,this.inner=r||null):typeof e==`object`&&(this.message=`${e.name} ${e.message}`,this.inner=e):(this.message=le[t]||n,this.inner=null)}return m(r).from(he),e[t]=r,e},{});F.Syntax=SyntaxError,F.Type=TypeError,F.Range=RangeError;var ge=se.reduce(function(e,t){return e[t+`Error`]=F[t],e},{}),_e=ce.reduce(function(e,t){return[`Syntax`,`Type`,`Range`].indexOf(t)===-1&&(e[t+`Error`]=F[t]),e},{});_e.ModifyError=fe,_e.DexieError=ue,_e.BulkError=pe;function I(){}function ve(e){return e}function ye(e,t){return e==null||e===ve?t:function(n){return t(e(n))}}function be(e,t){return function(){e.apply(this,arguments),t.apply(this,arguments)}}function xe(e,t){return e===I?t:function(){var n=e.apply(this,arguments);n!==void 0&&(arguments[0]=n);var r=this.onsuccess,i=this.onerror;this.onsuccess=null,this.onerror=null;var a=t.apply(this,arguments);return r&&(this.onsuccess=this.onsuccess?be(r,this.onsuccess):r),i&&(this.onerror=this.onerror?be(i,this.onerror):i),a===void 0?n:a}}function Se(e,t){return e===I?t:function(){e.apply(this,arguments);var n=this.onsuccess,r=this.onerror;this.onsuccess=this.onerror=null,t.apply(this,arguments),n&&(this.onsuccess=this.onsuccess?be(n,this.onsuccess):n),r&&(this.onerror=this.onerror?be(r,this.onerror):r)}}function Ce(e,t){return e===I?t:function(){var n=e.apply(this,arguments);s(arguments[0],n);var r=this.onsuccess,i=this.onerror;this.onsuccess=null,this.onerror=null;var a=t.apply(this,arguments);return r&&(this.onsuccess=this.onsuccess?be(r,this.onsuccess):r),i&&(this.onerror=this.onerror?be(i,this.onerror):i),n===void 0?a===void 0?void 0:a:s(n,a)}}function we(e,t){return e===I?t:function(){return t.apply(this,arguments)!==!1&&e.apply(this,arguments)}}function Te(e,t){return e===I?t:function(){var n=e.apply(this,arguments);if(n&&typeof n.then==`function`){for(var r=this,i=arguments.length,a=Array(i);i--;)a[i]=arguments[i];return n.then(function(){return t.apply(r,a)})}return t.apply(this,arguments)}}var Ee=typeof location<`u`&&/^(http|https):\/\/(localhost|127\.0\.0\.1)/.test(location.href);function et(e,t){Ee=e}var tt={},nt=100,rt=typeof Promise>`u`?[]:(function(){var e=Promise.resolve();if(typeof crypto>`u`||!crypto.subtle)return[e,c(e),e];var t=crypto.subtle.digest(`SHA-512`,new Uint8Array([0]));return[t,c(t),e]})(),it=rt[0],at=rt[1],L=rt[2],ot=at&&at.then,st=it&&it.constructor,ct=!!L,R=function(e,t){pt.push([e,t]),z&&=(queueMicrotask(Ct),!1)},lt=!0,z=!0,B=[],ut=[],dt=ve,ft={id:`global`,global:!0,ref:0,unhandleds:[],onunhandled:I,pgp:!1,env:{},finalize:I},V=ft,pt=[],mt=0,ht=[];function H(e){if(typeof this!=`object`)throw TypeError(`Promises must be constructed via new`);this._listeners=[],this._lib=!1;var t=this._PSD=V;if(typeof e!=`function`){if(e!==tt)throw TypeError(`Not a function`);this._state=arguments[1],this._value=arguments[2],this._state===!1&&yt(this,this._value)}else this._state=null,this._value=null,++t.ref,vt(this,e)}var gt={get:function(){var e=V,t=on;function n(n,r){var i=this,a=!e.global&&(e!==V||t!==on),o=a&&!un(),s=new H(function(t,s){xt(i,new _t(gn(n,e,a,o),gn(r,e,a,o),t,s,e))});return this._consoleTask&&(s._consoleTask=this._consoleTask),s}return n.prototype=tt,n},set:function(e){p(this,`then`,e&&e.prototype===tt?gt:{get:function(){return e},set:gt.set})}};d(H.prototype,{then:gt,_then:function(e,t){xt(this,new _t(null,null,e,t,V))},catch:function(e){if(arguments.length===1)return this.then(null,e);var t=arguments[0],n=arguments[1];return typeof t==`function`?this.then(null,function(e){return e instanceof t?n(e):nn(e)}):this.then(null,function(e){return e&&e.name===t?n(e):nn(e)})},finally:function(e){return this.then(function(t){return H.resolve(e()).then(function(){return t})},function(t){return H.resolve(e()).then(function(){return nn(t)})})},timeout:function(e,t){var n=this;return e<1/0?new H(function(r,i){var a=setTimeout(function(){return i(new F.Timeout(t))},e);n.then(r,i).finally(clearTimeout.bind(null,a))}):this}}),typeof Symbol<`u`&&Symbol.toStringTag&&p(H.prototype,Symbol.toStringTag,`Dexie.Promise`),ft.env=mn();function _t(e,t,n,r,i){this.onFulfilled=typeof e==`function`?e:null,this.onRejected=typeof t==`function`?t:null,this.resolve=n,this.reject=r,this.psd=i}d(H,{all:function(){var e=ie.apply(null,arguments).map(dn);return new H(function(t,n){e.length===0&&t([]);var r=e.length;e.forEach(function(i,a){return H.resolve(i).then(function(n){e[a]=n,--r||t(e)},n)})})},resolve:function(e){return e instanceof H?e:e&&typeof e.then==`function`?new H(function(t,n){e.then(t,n)}):new H(tt,!0,e)},reject:nn,race:function(){var e=ie.apply(null,arguments).map(dn);return new H(function(t,n){e.map(function(e){return H.resolve(e).then(t,n)})})},PSD:{get:function(){return V},set:function(e){return V=e}},totalEchoes:{get:function(){return on}},newPSD:cn,usePSD:hn,scheduler:{get:function(){return R},set:function(e){R=e}},rejectionMapper:{get:function(){return dt},set:function(e){dt=e}},follow:function(e,t){return new H(function(n,r){return cn(function(t,n){var r=V;r.unhandleds=[],r.onunhandled=n,r.finalize=be(function(){var e=this;en(function(){e.unhandleds.length===0?t():n(e.unhandleds[0])})},r.finalize),e()},t,n,r)})}}),st&&(st.allSettled&&p(H,`allSettled`,function(){var e=ie.apply(null,arguments).map(dn);return new H(function(t){e.length===0&&t([]);var n=e.length,r=Array(n);e.forEach(function(e,i){return H.resolve(e).then(function(e){return r[i]={status:`fulfilled`,value:e}},function(e){return r[i]={status:`rejected`,reason:e}}).then(function(){return--n||t(r)})})})}),st.any&&typeof AggregateError<`u`&&p(H,`any`,function(){var e=ie.apply(null,arguments).map(dn);return new H(function(t,n){e.length===0&&n(AggregateError([]));var r=e.length,i=Array(r);e.forEach(function(e,a){return H.resolve(e).then(function(e){return t(e)},function(e){i[a]=e,--r||n(AggregateError(i))})})})}),st.withResolvers&&(H.withResolvers=st.withResolvers));function vt(e,t){try{t(function(t){if(e._state===null){if(t===e)throw TypeError(`A promise cannot be resolved with itself.`);var n=e._lib&&wt();t&&typeof t.then==`function`?vt(e,function(e,n){t instanceof H?t._then(e,n):t.then(e,n)}):(e._state=!0,e._value=t,bt(e)),n&&Tt()}},yt.bind(null,e))}catch(t){yt(e,t)}}function yt(e,t){if(ut.push(t),e._state===null){var n=e._lib&&wt();t=dt(t),e._state=!1,e._value=t,function(e){B.some(function(t){return t._value===e._value})||B.push(e)}(e),bt(e),n&&Tt()}}function bt(e){var t=e._listeners;e._listeners=[];for(var n=0,r=t.length;n<r;++n)xt(e,t[n]);var i=e._PSD;--i.ref||i.finalize(),mt===0&&(++mt,R(function(){--mt===0&&Et()},[]))}function xt(e,t){if(e._state===null)e._listeners.push(t);else{var n=e._state?t.onFulfilled:t.onRejected;if(n===null)return(e._state?t.resolve:t.reject)(e._value);++t.psd.ref,++mt,R(St,[n,e,t])}}function St(e,t,n){try{var r,i=t._value;!t._state&&ut.length&&(ut=[]),r=Ee&&t._consoleTask?t._consoleTask.run(function(){return e(i)}):e(i),!t._state&&ut.indexOf(i)===-1&&tn(t),n.resolve(r)}catch(e){n.reject(e)}finally{--mt===0&&Et(),--n.psd.ref||n.psd.finalize()}}function Ct(){hn(ft,function(){wt()&&Tt()})}function wt(){var e=lt;return z=lt=!1,e}function Tt(){var e,t,n;do for(;pt.length>0;)for(e=pt,pt=[],n=e.length,t=0;t<n;++t){var r=e[t];r[0].apply(null,r[1])}while(pt.length>0);z=lt=!0}function Et(){var e=B;B=[],e.forEach(function(e){e._PSD.onunhandled.call(null,e._value,e)});for(var t=ht.slice(0),n=t.length;n;)t[--n]()}function en(e){function t(){e(),ht.splice(ht.indexOf(t),1)}ht.push(t),++mt,R(function(){--mt===0&&Et()},[])}function tn(e){for(var t=B.length;t;)if(B[--t]._value===e._value){B.splice(t,1);return}}function nn(e){return new H(tt,!1,e)}function U(e,t){var n=V;return function(){var r=wt(),i=V;try{return pn(n,!0),e.apply(this,arguments)}catch(e){t&&t(e)}finally{pn(i,!1),r&&Tt()}}}var W={awaits:0,echoes:0,id:0},G=0,rn=[],an=0,on=0,sn=0;function cn(e,t,n,r){var i=V,a=Object.create(i);a.parent=i,a.ref=0,a.global=!1,a.id=++sn,ft.env,a.env=ct?{Promise:H,PromiseProp:{value:H,configurable:!0,writable:!0},all:H.all,race:H.race,allSettled:H.allSettled,any:H.any,resolve:H.resolve,reject:H.reject}:{},t&&s(a,t),++i.ref,a.finalize=function(){--this.parent.ref||this.parent.finalize()};var o=hn(a,e,n,r);return a.ref===0&&a.finalize(),o}function ln(){return W.id||=++G,++W.awaits,W.echoes+=nt,W.id}function un(){return W.awaits?(--W.awaits===0&&(W.id=0),W.echoes=W.awaits*nt,!0):!1}(``+ot).indexOf(`[native code]`)===-1&&(ln=un=I);function dn(e){return W.echoes&&e&&e.constructor===st?(ln(),e.then(function(e){return un(),e},function(e){return un(),vn(e)})):e}function fn(e){++on,W.echoes&&--W.echoes!==0||(W.echoes=W.awaits=W.id=0),rn.push(V),pn(e,!0)}function K(){var e=rn[rn.length-1];rn.pop(),pn(e,!1)}function pn(e,t){var n=V;if((t?W.echoes&&(!an++||e!==V):an&&(!--an||e!==V))&&queueMicrotask(t?fn.bind(null,e):K),e!==V&&(V=e,n===ft&&(ft.env=mn()),ct)){var r=ft.env.Promise,a=e.env;(n.global||e.global)&&(Object.defineProperty(i,"Promise",a.PromiseProp),r.all=a.all,r.race=a.race,r.resolve=a.resolve,r.reject=a.reject,a.allSettled&&(r.allSettled=a.allSettled),a.any&&(r.any=a.any))}}function mn(){var e=i.Promise;return ct?{Promise:e,PromiseProp:Object.getOwnPropertyDescriptor(i,`Promise`),all:e.all,race:e.race,allSettled:e.allSettled,any:e.any,resolve:e.resolve,reject:e.reject}:{}}function hn(e,t,n,r,i){var a=V;try{return pn(e,!0),t(n,r,i)}finally{pn(a,!1)}}function gn(e,t,n,r){return typeof e==`function`?function(){var i=V;n&&ln(),pn(t,!0);try{return e.apply(this,arguments)}finally{pn(i,!1),r&&queueMicrotask(un)}}:e}function _n(e){Promise===st&&W.echoes===0?an===0?e():enqueueNativeMicroTask(e):setTimeout(e,0)}var vn=H.reject;function yn(e,t,n,r){if(!e.idbdb||!e._state.openComplete&&!V.letThrough&&!e._vip){if(e._state.openComplete)return vn(new F.DatabaseClosed(e._state.dbOpenError));if(!e._state.isBeingOpened){if(!e._state.autoOpen)return vn(new F.DatabaseClosed);e.open().catch(I)}return e._state.dbReadyPromise.then(function(){return yn(e,t,n,r)})}var i=e._createTransaction(t,n,e._dbSchema);try{i.create(),e._state.PR1398_maxLoop=3}catch(i){return i.name===me.InvalidState&&e.isOpen()&&--e._state.PR1398_maxLoop>0?(console.warn(`Dexie: Need to reopen db`),e.close({disableAutoOpen:!1}),e.open().then(function(){return yn(e,t,n,r)})):vn(i)}return i._promise(t,function(e,t){return cn(function(){return V.trans=i,r(e,t,i)})}).then(function(e){if(t===`readwrite`)try{i.idbtrans.commit()}catch{}return t===`readonly`?e:i._completion.then(function(){return e})})}var q=`4.4.7`,bn=`￿`,J=-1/0,xn=`Invalid key provided. Keys must be of type string, number, Date or Array<string | number | Date>.`,Sn=`String expected.`,Y=1e3,Cn=`__dbnames`,wn=`readonly`,Tn=`readwrite`;function X(e,t){return e?t?function(){return e.apply(this,arguments)&&t.apply(this,arguments)}:e:t}var En={type:3,lower:-1/0,lowerOpen:!1,upper:[[]],upperOpen:!1};function er(e){return typeof e==`string`&&!/\./.test(e)?function(t){return t[e]===void 0&&e in t&&(t=j(t),delete t[e]),t}:function(e){return e}}function tr(){throw F.Type(`Entity instances must never be new:ed. Instances are generated by the framework bypassing the constructor.`)}function nr(e,t){try{var n=ar(e),r=ar(t);if(n!==r)return n===`Array`?1:r===`Array`?-1:n===`binary`?1:r===`binary`?-1:n===`string`?1:r===`string`?-1:n===`Date`?1:r===`Date`?-1:NaN;switch(n){case`number`:case`Date`:case`string`:return e>t?1:e<t?-1:0;case`binary`:return ir(or(e),or(t));case`Array`:return rr(e,t)}}catch{}return NaN}function rr(e,t){for(var n=e.length,r=t.length,i=n<r?n:r,a=0;a<i;++a){var o=nr(e[a],t[a]);if(o!==0)return o}return n===r?0:n<r?-1:1}function ir(e,t){for(var n=e.length,r=t.length,i=n<r?n:r,a=0;a<i;++a)if(e[a]!==t[a])return e[a]<t[a]?-1:1;return n===r?0:n<r?-1:1}function ar(e){var t=typeof e;if(t!==`object`)return t;if(ArrayBuffer.isView(e))return`binary`;var n=ee(e);return n===`ArrayBuffer`?`binary`:n}function or(e){return e instanceof Uint8Array?e:ArrayBuffer.isView(e)?new Uint8Array(e.buffer,e.byteOffset,e.byteLength):new Uint8Array(e)}function sr(e,t,n){var r=e.schema.yProps;return r?(t&&n.numFailures>0&&(t=t.filter(function(e,t){return!n.failures[t]})),Promise.all(r.map(function(n){var r=n.updatesTable;return t?e.db.table(r).where(`k`).anyOf(t).delete():e.db.table(r).clear()})).then(function(){return n})):n}var cr=function(){function e(e){this[`@@propmod`]=e}return e.prototype.execute=function(e){var t=this[`@@propmod`];if(t.add!==void 0){var n=t.add;if(o(n))return r(r([],o(e)?e:[],!0),n,!0).sort();if(typeof n==`number`)return(Number(e)||0)+n;if(typeof n==`bigint`)try{return BigInt(e)+n}catch{return BigInt(0)+n}throw TypeError(`Invalid term ${n}`)}if(t.remove!==void 0){var i=t.remove;if(o(i))return o(e)?e.filter(function(e){return!i.includes(e)}).sort():[];if(typeof i==`number`)return Number(e)-i;if(typeof i==`bigint`)try{return BigInt(e)-i}catch{return BigInt(0)-i}throw TypeError(`Invalid subtrahend ${i}`)}var a=t.replacePrefix?.[0];return a&&typeof e==`string`&&e.startsWith(a)?t.replacePrefix[1]+e.substring(a.length):e},e}();function lr(e,t){for(var n=a(t),r=n.length,i=!1,o=0;o<r;++o){var s=n[o],c=t[s],l=S(e,s);c instanceof cr?(C(e,s,c.execute(l)),i=!0):l!==c&&(C(e,s,c),i=!0)}return i}var ur=function(){function e(){}return e.prototype._trans=function(e,t,n){var r=this._tx||V.trans,i=this.name,a=Ee&&typeof console<`u`&&console.createTask&&console.createTask(`Dexie: ${e===`readonly`?`read`:`write`} ${this.name}`);function o(e,n,r){if(!r.schema[i])throw new F.NotFound(`Table `+i+` not part of transaction`);return t(r.idbtrans,r)}var s=wt();try{var c=r&&r.db._novip===this.db._novip?r===V.trans?r._promise(e,o,n):cn(function(){return r._promise(e,o,n)},{trans:r,transless:V.transless||V}):yn(this.db,e,[this.name],o);return a&&(c._consoleTask=a,c=c.catch(function(e){return console.trace(e),vn(e)})),c}finally{s&&Tt()}},e.prototype.get=function(e,t){var n=this;return e&&e.constructor===Object?this.where(e).first(t):e==null?vn(new F.Type(`Invalid argument to Table.get()`)):this._trans(`readonly`,function(t){return n.core.get({trans:t,key:e}).then(function(e){return n.hook.reading.fire(e)})}).then(t)},e.prototype.where=function(e){if(typeof e==`string`)return new this.db.WhereClause(this,e);if(o(e))return new this.db.WhereClause(this,`[${e.join(`+`)}]`);var t=a(e);if(t.length===1)return this.where(t[0]).equals(e[t[0]]);var n=this.schema.indexes.concat(this.schema.primKey).filter(function(e){if(e.compound&&t.every(function(t){return e.keyPath.indexOf(t)>=0})){for(var n=0;n<t.length;++n)if(t.indexOf(e.keyPath[n])===-1)return!1;return!0}return!1}).sort(function(e,t){return e.keyPath.length-t.keyPath.length})[0];if(n&&this.db._maxKey!==bn){var r=n.keyPath.slice(0,t.length);return this.where(r).equals(r.map(function(t){return e[t]}))}!n&&Ee&&console.warn(`The query ${JSON.stringify(e)} on ${this.name} would benefit from a compound index [${t.join(`+`)}]`);var i=this.schema.idxByName;function s(e,t){return nr(e,t)===0}var c=t.reduce(function(t,n){var r=t[0],a=t[1],c=i[n],l=e[n];return[r||c,r||!c?X(a,c&&c.multi?function(e){var t=S(e,n);return o(t)&&t.some(function(e){return s(l,e)})}:function(e){return s(l,S(e,n))}):a]},[null,null]),l=c[0],u=c[1];return l?this.where(l.name).equals(e[l.keyPath]).filter(u):n?this.filter(u):this.where(t).equals(``)},e.prototype.filter=function(e){return this.toCollection().and(e)},e.prototype.count=function(e){return this.toCollection().count(e)},e.prototype.offset=function(e){return this.toCollection().offset(e)},e.prototype.limit=function(e){return this.toCollection().limit(e)},e.prototype.each=function(e){return this.toCollection().each(e)},e.prototype.toArray=function(e){return this.toCollection().toArray(e)},e.prototype.toCollection=function(){return new this.db.Collection(new this.db.WhereClause(this))},e.prototype.orderBy=function(e){return new this.db.Collection(new this.db.WhereClause(this,o(e)?`[${e.join(`+`)}]`:e))},e.prototype.reverse=function(){return this.toCollection().reverse()},e.prototype.mapToClass=function(e){var n=this,r=n.db,i=n.name;this.schema.mappedClass=e,e.prototype instanceof tr&&(e=function(e){t(n,e);function n(){return e!==null&&e.apply(this,arguments)||this}return Object.defineProperty(n.prototype,"db",{get:function(){return r},enumerable:!1,configurable:!0}),n.prototype.table=function(){return i},n}(e));for(var a=new Set,o=e.prototype;o;o=c(o))Object.getOwnPropertyNames(o).forEach(function(e){return a.add(e)});var s=function(t){if(!t)return t;var n=Object.create(e.prototype);for(var r in t)if(!a.has(r))try{n[r]=t[r]}catch{}return n};return this.schema.readHook&&this.hook.reading.unsubscribe(this.schema.readHook),this.schema.readHook=s,this.hook(`reading`,s),e},e.prototype.defineClass=function(){return this.mapToClass(function(e){s(this,e)})},e.prototype.add=function(e,t){var n=this,r=this.schema.primKey,i=r.auto,a=r.keyPath,o=e;return a&&i&&(o=er(a)(e)),this._trans(`readwrite`,function(e){return n.core.mutate({trans:e,type:`add`,keys:t==null?null:[t],values:[o]})}).then(function(e){return e.numFailures?H.reject(e.failures[0]):e.lastResult}).then(function(t){if(a)try{C(e,a,t)}catch{}return t})},e.prototype.upsert=function(e,t){var n=this,r=this.schema.primKey.keyPath;return this._trans(`readwrite`,function(i){return n.core.get({trans:i,key:e}).then(function(a){var o=a??{};return lr(o,t),r&&C(o,r,e),n.core.mutate({trans:i,type:`put`,values:[o],keys:[e],upsert:!0,updates:{keys:[e],changeSpecs:[t]}}).then(function(e){return e.numFailures?H.reject(e.failures[0]):!!a})})})},e.prototype.update=function(e,t){if(typeof e==`object`&&!o(e)){var n=S(e,this.schema.primKey.keyPath);return n===void 0?vn(new F.InvalidArgument(`Given object does not contain its primary key`)):this.where(`:id`).equals(n).modify(t)}return this.where(`:id`).equals(e).modify(t)},e.prototype.put=function(e,t){var n=this,r=this.schema.primKey,i=r.auto,a=r.keyPath,o=e;return a&&i&&(o=er(a)(e)),this._trans(`readwrite`,function(e){return n.core.mutate({trans:e,type:`put`,values:[o],keys:t==null?null:[t]})}).then(function(e){return e.numFailures?H.reject(e.failures[0]):e.lastResult}).then(function(t){if(a)try{C(e,a,t)}catch{}return t})},e.prototype.delete=function(e){var t=this;return this._trans(`readwrite`,function(n){return t.core.mutate({trans:n,type:`delete`,keys:[e]}).then(function(n){return sr(t,[e],n)}).then(function(e){return e.numFailures?H.reject(e.failures[0]):void 0})})},e.prototype.clear=function(){var e=this;return this._trans(`readwrite`,function(t){return e.core.mutate({trans:t,type:`deleteRange`,range:En}).then(function(t){return sr(e,null,t)})}).then(function(e){return e.numFailures?H.reject(e.failures[0]):void 0})},e.prototype.bulkGet=function(e){var t=this;return this._trans(`readonly`,function(n){return t.core.getMany({keys:e,trans:n}).then(function(e){return e.map(function(e){return t.hook.reading.fire(e)})})})},e.prototype.bulkAdd=function(e,t,n){var r=this,i=Array.isArray(t)?t:void 0;n||=i?void 0:t;var a=n?n.allKeys:void 0;return this._trans(`readwrite`,function(t){var n=r.schema.primKey,o=n.auto,s=n.keyPath;if(s&&i)throw new F.InvalidArgument(`bulkAdd(): keys argument invalid on tables with inbound keys`);if(i&&i.length!==e.length)throw new F.InvalidArgument(`Arguments objects and keys must have the same length`);var c=e.length,l=s&&o?e.map(er(s)):e;return r.core.mutate({trans:t,type:`add`,keys:i,values:l,wantResults:a}).then(function(e){var t=e.numFailures,n=e.results,i=e.lastResult,o=e.failures,s=a?n:i;if(t===0)return s;throw new pe(`${r.name}.bulkAdd(): ${t} of ${c} operations failed`,o)})})},e.prototype.bulkPut=function(e,t,n){var r=this,i=Array.isArray(t)?t:void 0;n||=i?void 0:t;var a=n?n.allKeys:void 0;return this._trans(`readwrite`,function(t){var n=r.schema.primKey,o=n.auto,s=n.keyPath;if(s&&i)throw new F.InvalidArgument(`bulkPut(): keys argument invalid on tables with inbound keys`);if(i&&i.length!==e.length)throw new F.InvalidArgument(`Arguments objects and keys must have the same length`);var c=e.length,l=s&&o?e.map(er(s)):e;return r.core.mutate({trans:t,type:`put`,keys:i,values:l,wantResults:a}).then(function(e){var t=e.numFailures,n=e.results,i=e.lastResult,o=e.failures,s=a?n:i;if(t===0)return s;throw new pe(`${r.name}.bulkPut(): ${t} of ${c} operations failed`,o)})})},e.prototype.bulkUpdate=function(e){var t=this,n=e.map(function(e){return e.key}),r=e.map(function(e){return e.changes}),i=[];return this._trans(`readwrite`,function(a){var o=t.core;return o.getMany({trans:a,keys:n,cache:`clone`}).then(function(s){var c=o.schema.primaryKey,l=c.outbound,u=c.extractKey,d=[],f=[];e.forEach(function(e,t){var n=e.key,r=e.changes,a=s[t];if(a){for(var o=0,c=Object.keys(r);o<c.length;o++){var p=c[o];C(a,p,r[p])}if(!l&&nr(u(a),n)!==0)throw new F.Constraint(`Cannot update primary key in bulkUpdate()`);i.push(t),d.push(n),f.push(a)}});var p=d.length;return o.mutate({trans:a,type:`put`,keys:d,values:f,updates:{keys:n,changeSpecs:r}}).then(function(e){var n=e.numFailures,r=e.failures;if(n===0)return p;for(var a=0,o=Object.keys(r);a<o.length;a++){var s=o[a],c=i[Number(s)];if(c!=null){var l=r[s];delete r[s],r[c]=l}}throw new pe(`${t.name}.bulkUpdate(): ${n} of ${p} operations failed`,r)})})})},e.prototype.bulkDelete=function(e){var t=this,n=e.length;return this._trans(`readwrite`,function(n){return t.core.mutate({trans:n,type:`delete`,keys:e}).then(function(n){return sr(t,e,n)})}).then(function(e){var r=e.numFailures,i=e.lastResult,a=e.failures;if(r===0)return i;throw new pe(`${t.name}.bulkDelete(): ${r} of ${n} operations failed`,a)})},e}();function dr(e){var t={},n=function(n,r){if(r){for(var i=arguments.length,a=Array(i-1);--i;)a[i-1]=arguments[i];return t[n].subscribe.apply(null,a),e}if(typeof n==`string`)return t[n]};n.addEventType=s;for(var r=1,i=arguments.length;r<i;++r)s(arguments[r]);return n;function s(e,r,i){if(typeof e==`object`)return c(e);r||=we,i||=I;var a={subscribers:[],fire:i,subscribe:function(e){a.subscribers.indexOf(e)===-1&&(a.subscribers.push(e),a.fire=r(a.fire,e))},unsubscribe:function(e){a.subscribers=a.subscribers.filter(function(t){return t!==e}),a.fire=a.subscribers.reduce(r,i)}};return t[e]=n[e]=a,a}function c(e){a(e).forEach(function(t){var n=e[t];if(o(n))s(t,e[t][0],e[t][1]);else if(n===`asap`)var r=s(t,ve,function(){for(var e=arguments.length,t=Array(e);e--;)t[e]=arguments[e];r.subscribers.forEach(function(e){x(function(){e.apply(null,t)})})});else throw new F.InvalidArgument(`Invalid event config`)})}}function fr(e,t){return m(t).from({prototype:e}),t}function pr(e){return fr(ur.prototype,function(t,n,r){this.db=e,this._tx=r,this.name=t,this.schema=n,this.hook=e._allTables[t]?e._allTables[t].hook:dr(null,{creating:[xe,I],reading:[ye,ve],updating:[Ce,I],deleting:[Se,I]})})}function mr(e,t){return!(e.filter||e.algorithm||e.or)&&(t?e.justLimit:!e.replayFilter)}function hr(e,t){e.filter=X(e.filter,t)}function gr(e,t,n){var r=e.replayFilter;e.replayFilter=r?function(){return X(r(),t())}:t,e.justLimit=n&&!r}function _r(e,t){if(e.isPrimKey)return t.primaryKey;var n=t.getIndexByKeyPath(e.index);if(!n)throw new F.Schema(`KeyPath `+e.index+` on object store `+t.name+` is not indexed`);return n}function vr(e,t,n){var r=_r(e,t.schema);return t.openCursor({trans:n,values:!e.keysOnly,reverse:e.dir===`prev`,unique:!!e.unique,query:{index:r,range:e.range}})}function yr(e,t,n,r){var i=e.replayFilter?X(e.filter,e.replayFilter()):e.filter;if(e.or){var a={},o=function(e,n,r){if(!i||i(n,r,function(e){return n.stop(e)},function(e){return n.fail(e)})){var o=n.primaryKey,s=``+o;s===`[object ArrayBuffer]`&&(s=``+new Uint8Array(o)),u(a,s)||(a[s]=!0,t(e,n,r))}};return Promise.all([e.or._iterate(o,n),br(vr(e,r,n),e.algorithm,o,!e.keysOnly&&e.valueMapper)])}return br(vr(e,r,n),X(e.algorithm,i),t,!e.keysOnly&&e.valueMapper)}function br(e,t,n,r){var i=U(r?function(e,t,i){return n(r(e),t,i)}:n);return e.then(function(e){if(e)return e.start(function(){var n=function(){return e.continue()};(!t||t(e,function(e){return n=e},function(t){e.stop(t),n=I},function(t){e.fail(t),n=I}))&&i(e.value,e,function(e){return n=e}),n()})})}var xr=function(){function e(){}return e.prototype._read=function(e,t){var n=this._ctx;return n.error?n.table._trans(null,vn.bind(null,n.error)):n.table._trans(`readonly`,e).then(t)},e.prototype._write=function(e){var t=this._ctx;return t.error?t.table._trans(null,vn.bind(null,t.error)):t.table._trans(`readwrite`,e,`locked`)},e.prototype._addAlgorithm=function(e){var t=this._ctx;t.algorithm=X(t.algorithm,e)},e.prototype._iterate=function(e,t){return yr(this._ctx,e,t,this._ctx.table.core)},e.prototype.clone=function(e){var t=Object.create(this.constructor.prototype),n=Object.create(this._ctx);return e&&s(n,e),t._ctx=n,t},e.prototype.raw=function(){return this._ctx.valueMapper=null,this},e.prototype.each=function(e){var t=this._ctx;return this._read(function(n){return yr(t,e,n,t.table.core)})},e.prototype.count=function(e){var t=this;return this._read(function(e){var n=t._ctx,r=n.table.core;if(mr(n,!0))return r.count({trans:e,query:{index:_r(n,r.schema),range:n.range}}).then(function(e){return Math.min(e,n.limit)});var i=0;return yr(n,function(){return++i,!1},e,r).then(function(){return i})}).then(e)},e.prototype.sortBy=function(e,t){var n=e.split(`.`).reverse(),r=n[0],i=n.length-1;function a(e,t){return t?a(e[n[t]],t-1):e[r]}var o=this._ctx.dir===`next`?1:-1;function s(e,t){return nr(a(e,i),a(t,i))*o}return this.toArray(function(e){return e.slice().sort(s)}).then(t)},e.prototype.toArray=function(e){var t=this;return this._read(function(e){var n=t._ctx;if(mr(n,!0)&&n.limit>0){var r=n.valueMapper,i=_r(n,n.table.core.schema);return n.table.core.query({trans:e,limit:n.limit,values:!0,direction:n.dir===`prev`?`prev`:void 0,query:{index:i,range:n.range}}).then(function(e){var t=e.result;return r?t.map(r):t})}var a=[];return yr(n,function(e){return a.push(e)},e,n.table.core).then(function(){return a})},e)},e.prototype.offset=function(e){var t=this._ctx;return e<=0||(t.offset+=e,mr(t)?gr(t,function(){var t=e;return function(e,n){return t===0?!0:t===1?(--t,!1):(n(function(){e.advance(t),t=0}),!1)}}):gr(t,function(){var t=e;return function(){return--t<0}})),this},e.prototype.limit=function(e){return this._ctx.limit=Math.min(this._ctx.limit,e),gr(this._ctx,function(){var t=e;return function(e,n,r){return--t<=0&&n(r),t>=0}},!0),this},e.prototype.until=function(e,t){return hr(this._ctx,function(n,r,i){return!e(n.value)||(r(i),t)}),this},e.prototype.first=function(e){return this.limit(1).toArray(function(e){return e[0]}).then(e)},e.prototype.last=function(e){return this.reverse().first(e)},e.prototype.filter=function(e){return hr(this._ctx,function(t){return e(t.value)}),function(e,t){e.isMatch=X(e.isMatch,t)}(this._ctx,e),this},e.prototype.and=function(e){return this.filter(e)},e.prototype.or=function(e){return new this.db.WhereClause(this._ctx.table,e,this)},e.prototype.reverse=function(){return this._ctx.dir=this._ctx.dir===`prev`?`next`:`prev`,this._ondirectionchange&&this._ondirectionchange(this._ctx.dir),this},e.prototype.desc=function(){return this.reverse()},e.prototype.eachKey=function(e){var t=this._ctx;return t.keysOnly=!t.isMatch,this.each(function(t,n){e(n.key,n)})},e.prototype.eachUniqueKey=function(e){return this._ctx.unique=`unique`,this.eachKey(e)},e.prototype.eachPrimaryKey=function(e){var t=this._ctx;return t.keysOnly=!t.isMatch,this.each(function(t,n){e(n.primaryKey,n)})},e.prototype.keys=function(e){var t=this._ctx;t.keysOnly=!t.isMatch;var n=[];return this.each(function(e,t){n.push(t.key)}).then(function(){return n}).then(e)},e.prototype.primaryKeys=function(e){var t=this._ctx;if(mr(t,!0)&&t.limit>0)return this._read(function(e){var n=_r(t,t.table.core.schema);return t.table.core.query({trans:e,values:!1,limit:t.limit,direction:t.dir===`prev`?`prev`:void 0,query:{index:n,range:t.range}})}).then(function(e){return e.result}).then(e);t.keysOnly=!t.isMatch;var n=[];return this.each(function(e,t){n.push(t.primaryKey)}).then(function(){return n}).then(e)},e.prototype.uniqueKeys=function(e){return this._ctx.unique=`unique`,this.keys(e)},e.prototype.firstKey=function(e){return this.limit(1).keys(function(e){return e[0]}).then(e)},e.prototype.lastKey=function(e){return this.reverse().firstKey(e)},e.prototype.distinct=function(){var e=this._ctx,t=e.index&&e.table.schema.idxByName[e.index];if(!t||!t.multi)return this;var n={};return hr(this._ctx,function(e){var t=e.primaryKey.toString(),r=u(n,t);return n[t]=!0,!r}),this},e.prototype.modify=function(e){var t=this,n=this._ctx;return this._write(function(r){var i=typeof e==`function`?e:function(t){return lr(t,e)},o=n.table.core,s=o.schema.primaryKey,c=s.outbound,l=s.extractKey,u=200,d=t.db._options.modifyChunkSize;d&&(u=typeof d==`object`?d[o.name]||d[`*`]||200:d);var f=[],p=0,m=[],h=function(e,t){var n=t.failures,r=t.numFailures;p+=e-r;for(var i=0,o=a(n);i<o.length;i++){var s=o[i];f.push(n[s])}},g=e===Sr;return t.clone().primaryKeys().then(function(t){var a=mr(n)&&n.limit===1/0&&(typeof e!=`function`||g)&&{index:n.index,range:n.range},s=function(d){var f=Math.min(u,t.length-d),p=t.slice(d,d+f);return(g?Promise.resolve([]):o.getMany({trans:r,keys:p,cache:`immutable`})).then(function(m){var _=[],v=[],y=c?[]:null,b=g?p:[];if(!g)for(var x=0;x<f;++x){var S=m[x],C={value:j(S),primKey:t[d+x]};i.call(C,C.value,C)!==!1&&(C.value==null?b.push(t[d+x]):!c&&nr(l(S),l(C.value))!==0?(b.push(t[d+x]),_.push(C.value)):(v.push(C.value),c&&y.push(t[d+x])))}return Promise.resolve(_.length>0&&o.mutate({trans:r,type:`add`,values:_}).then(function(e){for(var t in e.failures)b.splice(parseInt(t),1);h(_.length,e)})).then(function(){return(v.length>0||a&&typeof e==`object`)&&o.mutate({trans:r,type:`put`,keys:y,values:v,criteria:a,changeSpec:typeof e!=`function`&&e,isAdditionalChunk:d>0}).then(function(e){return h(v.length,e)})}).then(function(){return(b.length>0||a&&g)&&o.mutate({trans:r,type:`delete`,keys:b,criteria:a,isAdditionalChunk:d>0}).then(function(e){return sr(n.table,b,e)}).then(function(e){return h(b.length,e)})}).then(function(){return t.length>d+f&&s(d+u)})})};return s(0).then(function(){if(f.length>0)throw new fe(`Error modifying one or more objects`,f,p,m);return t.length})})})},e.prototype.delete=function(){var e=this._ctx,t=e.range;return mr(e)&&!e.table.schema.yProps&&(e.isPrimKey||t.type===3)?this._write(function(n){var r=e.table.core.schema.primaryKey,i=t;return e.table.core.count({trans:n,query:{index:r,range:i}}).then(function(t){return e.table.core.mutate({trans:n,type:`deleteRange`,range:i}).then(function(e){var n=e.failures,r=e.numFailures;if(r)throw new fe(`Could not delete some values`,Object.keys(n).map(function(e){return n[e]}),t-r);return t-r})})}):this.modify(Sr)},e}(),Sr=function(e,t){return t.value=null};function Cr(e){return fr(xr.prototype,function(t,n){this.db=e;var r=En,i=null;if(n)try{r=n()}catch(e){i=e}var a=t._ctx,o=a.table,s=o.hook.reading.fire;this._ctx={table:o,index:a.index,isPrimKey:!a.index||o.schema.primKey.keyPath&&a.index===o.schema.primKey.name,range:r,keysOnly:!1,dir:`next`,unique:``,algorithm:null,filter:null,replayFilter:null,justLimit:!0,isMatch:null,offset:0,limit:1/0,error:i,or:a.or,valueMapper:s===ve?null:s}})}function wr(e,t){return e<t?-1:e===t?0:1}function Tr(e,t){return e>t?-1:e===t?0:1}function Er(e,t,n){var r=e instanceof ai?new e.Collection(e):e;return r._ctx.error=n?new n(t):TypeError(t),r}function ei(e){var t=new e.Collection(e,function(){return ii(``)});return t._addAlgorithm(function(){return!1}),t}function ti(e,t,n,r,i,a){for(var o=Math.min(e.length,r.length),s=-1,c=0;c<o;++c){var l=t[c];if(l!==r[c])return i(e[c],n[c])<0?e.substr(0,c)+n[c]+n.substr(c+1):i(e[c],r[c])<0?e.substr(0,c)+r[c]+n.substr(c+1):s>=0?e.substr(0,s)+t[s]+n.substr(s+1):null;i(e[c],l)<0&&(s=c)}return o<r.length&&a===`next`?e+n.substr(e.length):o<e.length&&a===`prev`?e.substr(0,n.length):s<0?null:e.substr(0,s)+r[s]+n.substr(s+1)}function ni(e,t,n,r){var i,a,o,s,c,l,u,d=n.length;if(!n.every(function(e){return typeof e==`string`}))return Er(e,Sn);function f(e){i=e===`next`?function(e){return e.toUpperCase()}:function(e){return e.toLowerCase()},a=e===`next`?function(e){return e.toLowerCase()}:function(e){return e.toUpperCase()},o=e===`next`?wr:Tr;var t=n.map(function(e){return{lower:a(e),upper:i(e)}}).sort(function(e,t){return o(e.lower,t.lower)});s=t.map(function(e){return e.upper}),c=t.map(function(e){return e.lower}),l=e,u=e===`next`?``:r}f(`next`);var p=new e.Collection(e,function(){return ri(s[0],c[d-1]+r)});p._ondirectionchange=function(e){f(e)};var m=0;return p._addAlgorithm(function(e,n,r){var i=e.key;if(typeof i!=`string`)return!1;var f=a(i);if(t(f,c,m))return!0;for(var p=null,h=m;h<d;++h){var g=ti(i,f,s[h],c[h],o,l);g===null&&p===null?m=h+1:(p===null||o(p,g)>0)&&(p=g)}return n(p===null?r:function(){e.continue(p+u)}),!1}),p}function ri(e,t,n,r){return{type:2,lower:e,upper:t,lowerOpen:n,upperOpen:r}}function ii(e){return{type:1,lower:e,upper:e}}var ai=function(){function e(){}return Object.defineProperty(e.prototype,"Collection",{get:function(){return this._ctx.table.db.Collection},enumerable:!1,configurable:!0}),e.prototype.between=function(e,t,n,r){n=n!==!1,r=r===!0;try{return this._cmp(e,t)>0||this._cmp(e,t)===0&&(n||r)&&!(n&&r)?ei(this):new this.Collection(this,function(){return ri(e,t,!n,!r)})}catch{return Er(this,xn)}},e.prototype.equals=function(e){return e==null?Er(this,xn):new this.Collection(this,function(){return ii(e)})},e.prototype.above=function(e){return e==null?Er(this,xn):new this.Collection(this,function(){return ri(e,void 0,!0)})},e.prototype.aboveOrEqual=function(e){return e==null?Er(this,xn):new this.Collection(this,function(){return ri(e,void 0,!1)})},e.prototype.below=function(e){return e==null?Er(this,xn):new this.Collection(this,function(){return ri(void 0,e,!1,!0)})},e.prototype.belowOrEqual=function(e){return e==null?Er(this,xn):new this.Collection(this,function(){return ri(void 0,e)})},e.prototype.startsWith=function(e){return typeof e==`string`?this.between(e,e+bn,!0,!0):Er(this,Sn)},e.prototype.startsWithIgnoreCase=function(e){return e===``?this.startsWith(e):ni(this,function(e,t){return e.indexOf(t[0])===0},[e],bn)},e.prototype.equalsIgnoreCase=function(e){return ni(this,function(e,t){return e===t[0]},[e],``)},e.prototype.anyOfIgnoreCase=function(){var e=ie.apply(re,arguments);return e.length===0?ei(this):ni(this,function(e,t){return t.indexOf(e)!==-1},e,``)},e.prototype.startsWithAnyOfIgnoreCase=function(){var e=ie.apply(re,arguments);return e.length===0?ei(this):ni(this,function(e,t){return t.some(function(t){return e.indexOf(t)===0})},e,bn)},e.prototype.anyOf=function(){var e=this,t=ie.apply(re,arguments),n=this._cmp;try{t.sort(n)}catch{return Er(this,xn)}if(t.length===0)return ei(this);var r=new this.Collection(this,function(){return ri(t[0],t[t.length-1])});r._ondirectionchange=function(r){n=r===`next`?e._ascending:e._descending,t.sort(n)};var i=0;return r._addAlgorithm(function(e,r,a){for(var o=e.key;n(o,t[i])>0;)if(++i===t.length)return r(a),!1;return n(o,t[i])===0||(r(function(){e.continue(t[i])}),!1)}),r},e.prototype.notEqual=function(e){return this.inAnyRange([[J,e],[e,this.db._maxKey]],{includeLowers:!1,includeUppers:!1})},e.prototype.noneOf=function(){var e=ie.apply(re,arguments);if(e.length===0)return new this.Collection(this);try{e.sort(this._ascending)}catch{return Er(this,xn)}var t=e.reduce(function(e,t){return e?e.concat([[e[e.length-1][1],t]]):[[J,t]]},null);return t.push([e[e.length-1],this.db._maxKey]),this.inAnyRange(t,{includeLowers:!1,includeUppers:!1})},e.prototype.inAnyRange=function(e,t){var n=this,r=this._cmp,i=this._ascending,a=this._descending,o=this._min,s=this._max;if(e.length===0)return ei(this);if(!e.every(function(e){return e[0]!==void 0&&e[1]!==void 0&&i(e[0],e[1])<=0}))return Er(this,`First argument to inAnyRange() must be an Array of two-value Arrays [lower,upper] where upper must not be lower than lower`,F.InvalidArgument);var c=!t||t.includeLowers!==!1,l=t&&t.includeUppers===!0;function u(e,t){for(var n=0,i=e.length;n<i;++n){var a=e[n];if(r(t[0],a[1])<0&&r(t[1],a[0])>0){a[0]=o(a[0],t[0]),a[1]=s(a[1],t[1]);break}}return n===i&&e.push(t),e}var d=i;function f(e,t){return d(e[0],t[0])}var p;try{(p=e.reduce(u,[])).sort(f)}catch{return Er(this,xn)}var m=0,h=l?function(e){return i(e,p[m][1])>0}:function(e){return i(e,p[m][1])>=0},g=c?function(e){return a(e,p[m][0])>0}:function(e){return a(e,p[m][0])>=0},_=h,v=new this.Collection(this,function(){return ri(p[0][0],p[p.length-1][1],!c,!l)});return v._ondirectionchange=function(e){e===`next`?(_=h,d=i):(_=g,d=a),p.sort(f)},v._addAlgorithm(function(e,t,r){for(var a=e.key;_(a);)if(++m===p.length)return t(r),!1;return!h(a)&&!g(a)||(n._cmp(a,p[m][1])===0||n._cmp(a,p[m][0])===0||t(function(){d===i?e.continue(p[m][0]):e.continue(p[m][1])}),!1)}),v},e.prototype.startsWithAnyOf=function(){var e=ie.apply(re,arguments);return e.every(function(e){return typeof e==`string`})?e.length===0?ei(this):this.inAnyRange(e.map(function(e){return[e,e+bn]})):Er(this,`startsWithAnyOf() only works with strings`)},e}();function oi(e){return fr(ai.prototype,function(t,n,r){if(this.db=e,this._ctx={table:t,index:n===`:id`?null:n,or:r},this._cmp=this._ascending=nr,this._descending=function(e,t){return nr(t,e)},this._max=function(e,t){return nr(e,t)>0?e:t},this._min=function(e,t){return nr(e,t)<0?e:t},this._IDBKeyRange=e._deps.IDBKeyRange,!this._IDBKeyRange)throw new F.MissingAPI})}function si(e){return U(function(t){return ci(t),e(t.target.error),!1})}function ci(e){e.stopPropagation&&e.stopPropagation(),e.preventDefault&&e.preventDefault()}var li=`storagemutated`,ui=`x-storagemutated-1`,di=dr(null,li),fi=function(){function e(){}return e.prototype._lock=function(){return b(!V.global),++this._reculock,this._reculock===1&&!V.global&&(V.lockOwnerFor=this),this},e.prototype._unlock=function(){if(b(!V.global),--this._reculock===0)for(V.global||(V.lockOwnerFor=null);this._blockedFuncs.length>0&&!this._locked();){var e=this._blockedFuncs.shift();try{hn(e[1],e[0])}catch{}}return this},e.prototype._locked=function(){return this._reculock&&V.lockOwnerFor!==this},e.prototype.create=function(e){var t=this;if(!this.mode)return this;var n=this.db.idbdb,r=this.db._state.dbOpenError;if(b(!this.idbtrans),!e&&!n)switch(r&&r.name){case`DatabaseClosedError`:throw new F.DatabaseClosed(r);case`MissingAPIError`:throw new F.MissingAPI(r.message,r);default:throw new F.OpenFailed(r)}if(!this.active)throw new F.TransactionInactive;return b(this._completion._state===null),e=this.idbtrans=e||(this.db.core?this.db.core.transaction(this.storeNames,this.mode,{durability:this.chromeTransactionDurability}):n.transaction(this.storeNames,this.mode,{durability:this.chromeTransactionDurability})),e.onerror=U(function(n){ci(n),t._reject(e.error)}),e.onabort=U(function(n){ci(n),t.active&&t._reject(new F.Abort(e.error)),t.active=!1,t.on(`abort`).fire(n)}),e.oncomplete=U(function(){t.active=!1,t._resolve(),`mutatedParts`in e&&di.storagemutated.fire(e.mutatedParts)}),this},e.prototype._promise=function(e,t,n){var r=this;if(e===`readwrite`&&this.mode!==`readwrite`)return vn(new F.ReadOnly(`Transaction is readonly`));if(!this.active)return vn(new F.TransactionInactive);if(this._locked())return new H(function(i,a){r._blockedFuncs.push([function(){r._promise(e,t,n).then(i,a)},V])});if(n)return cn(function(){var e=new H(function(e,n){r._lock();var i=t(e,n,r);i&&i.then&&i.then(e,n)});return e.finally(function(){return r._unlock()}),e._lib=!0,e});var i=new H(function(e,n){var i=t(e,n,r);i&&i.then&&i.then(e,n)});return i._lib=!0,i},e.prototype._root=function(){return this.parent?this.parent._root():this},e.prototype.waitFor=function(e){var t=this._root(),n=H.resolve(e);if(t._waitingFor)t._waitingFor=t._waitingFor.then(function(){return n});else{t._waitingFor=n,t._waitingQueue=[];var r=t.idbtrans.objectStore(t.storeNames[0]);(function e(){for(++t._spinCount;t._waitingQueue.length;)t._waitingQueue.shift()();t._waitingFor&&(r.get(-1/0).onsuccess=e)})()}var i=t._waitingFor;return new H(function(e,r){n.then(function(n){return t._waitingQueue.push(U(e.bind(null,n)))},function(e){return t._waitingQueue.push(U(r.bind(null,e)))}).finally(function(){t._waitingFor===i&&(t._waitingFor=null)})})},e.prototype.abort=function(){this.active&&(this.active=!1,this.idbtrans&&this.idbtrans.abort(),this._reject(new F.Abort))},e.prototype.table=function(e){var t=this._memoizedTables||={};if(u(t,e))return t[e];var n=this.schema[e];if(!n)throw new F.NotFound(`Table `+e+` not part of transaction`);var r=new this.db.Table(e,n,this);return r.core=this.db.core.table(e),t[e]=r,r},e}();function pi(e){return fr(fi.prototype,function(t,n,r,i,a){var o=this;t!==`readonly`&&n.forEach(function(e){var t=r[e]?.yProps;t&&(n=n.concat(t.map(function(e){return e.updatesTable})))}),this.db=e,this.mode=t,this.storeNames=n,this.schema=r,this.chromeTransactionDurability=i,this.idbtrans=null,this.on=dr(this,`complete`,`error`,`abort`),this.parent=a||null,this.active=!0,this._reculock=0,this._blockedFuncs=[],this._resolve=null,this._reject=null,this._waitingFor=null,this._waitingQueue=null,this._spinCount=0,this._completion=new H(function(e,t){o._resolve=e,o._reject=t}),this._completion.then(function(){o.active=!1,o.on.complete.fire()},function(e){var t=o.active;return o.active=!1,o.on.error.fire(e),o.parent?o.parent._reject(e):t&&o.idbtrans&&o.idbtrans.abort(),vn(e)})})}function mi(e,t,n,r,i,a,o,s){return{name:e,keyPath:t,unique:n,multi:r,auto:i,compound:a,src:(n&&!o?`&`:``)+(r?`*`:``)+(i?`++`:``)+hi(t),type:s}}function hi(e){return typeof e==`string`?e:e?`[`+[].join.call(e,`+`)+`]`:``}function gi(e,t,n){return{name:e,primKey:t,indexes:n,mappedClass:null,idxByName:function(e,t){return e.reduce(function(e,n,r){var i=t(n,r);return i&&(e[i[0]]=i[1]),e},{})}(n,function(e){return[e.name,e]})}}function _i(e){return e.length===1?e[0]:e}var vi=function(e){try{return e.only([[]]),vi=function(){return[[]]},[[]]}catch{return vi=function(){return bn},bn}};function yi(e){return e==null?function(){}:typeof e==`string`?function(e){return e.split(`.`).length===1?function(t){return t[e]}:function(t){return S(t,e)}}(e):function(t){return S(t,e)}}function bi(e){return[].slice.call(e)}var xi=0;function Si(e){return e==null?`:id`:typeof e==`string`?e:`[${e.join(`+`)}]`}function Ci(e,t,n){function r(e){if(e.type===3)return null;if(e.type===4)throw Error(`Cannot convert never type to IDBKeyRange`);var n=e.lower,r=e.upper,i=e.lowerOpen,a=e.upperOpen;return n===void 0?r===void 0?null:t.upperBound(r,!!a):r===void 0?t.lowerBound(n,!!i):t.bound(n,r,!!i,!!a)}function i(e){var t=e.name;return{name:t,schema:e,mutate:function(e){var n=e.trans,i=e.type,a=e.keys,o=e.values,s=e.range;return new Promise(function(e,c){e=U(e);var l=n.objectStore(t),u=l.keyPath==null,d=i===`put`||i===`add`;if(!d&&i!==`delete`&&i!==`deleteRange`)throw Error(`Invalid operation type: `+i);var f=(a||o||{length:1}).length;if(a&&o&&a.length!==o.length)throw Error(`Given keys array must have same length as given values array.`);if(f===0)return e({numFailures:0,failures:{},results:[],lastResult:void 0});var p,m=[],h=[],g=0,_=function(e){++g,ci(e)};if(i===`deleteRange`){if(s.type===4)return e({numFailures:g,failures:h,results:[],lastResult:void 0});s.type===3?m.push(p=l.clear()):m.push(p=l.delete(r(s)))}else{var v=d?u?[o,a]:[o,null]:[a,null],y=v[0],b=v[1];if(d)for(var x=0;x<f;++x)m.push(p=b&&b[x]!==void 0?l[i](y[x],b[x]):l[i](y[x])),p.onerror=_;else for(var x=0;x<f;++x)m.push(p=l[i](y[x])),p.onerror=_}var S=function(t){var n=t.target.result;m.forEach(function(e,t){return e.error!=null&&(h[t]=e.error)}),e({numFailures:g,failures:h,results:i===`delete`?a:m.map(function(e){return e.result}),lastResult:n})};p.onerror=function(e){_(e),S(e)},p.onsuccess=S})},getMany:function(e){var n=e.trans,r=e.keys;return new Promise(function(e,i){e=U(e);for(var a=n.objectStore(t),o=r.length,s=Array(o),c=0,l=0,u,d=function(t){var n=t.target;s[n._pos]=n.result,++l===c&&e(s)},f=si(i),p=0;p<o;++p)r[p]!=null&&(u=a.get(r[p]),u._pos=p,u.onsuccess=d,u.onerror=f,++c);c===0&&e(s)})},get:function(e){var n=e.trans,r=e.key;return new Promise(function(e,i){e=U(e);var a=n.objectStore(t).get(r);a.onsuccess=function(t){return e(t.target.result)},a.onerror=si(i)})},query:function(e,n){return function(i){return new Promise(function(a,o){a=U(a);var s=i.trans,c=i.values,l=i.limit,u=i.query,d=i.direction??`next`,f=l===1/0?void 0:l,p=u.index,m=u.range,h=s.objectStore(t),g=p.isPrimaryKey?h:h.index(p.name),_=r(m);if(l===0)return a({result:[]});if(n){var v={query:_,count:f,direction:d},y=c?g.getAll(v):g.getAllKeys(v);y.onsuccess=function(e){return a({result:e.target.result})},y.onerror=si(o)}else if(e&&d===`next`){var y=c?g.getAll(_,f):g.getAllKeys(_,f);y.onsuccess=function(e){return a({result:e.target.result})},y.onerror=si(o)}else{var b=0,x=c||!(`openKeyCursor`in g)?g.openCursor(_,d):g.openKeyCursor(_,d),S=[];x.onsuccess=function(){var e=x.result;if(!e||(S.push(c?e.value:e.primaryKey),++b===l))return a({result:S});e.continue()},x.onerror=si(o)}})}}(c,l),openCursor:function(e){var n=e.trans,i=e.values,a=e.query,o=e.reverse,s=e.unique;return new Promise(function(e,c){e=U(e);var l=a.index,u=a.range,d=n.objectStore(t),f=l.isPrimaryKey?d:d.index(l.name),p=o?s?`prevunique`:`prev`:s?`nextunique`:`next`,m=i||!(`openKeyCursor`in f)?f.openCursor(r(u),p):f.openKeyCursor(r(u),p);m.onerror=si(c),m.onsuccess=U(function(t){var r=m.result;if(!r)e(null);else{r.___id=++xi,r.done=!1;var i=r.continue.bind(r),a=r.continuePrimaryKey;a&&=a.bind(r);var o=r.advance.bind(r),s=function(){throw Error(`Cursor not started`)},l=function(){throw Error(`Cursor not stopped`)};r.trans=n,r.stop=r.continue=r.continuePrimaryKey=r.advance=s,r.fail=U(c),r.next=function(){var e=this,t=1;return this.start(function(){return t--?e.continue():e.stop()}).then(function(){return e})},r.start=function(e){var t=new Promise(function(e,t){e=U(e),m.onerror=si(t),r.fail=t,r.stop=function(t){r.stop=r.continue=r.continuePrimaryKey=r.advance=l,e(t)}}),n=function(){if(m.result)try{e()}catch(e){r.fail(e)}else r.done=!0,r.start=function(){throw Error(`Cursor behind last entry`)},r.stop()};return m.onsuccess=U(function(e){m.onsuccess=n,n()}),r.continue=i,r.continuePrimaryKey=a,r.advance=o,n(),t},e(r)}},c)})},count:function(e){var n=e.query,i=e.trans,a=n.index,o=n.range;return new Promise(function(e,n){var s=i.objectStore(t),c=a.isPrimaryKey?s:s.index(a.name),l=r(o),u=l?c.count(l):c.count();u.onsuccess=U(function(t){return e(t.target.result)}),u.onerror=si(n)})}}}var a=function(e,t){var n=bi(e.objectStoreNames),r=n.length>0?t.objectStore(n[0]):{};return{schema:{name:e.name,tables:n.map(function(e){return t.objectStore(e)}).map(function(e){var t=e.keyPath,n=e.autoIncrement,r=o(t),i=t==null,a={},s={name:e.name,primaryKey:{name:null,isPrimaryKey:!0,outbound:i,compound:r,keyPath:t,autoIncrement:n,unique:!0,extractKey:yi(t)},indexes:bi(e.indexNames).map(function(t){return e.index(t)}).map(function(e){var t=e.name,n=e.unique,r=e.multiEntry,i=e.keyPath,s={name:t,compound:o(i),keyPath:i,unique:n,multiEntry:r,extractKey:yi(i)};return a[Si(i)]=s,s}),getIndexByKeyPath:function(e){return a[Si(e)]}};return a[`:id`]=s.primaryKey,t!=null&&(a[Si(t)]=s.primaryKey),s})},hasGetAll:n.length>0&&`getAll`in r&&!(typeof navigator<`u`&&/Safari/.test(navigator.userAgent)&&!/(Chrome\/|Edge\/)/.test(navigator.userAgent)&&[].concat(navigator.userAgent.match(/Safari\/(\d*)/))[1]<604),hasIdb3Features:`getAllRecords`in r}}(e,n),s=a.schema,c=a.hasGetAll,l=a.hasIdb3Features,u=s.tables.map(function(e){return i(e)}),d={};return u.forEach(function(e){return d[e.name]=e}),{stack:`dbcore`,transaction:e.transaction.bind(e),table:function(e){if(!d[e])throw Error(`Table '${e}' not found`);return d[e]},MIN_KEY:-1/0,MAX_KEY:vi(t),schema:s}}function wi(e,t,r,i){var a=r.IDBKeyRange;return r.indexedDB,{dbcore:function(e,t){return t.reduce(function(e,t){var r=t.create;return n(n({},e),r(e))},e)}(Ci(t,a,i),e.dbcore)}}function Ti(e,t){var n=t.db;e.core=wi(e._middlewares,n,e._deps,t).dbcore,e.tables.forEach(function(t){var n=t.name;e.core.schema.tables.some(function(e){return e.name===n})&&(t.core=e.core.table(n),e[n]instanceof e.Table&&(e[n].core=t.core))})}function Ei(e,t,n,r){n.forEach(function(n){var i=r[n];t.forEach(function(t){var r=g(t,n);(!r||`value`in r&&r.value===void 0)&&(t===e.Transaction.prototype||t instanceof e.Transaction?p(t,n,{get:function(){return this.table(n)},set:function(e){f(this,n,{value:e,writable:!0,configurable:!0,enumerable:!0})}}):t[n]=new e.Table(n,i))})})}function ea(e,t){t.forEach(function(t){for(var n in t)t[n]instanceof e.Table&&delete t[n]})}function ta(e,t){return e._cfg.version-t._cfg.version}function na(e,t,n,r){var i=e._dbSchema;n.objectStoreNames.contains(`$meta`)&&!i.$meta&&(i.$meta=gi(`$meta`,pa(``)[0],[]),e._storeNames.push(`$meta`));var o=e._createTransaction(`readwrite`,e._storeNames,i);o.create(n),o._completion.catch(r);var s=o._reject.bind(o),c=V.transless||V;cn(function(){if(V.trans=o,V.transless=c,t===0)a(i).forEach(function(e){oa(n,e,i[e].primKey,i[e].indexes)}),Ti(e,n),H.follow(function(){return e.on.populate.fire(o)}).catch(s);else return Ti(e,n),function(e,t,n){return t.storeNames.includes(`$meta`)?t.table(`$meta`).get(`version`).then(function(e){return e??n}):H.resolve(n)}(e,o,t).then(function(t){return ia(e,t,o,n)}).catch(s)})}function ra(e,t){sa(e._dbSchema,t),t.db.version%10==0&&!t.objectStoreNames.contains(`$meta`)&&t.db.createObjectStore(`$meta`).add(Math.ceil(t.db.version/10-1),`version`);var n=la(e,e.idbdb,t);fa(e,e._dbSchema,t);for(var r=aa(n,e._dbSchema),i=function(e){if(e.change.length||e.recreate)return console.warn(`Unable to patch indexes of table ${e.name} because it has changes on the type of index or primary key.`),{value:void 0};var n=t.objectStore(e.name);e.add.forEach(function(t){Ee&&console.debug(`Dexie upgrade patch: Creating missing index ${e.name}.${t.src}`),ca(n,t)})},a=0,o=r.change;a<o.length;a++){var s=i(o[a]);if(typeof s==`object`)return s.value}}function ia(e,t,n,r){var i=[],o=e._versions,s=e._dbSchema=la(e,e.idbdb,r),c=o.filter(function(e){return e._cfg.version>=t});if(c.length===0)return H.resolve();c.forEach(function(o){i.push(function(){var i=s,c=o._cfg.dbschema;fa(e,i,r),fa(e,c,r),s=e._dbSchema=c;var l=aa(i,c);l.add.forEach(function(e){oa(r,e[0],e[1].primKey,e[1].indexes)}),l.change.forEach(function(e){if(e.recreate)throw new F.Upgrade(`Not yet support for changing primary key`);var t=r.objectStore(e.name);e.add.forEach(function(e){return ca(t,e)}),e.change.forEach(function(e){t.deleteIndex(e.name),ca(t,e)}),e.del.forEach(function(e){return t.deleteIndex(e)})});var u=o._cfg.contentUpgrade;if(u&&o._cfg.version>t){Ti(e,r),n._memoizedTables={};var d=w(c);l.del.forEach(function(e){d[e]=i[e]}),ea(e,[e.Transaction.prototype]),Ei(e,[e.Transaction.prototype],a(d),d),n.schema=d;var f=ae(u);f&&ln();var p,m=H.follow(function(){if((p=u(n))&&f){var e=un.bind(null,null);p.then(e,e)}});return p&&typeof p.then==`function`?H.resolve(p):m.then(function(){return p})}}),i.push(function(t){(function(e,t){[].slice.call(t.db.objectStoreNames).forEach(function(n){return e[n]==null&&t.db.deleteObjectStore(n)})})(o._cfg.dbschema,t),ea(e,[e.Transaction.prototype]),Ei(e,[e.Transaction.prototype],e._storeNames,e._dbSchema),n.schema=e._dbSchema}),i.push(function(t){e.idbdb.objectStoreNames.contains(`$meta`)&&(Math.ceil(e.idbdb.version/10)===o._cfg.version?(e.idbdb.deleteObjectStore(`$meta`),delete e._dbSchema.$meta,e._storeNames=e._storeNames.filter(function(e){return e!==`$meta`})):t.objectStore(`$meta`).put(o._cfg.version,`version`))})});function l(){return i.length?H.resolve(i.shift()(n.idbtrans)).then(l):H.resolve()}return l().then(function(){sa(s,r)})}function aa(e,t){var n={del:[],add:[],change:[]},r;for(r in e)t[r]||n.del.push(r);for(r in t){var i=e[r],a=t[r];if(!i)n.add.push([r,a]);else{var o={name:r,def:a,recreate:!1,del:[],add:[],change:[]};if(``+(i.primKey.keyPath||``)!=``+(a.primKey.keyPath||``)||i.primKey.auto!==a.primKey.auto)o.recreate=!0,n.change.push(o);else{var s=i.idxByName,c=a.idxByName,l=void 0;for(l in s)c[l]||o.del.push(l);for(l in c){var u=s[l],d=c[l];u?u.src!==d.src&&o.change.push(d):o.add.push(d)}(o.del.length>0||o.add.length>0||o.change.length>0)&&n.change.push(o)}}}return n}function oa(e,t,n,r){var i=e.db.createObjectStore(t,n.keyPath?{keyPath:n.keyPath,autoIncrement:n.auto}:{autoIncrement:n.auto});return r.forEach(function(e){return ca(i,e)}),i}function sa(e,t){a(e).forEach(function(n){t.db.objectStoreNames.contains(n)||(Ee&&console.debug(`Dexie: Creating missing table`,n),oa(t,n,e[n].primKey,e[n].indexes))})}function ca(e,t){e.createIndex(t.name,t.keyPath,{unique:t.unique,multiEntry:t.multi})}function la(e,t,n){var r={};return v(t.objectStoreNames,0).forEach(function(e){for(var t=n.objectStore(e),i=t.keyPath,a=mi(hi(i),i||``,!0,!1,!!t.autoIncrement,i&&typeof i!=`string`,!0),o=[],s=0;s<t.indexNames.length;++s){var c=t.index(t.indexNames[s]);i=c.keyPath;var l=mi(c.name,i,!!c.unique,!!c.multiEntry,!1,i&&typeof i!=`string`,!1);o.push(l)}r[e]=gi(e,a,o)}),r}function ua(e,t,n){e.verno=t.version/10;var r=e._dbSchema=la(e,t,n);e._storeNames=v(t.objectStoreNames,0),Ei(e,[e._allTables],a(r),r)}function da(e,t){var n=aa(la(e,e.idbdb,t),e._dbSchema);return!(n.add.length||n.change.some(function(e){return e.add.length||e.change.length}))}function fa(e,t,n){for(var r=n.db.objectStoreNames,a=0;a<r.length;++a){var o=r[a],s=n.objectStore(o);e._hasGetAll=`getAll`in s;for(var c=0;c<s.indexNames.length;++c){var l=s.indexNames[c],u=s.index(l).keyPath,d=typeof u==`string`?u:`[`+v(u).join(`+`)+`]`;if(t[o]){var f=t[o].idxByName[d];f&&(f.name=l,delete t[o].idxByName[d],t[o].idxByName[l]=f)}}}typeof navigator<`u`&&/Safari/.test(navigator.userAgent)&&!/(Chrome\/|Edge\/)/.test(navigator.userAgent)&&i.WorkerGlobalScope&&i instanceof i.WorkerGlobalScope&&[].concat(navigator.userAgent.match(/Safari\/(\d*)/))[1]<604&&(e._hasGetAll=!1)}function pa(e){return e.split(`,`).map(function(e,t){var n=e.split(`:`),r=n[1]?.trim();e=n[0].trim();var i=e.replace(/([&*]|\+\+)/g,``),a=/^\[/.test(i)?i.match(/^\[(.*)\]$/)[1].split(`+`):i;return mi(i,a||null,/\&/.test(e),/\*/.test(e),/\+\+/.test(e),o(a),t===0,r)})}var ma=function(){function e(){}return e.prototype._createTableSchema=function(e,t,n){return gi(e,t,n)},e.prototype._parseIndexSyntax=function(e){return pa(e)},e.prototype._parseStoresSpec=function(e,t){var n=this;a(e).forEach(function(r){if(e[r]!==null){var i=n._parseIndexSyntax(e[r]),a=i.shift();if(!a)throw new F.Schema(`Invalid schema for table `+r+`: `+e[r]);if(a.unique=!0,a.multi)throw new F.Schema(`Primary key cannot be multiEntry*`);i.forEach(function(e){if(e.auto)throw new F.Schema(`Only primary key can be marked as autoIncrement (++)`);if(!e.keyPath)throw new F.Schema(`Index must have a name and cannot be an empty string`)}),t[r]=n._createTableSchema(r,a,i)}})},e.prototype.stores=function(e){var t=this.db;this._cfg.storesSource=this._cfg.storesSource?s(this._cfg.storesSource,e):e;var n=t._versions,r={},i={};return n.forEach(function(e){s(r,e._cfg.storesSource),i=e._cfg.dbschema={},e._parseStoresSpec(r,i)}),t._dbSchema=i,ea(t,[t._allTables,t,t.Transaction.prototype]),Ei(t,[t._allTables,t,t.Transaction.prototype,this._cfg.tables],a(i),i),t._storeNames=a(i),this},e.prototype.upgrade=function(e){return this._cfg.contentUpgrade=Te(this._cfg.contentUpgrade||I,e),this},e}(),ha=function(){if(typeof FinalizationRegistry<`u`&&typeof WeakRef<`u`){var e=new Set,t=new FinalizationRegistry(function(t){e.delete(t)}),n=function(){return Array.from(e).map(function(e){return e.deref()}).filter(function(e){return e!==void 0})},r=function(n){var r=new WeakRef(n._novip);if(e.add(r),t.register(n._novip,r,r),e.size>n._options.maxConnections){var i=e.values().next().value;e.delete(i),t.unregister(i)}},i=function(n){if(n)for(var r=e.values(),i=r.next();!i.done;){var a=i.value;if(a.deref()===n._novip){e.delete(a),t.unregister(a);return}i=r.next()}};return{toArray:n,add:r,remove:i}}var a=[],n=function(){return a},r=function(e){a.push(e._novip)},i=function(e){if(e){var t=a.indexOf(e._novip);t!==-1&&a.splice(t,1)}};return{toArray:n,add:r,remove:i}}();function ga(e,t){var n=e._dbNamesDB;return n||(n=e._dbNamesDB=new fs(Cn,{addons:[],indexedDB:e,IDBKeyRange:t})).version(1).stores({dbnames:`name`}),n.table(`dbnames`)}function _a(e){return e&&typeof e.databases==`function`}function va(e){var t=e.indexedDB,n=e.IDBKeyRange;return _a(t)?Promise.resolve(t.databases()).then(function(e){return e.map(function(e){return e.name}).filter(function(e){return e!==Cn})}):ga(t,n).toCollection().primaryKeys()}function ya(e,t){var n=e.indexedDB,r=e.IDBKeyRange;!_a(n)&&t!==Cn&&ga(n,r).delete(t).catch(I)}function ba(e){return cn(function(){return V.letThrough=!0,e()})}function xa(){if(navigator.userAgentData||!/Safari\//.test(navigator.userAgent)||/Chrom(e|ium)\//.test(navigator.userAgent)||!indexedDB.databases)return Promise.resolve();var e;return new Promise(function(t){var n=function(){return indexedDB.databases().finally(t)};e=setInterval(n,100),n()}).finally(function(){return clearInterval(e)})}var Sa;function Ca(e){return!(`from`in e)}var wa=function(e,t){if(this)s(this,arguments.length?{d:1,from:e,to:arguments.length>1?t:e}:{d:0});else{var n=new wa;return e&&`d`in e&&s(n,e),n}};d(wa.prototype,(Sa={add:function(e){return Ea(this,e),this},addKey:function(e){return Ta(this,e,e),this},addKeys:function(e){var t=this;return e.forEach(function(e){return Ta(t,e,e)}),this},hasKey:function(e){var t=to(this).next(e).value;return t&&nr(t.from,e)<=0&&nr(t.to,e)>=0}},Sa[P]=function(){return to(this)},Sa));function Ta(e,t,n){var r=nr(t,n);if(!isNaN(r)){if(r>0)throw RangeError();if(Ca(e))return s(e,{from:t,to:n,d:1});var i=e.l,a=e.r;if(nr(n,e.from)<0)return i?Ta(i,t,n):e.l={from:t,to:n,d:1,l:null,r:null},no(e);if(nr(t,e.to)>0)return a?Ta(a,t,n):e.r={from:t,to:n,d:1,l:null,r:null},no(e);nr(t,e.from)<0&&(e.from=t,e.l=null,e.d=a?a.d+1:1),nr(n,e.to)>0&&(e.to=n,e.r=null,e.d=e.l?e.l.d+1:1);var o=!e.r;i&&!e.l&&Ea(e,i),a&&o&&Ea(e,a)}}function Ea(e,t){function n(e,t){var r=t.from,i=t.to,a=t.l,o=t.r;Ta(e,r,i),a&&n(e,a),o&&n(e,o)}Ca(t)||n(e,t)}function eo(e,t){var n=to(t),r=n.next();if(r.done)return!1;for(var i=r.value,a=to(e),o=a.next(i.from),s=o.value;!r.done&&!o.done;){if(nr(s.from,i.to)<=0&&nr(s.to,i.from)>=0)return!0;nr(i.from,s.from)<0?i=(r=n.next(s.from)).value:s=(o=a.next(i.from)).value}return!1}function to(e){var t=Ca(e)?null:{s:0,n:e};return{next:function(e){for(var n=arguments.length>0;t;)switch(t.s){case 0:if(t.s=1,n)for(;t.n.l&&nr(e,t.n.from)<0;)t={up:t,n:t.n.l,s:1};else for(;t.n.l;)t={up:t,n:t.n.l,s:1};case 1:if(t.s=2,!n||nr(e,t.n.to)<=0)return{value:t.n,done:!1};case 2:if(t.n.r){t.s=3,t={up:t,n:t.n.r,s:0};continue}case 3:t=t.up}return{done:!0}}}}function no(e){var t=(e.r?.d||0)-(e.l?.d||0),r=t>1?`r`:t<-1?`l`:``;if(r){var i=r===`r`?`l`:`r`,a=n({},e),o=e[r];e.from=o.from,e.to=o.to,e[r]=o[r],a[r]=o[i],e[i]=a,a.d=ro(a)}e.d=ro(e)}function ro(e){var t=e.r,n=e.l;return(t?n?Math.max(t.d,n.d):t.d:n?n.d:0)+1}function io(e,t){return a(t).forEach(function(n){e[n]?Ea(e[n],t[n]):e[n]=k(t[n])}),e}function ao(e,t){return e.all||t.all||Object.keys(e).some(function(n){return t[n]&&eo(t[n],e[n])})}var oo={},so={},co=!1;function lo(e,t){io(so,e),co||(co=!0,setTimeout(function(){co=!1;var e=so;so={},uo(e,!1)},0))}function uo(e,t){t===void 0&&(t=!1);var n=new Set;if(e.all)for(var r=0,i=Object.values(oo);r<i.length;r++){var a=i[r];fo(a,e,n,t)}else for(var o in e){var s=/^idb\:\/\/(.*)\/(.*)\//.exec(o);if(s){var a=oo[`idb://${s[1]}/${s[2]}`];a&&fo(a,e,n,t)}}n.forEach(function(e){return e()})}function fo(e,t,n,r){for(var i=[],a=0,o=Object.entries(e.queries.query);a<o.length;a++){for(var s=o[a],c=s[0],l=s[1],u=[],d=0,f=l;d<f.length;d++){var p=f[d];ao(t,p.obsSet)?p.subscribers.forEach(function(e){return n.add(e)}):r&&u.push(p)}r&&i.push([c,u])}if(r)for(var m=0,h=i;m<h.length;m++){var g=h[m],c=g[0],u=g[1];e.queries.query[c]=u}}function po(e){var t=e._state,n=e._deps.indexedDB;if(t.isBeingOpened||e.idbdb)return t.dbReadyPromise.then(function(){return t.dbOpenError?vn(t.dbOpenError):e});t.isBeingOpened=!0,t.dbOpenError=null,t.openComplete=!1;var r=t.openCanceller,a=Math.round(e.verno*10),o=!1;function s(){if(t.openCanceller!==r)throw new F.DatabaseClosed(`db.open() was cancelled`)}var c=t.dbReadyResolve,l=null,u=!1,d=function(){return new H(function(r,i){if(s(),!n)throw new F.MissingAPI;var c=e.name,f=t.autoSchema||!a?n.open(c):n.open(c,a);if(!f)throw new F.MissingAPI;f.onerror=si(i),f.onblocked=U(e._fireOnBlocked),f.onupgradeneeded=U(function(r){if(l=f.transaction,t.autoSchema&&!e._options.allowEmptyDB){f.onerror=ci,l.abort(),f.result.close();var a=n.deleteDatabase(c);a.onsuccess=a.onerror=U(function(){i(new F.NoSuchDatabase(`Database ${c} doesnt exist`))})}else{l.onerror=si(i);var s=r.oldVersion>2**62?0:r.oldVersion;u=s<1,e.idbdb=f.result,o&&ra(e,l),na(e,s/10,l,i)}},i),f.onsuccess=U(function(){l=null;var n=e.idbdb=f.result,i=v(n.objectStoreNames);if(i.length>0)try{var s=n.transaction(_i(i),`readonly`);if(t.autoSchema)ua(e,n,s);else if(fa(e,e._dbSchema,s),!da(e,s)&&!o)return console.warn(`Dexie SchemaDiff: Schema was extended without increasing the number passed to db.version(). Dexie will add missing parts and increment native version number to workaround this.`),n.close(),a=n.version+1,o=!0,r(d());Ti(e,s)}catch{}ha.add(e),n.onversionchange=U(function(n){t.vcFired=!0,e.on(`versionchange`).fire(n)}),n.onclose=U(function(){e.close({disableAutoOpen:!1})}),u&&function(e,t){var n=e.indexedDB,r=e.IDBKeyRange;!_a(n)&&t!==Cn&&ga(n,r).put({name:t}).catch(I)}(e._deps,c),r()},i)}).catch(function(e){switch(e?.name){case`UnknownError`:if(t.PR1398_maxLoop>0)return t.PR1398_maxLoop--,console.warn(`Dexie: Workaround for Chrome UnknownError on open()`),d();break;case`VersionError`:if(a>0)return a=0,d()}return H.reject(e)})},f=typeof navigator<`u`&&!!n&&n===i.indexedDB;return H.race([r,(f?xa():H.resolve()).then(d)]).then(function(){return s(),t.onReadyBeingFired=[],H.resolve(ba(function(){return e.on.ready.fire(e.vip)})).then(function n(){if(t.onReadyBeingFired.length>0){var r=t.onReadyBeingFired.reduce(Te,I);return t.onReadyBeingFired=[],H.resolve(ba(function(){return r(e.vip)})).then(n)}})}).finally(function(){t.openCanceller===r&&(t.onReadyBeingFired=null,t.isBeingOpened=!1)}).catch(function(n){t.dbOpenError=n;try{l&&l.abort()}catch{}return r===t.openCanceller&&e._close(),vn(n)}).finally(function(){t.openComplete=!0,c()}).then(function(){if(u){var t={};e.tables.forEach(function(n){n.schema.indexes.forEach(function(r){r.name&&(t[`idb://${e.name}/${n.name}/${r.name}`]=new wa(-1/0,[[[]]]))}),t[`idb://${e.name}/${n.name}/`]=t[`idb://${e.name}/${n.name}/:dels`]=new wa(-1/0,[[[]]])}),di(li).fire(t),uo(t,!0)}return e})}function mo(e){var t=function(t){return e.next(t)},n=function(t){return e.throw(t)},r=a(t),i=a(n);function a(e){return function(t){var n=e(t),a=n.value;return n.done?a:!a||typeof a.then!=`function`?o(a)?Promise.all(a).then(r,i):r(a):a.then(r,i)}}return a(t)()}function ho(e,t,n){var r=arguments.length;if(r<2)throw new F.InvalidArgument(`Too few arguments`);for(var i=Array(r-1);--r;)i[r-1]=arguments[r];return n=i.pop(),[e,E(i),n]}function go(e,t,n,r,i){return H.resolve().then(function(){var a=V.transless||V,o=e._createTransaction(t,n,e._dbSchema,r);o.explicit=!0;var s={trans:o,transless:a};if(r)o.idbtrans=r.idbtrans;else try{o.create(),o.idbtrans._explicit=!0,e._state.PR1398_maxLoop=3}catch(r){return r.name===me.InvalidState&&e.isOpen()&&--e._state.PR1398_maxLoop>0?(console.warn(`Dexie: Need to reopen db`),e.close({disableAutoOpen:!1}),e.open().then(function(){return go(e,t,n,null,i)})):vn(r)}var c=ae(i);c&&ln();var l,u=H.follow(function(){if(l=i.call(o,o)){if(c){var e=un.bind(null,null);l.then(e,e)}else typeof l.next==`function`&&typeof l.throw==`function`&&(l=mo(l))}},s);return(l&&typeof l.then==`function`?H.resolve(l).then(function(e){return o.active?e:vn(new F.PrematureCommit(`Transaction committed too early. See http://bit.ly/2kdckMn`))}):u.then(function(){return l})).then(function(e){return r&&o._resolve(),o._completion.then(function(){return e})}).catch(function(e){return o._reject(e),vn(e)})})}function _o(e,t,n){for(var r=o(e)?e.slice():[e],i=0;i<n;++i)r.push(t);return r}var vo={stack:`dbcore`,name:`VirtualIndexMiddleware`,level:1,create:function(e){return n(n({},e),{table:function(t){var r=e.table(t),i=r.schema,a=Object.create(null),o=[];function s(e,t,r){var i=Si(e),c=a[i]=a[i]||[],l=e==null?0:typeof e==`string`?1:e.length,u=t>0,d=n(n({},r),{name:u?`${i}(virtual-from:${r.name})`:r.name,lowLevelIndex:r,isVirtual:u,keyTail:t,keyLength:l,extractKey:yi(e),unique:!u&&r.unique});return c.push(d),d.isPrimaryKey||o.push(d),l>1&&s(l===2?e[0]:e.slice(0,l-1),t+1,r),c.sort(function(e,t){return e.keyTail-t.keyTail}),d}var c=s(i.primaryKey.keyPath,0,i.primaryKey);a[`:id`]=[c];for(var l=0,u=i.indexes;l<u.length;l++){var d=u[l];s(d.keyPath,0,d)}function f(t,n){return{type:t.type===1?2:t.type,lower:_o(t.lower,t.lowerOpen?e.MAX_KEY:e.MIN_KEY,n),lowerOpen:!0,upper:_o(t.upper,t.upperOpen?e.MIN_KEY:e.MAX_KEY,n),upperOpen:!0}}function p(e){var t=e.query.index;return t.isVirtual?n(n({},e),{query:{index:t.lowLevelIndex,range:f(e.query.range,t.keyTail)}}):e}return n(n({},r),{schema:n(n({},i),{primaryKey:c,indexes:o,getIndexByKeyPath:function(e){var t=a[Si(e)];return t&&t[0]}}),count:function(e){return r.count(p(e))},query:function(e){return r.query(p(e))},openCursor:function(t){var n=t.query.index,i=n.keyTail,a=n.isVirtual,o=n.keyLength;if(!a)return r.openCursor(t);function s(n){return Object.create(n,{continue:{value:function(r){r==null?t.unique?n.continue(n.key.slice(0,o).concat(t.reverse?e.MIN_KEY:e.MAX_KEY,i)):n.continue():n.continue(_o(r,t.reverse?e.MAX_KEY:e.MIN_KEY,i))}},continuePrimaryKey:{value:function(t,r){n.continuePrimaryKey(_o(t,e.MAX_KEY,i),r)}},primaryKey:{get:function(){return n.primaryKey}},key:{get:function(){var e=n.key;return o===1?e[0]:e.slice(0,o)}},value:{get:function(){return n.value}}})}return r.openCursor(p(t)).then(function(e){return e&&s(e)})}})}})}};function yo(e,t,n,r){return n||={},r||=``,a(e).forEach(function(i){if(!u(t,i))n[r+i]=void 0;else{var a=e[i],o=t[i];if(typeof a==`object`&&typeof o==`object`&&a&&o){var s=ee(a);s===ee(o)?s===`Object`?yo(a,o,n,r+i+`.`):a!==o&&(n[r+i]=t[i]):n[r+i]=t[i]}else a!==o&&(n[r+i]=t[i])}}),a(t).forEach(function(i){u(e,i)||(n[r+i]=t[i])}),n}function bo(e,t){return t.type===`delete`?t.keys:t.keys||t.values.map(e.extractKey)}var xo={stack:`dbcore`,name:`HooksMiddleware`,level:2,create:function(e){return n(n({},e),{table:function(t){var i=e.table(t),a=i.schema.primaryKey;return n(n({},i),{mutate:function(e){var o=V.trans,s=o.table(t).hook,c=s.deleting,l=s.creating,d=s.updating;switch(e.type){case`add`:if(l.fire===I)break;return o._promise(`readwrite`,function(){return f(e)},!0);case`put`:if(l.fire===I&&d.fire===I)break;return o._promise(`readwrite`,function(){return f(e)},!0);case`delete`:if(c.fire===I)break;return o._promise(`readwrite`,function(){return f(e)},!0);case`deleteRange`:if(c.fire===I)break;return o._promise(`readwrite`,function(){return p(e)},!0)}return i.mutate(e);function f(e){var t=V.trans,o=e.keys||bo(a,e);if(!o)throw Error(`Keys missing`);return(e=e.type===`add`||e.type===`put`?n(n({},e),{keys:o}):n({},e)).type!==`delete`&&(e.values=r([],e.values,!0)),e.keys&&(e.keys=r([],e.keys,!0)),function(e,t,n){return t.type===`add`?Promise.resolve([]):e.getMany({trans:t.trans,keys:n,cache:`immutable`})}(i,e,o).then(function(n){var r=o.map(function(r,i){var o=n[i],s={onerror:null,onsuccess:null};if(e.type===`delete`)c.fire.call(s,r,o,t);else if(e.type===`add`||o===void 0){var f=l.fire.call(s,r,e.values[i],t);r==null&&f!=null&&(r=f,e.keys[i]=r,a.outbound||C(e.values[i],a.keyPath,r))}else{var p=yo(o,e.values[i]),m=d.fire.call(s,p,r,o,t);if(m){var h=e.values[i];Object.keys(m).forEach(function(e){u(h,e)?h[e]=m[e]:C(h,e,m[e])})}}return s});return i.mutate(e).then(function(t){for(var i=t.failures,a=t.results,s=t.numFailures,c=t.lastResult,l=0;l<o.length;++l){var u=a?a[l]:o[l],d=r[l];u==null?d.onerror&&d.onerror(i[l]):d.onsuccess&&d.onsuccess(e.type===`put`&&n[l]?e.values[l]:u)}return{failures:i,results:a,numFailures:s,lastResult:c}}).catch(function(e){return r.forEach(function(t){return t.onerror&&t.onerror(e)}),Promise.reject(e)})})}function p(e){return m(e.trans,e.range,1e4)}function m(e,t,r){return i.query({trans:e,values:!1,query:{index:a,range:t},limit:r}).then(function(i){var a=i.result;return f({type:`delete`,keys:a,trans:e}).then(function(i){return i.numFailures>0?Promise.reject(i.failures[0]):a.length<r?{failures:[],numFailures:0,lastResult:void 0}:m(e,n(n({},t),{lower:a[a.length-1],lowerOpen:!0}),r)})})}}})}})}};function So(e,t,n){try{if(!t||t.keys.length<e.length)return null;for(var r=[],i=0,a=0;i<t.keys.length&&a<e.length;++i)nr(t.keys[i],e[a])===0&&(r.push(n?j(t.values[i]):t.values[i]),++a);return r.length===e.length?r:null}catch{return null}}var Co={stack:`dbcore`,level:-1,create:function(e){return{table:function(t){var r=e.table(t);return n(n({},r),{getMany:function(e){if(!e.cache)return r.getMany(e);var t=So(e.keys,e.trans._cache,e.cache===`clone`);return t?H.resolve(t):r.getMany(e).then(function(t){return e.trans._cache={keys:e.keys,values:e.cache===`clone`?j(t):t},t})},mutate:function(e){return e.type!==`add`&&(e.trans._cache=null),r.mutate(e)}})}}}};function wo(e,t){return e.trans.mode===`readonly`&&!!e.subscr&&!e.trans.explicit&&e.trans.db._options.cache!==`disabled`&&!t.schema.primaryKey.outbound}function To(e,t){switch(e){case`query`:return t.values&&!t.unique;case`get`:case`getMany`:case`count`:case`openCursor`:return!1}}var Eo={stack:`dbcore`,level:0,name:`Observability`,create:function(e){var t=e.schema.name,r=new wa(e.MIN_KEY,e.MAX_KEY);return n(n({},e),{transaction:function(t,n,r){if(V.subscr&&n!==`readonly`)throw new F.ReadOnly(`Readwrite transaction in liveQuery context. Querier source: ${V.querier}`);return e.transaction(t,n,r)},table:function(i){var s=e.table(i),c=s.schema,l=c.primaryKey,u=c.indexes,d=l.extractKey,f=l.outbound,p=l.autoIncrement&&u.filter(function(e){return e.compound&&e.keyPath.includes(l.keyPath)}),m=n(n({},s),{mutate:function(n){var a=n.trans,u=n.mutatedParts||={},d=function(e){var n=`idb://${t}/${i}/${e}`;return u[n]||(u[n]=new wa)},f=d(``),m=d(`:dels`),h=n.type,g=n.type===`deleteRange`?[n.range]:n.type===`delete`?[n.keys]:n.values.length<50?[bo(l,n).filter(function(e){return e!=null}),n.values]:[],_=g[0],v=g[1],y=n.trans._cache;if(o(_)){f.addKeys(_);var b=h===`delete`||_.length===v.length?So(_,y):null;b||m.addKeys(_),(b||v)&&es(d,c,b,v)}else if(_){var x={from:_.lower??e.MIN_KEY,to:_.upper??e.MAX_KEY};m.add(x),f.add(x)}else f.add(r),m.add(r),c.indexes.forEach(function(e){return d(e.name).add(r)});return s.mutate(n).then(function(e){return _&&(n.type===`add`||n.type===`put`)&&(f.addKeys(e.results),p&&p.forEach(function(t){for(var r=n.values.map(function(e){return t.extractKey(e)}),i=t.keyPath.findIndex(function(e){return e===l.keyPath}),a=0,o=e.results.length;a<o;++a)r[a][i]=e.results[a];d(t.name).addKeys(r)})),a.mutatedParts=io(a.mutatedParts||{},u),e})}}),h=function(t){var n=t.query,r=n.index,i=n.range;return[r,new wa(i.lower??e.MIN_KEY,i.upper??e.MAX_KEY)]},g={get:function(e){return[l,new wa(e.key)]},getMany:function(e){return[l,new wa().addKeys(e.keys)]},count:h,query:h,openCursor:h};return a(g).forEach(function(e){m[e]=function(a){var o=V.subscr,c=!!o,l=wo(V,s)&&To(e,a)?a.obsSet={}:o;if(c){var u=function(e){var n=`idb://${t}/${i}/${e}`;return l[n]||(l[n]=new wa)},p=u(``),m=u(`:dels`),h=g[e](a),_=h[0],v=h[1];if(e===`query`&&_.isPrimaryKey&&!a.values?m.add(v):u(_.name||``).add(v),!_.isPrimaryKey){if(e===`count`)m.add(r);else{var y=e===`query`&&f&&a.values&&s.query(n(n({},a),{values:!1}));return s[e].apply(this,arguments).then(function(t){if(e===`query`){if(f&&a.values)return y.then(function(e){var n=e.result;return p.addKeys(n),t});var n=a.values?t.result.map(d):t.result;a.values?p.addKeys(n):m.addKeys(n)}else if(e===`openCursor`){var r=t,i=a.values;return r&&Object.create(r,{key:{get:function(){return m.addKey(r.primaryKey),r.key}},primaryKey:{get:function(){var e=r.primaryKey;return m.addKey(e),e}},value:{get:function(){return i&&p.addKey(r.primaryKey),r.value}}})}return t})}}}return s[e].apply(this,arguments)}}),m}})}};function es(e,t,n,r){t.indexes.forEach(function(t){var i=e(t.name||``);function a(e){return e==null?null:t.extractKey(e)}var s=function(e){return t.multiEntry&&o(e)?e.forEach(function(e){return i.addKey(e)}):i.addKey(e)};(n||r).forEach(function(e,t){var i=n&&a(n[t]),o=r&&a(r[t]);nr(i,o)!==0&&(i!=null&&s(i),o!=null&&s(o))})})}function ts(e,t,r){if(r.numFailures===0)return t;if(t.type===`deleteRange`)return null;var i=t.keys?t.keys.length:`values`in t&&t.values?t.values.length:1;if(r.numFailures===i)return null;var a=n({},t);return o(a.keys)&&(a.keys=a.keys.filter(function(e,t){return!(t in r.failures)})),`values`in a&&o(a.values)&&(a.values=a.values.filter(function(e,t){return!(t in r.failures)})),a}function ns(e,t){return function(e,t){return t.lower===void 0?!0:t.lowerOpen?nr(e,t.lower)>0:nr(e,t.lower)>=0}(e,t)&&function(e,t){return t.upper===void 0?!0:t.upperOpen?nr(e,t.upper)<0:nr(e,t.upper)<=0}(e,t)}function rs(e,t,n,r,i,a){if(!n||n.length===0)return e;var s=t.query.index,c=s.multiEntry,l=t.query.range,u=r.schema.primaryKey.extractKey,d=s.extractKey,f=(s.lowLevelIndex||s).extractKey,p=n.reduce(function(e,n){var r=e,i=[];if(n.type===`add`||n.type===`put`)for(var a=new wa,s=n.values.length-1;s>=0;--s){var f=n.values[s],p=u(f);if(!a.hasKey(p)){var m=d(f);(c&&o(m)?m.some(function(e){return ns(e,l)}):ns(m,l))&&(a.addKey(p),i.push(f))}}switch(n.type){case`add`:var h=new wa().addKeys(t.values?e.map(function(e){return u(e)}):e);r=e.concat(t.values?i.filter(function(e){var t=u(e);return!h.hasKey(t)&&(h.addKey(t),!0)}):i.map(function(e){return u(e)}).filter(function(e){return!h.hasKey(e)&&(h.addKey(e),!0)}));break;case`put`:var g=new wa().addKeys(n.values.map(function(e){return u(e)}));r=e.filter(function(e){return!g.hasKey(t.values?u(e):e)}).concat(t.values?i:i.map(function(e){return u(e)}));break;case`delete`:var _=new wa().addKeys(n.keys);r=e.filter(function(e){return!_.hasKey(t.values?u(e):e)});break;case`deleteRange`:var v=n.range;r=e.filter(function(e){return!ns(u(e),v)})}return r},e);if(p===e)return e;var m=function(e,t){return nr(f(e),f(t))||nr(u(e),u(t))};return p.sort(t.direction===`prev`||t.direction===`prevunique`?function(e,t){return m(t,e)}:m),t.limit&&t.limit<1/0&&(p.length>t.limit?p.length=t.limit:e.length===t.limit&&p.length<t.limit&&(i.dirty=!0)),a?Object.freeze(p):p}function is(e,t){return nr(e.lower,t.lower)===0&&nr(e.upper,t.upper)===0&&!!e.lowerOpen==!!t.lowerOpen&&!!e.upperOpen==!!t.upperOpen}function as(e,t,n,r){if(e===void 0)return t===void 0?0:-1;if(t===void 0)return 1;var i=nr(e,t);if(i===0){if(n&&r)return 0;if(n)return 1;if(r)return-1}return i}function os(e,t,n,r){if(e===void 0)return t===void 0?0:1;if(t===void 0)return-1;var i=nr(e,t);if(i===0){if(n&&r)return 0;if(n)return-1;if(r)return 1}return i}function ss(e,t){return as(e.lower,t.lower,e.lowerOpen,t.lowerOpen)<=0&&os(e.upper,t.upper,e.upperOpen,t.upperOpen)>=0}function cs(e,t,n,r){var i=oo[`idb://${e}/${t}`];if(!i)return[];var a=i.queries[n];if(!a)return[null,!1,i,null];var o=a[(r.query?r.query.index.name:null)||``];if(!o)return[null,!1,i,null];switch(n){case`query`:var s=r.direction??`next`,c=o.find(function(e){return e.req.limit===r.limit&&e.req.values===r.values&&(e.req.direction??`next`)===s&&is(e.req.query.range,r.query.range)});return c?[c,!0,i,o]:[o.find(function(e){return(`limit`in e.req?e.req.limit:1/0)>=r.limit&&(e.req.direction??`next`)===s&&(!r.values||e.req.values)&&ss(e.req.query.range,r.query.range)}),!1,i,o];case`count`:var l=o.find(function(e){return is(e.req.query.range,r.query.range)});return[l,!!l,i,o]}}function ls(e,t,n,r){e.subscribers.add(n),r.addEventListener(`abort`,function(){e.subscribers.delete(n),e.subscribers.size===0&&function(e,t){setTimeout(function(){e.subscribers.size===0&&ne(t,e)},3e3)}(e,t)})}var us={stack:`dbcore`,level:0,name:`Cache`,create:function(e){var t=e.schema.name;return n(n({},e),{transaction:function(n,r,i){var a=e.transaction(n,r,i);if(r===`readwrite`){var o=new AbortController,s=o.signal,c=function(i){return function(){if(o.abort(),r===`readwrite`){for(var s=new Set,c=0,l=n;c<l.length;c++){var u=l[c],d=oo[`idb://${t}/${u}`];if(d){var f=e.table(u),p=d.optimisticOps.filter(function(e){return e.trans===a});if(a._explicit&&i&&a.mutatedParts)for(var m=0,h=Object.values(d.queries.query);m<h.length;m++)for(var g=h[m],_=0,v=g.slice();_<v.length;_++){var y=v[_];ao(y.obsSet,a.mutatedParts)&&(ne(g,y),y.subscribers.forEach(function(e){return s.add(e)}))}else if(p.length>0){d.optimisticOps=d.optimisticOps.filter(function(e){return e.trans!==a});for(var b=0,x=Object.values(d.queries.query);b<x.length;b++)for(var g=x[b],S=0,C=g.slice();S<C.length;S++){var y=C[S];if(y.res!=null&&a.mutatedParts){if(i&&!y.dirty){var w=Object.isFrozen(y.res),T=rs(y.res,y.req,p,f,y,w);y.dirty?(ne(g,y),y.subscribers.forEach(function(e){return s.add(e)})):T!==y.res&&(y.res=T,y.promise=H.resolve({result:T}))}else y.dirty&&ne(g,y),y.subscribers.forEach(function(e){return s.add(e)})}}}}}s.forEach(function(e){return e()})}}};a.addEventListener(`abort`,c(!1),{signal:s}),a.addEventListener(`error`,c(!1),{signal:s}),a.addEventListener(`complete`,c(!0),{signal:s})}return a},table:function(r){var i=e.table(r),a=i.schema.primaryKey;return n(n({},i),{mutate:function(e){var o=V.trans;if(a.outbound||o.db._options.cache===`disabled`||o.explicit||o.idbtrans.mode!==`readwrite`)return i.mutate(e);var s=oo[`idb://${t}/${r}`];if(!s)return i.mutate(e);var c=i.mutate(e);return(e.type===`add`||e.type===`put`)&&(e.values.length>=50||bo(a,e).some(function(e){return e==null}))?c.then(function(t){var r=ts(s,n(n({},e),{values:e.values.map(function(e,r){if(t.failures[r])return e;var i=a.keyPath?.includes(`.`)?j(e):n({},e);return C(i,a.keyPath,t.results[r]),i})}),t);s.optimisticOps.push(r),queueMicrotask(function(){return e.mutatedParts&&lo(e.mutatedParts)})}):(s.optimisticOps.push(e),e.mutatedParts&&lo(e.mutatedParts),c.then(function(t){if(t.numFailures>0){ne(s.optimisticOps,e);var n=ts(s,e,t);n&&s.optimisticOps.push(n),e.mutatedParts&&lo(e.mutatedParts)}}),c.catch(function(){ne(s.optimisticOps,e),e.mutatedParts&&lo(e.mutatedParts)})),c},query:function(e){if(!wo(V,i)||!To(`query`,e))return i.query(e);var n=V.trans?.db._options.cache===`immutable`,a=V,o=a.requery,s=a.signal,c=cs(t,r,`query`,e),l=c[0],u=c[1],d=c[2],f=c[3];if(l&&u)l.obsSet=e.obsSet;else{var p=i.query(e).then(function(e){var t=e.result;if(l&&(l.res=t),n){for(var r=0,i=t.length;r<i;++r)Object.freeze(t[r]);Object.freeze(t)}return e}).catch(function(e){return f&&l&&ne(f,l),Promise.reject(e)});l={obsSet:e.obsSet,promise:p,subscribers:new Set,type:`query`,req:e,dirty:!1},f?f.push(l):(f=[l],d||=oo[`idb://${t}/${r}`]={queries:{query:{},count:{}},objs:new Map,optimisticOps:[],unsignaledParts:{}},d.queries.query[e.query.index.name||``]=f)}return ls(l,f,o,s),l.promise.then(function(t){var r=rs(t.result,e,d?.optimisticOps,i,l,n);return{result:n?r:j(r)}})}})}})}};function ds(e,t){return new Proxy(e,{get:function(e,n,r){return n===`db`?t:Reflect.get(e,n,r)}})}var fs=function(){function e(t,r){var i=this;this._middlewares={},this.verno=0;var a=e.dependencies;this._options=r=n({addons:e.addons,autoOpen:!0,indexedDB:a.indexedDB,IDBKeyRange:a.IDBKeyRange,cache:`cloned`,maxConnections:Y},r),this._deps={indexedDB:r.indexedDB,IDBKeyRange:r.IDBKeyRange};var o=r.addons;this._dbSchema={},this._versions=[],this._storeNames=[],this._allTables={},this.idbdb=null,this._novip=this;var s={dbOpenError:null,isBeingOpened:!1,onReadyBeingFired:null,openComplete:!1,dbReadyResolve:I,dbReadyPromise:null,cancelOpen:I,openCanceller:null,autoSchema:!0,PR1398_maxLoop:3,autoOpen:r.autoOpen};s.dbReadyPromise=new H(function(e){s.dbReadyResolve=e}),s.openCanceller=new H(function(e,t){s.cancelOpen=t}),this._state=s,this.name=t,this.on=dr(this,`populate`,`blocked`,`versionchange`,`close`,{ready:[Te,I]}),this.once=function(e,t){var n=function(){var r=[...arguments];i.on(e).unsubscribe(n),t.apply(i,r)};return i.on(e,n)},this.on.ready.subscribe=y(this.on.ready.subscribe,function(t){return function(n,r){e.vip(function(){var e=i._state;if(e.openComplete)e.dbOpenError||H.resolve().then(n),r&&t(n);else if(e.onReadyBeingFired)e.onReadyBeingFired.push(n),r&&t(n);else{t(n);var a=i;r||t(function e(){a.on.ready.unsubscribe(n),a.on.ready.unsubscribe(e)})}})}}),this.Collection=Cr(this),this.Table=pr(this),this.Transaction=pi(this),this.Version=function(e){return fr(ma.prototype,function(t){this.db=e,this._cfg={version:t,storesSource:null,dbschema:{},tables:{},contentUpgrade:null}})}(this),this.WhereClause=oi(this),this.on(`versionchange`,function(e){e.newVersion>0?console.warn(`Another connection wants to upgrade database '${i.name}'. Closing db now to resume the upgrade.`):console.warn(`Another connection wants to delete database '${i.name}'. Closing db now to resume the delete request.`),i.close({disableAutoOpen:!1})}),this.on(`blocked`,function(e){!e.newVersion||e.newVersion<e.oldVersion?console.warn(`Dexie.delete('${i.name}') was blocked`):console.warn(`Upgrade '${i.name}' blocked by other connection holding version ${e.oldVersion/10}`)}),this._maxKey=vi(r.IDBKeyRange),this._createTransaction=function(e,t,n,r){return new i.Transaction(e,t,n,i._options.chromeTransactionDurability,r)},this._fireOnBlocked=function(e){i.on(`blocked`).fire(e),ha.toArray().filter(function(e){return e.name===i.name&&e!==i&&!e._state.vcFired}).map(function(t){return t.on(`versionchange`).fire(e)})},this.use(Co),this.use(us),this.use(Eo),this.use(vo),this.use(xo);var c=new Proxy(this,{get:function(e,t,n){if(t===`_vip`)return!0;if(t===`table`)return function(e){return ds(i.table(e),c)};var r=Reflect.get(e,t,n);return r instanceof ur?ds(r,c):t===`tables`?r.map(function(e){return ds(e,c)}):t===`_createTransaction`?function(){return ds(r.apply(this,arguments),c)}:r}});this.vip=c,o.forEach(function(e){return e(i)})}return e.prototype.version=function(e){if(isNaN(e)||e<.1)throw new F.Type(`Given version is not a positive number`);if(e=Math.round(e*10)/10,this.idbdb||this._state.isBeingOpened)throw new F.Schema(`Cannot add version when database is open`);this.verno=Math.max(this.verno,e);var t=this._versions,n=t.filter(function(t){return t._cfg.version===e})[0];return n||(n=new this.Version(e),t.push(n),t.sort(ta),n.stores({}),this._state.autoSchema=!1,n)},e.prototype._whenReady=function(e){var t=this;return this.idbdb&&(this._state.openComplete||V.letThrough||this._vip)?e():new H(function(e,n){if(t._state.openComplete)return n(new F.DatabaseClosed(t._state.dbOpenError));if(!t._state.isBeingOpened){if(!t._state.autoOpen){n(new F.DatabaseClosed);return}t.open().catch(I)}t._state.dbReadyPromise.then(e,n)}).then(e)},e.prototype.use=function(e){var t=e.stack,n=e.create,r=e.level,i=e.name;i&&this.unuse({stack:t,name:i});var a=this._middlewares[t]||(this._middlewares[t]=[]);return a.push({stack:t,create:n,level:r??10,name:i}),a.sort(function(e,t){return e.level-t.level}),this},e.prototype.unuse=function(e){var t=e.stack,n=e.name,r=e.create;return t&&this._middlewares[t]&&(this._middlewares[t]=this._middlewares[t].filter(function(e){return r?e.create!==r:n?e.name!==n:!1})),this},e.prototype.open=function(){var e=this;return hn(ft,function(){return po(e)})},e.prototype._close=function(){this.on.close.fire(new CustomEvent(`close`));var e=this._state;if(ha.remove(this),this.idbdb){try{this.idbdb.close()}catch{}this.idbdb=null}e.isBeingOpened||(e.dbReadyPromise=new H(function(t){e.dbReadyResolve=t}),e.openCanceller=new H(function(t,n){e.cancelOpen=n}))},e.prototype.close=function(e){var t=(e===void 0?{disableAutoOpen:!0}:e).disableAutoOpen,n=this._state;t?(n.isBeingOpened&&n.cancelOpen(new F.DatabaseClosed),this._close(),n.autoOpen=!1,n.dbOpenError=new F.DatabaseClosed):(this._close(),n.autoOpen=this._options.autoOpen||n.isBeingOpened,n.openComplete=!1,n.dbOpenError=null)},e.prototype.delete=function(e){var t=this;e===void 0&&(e={disableAutoOpen:!0});var n=arguments.length>0&&typeof arguments[0]!=`object`,r=this._state;return new H(function(i,a){var o=function(){t.close(e);var n=t._deps.indexedDB.deleteDatabase(t.name);n.onsuccess=U(function(){ya(t._deps,t.name),i()}),n.onerror=si(a),n.onblocked=t._fireOnBlocked};if(n)throw new F.InvalidArgument(`Invalid closeOptions argument to db.delete()`);r.isBeingOpened?r.dbReadyPromise.then(o):o()})},e.prototype.backendDB=function(){return this.idbdb},e.prototype.isOpen=function(){return this.idbdb!==null},e.prototype.hasBeenClosed=function(){var e=this._state.dbOpenError;return e&&e.name===`DatabaseClosedError`},e.prototype.hasFailed=function(){return this._state.dbOpenError!==null},e.prototype.dynamicallyOpened=function(){return this._state.autoSchema},Object.defineProperty(e.prototype,"tables",{get:function(){var e=this;return a(this._allTables).map(function(t){return e._allTables[t]})},enumerable:!1,configurable:!0}),e.prototype.transaction=function(){var e=ho.apply(this,arguments);return this._transaction.apply(this,e)},e.prototype._transaction=function(e,t,n){var r=this,i=V.trans;i&&i.db===this&&e.indexOf(`!`)===-1||(i=null);var a=e.indexOf(`?`)!==-1;e=e.replace(`!`,``).replace(`?`,``);var o,s;try{if(s=t.map(function(e){var t=e instanceof r.Table?e.name:e;if(typeof t!=`string`)throw TypeError(`Invalid table argument to Dexie.transaction(). Only Table or String are allowed`);return t}),e==`r`||e===wn)o=wn;else if(e==`rw`||e==Tn)o=Tn;else throw new F.InvalidArgument(`Invalid transaction mode: `+e);if(i){if(i.mode===wn&&o===Tn){if(a)i=null;else throw new F.SubTransaction(`Cannot enter a sub-transaction with READWRITE mode when parent transaction is READONLY`)}i&&s.forEach(function(e){if(i&&i.storeNames.indexOf(e)===-1){if(a)i=null;else throw new F.SubTransaction(`Table `+e+` not included in parent transaction.`)}}),a&&i&&!i.active&&(i=null)}}catch(e){return i?i._promise(null,function(t,n){n(e)}):vn(e)}var c=go.bind(null,this,o,s,i,n);return i?i._promise(o,c,`lock`):V.trans?hn(V.transless,function(){return r._whenReady(c)}):this._whenReady(c)},e.prototype.table=function(e){if(!u(this._allTables,e))throw new F.InvalidTable(`Table ${e} does not exist`);return this._allTables[e]},e}(),ps=typeof Symbol<`u`&&`observable`in Symbol?Symbol.observable:`@@observable`,ms=function(){function e(e){this._subscribe=e}return e.prototype.subscribe=function(e,t,n){return this._subscribe(!e||typeof e==`function`?{next:e,error:t,complete:n}:e)},e.prototype[ps]=function(){return this},e}(),hs;try{hs={indexedDB:i.indexedDB||i.mozIndexedDB||i.webkitIndexedDB||i.msIndexedDB,IDBKeyRange:i.IDBKeyRange||i.webkitIDBKeyRange}}catch{hs={indexedDB:null,IDBKeyRange:null}}function gs(e){var t=!1,n,r=new ms(function(r){var i=ae(e);function a(t){var n=wt();try{i&&ln();var r=cn(e,t);return i&&(r=r.finally(un)),r}finally{n&&Tt()}}var o=!1,s,c={},l={},u={get closed(){return o},unsubscribe:function(){o||(o=!0,s&&s.abort(),d&&di.storagemutated.unsubscribe(m))}};r.start&&r.start(u);var d=!1,f=function(){return _n(h)};function p(){return ao(l,c)}var m=function(e){io(c,e),p()&&f()},h=function(){if(!o&&hs.indexedDB){c={};var i={};s&&s.abort(),s=new AbortController;var u={subscr:i,signal:s.signal,requery:f,querier:e,trans:null},h=a(u);d||=(di.storagemutated.subscribe(m),!0),Promise.resolve(h).then(function(e){t=!0,n=e,o||u.signal.aborted||(p()?f():(l=i,p()?f():(c={},_n(function(){return!o&&r.next&&r.next(e)}))))},function(e){o||u.signal.aborted||(t=!1,[`DatabaseClosedError`,`AbortError`].includes(e?.name)||o||_n(function(){o||r.error&&r.error(e)}))})}};return setTimeout(f,0),u});return r.hasValue=function(){return t},r.getValue=function(){return n},r}var _s=fs;d(_s,n(n({},_e),{delete:function(e){return new _s(e,{addons:[]}).delete()},exists:function(e){return new _s(e,{addons:[]}).open().then(function(e){return e.close(),!0}).catch(`NoSuchDatabaseError`,function(){return!1})},getDatabaseNames:function(e){try{return va(_s.dependencies).then(e)}catch{return vn(new F.MissingAPI)}},defineClass:function(){return function(e){s(this,e)}},ignoreTransaction:function(e){return V.trans?hn(V.transless||ft,e):e()},vip:ba,async:function(e){return function(){try{var t=mo(e.apply(this,arguments));return!t||typeof t.then!=`function`?H.resolve(t):t}catch(e){return vn(e)}}},spawn:function(e,t,n){try{var r=mo(e.apply(n,t||[]));return!r||typeof r.then!=`function`?H.resolve(r):r}catch(e){return vn(e)}},currentTransaction:{get:function(){return V.trans||null}},waitFor:function(e,t){var n=H.resolve(typeof e==`function`?_s.ignoreTransaction(e):e).timeout(t||6e4);return V.trans?V.trans.waitFor(n):n},Promise:H,debug:{get:function(){return Ee},set:function(e){et(e)}},derive:m,extend:s,props:d,override:y,Events:dr,on:di,liveQuery:gs,extendObservabilitySet:io,getByKeyPath:S,setByKeyPath:C,delByKeyPath:function(e,t){typeof t==`string`?C(e,t,void 0):`length`in t&&[].map.call(t,function(t){C(e,t,void 0)})},shallowClone:w,deepClone:j,getObjectDiff:yo,cmp:nr,asap:x,minKey:J,addons:[],connections:{get:ha.toArray},errnames:me,dependencies:hs,cache:oo,semVer:q,version:q.split(`.`).map(function(e){return parseInt(e)}).reduce(function(e,t,n){return e+t/10**(n*2)})})),_s.maxKey=vi(_s.dependencies.IDBKeyRange),typeof dispatchEvent<`u`&&typeof addEventListener<`u`&&(di(li,function(e){if(!ys){var t=new CustomEvent(ui,{detail:e});ys=!0,dispatchEvent(t),ys=!1}}),addEventListener(ui,function(e){var t=e.detail;ys||vs(t)}));function vs(e){var t=ys;try{ys=!0,di.storagemutated.fire(e),uo(e,!0)}finally{ys=t}}var ys=!1,bs,xs=function(){};return typeof BroadcastChannel<`u`&&(xs=function(){bs=new BroadcastChannel(ui),bs.onmessage=function(e){return e.data&&vs(e.data)}},xs(),typeof bs.unref==`function`&&bs.unref(),di(li,function(e){ys||bs.postMessage(e)})),typeof addEventListener<`u`&&(addEventListener(`pagehide`,function(e){if(!fs.disableBfCache&&e.persisted){Ee&&console.debug(`Dexie: handling persisted pagehide`),bs?.close();for(var t=0,n=ha.toArray();t<n.length;t++)n[t].close({disableAutoOpen:!1})}}),addEventListener(`pageshow`,function(e){!fs.disableBfCache&&e.persisted&&(Ee&&console.debug(`Dexie: handling persisted pageshow`),xs(),vs({all:new wa(-1/0,[[]])}))})),H.rejectionMapper=function(e,t){if(!e||e instanceof ue||e instanceof TypeError||e instanceof SyntaxError||!e.name||!ge[e.name])return e;var n=new ge[e.name](t||e.message,e);return`stack`in e&&p(n,`stack`,{get:function(){return this.inner.stack}}),n},et(Ee),n(fs,Object.freeze({__proto__:null,DEFAULT_MAX_CONNECTIONS:Y,Dexie:fs,Entity:tr,PropModification:cr,RangeSet:wa,add:function(e){return new cr({add:e})},cmp:nr,default:fs,liveQuery:gs,mergeRanges:Ea,rangesOverlap:eo,remove:function(e){return new cr({remove:e})},replacePrefix:function(e,t){return new cr({replacePrefix:[e,t]})}}),{default:fs}),fs}))}))(),1),sv=Symbol.for(`Dexie`),cv=globalThis[sv]||(globalThis[sv]=ov.default);if(ov.default.semVer!==cv.semVer)throw Error(`Two different versions of Dexie loaded in the same app: ${ov.default.semVer} and ${cv.semVer}`);var{liveQuery:lv,mergeRanges:uv,rangesOverlap:dv,RangeSet:fv,cmp:pv,Entity:mv,PropModification:hv,replacePrefix:gv,add:_v,remove:vv,DexieYProvider:yv}=cv,Q=new class extends cv{programs;sessions;eaten;foods;weights;tests;constructor(){super(`fit3d`),this.version(1).stores({programs:`++id, status`,sessions:`++id, programId, date`}),this.version(2).stores({eaten:`++id, date`,foods:`++id`,weights:`date`}),this.version(3).stores({tests:`++id, kind`})}},bv={neck:`脖子`,shoulder:`肩膀`,elbow:`手肘`,wrist:`手腕`,chest:`胸口`,upback:`上背`,lowback:`腰`,hip:`髋、大腿根`,knee:`膝盖`,ankle:`小腿、脚踝`},xv={neck:[`neck`,`shoulders`],shoulder:[`shoulders`,`elbows`,`arms`],elbow:[`elbows`,`arms`,`wrists`],wrist:[`wrists`,`arms`],chest:[`chest`,`elbows`,`shoulders`],upback:[`back`,`shoulders`,`neck`],lowback:[`back`,`hips`,`torso`],hip:[`hips`,`knees`],knee:[`knees`,`feet`,`hips`],ankle:[`feet`,`knees`]},Sv={neck:/crunch|sit-?up|overhead|military|press seated|shoulder press|shrug|barbell squat|behind|twist|clean|snatch|upright/i,shoulder:/overhead|military|shoulder press|arnold|push press|jerk|snatch|clean|incline.*(press|fly)|barbell bench|smith machine bench|dips|fly|upright|behind|pike|pull ups?|chin ups|pull-up|skullcrusher|pullover|decline push|archer|wide push|throw|lateral raise|hanging|dumbbell bench press$/i,elbow:/skullcrusher|barbell curl|ez bar|cable bar curl|chin ups|pull ups|pull-up|overhead tricep|diamond|dips|preacher|close grip|archer|snatch|clean|throw|towel/i,wrist:/push[- ]?up|barbell curl|front squat|clean|snatch|cable bar curl|barbell bench|goblet|plank|hanging|dips|towel|throw|inverted/i,chest:/bench press|chest|fly|push[- ]?up|dips|throw|floor press/i,upback:/deadlift|bent over|shrug|clean|snatch|barbell squat|pull ups|row bilateral|throw|overhead/i,lowback:/deadlift|bent over|good morn|jefferson|barbell squat|barbell box|front squat|smith machine squat|barbell overhead|standing dumbbell overhead|push press|back extension|clean|snatch|jump|bound|hop|landing|twist|crunch|sit-?up|leg raise|toes|knee raises|throw|hack|row bilateral|supermans|pullover|goblet|dumbbell squat|barbell split|barbell hip/i,hip:/lunge|split squat|jump|bound|hops?$|landing|hip thrust|deadlift|copenhagen|adductor|adduction|knee raise|step-up|clean|snatch|barbell squat|front squat|goblet|pull through|hack/i,knee:/leg extension|jump|bound|hops?$|landing|sissy|lunge|split squat|hack|pistol|step-up|clean|snatch|barbell squat|front squat|smith machine squat|goblet|dumbbell squat|bodyweight squat|copenhagen|single-leg press/i,ankle:/calf|soleus|jump|bound|hops?$|landing|lunge|step-up|clean|snatch|split squat|tibialis/i},Cv=(e,t)=>t.some(t=>Sv[t].test(e)),wv={squat:[`Machine Leg Press`,`Barbell Box Squats`,`Belt Squat`,`Bodyweight Box Squat`,`Machine Hip Thrust`,`Glute Bridge`],hinge:[`Machine Hip Thrust`,`Cable Pull Through`,`Glute Bridge`,`Dumbbell Stiff Leg Deadlift`,`Seated Leg Curl`,`Cable Kickback`,`Bodyweight Hip Abduction`],glute:[`Machine Hip Thrust`,`Glute Bridge`,`Cable Kickback`,`Machine Hip Abduction`,`Frog Pump`,`Bodyweight Hip Abduction`],lunge:[`Machine Leg Press`,`Dumbbell Step-Up (Low)`,`Machine Hip Thrust`,`Glute Bridge`,`Bodyweight Hip Abduction`],quad:[`Machine Leg Extension`,`Machine Leg Press`,`Bodyweight Box Squat`],ham:[`Seated Leg Curl`,`Lying Leg Curl`,`Towel Slide Leg Curl`,`Single Leg Glute Bridge`],calf:[`Machine Seated Calf Raise`,`Bent Knee Soleus Raise`,`Tibialis Raise`],chest:[`Machine Chest Press`,`Neutral-Grip Dumbbell Bench Press`,`Floor Press`,`Incline Push Up`,`Bodyweight Knee Push Ups`],upperchest:[`Machine Chest Press`,`Neutral-Grip Dumbbell Bench Press`,`Floor Press`,`Incline Push Up`],shoulder:[`Selectorized Overhead Press Machine`,`Landmine Press`,`Cable Rope Face Pulls`,`Dumbbell Rear Delt Fly`,`Prone Y T Raises`],pulldown:[`Neutral-Grip Lat Pulldown`,`Lat Pulldown`,`Machine Seated Cable Row`,`Chest-Supported Dumbbell Row`,`Dumbbell Single Arm Row`,`Inverted Row`],row:[`Chest-Supported Dumbbell Row`,`Machine Seated Cable Row`,`Dumbbell Single Arm Row`,`Inverted Row`],fly:[`Machine Chest Press`,`Neutral-Grip Dumbbell Bench Press`,`Incline Push Up`],straight:[`Straight-Arm Lat Pulldown`,`Cable Rope Pullover`,`Dumbbell Single Arm Row`,`Scapular Pull-Up`],side:[`Machine Lateral Raise`,`Dumbbell Lateral Raise`,`Cable Rope Face Pulls`],rear:[`Cable Rope Face Pulls`,`Reverse Pec Deck`,`Dumbbell Rear Delt Fly`,`Prone Y T Raises`],biceps:[`Dumbbell Hammer Curl`,`Cable Rope Hammer Curl`,`Dumbbell Curl`],triceps:[`Cable Rope Pushdown`,`Cable Single Arm Rope Pushdown`,`Machine Tricep Extension`,`Dumbbell Tricep Kickback`],core:[`Dead Bug`,`Bird Dog`,`Cable Pallof Press`,`Reverse Crunch`]},Tv=[{id:`heart`,text:`胸口压着、闷着疼，或疼到手臂、下巴、后背`,level:`now`,sites:[`chest`,`shoulder`,`upback`,`neck`]},{id:`breath`,text:`喘不上气、冒冷汗，或头晕快晕倒`,level:`now`,sites:[`chest`,`shoulder`,`upback`,`neck`]},{id:`cauda`,text:`憋不住或排不出大小便，或大腿内侧、屁股周围发麻`,level:`now`,sites:[`lowback`,`hip`]},{id:`legs`,text:`腿或手突然没力气`,level:`now`,sites:[`lowback`,`upback`,`neck`]},{id:`fall`,text:`是摔倒、被砸或被撞之后开始疼的`,level:`now`,sites:[`neck`,`lowback`,`upback`]},{id:`clot`,text:`一条小腿明显肿、发热，不像练出来的酸`,level:`now`,sites:[`ankle`,`knee`]},{id:`urine`,text:`尿变成茶色或酱油色，肌肉肿胀剧痛`,level:`now`},{id:`pop`,text:`疼之前听到或感到“啪”一声，或很快肿起来、淤青`,level:`doctor`},{id:`weight`,text:`没法正常走路，或关节动不了、卡住`,level:`doctor`},{id:`shape`,text:`看起来变形，或能摸到凹下去一块`,level:`now`},{id:`numb`,text:`发麻、像过电，一直没有消失`,level:`doctor`},{id:`fever`,text:`关节红、热、肿，或同时发烧`,level:`doctor`},{id:`night`,text:`晚上疼醒，休息时也越来越疼`,level:`doctor`}],Ev=e=>Tv.filter(t=>!t.sites||t.sites.includes(e));function ey(e){let t=Tv.filter(t=>e.flags.includes(t.id));return t.some(e=>e.level===`now`)?`now`:t.length||e.score>=7||e.since===`weeks`||e.site===`chest`&&(e.when===`always`||e.score>=4)?`doctor`:e.type===`numb`||e.type===`catch`||e.type===`sharp`||e.when===`always`||e.score>=4?`change`:`watch`}var ty=[{site:`shoulder`,on:/bench|push[- ]?up|chest press|floor press/i,why:`手肘张得太开，或握得太宽，肩膀前面压力变大`,fix:`手肘收到和身体约 45 度；握距比肩宽一点就好；先在不疼的幅度里做`},{site:`shoulder`,on:/fly|dips|pullover/i,why:`最低点拉得太深`,fix:`下放到胸口有轻微拉伸就停，不要追求更深`},{site:`shoulder`,on:/overhead|shoulder press|military|arnold|pike|landmine/i,why:`手臂举在身体正侧面或后面，顶部空间小`,fix:`手肘略微放到身体前面；不做颈后推举；改用对握或器械`},{site:`shoulder`,on:/pull ?up|chin|pulldown|row/i,why:`一直耸肩，或颈后下拉`,fix:`先把肩膀往下沉再拉；拉到胸前，不拉到颈后；换对握`},{site:`shoulder`,on:/raise/i,why:`抬得过高，或小拇指一侧抬得比大拇指高`,fix:`抬到和肩同高就停，手臂略微朝前；换轻一点`},{site:`shoulder`,why:`推的动作多、拉的动作少，或最近加重量太快`,fix:`重量减两成；多做面拉、肩后束和划船`},{site:`elbow`,on:/curl/i,why:`直杠让手腕和手肘拧着用力`,fix:`换曲杆、绳索或对握哑铃；下放慢一点，手臂不要猛地甩直`},{site:`elbow`,on:/tricep|skullcrusher|pushdown|dips/i,why:`直杠或过大的弯曲幅度，让手肘后面压力大`,fix:`换绳索下压；手肘弯到 90 度左右就够；重量减轻，次数增加`},{site:`elbow`,on:/pull|chin|row|pulldown/i,why:`握得太紧，用手臂硬拉`,fix:`对握；想着用手肘往后带；需要时用助力带`},{site:`elbow`,why:`抓握和手臂动作总量增加太快`,fix:`手臂单独练的组数先减半，等第二天不再疼再加回来`},{site:`wrist`,on:/push[- ]?up|bench|press/i,why:`手腕往后折得太多`,fix:`让前臂和手腕成一条直线，杠压在掌根上；俯卧撑可以握哑铃或拳面撑`},{site:`wrist`,on:/curl|squat|clean/i,why:`直杠或架杠姿势让手腕拧着`,fix:`换对握哑铃、绳索，或手臂交叉架杠`},{site:`wrist`,why:`抓握太久，或手腕没保持中立`,fix:`换器械或对握；抓握多的动作隔开做`},{site:`neck`,on:/crunch|sit-?up/i,why:`用手拽头，或下巴往前伸`,fix:`手轻放耳边，下巴和胸口留一个拳头的距离；或换成死虫式`},{site:`neck`,on:/shrug|raise|row|press|pulldown|pull/i,why:`用力时耸肩、头往前伸`,fix:`先沉肩，再发力；眼睛看正前方；减轻重量`},{site:`neck`,why:`憋气用力时，脖子跟着绷紧`,fix:`减轻重量，用力时呼气；背部有靠垫的动作会轻松一些`},{site:`lowback`,on:/deadlift|swing|good morn|clean|snatch/i,why:`杠离身体太远，或起拉时腰弯了`,fix:`杠贴着腿走；先绷紧肚子再起；从垫高的位置开始拉；重量减两成以上`},{site:`lowback`,on:/squat|leg press/i,why:`蹲到底时骨盆往后卷，或上身越来越往前趴`,fix:`蹲到腰开始卷之前就停；换箱式深蹲或高脚杯深蹲`},{site:`lowback`,on:/row/i,why:`俯身时腰撑不住，或借身体晃动`,fix:`换胸口有支撑的划船`},{site:`lowback`,on:/press|raise|curl/i,why:`重量太大，靠挺腰借力`,fix:`坐着靠稳，或收紧肚子和臀部；重量减两成`},{site:`lowback`,on:/thrust|bridge|kickback|extension/i,why:`顶到最高时，靠挺腰而不是夹臀`,fix:`肋骨往下收，顶到身体成一条直线就停`},{site:`lowback`,on:/crunch|raise|sit-?up|leg/i,why:`腿放得太低，腰离开了垫子`,fix:`缩小幅度，腰始终贴地；或换成死虫式`},{site:`lowback`,why:`重量、组数或坐着的时间增加太快`,fix:`几天内先不做从地上拉起和弯腰的动作；可以正常走动，不用一直躺着`},{site:`upback`,why:`用力时含胸，或突然加重了拉的动作`,fix:`挺胸沉肩，换胸口有支撑的划船；重量减两成`},{site:`hip`,on:/squat|leg press|lunge/i,why:`蹲得比自己的关节能到的更深，或站姿不合适`,fix:`脚尖略微朝外、站宽一点；蹲到不夹、不疼的深度`},{site:`hip`,on:/raise|sprint|bound/i,why:`大腿根的肌肉用得太多`,fix:`膝盖弯着做，减少次数；跑和跳先减半`},{site:`hip`,why:`单腿动作、跑跳或拉伸增加太快`,fix:`先换两条腿一起做的动作，幅度小一点`},{site:`knee`,on:/squat|lunge|leg press|step|split/i,why:`膝盖往里扣，或重量、深度加得太快`,fix:`让膝盖和脚尖朝同一个方向；先蹲到不疼的深度；换箱式深蹲。膝盖超过脚尖本身没有问题`},{site:`knee`,on:/extension/i,why:`伸直那一段压力集中在膝盖前面`,fix:`重量减轻，只在不疼的范围里做；或换腿举`},{site:`knee`,on:/jump|bound|hop|run|sprint|landing/i,why:`落地太重、膝盖内扣，或跳跃总数加得太快`,fix:`先停跳几天；恢复时从低高度落地开始，每周最多加一成`},{site:`knee`,why:`最近的训练量或跑步量加得太快`,fix:`先多练臀和大腿后侧；组数减半，不疼了再加`},{site:`ankle`,on:/calf|jump|hop|bound|run/i,why:`小腿和跟腱的负担加得太快`,fix:`跳和跑先减半；换成两只脚一起慢慢提踵`},{site:`ankle`,why:`重心偏到脚的一侧，或脚踝活动度不够`,fix:`脚掌三个点都踩实；深蹲时脚跟下面垫一点`},{site:`chest`,on:/bench|press|fly|push|dips/i,why:`最低点拉得太深，或重量加得太快`,fix:`先停下所有推胸动作；不疼以后，用窄一点的握距和轻重量重新开始`},{site:`chest`,why:`不一定是肌肉的问题`,fix:`疼的时候不要继续练。再出现就去看医生`}],ny={Chest:`胸`,"Front Delts":`肩前面`,"Side Delts":`肩侧面`,Traps:`脖子两侧（斜方肌）`,Biceps:`二头`,Triceps:`三头`,Forearms:`小臂`,"Upper Back":`上背`,Lats:`背两侧`,"Lower Back":`腰`,Core:`肚子`,"Hip Flexors":`大腿根`,Glutes:`臀`,Quads:`大腿前面`,Hamstrings:`大腿后面`,Calves:`小腿`,none:`哪里都没感觉`},ry=[{on:/bench|chest press|push[- ]?up|floor press|dips/i,felt:[`Front Delts`,`Triceps`],why:`肩膀往前顶，胸没有先收紧`,fix:`先把肩胛往后、往下夹住，挺胸；推的时候想着两只上臂往中间夹`},{on:/fly|pec/i,felt:[`Front Delts`,`Biceps`],why:`手肘弯来弯去，变成了推或弯举`,fix:`手肘角度固定，用胸把上臂带到中间；重量减三成`},{on:/pulldown|pull ?up|pull-up|chin|row/i,felt:[`Biceps`,`Forearms`,`Traps`],why:`用手拉，而不是用手肘带`,fix:`手只当钩子；先沉肩，再想着把手肘往后口袋里送；最后停 1 秒`},{on:/row|deadlift/i,felt:[`Lower Back`],why:`腰在稳住身体，但撑得太吃力`,fix:`重量减两成，先绷紧肚子；划船换成胸口有支撑的`},{on:/squat|leg press/i,felt:[`Lower Back`],why:`上身太往前趴，腰替腿用力`,fix:`重量减两成；全程踩实脚掌，胸和臀一起起来；换高脚杯深蹲`},{on:/squat|lunge|split|step/i,felt:[`Quads`],why:`膝盖先动、上身很直时，大腿前面本来就用得多`,fix:`想多练臀：屁股先往后坐，上身略微前倾，步子迈大一点`},{on:/squat|lunge|split|step/i,felt:[`Glutes`,`Hamstrings`],why:`屁股往后坐得多，臀和大腿后面用得多`,fix:`想多练大腿前面：上身直一点，脚跟垫高一点，膝盖往前走`},{on:/deadlift|pull through|good morn/i,felt:[`Quads`],why:`膝盖弯得太多，变成了蹲`,fix:`膝盖只微弯，屁股往后推到大腿后面有拉紧感`},{on:/thrust|bridge|kickback/i,felt:[`Quads`,`Hamstrings`,`Lower Back`],why:`脚离身体太近会用到大腿前面，太远会用到大腿后面，顶过头会用到腰`,fix:`顶到最高时小腿垂直地面；下巴微收，肋骨往下；最高点夹臀停 1–2 秒`},{on:/lateral raise|face pull|rear delt|y t raise|pec deck/i,felt:[`Traps`,`Upper Back`,`Front Delts`],why:`重量太大，靠耸肩把手带上去`,fix:`重量减三成；肩膀先往下沉，想着手往两边伸远；抬到肩高就停`},{on:/overhead|shoulder press|military|arnold|landmine/i,felt:[`Triceps`,`Traps`,`Lower Back`],why:`手肘太靠前、耸肩，或靠挺腰借力`,fix:`小臂保持垂直地面，收紧肚子和臀；换成坐着推`},{on:/curl(?!.*leg)/i,felt:[`Forearms`,`Front Delts`],why:`手腕往里勾得太紧，或手肘往前送`,fix:`手腕放直，手肘固定在身体两侧；重量减两成`},{on:/tricep|pushdown|skullcrusher/i,felt:[`Front Delts`,`Forearms`,`Chest`,`Lats`],why:`上臂在晃动，用身体往下压`,fix:`上臂贴住身体不动，只有小臂动；重量减两成`},{on:/leg curl|nordic/i,felt:[`Calves`,`Lower Back`],why:`脚尖勾得太紧，或臀部抬起来了`,fix:`脚尖放松一点；髋压住垫子，慢慢放`},{on:/crunch|raise|bug|twist|pallof/i,felt:[`Hip Flexors`,`Lower Back`],why:`用腿的力量在抬，肚子没有卷起来`,fix:`先把腰贴住，呼气，让骨盆往肋骨卷；膝盖弯着做`},{on:/calf/i,felt:[`Quads`,`none`],why:`幅度太小，或弹着做`,fix:`最低点停 1 秒，最高点停 1 秒；重量减轻`}];function iy(e,t,n){let r=t.find(e=>e.english===n)?.share??0;return{kind:r>=.75?`main`:r>=.3?`helper`:n===`none`?`none`:`other`,tips:ry.filter(t=>t.felt.includes(n)&&t.on.test(e)).slice(0,2)}}function ay(e){try{let t=JSON.parse(e||`[]`),n=e=>typeof e==`object`&&!!e&&typeof e.id==`string`&&typeof e.slot==`string`;return Array.isArray(t)?t.filter(e=>e&&e.site in bv&&typeof e.since==`string`&&typeof e.asked==`string`&&Number.isFinite(e.score)&&Array.isArray(e.changed)&&e.changed.every(e=>Number.isInteger(e.day)&&Number.isInteger(e.index)&&n(e.from))):[]}catch{return[]}}var oy={chest:{label:`胸`,muscles:[`Chest`]},back:{label:`背`,muscles:[`Lats`,`Upper Back`]},quad:{label:`大腿前侧`,muscles:[`Quads`]},ham:{label:`大腿后侧`,muscles:[`Hamstrings`]},glute:{label:`臀`,muscles:[`Glutes`]},side:{label:`肩（中束）`,muscles:[`Side Delts`],small:!0},biceps:{label:`肱二头肌`,muscles:[`Biceps`],small:!0},triceps:{label:`肱三头肌`,muscles:[`Triceps`],small:!0},calf:{label:`小腿`,muscles:[`Calves`],small:!0},core:{label:`核心`,muscles:[`Core`,`Obliques`],small:!0}};function sy(e,t){let n=Math.max(0,...(e?.muscles??[]).filter(e=>oy[t].muscles.includes(e.english)).map(e=>e.share));return n>=.75?1:n>=.3?.5:0}var cy=new Set([`jump`,`hop`,`bound`,`clean`,`throw`,`land`]),ly=(e,t,n,r)=>e.reduce((e,i)=>e+i.exercises.reduce((e,i)=>e+i[n]*sy(r(i.id),t)*(cy.has(i.slot)?.5:1),0),0),uy=(e,t,n)=>e.filter(e=>ly([e],t,`maxSets`,n)>=2).length;function dy(e,t,n,r,i,a,o=()=>!1){let s=new Set;for(;;){let c,l=0,u;for(let r of Object.keys(oy)){if(s.has(r))continue;let i=1-ly(e,r,t,a)/n(r);i>l+1e-9&&([c,l]=[r,i])}if(!c)return;for(let n of e){let e=n.exercises.reduce((e,n)=>e+n[t],0);if(!(e>=i||o(n.exercises)))for(let i of n.exercises){if(cy.has(i.slot))continue;let o=i[t];o>=r||sy(a(i.id),c)<1||Object.keys(oy).some(e=>sy(a(i.id),e)>0&&ly([n],e,t,a)+sy(a(i.id),e)>11)||(!u||o<u.sets||o===u.sets&&e<u.day)&&(u={exercise:i,sets:o,day:e})}}u?u.exercise[t]++:s.add(c)}}function fy(e,t){return Object.keys(oy).map(n=>({group:n,label:oy[n].label,small:!!oy[n].small,start:ly(e.days,n,`startSets`,t),end:ly(e.days,n,`maxSets`,t),days:uy(e.days,n,t)}))}var py=864e5,my=Object.keys(oy),hy=(e=new Date)=>new Date(e).toLocaleDateString(`sv`),gy=(e,t)=>{let n=new Date(`${e}T12:00:00`);return n.setDate(n.getDate()+t),hy(n)},_y=(e,t)=>Math.round((Date.parse(t)-Date.parse(e))/py);function vy(e,t,n){if(e<2)return 0;let r=e<=3?1:e<=11?2:3;return Math.min(4,Math.max(Math.min(r,2),r+(+(t<1)+ +(n===`slow`))-+(n===`fast`)))}function yy(e,t){let n=e=>e.filter(e=>e.done&&e.reps).sort((e,t)=>(t.weight??0)-(e.weight??0)||t.reps-e.reps)[0],[r,i]=[n(e),n(t)];return!r||!i?null:(i.weight??0)>(r.weight??0)?!1:(i.weight??0)<(r.weight??0)?i.reps<=r.reps+1:i.reps<=r.reps-2}function by(e,t=`good`){let n=e.filter(e=>e.finished).sort((e,t)=>e.date.localeCompare(t.date)),r=new Map,i=[];for(let e of n){let t=0,n=0,a=7;for(let i of e.exercises){if(!i.sets.some(e=>e.done))continue;let o=r.get(i.id);r.set(i.id,{date:e.date,sets:i.sets});let s=o?_y(hy(o.date),hy(e.date)):0;if(!o||s<1||s>7)continue;let c=yy(o.sets,i.sets);c!==null&&(n++,a=Math.min(a,s),c&&t++)}n>=2&&i.push({bad:t*2>=n||e.check?.sore===2,gap:a})}let a=i.slice(-8),o=a.filter(e=>e.bad).length,s=a.length;return s<4?{pace:t===`poor`?`slow`:`normal`,seen:s,bad:o}:o/s>=.5?{pace:`slow`,seen:s,bad:o}:s>=6&&o===0&&t===`good`&&a.filter(e=>e.gap<=3).length>=3?{pace:`fast`,seen:s,bad:o}:{pace:`normal`,seen:s,bad:o}}function xy(e,t,n,r,i){let a=new Map;for(let o of e){let e=hy(o.date);if(!(_y(e,i)>4))for(let s of my){let c=gy(e,vy(o.exercises.reduce((e,n)=>e+n.sets.filter(e=>e.done).length*sy(t(n.id),s),0),n,r));c>i&&c>(a.get(s)??``)&&a.set(s,c)}}return a}var Sy=(e,t)=>my.map(n=>e.map(e=>ly([e],n,`maxSets`,t)));function Cy(e,t,n,r,i){let a=Sy(e,n),o=[];return my.forEach((e,n)=>{let s=t.map((e,t)=>({weekday:e,sets:a[n][t]})).filter(e=>e.sets>=2).sort((e,t)=>e.weekday-t.weekday);s.length<2||s.forEach((t,n)=>{let a=(s[(n+1)%s.length].weekday-t.weekday+7)%7||7,c=vy(t.sets,r,i);a<c&&o.push({group:e,has:a,needs:c})})}),o}function*wy(e,t=[]){if(t.length===e)return void(yield t);for(let n=0;n<e;n++)t.includes(n)||(yield*wy(e,[...t,n]))}function*Ty(e,t){if(t===0)return void(yield[]);for(let n=0;n<=e.length-t;n++)for(let r of Ty(e.slice(n+1),t-1))yield[e[n],...r]}function Ey(e,t,n,r,i,a,o){let s=e.length,c=Sy(e,t),l=c.map(e=>e.map(e=>vy(e,n,r))),u=a&&a.length===s?[a.map(e=>(e-i+7)%7).sort((e,t)=>e-t)]:[...Ty([1,2,3,4,5,6],s-1)].map(e=>[0,...e]),d={cost:1/0,order:[],weekdays:[]};for(let t of u){let n=t.map((e,n)=>(t[(n+1)%s]-e+7)%7||7).reduce((e,t)=>e+(t-7/s)**2,0)*.05;for(let r of o?wy(s):[[...e.keys()]]){let e=n;for(let n=0;n<my.length&&e<d.cost;n++){let i=-1,a=-1,o=oy[my[n]].small?.4:1,u=(t,i,a)=>{let s=l[n][r[t]]-a;s>0&&(e+=o*s*s*(c[n][r[i]]>=4?1:.5))};for(let e=0;e<s;e++)c[n][r[e]]<2||(a>=0?u(a,e,t[e]-t[a]):i=e,a=e);a>i&&u(a,i,t[i]+7-t[a])}e<d.cost-1e-9&&(d={cost:e,order:r,weekdays:t.map(e=>(e+i)%7)})}}return{order:d.order,weekdays:d.weekdays}}function e2(e,t,n,r,i,a){let o=t.filter(e=>e.finished).map(e=>hy(e.date)).sort(),s=e.weekdays?.[n],c=a;if(s!==void 0){let t=o.length?gy(o.at(-1),1):hy(e.createdAt);for(let e=0;e<6&&new Date(`${t}T12:00:00`).getDay()!==s;e++)t=gy(t,1);t>a&&(c=t)}let l=[...i].filter(([t])=>ly([e.days[n]],t,`maxSets`,r)>=2);return{day:l.reduce((e,[,t])=>t>e?t:e,c),waiting:l.filter(([,e])=>e>c).map(([e])=>e)}}var t2=e=>e.sore===2||e.sleep===2&&e.energy===2?`rest`:e.sleep+e.sore+e.energy>=2?`less`:`go`,n2={creatine:{label:`肌酸`,sure:`good`,use:`对力量和短时间高强度运动有帮助，配合训练效果更明显。体重常会多 1–2 公斤，主要是水。`,recovery:`能不能让人恢复得更快，综合研究没有一致结果，所以不会因为吃了它就给你少排休息。`,dose:()=>`每天 3–5 克，什么时间吃都行`},caffeine:{label:`咖啡因、咖啡、氮泵`,sure:`good`,use:`练前吃，对耐力和冲刺有小幅帮助。吃多了会心慌、恶心、睡不着。`,recovery:`不加快恢复。吃太晚影响睡眠，反而拖慢恢复，睡前 8 小时内最好不要吃。`,dose:e=>`练前约 60 分钟，每公斤体重 3 毫克以内先试，也就是你 ${Math.min(200,Math.round(e*3/10)*10)} 毫克以内。算上咖啡、茶和氮泵，一天不要超过 400 毫克`},protein:{label:`蛋白粉`,sure:`good`,use:`方便补蛋白质，不比鸡蛋、牛奶、肉更神奇。记进饮食里，算在每天的总量内。`,recovery:`综合研究里，它没有减轻肌肉酸痛。蛋白质总量吃够才是关键。`},beta:{label:`β-丙氨酸`,sure:`some`,use:`对 30 秒到 10 分钟的高强度运动可能有一点帮助，每个人差别很大。皮肤会发麻，通常会自己消失。`,recovery:`没有看到加快恢复的可靠证据。`,dose:()=>`小份多次吃，要连续吃几周才有作用`},nitrate:{label:`甜菜根汁、硝酸盐`,sure:`some`,use:`对几分钟到 40 分钟的耐力运动可能有帮助，练得很好的人效果更小。`,recovery:`没有看到加快恢复的可靠证据。`,dose:()=>`运动前 2–3 小时`},bicarb:{label:`小苏打`,sure:`some`,use:`对约 1 分钟的全力运动有一点帮助，但很容易肚子不舒服，高血压或要限盐的人不要用。`,recovery:`不加快恢复。`},omega:{label:`鱼油`,sure:`weak`,use:`运动方面的证据不一致，多吃鱼可能是更好的选择。`,recovery:`减轻酸痛的结果不一致。`},cherry:{label:`酸樱桃汁、姜黄素`,sure:`weak`,use:`可能减轻肌肉损伤的指标。`,recovery:`国际奥委会认为还需要更多研究，暂不推荐，所以不计入恢复。`},vitd:{label:`维生素 D`,sure:`some`,use:`缺的人补了有好处，不缺的人多吃没有用。可以先抽血查一查，按医生说的量吃。`,recovery:`不直接加快恢复。`},collagen:{label:`胶原蛋白、明胶`,sure:`weak`,use:`风险低，关节可能舒服一点，但研究很少，功能上的好处还不清楚。`,recovery:`没有可靠证据。不能代替蛋白粉或肉蛋奶。`},hmb:{label:`HMB`,sure:`weak`,use:`好处很小，普通蛋白质可能就能做到。`,recovery:`对肌肉损伤的作用不清楚。`},bcaa:{label:`支链氨基酸（BCAA）`,sure:`weak`,use:`蛋白质吃够的话，一般不用另外买。`,recovery:`没有可靠的长期证据。`},antiox:{label:`大剂量维生素 C、E`,sure:`bad`,use:`单独大量吃，可能削弱训练效果。从水果蔬菜里吃就好。`,recovery:`不建议为了恢复而吃。`},drugs:{label:`类固醇、SARMs 等`,sure:`bad`,use:`有心脏、肝脏和激素方面的风险，这里不提供用法，也不会按它来加训练量。`,recovery:`已经在用的话，请如实告诉医生并定期检查，不要自己突然停药。`}};function r2(e){try{let t=JSON.parse(e||`{}`);return Object.fromEntries(Object.entries(t??{}).filter(([e,t])=>e in n2&&typeof t==`string`&&/^\d{4}-\d\d-\d\d$/.test(t)))}catch{return{}}}function i2(e,t,n){let r=t.creatine;return!r||_y(r,n)>38?e:e.filter(e=>_y(r,e.date)>=10)}var a2=[`quad`,`ham`,`glute`],o2=[`力量加跳跃的综合研究 2026`,`https://pmc.ncbi.nlm.nih.gov/articles/PMC12903741/`],s2={jump:{label:`跳得更高`,kind:`ability`,a:[`起跳 A`,`jump squat hop ham row core`],b:[`起跳 B`,`bound hinge jump lunge chest calf core`],more:`upper`,most:4,big:[4,6],small:[8,12],focus:a2,about:`每周 2 天先跳、再练大重量的腿。每次跳都用全力，次数不多，中间休息够。更多天数加的是上半身，不是更多跳跃。`,outside:`每 3–4 周测一次摸高或立定跳远，看有没有进步。`,sure:`good`,basis:`大重量深蹲和跳跃在同一次训练里交替做，比只练力量，纵跳平均多进步 2.5 厘米。`,sources:[o2,[`三种力量训练的比较 2025`,`https://pmc.ncbi.nlm.nih.gov/articles/PMC12705363/`]],video:`弹跳训练 力量`},speed:{label:`跑得更快`,kind:`ability`,a:[`速度 A`,`bound squat nordic hop row core`],b:[`速度 B`,`clean hinge jump lunge chest calf core`],more:`upper`,most:4,big:[4,6],small:[6,10],focus:a2,about:`每周 2 天练向前跳、快速提拉和大重量的腿，加上大腿后侧。`,outside:`冲刺要在操场上练：每周 1–2 次，跑 4–6 趟 20–30 米，每趟走回来休息够。`,sure:`good`,basis:`力量和跳跃交替做，比只练力量，20 米冲刺平均快 0.1 秒。`,sources:[o2,[`三种力量训练的比较 2025`,`https://pmc.ncbi.nlm.nih.gov/articles/PMC12705363/`]],video:`短跑 力量训练`},run:{label:`长跑`,kind:`ability`,a:[`跑步力量 A`,`hop squat ham calf row core`],b:[`跑步力量 B`,`jump hinge lunge calf chest core`],more:`upper`,most:3,big:[4,6],small:[8,12],focus:a2,about:`每周 2–3 次大重量、少次数的力量，加少量弹跳，帮你跑得更省力。`,outside:`跑步照你自己的计划来。力量课尽量别放在长跑或间歇的前一天。`,sure:`good`,basis:`综合 38 项研究、894 名跑者，用最大重量的八成以上来练，跑步成绩更好；大重量加跳跃可能更好，只练跳跃则不明显。`,sources:[[`Llanos-Lagos 等 2024`,`https://pmc.ncbi.nlm.nih.gov/articles/PMC11258194/`]],video:`跑者 力量训练`},badminton:{label:`羽毛球`,kind:`ball`,a:[`羽毛球 A`,`bound squat ham calf row cuff core`],b:[`羽毛球 B`,`jump lunge hinge shoulder pulldown twist grip`],more:`upper`,most:4,big:[5,8],small:[8,12],focus:a2,about:`重点是蹬跨、起跳和急停的腿，加上挥拍要用的肩背、躯干和小臂。`,outside:`步法和多球在场上练。大重量尽量在淡季练，比赛前 1–2 周减量。`,sure:`some`,basis:`14 项研究里，腿部力量和跳跃对起跳、移动最有帮助。练大重量后杀球速度提高 15% 的结果只来自一项 24 人的研究。跳跃训练也能改善灵活性，但证据可靠程度较低。`,sources:[[`羽毛球力量训练综述 2025`,`https://pmc.ncbi.nlm.nih.gov/articles/PMC12176550/`],[`羽毛球跳跃训练荟萃分析 2024`,`https://pmc.ncbi.nlm.nih.gov/articles/PMC10963376/`]],video:`羽毛球 力量训练`},volleyball:{label:`排球`,kind:`ball`,a:[`排球 A`,`jump squat nordic shoulder row cuff core`],b:[`排球 B`,`land hinge lunge pulldown calf scap core`],more:`upper`,most:4,big:[5,8],small:[8,12],focus:a2,about:`重点是起跳、单脚落地、大腿后侧，还有扣球要用的肩膀。打球时已经跳得很多，所以健身房里跳得少。`,outside:`打球多的那周，把跳跃去掉。落地时想着“轻轻落下”，膝盖别往里扣。膝盖前面疼就先停跳。`,sure:`some`,basis:`跳跃训练能明显提高排球运动员的纵跳。多种练习结合（平衡、跳跃、大腿后侧、髋部）在青少年球类里约减少四成受伤，但针对排球本身的研究还很少。`,sources:[[`排球跳跃训练荟萃分析 2020`,`https://pmc.ncbi.nlm.nih.gov/articles/PMC7429440`],[`排球防伤和表现综述 2026`,`https://pmc.ncbi.nlm.nih.gov/articles/PMC13341738/`]],video:`排球 弹跳 力量训练`},basketball:{label:`篮球`,kind:`ball`,a:[`篮球 A`,`jump squat nordic chest row core`],b:[`篮球 B`,`land hinge lunge pulldown calf groin core`],more:`upper`,most:4,big:[5,8],small:[8,12],focus:a2,about:`重点是起跳、急停变向和落地，加上对抗要用的上半身。`,outside:`打球前做 10 分钟热身，包括单脚站稳和小幅度落地。崴过脚的话，平衡练习要坚持做。`,sure:`good`,basis:`跳跃训练能提高篮球运动员的弹跳、冲刺、变向、平衡和力量。力量和跳跃结合，对弹跳和变向也有帮助，不过只有 7 项试验。`,sources:[[`篮球跳跃训练荟萃分析 2022`,`https://pmc.ncbi.nlm.nih.gov/articles/PMC9729929/`],[`篮球复合训练荟萃分析 2025`,`https://www.frontiersin.org/journals/sports-and-active-living/articles/10.3389/fspor.2025.1669334/full`]],video:`篮球 体能 力量训练`},football:{label:`足球`,kind:`ball`,a:[`足球 A`,`bound squat nordic groin row core`],b:[`足球 B`,`jump hinge lunge groin calf chest core`],more:`upper`,most:4,big:[4,6],small:[6,10],focus:a2,about:`重点是冲刺变向的腿，还有最容易拉伤的大腿后侧和内侧。`,outside:`踢球前做国际足联的“11+”热身。大腿后侧的北欧腿弯举一开始会很酸，先从每组 3 次做起，比赛前两天不做。`,sure:`good`,basis:`做北欧腿弯举的球员，大腿后侧拉伤的风险约降低 65%；练大腿内侧，腹股沟问题的可能性约降低 41%。研究对象大多是男球员。`,sources:[[`足球肌肉损伤的预防与治疗 2020`,`https://pmc.ncbi.nlm.nih.gov/articles/PMC7212929`],[`足球跳跃训练综述 2022`,`https://pmc.ncbi.nlm.nih.gov/articles/PMC9230747`]],video:`足球 体能 北欧腿弯举`},tennis:{label:`网球`,kind:`ball`,a:[`网球 A`,`throw squat ham row chest cuff twist`],b:[`网球 B`,`bound hinge lunge pulldown shoulder scap twist`],more:`upper`,most:4,big:[5,8],small:[8,12],focus:a2,about:`重点是蹬地、转体到挥臂这一整条发力，加上保护肩膀的外旋和肩胛练习。`,outside:`每周 2–3 次就够。发球练得多的那天，肩膀少练一点。`,sure:`good`,basis:`16 项试验里，力量训练能小幅提高发球速度；力量、药球、平衡和跳跃结合的效果可能更大；只练核心则看不出作用。`,sources:[[`网球发球速度荟萃分析 2025`,`https://pmc.ncbi.nlm.nih.gov/articles/PMC11747802/`],[`网球跳跃训练荟萃分析 2022`,`https://pmc.ncbi.nlm.nih.gov/articles/PMC9729950`]],video:`网球 体能 力量训练`},tabletennis:{label:`乒乓球`,kind:`ball`,a:[`乒乓球 A`,`hop squat ham row cuff twist`],b:[`乒乓球 B`,`bound lunge hinge pulldown twist grip`],more:`upper`,most:3,big:[5,8],small:[10,15],focus:a2,about:`重点是快速小步移动、转腰发力，还有肩膀和小臂的耐力。`,outside:`步法和多球在台上练。`,sure:`little`,basis:`没有找到专门针对乒乓球健身的可靠综述，这份安排参考的是网球、羽毛球和跳跃训练的研究。`,sources:[[`网球发球速度荟萃分析 2025`,`https://pmc.ncbi.nlm.nih.gov/articles/PMC11747802/`],[`羽毛球力量训练综述 2025`,`https://pmc.ncbi.nlm.nih.gov/articles/PMC12176550/`]],video:`乒乓球 体能 力量训练`},ball:{label:`其他球类`,kind:`ball`,a:[`球类 A`,`jump squat chest row ham core`],b:[`球类 B`,`bound hinge lunge pulldown groin shoulder core`],more:`upper`,most:4,big:[5,8],small:[8,12],focus:a2,about:`手球、橄榄球、棒垒球这类都适合：跳、变向、大腿内外侧、上肢推拉都练到。`,outside:`比赛前一两天不要练腿。`,sure:`some`,basis:`参考的是多种球类的综合研究：跳跃训练对女子足球、篮球、手球和排球运动员的弹跳和变向都有帮助。`,sources:[o2,[`女子球类跳跃训练 2025`,`https://www.frontiersin.org/journals/physiology/articles/10.3389/fphys.2025.1639477/pdf`]],video:`球类 体能训练`},ski:{label:`滑雪、单板`,kind:`other`,a:[`滑雪 A`,`jump squat nordic lunge row twist`],b:[`滑雪 B`,`bound hinge lunge quad groin core`],more:`upper`,most:4,big:[5,8],small:[10,15],focus:a2,about:`重点是能一直半蹲、控制下坡的大腿前后侧，加上左右移动和躯干稳定。每次下放都用 3 秒左右，这最像滑雪时的发力。`,outside:`最好雪季前 6–8 周开始练。滑雪当天越滑越累时，摔倒受伤的机会可能更大，觉得腿软就收工。请戴头盔，固定器找专业的人调。`,sure:`little`,basis:`24 名业余滑雪者滑 4 小时后，大腿后侧下放时的力量两腿都下降，左腿前侧也下降，第二天还没完全恢复，所以作者建议加练慢慢下放的动作。还没有证据说明这样练能减少受伤。`,sources:[[`业余滑雪者的腿部疲劳 2015`,`https://pmc.ncbi.nlm.nih.gov/articles/PMC5117052`],[`业余滑雪防伤综述 2013`,`https://link.springer.com/article/10.1007/s40279-013-0032-2`]],video:`滑雪 体能 力量训练`},archery:{label:`射箭`,kind:`other`,a:[`射箭 A`,`row scap cuff squat side core`],b:[`射箭 B`,`pulldown rear cuff hinge triceps scap twist`],more:`legs`,most:3,big:[8,12],small:[10,15],focus:[`back`,`core`],about:`重点是拉弓的背、稳住肩胛和肩外旋的小肌肉，还有站得稳的躯干。左右两边都要练，不要只练拉弓的那只手。`,outside:`练箭多的那天，肩膀的小重量练习放在练箭之后。肩膀疼就先减少拉弓次数，不要靠加重量解决。`,sure:`little`,basis:`肩膀是射箭最常受伤的地方。一项 26 人的试验里，做 6 周肩胛稳定练习，肩膀活动范围变大，但力量没有明显增加，也没有测射箭成绩。`,sources:[[`射箭运动员肩胛练习 2026`,`https://pmc.ncbi.nlm.nih.gov/articles/PMC13833017`]],video:`射箭 体能 肩部训练`},swim:{label:`游泳`,kind:`other`,a:[`游泳 A`,`pulldown squat chest cuff triceps core`],b:[`游泳 B`,`jump pulldown hinge row scap core`],more:`legs`,most:3,big:[4,6],small:[8,12],focus:[`back`],about:`重点是划水的背、出发和转身蹬壁的腿，加上保护肩膀的外旋和肩胛练习。`,outside:`力量放在游泳后面，或分开几个小时。肩膀练习少而精，每次不超过 5 个。`,sure:`some`,basis:`综合 27 项研究，游泳加力量训练，似乎比只游泳进步更多，但哪种练法最好没有共识。`,sources:[[`游泳力量训练综述 2022`,`https://pmc.ncbi.nlm.nih.gov/articles/PMC8804114`],[`游泳肩的运动预防 2022`,`https://pubmed.ncbi.nlm.nih.gov/35735465/`]],video:`游泳 陆上 力量训练`},climb:{label:`攀岩`,kind:`other`,a:[`攀岩 A`,`pulldown chest scap squat cuff core`],b:[`攀岩 B`,`pulldown row shoulder hinge biceps core`],more:`legs`,most:3,big:[4,6],small:[8,12],focus:[`back`,`core`],about:`重点是拉的力量、肩膀稳定和核心，也补上攀岩练不到的推。组数少、强度高，把体力留给爬。`,outside:`指力板和校园板先不要急着练，新手和中级爬友的手指容易受伤，正常爬就在练手指。`,sure:`some`,basis:`综合研究里，专门的手指和上肢力量练习能提高测试成绩。综述建议每周 2 次、每个动作一两组高强度，手指和肩膀是最常受伤的地方。`,sources:[[`攀岩训练荟萃分析 2022`,`https://pmc.ncbi.nlm.nih.gov/articles/PMC9806751`],[`攀岩力量与防伤综述 2024`,`https://pmc.ncbi.nlm.nih.gov/articles/PMC10798940/`]],video:`攀岩 力量训练`},cycle:{label:`骑行`,kind:`other`,a:[`骑行 A`,`squat hinge ham calf row core`],b:[`骑行 B`,`squat lunge glute chest pulldown core`],more:`upper`,most:3,big:[4,6],small:[8,12],focus:a2,about:`重点是大重量、少次数的腿，不是在健身房里再练一次耐力。上半身和核心帮你长时间保持姿势。`,outside:`力量课别放在长骑或间歇的前一天。`,sure:`some`,basis:`有专门分析大重量训练对骑行表现的综合研究，但我们只看到了摘要，具体数字没有核对。安排参考的是长跑的研究。`,sources:[[`骑行大重量训练荟萃分析 2025`,`https://link.springer.com/article/10.1007/s00421-025-05883-2`],[`Llanos-Lagos 等 2024（长跑）`,`https://pmc.ncbi.nlm.nih.gov/articles/PMC11258194/`]],video:`骑行 力量训练`},golf:{label:`高尔夫`,kind:`other`,a:[`高尔夫 A`,`throw squat ham row chest twist`],b:[`高尔夫 B`,`jump hinge lunge pulldown shoulder twist`],more:`upper`,most:3,big:[5,8],small:[8,12],focus:a2,about:`重点是蹬地和转体的爆发力，不用在挥杆时加重物。`,outside:`挥杆练习照常。打球当天早上不要练大重量。`,sure:`some`,basis:`女子球员的研究里，力量和上下肢爆发力越好，杆头速度往往越快。这是关联，不等于练了就一定变快；直接试验大多用普通力量训练。`,sources:[[`高尔夫杆头速度荟萃分析 2024`,`https://pmc.ncbi.nlm.nih.gov/articles/PMC11239735`],[`高尔夫力量训练综述 2021`,`https://pubmed.ncbi.nlm.nih.gov/34224506/`]],video:`高尔夫 体能 力量训练`}},c2=Object.keys(s2),l2=e=>e in s2,u2={good:`研究较多`,some:`有一些研究`,little:`研究很少`},d2={auto:`按研究推荐`,parts:`分部位练`,full:`每次全身`,half:`上下肢分开`,ppl:`推 / 拉 / 腿`,custom:`自己选部位`},f2={chest:{label:`胸`,slots:`chest upperchest fly chest`},back:{label:`背`,slots:`pulldown row straight row`},shoulder:{label:`肩`,slots:`shoulder side rear side`},legs:{label:`腿`,slots:`squat hinge quad ham lunge calf`},glute:{label:`臀`,slots:`glute lunge hinge glute`},biceps:{label:`二头`,slots:`biceps biceps`},triceps:{label:`三头`,slots:`triceps triceps`},core:{label:`核心`,slots:`core core`}},p2={squat:{label:`深蹲`,big:!0,gym:[`Barbell Squat`,`Machine Leg Press`,`Machine Hack Squat`,`Front Squat`,`Smith Machine Squat`,`Dumbbell Goblet Squat`],dumbbell:[`Dumbbell Goblet Squat`,`Dumbbell Front Squat`,`Dumbbell Squat`],body:[`Bodyweight Squat`,`Bodyweight Box Squat`,`Jump Squats`]},hinge:{label:`硬拉`,big:!0,gym:[`Barbell Romanian Deadlift`,`Barbell Deadlift`,`Trap Bar Deadlift`,`Dumbbell Stiff Leg Deadlift`,`Machine 45 Degree Back Extension`],dumbbell:[`Dumbbell Stiff Leg Deadlift`,`Dumbbell Deadlift`,`Kickstand Dumbbell Romanian Deadlift`],body:[`Single Legged Romanian Deadlifts`,`Single Leg Glute Bridge`]},glute:{label:`臀部`,big:!0,gym:[`Barbell Hip Thrust`,`Machine Hip Thrust`,`Cable Pull Through`],dumbbell:[`Dumbbell Single Leg Hip Thrust`,`Dumbbell Feet Elevated Glute Bridge`],body:[`Glute Bridge`,`Single-Leg Hip Thrust`,`Frog Pump`]},lunge:{label:`单腿`,big:!0,gym:[`Dumbbell Bulgarian Split Squat`,`Dumbbell Walking Lunges`,`Dumbbell Reverse Lunge`,`Barbell Split Squat`],dumbbell:[`Dumbbell Bulgarian Split Squat`,`Dumbbell Reverse Lunge`,`Dumbbell Walking Lunges`],body:[`Bulgarian Split Squat`,`Bodyweight Reverse Lunge`,`Walking Lunge`,`Bodyweight Step-Up`]},quad:{label:`大腿前侧`,gym:[`Machine Leg Extension`,`Machine Plate Loaded Leg Extension`],dumbbell:[`Dumbbell Step-Up (Low)`,`Dumbbell Lateral Lunge`],body:[`Bodyweight Step-Up`,`Bodyweight Alternating Lateral Lunge`,`Sissy Squat`]},ham:{label:`大腿后侧`,gym:[`Seated Leg Curl`,`Lying Leg Curl`,`Stability Ball Leg Curl`],dumbbell:[`Dumbbell Leg Curl`,`Single-Leg Dumbbell Romanian Deadlift`],body:[`Towel Slide Leg Curl`,`Eccentric Nordic Assisted`,`Nordic Hamstring Curl`]},calf:{label:`小腿`,gym:[`Standing Calf Raise (Machine)`,`Machine Seated Calf Raise`,`Calf Press`],dumbbell:[`Dumbbell Single Leg Calf Raise`],body:[`Single-Leg Standing Calf Raise`,`Bent Knee Soleus Raise`]},chest:{label:`胸部推`,big:!0,gym:[`Barbell Bench Press`,`Dumbbell Bench Press`,`Machine Chest Press`,`Smith Machine Bench Press`],dumbbell:[`Dumbbell Bench Press`,`Floor Press`,`Neutral-Grip Dumbbell Bench Press`],body:[`Push Up`,`Decline Push Up`,`Wide Push-Up`,`Incline Push Up`,`Bodyweight Knee Push Ups`]},upperchest:{label:`上胸推`,big:!0,gym:[`Dumbbell Incline Bench Press`,`Barbell Incline Bench Press`,`Incline Machine Chest Press`],dumbbell:[`Dumbbell Incline Bench Press`,`Dumbbell Incline Chest Fly`],body:[`Decline Push Up`,`Parallel Bar Dips`,`Archer Push-Up`]},shoulder:{label:`肩部推`,big:!0,gym:[`Barbell Overhead Press`,`Dumbbell Seated Overhead Press`,`Selectorized Overhead Press Machine`],dumbbell:[`Dumbbell Seated Overhead Press`,`Standing Dumbbell Overhead Press`,`Arnold Press`],body:[`Pike Push-Up`]},pulldown:{label:`背部下拉`,big:!0,gym:[`Pull Ups`,`Lat Pulldown`,`Neutral-Grip Lat Pulldown`,`Machine Assisted Pull Up`],dumbbell:[`Dumbbell Pullover`,`Dumbbell Row Unilateral`],body:[`Pull Ups`,`Chin Ups`,`Band Assisted Pull-Up`,`Foot Assisted Pull-Up`]},row:{label:`背部划船`,big:!0,gym:[`Barbell Bent Over Row`,`Machine Seated Cable Row`,`Chest-Supported Dumbbell Row`,`Dumbbell Single Arm Row`],dumbbell:[`Dumbbell Single Arm Row`,`Dumbbell Row Bilateral`,`Chest-Supported Dumbbell Row`],body:[`Inverted Row`,`Towel Doorframe Row`]},fly:{label:`夹胸`,gym:[`Cable Pec Fly`,`Machine Pec Fly`,`Dumbbell Chest Fly`],dumbbell:[`Dumbbell Chest Fly`,`Dumbbell Incline Chest Fly`],body:[`Wide Push-Up`,`Incline Push Up`]},straight:{label:`背阔肌`,gym:[`Straight-Arm Lat Pulldown`,`Cable Rope Pullover`,`Machine Lat Pullover`],dumbbell:[`Dumbbell Pullover`],body:[`Scapular Pull-Up`,`Supermans`]},side:{label:`肩中束`,gym:[`Dumbbell Lateral Raise`,`Cable Low Single Arm Lateral Raise`,`Machine Lateral Raise`],dumbbell:[`Dumbbell Lateral Raise`,`Dumbbell Seated Lateral Raises`],body:[`Side Plank Lateral Raise`,`Pike Push-Up`]},rear:{label:`肩后束`,gym:[`Cable Rope Face Pulls`,`Reverse Pec Deck`,`Dumbbell Rear Delt Fly`],dumbbell:[`Dumbbell Rear Delt Fly`,`Dumbbell Seated Rear Delt Fly`],body:[`Prone Y T Raises`,`Supermans`]},biceps:{label:`肱二头肌`,gym:[`Dumbbell Curl`,`Cable Bar Curl`,`EZ Bar Preacher Curl`,`Dumbbell Hammer Curl`],dumbbell:[`Dumbbell Curl`,`Dumbbell Hammer Curl`,`Dumbbell Incline Curl`],body:[`Chin Ups`,`Towel Isometric Curls`]},triceps:{label:`肱三头肌`,gym:[`Cable Rope Pushdown`,`Cable Rope Overhead Tricep Extension`,`EZ Bar Skullcrusher`],dumbbell:[`Dumbbell Seated Overhead Tricep Extension`,`Dumbbell Skullcrusher`,`Dumbbell Tricep Kickback`],body:[`Diamond Push Ups`,`Bench Dips`]},jump:{label:`起跳`,big:!0,gym:[`Box Jump`,`Vertical Jump`,`Jump Squats`,`Tuck Jump`],dumbbell:[`Vertical Jump`,`Jump Squats`,`Tuck Jump`],body:[`Vertical Jump`,`Jump Squats`,`Tuck Jump`]},hop:{label:`脚踝弹性`,gym:[`Pogo Hops`,`Single Leg Hop`],dumbbell:[`Pogo Hops`,`Single Leg Hop`],body:[`Pogo Hops`,`Single Leg Hop`]},bound:{label:`向前、向侧跳`,big:!0,gym:[`Broad Jump`,`Skater Bound`,`Bounds`,`Single Leg Bound`],dumbbell:[`Broad Jump`,`Skater Bound`,`Bounds`],body:[`Broad Jump`,`Skater Bound`,`Bounds`]},clean:{label:`快速提拉`,big:!0,gym:[`Hang Power Clean`,`Power Clean - no overhead press`],dumbbell:[`Dumbbell Push Press`,`Single Arm Dumbbell Snatch`],body:[`Jump Squats`,`Broad Jump`]},throw:{label:`抛掷`,gym:[`Medicine Ball Throw`],dumbbell:[`Dumbbell Push Press`],body:[`Push Up`]},groin:{label:`大腿内侧`,gym:[`Copenhagen Plank`,`Machine Hip Adduction`,`Slider Adductor Slide`],dumbbell:[`Copenhagen Plank`,`Dumbbell Lateral Lunge`],body:[`Copenhagen Plank`,`Bodyweight Alternating Lateral Lunge`]},land:{label:`落地`,big:!0,gym:[`2-to-1 Landing`,`Snap Down Landing`],dumbbell:[`2-to-1 Landing`,`Snap Down Landing`],body:[`2-to-1 Landing`,`Snap Down Landing`]},nordic:{label:`大腿后侧慢放`,gym:[`Eccentric Nordic Assisted`,`Nordic Hamstring Curl`],dumbbell:[`Eccentric Nordic Assisted`,`Nordic Hamstring Curl`],body:[`Eccentric Nordic Assisted`,`Nordic Hamstring Curl`]},cuff:{label:`肩外旋`,gym:[`Cable External Rotation`,`Cable Rope Face Pulls`],dumbbell:[`Dumbbell Lying Single Arm Rear Lateral Raise`,`Dumbbell Rear Delt Fly`],body:[`Prone Y T Raises`]},scap:{label:`肩胛稳定`,gym:[`Push-Up Plus`,`Prone Y T Raises`],dumbbell:[`Push-Up Plus`,`Prone Y T Raises`],body:[`Push-Up Plus`,`Prone Y T Raises`]},twist:{label:`转体、抗转体`,gym:[`Cable Pallof Press`,`Cable Wood Chopper`,`Cable Standing Low To High Wood Chopper`],dumbbell:[`Dumbbell Russian Twist`,`Bird Dog`],body:[`Bodyweight Russian Twist`,`Bird Dog`]},grip:{label:`小臂`,gym:[`Dumbbell Wrist Curl`,`Dumbbell Wrist Extension`],dumbbell:[`Dumbbell Wrist Curl`,`Dumbbell Wrist Extension`],body:[`Towel Isometric Curls`]},core:{label:`核心`,gym:[`Kneeling Cable Crunch`,`Hanging Knee Raises`,`Cable Pallof Press`,`Dead Bug`],dumbbell:[`Dumbbell Russian Twist`,`Reverse Crunch`,`Dead Bug`],body:[`Reverse Crunch`,`Dead Bug`,`Bicycle Crunches`,`Hanging Knee Raises`]}},m2=[[`全身 A`,`squat chest row ham side core`],[`全身 B`,`hinge chest pulldown lunge shoulder triceps core`],[`全身 C`,`squat upperchest row ham side biceps calf core`]],h2=[`上肢 A`,`chest row shoulder pulldown side biceps triceps`],g2=[`下肢 A`,`squat hinge lunge ham calf core`],_2=[`推（胸、肩、三头）`,`chest shoulder upperchest side triceps`],v2=[`拉（背、二头）`,`pulldown row rear straight biceps core`],y2=[`腿、核心`,`squat hinge quad ham calf core`],b2=[`上肢 B`,`upperchest pulldown fly row side triceps biceps`],x2=[`下肢 B`,`hinge squat quad ham core`],S2={2:[[`chest`,`shoulder`,`triceps`,`core`],[`back`,`legs`,`biceps`,`core`]],3:[[`chest`,`triceps`,`core`],[`back`,`biceps`],[`legs`,`shoulder`,`core`]],4:[[`chest`,`triceps`],[`back`,`biceps`,`core`],[`legs`],[`shoulder`,`biceps`,`triceps`,`core`]],5:[[`chest`,`core`],[`back`],[`legs`],[`shoulder`,`core`],[`biceps`,`triceps`,`core`]],6:[[`chest`,`core`],[`back`],[`legs`],[`shoulder`,`core`],[`biceps`,`triceps`],[`glute`,`core`]]};function C2(e){let t=e.length===1?6:e.length===2?4:e.length===3?3:e.length===4?2:1;return[e.map(e=>f2[e].label).join(` + `),e.map(e=>f2[e].slots.split(` `).slice(0,t).join(` `)).join(` `)]}var w2=e=>structuredClone(S2[e]),T2={upper:[[`上肢 A`,`chest row shoulder pulldown core`],[`上肢 B`,`pulldown upperchest row rear core`]],legs:[[`腿和核心`,`squat hinge lunge calf core`],[`腿和核心 B`,`hinge squat ham core`]]},E2=e=>e.replace(`clean`,`jump`).replace(`hinge jump lunge`,`hinge lunge`),e4=e=>[2,3,4].filter(t=>t<=s2[e].most);function t4(e){if(l2(e.goal)){let{a:t,b:n,more:r,most:i}=s2[e.goal],[a,o]=[t,n].map(([t,n])=>[t,e.level===`new`?E2(n):n]),[s,c]=T2[r];return[[a,o],[a,s,o],[a,s,o,c]][Math.min(i,Math.max(2,e.days))-2]}if(e.style===`custom`)return e.parts.slice(0,e.days).map(C2);if(e.style===`parts`)return S2[e.days].map(C2);let t=[h2,g2,b2,x2],n=[_2,v2,y2],r={auto:e.days<=3?m2:e.days===4?t:e.days===5?[h2,g2,...n]:n,full:m2,half:t,ppl:n}[e.style];return Array.from({length:e.days},(e,t)=>r[t%r.length])}var n4={muscle:{big:[6,10],small:[10,15],rest:[120,90]},strength:{big:[4,6],small:[8,12],rest:[180,90]},fat:{big:[6,10],small:[10,15],rest:[120,75]}},r4={size:{new:[6,10],some:[10,14],much:[12,18]},strength:{new:[5,8],some:[6,10],much:[8,12]}},i4={new:{exercise:[3,4],day:[18,22]},some:{exercise:[4,5],day:[22,26]},much:{exercise:[4,5],day:[25,30]}},a4=(e,t,n)=>{let r=!l2(e.goal)||t===`core`?1:s2[e.goal].focus.includes(t)?t===`back`?1.6:1.25:.6;return Math.round(r4[e.goal===`strength`||l2(e.goal)?`strength`:`size`][e.level][n]*(oy[t].small?.6:1)*r)},o4=6,s4=/^barbell|^pull ups|^front squat|nordic h|copenhagen|archer|sissy|^trap bar|pistol/i,c4=/dumbbell|floor press/i,l4=/barbell|machine|cable|smith|press$|pulldown|leg curl \(|seated leg curl|lying leg curl|pec deck|landmine|belt squat|leg press|leg extension|ball/i,u4=(e,t)=>t===`gym`||t===`dumbbell`&&c4.test(e)||!(c4.test(e)||l4.test(e));function d4(e,t){let n=p2[e][t.gear];if(e===`jump`&&t.level===`new`&&(n=[`Snap Down Landing`,...n]),t.avoid?.length){let r=(wv[e]??[]).filter(e=>u4(e,t.gear)),i=e=>!Cv(e,t.avoid);n=n.every(i)?n:[...new Set([...n.filter(i),...r.filter(i)])]}return t.level===`new`?[...n.filter(e=>!s4.test(e)),...n.filter(e=>s4.test(e))]:n}function f4(e,t){if(e===`hop`)return{repMin:8,repMax:10,rest:60};if(cy.has(e))return{repMin:3,repMax:5,rest:120};if(e===`nordic`)return{repMin:3,repMax:6,rest:120};let n=l2(t.goal)?{...s2[t.goal],rest:[150,90]}:n4[t.goal],r=!!p2[e].big,[i,a]=r?n.big:n.small;return t.gear===`body`?[i,a]=r?[6,15]:[10,20]:t.level===`new`&&i<5&&([i,a]=[5,8]),{repMin:i,repMax:a,rest:n.rest[+!r]}}var p4=[[`quad`,`squat`,`大腿前侧`],[`ham`,`hinge`,`大腿后侧`],[`glute`,`glute`,`臀`],[`back`,`row`,`背`],[`chest`,`chest`,`胸`],[`core`,`core`,`核心`]],m4={muscle:`增肌`,strength:`力量`,fat:`减脂`,...Object.fromEntries(Object.entries(s2).map(([e,t])=>[e,t.label]))};function h4(e,t,n,r){let i={};return e.map(([e,a])=>{let o=new Set,s=[];for(let e of a.split(` `)){let a=d4(e,t).map(n).filter(e=>e!==void 0),c=i[e]??0,l=a.map((e,t)=>a[(c+t)%a.length]).find(e=>!o.has(e.id));l&&(i[e]=c+1,o.add(l.id),r.set(l.id,l),s.push({id:l.id,name:l.name,slot:e,startSets:2,maxSets:2,...f4(e,t)}))}for(let e of t.avoid?.length?[`core`,`row`,`glute`,`chest`,`ham`,`quad`,`biceps`,`side`]:[]){if(s.length>=4)break;let i=d4(e,t).map(n).find(e=>e&&!o.has(e.id));i&&(o.add(i.id),r.set(i.id,i),s.push({id:i.id,name:i.name,slot:e,startSets:2,maxSets:2,...f4(e,t)}))}return{name:e,exercises:s}})}function g4(e,t,n,r){let i=e.map(()=>[]),a=h4(e,t,n,r),o=e=>r.get(e),s=e.length;for(let[c,l,u]of p4){if(uy(a,c,o)!==1)continue;let d=a.findIndex(e=>ly([e],c,`maxSets`,o)>=2),f=e=>Math.min((e-d+s)%s,(d-e+s)%s),p=[...a.keys()].filter(e=>e!==d).sort((e,t)=>a[e].exercises.length-a[t].exercises.length+2*(f(t)-f(e)))[0],m=e[p][1].split(` `),h=m.indexOf(`core`);m.splice(h<0?m.length:h,0,l),i[p].push(u),e=e.map((e,t)=>t===p?[e[0],m.join(` `)]:e),a=h4(e,t,n,r)}return a.map((e,t)=>({...e,name:i[t].length?`${e.name} · 补${i[t].join(`、`)}`:e.name}))}function _4(e,t,n=e.sleep===`poor`?`slow`:`normal`,r=new Date().getDay()){let i=new Map,a=e=>i.get(e),o=e.twice&&!l2(e.goal)?g4(t4(e),e,t,i):h4(t4(e),e,t,i),s=i4[e.level],c=t=>n=>v4(n,e=>e[t])/60>=e.time-2,l=t=>l2(e.goal)&&(e.play??1)>=3?a4(e,t,0):n===`slow`?Math.round((a4(e,t,0)+a4(e,t,1))/2):a4(e,t,1);for(let t of o)y4(t.exercises,e.time,a);dy(o,`startSets`,t=>a4(e,t,0),s.exercise[0],s.day[0],a,c(`startSets`));for(let t of o.flatMap(e=>e.exercises))cy.has(t.slot)&&(t.startSets=e.level===`new`||l2(e.goal)&&(e.play??1)>=3?2:3),t.maxSets=t.startSets;for(let e of o)for(let t of Object.keys(oy))for(;ly([e],t,`maxSets`,a)>11;){let n=e.exercises.filter(e=>e.maxSets>1&&sy(a(e.id),t)>0).sort((e,t)=>t.maxSets-e.maxSets)[0];if(!n)break;n.startSets=--n.maxSets}dy(o,`maxSets`,l,l2(e.goal)?4:s.exercise[1],s.day[1],a,c(`maxSets`));let u=Ey(o,a,1,n,r,e.weekdays.length===e.days?e.weekdays:null,e.style!==`custom`||l2(e.goal));return o=u.order.map(e=>o[e]),{goal:e.goal,level:e.level,sleep:e.sleep,weekdays:u.weekdays,name:`${m4[e.goal]} · 每周 ${o.length} 天`,weeks:o4,days:o,status:`active`,createdAt:new Date().toISOString()}}var v4=(e,t)=>e.reduce((e,n)=>e+t(n)*(40+n.rest),0);function y4(e,t,n){for(let r=e.length-1;r>=0&&v4(e,()=>2)/60>t;r--){let t=e.filter((e,t)=>t!==r);Object.keys(oy).filter(t=>sy(n(e[r].id),t)===1).every(e=>t.some(t=>sy(n(t.id),e)===1))&&e.splice(r,1)}}var b4=(e,t)=>Math.round(v4(e,t)/60/5)*5,x4={base:`https://dashscope.aliyuncs.com/compatible-mode/v1`,model:`qwen3-vl-plus`};function S4(e){try{let t=JSON.parse(e||`null`);return t&&typeof t.key==`string`&&t.key&&typeof t.base==`string`&&typeof t.model==`string`?t:null}catch{return null}}async function C4(e,t,n){let r=await fetch(`${e.base.replace(/\/+$/,``)}/chat/completions`,{method:`POST`,signal:n,headers:{"Content-Type":`application/json`,Authorization:`Bearer ${e.key}`},body:JSON.stringify({model:e.model,temperature:0,messages:[{role:`user`,content:t}]})});if(r.status===401||r.status===403)throw Error(`密钥不对，或者没有开通这个模型。请到“AI 设置”检查。`);if(r.status===429)throw Error(`太频繁，或者账户额度用完了。等一会儿再试，或到服务商那里看看余额。`);if(!r.ok)throw Error(`服务商返回了错误（${r.status}）。请检查模型名称，或稍后再试。`);let i=(await r.json()).choices?.[0]?.message?.content;if(typeof i!=`string`)throw Error(`没有看懂 AI 的回复，请再试一次。`);return i}function w4(e){let t=e.indexOf(`{`),n=e.lastIndexOf(`}`);if(t<0||n<t)throw Error(`no json`);let r=JSON.parse(e.slice(t,n+1));if(typeof r!=`object`||!r||Array.isArray(r))throw Error(`no object`);return r}var T4=(e,t,n=200)=>Array.isArray(e)?e.filter(e=>typeof e==`string`&&e.trim().length>0).slice(0,t).map(e=>e.trim().slice(0,n)):[];function E4(e,t){let n=new Map;for(let r of Object.keys(p2)){let i=[...d4(r,e),...e.gear===`gym`?d4(r,{...e,gear:`dumbbell`}):[],...e.gear===`gym`?wv[r]??[]:[]];for(let a of i){let i=t.get(a);i&&!n.has(i.id)&&!Cv(a,e.avoid??[])&&n.set(i.id,{entry:i,slot:r})}}return n}var e3={auto:`由你决定`,parts:`分部位`,full:`全身`,half:`上下肢分开`,ppl:`推拉腿`,custom:`自选部位`},t3=`日一二三四五六`;function n3(e,t){let n=e.wish,r=e.sessions.filter(e=>e.finished).sort((e,t)=>t.date.localeCompare(e.date)).slice(0,6).map(e=>`${e.date.slice(0,10)}：${e.exercises.map(e=>({e,sets:e.sets.filter(e=>e.done)})).filter(e=>e.sets.length).map(({e,sets:t})=>`${e.name} ${t.map(e=>`${e.weight?`${e.weight}kg×`:``}${e.reps??0}`).join(`/`)}`).join(`；`)}`);return`你是谨慎的力量训练教练。请根据下面的情况，制定一份 6 周训练计划。

【情况】
${[`目标：${m4[n.goal]}`,l2(n.goal)&&`${s2[n.goal].about}本人每周练这项运动 ${{1:`0–2`,3:`3–4`,5:`5 次以上`}[n.play??1]} 次，力量训练是辅助，不要练到影响运动本身`,`每周 ${n.days} 天，每次最多 ${n.time} 分钟`,`器械：${{gym:`健身房`,dumbbell:`只有哑铃`,body:`徒手，最好有单杠`}[n.gear]}`,`经验：${{new:`不到半年`,some:`半年到两年`,much:`两年以上`}[n.level]}`,!l2(n.goal)&&`喜欢的分法：${e3[n.style]}`,n.weekdays.length===n.days&&`能练的日子：周${n.weekdays.map(e=>t3[e]).join(`、周`)}`,`恢复速度：${{slow:`偏慢`,normal:`一般`,fast:`偏快`}[e.pace]}；睡眠：${n.sleep===`poor`?`经常不到 6 小时`:`7 小时左右`}`,e.body&&`${e.body.sex===`male`?`男`:`女`}，${e.body.age} 岁，${e.body.height} 厘米，${e.body.weight} 公斤`,e.limits.length&&`现在不舒服的地方：${e.limits.map(e=>`${bv[e.site]}（疼 ${e.score}/10，从 ${e.since} 开始）`).join(`、`)}。会加重它的动作已经从列表里去掉`,Object.keys(e.taken).length&&`在吃的补剂：${Object.keys(e.taken).map(e=>n2[e].label).join(`、`)}。不要因此增加训练量`,r.length&&`最近的训练：
${r.join(`
`)}`,e.now&&`现在的计划：${e.now.days.map(e=>`${e.name}：${e.exercises.map(e=>`${e.id}×${e.startSets}-${e.maxSets}组`).join(`，`)}`).join(` | `)}`,e.note.trim()&&`本人补充：${e.note.trim().slice(0,1e3)}`,...e.answers.filter(e=>e.answer.trim()).map(e=>`你问过“${e.ask}”，回答：${e.answer.trim().slice(0,300)}`)].filter(Boolean).join(`
`)}

【必须遵守】
1. 正好 ${n.days} 个训练日，每天 3–9 个动作，时间不超过 ${n.time} 分钟（每组按 40 秒加休息算）。
2. 只能用下面列表里的动作，原样写它的 id，不能自己编。
3. ${l2(n.goal)?`${s2[n.goal].focus.map(e=>oy[e].label).join(`、`)}和核心每周至少练 2 次`:`除非本人要求，每个大肌群（胸、背、大腿前侧、大腿后侧、臀）和核心每周至少练 2 次`}，同一块肌肉中间隔 2 天。
4. 一块肌肉一次不超过 11 组。大肌群每周组数：新手 6–10 组，有基础 10–14 组，老手 12–18 组；目标是力量或运动能力时少三分之一左右。
5. 长力量用 4–6 次的大重量；增肌 5–30 次都可以；新手不低于 5 次。大动作休息 120–180 秒，小动作 60–90 秒。
6. 跳跃和快速提拉放最前面，每次全力 3–5 次，每次训练不超过 80 跳。
7. 不要诊断疾病，不要建议药物。有危险信号就在 why 里提醒看医生。
8. 信息不够、会明显影响计划时，在 ask 里问最多 3 个问题，同时仍给出一份稳妥的计划。

【可用的动作】id｜名称｜用途
${[...t.values()].map(({entry:e,slot:t})=>`${e.id}｜${e.name}｜${p2[t].label}`).join(`
`)}

【回复格式】只回复 JSON，不要别的文字：
{"days":[{"name":"全身 A","exercises":[{"id":"动作id","sets":3,"setsLast":4,"repMin":6,"repMax":10,"rest":120}]}],"why":["为什么这样安排，最多 5 条，每条一句话"],"ask":["想再了解的问题"]}
sets 是第 1 周的组数，setsLast 是第 6 周的组数。`}var r3=(e,t,n,r)=>{let i=Math.round(typeof e==`string`?parseFloat(e):e);return Number.isFinite(i)?Math.min(n,Math.max(t,i)):r};function i3(e,t,n,r,i=new Date().getDay()){let a=w4(e);if(!Array.isArray(a.days)||!a.days.length)throw Error(`no days`);let o=[],s=0,c=0,l=[];for(let e of a.days.slice(0,t.days)){if(!e||!Array.isArray(e.exercises))continue;let r=[];for(let i of e.exercises.slice(0,12)){let e=typeof i?.id==`string`?n.get(i.id):void 0;if(!e){s++;continue}if(r.some(t=>t.id===e.entry.id))continue;let a=f4(e.slot,t),o=cy.has(e.slot),c=r3(i.repMin,o?1:t.level===`new`?5:3,o?10:25,a.repMin),l=r3(i.sets,1,5,3),u=r3(i.setsLast,l,Math.min(6,l+2),l);r.push({id:e.entry.id,name:e.entry.name,slot:e.slot,repMin:c,repMax:Math.max(c+1,r3(i.repMax,c,o?12:30,a.repMax)),rest:r3(i.rest,45,300,a.rest),startSets:l,maxSets:o?l:u})}for(let e of[`startSets`,`maxSets`])for(let t of Object.keys(oy)){let i=e=>{let r=Math.max(0,...n.get(e.id).entry.muscles.filter(e=>oy[t].muscles.includes(e.english)).map(e=>e.share));return(r>=.75?1:r>=.3?.5:0)*(cy.has(e.slot)?.5:1)};for(;r.reduce((t,n)=>t+n[e]*i(n),0)>11;){let t=r.filter(t=>i(t)>0&&t[e]>1).sort((t,n)=>n[e]-t[e])[0];if(!t)break;t[e]--,c++}}let i=e=>r.reduce((t,n)=>t+n[e]*(40+n.rest),0)/60;for(let e of[`startSets`,`maxSets`])for(;i(e)>t.time+5;){let t=[...r].reverse().sort((t,n)=>n[e]-t[e])[0];t[e]>1?t[e]--:r.pop(),c++}for(let e of r)e.maxSets=Math.max(e.maxSets,e.startSets);let a=typeof e.name==`string`&&e.name.trim()?e.name.trim().slice(0,24):`第 ${l.length+1} 天`;r.length&&l.push({name:a,exercises:r})}if(l.length!==t.days||l.some(e=>e.exercises.length<2))throw Error(`days`);s&&o.push(`去掉了 ${s} 个动作库里没有、或现在不适合你的动作`),c&&o.push(`减少了几组，避免时间太长，或一块肌肉一次练太多`);let u=Ey(l,e=>n.get(e)?.entry,1,r,i,t.weekdays.length===l.length?t.weekdays:null,!0);return{program:{goal:t.goal,level:t.level,sleep:t.sleep,ai:!0,weekdays:u.weekdays,name:`${m4[t.goal]} · AI 定制`,weeks:6,days:u.order.map(e=>l[e]),status:`active`,createdAt:new Date().toISOString()},why:T4(a.why,5),ask:T4(a.ask,3),fixed:o}}var a3=e=>`你是谨慎的力量训练教练，不是医生。固定规则已经排除了需要急诊的情况。请根据下面的描述，列出和动作有关的可能情况，以及怎么改动作、重量或安排。不要诊断疾病，不要建议药物或注射。拿不准就说拿不准。

${e}

只回复 JSON，不要别的文字：
{"maybe":["可能的情况，从最可能到最不可能，最多 4 条"],"try":["现在可以试的改法，具体到做法，最多 5 条"],"ask":["还想知道什么才能更准，最多 3 个问题"],"doctor":"什么情况下要去看医生，一句话"}`;function o3(e){let t=w4(e),n={maybe:T4(t.maybe,4),try:T4(t.try,5),ask:T4(t.ask,3),doctor:typeof t.doctor==`string`?t.doctor.trim().slice(0,200):``};if(!n.maybe.length&&!n.try.length)throw Error(`empty`);return n}var s3=()=>S4(_6(`photo`));function c3(e){let t=s3(),n=t??{...x4,key:``},r=$(`dialog`,{}),i=(e,t,r=`text`)=>{let i=$(`input`,{type:r,value:n[t],ariaLabel:e,autocomplete:`off`,spellcheck:!1});return i.oninput=()=>n[t]=i.value.trim(),$(`label`,{className:`field wide`},$(`span`,{},e),i)},a=$(`p`,{className:`hint`,hidden:!0,role:`alert`});r.append($(`h2`,{},`AI 设置`),$(`p`,{},`填一次，拍照识别、定制计划和分析不适都能自动用。默认是阿里云百炼的通义千问；也可以换成别家兼容 OpenAI 格式、允许网页调用的服务，比如 Kimi 或硅基流动。拍照要选能看图的模型。`),$(`p`,{},$(`a`,{href:`https://help.aliyun.com/zh/model-studio/get-api-key`,target:`_blank`,rel:`noopener`},`怎么获取通义千问的密钥`)),i(`地址（Base URL）`,`base`),i(`API 密钥`,`key`,`password`),i(`模型`,`model`),a,$(`p`,{className:`quiet`},`费用由服务商向你收取，建议在那边设一个很低的额度。密钥只存在这台手机里，不进备份。照片和文字只发给你选的服务商。不要把密钥告诉别人。`),$(`button`,{className:`main`,id:`key`,onclick:()=>{!n.key||!n.model||!/^https:\/\/[^/]+\.[^/]+/.test(n.base)?(a.textContent=`三项都要填，地址要以 https:// 开头。`,a.hidden=!1):(v6(`photo`,JSON.stringify(n)),r.close(),g6(`已保存。拍照识别、AI 定制计划和 AI 分析都会用它。`),e?.())}},`保存`),t?$(`button`,{className:`plain`,onclick:()=>{v6(`photo`,``),r.close(),g6(`密钥已从这台手机删除。`)}},`删除密钥`):``,$(`button`,{className:`plain`,onclick:()=>r.close()},`取消`)),b6(r)}function l3(e,t,n,r,i){let a=s3(),o=$(`p`,{role:`status`});if(a){let s=$(`button`,{hidden:!0},`再试一次`),c=async()=>{s.hidden=!0,o.className=``,o.textContent=`AI 正在想，通常要半分钟左右，请不要离开…`;try{let e=await C4(a,t,i),o;try{o=n(e)}catch{throw Error(`AI 的回复不符合要求。再试一次，或者换一个更强的模型。`)}r(o)}catch(e){if(i.aborted)return;o.className=`hint`,o.textContent=e instanceof TypeError?`连不上 AI 服务。请检查网络，或到“AI 设置”检查地址。`:e.message,s.hidden=!1}};s.onclick=()=>void c(),e.replaceChildren(o,s),c();return}let s=$(`textarea`,{rows:5,placeholder:`把 AI 的回复粘贴到这里`,ariaLabel:`AI 的回复`}),c=$(`button`,{},`复制提问的话`);c.onclick=async()=>{try{await navigator.clipboard.writeText(t),c.textContent=`已复制 ✓`}catch{s.value=t,s.select(),o.textContent=`没能自动复制。请手动复制下面框里的话，发给 AI。`}},e.replaceChildren($(`ol`,{},$(`li`,{},`点“复制提问的话”。`),$(`li`,{},`打开你常用的 AI App，粘贴发送。`),$(`li`,{},`复制它的回复，贴到下面。`)),c,s,o,$(`button`,{className:`main`,id:`take`,onclick:()=>{let e;try{e=n(s.value)}catch{o.className=`hint`,o.textContent=`没有读懂，或内容不符合要求。请把 AI 回复里从 { 到 } 的整段都复制过来。`;return}r(e)}},`读取结果`),$(`button`,{className:`plain`,onclick:()=>c3()},`填 AI 密钥，以后自动完成`))}function u3(e,t,n,r){let i=$(`dialog`,{className:`tall`,id:`coach`}),a=$(`div`,{className:`steps`}),o=new AbortController,s=E4(e.wish,t);i.addEventListener(`close`,()=>o.abort()),i.append($(`h2`,{},`AI 定制计划`),a,$(`button`,{className:`plain`,onclick:()=>i.close()},`取消`));let c={body:e.body,sessions:e.sessions},l=()=>{let t=$(`textarea`,{rows:4,value:e.note,placeholder:`比如：周末要打球；想多练肩；卧推一直上不去；不喜欢深蹲…`,ariaLabel:`说说你的情况`});t.oninput=()=>e.note=t.value;let n=$(`input`,{type:`checkbox`,checked:!0}),r=$(`pre`,{}),i=()=>r.textContent=n3(e,s);n.onchange=()=>{e.body=n.checked?c.body:null,e.sessions=n.checked?c.sessions:[],i()};let o=$(`details`,{className:`card`},$(`summary`,{},`看看会发出去什么`),r);o.ontoggle=i,a.replaceChildren($(`p`,{},`会按你上面选的目标、天数和器械来排。还有什么想告诉它的？`),t,$(`label`,{className:`check`},n,$(`span`,{},`附上身体数据和最近的训练，会更准`)),o,$(`button`,{className:`main`,id:`ask`,onclick:()=>u()},s3()?`生成`:`下一步`),$(`p`,{className:`quiet`},`AI 出的计划会再过一遍这里的规则。研究里，教练给早期 AI 写的计划打分只是中等，所以请把它当参考。`))},u=()=>l3(a,n3(e,s),t=>i3(t,e.wish,s,e.pace),d,o.signal),d=t=>{let o=t.program,s=t.ask.map(e=>({ask:e,answer:``}));a.replaceChildren(...o.days.map((e,t)=>$(`details`,{className:`card`,open:t===0},$(`summary`,{},$(`b`,{},`周${`日一二三四五六`[o.weekdays[t]]}　${e.name}`),$(`small`,{},` 约 ${b4(e.exercises,e=>e.maxSets)} 分钟以内`)),...e.exercises.map(e=>$(`div`,{className:`row`},$(`span`,{},e.name),$(`span`,{className:`quiet`},`${e.startSets===e.maxSets?e.startSets:`${e.startSets}→${e.maxSets}`} 组 × ${e.repMin}–${e.repMax}`))))),...t.why.length?[$(`h3`,{},`AI 的理由`),$(`ul`,{},...t.why.map(e=>$(`li`,{},e)))]:[],...t.fixed.map(e=>$(`p`,{className:`hint`},`规则${e}。`)),n(o),$(`button`,{className:`main`,id:`accept`,onclick:()=>(i.close(),r(o))},`用这个计划`),...s.length?[$(`h3`,{},`AI 还想知道`),...s.map(e=>{let t=$(`input`,{type:`text`,ariaLabel:e.ask,maxLength:300});return t.oninput=()=>e.answer=t.value,$(`label`,{className:`field wide`},$(`span`,{},e.ask),t)}),$(`button`,{id:`reply`,onclick:()=>(e.answers=[...e.answers,...s.filter(e=>e.answer.trim())],u())},`回答后重新生成`)]:[],$(`button`,{className:`plain`,onclick:l},`改一下要求`)),i.scrollTop=0};l(),b6(i)}function d3(e,t,n){let r=$(`dialog`,{className:`tall`,id:`body`}),i=$(`div`,{className:`steps`}),a=new AbortController;r.addEventListener(`close`,()=>a.abort()),r.append($(`h2`,{},e?`「${e.name}」哪里不对劲？`:`哪里不对劲？`),i,$(`button`,{className:`plain`,onclick:()=>r.close()},`关闭`));let o=(...e)=>{i.replaceChildren(...e.filter(e=>!!e)),r.scrollTop=0},s=(e,t,n,r,i)=>{let a=t.map(([e,o])=>$(`button`,{type:`button`,ariaPressed:String(n()===e),data:{[i]:e},onclick:()=>(r(e),a.forEach((n,r)=>n.setAttribute(`aria-pressed`,String(t[r][0]===e))))},o));return $(`fieldset`,{},$(`legend`,{},e),...a)},c=n=>e?null:$(`label`,{className:`field wide`},$(`span`,{},`做哪个动作时`),(()=>{let r=$(`select`,{ariaLabel:`动作`},$(`option`,{value:``},`说不清是哪个动作`),...t.map(e=>$(`option`,{value:e.id},e.name)));return r.onchange=()=>(e=t.find(e=>e.id===r.value)??null,n()),r})()),l=()=>o(c(()=>void 0),$(`button`,{data:{kind:`pain`},onclick:f},`疼，或关节不舒服`),$(`button`,{data:{kind:`feel`},onclick:m},`发力的地方和动作库说的不一样`),$(`button`,{data:{kind:`sore`},onclick:h},`练完肌肉酸`)),u=t=>{let i=(e?.mistakes??[]).filter(e=>t.includes(e.region));if(!e||!i.length)return null;let{id:a}=e;return $(`section`,{},$(`h3`,{},`对照 3D 错误示范`),$(`div`,{className:`chips`},...i.map(e=>$(`button`,{data:{mistake:e.id},onclick:()=>(r.close(),n.show(a,e.id))},e.label))))},d=e=>{let t=$(`textarea`,{rows:3,placeholder:`再说细一点，比如：左边还是右边、蹲到哪里开始、多重、什么时候开始的`,ariaLabel:`更多细节`,maxLength:600}),n=$(`div`,{className:`steps`}),r=(i=``)=>l3(n,a3(`${e}${t.value.trim()?`
本人描述：${t.value.trim()}`:``}${i}`),o3,e=>{let t=e.ask.map(e=>({text:e,value:``})),i=[e.maybe.length>0&&$(`h3`,{},`AI 觉得可能是`),e.maybe.length>0&&$(`ul`,{},...e.maybe.map(e=>$(`li`,{},e))),e.try.length>0&&$(`h3`,{},`AI 建议试试`),e.try.length>0&&$(`ul`,{},...e.try.map(e=>$(`li`,{},e))),e.doctor&&$(`p`,{className:`hint`},`去看医生：${e.doctor}`),...t.map(e=>{let t=$(`input`,{type:`text`,ariaLabel:e.text,maxLength:200});return t.oninput=()=>e.value=t.value,$(`label`,{className:`field wide`},$(`span`,{},e.text),t)}),t.length>0&&$(`button`,{onclick:()=>r(t.filter(e=>e.value.trim()).map(e=>`
问：${e.text} 答：${e.value.trim()}`).join(``))},`回答后再分析`),$(`p`,{className:`quiet`},`AI 看不到你，也可能说错。和上面的规则冲突时，按更保守的来。`)];n.replaceChildren(...i.filter(e=>!!e))},a.signal);return $(`details`,{className:`card`},$(`summary`,{},$(`b`,{},`还不清楚？问问 AI（可选）`)),t,$(`button`,{id:`deeper`,onclick:()=>r()},`分析`),n)},f=()=>{let e={flags:[],score:3},t=$(`fieldset`,{className:`checks`}),n=()=>t.replaceChildren($(`legend`,{},`有这些情况吗？有就勾上`),...Ev(e.site).map(t=>{let n=$(`input`,{type:`checkbox`,value:t.id});return n.onchange=()=>e.flags=n.checked?[...e.flags,t.id]:e.flags.filter(e=>e!==t.id),$(`label`,{className:`check`},n,$(`span`,{},t.text))})),r=$(`p`,{className:`hint`,hidden:!0,role:`alert`}),i=$(`output`,{},`3`),a=$(`input`,{type:`range`,min:`0`,max:`10`,value:`3`,ariaLabel:`有多疼，0 到 10`});a.oninput=()=>(e.score=Number(a.value),i.textContent=a.value),o(s(`哪里疼`,Object.entries(bv),()=>e.site,t=>(e.site=t,e.flags=[],n()),`site`),s(`怎么疼`,[[`dull`,`酸胀、隐隐疼`],[`sharp`,`刺痛`],[`catch`,`卡住、夹住`],[`numb`,`麻、像过电`]],()=>e.type,t=>e.type=t,`type`),s(`什么时候疼`,[[`move`,`做到某个位置时`],[`after`,`练完或第二天`],[`always`,`不动也疼`]],()=>e.when,t=>e.when=t,`when`),s(`多久了`,[[`today`,`今天刚开始`],[`days`,`两周以内`],[`weeks`,`两周以上`]],()=>e.since,t=>e.since=t,`since`),$(`label`,{className:`field`},$(`span`,{},`有多疼`),a,$(`small`,{},i,` / 10`)),t,r,$(`button`,{className:`main`,id:`assess`,onclick:()=>{!e.site||!e.type||!e.when||!e.since?(r.textContent=`上面四项都要选，才能判断。`,r.hidden=!1):p(e)}},`看看怎么办`))},p=t=>{let r=ey(t),i=bv[t.site];if(r===`now`)return o($(`p`,{className:`hint alarm`,id:`result`},`请马上停止训练，去急诊或拨打 120。`),$(`p`,{},`你勾选的情况可能很严重，不能靠改动作解决，也不要等它自己好。身边有人的话，请他陪着你。`));let a=function(e,t){let n=ty.filter(t=>t.site===e);return[...n.filter(e=>e.on?.test(t)),...n.filter(e=>!e.on)].slice(0,3)}(t.site,e?.english??``),s=`动作：${e?`${e.name}（${e.english}）`:`说不清`}
位置：${i}
感觉：${{dull:`酸胀隐痛`,sharp:`刺痛`,catch:`卡住`,numb:`发麻`}[t.type]}
时间：${{move:`做到某个位置时`,after:`练完或第二天`,always:`不动也疼`}[t.when]}，${{today:`今天开始`,days:`两周以内`,weeks:`两周以上`}[t.since]}
程度：${t.score}/10`,c=$(`div`,{className:`steps`}),l=$(`button`,{className:`main`,id:`protect`},`暂时避开会加重${i}的动作`);l.onclick=async()=>{l.disabled=!0;let e=await n.protect(t.site,t.score);c.replaceChildren($(`p`,{className:`hint good`},e.length?`计划已经改好，等不疼了可以一键换回来：`:`记下了。现在的计划里没有需要换的动作，下次制定计划也会避开。`),$(`ul`,{},...e.map(e=>$(`li`,{},e))))},o($(`p`,{className:`hint`,id:`result`},{doctor:`先停下会疼的动作，去医院看一下（骨科或运动医学科）。`,change:`今天别再做这个动作了，换成${i}不疼的。几天后还疼，就去看医生。`,watch:`可以轻一点继续：重量减两成，只在不疼的幅度里做。`}[r]),r===`watch`&&$(`p`,{},`做的时候不超过 3 分疼，第二天早上能恢复原样，就没关系。越做越疼就停。`),$(`h3`,{},`常见的原因和改法`),...a.map(e=>$(`section`,{className:`rule`},$(`p`,{},`可能是：${e.why}。`),$(`p`,{},`试试：${e.fix}。`))),u(xv[t.site]),r!==`watch`&&l,r===`watch`&&$(`button`,{onclick:()=>void l.onclick(new PointerEvent(`click`))},`还是想先避开`),c,d(s),$(`p`,{className:`quiet`},`这是按常见情况给的提示，不是诊断。`))},m=()=>{let t=n=>{if(!e)return o(c(()=>t(n)),$(`p`,{},`先选是哪个动作。`));let r=iy(e.english,e.muscles,n),i=e.muscles.filter(e=>e.share>=.75).map(e=>ny[e.english]??e.name).join(`、`),a=ny[n];o($(`p`,{className:r.kind===`main`?`hint good`:`hint`,id:`result`},{main:`没有错，${a}本来就是这个动作主要练的地方。`,helper:`${a}本来就会帮忙，有感觉是正常的。但如果只有它累，${i}没感觉，就需要改一改。`,other:`这个动作主要练${i}。${a}特别累，多半是在替它用力。`,none:`没感觉不等于没练到。能标准做完，重量或次数在慢慢增加，就有效果。`}[r.kind]),r.kind!==`main`&&$(`h3`,{},`可能的情况和改法`),...r.kind===`main`?[]:r.tips.map(e=>$(`section`,{className:`rule`},$(`p`,{},`可能是：${e.why}。`),$(`p`,{},`试试：${e.fix}。`))),r.kind!==`main`&&$(`section`,{className:`rule`},$(`p`,{},`也可能是：重量太大，或做得太快。`),$(`p`,{},`试试：重量减两成，下放用 2–3 秒，用手摸着${i}找发力的感觉。两三次训练后还不对，就换一个动作。`)),u(e.mistakes.map(e=>e.region)),r.kind!==`main`&&d(`动作：${e.name}（${e.english}）
动作库说主要练：${i}
实际感觉发力的地方：${a}`),$(`button`,{className:`plain`,onclick:m},`重新选`))};o(c(()=>m()),e&&$(`p`,{},`动作库：主要练${e.muscles.filter(e=>e.share>=.75).map(e=>ny[e.english]??e.name).join(`、`)}，${e.muscles.filter(e=>e.share>=.3&&e.share<.75).map(e=>ny[e.english]??e.name).join(`、`)||`没有其他肌肉`}帮忙。`),$(`h3`,{},`你觉得哪里在用力？`),$(`div`,{className:`chips`},...Object.entries(ny).map(([e,n])=>$(`button`,{data:{felt:e},onclick:()=>t(e)},n))))},h=()=>{let e=$(`input`,{type:`checkbox`}),t=$(`input`,{type:`checkbox`}),n=$(`input`,{type:`checkbox`});o($(`fieldset`,{className:`checks`},$(`legend`,{},`有这些情况吗？`),$(`label`,{className:`check`},t,$(`span`,{},`尿变成茶色或酱油色，或肌肉肿得厉害、几乎动不了`)),$(`label`,{className:`check`},n,$(`span`,{},`已经酸了 5 天以上，或只有一个点疼`)),$(`label`,{className:`check`},e,$(`span`,{},`酸得影响正常动作`))),$(`button`,{className:`main`,id:`soreness`,onclick:()=>t.checked?o($(`p`,{className:`hint alarm`,id:`result`},`请马上去急诊。`),$(`p`,{},`这可能是肌肉大量受损，会伤到肾。不要再练，也不要自己吃止痛药等它好。`)):n.checked?o($(`p`,{className:`hint`,id:`result`},`这不太像普通的酸痛。先别练那里，去看一下医生。`),$(`button`,{onclick:f},`按“疼”来判断`)):o($(`p`,{className:`hint good`,id:`result`},`练完一两天肌肉酸，多半是正常的。`),$(`p`,{},`新动作、慢慢下放的动作，或隔很久再练，都容易酸。通常第二、三天最明显，之后自己消失。酸不代表练得好，不酸也不代表没用。`),$(`p`,{},e.checked?`今天先练别的部位，或者休息。开始训练前选“很酸”，会帮你减量。`:`可以照常练，热身多做一组。散步、轻松活动和睡觉都有帮助。`))},`看看怎么办`))};l(),b6(r)}function f3(e,t,n){if(n<=1)return e.startSets;let r=(t-1)/(n-1);return Math.round(e.startSets+(e.maxSets-e.startSets)*r)}function p3(e,t,n){let r=e.filter(e=>e.done&&e.weight!=null&&e.reps!=null);if(r.length===0)return{weight:null,reps:t,reason:`first`};let i=Math.max(...r.map(e=>e.weight)),a=Math.min(...r.filter(e=>e.weight===i).map(e=>e.reps));return a>=n?{weight:i+(i<20?1:2.5),reps:t,reason:`increase`}:a>=t?{weight:i,reps:a+1,reason:`addRep`}:{weight:i,reps:t,reason:`repeat`}}function m3(e){return(e.weight??0)*(1+(e.reps??0)/30)}function h3(e){return e.filter(e=>e.done).sort((e,t)=>m3(t)-m3(e))[0]}var g3=e=>!/barbell|dumbbell|kettlebell|machine|cable|smith|lat pulldown|pulldown|ez bar|leg curl \(|seated leg curl|lying leg curl|pec deck|landmine|weighted|plate|bar pushdown|calf press|front squat|trap bar|floor press|arnold press|clean|snatch|jerk|belt squat|leg press|hip thrust machine/i.test(e);function _3(e,t){return e.goal&&![`muscle`,`fat`].includes(e.goal)?3:Math.max(e.level===`new`?2:1,function(e,t){return t<=1?2:Math.round(3-3*(e-1)/(t-1))}(t,e.weeks))}async function v3(e,t){let n=await Q.sessions.orderBy(`date`).reverse().toArray();for(let r of n){if(r.id===t)continue;let n=r.exercises.find(t=>t.id===e)?.sets.filter(e=>e.done)??[];if(n.length)return n}return[]}function y3(e,t,n,r){let i=e.some(e=>e.done&&(e.weight??0)>0);if(r&&!i){let r=e.filter(e=>e.done&&e.reps!=null).map(e=>e.reps);if(!r.length)return{weight:null,reps:t,note:`第一次做：先试 ${t} 次，动作标准最重要`};let i=Math.min(...r);return i>=n?{weight:null,reps:n,note:`次数已经做满，可以换更难的动作，或者加一点重量`}:{weight:null,reps:Math.max(t,i+1),note:`上次最少 ${i} 次，这次每组多做 1 次`}}let a=p3(e,t,n),o={first:`第一次做：选一个能标准做完 ${t} 次、还有余力的重量`,increase:`上次全部做满，这次加到 ${a.weight} 公斤`,addRep:`重量不变，这次争取每组 ${a.reps} 次`,repeat:`上次没到 ${t} 次，先用同样的重量做稳`}[a.reason];return{weight:a.weight,reps:a.reps,note:o}}async function b3(e,t,n,r){let i=await v3(e.id,r),a=cy.has(e.slot)&&g3(t)?{weight:null,reps:e.repMax,note:`每次都用全力，落地轻、站稳。跳得没刚才高了，就结束这个动作。`}:y3(i,e.repMin,e.repMax,g3(t));return{...e,targetWeight:a.weight,targetReps:a.reps,note:a.note,previous:i,sets:Array.from({length:n},()=>({weight:a.weight,reps:null,rir:null,done:!1}))}}async function x3(e,t,n,r){let i=await Q.sessions.where({programId:e.id}).filter(e=>e.week===t&&e.dayIndex===n).toArray(),a=i.find(e=>!e.finished)??i.at(-1);if(a)return a;let o=await Promise.all(e.days[n].exercises.map(n=>b3(n,r(n.id),f3(n,t,e.weeks)))),s={programId:e.id,week:t,dayIndex:n,date:new Date().toISOString(),finished:!1,exercises:o};return s.id=await Q.sessions.add(s),s}var S3=`fit3d-data-v1`,C3,w3=async e=>{C3??=fetch(`./d/files.json`).then(e=>e.ok?e.json():Promise.reject(Error(String(e.status))));let t=await C3;return[...t.common,...t[e]]},T3=e=>new URL(`./d/${e}`,location.href).href;async function E3(e,t){let n=new Set((await(await caches.open(S3)).keys()).map(e=>e.url));return(await w3(e)).filter(([e])=>{let r=/^[mf](\d+)\.bin$/.exec(e);return!n.has(T3(e))&&!(r&&t&&!t.has(Number(r[1])))})}async function e6(){let e=new Set((await(await caches.open(S3)).keys()).map(e=>e.url));return[...new Map([...await w3(`male`),...await w3(`female`)])].reduce((t,[n,r])=>t+(e.has(T3(n))?r:0),0)}var t6=()=>caches.delete(S3);async function n6(e,t){if(!(`caches`in window)||!(`serviceWorker`in navigator))return null;let n=async(e,t)=>{let n=await E3(e,t);return{missing:n.length,size:Math.ceil(n.reduce((e,[,t])=>e+t,0)/1e6)}};return{kept:Math.ceil(await e6()/1e6),plan:t.size?await n(e,t):null,male:await n(`male`),female:await n(`female`)}}async function r6(e,t,n){let r=await caches.open(S3),i=await E3(e,n),a=i.reduce((e,[,t])=>e+t,0),o=0;navigator.storage?.persist?.();let s=async()=>{for(let e=i.shift();e;e=i.shift()){let[n,i]=e;for(;T1.urgent;)await new Promise(e=>setTimeout(e,200));let s=await fetch(T3(n));if(!s.ok)throw Error(`${s.status} for ${n}`);await r.put(T3(n),s),o+=i,t(o/a)}};await Promise.all([s(),s(),s(),s()])}var i6=e=>document.getElementById(e);function $(e,t={},...n){let r=document.createElement(e),{data:i,...a}=t;return Object.assign(r,a),i&&Object.assign(r.dataset,i),r.append(...n.filter(e=>e!==null&&e!==!1)),r}var a6=e=>new Date(e).toLocaleDateString(`zh-CN`,{month:`long`,day:`numeric`}),o6={gym:`健身房`,dumbbell:`只有哑铃`,body:`徒手（最好有单杠）`},s6={new:`新手（不到半年）`,some:`有基础（半年到两年）`,much:`老手（两年以上）`},c6=null,l6=!1;function u6(e,t,n){let r=i6(`plan`),i=new Map(e.map(e=>[e.english,e])),a=new Map(e.map(e=>[e.id,e])),o=e=>a.get(e)?.english??``,s={goal:`muscle`,gear:`gym`,level:`new`,days:3,style:`auto`,parts:w2(3),time:60,sleep:`good`,twice:!0,weekdays:[]},c=`normal`,l=e=>a.get(e),u=new Set,d=()=>ay(_6(`limits`)),f=()=>({...s,avoid:d().map(e=>e.site)}),p=null;function m(...e){r.replaceChildren($(`div`,{className:`page`},...e)),r.scrollTop=0}let h=()=>Q.programs.where({status:`active`}).last();async function g(){p=null,ib(!1);let e=await h(),t=await Q.sessions.toArray(),n=by(t,e?.sleep??s.sleep);if(c=n.pace,!e)return v6(`next`,``),dispatchEvent(new Event(`trained`)),j();let r=await Q.sessions.where({programId:e.id}).toArray(),i=r.filter(e=>!e.finished&&e.exercises.some(e=>e.sets.some(e=>e.done))).at(-1),a=i??function(e,t){let n=Array.from({length:e.weeks*e.days.length},(t,n)=>({week:Math.floor(n/e.days.length)+1,dayIndex:n%e.days.length})),r=-1;return n.forEach((e,n)=>{t.some(t=>t.week===e.week&&t.dayIndex===e.dayIndex&&t.finished)&&(r=n)}),n[r+1]??null}(e,r),o=r.filter(e=>e.finished),u=a&&e.days[a.dayIndex],f=hy(),g=a?_3(e,a.week):2;if(!e.weekdays&&a){let{weekdays:t}=Ey(e.days,l,g,c,0,null,!1),n=new Date().getDay()-t[a.dayIndex]+7;e.weekdays=t.map(e=>(e+n)%7),await Q.programs.put(e)}let y=xy(t,l,g,c,f),b=a&&e2(e,r,a.dayIndex,l,y,f),C=t.some(e=>e.finished&&hy(e.date)===f),T=!i&&b!==null&&b.day>f;v6(`next`,a&&b?JSON.stringify({day:i?f:b.day,name:u.name,sets:u.exercises.reduce((t,n)=>t+f3(n,a.week,e.weeks),0),week:e.days.map(t=>t.exercises.reduce((t,n)=>t+f3(n,a.week,e.weeks),0))}):``),dispatchEvent(new Event(`trained`)),m($(`h1`,{},e.name),$(`p`,{className:`quiet`},a?`第 ${a.week} 周，共 ${e.weeks} 周 · 已完成 ${o.length} 次训练`:`${e.weeks} 周计划全部完成 🎉`),a&&u?$(`section`,{className:`next`},$(`p`,{},i?`训练进行中`:T?`${C?`今天练完了，`:`今天休息，`}下次 ${d6(b.day,f)}`:`今天练`),$(`h2`,{},u.name),$(`p`,{},`${u.exercises.length} 个动作，约 ${b4(u.exercises,t=>f3(t,a.week,e.weeks))} 分钟`),T&&$(`p`,{className:`told`},b.waiting.length?`${b.waiting.map(e=>oy[e].label).join(`、`)}还在恢复，等到那天再练更好。`:C?`接下来好好吃饭，睡够觉。`:`休息日可以散散步、拉伸，睡够觉，蛋白质照常吃。`),$(`button`,{id:`start`,className:T?``:`main`,onclick:()=>void te(e,a.week,a.dayIndex)},i?`继续训练`:T?`今天就想练`:`开始训练`)):$(`button`,{className:`main`,onclick:()=>j()},`制定下一个计划`),...d().map(t=>w(e,t,f)),_(e),v(y,n,f,t),$(`h3`,{},`本计划的训练日`),!e.goal&&$(`p`,{className:`hint`},`训练规则已经按研究更新。你现在的计划是旧规则生成的，点下面的“重新制定计划”就能用新规则，训练记录会保留。`),...e.days.map((t,n)=>O(e,n,a?.week??e.weeks)),x(e,e.weekdays??[]),k(e),l2(e.goal??`muscle`)&&await D(),E(t),await A(),$(`button`,{id:`wrong`,onclick:()=>S(null,e)},`哪里疼、哪里发力不对`),$(`button`,{onclick:()=>j(e)},`重新制定计划 / 换部位`),fe(e),$(`button`,{className:`plain`,onclick:()=>c3()},`AI 设置`),pe())}function _(e){let t=e.weekdays??[],n=7-t.length;return $(`section`,{className:`card`},$(`h2`,{},`建议的一周`),$(`div`,{className:`week`},...[1,2,3,4,5,6,0].map(e=>{let n=t.indexOf(e);return $(`div`,{className:`${n>=0?`on`:``}${e===new Date().getDay()?` now`:``}`},$(`b`,{},`日一二三四五六`[e]),$(`span`,{},n>=0?`第 ${n+1} 天`:`休息`))})),$(`p`,{className:`quiet`},`每周练 ${t.length} 天，休息 ${n} 天。哪天没练成也没关系，会自动往后顺延。`))}function v(e,t,n,r){let i={slow:`偏慢`,normal:`一般`,fast:`偏快`}[t.pace],a=t.seen<4?`${t.pace===`slow`?`因为你平时睡得少，先按偏慢安排。`:`先按多数人的速度安排。`}同样的动作一周内再练到，才能比较。比较满 4 次训练后，就按你自己的记录算（现在 ${t.seen} 次）。`:`最近能比较的 ${t.seen} 次训练里，有 ${t.bad} 次没练好（成绩明显比上次差，或很酸痛）。${{slow:`所以每块肌肉多休息一天。`,normal:`所以按多数人的速度安排。`,fast:`所以练得特别多时，也不再额外多休息。`}[t.pace]}`;return $(`details`,{className:`card`,id:`recovery`},$(`summary`,{},$(`b`,{},e.size?`恢复情况：${e.size} 个部位还没恢复`:`恢复情况：都恢复好了`)),...Object.keys(oy).map(t=>$(`div`,{className:`row`},$(`span`,{},oy[t].label),$(`span`,{className:`quiet`},e.has(t)?`预计${d6(e.get(t),n)}恢复`:`可以练`))),$(`p`,{},`你的恢复速度：${i}`),...y(r),$(`p`,{className:`quiet`},`${a}这是估计，不是测量；身体觉得累，就多休息。`))}function y(e){let t=r2(_6(`taken`));return Object.keys(t).map(n=>{let r=t[n],[i,a]=[e.filter(e=>hy(e.date)<r),e.filter(e=>hy(e.date)>=r)].map(e=>by(e)),{label:o}=n2[n];if(i.seen<4||a.seen<4)return $(`p`,{className:`quiet`},`${o}：吃之前和之后各有 4 次能比较的训练，才能看出你的恢复有没有变化（现在 ${i.seen} 次和 ${a.seen} 次）。`);let[s,c]=[i,a].map(e=>Math.round(100*e.bad/e.seen));return $(`p`,{},`${o}：吃之前没恢复好的占 ${s}%，吃之后 ${c}%。${Math.abs(s-c)<25?`看不出明显差别。`:`有差别，但也可能是睡眠、饮食或训练变了。`}`)})}function b(e){let t=s2[e],n=(e,t)=>$(`a`,{href:t,target:`_blank`,rel:`noopener`},e);return $(`section`,{className:`card`,id:`sport`},$(`h2`,{},`${t.label}：练什么`),$(`p`,{},t.about),$(`p`,{},t.outside),$(`details`,{},$(`summary`,{},`依据（${u2[t.sure]}）`),$(`p`,{},t.basis),$(`p`,{className:`quiet`},`出处：`,...t.sources.flatMap(([e,t],r)=>[r?`；`:``,n(e,t)]))),$(`p`,{className:`quiet`},`想看教练示范：`,n(`B 站`,`https://search.bilibili.com/all?keyword=${encodeURIComponent(t.video)}`),`、`,n(`YouTube`,`https://www.youtube.com/results?search_query=${encodeURIComponent(t.video)}`),`。视频没有经过我们核对，和这里不一样时以不疼、能控制为准。`))}function x(e,t,n=!1){let r=fy(e,l),i={goal:e.goal??`muscle`,level:e.level??`some`},a=e=>[...new Set(e.map(e=>e.label))].join(`、`),o=r.filter(e=>e.end===0),s=r.filter(e=>!e.small&&e.days===1),u=r.filter(e=>!e.small&&e.end>0&&e.end<a4(i,e.group,1)*.85),d=r.find(e=>e.group===`core`),f=Object.keys(oy).filter(t=>e.days.some(e=>ly([e],t,`maxSets`,l)>11)).map(e=>oy[e]),p=Cy(e.days,t,l,1,c).map(e=>oy[e.group]),m=(e,t,n)=>$(`li`,{className:e?`yes`:`no`},e?t:n),h=l2(i.goal),g=e.days.map(e=>e.exercises.filter(e=>[`jump`,`hop`,`bound`,`land`].includes(e.slot)).reduce((e,t)=>e+t.maxSets*t.repMax,0)),_=l2(i.goal)?r.filter(e=>s2[i.goal].focus.includes(e.group)):[],v=[m(_.every(e=>e.days>=2),`${a(_)}每周练 2 次以上`,`${a(_.filter(e=>e.days<2))}每周不到 2 次`),g.some(e=>e>0)&&$(`li`,{className:`yes`},`每周约 ${g.reduce((e,t)=>e+t,0)} 跳`),m(g.every(e=>e<=80)&&g.reduce((e,t)=>e+t,0)<=250,`跳跃总数不过量（每次 80 跳、每周 250 跳以内）`,`跳得太多，容易伤小腿和膝盖`)],y=[m(!s.length&&!o.some(e=>!e.small),`每个大肌群每周练到 2 次以上`,`${a([...o.filter(e=>!e.small),...s])}每周不到 2 次。总组数够的话增肌差别不大，但对力量不利`),m(!u.length,`大肌群每周的组数够`,`${a(u)}每周组数偏少。加一天，或每次多练一会儿`)],b=[...h?v.filter(e=>e!==!1):y,m(!f.length,`每次训练，一块肌肉不超过 11 组`,`${a(f)}一次练得太多，后面的组收益很小`),m(!p.length,`同一块肌肉两次之间休息够`,`${a(p)}有时隔得太近。换一天练，或减少每周天数`),m(d.days>=2,`核心每周练 ${d.days} 次`,d.end?`核心每周只练 1 次`:`没有安排核心`)],x=b.filter(e=>e.className===`no`).length;return $(`details`,{className:`card`,id:`checked`,open:n},$(`summary`,{},$(`b`,{},x?`对照研究：${b.length-x} 项合适，${x} 项要注意`:`对照研究：${b.length} 项都合适`)),$(`ul`,{className:`checked`},...b),$(`p`,{className:`quiet`},`每一项的论文出处，在“说明 → ${h?`为某项运动健身的依据`:`训练计划的依据`}”。`))}function S(e,n){let r=[...new Set((n?.days??[]).flatMap(e=>e.exercises.map(e=>e.id)))].map(e=>a.get(e)).filter(e=>e!==void 0);d3(e?a.get(e)??null:null,r,{show:t,protect:(e,t)=>C(e,t,n),rest:()=>void g()})}async function C(e,t,n){let r=d(),a=[...new Set([...r.map(e=>e.site),e])],c=[],l=[];n&&n.days.forEach((e,t)=>{for(let r=e.exercises.length-1;r>=0;r--){let u=e.exercises[r];if(!Cv(o(u.id),a))continue;let d=new Set(e.exercises.map(e=>e.id)),f=[...d4(u.slot,{gear:s.gear,level:s.level,avoid:a}),...(wv[u.slot]??[]).filter(e=>s.gear===`gym`&&!Cv(e,a))].map(e=>i.get(e)).find(e=>e&&!d.has(e.id));c.push({day:t,index:r,from:u,to:f?.id??null}),f?e.exercises[r]={...u,id:f.id,name:f.name,...f4(u.slot,{...s,goal:n.goal??s.goal,gear:g3(f.english)?`body`:`gym`})}:e.exercises.length>1?e.exercises.splice(r,1):c.pop(),l.push(f?`${u.name} → ${f.name}`:`去掉 ${u.name}`)}}),n&&c.length&&await Q.programs.put(n);let u=r.find(t=>t.site===e),f={site:e,score:t,since:u?.since??hy(),asked:hy(),programId:n?.id,changed:[...u?.changed??[],...c]};if(v6(`limits`,JSON.stringify([...r.filter(t=>t.site!==e),f])),p&&n){let e=p,t=[];for(let r of e.exercises){if(!Cv(o(r.id),a)||r.sets.some(e=>e.done)){t.push(r);continue}let i=c.find(t=>t.day===e.dayIndex&&t.from.id===r.id),s=i?.to&&n.days[e.dayIndex].exercises.find(e=>e.id===i.to);s&&t.push(await b3(s,o(s.id),r.sets.length,e.id))}t.length&&(e.exercises=t),await re(),ie(n)}else await g();return[...new Set(l)]}function w(e,t,n){let r=bv[t.site],i=_y(t.since,n),a=e=>v6(`limits`,JSON.stringify(e)),s=async()=>{if(t.programId===e.id)for(let n of[...t.changed].reverse()){let r=e.days[n.day]?.exercises;if(!r||r.some(e=>e.id===n.from.id)||Cv(o(n.from.id),d().filter(e=>e.site!==t.site).map(e=>e.site)))continue;let i=n.to?r.findIndex(e=>e.id===n.to):-1;i>=0?r[i]=n.from:n.to||r.splice(Math.min(n.index,r.length),0,n.from)}await Q.programs.put(e),a(d().filter(e=>e.site!==t.site)),await g(),g6(`太好了，原来的动作换回来了。第一周重量先减两成。`)},c=async()=>{a(d().map(e=>e.site===t.site?{...e,asked:n}:e)),await g(),g6(i>=14?`已经两周多了还疼，建议去骨科或运动医学科看一下。`:`好，继续避开。明天再问你。`)};return $(`section`,{className:`card`,data:{pain:t.site}},$(`h2`,{},`${r}：正在避开加重它的动作`),$(`p`,{},t.asked<n?`今天${r}怎么样？`:`已经 ${i+1} 天。疼得更厉害、发麻或没力气，就去看医生。`),i>=14&&$(`p`,{className:`hint`},`超过两周了，建议去骨科或运动医学科看一下。`),$(`div`,{className:`tools`},$(`button`,{data:{better:t.site},onclick:()=>void s()},`不疼了`),$(`button`,{onclick:()=>void c()},`差不多`),$(`button`,{onclick:()=>S(null,e)},`更疼了`)))}function T(e,t){let n=e.targetWeight??0;if(t>1||n<30||!p2[e.slot].big)return null;let r=e=>Math.round(n*e/2.5)*2.5;return $(`p`,{className:`quiet`},`热身：${r(.5)} 公斤 × 8，${r(.7)} × 4${n>=60?`，${r(.85)} × 2`:``}`)}function E(e){let t=new Map;for(let n of e.filter(e=>e.finished).sort((e,t)=>e.date.localeCompare(t.date)))for(let e of n.exercises){let n=h3(e.sets.filter(e=>(e.weight??0)>0));if(!n)continue;let r=t.get(e.id)??{name:e.name,list:[]};r.list.push(m3(n)),t.set(e.id,r)}let n=[...t.values()].filter(e=>e.list.length>=2).sort((e,t)=>t.list.length-e.list.length).slice(0,8);return n.length?$(`details`,{className:`card`,id:`progress`},$(`summary`,{},$(`b`,{},`力量进步`)),...n.map(e=>{let[t,n]=[Math.min(...e.list),Math.max(...e.list)],r=document.createElementNS(`http://www.w3.org/2000/svg`,`svg`);r.setAttribute(`viewBox`,`0 0 80 24`),r.setAttribute(`aria-hidden`,`true`);let i=document.createElementNS(`http://www.w3.org/2000/svg`,`polyline`);i.setAttribute(`points`,e.list.map((r,i)=>`${2+76*i/(e.list.length-1)},${22-20*(r-t)/Math.max(n-t,1)}`).join(` `)),r.append(i);let a=Math.round(100*(e.list.at(-1)-e.list[0])/e.list[0]);return $(`div`,{className:`grow`},$(`span`,{},e.name),r,$(`span`,{},`${Math.round(e.list.at(-1))} 公斤`,$(`small`,{},` ${a>=0?`+`:``}${a}%`)))}),$(`p`,{className:`quiet`},`数字是按重量和次数估算的“最多能举一次的重量”，不用真的去试。`)):null}async function D(){let e={jump:[`原地摸高`,`厘米`,!0],broad:[`立定跳远`,`厘米`,!0],sprint:[`30 米冲刺`,`秒`,!1],run:[`5 公里`,`分钟`,!1]},t=await Q.tests.toArray();return $(`details`,{className:`card`,id:`tests`},$(`summary`,{},$(`b`,{},`成绩测试`)),$(`p`,{className:`quiet`},`每 3–4 周测一次，休息好再测，每次条件尽量一样。`),...Object.entries(e).map(([e,[n,r,i]])=>{let a=t.filter(t=>t.kind===e).sort((e,t)=>e.date.localeCompare(t.date)||e.id-t.id),o=$(`input`,{type:`text`,inputMode:`decimal`,ariaLabel:n,autocomplete:`off`}),s=async()=>{let t=parseFloat(o.value.replace(/[,，。]/g,`.`));if(!(t>0&&t<1e3))return g6(`请填一个数字。`);await Q.tests.add({kind:e,date:hy(),value:t}),await g()},c=a.length>1?Math.round((a.at(-1).value-a[0].value)*100)/100:0;return $(`div`,{},$(`div`,{className:`tools`},$(`label`,{className:`field`},$(`span`,{},n),o,$(`small`,{},r)),$(`button`,{data:{test:e},onclick:()=>void s()},`记录`)),a.length>0&&$(`p`,{className:`quiet`},`最近：${a.slice(-4).map(e=>e.value).join(` → `)} ${r}${c?`，比第一次${c>0===i?`进步`:`退步`} ${Math.abs(c)} ${r}`:``}`))}))}function O(e,n,r){let i=e.days[n];return $(`details`,{className:`card`},$(`summary`,{},$(`b`,{},`第 ${n+1} 天　${i.name}`)),...i.exercises.map(n=>$(`div`,{className:`row`},$(`button`,{className:`link`,onclick:()=>t(n.id)},n.name),$(`span`,{className:`quiet`},`${f3(n,r,e.weeks)} 组 × ${n.repMin}–${n.repMax}`))),$(`button`,{className:`plain`,onclick:()=>void te(e,r,n)},`练这一天`))}function k(e){let t={goal:e.goal??`muscle`,level:e.level??`some`};return $(`details`,{className:`card`},$(`summary`,{},$(`b`,{},`每块肌肉每周练几组`)),$(`div`,{className:`volume head`},$(`span`,{},`肌肉`),$(`span`,{},`第 1 周 → 最后一周`),$(`span`,{},`每周几次`)),...fy(e,e=>a.get(e)).map(e=>{let n=a4(t,e.group,1),r=e.end===0?`没安排`:e.end<n*.85?`偏少，目标 ${n}`:``;return $(`div`,{className:`volume`},$(`span`,{},e.label),$(`span`,{},`${e.start} → ${e.end} 组`,r&&$(`small`,{},r)),$(`span`,{},`${e.days} 次`))}),$(`p`,{className:`quiet`},`主要发力的肌肉算 1 组，帮忙发力的算半组。“偏少”多半是训练天数或每次的时间不够，加一天就能补上。`))}async function A(){let e=await Q.sessions.orderBy(`date`).reverse().filter(e=>e.finished).limit(8).toArray();return e.length?$(`details`,{className:`card`},$(`summary`,{},$(`b`,{},`最近的训练`)),...e.map(e=>{let t=e.exercises.flatMap(e=>e.sets.filter(e=>e.done)),n=Math.round(t.reduce((e,t)=>e+(t.weight??0)*(t.reps??0),0));return $(`details`,{className:`past`},$(`summary`,{},`${a6(e.date)}　${t.length} 组${n?`，共 ${n.toLocaleString(`zh-CN`)} 公斤`:``}`),...e.exercises.filter(e=>e.sets.some(e=>e.done)).map(e=>$(`p`,{},`${e.name}：${e.sets.filter(e=>e.done).map(f6).join(`，`)}`)))})):null}function j(e){let t=(e,t,n)=>$(`fieldset`,{},$(`legend`,{},e),...n.map(([e,n])=>$(`button`,{type:`button`,ariaPressed:String(s[t]===e),data:{[t]:String(e)},onclick:()=>a({[t]:e})},n))),a=t=>{s={...s,...t},t.play===5&&s.days>2&&(t={...t,days:s.days=2}),l2(s.goal)&&!e4(s.goal).includes(s.days)&&(s.days=Math.min(Math.max(...e4(s.goal)),s.days),t={...t,days:s.days});let n=w2(s.days);t.days&&(s.parts=n.map((e,t)=>s.parts[t]??e),s.days<3&&s.style===`ppl`&&(s.style=`auto`),s.weekdays.length>s.days&&(s.weekdays=[])),j(e)},o=e=>$(`fieldset`,{},$(`legend`,{},`第 ${e+1} 天练什么`),...Object.keys(f2).map(t=>{let n=s.parts[e].includes(t);return $(`button`,{type:`button`,ariaPressed:String(n),data:{part:t},onclick:()=>{let r=n?s.parts[e].filter(e=>e!==t):[...s.parts[e],t],i=Object.keys(f2).filter(e=>r.includes(e));a({parts:s.parts.map((t,n)=>n===e?i:t)})}},f2[t].label)})),c=!l2(s.goal)&&s.style===`custom`&&s.parts.slice(0,s.days).some(e=>!e.length),l=c?null:_4(f(),e=>i.get(e),M()),u={auto:`按你的天数，选最容易做到“每块肌肉每周 2 次、中间休息够”的分法：2–3 天练全身，4 天上下肢分开，5 天混合，6 天推拉腿。`,parts:`每次集中练一两个部位。总组数一样时，和全身练的增肌效果差不多。`,full:`每次把全身练一遍。每周 2–3 天最合适，隔天练正好休息够。`,half:`上半身和下半身轮流练。每周 4 天最合适，每块肌肉隔 2–3 天再练。`,ppl:`推（胸、肩、三头）、拉（背、二头）、腿轮流练。每周 6 天时，每块肌肉正好练 2 次。`,custom:`自己决定每天练哪些部位，可以多选。下面会对照研究，告诉你哪里要注意。`},p=r.scrollTop;m($(`button`,{className:`plain back`,onclick:n},`先看看 3D 动作库 ›`),$(`h1`,{},`制定训练计划`),$(`p`,{className:`quiet`},`选好下面几项，自动排出 6 周计划。每个动作都能看 3D 演示，也能换。`),t(`练身材和力量`,`goal`,Object.entries(m4).filter(([e])=>!l2(e))),...[`ability`,`ball`,`other`].map(e=>t({ability:`练运动能力`,ball:`为了打球`,other:`为了其他运动`}[e],`goal`,c2.filter(t=>s2[t].kind===e).map(e=>[e,m4[e]]))),l2(s.goal)&&b(s.goal),l2(s.goal)&&t(s2[s.goal].kind===`ability`?`跑、跳或打球，每周几次`:`${m4[s.goal]}本身每周练几次`,`play`,[[1,`0–2 次`],[3,`3–4 次`],[5,`5 次以上`]]),l2(s.goal)&&(s.play??1)>=3&&$(`p`,{className:`hint`},(s.play??1)>=5?`已经练得很多了，力量训练每周 2 天就够。跳跃和组数也会少排一些。`:`跳跃会少排一组，组数也不再逐周增加，把体力留给运动本身。`),t(l2(s.goal)?`每周做几次力量训练`:`每周练几天`,`days`,(l2(s.goal)?e4(s.goal):[2,3,4,5,6]).map(e=>[e,`${e} 天`])),!l2(s.goal)&&t(`怎么分`,`style`,Object.entries(d2).filter(([e])=>e!==`ppl`||s.days>2)),!l2(s.goal)&&$(`p`,{className:`quiet`},u[s.style]),...s.style===`custom`&&!l2(s.goal)?s.parts.slice(0,s.days).map((e,t)=>o(t)):[],!l2(s.goal)&&[`parts`,`ppl`,`half`,`custom`].includes(s.style)&&$(`fieldset`,{},$(`legend`,{},`一周只练到 1 次的大肌群和核心`),...[!0,!1].map(e=>$(`button`,{type:`button`,ariaPressed:String(s.twice===e),data:{twice:String(e)},onclick:()=>a({twice:e})},e?`另一天补 1 个动作（推荐）`:`不补`))),t(`有什么器械`,`gear`,Object.entries(o6)),t(`训练经验`,`level`,Object.entries(s6)),t(`每次能练多久`,`time`,[[45,`45 分钟以内`],[60,`1 小时左右`],[90,`1 个半小时`]]),t(`平时睡多久`,`sleep`,[[`good`,`7 小时左右或更多`],[`poor`,`经常不到 6 小时`]]),$(`fieldset`,{},$(`legend`,{},`哪 ${s.days} 天方便练（可以不选）`),...[1,2,3,4,5,6,0].map(e=>{let t=s.weekdays.includes(e);return $(`button`,{type:`button`,ariaPressed:String(t),disabled:!t&&s.weekdays.length>=s.days,data:{weekday:String(e)},onclick:()=>a({weekdays:t?s.weekdays.filter(t=>t!==e):[...s.weekdays,e]})},`周${`日一二三四五六`[e]}`)})),$(`p`,{className:`quiet`},s.weekdays.length&&s.weekdays.length<s.days?`还要选 ${s.days-s.weekdays.length} 天。`:s.weekdays.length?`会在这几天里，把同一块肌肉尽量隔开。`:`不选就自动安排，把休息日均匀插进去。`),s.level===`new`&&s.days>4&&$(`p`,{className:`hint`},`新手每周练 3 天通常就够了，恢复也更充分。`),s.goal===`fat`&&$(`p`,{className:`hint`},`减脂主要靠饮食。力量训练帮你在减脂时保住肌肉，所以练法和增肌一样，不用刻意多做次数。另外建议每周做 150 分钟以上的中等强度有氧，比如快走。`),c&&$(`p`,{className:`hint`},`每天至少选一个部位。`),l&&$(`h3`,{},`这样安排`),l&&$(`ol`,{className:`plain-list`},...l.days.map(e=>$(`li`,{},`${e.name}，约 ${b4(e.exercises,e=>e.maxSets)} 分钟以内`))),l&&_(l),l&&x(l,l.weekdays??[],!0),$(`button`,{id:`make`,className:`main`,disabled:c,onclick:()=>void ee()},`生成计划`),$(`button`,{id:`custom`,disabled:c,onclick:()=>void N(e)},`让 AI 按你的情况定制（可选）`),d().length>0&&$(`p`,{className:`hint`},`会避开加重${d().map(e=>bv[e.site]).join(`、`)}的动作。`),e?$(`button`,{className:`plain`,onclick:()=>void g()},`取消`):null,e?$(`p`,{className:`quiet`},`新计划会替换当前计划，训练记录会保留。`):null,$(`p`,{className:`quiet`},`计划按固定规则生成，不能代替教练或医生。有伤病、心血管问题或怀孕，先问医生。训练中胸痛、头晕或关节刺痛，请立刻停下。`),e?null:fe(),e?null:pe()),r.scrollTop=p}let M=()=>s.sleep===`poor`?`slow`:c;async function N(e){let t=null;try{let e=JSON.parse(_6(`diet`)||`null`);e&&typeof e==`object`&&Number.isFinite(e.weight)&&(t={sex:e.sex,age:e.age,height:e.height,weight:e.weight,goal:e.goal})}catch{}u3({wish:f(),pace:M(),limits:d(),taken:r2(_6(`taken`)),body:t,sessions:await Q.sessions.toArray(),now:e??null,note:``,answers:[]},i,e=>x(e,e.weekdays??[],!0),e=>void P(e))}async function ee(){await P(_4(f(),e=>i.get(e),M()))}async function P(e){await Q.transaction(`rw`,Q.programs,async()=>{await Q.programs.where({status:`active`}).modify({status:`done`}),await Q.programs.add(e)}),navigator.storage?.persist?.(),v6(`wish`,JSON.stringify(s)),await g()}async function te(e,t,n){eb(),ib(!0);let r=await x3(e,t,n,o);if(r.finished){let i={...structuredClone(r),date:new Date().toISOString(),finished:!1};delete i.id,i.exercises=await Promise.all(e.days[n].exercises.map(n=>b3(n,o(n.id),f3(n,t,e.weeks)))),i.id=await Q.sessions.add(i),r=i}if(!r.check&&!u.has(r.id)&&!r.exercises.some(e=>e.sets.some(e=>e.done)))return ne(e,r);p=r,ie(e)}function ne(e,t){let n={sleep:0,sore:0,energy:0},r=$(`dialog`,{className:`tall`,id:`checkin`}),i=async i=>{for(let e of t.exercises)e.sets.length=Math.max(1,i(e.sets.length));t.check=n,await Q.sessions.put(t),r.close(),p=t,ie(e)},a=async()=>{await Q.sessions.delete(t.id),r.close(),ib(!1),await g(),g6(`好，今天休息。明天再来看看。`)},o=(e,t,r)=>{let i=r.map((e,r)=>$(`button`,{type:`button`,ariaPressed:String(r===0),data:{[t]:String(r)},onclick:()=>(n[t]=r,i.forEach((e,t)=>e.setAttribute(`aria-pressed`,String(t===r))),c())},e));return $(`fieldset`,{},$(`legend`,{},e),...i)},s=$(`div`,{className:`steps`}),c=()=>{let e=t2(n),t={go:`状态不错，按计划练。`,less:`有点累。今天每个动作少做 1 组，离做不动也多留一点余力。`,rest:`今天更适合休息。非要练的话，组数减半，用轻一点的重量。`}[e];s.replaceChildren($(`p`,{className:e===`go`?`hint good`:`hint`},t),e===`rest`?$(`button`,{className:`main`,id:`restday`,onclick:()=>void a()},`今天休息`):``,$(`button`,{className:e===`rest`?``:`main`,id:`go`,onclick:()=>void i(e===`go`?e=>e:e===`less`?e=>e-1:e=>Math.ceil(e/2))},e===`rest`?`减半练`:`开始`))};c(),r.append($(`h2`,{},`练之前，感觉怎么样？`),o(`昨晚睡得`,`sleep`,[`好`,`一般`,`很差`]),o(`今天要练的肌肉`,`sore`,[`不酸`,`有点酸`,`很酸，动作受影响`]),o(`精神`,`energy`,[`好`,`一般`,`很累`]),s,$(`button`,{className:`plain`,onclick:()=>(u.add(t.id),r.close(),p=t,ie(e))},`不回答，按计划练`)),b6(r)}let re=()=>p?Q.sessions.put(p):void 0;function ie(e){let t=p,n=r.scrollTop;m($(`button`,{className:`plain back`,onclick:()=>void g()},`‹ 返回计划`),$(`h1`,{},e.days[t.dayIndex].name),$(`p`,{className:`quiet`},`第 ${t.week} 周 · 每组结束时，感觉还能再做 ${_3(e,t.week)+(t.check&&t2(t.check)!==`go`?1:0)} 次左右就停`),$(`p`,{className:`hint`},`正式组之前，先用很轻的重量热身 1–2 组。`),l2(e.goal??`muscle`)&&e.level!==`new`&&t.exercises.some(e=>e.slot===`squat`)&&t.exercises.some(e=>e.slot===`jump`||e.slot===`bound`)&&$(`p`,{className:`told`},`深蹲和跳可以穿插着做：做 1 组深蹲，休息 2–3 分钟，再全力跳 1 组。`),...t.exercises.map((t,n)=>ae(e,n)),$(`button`,{id:`finish`,className:`main`,onclick:()=>void le()},`完成训练`)),r.scrollTop=n}function ae(e,n){let r=p.exercises[n],i=g3(o(r.id)),a=()=>ie(e);return $(`section`,{className:`card work`},$(`h2`,{},r.name),$(`p`,{className:`quiet`},`${r.repMin}–${r.repMax} 次 · 休息 ${r.rest} 秒`),$(`p`,{},r.note),r.previous.length>0&&$(`p`,{className:`quiet`},`上次：${r.previous.map(f6).join(`，`)}`),$(`div`,{className:`tools`},$(`button`,{onclick:()=>t(r.id)},`看 3D 动作`),$(`button`,{onclick:()=>oe(e,n)},`换动作`),$(`button`,{data:{wrong:r.id},onclick:()=>S(r.id,e)},`不对劲`)),T(r,n),$(`div`,{className:`set head`},$(`span`,{},`组`),$(`span`,{},i?`负重 kg`:`重量 kg`),$(`span`,{},`次数`),$(`span`,{},`完成`)),...r.sets.map((e,t)=>{let n=y6(e.weight,i?`自重`:`—`,`decimal`,t=>(e.weight=t,void re())),o=y6(e.reps,String(r.targetReps),`numeric`,t=>(e.reps=t,void re()));return n.ariaLabel=`${r.name} 第 ${t+1} 组重量`,o.ariaLabel=`${r.name} 第 ${t+1} 组次数`,$(`div`,{className:`set${e.done?` done`:``}`},$(`span`,{},String(t+1)),n,o,$(`button`,{ariaLabel:`${r.name} 第 ${t+1} 组完成`,ariaPressed:String(e.done),textContent:`✓`,onclick:()=>{if(!e.done&&e.weight===null&&!i)n.focus(),n.classList.add(`missing`);else{if(e.done=!e.done,e.done){e.reps??=r.targetReps;let n=r.sets[t+1];n&&!n.done&&n.weight===null&&(n.weight=e.weight),nb(r.rest)}re(),a()}}}))}),$(`div`,{className:`tools`},$(`button`,{onclick:()=>(r.sets.push({weight:r.sets.at(-1)?.weight??r.targetWeight,reps:null,rir:null,done:!1}),re(),a())},`加一组`),r.sets.length>1&&$(`button`,{onclick:()=>(r.sets.pop(),re(),a())},`减一组`)))}function oe(e,t){let n=p,r=n.exercises[t],a=new Set(n.exercises.map(e=>e.id)),c=[`gym`,`dumbbell`,`body`].flatMap(e=>d4(r.slot,{gear:e,level:`some`})),l=[...new Set(c)].map(e=>i.get(e)).filter(e=>e!==void 0&&!a.has(e.id)),u=$(`dialog`,{}),d=async i=>{let a={id:i.id,name:i.name,slot:r.slot,startSets:r.startSets,maxSets:r.maxSets,repMin:r.repMin,repMax:r.repMax,rest:r.rest};g3(i.english)!==g3(o(r.id))&&Object.assign(a,f4(r.slot,{...s,gear:g3(i.english)?`body`:`gym`})),n.exercises[t]=await b3(a,i.english,r.sets.length,n.id);let c=e.days[n.dayIndex].exercises.findIndex(e=>e.id===r.id);c>=0&&(e.days[n.dayIndex].exercises[c]=a),await Q.programs.put(e),await re(),u.close(),ie(e)};u.append($(`h2`,{},`换掉「${r.name}」`),$(`p`,{className:`quiet`},`同样练${p2[r.slot].label}的动作，之后的训练也会一起换。`),...l.map(e=>$(`button`,{onclick:()=>void d(e)},e.name)),$(`button`,{className:`plain`,onclick:()=>u.close()},`取消`)),b6(u)}async function se(){let e=JSON.stringify({app:`fit3d`,programs:await Q.programs.toArray(),sessions:await Q.sessions.toArray(),eaten:await Q.eaten.toArray(),foods:await Q.foods.toArray(),weights:await Q.weights.toArray(),diet:_6(`diet`),taken:_6(`taken`),limits:_6(`limits`),tests:await Q.tests.toArray()});return new File([e],`健身备份-${new Date().toLocaleDateString(`sv`)}.json`,{type:`application/json`})}async function ce(){let e=_6(`every`)||`week`,t=Date.parse(_6(`backup`));if(e===`never`||e===`week`&&Date.now()-t<5616e5)return;let n=await se();if(!m6){await h6(n),g6(`备份已开始下载，在手机的“下载”文件夹里`);return}let r=$(`dialog`,{}),i=async()=>{await h6(n)&&(r.close(),await g())};r.append($(`h2`,{},`训练完成，备份一下？`),$(`p`,{},`点下面的按钮，再选“存储到文件”，建议存到 iCloud 云盘。`),$(`button`,{className:`main`,data:{backup:``},onclick:()=>void i()},`保存备份`),$(`button`,{className:`plain`,onclick:()=>r.close()},`这次不用`)),b6(r)}async function le(){let e=p,t=e.exercises.flatMap(e=>e.sets).filter(e=>e.done).length,n=e.exercises.flatMap(e=>e.sets).length,r=async()=>{e.finished=!0,await re(),nb(0),await ce(),await g()};if(t===n)return r();let i=$(`dialog`,{});i.append($(`h2`,{},t?`还有 ${n-t} 组没打勾`:`还没有完成任何一组`),t?$(`button`,{className:`main`,onclick:()=>(i.close(),void r())},`就到这里，完成训练`):$(`p`,{},`做完一组后，点右边的 ✓ 记录。`),$(`button`,{className:`plain`,onclick:()=>i.close()},`继续练`)),b6(i)}let ue=t=>new Set((t?.days??[]).flatMap(t=>t.exercises.map(t=>Math.floor(e.findIndex(e=>e.id===t.id)/6)))),de=()=>document.querySelector(`[data-sex=female][aria-pressed=true]`)?`female`:`male`;function fe(e){let t=$(`p`,{className:`quiet`},`正在检查…`),n=$(`section`,{className:`card`},$(`h2`,{},`离线下载（可选）`),t),r=()=>n.querySelectorAll(`button`),i=async()=>{if(c6){let e=$(`button`,{disabled:!0},c6.text);return c6.tell=t=>e.textContent=t,c6.end=()=>void i(),t.textContent=`下载时请保持这个页面打开。`,r().forEach(e=>e.remove()),n.append(e)}let a=de(),o=ue(e),s=await n6(a,o);if(!s)return void(t.textContent=`这个浏览器不支持离线。苹果手机请用 Safari，安卓手机请用 Chrome 打开。`);t.textContent=l6?`下载中断了。已经下好的会保留，再点一次可以继续。`:`不下载也能用：联网时点到哪个动作，就加载哪个，每个约 1–2 MB。健身房信号不好时，再提前下载，只下计划里的就够了。`,r().forEach(e=>e.remove());let c=a===`female`?`女模型`:`男模型`,l=(e,t,r,a,o)=>{let s=$(`button`,{disabled:!r.missing,data:{offline:e}},r.missing?`下载${t}（约 ${r.size} MB）`:`${t}已下载 ✓`);e===`plan`&&(s.className=r.missing?`main`:``),s.onclick=async()=>{let e={text:`${t}下载中 0%`,tell:e=>{},end:()=>{}};c6=e,l6=!1,await i();try{await r6(a,n=>e.tell(e.text=`${t}下载中 ${Math.floor(n*100)}%`),o)}catch{l6=!0}c6=null,e.end()},n.append(s)};s.plan&&l(`plan`,`计划里的动作 · ${c}`,s.plan,a,o),l(`male`,`全部动作 · 男模型`,s.male,`male`),l(`female`,`全部动作 · 女模型`,s.female,`female`),s.kept&&n.append($(`button`,{className:`plain`,data:{remove:``},onclick:()=>{let e=$(`dialog`,{}),t=async()=>{await t6(),e.close(),await i()};e.append($(`h2`,{},`删除已下载的模型？`),$(`p`,{},`会腾出约 ${s.kept} MB。训练计划和记录不会删除，联网时仍然可以看 3D 动作。`),$(`button`,{className:`main`,onclick:()=>void t()},`删除`),$(`button`,{className:`plain`,onclick:()=>e.close()},`取消`)),b6(e)}},`删除已下载的模型（${s.kept} MB）`))};return i().catch(()=>t.textContent=`暂时无法检查离线数据。`),n}function pe(){let e=$(`input`,{type:`file`,accept:`.json,application/json`,hidden:!0,ariaLabel:`选择备份文件`}),t=$(`p`,{className:`quiet`},`计划、训练和饮食记录只存在这台手机的这个浏览器里。有了备份文件，换手机或数据丢了都能恢复。`);e.onchange=async()=>{try{let t=JSON.parse(await e.files[0].text());if(t.app!==`fit3d`||!Array.isArray(t.programs)||!Array.isArray(t.sessions))throw Error(`format`);for(let e of t.programs)if(!Array.isArray(e.days)||!e.days.every(e=>Array.isArray(e.exercises)))throw Error(`format`);for(let e of t.sessions)if(!Array.isArray(e.exercises)||!e.exercises.every(e=>Array.isArray(e.sets)&&e.slot in p2))throw Error(`format`);let n=e=>[`kcal`,`protein`,`carbs`,`fat`,`grams`].every(t=>Number.isFinite(e[t]));for(let e of[`eaten`,`foods`,`weights`,`tests`])if(t[e]!==void 0&&!Array.isArray(t[e]))throw Error(`format`);if(!(t.eaten??[]).every(e=>typeof e.date==`string`&&typeof e.name==`string`&&n(e))||!(t.foods??[]).every(e=>typeof e.name==`string`&&Array.isArray(e.per100)&&e.per100.length===4&&e.per100.every(Number.isFinite))||!(t.weights??[]).every(e=>typeof e.date==`string`&&Number.isFinite(e.kg))||!(t.tests??[]).every(e=>typeof e.kind==`string`&&typeof e.date==`string`&&Number.isFinite(e.value)))throw Error(`format`);let r=$(`dialog`,{}),i=async()=>{await Q.transaction(`rw`,[Q.programs,Q.sessions,Q.eaten,Q.foods,Q.weights,Q.tests],async()=>{await Q.programs.clear(),await Q.sessions.clear(),await Q.programs.bulkAdd(t.programs),await Q.sessions.bulkAdd(t.sessions);for(let e of[`eaten`,`foods`,`weights`,`tests`])t[e]&&(await Q.table(e).clear(),await Q.table(e).bulkAdd(t[e]))}),typeof t.diet==`string`&&t.diet&&v6(`diet`,t.diet),typeof t.taken==`string`&&v6(`taken`,JSON.stringify(r2(t.taken))),typeof t.limits==`string`&&v6(`limits`,JSON.stringify(ay(t.limits).filter(e=>e.changed.every(e=>e.from.slot in p2)))),dispatchEvent(new Event(`restored`)),r.close(),await g()};r.append($(`h2`,{},`用备份替换现有数据？`),$(`p`,{},`备份里有 ${t.sessions.length} 次训练。这台手机上现有的计划和记录会被覆盖。`),$(`button`,{className:`main`,onclick:()=>void i()},`替换`),$(`button`,{className:`plain`,onclick:()=>r.close()},`取消`)),b6(r)}catch{t.textContent=`这不是有效的备份文件，没有改动任何数据。`}e.value=``};let n=_6(`backup`),r=_6(`every`)||`week`,i=Object.entries(p6).map(([e,t])=>$(`button`,{ariaPressed:String(e===r),data:{every:e},onclick:t=>{v6(`every`,e),t.currentTarget.parentElement.querySelectorAll(`button`).forEach(t=>t.setAttribute(`aria-pressed`,String(t.dataset.every===e)))}},t)),a=async()=>{await h6(await se())&&(o.textContent=`上次备份：刚刚`)},o=$(`p`,{},n?`上次备份：${a6(n)}`:`还没有备份过`);return $(`section`,{className:`card`},$(`h2`,{},`备份`),t,o,$(`fieldset`,{},$(`legend`,{},m6?`练完后提醒我备份`:`练完后自动备份`),...i),$(`p`,{className:`quiet`},m6?`苹果手机不让网页自己存文件，所以练完会弹出提示，选“存储到文件”就行。`:`备份会下载到手机的“下载”文件夹。`),$(`button`,{onclick:()=>void a()},`现在备份`),$(`button`,{onclick:()=>e.click()},`用备份恢复`),e)}try{let e=JSON.parse(localStorage.getItem(`wish`)??`null`);if(e&&e.goal in m4&&e.gear in o6&&e.level in s6&&e.days>=2&&e.days<=6){let t=Array.isArray(e.parts)&&e.parts.length>=e.days&&e.parts.every(e=>Array.isArray(e)&&e.every(e=>e in f2)),n=Array.isArray(e.weekdays)&&e.weekdays.length<=e.days&&e.weekdays.every(e=>Number.isInteger(e)&&e>=0&&e<7);[1,3,5].includes(e.play)||delete e.play,Object.assign(e,{time:[45,60,90].includes(e.time)?e.time:60,sleep:e.sleep===`poor`?`poor`:`good`,twice:e.twice!==!1,weekdays:n?e.weekdays:[]}),s={...s,...e,style:e.style in d2?e.style:`auto`,parts:t?e.parts:w2(e.days)}}}catch{}g().catch(()=>m($(`h1`,{},`训练计划`),$(`p`,{},`这个浏览器不能保存数据，计划功能用不了。请关闭无痕模式，或换用 Safari（苹果）、Chrome（安卓）打开。`)))}var d6=(e,t)=>{let n=_y(t,e);return n===0?`今天`:n===1?`明天`:`周${`日一二三四五六`[new Date(`${e}T12:00:00`).getDay()]}（${a6(`${e}T12:00:00`)}）`},f6=e=>e.weight?`${e.weight} kg × ${e.reps??0}`:`${e.reps??0} 次`,p6={each:`每次`,week:`每周一次`,never:`关闭`},m6=/iPhone|iPad|iPod/.test(navigator.userAgent)||/Macintosh/.test(navigator.userAgent)&&navigator.maxTouchPoints>1;async function h6(e){if(m6&&navigator.canShare?.({files:[e]}))try{await navigator.share({files:[e]})}catch{return!1}else{let t=$(`a`,{href:URL.createObjectURL(e),download:e.name});document.body.append(t),t.click(),t.remove(),setTimeout(()=>URL.revokeObjectURL(t.href),6e4)}return v6(`backup`,new Date().toISOString()),!0}function g6(e){let t=$(`p`,{className:`note`,role:`status`},e);document.body.append(t),setTimeout(()=>t.remove(),6e3)}function _6(e){try{return localStorage.getItem(e)??``}catch{return``}}function v6(e,t){try{localStorage.setItem(e,t)}catch{}}function y6(e,t,n,r){let i=$(`input`,{type:`text`,inputMode:n,placeholder:t,value:e===null?``:String(e),autocomplete:`off`});return i.oninput=()=>{let e=parseFloat(i.value.replace(/[,，。]/g,`.`));i.classList.remove(`missing`),r(Number.isFinite(e)&&e>=0&&e<1e3?e:null)},i.onfocus=()=>i.select(),i}function b6(e){e.onclose=()=>e.remove(),document.body.append(e),e.showModal()}var x6=0,S6=0,C6=0,w6,T6=null,E6=!1;function eb(){(w6??=`AudioContext`in window?new AudioContext:void 0)?.resume()}function tb(){if(w6){for(let e of[0,.25,.5]){let t=w6.createOscillator(),n=w6.createGain();t.frequency.value=880,n.gain.value=.25,t.connect(n).connect(w6.destination),t.start(w6.currentTime+e),t.stop(w6.currentTime+e+.15)}navigator.vibrate?.([200,100,200])}}function nb(e){clearInterval(C6),x6=Date.now()+e*1e3,S6=e,i6(`rest`).hidden=e<=0,e<=0||(eb(),rb(),C6=window.setInterval(rb,250))}function rb(){let e=Math.ceil((x6-Date.now())/1e3);e<=0?(clearInterval(C6),i6(`left`).textContent=`休息结束，开始下一组`,i6(`rest`).style.setProperty(`--rest`,`100%`),e>-3&&tb(),C6=window.setTimeout(()=>i6(`rest`).hidden=!0,6e3)):(i6(`left`).textContent=`休息 ${Math.floor(e/60)}:${String(e%60).padStart(2,`0`)}`,i6(`rest`).style.setProperty(`--rest`,`${100*(1-e/S6)}%`))}function ib(e){if(E6=e,!e)return void T6?.release().catch(()=>void 0);navigator.wakeLock?.request(`screen`).then(e=>T6=e).catch(()=>void 0)}var ab=JSON.parse(`[{"zh":"米饭","group":"主食","en":"Rice, white, short-grain, cooked","per100":[130.0,2.4,28.7,0.2],"portions":[["1 小碗",150.0],["1 大碗",250.0]]},{"zh":"糯米饭","group":"主食","en":"Rice, white, glutinous, cooked","per100":[97.0,2.0,21.1,0.2],"portions":[["1 小碗",150.0]]},{"zh":"糙米饭","group":"主食","en":"Rice, brown, long-grain, cooked","per100":[123.0,2.7,25.6,1.0],"portions":[["1 小碗",150.0]]},{"zh":"小米饭","group":"主食","en":"Millet, cooked","per100":[119.0,3.5,23.7,1.0],"portions":[["1 小碗",150.0]]},{"zh":"藜麦饭","group":"主食","en":"Quinoa, cooked","per100":[120.0,4.4,21.3,1.9],"portions":[["1 小碗",150.0]]},{"zh":"鸡蛋面（煮熟）","group":"主食","en":"Noodles, egg, cooked","per100":[138.0,4.5,25.2,2.1],"portions":[["1 碗",250.0]]},{"zh":"米粉、河粉（煮熟）","group":"主食","en":"Rice noodles, cooked","per100":[108.0,1.8,24.0,0.2],"portions":[["1 碗",250.0]]},{"zh":"荞麦面（煮熟）","group":"主食","en":"Noodles, japanese, soba, cooked","per100":[99.0,5.1,21.4,0.1],"portions":[["1 碗",250.0]]},{"zh":"方便面（干，含调料）","group":"主食","en":"Soup, ramen noodle, any flavor, dry","per100":[440.0,10.2,60.3,17.6],"portions":[["1 包",85.0]]},{"zh":"白面包","group":"主食","en":"Bread, white","per100":[266.0,8.9,49.4,3.3],"portions":[["1 片",30.0]]},{"zh":"全麦面包","group":"主食","en":"Bread, whole-wheat","per100":[278.0,8.4,51.4,5.4],"portions":[["1 片",32.0]]},{"zh":"燕麦片（干）","group":"主食","en":"Cereals, QUAKER, Quick Oats, Dry","per100":[371.0,13.7,68.2,6.9],"portions":[["1 份",40.0]]},{"zh":"玉米（煮）","group":"主食","en":"Corn, sweet, yellow, cooked, boiled","per100":[96.0,3.4,21.0,1.5],"portions":[["1 根（可食部分）",150.0]]},{"zh":"红薯（去皮煮）","group":"主食","en":"Sweet potato, cooked, boiled, without skin","per100":[76.0,1.4,17.7,0.1],"portions":[["1 个中等",150.0]]},{"zh":"土豆（带皮煮，去皮吃）","group":"主食","en":"Potatoes, boiled, cooked in skin, flesh, without salt","per100":[87.0,1.9,20.1,0.1],"portions":[["1 个中等",150.0]]},{"zh":"芋头（生）","group":"主食","en":"Taro, raw","per100":[112.0,1.5,26.5,0.2],"portions":[["1 份",150.0]]},{"zh":"松饼","group":"主食","en":"Pancakes, plain","per100":[227.0,6.4,28.3,9.7],"portions":[["1 片",40.0]]},{"zh":"锅贴、饺子（猪肉蔬菜，速冻生重）","group":"主食","en":"Potsticker or wonton, pork and vegetable, frozen, unprepared","per100":[136.0,8.3,13.3,5.5],"portions":[["1 个",20.0],["10 个",200.0]]},{"zh":"馄饨汤","group":"主食","en":"Soup, wonton, Chinese restaurant","per100":[32.0,2.1,5.3,0.3],"portions":[["1 碗",300.0]]},{"zh":"蛋炒饭（餐馆，无肉）","group":"菜品","en":"Restaurant, Chinese, fried rice, without meat","per100":[174.0,4.1,32.8,3.0],"portions":[["1 份",300.0]]},{"zh":"蔬菜炒面（餐馆，无肉）","group":"菜品","en":"Restaurant, Chinese, vegetable lo mein, without meat","per100":[121.0,4.8,20.2,2.4],"portions":[["1 份",300.0]]},{"zh":"宫保鸡丁（餐馆）","group":"菜品","en":"Restaurant, Chinese, kung pao chicken","per100":[129.0,9.8,6.9,7.0],"portions":[["1 份",250.0]]},{"zh":"陈皮鸡（美式中餐）","group":"菜品","en":"Restaurant, Chinese, orange chicken","per100":[262.0,14.5,22.5,12.7],"portions":[["1 份",250.0]]},{"zh":"春卷（餐馆）","group":"菜品","en":"Restaurant, Chinese, egg rolls, assorted","per100":[250.0,8.3,27.3,11.9],"portions":[["1 个",80.0]]},{"zh":"蛋花汤","group":"菜品","en":"Soup, egg drop, Chinese restaurant","per100":[27.0,1.2,4.3,0.6],"portions":[["1 碗",250.0]]},{"zh":"芝士披萨","group":"菜品","en":"PIZZA HUT 12\\" Cheese Pizza, Pan Crust","per100":[280.0,11.7,29.9,12.6],"portions":[["1 片",100.0]]},{"zh":"汉堡（麦当劳）","group":"菜品","en":"McDONALD'S, Hamburger","per100":[264.0,12.9,30.3,10.1],"portions":[["1 个",95.0]]},{"zh":"薯条（麦当劳）","group":"菜品","en":"McDONALD'S, french fries","per100":[323.0,3.4,42.6,15.5],"portions":[["中份",117.0]]},{"zh":"鸡米花（肯德基）","group":"菜品","en":"KFC, Popcorn Chicken","per100":[351.0,17.7,21.2,21.7],"portions":[["1 份",100.0]]},{"zh":"鸡蛋（水煮）","group":"蛋奶豆","en":"Egg, whole, cooked, hard-boiled","per100":[155.0,12.6,1.1,10.6],"portions":[["1 个",50.0]]},{"zh":"煎蛋","group":"蛋奶豆","en":"Egg, whole, cooked, fried","per100":[196.0,13.6,0.8,14.8],"portions":[["1 个",46.0]]},{"zh":"蛋清","group":"蛋奶豆","en":"Egg, white, raw, fresh","per100":[52.0,10.9,0.7,0.2],"portions":[["1 个",33.0]]},{"zh":"全脂牛奶","group":"蛋奶豆","en":"Milk, whole, 3.25% milkfat, with added vitamin D","per100":[61.0,3.2,4.8,3.3],"portions":[["1 盒",250.0]]},{"zh":"低脂牛奶","group":"蛋奶豆","en":"Milk, reduced fat, fluid, 2% milkfat, with added vitamin A and vitamin D","per100":[50.0,3.3,4.8,2.0],"portions":[["1 盒",250.0]]},{"zh":"脱脂牛奶","group":"蛋奶豆","en":"Milk, nonfat, fluid, with added vitamin A and vitamin D (fat free or skim)","per100":[34.0,3.4,5.0,0.1],"portions":[["1 盒",250.0]]},{"zh":"原味酸奶（全脂，无糖）","group":"蛋奶豆","en":"Yogurt, plain, whole milk","per100":[61.0,3.5,4.7,3.3],"portions":[["1 杯",150.0]]},{"zh":"希腊酸奶（脱脂，无糖）","group":"蛋奶豆","en":"Yogurt, Greek, plain, nonfat","per100":[59.0,10.2,3.6,0.4],"portions":[["1 杯",150.0]]},{"zh":"切达奶酪","group":"蛋奶豆","en":"Cheese, cheddar","per100":[403.0,22.9,3.4,33.3],"portions":[["1 片",20.0]]},{"zh":"无糖豆浆（SILK）","group":"蛋奶豆","en":"SILK Plain, soymilk","per100":[41.0,2.9,3.3,1.7],"portions":[["1 杯",250.0]]},{"zh":"嫩豆腐","group":"蛋奶豆","en":"Tofu, raw, prepared with calcium sulfate","per100":[76.0,8.1,1.9,4.8],"portions":[["半盒",200.0]]},{"zh":"老豆腐","group":"蛋奶豆","en":"Tofu, raw, firm, prepared with calcium sulfate","per100":[144.0,17.3,2.8,8.7],"portions":[["1 份",100.0]]},{"zh":"油豆腐","group":"蛋奶豆","en":"Tofu, fried","per100":[270.0,18.8,8.9,20.2],"portions":[["1 份",50.0]]},{"zh":"毛豆（煮，去壳）","group":"蛋奶豆","en":"Soybeans, green, cooked, boiled, drained","per100":[141.0,12.4,11.1,6.4],"portions":[["1 份",100.0]]},{"zh":"黑豆（煮）","group":"蛋奶豆","en":"Beans, black, mature seeds, cooked, boiled","per100":[132.0,8.9,23.7,0.5],"portions":[["1 份",100.0]]},{"zh":"乳清蛋白粉","group":"蛋奶豆","en":"Beverages, Protein powder whey based","per100":[352.0,78.1,6.3,1.6],"portions":[["1 勺",30.0]]},{"zh":"鸡胸肉（去皮，烤熟）","group":"肉类","en":"Chicken, breast, meat only, cooked, roasted","per100":[165.0,31.0,0.0,3.6],"portions":[["1 份",100.0],["1 块",150.0]]},{"zh":"鸡腿肉（去皮，烤熟）","group":"肉类","en":"Chicken, thigh, meat only, cooked, roasted","per100":[179.0,24.8,0.0,8.2],"portions":[["1 份",100.0]]},{"zh":"鸡翅（带皮，烤熟）","group":"肉类","en":"Chicken, wing, meat and skin, cooked, roasted","per100":[254.0,23.8,0.0,16.9],"portions":[["1 只（可食部分）",35.0]]},{"zh":"牛肉末饼（九成瘦，熟）","group":"肉类","en":"Beef, ground, 90% lean meat / 10% fat, patty, cooked","per100":[217.0,26.1,0.0,11.8],"portions":[["1 份",100.0]]},{"zh":"牛腱子（炖熟）","group":"肉类","en":"Beef, shank crosscuts, cooked, simmered","per100":[201.0,33.7,0.0,6.4],"portions":[["1 份",100.0]]},{"zh":"牛肉干","group":"肉类","en":"Snacks, beef jerky, chopped and formed","per100":[410.0,33.2,11.0,25.6],"portions":[["1 小包",30.0]]},{"zh":"猪肉末（熟）","group":"肉类","en":"Pork, fresh, ground, cooked","per100":[297.0,25.7,0.0,20.8],"portions":[["1 份",100.0]]},{"zh":"猪排骨（炖熟，去骨）","group":"肉类","en":"Pork, fresh, spareribs, cooked, braised","per100":[397.0,29.1,0.0,30.3],"portions":[["1 份",100.0]]},{"zh":"五花肉（生）","group":"肉类","en":"Pork, fresh, belly, raw","per100":[518.0,9.3,0.0,53.0],"portions":[["1 份",100.0]]},{"zh":"猪蹄（熟，去骨）","group":"肉类","en":"Pork, fresh, variety meats and by-products, feet, cooked","per100":[238.0,21.9,0.0,16.1],"portions":[["1 份",100.0]]},{"zh":"培根（煎熟）","group":"肉类","en":"Pork, cured, bacon, cooked, broiled","per100":[541.0,37.0,1.4,41.8],"portions":[["1 片",8.0]]},{"zh":"火腿片","group":"肉类","en":"Ham, sliced, regular (approximately 11% fat)","per100":[164.0,16.6,3.6,8.8],"portions":[["1 片",28.0]]},{"zh":"烟熏猪肉肠","group":"肉类","en":"Sausage, smoked link sausage, pork","per100":[309.0,12.0,0.9,28.2],"portions":[["1 根",68.0]]},{"zh":"鸡肝（煮熟）","group":"肉类","en":"Chicken, liver, all classes, cooked, simmered","per100":[167.0,24.5,0.9,6.5],"portions":[["1 份",50.0]]},{"zh":"三文鱼（养殖银鲑，熟）","group":"水产","en":"Fish, salmon, coho, farmed, cooked","per100":[178.0,24.3,0.0,8.2],"portions":[["1 份",100.0]]},{"zh":"鳕鱼（熟）","group":"水产","en":"Fish, cod, Atlantic, cooked, dry heat","per100":[105.0,22.8,0.0,0.9],"portions":[["1 份",100.0]]},{"zh":"罗非鱼（熟）","group":"水产","en":"Fish, tilapia, cooked, dry heat","per100":[128.0,26.2,0.0,2.7],"portions":[["1 份",100.0]]},{"zh":"鲤鱼（熟）","group":"水产","en":"Fish, carp, cooked, dry heat","per100":[162.0,22.9,0.0,7.2],"portions":[["1 份",100.0]]},{"zh":"鲈鱼（熟）","group":"水产","en":"Fish, bass, freshwater, mixed species, cooked","per100":[146.0,24.2,0.0,4.7],"portions":[["1 份",100.0]]},{"zh":"水浸金枪鱼（沥干）","group":"水产","en":"Fish, tuna, light, canned in water, drained solids","per100":[86.0,19.4,0.0,1.0],"portions":[["1 罐",120.0]]},{"zh":"虾（熟）","group":"水产","en":"Crustaceans, shrimp, cooked","per100":[99.0,24.0,0.2,0.3],"portions":[["1 份",100.0]]},{"zh":"蟹肉（熟）","group":"水产","en":"Crustaceans, crab, blue, cooked, moist heat","per100":[83.0,17.9,0.0,0.7],"portions":[["1 份",100.0]]},{"zh":"鱿鱼（生）","group":"水产","en":"Mollusks, squid, mixed species, raw","per100":[92.0,15.6,3.1,1.4],"portions":[["1 份",100.0]]},{"zh":"芥蓝（熟）","group":"蔬菜","en":"Broccoli, chinese, cooked","per100":[22.0,1.1,3.8,0.7],"portions":[["1 份",150.0]]},{"zh":"西兰花（煮）","group":"蔬菜","en":"Broccoli, frozen, spears, cooked, boiled","per100":[28.0,3.1,5.4,0.1],"portions":[["1 份",150.0]]},{"zh":"小白菜（生）","group":"蔬菜","en":"Cabbage, chinese (pak-choi), raw","per100":[13.0,1.5,2.2,0.2],"portions":[["1 份",200.0]]},{"zh":"大白菜（煮）","group":"蔬菜","en":"Cabbage, chinese (pe-tsai), cooked, boiled, drained","per100":[14.0,1.5,2.4,0.2],"portions":[["1 份",200.0]]},{"zh":"生菜","group":"蔬菜","en":"Lettuce, green leaf, raw","per100":[15.0,1.4,2.9,0.2],"portions":[["1 份",100.0]]},{"zh":"黄瓜（带皮）","group":"蔬菜","en":"Cucumber, with peel, raw","per100":[15.0,0.7,3.6,0.1],"portions":[["1 根",200.0]]},{"zh":"西红柿","group":"蔬菜","en":"Tomatoes, red, ripe, raw","per100":[18.0,0.9,3.9,0.2],"portions":[["1 个",150.0]]},{"zh":"茄子（煮）","group":"蔬菜","en":"Eggplant, cooked, boiled, drained, without salt","per100":[35.0,0.8,8.7,0.2],"portions":[["1 份",150.0]]},{"zh":"青椒（生）","group":"蔬菜","en":"Peppers, sweet, green, raw","per100":[20.0,0.9,4.6,0.2],"portions":[["1 个",120.0]]},{"zh":"胡萝卜（生）","group":"蔬菜","en":"Carrots, raw","per100":[41.0,0.9,9.6,0.2],"portions":[["1 根",80.0]]},{"zh":"芹菜（生）","group":"蔬菜","en":"Celery, raw","per100":[14.0,0.7,3.0,0.2],"portions":[["1 份",100.0]]},{"zh":"洋葱（生）","group":"蔬菜","en":"Onions, raw","per100":[40.0,1.1,9.3,0.1],"portions":[["半个",100.0]]},{"zh":"金针菇（生）","group":"蔬菜","en":"Mushrooms, enoki, raw","per100":[37.0,2.7,7.8,0.3],"portions":[["1 份",100.0]]},{"zh":"白蘑菇（生）","group":"蔬菜","en":"Mushrooms, white, raw","per100":[22.0,3.1,3.3,0.3],"portions":[["1 份",100.0]]},{"zh":"四季豆（煮）","group":"蔬菜","en":"Beans, snap, green, cooked, boiled","per100":[35.0,1.9,7.9,0.3],"portions":[["1 份",150.0]]},{"zh":"南瓜（煮）","group":"蔬菜","en":"Pumpkin, cooked, boiled, drained, without salt","per100":[20.0,0.7,4.9,0.1],"portions":[["1 份",200.0]]},{"zh":"丝瓜（生）","group":"蔬菜","en":"Gourd, dishcloth (towelgourd), raw","per100":[20.0,1.2,4.4,0.2],"portions":[["1 份",200.0]]},{"zh":"苦瓜（生）","group":"蔬菜","en":"Balsam-pear (bitter gourd), pods, raw","per100":[17.0,1.0,3.7,0.2],"portions":[["1 份",150.0]]},{"zh":"白萝卜（生）","group":"蔬菜","en":"Radishes, oriental, raw","per100":[18.0,0.6,4.1,0.1],"portions":[["1 份",200.0]]},{"zh":"芦笋（煮）","group":"蔬菜","en":"Asparagus, cooked, boiled, drained","per100":[22.0,2.4,4.1,0.2],"portions":[["1 份",100.0]]},{"zh":"海带（生）","group":"蔬菜","en":"Seaweed, kelp, raw","per100":[43.0,1.7,9.6,0.6],"portions":[["1 份",100.0]]},{"zh":"莲藕（煮）","group":"蔬菜","en":"Lotus root, cooked, boiled, drained, with salt","per100":[66.0,1.6,16.0,0.1],"portions":[["1 份",100.0]]},{"zh":"绿豆芽（煮）","group":"蔬菜","en":"Mung beans, mature seeds, sprouted, cooked, boiled","per100":[21.0,2.0,4.2,0.1],"portions":[["1 份",150.0]]},{"zh":"苹果","group":"水果","en":"Apples, raw, with skin","per100":[52.0,0.3,13.8,0.2],"portions":[["1 个",180.0]]},{"zh":"香蕉","group":"水果","en":"Bananas, raw","per100":[89.0,1.1,22.8,0.3],"portions":[["1 根（去皮）",110.0]]},{"zh":"橙子","group":"水果","en":"Oranges, raw","per100":[47.0,0.9,11.8,0.1],"portions":[["1 个（去皮）",150.0]]},{"zh":"葡萄","group":"水果","en":"Grapes, red or green (European type, such as Thompson seedless), raw","per100":[69.0,0.7,18.1,0.2],"portions":[["1 份",150.0]]},{"zh":"西瓜","group":"水果","en":"Watermelon, raw","per100":[30.0,0.6,7.6,0.2],"portions":[["1 大块",300.0]]},{"zh":"草莓","group":"水果","en":"Strawberries, raw","per100":[32.0,0.7,7.7,0.3],"portions":[["1 份",150.0]]},{"zh":"桃子","group":"水果","en":"Peaches, yellow, raw","per100":[39.0,0.9,9.5,0.3],"portions":[["1 个",150.0]]},{"zh":"梨","group":"水果","en":"Pears, raw","per100":[57.0,0.4,15.2,0.1],"portions":[["1 个",180.0]]},{"zh":"猕猴桃","group":"水果","en":"Kiwifruit, green, raw","per100":[61.0,1.1,14.7,0.5],"portions":[["1 个",75.0]]},{"zh":"芒果","group":"水果","en":"Mangos, raw","per100":[60.0,0.8,15.0,0.4],"portions":[["1 个（果肉）",200.0]]},{"zh":"菠萝","group":"水果","en":"Pineapple, raw","per100":[50.0,0.5,13.1,0.1],"portions":[["1 份",150.0]]},{"zh":"蓝莓","group":"水果","en":"Blueberries, raw","per100":[57.0,0.7,14.5,0.3],"portions":[["1 小盒",125.0]]},{"zh":"荔枝","group":"水果","en":"Litchis, raw","per100":[66.0,0.8,16.5,0.4],"portions":[["10 颗（果肉）",100.0]]},{"zh":"牛油果","group":"水果","en":"Avocados, raw","per100":[160.0,2.0,8.5,14.7],"portions":[["半个",75.0]]},{"zh":"椰枣","group":"水果","en":"Dates, medjool","per100":[277.0,1.8,75.0,0.2],"portions":[["1 颗",24.0]]},{"zh":"花生（生）","group":"零食坚果","en":"Peanuts, all types, raw","per100":[567.0,25.8,16.1,49.2],"portions":[["1 小把",30.0]]},{"zh":"杏仁","group":"零食坚果","en":"Nuts, almonds","per100":[579.0,21.2,21.6,49.9],"portions":[["1 小把",28.0]]},{"zh":"核桃仁","group":"零食坚果","en":"Nuts, walnuts, english","per100":[654.0,15.2,13.7,65.2],"portions":[["1 小把",28.0]]},{"zh":"腰果（生）","group":"零食坚果","en":"Nuts, cashew nuts, raw","per100":[553.0,18.2,30.2,43.9],"portions":[["1 小把",28.0]]},{"zh":"葵花籽仁","group":"零食坚果","en":"Seeds, sunflower seed kernels, dried","per100":[584.0,20.8,20.0,51.5],"portions":[["1 小把",28.0]]},{"zh":"花生酱","group":"零食坚果","en":"Peanut Butter, smooth","per100":[588.0,21.9,24.0,49.5],"portions":[["1 汤匙",16.0]]},{"zh":"牛奶巧克力","group":"零食坚果","en":"Candies, milk chocolate","per100":[535.0,7.7,59.4,29.7],"portions":[["1 小块",10.0]]},{"zh":"黑巧克力（好时）","group":"零食坚果","en":"Candies, SPECIAL DARK Chocolate Bar","per100":[556.0,5.5,60.5,32.4],"portions":[["1 小块",10.0]]},{"zh":"香草冰淇淋","group":"零食坚果","en":"Ice creams, vanilla","per100":[207.0,3.5,23.6,11.0],"portions":[["1 球",66.0]]},{"zh":"海绵蛋糕","group":"零食坚果","en":"Cake, sponge","per100":[290.0,5.4,61.0,2.7],"portions":[["1 块",60.0]]},{"zh":"黄油曲奇","group":"零食坚果","en":"Cookies, butter","per100":[467.0,6.1,68.9,18.8],"portions":[["1 块",10.0]]},{"zh":"薯片","group":"零食坚果","en":"Snacks, potato chips, plain, salted","per100":[532.0,6.4,53.8,34.0],"portions":[["1 小包",40.0]]},{"zh":"爆米花（无油）","group":"零食坚果","en":"Snacks, popcorn, air-popped","per100":[387.0,12.9,77.8,4.5],"portions":[["1 份",30.0]]},{"zh":"橙汁","group":"饮料","en":"Orange juice, raw","per100":[45.0,0.7,10.4,0.2],"portions":[["1 杯",250.0]]},{"zh":"黑咖啡","group":"饮料","en":"Beverages, coffee, brewed, prepared with tap water","per100":[1.0,0.1,0.0,0.0],"portions":[["1 杯",240.0]]},{"zh":"啤酒","group":"饮料","en":"Alcoholic beverage, beer, all","per100":[43.0,0.5,3.6,0.0],"portions":[["1 罐",330.0]]},{"zh":"葡萄酒","group":"饮料","en":"Alcoholic beverage, wine, table, all","per100":[83.0,0.1,2.7,0.0],"portions":[["1 杯",150.0]]},{"zh":"大豆油","group":"油和调料","en":"Oil, soybean, salad or cooking","per100":[884.0,0.0,0.0,100.0],"portions":[["1 汤匙",14.0]]},{"zh":"花生油","group":"油和调料","en":"Oil, peanut, salad or cooking","per100":[884.0,0.0,0.0,100.0],"portions":[["1 汤匙",14.0]]},{"zh":"橄榄油","group":"油和调料","en":"Oil, olive, salad or cooking","per100":[884.0,0.0,0.0,100.0],"portions":[["1 汤匙",14.0]]},{"zh":"香油","group":"油和调料","en":"Oil, sesame, salad or cooking","per100":[884.0,0.0,0.0,100.0],"portions":[["1 茶匙",5.0]]},{"zh":"黄油","group":"油和调料","en":"Butter, salted","per100":[717.0,0.9,0.1,81.1],"portions":[["1 小块",10.0]]},{"zh":"蛋黄酱","group":"油和调料","en":"Salad dressing, mayonnaise","per100":[680.0,1.0,0.6,74.9],"portions":[["1 汤匙",14.0]]},{"zh":"白糖","group":"油和调料","en":"Sugars, granulated","per100":[387.0,0.0,100.0,0.0],"portions":[["1 茶匙",4.0]]},{"zh":"蜂蜜","group":"油和调料","en":"Honey","per100":[304.0,0.3,82.4,0.0],"portions":[["1 汤匙",21.0]]},{"zh":"果酱","group":"油和调料","en":"Jams and preserves","per100":[278.0,0.4,68.9,0.1],"portions":[["1 汤匙",20.0]]},{"zh":"酱油","group":"油和调料","en":"Soy sauce made from soy and wheat (shoyu)","per100":[53.0,8.1,4.9,0.6],"portions":[["1 汤匙",16.0]]},{"zh":"玉米淀粉","group":"油和调料","en":"Cornstarch","per100":[381.0,0.3,91.3,0.1],"portions":[["1 汤匙",8.0]]},{"zh":"可乐","group":"饮料","en":"Beverages, carbonated, cola","per100":[42.0,0.0,10.4,0.3],"portions":[["1 罐",330.0]]},{"zh":"无糖可乐","group":"饮料","en":"Beverages, carbonated, low calorie, cola or pepper-type, with aspartame","per100":[1.0,0.1,0.1,0.0],"portions":[["1 罐",330.0]]},{"zh":"菠菜（煮）","group":"蔬菜","en":"Spinach, cooked, boiled, drained, without salt","per100":[23.0,3.0,3.8,0.3],"portions":[["1 份",150.0]]}]`),ob=`请估算这张照片里食物的营养。先认出每种食物，再用餐具、手或包装判断分量，估算可食部分的克数。中餐要算上炒菜用的油和酱汁。看不清的按常见做法估，不要编造看不到的食物。
只回复 JSON，不要别的文字，格式：
{"items":[{"name":"食物中文名","grams":150,"kcal":174,"protein":3.9,"carbs":38,"fat":0.5}]}
grams 是这份食物的总克数，其他是这份食物的总量（千卡、克）。照片里没有食物就回复 {"items":[]}。`,sb=(e,t)=>{let n=typeof e==`string`?parseFloat(e):e;return typeof n==`number`&&Number.isFinite(n)&&n>=0&&n<=t?Math.round(n*10)/10:null};function cb(e){let t=e.indexOf(`{`),n=e.lastIndexOf(`}`);if(t<0||n<t)throw Error(`no json`);let r=JSON.parse(e.slice(t,n+1));if(!Array.isArray(r.items))throw Error(`no items`);let i=[];for(let e of r.items.slice(0,30)){if(!e||typeof e.name!=`string`||!e.name.trim())continue;let t=sb(e.grams,5e3),n=sb(e.kcal,1e4);!t||n===null||n>t*9.1||i.push({name:e.name.trim().slice(0,40),grams:t,kcal:n,protein:sb(e.protein,t)??0,carbs:sb(e.carbs,t)??0,fat:sb(e.fat,t)??0})}return i}var lb=e=>Math.abs(4*e.protein+4*e.carbs+9*e.fat-e.kcal)<=Math.max(40,e.kcal*.3);async function ub(e){let t=URL.createObjectURL(e);try{let e=new Image;e.src=t,await e.decode();let n=Math.min(1,1280/Math.max(e.naturalWidth,e.naturalHeight)),r=document.createElement(`canvas`);return r.width=Math.max(1,Math.round(e.naturalWidth*n)),r.height=Math.max(1,Math.round(e.naturalHeight*n)),r.getContext(`2d`).drawImage(e,0,0,r.width,r.height),await new Promise((e,t)=>r.toBlob(n=>n?e(n):t(Error(`jpeg`)),`image/jpeg`,.82))}finally{URL.revokeObjectURL(t)}}var db=e=>new Promise((t,n)=>{let r=new FileReader;r.onload=()=>t(r.result),r.onerror=()=>n(r.error),r.readAsDataURL(e)});async function fb(e,t,n,r){let i=t?`${ob}
补充说明：${t}`:ob,a=await C4(n,[{type:`image_url`,image_url:{url:await db(e)}},{type:`text`,text:i}],r);try{return cb(a)}catch{throw Error(`没有看懂 AI 的回复，请再试一次。`)}}function pb(e,t,n,r,i){let a=null;try{a=JSON.parse(i||`null`)}catch{}let o=n.filter(t=>hy(t.date)===e),s=o.reduce((e,t)=>e+t.exercises.reduce((e,t)=>e+t.sets.filter(e=>e.done).length,0),0),c=Array.isArray(a?.week)&&a.week.every(Number.isFinite)?a.week:[],l=e=>r.find(t=>t.id===e.programId)?.days[e.dayIndex]?.name??`训练`;if(s>0){let n=o.some(e=>!e.finished);return{kind:`done`,name:l(o[0]),sets:n&&e===t?Math.max(s,a?.sets??0):s,week:c}}return!a||!c.length?null:e===t&&a.day===e?{kind:`plan`,name:a.name,sets:a.sets,week:c}:{kind:`rest`,name:``,sets:0,week:c}}var mb=e=>Math.min(1,Math.max(0,e)*.05);function hb(e,t){if(!t)return{...e,shift:0};let n=t.week.reduce((e,t)=>e+mb(t),0)/7,r=Math.round((mb(t.sets)-n)*e.base/5)*5;return r<0&&(r=Math.min(0,Math.max(r,Math.ceil((Math.min(120,e.carbs)-e.carbs)/5)*5,Math.ceil((e.least-e.kcal)/20)*5))),{...e,carbs:e.carbs+r,kcal:e.kcal+r*4,shift:r}}var gb=e=>e.map(e=>ab.find(t=>t.zh===e)).filter(e=>e!==void 0),_b={protein:[`鸡蛋（水煮）`,`全脂牛奶`,`鸡腿肉（去皮，烤熟）`,`老豆腐`,`虾（熟）`,`鲈鱼（熟）`,`鸡胸肉（去皮，烤熟）`,`牛腱子（炖熟）`,`无糖豆浆（SILK）`],carbs:[`米饭`,`鸡蛋面（煮熟）`,`红薯（去皮煮）`,`玉米（煮）`,`香蕉`,`土豆（带皮煮，去皮吃）`,`燕麦片（干）`,`全麦面包`]},vb={protein:1,carbs:2},yb=e=>gb(_b[e]),bb=e=>e.replace(/（.*?）/g,``);function xb(e,t){let[n,r]=e.portions[0];return{label:n.replace(/（.*?）|中等/g,``),grams:r,holds:Math.round(e.per100[vb[t]]*r/100)}}function Sb(e,t,n){let r=new Map,i=(n,i,a,o,s)=>{for(let c=0;c<s&&i()>o;c++){let s=n[c%n.length];xb(s,a).holds>i()+o||(r.set(s,(r.get(s)??0)+1),e-=s.per100[1]*xb(s,a).grams/100,t-=s.per100[2]*xb(s,a).grams/100)}},[a,o,...s]=yb(`protein`),[c,...l]=yb(`carbs`),u=s.slice(0,6),[d,f]=[u[n%6],u[(n+1)%6]],p=l[n%5];return i([a,o,d,f,a,d,f],()=>e,`protein`,6,28),i([c,p,c,c],()=>t,`carbs`,12,40),[...r].map(([e,t])=>({food:e,times:t}))}var Cb=(e,t)=>Math.round(e/t)*t,wb=e=>10*e.weight+6.25*e.height-5*e.age+(e.sex===`male`?5:-161),Tb=7700;function Eb(e,t){let n=[],r=wb(e),i=t??r*e.activity,a=e.weight/(e.height/100)**2,o=e.goal;o===`cut`&&a<18.5&&(o=`keep`,n.push(`你的体重已经偏轻，再减对健康不好，所以这里按“保持”计算。如果体重是不知不觉降下来的，建议去看医生。`));let s=i;o===`cut`?s-=Math.min(500,i*.2,.007*e.weight*Tb/7):o===`gain`&&(s+=Math.max(100,i*.05)),t===void 0&&(s+=e.adjust);let c=Math.ceil(Math.max(r,Math.min(i,e.sex===`male`?1500:1200))/10)*10;s<c&&n.push(`再少就太低了，所以停在这个下限。想再快一点，可以多走动，不要再少吃。`),s=Math.max(Cb(s,10),c);let l=Math.min(e.weight,25*(e.height/100)**2),u=Cb(s*.25/9,5),d=(s-u*9-480)/4,f=Cb(Math.max(l*1.6,Math.min(l*(o===`cut`?2:1.6),d)),5),p=Math.max(0,Cb((s-f*4-u*9)/4,5));return{kcal:s,protein:f,carbs:p,fat:u,proteinRange:[Cb(l*1.6,5),Cb(l*2.2,5)],rest:Cb(r,10),use:Cb(i,10),bmi:a,base:l,least:c,goal:o,notes:n}}var e8=864e5;function t8(e,t,n,r){let i=wb(n),a=i*n.activity,o=e=>Math.round((Date.parse(r)-Date.parse(e))/e8),s=t.filter(e=>o(e.date)>=0&&o(e.date)<=28).sort((e,t)=>e.date.localeCompare(t.date)),c=new Map;for(let t of e)c.set(t.date,(c.get(t.date)??0)+t.kcal);let l=s.length?o(s[0].date)-o(s.at(-1).date):0,u=[...c].filter(([e,t])=>s.length&&e>=s[0].date&&o(e)>=1&&t>=i*.7).map(([,e])=>e),d={formula:Cb(a,10),days:u.length,weights:s.length,span:l};if(u.length<10||s.length<6||l<14)return{...d,use:null,raw:null,trust:0,odd:!1};let f=s.map(e=>-o(e.date)),p=n8(f),m=n8(s.map(e=>e.kg)),h=s.reduce((e,t,n)=>e+(f[n]-p)*(t.kg-m),0)/f.reduce((e,t)=>e+(t-p)**2,0),g=n8(u)-h*Tb,_=g<a*.7||g>a*1.4,v=Math.min(.8,l/35*Math.min(1,u.length/(l*.7)));return{...d,raw:Cb(g,10),trust:v,odd:_,use:_?null:a+v*(g-a)}}var n8=e=>e.reduce((e,t)=>e+t,0)/e.length;function r8(e,t){let n=e=>Math.round((Date.parse(t)-Date.parse(e.date))/864e5),r=e.filter(e=>n(e)>=0&&n(e)<7).map(e=>e.kg),i=e.filter(e=>n(e)>=7&&n(e)<14).map(e=>e.kg);return r.length<3||i.length<3?null:n8(r)-n8(i)}function i8(e,t,n){let r=100*t/n;return e===`cut`?r<-1?{text:`掉得有点快，容易连肌肉一起掉。建议每天多吃 150 千卡。`,step:150}:r>-.2?{text:`体重基本没降。可以每天少吃 100 千卡，或每天多走 20–30 分钟。`,step:-100}:{text:`速度合适，保持现在的吃法。`,step:0}:e===`gain`?r>.5?{text:`涨得有点快，多出来的更可能是脂肪。建议每天少吃 100 千卡。`,step:-100}:r<.05?{text:`体重没有涨。可以每天多吃 100 千卡。`,step:100}:{text:`速度合适，保持现在的吃法。`,step:0}:Math.abs(r)>.4?r>0?{text:`体重在涨。想保持的话，每天少吃 100 千卡。`,step:-100}:{text:`体重在降。想保持的话，每天多吃 100 千卡。`,step:100}:{text:`体重很稳定，保持现在的吃法。`,step:0}}var a8={breakfast:`早餐`,lunch:`午餐`,dinner:`晚餐`,snack:`加餐`},o8={gain:`增肌、长力量`,keep:`保持体重`,cut:`减脂`},s8=[[1.4,`基本坐着，很少运动`],[1.55,`基本坐着，每周练 2–4 次`],[1.7,`走动较多，或每周练 5 次以上`],[2,`体力工作，或每天大量训练`]],c8=(e,t)=>/^1 /.test(e)?e.replace(/^1/,String(t)).replace(/（.*?）/g,``):t>1?`${e} × ${t}`:e,l8=e=>Math.round(e*10)/10,u8=()=>{let e=new Date().getHours();return e>=4&&e<10?`breakfast`:e>=10&&e<15?`lunch`:e>=17&&e<21?`dinner`:`snack`},d8=(e,t)=>({kcal:Math.round(e[0]*t/100),protein:l8(e[1]*t/100),carbs:l8(e[2]*t/100),fat:l8(e[3]*t/100)});function f8(e,t,n,r=``){let i=$(`input`,{type:`text`,inputMode:`decimal`,value:t,autocomplete:`off`,ariaLabel:e});return i.oninput=()=>n(parseFloat(i.value.replace(/[,，。]/g,`.`))),$(`label`,{className:`field`},$(`span`,{},e),i,r&&$(`small`,{},r))}function p8(e,t,n,r,i){let a=t.map(([e,o])=>$(`button`,{type:`button`,ariaPressed:String(n()===e),data:{[i]:String(e)},onclick:()=>{r(e),a.forEach((n,r)=>n.setAttribute(`aria-pressed`,String(t[r][0]===e)))}},o));return $(`fieldset`,{},$(`legend`,{},e),...a)}function m8(){try{let e=JSON.parse(_6(`diet`)||`null`);return e===`track`||e===`closed`||e&&[`age`,`height`,`weight`,`activity`,`adjust`].every(t=>Number.isFinite(e[t]))&&e.goal in o8&&(e.sex===`male`||e.sex===`female`)?e:null}catch{return null}}var h8=()=>S4(_6(`photo`)),g8=(...e)=>$(`ol`,{},...e.map(e=>$(`li`,{},e))),_8=(...e)=>$(`ul`,{},...e.map(e=>$(`li`,{},e))),v8=(e,...t)=>$(`details`,{className:`card`},$(`summary`,{},$(`b`,{},e)),...t),y8=()=>matchMedia(`(display-mode: standalone)`).matches||navigator.standalone===!0,b8=()=>m6||/Android/i.test(navigator.userAgent),x8=()=>/MicroMessenger|QQ\/|Weibo|DingTalk|aweme/i.test(navigator.userAgent),S8=(e,t,...n)=>$(`section`,{className:`rule`},$(`h3`,{},e),$(`p`,{},t),$(`p`,{className:`quiet`},`出处：`,...n.flatMap(([e,t],n)=>[n?`；`:``,$(`a`,{href:t,target:`_blank`,rel:`noopener`},e)]))),C8=[`美国运动医学会 2026 年指南`,`https://pubmed.ncbi.nlm.nih.gov/41843416/`],w8=[`Pelland 等 2025`,`https://pubmed.ncbi.nlm.nih.gov/41343037/`],T8=[`Ramos-Campo 等 2024`,`https://pubmed.ncbi.nlm.nih.gov/38595233/`],E8=[`Remmert 等 2026（Sports Medicine）`,`https://doi.org/10.1007/s40279-026-02590-6`],ex=[`力竭与恢复时间的研究 2017`,`https://doi.org/10.1007/s00421-017-3725-7`],tx=[`连续练与隔天练的试验 2018`,`https://pubmed.ncbi.nlm.nih.gov/29967584/`],nx=[`用 Safari 打开这个网页`,`点“分享”按钮（方框加向上的箭头）`,`选“添加到主屏幕”，再点“添加”`,`以后都从主屏幕的图标打开`],rx=[`用 Chrome 打开这个网页`,`点右上角的 ⋮ 菜单`,`选“添加到主屏幕”或“安装应用”`,`以后都从主屏幕的图标打开`],ix={Quads:`股四头肌`,Glutes:`臀肌`,Adductors:`内收肌`,Hamstrings:`腘绳肌`,"Lower Back":`下背`,Core:`核心`,"Upper Back":`上背`,Forearms:`前臂`,Traps:`斜方肌`,"Front Delts":`三角肌前束`,Triceps:`肱三头肌`,"Side Delts":`三角肌中束`,"Hip Flexors":`髋屈肌`,Biceps:`肱二头肌`,Calves:`小腿`,Abductors:`髋外展肌`,Obliques:`腹斜肌`,"Rear Delts":`三角肌后束`,Tibialis:`胫骨前肌`,Chest:`胸肌`,Lats:`背阔肌`,Neck:`颈部`,"Knees cave in":`膝盖内扣`,"Heels come off the floor":`脚跟离地`,"Back rounds":`弓背`,"Chest falls forward":`胸口前倾下塌`,"Squat is too shallow":`蹲得太浅`,"Sitting too high":`坐得太高`,"Back leaves the wall":`背部离开墙面`,"Torso tips over the front leg":`躯干压向前腿`,"Back knee stays too high":`后膝位置太高`,"Upper back slouches":`上背松垮`,"Leaning over to push off":`靠前倾身体蹬起`,"Knee caves in":`膝盖内扣`,"Not deep enough":`深度不够`,"Only half of the way down":`只下到一半`,"Only half of the way":`只做了一半幅度`,"Rushing the reps":`动作太快`,"Knees do not straighten":`膝盖没有伸直`,"Back leaves the pad":`背部离开靠垫`,"Body leans forward to help":`身体前倾借力`,"Hips lift to help":`抬臀借力`,"Body tips forward to help":`身体前倒借力`,"Hips bend":`髋部弯曲`,"Stopping too early":`过早停住`,"Hips drop":`髋部下沉`,"Feet stay too far out":`脚离身体太远`,"Body swings to help":`身体摆动借力`,"Elbows drift forward":`手肘前移`,"Wrists bend back":`手腕后折`,"Hips start too low":`起始时臀部太低`,"Leaning back at the top":`顶端时身体后仰`,"Squatting instead of hinging":`做成了下蹲而不是屈髋`,"Back stays straight":`背部一直挺直`,"Knees bend":`膝盖弯曲`,"Head is thrown back":`头向后仰`,"Body tips to one side":`身体歪向一侧`,"Shoulders creep up to the ears":`耸肩靠近耳朵`,"Hips stop too low":`髋部没有顶到位`,"Lower back arches":`下背反弓`,"Going up too far":`抬得过高`,"Trunk twists":`躯干扭转`,"Legs open only halfway":`双腿只打开一半`,"Hips roll back":`骨盆向后翻转`,"Body leans away":`身体向外侧倾斜`,"Hips roll open":`骨盆向外翻开`,"Leg stops halfway":`腿只抬到一半`,"Legs close only halfway":`双腿只合拢一半`,"Leg slides only halfway":`腿只滑出一半`,"Heels rise only half of the way":`脚跟只抬起一半`,"Body rocks forward":`身体前晃`,"Heels sink only half of the way":`脚跟只下沉一半`,"Shoulders roll forward":`肩膀前扣`,"Shoulders rise only a little":`肩膀只抬起一点`,"Head pushes forward":`头部前伸`,"Toes lift only half of the way":`脚尖只抬起一半`,"Feet move only half of the way":`双脚只移动一半`,"Elbows flare out":`手肘外展过大`,"Hips come off the bench":`臀部离开训练凳`,"Elbows bend into a press":`手肘弯曲，做成了推举`,"Arms go too low":`手臂放得太低`,"Ribs lift and the back arches":`肋骨外翻、背部反弓`,"Elbows spread apart":`手肘向两侧张开`,"Hips sag":`髋部下塌`,"Hips are too high":`臀部太高`,"Head drops forward":`头部前垂`,"Arms go too far back":`手臂向后过多`,"Arms stop short":`手臂幅度不够`,"Weight drifts forward":`重量前移`,"Arms go too high":`手臂抬得太高`,"Elbows bend too much":`手肘弯曲过多`,"Elbows bend into a row":`手肘弯曲，做成了划船`,"Chest swings up":`胸口上甩借力`,"Leaning back to help":`后仰借力`,"Arm stops short":`手臂幅度不够`,"Elbows go too high":`手肘抬得太高`,"Elbow leaves the side":`手肘离开身体侧面`,"Leaning on the weight":`身体压在重物上`,"Arms do not straighten":`手臂没有伸直`,"Elbow drops":`手肘下掉`,"Body jerks up":`身体猛然上抬`,"Arm does not straighten":`手臂没有伸直`,"Forearms lift off the legs":`前臂离开大腿`,"Elbows stop too early":`手肘过早停住`,"Chest stays far from the bar":`胸口离杠太远`,"Chest stays far from the door":`胸口离门太远`,"Hips turn with the row":`划船时髋部跟着转`,"Leaning far back":`身体后仰过多`,"Elbows drop":`手肘下掉`,"Leaning back to pull":`后仰借力下拉`,"Chin stays below the bar":`下巴没有过杠`,"Legs kick to help":`蹬腿借力`,"Chin reaches for the bar":`伸下巴去够杠`,"Legs drop":`双腿下掉`,"Head pokes forward":`头部前探`,"Knees pull up":`膝盖上提`,"Bar stops too high":`杠停得太高`,"Hands stop too high":`双手停得太高`,"Chest caves in":`含胸`,"Handles stop too high":`把手停得太高`,"Elbows bend, it becomes a pushdown":`手肘弯曲，做成了下压`,"Pulling on the neck":`用手拉脖子`,"Chin is pulled to the chest":`下巴被拉向胸口`,"Lower back lifts off the floor":`下背离开地面`,"Only the arms move":`只有手臂在动`,"Hips sit back to pull":`臀部后坐借力`,"Back stays flat":`背部没有卷起`,"Chest rolls forward":`胸口向前翻`,"Legs lift only a little":`双腿只抬起一点`,"Body swings":`身体晃动`,"Trunk gives way to the pull":`躯干被阻力带偏`,"Bending forward as well":`同时向前弯腰`,"Back rounds in the pull":`上拉时弓背`,"Catching with stiff legs":`接杠时双腿僵直`,"Arms do not lock out":`手臂没有锁定`,"Eyes leave the weight":`视线离开重物`,"Knees bend too much":`膝盖弯曲过多`,"Landing on stiff legs":`落地时双腿僵直`,"Arms stop too early":`手臂过早停住`,"Hanging on the straps":`身体挂在悬挂带上`,"Head lifts off the mat":`头部离开垫子`,"Not far enough":`幅度不够`,"Knee bends only a little":`膝盖只弯一点`,"Lower back arches too much":`下背反弓过多`,"Leg does not reach down":`腿没有放下去`,"Head hangs back":`头部后垂`,"Hips roll back with the chest":`髋部跟着胸口后转`,"Back moves only a little":`背部活动太小`,"Shoulders sink to the ears":`肩膀塌向耳朵`,"Heel comes off the floor":`脚跟离地`,"Hip drops to the side":`髋部向一侧下沉`,"Movement is too small":`动作幅度太小`,"Shoulders lift":`耸肩`,"Shoulders lift to help":`耸肩借力`,"Head moves only a little":`头部活动太小`,"Foot lands too far in front":`落脚点太靠前`,"Too much up and down":`上下起伏过大`,"Knees stay too low":`膝盖抬得太低`,"Knees point outwards":`膝盖外撇`,"Hanging on the handles":`身体压在扶手上`,"Leaning too far back":`身体后仰过多`,"Legs stay too straight":`双腿太直`,"Hands drop from the face":`双手没有护住脸`,"Head lifts out of the water":`头抬出水面`,"Legs sink":`双腿下沉`,"Bodyweight Squat":`自重深蹲`,"Barbell Squat":`杠铃深蹲`,"Pause Squat":`停顿深蹲`,"Front Squat":`前蹲`,"Barbell Banded Back Squat":`弹力带杠铃后蹲`,"Barbell Box Squats":`杠铃箱式深蹲`,"Bodyweight Box Squat":`自重箱式深蹲`,"Barbell Hack Squat":`杠铃哈克深蹲`,"Barbell Thruster":`杠铃火箭推`,"Belt Squat":`腰带深蹲`,"Bodyweight Squat to Stand":`自重深蹲站起`,"Dumbbell Squat":`哑铃深蹲`,"Dumbbell Sumo Squat":`哑铃相扑深蹲`,"Dumbbell Front Squat":`哑铃前蹲`,"Dumbbell Front Squat (Tempo)":`哑铃前蹲（节奏控制）`,"Heel Elevated Dumbbell Front Squat":`垫高脚跟哑铃前蹲`,"Dumbbell Goblet Squat":`哑铃高脚杯深蹲`,"Kettlebell Goblet Squat":`壶铃高脚杯深蹲`,"Goblet Squat Prying Hold":`高脚杯深蹲开髋保持`,"Prying Goblet Squat":`开髋高脚杯深蹲`,"Dumbbell Overhead Squat":`哑铃过头深蹲`,"Kettlebell Thruster":`壶铃火箭推`,"Dumbbell Thruster":`哑铃火箭推`,"Band Squat":`弹力带深蹲`,"Zercher Squat":`泽奇深蹲`,"Smith Machine Squat":`史密斯机深蹲`,"Smith Machine Front Squat":`史密斯机前蹲`,"Squat to Calf Raise":`深蹲接提踵`,"Wall Sit":`靠墙静蹲`,"Alternating Barbell Forward Lunges":`杠铃交替前弓步`,"Forward Lunge":`前弓步`,"Dumbbell Alternating Forward Lunge":`哑铃交替前弓步`,"Dumbbell Goblet Forward Lunge":`哑铃高脚杯前弓步`,"Plate Forward Lunge":`杠铃片前弓步`,"Barbell Reverse Lunge":`杠铃后弓步`,"Bodyweight Reverse Lunge":`自重后弓步`,"Bodyweight Alternating Reverse Lunges":`自重交替后弓步`,"Dumbbell Reverse Lunge":`哑铃后弓步`,"Dumbbell Goblet Reverse Lunge":`哑铃高脚杯后弓步`,"Bodyweight Deficit Reverse Lunge":`自重垫高后弓步`,"Dumbbell Goblet Alternating Curtsy Lunge":`哑铃高脚杯交替屈膝礼弓步`,"Kettlebell Alternating Curtsy Lunge":`壶铃交替屈膝礼弓步`,"Walking Lunge":`行走弓步`,"Barbell Walking Lunge":`杠铃行走弓步`,"Dumbbell Walking Lunges":`哑铃行走弓步`,"Kettlebell Walking Lunges":`壶铃行走弓步`,"Walking Lunge with Twist":`行走弓步转体`,"Barbell Split Squat":`杠铃分腿蹲`,"Dumbbell Goblet Split Squat":`哑铃高脚杯分腿蹲`,"Split Squat Isometric Hold":`分腿蹲静态保持`,"Front-Foot-Elevated Split Squat":`前脚垫高分腿蹲`,"Barbell Bulgarian Split Squat":`杠铃保加利亚分腿蹲`,"Bulgarian Split Squat":`保加利亚分腿蹲`,"Dumbbell Bulgarian Split Squat":`哑铃保加利亚分腿蹲`,"Dumbbell Goblet Bulgarian Split Squat":`哑铃高脚杯保加利亚分腿蹲`,"Kettlebell Assisted Bulgarian Split Squat":`壶铃辅助保加利亚分腿蹲`,"Smith Machine Bulgarian Split Squat":`史密斯机保加利亚分腿蹲`,"Bodyweight Step-Up":`自重登阶`,"Dumbbell Step-Up (Low)":`哑铃登阶（低箱）`,"Dumbbell Step-Up High":`哑铃登阶（高箱）`,"Step-Up with Knee Drive":`登阶提膝`,"Barbell Step Up Knee Drive":`杠铃登阶提膝`,"Barbell Front Rack Step Up Knee Drive":`杠铃前架登阶提膝`,"Pistol Squat":`手枪深蹲（单腿深蹲）`,"Assisted Pistol Squat":`辅助手枪深蹲`,"Single-Leg Barbell Squat (Low Box)":`单腿杠铃深蹲（低箱）`,"Single-Leg Step-Down":`单腿下台阶`,"Bodyweight Alternating Lateral Lunge":`自重交替侧弓步`,"Dumbbell Lateral Lunge":`哑铃侧弓步`,"Cossack Squat":`哥萨克深蹲`,"Dumbbell Cossack Squat":`哑铃哥萨克深蹲`,"Machine Leg Press":`器械腿举`,"Machine 45 Degree Single Leg Press":`45 度单腿腿举`,"Machine Horizontal Leg Press":`水平腿举`,"Single-Leg Press":`单腿腿举`,"Calf Press":`腿举机提踵`,"Machine Hack Squat":`哈克深蹲机`,"Reverse Hack Squat":`反向哈克深蹲`,"Pendulum Squat / V-Squat":`钟摆深蹲 / V 型深蹲`,"Sissy Squat":`西西深蹲`,"Machine Goblet Sissy Squat":`器械高脚杯西西深蹲`,"Machine Leg Extension":`器械腿屈伸`,"Machine Plate Loaded Leg Extension":`挂片式腿屈伸`,"Seated Leg Curl":`坐姿腿弯举`,"Lying Leg Curl":`俯卧腿弯举`,"Hamstring Curl":`腘绳肌弯举`,"Dumbbell Leg Curl":`哑铃腿弯举`,"Band Leg Curl":`弹力带腿弯举`,"Cable Single Leg Laying Leg Curl":`绳索单腿俯卧腿弯举`,"Nordic Hamstring Curl":`北欧腿弯举`,"Eccentric Nordic Assisted":`辅助离心北欧腿弯举`,"Towel Slide Leg Curl":`毛巾滑动腿弯举`,"Dumbbell Curl":`哑铃弯举`,"Barbell Deadlift":`杠铃硬拉`,"Barbell Rack Pull":`杠铃架上硬拉`,"Snatch-Grip Deadlift":`抓举握距硬拉`,"Deficit Deadlift":`垫高硬拉`,"Sumo Deadlift":`相扑硬拉`,"Barbell Romanian Deadlift":`杠铃罗马尼亚硬拉`,"Barbell Stiff Leg Deadlifts":`杠铃直腿硬拉`,"Hip Hinge Speed Romanian Deadlift":`快速屈髋罗马尼亚硬拉`,"Deficit Barbell Romanian Deadlift":`垫高杠铃罗马尼亚硬拉`,"Smith Machine Sumo Romanian Deadlift":`史密斯机相扑罗马尼亚硬拉`,"Dumbbell Stiff Leg Deadlift":`哑铃直腿硬拉`,"Deficit Dumbbell Romanian Deadlift":`垫高哑铃罗马尼亚硬拉`,"Kettlebell Romanian Deadlift":`壶铃罗马尼亚硬拉`,"Dumbbell Deadlift":`哑铃硬拉`,"Bodyweight Deadlift":`自重硬拉`,"Dumbbell Cross Body Romanian Deadlift":`哑铃交叉罗马尼亚硬拉`,"Kickstand Dumbbell Romanian Deadlift":`后脚支撑哑铃罗马尼亚硬拉`,"Single Legged Romanian Deadlifts":`单腿罗马尼亚硬拉`,"Single-Leg Dumbbell Romanian Deadlift":`单腿哑铃罗马尼亚硬拉`,"Single-Leg Dumbbell Romanian Deadlift (Deficit)":`单腿哑铃罗马尼亚硬拉（垫高）`,"Barbell Spinal Jefferson Curl":`杠铃杰斐逊卷脊`,"Bodyweight Spinal Jefferson Curl":`自重杰斐逊卷脊`,"Dumbbell Spinal Jefferson Curl":`哑铃杰斐逊卷脊`,"Kettlebell Spinal Jefferson Curl":`壶铃杰斐逊卷脊`,"Good Mornings":`早安式体前屈`,"Dumbbell Good Morning":`哑铃早安式体前屈`,"Band Good Morning":`弹力带早安式体前屈`,"Band Romanian Deadlift":`弹力带罗马尼亚硬拉`,"Hip Hinge Drill":`屈髋练习`,"Romanian Deadlift Hamstring Sweeps":`罗马尼亚硬拉式腘绳肌扫地拉伸`,"Kettlebell Sumo Deadlift":`壶铃相扑硬拉`,"Kettlebell Swing":`壶铃摆荡`,"Trap Bar Deadlift":`六角杠硬拉`,"Dumbbell Farmer Carry":`哑铃农夫行走`,"Kettlebell Farmers Carry":`壶铃农夫行走`,"Trap Bar Carry":`六角杠行走`,"Dumbbell Suitcase Carry":`哑铃单侧提行走`,"Kettlebell Suitcase Carry":`壶铃单侧提行走`,"Cable Pull Through":`绳索胯下拉`,"Band Pull Through":`弹力带胯下拉`,"Lever Romanian Deadlift Plate Loaded":`挂片式器械罗马尼亚硬拉`,"Glute Bridge":`臀桥`,"Barbell Glute Bridge":`杠铃臀桥`,"Band Glute Bridge":`弹力带臀桥`,"Frog Pump":`蛙式臀桥`,"Single Leg Glute Bridge":`单腿臀桥`,"Barbell Hip Thrust":`杠铃臀推`,"B-Stance Hip Thrust":`B 站姿臀推`,"Single-Leg Hip Thrust":`单腿臀推`,"Dumbbell Single Leg Hip Thrust":`哑铃单腿臀推`,"Kettlebell Hip Thrust":`壶铃臀推`,"Dumbbell Heels Elevated Hip Thrust":`哑铃垫高脚跟臀推`,"Dumbbell Figure Four Heels Elevated Hip Thrust":`哑铃 4 字腿垫高脚跟臀推`,"Dumbbell Feet Elevated Glute Bridge":`哑铃垫高双脚臀桥`,"Machine Hip Thrust":`器械臀推`,"Single-Leg Slider Leg Curl":`单腿滑盘腿弯举`,"Stability Ball Leg Curl":`健身球腿弯举`,"Machine 45 Degree Back Extension":`45 度背伸展（器械）`,"Back Extension":`背伸展`,"B-stance Back Extension":`B 站姿背伸展`,"Dumbbell Back Extension":`哑铃背伸展`,"Machine Back Extension":`器械背伸展`,"Reverse Hyperextension":`反向背伸展`,"Roman Chair 45 Degree Side Bend":`45 度罗马椅侧屈`,Supermans:`超人式`,"Dumbbell Superman":`哑铃超人式`,"Banded Clamshell":`弹力带蚌式开合`,"Bodyweight Hip Abduction":`自重髋外展`,"Band Hip Abduction":`弹力带髋外展`,"Cable Hip Abduction":`绳索髋外展`,"Standing Cable Hip Abduction":`站姿绳索髋外展`,"Cable Kickback":`绳索后踢腿`,"Cable Bench Straight Leg Kickback":`绳索俯凳直腿后踢`,"Glute Kickback Machine":`器械臀部后踢`,"Fire Hydrants":`消防栓式（跪姿髋外展）`,"Quadruped Bent Knee Hip Extension":`四点跪姿屈膝髋伸展`,"Hip Circles":`髋部绕环`,"Machine Hip Abduction":`器械髋外展`,"Machine Hip Adduction":`器械髋内收`,"Slider Adductor Slide":`滑盘内收肌滑动`,"Banded Monster Walk":`弹力带怪兽行走`,"Kettlebell Calf Raise":`壶铃提踵`,"Single-Leg Standing Calf Raise":`单腿站姿提踵`,"Dumbbell Single Leg Calf Raise":`哑铃单腿提踵`,"Eccentric Calf Lowers":`离心提踵下放`,"Standing Calf Raise (Machine)":`站姿提踵（器械）`,"Standing Calf Raise Machine Shrug":`站姿提踵机耸肩`,"Smith Machine Calf Raise":`史密斯机提踵`,"Bent Knee Soleus Raise":`屈膝比目鱼肌提踵`,"Bodyweight Donkey Calf Raise":`自重驴式提踵`,"Machine Seated Calf Raise":`器械坐姿提踵`,"Seated Calf Raise":`坐姿提踵`,"Tibialis Raise":`勾脚尖（胫骨前肌）`,"Dumbbell Tibialis Raise":`哑铃勾脚尖（胫骨前肌）`,"Banded Eccentric Tibialis Raise":`弹力带离心勾脚尖`,"Barbell Bench Press":`杠铃卧推`,"Wide-Grip Barbell Bench Press":`宽握杠铃卧推`,"Barbell Close Grip Bench Press":`窄握杠铃卧推`,"Reverse-Grip Barbell Bench Press":`反握杠铃卧推`,"Barbell Incline Bench Press":`上斜杠铃卧推`,"Barbell High Incline Bench Press":`大角度上斜杠铃卧推`,"Decline Barbell Bench Press":`下斜杠铃卧推`,"Smith Machine Bench Press":`史密斯机卧推`,"Smith Machine Close Grip Bench Press":`史密斯机窄握卧推`,"Smith Machine Incline Bench Press":`史密斯机上斜卧推`,"Smith Machine Decline Bench Press":`史密斯机下斜卧推`,"JM Press":`JM 推举`,"Barbell Floor Press":`杠铃地板卧推`,"Dumbbell Bench Press":`哑铃卧推`,"Dumbbell Incline Bench Press":`上斜哑铃卧推`,"Dumbbell Decline Bench Press":`下斜哑铃卧推`,"Neutral-Grip Dumbbell Bench Press":`对握哑铃卧推`,"Dumbbell Neutral High Incline Bench Press":`对握大角度上斜哑铃卧推`,"Floor Press":`地板卧推`,"Dumbbell Single Arm Chest Press":`单臂哑铃推胸`,"Kettlebell Bench Press":`壶铃卧推`,"Kettlebell Incline Bench Press":`上斜壶铃卧推`,"Kettlebell Floor Press":`壶铃地板卧推`,"Dumbbell Chest Fly":`哑铃飞鸟`,"Dumbbell Incline Chest Fly":`上斜哑铃飞鸟`,"Dumbbell Decline Chest Fly":`下斜哑铃飞鸟`,"Incline Dumbbell Fly with Twist":`上斜哑铃旋转飞鸟`,"Cable Bench Chest Fly":`绳索卧姿飞鸟`,"Cable Bench Press":`绳索卧推`,"Cable Incline Bench Press":`绳索上斜卧推`,"Cable Decline Bench Press":`绳索下斜卧推`,"Barbell Pullover":`杠铃仰卧上拉`,"Dumbbell Pullover":`哑铃仰卧上拉`,"Front Raise and Pullover":`前平举接仰卧上拉`,"Band Pullover":`弹力带仰卧上拉`,"Barbell Skullcrusher":`杠铃仰卧臂屈伸`,"EZ Bar Skullcrusher":`曲杆仰卧臂屈伸`,"Dumbbell Skullcrusher":`哑铃仰卧臂屈伸`,"Dumbbell Decline Skullcrusher":`下斜哑铃仰卧臂屈伸`,"Tate Press":`泰特推举`,"Push Up":`俯卧撑`,"Wide Push-Up":`宽距俯卧撑`,"Bodyweight Knee Push Ups":`跪姿俯卧撑`,"Diamond Push Ups":`钻石俯卧撑`,"Incline Push Up":`上斜俯卧撑`,"Bodyweight Elevated Push Up":`垫高俯卧撑`,"Close Grip Incline Push-Up":`窄距上斜俯卧撑`,"Wide Incline Push-Up":`宽距上斜俯卧撑`,"Decline Push Up":`下斜俯卧撑`,"Stability Ball Feet Elevated Push-Up":`健身球垫脚俯卧撑`,"Dumbbell Close Grip Push-Up":`哑铃窄距俯卧撑`,"Plyometric Kettlebell Push-Up":`壶铃爆发俯卧撑`,"Reverse Grip Incline Push-Up":`反手上斜俯卧撑`,"Archer Push-Up":`弓箭手俯卧撑`,"Push-Up Plus":`俯卧撑加肩胛前伸`,"Plyometric Push-Up Test":`爆发俯卧撑测试`,"Incline Push-Up Depth Jump":`上斜俯卧撑落地弹起`,"Pike Push-Up":`屈体俯卧撑`,"Parallel Bar Dips":`双杠臂屈伸`,"Parallel Bar Support Hold":`双杠支撑保持`,"Bench Dips":`凳上臂屈伸`,"Machine Dips":`器械臂屈伸`,"Machine Chest Press":`器械推胸`,"Incline Machine Chest Press":`器械上斜推胸`,"Decline Machine Chest Press":`器械下斜推胸`,"Lever Incline Single Arm Chest Press":`器械单臂上斜推胸`,"Lever Lying Chest Press Plate Loaded":`挂片式器械卧姿推胸`,"Machine Pec Fly":`器械夹胸`,"Reverse Pec Deck":`反向蝴蝶机飞鸟`,"Cable Pec Fly":`绳索夹胸`,"Cable High-to-Low Fly":`绳索由高到低夹胸`,"Cable Low-to-High Fly":`绳索由低到高夹胸`,"Single-Arm Cable Fly":`单臂绳索夹胸`,"Cable Chest Press":`绳索推胸`,"Cable Standing Single Arm Chest Press":`站姿单臂绳索推胸`,"Barbell Overhead Press":`杠铃过头推举`,"Seated Barbell Military Press":`坐姿杠铃推举`,"Z Press":`Z 式推举`,"Smith Machine Seated Overhead Press":`史密斯机坐姿推举`,"Behind-the-Neck Press":`颈后推举`,"Bradford Press":`布拉德福德推举`,"Standing Dumbbell Overhead Press":`站姿哑铃推举`,"Dumbbell Seated Overhead Press":`坐姿哑铃推举`,"Standing Neutral Grip Dumbbell Overhead Press":`站姿对握哑铃推举`,"Single-Arm Dumbbell Overhead Press":`单臂哑铃推举`,"Dumbbell Single Arm Neutral Overhead Press":`单臂对握哑铃推举`,"Standing Alternating Dumbbell Overhead Press":`站姿交替哑铃推举`,"Two Arm Kettlebell Military Press":`双臂壶铃推举`,"Kettlebell Seated Overhead Press":`坐姿壶铃推举`,"Single Arm Kettlebell Military Press to Side":`单臂壶铃侧向推举`,"Arnold Press":`阿诺德推举`,"Dumbbell Push Press":`哑铃借力推举`,"Kettlebell Push Press":`壶铃借力推举`,"Selectorized Overhead Press Machine":`插片式器械推肩`,"Machine Plate Loaded Front Military Press":`挂片式器械推肩`,"Cable Overhead Press":`绳索过头推举`,"Band Overhead Press":`弹力带过头推举`,"Dumbbell Lateral Raise":`哑铃侧平举`,"Dumbbell Seated Lateral Raises":`坐姿哑铃侧平举`,"Dumbbell Seated Full Lateral Raise":`坐姿哑铃全程侧平举`,"Band Lateral Raise":`弹力带侧平举`,"Band Single Arm Lateral Raise":`弹力带单臂侧平举`,"Cable Low Single Arm Lateral Raise":`低位绳索单臂侧平举`,"Leaning Single Arm Dumbbell Lateral Raise":`倾身单臂哑铃侧平举`,"Leaning Cable Lateral Raise":`倾身绳索侧平举`,"Machine Lateral Raise":`器械侧平举`,"Lying Single Arm Lateral Raise":`侧卧单臂侧平举`,"Dumbbell Lying Single Arm Rear Lateral Raise":`卧姿单臂哑铃后束侧平举`,"Single Arm Incline Lateral Raise":`上斜单臂侧平举`,"Dumbbell Front Raise":`哑铃前平举`,"Barbell Front Raise":`杠铃前平举`,"Kettlebell Front Raise":`壶铃前平举`,"Plate Front Raise":`杠铃片前平举`,"Lateral Raise to Front Raise":`侧平举接前平举`,"Cable Front Raise":`绳索前平举`,"Dumbbell Incline Front Raise":`上斜哑铃前平举`,"Dumbbell Laying Reverse Fly":`哑铃俯卧反向飞鸟`,"Dumbbell Rear Delt Fly":`哑铃后束飞鸟`,"Dumbbell Seated Rear Delt Fly":`坐姿哑铃后束飞鸟`,"Cable Crossover Rear Delt Fly":`绳索交叉后束飞鸟`,"Prone Y T Raises":`俯卧 Y-T 举`,"Anti Gravity Press":`反重力推举`,"Barbell Upright Row":`杠铃直立划船`,"EZ Bar Upright Row":`曲杆直立划船`,"Dumbbell Upright Row":`哑铃直立划船`,"Dumbbell Single Arm Upright Row":`单臂哑铃直立划船`,"Cable Upright Row":`绳索直立划船`,"Cable Rope Upright Row":`绳索绳柄直立划船`,"Cuban Press":`古巴推举`,"Barbell Shrug":`杠铃耸肩`,"Dumbbell Shrug":`哑铃耸肩`,"Kettlebell Shrug":`壶铃耸肩`,"Trap Bar Shrug":`六角杠耸肩`,"Smith Machine Standing Shrugs":`史密斯机站姿耸肩`,"Dumbbell Seated Shrug":`坐姿哑铃耸肩`,"Band Shrug":`弹力带耸肩`,"Barbell Behind The Back 30 Degree Shrug":`30 度背后杠铃耸肩`,"Cable 30 Degree Shrug":`30 度绳索耸肩`,"Band External Rotation":`弹力带肩外旋`,"Cable External Rotation":`绳索肩外旋`,"Band Internal Rotation Endurance Test":`弹力带肩内旋耐力测试`,"Dumbbell Halo":`哑铃绕头`,"Kettlebell Halo":`壶铃绕头`,"Landmine Press":`地雷管推举`,"Single-Arm Landmine Press":`单臂地雷管推举`,"Overhead Hold with Load":`负重过头支撑`,"Smith Machine Single Arm Shoulder Press Seated Side On":`史密斯机侧坐单臂推肩`,"Broomstick Pass Throughs":`木棍绕肩`,"Band Shoulder Dislocates":`弹力带绕肩`,"Arm Circles Front / Back":`手臂前后绕环`,"Plate Pinch":`捏杠铃片`,"Barbell Curl":`杠铃弯举`,"Close-Grip Barbell Curl":`窄握杠铃弯举`,"Wide-Grip Barbell Curl":`宽握杠铃弯举`,"Reverse Grip Barbell Curl":`反握杠铃弯举`,"Barbell Drag Curl":`杠铃拖拽弯举`,"Dumbbell Hammer Curl":`哑铃锤式弯举`,"Seated Dumbbell Curl":`坐姿哑铃弯举`,"Alternating Hammer Curl":`交替锤式弯举`,"Cross-Body Hammer Curl":`交叉锤式弯举`,"Dumbbell Standing Single Arm Curl":`站姿单臂哑铃弯举`,"Dumbbell Standing Single Arm Hammer Curl":`站姿单臂哑铃锤式弯举`,"Zottman Curl":`佐特曼弯举`,"Kettlebell Curl":`壶铃弯举`,"Kettlebell Goblet Curl":`壶铃高脚杯弯举`,"Backpack Curls":`背包弯举`,"Band Curl":`弹力带弯举`,"Cable Bar Curl":`绳索直杆弯举`,"Cable Bar Reverse Grip Curl":`绳索直杆反握弯举`,"Cable Rope Hammer Curl":`绳索绳柄锤式弯举`,"Bayesian Curl":`贝叶斯弯举（背向绳索弯举）`,"Dumbbell Incline Curl":`上斜哑铃弯举`,"Dumbbell Incline Hammer Curl":`上斜哑铃锤式弯举`,"Spider Curl":`蜘蛛弯举`,"Dumbbell Concentration Curl":`哑铃集中弯举`,"EZ Bar Preacher Curl":`曲杆牧师凳弯举`,"EZ Bar Reverse Preacher Curl":`曲杆反握牧师凳弯举`,"Dumbbell Preacher Curl":`哑铃牧师凳弯举`,"Dumbbell Hammer Preacher Curl":`哑铃锤式牧师凳弯举`,"Machine Preacher Curl":`器械牧师凳弯举`,"Dumbbell Single Arm Incline Bench Preacher Curl":`斜凳单臂哑铃牧师弯举`,"Towel Isometric Curls":`毛巾静力弯举`,"Cable Bar Pushdown":`绳索直杆下压`,"Reverse-Grip Tricep Pushdown":`反握肱三头肌下压`,"Cable Rope Pushdown":`绳索绳柄下压`,"Machine Cable V Bar Push Downs":`绳索 V 型杆下压`,"Cable Single Arm Rope Pushdown":`绳索单臂绳柄下压`,"Cross Body Cable Tricep Extension":`交叉绳索臂屈伸`,"Cable Rope Overhead Tricep Extension":`绳索绳柄过头臂屈伸`,"Cable Overhead Straight Bar Extensions":`绳索直杆过头臂屈伸`,"Cable Overhead Tricep Press":`绳索过头肱三头肌推举`,"Single-Arm Overhead Cable Extension":`单臂绳索过头臂屈伸`,"Single-Arm Tricep Extension":`单臂臂屈伸`,"Dumbbell Seated Overhead Tricep Extension":`坐姿哑铃过头臂屈伸`,"Dumbbell Tricep Kickback":`哑铃俯身臂屈伸`,"Band Tricep Kickbacks":`弹力带俯身臂屈伸`,"Cable Tricep Kickback":`绳索俯身臂屈伸`,"Machine Tricep Extension":`器械臂屈伸（肱三头肌）`,"Barbell Wrist Curl":`杠铃腕弯举`,"Dumbbell Wrist Curl":`哑铃腕弯举`,"Dumbbell Wrist Extension":`哑铃腕伸展`,"Loaded Wrist Flexor Eccentric":`负重屈腕肌离心训练`,"Loaded Wrist Extensor Eccentric":`负重伸腕肌离心训练`,"Cable Wrist Curl":`绳索腕弯举`,"Controlled Forearm Pronation Supination":`前臂旋前旋后控制`,"Wrist Roller":`卷腕器`,"Barbell Bent Over Row":`杠铃俯身划船`,"Barbell Bent Over Row - Overhand":`杠铃俯身划船（正握）`,"Underhand Barbell Row":`反握杠铃划船`,"Yates Row":`耶茨划船`,"Barbell Rear Delt Row":`杠铃后束划船`,"Smith Machine Bent-Over Row":`史密斯机俯身划船`,"Pendlay Row":`潘德雷划船`,"Dumbbell Row Bilateral":`双臂哑铃划船`,"Kettlebell Row":`壶铃划船`,"Backpack Row":`背包划船`,"Band Row":`弹力带划船`,"Kettlebell Gorilla Row":`壶铃大猩猩划船`,"Dumbbell Single Arm Row":`单臂哑铃划船`,"Kettlebell Single Arm Row":`单臂壶铃划船`,"Dumbbell Row Unilateral":`单侧哑铃划船`,"Kettlebell Row (Single)":`壶铃划船（单只）`,"Single-Arm Landmine Row":`单臂地雷管划船`,"Meadows Row":`梅多斯划船`,"Landmine T Bar Rows":`地雷管 T 杠划船`,"Chest-Supported Dumbbell Row":`胸部支撑哑铃划船`,"Dumbbell Incline Row (Elbows In)":`斜凳哑铃划船（夹肘）`,"Chest-Supported T-Bar Row":`胸部支撑 T 杠划船`,"Machine Plate Loaded T Bar Row":`挂片式 T 杠划船`,"Seal Row":`海豹划船`,"Lying Cambered Barbell Row":`弯杠俯卧划船`,"Inverted Row":`反向划船`,"Towel Doorframe Row":`毛巾门框划船`,"Kettlebell Renegade Rows":`壶铃俯撑划船`,"Machine Seated Cable Row":`坐姿绳索划船`,"Wide-Grip Seated Cable Row":`宽握坐姿绳索划船`,"Straight Bar Bench Mid Row":`坐姿直杆中位划船`,"Cable Supinating Row":`绳索旋后划船`,"Cable Seated Single Arm Row":`坐姿单臂绳索划船`,"Cable Single Arm Underhand Grip Row":`单臂反握绳索划船`,"Cable Row Bar Standing Row":`站姿直杆绳索划船`,"Cable Single Arm Neutral Grip Row":`单臂对握绳索划船`,"Cable Single Arm Rear Delt Row":`单臂绳索后束划船`,"Cable Single Arm High Row Bench Supported":`凳支撑单臂绳索高位划船`,"Hammer Strength High Row":`悍马机高位划船`,"Hammer Strength Single Arm High Row":`悍马机单臂高位划船`,"Hammer Strength Iso-Lateral Row":`悍马机双侧独立划船`,"Hammer Strength Single Arm Iso Lateral Row":`悍马机单臂独立划船`,"Machine Neutral Row":`器械对握划船`,"Machine Underhand Row":`器械反握划船`,"Cable Rope Face Pulls":`绳索面拉`,"Cable Bar Face Pull":`绳索直杆面拉`,"Cable Rope Kneeling Face Pull":`跪姿绳索面拉`,"Cable Seated Rope Face Pull":`坐姿绳索面拉`,"Band High Face Pull":`弹力带高位面拉`,"Pull Ups":`引体向上（正握）`,"Wide-Grip Pull-Up":`宽握引体向上`,"Chin Ups":`反握引体向上`,"Neutral-Grip Pull-Up":`对握引体向上`,"Weighted Pull Ups":`负重引体向上`,"Band Assisted Pull-Up":`弹力带辅助引体向上`,"Foot Assisted Pull-Up":`脚辅助引体向上`,"Machine Assisted Pull Up":`器械辅助引体向上`,"L-Sit Pull-Up":`L 型引体向上`,"Dead Hang":`悬垂`,"Scapular Pull-Up":`肩胛引体`,"Towel Hang":`毛巾悬垂`,"Muscle Up":`双力臂`,"Lat Pulldown":`高位下拉`,"Wide-Grip Lat Pulldown":`宽握高位下拉`,"Narrow Pulldown":`窄握下拉`,"Neutral-Grip Lat Pulldown":`对握高位下拉`,"Single-Arm Lat Pulldown":`单臂高位下拉`,"Band Seated Pulldown":`弹力带坐姿下拉`,"Band Kneeling Pulldown":`弹力带跪姿下拉`,"Machine Pulldown":`器械下拉`,"Lever Lateral Wide Pulldown":`器械宽握下拉`,"Machine Lat Pullover":`器械背阔肌上拉`,"Straight-Arm Lat Pulldown":`直臂下拉`,"Cable Rope Pullover":`绳索绳柄直臂下拉`,Crunches:`卷腹`,"Sit-Up":`仰卧起坐`,"Dumbbell Situp":`哑铃仰卧起坐`,"Press Sit-Up":`推举仰卧起坐`,"V-Up":`V 字两头起`,"Hollow Body Hold":`空心支撑`,"Lying Straight Leg Raise":`仰卧直腿抬腿`,"Reverse Crunch":`反向卷腹`,"Bicycle Crunches":`单车卷腹`,"Dead Bug":`死虫式`,"Dead Bug Weighted":`负重死虫式`,"Dumbbell Russian Twist":`哑铃俄罗斯转体`,"Bodyweight Russian Twist":`自重俄罗斯转体`,"Decline Crunch":`下斜卷腹`,"Decline Sit-Up":`下斜仰卧起坐`,"Dumbbell Decline Crunch Behind Head":`头后持哑铃下斜卷腹`,"Bench Dragon Flag":`凳上龙旗`,"Kneeling Cable Crunch":`跪姿绳索卷腹`,"Machine Crunch":`器械卷腹`,"Selectorized Torso Rotation Machine":`插片式器械转体`,"Front Plank on Elbows":`肘撑平板支撑`,"RKC Plank":`RKC 平板支撑`,"Body Saw":`平板前后锯`,"Hand Plank":`直臂平板支撑`,"Mountain Climber":`登山者`,"Bird Dog":`鸟狗式`,"Bear Crawl":`熊爬`,"Elbow Side Plank":`肘撑侧平板`,"Dumbbell Side Plank":`哑铃侧平板`,"Side Plank Lateral Raise":`侧平板侧平举`,"Copenhagen Plank":`哥本哈根侧平板`,"Hanging Knee Raises":`悬垂提膝`,"Hanging Leg Raise":`悬垂举腿`,"Toes-to-Bar":`脚尖触杠`,"Dip Bar Knee Raise":`双杠支撑提膝`,"Weighted Parallel Bar Straight Leg Raise":`负重双杠直腿抬腿`,"L-Sit Hold Parallel Bars":`双杠 L 型支撑`,"Captain's Chair Knee Raise":`罗马椅支撑提膝`,"Cable Wood Chopper":`绳索伐木`,"Standing High-to-Low Cable Chop":`站姿由高到低绳索伐木`,"Cable Standing Low To High Wood Chopper":`站姿由低到高绳索伐木`,"Band Wood Chopper":`弹力带伐木`,"Pallof Press":`帕洛夫推`,"Cable Pallof Press":`绳索帕洛夫推`,"Dumbbell Side Bend":`哑铃侧屈`,"Cable Side Bend":`绳索侧屈`,"Power Clean - no overhead press":`高翻（不推举）`,"Hang Power Clean":`悬垂高翻`,"Hang Clean":`悬垂翻铃`,"Barbell Clean And Press":`杠铃翻铃推举`,"Barbell Clean and Jerk":`杠铃挺举`,"Push Jerk":`借力下蹲挺`,"Split Jerk":`箭步挺`,"Barbell Snatch":`杠铃抓举`,"Barbell Power Snatch":`杠铃高抓`,"Hang Snatch":`悬垂抓举`,"Barbell Muscle Snatch":`杠铃力量抓举（不下蹲）`,"Snatch Pull":`抓举提拉`,"Snatch-Grip High Pull":`抓举握距高拉`,"Single Arm Dumbbell Snatch":`单臂哑铃抓举`,"Dumbbell Single Arm Clean And Press":`单臂哑铃翻铃推举`,"Double Kettlebell Clean and Press":`双壶铃翻铃推举`,Burpee:`波比跳`,"Squat Thrusts":`深蹲后蹬腿`,"Devil Press":`魔鬼推举`,"Man Maker":`哑铃俯撑划船推举组合`,"Dumbbell Turkish Get-Up":`哑铃土耳其起立`,"Kettlebell Turkish Get-Up":`壶铃土耳其起立`,"Dumbbell Windmill":`哑铃风车`,"Kettlebell Windmill":`壶铃风车`,"Wall Ball":`墙球`,"Medicine Ball Throw":`药球抛掷`,"Vertical Jump":`垂直跳`,"Jump Squats":`深蹲跳`,"Pogo Hops":`直腿弹跳`,"Tuck Jump":`团身跳`,"Snap Down Landing":`快速下蹲落地`,"Jumping Jack":`开合跳`,"Jump Rope":`跳绳`,"Box Jump":`跳箱`,"Broad Jump":`立定跳远`,"Single Leg Hop":`单腿跳`,"Timed Side Hop Test":`计时侧跳测试`,"Skater Bound":`滑冰者跳`,"2-to-1 Landing":`双脚起跳单脚落地`,"Suspension Row":`悬挂带划船`,"Suspension Biceps Curl":`悬挂带弯举`,"Suspension Reverse Biceps Curl":`悬挂带反握弯举`,"Suspension Face Pull":`悬挂带面拉`,"Suspension Y Raise":`悬挂带 Y 字举`,"Suspension T Fly":`悬挂带 T 字飞鸟`,"Suspension I Raise":`悬挂带 I 字举`,"Suspension W Fly":`悬挂带 W 字飞鸟`,"Suspension Shoulder Scarecrow":`悬挂带稻草人肩外旋`,"Suspension Single Arm Row":`悬挂带单臂划船`,"Suspension Single Arm Biceps Curl":`悬挂带单臂弯举`,"Suspension Power Pull":`悬挂带爆发拉`,"Suspension Inverted Row":`悬挂带反向划船`,"Suspension Inverted Biceps Curl":`悬挂带仰身弯举`,"Suspension Squat":`悬挂带深蹲`,"Suspension Squat Row":`悬挂带深蹲划船`,"Suspension Assisted Hip Hinge":`悬挂带辅助屈髋`,"Suspension Assisted Jump Squat":`悬挂带辅助深蹲跳`,"Suspension Assisted Lateral Lunge":`悬挂带辅助侧弓步`,"Suspension Assisted Reverse Lunge":`悬挂带辅助后弓步`,"Suspension Assisted Single Leg Squat":`悬挂带辅助单腿深蹲`,"Suspension Assisted Single Leg Hinge":`悬挂带辅助单腿屈髋`,"Suspension Crossing Balance Lunge":`悬挂带交叉平衡弓步`,"Suspension Resisted Rotation":`悬挂带抗阻转体`,"Suspension Chest Press":`悬挂带推胸`,"Suspension Chest Fly":`悬挂带飞鸟`,"Suspension Split Fly":`悬挂带交错飞鸟`,"Suspension Single Leg Chest Press":`悬挂带单腿推胸`,"Suspension Clock Press":`悬挂带时钟推胸`,"Suspension Standing Triceps Extension":`悬挂带站姿臂屈伸`,"Suspension Kneeling Triceps Extension":`悬挂带跪姿臂屈伸`,"Suspension Kneeling Rollout":`悬挂带跪姿前推`,"Suspension Single Arm Chest Press":`悬挂带单臂推胸`,"Suspension Chest Stretch":`悬挂带胸部拉伸`,"Suspension High Plank":`悬挂带直臂平板支撑`,"Suspension Feet Elevated Push-Up":`悬挂带抬脚俯卧撑`,"Suspension Knee Tuck":`悬挂带收膝`,"Suspension Pike":`悬挂带屈体收腹`,"Suspension Atomic Push-Up":`悬挂带收膝俯卧撑`,"Suspension Mountain Climber":`悬挂带登山者`,"Suspension Body Saw":`悬挂带平板前后锯`,"Suspension Inverted Shoulder Press":`悬挂带倒立推肩`,"Suspension Hamstring Curl":`悬挂带腿弯举`,"Suspension Hip Press":`悬挂带臀桥`,"Suspension Hamstring Stretch":`悬挂带腘绳肌拉伸`,"Suspension Lunge":`悬挂带弓步`,"Suspension Sprinter Start":`悬挂带短跑起步`,"Suspension Half Kneeling Hip Flexor Stretch":`悬挂带半跪髋屈肌拉伸`,"Suspension Side Plank":`悬挂带侧平板`,"Suspension Burpee":`悬挂带波比跳`,"90/90 Hip Switches":`90/90 髋部转换`,"Pilates Mermaid":`普拉提美人鱼式`,"Knee Flexion Extension Range of Motion":`膝关节屈伸活动度`,"Supine Overhead Shoulder Flexion Test":`仰卧肩关节过头屈曲测试`,"Abdominals Stretch Variation Four":`腹肌拉伸变式四`,"Thomas Test Hip Extension":`托马斯测试（髋伸展）`,"Thoracic Extension over Foam Roller":`泡沫轴胸椎伸展`,"Open Book Rotation":`开书式胸椎旋转`,"Cat Camel":`猫驼式`,"Quadruped Thoracic Rotation":`四点跪姿胸椎旋转`,"Frog Rock Backs":`蛙式后坐`,"Prone Press Up Spinal Extension":`俯卧撑起脊柱伸展`,"Abdominals Stretch Variation One":`腹肌拉伸变式一`,"Abdominals Stretch Variation Three":`腹肌拉伸变式三`,"Abdominals Stretch Variation Two":`腹肌拉伸变式二`,"Half Kneeling Hip Flexor Rock":`半跪髋屈肌前后移动`,"Banded Ankle Dorsiflexion Mobilization":`弹力带踝背屈松动`,"Knee to Wall Ankle Dorsiflexion Test":`膝触墙踝背屈测试`,"Adductor Groin Stretch":`内收肌（腹股沟）拉伸`,"Leg Swings (Front to Back)":`前后摆腿`,"Single Leg Balance":`单腿平衡`,"Single Leg Balance Reach":`单腿平衡伸展`,"Walking Knee Hugs":`行走抱膝`,"Standing Wall Shoulder Opening Stretch":`站姿扶墙开肩拉伸`,"Spiderman Stretch":`蜘蛛侠拉伸`,"World’s Greatest Stretch":`最伟大拉伸`,"Seated Ankle Circles":`坐姿踝关节绕环`,"Seated Chin Tuck Neck Retraction":`坐姿收下巴`,"Seated Lateral Neck Flexion Hold":`坐姿颈侧屈保持`,"Seated Pelvic Tilt Anterior Posterior":`坐姿骨盆前后倾`,"Seated Shoulder Rolls Scapular Retraction":`坐姿绕肩（肩胛后缩）`,"Seated Thoracic Extension Chest Opener":`坐姿胸椎伸展开胸`,"Seated Wrist Extensor Stretch":`坐姿伸腕肌拉伸`,"Seated Wrist Flexor Stretch":`坐姿屈腕肌拉伸`,"Seated Hip Rotation Range Test":`坐姿髋旋转活动度测试`,"Neck Curl":`颈屈`,"Neck Extension":`颈伸`,"Heel and Toe Walks":`脚跟脚尖行走`,"Treadmill Run":`跑步机跑步`,"Incline Treadmill Walk":`跑步机坡度走`,"Long Run":`长距离跑`,"Tempo Run":`节奏跑`,"Running Intervals":`间歇跑`,"Running Cooldown":`跑后放松`,"Hill Climb Repeats":`重复上坡跑`,"Trail Run":`越野跑`,"High Knees Running":`高抬腿跑`,Bounds:`跨步跳`,Hiking:`徒步`,"Single Leg Bound":`单腿跨跳`,"Lunge Sprint":`弓步冲刺`,"Indoor Cycling (Spin Bike)":`室内单车（动感单车）`,"Steady State Ride":`匀速骑行`,"Cycling Warmup":`骑行热身`,"Cycling Cooldown":`骑行放松`,"Cycling Intervals":`骑行间歇`,"Cycling Sprint":`骑行冲刺`,"Assault Bike":`风阻单车`,Elliptical:`椭圆机`,"Arc Trainer":`弧形训练机`,"Stair Climber":`爬楼机`,VersaClimber:`攀爬机`,"Steady-State Rowing Machine":`划船机匀速划`,"Rowing Intervals":`划船机间歇`,"Rowing Sprint":`划船机冲刺`,"Ski Erg":`滑雪机`,"Battle Ropes":`战绳`,"Sled Push/Pull":`雪橇推拉`,"Sled Pull":`雪橇拉`,"Shadow Boxing":`空击`,"Freestyle Swim":`自由泳`,"Swim Sprint Intervals":`游泳冲刺间歇`,"Swim Pull Drill":`游泳划手练习`,"Swim Kick Drill":`游泳打腿练习`,"Backstroke Swim":`仰泳`,"Breaststroke Swim":`蛙泳`,"Butterfly Swim":`蝶泳`},ax=e=>ix[e]??e,ox=e=>document.getElementById(e),sx=ox(`time`),cx=ox(`search`),lx=ox(`muscle`),ux=ox(`message`),dx=[],fx=[],px,mx=`male`,hx=0,gx=null,_x=!1,vx=new C0(ox(`stage`),{data:`./d`,onFrame(e){sx.value=String(e),sx.style.setProperty(`--at`,`${100*e/Math.max(1,vx.frames-1)}%`),ox(`frame`).textContent=`${e+1} / ${vx.frames}`},onTurn(e,t){let n=ox(`turn`);n.value=String(Math.round(e)),n.setAttribute(`aria-valuetext`,`${Math.round(e)} 度`),ox(`spin`).setAttribute(`aria-pressed`,String(t))},onMuscle:e=>xx(e===hx?0:e)});function yx(e){ux.textContent=e,ux.hidden=!e}function bx(e,t){let n=document.createElement(`button`);return n.textContent=e,n.onclick=t,n}function xx(e){e&&gx&&(gx=null,_x=!1,vx.compare(null)),hx=e,vx.select(e),Cx()}function Sx(e,t){gx=e,_x=!!e&&t,vx.compare(gx,_x),Cx()}function Cx(){[...ox(`muscles`).children].forEach((e,t)=>e.setAttribute(`aria-pressed`,String(hx===t+1))),[...ox(`mistakes`).children].forEach((e,t)=>{e.setAttribute(`aria-pressed`,String(gx?.id===px.mistakes[t].id)),e.classList.toggle(`good`,!_x)});for(let e of document.querySelectorAll(`[data-form]`))e.setAttribute(`aria-pressed`,String(e.dataset.form===`wrong`===_x));for(let e of document.querySelectorAll(`[data-sex]`))e.setAttribute(`aria-pressed`,String(e.dataset.sex===mx));ox(`play`).textContent=vx.playing?`暂停`:`播放`}async function wx(){let[e,t]=(location.hash.slice(1)||Ex()).split(`--`),n=dx.find(t=>t.id===e)??dx[0];mx=t===`female`?`female`:`male`,px=n,hx=0,gx=null,_x=!1,ox(`forms`).hidden=!n.mistakes.length,document.title=`${n.name} · TalktoFit 3D 健身动作`,ox(`name`).textContent=n.name,ox(`english`).textContent=n.english,ox(`muscles`).replaceChildren(...n.muscles.map((e,t)=>bx(e.name,()=>xx(hx===t+1?0:t+1)))),ox(`mistakes`).replaceChildren(...n.mistakes.map(e=>bx(e.label,()=>gx?.id===e.id&&_x?Sx(null,!1):Sx(e,!0)))),sx.max=String(n.frames-1),d5(),Cx(),r5===null&&Tx(`last`,u5(n.id,mx)),yx(``);let r=setTimeout(()=>px===n&&yx(`3D 动作加载中，网络慢时要等一会儿…`),300);try{await vx.load(n.id,mx,n.muscles.map(e=>e.share)),px===n&&(yx(``),i5&&o5())}catch(e){if(px!==n||e instanceof DOMException&&e.name===`AbortError`)return;console.error(e),yx(`这个动作加载失败，请检查网络，再点一次这个动作。`)}finally{clearTimeout(r)}}function Tx(e,t){try{localStorage.setItem(e,t)}catch{}}function Ex(e=`last`){try{return localStorage.getItem(e)??``}catch{return``}}function e5(e){let t=e===`library`,n=document.body.dataset.view;!t&&n===`library`?(t5=vx.playing,vx.pause()):t&&n!==`library`&&t5&&vx.play(),document.body.dataset.view=e,e!==`guide`&&Tx(`tab`,e),e===`diet`&&n5();for(let t of document.querySelectorAll(`[data-to]`))t.setAttribute(`aria-pressed`,String(t.dataset.to===e));px&&Cx()}var t5=!0,n5=function(e){let t=hy(),n=[],r=!1,i=!1,a=!1,o=(...t)=>e.replaceChildren($(`div`,{className:`page diet`},...t));async function s(){let a=m8();if(r=!1,a===`closed`)return o($(`h1`,{},`饮食`),$(`p`,{},`数热量可能会让进食方面的困扰变重，所以这里不显示任何数字。动作库和训练计划可以照常用，练之前也请先问问医生。`),$(`p`,{},`吃饭这件事不用一个人扛。可以和信任的人说说，也可以去医院的精神科、心理科或临床营养科，那里有人能帮你。`),$(`button`,{className:`plain`,onclick:()=>c(null)},`返回设置`)),void 0;if(!a)return c(null);n=[...(await Q.foods.toArray()).map(e=>({name:e.name,per100:e.per100,portions:[],group:`我的食物`,own:e})),...ab.map(e=>({name:e.zh,per100:e.per100,portions:e.portions,group:e.group}))];let s=await Q.eaten.where({date:t}).toArray(),u=a===`track`?null:a,g=u&&t8(await Q.eaten.where(`date`).aboveOrEqual(gy(hy(),-28)).toArray(),i2(await Q.weights.toArray(),r2(_6(`taken`)),hy()),u,hy()),_=u&&Eb(u,g?.use??void 0),C=pb(t,hy(),await Q.sessions.toArray(),await Q.programs.toArray(),_6(`next`)),w=_&&hb(_,C),T=e.scrollTop;r=!0,i=!1,o($(`h1`,{},`饮食`),l(),d(s,w,C),$(`div`,{className:`tools`},$(`button`,{id:`photo`,className:`main`,onclick:()=>b()},`拍照估算`)),$(`div`,{className:`tools`},$(`button`,{id:`find`,onclick:()=>v()},`搜食物`),$(`button`,{id:`label`,onclick:()=>y()},`按包装输入`)),w&&f(s,w,C),...Object.keys(a8).map(e=>h(e,s.filter(t=>t.meal===e))),_&&g&&m(_,g),await x(u,g?.use??null),p(u),u&&_&&S(u,_,g?.use!=null),$(`button`,{onclick:()=>c(a===`track`?null:a)},a===`track`?`计算每日建议`:`修改身体数据和目标`),$(`button`,{className:`plain`,onclick:()=>c3()},`AI 设置`),$(`p`,{className:`quiet`},`数字都是估算，用来了解大概就好，不用追求一克不差。如果记录饮食让你焦虑，或总想少吃、吃完想补偿，请停下来，和信任的人或医生聊聊。`)),e.scrollTop=T}function c(t){let n=t?{...t}:{activity:1.55,goal:`gain`,adjust:0},r=$(`p`,{className:`hint`,hidden:!0,role:`alert`}),i=e=>{r.textContent=e,r.hidden=!1},a=!1,c=!1,l=(e,t)=>{let n=$(`input`,{type:`checkbox`});return n.onchange=()=>t(n.checked),$(`label`,{className:`check`},n,$(`span`,{},e))},u=async()=>{if(c)v6(`diet`,JSON.stringify(`closed`));else if(a)v6(`diet`,JSON.stringify(`track`)),g6(`这种情况需要医生或营养师来定目标，这里只帮你记录。`);else{if(!n.sex)return i(`请选择性别。公式里男女的基础消耗不同。`);if(!(n.age>=18&&n.age<=65))return i(`这个计算只适合 18–65 岁。未成年人还在长身体，65 岁以上的需要也不同，请问医生或营养师。`);if(!(n.height>=120&&n.height<=230))return i(`请检查身高，单位是厘米。`);if(!(n.weight>=30&&n.weight<=250))return i(`请检查体重，单位是公斤。`);t&&(t.goal!==n.goal||t.activity!==n.activity)&&(n.adjust=0),v6(`diet`,JSON.stringify(n)),await Q.weights.put({date:hy(),kg:n.weight})}await s(),e.scrollTop=0};o($(`h1`,{},`每天该吃多少`),$(`p`,{className:`quiet`},`填好身体数据，算出每天的热量、蛋白质、碳水和脂肪。数据只存在这台手机里。`),p8(`性别`,[[`male`,`男`],[`female`,`女`]],()=>n.sex,e=>n.sex=e,`sexed`),$(`div`,{className:`fields`},f8(`年龄`,n.age?String(n.age):``,e=>n.age=e,`岁`),f8(`身高`,n.height?String(n.height):``,e=>n.height=e,`厘米`),f8(`体重`,n.weight?String(n.weight):``,e=>n.weight=e,`公斤`)),p8(`平时活动量`,s8,()=>n.activity,e=>n.activity=e,`activity`),p8(`目标`,Object.entries(o8),()=>n.goal,e=>n.goal=e,`aim`),$(`fieldset`,{className:`checks`},$(`legend`,{},`有下面的情况请勾选`),l(`怀孕、哺乳，或有糖尿病、肾病等需要特殊饮食的疾病`,e=>a=e),l(`有或曾经有进食障碍，比如过度节食、暴食、催吐`,e=>c=e)),r,$(`button`,{id:`calc`,className:`main`,onclick:()=>void u()},`计算`),m8()!==null&&$(`button`,{className:`plain`,onclick:()=>void s()},`取消`)),e.scrollTop=0}function l(){let e=e=>{let n=new Date(`${t}T12:00:00`);n.setDate(n.getDate()+e),hy(n)<=hy()&&(t=hy(n)),s()},n=t===hy()?`今天`:new Date(`${t}T12:00:00`).toLocaleDateString(`zh-CN`,{month:`long`,day:`numeric`,weekday:`short`});return $(`div`,{className:`days`},$(`button`,{ariaLabel:`前一天`,onclick:()=>e(-1)},`‹`),$(`b`,{},n),$(`button`,{ariaLabel:`后一天`,disabled:t===hy(),onclick:()=>e(1)},`›`))}let u=(e,t)=>Math.round(e.reduce((e,n)=>e+n[t],0));function d(e,t,n){let r=u(e,`kcal`),i=(t,n,r)=>{let i=u(e,n),a=$(`div`,{className:`bar`},$(`i`,{}));return a.style.setProperty(`--part`,`${r?Math.min(100,100*i/r):0}%`),$(`div`,{className:`part`},$(`span`,{},t),$(`b`,{},r?`${i} / ${r} 克`:`${i} 克`),r?a:null)},a=t?t.kcal-r:0;return $(`section`,{className:`next`,id:`summary`},$(`p`,{},t?`${n?(n.kind===`rest`?`休息日`:`训练日`)+` · `:``}已吃 / 建议`:`已吃`),$(`h2`,{},t?`${r} / ${t.kcal} 千卡`:`${r} 千卡`),t&&$(`p`,{},a>=0?`还可以吃 ${a} 千卡`:`比建议多 ${-a} 千卡。偶尔一天没关系，看一周的平均就好。`),i(`蛋白质`,`protein`,t?.protein),i(`碳水`,`carbs`,t?.carbs),i(`脂肪`,`fat`,t?.fat),...(t?.notes??[]).map(e=>$(`p`,{className:`told`},e)))}function f(e,n,r){let i=t===hy(),a={protein:n.protein-u(e,`protein`),carbs:n.carbs-u(e,`carbs`)},o=r?.sets??0,s=r?r.kind===`rest`?[`休息日：蛋白质照样吃够`,`肌肉在休息时继续修复，蛋白质和训练日一样多。${n.shift<0?`没有训练消耗，碳水比平均少 ${-n.shift} 克，留给训练日。`:``}`]:[o>=18?`今天练得多：重点补碳水，蛋白质吃够`:o>=10?`训练日：碳水多一点，蛋白质吃够`:`今天练得少：和平时差不多就行`,`${r.name}，${o} 组。${n.shift>0?`训练主要消耗碳水，所以比平均多 ${n.shift} 克。`:``}练前 1–3 小时吃一顿有主食的饭，练完的下一餐有主食也有肉、蛋、奶或豆腐就行。`]:[`每天的重点`,`蛋白质吃够，主食别省。做好训练计划后，这里会跟着当天的训练变。`],c=(e,t,n)=>[$(`h3`,{},a[t]>n?`${e}还差 ${a[t]} 克`:`${e}够了 ✓`),a[t]>n&&$(`div`,{className:`rich`},...yb(t).map(e=>{let n=xb(e,t);return $(`button`,{data:{rich:t},onclick:()=>_({name:e.zh,per100:e.per100,portions:e.portions,group:e.group})},$(`b`,{},bb(e.zh)),$(`span`,{},`${n.label} ≈ ${n.holds} 克`))}))],l=!r||r.kind===`rest`||o<10?[...c(`蛋白质`,`protein`,6),...c(`碳水`,`carbs`,12)]:[...c(`碳水`,`carbs`,12),...c(`蛋白质`,`protein`,6)],d=i?Sb(a.protein,a.carbs,Math.floor(Date.parse(t)/864e5)):[];return $(`section`,{className:`card`,id:`advice`},$(`h2`,{},s[0]),$(`p`,{},s[1]),d.length>0&&$(`p`,{className:`told`},`一种搭配（分到剩下的几餐）：${d.map(({food:e,times:t})=>`${bb(e.zh)} ${c8(e.portions[0][0].replace(`中等`,``),t)}`).join(` + `)}。不爱吃或过敏的，换成上面别的。`),...l,$(`p`,{className:`quiet`},`脂肪一般不用特意补，炒菜油、鸡蛋、花生里就有。每天再吃 300 克以上蔬菜、200–350 克水果；出汗多就多喝水。`))}function p(e){let t=r2(_6(`taken`)),n=Object.keys(n2).filter(e=>t[e]),r={good:`证据较充分`,some:`部分情况有用`,weak:`证据不足`,bad:`不建议`},i=e=>{v6(`taken`,JSON.stringify(e)),dispatchEvent(new Event(`taken`)),s()};return $(`details`,{className:`card`,id:`supplements`,open:a,ontoggle:e=>a=e.target.open},$(`summary`,{},$(`b`,{},n.length?`补剂：${n.map(e=>n2[e].label).join(`、`)}`:`补剂`)),$(`p`,{},`在吃什么就点什么。补剂不是必需的，睡觉、吃饭和训练更重要。`),$(`div`,{className:`chips`},...Object.keys(n2).map(e=>$(`button`,{ariaPressed:String(!!t[e]),data:{taken:e},onclick:()=>{let n={...t};n[e]?delete n[e]:n[e]=hy(),i(n)}},n2[e].label))),...n.map(n=>{let a=n2[n],o=$(`input`,{type:`date`,value:t[n],max:hy(),ariaLabel:`从哪天开始吃${a.label}`});return o.onchange=()=>/^\d{4}-\d\d-\d\d$/.test(o.value)&&o.value<=hy()&&i({...t,[n]:o.value}),$(`section`,{className:`rule`},$(`h3`,{},`${a.label} · ${r[a.sure]}`),$(`p`,{},a.use),$(`p`,{},`恢复：${a.recovery}`),a.dose?e?$(`p`,{},`用量：${a.dose(e.weight)}。`):$(`p`,{},`你的情况比较特殊，吃之前请先问医生。`):null,$(`label`,{className:`field`},$(`span`,{},`从哪天开始吃`),o))}),!!t.creatine&&$(`p`,{className:`quiet`},`刚吃肌酸时体重会因为水分上升，所以开始吃的头 10 天体重不用来计算代谢。`),n.length>0&&$(`p`,{className:`quiet`},`你吃了以后恢复有没有变化，会用训练记录前后对比，显示在“训练 → 恢复情况”。`),$(`p`,{className:`quiet`},`选有第三方检测的产品，保健品可能混入没写明的成分。有肾病、高血压、心脏问题、怀孕或在吃药，先问医生。要参加有药检的比赛，更要小心。`))}function m(e,t){let n=[t.days<10&&`完整记录饮食 ${10-t.days} 天`,t.weights<6&&`称体重 ${6-t.weights} 次`,t.span<14&&`前后至少隔 ${14-t.span} 天`].filter(Boolean);return $(`details`,{className:`card`,id:`metabolism`},$(`summary`,{},$(`b`,{},`你的代谢：每天约消耗 ${e.use} 千卡`)),$(`p`,{},`躺着不动约 ${e.rest} 千卡；按公式加上活动，约 ${t.formula} 千卡。`),t.use===null?t.odd?$(`p`,{className:`hint`},`按你的记录倒推是 ${t.raw} 千卡，和公式差太多，${t.raw<t.formula?`很可能漏记了一些食物`:`体重或饮食记录可能有误`}，所以先用公式。`):$(`p`,{},`公式只是平均值。再${n.join(`、`)}，就能算出你自己的实际消耗。`):$(`p`,{},`按你最近 ${t.span} 天吃的和体重变化倒推，实际约 ${t.raw} 千卡。记录越久越可信，现在按 ${Math.round(t.trust*100)}% 采用你的数据，其余用公式。`),$(`p`,{className:`quiet`},`算法：实际消耗 = 平均每天吃的 − 体重变化折合的热量。吃得很少的那几天会当作没记全，不计入。`))}function h(e,t){return t.length?$(`section`,{className:`card`},$(`div`,{className:`row`},$(`h2`,{},a8[e]),$(`span`,{className:`quiet`},`${u(t,`kcal`)} 千卡`)),...t.map(e=>$(`button`,{className:`item`,data:{eaten:String(e.id)},onclick:()=>function(e){_({name:e.name,per100:g(e),portions:[],group:``},e)}(e)},$(`span`,{},e.name,$(`small`,{},` ${e.grams} 克${e.guess?` · 照片估算`:``}`)),$(`span`,{},`${e.kcal} 千卡`,$(`small`,{},`蛋白 ${e.protein} 克`))))):null}let g=e=>[e.kcal,e.protein,e.carbs,e.fat].map(t=>t/e.grams*100);function _(e,n){let r=n?.grams??e.portions[0]?.[1]??100,i=n?.meal??u8(),a=$(`p`,{className:`big`}),o=()=>{let t=r>0&&r<=5e3,n=d8(e.per100,t?r:0);a.textContent=`${n.kcal} 千卡 · 蛋白 ${n.protein} · 碳水 ${n.carbs} · 脂肪 ${n.fat} 克`,u.disabled=!t},c=f8(`吃了多少`,String(r),e=>(r=e,o()),`克`),l=$(`dialog`,{}),u=$(`button`,{className:`main`,id:`add`},n?`保存`:`添加`);u.onclick=async()=>{let a={...n??{date:t},meal:i,name:e.name,grams:r,...d8(e.per100,r)};await Q.eaten.put(a),l.close(),await s()},l.append($(`h2`,{},e.name),...e.portions.length?[$(`div`,{className:`chips`},...e.portions.map(([e,t])=>$(`button`,{onclick:()=>{r=t,c.querySelector(`input`).value=String(t),o()}},`${e}（约 ${t} 克）`)))]:[],c,a,p8(`哪一餐`,Object.entries(a8),()=>i,e=>i=e,`meal`),u),n&&l.append($(`button`,{className:`plain`,id:`remove`,onclick:async()=>{await Q.eaten.delete(n.id),l.close(),await s()}},`删除这一条`)),e.own&&l.append($(`button`,{className:`plain`,onclick:async()=>{await Q.foods.delete(e.own.id),l.close(),await s()}},`从“我的食物”里删除`)),l.append($(`button`,{className:`plain`,onclick:()=>l.close()},`取消`)),o(),b6(l)}function v(){let e=$(`dialog`,{className:`tall`}),t=$(`input`,{type:`search`,placeholder:`比如：鸡胸肉、米饭`,ariaLabel:`搜食物`,autocomplete:`off`}),r=$(`div`,{className:`results`}),i=()=>{let i=t.value.trim().toLowerCase().split(/\s+/),a=n.filter(e=>i.every(t=>e.name.toLowerCase().includes(t)||e.group.includes(t)));r.replaceChildren(...a.map(t=>$(`button`,{className:`item`,onclick:()=>{e.close(),_(t)}},$(`span`,{},t.name,$(`small`,{},` ${t.group}`)),$(`span`,{},`${Math.round(t.per100[0])} 千卡`,$(`small`,{},`每 100 克`))))),a.length||r.append($(`p`,{},`没有找到。做好的中餐可以分开记食材和炒菜油，或者用“拍照估算”；包装食品用“按包装输入”。`))};t.oninput=i,i(),e.append($(`h2`,{},`搜食物`),t,$(`p`,{className:`quiet`},`炒菜别忘了加油：1 汤匙约 124 千卡。`),r,$(`button`,{className:`plain`,onclick:()=>e.close()},`取消`)),b6(e)}function y(){let e=$(`dialog`,{}),t={energy:NaN,protein:NaN,fat:NaN,carbs:NaN},n=`kj`,r=$(`input`,{type:`text`,ariaLabel:`名称`,placeholder:`名称`,autocomplete:`off`,maxLength:40}),i=$(`p`,{className:`hint`,hidden:!0,role:`alert`}),a=async()=>{let a=n===`kj`?t.energy/4.184:t.energy;if(!(r.value.trim()&&a>=0&&a<=905&&[t.protein,t.fat,t.carbs].every(e=>e>=0&&e<=100)&&t.protein+t.fat+t.carbs<=101)){i.textContent=`请对照包装检查：名称要填；四个数都按每 100 克（或 100 毫升）填；注意单位是千焦还是千卡。`,i.hidden=!1;return}let o={name:r.value.trim(),per100:[l8(a),t.protein,t.carbs,t.fat]};o.id=await Q.foods.add(o),e.close(),await s(),_({name:o.name,per100:o.per100,portions:[],group:`我的食物`,own:o})};e.append($(`h2`,{},`按包装输入`),$(`p`,{className:`quiet`},`照着营养成分表“每 100 克”那一列填。会存进“我的食物”，下次直接搜。`),r,p8(`能量的单位`,[[`kj`,`千焦 kJ`],[`kcal`,`千卡 kcal`]],()=>n,e=>n=e,`unit`),f8(`能量`,``,e=>t.energy=e),f8(`蛋白质`,``,e=>t.protein=e,`克`),f8(`脂肪`,``,e=>t.fat=e,`克`),f8(`碳水化合物`,``,e=>t.carbs=e,`克`),i,$(`button`,{className:`main`,id:`keep`,onclick:()=>void a()},`下一步`),$(`button`,{className:`plain`,onclick:()=>e.close()},`取消`)),b6(e)}function b(){let e=$(`dialog`,{className:`tall`}),n=$(`input`,{type:`file`,accept:`image/*`,hidden:!0,ariaLabel:`选择食物照片`}),r=$(`div`,{className:`steps`}),i=new AbortController;e.append($(`h2`,{},`拍照估算`),n,r,$(`button`,{className:`plain`,onclick:()=>e.close()},`取消`)),e.addEventListener(`close`,()=>i.abort());let a=()=>{let t=h8();r.replaceChildren($(`p`,{},`从斜上方拍，把整份食物拍全。旁边放筷子或手，分量会估得准一些。`),$(`button`,{className:`main`,onclick:()=>n.click()},`拍照或选照片`),$(`p`,{className:`quiet`},t?`照片会发给你设置的 AI 服务商，不会存在别处。`:`还没有设置自动识别。也能用：把照片发给你常用的 AI App，再把回复贴回来。`),t?``:$(`button`,{onclick:()=>{e.close(),c3()}},`设置自动识别`))};n.onchange=async()=>{let t=n.files?.[0],i;if(n.value=``,!t)return;try{i=await ub(t)}catch{r.replaceChildren($(`p`,{className:`hint`},`这张照片打不开，换一张试试。`),$(`button`,{onclick:()=>n.click()},`重新选`));return}let a=URL.createObjectURL(i);e.addEventListener(`close`,()=>URL.revokeObjectURL(a));let s=$(`img`,{src:a,alt:`你选的食物照片`}),l=h8();l?o(i,s,l):c(i,s)};let o=(e,t,n)=>{let a=$(`input`,{type:`text`,placeholder:`补充说明（可选），比如：少油，米饭吃了一半`,ariaLabel:`补充说明`,maxLength:200}),o=$(`p`,{role:`status`}),s=$(`button`,{className:`main`,id:`recognise`},`开始识别`);s.onclick=async()=>{s.disabled=!0,o.className=``,o.textContent=`正在识别，通常要几秒到十几秒…`;try{l(await fb(e,a.value.trim(),n,i.signal),t)}catch(e){if(i.signal.aborted)return;s.disabled=!1,o.className=`hint`,o.textContent=e instanceof TypeError?`连不上 AI 服务。请检查网络，或到“AI 设置”检查地址。`:e.message}},r.replaceChildren(t,a,s,o)},c=(e,t)=>{let n=new File([e],`食物.jpg`,{type:`image/jpeg`}),i=$(`textarea`,{rows:4,placeholder:`把 AI 的回复粘贴到这里`,ariaLabel:`AI 的回复`}),a=$(`p`,{role:`alert`}),o=$(`button`,{},`复制提问的话`);o.onclick=async()=>{try{await navigator.clipboard.writeText(ob),o.textContent=`已复制 ✓`}catch{i.value=ob,i.select(),a.textContent=`没能自动复制。请手动复制下面框里的话，发给 AI。`}};let s=()=>{try{l(cb(i.value),t)}catch{a.className=`hint`,a.textContent=`没有读懂。请把 AI 回复里从 { 到 } 的整段都复制过来。`}},c=navigator.canShare?.({files:[n]})?$(`button`,{onclick:()=>void navigator.share({files:[n]}).catch(()=>void 0)},`把照片分享给 AI App`):null;r.replaceChildren(t,$(`ol`,{},$(`li`,{},`点“复制提问的话”。`),$(`li`,{},`打开你常用的 AI App，比如豆包、通义千问或 Kimi，发送这张照片，再粘贴刚才的话。`),$(`li`,{},`复制它的回复，贴到下面。`)),o,...c?[c]:[],i,a,$(`button`,{className:`main`,id:`read`,onclick:s},`读取结果`))},l=(i,a)=>{if(!i.length)return void r.replaceChildren(a,$(`p`,{className:`hint`},`没有认出食物。换个角度重拍，或者用“搜食物”记录。`),$(`button`,{onclick:()=>n.click()},`重新拍`));let o=u8(),c=i.map(e=>({...e,per:[e.kcal,e.protein,e.carbs,e.fat].map(t=>t/e.grams*100)})),l=$(`p`,{className:`big`}),u=$(`div`,{className:`steps`}),d=$(`button`,{className:`main`,id:`save`},`记下来`),f=()=>{let e=c.length>0&&c.every(e=>e.grams>0&&e.grams<=5e3&&e.name.trim());l.textContent=`一共约 ${e?c.reduce((e,t)=>e+d8(t.per,t.grams).kcal,0):`—`} 千卡`,d.disabled=!e},p=()=>{u.replaceChildren(...c.map(e=>{let t=$(`small`,{}),n=()=>{let n=d8(e.per,e.grams>0?e.grams:0);t.textContent=`${n.kcal} 千卡 · 蛋白 ${n.protein} · 碳水 ${n.carbs} · 脂肪 ${n.fat} 克`,f()},r=$(`input`,{type:`text`,value:e.name,ariaLabel:`食物名称`,maxLength:40});r.oninput=()=>(e.name=r.value,f());let i=$(`input`,{type:`text`,inputMode:`decimal`,value:String(e.grams),ariaLabel:`${e.name}的克数`});return i.oninput=()=>(e.grams=parseFloat(i.value.replace(/[,，。]/g,`.`)),n()),n(),$(`div`,{className:`guess`},r,$(`label`,{},i,`克`),$(`button`,{ariaLabel:`去掉${e.name}`,onclick:()=>(c=c.filter(t=>t!==e),p())},`×`),t,lb(e)?null:$(`small`,{className:`odd`},`热量和三种营养对不上，请留意`))})),f()};d.onclick=async()=>{await Q.eaten.bulkAdd(c.map(e=>({date:t,meal:o,name:e.name.trim(),grams:e.grams,...d8(e.per,e.grams),guess:!0}))),e.close(),await s()},p(),r.replaceChildren(a,$(`p`,{className:`hint`},`请先改克数，再保存。AI 认食物比较准，估分量不太准：研究里平均差三成左右，大份更容易估少，油也容易漏。`),u,l,p8(`哪一餐`,Object.entries(a8),()=>o,e=>o=e,`meal`),d)};a(),b6(e)}async function x(e,t){let n=await Q.weights.orderBy(`date`).toArray(),r=NaN,i=async()=>{if(!(r>=30&&r<=250))return g6(`请检查体重，单位是公斤。`);await Q.weights.put({date:hy(),kg:r}),e&&v6(`diet`,JSON.stringify({...e,weight:r})),await s()},a=r8(i2(n,r2(_6(`taken`)),hy()),hy()),o=a!==null&&e&&t===null?i8(Eb(e).goal,a,n.at(-1).kg):null,c=async()=>{let t=Math.max(-300,Math.min(400,e.adjust+o.step));v6(`diet`,JSON.stringify({...e,adjust:t})),g6(`已调整每日建议。过一两周再看。`),await s()};return $(`details`,{className:`card`},$(`summary`,{},$(`b`,{},`体重和微调`)),$(`p`,{},n.length?`最近：${n.slice(-5).map(e=>`${Number(e.date.slice(5,7))}/${Number(e.date.slice(8))} ${e.kg} 公斤`).join(`，`)}`:`还没有记录。`),$(`div`,{className:`tools`},f8(`今天的体重`,``,e=>r=e,`公斤`),$(`button`,{onclick:()=>void i()},`记录`)),a===null?$(`p`,{className:`quiet`},`公式只是起点，体重变化才最准。早上空腹称，每周称 3 次以上，连续两周后会告诉你要不要调整。`):$(`p`,{},`这 7 天比前 7 天${a>=0?`重`:`轻`}了 ${Math.abs(a).toFixed(1)} 公斤。${t===null?o?.text??``:`每日建议已经按你的实际消耗自动调整。`}`),o&&o.step!==0&&$(`button`,{onclick:()=>void c()},`每天${o.step>0?`加`:`减`} ${Math.abs(o.step)} 千卡`))}function S(e,t,n){return $(`details`,{className:`card`},$(`summary`,{},$(`b`,{},`这些数字怎么来的`)),$(`ul`,{},$(`li`,{},`躺着不动约消耗 ${t.rest} 千卡，一天总共约 ${t.use} 千卡。`),$(`li`,{},t.goal===`cut`?`减脂：每天最多少吃 500 千卡，也不超过总消耗的五分之一；每周大约减体重的 0.7% 以内。`:t.goal===`gain`?`增肌：只多吃约 5%。多吃太多，多出来的主要变成脂肪。`:`保持：吃的和消耗的差不多。`),$(`li`,{},`蛋白质每天 ${t.proteinRange[0]}–${t.proteinRange[1]} 克都可以，分到三四餐里吃。`),$(`li`,{},`脂肪约占热量的 25%，剩下的给碳水。碳水和脂肪可以按口味互换，总热量差不多就行。`)),!n&&e.adjust!==0&&$(`p`,{},`已按体重变化${e.adjust>0?`加`:`减`}了 ${Math.abs(e.adjust)} 千卡。`),$(`p`,{className:`quiet`},`论文出处在“说明 → 饮食建议的依据”。`))}let C=()=>void s().catch(()=>o($(`h1`,{},`饮食`),$(`p`,{},`这个浏览器不能保存数据。请关闭无痕模式，或换用 Safari（苹果）、Chrome（安卓）。`)));return addEventListener(`restored`,C),addEventListener(`trained`,()=>{i=!0,r&&e.offsetParent&&C()}),C(),()=>{e.dataset.today===hy()?r&&i&&C():(e.dataset.today=hy(),t=hy(),C())}}(ox(`diet`)),r5=null,i5;function a5(e,t){r5??=u5(px.id,mx),ox(`back`).hidden=!1;let n=px.id===e;i5=t,n?o5():l5(e),e5(`library`)}function o5(){let e=px?.mistakes.find(e=>e.id===i5);i5=void 0,e&&Sx(e,!0)}function s5(){if(r5===null)return;let e=r5;r5=null,ox(`back`).hidden=!0,location.hash=e}function c5(e){ox(`library`).classList.toggle(`open`,e),ox(`browse`).setAttribute(`aria-expanded`,String(e)),e&&d5()}function l5(e){location.hash=u5(e,mx)}function u5(e,t){return t===`female`?`${e}--female`:e}function d5(){ox(`list`).querySelector(`[aria-current]`)?.removeAttribute(`aria-current`);let e=ox(`list`).querySelector(`[data-id="${px?.id}"]`);e?.setAttribute(`aria-current`,`true`),e?.scrollIntoView({block:`nearest`})}function f5(){let e=cx.value.toLowerCase().split(/\s+/);fx=dx.filter(t=>e.every(e=>`${t.name} ${t.english}`.toLowerCase().includes(e))&&(!lx.value||t.muscles.some(e=>e.name===lx.value))),ox(`count`).textContent=`${fx.length} 个动作`,ox(`list`).replaceChildren(...fx.map(e=>{let t=document.createElement(`li`),n=document.createElement(`a`);return n.href=`#${u5(e.id,mx)}`,n.dataset.id=e.id,n.textContent=e.name,n.title=e.english,n.onclick=t=>{t.metaKey||t.ctrlKey||(t.preventDefault(),l5(e.id),c5(!1))},t.append(n),t})),d5()}function p5(e){if(!fx.length)return;let t=fx.findIndex(e=>e.id===px?.id);l5(fx[t<0?0:(t+e+fx.length)%fx.length].id)}function m5(){vx.playing?vx.pause():vx.play(),Cx()}ox(`previous`).onclick=()=>p5(-1),ox(`next`).onclick=()=>p5(1),ox(`play`).onclick=m5,ox(`browse`).onclick=()=>c5(!0),ox(`close`).onclick=()=>c5(!1),sx.oninput=()=>{vx.pause(),vx.seek(Number(sx.value)),Cx()},ox(`turn`).oninput=()=>vx.turn(Number(ox(`turn`).value)),ox(`spin`).onclick=()=>{let e=ox(`spin`).getAttribute(`aria-pressed`)!==`true`;e&&gx&&Sx(null,!1),e&&!vx.playing&&m5(),vx.spin(e)},ox(`speed`).onchange=e=>vx.speed=Number(e.target.value),cx.oninput=lx.onchange=f5;for(let e of document.querySelectorAll(`[data-sex]`))e.onclick=()=>location.hash=u5(px.id,e.dataset.sex);for(let e of document.querySelectorAll(`[data-form]`))e.onclick=()=>e.dataset.form===`wrong`?Sx(gx??px.mistakes[0],!0):Sx(_x?gx:null,!1);for(let e of document.querySelectorAll(`[data-to]`))e.onclick=()=>{let t=e.dataset.to,n=t===`library`&&document.body.dataset.view===`library`;(t!==`library`||n)&&s5(),e5(t),c5(n&&!ox(`library`).classList.contains(`open`))};i6(`more`).onclick=()=>{if(x6<Date.now())return nb(30);x6+=3e4,S6+=30,rb()},i6(`skip`).onclick=()=>nb(0),document.addEventListener(`visibilitychange`,()=>{!document.hidden&&E6&&ib(!0)}),ox(`back`).onclick=()=>{c5(!1),s5(),e5(`plan`)},function(e,t){let n=y8()?$(`p`,{className:`hint good`},`✓ 你已经是从主屏幕打开的，这一步不用做了。`):$(`section`,{className:`card`},$(`h2`,{},`先添加到主屏幕`),$(`p`,{},`这样像 App 一样打开，训练记录也更不容易丢。`),...b8()?[g8(...m6?nx:rx)]:[$(`h3`,{},`苹果手机`),g8(...nx),$(`h3`,{},`安卓手机`),g8(...rx)],$(`p`,{className:`quiet`},`请先添加到主屏幕，再做计划。浏览器和图标里的数据可能是分开的。`));e.replaceChildren($(`div`,{className:`page guide`},$(`h1`,{},`使用说明`),$(`p`,{},`这里有 680 个 3D 健身动作，还能帮你排计划、记训练、记饮食。几个功能可以分开用。`),x8()&&$(`p`,{className:`hint`},`你现在是在聊天软件里打开的。请点右上角的 ⋯，选“在浏览器中打开”，否则可能装不了，记录也容易丢。`),n,$(`button`,{id:`begin`,className:`main`,onclick:()=>t(`plan`)},`制定训练计划`),$(`button`,{onclick:()=>t(`library`)},`先逛 3D 动作库`),v8(`怎么看 3D 动作`,_8(`点“动作库”打开列表，可以搜中文或英文，也可以按肌肉筛选。`,`拖动模型下面的旋转条，从正面、侧面、背面看。在模型上双指捏合可以放大缩小。`,`点肌肉名称，只看这块肌肉。`,`点“错误动作”，看常见的错误，再切回“正确动作”对比。`,`底部可以暂停、放慢，或一帧一帧地拖着看。`)),v8(`怎么用训练计划`,g8(`选目标（练身材力量，或练跳高、速度，或为羽毛球、排球、滑雪、射箭等运动健身）、天数、怎么分部位、器械、经验、每次多久和睡眠，点“生成计划”。不知道怎么分，就用“按研究推荐”。`,`看“建议的一周”，知道哪天练、哪天休息。没恢复好的话，会建议你晚一天再练。`,`练的时候点“开始训练”，先回答睡眠、酸痛和精神三个问题。状态差会自动少排几组。做完一组，填重量和次数，再点 ✓，休息计时会自动开始。`,`不会做就点“看 3D 动作”，看完点红色的“返回训练”。没有器械就点“换动作”。`,`全部练完，点最下面的“完成训练”。`),$(`p`,{},`只有点了 ✓ 的组才会记进训练历史。下次会根据这次的成绩，建议加重量还是加次数。`),$(`p`,{},`在“每块肌肉每周练几组”里，可以看到哪块肌肉练得偏少。`),$(`p`,{className:`quiet`},`锁屏后，休息结束的提示音可能不响。`)),v8(`训练计划的依据`,$(`p`,{},`计划的规则对照了 2026 年的训练指南和近几年的综合研究。研究说的是多数人的平均结果，不保证对每个人都最好。`),$(`p`,{},`不管选哪种分法，都会用同样的五条标准检查：每周练几次、每周几组、一次几组、两次之间休息多久、核心够不够。`),$(`h3`,{},`每种分法的依据`),S8(`每次全身（每周 2–3 天最合适）`,`每块肌肉一周能练 2–3 次，隔天练又正好休息够，所以天数少时优先用它。每周练 4 天以上还选全身，有的肌肉就要连着两天练，检查里会提醒。`,C8,w8),S8(`上下肢分开（每周 4 天最合适）`,`每块肌肉每周 2 次，中间隔 2–3 天。综合 14 项研究，总组数一样时，分开练和全身练的增肌、力量效果没有明显差别，所以哪种方便用哪种。`,T8,C8),S8(`推 / 拉 / 腿（每周 6 天最合适）`,`没有找到专门比较推拉腿的高质量试验。它的依据来自上面几条通用规律：6 天时每块肌肉练 2 次，中间隔 3 天。只练 3–5 天时，有的肌肉一周只轮到 1 次，所以会在另一天补 1 个动作。`,w8,T8),S8(`分部位练、自己选部位`,`一次集中练一个部位，容易把很多组堆在一天。研究里，一块肌肉一次超过约 11 组后，再加就看不出明显好处了。所以每次最多排 11 组，再到另一天补 1 个动作，凑成每周 2 次。`,E8,T8),$(`h3`,{},`休息和恢复`),S8(`同一块肌肉，一般隔 48 小时再练`,`卧推和深蹲的研究发现，留有余力时恢复较快；每组都做到力竭，要多花 24–48 小时。所以这里 3 组以内隔 1 天，普通训练隔 2 天，超过 11 组隔 3 天。`,ex,[`恢复时间的研究 2015`,`https://digitalcommons.wku.edu/cgi/viewcontent.cgi?article=1653&context=ijes`]),S8(`连着练两天也不是大问题`,`一项 12 周的试验让 30 名年轻男性每周练 3 次全身，连续三天练和隔天练的进步差不多。所以休息日是为了练得更好、更舒服，错过一天不用紧张。`,tx),S8(`按每个人的情况调整`,`每次训练前会问睡眠、酸痛和精神。综合 56 项运动员研究，自己的感受比常用的仪器指标更能反映训练的疲劳。`,[`Saw 等 2016（英国运动医学杂志）`,`https://doi.org/10.1136/bjsports-2015-094758`],[`个体化力量训练的综述`,`https://pmc.ncbi.nlm.nih.gov/articles/PMC7706636`]),S8(`睡不够，就少练一点`,`连续几晚睡得少，会让深蹲、卧推这类多关节动作的力量下降。所以经常睡不到 6 小时的人，组数增加得更慢，每块肌肉也多休息一天。`,[`睡眠与力量训练的综述 2018`,`https://pubmed.ncbi.nlm.nih.gov/29422383/`]),S8(`怎么估计你的恢复速度`,`同一个动作一周内再练时，如果同样的重量少做 2 次以上，或者肌肉很酸，就算这次没恢复好。最近 8 次里有一半以上这样，算“偏慢”；6 次以上都没有，算“偏快”。这个算法是我们自己定的，没有经过研究验证。`,[`个体化力量训练的综述`,`https://pmc.ncbi.nlm.nih.gov/articles/PMC7706636`]),$(`h3`,{},`组数、重量和动作`),S8(`每个大肌群每周至少练 2 次`,`这是指南的建议。每种分法默认都做到；如果选“不补”，检查里会告诉你哪块肌肉只练到 1 次。`,C8,T8),S8(`增肌：每块大肌肉每周约 10 组`,`组数多一些，长得多一些，但越往上加，好处越小。所以新手从约 6 组加到 10 组，有基础的加到 14 组，老手加到 18 组。帮忙发力的肌肉按半组算。`,C8,w8),S8(`核心每周练 2 次以上`,`深蹲、硬拉这类动作也会用到核心，但有研究比较过，单独练核心时肌肉的发力比做弓步时更强。所以每种分法默认都有两天以上专门练核心。`,[`Saeterbakken 等 2019`,`https://doi.org/10.1371/journal.pone.0212216`]),S8(`大动作放前面，动作做完整`,`先做深蹲、卧推这类多关节动作，它们的力量进步更大；对肌肉增长来说，先后影响不大。做完整幅度，力量进步通常比只做半程好。`,[`Nunes 等 2021`,`https://pubmed.ncbi.nlm.nih.gov/32077380/`],[`Pallarés 等 2021`,`https://pubmed.ncbi.nlm.nih.gov/34170576/`]),S8(`力量：重量要大，组数不用太多`,`主要动作用较大的重量，每组 4–6 次。新手先用 5–8 次把动作练熟。同一个部位一周多练几次，对力量更有帮助。`,C8,w8,[`Currier 等 2023（英国运动医学杂志）`,`https://doi.org/10.1136/bjsports-2023-106807`]),S8(`不用做到完全没力气`,`增肌时，离做不动越近，效果可能稍好；长力量则看不出差别。普通人不必每组都做到力竭，所以计划让你留 1–3 次余力。`,C8,[`Robinson 等 2024`,`https://doi.org/10.1007/s40279-024-02069-2`]),S8(`组间休息 75 秒到 3 分钟`,`增肌时，休息超过 60 秒可能略有好处。长力量时要不要休息更久，研究结论不一致；大重量动作这里给 3 分钟，方便你恢复。`,[`Singer 等 2024`,`https://doi.org/10.3389/fspor.2024.1429789`],[`Grgic 等 2018`,`https://pubmed.ncbi.nlm.nih.gov/28933024/`]),S8(`先加次数，再加重量`,`一项 8 周的试验里，加重量和加次数的进步差不多，所以计划两种都用。`,[`Plotkin 等 2022`,`https://doi.org/10.7717/peerj.14142`]),S8(`减脂：练法和增肌一样`,`控制饮食时加上力量训练，能多减一些脂肪、少掉一些肌肉，但体重不一定降得更多。另外每周做 150–300 分钟中等强度有氧，对健康有好处。`,[`饮食减重加力量训练的荟萃分析`,`https://pmc.ncbi.nlm.nih.gov/articles/PMC12406911/`],[`世界卫生组织`,`https://www.who.int/europe/news-room/fact-sheets/item/physical-activity`]),S8(`有氧可以和力量一起练`,`同时练有氧，不会明显拖累肌肉和最大力量。想练爆发力，两者最好隔开几个小时。`,[`Schumann 等 2022`,`https://doi.org/10.1007/s40279-021-01587-7`]),S8(`练力量也对健康有好处`,`综合 16 项长期跟踪研究，做力量训练的人，全因死亡风险低 10–17%，每周 30–60 分钟左右时最明显。这是观察到的关联，不能证明是因果。`,[`Momma 等 2022（英国运动医学杂志）`,`https://doi.org/10.1136/bjsports-2021-105061`]),S8(`不强制安排减量周`,`一项 9 周的试验中，中途停练一周没有让肌肉长得更多，腿部力量的进步反而少一点。觉得很累、睡不好或关节不舒服时，自己休息几天就好。`,[`Coleman 等 2024`,`https://doi.org/10.7717/peerj.16777`]),$(`h3`,{},`AI 定制`),S8(`AI 的计划只当参考`,`10 名教练给早期 AI 写的增肌和力量计划打分，总体只是中等，认为需要有人把关。所以 AI 只能从动作库里选动作，组数、次数和时间都要过规则；你也可以看到它会收到什么内容。`,[`教练评价 AI 计划 2025`,`https://www.ncbi.nlm.nih.gov/pmc/articles/PMC12492345/`]),$(`h3`,{},`下面这些没有直接的研究依据`),_8(`练之前那三个问题，选到哪一档就减几组`,`补练的动作放在哪一天`,`同类动作里具体选哪一个`,`一个计划为什么是 6 周，组数为什么逐周增加`,`每次加 1 公斤或 2.5 公斤`,`新手、有基础、老手各练多少组的具体分界`),$(`p`,{},`这些是按常见做法定的，也没有请教练审核过。你可以随时换动作、加减组数，或改重量。`)),v8(`为某项运动健身的依据`,$(`p`,{},`思路都一样：先练这项运动最用得上的腿、背和躯干力量，再加少量全力的跳跃或抛掷，最后补上容易受伤的部位。运动技术本身，还是要在场上练。`),S8(`跳跃：每周 1–2 次，数量不用多`,`一篇足球方面的综述建议每次约 80 跳以内，隔 24–48 小时，在不累的时候做，落地姿势最重要；同时说明最佳安排还没有定论。另一项研究里，每周超过 500 跳反而没有好处。`,[`跳跃训练的综述 2022`,`https://pmc.ncbi.nlm.nih.gov/articles/PMC9230747`],[`跳跃与腿部弹性 2023`,`https://pmc.ncbi.nlm.nih.gov/articles/PMC10105022`]),...c2.map(e=>S8(`${s2[e].label}（${u2[s2[e].sure]}）`,s2[e].basis,...s2[e].sources)),$(`p`,{className:`quiet`},`具体选哪个动作、每组几次、跳几组，是我们按这些研究拼出来的，没有哪项试验直接测过这几份计划。视频类的内容没有当作依据。`)),v8(`哪里疼、哪里发力不对`,g8(`训练时点动作下面的“不对劲”，或在“训练”页点“哪里疼、哪里发力不对”。`,`回答位置、感觉、时间和疼的程度，会给出常见原因、改法，还能直接看对应的 3D 错误示范。`,`需要的话，一键把计划里会加重它的动作换掉。之后每天问一次，不疼了再换回来。`),$(`p`,{},`胸口闷疼、大小便异常、突然没力气、尿变成茶色这类情况，会直接让你去急诊，不会让你继续练。`),S8(`多疼要停`,`7 项试验里，慢性疼痛的人在 5 分以内的疼痛下锻炼，效果不比完全不疼差，条件是练完或第二天能恢复原样。那些人有专业人员指导，所以这里更保守：3 分以内减重量，4 分以上换动作，7 分以上去看医生。`,[`Smith 等 2017（英国运动医学杂志）`,`https://pmc.ncbi.nlm.nih.gov/articles/PMC5739826/`]),S8(`改动作的建议从哪来`,`肩、肘、腰、膝的部分建议参考了两篇综述，比如不做颈后下拉、卧推别握太宽、弯举换曲杆。三大项受伤的综述提醒：大多是个案报告，证据较弱，也没有证据说膝盖超过脚尖会造成膝盖疼。`,[`力量训练与疼痛的综述 2022`,`https://pmc.ncbi.nlm.nih.gov/articles/PMC9565175`],[`上肢受伤的综述 2017`,`https://pmc.ncbi.nlm.nih.gov/articles/PMC5895929`],[`三大项受伤的综述 2018`,`https://pmc.ncbi.nlm.nih.gov/articles/PMC6059276`]),$(`p`,{className:`quiet`},`“发力感觉不对”的提示是教练常用的说法，没有直接的研究依据。具体分数线和每个动作避开哪些部位，也是我们定的。`)),v8(`补剂和恢复`,$(`p`,{},`在“饮食 → 补剂”里点选你在吃的东西，会说明有没有用、怎么用、要注意什么。`),S8(`有充分证据的不多`,`国际奥委会认为，直接提高成绩方面证据较好的只有咖啡因、肌酸、硝酸盐和小苏打一类的缓冲剂。鱼油、酸樱桃、姜黄素还需要更多研究；大剂量维生素 C 和 E 可能削弱训练效果。`,[`国际奥委会 2018 年共识`,`https://pmc.ncbi.nlm.nih.gov/articles/PMC5867441`]),S8(`肌酸不会让你少休息`,`肌酸对力量有帮助，但综合 13 项研究，没有发现它稳定地加快力量恢复或减轻酸痛。所以吃了它，休息天数也不会减少。`,[`肌酸的综述 2026`,`https://pmc.ncbi.nlm.nih.gov/articles/PMC13806941/`]),S8(`那怎么考虑它对恢复的影响`,`用你自己的记录：比较开始吃之前和之后，有多少次没恢复好。恢复速度本来就按你的成绩来估计，所以真有变化的话，会自动反映到休息安排里。`,[`个体化力量训练的综述`,`https://pmc.ncbi.nlm.nih.gov/articles/PMC7706636`]),$(`p`,{className:`quiet`},`咖啡因每天 400 毫克以内、睡前 8 小时不吃，是常见的保守建议，不是这几篇论文里的结论。`)),v8(`接上自己的 AI`,g8(`在“训练”页最下面点“AI 设置”，填地址（Base URL）、API 密钥和模型。`,`制定计划时点“让 AI 按你的情况定制”，写上你的特殊情况。它会给出计划、理由和想追问的问题。`,`看完检查结果，满意再点“用这个计划”。`),$(`p`,{},`不填密钥也能用：复制提问的话，发给常用的 AI App，再把回复贴回来。`)),v8(`怎么用饮食页`,g8(`填身体数据，算出每天的建议。训练日和休息日的碳水会不一样。`,`看“还差多少”，下面列的都是食堂、超市常见的食物，点一下就能记。`,`吃了什么就记什么：“搜食物”适合单种食材，“按包装输入”适合包装食品，做好的菜用“拍照估算”。`,`每周称 3 次体重。满两周后，会算出你自己的实际消耗，自动调整。`),$(`h3`,{},`拍照的两种用法`),_8(`自动识别：在“AI 设置”里填一次 AI 服务的密钥，之后拍完就出结果。费用由服务商收取。`,`不设置也能用：把照片和一段提问发给你常用的 AI App，再把回复贴回来。`),$(`p`,{},`蔬菜和水果的建议量来自《中国居民膳食指南（2022）》。`),$(`p`,{},`食物数据来自美国农业部（USDA），中文名是我们加的。中餐的做法差别很大，菜品按食材加油来记更准。`)),v8(`饮食建议的依据`,S8(`每天消耗多少`,`先按 Mifflin 公式算躺着不动的消耗，再乘以活动量。有研究在 43 名中国年轻人身上验证，这个公式比较合适；但在中国老年人身上会偏高；另一项 315 人的研究里，更准的是另一个公式。对个人来说可能差一两百千卡，所以要看体重变化来调。`,[`Rao 等 2012`,`https://doi.org/10.1186/2047-783X-17-26`],[`315 名中国成年人的研究 2019`,`https://pmc.ncbi.nlm.nih.gov/articles/PMC6695646`],[`中国老年人的研究 2026`,`https://doi.org/10.3390/nu18020344`]),S8(`算出你自己的代谢`,`记录满 10 天饮食、6 次体重，前后隔两周以上，就用“吃的热量减去体重变化折合的热量”倒推实际消耗。美国国立卫生研究院的团队用类似的思路，在 140 人身上验证过。他们也发现，每天称重、满 28 天以上才比较准，所以前几周仍然以公式为主。我们的算法是简化版。`,[`Sanghvi 等 2015`,`https://pmc.ncbi.nlm.nih.gov/articles/PMC4515869`],[`用体重估算摄入的研究 2011`,`https://pmc.ncbi.nlm.nih.gov/articles/PMC3127505`]),S8(`训练日多吃碳水，休息日少一点`,`力量训练会消耗肌肉里储存的碳水，综述认为应该按训练量来安排。不过单块肌肉不超过 10 组、又吃过饭的话，多吃碳水不一定能让你练得更好。所以这里只做小调整，一周的总量不变；它更多是为了吃得顺，不保证多长肌肉。`,[`Henselmans 等 2022`,`https://doi.org/10.3390/nu14040856`],[`碳水安排的综述 2019`,`https://pubmed.ncbi.nlm.nih.gov/31100798/`]),S8(`休息日蛋白质不减，练完也不用赶着喝蛋白粉`,`决定肌肉增长的主要是一天的蛋白质总量，不是练完多快吃到。分到三四餐，每餐大约每公斤体重 0.4 克就可以。`,[`蛋白质时间的荟萃分析 2013`,`https://link.springer.com/article/10.1186/1550-2783-10-53`],[`Schoenfeld 和 Aragon 2018`,`https://doi.org/10.1186/s12970-018-0215-1`]),S8(`减脂：每天最多少吃 500 千卡`,`少吃到 500 千卡左右时，力量训练就很难再长肌肉了。每周减体重的 0.7%，比减 1.4% 更能保住肌肉和力量。`,[`Murphy 和 Koehler 2022`,`https://pubmed.ncbi.nlm.nih.gov/34623696/`],[`Garthe 等 2011`,`https://pubmed.ncbi.nlm.nih.gov/21558571/`]),S8(`增肌：只多吃一点`,`多吃 5% 和多吃 15% 比，体重涨得更快主要是多长了脂肪。不过这项试验只有 17 人完成。`,[`Helms 等 2023`,`https://doi.org/10.1186/s40798-023-00651-y`]),S8(`蛋白质：每公斤体重约 1.6 克`,`综合 49 项试验，超过每公斤 1.6 克后，多数人不会再多长肌肉。减脂时这里按 2 克算，是为了保险，证据没有那么充分。`,[`Morton 等 2018（英国运动医学杂志）`,`https://doi.org/10.1136/bjsports-2017-097608`],[`Nunes 等 2022`,`https://doi.org/10.1002/jcsm.12922`]),S8(`碳水和脂肪：比例不是关键`,`两项大型试验里，低脂和低碳水减掉的体重差不多，关键是总热量和能不能坚持。这里脂肪按 25% 算，在中国建议的 20–30% 之内。因为蛋白质提高了，碳水有时会略低于中国建议的 50–65%。`,[`Sacks 等 2009（新英格兰医学杂志）`,`https://doi.org/10.1056/NEJMoa0804748`],[`Gardner 等 2018（美国医学会杂志）`,`https://doi.org/10.1001/jama.2018.0245`],[`中国膳食营养素参考摄入量`,`https://www.nhc.gov.cn/wjw/yingyang/201710/fdade20feb8144ba921b412944ffb779/files/1739783563332_90405.pdf`]),S8(`训练前可以吃点碳水`,`练得久（45 分钟以上）或者空腹了一夜时，练前吃碳水能多做一些。平时吃饱了练，差别不大。`,[`King 等 2022`,`https://doi.org/10.1007/s40279-022-01716-w`],[`Henselmans 等 2022`,`https://doi.org/10.3390/nu14040856`]),S8(`不要吃得太少`,`长期吃得比练得少太多，会影响激素、月经、骨骼、免疫和情绪，男女都会。所以建议不会低于你躺着不动的消耗。如果月经停了，或一直很累、总受伤，请多吃一些并去看医生。`,[`国际奥委会 2023 年共识`,`https://doi.org/10.1136/bjsports-2023-106994`]),S8(`拍照估算有多准`,`有研究让 AI 看照片估热量，平均误差约 36%；另一项里，AI 认食物的正确率有 93%，但估大份食物的重量很不准。所以一定要自己改克数。`,[`三种 AI 的比较 2025`,`https://www.ncbi.nlm.nih.gov/pmc/articles/PMC12513282/`],[`用 ChatGPT 估算的研究 2025`,`https://pubmed.ncbi.nlm.nih.gov/40004936/`]),$(`h3`,{},`下面这些没有直接的研究依据`),_8(`练 1 组多配多少碳水：每公斤体重 0.05 克，最多 1 克`,`“久坐但每周练 2–4 次”按 1.55 倍算，是在两档标准之间取的中间值`,`热量下限：不低于躺着不动的消耗，女性一般不低于 1200、男性不低于 1500 千卡，这是常用的保守线`,`按体重变化每次加减 100 或 150 千卡`,`常见份量，比如一小碗米饭 150 克，只是大概`)),v8(`数据存在哪里，怎么备份`,$(`p`,{},`计划、训练和饮食记录只存在你自己的手机里，别人看不到。只有一种情况会发出数据：你用 AI 功能时，照片或你同意附上的文字，会发给你设置的 AI 服务商。`),$(`h3`,{},`下面这些情况会丢数据`),_8(`删掉主屏幕图标，或清除浏览器数据`,`换手机，或换一个浏览器打开`,`苹果手机：只用 Safari 打开，又很久没来`),$(`h3`,{},`备份`),_8(`安卓：默认每周一次，练完自动下载到“下载”文件夹。`,`苹果：默认每周一次，练完弹出提示，点“保存备份”，再选“存储到文件”。`,`可以在“训练”页最下面改成每次都备份，或者关闭。`),$(`h3`,{},`恢复`),$(`p`,{},`在新手机上打开这个网页，到“训练”页最下面点“用备份恢复”，选最新的备份文件。`)),v8(`没有网络能用吗`,$(`p`,{},`有网络时不用下载，点到哪个动作就加载哪个。`),$(`p`,{},`健身房信号不好的话，提前在“训练”页的“离线下载”里，下载计划里的动作。占地方了，可以在同一个位置删除，不影响训练记录。`)),v8(`安全提醒`,$(`p`,{},`计划按固定规则生成，不能代替教练或医生。有伤病、心血管问题或怀孕，请先问医生。`),$(`p`,{},`训练中胸痛、头晕或关节刺痛，请立刻停下。症状不缓解，请马上就医。`)),$(`p`,{className:`quiet`},`非官方作品。3D 动作来自开源项目 TalktoFit 3D Exercises。`,$(`a`,{href:`./licenses.txt`},`查看许可证`))))}(ox(`guide`),e5),addEventListener(`hashchange`,wx),addEventListener(`keydown`,e=>{e.target===document.body&&document.body.dataset.view===`library`&&(e.key===` `?(e.preventDefault(),m5()):(e.key===`ArrowLeft`||e.key===`ArrowRight`)&&(vx.pause(),vx.seek(vx.frame+(e.key===`ArrowLeft`?-1:1)),Cx()))}),fetch(`./d/catalog.json`).then(e=>e.ok?e.json():Promise.reject(Error(String(e.status)))).then(e=>{for(let t of e){t.english=t.name,t.name=ax(t.name);for(let e of t.muscles)e.english=e.name,e.name=ax(e.name);for(let e of t.mistakes)e.label=ax(e.label)}dx=e,vx.library.order=new Map(e.map((e,t)=>[e.id,t]));for(let t of[...new Set(e.flatMap(e=>e.muscles.map(e=>e.name)))].sort((e,t)=>e.localeCompare(t,`zh`)))lx.add(new Option(t));f5();let t=!Ex(`seen`)&&location.hash.length<2;return Tx(`seen`,`1`),e5(t?`guide`:Ex(`tab`)===`diet`&&location.hash.length<2?`diet`:Ex(`tab`)===`library`||location.hash.length>1&&!Ex(`tab`)?`library`:`plan`),u6(e,a5,()=>e5(`library`)),wx()}).catch(e=>{console.error(e),yx(`动作列表加载失败。`)}),`serviceWorker`in navigator&&navigator.serviceWorker.register(`./sw.js`).catch(console.error);
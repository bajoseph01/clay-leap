(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&n(a)}).observe(document,{childList:!0,subtree:!0});function e(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(s){if(s.ep)return;s.ep=!0;const r=e(s);fetch(s.href,r)}})();/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Uo="187",Zu=0,dl=1,Ju=2,ws=1,Ku=2,ys=3,vi=0,rn=1,wn=2,Ki=0,As=1,pl=2,ml=3,gl=4,Qu=5,Yi=100,ju=101,th=102,eh=103,nh=104,ih=200,sh=201,rh=202,ah=203,Oc=204,Bc=205,oh=206,lh=207,ch=208,uh=209,hh=210,fh=211,dh=212,ph=213,mh=214,Va=0,Wa=1,Xa=2,Ns=3,qa=4,Ya=5,$a=6,Za=7,Fo=0,gh=1,_h=2,Xn=0,zc=1,kc=2,Gc=3,Oo=4,Hc=5,Vc=6,Wc=7,Xc=300,ts=301,Is=302,ia=303,sa=304,Ds=1e3,Wn=1001,Ja=1002,Ze=1003,vh=1004,Js=1005,sn=1006,ra=1007,li=1008,fn=1009,qc=1010,Yc=1011,Us=1012,Bo=1013,In=1014,An=1015,Dn=1016,zo=1017,ko=1018,es=1020,$c=35902,Zc=35899,Jc=1021,Kc=1022,Ln=1023,ui=1026,ci=1027,Go=1028,Ho=1029,xi=1030,Vo=1031,Wo=1033,Tr=33776,Rr=33777,Cr=33778,Pr=33779,Ka=35840,Qa=35841,ja=35842,to=35843,eo=36196,no=37492,io=37496,so=37488,ro=37489,Ur=37490,ao=37491,oo=37808,lo=37809,co=37810,uo=37811,ho=37812,fo=37813,po=37814,mo=37815,go=37816,_o=37817,vo=37818,xo=37819,Mo=37820,So=37821,yo=36492,bo=36494,Eo=36495,wo=36283,Ao=36284,Fr=36285,To=36286,xh=3200,Or=0,Mh=1,oi="",qe="srgb",Br="srgb-linear",zr="linear",Ee="srgb",aa=7680,Sh=519,yh=512,bh=513,Eh=514,Qc=515,wh=516,Ah=517,jc=518,tu=519,eu=35044,Qi=35048,_l="300 es",Tn=2e3,Fs=2001;function Th(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function kr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Rh(){const i=kr("canvas");return i.style.display="block",i}const vl={};function Gr(...i){const t="THREE."+i.shift();console.log(t,...i)}function nu(i){const t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){const e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function ae(...i){i=nu(i);const t="THREE."+i.shift();{const e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Me(...i){i=nu(i);const t="THREE."+i.shift();{const e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Lr(...i){const t=i.join(" ");t in vl||(vl[t]=!0,ae(...i))}function Ch(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}const Ph={[Va]:Va,[Xa]:$a,[qa]:qa,[Ns]:Ya,[Wa]:Wa,[$a]:Xa,[Za]:Za,[Ya]:Ns};class bi{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){const n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){const n=this._listeners;if(n===void 0)return;const s=n[t];if(s!==void 0){const r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const n=e[t.type];if(n!==void 0){t.target=this;const s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}}const Je=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let xl=1234567;const Ts=Math.PI/180,Os=180/Math.PI;function $n(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Je[i&255]+Je[i>>8&255]+Je[i>>16&255]+Je[i>>24&255]+"-"+Je[t&255]+Je[t>>8&255]+"-"+Je[t>>16&15|64]+Je[t>>24&255]+"-"+Je[e&63|128]+Je[e>>8&255]+"-"+Je[e>>16&255]+Je[e>>24&255]+Je[n&255]+Je[n>>8&255]+Je[n>>16&255]+Je[n>>24&255]).toLowerCase()}function de(i,t,e){return Math.max(t,Math.min(e,i))}function Xo(i,t){return(i%t+t)%t}function Lh(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function Nh(i,t,e){return i!==t?(e-i)/(t-i):0}function Rs(i,t,e){return(1-e)*i+e*t}function Ih(i,t,e,n){return Rs(i,t,1-Math.exp(-e*n))}function Dh(i,t=1){return t-Math.abs(Xo(i,t*2)-t)}function Uh(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function Fh(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function Oh(i,t){return i+Math.floor(Math.random()*(t-i+1))}function Bh(i,t){return i+Math.random()*(t-i)}function zh(i){return i*(.5-Math.random())}function kh(i){i!==void 0&&(xl=i);let t=xl+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Gh(i){return i*Ts}function Hh(i){return i*Os}function Vh(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function Wh(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function iu(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Xh(i,t,e,n,s){const r=Math.cos,a=Math.sin,o=r(e/2),c=a(e/2),l=r((t+n)/2),u=a((t+n)/2),d=r((t-n)/2),h=a((t-n)/2),f=r((n-t)/2),g=a((n-t)/2);switch(s){case"XYX":i.set(o*u,c*d,c*h,o*l);break;case"YZY":i.set(c*h,o*u,c*d,o*l);break;case"ZXZ":i.set(c*d,c*h,o*u,o*l);break;case"XZX":i.set(o*u,c*g,c*f,o*l);break;case"YXY":i.set(c*f,o*u,c*g,o*l);break;case"ZYZ":i.set(c*g,c*f,o*u,o*l);break;default:ae("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Zr(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function qo(i,t){if(t.constructor===Float32Array)return i;const e=Zr(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function Yo(i,t){if(t.constructor===Float32Array)return i;const e=Zr(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}const Ye={DEG2RAD:Ts,RAD2DEG:Os,generateUUID:$n,clamp:de,euclideanModulo:Xo,mapLinear:Lh,inverseLerp:Nh,lerp:Rs,damp:Ih,pingpong:Dh,smoothstep:Uh,smootherstep:Fh,randInt:Oh,randFloat:Bh,randFloatSpread:zh,seededRandom:kh,degToRad:Gh,radToDeg:Hh,isPowerOfTwo:Vh,ceilPowerOfTwo:Wh,floorPowerOfTwo:iu,setQuaternionFromProperEuler:Xh,normalize:Yo,denormalize:qo},ll=class ll{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=de(this.x,t.x,e.x),this.y=de(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=de(this.x,t,e),this.y=de(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(de(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(de(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};ll.prototype.isVector2=!0;let At=ll;class os{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let c=n[s+0],l=n[s+1],u=n[s+2],d=n[s+3],h=r[a+0],f=r[a+1],g=r[a+2],v=r[a+3];if(d!==v||c!==h||l!==f||u!==g){let p=c*h+l*f+u*g+d*v;p<0&&(h=-h,f=-f,g=-g,v=-v,p=-p);let m=1-o;if(p<.9995){const _=Math.acos(p),b=Math.sin(_);m=Math.sin(m*_)/b,o=Math.sin(o*_)/b,c=c*m+h*o,l=l*m+f*o,u=u*m+g*o,d=d*m+v*o}else{c=c*m+h*o,l=l*m+f*o,u=u*m+g*o,d=d*m+v*o;const _=1/Math.sqrt(c*c+l*l+u*u+d*d);c*=_,l*=_,u*=_,d*=_}}t[e]=c,t[e+1]=l,t[e+2]=u,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,s,r,a){const o=n[s],c=n[s+1],l=n[s+2],u=n[s+3],d=r[a],h=r[a+1],f=r[a+2],g=r[a+3];return t[e]=o*g+u*d+c*f-l*h,t[e+1]=c*g+u*h+l*d-o*f,t[e+2]=l*g+u*f+o*h-c*d,t[e+3]=u*g-o*d-c*h-l*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,c=Math.sin,l=o(n/2),u=o(s/2),d=o(r/2),h=c(n/2),f=c(s/2),g=c(r/2);switch(a){case"XYZ":this._x=h*u*d+l*f*g,this._y=l*f*d-h*u*g,this._z=l*u*g+h*f*d,this._w=l*u*d-h*f*g;break;case"YXZ":this._x=h*u*d+l*f*g,this._y=l*f*d-h*u*g,this._z=l*u*g-h*f*d,this._w=l*u*d+h*f*g;break;case"ZXY":this._x=h*u*d-l*f*g,this._y=l*f*d+h*u*g,this._z=l*u*g+h*f*d,this._w=l*u*d-h*f*g;break;case"ZYX":this._x=h*u*d-l*f*g,this._y=l*f*d+h*u*g,this._z=l*u*g-h*f*d,this._w=l*u*d+h*f*g;break;case"YZX":this._x=h*u*d+l*f*g,this._y=l*f*d+h*u*g,this._z=l*u*g-h*f*d,this._w=l*u*d-h*f*g;break;case"XZY":this._x=h*u*d-l*f*g,this._y=l*f*d-h*u*g,this._z=l*u*g+h*f*d,this._w=l*u*d+h*f*g;break;default:ae("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],c=e[9],l=e[2],u=e[6],d=e[10],h=n+o+d;if(h>0){const f=.5/Math.sqrt(h+1);this._w=.25/f,this._x=(u-c)*f,this._y=(r-l)*f,this._z=(a-s)*f}else if(n>o&&n>d){const f=2*Math.sqrt(1+n-o-d);this._w=(u-c)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+l)/f}else if(o>d){const f=2*Math.sqrt(1+o-n-d);this._w=(r-l)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(c+u)/f}else{const f=2*Math.sqrt(1+d-n-o);this._w=(a-s)/f,this._x=(r+l)/f,this._y=(c+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(de(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,c=e._y,l=e._z,u=e._w;return this._x=n*u+a*o+s*l-r*c,this._y=s*u+a*c+r*o-n*l,this._z=r*u+a*l+n*c-s*o,this._w=a*u-n*o-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let c=1-e;if(o<.9995){const l=Math.acos(o),u=Math.sin(l);c=Math.sin(c*l)/u,e=Math.sin(e*l)/u,this._x=this._x*c+n*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+a*e,this._onChangeCallback()}else this._x=this._x*c+n*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const cl=class cl{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Ml.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Ml.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){const e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,c=t.w,l=2*(a*s-o*n),u=2*(o*e-r*s),d=2*(r*n-a*e);return this.x=e+c*l+a*d-o*u,this.y=n+c*u+o*l-r*d,this.z=s+c*d+r*u-a*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=de(this.x,t.x,e.x),this.y=de(this.y,t.y,e.y),this.z=de(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=de(this.x,t,e),this.y=de(this.y,t,e),this.z=de(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(de(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,c=e.z;return this.x=s*c-r*o,this.y=r*a-n*c,this.z=n*o-s*a,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return oa.copy(this).projectOnVector(t),this.sub(oa)}reflect(t){return this.sub(oa.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(de(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};cl.prototype.isVector3=!0;let F=cl;const oa=new F,Ml=new os,ul=class ul{constructor(t,e,n,s,r,a,o,c,l){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,c,l)}set(t,e,n,s,r,a,o,c,l){const u=this.elements;return u[0]=t,u[1]=s,u[2]=o,u[3]=e,u[4]=r,u[5]=c,u[6]=n,u[7]=a,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],u=n[4],d=n[7],h=n[2],f=n[5],g=n[8],v=s[0],p=s[3],m=s[6],_=s[1],b=s[4],M=s[7],A=s[2],w=s[5],x=s[8];return r[0]=a*v+o*_+c*A,r[3]=a*p+o*b+c*w,r[6]=a*m+o*M+c*x,r[1]=l*v+u*_+d*A,r[4]=l*p+u*b+d*w,r[7]=l*m+u*M+d*x,r[2]=h*v+f*_+g*A,r[5]=h*p+f*b+g*w,r[8]=h*m+f*M+g*x,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],u=t[8];return e*a*u-e*o*l-n*r*u+n*o*c+s*r*l-s*a*c}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],u=t[8],d=u*a-o*l,h=o*c-u*r,f=l*r-a*c,g=e*d+n*h+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/g;return t[0]=d*v,t[1]=(s*l-u*n)*v,t[2]=(o*n-s*a)*v,t[3]=h*v,t[4]=(u*e-s*c)*v,t[5]=(s*r-o*e)*v,t[6]=f*v,t[7]=(n*c-l*e)*v,t[8]=(a*e-n*r)*v,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){const c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*a+l*o)+a+t,-s*l,s*c,-s*(-l*a+c*o)+o+e,0,0,1),this}scale(t,e){return Lr("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(la.makeScale(t,e)),this}rotate(t){return Lr("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(la.makeRotation(-t)),this}translate(t,e){return Lr("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(la.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};ul.prototype.isMatrix3=!0;let le=ul;const la=new le,Sl=new le().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),yl=new le().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function qh(){const i={enabled:!0,workingColorSpace:Br,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Ee&&(s.r=qn(s.r),s.g=qn(s.g),s.b=qn(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Ee&&(s.r=ji(s.r),s.g=ji(s.g),s.b=ji(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===oi?zr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Br]:{primaries:t,whitePoint:n,transfer:zr,toXYZ:Sl,fromXYZ:yl,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:qe},outputColorSpaceConfig:{drawingBufferColorSpace:qe}},[qe]:{primaries:t,whitePoint:n,transfer:Ee,toXYZ:Sl,fromXYZ:yl,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:qe}}}),i}const ve=qh();function qn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ji(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let Ri;class Yh{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Ri===void 0&&(Ri=kr("canvas")),Ri.width=t.width,Ri.height=t.height;const s=Ri.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Ri}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=kr("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=qn(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(qn(e[n]/255)*255):e[n]=qn(e[n]);return{data:e,width:t.width,height:t.height}}else return ae("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let $h=0;class $o{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:$h++}),this.uuid=$n(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(ca(s[a].image)):r.push(ca(s[a]))}else r=ca(s);n.url=r}return e||(t.images[this.uuid]=n),n}}function ca(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Yh.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(ae("Texture: Unable to serialize Texture."),{})}let Zh=0;const ua=new F;class je extends bi{constructor(t=je.DEFAULT_IMAGE,e=je.DEFAULT_MAPPING,n=Wn,s=Wn,r=sn,a=li,o=Ln,c=fn,l=je.DEFAULT_ANISOTROPY,u=oi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Zh++}),this.uuid=$n(),this.name="",this.source=new $o(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new At(0,0),this.repeat=new At(1,1),this.center=new At(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new le,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(ua).x}get height(){return this.source.getSize(ua).y}get depth(){return this.source.getSize(ua).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const n=t[e];if(n===void 0){ae(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){ae(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Xc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ds:t.x=t.x-Math.floor(t.x);break;case Wn:t.x=t.x<0?0:1;break;case Ja:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ds:t.y=t.y-Math.floor(t.y);break;case Wn:t.y=t.y<0?0:1;break;case Ja:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}je.DEFAULT_IMAGE=null;je.DEFAULT_MAPPING=Xc;je.DEFAULT_ANISOTROPY=1;const hl=class hl{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r;const c=t.elements,l=c[0],u=c[4],d=c[8],h=c[1],f=c[5],g=c[9],v=c[2],p=c[6],m=c[10];if(Math.abs(u-h)<.01&&Math.abs(d-v)<.01&&Math.abs(g-p)<.01){if(Math.abs(u+h)<.1&&Math.abs(d+v)<.1&&Math.abs(g+p)<.1&&Math.abs(l+f+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const b=(l+1)/2,M=(f+1)/2,A=(m+1)/2,w=(u+h)/4,x=(d+v)/4,y=(g+p)/4;return b>M&&b>A?b<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(b),s=w/n,r=x/n):M>A?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=w/s,r=y/s):A<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),n=x/r,s=y/r),this.set(n,s,r,e),this}let _=Math.sqrt((p-g)*(p-g)+(d-v)*(d-v)+(h-u)*(h-u));return Math.abs(_)<.001&&(_=1),this.x=(p-g)/_,this.y=(d-v)/_,this.z=(h-u)/_,this.w=Math.acos((l+f+m-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=de(this.x,t.x,e.x),this.y=de(this.y,t.y,e.y),this.z=de(this.z,t.z,e.z),this.w=de(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=de(this.x,t,e),this.y=de(this.y,t,e),this.z=de(this.z,t,e),this.w=de(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(de(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};hl.prototype.isVector4=!0;let Le=hl;class Jh extends bi{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:sn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Le(0,0,t,e),this.scissorTest=!1,this.viewport=new Le(0,0,t,e),this.textures=[];const s=n.count;for(let r=0;r<s;r++)this.textures[r]=new je({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){const e={minFilter:sn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const s=Object.assign({},t.textures[e].image);this.textures[e].source=new $o(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){const e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Nn extends Jh{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class su extends je{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ze,this.minFilter=Ze,this.wrapR=Wn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Kh extends je{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ze,this.minFilter=Ze,this.wrapR=Wn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}}const $r=class $r{constructor(t,e,n,s,r,a,o,c,l,u,d,h,f,g,v,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,c,l,u,d,h,f,g,v,p)}set(t,e,n,s,r,a,o,c,l,u,d,h,f,g,v,p){const m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=c,m[2]=l,m[6]=u,m[10]=d,m[14]=h,m[3]=f,m[7]=g,m[11]=v,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new $r().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();const e=this.elements,n=t.elements,s=1/Ci.setFromMatrixColumn(t,0).length(),r=1/Ci.setFromMatrixColumn(t,1).length(),a=1/Ci.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(s),l=Math.sin(s),u=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){const h=a*u,f=a*d,g=o*u,v=o*d;e[0]=c*u,e[4]=-c*d,e[8]=l,e[1]=f+g*l,e[5]=h-v*l,e[9]=-o*c,e[2]=v-h*l,e[6]=g+f*l,e[10]=a*c}else if(t.order==="YXZ"){const h=c*u,f=c*d,g=l*u,v=l*d;e[0]=h+v*o,e[4]=g*o-f,e[8]=a*l,e[1]=a*d,e[5]=a*u,e[9]=-o,e[2]=f*o-g,e[6]=v+h*o,e[10]=a*c}else if(t.order==="ZXY"){const h=c*u,f=c*d,g=l*u,v=l*d;e[0]=h-v*o,e[4]=-a*d,e[8]=g+f*o,e[1]=f+g*o,e[5]=a*u,e[9]=v-h*o,e[2]=-a*l,e[6]=o,e[10]=a*c}else if(t.order==="ZYX"){const h=a*u,f=a*d,g=o*u,v=o*d;e[0]=c*u,e[4]=g*l-f,e[8]=h*l+v,e[1]=c*d,e[5]=v*l+h,e[9]=f*l-g,e[2]=-l,e[6]=o*c,e[10]=a*c}else if(t.order==="YZX"){const h=a*c,f=a*l,g=o*c,v=o*l;e[0]=c*u,e[4]=v-h*d,e[8]=g*d+f,e[1]=d,e[5]=a*u,e[9]=-o*u,e[2]=-l*u,e[6]=f*d+g,e[10]=h-v*d}else if(t.order==="XZY"){const h=a*c,f=a*l,g=o*c,v=o*l;e[0]=c*u,e[4]=-d,e[8]=l*u,e[1]=h*d+v,e[5]=a*u,e[9]=f*d-g,e[2]=g*d-f,e[6]=o*u,e[10]=v*d+h}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Qh,t,jh)}lookAt(t,e,n){const s=this.elements;return cn.subVectors(t,e),cn.lengthSq()===0&&(cn.z=1),cn.normalize(),ti.crossVectors(n,cn),ti.lengthSq()===0&&(Math.abs(n.z)===1?cn.x+=1e-4:cn.z+=1e-4,cn.normalize(),ti.crossVectors(n,cn)),ti.normalize(),Ks.crossVectors(cn,ti),s[0]=ti.x,s[4]=Ks.x,s[8]=cn.x,s[1]=ti.y,s[5]=Ks.y,s[9]=cn.y,s[2]=ti.z,s[6]=Ks.z,s[10]=cn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],u=n[1],d=n[5],h=n[9],f=n[13],g=n[2],v=n[6],p=n[10],m=n[14],_=n[3],b=n[7],M=n[11],A=n[15],w=s[0],x=s[4],y=s[8],D=s[12],P=s[1],L=s[5],I=s[9],Y=s[13],N=s[2],V=s[6],Q=s[10],H=s[14],at=s[3],j=s[7],lt=s[11],st=s[15];return r[0]=a*w+o*P+c*N+l*at,r[4]=a*x+o*L+c*V+l*j,r[8]=a*y+o*I+c*Q+l*lt,r[12]=a*D+o*Y+c*H+l*st,r[1]=u*w+d*P+h*N+f*at,r[5]=u*x+d*L+h*V+f*j,r[9]=u*y+d*I+h*Q+f*lt,r[13]=u*D+d*Y+h*H+f*st,r[2]=g*w+v*P+p*N+m*at,r[6]=g*x+v*L+p*V+m*j,r[10]=g*y+v*I+p*Q+m*lt,r[14]=g*D+v*Y+p*H+m*st,r[3]=_*w+b*P+M*N+A*at,r[7]=_*x+b*L+M*V+A*j,r[11]=_*y+b*I+M*Q+A*lt,r[15]=_*D+b*Y+M*H+A*st,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],c=t[9],l=t[13],u=t[2],d=t[6],h=t[10],f=t[14],g=t[3],v=t[7],p=t[11],m=t[15],_=c*f-l*h,b=o*f-l*d,M=o*h-c*d,A=a*f-l*u,w=a*h-c*u,x=a*d-o*u;return e*(v*_-p*b+m*M)-n*(g*_-p*A+m*w)+s*(g*b-v*A+m*x)-r*(g*M-v*w+p*x)}determinantAffine(){const t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],c=t[2],l=t[6],u=t[10];return e*(a*u-o*l)-n*(r*u-o*c)+s*(r*l-a*c)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],u=t[8],d=t[9],h=t[10],f=t[11],g=t[12],v=t[13],p=t[14],m=t[15],_=e*o-n*a,b=e*c-s*a,M=e*l-r*a,A=n*c-s*o,w=n*l-r*o,x=s*l-r*c,y=u*v-d*g,D=u*p-h*g,P=u*m-f*g,L=d*p-h*v,I=d*m-f*v,Y=h*m-f*p,N=_*Y-b*I+M*L+A*P-w*D+x*y;if(N===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const V=1/N;return t[0]=(o*Y-c*I+l*L)*V,t[1]=(s*I-n*Y-r*L)*V,t[2]=(v*x-p*w+m*A)*V,t[3]=(h*w-d*x-f*A)*V,t[4]=(c*P-a*Y-l*D)*V,t[5]=(e*Y-s*P+r*D)*V,t[6]=(p*M-g*x-m*b)*V,t[7]=(u*x-h*M+f*b)*V,t[8]=(a*I-o*P+l*y)*V,t[9]=(n*P-e*I-r*y)*V,t[10]=(g*w-v*M+m*_)*V,t[11]=(d*M-u*w-f*_)*V,t[12]=(o*D-a*L-c*y)*V,t[13]=(e*L-n*D+s*y)*V,t[14]=(v*b-g*A-p*_)*V,t[15]=(u*A-d*b+h*_)*V,this}scale(t){const e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,c=t.z,l=r*a,u=r*o;return this.set(l*a+n,l*o-s*c,l*c+s*o,0,l*o+s*c,u*o+n,u*c-s*a,0,l*c-s*o,u*c+s*a,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){const s=this.elements,r=e._x,a=e._y,o=e._z,c=e._w,l=r+r,u=a+a,d=o+o,h=r*l,f=r*u,g=r*d,v=a*u,p=a*d,m=o*d,_=c*l,b=c*u,M=c*d,A=n.x,w=n.y,x=n.z;return s[0]=(1-(v+m))*A,s[1]=(f+M)*A,s[2]=(g-b)*A,s[3]=0,s[4]=(f-M)*w,s[5]=(1-(h+m))*w,s[6]=(p+_)*w,s[7]=0,s[8]=(g+b)*x,s[9]=(p-_)*x,s[10]=(1-(h+v))*x,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){const s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];const r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=Ci.set(s[0],s[1],s[2]).length();const o=Ci.set(s[4],s[5],s[6]).length(),c=Ci.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Sn.copy(this);const l=1/a,u=1/o,d=1/c;return Sn.elements[0]*=l,Sn.elements[1]*=l,Sn.elements[2]*=l,Sn.elements[4]*=u,Sn.elements[5]*=u,Sn.elements[6]*=u,Sn.elements[8]*=d,Sn.elements[9]*=d,Sn.elements[10]*=d,e.setFromRotationMatrix(Sn),n.x=a,n.y=o,n.z=c,this}makePerspective(t,e,n,s,r,a,o=Tn,c=!1){const l=this.elements,u=2*r/(e-t),d=2*r/(n-s),h=(e+t)/(e-t),f=(n+s)/(n-s);let g,v;if(c)g=r/(a-r),v=a*r/(a-r);else if(o===Tn)g=-(a+r)/(a-r),v=-2*a*r/(a-r);else if(o===Fs)g=-a/(a-r),v=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=u,l[4]=0,l[8]=h,l[12]=0,l[1]=0,l[5]=d,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=v,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=Tn,c=!1){const l=this.elements,u=2/(e-t),d=2/(n-s),h=-(e+t)/(e-t),f=-(n+s)/(n-s);let g,v;if(c)g=1/(a-r),v=a/(a-r);else if(o===Tn)g=-2/(a-r),v=-(a+r)/(a-r);else if(o===Fs)g=-1/(a-r),v=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=u,l[4]=0,l[8]=0,l[12]=h,l[1]=0,l[5]=d,l[9]=0,l[13]=f,l[2]=0,l[6]=0,l[10]=g,l[14]=v,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};$r.prototype.isMatrix4=!0;let we=$r;const Ci=new F,Sn=new we,Qh=new F(0,0,0),jh=new F(1,1,1),ti=new F,Ks=new F,cn=new F,bl=new we,El=new os;class Yn{constructor(t=0,e=0,n=0,s=Yn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const s=t.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],u=s[9],d=s[2],h=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(de(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(h,l),this._z=0);break;case"YXZ":this._x=Math.asin(-de(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(de(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-de(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(h,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(de(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-de(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(h,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,f),this._y=0);break;default:ae("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return bl.makeRotationFromQuaternion(t),this.setFromRotationMatrix(bl,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return El.setFromEuler(this),this.setFromQuaternion(El,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Yn.DEFAULT_ORDER="XYZ";class ru{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let tf=0;const wl=new F,Pi=new os,zn=new we,Qs=new F,hs=new F,ef=new F,nf=new os,Al=new F(1,0,0),Tl=new F(0,1,0),Rl=new F(0,0,1),Cl={type:"added"},sf={type:"removed"},Li={type:"childadded",child:null},ha={type:"childremoved",child:null};class Te extends bi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:tf++}),this.uuid=$n(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Te.DEFAULT_UP.clone();const t=new F,e=new Yn,n=new os,s=new F(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new we},normalMatrix:{value:new le}}),this.matrix=new we,this.matrixWorld=new we,this.matrixAutoUpdate=Te.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Te.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ru,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Pi.setFromAxisAngle(t,e),this.quaternion.multiply(Pi),this}rotateOnWorldAxis(t,e){return Pi.setFromAxisAngle(t,e),this.quaternion.premultiply(Pi),this}rotateX(t){return this.rotateOnAxis(Al,t)}rotateY(t){return this.rotateOnAxis(Tl,t)}rotateZ(t){return this.rotateOnAxis(Rl,t)}translateOnAxis(t,e){return wl.copy(t).applyQuaternion(this.quaternion),this.position.add(wl.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Al,t)}translateY(t){return this.translateOnAxis(Tl,t)}translateZ(t){return this.translateOnAxis(Rl,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(zn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Qs.copy(t):Qs.set(t,e,n);const s=this.parent;this.updateWorldMatrix(!0,!1),hs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?zn.lookAt(hs,Qs,this.up):zn.lookAt(Qs,hs,this.up),this.quaternion.setFromRotationMatrix(zn),s&&(zn.extractRotation(s.matrixWorld),Pi.setFromRotationMatrix(zn),this.quaternion.premultiply(Pi.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Me("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Cl),Li.child=t,this.dispatchEvent(Li),Li.child=null):Me("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(sf),ha.child=t,this.dispatchEvent(ha),ha.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),zn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),zn.multiply(t.parent.matrixWorld)),t.applyMatrix4(zn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Cl),Li.child=t,this.dispatchEvent(Li),Li.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){const a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(hs,t,ef),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(hs,nf,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const t=this.pivot;if(t!==null){const e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){const s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){const r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const c=o.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){const d=c[l];r(t.shapes,d)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(t.materials,this.material[c]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const c=this.animations[o];s.animations.push(r(t.animations,c))}}if(e){const o=a(t.geometries),c=a(t.materials),l=a(t.textures),u=a(t.images),d=a(t.shapes),h=a(t.skeletons),f=a(t.animations),g=a(t.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),u.length>0&&(n.images=u),d.length>0&&(n.shapes=d),h.length>0&&(n.skeletons=h),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(o){const c=[];for(const l in o){const u=o[l];delete u.metadata,c.push(u)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}Te.DEFAULT_UP=new F(0,1,0);Te.DEFAULT_MATRIX_AUTO_UPDATE=!0;Te.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class Re extends Te{constructor(){super(),this.isGroup=!0,this.type="Group"}}const rf={type:"move"};class fa{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Re,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Re,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Re,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null;const o=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){a=!0;for(const v of t.hand.values()){const p=e.getJointPose(v,n),m=this._getHandJoint(l,v);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}const u=l.joints["index-finger-tip"],d=l.joints["thumb-tip"],h=u.position.distanceTo(d.position),f=.02,g=.005;l.inputState.pinching&&h>f+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&h<=f-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(rf)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new Re;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}const au={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ei={h:0,s:0,l:0},js={h:0,s:0,l:0};function da(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class Kt{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=qe){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ve.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=ve.workingColorSpace){return this.r=t,this.g=e,this.b=n,ve.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=ve.workingColorSpace){if(t=Xo(t,1),e=de(e,0,1),n=de(n,0,1),e===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=da(a,r,t+1/3),this.g=da(a,r,t),this.b=da(a,r,t-1/3)}return ve.colorSpaceToWorking(this,s),this}setStyle(t,e=qe){function n(r){r!==void 0&&parseFloat(r)<1&&ae("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:ae("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);ae("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=qe){const n=au[t.toLowerCase()];return n!==void 0?this.setHex(n,e):ae("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=qn(t.r),this.g=qn(t.g),this.b=qn(t.b),this}copyLinearToSRGB(t){return this.r=ji(t.r),this.g=ji(t.g),this.b=ji(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=qe){return ve.workingToColorSpace(Ke.copy(this),t),Math.round(de(Ke.r*255,0,255))*65536+Math.round(de(Ke.g*255,0,255))*256+Math.round(de(Ke.b*255,0,255))}getHexString(t=qe){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ve.workingColorSpace){ve.workingToColorSpace(Ke.copy(this),e);const n=Ke.r,s=Ke.g,r=Ke.b,a=Math.max(n,s,r),o=Math.min(n,s,r);let c,l;const u=(o+a)/2;if(o===a)c=0,l=0;else{const d=a-o;switch(l=u<=.5?d/(a+o):d/(2-a-o),a){case n:c=(s-r)/d+(s<r?6:0);break;case s:c=(r-n)/d+2;break;case r:c=(n-s)/d+4;break}c/=6}return t.h=c,t.s=l,t.l=u,t}getRGB(t,e=ve.workingColorSpace){return ve.workingToColorSpace(Ke.copy(this),e),t.r=Ke.r,t.g=Ke.g,t.b=Ke.b,t}getStyle(t=qe){ve.workingToColorSpace(Ke.copy(this),t);const e=Ke.r,n=Ke.g,s=Ke.b;return t!==qe?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(ei),this.setHSL(ei.h+t,ei.s+e,ei.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(ei),t.getHSL(js);const n=Rs(ei.h,js.h,e),s=Rs(ei.s,js.s,e),r=Rs(ei.l,js.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Ke=new Kt;Kt.NAMES=au;class Zo{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Kt(t),this.near=e,this.far=n}clone(){return new Zo(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class af extends Te{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Yn,this.environmentIntensity=1,this.environmentRotation=new Yn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}}const yn=new F,kn=new F,pa=new F,Gn=new F,Ni=new F,Ii=new F,Pl=new F,ma=new F,ga=new F,_a=new F,va=new Le,xa=new Le,Ma=new Le;class mn{constructor(t=new F,e=new F,n=new F){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),yn.subVectors(t,e),s.cross(yn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){yn.subVectors(s,e),kn.subVectors(n,e),pa.subVectors(t,e);const a=yn.dot(yn),o=yn.dot(kn),c=yn.dot(pa),l=kn.dot(kn),u=kn.dot(pa),d=a*l-o*o;if(d===0)return r.set(0,0,0),null;const h=1/d,f=(l*c-o*u)*h,g=(a*u-o*c)*h;return r.set(1-f-g,g,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Gn)===null?!1:Gn.x>=0&&Gn.y>=0&&Gn.x+Gn.y<=1}static getInterpolation(t,e,n,s,r,a,o,c){return this.getBarycoord(t,e,n,s,Gn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Gn.x),c.addScaledVector(a,Gn.y),c.addScaledVector(o,Gn.z),c)}static getInterpolatedAttribute(t,e,n,s,r,a){return va.setScalar(0),xa.setScalar(0),Ma.setScalar(0),va.fromBufferAttribute(t,e),xa.fromBufferAttribute(t,n),Ma.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(va,r.x),a.addScaledVector(xa,r.y),a.addScaledVector(Ma,r.z),a}static isFrontFacing(t,e,n,s){return yn.subVectors(n,e),kn.subVectors(t,e),yn.cross(kn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return yn.subVectors(this.c,this.b),kn.subVectors(this.a,this.b),yn.cross(kn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return mn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return mn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return mn.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return mn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return mn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,s=this.b,r=this.c;let a,o;Ni.subVectors(s,n),Ii.subVectors(r,n),ma.subVectors(t,n);const c=Ni.dot(ma),l=Ii.dot(ma);if(c<=0&&l<=0)return e.copy(n);ga.subVectors(t,s);const u=Ni.dot(ga),d=Ii.dot(ga);if(u>=0&&d<=u)return e.copy(s);const h=c*d-u*l;if(h<=0&&c>=0&&u<=0&&c-u>0)return a=c/(c-u),e.copy(n).addScaledVector(Ni,a);_a.subVectors(t,r);const f=Ni.dot(_a),g=Ii.dot(_a);if(g>=0&&f<=g)return e.copy(r);const v=f*l-c*g;if(v<=0&&l>=0&&g<=0)return o=l/(l-g),e.copy(n).addScaledVector(Ii,o);const p=u*g-f*d;if(p<=0&&d-u>=0&&f-g>=0)return Pl.subVectors(r,s),o=(d-u)/(d-u+(f-g)),e.copy(s).addScaledVector(Pl,o);const m=1/(p+v+h);return a=v*m,o=h*m,e.copy(n).addScaledVector(Ni,a).addScaledVector(Ii,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}class Ei{constructor(t=new F(1/0,1/0,1/0),e=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(bn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(bn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=bn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,bn):bn.fromBufferAttribute(r,a),bn.applyMatrix4(t.matrixWorld),this.expandByPoint(bn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),tr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),tr.copy(n.boundingBox)),tr.applyMatrix4(t.matrixWorld),this.union(tr)}const s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,bn),bn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(fs),er.subVectors(this.max,fs),Di.subVectors(t.a,fs),Ui.subVectors(t.b,fs),Fi.subVectors(t.c,fs),ni.subVectors(Ui,Di),ii.subVectors(Fi,Ui),di.subVectors(Di,Fi);let e=[0,-ni.z,ni.y,0,-ii.z,ii.y,0,-di.z,di.y,ni.z,0,-ni.x,ii.z,0,-ii.x,di.z,0,-di.x,-ni.y,ni.x,0,-ii.y,ii.x,0,-di.y,di.x,0];return!Sa(e,Di,Ui,Fi,er)||(e=[1,0,0,0,1,0,0,0,1],!Sa(e,Di,Ui,Fi,er))?!1:(nr.crossVectors(ni,ii),e=[nr.x,nr.y,nr.z],Sa(e,Di,Ui,Fi,er))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,bn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(bn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Hn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Hn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Hn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Hn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Hn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Hn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Hn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Hn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Hn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const Hn=[new F,new F,new F,new F,new F,new F,new F,new F],bn=new F,tr=new Ei,Di=new F,Ui=new F,Fi=new F,ni=new F,ii=new F,di=new F,fs=new F,er=new F,nr=new F,pi=new F;function Sa(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){pi.fromArray(i,r);const o=s.x*Math.abs(pi.x)+s.y*Math.abs(pi.y)+s.z*Math.abs(pi.z),c=t.dot(pi),l=e.dot(pi),u=n.dot(pi);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>o)return!1}return!0}const Fe=new F,ir=new At;let of=0;class an extends bi{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:of++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=eu,this.updateRanges=[],this.gpuType=An,this.version=0,this._normalizationScale=t!==void 0?Zr(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)ir.fromBufferAttribute(this,e),ir.applyMatrix3(t),this.setXY(e,ir.x,ir.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Fe.fromBufferAttribute(this,e),Fe.applyMatrix3(t),this.setXYZ(e,Fe.x,Fe.y,Fe.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Fe.fromBufferAttribute(this,e),Fe.applyMatrix4(t),this.setXYZ(e,Fe.x,Fe.y,Fe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Fe.fromBufferAttribute(this,e),Fe.applyNormalMatrix(t),this.setXYZ(e,Fe.x,Fe.y,Fe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Fe.fromBufferAttribute(this,e),Fe.transformDirection(t),this.setXYZ(e,Fe.x,Fe.y,Fe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){const e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):qo(t,this.array)}_normalize(t){const e=this._normalizationScale;return e!==void 0?Math.round(t*e):Yo(t,this.array)}}class ou extends an{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class lu extends an{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class me extends an{constructor(t,e,n){super(new Float32Array(t),e,n)}}const lf=new Ei,ds=new F,ya=new F;class Xs{constructor(t=new F,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):lf.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ds.subVectors(t,this.center);const e=ds.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(ds,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(ya.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ds.copy(t.center).add(ya)),this.expandByPoint(ds.copy(t.center).sub(ya))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}let cf=0;const dn=new we,ba=new Te,Oi=new F,un=new Ei,ps=new Ei,We=new F;class Oe extends bi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:cf++}),this.uuid=$n(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Th(t)?lu:ou)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new le().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return dn.makeRotationFromQuaternion(t),this.applyMatrix4(dn),this}rotateX(t){return dn.makeRotationX(t),this.applyMatrix4(dn),this}rotateY(t){return dn.makeRotationY(t),this.applyMatrix4(dn),this}rotateZ(t){return dn.makeRotationZ(t),this.applyMatrix4(dn),this}translate(t,e,n){return dn.makeTranslation(t,e,n),this.applyMatrix4(dn),this}scale(t,e,n){return dn.makeScale(t,e,n),this.applyMatrix4(dn),this}lookAt(t){return ba.lookAt(t),ba.updateMatrix(),this.applyMatrix4(ba.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Oi).negate(),this.translate(Oi.x,Oi.y,Oi.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let s=0,r=t.length;s<r;s++){const a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new me(n,3))}else{const n=Math.min(t.length,e.count);for(let s=0;s<n;s++){const r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&ae("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ei);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Me("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){const r=e[n];un.setFromBufferAttribute(r),this.morphTargetsRelative?(We.addVectors(this.boundingBox.min,un.min),this.boundingBox.expandByPoint(We),We.addVectors(this.boundingBox.max,un.max),this.boundingBox.expandByPoint(We)):(this.boundingBox.expandByPoint(un.min),this.boundingBox.expandByPoint(un.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Me('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Xs);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Me("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new F,1/0);return}if(t){const n=this.boundingSphere.center;if(un.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){const o=e[r];ps.setFromBufferAttribute(o),this.morphTargetsRelative?(We.addVectors(un.min,ps.min),un.expandByPoint(We),We.addVectors(un.max,ps.max),un.expandByPoint(We)):(un.expandByPoint(ps.min),un.expandByPoint(ps.max))}un.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)We.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(We));if(e)for(let r=0,a=e.length;r<a;r++){const o=e[r],c=this.morphTargetsRelative;for(let l=0,u=o.count;l<u;l++)We.fromBufferAttribute(o,l),c&&(Oi.fromBufferAttribute(t,l),We.add(Oi)),s=Math.max(s,n.distanceToSquared(We))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Me('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Me("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,s=e.normal,r=e.uv;let a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new an(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));const o=[],c=[],l=new Uint8Array(n.count);for(let D=0;D<n.count;D++)o[D]=new F,c[D]=new F;const u=new F,d=new F,h=new F,f=new At,g=new At,v=new At,p=new F,m=new F;function _(D,P,L){l[D]=l[P]=l[L]=1,u.fromBufferAttribute(n,D),d.fromBufferAttribute(n,P),h.fromBufferAttribute(n,L),f.fromBufferAttribute(r,D),g.fromBufferAttribute(r,P),v.fromBufferAttribute(r,L),d.sub(u),h.sub(u),g.sub(f),v.sub(f);const I=1/(g.x*v.y-v.x*g.y);isFinite(I)&&(p.copy(d).multiplyScalar(v.y).addScaledVector(h,-g.y).multiplyScalar(I),m.copy(h).multiplyScalar(g.x).addScaledVector(d,-v.x).multiplyScalar(I),o[D].add(p),o[P].add(p),o[L].add(p),c[D].add(m),c[P].add(m),c[L].add(m))}let b=this.groups;b.length===0&&(b=[{start:0,count:t.count}]);for(let D=0,P=b.length;D<P;++D){const L=b[D],I=L.start,Y=L.count;for(let N=I,V=I+Y;N<V;N+=3)_(t.getX(N+0),t.getX(N+1),t.getX(N+2))}const M=new F,A=new F,w=new F,x=new F;function y(D){w.fromBufferAttribute(s,D),x.copy(w);const P=o[D];M.copy(P),M.sub(w.multiplyScalar(w.dot(P))).normalize(),A.crossVectors(x,P);const I=A.dot(c[D])<0?-1:1;a.setXYZW(D,M.x,M.y,M.z,I)}for(let D=0,P=n.count;D<P;++D)l[D]&&y(D);this._transformed=!0}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new an(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let h=0,f=n.count;h<f;h++)n.setXYZ(h,0,0,0);const s=new F,r=new F,a=new F,o=new F,c=new F,l=new F,u=new F,d=new F;if(t)for(let h=0,f=t.count;h<f;h+=3){const g=t.getX(h+0),v=t.getX(h+1),p=t.getX(h+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,v),a.fromBufferAttribute(e,p),u.subVectors(a,r),d.subVectors(s,r),u.cross(d),o.fromBufferAttribute(n,g),c.fromBufferAttribute(n,v),l.fromBufferAttribute(n,p),o.add(u),c.add(u),l.add(u),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(v,c.x,c.y,c.z),n.setXYZ(p,l.x,l.y,l.z)}else for(let h=0,f=e.count;h<f;h+=3)s.fromBufferAttribute(e,h+0),r.fromBufferAttribute(e,h+1),a.fromBufferAttribute(e,h+2),u.subVectors(a,r),d.subVectors(s,r),u.cross(d),n.setXYZ(h+0,u.x,u.y,u.z),n.setXYZ(h+1,u.x,u.y,u.z),n.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)We.fromBufferAttribute(t,e),We.normalize(),t.setXYZ(e,We.x,We.y,We.z)}toNonIndexed(){function t(o,c){const l=o.array,u=o.itemSize,d=o.normalized,h=new l.constructor(c.length*u);let f=0,g=0;for(let v=0,p=c.length;v<p;v++){o.isInterleavedBufferAttribute?f=c[v]*o.data.stride+o.offset:f=c[v]*u;for(let m=0;m<u;m++)h[g++]=l[f++]}return new an(h,u,d)}if(this.index===null)return ae("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Oe,n=this.index.array,s=this.attributes;for(const o in s){const c=s[o],l=t(c,n);e.setAttribute(o,l)}const r=this.morphAttributes;for(const o in r){const c=[],l=r[o];for(let u=0,d=l.length;u<d;u++){const h=l[u],f=t(h,n);c.push(f)}e.morphAttributes[o]=c}e.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,c=a.length;o<c;o++){const l=a[o];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const c in n){const l=n[c];t.data.attributes[c]=l.toJSON(t.data)}const s={};let r=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],u=[];for(let d=0,h=l.length;d<h;d++){const f=l[d];u.push(f.toJSON(t.data))}u.length>0&&(s[c]=u,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone());const s=t.attributes;for(const l in s){const u=s[l];this.setAttribute(l,u.clone(e))}const r=t.morphAttributes;for(const l in r){const u=[],d=r[l];for(let h=0,f=d.length;h<f;h++)u.push(d[h].clone(e));this.morphAttributes[l]=u}this.morphTargetsRelative=t.morphTargetsRelative;const a=t.groups;for(let l=0,u=a.length;l<u;l++){const d=a[l];this.addGroup(d.start,d.count,d.materialIndex)}const o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());const c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}class uf{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=eu,this.updateRanges=[],this.version=0,this.uuid=$n()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});const e=Ll(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);const n=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});const e=Ll(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));const n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}}function Ll(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=$n()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}const tn=new F;class Hr{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s,this._normalizationScale=t!==void 0?Zr(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)tn.fromBufferAttribute(this,e),tn.applyMatrix4(t),this.setXYZ(e,tn.x,tn.y,tn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)tn.fromBufferAttribute(this,e),tn.applyNormalMatrix(t),this.setXYZ(e,tn.x,tn.y,tn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)tn.fromBufferAttribute(this,e),tn.transformDirection(t),this.setXYZ(e,tn.x,tn.y,tn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){Gr("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new an(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new Hr(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){Gr("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){const e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):qo(t,this.data.array)}_normalize(t){const e=this._normalizationScale;return e!==void 0?Math.round(t*e):Yo(t,this.data.array)}}const Ea=new F,hf=new F,ff=new le;class ai{constructor(t=new F(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const s=Ea.subVectors(n,e).cross(hf.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){const s=t.delta(Ea),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||ff.getNormalMatrix(t),s=this.coplanarPoint(Ea).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}}let df=0;class wi extends bi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:df++}),this.uuid=$n(),this.name="",this.type="Material",this.blending=As,this.side=vi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Oc,this.blendDst=Bc,this.blendEquation=Yi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Kt(0,0,0),this.blendAlpha=0,this.depthFunc=Ns,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Sh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=aa,this.stencilZFail=aa,this.stencilZPass=aa,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){ae(`Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){ae(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const a=[];for(const o in r){const c=r[o];delete c.metadata,a.push(c)}return a}if(e){const r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Kt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new ai().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new At().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new At().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class cu extends wi{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Kt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let Bi;const ms=new F,zi=new F,ki=new F,Gi=new At,gs=new At,uu=new we,sr=new F,_s=new F,rr=new F,Nl=new At,wa=new At,Il=new At;class pf extends Te{constructor(t=new cu){if(super(),this.isSprite=!0,this.type="Sprite",Bi===void 0){Bi=new Oe;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new uf(e,5);Bi.setIndex([0,1,2,0,2,3]),Bi.setAttribute("position",new Hr(n,3,0,!1)),Bi.setAttribute("uv",new Hr(n,2,3,!1))}this.geometry=Bi,this.material=t,this.center=new At(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&Me('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),zi.setFromMatrixScale(this.matrixWorld),uu.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),ki.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&zi.multiplyScalar(-ki.z);const n=this.material.rotation;let s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));const a=this.center;ar(sr.set(-.5,-.5,0),ki,a,zi,s,r),ar(_s.set(.5,-.5,0),ki,a,zi,s,r),ar(rr.set(.5,.5,0),ki,a,zi,s,r),Nl.set(0,0),wa.set(1,0),Il.set(1,1);let o=t.ray.intersectTriangle(sr,_s,rr,!1,ms);if(o===null&&(ar(_s.set(-.5,.5,0),ki,a,zi,s,r),wa.set(0,1),o=t.ray.intersectTriangle(sr,rr,_s,!1,ms),o===null))return;const c=t.ray.origin.distanceTo(ms);c<t.near||c>t.far||e.push({distance:c,point:ms.clone(),uv:mn.getInterpolation(ms,sr,_s,rr,Nl,wa,Il,new At),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}toJSON(t){const e=super.toJSON(t);return e.object.center=this.center.toArray(),e}}function ar(i,t,e,n,s,r){Gi.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(gs.x=r*Gi.x-s*Gi.y,gs.y=s*Gi.x+r*Gi.y):gs.copy(Gi),i.copy(t),i.x+=gs.x,i.y+=gs.y,i.applyMatrix4(uu)}const Vn=new F,Aa=new F,or=new F,lr=new F;class mf{constructor(t=new F,e=new F(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Vn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Vn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Vn.copy(this.origin).addScaledVector(this.direction,e),Vn.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Aa.copy(t).add(e).multiplyScalar(.5),or.copy(e).sub(t).normalize(),lr.copy(this.origin).sub(Aa);const r=t.distanceTo(e)*.5,a=-this.direction.dot(or),o=lr.dot(this.direction),c=-lr.dot(or),l=lr.lengthSq(),u=Math.abs(1-a*a);let d,h,f,g;if(u>0)if(d=a*c-o,h=a*o-c,g=r*u,d>=0)if(h>=-g)if(h<=g){const v=1/u;d*=v,h*=v,f=d*(d+a*h+2*o)+h*(a*d+h+2*c)+l}else h=r,d=Math.max(0,-(a*h+o)),f=-d*d+h*(h+2*c)+l;else h=-r,d=Math.max(0,-(a*h+o)),f=-d*d+h*(h+2*c)+l;else h<=-g?(d=Math.max(0,-(-a*r+o)),h=d>0?-r:Math.min(Math.max(-r,-c),r),f=-d*d+h*(h+2*c)+l):h<=g?(d=0,h=Math.min(Math.max(-r,-c),r),f=h*(h+2*c)+l):(d=Math.max(0,-(a*r+o)),h=d>0?r:Math.min(Math.max(-r,-c),r),f=-d*d+h*(h+2*c)+l);else h=a>0?-r:r,d=Math.max(0,-(a*h+o)),f=-d*d+h*(h+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(Aa).addScaledVector(or,h),f}intersectSphere(t,e){if(t.radius<0)return null;Vn.subVectors(t.center,this.origin);const n=Vn.dot(this.direction),s=Vn.dot(Vn)-n*n,r=t.radius*t.radius;if(s>r)return null;const a=Math.sqrt(r-s),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,c;const l=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,h=this.origin;return l>=0?(n=(t.min.x-h.x)*l,s=(t.max.x-h.x)*l):(n=(t.max.x-h.x)*l,s=(t.min.x-h.x)*l),u>=0?(r=(t.min.y-h.y)*u,a=(t.max.y-h.y)*u):(r=(t.max.y-h.y)*u,a=(t.min.y-h.y)*u),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(t.min.z-h.z)*d,c=(t.max.z-h.z)*d):(o=(t.max.z-h.z)*d,c=(t.min.z-h.z)*d),n>c||o>s)||((o>n||n!==n)&&(n=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Vn)!==null}intersectTriangle(t,e,n,s,r){const a=this.origin,o=this.direction,c=o.x,l=o.y,u=o.z,d=t.x-a.x,h=t.y-a.y,f=t.z-a.z,g=e.x-a.x,v=e.y-a.y,p=e.z-a.z,m=n.x-a.x,_=n.y-a.y,b=n.z-a.z,M=Math.abs(c),A=Math.abs(l),w=Math.abs(u);let x,y,D,P,L,I,Y,N,V,Q,H,at;if(M>=A&&M>=w?(D=c,I=d,V=g,at=m,c>=0?(x=l,y=u,P=h,L=f,Y=v,N=p,Q=_,H=b):(x=u,y=l,P=f,L=h,Y=p,N=v,Q=b,H=_)):A>=w?(D=l,I=h,V=v,at=_,l>=0?(x=u,y=c,P=f,L=d,Y=p,N=g,Q=b,H=m):(x=c,y=u,P=d,L=f,Y=g,N=p,Q=m,H=b)):(D=u,I=f,V=p,at=b,u>=0?(x=c,y=l,P=d,L=h,Y=g,N=v,Q=m,H=_):(x=l,y=c,P=h,L=d,Y=v,N=g,Q=_,H=m)),D===0)return null;const j=x/D,lt=y/D,st=1/D,xt=P-j*I,zt=L-lt*I,G=Y-j*V,ht=N-lt*V,X=Q-j*at,T=H-lt*at,R=X*ht-T*G,k=xt*T-zt*X,J=G*zt-ht*xt;if(s){if(R<0||k<0||J<0)return null}else if((R<0||k<0||J<0)&&(R>0||k>0||J>0))return null;const W=R+k+J;if(W===0)return null;const et=st*(R*I+k*V+J*at);return(W>0?et<0:et>0)?null:this.at(et/W,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Jo extends wi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Kt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Yn,this.combine=Fo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Dl=new we,mi=new mf,cr=new Xs,Ul=new F,ur=new F,hr=new F,fr=new F,Ta=new F,dr=new F,Fl=new F,pr=new F;class ze extends Te{constructor(t=new Oe,e=new Jo){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);const o=this.morphTargetInfluences;if(r&&o){dr.set(0,0,0);for(let c=0,l=r.length;c<l;c++){const u=o[c],d=r[c];u!==0&&(Ta.fromBufferAttribute(d,t),a?dr.addScaledVector(Ta,u):dr.addScaledVector(Ta.sub(e),u))}e.add(dr)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),cr.copy(n.boundingSphere),cr.applyMatrix4(r),mi.copy(t.ray).recast(t.near),!(cr.containsPoint(mi.origin)===!1&&(mi.intersectSphere(cr,Ul)===null||mi.origin.distanceToSquared(Ul)>(t.far-t.near)**2))&&(Dl.copy(r).invert(),mi.copy(t.ray).applyMatrix4(Dl),!(n.boundingBox!==null&&mi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,mi)))}_computeIntersections(t,e,n){let s;const r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,u=r.attributes.uv1,d=r.attributes.normal,h=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,v=h.length;g<v;g++){const p=h[g],m=a[p.materialIndex],_=Math.max(p.start,f.start),b=Math.min(o.count,Math.min(p.start+p.count,f.start+f.count));for(let M=_,A=b;M<A;M+=3){const w=o.getX(M),x=o.getX(M+1),y=o.getX(M+2);s=mr(this,m,t,n,l,u,d,w,x,y),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{const g=Math.max(0,f.start),v=Math.min(o.count,f.start+f.count);for(let p=g,m=v;p<m;p+=3){const _=o.getX(p),b=o.getX(p+1),M=o.getX(p+2);s=mr(this,a,t,n,l,u,d,_,b,M),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let g=0,v=h.length;g<v;g++){const p=h[g],m=a[p.materialIndex],_=Math.max(p.start,f.start),b=Math.min(c.count,Math.min(p.start+p.count,f.start+f.count));for(let M=_,A=b;M<A;M+=3){const w=M,x=M+1,y=M+2;s=mr(this,m,t,n,l,u,d,w,x,y),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{const g=Math.max(0,f.start),v=Math.min(c.count,f.start+f.count);for(let p=g,m=v;p<m;p+=3){const _=p,b=p+1,M=p+2;s=mr(this,a,t,n,l,u,d,_,b,M),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}}}function gf(i,t,e,n,s,r,a,o){let c;if(t.side===rn?c=n.intersectTriangle(a,r,s,!0,o):c=n.intersectTriangle(s,r,a,t.side===vi,o),c===null)return null;pr.copy(o),pr.applyMatrix4(i.matrixWorld);const l=e.ray.origin.distanceTo(pr);return l<e.near||l>e.far?null:{distance:l,point:pr.clone(),object:i}}function mr(i,t,e,n,s,r,a,o,c,l){i.getVertexPosition(o,ur),i.getVertexPosition(c,hr),i.getVertexPosition(l,fr);const u=gf(i,t,e,n,ur,hr,fr,Fl);if(u){const d=new F;mn.getBarycoord(Fl,ur,hr,fr,d),s&&(u.uv=mn.getInterpolatedAttribute(s,o,c,l,d,new At)),r&&(u.uv1=mn.getInterpolatedAttribute(r,o,c,l,d,new At)),a&&(u.normal=mn.getInterpolatedAttribute(a,o,c,l,d,new F),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));const h={a:o,b:c,c:l,normal:new F,materialIndex:0};mn.getNormal(ur,hr,fr,h.normal),u.face=h,u.barycoord=d}return u}class hu extends je{constructor(t=null,e=1,n=1,s,r,a,o,c,l=Ze,u=Ze,d,h){super(null,a,o,c,l,u,s,r,d,h),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Ol extends an{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const Hi=new we,Bl=new we,gr=[],zl=new Ei,_f=new we,vs=new ze,xs=new Xs;class Qe extends ze{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Ol(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,_f)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Ei),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Hi),zl.copy(t.boundingBox).applyMatrix4(Hi),this.boundingBox.union(zl)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Xs),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Hi),xs.copy(t.boundingSphere).applyMatrix4(Hi),this.boundingSphere.union(xs)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){const n=this.matrixWorld,s=this.count;if(vs.geometry=this.geometry,vs.material=this.material,vs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),xs.copy(this.boundingSphere),xs.applyMatrix4(n),t.ray.intersectsSphere(xs)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Hi),Bl.multiplyMatrices(n,Hi),vs.matrixWorld=Bl,vs.raycast(t,gr);for(let a=0,o=gr.length;a<o;a++){const c=gr[a];c.instanceId=r,c.object=this,e.push(c)}gr.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Ol(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){const n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new hu(new Float32Array(s*this.count),s,this.count,Go,An));const r=this.morphTexture.source.data.data;let a=0;for(let l=0;l<n.length;l++)a+=n[l];const o=this.geometry.morphTargetsRelative?1:1-a,c=s*t;return r[c]=o,r.set(n,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const gi=new Xs,vf=new At(.5,.5),_r=new F;class Bs{constructor(t=new ai,e=new ai,n=new ai,s=new ai,r=new ai,a=new ai){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){const o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Tn,n=!1){const s=this.planes,r=t.elements,a=r[0],o=r[1],c=r[2],l=r[3],u=r[4],d=r[5],h=r[6],f=r[7],g=r[8],v=r[9],p=r[10],m=r[11],_=r[12],b=r[13],M=r[14],A=r[15];if(s[0].setComponents(l-a,f-u,m-g,A-_).normalize(),s[1].setComponents(l+a,f+u,m+g,A+_).normalize(),s[2].setComponents(l+o,f+d,m+v,A+b).normalize(),s[3].setComponents(l-o,f-d,m-v,A-b).normalize(),n)s[4].setComponents(c,h,p,M).normalize(),s[5].setComponents(l-c,f-h,m-p,A-M).normalize();else if(s[4].setComponents(l-c,f-h,m-p,A-M).normalize(),e===Tn)s[5].setComponents(l+c,f+h,m+p,A+M).normalize();else if(e===Fs)s[5].setComponents(c,h,p,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),gi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),gi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(gi)}intersectsSprite(t){gi.center.set(0,0,0);const e=vf.distanceTo(t.center);return gi.radius=.7071067811865476+e,gi.applyMatrix4(t.matrixWorld),this.intersectsSphere(gi)}intersectsSphere(t){const e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const s=e[n];if(_r.x=s.normal.x>0?t.max.x:t.min.x,_r.y=s.normal.y>0?t.max.y:t.min.y,_r.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(_r)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const kl=new we;class Ko{constructor(){this.coordinateSystem=Tn,this._frustums=[],this._count=0}setFromArrayCamera(t){const e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){const r=e[s];kl.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Bs),n[s].setFromProjectionMatrix(kl,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;const e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Bs),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new Ko().copy(this)}}class fu extends je{constructor(t=[],e=ts,n,s,r,a,o,c,l,u){super(t,e,n,s,r,a,o,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class qs extends je{constructor(t,e,n,s,r,a,o,c,l){super(t,e,n,s,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class ns extends je{constructor(t,e,n=In,s,r,a,o=Ze,c=Ze,l,u=ui,d=1){if(u!==ui&&u!==ci)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const h={width:t,height:e,depth:d};super(h,s,r,a,o,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new $o(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}}class du extends ns{constructor(t,e=In,n=ts,s,r,a=Ze,o=Ze,c,l=ui){const u={width:t,height:t,depth:1},d=[u,u,u,u,u,u];super(t,t,e,n,s,r,a,o,c,l),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}}class pu extends je{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class ls extends Oe{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};const o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);const c=[],l=[],u=[],d=[];let h=0,f=0;g("z","y","x",-1,-1,n,e,t,a,r,0),g("z","y","x",1,-1,n,e,-t,a,r,1),g("x","z","y",1,1,t,n,e,s,a,2),g("x","z","y",1,-1,t,n,-e,s,a,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new me(l,3)),this.setAttribute("normal",new me(u,3)),this.setAttribute("uv",new me(d,2));function g(v,p,m,_,b,M,A,w,x,y,D){const P=M/x,L=A/y,I=M/2,Y=A/2,N=w/2,V=x+1,Q=y+1;let H=0,at=0;const j=new F;for(let lt=0;lt<Q;lt++){const st=lt*L-Y;for(let xt=0;xt<V;xt++){const zt=xt*P-I;j[v]=zt*_,j[p]=st*b,j[m]=N,l.push(j.x,j.y,j.z),j[v]=0,j[p]=0,j[m]=w>0?1:-1,u.push(j.x,j.y,j.z),d.push(xt/x),d.push(1-lt/y),H+=1}}for(let lt=0;lt<y;lt++)for(let st=0;st<x;st++){const xt=h+st+V*lt,zt=h+st+V*(lt+1),G=h+(st+1)+V*(lt+1),ht=h+(st+1)+V*lt;c.push(xt,zt,ht),c.push(zt,G,ht),at+=6}o.addGroup(f,at,D),f+=at,h+=H}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ls(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}class Vr extends Oe{constructor(t=1,e=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:s,heightSegments:r},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));const a=[],o=[],c=[],l=[],u=e/2,d=Math.PI/2*t,h=e,f=2*d+h,g=n*2+r,v=s+1,p=new F,m=new F;for(let _=0;_<=g;_++){let b=0,M=0,A=0,w=0;if(_<=n){const D=_/n,P=D*Math.PI/2;M=-u-t*Math.cos(P),A=t*Math.sin(P),w=-t*Math.cos(P),b=D*d}else if(_<=n+r){const D=(_-n)/r;M=-u+D*e,A=t,w=0,b=d+D*h}else{const D=(_-n-r)/n,P=D*Math.PI/2;M=u+t*Math.sin(P),A=t*Math.cos(P),w=t*Math.sin(P),b=d+h+D*d}const x=Math.max(0,Math.min(1,b/f));let y=0;_===0?y=.5/s:_===g&&(y=-.5/s);for(let D=0;D<=s;D++){const P=D/s,L=P*Math.PI*2,I=Math.sin(L),Y=Math.cos(L);m.x=-A*Y,m.y=M,m.z=A*I,o.push(m.x,m.y,m.z),p.set(-A*Y,w,A*I),p.normalize(),c.push(p.x,p.y,p.z),l.push(P+y,x)}if(_>0){const D=(_-1)*v;for(let P=0;P<s;P++){const L=D+P,I=D+P+1,Y=_*v+P,N=_*v+P+1;a.push(L,I,Y),a.push(I,N,Y)}}}this.setIndex(a),this.setAttribute("position",new me(o,3)),this.setAttribute("normal",new me(c,3)),this.setAttribute("uv",new me(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Vr(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}}class Ys extends Oe{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};const l=this;s=Math.floor(s),r=Math.floor(r);const u=[],d=[],h=[],f=[];let g=0;const v=[],p=n/2;let m=0;_(),a===!1&&(t>0&&b(!0),e>0&&b(!1)),this.setIndex(u),this.setAttribute("position",new me(d,3)),this.setAttribute("normal",new me(h,3)),this.setAttribute("uv",new me(f,2));function _(){const M=new F,A=new F;let w=0;const x=(e-t)/n;for(let y=0;y<=r;y++){const D=[],P=y/r,L=P*(e-t)+t;for(let I=0;I<=s;I++){const Y=I/s,N=Y*c+o,V=Math.sin(N),Q=Math.cos(N);A.x=L*V,A.y=-P*n+p,A.z=L*Q,d.push(A.x,A.y,A.z),M.set(V,x,Q).normalize(),h.push(M.x,M.y,M.z),f.push(Y,1-P),D.push(g++)}v.push(D)}for(let y=0;y<s;y++)for(let D=0;D<r;D++){const P=v[D][y],L=v[D+1][y],I=v[D+1][y+1],Y=v[D][y+1];(t>0||D!==0)&&(u.push(P,L,Y),w+=3),(e>0||D!==r-1)&&(u.push(L,I,Y),w+=3)}l.addGroup(m,w,0),m+=w}function b(M){const A=g,w=new At,x=new F;let y=0;const D=M===!0?t:e,P=M===!0?1:-1;for(let I=1;I<=s;I++)d.push(0,p*P,0),h.push(0,P,0),f.push(.5,.5),g++;const L=g;for(let I=0;I<=s;I++){const N=I/s*c+o,V=Math.cos(N),Q=Math.sin(N);x.x=D*Q,x.y=p*P,x.z=D*V,d.push(x.x,x.y,x.z),h.push(0,P,0),w.x=V*.5+.5,w.y=Q*.5*P+.5,f.push(w.x,w.y),g++}for(let I=0;I<s;I++){const Y=A+I,N=L+I;M===!0?u.push(N,N+1,Y):u.push(N+1,N,Y),y+=3}l.addGroup(m,y,M===!0?1:2),m+=y}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ys(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Qo extends Ys{constructor(t=1,e=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new Qo(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class jo extends Oe{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};const r=[],a=[];o(s),l(n),u(),this.setAttribute("position",new me(r,3)),this.setAttribute("normal",new me(r.slice(),3)),this.setAttribute("uv",new me(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(_){const b=new F,M=new F,A=new F;for(let w=0;w<e.length;w+=3)f(e[w+0],b),f(e[w+1],M),f(e[w+2],A),c(b,M,A,_)}function c(_,b,M,A){const w=A+1,x=[];for(let y=0;y<=w;y++){x[y]=[];const D=_.clone().lerp(M,y/w),P=b.clone().lerp(M,y/w),L=w-y;for(let I=0;I<=L;I++)I===0&&y===w?x[y][I]=D:x[y][I]=D.clone().lerp(P,I/L)}for(let y=0;y<w;y++)for(let D=0;D<2*(w-y)-1;D++){const P=Math.floor(D/2);D%2===0?(h(x[y][P+1]),h(x[y+1][P]),h(x[y][P])):(h(x[y][P+1]),h(x[y+1][P+1]),h(x[y+1][P]))}}function l(_){const b=new F;for(let M=0;M<r.length;M+=3)b.x=r[M+0],b.y=r[M+1],b.z=r[M+2],b.normalize().multiplyScalar(_),r[M+0]=b.x,r[M+1]=b.y,r[M+2]=b.z}function u(){const _=new F;for(let b=0;b<r.length;b+=3){_.x=r[b+0],_.y=r[b+1],_.z=r[b+2];const M=p(_)/2/Math.PI+.5,A=m(_)/Math.PI+.5;a.push(M,1-A)}g(),d()}function d(){for(let _=0;_<a.length;_+=6){const b=a[_+0],M=a[_+2],A=a[_+4],w=Math.max(b,M,A),x=Math.min(b,M,A);w>.9&&x<.1&&(b<.2&&(a[_+0]+=1),M<.2&&(a[_+2]+=1),A<.2&&(a[_+4]+=1))}}function h(_){r.push(_.x,_.y,_.z)}function f(_,b){const M=_*3;b.x=t[M+0],b.y=t[M+1],b.z=t[M+2]}function g(){const _=new F,b=new F,M=new F,A=new F,w=new At,x=new At,y=new At;for(let D=0,P=0;D<r.length;D+=9,P+=6){_.set(r[D+0],r[D+1],r[D+2]),b.set(r[D+3],r[D+4],r[D+5]),M.set(r[D+6],r[D+7],r[D+8]),w.set(a[P+0],a[P+1]),x.set(a[P+2],a[P+3]),y.set(a[P+4],a[P+5]),A.copy(_).add(b).add(M).divideScalar(3);const L=p(A);v(w,P+0,_,L),v(x,P+2,b,L),v(y,P+4,M,L)}}function v(_,b,M,A){A<0&&_.x===1&&(a[b]=_.x-1),M.x===0&&M.z===0&&(a[b]=A/2/Math.PI+.5)}function p(_){return Math.atan2(_.z,-_.x)}function m(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new jo(t.vertices,t.indices,t.radius,t.detail)}}class Un{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){ae("Curve: .getPoint() not implemented.")}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const n=this.getLengths();let s=0;const r=n.length;let a;e?a=e:a=t*n[r-1];let o=0,c=r-1,l;for(;o<=c;)if(s=Math.floor(o+(c-o)/2),l=n[s]-a,l<0)o=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===a)return s/(r-1);const u=n[s],h=n[s+1]-u,f=(a-u)/h;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);const a=this.getPoint(s),o=this.getPoint(r),c=e||(a.isVector2?new At:new F);return c.copy(o).sub(a).normalize(),c}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){const n=new F,s=[],r=[],a=[],o=new F,c=new we;for(let f=0;f<=t;f++){const g=f/t;s[f]=this.getTangentAt(g,new F)}r[0]=new F,a[0]=new F;let l=Number.MAX_VALUE;const u=Math.abs(s[0].x),d=Math.abs(s[0].y),h=Math.abs(s[0].z);u<=l&&(l=u,n.set(1,0,0)),d<=l&&(l=d,n.set(0,1,0)),h<=l&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();const g=Math.acos(de(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(c.makeRotationAxis(o,g))}a[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(de(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(f=-f);for(let g=1;g<=t;g++)r[g].applyMatrix4(c.makeRotationAxis(s[g],f*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){const t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}}class tl extends Un{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=c}getPoint(t,e=new At){const n=e,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);const o=this.aStartAngle+t*r;let c=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const u=Math.cos(this.aRotation),d=Math.sin(this.aRotation),h=c-this.aX,f=l-this.aY;c=h*u-f*d+this.aX,l=h*d+f*u+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class xf extends tl{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}}function el(){let i=0,t=0,e=0,n=0;function s(r,a,o,c){i=r,t=o,e=-3*r+3*a-2*o-c,n=2*r-2*a+o+c}return{initCatmullRom:function(r,a,o,c,l){s(a,o,l*(o-r),l*(c-a))},initNonuniformCatmullRom:function(r,a,o,c,l,u,d){let h=(a-r)/l-(o-r)/(l+u)+(o-a)/u,f=(o-a)/u-(c-a)/(u+d)+(c-o)/d;h*=u,f*=u,s(a,o,h,f)},calc:function(r){const a=r*r,o=a*r;return i+t*r+e*a+n*o}}}const Gl=new F,Hl=new F,Ra=new el,Ca=new el,Pa=new el;class zs extends Un{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new F){const n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t;let o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:c===0&&o===r-1&&(o=r-2,c=1);let l,u;this.closed||o>0?l=s[(o-1)%r]:(Hl.subVectors(s[0],s[1]).add(s[0]),l=Hl);const d=s[o%r],h=s[(o+1)%r];if(this.closed||o+2<r?u=s[(o+2)%r]:(Gl.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=Gl),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let g=Math.pow(l.distanceToSquared(d),f),v=Math.pow(d.distanceToSquared(h),f),p=Math.pow(h.distanceToSquared(u),f);v<1e-4&&(v=1),g<1e-4&&(g=v),p<1e-4&&(p=v),Ra.initNonuniformCatmullRom(l.x,d.x,h.x,u.x,g,v,p),Ca.initNonuniformCatmullRom(l.y,d.y,h.y,u.y,g,v,p),Pa.initNonuniformCatmullRom(l.z,d.z,h.z,u.z,g,v,p)}else this.curveType==="catmullrom"&&(Ra.initCatmullRom(l.x,d.x,h.x,u.x,this.tension),Ca.initCatmullRom(l.y,d.y,h.y,u.y,this.tension),Pa.initCatmullRom(l.z,d.z,h.z,u.z,this.tension));return n.set(Ra.calc(c),Ca.calc(c),Pa.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new F().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function Vl(i,t,e,n,s){const r=(n-t)*.5,a=(s-e)*.5,o=i*i,c=i*o;return(2*e-2*n+r+a)*c+(-3*e+3*n-2*r-a)*o+r*i+e}function Mf(i,t){const e=1-i;return e*e*t}function Sf(i,t){return 2*(1-i)*i*t}function yf(i,t){return i*i*t}function Cs(i,t,e,n){return Mf(i,t)+Sf(i,e)+yf(i,n)}function bf(i,t){const e=1-i;return e*e*e*t}function Ef(i,t){const e=1-i;return 3*e*e*i*t}function wf(i,t){return 3*(1-i)*i*i*t}function Af(i,t){return i*i*i*t}function Ps(i,t,e,n,s){return bf(i,t)+Ef(i,e)+wf(i,n)+Af(i,s)}class mu extends Un{constructor(t=new At,e=new At,n=new At,s=new At){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new At){const n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Ps(t,s.x,r.x,a.x,o.x),Ps(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Tf extends Un{constructor(t=new F,e=new F,n=new F,s=new F){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new F){const n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Ps(t,s.x,r.x,a.x,o.x),Ps(t,s.y,r.y,a.y,o.y),Ps(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class gu extends Un{constructor(t=new At,e=new At){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new At){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new At){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Rf extends Un{constructor(t=new F,e=new F){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new F){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new F){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class _u extends Un{constructor(t=new At,e=new At,n=new At){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new At){const n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Cs(t,s.x,r.x,a.x),Cs(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class vu extends Un{constructor(t=new F,e=new F,n=new F){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new F){const n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Cs(t,s.x,r.x,a.x),Cs(t,s.y,r.y,a.y),Cs(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class nl extends Un{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new At){const n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,c=s[a===0?a:a-1],l=s[a],u=s[a>s.length-2?s.length-1:a+1],d=s[a>s.length-3?s.length-1:a+2];return n.set(Vl(o,c.x,l.x,u.x,d.x),Vl(o,c.y,l.y,u.y,d.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new At().fromArray(s))}return this}}var Wr=Object.freeze({__proto__:null,ArcCurve:xf,CatmullRomCurve3:zs,CubicBezierCurve:mu,CubicBezierCurve3:Tf,EllipseCurve:tl,LineCurve:gu,LineCurve3:Rf,QuadraticBezierCurve:_u,QuadraticBezierCurve3:vu,SplineCurve:nl});class Cf extends Un{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Wr[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=n){const a=s[r]-n,o=this.curves[r],c=o.getLength(),l=c===0?0:1-a/c;return o.getPointAt(l,e)}r++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let s=0,r=this.curves;s<r.length;s++){const a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,c=a.getPoints(o);for(let l=0;l<c.length;l++){const u=c[l];n&&n.equals(u)||(e.push(u),n=u)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(new Wr[s.type]().fromJSON(s))}return this.cacheLengths=null,this}}class Wl extends Cf{constructor(t){super(),this.type="Path",this.currentPoint=new At,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new gu(this.currentPoint.clone(),new At(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){const r=new _u(this.currentPoint.clone(),new At(t,e),new At(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){const o=new mu(this.currentPoint.clone(),new At(t,e),new At(n,s),new At(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new nl(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){const o=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+o,e+c,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,o,c){const l=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(t+l,e+u,n,s,r,a,o,c),this}absellipse(t,e,n,s,r,a,o,c){const l=new tl(t,e,n,s,r,a,o,c);if(this.curves.length>0){const d=l.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(l);const u=l.getPoint(1);return this.currentPoint.copy(u),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class Jr extends Wl{constructor(t){super(t),this.uuid=$n(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){const s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(new Wl().fromJSON(s))}return this}}function Pf(i,t,e=2){const n=t&&t.length,s=n?t[0]*e:i.length;let r=xu(i,0,s,e,!0);const a=[];if(!r||r.next===r.prev)return a;let o,c,l;if(n&&(r=Uf(i,t,r,e)),i.length>80*e){o=i[0],c=i[1];let u=o,d=c;for(let h=e;h<s;h+=e){const f=i[h],g=i[h+1];f<o&&(o=f),g<c&&(c=g),f>u&&(u=f),g>d&&(d=g)}l=Math.max(u-o,d-c),l=l!==0?32767/l:0}return ks(r,a,e,o,c,l,0),a}function xu(i,t,e,n,s){let r;if(s===qf(i,t,e,n)>0)for(let a=t;a<e;a+=n)r=Xl(a/n|0,i[a],i[a+1],r);else for(let a=e-n;a>=t;a-=n)r=Xl(a/n|0,i[a],i[a+1],r);return r&&is(r,r.next)&&(Hs(r),r=r.next),r}function Mi(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(is(e,e.next)||Ne(e.prev,e,e.next)===0)){if(Hs(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function ks(i,t,e,n,s,r,a){if(!i)return;!a&&r&&kf(i,n,s,r);let o=i;for(;i.prev!==i.next;){const c=i.prev,l=i.next;if(r?Nf(i,n,s,r):Lf(i)){t.push(c.i,i.i,l.i),Hs(i),i=l.next,o=l.next;continue}if(i=l,i===o){a?a===1?(i=If(Mi(i),t),ks(i,t,e,n,s,r,2)):a===2&&Df(i,t,e,n,s,r):ks(Mi(i),t,e,n,s,r,1);break}}}function Lf(i){const t=i.prev,e=i,n=i.next;if(Ne(t,e,n)>=0)return!1;const s=t.x,r=e.x,a=n.x,o=t.y,c=e.y,l=n.y,u=Math.min(s,r,a),d=Math.min(o,c,l),h=Math.max(s,r,a),f=Math.max(o,c,l);let g=n.next;for(;g!==t;){if(g.x>=u&&g.x<=h&&g.y>=d&&g.y<=f&&bs(s,o,r,c,a,l,g.x,g.y)&&Ne(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Nf(i,t,e,n){const s=i.prev,r=i,a=i.next;if(Ne(s,r,a)>=0)return!1;const o=s.x,c=r.x,l=a.x,u=s.y,d=r.y,h=a.y,f=Math.min(o,c,l),g=Math.min(u,d,h),v=Math.max(o,c,l),p=Math.max(u,d,h),m=Ro(f,g,t,e,n),_=Ro(v,p,t,e,n);let b=i.prevZ,M=i.nextZ;for(;b&&b.z>=m&&M&&M.z<=_;){if(b.x>=f&&b.x<=v&&b.y>=g&&b.y<=p&&b!==s&&b!==a&&bs(o,u,c,d,l,h,b.x,b.y)&&Ne(b.prev,b,b.next)>=0||(b=b.prevZ,M.x>=f&&M.x<=v&&M.y>=g&&M.y<=p&&M!==s&&M!==a&&bs(o,u,c,d,l,h,M.x,M.y)&&Ne(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;b&&b.z>=m;){if(b.x>=f&&b.x<=v&&b.y>=g&&b.y<=p&&b!==s&&b!==a&&bs(o,u,c,d,l,h,b.x,b.y)&&Ne(b.prev,b,b.next)>=0)return!1;b=b.prevZ}for(;M&&M.z<=_;){if(M.x>=f&&M.x<=v&&M.y>=g&&M.y<=p&&M!==s&&M!==a&&bs(o,u,c,d,l,h,M.x,M.y)&&Ne(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function If(i,t){let e=i;do{const n=e.prev,s=e.next.next;!is(n,s)&&Su(n,e,e.next,s)&&Gs(n,s)&&Gs(s,n)&&(t.push(n.i,e.i,s.i),Hs(e),Hs(e.next),e=i=s),e=e.next}while(e!==i);return Mi(e)}function Df(i,t,e,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Vf(a,o)){let c=yu(a,o);a=Mi(a,a.next),c=Mi(c,c.next),ks(a,t,e,n,s,r,0),ks(c,t,e,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function Uf(i,t,e,n){const s=[];for(let r=0,a=t.length;r<a;r++){const o=t[r]*n,c=r<a-1?t[r+1]*n:i.length,l=xu(i,o,c,n,!1);l===l.next&&(l.steiner=!0),s.push(Hf(l))}s.sort(Ff);for(let r=0;r<s.length;r++)e=Of(s[r],e);return e}function Ff(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){const n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function Of(i,t){const e=Bf(i,t);if(!e)return t;const n=yu(e,i);return Mi(n,n.next),Mi(e,e.next)}function Bf(i,t){let e=t;const n=i.x,s=i.y;let r=-1/0,a;if(is(i,e))return e;do{if(is(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){const d=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=n&&d>r&&(r=d,a=e.x<e.next.x?e:e.next,d===n))return a}e=e.next}while(e!==t);if(!a)return null;const o=a,c=a.x,l=a.y;let u=1/0;e=a;do{if(n>=e.x&&e.x>=c&&n!==e.x&&Mu(s<l?n:r,s,c,l,s<l?r:n,s,e.x,e.y)){const d=Math.abs(s-e.y)/(n-e.x);Gs(e,i)&&(d<u||d===u&&(e.x>a.x||e.x===a.x&&zf(a,e)))&&(a=e,u=d)}e=e.next}while(e!==o);return a}function zf(i,t){return Ne(i.prev,i,t.prev)<0&&Ne(t.next,i,i.next)<0}function kf(i,t,e,n){let s=i;do s.z===0&&(s.z=Ro(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Gf(s)}function Gf(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let a=n,o=0;for(let l=0;l<e&&(o++,a=a.nextZ,!!a);l++);let c=e;for(;o>0||c>0&&a;)o!==0&&(c===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,e*=2}while(t>1);return i}function Ro(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function Hf(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Mu(i,t,e,n,s,r,a,o){return(s-a)*(t-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(n-o)}function bs(i,t,e,n,s,r,a,o){return!(i===a&&t===o)&&Mu(i,t,e,n,s,r,a,o)}function Vf(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!Wf(i,t)&&(Gs(i,t)&&Gs(t,i)&&Xf(i,t)&&(Ne(i.prev,i,t.prev)||Ne(i,t.prev,t))||is(i,t)&&Ne(i.prev,i,i.next)>0&&Ne(t.prev,t,t.next)>0)}function Ne(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function is(i,t){return i.x===t.x&&i.y===t.y}function Su(i,t,e,n){const s=xr(Ne(i,t,e)),r=xr(Ne(i,t,n)),a=xr(Ne(e,n,i)),o=xr(Ne(e,n,t));return!!(s!==r&&a!==o||s===0&&vr(i,e,t)||r===0&&vr(i,n,t)||a===0&&vr(e,i,n)||o===0&&vr(e,t,n))}function vr(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function xr(i){return i>0?1:i<0?-1:0}function Wf(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Su(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Gs(i,t){return Ne(i.prev,i,i.next)<0?Ne(i,t,i.next)>=0&&Ne(i,i.prev,t)>=0:Ne(i,t,i.prev)<0||Ne(i,i.next,t)<0}function Xf(i,t){let e=i,n=!1;const s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function yu(i,t){const e=Co(i.i,i.x,i.y),n=Co(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Xl(i,t,e,n){const s=Co(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Hs(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Co(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function qf(i,t,e,n){let s=0;for(let r=t,a=e-n;r<e;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}class Yf{static triangulate(t,e,n=2){return Pf(t,e,n)}}class Zi{static area(t){const e=t.length;let n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return Zi.area(t)<0}static triangulateShape(t,e){const n=[],s=[],r=[];ql(t),Yl(n,t);let a=t.length;e.forEach(ql);for(let c=0;c<e.length;c++)s.push(a),a+=e[c].length,Yl(n,e[c]);const o=Yf.triangulate(n,s);for(let c=0;c<o.length;c+=3)r.push(o.slice(c,c+3));return r}}function ql(i){const t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Yl(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}class $s extends Oe{constructor(t=new Jr([new At(.5,.5),new At(-.5,.5),new At(-.5,-.5),new At(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const n=this,s=[],r=[];for(let o=0,c=t.length;o<c;o++){const l=t[o];a(l)}this.setAttribute("position",new me(s,3)),this.setAttribute("uv",new me(r,2)),this.computeVertexNormals();function a(o){const c=[],l=e.curveSegments!==void 0?e.curveSegments:12,u=e.steps!==void 0?e.steps:1,d=e.depth!==void 0?e.depth:1;let h=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:f-.1,v=e.bevelOffset!==void 0?e.bevelOffset:0,p=e.bevelSegments!==void 0?e.bevelSegments:3;const m=e.extrudePath,_=e.UVGenerator!==void 0?e.UVGenerator:$f;let b,M=!1,A,w,x,y;if(m){b=m.getSpacedPoints(u),M=!0,h=!1;const B=m.isCatmullRomCurve3?m.closed:!1;A=m.computeFrenetFrames(u,B),w=new F,x=new F,y=new F}h||(p=0,f=0,g=0,v=0);const D=o.extractPoints(l);let P=D.shape;const L=D.holes;if(!Zi.isClockWise(P)){P=P.reverse();for(let B=0,q=L.length;B<q;B++){const nt=L[B];Zi.isClockWise(nt)&&(L[B]=nt.reverse())}}function Y(B){const nt=10000000000000001e-36;let _t=B[0];for(let vt=1;vt<=B.length;vt++){const mt=vt%B.length,wt=B[mt],Gt=wt.x-_t.x,Wt=wt.y-_t.y,Qt=Gt*Gt+Wt*Wt,O=Math.max(Math.abs(wt.x),Math.abs(wt.y),Math.abs(_t.x),Math.abs(_t.y)),ce=nt*O*O;if(Qt<=ce){B.splice(mt,1),vt--;continue}_t=wt}}Y(P),L.forEach(Y);const N=L.length,V=P;for(let B=0;B<N;B++){const q=L[B];P=P.concat(q)}function Q(B,q,nt){return q||Me("ExtrudeGeometry: vec does not exist"),B.clone().addScaledVector(q,nt)}const H=P.length;function at(B,q,nt){let _t,vt,mt;const wt=B.x-q.x,Gt=B.y-q.y,Wt=nt.x-B.x,Qt=nt.y-B.y,O=wt*wt+Gt*Gt,ce=wt*Qt-Gt*Wt;if(Math.abs(ce)>Number.EPSILON){const Yt=Math.sqrt(O),Bt=Math.sqrt(Wt*Wt+Qt*Qt),pt=q.x-Gt/Yt,Se=q.y+wt/Yt,Zt=nt.x-Qt/Bt,ee=nt.y+Wt/Bt,C=((Zt-pt)*Qt-(ee-Se)*Wt)/(wt*Qt-Gt*Wt);_t=pt+wt*C-B.x,vt=Se+Gt*C-B.y;const S=_t*_t+vt*vt;if(S<=2)return new At(_t,vt);mt=Math.sqrt(S/2)}else{let Yt=!1;wt>Number.EPSILON?Wt>Number.EPSILON&&(Yt=!0):wt<-Number.EPSILON?Wt<-Number.EPSILON&&(Yt=!0):Math.sign(Gt)===Math.sign(Qt)&&(Yt=!0),Yt?(_t=-Gt,vt=wt,mt=Math.sqrt(O)):(_t=wt,vt=Gt,mt=Math.sqrt(O/2))}return new At(_t/mt,vt/mt)}const j=[];for(let B=0,q=V.length,nt=q-1,_t=B+1;B<q;B++,nt++,_t++)nt===q&&(nt=0),_t===q&&(_t=0),j[B]=at(V[B],V[nt],V[_t]);const lt=[];let st,xt=j.concat();for(let B=0,q=N;B<q;B++){const nt=L[B];st=[];for(let _t=0,vt=nt.length,mt=vt-1,wt=_t+1;_t<vt;_t++,mt++,wt++)mt===vt&&(mt=0),wt===vt&&(wt=0),st[_t]=at(nt[_t],nt[mt],nt[wt]);lt.push(st),xt=xt.concat(st)}let zt;if(p===0)zt=Zi.triangulateShape(V,L);else{const B=[],q=[];for(let nt=0;nt<p;nt++){const _t=nt/p,vt=f*Math.cos(_t*Math.PI/2),mt=g*Math.sin(_t*Math.PI/2)+v;for(let wt=0,Gt=V.length;wt<Gt;wt++){const Wt=Q(V[wt],j[wt],mt);k(Wt.x,Wt.y,-vt),_t===0&&B.push(Wt)}for(let wt=0,Gt=N;wt<Gt;wt++){const Wt=L[wt];st=lt[wt];const Qt=[];for(let O=0,ce=Wt.length;O<ce;O++){const Yt=Q(Wt[O],st[O],mt);k(Yt.x,Yt.y,-vt),_t===0&&Qt.push(Yt)}_t===0&&q.push(Qt)}}zt=Zi.triangulateShape(B,q)}const G=zt.length,ht=g+v;for(let B=0;B<H;B++){const q=h?Q(P[B],xt[B],ht):P[B];M?(x.copy(A.normals[0]).multiplyScalar(q.x),w.copy(A.binormals[0]).multiplyScalar(q.y),y.copy(b[0]).add(x).add(w),k(y.x,y.y,y.z)):k(q.x,q.y,0)}for(let B=1;B<=u;B++)for(let q=0;q<H;q++){const nt=h?Q(P[q],xt[q],ht):P[q];M?(x.copy(A.normals[B]).multiplyScalar(nt.x),w.copy(A.binormals[B]).multiplyScalar(nt.y),y.copy(b[B]).add(x).add(w),k(y.x,y.y,y.z)):k(nt.x,nt.y,d/u*B)}for(let B=p-1;B>=0;B--){const q=B/p,nt=f*Math.cos(q*Math.PI/2),_t=g*Math.sin(q*Math.PI/2)+v;for(let vt=0,mt=V.length;vt<mt;vt++){const wt=Q(V[vt],j[vt],_t);k(wt.x,wt.y,d+nt)}for(let vt=0,mt=L.length;vt<mt;vt++){const wt=L[vt];st=lt[vt];for(let Gt=0,Wt=wt.length;Gt<Wt;Gt++){const Qt=Q(wt[Gt],st[Gt],_t);M?k(Qt.x,Qt.y+b[u-1].y,b[u-1].x+nt):k(Qt.x,Qt.y,d+nt)}}}X(),T();function X(){const B=s.length/3;if(h){let q=0,nt=H*q;for(let _t=0;_t<G;_t++){const vt=zt[_t];J(vt[2]+nt,vt[1]+nt,vt[0]+nt)}q=u+p*2,nt=H*q;for(let _t=0;_t<G;_t++){const vt=zt[_t];J(vt[0]+nt,vt[1]+nt,vt[2]+nt)}}else{for(let q=0;q<G;q++){const nt=zt[q];J(nt[2],nt[1],nt[0])}for(let q=0;q<G;q++){const nt=zt[q];J(nt[0]+H*u,nt[1]+H*u,nt[2]+H*u)}}n.addGroup(B,s.length/3-B,0)}function T(){const B=s.length/3;let q=0;R(V,q),q+=V.length;for(let nt=0,_t=L.length;nt<_t;nt++){const vt=L[nt];R(vt,q),q+=vt.length}n.addGroup(B,s.length/3-B,1)}function R(B,q){let nt=B.length;for(;--nt>=0;){const _t=nt;let vt=nt-1;vt<0&&(vt=B.length-1);for(let mt=0,wt=u+p*2;mt<wt;mt++){const Gt=H*mt,Wt=H*(mt+1),Qt=q+_t+Gt,O=q+vt+Gt,ce=q+vt+Wt,Yt=q+_t+Wt;W(Qt,O,ce,Yt)}}}function k(B,q,nt){c.push(B),c.push(q),c.push(nt)}function J(B,q,nt){et(B),et(q),et(nt);const _t=s.length/3,vt=_.generateTopUV(n,s,_t-3,_t-2,_t-1);ct(vt[0]),ct(vt[1]),ct(vt[2])}function W(B,q,nt,_t){et(B),et(q),et(_t),et(q),et(nt),et(_t);const vt=s.length/3,mt=_.generateSideWallUV(n,s,vt-6,vt-3,vt-2,vt-1);ct(mt[0]),ct(mt[1]),ct(mt[3]),ct(mt[1]),ct(mt[2]),ct(mt[3])}function et(B){s.push(c[B*3+0]),s.push(c[B*3+1]),s.push(c[B*3+2])}function ct(B){r.push(B.x),r.push(B.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return Zf(e,n,t)}static fromJSON(t,e){const n=[];for(let r=0,a=t.shapes.length;r<a;r++){const o=e[t.shapes[r]];n.push(o)}const s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Wr[s.type]().fromJSON(s)),new $s(n,t.options)}}const $f={generateTopUV:function(i,t,e,n,s){const r=t[e*3],a=t[e*3+1],o=t[n*3],c=t[n*3+1],l=t[s*3],u=t[s*3+1];return[new At(r,a),new At(o,c),new At(l,u)]},generateSideWallUV:function(i,t,e,n,s,r){const a=t[e*3],o=t[e*3+1],c=t[e*3+2],l=t[n*3],u=t[n*3+1],d=t[n*3+2],h=t[s*3],f=t[s*3+1],g=t[s*3+2],v=t[r*3],p=t[r*3+1],m=t[r*3+2];return Math.abs(o-u)<Math.abs(a-l)?[new At(a,1-c),new At(l,1-d),new At(h,1-g),new At(v,1-m)]:[new At(o,1-c),new At(u,1-d),new At(f,1-g),new At(p,1-m)]}};function Zf(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){const r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class Kr extends jo{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Kr(t.radius,t.detail)}}class Qr extends Oe{constructor(t=[new At(0,-.5),new At(.5,0),new At(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=de(s,0,Math.PI*2);const r=[],a=[],o=[],c=[],l=[],u=1/e,d=new F,h=new At,f=new F,g=new F,v=new F;let p=0,m=0;for(let _=0;_<=t.length-1;_++)switch(_){case 0:p=t[_+1].x-t[_].x,m=t[_+1].y-t[_].y,f.x=m*1,f.y=-p,f.z=m*0,v.copy(f),f.normalize(),c.push(f.x,f.y,f.z);break;case t.length-1:v.normalize(),c.push(v.x,v.y,v.z);break;default:p=t[_+1].x-t[_].x,m=t[_+1].y-t[_].y,f.x=m*1,f.y=-p,f.z=m*0,g.copy(f),f.x+=v.x,f.y+=v.y,f.z+=v.z,f.normalize(),c.push(f.x,f.y,f.z),v.copy(g)}for(let _=0;_<=e;_++){const b=n+_*u*s,M=Math.sin(b),A=Math.cos(b);for(let w=0;w<=t.length-1;w++){d.x=t[w].x*M,d.y=t[w].y,d.z=t[w].x*A,a.push(d.x,d.y,d.z),h.x=_/e,h.y=w/(t.length-1),o.push(h.x,h.y);const x=c[3*w+0]*M,y=c[3*w+1],D=c[3*w+0]*A;l.push(x,y,D)}}for(let _=0;_<e;_++)for(let b=0;b<t.length-1;b++){const M=b+_*t.length,A=M,w=M+t.length,x=M+t.length+1,y=M+1;r.push(A,w,y),r.push(x,y,w)}this.setIndex(r),this.setAttribute("position",new me(a,3)),this.setAttribute("uv",new me(o,2)),this.setAttribute("normal",new me(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Qr(t.points,t.segments,t.phiStart,t.phiLength)}}class ss extends Oe{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};const r=t/2,a=e/2,o=Math.floor(n),c=Math.floor(s),l=o+1,u=c+1,d=t/o,h=e/c,f=[],g=[],v=[],p=[];for(let m=0;m<u;m++){const _=m*h-a;for(let b=0;b<l;b++){const M=b*d-r;g.push(M,-_,0),v.push(0,0,1),p.push(b/o),p.push(1-m/c)}}for(let m=0;m<c;m++)for(let _=0;_<o;_++){const b=_+l*m,M=_+l*(m+1),A=_+1+l*(m+1),w=_+1+l*m;f.push(b,M,w),f.push(M,A,w)}this.setIndex(f),this.setAttribute("position",new me(g,3)),this.setAttribute("normal",new me(v,3)),this.setAttribute("uv",new me(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ss(t.width,t.height,t.widthSegments,t.heightSegments)}}class gn extends Oe{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const c=Math.min(a+o,Math.PI);let l=0;const u=[],d=new F,h=new F,f=[],g=[],v=[],p=[];for(let m=0;m<=n;m++){const _=[],b=m/n,M=a+b*o,A=t*Math.cos(M),w=Math.sqrt(t*t-A*A);let x=0;m===0&&a===0?x=.5/e:m===n&&c===Math.PI&&(x=-.5/e);for(let y=0;y<=e;y++){const D=y/e,P=s+D*r;d.x=-w*Math.cos(P),d.y=A,d.z=w*Math.sin(P),g.push(d.x,d.y,d.z),h.copy(d).normalize(),v.push(h.x,h.y,h.z),p.push(D+x,1-b),_.push(l++)}u.push(_)}for(let m=0;m<n;m++)for(let _=0;_<e;_++){const b=u[m][_+1],M=u[m][_],A=u[m+1][_],w=u[m+1][_+1];(m!==0||a>0)&&f.push(b,M,w),(m!==n-1||c<Math.PI)&&f.push(M,A,w)}this.setIndex(f),this.setAttribute("position",new me(g,3)),this.setAttribute("normal",new me(v,3)),this.setAttribute("uv",new me(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new gn(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class il extends Oe{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);const c=[],l=[],u=[],d=[],h=new F,f=new F,g=new F;for(let v=0;v<=n;v++){const p=a+v/n*o;for(let m=0;m<=s;m++){const _=m/s*r;f.x=(t+e*Math.cos(p))*Math.cos(_),f.y=(t+e*Math.cos(p))*Math.sin(_),f.z=e*Math.sin(p),l.push(f.x,f.y,f.z),h.x=t*Math.cos(_),h.y=t*Math.sin(_),g.subVectors(f,h).normalize(),u.push(g.x,g.y,g.z),d.push(m/s),d.push(v/n)}}for(let v=1;v<=n;v++)for(let p=1;p<=s;p++){const m=(s+1)*v+p-1,_=(s+1)*(v-1)+p-1,b=(s+1)*(v-1)+p,M=(s+1)*v+p;c.push(m,_,M),c.push(_,b,M)}this.setIndex(c),this.setAttribute("position",new me(l,3)),this.setAttribute("normal",new me(u,3)),this.setAttribute("uv",new me(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new il(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}}class rs extends Oe{constructor(t=new vu(new F(-1,-1,0),new F(-1,1,0),new F(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};const a=t.computeFrenetFrames(e,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;const o=new F,c=new F,l=new At;let u=new F;const d=[],h=[],f=[],g=[];v(),this.setIndex(g),this.setAttribute("position",new me(d,3)),this.setAttribute("normal",new me(h,3)),this.setAttribute("uv",new me(f,2));function v(){for(let b=0;b<e;b++)p(b);p(r===!1?e:0),_(),m()}function p(b){u=t.getPointAt(b/e,u);const M=a.normals[b],A=a.binormals[b];for(let w=0;w<=s;w++){const x=w/s*Math.PI*2,y=Math.sin(x),D=-Math.cos(x);c.x=D*M.x+y*A.x,c.y=D*M.y+y*A.y,c.z=D*M.z+y*A.z,c.normalize(),h.push(c.x,c.y,c.z),o.x=u.x+n*c.x,o.y=u.y+n*c.y,o.z=u.z+n*c.z,d.push(o.x,o.y,o.z)}}function m(){for(let b=1;b<=e;b++)for(let M=1;M<=s;M++){const A=(s+1)*(b-1)+(M-1),w=(s+1)*b+(M-1),x=(s+1)*b+M,y=(s+1)*(b-1)+M;g.push(A,w,y),g.push(w,x,y)}}function _(){for(let b=0;b<=e;b++)for(let M=0;M<=s;M++)l.x=b/e,l.y=M/s,f.push(l.x,l.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new rs(new Wr[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}}function as(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const s=i[e][n];if($l(s))s.isRenderTargetTexture?(ae("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if($l(s[0])){const r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function en(i){const t={};for(let e=0;e<i.length;e++){const n=as(i[e]);for(const s in n)t[s]=n[s]}return t}function $l(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Jf(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function bu(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ve.workingColorSpace}const Kf={clone:as,merge:en};var Qf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,jf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Si extends wi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Qf,this.fragmentShader=jf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=as(t.uniforms),this.uniformsGroups=Jf(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(const n in t.uniforms){const s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new Kt().setHex(s.value);break;case"v2":this.uniforms[n].value=new At().fromArray(s.value);break;case"v3":this.uniforms[n].value=new F().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Le().fromArray(s.value);break;case"m3":this.uniforms[n].value=new le().fromArray(s.value);break;case"m4":this.uniforms[n].value=new we().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(const n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}}class td extends Si{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class $e extends wi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Kt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Kt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Or,this.normalScale=new At(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Yn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class ed extends wi{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Kt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Kt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Or,this.normalScale=new At(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Yn,this.combine=Fo,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class nd extends wi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=xh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class id extends wi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class Eu extends Te{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Kt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}}class sd extends Eu{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Te.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Kt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){const e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}}const La=new we,Zl=new F,Jl=new F;class rd{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new At(512,512),this.mapType=fn,this.map=null,this.mapPass=null,this.matrix=new we,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Bs,this._frameExtents=new At(1,1),this._viewportCount=1,this._viewports=[new Le(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera;Zl.setFromMatrixPosition(t.matrixWorld),e.position.copy(Zl),Jl.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Jl),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){La.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(La,t.coordinateSystem,t.reversedDepth);const r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,c=s?s.x/r.x:0,l=s?s.y/r.y:0;t.coordinateSystem===Fs||t.reversedDepth?e.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,.5,.5,0,0,0,1),e.multiply(La)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const Mr=new F,Sr=new os,Rn=new F;class wu extends Te{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new we,this.projectionMatrix=new we,this.projectionMatrixInverse=new we,this.coordinateSystem=Tn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Mr,Sr,Rn),Rn.x===1&&Rn.y===1&&Rn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Mr,Sr,Rn.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(Mr,Sr,Rn),Rn.x===1&&Rn.y===1&&Rn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Mr,Sr,Rn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const si=new F,Kl=new At,Ql=new At;class En extends wu{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Os*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Ts*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Os*2*Math.atan(Math.tan(Ts*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){si.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(si.x,si.y).multiplyScalar(-t/si.z),si.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(si.x,si.y).multiplyScalar(-t/si.z)}getViewSize(t,e){return this.getViewBounds(t,Kl,Ql),e.subVectors(Ql,Kl)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Ts*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s;const a=this.view;if(this.view!==null&&this.view.enabled){const c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,e-=a.offsetY*n/l,s*=a.width/c,n*=a.height/l}const o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}class Au extends wu{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-t,a=n+t,o=s+e,c=s-e;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=u*this.view.offsetY,c=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class ad extends rd{constructor(){super(new Au(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class jl extends Eu{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Te.DEFAULT_UP),this.updateMatrix(),this.target=new Te,this.shadow=new ad}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){const e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}}const Vi=-90,Wi=1;class Po extends Te{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new En(Vi,Wi,t,e);s.layers=this.layers,this.add(s);const r=new En(Vi,Wi,t,e);r.layers=this.layers,this.add(r);const a=new En(Vi,Wi,t,e);a.layers=this.layers,this.add(a);const o=new En(Vi,Wi,t,e);o.layers=this.layers,this.add(o);const c=new En(Vi,Wi,t,e);c.layers=this.layers,this.add(c);const l=new En(Vi,Wi,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,c]=e;for(const l of e)this.remove(l);if(t===Tn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Fs)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,c,l,u]=this.children,d=t.getRenderTarget(),h=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const v=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let p=!1;t.isWebGLRenderer===!0?p=t.state.buffers.depth.getReversed():p=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(n,4,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),n.texture.mipmapsAutoUpdate=v,t.setRenderTarget(n,5,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,u),t.setRenderTarget(d,h,f),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class od extends En{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}}function tc(i,t,e,n){const s=ld(n);switch(e){case Jc:return i*t;case Go:return i*t/s.components*s.byteLength;case Ho:return i*t/s.components*s.byteLength;case xi:return i*t*2/s.components*s.byteLength;case Vo:return i*t*2/s.components*s.byteLength;case Kc:return i*t*3/s.components*s.byteLength;case Ln:return i*t*4/s.components*s.byteLength;case Wo:return i*t*4/s.components*s.byteLength;case Tr:case Rr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Cr:case Pr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Qa:case to:return Math.max(i,16)*Math.max(t,8)/4;case Ka:case ja:return Math.max(i,8)*Math.max(t,8)/2;case eo:case no:case so:case ro:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case io:case Ur:case ao:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case oo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case lo:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case co:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case uo:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case ho:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case fo:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case po:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case mo:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case go:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case _o:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case vo:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case xo:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Mo:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case So:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case yo:case bo:case Eo:return Math.ceil(i/4)*Math.ceil(t/4)*16;case wo:case Ao:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Fr:case To:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function ld(i){switch(i){case fn:case qc:return{byteLength:1,components:1};case Us:case Yc:case Dn:return{byteLength:2,components:1};case zo:case ko:return{byteLength:2,components:4};case In:case Bo:case An:return{byteLength:4,components:1};case $c:case Zc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Uo}}));typeof window<"u"&&(window.__THREE__?ae("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Uo);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Tu(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function cd(i){const t=new WeakMap;function e(o,c){const l=o.array,u=o.usage,d=l.byteLength,h=i.createBuffer();i.bindBuffer(c,h),i.bufferData(c,l,u),o.onUploadCallback();let f;if(l instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)f=i.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=i.SHORT;else if(l instanceof Uint32Array)f=i.UNSIGNED_INT;else if(l instanceof Int32Array)f=i.INT;else if(l instanceof Int8Array)f=i.BYTE;else if(l instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:h,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:d}}function n(o,c,l){const u=c.array,d=c.updateRanges;if(i.bindBuffer(l,o),d.length===0)i.bufferSubData(l,0,u);else{d.sort((f,g)=>f.start-g.start);let h=0;for(let f=1;f<d.length;f++){const g=d[h],v=d[f];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++h,d[h]=v)}d.length=h+1;for(let f=0,g=d.length;f<g;f++){const v=d[f];i.bufferSubData(l,v.start*u.BYTES_PER_ELEMENT,u,v.start,v.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);const c=t.get(o);c&&(i.deleteBuffer(c.buffer),t.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const u=t.get(o);(!u||u.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const l=t.get(o);if(l===void 0)t.set(o,e(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,o,c),l.version=o.version}}return{get:s,remove:r,update:a}}var ud=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,hd=`#ifdef USE_ALPHAHASH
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
#endif`,fd=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,dd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,pd=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,md=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,gd=`#ifdef USE_AOMAP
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
#endif`,vd=`#ifdef USE_BATCHING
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
#endif`,xd=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Md=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Sd=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,yd=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,bd=`#ifdef USE_IRIDESCENCE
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
#endif`,Ed=`#ifdef USE_BUMPMAP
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
#endif`,wd=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Ad=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Td=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Rd=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Cd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Pd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Ld=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Nd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Id=`#define PI 3.141592653589793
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
} // validated`,Dd=`vec3 transformedNormal = objectNormal;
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
#endif`,Ud=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Fd=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Od=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Bd=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,zd="gl_FragColor = linearToOutputTexel( gl_FragColor );",kd=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Gd=`#ifdef USE_ENVMAP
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
#endif`,Hd=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Vd=`#ifdef USE_ENVMAP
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
#endif`,Wd=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Xd=`#ifdef USE_ENVMAP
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
#endif`,qd=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Yd=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,$d=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Zd=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Jd=`#ifdef USE_GRADIENTMAP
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
}`,Kd=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Qd=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,jd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,tp=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,ep=`#ifdef USE_ENVMAP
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
#endif`,np=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,ip=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,sp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,rp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,ap=`PhysicalMaterial material;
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
#endif`,op=`uniform sampler2D dfgLUT;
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
}`,lp=`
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
#endif`,cp=`#if defined( RE_IndirectDiffuse )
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
#endif`,up=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,hp=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,fp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,dp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,pp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,mp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,gp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,_p=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,vp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,xp=`#if defined( USE_POINTS_UV )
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
#endif`,Mp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Sp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,yp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,bp=`#if defined( USE_MORPHCOLORS )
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
#endif`,Ep=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,wp=`#ifdef USE_MORPHTARGETS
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
#endif`,Ap=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Tp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Rp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Cp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Pp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Lp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Np=`#ifdef USE_NORMALMAP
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
#endif`,Ip=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Dp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Up=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Fp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Op=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Bp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,zp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,kp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Gp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Hp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Vp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Wp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Xp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,qp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Yp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,$p=`float getShadowMask() {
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
}`,Zp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Jp=`#ifdef USE_SKINNING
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
#endif`,Kp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Qp=`#ifdef USE_SKINNING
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
#endif`,jp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,tm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,em=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,nm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,im=`#ifdef USE_TRANSMISSION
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
#endif`,sm=`#ifdef USE_TRANSMISSION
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
#endif`,rm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,am=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,om=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,lm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const cm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,um=`uniform sampler2D t2D;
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
}`,hm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,fm=`uniform float backgroundBlurriness;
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
}`,dm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,pm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,mm=`#include <common>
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
}`,gm=`#if DEPTH_PACKING == 3200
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
}`,_m=`#define DISTANCE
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
}`,vm=`#define DISTANCE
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
}`,xm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Mm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Sm=`uniform float scale;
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
}`,ym=`uniform vec3 diffuse;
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
}`,bm=`#include <common>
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
}`,Em=`uniform vec3 diffuse;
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
}`,wm=`#define LAMBERT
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
}`,Am=`#define LAMBERT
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
}`,Tm=`#define MATCAP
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
}`,Rm=`#define MATCAP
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
}`,Cm=`#define NORMAL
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
}`,Pm=`#define NORMAL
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
}`,Lm=`#define PHONG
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
}`,Nm=`#define PHONG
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
}`,Im=`#define STANDARD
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
}`,Dm=`#define STANDARD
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
}`,Um=`#define TOON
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
}`,Fm=`#define TOON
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
}`,Om=`uniform float size;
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
}`,Bm=`uniform vec3 diffuse;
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
}`,zm=`#include <common>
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
}`,km=`uniform vec3 color;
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
}`,Gm=`uniform float rotation;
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
}`,Hm=`uniform vec3 diffuse;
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
}`,he={alphahash_fragment:ud,alphahash_pars_fragment:hd,alphamap_fragment:fd,alphamap_pars_fragment:dd,alphatest_fragment:pd,alphatest_pars_fragment:md,aomap_fragment:gd,aomap_pars_fragment:_d,batching_pars_vertex:vd,batching_vertex:xd,begin_vertex:Md,beginnormal_vertex:Sd,bsdfs:yd,iridescence_fragment:bd,bumpmap_pars_fragment:Ed,clipping_planes_fragment:wd,clipping_planes_pars_fragment:Ad,clipping_planes_pars_vertex:Td,clipping_planes_vertex:Rd,color_fragment:Cd,color_pars_fragment:Pd,color_pars_vertex:Ld,color_vertex:Nd,common:Id,defaultnormal_vertex:Dd,displacementmap_pars_vertex:Ud,displacementmap_vertex:Fd,emissivemap_fragment:Od,emissivemap_pars_fragment:Bd,colorspace_fragment:zd,colorspace_pars_fragment:kd,envmap_fragment:Gd,envmap_common_pars_fragment:Hd,envmap_pars_fragment:Vd,envmap_pars_vertex:Wd,envmap_physical_pars_fragment:ep,envmap_vertex:Xd,fog_vertex:qd,fog_pars_vertex:Yd,fog_fragment:$d,fog_pars_fragment:Zd,gradientmap_pars_fragment:Jd,lightmap_pars_fragment:Kd,lights_lambert_fragment:Qd,lights_lambert_pars_fragment:jd,lights_pars_begin:tp,lights_toon_fragment:np,lights_toon_pars_fragment:ip,lights_phong_fragment:sp,lights_phong_pars_fragment:rp,lights_physical_fragment:ap,lights_physical_pars_fragment:op,lights_fragment_begin:lp,lights_fragment_maps:cp,lights_fragment_end:up,lightprobes_pars_fragment:hp,logdepthbuf_fragment:fp,logdepthbuf_pars_fragment:dp,logdepthbuf_pars_vertex:pp,logdepthbuf_vertex:mp,map_fragment:gp,map_pars_fragment:_p,map_particle_fragment:vp,map_particle_pars_fragment:xp,metalnessmap_fragment:Mp,metalnessmap_pars_fragment:Sp,morphinstance_vertex:yp,morphcolor_vertex:bp,morphnormal_vertex:Ep,morphtarget_pars_vertex:wp,morphtarget_vertex:Ap,normal_fragment_begin:Tp,normal_fragment_maps:Rp,normal_pars_fragment:Cp,normal_pars_vertex:Pp,normal_vertex:Lp,normalmap_pars_fragment:Np,clearcoat_normal_fragment_begin:Ip,clearcoat_normal_fragment_maps:Dp,clearcoat_pars_fragment:Up,iridescence_pars_fragment:Fp,opaque_fragment:Op,packing:Bp,premultiplied_alpha_fragment:zp,project_vertex:kp,dithering_fragment:Gp,dithering_pars_fragment:Hp,roughnessmap_fragment:Vp,roughnessmap_pars_fragment:Wp,shadowmap_pars_fragment:Xp,shadowmap_pars_vertex:qp,shadowmap_vertex:Yp,shadowmask_pars_fragment:$p,skinbase_vertex:Zp,skinning_pars_vertex:Jp,skinning_vertex:Kp,skinnormal_vertex:Qp,specularmap_fragment:jp,specularmap_pars_fragment:tm,tonemapping_fragment:em,tonemapping_pars_fragment:nm,transmission_fragment:im,transmission_pars_fragment:sm,uv_pars_fragment:rm,uv_pars_vertex:am,uv_vertex:om,worldpos_vertex:lm,background_vert:cm,background_frag:um,backgroundCube_vert:hm,backgroundCube_frag:fm,cube_vert:dm,cube_frag:pm,depth_vert:mm,depth_frag:gm,distance_vert:_m,distance_frag:vm,equirect_vert:xm,equirect_frag:Mm,linedashed_vert:Sm,linedashed_frag:ym,meshbasic_vert:bm,meshbasic_frag:Em,meshlambert_vert:wm,meshlambert_frag:Am,meshmatcap_vert:Tm,meshmatcap_frag:Rm,meshnormal_vert:Cm,meshnormal_frag:Pm,meshphong_vert:Lm,meshphong_frag:Nm,meshphysical_vert:Im,meshphysical_frag:Dm,meshtoon_vert:Um,meshtoon_frag:Fm,points_vert:Om,points_frag:Bm,shadow_vert:zm,shadow_frag:km,sprite_vert:Gm,sprite_frag:Hm},Vt={common:{diffuse:{value:new Kt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new le},alphaMap:{value:null},alphaMapTransform:{value:new le},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new le}},envmap:{envMap:{value:null},envMapRotation:{value:new le},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new le}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new le}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new le},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new le},normalScale:{value:new At(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new le},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new le}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new le}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new le}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Kt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Kt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new le},alphaTest:{value:0},uvTransform:{value:new le}},sprite:{diffuse:{value:new Kt(16777215)},opacity:{value:1},center:{value:new At(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new le},alphaMap:{value:null},alphaMapTransform:{value:new le},alphaTest:{value:0}}},Pn={basic:{uniforms:en([Vt.common,Vt.specularmap,Vt.envmap,Vt.aomap,Vt.lightmap,Vt.fog]),vertexShader:he.meshbasic_vert,fragmentShader:he.meshbasic_frag},lambert:{uniforms:en([Vt.common,Vt.specularmap,Vt.envmap,Vt.aomap,Vt.lightmap,Vt.emissivemap,Vt.bumpmap,Vt.normalmap,Vt.displacementmap,Vt.fog,Vt.lights,{emissive:{value:new Kt(0)},envMapIntensity:{value:1}}]),vertexShader:he.meshlambert_vert,fragmentShader:he.meshlambert_frag},phong:{uniforms:en([Vt.common,Vt.specularmap,Vt.envmap,Vt.aomap,Vt.lightmap,Vt.emissivemap,Vt.bumpmap,Vt.normalmap,Vt.displacementmap,Vt.fog,Vt.lights,{emissive:{value:new Kt(0)},specular:{value:new Kt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:he.meshphong_vert,fragmentShader:he.meshphong_frag},standard:{uniforms:en([Vt.common,Vt.envmap,Vt.aomap,Vt.lightmap,Vt.emissivemap,Vt.bumpmap,Vt.normalmap,Vt.displacementmap,Vt.roughnessmap,Vt.metalnessmap,Vt.fog,Vt.lights,{emissive:{value:new Kt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:he.meshphysical_vert,fragmentShader:he.meshphysical_frag},toon:{uniforms:en([Vt.common,Vt.aomap,Vt.lightmap,Vt.emissivemap,Vt.bumpmap,Vt.normalmap,Vt.displacementmap,Vt.gradientmap,Vt.fog,Vt.lights,{emissive:{value:new Kt(0)}}]),vertexShader:he.meshtoon_vert,fragmentShader:he.meshtoon_frag},matcap:{uniforms:en([Vt.common,Vt.bumpmap,Vt.normalmap,Vt.displacementmap,Vt.fog,{matcap:{value:null}}]),vertexShader:he.meshmatcap_vert,fragmentShader:he.meshmatcap_frag},points:{uniforms:en([Vt.points,Vt.fog]),vertexShader:he.points_vert,fragmentShader:he.points_frag},dashed:{uniforms:en([Vt.common,Vt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:he.linedashed_vert,fragmentShader:he.linedashed_frag},depth:{uniforms:en([Vt.common,Vt.displacementmap]),vertexShader:he.depth_vert,fragmentShader:he.depth_frag},normal:{uniforms:en([Vt.common,Vt.bumpmap,Vt.normalmap,Vt.displacementmap,{opacity:{value:1}}]),vertexShader:he.meshnormal_vert,fragmentShader:he.meshnormal_frag},sprite:{uniforms:en([Vt.sprite,Vt.fog]),vertexShader:he.sprite_vert,fragmentShader:he.sprite_frag},background:{uniforms:{uvTransform:{value:new le},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:he.background_vert,fragmentShader:he.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new le}},vertexShader:he.backgroundCube_vert,fragmentShader:he.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:he.cube_vert,fragmentShader:he.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:he.equirect_vert,fragmentShader:he.equirect_frag},distance:{uniforms:en([Vt.common,Vt.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:he.distance_vert,fragmentShader:he.distance_frag},shadow:{uniforms:en([Vt.lights,Vt.fog,{color:{value:new Kt(0)},opacity:{value:1}}]),vertexShader:he.shadow_vert,fragmentShader:he.shadow_frag}};Pn.physical={uniforms:en([Pn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new le},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new le},clearcoatNormalScale:{value:new At(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new le},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new le},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new le},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new le},sheen:{value:0},sheenColor:{value:new Kt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new le},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new le},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new le},transmissionSamplerSize:{value:new At},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new le},attenuationDistance:{value:0},attenuationColor:{value:new Kt(0)},specularColor:{value:new Kt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new le},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new le},anisotropyVector:{value:new At},anisotropyMap:{value:null},anisotropyMapTransform:{value:new le}}]),vertexShader:he.meshphysical_vert,fragmentShader:he.meshphysical_frag};const yr={r:0,b:0,g:0},Vm=new we,Ru=new le;Ru.set(-1,0,0,0,1,0,0,0,1);function Wm(i,t,e,n,s,r){const a=new Kt(0);let o=s===!0?0:1,c,l,u=null,d=0,h=null;function f(_){let b=_.isScene===!0?_.background:null;if(b&&b.isTexture){const M=_.backgroundBlurriness>0;b=t.get(b,M)}return b}function g(_){let b=!1;const M=f(_);M===null?p(a,o):M&&M.isColor&&(p(M,1),b=!0);const A=i.xr.getEnvironmentBlendMode();A==="additive"?e.buffers.color.setClear(0,0,0,1,r):A==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||b)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function v(_,b){const M=f(b);M&&M.isCubeTexture?(l===void 0&&(l=new ze(new ls(1,1,1),new Si({name:"BackgroundCubeMaterial",uniforms:as(Pn.backgroundCube.uniforms),vertexShader:Pn.backgroundCube.vertexShader,fragmentShader:Pn.backgroundCube.fragmentShader,side:rn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(A,w,x){this.matrixWorld.copyPosition(x.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=M,l.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(Vm.makeRotationFromEuler(b.backgroundRotation)).transpose(),M.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Ru),l.material.toneMapped=ve.getTransfer(M.colorSpace)!==Ee,(u!==M||d!==M.version||h!==i.toneMapping)&&(l.material.needsUpdate=!0,u=M,d=M.version,h=i.toneMapping),l.layers.enableAll(),_.unshift(l,l.geometry,l.material,0,0,null)):M&&M.isTexture&&(c===void 0&&(c=new ze(new ss(2,2),new Si({name:"BackgroundMaterial",uniforms:as(Pn.background.uniforms),vertexShader:Pn.background.vertexShader,fragmentShader:Pn.background.fragmentShader,side:vi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=M,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.toneMapped=ve.getTransfer(M.colorSpace)!==Ee,M.matrixAutoUpdate===!0&&M.updateMatrix(),c.material.uniforms.uvTransform.value.copy(M.matrix),(u!==M||d!==M.version||h!==i.toneMapping)&&(c.material.needsUpdate=!0,u=M,d=M.version,h=i.toneMapping),c.layers.enableAll(),_.unshift(c,c.geometry,c.material,0,0,null))}function p(_,b){_.getRGB(yr,bu(i)),e.buffers.color.setClear(yr.r,yr.g,yr.b,b,r)}function m(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(_,b=1){a.set(_),o=b,p(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(_){o=_,p(a,o)},render:g,addToRenderList:v,dispose:m}}function Xm(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=h(null);let r=s,a=!1;function o(L,I,Y,N,V){let Q=!1;const H=d(L,N,Y,I);r!==H&&(r=H,l(r.object)),Q=f(L,N,Y,V),Q&&g(L,N,Y,V),V!==null&&t.update(V,i.ELEMENT_ARRAY_BUFFER),(Q||a)&&(a=!1,M(L,I,Y,N),V!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(V).buffer))}function c(){return i.createVertexArray()}function l(L){return i.bindVertexArray(L)}function u(L){return i.deleteVertexArray(L)}function d(L,I,Y,N){const V=N.wireframe===!0;let Q=n[I.id];Q===void 0&&(Q={},n[I.id]=Q);const H=L.isInstancedMesh===!0?L.id:0;let at=Q[H];at===void 0&&(at={},Q[H]=at);let j=at[Y.id];j===void 0&&(j={},at[Y.id]=j);let lt=j[V];return lt===void 0&&(lt=h(c()),j[V]=lt),lt}function h(L){const I=[],Y=[],N=[];for(let V=0;V<e;V++)I[V]=0,Y[V]=0,N[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:Y,attributeDivisors:N,object:L,attributes:{},index:null}}function f(L,I,Y,N){const V=r.attributes,Q=I.attributes;let H=0;const at=Y.getAttributes();for(const j in at)if(at[j].location>=0){const st=V[j];let xt=Q[j];if(xt===void 0&&(j==="instanceMatrix"&&L.instanceMatrix&&(xt=L.instanceMatrix),j==="instanceColor"&&L.instanceColor&&(xt=L.instanceColor)),st===void 0||st.attribute!==xt||xt&&st.data!==xt.data)return!0;H++}return r.attributesNum!==H||r.index!==N}function g(L,I,Y,N){const V={},Q=I.attributes;let H=0;const at=Y.getAttributes();for(const j in at)if(at[j].location>=0){let st=Q[j];st===void 0&&(j==="instanceMatrix"&&L.instanceMatrix&&(st=L.instanceMatrix),j==="instanceColor"&&L.instanceColor&&(st=L.instanceColor));const xt={};xt.attribute=st,st&&st.data&&(xt.data=st.data),V[j]=xt,H++}r.attributes=V,r.attributesNum=H,r.index=N}function v(){const L=r.newAttributes;for(let I=0,Y=L.length;I<Y;I++)L[I]=0}function p(L){m(L,0)}function m(L,I){const Y=r.newAttributes,N=r.enabledAttributes,V=r.attributeDivisors;Y[L]=1,N[L]===0&&(i.enableVertexAttribArray(L),N[L]=1),V[L]!==I&&(i.vertexAttribDivisor(L,I),V[L]=I)}function _(){const L=r.newAttributes,I=r.enabledAttributes;for(let Y=0,N=I.length;Y<N;Y++)I[Y]!==L[Y]&&(i.disableVertexAttribArray(Y),I[Y]=0)}function b(L,I,Y,N,V,Q,H){H===!0?i.vertexAttribIPointer(L,I,Y,V,Q):i.vertexAttribPointer(L,I,Y,N,V,Q)}function M(L,I,Y,N){v();const V=N.attributes,Q=Y.getAttributes(),H=I.defaultAttributeValues;for(const at in Q){const j=Q[at];if(j.location>=0){let lt=V[at];if(lt===void 0&&(at==="instanceMatrix"&&L.instanceMatrix&&(lt=L.instanceMatrix),at==="instanceColor"&&L.instanceColor&&(lt=L.instanceColor)),lt!==void 0){const st=lt.normalized,xt=lt.itemSize,zt=t.get(lt);if(zt===void 0)continue;const G=zt.buffer,ht=zt.type,X=zt.bytesPerElement,T=ht===i.INT||ht===i.UNSIGNED_INT||lt.gpuType===Bo;if(lt.isInterleavedBufferAttribute){const R=lt.data,k=R.isInterleavedBuffer===!0?R.stride:R.itemSize,J=lt.offset;if(R.isInstancedInterleavedBuffer||R.isInstancedBufferAttribute){for(let W=0;W<j.locationSize;W++)m(j.location+W,R.meshPerAttribute);L.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=R.meshPerAttribute*R.count)}else for(let W=0;W<j.locationSize;W++)p(j.location+W);i.bindBuffer(i.ARRAY_BUFFER,G);for(let W=0;W<j.locationSize;W++)b(j.location+W,xt/j.locationSize,ht,st,k*X,(J+xt/j.locationSize*W)*X,T)}else{if(lt.isInstancedBufferAttribute){for(let R=0;R<j.locationSize;R++)m(j.location+R,lt.meshPerAttribute);L.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=lt.meshPerAttribute*lt.count)}else for(let R=0;R<j.locationSize;R++)p(j.location+R);i.bindBuffer(i.ARRAY_BUFFER,G);for(let R=0;R<j.locationSize;R++)b(j.location+R,xt/j.locationSize,ht,st,xt*X,xt/j.locationSize*R*X,T)}}else if(H!==void 0){const st=H[at];if(st!==void 0)switch(st.length){case 2:i.vertexAttrib2fv(j.location,st);break;case 3:i.vertexAttrib3fv(j.location,st);break;case 4:i.vertexAttrib4fv(j.location,st);break;default:i.vertexAttrib1fv(j.location,st)}}}}_()}function A(){D();for(const L in n){const I=n[L];for(const Y in I){const N=I[Y];for(const V in N){const Q=N[V];for(const H in Q)u(Q[H].object),delete Q[H];delete N[V]}}delete n[L]}}function w(L){if(n[L.id]===void 0)return;const I=n[L.id];for(const Y in I){const N=I[Y];for(const V in N){const Q=N[V];for(const H in Q)u(Q[H].object),delete Q[H];delete N[V]}}delete n[L.id]}function x(L){for(const I in n){const Y=n[I];for(const N in Y){const V=Y[N];if(V[L.id]===void 0)continue;const Q=V[L.id];for(const H in Q)u(Q[H].object),delete Q[H];delete V[L.id]}}}function y(L){for(const I in n){const Y=n[I],N=L.isInstancedMesh===!0?L.id:0,V=Y[N];if(V!==void 0){for(const Q in V){const H=V[Q];for(const at in H)u(H[at].object),delete H[at];delete V[Q]}delete Y[N],Object.keys(Y).length===0&&delete n[I]}}}function D(){P(),a=!0,r!==s&&(r=s,l(r.object))}function P(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:D,resetDefaultState:P,dispose:A,releaseStatesOfGeometry:w,releaseStatesOfObject:y,releaseStatesOfProgram:x,initAttributes:v,enableAttribute:p,disableUnusedAttributes:_}}function qm(i,t,e){let n;function s(c){n=c}function r(c,l){i.drawArrays(n,c,l),e.update(l,n,1)}function a(c,l,u){u!==0&&(i.drawArraysInstanced(n,c,l,u),e.update(l,n,u))}function o(c,l,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,l,0,u);let h=0;for(let f=0;f<u;f++)h+=l[f];e.update(h,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Ym(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const x=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(x){return!(x!==Ln&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(x){const y=x===Dn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(x!==fn&&x!==An&&!y&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function c(x){if(x==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp";const u=c(l);u!==l&&(ae("WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);const d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),h=e.logarithmicDepthBuffer===!0&&d===!1;e.reversedDepthBuffer===!0&&d===!1&&ae("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&d===!0&&ae("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),_=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),b=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),A=i.getParameter(i.MAX_SAMPLES),w=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:h,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:_,maxVaryings:b,maxFragmentUniforms:M,maxSamples:A,samples:w}}function $m(i){const t=this;let e=null,n=0,s=!1,r=!1;const a=new ai,o=new le,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(d,h){const f=d.length!==0||h||n!==0||s;return s=h,n=d.length,f},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,h){e=u(d,h,0)},this.setState=function(d,h,f){const g=d.clippingPlanes,v=d.clipIntersection,p=d.clipShadows,m=i.get(d);if(!s||g===null||g.length===0||r&&!p)r?u(null):l();else{const _=r?0:n,b=_*4;let M=m.clippingState||null;c.value=M,M=u(g,h,b,f);for(let A=0;A!==b;++A)M[A]=e[A];m.clippingState=M,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=_}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function u(d,h,f,g){const v=d!==null?d.length:0;let p=null;if(v!==0){if(p=c.value,g!==!0||p===null){const m=f+v*4,_=h.matrixWorldInverse;o.getNormalMatrix(_),(p===null||p.length<m)&&(p=new Float32Array(m));for(let b=0,M=f;b!==v;++b,M+=4)a.copy(d[b]).applyMatrix4(_,o),a.normal.toArray(p,M),p[M+3]=a.constant}c.value=p,c.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,p}}class sl extends Nn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new fu(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ls(5,5,5),r=new Si({name:"CubemapFromEquirect",uniforms:as(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:rn,blending:Ki});r.uniforms.tEquirect.value=e;const a=new ze(s,r),o=e.minFilter;return e.minFilter===li&&(e.minFilter=sn),new Po(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){const r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}}const ec=256,Zm=3,Jm=20,Cu=256,Pu=16,Km=3,Qm=new F,jm=new Kt;class Xr{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Po(1,10,null),this._boxMesh=new ze(new ls(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){const{size:a=256,position:o=Qm}=r,c=this._renderer;this._setSize(a);const l=this._allocateTarget(),u=this._getSourceTarget(!0);e>0&&(u.texture.mipmapsAutoUpdate=!1);const d=c.autoClear,h=c.autoClearColor,f=c.autoClearDepth,g=c.autoClearStencil,v=t.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,v===null&&(t.background=c.getClearColor(jm));const p=new Po(n,s,u);return p.position.copy(o),p.update(c,t),c.autoClear=d,c.autoClearColor=h,c.autoClearDepth=f,c.autoClearStencil=g,t.background=v,e>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(l,e)),this._applyPMREM(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=sc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ic(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(ec,iu(t))}_fromTexture(t,e){t.mapping===ts||t.mapping===Is?this._setSize(t.image.length===0?ec:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);const n=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(n),n}_allocateTarget(){const t=this._cubeSize,e=nc(t,!1,!1),n=Math.log2(t)-Zm;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){const e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=nc(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,n){const s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;const a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===ts||t.mapping===Is?(this._cubemapMaterial===null&&(this._cubemapMaterial=sc()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=ic()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=t0(),this._integrationMaterial=e0());const e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;const r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Pu);for(let a=0;a<=n;a++){const o=Xr.lodToRoughness(a,n);if(a>n-Km)r.roughness.value=o,this._renderCube(t,a,this._integrationMaterial);else{const c=o>0?Math.log2(e)+.5*Math.log2(6/(Cu*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=c,this._renderCube(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=n0());const n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(t,0,n),s.envMap.value=t.texture,this._renderCube(r,0,n)}}function nc(i,t,e){return new sl(i,{minFilter:li,generateMipmaps:t,type:Dn,colorSpace:Br,depthBuffer:e})}function Zs(i,t,e){return new Si({name:i,uniforms:t,vertexShader:he.cube_vert,fragmentShader:e,side:rn,blending:Ki,depthTest:!1,depthWrite:!1})}function t0(){return Zs("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Cu}u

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
	`)}function e0(){return Zs("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Pu}},`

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
	`)}function n0(){return Zs("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Jm}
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
	`)}function ic(){return Zs("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function sc(){return Zs("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function i0(i){let t=new WeakMap,e=new WeakMap,n=null;function s(h,f=!1){return h==null?null:f?a(h):r(h)}function r(h){if(h&&h.isTexture){const f=h.mapping;if(f===ia||f===sa)if(t.has(h)){const g=t.get(h).texture;return o(g,h.mapping)}else{const g=h.image;if(g&&g.height>0){const v=new sl(g.height);return v.fromEquirectangularTexture(i,h),t.set(h,v),h.addEventListener("dispose",l),o(v.texture,h.mapping)}else return null}}return h}function a(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){const f=h.mapping,g=f===ia||f===sa,v=f===ts||f===Is;if(g||v){let p=e.get(h);const m=p!==void 0?p.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==m)return n===null&&(n=new Xr(i)),p=g?n.fromEquirectangular(h,p):n.fromCubemap(h,p),p.texture.pmremVersion=h.pmremVersion,e.set(h,p),p.texture;if(p!==void 0)return p.texture;{const _=h.image;return g&&_&&_.height>0||v&&_&&c(_)?(n===null&&(n=new Xr(i)),p=g?n.fromEquirectangular(h):n.fromCubemap(h),p.texture.pmremVersion=h.pmremVersion,e.set(h,p),h.addEventListener("dispose",u),p.texture):null}}}return h}function o(h,f){return f===ia?h.mapping=ts:f===sa&&(h.mapping=Is),h}function c(h){let f=0;const g=6;for(let v=0;v<g;v++)h[v]!==void 0&&f++;return f===g}function l(h){const f=h.target;f.removeEventListener("dispose",l);const g=t.get(f);g!==void 0&&(t.delete(f),g.dispose())}function u(h){const f=h.target;f.removeEventListener("dispose",u);const g=e.get(f);g!==void 0&&(e.delete(f),g.dispose())}function d(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:d}}function s0(i){const t={};function e(n){if(t[n]!==void 0)return t[n];const s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const s=e(n);return s===null&&Lr("WebGLRenderer: "+n+" extension not supported."),s}}}function r0(i,t,e,n){const s={},r=new WeakMap,a=new FinalizationRegistry(g=>delete s[g]);function o(g){c(g.target)}function c(g){g.index!==null&&t.remove(g.index);for(const p in g.attributes)t.remove(g.attributes[p]);g.removeEventListener("dispose",o),delete s[g.id],a.unregister(g);const v=r.get(g);v&&(t.remove(v),r.delete(g)),n.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,e.memory.geometries--}function l(g,v){return s[v.id]!==void 0||(v.addEventListener("dispose",o),s[v.id]=new WeakRef(v),a.register(v,v.id,v),e.memory.geometries++),v}function u(g){const v=g.attributes;for(const p in v)t.update(v[p],i.ARRAY_BUFFER)}function d(g){const v=g.index,p=g.attributes.position;let m=0;if(p===void 0)return;const _=v!==null?v.array.length:p.array.length/3-1,b=p.count>=65535?lu:ou,M=new b(Math.ceil(_/3)*6,1),A=M.array;if(v!==null){const x=v.array;m=v.version;for(let y=0,D=0;y<_;y+=3){const P=x[y+0],L=x[y+1],I=x[y+2];A[D++]=P,A[D++]=L,A[D++]=L,A[D++]=I,A[D++]=I,A[D++]=P}}else{m=p.version;for(let x=0,y=0;x<_;x+=3){const D=x+0,P=x+1,L=x+2;A[y++]=D,A[y++]=P,A[y++]=P,A[y++]=L,A[y++]=L,A[y++]=D}}M.version=m;const w=r.get(g);w&&t.remove(w),r.set(g,M)}function h(g){const v=r.get(g);if(v){const p=g.index;p!==null&&v.version<p.version&&d(g)}else d(g);return r.get(g)}function f(){for(const g in s){const v=s[g].deref();v!==void 0&&c(v)}}return{get:l,update:u,getWireframeAttribute:h,dispose:f}}function a0(i,t,e){let n;function s(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function c(d,h){i.drawElements(n,h,r,d*a),e.update(h,n,1)}function l(d,h,f){f!==0&&(i.drawElementsInstanced(n,h,r,d*a,f),e.update(h,n,f))}function u(d,h,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,h,0,r,d,0,f);let v=0;for(let p=0;p<f;p++)v+=h[p];e.update(v,n,1)}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=u}function o0(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:Me("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function l0(i,t,e){const n=new WeakMap,s=new Le;function r(a,o,c){const l=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=u!==void 0?u.length:0;let h=n.get(o);if(h===void 0||h.count!==d){let P=function(){y.dispose(),n.delete(o),o.removeEventListener("dispose",P)};var f=P;h!==void 0&&h.texture.dispose();const g=o.morphAttributes.position!==void 0,v=o.morphAttributes.normal!==void 0,p=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],_=o.morphAttributes.normal||[],b=o.morphAttributes.color||[];let M=0;g===!0&&(M=1),v===!0&&(M=2),p===!0&&(M=3);let A=o.attributes.position.count*M,w=1;A>t.maxTextureSize&&(w=Math.ceil(A/t.maxTextureSize),A=t.maxTextureSize);const x=new Float32Array(A*w*4*d),y=new su(x,A,w,d);y.type=An,y.needsUpdate=!0;const D=M*4;for(let L=0;L<d;L++){const I=m[L],Y=_[L],N=b[L],V=A*w*4*L;for(let Q=0;Q<I.count;Q++){const H=Q*D;g===!0&&(s.fromBufferAttribute(I,Q),x[V+H+0]=s.x,x[V+H+1]=s.y,x[V+H+2]=s.z,x[V+H+3]=0),v===!0&&(s.fromBufferAttribute(Y,Q),x[V+H+4]=s.x,x[V+H+5]=s.y,x[V+H+6]=s.z,x[V+H+7]=0),p===!0&&(s.fromBufferAttribute(N,Q),x[V+H+8]=s.x,x[V+H+9]=s.y,x[V+H+10]=s.z,x[V+H+11]=N.itemSize===4?s.w:1)}}h={count:d,texture:y,size:new At(A,w)},n.set(o,h),o.addEventListener("dispose",P)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let g=0;for(let p=0;p<l.length;p++)g+=l[p];const v=o.morphTargetsRelative?1:1-g;c.getUniforms().setValue(i,"morphTargetBaseInfluence",v),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",h.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",h.size)}return{update:r}}function c0(i,t,e,n,s){let r=new WeakMap;function a(l){const u=s.render.frame,d=l.geometry,h=t.get(l,d);if(r.get(h)!==u&&(t.update(h),r.set(h,u)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==u&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,u))),l.isSkinnedMesh){const f=l.skeleton;r.get(f)!==u&&(f.update(),r.set(f,u))}return h}function o(){r=new WeakMap}function c(l){const u=l.target;u.removeEventListener("dispose",c),n.releaseStatesOfObject(u),e.remove(u.instanceMatrix),u.instanceColor!==null&&e.remove(u.instanceColor)}return{update:a,dispose:o}}const u0={[zc]:"LINEAR_TONE_MAPPING",[kc]:"REINHARD_TONE_MAPPING",[Gc]:"CINEON_TONE_MAPPING",[Oo]:"ACES_FILMIC_TONE_MAPPING",[Vc]:"AGX_TONE_MAPPING",[Wc]:"NEUTRAL_TONE_MAPPING",[Hc]:"CUSTOM_TONE_MAPPING"};function h0(i,t,e,n,s,r){const a=new Nn(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let o=null,c=null,l=null;const u=new Oe;u.setAttribute("position",new me([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new me([0,2,0,0,2,0],2));const d=new td({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),h=new ze(u,d),f=new Au(-1,1,1,-1,0,1);let g=null,v=null,p=!1,m,_=null,b=[],M=!1;this.setSize=function(A,w){a.setSize(A,w),o!==null&&o.setSize(A,w),c!==null&&c.setSize(A,w);for(let x=0;x<b.length;x++){const y=b[x];y.setSize&&y.setSize(A,w)}},this.setEffects=function(A){b=A,M=b.length>0&&b[0].isRenderPass===!0;const w=a.width,x=a.height;b.length>0&&o===null&&(o=new Nn(w,x,{type:Dn,depthBuffer:!1,stencilBuffer:!1}),c=new Nn(w,x,{type:Dn,depthBuffer:!1,stencilBuffer:!1}));const y=s===!0&&b.some(D=>D.needsDepthTexture===!0);y!==(a.depthTexture!==null)&&(y===!0&&l===null&&(l=new ns(w,x),r===!0&&(l.format=ci,l.type=es)),a.dispose(),a.depthTexture=y?l:null,a.resolveDepthBuffer=y,a.storeMultisampledDepthBuffer=y);for(let D=0;D<b.length;D++){const P=b[D];P.setSize&&P.setSize(w,x),y&&P.needsDepthTexture===!0&&P.setDepthTexture&&P.setDepthTexture(l)}},this.begin=function(A,w){if(p||A.toneMapping===Xn&&b.length===0)return!1;if(_=w,w!==null){const x=w.width,y=w.height;(a.width!==x||a.height!==y)&&this.setSize(x,y)}return M===!1&&A.setRenderTarget(a),m=A.toneMapping,A.toneMapping=Xn,!0},this.hasRenderPass=function(){return M},this.end=function(A,w){A.toneMapping=m,p=!0;let x=a,y=o;for(let D=0;D<b.length;D++){const P=b[D];P.enabled!==!1&&(P.render(A,y,x,w),P.needsSwap!==!1&&(x=y,y=y===o?c:o))}if(g!==A.outputColorSpace||v!==A.toneMapping){g=A.outputColorSpace,v=A.toneMapping,d.defines={},ve.getTransfer(g)===Ee&&(d.defines.SRGB_TRANSFER="");const D=u0[v];D&&(d.defines[D]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=x.texture,A.setRenderTarget(_),A.render(h,f),_=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),u.dispose(),d.dispose()}}const Lu=new je,Nu=new ns(1,1),Iu=new du(1),Du=new su,Uu=new Kh,Fu=new fu,rc=[],ac=[],oc=new Float32Array(16),lc=new Float32Array(9),cc=new Float32Array(4);function cs(i,t,e){const n=i[0];if(n<=0||n>0)return i;const s=t*e;let r=rc[s];if(r===void 0&&(r=new Float32Array(s),rc[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function ke(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Ge(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function jr(i,t){let e=ac[t];e===void 0&&(e=new Int32Array(t),ac[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function f0(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function d0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ke(e,t))return;i.uniform2fv(this.addr,t),Ge(e,t)}}function p0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(ke(e,t))return;i.uniform3fv(this.addr,t),Ge(e,t)}}function m0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ke(e,t))return;i.uniform4fv(this.addr,t),Ge(e,t)}}function g0(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(ke(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Ge(e,t)}else{if(ke(e,n))return;cc.set(n),i.uniformMatrix2fv(this.addr,!1,cc),Ge(e,n)}}function _0(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(ke(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Ge(e,t)}else{if(ke(e,n))return;lc.set(n),i.uniformMatrix3fv(this.addr,!1,lc),Ge(e,n)}}function v0(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(ke(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Ge(e,t)}else{if(ke(e,n))return;oc.set(n),i.uniformMatrix4fv(this.addr,!1,oc),Ge(e,n)}}function x0(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function M0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ke(e,t))return;i.uniform2iv(this.addr,t),Ge(e,t)}}function S0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ke(e,t))return;i.uniform3iv(this.addr,t),Ge(e,t)}}function y0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ke(e,t))return;i.uniform4iv(this.addr,t),Ge(e,t)}}function b0(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function E0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ke(e,t))return;i.uniform2uiv(this.addr,t),Ge(e,t)}}function w0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ke(e,t))return;i.uniform3uiv(this.addr,t),Ge(e,t)}}function A0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ke(e,t))return;i.uniform4uiv(this.addr,t),Ge(e,t)}}function ta(i){return i.version===0&&(i.compareFunction=tu,i.needsUpdate=!0),i}function T0(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=ta(Nu):r=Lu,e.setTexture2D(t||r,s)}function R0(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Uu,s)}function C0(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=ta(Iu):r=Fu,e.setTextureCube(t||r,s)}function P0(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Du,s)}function L0(i){switch(i){case 5126:return f0;case 35664:return d0;case 35665:return p0;case 35666:return m0;case 35674:return g0;case 35675:return _0;case 35676:return v0;case 5124:case 35670:return x0;case 35667:case 35671:return M0;case 35668:case 35672:return S0;case 35669:case 35673:return y0;case 5125:return b0;case 36294:return E0;case 36295:return w0;case 36296:return A0;case 35678:case 36198:case 36298:case 36306:case 35682:return T0;case 35679:case 36299:case 36307:return R0;case 35680:case 36300:case 36308:case 36293:return C0;case 36289:case 36303:case 36311:case 36292:return P0}}function N0(i,t){i.uniform1fv(this.addr,t)}function I0(i,t){const e=cs(t,this.size,2);i.uniform2fv(this.addr,e)}function D0(i,t){const e=cs(t,this.size,3);i.uniform3fv(this.addr,e)}function U0(i,t){const e=cs(t,this.size,4);i.uniform4fv(this.addr,e)}function F0(i,t){const e=cs(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function O0(i,t){const e=cs(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function B0(i,t){const e=cs(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function z0(i,t){i.uniform1iv(this.addr,t)}function k0(i,t){i.uniform2iv(this.addr,t)}function G0(i,t){i.uniform3iv(this.addr,t)}function H0(i,t){i.uniform4iv(this.addr,t)}function V0(i,t){i.uniform1uiv(this.addr,t)}function W0(i,t){i.uniform2uiv(this.addr,t)}function X0(i,t){i.uniform3uiv(this.addr,t)}function q0(i,t){i.uniform4uiv(this.addr,t)}function Y0(i,t,e){const n=this.cache,s=t.length,r=jr(e,s);ke(n,r)||(i.uniform1iv(this.addr,r),Ge(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=ta(Nu):a=Lu;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function $0(i,t,e){const n=this.cache,s=t.length,r=jr(e,s);ke(n,r)||(i.uniform1iv(this.addr,r),Ge(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Uu,r[a])}function Z0(i,t,e){const n=this.cache,s=t.length,r=jr(e,s);ke(n,r)||(i.uniform1iv(this.addr,r),Ge(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=ta(Iu):a=Fu;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function J0(i,t,e){const n=this.cache,s=t.length,r=jr(e,s);ke(n,r)||(i.uniform1iv(this.addr,r),Ge(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Du,r[a])}function K0(i){switch(i){case 5126:return N0;case 35664:return I0;case 35665:return D0;case 35666:return U0;case 35674:return F0;case 35675:return O0;case 35676:return B0;case 5124:case 35670:return z0;case 35667:case 35671:return k0;case 35668:case 35672:return G0;case 35669:case 35673:return H0;case 5125:return V0;case 36294:return W0;case 36295:return X0;case 36296:return q0;case 35678:case 36198:case 36298:case 36306:case 35682:return Y0;case 35679:case 36299:case 36307:return $0;case 35680:case 36300:case 36308:case 36293:return Z0;case 36289:case 36303:case 36311:case 36292:return J0}}class Q0{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=L0(e.type)}}class j0{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=K0(e.type)}}class tg{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const s=this.seq;for(let r=0,a=s.length;r!==a;++r){const o=s[r];o.setValue(t,e[o.id],n)}}}const Na=/(\w+)(\])?(\[|\.)?/g;function uc(i,t){i.seq.push(t),i.map[t.id]=t}function eg(i,t,e){const n=i.name,s=n.length;for(Na.lastIndex=0;;){const r=Na.exec(n),a=Na.lastIndex;let o=r[1];const c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){uc(e,l===void 0?new Q0(o,i,t):new j0(o,i,t));break}else{let d=e.map[o];d===void 0&&(d=new tg(o),uc(e,d)),e=d}}}class Nr{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){const o=t.getActiveUniform(e,a),c=t.getUniformLocation(e,o.name);eg(o,c,this)}const s=[],r=[];for(const a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){const r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){const s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){const o=e[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(t,c.value,s)}}static seqWithValue(t,e){const n=[];for(let s=0,r=t.length;s!==r;++s){const a=t[s];a.id in e&&n.push(a)}return n}}function hc(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const ng=37297;let ig=0;function sg(i,t){const e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){const o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}const fc=new le;function rg(i){ve._getMatrix(fc,ve.workingColorSpace,i);const t=`mat3( ${fc.elements.map(e=>e.toFixed(4))} )`;switch(ve.getTransfer(i)){case zr:return[t,"LinearTransferOETF"];case Ee:return[t,"sRGBTransferOETF"];default:return ae("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function dc(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";const a=/ERROR: 0:(\d+)/.exec(r);if(a){const o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+sg(i.getShaderSource(t),o)}else return r}function ag(i,t){const e=rg(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const og={[zc]:"Linear",[kc]:"Reinhard",[Gc]:"Cineon",[Oo]:"ACESFilmic",[Vc]:"AgX",[Wc]:"Neutral",[Hc]:"Custom"};function lg(i,t){const e=og[t];return e===void 0?(ae("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const br=new F;function cg(){ve.getLuminanceCoefficients(br);const i=br.x.toFixed(4),t=br.y.toFixed(4),e=br.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function ug(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Es).join(`
`)}function hg(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function fg(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(t,s),a=r.name;let o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function Es(i){return i!==""}function pc(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function mc(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const dg=/^[ \t]*#include +<([\w\d./]+)>/gm;function Lo(i){return i.replace(dg,pg)}function pg(i,t){const e=he[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Lo(e)}const mg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function gc(i){return i.replace(mg,gg)}function gg(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function _c(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}const _g={[ws]:"SHADOWMAP_TYPE_PCF",[ys]:"SHADOWMAP_TYPE_VSM"};function vg(i){return _g[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const xg={[Is]:"ENVMAP_MODE_REFRACTION"};function Mg(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":xg[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}const Sg={[Fo]:"ENVMAP_BLENDING_MULTIPLY",[gh]:"ENVMAP_BLENDING_MIX",[_h]:"ENVMAP_BLENDING_ADD"};function yg(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Sg[i.combine]||"ENVMAP_BLENDING_NONE"}function bg(i,t,e,n){const s=i.getContext(),r=e.defines;let a=e.vertexShader,o=e.fragmentShader;const c=vg(e),l=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=Mg(e),d=yg(e),h=ug(e),f=hg(r),g=s.createProgram();let v,p,m=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(v=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Es).join(`
`),v.length>0&&(v+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Es).join(`
`),p.length>0&&(p+=`
`)):(v=[_c(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Es).join(`
`),p=[_c(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+u:"",e.envMap?"#define "+d:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Xn?"#define TONE_MAPPING":"",e.toneMapping!==Xn?he.tonemapping_pars_fragment:"",e.toneMapping!==Xn?lg("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",he.colorspace_pars_fragment,ag("linearToOutputTexel",e.outputColorSpace),cg(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Es).join(`
`)),a=Lo(a),a=pc(a,e),a=mc(a,e),o=Lo(o),o=pc(o,e),o=mc(o,e),a=gc(a),o=gc(o),e.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,v=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,p=["#define varying in",e.glslVersion===_l?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===_l?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const _=m+v+a,b=m+p+o,M=hc(s,s.VERTEX_SHADER,_),A=hc(s,s.FRAGMENT_SHADER,b);s.attachShader(g,M),s.attachShader(g,A),e.index0AttributeName!==void 0?s.bindAttribLocation(g,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function w(P){if(i.debug.checkShaderErrors){const L=s.getProgramInfoLog(g)||"",I=s.getShaderInfoLog(M)||"",Y=s.getShaderInfoLog(A)||"",N=L.trim(),V=I.trim(),Q=Y.trim();let H=!0,at=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(H=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,g,M,A);else{const j=dc(s,M,"vertex"),lt=dc(s,A,"fragment");Me("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+N+`
`+j+`
`+lt)}else N!==""?ae("WebGLProgram: Program Info Log:",N):(V===""||Q==="")&&(at=!1);at&&(P.diagnostics={runnable:H,programLog:N,vertexShader:{log:V,prefix:v},fragmentShader:{log:Q,prefix:p}})}s.deleteShader(M),s.deleteShader(A),x=new Nr(s,g),y=fg(s,g)}let x;this.getUniforms=function(){return x===void 0&&w(this),x};let y;this.getAttributes=function(){return y===void 0&&w(this),y};let D=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return D===!1&&(D=s.getProgramParameter(g,ng)),D},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=ig++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=M,this.fragmentShader=A,this}let Eg=0;class wg{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){const s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new Ag(t),e.set(t,n)),n}}class Ag{constructor(t){this.id=Eg++,this.code=t,this.usedTimes=0}}function Tg(i){return i===xi||i===Ur||i===Fr}function Rg(i,t,e,n,s,r){const a=new ru,o=new wg,c=new Set,l=[],u=new Map,d=n.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(x){return c.add(x),x===0?"uv":`uv${x}`}function g(x,y,D,P,L,I){const Y=P.fog,N=L.geometry,V=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?P.environment:null,Q=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,H=t.get(x.envMap||V,Q),at=h[x.type];let j=n.precision;x.precision!==null&&(j=n.getMaxPrecision(x.precision),j!==x.precision&&ae("WebGLProgram.getParameters:",x.precision,"not supported, using",j,"instead."));const lt=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,st=lt!==void 0?lt.length:0;let xt=0;N.morphAttributes.position!==void 0&&(xt=1),N.morphAttributes.normal!==void 0&&(xt=2),N.morphAttributes.color!==void 0&&(xt=3);let zt,G,ht,X;if(at){const kt=Pn[at];zt=kt.vertexShader,G=kt.fragmentShader}else{zt=x.vertexShader,G=x.fragmentShader;const kt=o.getVertexShaderStage(x),xe=o.getFragmentShaderStage(x);o.update(x,kt,xe),ht=kt.id,X=xe.id}const T=i.getRenderTarget(),R=i.state.buffers.depth.getReversed(),k=L.isInstancedMesh===!0,J=L.isBatchedMesh===!0,W=!!x.map,et=!!x.matcap,ct=!!H,B=ct&&H.isPMREMTexture===!0,q=!!x.aoMap,nt=!!x.lightMap,_t=!!x.bumpMap&&x.wireframe===!1,vt=!!x.normalMap,mt=!!x.displacementMap,wt=!!x.emissiveMap,Gt=!!x.metalnessMap,Wt=!!x.roughnessMap,Qt=x.anisotropy>0,O=x.clearcoat>0,ce=x.diffuseRoughness>0,Yt=x.dispersion>0,Bt=x.retroreflectivity>0,pt=x.iridescence>0,Se=x.sheen>0,Zt=x.transmission>0,ee=Qt&&!!x.anisotropyMap,C=O&&!!x.clearcoatMap,S=O&&!!x.clearcoatNormalMap,$=O&&!!x.clearcoatRoughnessMap,Mt=ce&&!!x.diffuseRoughnessMap,gt=pt&&!!x.iridescenceMap,Rt=pt&&!!x.iridescenceThicknessMap,St=Se&&!!x.sheenColorMap,ut=Se&&!!x.sheenRoughnessMap,ft=!!x.specularMap,Pt=!!x.specularColorMap,U=!!x.specularIntensityMap,dt=Zt&&!!x.transmissionMap,ot=Zt&&!!x.thicknessMap,Ct=!!x.gradientMap,yt=!!x.alphaMap,Lt=x.alphaTest>0,Jt=!!x.alphaHash,re=!!x.extensions;let Et=Xn;x.toneMapped&&(T===null||T.isXRRenderTarget===!0)&&(Et=i.toneMapping);const Xt=B?H.isCompressedCubeTexture?H.image[0].mipmaps:H.mipmaps:null,se={shaderID:at,shaderType:x.type,shaderName:x.name,vertexShader:zt,fragmentShader:G,defines:x.defines,customVertexShaderID:ht,customFragmentShaderID:X,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:j,batching:J,batchingColor:J&&L._colorsTexture!==null,instancing:k,instancingColor:k&&L.instanceColor!==null,instancingMorph:k&&L.morphTexture!==null,outputColorSpace:T===null?i.outputColorSpace:T.isXRRenderTarget===!0?T.texture.colorSpace:ve.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:W,matcap:et,envMap:ct,envMapMode:ct&&H.mapping,envMapPMREM:B,envMapMaxLod:B?Xt.length-1:null,envMapSize:B?Xt[0].width:null,aoMap:q,lightMap:nt,bumpMap:_t,normalMap:vt,displacementMap:mt,emissiveMap:wt,normalMapObjectSpace:vt&&x.normalMapType===Mh,normalMapTangentSpace:vt&&x.normalMapType===Or,packedNormalMap:vt&&x.normalMapType===Or&&Tg(x.normalMap.format),metalnessMap:Gt,roughnessMap:Wt,anisotropy:Qt,anisotropyMap:ee,clearcoat:O,clearcoatMap:C,clearcoatNormalMap:S,clearcoatRoughnessMap:$,diffuseRoughness:ce,diffuseRoughnessMap:Mt,dispersion:Yt,retroreflection:Bt,iridescence:pt,iridescenceMap:gt,iridescenceThicknessMap:Rt,sheen:Se,sheenColorMap:St,sheenRoughnessMap:ut,specularMap:ft,specularColorMap:Pt,specularIntensityMap:U,transmission:Zt,transmissionMap:dt,thicknessMap:ot,gradientMap:Ct,opaque:x.transparent===!1&&x.blending===As&&x.alphaToCoverage===!1,alphaMap:yt,alphaTest:Lt,alphaHash:Jt,combine:x.combine,mapUv:W&&f(x.map.channel),aoMapUv:q&&f(x.aoMap.channel),lightMapUv:nt&&f(x.lightMap.channel),bumpMapUv:_t&&f(x.bumpMap.channel),normalMapUv:vt&&f(x.normalMap.channel),displacementMapUv:mt&&f(x.displacementMap.channel),emissiveMapUv:wt&&f(x.emissiveMap.channel),metalnessMapUv:Gt&&f(x.metalnessMap.channel),roughnessMapUv:Wt&&f(x.roughnessMap.channel),anisotropyMapUv:ee&&f(x.anisotropyMap.channel),clearcoatMapUv:C&&f(x.clearcoatMap.channel),clearcoatNormalMapUv:S&&f(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:$&&f(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Mt&&f(x.diffuseRoughnessMap.channel),iridescenceMapUv:gt&&f(x.iridescenceMap.channel),iridescenceThicknessMapUv:Rt&&f(x.iridescenceThicknessMap.channel),sheenColorMapUv:St&&f(x.sheenColorMap.channel),sheenRoughnessMapUv:ut&&f(x.sheenRoughnessMap.channel),specularMapUv:ft&&f(x.specularMap.channel),specularColorMapUv:Pt&&f(x.specularColorMap.channel),specularIntensityMapUv:U&&f(x.specularIntensityMap.channel),transmissionMapUv:dt&&f(x.transmissionMap.channel),thicknessMapUv:ot&&f(x.thicknessMap.channel),alphaMapUv:yt&&f(x.alphaMap.channel),vertexTangents:!!N.attributes.tangent&&(vt||Qt),vertexNormals:!!N.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!N.attributes.color&&N.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!N.attributes.uv&&(W||yt),fog:!!Y,useFog:x.fog===!0,fogExp2:!!Y&&Y.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||N.attributes.normal===void 0&&vt===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:R,skinning:L.isSkinnedMesh===!0,hasPositionAttribute:N.attributes.position!==void 0,morphTargets:N.morphAttributes.position!==void 0,morphNormals:N.morphAttributes.normal!==void 0,morphColors:N.morphAttributes.color!==void 0,morphTargetsCount:st,morphTextureStride:xt,numSunLights:y.sun.length,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numSunLightShadows:y.sunShadowMap.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numLightProbeGrids:I.filter(kt=>kt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&D.length>0,shadowMapType:i.shadowMap.type,toneMapping:Et,decodeVideoTexture:W&&x.map.isVideoTexture===!0&&ve.getTransfer(x.map.colorSpace)===Ee,decodeVideoTextureEmissive:wt&&x.emissiveMap.isVideoTexture===!0&&ve.getTransfer(x.emissiveMap.colorSpace)===Ee,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===wn,flipSided:x.side===rn,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:re&&x.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(re&&x.extensions.multiDraw===!0||J)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return se.vertexUv1s=c.has(1),se.vertexUv2s=c.has(2),se.vertexUv3s=c.has(3),c.clear(),se}function v(x){const y=[];if(x.shaderID?y.push(x.shaderID):(y.push(x.customVertexShaderID),y.push(x.customFragmentShaderID)),x.defines!==void 0)for(const D in x.defines)y.push(D),y.push(x.defines[D]);return x.isRawShaderMaterial===!1&&(p(y,x),m(y,x),y.push(i.outputColorSpace)),y.push(x.customProgramCacheKey),y.join()}function p(x,y){x.push(y.precision),x.push(y.outputColorSpace),x.push(y.envMapMode),x.push(y.envMapPMREM),x.push(y.envMapMaxLod),x.push(y.envMapSize),x.push(y.mapUv),x.push(y.alphaMapUv),x.push(y.lightMapUv),x.push(y.aoMapUv),x.push(y.bumpMapUv),x.push(y.normalMapUv),x.push(y.displacementMapUv),x.push(y.emissiveMapUv),x.push(y.metalnessMapUv),x.push(y.roughnessMapUv),x.push(y.anisotropyMapUv),x.push(y.clearcoatMapUv),x.push(y.clearcoatNormalMapUv),x.push(y.clearcoatRoughnessMapUv),x.push(y.diffuseRoughnessMapUv),x.push(y.iridescenceMapUv),x.push(y.iridescenceThicknessMapUv),x.push(y.sheenColorMapUv),x.push(y.sheenRoughnessMapUv),x.push(y.specularMapUv),x.push(y.specularColorMapUv),x.push(y.specularIntensityMapUv),x.push(y.transmissionMapUv),x.push(y.thicknessMapUv),x.push(y.combine),x.push(y.fogExp2),x.push(y.sizeAttenuation),x.push(y.morphTargetsCount),x.push(y.numSunLights),x.push(y.numDirLights),x.push(y.numPointLights),x.push(y.numSpotLights),x.push(y.numSpotLightMaps),x.push(y.numHemiLights),x.push(y.numRectAreaLights),x.push(y.numSunLightShadows),x.push(y.numDirLightShadows),x.push(y.numPointLightShadows),x.push(y.numSpotLightShadows),x.push(y.numSpotLightShadowsWithMaps),x.push(y.numLightProbes),x.push(y.numLightProbeGrids),x.push(y.shadowMapType),x.push(y.toneMapping),x.push(y.numClippingPlanes),x.push(y.numClipIntersection),x.push(y.depthPacking)}function m(x,y){a.disableAll(),y.instancing&&a.enable(0),y.instancingColor&&a.enable(1),y.instancingMorph&&a.enable(2),y.matcap&&a.enable(3),y.envMap&&a.enable(4),y.normalMapObjectSpace&&a.enable(5),y.normalMapTangentSpace&&a.enable(6),y.clearcoat&&a.enable(7),y.iridescence&&a.enable(8),y.alphaTest&&a.enable(9),y.vertexColors&&a.enable(10),y.vertexAlphas&&a.enable(11),y.vertexUv1s&&a.enable(12),y.vertexUv2s&&a.enable(13),y.vertexUv3s&&a.enable(14),y.vertexTangents&&a.enable(15),y.anisotropy&&a.enable(16),y.alphaHash&&a.enable(17),y.batching&&a.enable(18),y.dispersion&&a.enable(19),y.retroreflection&&a.enable(24),y.diffuseRoughness&&a.enable(25),y.batchingColor&&a.enable(20),y.gradientMap&&a.enable(21),y.packedNormalMap&&a.enable(22),y.vertexNormals&&a.enable(23),x.push(a.mask),a.disableAll(),y.fog&&a.enable(0),y.useFog&&a.enable(1),y.flatShading&&a.enable(2),y.logarithmicDepthBuffer&&a.enable(3),y.reversedDepthBuffer&&a.enable(4),y.skinning&&a.enable(5),y.morphTargets&&a.enable(6),y.morphNormals&&a.enable(7),y.morphColors&&a.enable(8),y.premultipliedAlpha&&a.enable(9),y.shadowMapEnabled&&a.enable(10),y.doubleSided&&a.enable(11),y.flipSided&&a.enable(12),y.useDepthPacking&&a.enable(13),y.dithering&&a.enable(14),y.transmission&&a.enable(15),y.sheen&&a.enable(16),y.opaque&&a.enable(17),y.pointsUvs&&a.enable(18),y.decodeVideoTexture&&a.enable(19),y.decodeVideoTextureEmissive&&a.enable(20),y.alphaToCoverage&&a.enable(21),y.numLightProbeGrids>0&&a.enable(22),y.hasPositionAttribute&&a.enable(23),x.push(a.mask)}function _(x){const y=h[x.type];let D;if(y){const P=Pn[y];D=Kf.clone(P.uniforms)}else D=x.uniforms;return D}function b(x,y){let D=u.get(y);return D!==void 0?++D.usedTimes:(D=new bg(i,y,x,s),l.push(D),u.set(y,D)),D}function M(x){if(--x.usedTimes===0){const y=l.indexOf(x);l[y]=l[l.length-1],l.pop(),u.delete(x.cacheKey),x.destroy()}}function A(x){o.remove(x)}function w(){o.dispose()}return{getParameters:g,getProgramCacheKey:v,getUniforms:_,acquireProgram:b,releaseProgram:M,releaseShaderCache:A,programs:l,dispose:w}}function Cg(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,c){i.get(a)[o]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Pg(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function vc(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function xc(){const i=[];let t=0;const e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(h){let f=0;return h.isInstancedMesh&&(f+=2),h.isSkinnedMesh&&(f+=1),f}function o(h,f,g,v,p,m){let _=i[t];return _===void 0?(_={id:h.id,object:h,geometry:f,material:g,materialVariant:a(h),groupOrder:v,renderOrder:h.renderOrder,z:p,group:m},i[t]=_):(_.id=h.id,_.object=h,_.geometry=f,_.material=g,_.materialVariant=a(h),_.groupOrder=v,_.renderOrder=h.renderOrder,_.z=p,_.group=m),t++,_}function c(h,f,g,v,p,m,_){_.reversedDepth===!0&&(p=-p);const b=o(h,f,g,v,p,m);g.transmission>0?n.push(b):g.transparent===!0?s.push(b):e.push(b)}function l(h,f,g,v,p,m){const _=o(h,f,g,v,p,m);g.transmission>0?n.unshift(_):g.transparent===!0?s.unshift(_):e.unshift(_)}function u(h,f){e.length>1&&e.sort(h||Pg),n.length>1&&n.sort(f||vc),s.length>1&&s.sort(f||vc)}function d(){for(let h=t,f=i.length;h<f;h++){const g=i[h];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:c,unshift:l,finish:d,sort:u}}function Lg(){let i=new WeakMap;function t(n,s){const r=i.get(n);let a;return r===void 0?(a=new xc,i.set(n,[a])):s>=r.length?(a=new xc,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function Ng(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new F,color:new Kt};break;case"SpotLight":e={position:new F,direction:new F,color:new Kt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new F,color:new Kt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new F,skyColor:new Kt,groundColor:new Kt};break;case"RectAreaLight":e={color:new Kt,position:new F,halfWidth:new F,halfHeight:new F};break}return i[t.id]=e,e}}}function Ig(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new At};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new At};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new At,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let Dg=0;function Ug(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Fg(i){const t=new Ng,e=Ig(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new F);const s=new F,r=new we,a=new we;function o(l){let u=0,d=0,h=0;for(let I=0;I<9;I++)n.probe[I].set(0,0,0);let f=0,g=0,v=0,p=0,m=0,_=0,b=0,M=0,A=0,w=0,x=0,y=0,D=0,P=0;l.sort(Ug);for(let I=0,Y=l.length;I<Y;I++){const N=l[I],V=N.color,Q=N.intensity,H=N.distance;let at=null;if(N.shadow&&N.shadow.map&&(N.shadow.map.texture.format===xi?at=N.shadow.map.texture:at=N.shadow.map.depthTexture||N.shadow.map.texture),N.isAmbientLight)u+=V.r*Q,d+=V.g*Q,h+=V.b*Q;else if(N.isLightProbe){for(let j=0;j<9;j++)n.probe[j].addScaledVector(N.sh.coefficients[j],Q);P++}else if(N.isSunLight){const j=t.get(N);if(j.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){const lt=N.shadow,st=e.get(N);st.shadowIntensity=lt.intensity,st.shadowBias=lt.bias,st.shadowNormalBias=lt.normalBias,st.shadowRadius=lt.radius,st.shadowMapSize.copy(lt.mapSize).multiply(lt.getFrameExtents()),n.sunShadow[g]=st,n.sunShadowMap[g]=at;const xt=lt.getViewportCount();for(let zt=0;zt<xt;zt++)n.sunShadowMatrix[v+zt]=lt.getMatrix(zt),n.sunShadowCascade[v+zt]=lt._cascadeData[zt];v+=xt,g++}n.sun[f]=j,f++}else if(N.isDirectionalLight){const j=t.get(N);if(j.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){const lt=N.shadow,st=e.get(N);st.shadowIntensity=lt.intensity,st.shadowBias=lt.bias,st.shadowNormalBias=lt.normalBias,st.shadowRadius=lt.radius,st.shadowMapSize=lt.mapSize,n.directionalShadow[p]=st,n.directionalShadowMap[p]=at,n.directionalShadowMatrix[p]=N.shadow.matrix,A++}n.directional[p]=j,p++}else if(N.isSpotLight){const j=t.get(N);j.position.setFromMatrixPosition(N.matrixWorld),j.color.copy(V).multiplyScalar(Q),j.distance=H,j.coneCos=Math.cos(N.angle),j.penumbraCos=Math.cos(N.angle*(1-N.penumbra)),j.decay=N.decay,n.spot[_]=j;const lt=N.shadow;if(N.map&&(n.spotLightMap[y]=N.map,y++,lt.updateMatrices(N),N.castShadow&&D++),n.spotLightMatrix[_]=lt.matrix,N.castShadow){const st=e.get(N);st.shadowIntensity=lt.intensity,st.shadowBias=lt.bias,st.shadowNormalBias=lt.normalBias,st.shadowRadius=lt.radius,st.shadowMapSize=lt.mapSize,n.spotShadow[_]=st,n.spotShadowMap[_]=at,x++}_++}else if(N.isRectAreaLight){const j=t.get(N);j.color.copy(V).multiplyScalar(Q),j.halfWidth.set(N.width*.5,0,0),j.halfHeight.set(0,N.height*.5,0),n.rectArea[b]=j,b++}else if(N.isPointLight){const j=t.get(N);if(j.color.copy(N.color).multiplyScalar(N.intensity),j.distance=N.distance,j.decay=N.decay,N.castShadow){const lt=N.shadow,st=e.get(N);st.shadowIntensity=lt.intensity,st.shadowBias=lt.bias,st.shadowNormalBias=lt.normalBias,st.shadowRadius=lt.radius,st.shadowMapSize=lt.mapSize,st.shadowCameraNear=lt.camera.near,st.shadowCameraFar=lt.camera.far,n.pointShadow[m]=st,n.pointShadowMap[m]=at,n.pointShadowMatrix[m]=N.shadow.matrix,w++}n.point[m]=j,m++}else if(N.isHemisphereLight){const j=t.get(N);j.skyColor.copy(N.color).multiplyScalar(Q),j.groundColor.copy(N.groundColor).multiplyScalar(Q),n.hemi[M]=j,M++}}b>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Vt.LTC_FLOAT_1,n.rectAreaLTC2=Vt.LTC_FLOAT_2):(n.rectAreaLTC1=Vt.LTC_HALF_1,n.rectAreaLTC2=Vt.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=d,n.ambient[2]=h;const L=n.hash;(L.sunLength!==f||L.directionalLength!==p||L.pointLength!==m||L.spotLength!==_||L.rectAreaLength!==b||L.hemiLength!==M||L.numSunShadows!==g||L.numDirectionalShadows!==A||L.numPointShadows!==w||L.numSpotShadows!==x||L.numSpotMaps!==y||L.numLightProbes!==P)&&(n.sun.length=f,n.directional.length=p,n.spot.length=_,n.rectArea.length=b,n.point.length=m,n.hemi.length=M,n.sunShadow.length=g,n.sunShadowMap.length=g,n.sunShadowMatrix.length=v,n.sunShadowCascade.length=v,n.directionalShadow.length=A,n.directionalShadowMap.length=A,n.directionalShadowMatrix.length=A,n.pointShadow.length=w,n.pointShadowMap.length=w,n.pointShadowMatrix.length=w,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+y-D,n.spotLightMap.length=y,n.numSpotLightShadowsWithMaps=D,n.numLightProbes=P,L.sunLength=f,L.directionalLength=p,L.pointLength=m,L.spotLength=_,L.rectAreaLength=b,L.hemiLength=M,L.numSunShadows=g,L.numDirectionalShadows=A,L.numPointShadows=w,L.numSpotShadows=x,L.numSpotMaps=y,L.numLightProbes=P,n.version=Dg++)}function c(l,u){let d=0,h=0,f=0,g=0,v=0,p=0;const m=u.matrixWorldInverse;for(let _=0,b=l.length;_<b;_++){const M=l[_];if(M.isSunLight){const A=n.sun[d];A.direction.setFromMatrixPosition(M.matrixWorld),A.direction.transformDirection(m),d++}else if(M.isDirectionalLight){const A=n.directional[h];A.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(m),h++}else if(M.isSpotLight){const A=n.spot[g];A.position.setFromMatrixPosition(M.matrixWorld),A.position.applyMatrix4(m),A.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(m),g++}else if(M.isRectAreaLight){const A=n.rectArea[v];A.position.setFromMatrixPosition(M.matrixWorld),A.position.applyMatrix4(m),a.identity(),r.copy(M.matrixWorld),r.premultiply(m),a.extractRotation(r),A.halfWidth.set(M.width*.5,0,0),A.halfHeight.set(0,M.height*.5,0),A.halfWidth.applyMatrix4(a),A.halfHeight.applyMatrix4(a),v++}else if(M.isPointLight){const A=n.point[f];A.position.setFromMatrixPosition(M.matrixWorld),A.position.applyMatrix4(m),f++}else if(M.isHemisphereLight){const A=n.hemi[p];A.direction.setFromMatrixPosition(M.matrixWorld),A.direction.transformDirection(m),p++}}}return{setup:o,setupView:c,state:n}}function Mc(i){const t=new Fg(i),e=[],n=[],s=[];function r(d){u.camera=d,e.length=0,n.length=0,s.length=0}function a(d){d.isLightProbeGrid?s.push(d):e.push(d)}function o(d){n.push(d)}function c(){t.setup(e),s.sort((d,h)=>d.priority-h.priority||d.id-h.id)}function l(d){t.setupView(e,d)}const u={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:c,setupLightsView:l,pushLight:a,pushShadow:o}}function Og(i){let t=new WeakMap;function e(s,r=0){const a=t.get(s);let o;return a===void 0?(o=new Mc(i),t.set(s,[o])):r>=a.length?(o=new Mc(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}const Bg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,zg=`uniform sampler2D shadow_pass;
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
}`,kg=[new F(1,0,0),new F(-1,0,0),new F(0,1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1)],Gg=[new F(0,-1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1),new F(0,-1,0),new F(0,-1,0)],Sc=new we,Ms=new F,Ia=new F;function Hg(i,t,e){let n=new Bs;const s=new At,r=new At,a=new Le,o=new nd,c=new id,l={},u=e.maxTextureSize,d={[vi]:rn,[rn]:vi,[wn]:wn},h=new Si({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new At},radius:{value:4}},vertexShader:Bg,fragmentShader:zg}),f=h.clone();f.defines.HORIZONTAL_PASS=1;const g=new Oe;g.setAttribute("position",new an(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new ze(g,h),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ws;let m=this.type;this.render=function(w,x,y){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||w.length===0)return;this.type===Ku&&(ae("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ws);const D=i.getRenderTarget(),P=i.getActiveCubeFace(),L=i.getActiveMipmapLevel(),I=i.state;I.setBlending(Ki),I.buffers.depth.getReversed()===!0?I.buffers.color.setClear(0,0,0,0):I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);const Y=m!==this.type;Y&&x.traverse(function(N){N.material&&(Array.isArray(N.material)?N.material.forEach(V=>V.needsUpdate=!0):N.material.needsUpdate=!0)});for(let N=0,V=w.length;N<V;N++){const Q=w[N],H=Q.shadow;if(H===void 0){ae("WebGLShadowMap:",Q,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;s.copy(H.mapSize);const at=H.getFrameExtents();s.multiply(at),r.copy(H.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/at.x),s.x=r.x*at.x,H.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/at.y),s.y=r.y*at.y,H.mapSize.y=r.y));const j=i.state.buffers.depth.getReversed();if(H.camera._reversedDepth=j,H.map===null||Y===!0){if(H.map!==null&&(H.map.depthTexture!==null&&(H.map.depthTexture.dispose(),H.map.depthTexture=null),H.map.dispose()),this.type===ys){if(Q.isPointLight){ae("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}H.map=new Nn(s.x,s.y,{format:xi,type:Dn,minFilter:sn,magFilter:sn,generateMipmaps:!1}),H.map.texture.name=Q.name+".shadowMap",H.map.depthTexture=new ns(s.x,s.y,An),H.map.depthTexture.name=Q.name+".shadowMapDepth",H.map.depthTexture.format=ui,H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=Ze,H.map.depthTexture.magFilter=Ze}else Q.isPointLight?(H.map=new sl(s.x),H.map.depthTexture=new du(s.x,In)):(H.map=new Nn(s.x,s.y),H.map.depthTexture=new ns(s.x,s.y,In)),H.map.depthTexture.name=Q.name+".shadowMap",H.map.depthTexture.format=ui,this.type===ws?(H.map.depthTexture.compareFunction=j?jc:Qc,H.map.depthTexture.minFilter=sn,H.map.depthTexture.magFilter=sn):(H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=Ze,H.map.depthTexture.magFilter=Ze);H.camera.updateProjectionMatrix()}H.map.isWebGLCubeRenderTarget!==!0&&(H.map.width!==s.x||H.map.height!==s.y)&&H.map.setSize(s.x,s.y);const lt=H.map.isWebGLCubeRenderTarget?6:H.getViewportCount();Q.isPointLight!==!0&&H.updateMatrices(Q,y);const st=(H.camera.layers.mask&4294967294)!==0?H.camera.layers:y.layers;for(let xt=0;xt<lt;xt++){const zt=H.getCamera(xt);if(Q.isPointLight){const G=H.camera,ht=H.matrix,X=Q.distance||G.far;X!==G.far&&(G.far=X,G.updateProjectionMatrix()),Ms.setFromMatrixPosition(Q.matrixWorld),G.position.copy(Ms),Ia.copy(G.position),Ia.add(kg[xt]),G.up.copy(Gg[xt]),G.lookAt(Ia),G.updateMatrixWorld(),ht.makeTranslation(-Ms.x,-Ms.y,-Ms.z),Sc.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),H._frustum.setFromProjectionMatrix(Sc,G.coordinateSystem,G.reversedDepth)}if(H.map.isWebGLCubeRenderTarget)i.setRenderTarget(H.map,xt),i.clear();else{xt===0&&(i.setRenderTarget(H.map),i.clear());const G=H.getViewport(xt);a.set(r.x*G.x,r.y*G.y,r.x*G.z,r.y*G.w),I.viewport(a)}n=H.getFrustum(xt),M(x,y,zt,Q,st,this.type)}H.isPointLightShadow!==!0&&this.type===ys&&_(H,y),H.needsUpdate=!1}m=this.type,p.needsUpdate=!1,i.setRenderTarget(D,P,L)};function _(w,x){const y=t.update(v);h.defines.VSM_SAMPLES!==w.blurSamples&&(h.defines.VSM_SAMPLES=w.blurSamples,f.defines.VSM_SAMPLES=w.blurSamples,h.needsUpdate=!0,f.needsUpdate=!0),w.mapPass===null?w.mapPass=new Nn(s.x,s.y,{format:xi,type:Dn}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),h.uniforms.shadow_pass.value=w.map.depthTexture,h.uniforms.resolution.value.set(w.map.width,w.map.height),h.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(x,null,y,h,v,null),f.uniforms.shadow_pass.value=w.mapPass.texture,f.uniforms.resolution.value.set(w.map.width,w.map.height),f.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(x,null,y,f,v,null)}function b(w,x,y,D){let P=null;const L=y.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(L!==void 0)P=L;else if(P=y.isPointLight===!0?c:o,i.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){const I=P.uuid,Y=x.uuid;let N=l[I];N===void 0&&(N={},l[I]=N);let V=N[Y];V===void 0&&(V=P.clone(),N[Y]=V,x.addEventListener("dispose",A)),P=V}if(P.visible=x.visible,P.wireframe=x.wireframe,D===ys?P.side=x.shadowSide!==null?x.shadowSide:x.side:P.side=x.shadowSide!==null?x.shadowSide:d[x.side],P.alphaMap=x.alphaMap,P.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,P.map=x.map,P.clipShadows=x.clipShadows,P.clippingPlanes=x.clippingPlanes,P.clipIntersection=x.clipIntersection,P.displacementMap=x.displacementMap,P.displacementScale=x.displacementScale,P.displacementBias=x.displacementBias,P.wireframeLinewidth=x.wireframeLinewidth,P.linewidth=x.linewidth,y.isPointLight===!0&&P.isMeshDistanceMaterial===!0){const I=i.properties.get(P);I.light=y}return P}function M(w,x,y,D,P,L){if(w.visible===!1)return;if(w.layers.test(P)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&L===ys)&&(!w.frustumCulled||w.intersectsFrustum(n))){w.modelViewMatrix.multiplyMatrices(y.matrixWorldInverse,w.matrixWorld);const N=t.update(w),V=w.material;if(Array.isArray(V)){const Q=N.groups;for(let H=0,at=Q.length;H<at;H++){const j=Q[H],lt=V[j.materialIndex];if(lt&&lt.visible){const st=b(w,lt,D,L);w.onBeforeShadow(i,w,x,y,N,st,j),i.renderBufferDirect(y,null,N,st,w,j),w.onAfterShadow(i,w,x,y,N,st,j)}}}else if(V.visible){const Q=b(w,V,D,L);w.onBeforeShadow(i,w,x,y,N,Q,null),i.renderBufferDirect(y,null,N,Q,w,null),w.onAfterShadow(i,w,x,y,N,Q,null)}}const Y=w.children;for(let N=0,V=Y.length;N<V;N++)M(Y[N],x,y,D,P,L)}function A(w){w.target.removeEventListener("dispose",A);for(const y in l){const D=l[y],P=w.target.uuid;P in D&&(D[P].dispose(),delete D[P])}}}function Vg(i,t){function e(){let U=!1;const dt=new Le;let ot=null;const Ct=new Le(0,0,0,0);return{setMask:function(yt){ot!==yt&&!U&&(i.colorMask(yt,yt,yt,yt),ot=yt)},setLocked:function(yt){U=yt},setClear:function(yt,Lt,Jt,re,Et){Et===!0&&(yt*=re,Lt*=re,Jt*=re),dt.set(yt,Lt,Jt,re),Ct.equals(dt)===!1&&(i.clearColor(yt,Lt,Jt,re),Ct.copy(dt))},reset:function(){U=!1,ot=null,Ct.set(-1,0,0,0)}}}function n(){let U=!1,dt=!1,ot=null,Ct=null,yt=null;return{setReversed:function(Lt){if(dt!==Lt){const Jt=t.get("EXT_clip_control");Lt?Jt.clipControlEXT(Jt.LOWER_LEFT_EXT,Jt.ZERO_TO_ONE_EXT):Jt.clipControlEXT(Jt.LOWER_LEFT_EXT,Jt.NEGATIVE_ONE_TO_ONE_EXT),dt=Lt;const re=yt;yt=null,this.setClear(re)}},getReversed:function(){return dt},setTest:function(Lt){Lt?R(i.DEPTH_TEST):k(i.DEPTH_TEST)},setMask:function(Lt){ot!==Lt&&!U&&(i.depthMask(Lt),ot=Lt)},setFunc:function(Lt){if(dt&&(Lt=Ph[Lt]),Ct!==Lt){switch(Lt){case Va:i.depthFunc(i.NEVER);break;case Wa:i.depthFunc(i.ALWAYS);break;case Xa:i.depthFunc(i.LESS);break;case Ns:i.depthFunc(i.LEQUAL);break;case qa:i.depthFunc(i.EQUAL);break;case Ya:i.depthFunc(i.GEQUAL);break;case $a:i.depthFunc(i.GREATER);break;case Za:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Ct=Lt}},setLocked:function(Lt){U=Lt},setClear:function(Lt){yt!==Lt&&(yt=Lt,dt&&(Lt=1-Lt),i.clearDepth(Lt))},reset:function(){U=!1,ot=null,Ct=null,yt=null,dt=!1}}}function s(){let U=!1,dt=null,ot=null,Ct=null,yt=null,Lt=null,Jt=null,re=null,Et=null;return{setTest:function(Xt){U||(Xt?R(i.STENCIL_TEST):k(i.STENCIL_TEST))},setMask:function(Xt){dt!==Xt&&!U&&(i.stencilMask(Xt),dt=Xt)},setFunc:function(Xt,se,kt){(ot!==Xt||Ct!==se||yt!==kt)&&(i.stencilFunc(Xt,se,kt),ot=Xt,Ct=se,yt=kt)},setOp:function(Xt,se,kt){(Lt!==Xt||Jt!==se||re!==kt)&&(i.stencilOp(Xt,se,kt),Lt=Xt,Jt=se,re=kt)},setLocked:function(Xt){U=Xt},setClear:function(Xt){Et!==Xt&&(i.clearStencil(Xt),Et=Xt)},reset:function(){U=!1,dt=null,ot=null,Ct=null,yt=null,Lt=null,Jt=null,re=null,Et=null}}}const r=new e,a=new n,o=new s;let c={};const l=new WeakMap;let u={},d={},h={},f=new WeakMap,g=[],v=null,p=!1,m=null,_=null,b=null,M=null,A=null,w=null,x=null,y=new Kt(0,0,0),D=0,P=!1,L=null,I=null,Y=null,N=null,V=null;const Q=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let H=!1,at=0;const j=i.getParameter(i.VERSION);j.indexOf("WebGL")!==-1?(at=parseFloat(/^WebGL (\d)/.exec(j)[1]),H=at>=1):j.indexOf("OpenGL ES")!==-1&&(at=parseFloat(/^OpenGL ES (\d)/.exec(j)[1]),H=at>=2);let lt=null,st={};const xt=i.getParameter(i.SCISSOR_BOX),zt=i.getParameter(i.VIEWPORT),G=new Le().fromArray(xt),ht=new Le().fromArray(zt);function X(U,dt,ot,Ct){const yt=new Uint8Array(4),Lt=i.createTexture();i.bindTexture(U,Lt),i.texParameteri(U,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(U,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Jt=0;Jt<ot;Jt++)U===i.TEXTURE_3D||U===i.TEXTURE_2D_ARRAY?i.texImage3D(dt,0,i.RGBA,1,1,Ct,0,i.RGBA,i.UNSIGNED_BYTE,yt):i.texImage2D(dt+Jt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,yt);return Lt}const T={};T[i.TEXTURE_2D]=X(i.TEXTURE_2D,i.TEXTURE_2D,1),T[i.TEXTURE_CUBE_MAP]=X(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),T[i.TEXTURE_2D_ARRAY]=X(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),T[i.TEXTURE_3D]=X(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),R(i.DEPTH_TEST),a.setFunc(Ns),_t(!1),vt(dl),R(i.CULL_FACE),q(Ki);function R(U){u[U]!==!0&&(i.enable(U),u[U]=!0)}function k(U){u[U]!==!1&&(i.disable(U),u[U]=!1)}function J(U,dt){return h[U]!==dt?(i.bindFramebuffer(U,dt),h[U]=dt,U===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=dt),U===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=dt),!0):!1}function W(U,dt){let ot=g,Ct=!1;if(U){ot=f.get(dt),ot===void 0&&(ot=[],f.set(dt,ot));const yt=U.textures;if(ot.length!==yt.length||ot[0]!==i.COLOR_ATTACHMENT0){for(let Lt=0,Jt=yt.length;Lt<Jt;Lt++)ot[Lt]=i.COLOR_ATTACHMENT0+Lt;ot.length=yt.length,Ct=!0}}else ot[0]!==i.BACK&&(ot[0]=i.BACK,Ct=!0);Ct&&i.drawBuffers(ot)}function et(U){return v!==U?(i.useProgram(U),v=U,!0):!1}const ct={[Yi]:i.FUNC_ADD,[ju]:i.FUNC_SUBTRACT,[th]:i.FUNC_REVERSE_SUBTRACT};ct[eh]=i.MIN,ct[nh]=i.MAX;const B={[ih]:i.ZERO,[sh]:i.ONE,[rh]:i.SRC_COLOR,[Oc]:i.SRC_ALPHA,[hh]:i.SRC_ALPHA_SATURATE,[ch]:i.DST_COLOR,[oh]:i.DST_ALPHA,[ah]:i.ONE_MINUS_SRC_COLOR,[Bc]:i.ONE_MINUS_SRC_ALPHA,[uh]:i.ONE_MINUS_DST_COLOR,[lh]:i.ONE_MINUS_DST_ALPHA,[fh]:i.CONSTANT_COLOR,[dh]:i.ONE_MINUS_CONSTANT_COLOR,[ph]:i.CONSTANT_ALPHA,[mh]:i.ONE_MINUS_CONSTANT_ALPHA};function q(U,dt,ot,Ct,yt,Lt,Jt,re,Et,Xt){if(U===Ki){p===!0&&(k(i.BLEND),p=!1);return}if(p===!1&&(R(i.BLEND),p=!0),U!==Qu){if(U!==m||Xt!==P){if((_!==Yi||A!==Yi)&&(i.blendEquation(i.FUNC_ADD),_=Yi,A=Yi),Xt)switch(U){case As:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case pl:i.blendFunc(i.ONE,i.ONE);break;case ml:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case gl:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Me("WebGLState: Invalid blending: ",U);break}else switch(U){case As:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case pl:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case ml:Me("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case gl:Me("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Me("WebGLState: Invalid blending: ",U);break}b=null,M=null,w=null,x=null,y.set(0,0,0),D=0,m=U,P=Xt}return}yt=yt||dt,Lt=Lt||ot,Jt=Jt||Ct,(dt!==_||yt!==A)&&(i.blendEquationSeparate(ct[dt],ct[yt]),_=dt,A=yt),(ot!==b||Ct!==M||Lt!==w||Jt!==x)&&(i.blendFuncSeparate(B[ot],B[Ct],B[Lt],B[Jt]),b=ot,M=Ct,w=Lt,x=Jt),(re.equals(y)===!1||Et!==D)&&(i.blendColor(re.r,re.g,re.b,Et),y.copy(re),D=Et),m=U,P=!1}function nt(U,dt){U.side===wn?k(i.CULL_FACE):R(i.CULL_FACE);let ot=U.side===rn;dt&&(ot=!ot),_t(ot),U.blending===As&&U.transparent===!1?q(Ki):q(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),a.setFunc(U.depthFunc),a.setTest(U.depthTest),a.setMask(U.depthWrite),r.setMask(U.colorWrite);const Ct=U.stencilWrite;o.setTest(Ct),Ct&&(o.setMask(U.stencilWriteMask),o.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),o.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),wt(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?R(i.SAMPLE_ALPHA_TO_COVERAGE):k(i.SAMPLE_ALPHA_TO_COVERAGE)}function _t(U){L!==U&&(U?i.frontFace(i.CW):i.frontFace(i.CCW),L=U)}function vt(U){U!==Zu?(R(i.CULL_FACE),U!==I&&(U===dl?i.cullFace(i.BACK):U===Ju?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):k(i.CULL_FACE),I=U}function mt(U){U!==Y&&(H&&i.lineWidth(U),Y=U)}function wt(U,dt,ot){U?(R(i.POLYGON_OFFSET_FILL),(N!==dt||V!==ot)&&(N=dt,V=ot,a.getReversed()&&(dt=-dt,ot=-ot),i.polygonOffset(dt,ot))):k(i.POLYGON_OFFSET_FILL)}function Gt(U){U?R(i.SCISSOR_TEST):k(i.SCISSOR_TEST)}function Wt(U){U===void 0&&(U=i.TEXTURE0+Q-1),lt!==U&&(i.activeTexture(U),lt=U)}function Qt(U,dt,ot){ot===void 0&&(lt===null?ot=i.TEXTURE0+Q-1:ot=lt);let Ct=st[ot];Ct===void 0&&(Ct={type:void 0,texture:void 0},st[ot]=Ct),(Ct.type!==U||Ct.texture!==dt)&&(lt!==ot&&(i.activeTexture(ot),lt=ot),i.bindTexture(U,dt||T[U]),Ct.type=U,Ct.texture=dt)}function O(){const U=st[lt];U!==void 0&&U.type!==void 0&&(i.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function ce(){try{i.compressedTexImage2D(...arguments)}catch(U){Me("WebGLState:",U)}}function Yt(){try{i.compressedTexImage3D(...arguments)}catch(U){Me("WebGLState:",U)}}function Bt(){try{i.texSubImage2D(...arguments)}catch(U){Me("WebGLState:",U)}}function pt(){try{i.texSubImage3D(...arguments)}catch(U){Me("WebGLState:",U)}}function Se(){try{i.compressedTexSubImage2D(...arguments)}catch(U){Me("WebGLState:",U)}}function Zt(){try{i.compressedTexSubImage3D(...arguments)}catch(U){Me("WebGLState:",U)}}function ee(){try{i.texStorage2D(...arguments)}catch(U){Me("WebGLState:",U)}}function C(){try{i.texStorage3D(...arguments)}catch(U){Me("WebGLState:",U)}}function S(){try{i.texImage2D(...arguments)}catch(U){Me("WebGLState:",U)}}function $(){try{i.texImage3D(...arguments)}catch(U){Me("WebGLState:",U)}}function Mt(U){return d[U]!==void 0?d[U]:i.getParameter(U)}function gt(U,dt){d[U]!==dt&&(i.pixelStorei(U,dt),d[U]=dt)}function Rt(U){G.equals(U)===!1&&(i.scissor(U.x,U.y,U.z,U.w),G.copy(U))}function St(U){ht.equals(U)===!1&&(i.viewport(U.x,U.y,U.z,U.w),ht.copy(U))}function ut(U,dt){let ot=l.get(dt);ot===void 0&&(ot=new WeakMap,l.set(dt,ot));let Ct=ot.get(U);Ct===void 0&&(Ct=i.getUniformBlockIndex(dt,U.name),i.uniformBlockBinding(dt,Ct,Ct),ot.set(U,Ct))}function ft(U,dt,ot){const yt=l.get(dt).get(U);c[yt]!==ot&&(i.bindBufferBase(i.UNIFORM_BUFFER,yt,ot),c[yt]=ot)}function Pt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},d={},lt=null,st={},h={},c={},f=new WeakMap,g=[],v=null,p=!1,m=null,_=null,b=null,M=null,A=null,w=null,x=null,y=new Kt(0,0,0),D=0,P=!1,L=null,I=null,Y=null,N=null,V=null,G.set(0,0,i.canvas.width,i.canvas.height),ht.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:R,disable:k,bindFramebuffer:J,drawBuffers:W,useProgram:et,setBlending:q,setMaterial:nt,setFlipSided:_t,setCullFace:vt,setLineWidth:mt,setPolygonOffset:wt,setScissorTest:Gt,activeTexture:Wt,bindTexture:Qt,unbindTexture:O,compressedTexImage2D:ce,compressedTexImage3D:Yt,texImage2D:S,texImage3D:$,pixelStorei:gt,getParameter:Mt,updateUBOMapping:ut,uniformBlockBinding:ft,texStorage2D:ee,texStorage3D:C,texSubImage2D:Bt,texSubImage3D:pt,compressedTexSubImage2D:Se,compressedTexSubImage3D:Zt,scissor:Rt,viewport:St,reset:Pt}}function Wg(i,t,e,n,s,r,a){const o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new At,u=new WeakMap,d=new Set;let h;const f=new WeakMap,g=new Set,v=new FinalizationRegistry(C=>g.delete(C));let p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(C,S){return p?new OffscreenCanvas(C,S):kr("canvas")}function _(C,S,$){let Mt=1;const gt=ee(C);if((gt.width>$||gt.height>$)&&(Mt=$/Math.max(gt.width,gt.height)),Mt<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){const Rt=Math.floor(Mt*gt.width),St=Math.floor(Mt*gt.height);h===void 0&&(h=m(Rt,St));const ut=S?m(Rt,St):h;return ut.width=Rt,ut.height=St,ut.getContext("2d").drawImage(C,0,0,Rt,St),ae("WebGLRenderer: Texture has been resized from ("+gt.width+"x"+gt.height+") to ("+Rt+"x"+St+")."),ut}else return"data"in C&&ae("WebGLRenderer: Image in DataTexture is too big ("+gt.width+"x"+gt.height+")."),C;return C}function b(C){return C.generateMipmaps}function M(C){i.generateMipmap(C)}function A(C){return C.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?i.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function w(C,S,$,Mt,gt,Rt=!1){if(C!==null){if(i[C]!==void 0)return i[C];ae("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let St;Mt&&(St=t.get("EXT_texture_norm16"),St||ae("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ut=S;if(S===i.RED&&($===i.FLOAT&&(ut=i.R32F),$===i.HALF_FLOAT&&(ut=i.R16F),$===i.UNSIGNED_BYTE&&(ut=i.R8),$===i.UNSIGNED_SHORT&&St&&(ut=St.R16_EXT),$===i.SHORT&&St&&(ut=St.R16_SNORM_EXT)),S===i.RED_INTEGER&&($===i.UNSIGNED_BYTE&&(ut=i.R8UI),$===i.UNSIGNED_SHORT&&(ut=i.R16UI),$===i.UNSIGNED_INT&&(ut=i.R32UI),$===i.BYTE&&(ut=i.R8I),$===i.SHORT&&(ut=i.R16I),$===i.INT&&(ut=i.R32I)),S===i.RG&&($===i.FLOAT&&(ut=i.RG32F),$===i.HALF_FLOAT&&(ut=i.RG16F),$===i.UNSIGNED_BYTE&&(ut=i.RG8),$===i.UNSIGNED_SHORT&&St&&(ut=St.RG16_EXT),$===i.SHORT&&St&&(ut=St.RG16_SNORM_EXT)),S===i.RG_INTEGER&&($===i.UNSIGNED_BYTE&&(ut=i.RG8UI),$===i.UNSIGNED_SHORT&&(ut=i.RG16UI),$===i.UNSIGNED_INT&&(ut=i.RG32UI),$===i.BYTE&&(ut=i.RG8I),$===i.SHORT&&(ut=i.RG16I),$===i.INT&&(ut=i.RG32I)),S===i.RGB_INTEGER&&($===i.UNSIGNED_BYTE&&(ut=i.RGB8UI),$===i.UNSIGNED_SHORT&&(ut=i.RGB16UI),$===i.UNSIGNED_INT&&(ut=i.RGB32UI),$===i.BYTE&&(ut=i.RGB8I),$===i.SHORT&&(ut=i.RGB16I),$===i.INT&&(ut=i.RGB32I)),S===i.RGBA_INTEGER&&($===i.UNSIGNED_BYTE&&(ut=i.RGBA8UI),$===i.UNSIGNED_SHORT&&(ut=i.RGBA16UI),$===i.UNSIGNED_INT&&(ut=i.RGBA32UI),$===i.BYTE&&(ut=i.RGBA8I),$===i.SHORT&&(ut=i.RGBA16I),$===i.INT&&(ut=i.RGBA32I)),S===i.RGB&&($===i.UNSIGNED_SHORT&&St&&(ut=St.RGB16_EXT),$===i.SHORT&&St&&(ut=St.RGB16_SNORM_EXT),$===i.UNSIGNED_INT_5_9_9_9_REV&&(ut=i.RGB9_E5),$===i.UNSIGNED_INT_10F_11F_11F_REV&&(ut=i.R11F_G11F_B10F)),S===i.RGBA){const ft=Rt?zr:ve.getTransfer(gt);$===i.FLOAT&&(ut=i.RGBA32F),$===i.HALF_FLOAT&&(ut=i.RGBA16F),$===i.UNSIGNED_BYTE&&(ut=ft===Ee?i.SRGB8_ALPHA8:i.RGBA8),$===i.UNSIGNED_SHORT&&St&&(ut=St.RGBA16_EXT),$===i.SHORT&&St&&(ut=St.RGBA16_SNORM_EXT),$===i.UNSIGNED_SHORT_4_4_4_4&&(ut=i.RGBA4),$===i.UNSIGNED_SHORT_5_5_5_1&&(ut=i.RGB5_A1)}return(ut===i.R16F||ut===i.R32F||ut===i.RG16F||ut===i.RG32F||ut===i.RGBA16F||ut===i.RGBA32F)&&t.get("EXT_color_buffer_float"),ut}function x(C,S){let $;return C?S===null||S===In||S===es?$=i.DEPTH24_STENCIL8:S===An?$=i.DEPTH32F_STENCIL8:S===Us&&($=i.DEPTH24_STENCIL8,ae("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===In||S===es?$=i.DEPTH_COMPONENT24:S===An?$=i.DEPTH_COMPONENT32F:S===Us&&($=i.DEPTH_COMPONENT16),$}function y(C,S){return b(C)===!0||C.isFramebufferTexture&&C.minFilter!==Ze&&C.minFilter!==sn?Math.log2(Math.max(S.width,S.height))+1:C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?S.mipmaps.length:1}function D(C){const S=new WeakRef(C);n.get(C).__ref=S,g.add(S),v.register(C,S,S)}function P(C){const S=n.get(C).__ref;S!==void 0&&(g.delete(S),v.unregister(S))}function L(C){Y(C.target)}function I(C){N(C.target)}function Y(C){C.removeEventListener("dispose",L),P(C),Q(C),C.isVideoTexture&&u.delete(C),C.isHTMLTexture&&d.delete(C)}function N(C){C.removeEventListener("dispose",I),P(C),at(C)}function V(){for(const C of g){const S=C.deref();S!==void 0&&(S.isRenderTarget===!0?N(S):Y(S))}g.clear(),d.clear()}function Q(C){const S=n.get(C);if(S.__webglInit===void 0)return;const $=C.source,Mt=f.get($);if(Mt){const gt=Mt[S.__cacheKey];gt.usedTimes--,gt.usedTimes===0&&H(C),Object.keys(Mt).length===0&&f.delete($)}n.remove(C)}function H(C){const S=n.get(C);i.deleteTexture(S.__webglTexture);const $=C.source,Mt=f.get($);delete Mt[S.__cacheKey],a.memory.textures--}function at(C){const S=n.get(C);S.__depthDisposeCallback&&S.__depthDisposeCallback();const $=C.depthTexture;if($&&$.renderTarget===C&&Y($),C.isWebGLCubeRenderTarget)for(let gt=0;gt<6;gt++){if(Array.isArray(S.__webglFramebuffer[gt]))for(let Rt=0;Rt<S.__webglFramebuffer[gt].length;Rt++)i.deleteFramebuffer(S.__webglFramebuffer[gt][Rt]);else i.deleteFramebuffer(S.__webglFramebuffer[gt]);S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer[gt])}else{if(Array.isArray(S.__webglFramebuffer))for(let gt=0;gt<S.__webglFramebuffer.length;gt++)i.deleteFramebuffer(S.__webglFramebuffer[gt]);else i.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&i.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let gt=0;gt<S.__webglColorRenderbuffer.length;gt++)S.__webglColorRenderbuffer[gt]&&i.deleteRenderbuffer(S.__webglColorRenderbuffer[gt]);S.__webglDepthRenderbuffer&&i.deleteRenderbuffer(S.__webglDepthRenderbuffer)}const Mt=C.textures;for(let gt=0,Rt=Mt.length;gt<Rt;gt++){const St=n.get(Mt[gt]);St.__webglTexture&&(i.deleteTexture(St.__webglTexture),a.memory.textures--),n.remove(Mt[gt])}n.remove(C)}let j=0;function lt(){j=0}function st(){return j}function xt(C){j=C}function zt(){const C=j;return C>=s.maxTextures&&ae("WebGLTextures: Trying to use "+(C+1)+" texture units while this GPU supports only "+s.maxTextures),j+=1,C}function G(C){const S=[];return S.push(C.wrapS),S.push(C.wrapT),S.push(C.wrapR||0),S.push(C.magFilter),S.push(C.minFilter),S.push(C.anisotropy),S.push(C.internalFormat),S.push(C.format),S.push(C.type),S.push(C.generateMipmaps),S.push(C.mipmapsAutoUpdate),S.push(C.premultiplyAlpha),S.push(C.flipY),S.push(C.unpackAlignment),S.push(C.colorSpace),S.join()}function ht(C,S){const $=n.get(C);if(C.isVideoTexture&&Se(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&$.__version!==C.version){const Mt=C.image;if(Mt===null)ae("WebGLRenderer: Texture marked for update but no image data found.");else if(Mt.complete===!1)ae("WebGLRenderer: Texture marked for update but image is incomplete");else{nt($,C,S);return}}else C.isExternalTexture&&($.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,$.__webglTexture,i.TEXTURE0+S)}function X(C,S){const $=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&$.__version!==C.version){nt($,C,S);return}else C.isExternalTexture&&($.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,$.__webglTexture,i.TEXTURE0+S)}function T(C,S){const $=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&$.__version!==C.version){nt($,C,S);return}e.bindTexture(i.TEXTURE_3D,$.__webglTexture,i.TEXTURE0+S)}function R(C,S){const $=n.get(C);if(C.version>0&&$.__version!==C.version){_t($,C,S);return}e.bindTexture(i.TEXTURE_CUBE_MAP,$.__webglTexture,i.TEXTURE0+S)}const k={[Ds]:i.REPEAT,[Wn]:i.CLAMP_TO_EDGE,[Ja]:i.MIRRORED_REPEAT},J={[Ze]:i.NEAREST,[vh]:i.NEAREST_MIPMAP_NEAREST,[Js]:i.NEAREST_MIPMAP_LINEAR,[sn]:i.LINEAR,[ra]:i.LINEAR_MIPMAP_NEAREST,[li]:i.LINEAR_MIPMAP_LINEAR},W={[yh]:i.NEVER,[tu]:i.ALWAYS,[bh]:i.LESS,[Qc]:i.LEQUAL,[Eh]:i.EQUAL,[jc]:i.GEQUAL,[wh]:i.GREATER,[Ah]:i.NOTEQUAL};function et(C,S){if(S.type===An&&t.has("OES_texture_float_linear")===!1&&(S.magFilter===sn||S.magFilter===ra||S.magFilter===Js||S.magFilter===li||S.minFilter===sn||S.minFilter===ra||S.minFilter===Js||S.minFilter===li)&&ae("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(C,i.TEXTURE_WRAP_S,k[S.wrapS]),i.texParameteri(C,i.TEXTURE_WRAP_T,k[S.wrapT]),(C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY)&&i.texParameteri(C,i.TEXTURE_WRAP_R,k[S.wrapR]),i.texParameteri(C,i.TEXTURE_MAG_FILTER,J[S.magFilter]),i.texParameteri(C,i.TEXTURE_MIN_FILTER,J[S.minFilter]),S.compareFunction&&(i.texParameteri(C,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(C,i.TEXTURE_COMPARE_FUNC,W[S.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===Ze||S.minFilter!==Js&&S.minFilter!==li||S.type===An&&t.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){const $=t.get("EXT_texture_filter_anisotropic");i.texParameterf(C,$.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function ct(C,S){let $=!1;C.__webglInit===void 0&&(C.__webglInit=!0,S.addEventListener("dispose",L),D(S));const Mt=S.source;let gt=f.get(Mt);gt===void 0&&(gt={},f.set(Mt,gt));const Rt=G(S);if(Rt!==C.__cacheKey){gt[Rt]===void 0&&(gt[Rt]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,$=!0),gt[Rt].usedTimes++;const St=gt[C.__cacheKey];St!==void 0&&(gt[C.__cacheKey].usedTimes--,St.usedTimes===0&&H(S)),C.__cacheKey=Rt,C.__webglTexture=gt[Rt].texture}return $}function B(C,S,$){return Math.floor(Math.floor(C/$)/S)}function q(C,S,$,Mt){const Rt=C.updateRanges;if(Rt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,S.width,S.height,$,Mt,S.data);else{Rt.sort((U,dt)=>U.start-dt.start);let St=0;for(let U=1;U<Rt.length;U++){const dt=Rt[St],ot=Rt[U],Ct=dt.start+dt.count,yt=B(ot.start,S.width,4),Lt=B(dt.start,S.width,4);ot.start<=Ct+1&&yt===Lt&&B(ot.start+ot.count-1,S.width,4)===yt?dt.count=Math.max(dt.count,ot.start+ot.count-dt.start):(++St,Rt[St]=ot)}Rt.length=St+1;const ut=e.getParameter(i.UNPACK_ROW_LENGTH),ft=e.getParameter(i.UNPACK_SKIP_PIXELS),Pt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,S.width);for(let U=0,dt=Rt.length;U<dt;U++){const ot=Rt[U],Ct=Math.floor(ot.start/4),yt=Math.ceil(ot.count/4),Lt=Ct%S.width,Jt=Math.floor(Ct/S.width),re=yt,Et=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,Lt),e.pixelStorei(i.UNPACK_SKIP_ROWS,Jt),e.texSubImage2D(i.TEXTURE_2D,0,Lt,Jt,re,Et,$,Mt,S.data)}C.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,ut),e.pixelStorei(i.UNPACK_SKIP_PIXELS,ft),e.pixelStorei(i.UNPACK_SKIP_ROWS,Pt)}}function nt(C,S,$){let Mt=i.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(Mt=i.TEXTURE_2D_ARRAY),S.isData3DTexture&&(Mt=i.TEXTURE_3D);const gt=ct(C,S),Rt=S.source;e.bindTexture(Mt,C.__webglTexture,i.TEXTURE0+$);const St=n.get(Rt);if(Rt.version!==St.__version||gt===!0){if(e.activeTexture(i.TEXTURE0+$),(typeof ImageBitmap<"u"&&S.image instanceof ImageBitmap)===!1){const Et=ve.getPrimaries(ve.workingColorSpace),Xt=S.colorSpace===oi?null:ve.getPrimaries(S.colorSpace),se=S.colorSpace===oi||Et===Xt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,se)}e.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment);let ft=_(S.image,!1,s.maxTextureSize);ft=Zt(S,ft);const Pt=r.convert(S.format,S.colorSpace),U=r.convert(S.type);let dt=w(S.internalFormat,Pt,U,S.normalized,S.colorSpace,S.isVideoTexture);et(Mt,S);let ot;const Ct=S.mipmaps,yt=S.isVideoTexture!==!0,Lt=St.__version===void 0||gt===!0,Jt=Rt.dataReady,re=y(S,ft);if(S.isDepthTexture)dt=x(S.format===ci,S.type),Lt&&(yt?e.texStorage2D(i.TEXTURE_2D,1,dt,ft.width,ft.height):e.texImage2D(i.TEXTURE_2D,0,dt,ft.width,ft.height,0,Pt,U,null));else if(S.isDataTexture)if(Ct.length>0){yt&&Lt&&e.texStorage2D(i.TEXTURE_2D,re,dt,Ct[0].width,Ct[0].height);for(let Et=0,Xt=Ct.length;Et<Xt;Et++)ot=Ct[Et],yt?Jt&&e.texSubImage2D(i.TEXTURE_2D,Et,0,0,ot.width,ot.height,Pt,U,ot.data):e.texImage2D(i.TEXTURE_2D,Et,dt,ot.width,ot.height,0,Pt,U,ot.data);S.generateMipmaps=!1}else yt?(Lt&&e.texStorage2D(i.TEXTURE_2D,re,dt,ft.width,ft.height),Jt&&q(S,ft,Pt,U)):e.texImage2D(i.TEXTURE_2D,0,dt,ft.width,ft.height,0,Pt,U,ft.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){yt&&Lt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,re,dt,Ct[0].width,Ct[0].height,ft.depth);for(let Et=0,Xt=Ct.length;Et<Xt;Et++)if(ot=Ct[Et],S.format!==Ln)if(Pt!==null)if(yt){if(Jt)if(S.layerUpdates.size>0){const se=tc(ot.width,ot.height,S.format,S.type);for(const kt of S.layerUpdates){const xe=ot.data.subarray(kt*se/ot.data.BYTES_PER_ELEMENT,(kt+1)*se/ot.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Et,0,0,kt,ot.width,ot.height,1,Pt,xe)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Et,0,0,0,ot.width,ot.height,ft.depth,Pt,ot.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Et,dt,ot.width,ot.height,ft.depth,0,ot.data,0,0);else ae("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else yt?Jt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,Et,0,0,0,ot.width,ot.height,ft.depth,Pt,U,ot.data):e.texImage3D(i.TEXTURE_2D_ARRAY,Et,dt,ot.width,ot.height,ft.depth,0,Pt,U,ot.data);S.layerUpdates.size>0&&S.clearLayerUpdates()}else{yt&&Lt&&e.texStorage2D(i.TEXTURE_2D,re,dt,Ct[0].width,Ct[0].height);for(let Et=0,Xt=Ct.length;Et<Xt;Et++)ot=Ct[Et],S.format!==Ln?Pt!==null?yt?Jt&&e.compressedTexSubImage2D(i.TEXTURE_2D,Et,0,0,ot.width,ot.height,Pt,ot.data):e.compressedTexImage2D(i.TEXTURE_2D,Et,dt,ot.width,ot.height,0,ot.data):ae("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):yt?Jt&&e.texSubImage2D(i.TEXTURE_2D,Et,0,0,ot.width,ot.height,Pt,U,ot.data):e.texImage2D(i.TEXTURE_2D,Et,dt,ot.width,ot.height,0,Pt,U,ot.data)}else if(S.isDataArrayTexture)if(yt){if(Lt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,re,dt,ft.width,ft.height,ft.depth),Jt)if(S.layerUpdates.size>0){const Et=tc(ft.width,ft.height,S.format,S.type);for(const Xt of S.layerUpdates){const se=ft.data.subarray(Xt*Et/ft.data.BYTES_PER_ELEMENT,(Xt+1)*Et/ft.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Xt,ft.width,ft.height,1,Pt,U,se)}S.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ft.width,ft.height,ft.depth,Pt,U,ft.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,dt,ft.width,ft.height,ft.depth,0,Pt,U,ft.data);else if(S.isData3DTexture)yt?(Lt&&e.texStorage3D(i.TEXTURE_3D,re,dt,ft.width,ft.height,ft.depth),Jt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ft.width,ft.height,ft.depth,Pt,U,ft.data)):e.texImage3D(i.TEXTURE_3D,0,dt,ft.width,ft.height,ft.depth,0,Pt,U,ft.data);else if(S.isFramebufferTexture){if(Lt)if(yt)e.texStorage2D(i.TEXTURE_2D,re,dt,ft.width,ft.height);else{let Et=ft.width,Xt=ft.height;for(let se=0;se<re;se++)e.texImage2D(i.TEXTURE_2D,se,dt,Et,Xt,0,Pt,U,null),Et>>=1,Xt>>=1}}else if(S.isHTMLTexture){if("texElementImage2D"in i){const Et=i.canvas;if(Et.hasAttribute("layoutsubtree")||Et.setAttribute("layoutsubtree","true"),ft.parentNode!==Et){Et.appendChild(ft),d.add(S),Et.onpaint=Xt=>{const se=Xt.changedElements;for(const kt of d)se.includes(kt.image)&&(kt.needsUpdate=!0)},Et.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,ft);else{const se=i.RGBA,kt=i.RGBA,xe=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,se,kt,xe,ft)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Ct.length>0){if(yt&&Lt){const Et=ee(Ct[0]);e.texStorage2D(i.TEXTURE_2D,re,dt,Et.width,Et.height)}for(let Et=0,Xt=Ct.length;Et<Xt;Et++)ot=Ct[Et],yt?Jt&&e.texSubImage2D(i.TEXTURE_2D,Et,0,0,Pt,U,ot):e.texImage2D(i.TEXTURE_2D,Et,dt,Pt,U,ot);S.generateMipmaps=!1}else if(yt){if(Lt){const Et=ee(ft);e.texStorage2D(i.TEXTURE_2D,re,dt,Et.width,Et.height)}Jt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Pt,U,ft)}else e.texImage2D(i.TEXTURE_2D,0,dt,Pt,U,ft);b(S)&&S.mipmapsAutoUpdate===!0&&M(Mt),St.__version=Rt.version,S.onUpdate&&S.onUpdate(S)}C.__version=S.version}function _t(C,S,$){if(S.image.length!==6)return;const Mt=ct(C,S),gt=S.source;e.bindTexture(i.TEXTURE_CUBE_MAP,C.__webglTexture,i.TEXTURE0+$);const Rt=n.get(gt);if(gt.version!==Rt.__version||Mt===!0){e.activeTexture(i.TEXTURE0+$);const St=ve.getPrimaries(ve.workingColorSpace),ut=S.colorSpace===oi?null:ve.getPrimaries(S.colorSpace),ft=S.colorSpace===oi||St===ut?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ft);const Pt=S.isCompressedTexture||S.image[0].isCompressedTexture,U=S.image[0]&&S.image[0].isDataTexture,dt=[];for(let kt=0;kt<6;kt++)!Pt&&!U?dt[kt]=_(S.image[kt],!0,s.maxCubemapSize):dt[kt]=U?S.image[kt].image:S.image[kt],dt[kt]=Zt(S,dt[kt]);const ot=dt[0],Ct=r.convert(S.format,S.colorSpace),yt=r.convert(S.type);let Lt=w(S.internalFormat,Ct,yt,S.normalized,S.colorSpace);const Jt=S.isVideoTexture!==!0,re=Rt.__version===void 0||Mt===!0,Et=gt.dataReady;let Xt=y(S,ot);et(i.TEXTURE_CUBE_MAP,S);let se;if(S.isDepthTexture){if(Lt=x(S.format===ci,S.type),re)if(Jt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,Lt,ot.width,ot.height);else for(let kt=0;kt<6;kt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+kt,0,Lt,ot.width,ot.height,0,Ct,yt,null)}else if(Pt){Jt&&re&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Xt,Lt,ot.width,ot.height);for(let kt=0;kt<6;kt++){se=dt[kt].mipmaps;for(let xe=0;xe<se.length;xe++){const Ce=se[xe];S.format!==Ln?Ct!==null?Jt?Et&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+kt,xe,0,0,Ce.width,Ce.height,Ct,Ce.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+kt,xe,Lt,Ce.width,Ce.height,0,Ce.data):ae("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Jt?Et&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+kt,xe,0,0,Ce.width,Ce.height,Ct,yt,Ce.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+kt,xe,Lt,Ce.width,Ce.height,0,Ct,yt,Ce.data)}}}else{if(se=S.mipmaps,Jt&&re){se.length>0&&Xt++;const kt=ee(dt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Xt,Lt,kt.width,kt.height)}for(let kt=0;kt<6;kt++)if(U){Jt?Et&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+kt,0,0,0,dt[kt].width,dt[kt].height,Ct,yt,dt[kt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+kt,0,Lt,dt[kt].width,dt[kt].height,0,Ct,yt,dt[kt].data);for(let xe=0;xe<se.length;xe++){const on=se[xe].image[kt].image;Jt?Et&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+kt,xe+1,0,0,on.width,on.height,Ct,yt,on.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+kt,xe+1,Lt,on.width,on.height,0,Ct,yt,on.data)}}else{Jt?Et&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+kt,0,0,0,Ct,yt,dt[kt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+kt,0,Lt,Ct,yt,dt[kt]);for(let xe=0;xe<se.length;xe++){const Ce=se[xe];Jt?Et&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+kt,xe+1,0,0,Ct,yt,Ce.image[kt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+kt,xe+1,Lt,Ct,yt,Ce.image[kt])}}}b(S)&&S.mipmapsAutoUpdate===!0&&M(i.TEXTURE_CUBE_MAP),Rt.__version=gt.version,S.onUpdate&&S.onUpdate(S)}C.__version=S.version}function vt(C,S,$,Mt,gt,Rt){const St=r.convert($.format,$.colorSpace),ut=r.convert($.type),ft=w($.internalFormat,St,ut,$.normalized,$.colorSpace),Pt=n.get(S),U=n.get($);if(U.__renderTarget=S,!Pt.__hasExternalTextures){const dt=Math.max(1,S.width>>Rt),ot=Math.max(1,S.height>>Rt);gt===i.TEXTURE_3D||gt===i.TEXTURE_2D_ARRAY?e.texImage3D(gt,Rt,ft,dt,ot,S.depth,0,St,ut,null):e.texImage2D(gt,Rt,ft,dt,ot,0,St,ut,null)}e.bindFramebuffer(i.FRAMEBUFFER,C),pt(S)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Mt,gt,U.__webglTexture,0,Bt(S)):(gt===i.TEXTURE_2D||gt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&gt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Mt,gt,U.__webglTexture,Rt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function mt(C,S,$){if(i.bindRenderbuffer(i.RENDERBUFFER,C),S.depthBuffer){const Mt=S.depthTexture,gt=Mt&&Mt.isDepthTexture?Mt.type:null,Rt=x(S.stencilBuffer,gt),St=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;pt(S)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Bt(S),Rt,S.width,S.height):$?i.renderbufferStorageMultisample(i.RENDERBUFFER,Bt(S),Rt,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,Rt,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,St,i.RENDERBUFFER,C)}else{const Mt=S.textures;for(let gt=0;gt<Mt.length;gt++){const Rt=Mt[gt],St=r.convert(Rt.format,Rt.colorSpace),ut=r.convert(Rt.type),ft=w(Rt.internalFormat,St,ut,Rt.normalized,Rt.colorSpace);pt(S)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Bt(S),ft,S.width,S.height):$?i.renderbufferStorageMultisample(i.RENDERBUFFER,Bt(S),ft,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,ft,S.width,S.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function wt(C,S,$){const Mt=S.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,C),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const gt=n.get(S.depthTexture);gt.__renderTarget=S;const Rt=Mt?S.depthTexture.image[0]:S.depthTexture.image;(!gt.__webglTexture||Rt.width!==S.width||Rt.height!==S.height)&&(Rt.width=S.width,Rt.height=S.height,S.depthTexture.needsUpdate=!0),Mt?R(S.depthTexture,0):ht(S.depthTexture,0);const St=gt.__webglTexture,ut=Bt(S),ft=Mt?i.TEXTURE_CUBE_MAP_POSITIVE_X+$:i.TEXTURE_2D,Pt=S.depthTexture.format===ci?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(S.depthTexture.format===ui)pt(S)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Pt,ft,St,0,ut):i.framebufferTexture2D(i.FRAMEBUFFER,Pt,ft,St,0);else if(S.depthTexture.format===ci)pt(S)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Pt,ft,St,0,ut):i.framebufferTexture2D(i.FRAMEBUFFER,Pt,ft,St,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Gt(C){const S=n.get(C),$=C.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==C.depthTexture){const Mt=C.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),Mt){const gt=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,Mt.removeEventListener("dispose",gt)};Mt.addEventListener("dispose",gt),S.__depthDisposeCallback=gt}S.__boundDepthTexture=Mt}if(C.depthTexture&&!S.__autoAllocateDepthBuffer)if($)for(let Mt=0;Mt<6;Mt++)wt(S.__webglFramebuffer[Mt],C,Mt);else C.texture.mipmaps.length>0?wt(S.__webglFramebuffer[0],C,0):wt(S.__webglFramebuffer,C,0);else if($){S.__webglDepthbuffer=[];for(let Mt=0;Mt<6;Mt++)if(e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[Mt]),S.__webglDepthbuffer[Mt]===void 0)S.__webglDepthbuffer[Mt]=i.createRenderbuffer(),mt(S.__webglDepthbuffer[Mt],C,!1);else{const gt=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Rt=S.__webglDepthbuffer[Mt];i.bindRenderbuffer(i.RENDERBUFFER,Rt),i.framebufferRenderbuffer(i.FRAMEBUFFER,gt,i.RENDERBUFFER,Rt)}}else if(C.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=i.createRenderbuffer(),mt(S.__webglDepthbuffer,C,!1);else{const gt=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Rt=S.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Rt),i.framebufferRenderbuffer(i.FRAMEBUFFER,gt,i.RENDERBUFFER,Rt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Wt(C,S,$){const Mt=n.get(C);S!==void 0&&vt(Mt.__webglFramebuffer,C,C.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),$!==void 0&&Gt(C)}function Qt(C){const S=C.texture,$=n.get(C),Mt=n.get(S);C.addEventListener("dispose",I),D(C);const gt=C.textures,Rt=C.isWebGLCubeRenderTarget===!0,St=gt.length>1;if(St||(Mt.__webglTexture===void 0&&(Mt.__webglTexture=i.createTexture()),Mt.__version=S.version,a.memory.textures++),Rt){$.__webglFramebuffer=[];for(let ut=0;ut<6;ut++)if(S.mipmaps.length>0){$.__webglFramebuffer[ut]=[];for(let ft=0;ft<S.mipmaps.length;ft++)$.__webglFramebuffer[ut][ft]=i.createFramebuffer()}else $.__webglFramebuffer[ut]=i.createFramebuffer()}else{if(S.mipmaps.length>0){$.__webglFramebuffer=[];for(let ut=0;ut<S.mipmaps.length;ut++)$.__webglFramebuffer[ut]=i.createFramebuffer()}else $.__webglFramebuffer=i.createFramebuffer();if(St)for(let ut=0,ft=gt.length;ut<ft;ut++){const Pt=n.get(gt[ut]);Pt.__webglTexture===void 0&&(Pt.__webglTexture=i.createTexture(),a.memory.textures++)}if(C.samples>0&&pt(C)===!1){$.__webglMultisampledFramebuffer=i.createFramebuffer(),$.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,$.__webglMultisampledFramebuffer);for(let ut=0;ut<gt.length;ut++){const ft=gt[ut];$.__webglColorRenderbuffer[ut]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,$.__webglColorRenderbuffer[ut]);const Pt=r.convert(ft.format,ft.colorSpace),U=r.convert(ft.type),dt=w(ft.internalFormat,Pt,U,ft.normalized,ft.colorSpace,C.isXRRenderTarget===!0),ot=Bt(C);i.renderbufferStorageMultisample(i.RENDERBUFFER,ot,dt,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ut,i.RENDERBUFFER,$.__webglColorRenderbuffer[ut])}i.bindRenderbuffer(i.RENDERBUFFER,null),C.depthBuffer&&($.__webglDepthRenderbuffer=i.createRenderbuffer(),mt($.__webglDepthRenderbuffer,C,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Rt){e.bindTexture(i.TEXTURE_CUBE_MAP,Mt.__webglTexture),et(i.TEXTURE_CUBE_MAP,S);for(let ut=0;ut<6;ut++)if(S.mipmaps.length>0)for(let ft=0;ft<S.mipmaps.length;ft++)vt($.__webglFramebuffer[ut][ft],C,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,ft);else vt($.__webglFramebuffer[ut],C,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,0);b(S)?M(i.TEXTURE_CUBE_MAP):S.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),e.unbindTexture()}else if(St){for(let ut=0,ft=gt.length;ut<ft;ut++){const Pt=gt[ut],U=n.get(Pt);let dt=i.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(dt=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(dt,U.__webglTexture),et(dt,Pt),vt($.__webglFramebuffer,C,Pt,i.COLOR_ATTACHMENT0+ut,dt,0),b(Pt)&&M(dt)}e.unbindTexture()}else{let ut=i.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(ut=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(ut,Mt.__webglTexture),et(ut,S),S.mipmaps.length>0)for(let ft=0;ft<S.mipmaps.length;ft++)vt($.__webglFramebuffer[ft],C,S,i.COLOR_ATTACHMENT0,ut,ft);else vt($.__webglFramebuffer,C,S,i.COLOR_ATTACHMENT0,ut,0);b(S)?M(ut):S.mipmaps.length>0&&i.texParameteri(ut,i.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),e.unbindTexture()}C.depthBuffer&&Gt(C)}function O(C){const S=C.textures;for(let $=0,Mt=S.length;$<Mt;$++){const gt=S[$];if(b(gt)&&gt.mipmapsAutoUpdate===!0){const Rt=A(C),St=n.get(gt).__webglTexture;e.bindTexture(Rt,St),M(Rt),e.unbindTexture()}}}const ce=[];function Yt(C){if(C.samples>0){if(pt(C)===!1){const S=C.textures,$=C.width,Mt=C.height;let gt=i.COLOR_BUFFER_BIT;const Rt=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,St=n.get(C),ut=S.length>1;if(ut)for(let Pt=0;Pt<S.length;Pt++)e.bindFramebuffer(i.FRAMEBUFFER,St.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Pt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,St.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Pt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,St.__webglMultisampledFramebuffer),C.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,St.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,St.__webglFramebuffer);for(let Pt=0;Pt<S.length;Pt++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(gt|=i.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(gt|=i.STENCIL_BUFFER_BIT)),ut){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,St.__webglColorRenderbuffer[Pt]);const U=n.get(S[Pt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,U,0)}i.blitFramebuffer(0,0,$,Mt,0,0,$,Mt,gt,i.NEAREST),c===!0&&(ce.length=0,ce.push(i.COLOR_ATTACHMENT0+Pt),C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&ce.push(Rt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ce))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ut)for(let Pt=0;Pt<S.length;Pt++){e.bindFramebuffer(i.FRAMEBUFFER,St.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Pt,i.RENDERBUFFER,St.__webglColorRenderbuffer[Pt]);const U=n.get(S[Pt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,St.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Pt,i.TEXTURE_2D,U,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,St.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&c){const S=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[S])}}}function Bt(C){return Math.min(s.maxSamples,C.samples)}function pt(C){const S=n.get(C);return C.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function Se(C){const S=a.render.frame;u.get(C)!==S&&(u.set(C,S),C.update())}function Zt(C,S){const $=C.colorSpace,Mt=C.format,gt=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||$!==Br&&$!==oi&&(ve.getTransfer($)===Ee?(Mt!==Ln||gt!==fn)&&ae("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Me("WebGLTextures: Unsupported texture color space:",$)),S}function ee(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(l.width=C.naturalWidth||C.width,l.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(l.width=C.displayWidth,l.height=C.displayHeight):(l.width=C.width,l.height=C.height),l}this.allocateTextureUnit=zt,this.resetTextureUnits=lt,this.getTextureUnits=st,this.setTextureUnits=xt,this.setTexture2D=ht,this.setTexture2DArray=X,this.setTexture3D=T,this.setTextureCube=R,this.rebindTextures=Wt,this.setupRenderTarget=Qt,this.updateRenderTargetMipmap=O,this.updateMultisampleRenderTarget=Yt,this.setupDepthRenderbuffer=Gt,this.setupFrameBufferTexture=vt,this.useMultisampledRTT=pt,this.dispose=V}function Xg(i,t){function e(n,s=oi){let r;const a=ve.getTransfer(s);if(n===fn)return i.UNSIGNED_BYTE;if(n===zo)return i.UNSIGNED_SHORT_4_4_4_4;if(n===ko)return i.UNSIGNED_SHORT_5_5_5_1;if(n===$c)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Zc)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===qc)return i.BYTE;if(n===Yc)return i.SHORT;if(n===Us)return i.UNSIGNED_SHORT;if(n===Bo)return i.INT;if(n===In)return i.UNSIGNED_INT;if(n===An)return i.FLOAT;if(n===Dn)return i.HALF_FLOAT;if(n===Jc)return i.ALPHA;if(n===Kc)return i.RGB;if(n===Ln)return i.RGBA;if(n===ui)return i.DEPTH_COMPONENT;if(n===ci)return i.DEPTH_STENCIL;if(n===Go)return i.RED;if(n===Ho)return i.RED_INTEGER;if(n===xi)return i.RG;if(n===Vo)return i.RG_INTEGER;if(n===Wo)return i.RGBA_INTEGER;if(n===Tr||n===Rr||n===Cr||n===Pr)if(a===Ee)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Tr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Rr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Cr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Pr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Tr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Rr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Cr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Pr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ka||n===Qa||n===ja||n===to)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Ka)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Qa)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ja)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===to)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===eo||n===no||n===io||n===so||n===ro||n===Ur||n===ao)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===eo||n===no)return a===Ee?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===io)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===so)return r.COMPRESSED_R11_EAC;if(n===ro)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Ur)return r.COMPRESSED_RG11_EAC;if(n===ao)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===oo||n===lo||n===co||n===uo||n===ho||n===fo||n===po||n===mo||n===go||n===_o||n===vo||n===xo||n===Mo||n===So)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===oo)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===lo)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===co)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===uo)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ho)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===fo)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===po)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===mo)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===go)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===_o)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===vo)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===xo)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Mo)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===So)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===yo||n===bo||n===Eo)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===yo)return a===Ee?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===bo)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Eo)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===wo||n===Ao||n===Fr||n===To)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===wo)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Ao)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Fr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===To)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===es?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}const qg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Yg=`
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

}`;class $g{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const n=new pu(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new Si({vertexShader:qg,fragmentShader:Yg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ze(new ss(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Zg extends bi{constructor(t,e){super();const n=this;let s=null,r=1,a=null,o="local-floor",c=1,l=null,u=null,d=null,h=null,f=null,g=null;const v=typeof XRWebGLBinding<"u",p=new $g,m={},_=e.getContextAttributes();let b=null,M=null;const A=[],w=[],x=new At;let y=null,D=null;const P=new En;P.viewport=new Le;const L=new En;L.viewport=new Le;const I=[P,L],Y=new od;let N=null,V=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(G){let ht=A[G];return ht===void 0&&(ht=new fa,A[G]=ht),ht.getTargetRaySpace()},this.getControllerGrip=function(G){let ht=A[G];return ht===void 0&&(ht=new fa,A[G]=ht),ht.getGripSpace()},this.getHand=function(G){let ht=A[G];return ht===void 0&&(ht=new fa,A[G]=ht),ht.getHandSpace()};function Q(G){const ht=w.indexOf(G.inputSource);if(ht===-1)return;const X=A[ht];X!==void 0&&(X.update(G.inputSource,G.frame,l||a),X.dispatchEvent({type:G.type,data:G.inputSource}))}function H(){s.removeEventListener("select",Q),s.removeEventListener("selectstart",Q),s.removeEventListener("selectend",Q),s.removeEventListener("squeeze",Q),s.removeEventListener("squeezestart",Q),s.removeEventListener("squeezeend",Q),s.removeEventListener("end",H),s.removeEventListener("inputsourceschange",at);for(let G=0;G<A.length;G++){const ht=w[G];ht!==null&&(w[G]=null,A[G].disconnect(ht))}N=null,V=null,p.reset();for(const G in m)delete m[G];if(t.setRenderTarget(b),f=null,h=null,d=null,s=null,M=null,zt.stop(),n.isPresenting=!1,t.setPixelRatio(y),t.setSize(x.width,x.height,!1),D!==null){const G=D.camera;G.fov=D.fov,G.zoom=D.zoom,G.updateProjectionMatrix(),D=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(G){r=G,n.isPresenting===!0&&ae("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(G){o=G,n.isPresenting===!0&&ae("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(G){l=G},this.getBaseLayer=function(){return h!==null?h:f},this.getBinding=function(){return d===null&&v&&(d=new XRWebGLBinding(s,e)),d},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(G){if(s=G,s!==null){if(b=t.getRenderTarget(),s.addEventListener("select",Q),s.addEventListener("selectstart",Q),s.addEventListener("selectend",Q),s.addEventListener("squeeze",Q),s.addEventListener("squeezestart",Q),s.addEventListener("squeezeend",Q),s.addEventListener("end",H),s.addEventListener("inputsourceschange",at),_.xrCompatible!==!0&&await e.makeXRCompatible(),y=t.getPixelRatio(),t.getSize(x),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let X=null,T=null,R=null;_.depth&&(R=_.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,X=_.stencil?ci:ui,T=_.stencil?es:In);const k={colorFormat:e.RGBA8,depthFormat:R,scaleFactor:r};d=this.getBinding(),h=d.createProjectionLayer(k),s.updateRenderState({layers:[h]}),t.setPixelRatio(1),t.setSize(h.textureWidth,h.textureHeight,!1),M=new Nn(h.textureWidth,h.textureHeight,{format:Ln,type:fn,depthTexture:new ns(h.textureWidth,h.textureHeight,T,void 0,void 0,void 0,void 0,void 0,void 0,X),stencilBuffer:_.stencil,colorSpace:t.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{const X={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,X),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),M=new Nn(f.framebufferWidth,f.framebufferHeight,{format:Ln,type:fn,colorSpace:t.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),zt.setContext(s),zt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function at(G){for(let ht=0;ht<G.removed.length;ht++){const X=G.removed[ht],T=w.indexOf(X);T>=0&&(w[T]=null,A[T].disconnect(X))}for(let ht=0;ht<G.added.length;ht++){const X=G.added[ht];let T=w.indexOf(X);if(T===-1){for(let k=0;k<A.length;k++)if(k>=w.length){w.push(X),T=k;break}else if(w[k]===null){w[k]=X,T=k;break}if(T===-1)break}const R=A[T];R&&R.connect(X)}}function j(G,ht){ht===null?G.matrixWorld.copy(G.matrix):G.matrixWorld.multiplyMatrices(ht.matrixWorld,G.matrix),G.matrixWorldInverse.copy(G.matrixWorld).invert()}this.updateCamera=function(G){if(s===null)return;let ht=G.near,X=G.far;p.texture!==null&&(p.depthNear>0&&(ht=p.depthNear),p.depthFar>0&&(X=p.depthFar)),Y.near=L.near=P.near=ht,Y.far=L.far=P.far=X,(N!==Y.near||V!==Y.far)&&(s.updateRenderState({depthNear:Y.near,depthFar:Y.far}),N=Y.near,V=Y.far),Y.layers.mask=G.layers.mask|6,P.layers.mask=Y.layers.mask&-5,L.layers.mask=Y.layers.mask&-3;const T=G.parent,R=Y.cameras;j(Y,T);for(let k=0;k<R.length;k++)j(R[k],T);Y.projectionMatrix.copy(P.projectionMatrix),Y.projectionMatrixInverse.copy(P.projectionMatrixInverse),D===null&&G.isPerspectiveCamera&&(D={camera:G,fov:G.fov,zoom:G.zoom}),lt(G,Y,T)};function lt(G,ht,X){X===null?G.matrix.copy(ht.matrixWorld):(G.matrix.copy(X.matrixWorld),G.matrix.invert(),G.matrix.multiply(ht.matrixWorld)),G.matrix.decompose(G.position,G.quaternion,G.scale),G.updateMatrixWorld(!0),G.projectionMatrix.copy(ht.projectionMatrix),G.projectionMatrixInverse.copy(ht.projectionMatrixInverse),G.isPerspectiveCamera&&(G.fov=Os*2*Math.atan(1/G.projectionMatrix.elements[5]),G.zoom=1)}this.getCamera=function(){return Y},this.getFoveation=function(){if(!(h===null&&f===null))return c},this.setFoveation=function(G){c=G,h!==null&&(h.fixedFoveation=G),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=G)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(Y)},this.getCameraTexture=function(G){return m[G]};let st=null;function xt(G,ht){if(u=ht.getViewerPose(l||a),g=ht,u!==null){const X=u.views;f!==null&&(t.setRenderTargetFramebuffer(M,f.framebuffer),t.setRenderTarget(M));let T=!1;X.length!==Y.cameras.length&&(Y.cameras.length=0,T=!0);for(let W=0;W<X.length;W++){const et=X[W];let ct=null;if(f!==null)ct=f.getViewport(et);else{const q=d.getViewSubImage(h,et);ct=q.viewport,W===0&&(t.setRenderTargetTextures(M,q.colorTexture,q.depthStencilTexture),t.setRenderTarget(M))}let B=I[W];B===void 0&&(B=new En,B.layers.enable(W),B.viewport=new Le,I[W]=B),B.matrix.fromArray(et.transform.matrix),B.matrix.decompose(B.position,B.quaternion,B.scale),B.projectionMatrix.fromArray(et.projectionMatrix),B.projectionMatrixInverse.copy(B.projectionMatrix).invert(),B.viewport.set(ct.x,ct.y,ct.width,ct.height),W===0&&(Y.matrix.copy(B.matrix),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale)),T===!0&&Y.cameras.push(B)}const R=s.enabledFeatures;if(R&&R.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){d=n.getBinding();const W=d.getDepthInformation(X[0]);W&&W.isValid&&W.texture&&p.init(W,s.renderState)}if(R&&R.includes("camera-access")&&v){t.state.unbindTexture(),d=n.getBinding();for(let W=0;W<X.length;W++){const et=X[W].camera;if(et){let ct=m[et];ct||(ct=new pu,m[et]=ct);const B=d.getCameraImage(et);ct.sourceTexture=B}}}}for(let X=0;X<A.length;X++){const T=w[X],R=A[X];T!==null&&R!==void 0&&R.update(T,ht,l||a)}st&&st(G,ht),ht.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ht}),g=null}const zt=new Tu;zt.setAnimationLoop(xt),this.setAnimationLoop=function(G){st=G},this.dispose=function(){}}}const Jg=new we,Ou=new le;Ou.set(-1,0,0,0,1,0,0,0,1);function Kg(i,t){function e(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function n(p,m){m.color.getRGB(p.fogColor.value,bu(i)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function s(p,m,_,b,M){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(p,m):m.isMeshLambertMaterial?(r(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(p,m),d(p,m)):m.isMeshPhongMaterial?(r(p,m),u(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(p,m),h(p,m),m.isMeshPhysicalMaterial&&f(p,m,M)):m.isMeshMatcapMaterial?(r(p,m),g(p,m)):m.isMeshDepthMaterial?r(p,m):m.isMeshDistanceMaterial?(r(p,m),v(p,m)):m.isMeshNormalMaterial?r(p,m):m.isLineBasicMaterial?(a(p,m),m.isLineDashedMaterial&&o(p,m)):m.isPointsMaterial?c(p,m,_,b):m.isSpriteMaterial?l(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,e(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===rn&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,e(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===rn&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,e(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,e(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);const _=t.get(m),b=_.envMap,M=_.envMapRotation;b&&(p.envMap.value=b,p.envMapRotation.value.setFromMatrix4(Jg.makeRotationFromEuler(M)).transpose(),b.isCubeTexture&&b.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(Ou),p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,p.aoMapTransform))}function a(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform))}function o(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function c(p,m,_,b){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*_,p.scale.value=b*.5,m.map&&(p.map.value=m.map,e(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function l(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function u(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function d(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function h(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function f(p,m,_){p.ior.value=m.ior,m.diffuseRoughness>0&&(p.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=m.diffuseRoughnessMap,e(m.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===rn&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.retroreflectivity>0&&(p.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=_.texture,p.transmissionSamplerSize.value.set(_.width,_.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,m){m.matcap&&(p.matcap.value=m.matcap)}function v(p,m){const _=t.get(m).light;p.referencePosition.value.setFromMatrixPosition(_.matrixWorld),p.nearDistance.value=_.shadow.camera.near,p.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Qg(i,t,e,n){let s={},r={};function a(_,b){const M=b.program;n.uniformBlockBinding(_,M,s[_.id])}function o(_,b){let M=s[_.id];M===void 0&&(g(_),M=c(_),s[_.id]=M,_.addEventListener("dispose",p));const A=b.program;n.updateUBOMapping(_,A);const w=t.render.frame;r[_.id]!==w&&(l(_),r[_.id]=w)}function c(_){const b=i.createBuffer(),M=_.__size,A=_.usage;return i.bindBuffer(i.UNIFORM_BUFFER,b),i.bufferData(i.UNIFORM_BUFFER,M,A),i.bindBuffer(i.UNIFORM_BUFFER,null),b}function l(_){const b=s[_.id],M=_.uniforms,A=_.__cache;i.bindBuffer(i.UNIFORM_BUFFER,b);for(let w=0,x=M.length;w<x;w++){const y=M[w];if(Array.isArray(y))for(let D=0,P=y.length;D<P;D++)u(y[D],w,D,A);else u(y,w,0,A)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(_,b,M,A){if(h(_,b,M,A)===!0){const w=_.__offset,x=_.value;if(Array.isArray(x)){let y=0;for(let D=0;D<x.length;D++){const P=x[D],L=v(P,!0);d(P,_.__data,y),y+=L.storage/Float32Array.BYTES_PER_ELEMENT}}else d(x,_.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,w,_.__data)}}function d(_,b,M){typeof _=="number"||typeof _=="boolean"?b[M]=_:_.isMatrix3?(b[M]=_.elements[0],b[M+1]=_.elements[1],b[M+2]=_.elements[2],b[M+3]=0,b[M+4]=_.elements[3],b[M+5]=_.elements[4],b[M+6]=_.elements[5],b[M+7]=0,b[M+8]=_.elements[6],b[M+9]=_.elements[7],b[M+10]=_.elements[8],b[M+11]=0):ArrayBuffer.isView(_)?b.set(_.subarray(0,b.length-M),M):_.toArray(b,M)}function h(_,b,M,A){const w=_.value,x=b+"_"+M;if(Array.isArray(w)){A[x]===void 0&&(A[x]=[]);const y=A[x];let D=!1;for(let P=0;P<w.length;P++)f(w[P],y,P)===!0&&(D=!0);return D}return f(w,A,x)}function f(_,b,M){if(b[M]===void 0)return typeof _=="number"||typeof _=="boolean"?b[M]=_:ArrayBuffer.isView(_)?b[M]=_.slice():b[M]=_.clone(),!0;{const A=b[M];if(typeof _=="number"||typeof _=="boolean"){if(A!==_)return b[M]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(A.equals(_)===!1)return A.copy(_),!0}}return!1}function g(_){const b=_.uniforms;let M=0;const A=16;for(let x=0,y=b.length;x<y;x++){const D=Array.isArray(b[x])?b[x]:[b[x]];for(let P=0,L=D.length;P<L;P++){const I=D[P],Y=Array.isArray(I.value)?I.value:[I.value],N=Array.isArray(b[x])||Array.isArray(I.value);let V=M;for(let H=0,at=Y.length;H<at;H++){const j=Y[H],lt=v(j,N),st=M%A,xt=st%lt.boundary,zt=st+xt;M+=xt,zt!==0&&A-zt<lt.storage&&(M+=A-zt),H===0&&(V=M),M+=lt.storage}const Q=I.type==="int"?Int32Array:I.type==="uint"?Uint32Array:Float32Array;I.__data=new Q((M-V)/Float32Array.BYTES_PER_ELEMENT),I.__offset=V}}const w=M%A;return w>0&&(M+=A-w),_.__size=M,_.__cache={},this}function v(_,b){const M={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(M.boundary=4,M.storage=4):_.isVector2?(M.boundary=8,M.storage=8):_.isVector3||_.isColor?(M.boundary=16,M.storage=12):_.isVector4?(M.boundary=16,M.storage=16):_.isMatrix3?(M.boundary=16,M.storage=48):_.isMatrix4?(M.boundary=16,M.storage=64):_.isTexture?ae("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(M.boundary=16,M.storage=_.byteLength):ae("WebGLRenderer: Unsupported uniform value type.",_),b===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function p(_){const b=_.target;b.removeEventListener("dispose",p),i.deleteBuffer(s[b.id]),delete s[b.id],delete r[b.id]}function m(){for(const _ in s)i.deleteBuffer(s[_]);s={},r={}}return{bind:a,update:o,dispose:m}}const jg=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Cn=null;function t_(){return Cn===null&&(Cn=new hu(jg,16,16,xi,Dn),Cn.name="DFG_LUT",Cn.minFilter=sn,Cn.magFilter=sn,Cn.wrapS=Wn,Cn.wrapT=Wn,Cn.generateMipmaps=!1,Cn.needsUpdate=!0),Cn}class e_{constructor(t={}){const{canvas:e=Rh(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:h=!1,outputBufferType:f=fn}=t;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=a;const v=f,p=new Set([Wo,Vo,Ho]),m=new Set([fn,In,Us,es,zo,ko]),_=new Uint32Array(4),b=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[]};let A=null,w=null;const x=[],y=[];let D=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Xn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const P=this;let L=!1,I=null,Y=null,N=null,V=null;this._outputColorSpace=qe;let Q=0,H=0,at=null,j=-1,lt=null;const st=new Le,xt=new Le;let zt=null;const G=new Kt(0);let ht=0,X=e.width,T=e.height,R=1,k=null,J=null;const W=new Le(0,0,X,T),et=new Le(0,0,X,T);let ct=!1;const B=new Bs,q=new Ko;let nt=!1,_t=!1;const vt=new we,mt=new F,wt=new Le,Gt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Wt=!1;function Qt(){return at===null?R:1}let O=n;function ce(E,z){return e.getContext(E,z)}let Yt,Bt,pt,Se,Zt,ee,C,S,$,Mt,gt,Rt,St,ut,ft,Pt,U,dt,ot,Ct,yt,Lt,Jt;try{const E={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Uo}`),e.addEventListener("webglcontextlost",Xt,!1),e.addEventListener("webglcontextrestored",se,!1),e.addEventListener("webglcontextcreationerror",kt,!1),O===null){const z="webgl2";if(O=ce(z,E),O===null)throw ce(z)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}re()}catch(E){throw e.removeEventListener("webglcontextlost",Xt,!1),e.removeEventListener("webglcontextrestored",se,!1),e.removeEventListener("webglcontextcreationerror",kt,!1),Me("WebGLRenderer: "+E.message),E}function re(){Yt=new s0(O),Yt.init(),yt=new Xg(O,Yt),Bt=new Ym(O,Yt,t,yt),pt=new Vg(O,Yt),Bt.reversedDepthBuffer&&h&&pt.buffers.depth.setReversed(!0),Y=O.createFramebuffer(),N=O.createFramebuffer(),V=O.createFramebuffer(),Se=new o0(O),Zt=new Cg,ee=new Wg(O,Yt,pt,Zt,Bt,yt,Se),C=new i0(P),S=new cd(O),Lt=new Xm(O,S),$=new r0(O,S,Se,Lt),Mt=new c0(O,$,S,Lt,Se),dt=new l0(O,Bt,ee),ft=new $m(Zt),gt=new Rg(P,C,Yt,Bt,Lt,ft),Rt=new Kg(P,Zt),St=new Lg,ut=new Og(Yt),U=new Wm(P,C,pt,Mt,g,c),Pt=new Hg(P,Mt,Bt),Jt=new Qg(O,Se,Bt,pt),ot=new qm(O,Yt,Se),Ct=new a0(O,Yt,Se),Se.programs=gt.programs,P.capabilities=Bt,P.extensions=Yt,P.properties=Zt,P.renderLists=St,P.shadowMap=Pt,P.state=pt,P.info=Se}v!==fn&&(D=new h0(v,e.width,e.height,o,s,r));const Et=new Zg(P,O);this.xr=Et,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){const E=Yt.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){const E=Yt.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return R},this.setPixelRatio=function(E){E!==void 0&&(R=E,this.setSize(X,T,!1))},this.getSize=function(E){return E.set(X,T)},this.setSize=function(E,z,rt=!0){if(Et.isPresenting){ae("WebGLRenderer: Can't change size while VR device is presenting.");return}X=E,T=z,e.width=Math.floor(E*R),e.height=Math.floor(z*R),rt===!0&&(e.style.width=E+"px",e.style.height=z+"px"),D!==null&&D.setSize(e.width,e.height),this.setViewport(0,0,E,z)},this.getDrawingBufferSize=function(E){return E.set(X*R,T*R).floor()},this.setDrawingBufferSize=function(E,z,rt){X=E,T=z,R=rt,e.width=Math.floor(E*rt),e.height=Math.floor(z*rt),this.setViewport(0,0,E,z)},this.setEffects=function(E){if(v===fn){Me("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(E){for(let z=0;z<E.length;z++)if(E[z].isOutputPass===!0){ae("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}D.setEffects(E||[])},this.getCurrentViewport=function(E){return E.copy(st)},this.getViewport=function(E){return E.copy(W)},this.setViewport=function(E,z,rt,Z){E.isVector4?W.set(E.x,E.y,E.z,E.w):W.set(E,z,rt,Z),pt.viewport(st.copy(W).multiplyScalar(Qt()).round())},this.getScissor=function(E){return E.copy(et)},this.setScissor=function(E,z,rt,Z){E.isVector4?et.set(E.x,E.y,E.z,E.w):et.set(E,z,rt,Z),pt.scissor(xt.copy(et).multiplyScalar(Qt()).round())},this.getScissorTest=function(){return ct},this.setScissorTest=function(E){pt.setScissorTest(ct=E)},this.setOpaqueSort=function(E){k=E},this.setTransparentSort=function(E){J=E},this.getClearColor=function(E){return E.copy(U.getClearColor())},this.setClearColor=function(){U.setClearColor(...arguments)},this.getClearAlpha=function(){return U.getClearAlpha()},this.setClearAlpha=function(){U.setClearAlpha(...arguments)},this.clear=function(E=!0,z=!0,rt=!0){let Z=0;if(E){let K=!1;if(at!==null){const Ft=at.texture.format;K=p.has(Ft)}if(K){const Ft=at.texture.type,$t=m.has(Ft),Ot=U.getClearColor(),Ht=U.getClearAlpha(),it=Ot.r,Tt=Ot.g,te=Ot.b;$t?(_[0]=it,_[1]=Tt,_[2]=te,_[3]=Ht,O.clearBufferuiv(O.COLOR,0,_)):(b[0]=it,b[1]=Tt,b[2]=te,b[3]=Ht,O.clearBufferiv(O.COLOR,0,b))}else Z|=O.COLOR_BUFFER_BIT}z&&(Z|=O.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),rt&&(Z|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Z!==0&&O.clear(Z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(E){E.setRenderer(this),I=E},this.dispose=function(){e.removeEventListener("webglcontextlost",Xt,!1),e.removeEventListener("webglcontextrestored",se,!1),e.removeEventListener("webglcontextcreationerror",kt,!1),U.dispose(),St.dispose(),ut.dispose(),ee.dispose(),Zt.dispose(),C.dispose(),Mt.dispose(),$.dispose(),Lt.dispose(),Jt.dispose(),gt.dispose(),Et.dispose(),Et.removeEventListener("sessionstart",Zn),Et.removeEventListener("sessionend",Ti),vn.stop()};function Xt(E){E.preventDefault(),Gr("WebGLRenderer: Context Lost."),L=!0}function se(){Gr("WebGLRenderer: Context Restored."),L=!1;const E=Se.autoReset,z=Pt.enabled,rt=Pt.autoUpdate,Z=Pt.needsUpdate,K=Pt.type;re(),Se.autoReset=E,Pt.enabled=z,Pt.autoUpdate=rt,Pt.needsUpdate=Z,Pt.type=K}function kt(E){Me("WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function xe(E){const z=E.target;z.removeEventListener("dispose",xe),Ce(z)}function Ce(E){on(E),Zt.remove(E)}function on(E){const z=Zt.get(E).programs;z!==void 0&&(z.forEach(function(rt){gt.releaseProgram(rt)}),E.isShaderMaterial&&gt.releaseShaderCache(E))}this.renderBufferDirect=function(E,z,rt,Z,K,Ft){z===null&&(z=Gt);const $t=K.isMesh&&K.matrixWorld.determinantAffine()<0,Ot=oe(E,z,rt,Z,K);pt.setMaterial(Z,$t);let Ht=rt.index,it=1;if(Z.wireframe===!0){if(Ht=$.getWireframeAttribute(rt),Ht===void 0)return;it=2}const Tt=rt.drawRange,te=rt.attributes.position;let Nt=Tt.start*it,ie=(Tt.start+Tt.count)*it;Ft!==null&&(Nt=Math.max(Nt,Ft.start*it),ie=Math.min(ie,(Ft.start+Ft.count)*it)),Ht!==null?(Nt=Math.max(Nt,0),ie=Math.min(ie,Ht.count)):te!=null&&(Nt=Math.max(Nt,0),ie=Math.min(ie,te.count));const pe=ie-Nt;if(pe<0||pe===1/0)return;Lt.setup(K,Z,Ot,rt,Ht);let jt,ue=ot;if(Ht!==null&&(jt=S.get(Ht),ue=Ct,ue.setIndex(jt)),K.isMesh)Z.wireframe===!0?(pt.setLineWidth(Z.wireframeLinewidth*Qt()),ue.setMode(O.LINES)):ue.setMode(O.TRIANGLES);else if(K.isLine){let Ae=Z.linewidth;Ae===void 0&&(Ae=1),pt.setLineWidth(Ae*Qt()),K.isLineSegments?ue.setMode(O.LINES):K.isLineLoop?ue.setMode(O.LINE_LOOP):ue.setMode(O.LINE_STRIP)}else K.isPoints?ue.setMode(O.POINTS):K.isSprite&&ue.setMode(O.TRIANGLES);if(K.isBatchedMesh)if(Yt.get("WEBGL_multi_draw"))ue.renderMultiDraw(K._multiDrawStarts,K._multiDrawCounts,K._multiDrawCount);else{const Ae=K._multiDrawStarts,It=K._multiDrawCounts,be=K._multiDrawCount,fe=Ht?S.get(Ht).bytesPerElement:1,Fn=Zt.get(Z).currentProgram.getUniforms();for(let Be=0;Be<be;Be++)Fn.setValue(O,"_gl_DrawID",Be),ue.render(Ae[Be]/fe,It[Be])}else if(K.isInstancedMesh)ue.renderInstances(Nt,pe,K.count);else if(rt.isInstancedBufferGeometry){const Ae=rt._maxInstanceCount!==void 0?rt._maxInstanceCount:1/0,It=Math.min(rt.instanceCount,Ae);ue.renderInstances(Nt,pe,It)}else ue.render(Nt,pe)};function fi(E,z,rt,Z){I!==null&&E.isNodeMaterial&&I.setObject(Z,E),nt===!0&&ft.setState(E,rt,!1),E.transparent===!0&&E.side===wn&&E.forceSinglePass===!1?(E.side=rn,E.needsUpdate=!0,Dt(E,z,Z),E.side=vi,E.needsUpdate=!0,Dt(E,z,Z),E.side=wn):Dt(E,z,Z)}this.compile=function(E,z,rt=null){rt===null&&(rt=E),I!==null&&I.renderStart(E,z,rt),w=ut.get(rt),w.init(z),y.push(w),rt.traverseVisible(function(K){K.isLight&&K.layers.test(z.layers)&&(w.pushLight(K),K.castShadow&&w.pushShadow(K))}),E!==rt&&E.traverseVisible(function(K){K.isLight&&K.layers.test(z.layers)&&(w.pushLight(K),K.castShadow&&w.pushShadow(K))}),w.setupLights(),I!==null&&I.updateLights(w.state.lightsArray),_t=this.localClippingEnabled,nt=ft.init(this.clippingPlanes,_t),nt===!0&&ft.setGlobalState(this.clippingPlanes,z),I!==null&&Pt.render(w.state.shadowsArray,rt,z);const Z=new Set;return E.traverse(function(K){if(!(K.isMesh||K.isPoints||K.isLine||K.isSprite))return;const Ft=K.material;if(Ft)if(Array.isArray(Ft))for(let $t=0;$t<Ft.length;$t++){const Ot=Ft[$t];fi(Ot,rt,z,K),Z.add(Ot)}else fi(Ft,rt,z,K),Z.add(Ft)}),w=y.pop(),I!==null&&I.renderEnd(),Z},this.compileAsync=function(E,z,rt=null){const Z=this.compile(E,z,rt);return new Promise(K=>{function Ft(){if(Z.forEach(function($t){const Ht=Zt.get($t).currentProgram;(Ht===void 0||Ht.isReady())&&Z.delete($t)}),Z.size===0){K(E);return}setTimeout(Ft,10)}Yt.get("KHR_parallel_shader_compile")!==null?Ft():setTimeout(Ft,10)})};let ln=null;function Ai(E){ln&&ln(E)}function Zn(){vn.stop()}function Ti(){vn.start()}const vn=new Tu;vn.setAnimationLoop(Ai),typeof self<"u"&&vn.setContext(self),this.setAnimationLoop=function(E){ln=E,Et.setAnimationLoop(E),E===null?vn.stop():vn.start()},Et.addEventListener("sessionstart",Zn),Et.addEventListener("sessionend",Ti),this.render=function(E,z){if(z!==void 0&&z.isCamera!==!0){Me("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;I!==null&&I.renderStart(E,z);const rt=Et.enabled===!0&&Et.isPresenting===!0,Z=D!==null&&(at===null||rt)&&D.begin(P,at);if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),z.parent===null&&z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),Et.enabled===!0&&Et.isPresenting===!0&&(D===null||D.isCompositing()===!1)&&(Et.cameraAutoUpdate===!0&&Et.updateCamera(z),z=Et.getCamera()),E.isScene===!0&&E.onBeforeRender(P,E,z,at),w=ut.get(E,y.length),w.init(z),w.state.textureUnits=ee.getTextureUnits(),y.push(w),vt.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),z.isArrayCamera?q.setFromArrayCamera(z):B.setFromProjectionMatrix(vt,Tn,z.reversedDepth),_t=this.localClippingEnabled,nt=ft.init(this.clippingPlanes,_t),A=St.get(E,x.length),A.init(),x.push(A),this.info.render.frame++,Et.enabled===!0&&Et.isPresenting===!0){const $t=P.xr.getDepthSensingMesh();$t!==null&&Jn($t,z,-1/0,P.sortObjects)}Jn(E,z,0,P.sortObjects),A.finish(),I!==null&&I.updateLights(w.state.lightsArray),P.sortObjects===!0&&A.sort(k,J),Wt=Et.enabled===!1||Et.isPresenting===!1||Et.hasDepthSensing()===!1,Wt&&U.addToRenderList(A,E),this.info.autoReset===!0&&this.info.reset(),nt===!0&&ft.beginShadows();const K=w.state.shadowsArray;if(Pt.render(K,E,z),nt===!0&&ft.endShadows(),(Z&&D.hasRenderPass())===!1){const $t=A.opaque,Ot=A.transmissive;if(w.setupLights(),z.isArrayCamera){const Ht=z.cameras;if(Ot.length>0)for(let it=0,Tt=Ht.length;it<Tt;it++){const te=Ht[it];tt($t,Ot,E,te)}Wt&&U.render(E);for(let it=0,Tt=Ht.length;it<Tt;it++){const te=Ht[it];Kn(A,E,te,te.viewport)}}else Ot.length>0&&tt($t,Ot,E,z),Wt&&U.render(E),Kn(A,E,z)}at!==null&&H===0&&(ee.updateMultisampleRenderTarget(at),ee.updateRenderTargetMipmap(at)),Z&&D.end(P),E.isScene===!0&&E.onAfterRender(P,E,z),Lt.resetDefaultState(),j=-1,lt=null,y.pop(),y.length>0?(w=y[y.length-1],ee.setTextureUnits(w.state.textureUnits),nt===!0&&ft.setGlobalState(P.clippingPlanes,w.state.camera)):w=null,x.pop(),x.length>0?A=x[x.length-1]:A=null,I!==null&&I.renderEnd()};function Jn(E,z,rt,Z){if(E.visible===!1)return;if(E.layers.test(z.layers)){if(E.isGroup)rt=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(z);else if(E.isLight)w.pushLight(E),E.castShadow&&w.pushShadow(E);else if(E.isSprite){const $t=z.isArrayCamera?q:B;if(!E.frustumCulled||E.intersectsFrustum($t)){Z&&wt.setFromMatrixPosition(E.matrixWorld).applyMatrix4(vt);const Ot=Mt.update(E),Ht=E.material;Ht.visible&&A.push(E,Ot,Ht,rt,wt.z,null,z)}}else if(E.isMesh||E.isLine||E.isPoints){const $t=z.isArrayCamera?q:B;if(!E.frustumCulled||E.intersectsFrustum($t)){const Ot=Mt.update(E),Ht=E.material;if(Z&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),wt.copy(E.boundingSphere.center)):(Ot.boundingSphere===null&&Ot.computeBoundingSphere(),wt.copy(Ot.boundingSphere.center)),wt.applyMatrix4(E.matrixWorld).applyMatrix4(vt)),Array.isArray(Ht)){const it=Ot.groups;for(let Tt=0,te=it.length;Tt<te;Tt++){const Nt=it[Tt],ie=Ht[Nt.materialIndex];ie&&ie.visible&&A.push(E,Ot,ie,rt,wt.z,Nt,z)}}else Ht.visible&&A.push(E,Ot,Ht,rt,wt.z,null,z)}}}const Ft=E.children;for(let $t=0,Ot=Ft.length;$t<Ot;$t++)Jn(Ft[$t],z,rt,Z)}function Kn(E,z,rt,Z){const{opaque:K,transmissive:Ft,transparent:$t}=E;w.setupLightsView(rt),nt===!0&&ft.setGlobalState(P.clippingPlanes,rt),Z&&pt.viewport(st.copy(Z)),K.length>0&&Ut(K,z,rt),Ft.length>0&&Ut(Ft,z,rt),$t.length>0&&Ut($t,z,rt),pt.buffers.depth.setTest(!0),pt.buffers.depth.setMask(!0),pt.buffers.color.setMask(!0),pt.setPolygonOffset(!1)}function tt(E,z,rt,Z){if((rt.isScene===!0?rt.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[Z.id]===void 0){const Nt=Yt.has("EXT_color_buffer_half_float")||Yt.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[Z.id]=new Nn(1,1,{generateMipmaps:!0,type:Nt?Dn:fn,minFilter:li,samples:Math.max(4,Bt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ve.workingColorSpace})}const Ft=w.state.transmissionRenderTarget[Z.id],$t=Z.viewport||st;Ft.setSize($t.z*P.transmissionResolutionScale,$t.w*P.transmissionResolutionScale);const Ot=P.getRenderTarget(),Ht=P.getActiveCubeFace(),it=P.getActiveMipmapLevel();P.setRenderTarget(Ft),P.getClearColor(G),ht=P.getClearAlpha(),ht<1&&P.setClearColor(16777215,.5),P.clear(),Wt&&U.render(rt);const Tt=P.toneMapping;P.toneMapping=Xn;const te=Z.viewport;if(Z.viewport!==void 0&&(Z.viewport=void 0),w.setupLightsView(Z),nt===!0&&ft.setGlobalState(P.clippingPlanes,Z),Ut(E,rt,Z),ee.updateMultisampleRenderTarget(Ft),ee.updateRenderTargetMipmap(Ft),Yt.has("WEBGL_multisampled_render_to_texture")===!1){let Nt=!1;for(let ie=0,pe=z.length;ie<pe;ie++){const jt=z[ie],{object:ue,geometry:Ae,material:It,group:be}=jt;if(It.side===wn&&ue.layers.test(Z.layers)){const fe=It.side;It.side=rn,It.needsUpdate=!0,bt(ue,rt,Z,Ae,It,be),It.side=fe,It.needsUpdate=!0,Nt=!0}}Nt===!0&&(ee.updateMultisampleRenderTarget(Ft),ee.updateRenderTargetMipmap(Ft))}P.setRenderTarget(Ot,Ht,it),P.setClearColor(G,ht),te!==void 0&&(Z.viewport=te),P.toneMapping=Tt}function Ut(E,z,rt){const Z=z.isScene===!0?z.overrideMaterial:null;for(let K=0,Ft=E.length;K<Ft;K++){const $t=E[K],{object:Ot,geometry:Ht,group:it}=$t;let Tt=$t.material;Tt.allowOverride===!0&&Z!==null&&(Tt=Z),Ot.layers.test(rt.layers)&&bt(Ot,z,rt,Ht,Tt,it)}}function bt(E,z,rt,Z,K,Ft){I!==null&&K.isNodeMaterial&&I.setObject(E,K),E.onBeforeRender(P,z,rt,Z,K,Ft),E.modelViewMatrix.multiplyMatrices(rt.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),K.onBeforeRender(P,z,rt,Z,E,Ft),K.transparent===!0&&K.side===wn&&K.forceSinglePass===!1?(K.side=rn,K.needsUpdate=!0,P.renderBufferDirect(rt,z,Z,K,E,Ft),K.side=vi,K.needsUpdate=!0,P.renderBufferDirect(rt,z,Z,K,E,Ft),K.side=wn):P.renderBufferDirect(rt,z,Z,K,E,Ft),E.onAfterRender(P,z,rt,Z,K,Ft)}function qt(E){let z=0;for(const rt of E)rt.texture!==null&&z++;return z}function Dt(E,z,rt){z.isScene!==!0&&(z=Gt);const Z=Zt.get(E),K=w.state.lights,Ft=w.state.shadowsArray,$t=K.state.version,Ot=gt.getParameters(E,K.state,Ft,z,rt,w.state.lightProbeGridArray),Ht=gt.getProgramCacheKey(Ot);let it=Z.programs;Z.environment=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?z.environment:null,Z.fog=z.fog;const Tt=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap;Z.envMap=C.get(E.envMap||Z.environment,Tt),Z.envMapRotation=Z.environment!==null&&E.envMap===null?z.environmentRotation:E.envMapRotation,it===void 0&&(E.addEventListener("dispose",xe),it=new Map,Z.programs=it,Z.programVariants=new Map);let te=it.get(Ht);if(te!==void 0){if(Z.currentProgram===te&&Z.lightsStateVersion===$t)return Ie(E,Ot),te}else Ot.uniforms=gt.getUniforms(E),I!==null&&E.isNodeMaterial&&I.build(E,rt,Ot),E.onBeforeCompile(Ot,P),te=gt.acquireProgram(Ot,Ht),it.set(Ht,te),Z.uniforms=Ot.uniforms;const Nt=Z.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Nt.clippingPlanes=ft.uniform),Ie(E,Ot),Z.needsLights=De(E),Z.lightsStateVersion=$t,Z.needsLights&&(Nt.ambientLightColor.value=K.state.ambient,Nt.lightProbe.value=K.state.probe,Nt.sunLights.value=K.state.sun,Nt.sunLightShadows.value=K.state.sunShadow,Nt.directionalLights.value=K.state.directional,Nt.directionalLightShadows.value=K.state.directionalShadow,Nt.spotLights.value=K.state.spot,Nt.spotLightShadows.value=K.state.spotShadow,Nt.rectAreaLights.value=K.state.rectArea,Nt.ltc_1.value=K.state.rectAreaLTC1,Nt.ltc_2.value=K.state.rectAreaLTC2,Nt.pointLights.value=K.state.point,Nt.pointLightShadows.value=K.state.pointShadow,Nt.hemisphereLights.value=K.state.hemi,Nt.sunShadowMatrix.value=K.state.sunShadowMatrix,Nt.sunShadowCascade.value=K.state.sunShadowCascade,Nt.directionalShadowMatrix.value=K.state.directionalShadowMatrix,Nt.spotLightMatrix.value=K.state.spotLightMatrix,Nt.spotLightMap.value=K.state.spotLightMap,Nt.pointShadowMatrix.value=K.state.pointShadowMatrix),Z.numLightProbeGrids=qt(w.state.lightProbeGridArray),Z.currentProgram=te,Z.uniformsList=null,te}function ne(E,z,rt,Z,K){const Ft=Zt.get(E),$t=Ft.currentProgram.id+","+Z+","+K;let Ot=Ft.programVariants.get($t);return Ot===void 0?(Ot=Dt(E,z,rt),Ft.programVariants.set($t,Ot)):(Ft.currentProgram=Ot,Ft.uniformsList=null,Ft.outputColorSpace=Z,Ft.toneMapping=K),Ot}function ge(E){if(E.uniformsList===null){const z=E.currentProgram.getUniforms();E.uniformsList=Nr.seqWithValue(z.seq,E.uniforms)}return E.uniformsList}function Ie(E,z){const rt=Zt.get(E);rt.outputColorSpace=z.outputColorSpace,rt.batching=z.batching,rt.batchingColor=z.batchingColor,rt.instancing=z.instancing,rt.instancingColor=z.instancingColor,rt.instancingMorph=z.instancingMorph,rt.skinning=z.skinning,rt.morphTargets=z.morphTargets,rt.morphNormals=z.morphNormals,rt.morphColors=z.morphColors,rt.morphTargetsCount=z.morphTargetsCount,rt.numClippingPlanes=z.numClippingPlanes,rt.numIntersection=z.numClipIntersection,rt.vertexAlphas=z.vertexAlphas,rt.vertexTangents=z.vertexTangents,rt.toneMapping=z.toneMapping}function oe(E,z,rt,Z,K){z.isScene!==!0&&(z=Gt),ee.resetTextureUnits();const Ft=z.fog,$t=Z.isMeshStandardMaterial||Z.isMeshLambertMaterial||Z.isMeshPhongMaterial?z.environment:null,Ot=at===null?P.outputColorSpace:at.isXRRenderTarget===!0?at.texture.colorSpace:ve.workingColorSpace,Ht=Z.isMeshStandardMaterial||Z.isMeshLambertMaterial&&!Z.envMap||Z.isMeshPhongMaterial&&!Z.envMap,it=C.get(Z.envMap||$t,Ht),Tt=Z.vertexColors===!0&&!!rt.attributes.color&&rt.attributes.color.itemSize===4,te=!!rt.attributes.tangent&&(!!Z.normalMap||Z.anisotropy>0),Nt=!!rt.morphAttributes.position,ie=!!rt.morphAttributes.normal,pe=!!rt.morphAttributes.color;let jt=Xn;Z.toneMapped&&(at===null||at.isXRRenderTarget===!0)&&(jt=P.toneMapping);const ue=rt.morphAttributes.position||rt.morphAttributes.normal||rt.morphAttributes.color,Ae=ue!==void 0?ue.length:0,It=Zt.get(Z),be=w.state.lights;if(nt===!0&&(_t===!0||E!==lt)){const Pe=E===lt&&Z.id===j;ft.setState(Z,E,Pe)}let fe=!1,Fn=!1;Z.version===It.__version?It.needsLights&&It.lightsStateVersion!==be.state.version||K.isBatchedMesh&&It.batching===!1||!K.isBatchedMesh&&It.batching===!0||K.isBatchedMesh&&It.batchingColor===!0&&K._colorsTexture===null||K.isBatchedMesh&&It.batchingColor===!1&&K._colorsTexture!==null||K.isInstancedMesh&&It.instancing===!1||!K.isInstancedMesh&&It.instancing===!0||K.isSkinnedMesh&&It.skinning===!1||!K.isSkinnedMesh&&It.skinning===!0||K.isInstancedMesh&&It.instancingColor===!0&&K.instanceColor===null||K.isInstancedMesh&&It.instancingColor===!1&&K.instanceColor!==null||K.isInstancedMesh&&It.instancingMorph===!0&&K.morphTexture===null||K.isInstancedMesh&&It.instancingMorph===!1&&K.morphTexture!==null||It.envMap!==it||Z.fog===!0&&It.fog!==Ft||It.numClippingPlanes!==void 0&&(It.numClippingPlanes!==ft.numPlanes||It.numIntersection!==ft.numIntersection)||It.vertexAlphas!==Tt||It.vertexTangents!==te||It.morphTargets!==Nt||It.morphNormals!==ie||It.morphColors!==pe||It.morphTargetsCount!==Ae||It.numLightProbeGrids!==qt(w.state.lightProbeGridArray)?fe=!0:(It.outputColorSpace!==Ot||It.toneMapping!==jt)&&(Fn=!0):(fe=!0,It.__version=Z.version);let Be=It.currentProgram;(fe===!0||Fn===!0)&&(Be=Fn===!0?ne(Z,z,K,Ot,jt):Dt(Z,z,K),I&&Z.isNodeMaterial&&I.onUpdateProgram(Z,Be,It));let jn=!1,xn=!1,On=!1;const _e=Be.getUniforms(),Ue=It.uniforms;if(pt.useProgram(Be.program)&&(jn=!0,xn=!0,On=!0),Z.id!==j&&(j=Z.id,xn=!0),jn||lt!==E){pt.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),_e.setValue(O,"projectionMatrix",E.projectionMatrix),_e.setValue(O,"viewMatrix",E.matrixWorldInverse);const Ve=_e.map.cameraPosition;Ve!==void 0&&Ve.setValue(O,mt.setFromMatrixPosition(E.matrixWorld)),Bt.logarithmicDepthBuffer&&_e.setValue(O,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(Z.isMeshPhongMaterial||Z.isMeshToonMaterial||Z.isMeshLambertMaterial||Z.isMeshBasicMaterial||Z.isMeshStandardMaterial||Z.isShaderMaterial)&&_e.setValue(O,"isOrthographic",E.isOrthographicCamera===!0),lt!==E&&(lt=E,xn=!0,On=!0)}if(It.needsLights&&(be.state.sunShadowMap.length>0&&_e.setValue(O,"sunShadowMap",be.state.sunShadowMap,ee),be.state.directionalShadowMap.length>0&&_e.setValue(O,"directionalShadowMap",be.state.directionalShadowMap,ee),be.state.spotShadowMap.length>0&&_e.setValue(O,"spotShadowMap",be.state.spotShadowMap,ee),be.state.pointShadowMap.length>0&&_e.setValue(O,"pointShadowMap",be.state.pointShadowMap,ee)),K.isSkinnedMesh){_e.setOptional(O,K,"bindMatrix"),_e.setOptional(O,K,"bindMatrixInverse");const Pe=K.skeleton;Pe&&(Pe.boneTexture===null&&Pe.computeBoneTexture(),_e.setValue(O,"boneTexture",Pe.boneTexture,ee))}K.isBatchedMesh&&(_e.setOptional(O,K,"batchingTexture"),_e.setValue(O,"batchingTexture",K._matricesTexture,ee),_e.setOptional(O,K,"batchingIdTexture"),_e.setValue(O,"batchingIdTexture",K._indirectTexture,ee),_e.setOptional(O,K,"batchingColorTexture"),K._colorsTexture!==null&&_e.setValue(O,"batchingColorTexture",K._colorsTexture,ee));const Mn=rt.morphAttributes;if((Mn.position!==void 0||Mn.normal!==void 0||Mn.color!==void 0)&&dt.update(K,rt,Be),(xn||It.receiveShadow!==K.receiveShadow)&&(It.receiveShadow=K.receiveShadow,_e.setValue(O,"receiveShadow",K.receiveShadow)),(Z.isMeshStandardMaterial||Z.isMeshLambertMaterial||Z.isMeshPhongMaterial)&&Z.envMap===null&&z.environment!==null&&(Ue.envMapIntensity.value=z.environmentIntensity),Ue.dfgLUT!==void 0&&(Ue.dfgLUT.value=t_()),xn){if(_e.setValue(O,"toneMappingExposure",P.toneMappingExposure),It.needsLights&&He(Ue,On),Ft&&Z.fog===!0&&Rt.refreshFogUniforms(Ue,Ft),Rt.refreshMaterialUniforms(Ue,Z,R,T,w.state.transmissionRenderTarget[E.id]),It.needsLights&&It.numLightProbeGrids>0){const Pe=M;let Ve=0;for(const Bn of w.state.lightProbeGridArray)Bn.texture!==null&&(Pe.textures[Ve]=Bn.texture,Pe.min[Ve]=Bn.boundingBox.min,Pe.max[Ve]=Bn.boundingBox.max,Pe.resolution[Ve]=Bn.resolution,Ve++);for(const Bn in Pe)Pe[Bn].length=Ve;Ue.probesSH.value=Pe.textures,Ue.probesMin.value=Pe.min,Ue.probesMax.value=Pe.max,Ue.probesResolution.value=Pe.resolution}Nr.upload(O,ge(It),Ue,ee)}if(Z.isShaderMaterial&&Z.uniformsNeedUpdate===!0&&(Nr.upload(O,ge(It),Ue,ee),Z.uniformsNeedUpdate=!1),Z.isSpriteMaterial&&_e.setValue(O,"center",K.center),_e.setValue(O,"modelViewMatrix",K.modelViewMatrix),_e.setValue(O,"normalMatrix",K.normalMatrix),_e.setValue(O,"modelMatrix",K.matrixWorld),Z.uniformsGroups!==void 0){const Pe=Z.uniformsGroups;for(let Ve=0,Bn=Pe.length;Ve<Bn;Ve++){const fl=Pe[Ve];Jt.update(fl,Be),Jt.bind(fl,Be)}}return Be}function He(E,z){E.ambientLightColor.needsUpdate=z,E.lightProbe.needsUpdate=z,E.sunLights.needsUpdate=z,E.sunLightShadows.needsUpdate=z,E.directionalLights.needsUpdate=z,E.directionalLightShadows.needsUpdate=z,E.pointLights.needsUpdate=z,E.pointLightShadows.needsUpdate=z,E.spotLights.needsUpdate=z,E.spotLightShadows.needsUpdate=z,E.rectAreaLights.needsUpdate=z,E.hemisphereLights.needsUpdate=z}function De(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return Q},this.getActiveMipmapLevel=function(){return H},this.getRenderTarget=function(){return at},this.setRenderTargetTextures=function(E,z,rt){const Z=Zt.get(E);Z.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,Z.__autoAllocateDepthBuffer===!1&&(Z.__useRenderToTexture=!1),Zt.get(E.texture).__webglTexture=z,Zt.get(E.depthTexture).__webglTexture=Z.__autoAllocateDepthBuffer?void 0:rt,Z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,z){const rt=Zt.get(E);rt.__webglFramebuffer=z,rt.__useDefaultFramebuffer=z===void 0},this.setRenderTarget=function(E,z=0,rt=0){at=E,Q=z,H=rt;let Z=null,K=!1,Ft=!1;if(E){const Ot=Zt.get(E);if(Ot.__useDefaultFramebuffer!==void 0){pt.bindFramebuffer(O.FRAMEBUFFER,Ot.__webglFramebuffer),st.copy(E.viewport),xt.copy(E.scissor),zt=E.scissorTest,pt.viewport(st),pt.scissor(xt),pt.setScissorTest(zt),j=-1;return}else if(Ot.__webglFramebuffer===void 0)ee.setupRenderTarget(E);else if(Ot.__hasExternalTextures)ee.rebindTextures(E,Zt.get(E.texture).__webglTexture,Zt.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){const Tt=E.depthTexture;if(Ot.__boundDepthTexture!==Tt){if(Tt!==null&&Zt.has(Tt)&&(E.width!==Tt.image.width||E.height!==Tt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ee.setupDepthRenderbuffer(E)}}const Ht=E.texture;(Ht.isData3DTexture||Ht.isDataArrayTexture||Ht.isCompressedArrayTexture)&&(Ft=!0);const it=Zt.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(it[z])?Z=it[z][rt]:Z=it[z],K=!0):E.samples>0&&ee.useMultisampledRTT(E)===!1?Z=Zt.get(E).__webglMultisampledFramebuffer:Array.isArray(it)?Z=it[rt]:Z=it,st.copy(E.viewport),xt.copy(E.scissor),zt=E.scissorTest}else st.copy(W).multiplyScalar(R).floor(),xt.copy(et).multiplyScalar(R).floor(),zt=ct;if(rt!==0&&(Z=Y),pt.bindFramebuffer(O.FRAMEBUFFER,Z)&&pt.drawBuffers(E,Z),pt.viewport(st),pt.scissor(xt),pt.setScissorTest(zt),K){const Ot=Zt.get(E.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+z,Ot.__webglTexture,rt)}else if(Ft){const Ot=z;for(let Ht=0;Ht<E.textures.length;Ht++){const it=Zt.get(E.textures[Ht]);O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0+Ht,it.__webglTexture,rt,Ot)}}else if(E!==null&&rt!==0){const Ot=Zt.get(E.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,Ot.__webglTexture,rt)}j=-1};function Qn(E){const z=Zt.get(E);return(z.__readFormat!==E.format||z.__readType!==E.type)&&(z.__readFormat=E.format,z.__readType=E.type,z.__formatReadable=Bt.textureFormatReadable(E.format),z.__typeReadable=Bt.textureTypeReadable(E.type)),z}this.readRenderTargetPixels=function(E,z,rt,Z,K,Ft,$t,Ot=0){if(!(E&&E.isWebGLRenderTarget)){Me("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ht=Zt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&$t!==void 0&&(Ht=Ht[$t],Array.isArray(Ht)&&(Ht=Ht[0])),Ht){pt.bindFramebuffer(O.FRAMEBUFFER,Ht);try{const it=E.textures[Ot],Tt=it.format,te=it.type;E.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+Ot);const Nt=Qn(it);if(Nt.__formatReadable===!1){Me("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Nt.__typeReadable===!1){Me("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}z>=0&&z<=E.width-Z&&rt>=0&&rt<=E.height-K&&O.readPixels(z,rt,Z,K,yt.convert(Tt),yt.convert(te),Ft)}finally{const it=at!==null?Zt.get(at).__webglFramebuffer:null;pt.bindFramebuffer(O.FRAMEBUFFER,it)}}},this.readRenderTargetPixelsAsync=async function(E,z,rt,Z,K,Ft,$t,Ot=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ht=Zt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&$t!==void 0&&(Ht=Ht[$t],Array.isArray(Ht)&&(Ht=Ht[0])),Ht)if(z>=0&&z<=E.width-Z&&rt>=0&&rt<=E.height-K){pt.bindFramebuffer(O.FRAMEBUFFER,Ht);const it=E.textures[Ot],Tt=it.format,te=it.type;E.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+Ot);const Nt=Qn(it);if(Nt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Nt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const ie=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,ie),O.bufferData(O.PIXEL_PACK_BUFFER,Ft.byteLength,O.STREAM_READ),O.readPixels(z,rt,Z,K,yt.convert(Tt),yt.convert(te),0),O.bindBuffer(O.PIXEL_PACK_BUFFER,null);const pe=at!==null?Zt.get(at).__webglFramebuffer:null;pt.bindFramebuffer(O.FRAMEBUFFER,pe);const jt=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await Ch(O,jt,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,ie),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,Ft),O.bindBuffer(O.PIXEL_PACK_BUFFER,null),O.deleteBuffer(ie),O.deleteSync(jt),Ft}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,z=null,rt=0){const Z=Math.pow(2,-rt),K=Math.floor(E.image.width*Z),Ft=Math.floor(E.image.height*Z),$t=z!==null?z.x:0,Ot=z!==null?z.y:0;ee.setTexture2D(E,0),O.copyTexSubImage2D(O.TEXTURE_2D,rt,0,0,$t,Ot,K,Ft),pt.unbindTexture()},this.copyTextureToTexture=function(E,z,rt=null,Z=null,K=0,Ft=0){let $t,Ot,Ht,it,Tt,te,Nt,ie,pe;const jt=E.isCompressedTexture?E.mipmaps[Ft]:E.image;if(rt!==null)$t=rt.max.x-rt.min.x,Ot=rt.max.y-rt.min.y,Ht=rt.isBox3?rt.max.z-rt.min.z:1,it=rt.min.x,Tt=rt.min.y,te=rt.isBox3?rt.min.z:0;else{const _e=Math.pow(2,-K);$t=Math.floor(jt.width*_e),Ot=Math.floor(jt.height*_e),E.isDataArrayTexture?Ht=jt.depth:E.isData3DTexture?Ht=Math.floor(jt.depth*_e):Ht=1,it=0,Tt=0,te=0}Z!==null?(Nt=Z.x,ie=Z.y,pe=Z.z):(Nt=0,ie=0,pe=0);const ue=yt.convert(z.format),Ae=yt.convert(z.type);let It;z.isData3DTexture?(ee.setTexture3D(z,0),It=O.TEXTURE_3D):z.isDataArrayTexture||z.isCompressedArrayTexture?(ee.setTexture2DArray(z,0),It=O.TEXTURE_2D_ARRAY):(ee.setTexture2D(z,0),It=O.TEXTURE_2D),pt.activeTexture(O.TEXTURE0),pt.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,z.flipY),pt.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),pt.pixelStorei(O.UNPACK_ALIGNMENT,z.unpackAlignment);const be=pt.getParameter(O.UNPACK_ROW_LENGTH),fe=pt.getParameter(O.UNPACK_IMAGE_HEIGHT),Fn=pt.getParameter(O.UNPACK_SKIP_PIXELS),Be=pt.getParameter(O.UNPACK_SKIP_ROWS),jn=pt.getParameter(O.UNPACK_SKIP_IMAGES);pt.pixelStorei(O.UNPACK_ROW_LENGTH,jt.width),pt.pixelStorei(O.UNPACK_IMAGE_HEIGHT,jt.height),pt.pixelStorei(O.UNPACK_SKIP_PIXELS,it),pt.pixelStorei(O.UNPACK_SKIP_ROWS,Tt),pt.pixelStorei(O.UNPACK_SKIP_IMAGES,te);const xn=E.isDataArrayTexture||E.isData3DTexture,On=z.isDataArrayTexture||z.isData3DTexture;if(E.isDepthTexture){const _e=Zt.get(E),Ue=Zt.get(z),Mn=Zt.get(_e.__renderTarget),Pe=Zt.get(Ue.__renderTarget);pt.bindFramebuffer(O.READ_FRAMEBUFFER,Mn.__webglFramebuffer),pt.bindFramebuffer(O.DRAW_FRAMEBUFFER,Pe.__webglFramebuffer);for(let Ve=0;Ve<Ht;Ve++)xn&&(O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Zt.get(E).__webglTexture,K,te+Ve),O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Zt.get(z).__webglTexture,Ft,pe+Ve)),O.blitFramebuffer(it,Tt,it+$t,Tt+Ot,Nt,ie,Nt+$t,ie+Ot,O.DEPTH_BUFFER_BIT,O.NEAREST);pt.bindFramebuffer(O.READ_FRAMEBUFFER,null),pt.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else if(K!==0||E.isRenderTargetTexture||Zt.has(E)){const _e=Zt.get(E),Ue=Zt.get(z);pt.bindFramebuffer(O.READ_FRAMEBUFFER,N),pt.bindFramebuffer(O.DRAW_FRAMEBUFFER,V);for(let Mn=0;Mn<Ht;Mn++)xn?O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,_e.__webglTexture,K,te+Mn):O.framebufferTexture2D(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,_e.__webglTexture,K),On?O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Ue.__webglTexture,Ft,pe+Mn):O.framebufferTexture2D(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,Ue.__webglTexture,Ft),K!==0?O.blitFramebuffer(it,Tt,it+$t,Tt+Ot,Nt,ie,Nt+$t,ie+Ot,O.COLOR_BUFFER_BIT,O.NEAREST):On?O.copyTexSubImage3D(It,Ft,Nt,ie,pe+Mn,it,Tt,$t,Ot):O.copyTexSubImage2D(It,Ft,Nt,ie,it,Tt,$t,Ot);pt.bindFramebuffer(O.READ_FRAMEBUFFER,null),pt.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else On?E.isDataTexture||E.isData3DTexture?O.texSubImage3D(It,Ft,Nt,ie,pe,$t,Ot,Ht,ue,Ae,jt.data):z.isCompressedArrayTexture?O.compressedTexSubImage3D(It,Ft,Nt,ie,pe,$t,Ot,Ht,ue,jt.data):O.texSubImage3D(It,Ft,Nt,ie,pe,$t,Ot,Ht,ue,Ae,jt):E.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,Ft,Nt,ie,$t,Ot,ue,Ae,jt.data):E.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,Ft,Nt,ie,jt.width,jt.height,ue,jt.data):O.texSubImage2D(O.TEXTURE_2D,Ft,Nt,ie,$t,Ot,ue,Ae,jt);pt.pixelStorei(O.UNPACK_ROW_LENGTH,be),pt.pixelStorei(O.UNPACK_IMAGE_HEIGHT,fe),pt.pixelStorei(O.UNPACK_SKIP_PIXELS,Fn),pt.pixelStorei(O.UNPACK_SKIP_ROWS,Be),pt.pixelStorei(O.UNPACK_SKIP_IMAGES,jn),Ft===0&&z.generateMipmaps===!0&&z.mipmapsAutoUpdate===!0&&O.generateMipmap(It),pt.unbindTexture()},this.initRenderTarget=function(E){Zt.get(E).__webglFramebuffer===void 0&&ee.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?ee.setTextureCube(E,0):E.isData3DTexture?ee.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?ee.setTexture2DArray(E,0):ee.setTexture2D(E,0),pt.unbindTexture()},this.resetState=function(){Q=0,H=0,at=null,pt.reset(),Lt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Tn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=ve._getDrawingBufferColorSpace(t),e.unpackColorSpace=ve._getUnpackColorSpace()}}function ea(i,t=!1){const e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,c=new Oe;c.morphTargetsRelative=o;let l=0;for(let u=0;u<i.length;++u){const d=i[u];let h=0,f=0;if(e!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const g in d.attributes){if(!n.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+g+'" attribute exists among all geometries, or in none of them.'),null;r[g]===void 0&&(r[g]=[]),r[g].push(d.attributes[g]),h++}if(h!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(o!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const g in d.morphAttributes){if(!s.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;if(d.morphAttributes[g].length!==i[0].morphAttributes[g].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have the same number of morph targets for the "'+g+'" morph attribute.'),null;a[g]===void 0&&(a[g]=[]),a[g].push(d.morphAttributes[g]),f++}if(f!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of morph attributes."),null;if(t){let g;if(e)g=d.index.count;else if(d.attributes.position!==void 0)g=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,g,u),l+=g}}if(e){let u=0;const d=[];for(let h=0;h<i.length;++h){const f=i[h].index;for(let g=0;g<f.count;++g)d.push(f.getX(g)+u);u+=i[h].attributes.position.count}c.setIndex(d)}for(const u in r){const d=yc(r[u]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;c.setAttribute(u,d)}for(const u in a){const d=a[u][0].length;if(d!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[u]=[];for(let h=0;h<d;++h){const f=[];for(let v=0;v<a[u].length;++v)f.push(a[u][v][h]);const g=yc(f);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;c.morphAttributes[u].push(g)}}}return c}function yc(i){let t,e,n,s=-1,r=0;for(let l=0;l<i.length;++l){const u=i[l];if(t===void 0&&(t=u.array.constructor),t!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=u.itemSize),e!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=u.gpuType),s!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*e}const a=new t(r),o=new an(a,e,n);let c=0;for(let l=0;l<i.length;++l){const u=i[l];if(u.isInterleavedBufferAttribute){const d=c/e;for(let h=0,f=u.count;h<f;h++)for(let g=0;g<e;g++){const v=u.getComponent(h,g);o.setComponent(h+d,g,v)}}else a.set(u.array,c);c+=u.count*e}return s!==void 0&&(o.gpuType=s),o}const ye=512,Da=Math.PI*2;function n_(i){return()=>(i=Math.imul(i,1664525)+1013904223>>>0,i/4294967296)}function Ua(i,t){const e=Float32Array.from({length:i*i},()=>t()*2-1);return(n,s)=>{const r=n*i,a=s*i,o=Math.floor(r),c=Math.floor(a),l=r-o,u=a-c,d=l*l*(3-2*l),h=u*u*(3-2*u),f=c*i,g=(c+1)%i*i,v=(o+1)%i;return Ye.lerp(Ye.lerp(e[f+o],e[f+v],d),Ye.lerp(e[g+o],e[g+v],d),h)}}function bc(){const i=document.createElement("canvas");i.width=ye,i.height=ye;const t=i.getContext("2d");if(!t)throw new Error("Clay surfaces need Canvas 2D.");return{canvas:i,context:t,image:t.createImageData(ye,ye)}}function Ec(i){const t=new qs(i);return t.wrapS=t.wrapT=Ds,t.anisotropy=4,t}function i_(){const i=n_(248097),t=Ua(9,i),e=Ua(27,i),n=Ua(92,i),s=new Float32Array(ye*ye);for(let l=0;l<ye;l++)for(let u=0;u<ye;u++){const d=u/ye,h=l/ye;s[l*ye+u]=.63*t(d,h)+.15*e(d,h)+.032*n(d,h)}const r=(l,u,d,h,f)=>{const g=Math.sin(h),v=Math.cos(h);for(let p=-d;p<=d;p++)for(let m=-d;m<=d;m++){const _=(l+m+ye)%ye+(u+p+ye)%ye*ye;s[_]+=f(m*v+p*g,-m*g+p*v)}};for(const[l,u,d,h]of[[125,172,-.46,1],[388,397,.81,.77]])r(l,u,81,d,(f,g)=>{const v=f/(52*h),p=g/(69*h),m=Math.max(0,1-v*v-p*p),_=Math.hypot(v+.27,p*.87+.48),b=Math.cos(_*Da*9+Math.sin(p*6+v)*.61),M=.55+.45*Math.sin(v*12+p*6+Math.cos(p*7));return m*m*(-.36+.18*b*M)});for(let l=0;l<34;l++){const u=7+i()*28,d=.1+i()*.19;r(Math.floor(i()*ye),Math.floor(i()*ye),Math.ceil(u+8),i()*Da,(h,f)=>{const g=Math.max(0,1-(h/u)**2),v=f-Math.sin(h/u*2.1)*4;return g**2*d*(-Math.exp(-v*v*.28)+.46*Math.exp(-((v-3)**2)*.21))})}for(let l=0;l<140;l++){const u=1.5+i()*5,d=.034+i()*.15;r(Math.floor(i()*ye),Math.floor(i()*ye),Math.ceil(u*2),i()*Da,(h,f)=>-d*Math.exp(-(h*h+f*f*1.6)/(u*u)))}const a=bc(),o=bc(),c=(l,u)=>s[(l+ye)%ye+(u+ye)%ye*ye];for(let l=0;l<ye;l++)for(let u=0;u<ye;u++){const d=(l*ye+u)*4,h=(c(u-1,l)-c(u+1,l))*2.45,f=(c(u,l+1)-c(u,l-1))*2.45,g=Math.hypot(h,f,1);a.image.data[d]=128+127*h/g,a.image.data[d+1]=128+127*f/g,a.image.data[d+2]=128+127/g,a.image.data[d+3]=255;const v=221+37*c(u,l)+13*e(u/ye,l/ye);o.image.data[d]=o.image.data[d+1]=o.image.data[d+2]=v,o.image.data[d+3]=255}return a.context.putImageData(a.image,0,0),o.context.putImageData(o.image,0,0),{normalMap:Ec(a.canvas),roughnessMap:Ec(o.canvas)}}const Ss=new F;function pn(i,t,e,n,s,r){const a=2*Math.PI*s/4,o=Math.max(r-2*s,0),c=Math.PI/4;Ss.copy(t),Ss[n]=0,Ss.normalize();const l=.5*a/(a+o),u=1-Ss.angleTo(i)/c;return Math.sign(Ss[e])===1?u*l:o/(a+o)+l+l*(1-u)}class rl extends ls{constructor(t=1,e=1,n=1,s=2,r=.1){const a=s*2+1;if(r=Math.min(t/2,e/2,n/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:n,segments:s,radius:r},a===1)return;const o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;const c=new F,l=new F,u=new F(t,e,n).divideScalar(2).subScalar(r),d=this.attributes.position.array,h=this.attributes.normal.array,f=this.attributes.uv.array,g=d.length/6,v=new F,p=.5/a;for(let m=0,_=0;m<d.length;m+=3,_+=2)switch(c.fromArray(d,m),l.copy(c),l.x-=Math.sign(l.x)*p,l.y-=Math.sign(l.y)*p,l.z-=Math.sign(l.z)*p,l.normalize(),d[m+0]=u.x*Math.sign(c.x)+l.x*r,d[m+1]=u.y*Math.sign(c.y)+l.y*r,d[m+2]=u.z*Math.sign(c.z)+l.z*r,h[m+0]=l.x,h[m+1]=l.y,h[m+2]=l.z,Math.floor(m/g)){case 0:v.set(1,0,0),f[_+0]=pn(v,l,"z","y",r,n),f[_+1]=1-pn(v,l,"y","z",r,e);break;case 1:v.set(-1,0,0),f[_+0]=1-pn(v,l,"z","y",r,n),f[_+1]=1-pn(v,l,"y","z",r,e);break;case 2:v.set(0,1,0),f[_+0]=1-pn(v,l,"x","z",r,t),f[_+1]=pn(v,l,"z","x",r,n);break;case 3:v.set(0,-1,0),f[_+0]=1-pn(v,l,"x","z",r,t),f[_+1]=1-pn(v,l,"z","x",r,n);break;case 4:v.set(0,0,1),f[_+0]=1-pn(v,l,"x","y",r,t),f[_+1]=1-pn(v,l,"y","x",r,e);break;case 5:v.set(0,0,-1),f[_+0]=pn(v,l,"x","y",r,t),f[_+1]=1-pn(v,l,"y","x",r,e);break}}static fromJSON(t){return new rl(t.width,t.height,t.depth,t.segments,t.radius)}}function $i({width:i,height:t,depth:e,radius:n=.25,segments:s=3,softness:r=.11,seed:a=1,flatTop:o=!1}){const c=new rl(i,t,e,s,n),l=c.attributes.position,u=c.attributes.normal,d=c.attributes.uv,h=new Float32Array(l.count*3),f=Math.sin(a*53.19)*.75+.11,g=Math.cos(a*23.37)*.75+.42,v=new Kt;for(let p=0;p<l.count;p++){const m=l.getX(p),_=l.getY(p),b=l.getZ(p),M=u.getX(p),A=u.getY(p),w=u.getZ(p),x=Math.sin(m*2.05+_*1.73+b*1.7+a*1.7),y=Math.sin(m*3.15-_*2.45+b*2.3-a*2.3),D=_/t+.5,P=(1-Math.max(0,A)**2)*(.62+.38*Math.sin(Math.PI*D)),L=r*(.71*x+.29*y)*P,I=o?.91+.09*D:1,Y=o?0:L*A*.7;l.setXYZ(p,m*I+M*L,_+Y-(o?t/2:0),b*I+w*L);const N=Math.floor(p/(l.count/6)),V=N<2?e:i,Q=N===2||N===3?e:t;d.setXY(p,f+d.getX(p)*V/3,g+d.getY(p)*Q/3);const H=Math.sin(m*1.8+_*3.3+b*1.2+a)*.035+y*.025,at=.89+.12*D+(.025+.025*P)*x+H*P;v.setRGB(at,at*(.96+.042*D),at*(.93+.06*D)),h.set([v.r,v.g,v.b],p*3)}return l.needsUpdate=!0,c.setAttribute("color",new an(h,3)),c.computeBoundingBox(),c.computeBoundingSphere(),c}const wc=[{sky:["#5194ac","#93bdbd","#ecd8ac","#edaf8b"],glow:"#fff2bc",fog:"#e4c7ab",landscape:["#a0a0aa","#a7867a","#94a093"],bank:["#af563d","#a7442f","#c2744b","#df8954"],stone:["#dc8957","#c6a355","#b5788c"],seam:["#b16248","#a07a43","#8f586f"],stream:["#6f9b91","#a7ba9b"],key:"#ffd6a3",keyHeight:8,fill:"#a9d6f0",cloud:"#e3e0c4",motif:["#657650","#859164","#a3a374"],accent:"#f4cf8e"},{sky:["#507e69","#83a992","#bece9d","#e1d9b6"],glow:"#eef6b7",fog:"#adc3a3",landscape:["#889b84","#5f8f74","#617e54"],bank:["#6e5f43","#5c5140","#92664a","#788b52"],stone:["#9cb969","#7fa795","#c19874"],seam:["#627c43","#4d7b71","#946747"],stream:["#5f9d8e","#a5c8a5"],key:"#f9eaba",keyHeight:10.8,fill:"#b4e6da",cloud:"#d9dfb5",motif:["#5c8646","#a35044","#e4d6b1"],accent:"#def0a1"},{sky:["#936f9a","#d28786","#f3bc77","#e38e63"],glow:"#fff0b2",fog:"#e8b095",landscape:["#b18b9f","#bd7d71","#98747d"],bank:["#a75555","#834550","#c27152","#d58862"],stone:["#ecac66","#d87972","#a982b0"],seam:["#aa623a","#8f444d","#6c567a"],stream:["#af7f87","#e3b297"],key:"#ffc587",keyHeight:5.9,fill:"#c4b4ed",cloud:"#edb8a2",motif:["#ad6556","#d48969","#674866"],accent:"#ffd18a"},{sky:["#24365e","#465d88","#7383aa","#b197af"],glow:"#ffcabc",fog:"#697ba1",landscape:["#7584a8","#556a94","#627fb0"],bank:["#3d6385","#414f83","#4a758f","#73a4ae"],stone:["#5db9bc","#7797e9","#d1ad80"],seam:["#486f96","#465e9c","#8e7680"],stream:["#47778f","#92d1cf"],key:"#ffcea5",keyHeight:7.6,fill:"#a8c7ff",cloud:"#8e90b3",motif:["#568b8c","#df9e60","#ffe4a1"],accent:"#83f0da"},{sky:["#1a2142","#2c3769","#5a5791","#a27887"],glow:"#dba9ee",fog:"#595581",landscape:["#69638a","#575781","#585388"],bank:["#564b78","#403c6a","#655184","#826699"],stone:["#a18acf","#7a9ed0","#e2a663"],seam:["#675480","#405877","#94704f"],stream:["#6761a0","#b3a4da"],key:"#ffc98d",keyHeight:9.5,fill:"#b0c1ff",cloud:"#81749f",motif:["#806bab","#c37457","#ffbd6e"],accent:"#ffc778"}],s_=[[],[[0,-.77],[.53,-.75],[.79,-.62],[1,-.36],[.99,-.26],[.93,-.14],[.71,-.045],[.55,0],[0,0]],[[0,-.79],[.65,-.79],[.82,-.72],[.87,-.47],[1,-.4],[1,-.23],[.96,-.13],[.83,0],[0,0]],[[0,-.73],[.72,-.73],[.83,-.64],[.83,-.52],[.93,-.48],[.94,-.36],[.85,-.32],[.85,-.26],[1,-.22],[1,-.14],[.86,-.035],[.76,0],[0,0]],[[0,-.91],[.61,-.91],[.68,-.76],[.68,-.63],[.79,-.58],[.8,-.44],[.91,-.4],[.93,-.29],[1,-.23],[1,-.15],[.86,0],[0,0]]];function r_(i,t){const e=s_[i],n=i===2?6:i===4?8:24,s=new Qr(e.map(([c,l])=>new At(c,l)),n);s.scale(1.28+t*.025,1,1.02-t*.035),s.rotateY(i===2?Math.PI/6:.16+t*.16);const r=s.attributes.position,a=s.attributes.uv,o=new Float32Array(r.count*3);for(let c=0;c<r.count;c++){const l=r.getX(c),u=r.getY(c),d=r.getZ(c),h=1+.031*Math.sin(l*4.1+d*3.2+t*2+u*2)+.013*Math.cos(d*7.1-u*5);r.setXYZ(c,l*h,u,d*h),a.setXY(c,a.getX(c)*1.9+t*.34,a.getY(c)*.62+t*.19);const f=i>=3&&u<-.22&&u>-.55?.13:0,g=Math.max(.45,.97+u*.33-f+(h-1)*.6);o[c*3]=g,o[c*3+1]=g*(1-f*.3),o[c*3+2]=g*(1-f*.5)}return s.setAttribute("color",new an(o,3)),s.computeBoundingBox(),s.computeBoundingSphere(),s}function a_(){const i=new Jr;return i.moveTo(0,.24),i.quadraticCurveTo(.36,.26,.87,.12),i.lineTo(.69,-.015),i.lineTo(.83,-.17),i.quadraticCurveTo(.36,-.09,0,-.18),i.closePath(),new $s(i,{depth:.025,bevelEnabled:!0,bevelSize:.018,bevelThickness:.017,bevelSegments:1,curveSegments:5,steps:1})}function o_(){const i=new zs([new F(-.95,.03,0),new F(-.91,.78,-.04),new F(-.59,1.68,.045),new F(.02,1.97,.07),new F(.65,1.66,-.06),new F(.96,.81,.02),new F(1.02,.04,0)]);return new rs(i,14,.24,7,!1)}function l_(i){const t=new Re;i.add(t);const e=new Te,n=new $e({roughness:.93}),s=new $e({roughness:.8,emissive:"#bc6d2c",emissiveIntensity:.55}),r=new gn(1,9,6),a=new Ys(.56,.78,1,7),o=new Qo(1,1,7),c=o_(),l=a_(),u=$i({width:.63,height:.34,depth:.55,radius:.14,segments:2,softness:.06}),d=new Qe(r,n,90),h=new Qe(a,n,32),f=new Qe(o,n,16),g=new Qe(c,n,8),v=new Qe(l,n,8),p=new Qe(r,s,32),m=[d,h,f,g,v,p];for(const xt of m)xt.frustumCulled=!1,xt.instanceMatrix.setUsage(Qi),xt.count=0,t.add(xt);const _=new Re;_.visible=!1,i.add(_);const b=new Re;_.add(b);const M=new $e({color:"#bc6253",roughness:.89}),A=new $e({color:"#bd795c",roughness:.94}),w=new $e({color:"#956140",roughness:.91}),x=new $e({color:"#f0bb59",roughness:.75}),y=new Re,D=new Re,P=new Re;function L(xt,zt,G,ht,X,T,R=1,k=1,J=1){const W=new ze(zt,G);return W.position.set(ht,X,T),W.scale.set(R,k,J),xt.add(W),W}y.position.set(.62,1.35,.02),L(y,l,M,0,-.2,0),_.add(y),L(_,a,w,.62,.74,.02,.076,1.48,.076),L(_,r,x,.62,1.52,.02,.073,.088,.073),L(_,u,A,.62,.095,.02,.66,.64,.66),L(b,c,A,0,0,-.43,1.14,1.15,.94);for(const xt of[-1,1])L(b,u,A,xt*1.12,.13,-.43,1.12,1,1.05),L(b,r,x,xt*1.13,1.23,-.2,.08,.09,.074);D.position.set(-1.1,1.12,-.18),P.position.set(1.1,1.12,-.18),L(D,l,M,0,0,0,-.83,.88,1),L(P,l,M,0,0,0,.83,.88,1),b.add(D,P),L(b,r,x,.02,2.32,-.32,.16,.16,.105);const I=[new Kt,new Kt,new Kt],Y=new Kt;let N=-1,V=0,Q=Number.NaN;function H(xt,zt,G){N=xt,V=zt,Q=Number.NaN;for(let ht=0;ht<I.length;ht++)I[ht].set(G.motif[ht]);Y.set(G.accent),M.color.copy(Y).lerp(I[1],.45),A.color.set(G.stone[0]),x.color.copy(Y),t.visible=N>=0}function at(xt,zt,G,ht,X,T,R,k,J=0,W=0){const et=xt.count;e.position.set(G,ht,X),e.scale.set(T,R,k),e.rotation.set(0,W,J),e.updateMatrix(),xt.setMatrixAt(et,e.matrix),xt.setColorAt(et,zt),xt.count=et+1}function j(xt,zt){if(_.visible&&_.position.x>xt-18&&_.position.x<xt+18){const ht=Math.sin(zt*4.6);y.rotation.y=.14+.34*ht,D.rotation.y=-.2-.27*ht,P.rotation.y=.19+.31*Math.sin(zt*4.6+.9)}if(N<0)return;const G=Math.floor(xt/9);if(Q!==G){Q=G;for(const ht of m)ht.count=0;for(let ht=-2;ht<=3;ht++){const X=Q+ht,T=X*1.87+V*.77,R=X*9+3.15+Math.sin(T)*1.14,k=-2.87+Math.cos(T*.84)*.33,J=-6.9+Math.sin(T+1)*.51,W=.76+(1+Math.sin(T))*.22;if(N===0)at(h,I[0],R,k+.58,J,.27,1.22,.29,-.12),at(d,I[1],R-.04,k+1.17,J,.22,.25,.22),at(d,I[1],R-.28,k+.64,J,.18,.37,.17,.6),at(d,I[2],R+.31,k+.78,J,.17,.36,.16,-.55);else if(N===1){const et=W*3.25;at(h,I[1],R+1.25,k+et*.31,J-5.3,.48,et*.74,.48);for(let ct=0;ct<3;ct++)at(d,I[0],R+1.23+(ct-1)*.57,k+et*(.83+ct%2*.13),J-5.1,.95,.92*W,.82,(ct-1)*.15);for(let ct=0;ct<2+(V%5>2?1:0);ct++){const B=(ct-.5)*.6,q=.56*W/(1+ct*.28);at(h,I[2],R+B,k+q*.5,J,.16,q,.16,B*.22),at(d,I[1],R+B+.03,k+q,J,q*.65,q*.35,q*.66,-B*.19);for(let nt=0;nt<3;nt++)at(d,I[0],R+B+.3+(nt-1)*.11,k+.21,J+.33,.066,.23+nt*.027,.071,(nt-1)*.58)}}else if(N===2)at(g,I[0],R+1.1,k-.25,J-7.8,1.58*W,2.05*W,1.52,-.06,-.2),at(d,I[1],R-.53,k+.08,J,.39,.19,.35,.19),at(d,I[2],R-.12,k+.18,J,.27,.32,.22,-.21),at(d,Y,R-.21,k+.42,J,.19,.093,.14,-.13);else if(N===3){for(let et=0;et<3+(V%5>2?1:0);et++){const ct=(.67+et*.18)*W,B=et*.27-.42;at(h,I[0],R+B,k+ct*.47,J,.075,ct,.07,B*-.38),at(p,I[2],R+B*1.16,k+ct,J,.13,.18,.13,.19),at(d,I[1],R+B*1.16,k+ct-.15,J,.135,.057,.14)}at(d,I[0],R+.83,k+.12,J+.53,.53,.16,.33,-.17),at(p,Y,R+1.44,k+.83,J-.4,.045,.047,.041)}else{const et=2.8*W;at(f,I[0],R+1.1,k+et*.35,J-6.8,1.3,et,1.45,-.09),at(p,I[1],R+1.28,k+et*.71,J-6.08,.34,.45,.48),at(p,I[2],R+1.05,k+et*.83,J-6.65,.18,.21,.28),at(h,I[0],R+.45,k+.63,J,.11,1.29,.1),at(v,I[1],R+.45,k+1.05,J+.02,.78,.82,.74,-.14,.16),at(p,I[2],R+.42,k+1.31,J,.095,.11,.095)}}for(const ht of m)ht.count&&(ht.instanceMatrix.needsUpdate=!0,ht.instanceColor&&(ht.instanceColor.needsUpdate=!0))}}function lt(xt,zt,G,ht){_.visible=xt,xt&&(b.visible=zt,_.position.set(G,ht,zt?-.71:-.86))}function st(){t.removeFromParent(),_.removeFromParent();for(const xt of m)xt.dispose();for(const xt of[r,a,o,c,l,u])xt.dispose();for(const xt of[n,s,M,A,w,x])xt.dispose()}return{setStage:H,update:j,setCheckpoint:lt,dispose:st}}const c_="#e4c7ab",u_=Math.PI*2;function h_(){const i=document.createElement("canvas");i.width=640,i.height=512;const t=i.getContext("2d");if(!t)throw new Error("The canyon sky needs Canvas 2D.");const e=new qs(i);e.colorSpace=qe;const n=["#61999d","#a6c4b1","#e4d2a9","#e7b393"],s=new Kt,r=new Kt;function a(o,c=0,l=-1){const u=c>0?(c-1)%5/4:0,d=(o==null?void 0:o.sky)??n,h=t.createLinearGradient(0,0,0,512);o&&r.set(o.glow);for(let m=0;m<d.length;m++)s.set(d[m]),o&&s.lerp(r,u*(.025+m*.023)),h.addColorStop([0,.3,.64,1][m],s.getStyle());t.fillStyle=h,t.fillRect(0,0,640,512);const f=o?507-Math.sin(c*.62)*23:507,g=l===2?244-u*19:113-u*45,v=(o==null?void 0:o.glow)??"#fff2bc",p=t.createRadialGradient(f,g,8,f,g,l===2?222:176);if(p.addColorStop(0,v+(l===4?"96":"d5")),p.addColorStop(.19,v+(l===4?"44":"85")),p.addColorStop(1,v+"00"),t.fillStyle=p,t.fillRect(0,0,640,512),l===4){for(let m=0;m<50+u*16;m++){const _=(m*71.53+17)%640,b=(m*31.71+19)%276,M=m%11===0?1.65:.8;t.fillStyle=m%4===0?"#f9e6b4":"#c9c3eb",t.globalAlpha=.4+m%5*.11,t.fillRect(_,b,M,M)}t.globalAlpha=1}e.needsUpdate=!0}return a(),{sky:e,paintSky:a}}function f_(){const i=document.createElement("canvas");i.width=i.height=64;const t=i.getContext("2d");if(!t)throw new Error("Clay contact shadows need Canvas 2D.");const e=t.createRadialGradient(32,32,4,32,32,30);e.addColorStop(0,"#44251a88"),e.addColorStop(.5,"#52312262"),e.addColorStop(1,"#52312200"),t.fillStyle=e,t.fillRect(0,0,64,64);const n=new qs(i);return n.colorSpace=qe,n}function Ac(i,t){const e=[[0,1.45],[.2,1.28],[.37,1.18],[.43,1.22],[.53,.92],[.71,.84],[.77,.66],[.94,.61],[1,.44]],n=22,s=[],r=[],a=[];for(let l=0;l<e.length;l++){const[u,d]=e[l];for(let h=0;h<n;h++){const f=h/n*u_,g=1+.125*Math.sin(f*5+i)+.092*Math.cos(f*3-i),v=1+.059*Math.sin(h*2.6+l*1.7+i),p=[.01,.1,.03,.1,.03,.08,.02,.1,.05][l],m=u*(.19*Math.sin(i)+.1**2*l),_=.72+u*.16+Math.cos(f+.6)*.066+p;s.push(Math.cos(f)*d*g*v+m,u+Math.cos(f*3+i)*.021*u,Math.sin(f)*d*(t?.69:.83)*g);const b=Math.sin(l*2.15+i*.3)*.08;if(r.push(_*(1.01+b),_*(.97-b*.48),_*(.95-b*.3)),l===0)continue;const M=(l-1)*n+h,A=(l-1)*n+(h+1)%n;a.push(M,M+n,A,A,M+n,A+n)}}const o=(e.length-1)*n;for(let l=1;l<n-1;l++)a.push(o,o+l+1,o+l);const c=new Oe;return c.setAttribute("position",new me(s,3)),c.setAttribute("color",new me(r,3)),c.setIndex(a),c.computeVertexNormals(),c}function Fa(i,t,e){const{z:n,floor:s,stride:r,parallax:a,variation:o}=e,c=[[-.45,4.2,7.9,3.4],[.14,2.1,9.7,2.7],[.41,3.7,10.8,2.5],[.09,2.9,5.9,3.9],[.37,3.4,8.3,2.5],[-.27,2.2,5.3,3.1]],l=new Te,u=[Ac(2+o,!1),Ac(8+o,!0)],d=[-1,0,1].map(()=>{const h=new Re;for(let f=0;f<u.length;f++){const g=new Qe(u[f],t,c.length/2);for(let v=0;v<g.count;v++){const[p,m,_,b]=c[f*g.count+v],M=Math.sin(o*2+v+f)*1.16;l.position.set(p*r+M,s-Math.abs(M)*.47,n+(v-1)*1.8+f),l.scale.set(m*(1+o*.026),_*(1+M*.11),b),l.rotation.set(0,M*.37,0),l.updateMatrix(),g.setMatrixAt(v,l.matrix);const A=.82+Math.sin(v*2.3+f-o)*.11;g.setColorAt(v,new Kt(A,A*.985,A))}g.instanceMatrix.needsUpdate=!0,g.computeBoundingSphere(),h.add(g)}return i.add(h),h});return h=>{const f=h*a,g=Math.round((h-f)/r);for(let v=0;v<d.length;v++)d[v].position.x=(g+v-1)*r+f}}function d_(i){const t=new af,{sky:e,paintSky:n}=h_();t.background=e,t.fog=new Zo(c_,16,58);const s=new En(36,1,.1,115),r=new e_({canvas:i,antialias:!0,powerPreference:"high-performance"});r.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),r.outputColorSpace=qe,r.toneMapping=Oo,r.toneMappingExposure=1.04,r.shadowMap.enabled=!0,r.shadowMap.type=ws,r.shadowMap.autoUpdate=!1;const a=new sd("#c9e5f2","#a56852",1.27);t.add(a);const o=new jl("#ffd6a3",2.94);o.castShadow=!0,o.shadow.mapSize.set(1024,1024),Object.assign(o.shadow.camera,{left:-13,right:13,top:8,bottom:-8,near:1,far:36}),o.shadow.camera.updateProjectionMatrix(),o.shadow.normalBias=.032,o.shadow.bias=-18e-5,o.shadow.radius=4,o.shadow.intensity=.87;const c=new jl("#a9d6f0",.53);c.position.set(4,4.5,-4),t.add(o,o.target,c);const l=i_(),u=new Set,d=new Set,h=tt=>(d.add(tt),tt),f=(tt,Ut=.94,bt=.82)=>{const qt=new $e({color:tt,roughness:Ut,metalness:0,vertexColors:!0,...l,normalScale:new At(bt,bt)});return u.add(qt),qt},g=(tt,Ut=.94)=>{const bt=new $e({color:tt,roughness:Ut});return u.add(bt),bt},v=tt=>{const Ut=new ed({color:tt,vertexColors:!0,emissive:tt,emissiveIntensity:.19});return u.add(Ut),Ut},p=wc[0].landscape.map(v),m=Fa(t,p[0],{z:-33,floor:-9.7,stride:33,parallax:.6,variation:11}),_=Fa(t,p[1],{z:-17,floor:-8.1,stride:25,parallax:.31,variation:3}),b=Fa(t,p[2],{z:-12.4,floor:-13.1,stride:19,parallax:.15,variation:0}),M=f("#af563d"),A=f("#a7442f"),w=f("#c2744b"),x=f("#df8954",.98,.66),y=[f("#dc8957",.96,.91),f("#c6a355",.98,.88),f("#b5788c",.97,.91)],D=[f("#b16248"),f("#a07a43"),f("#8f586f")],P=g("#587456"),L=g("#78916a"),I=g("#426455"),Y=g("#e9b769"),N=g("#eac4a0"),V=g("#77493a"),Q=g("#cf7755",.99);Q.side=wn;const H=f_(),at=new Jo({map:H,transparent:!0,depthWrite:!1});u.add(at);const j=h(new ss(1,1)),lt=[M,A,w],st=[0,1,2].map(tt=>h($i({width:2.48+tt*.04,height:.66-tt*.04,depth:2.29-tt*.06,radius:.302-tt*.022,segments:4,softness:.124,seed:19+tt*5,flatTop:!0}))),xt=[0,1,2].map(tt=>h($i({width:1.91+tt*.09,height:.69-tt*.055,depth:1.63,radius:.295,segments:3,softness:.126,seed:27+tt*7}))),zt=[st,...[1,2,3,4].map(tt=>[0,1,2].map(Ut=>h(r_(tt,Ut))))],G=[];let ht=-1;for(const tt of xt){const Ut=tt.attributes.position,bt=tt.attributes.color,qt=tt.boundingBox.max.y;for(let Dt=0;Dt<Ut.count;Dt++){const ne=(Ut.getY(Dt)-qt+.14)/.18,ge=1-.41*Math.exp(-ne*ne);bt.setXYZ(Dt,bt.getX(Dt)*ge,bt.getY(Dt)*ge,bt.getZ(Dt)*ge)}}const X=(tt,Ut,bt,qt,Dt,ne,ge=!0)=>{const Ie=new ze(Ut,bt);return Ie.position.set(qt,Dt,ne),Ie.castShadow=Ie.receiveShadow=ge,tt.add(Ie),Ie};function T(tt){const Ut=Ye.euclideanModulo(tt,3),bt=new Re,qt=X(bt,xt[Ut],D[Ut],-.035,-.66,-.052);qt.rotation.set(.04,-.04+Ut*.05,-.07+Ut*.055);const Dt=X(bt,zt[Math.max(0,ht)][Ut],y[Ut],0,0,0);return qt.visible=ht<=0,G.push({top:Dt,root:qt,variant:Ut}),bt}const R=h($i({width:10.65,height:.49,depth:3.8,radius:.235,segments:6,softness:.081,seed:25,flatTop:!0}));X(t,R,x,-4.05,0,-.23);const k=[[1.81,1.35,2.88,35],[2.09,1.48,3.09,43],[2.39,1.57,2.93,53],[2.27,1.51,3.03,61],[2.18,1.44,3.18,67]].map(([tt,Ut,bt,qt])=>h($i({width:tt,height:Ut,depth:bt,radius:.36,segments:4,softness:.18,seed:qt}))),J=[[],[],[]],W=new Te;for(let tt=0;tt<4;tt++){let Ut=1.24+tt*.17;for(let bt=0;bt<6;bt++){const qt=(tt*3+bt)%k.length,Dt=k[qt],ne=Dt.boundingBox,ge=ne.max.x-ne.min.x;W.position.set(Ut-ge*.5,-.92-tt*1.23+Math.sin(bt*1.66+tt)*.08,-.29+tt*.09),W.rotation.z=Math.cos(bt*2.5+tt)*.048,W.scale.z=1+Math.sin(bt)*.07,W.updateMatrix(),J[(tt+bt*2)%3].push(Dt.clone().applyMatrix4(W.matrix)),Ut-=ge*.91}}for(let tt=0;tt<J.length;tt++){const Ut=ea(J[tt]);Ut&&X(t,h(Ut),lt[tt],0,0,0);for(const bt of J[tt])bt.dispose()}const et=h(new Kr(1,2)),ct=h(new gn(1,10,7)),B=h(new Ys(.07,.12,1,8)),q=(tt,Ut,bt,qt,Dt,ne,ge,Ie,oe,He=!0)=>{const De=X(tt,ct,Ut,bt,qt,Dt,He);return De.scale.set(ne,ge,Ie),De.rotation.z=oe,De},nt=(tt,Ut,bt,qt,Dt,ne,ge,Ie)=>{const oe=X(tt,et,Ut,bt,qt,Dt);oe.scale.set(ne,ge,Ie),oe.rotation.set(.18,bt*.7,Dt*.2)},_t=(tt,Ut,bt,qt,Dt,ne)=>{const ge=X(tt,j,at,Ut,bt,qt,!1);ge.rotation.x=-Math.PI*.5,ge.scale.set(Dt,ne,1)},vt=at.clone();u.add(vt);const mt=new ze(j,vt);mt.rotation.x=-Math.PI*.5,mt.renderOrder=1,t.add(mt);function wt(tt,Ut,bt,qt){const Dt=Math.abs(tt-bt),ne=Math.max(0,Ut-qt),ge=(1-Ye.smoothstep(Dt,.27,.77))*(1-Ye.smoothstep(ne,.05,.8));mt.visible=ge>.015,mt.visible&&(mt.position.set(tt,qt+.015,.04),mt.scale.set(1.01+ne*.31,.69+ne*.22,1),vt.opacity=ge)}const Gt=new Re;Gt.position.set(-5.9,0,-.85),t.add(Gt),_t(t,-5.9,.009,-.74,2.75,1.6);for(let tt=0;tt<11;tt++){const Ut=tt*2.39,bt=.37+Math.sin(tt*1.76)*.13,qt=.4+tt%5*.155,Dt=.13+tt%3*.027,ne=q(Gt,[P,I,L][tt%3],Math.cos(Ut)*bt,qt*.67,Math.sin(Ut)*bt,Dt,qt,.105,-Math.cos(Ut)*(.37+bt));ne.rotation.x=Math.sin(Ut)*.46}const Wt=X(t,B,V,-6.62,.58,-.97);Wt.scale.set(.37,1.13,.37),Wt.rotation.z=.12;for(let tt=0;tt<5;tt++){const Ut=q(t,Y,-6.69+Math.sin(tt*2.45)*.13,1.16+tt*.066,-.97,.15-tt*.013,.058,.074,Math.cos(tt)*.32);Ut.rotation.y=tt*1.7}for(let tt=0;tt<13;tt++){const Ut=-8.8+tt*.71,bt=.075+tt%4*.025,qt=tt%2?.84+.08*Math.sin(tt):-1.47;nt(t,tt%3?N:V,Ut,.034+bt*.15,qt,bt,bt*.56,bt*.72)}const Qt=X(t,B,V,-2.58,.7,-1.17);Qt.scale.set(.5,1.4,.49),Qt.rotation.z=-.067,q(t,Y,-2.535,1.45,-1.17,.083,.089,.086,0);const O=h(new ss(.68,.32,8,3));O.translate(.34,0,0);const ce=X(t,O,Q,-2.54,1.19,-1.15),Yt=ce.geometry.attributes.position,Bt=ce.geometry.attributes.normal,pt=new Float32Array(Yt.count);for(let tt=0;tt<Yt.count;tt++){const Ut=Yt.getX(tt)/.68,bt=Yt.getY(tt)/.16;Yt.setX(tt,Yt.getX(tt)-.13*(1-Math.abs(bt))*Ut**5),Yt.setY(tt,Yt.getY(tt)*(1-Ut*.21)-.041*Ut),pt[tt]=Ut}const Se=g("#e3e0c4"),Zt=[];for(let tt=0;tt<5;tt++){const Ut=new Re,bt=3+tt%3,qt=new Qe(ct,Se,bt);for(let Dt=0;Dt<bt;Dt++){const ne=.83+Math.sin(Dt*1.6+tt)*.21;W.position.set((Dt-(bt-1)/2)*.65,Math.sin(Dt/bt*Math.PI)*(.18+tt*.035),Math.cos(Dt)*.08),W.scale.set(ne,.31+Dt%3*.1,.41+Dt%2*.08),W.rotation.z=.02*Dt,W.updateMatrix(),qt.setMatrixAt(Dt,W.matrix)}qt.computeBoundingSphere(),Ut.add(qt),Ut.position.set(0,5.8+tt%3*1.13,-15-tt%3*5),Ut.scale.setScalar(.8+tt%3*.32),Zt.push(Ut),t.add(Ut)}const ee=h($i({width:4.5,height:1.68,depth:2.9,radius:.51,softness:.21,seed:57})),C=new Qe(ee,f("#ffffff",.98,.76),15),S=new Qe(et,g("#ffffff"),35),$=new Qe(ct,g("#ffffff"),45),Mt=["#b97b61","#945541","#8d523f"].map(tt=>new Kt(tt)),gt=["#c8976f","#ecc494","#865a48"].map(tt=>new Kt(tt)),Rt=["#657650","#859164","#a3a374"].map(tt=>new Kt(tt)),St=new Te;let ut=Number.NaN;for(const tt of[C,S,$])tt.frustumCulled=!1,tt.instanceMatrix.setUsage(Qi),t.add(tt);function ft(tt){const Ut=Math.round(tt/8.5);if(Ut!==ut){ut=Ut;for(let bt=0;bt<5;bt++){const qt=Ut+bt-2,Dt=Ye.euclideanModulo(qt,5),ne=qt*8.5+3.45,ge=-2.84+Math.sin(qt*1.72)*.41,Ie=-6.85+Math.sin(qt*.81)*.55;for(let oe=0;oe<3;oe++)St.position.set(ne+oe*.51,ge-.84-oe*.74,Ie-oe*.25),St.rotation.set(0,.12+.075*Math.sin(qt+oe),oe*.035),St.scale.set(1-oe*.12,1+oe*.22,1-oe*.12),St.updateMatrix(),C.setMatrixAt(Dt*3+oe,St.matrix),C.setColorAt(Dt*3+oe,Mt[oe]);for(let oe=0;oe<7;oe++){const He=.065+.09*(.5+.5*Math.sin(oe*3.3+qt));St.position.set(ne-1.2+oe*.36,ge+He*.29,Ie+.65+Math.cos(oe*2.31)*.22),St.scale.set(He,He*.55,He*.82),St.rotation.set(.09,oe*1.12,oe*.21),St.updateMatrix(),S.setMatrixAt(Dt*7+oe,St.matrix),S.setColorAt(Dt*7+oe,gt[oe%gt.length])}for(let oe=0;oe<9;oe++){const He=Math.floor(oe/3),De=oe%3-1,Qn=.16+.07*(1-Math.abs(De))+.07*Math.sin(qt+oe);St.position.set(ne-1.25+He*.86+De*.11,ge+Qn*.6,Ie-.05-He*.22),St.rotation.set(De*.14,He*.5,-De*.47),St.scale.set(.07+.022*Math.abs(De),Qn,.073),St.updateMatrix(),$.setMatrixAt(Dt*9+oe,St.matrix),$.setColorAt(Dt*9+oe,Rt[oe%Rt.length])}}for(const bt of[C,S,$])bt.instanceMatrix.needsUpdate=!0,bt.instanceColor.needsUpdate=!0}}const Pt=g("#6f9b91"),U=g("#a7ba9b"),dt=new Qe(h(new gn(1,20,8)),Pt,9),ot=new Qe(ct,U,16);dt.frustumCulled=ot.frustumCulled=!1,dt.instanceMatrix.setUsage(Qi),ot.instanceMatrix.setUsage(Qi),t.add(dt,ot);const Ct=l_(t),yt=new Te;let Lt=Number.NaN;function Jt(tt,Ut){const bt=Math.floor(tt/4.6);if(bt!==Lt){Lt=bt;for(let qt=0;qt<dt.count;qt++){const Dt=(bt+qt-4)*4.6,ne=Dt*.13;yt.position.set(Dt,-6.5,-3.7+Math.sin(ne)*1.45),yt.scale.set(3.4,.12,1.52+Math.cos(ne)*.21),yt.rotation.set(0,-Math.cos(ne)*.18,0),yt.updateMatrix(),dt.setMatrixAt(qt,yt.matrix)}dt.instanceMatrix.needsUpdate=!0}for(let qt=0;qt<ot.count;qt++){const Dt=tt+Ye.euclideanModulo(qt*2.7+Ut*.41-tt,43.2)-21.6,ne=Dt*.13;yt.position.set(Dt,-6.375,-3.7+Math.sin(ne)*1.45+Math.sin(qt*3.1)*.64),yt.scale.set(.18+qt%4*.14,.012,.027),yt.rotation.set(0,-Math.cos(ne)*.18,0),yt.updateMatrix(),ot.setMatrixAt(qt,yt.matrix)}ot.instanceMatrix.needsUpdate=!0}let re=0,Et=!0,Xt=!1,se=Number.NaN,kt=0,xe=0,Ce=null,on=9,fi=7;const ln=new Kt,Ai=[M,A,w,x];function Zn(tt){if(tt===Ce)return;Ce=tt;const Ut=tt===null?-1:Math.max(0,Math.min(4,Math.floor((tt-1)/5))),bt=wc[Math.max(0,Ut)],qt=tt===null?0:(tt-1)%5/4;if(ht!==Ut){ht=Ut;for(const{top:Dt,root:ne,variant:ge}of G)Dt.geometry=zt[Math.max(0,ht)][ge],ne.visible=ht<=0}n(tt===null?void 0:bt,tt??0,ht),ln.set(bt.accent),t.fog.color.set(bt.fog).lerp(ln,qt*.075);for(let Dt=0;Dt<Ai.length;Dt++)Ai[Dt].color.set(bt.bank[Dt]).lerp(ln,qt*(Dt===3?.12:.055));for(let Dt=0;Dt<y.length;Dt++)y[Dt].color.set(bt.stone[Dt]).lerp(ln,qt*.15),D[Dt].color.set(bt.seam[Dt]),p[Dt].color.set(bt.landscape[Dt]).lerp(ln,qt*.07),p[Dt].emissive.copy(p[Dt].color),Mt[Dt].set(ht<=0?["#b97b61","#945541","#8d523f"][Dt]:bt.bank[Dt]).lerp(ln,qt*.05),Rt[Dt].set(ht<=0?["#657650","#859164","#a3a374"][Dt]:bt.motif[0]).lerp(ln,Dt*.075);o.color.set(bt.key),on=tt===null?9:bt.keyHeight+qt*(Ut===0?2.9:1.1),fi=ht===2?10.6:7,a.color.set(ht<=0?"#c9e5f2":bt.fill),a.groundColor.set(ht<=0?"#a56852":bt.bank[2]),a.intensity=ht>=3?1.23:1.27,c.color.set(bt.fill),Se.color.set(bt.cloud);for(const Dt of Zt)Dt.visible=ht!==4;Q.color.set(ht<=0?"#cf7755":bt.motif[1]),Pt.color.set(bt.stream[0]),U.color.set(bt.stream[1]),Ct.setStage(ht,tt??0,bt),Ct.setCheckpoint(!1,!1,0,0),ut=Number.NaN,se=Number.NaN,Et=!0}function Ti(tt,Ut,bt){m(tt),_(tt),b(tt),Jt(tt,Ut),Ct.update(tt,Ut),Xt=bt;const qt=Math.round(tt*4)/4;qt!==se&&(se=qt,o.position.set(qt-fi,on,7.8),o.target.position.set(qt,-1.6,0),Et=!0);const Dt=Ut*.19;for(let ne=0;ne<Zt.length;ne++){const ge=ne*12.3+Math.sin(ne*2.1)*1.9+Dt;Zt[ne].position.x=tt+Ye.euclideanModulo(ge-tt*.55+28,64)-28}ft(tt),Gt.rotation.z=.028*Math.sin(Ut*1.5);for(let ne=0;ne<Yt.count;ne++){const ge=pt[ne],Ie=ge*5.1-Ut*4.3,oe=Math.sin(Ie),He=(oe+ge*5.1*Math.cos(Ie))*.125,De=Math.hypot(He,1);Yt.setZ(ne,oe*.085*ge),Bt.setXYZ(ne,-He/De,0,1/De)}Yt.needsUpdate=!0,Bt.needsUpdate=!0}function vn(){r.shadowMap.needsUpdate=re%2===0&&(Et||Xt||re%4===0),r.render(t,s),re%2===0&&(Et=!1),re++}function Jn(tt,Ut){const bt=Math.min(window.devicePixelRatio||1,2);tt===kt&&Ut===xe&&bt===r.getPixelRatio()||(kt=tt,xe=Ut,r.setPixelRatio(bt),r.setSize(tt,Ut,!1),s.aspect=tt/Math.max(1,Ut),s.updateProjectionMatrix())}function Kn(){Ct.dispose(),t.traverse(tt=>{tt instanceof Qe&&tt.dispose(),tt instanceof ze&&d.add(tt.geometry)});for(const tt of d)tt.dispose();for(const tt of u)tt.dispose();l.normalMap.dispose(),l.roughnessMap.dispose(),H.dispose(),e.dispose(),o.shadow.dispose(),r.dispose(),t.clear()}return{scene:t,renderer:r,camera:s,clayMaps:l,makeStone:T,updateFootContact:wt,update:Ti,render:vn,resize:Jn,dispose:Kn,setStage:Zn,setCheckpoint:Ct.setCheckpoint}}const Vs=[{id:"leo",name:"Leo",skin:"#bd8257",blush:"#c56d60",hair:"#462d1e",hairLight:"#4d3221",shirt:"#f6f4ef",shoes:"#3a2518",style:"fringe",band:"#55777a"},{id:"sbu",name:"Sbu",skin:"#794a37",blush:"#98523f",hair:"#241a19",hairLight:"#382923",shirt:"#edf2ec",shoes:"#30434c",style:"fade",band:"#55777a"},{id:"nala",name:"Nala",skin:"#81503d",blush:"#9c5849",hair:"#261a20",hairLight:"#3d292e",shirt:"#faf1e7",shoes:"#39282d",style:"puffs",band:"#be6572"},{id:"mia",name:"Mia",skin:"#ecad87",blush:"#d9786a",hair:"#8f5232",hairLight:"#a86640",shirt:"#fff3e7",shoes:"#45302d",style:"pony",band:"#537e83"}],Bu=Vs[0].id;function zu(i){return Vs.some(t=>t.id===i)}const us={terracotta:"#bc6347",claySeam:"#8d4734",clayFlap:"#d98252",brass:"#f1be68",darkGold:"#a96a34",teal:"#347574",seaGlass:"#477d86",deepTeal:"#214851",amber:"#e2a555",cream:"#f5db91",plum:"#553946"};function na(i,t){const e=i.attributes.position,n=new Float32Array(e.count*3),s=new Kt(t);for(let a=0;a<e.count;a++){const o=.985+.033*Math.sin(23*e.getX(a)+14*e.getZ(a))*Math.cos(17*e.getY(a)-6*e.getZ(a));n[a*3]=s.r*o,n[a*3+1]=s.g*o,n[a*3+2]=s.b*o}if(i.setAttribute("color",new an(n,3)),!i.index)return i;const r=i.toNonIndexed();return i.dispose(),r}function nn(i,t,e,n=.9,s=0){const r=new gn(1,16,10),a=r.attributes.position;for(let o=0;o<a.count;o++){const c=a.getX(o),l=a.getY(o),u=a.getZ(o),d=1+.026*Math.sin(c*6+u)*Math.cos(l*5-u*3);a.setXYZ(o,Math.sign(c)*Math.abs(c)**n*e[0]*d,Math.sign(l)*Math.abs(l)**n*e[1]*d,Math.sign(u)*Math.abs(u)**n*e[2]*d)}return r.computeVertexNormals(),r.rotateZ(s),r.translate(...t),na(r,i)}function Xe(i,t,e,n=14,s=!1){const r=new zs(t.map(a=>new F(...a)),s);return na(new rs(r,n,e,6,s),i)}function ku(i,t,e,n,s,r=1){const a=new il(e,n,6,20);return a.scale(1,r,1),a.rotateY(s),a.translate(...t),na(a,i)}function p_(){const{terracotta:i,claySeam:t,clayFlap:e,brass:n,darkGold:s}=us,r=[nn(t,[0,.756,-.223],[.184,.185,.116],.66,-.03),nn(i,[0,.745,-.262],[.178,.166,.102],.67,-.03),nn(e,[-.002,.849,-.308],[.168,.091,.048],.66,-.03),Xe(t,[[-.145,.831,-.337],[-.094,.792,-.351],[.01,.779,-.361],[.105,.794,-.354],[.154,.831,-.335]],.009),nn(s,[0,.773,-.363],[.03,.038,.012],.62),nn(n,[0,.766,-.372],[.024,.021,.011],.56)];for(const a of[-1,1])r.push(Xe(t,[[a*.131,.886,-.203],[a*.153,.969,-.089],[a*.15,.944,.127],[a*.152,.827,.16],[a*.167,.645,.135],[a*.187,.625,-.06],[a*.153,.638,-.256]],.019,18),nn(n,[a*.151,.82,.18],[.027,.02,.009],.6));return r}function m_(){const{amber:i,clayFlap:t,teal:e,cream:n}=us,s=(a,o)=>Array.from({length:12},(c,l)=>{const u=l/12*Math.PI*2;return[Math.sin(u)*o,a+.009*Math.sin(u-.6),Math.cos(u)*o+.01]}),r=[Xe(i,s(.986,.131),.035,26,!0),Xe(e,s(.971,.151),.017,26,!0),Xe(n,s(1.001,.15),.007,26,!0),nn(t,[-.065,.925,.182],[.061,.042,.036],.78,-.27),nn(i,[-.06,.856,.19],[.061,.085,.028],.66,.12),Xe(e,[[-.116,.84,.21],[-.06,.835,.22],[-.006,.845,.21]],.012),Xe(n,[[-.111,.815,.207],[-.058,.809,.215],[-.012,.817,.205]],.006)];for(let a=0;a<4;a++){const o=-.106+a*.028;r.push(Xe(i,[[o,.805,.204],[o+.002,.787,.209],[o-.003,.771,.2]],.007,6))}for(let a=0;a<3;a++){const o=.903-a*.02;for(let c=0;c<3;c++){const l=-.087+c*.024;r.push(Xe(t,[[l-.007,o+.004,.215],[l,o-.006,.22],[l+.007,o+.003,.217]],.003,5))}}return r}function g_(){const{plum:i,brass:t}=us,e=[Xe(i,[[-.061,.017,.326],[-.034,.028,.334],[0,.031,.337],[.034,.028,.334],[.061,.017,.326]],.013)];for(const n of[-1,1])e.push(ku(i,[n*.122,.015,.311],.063,.014,n*.36,.97),Xe(i,[[n*.188,.03,.286],[n*.235,.032,.236],[n*.273,.009,.142],[n*.291,-.024,.065]],.012),nn(t,[n*.186,.034,.299],[.014,.013,.008]));return e}function __(){const{plum:i,teal:t,deepTeal:e,brass:n}=us,r=[Xe(e,[[-.31,-.01,-.028],[-.29,.103,-.116],[-.214,.173,-.213],[-.103,.225,-.229],[0,.233,-.239],[.103,.225,-.229],[.214,.173,-.213],[.29,.103,-.116],[.31,-.01,-.028]],.025,22)];for(const a of[-1,1])r.push(nn(i,[a*.295,-.058,-.039],[.04,.08,.061],.76),nn(t,[a*.324,-.058,-.047],[.037,.072,.056],.68),nn(n,[a*.353,-.058,-.045],[.008,.03,.024],.71));return r}function v_(){const{teal:i,deepTeal:t,brass:e}=us,n=24,s=5,r=Math.PI*2-.94,a=[],o=[],c=[],l=[];for(let d=0;d<=s;d++){const h=d/s;for(let f=0;f<=n;f++){const g=f/n,v=.47+g*r,p=(-Math.cos(v)+1)/2,m=Math.abs(Math.sin(v)),_=.009*Math.sin(v*6),b=Math.sin(h*Math.PI/2),M=[Math.sin(v)*(.129+(.149+_)*b),1.005-h*(.112+.149*p-.128*m)+_*h,Math.cos(v)*(.136+(.126+_)*b)];if(o.push(...M),c.push(g,h),d===s&&a.push(M),d<s&&f<n){const A=d*(n+1)+f,w=A+n+1;l.push(A,w,A+1,A+1,w,w+1)}}}const u=new Oe;return u.setAttribute("position",new me(o,3)),u.setAttribute("uv",new me(c,2)),u.setIndex(l),u.computeVertexNormals(),[na(u,i),Xe(t,a,.013,26),Xe(t,[[-.121,.939,.225],[-.065,.934,.236],[0,.937,.244],[.065,.934,.236],[.121,.939,.225]],.014),nn(e,[0,.937,.254],[.032,.029,.012],.82),Xe(t,[[-.014,.949,.265],[.013,.949,.265],[-.004,.924,.265]],.004,6)]}function x_(){const{darkGold:i,brass:t,teal:e,seaGlass:n,cream:s}=us,r=[Xe(i,[[-.229,.119,.226],[-.278,.132,.12],[-.273,.151,-.081],[-.176,.161,-.204],[0,.164,-.255],[.176,.161,-.204],[.273,.151,-.081],[.278,.132,.12],[.229,.119,.226]],.017,24),Xe(i,[[-.035,.126,.332],[0,.135,.348],[.035,.126,.332]],.016)];for(const a of[-1,1])r.push(nn(e,[a*.105,.131,.332],[.087,.055,.026],.83),ku(t,[a*.099,.134,.352],.069,.012,a*.22,.72),nn(n,[a*.099,.135,.354],[.059,.041,.019],.88),Xe(s,[[a*.1-.024,.154,.37],[a*.1-.014,.162,.371],[a*.1+.005,.166,.37]],.005,6));return r}const M_={satchel:p_,scarf:m_,glasses:g_,headphones:__,capelet:v_,goggles:x_},S_={leo:{},sbu:{goggles:[0,.002,-.009],headphones:[0,0,.004]},nala:{goggles:[0,.003,-.006],headphones:[0,-.018,-.018],capelet:[0,0,.009]},mia:{goggles:[0,.005,.008],headphones:[0,-.002,-.01],satchel:[0,-.031,0]}};function y_(i){const t=new Re;t.name="Clay Workshop head mount";const e=new Re;e.name="Clay Workshop torso mount";const n=new $e({...i,vertexColors:!0,roughness:.82,side:wn,normalScale:new At(.35,.35)}),s=new Map,r=new Oe,a=new ze(r,n);let o=null,c;function l(u,d){if(u===o&&d===c)return;if(o=u,c=d,!u||u==="speckled"||u==="jade"){a.removeFromParent();return}let h=s.get(u);if(!h){const v=M_[u]();h=ea(v);for(const p of v)p.dispose();s.set(u,h)}a.geometry=h,a.name=`Clay Workshop ${u}`;const f=S_[d][u];a.position.set((f==null?void 0:f[0])??0,(f==null?void 0:f[1])??0,(f==null?void 0:f[2])??0);const g=u==="glasses"||u==="headphones"||u==="goggles"?t:e;a.parent!==g&&g.add(a)}return{head:t,torso:e,setItem:l,dispose(){a.removeFromParent();for(const u of s.values())u.dispose();s.clear(),r.dispose(),n.dispose()}}}const hn={navy:"#182234",sock:"#f4f2ed",sole:"#22150e",collar:"#fffdf6",shirtSeam:"#b9bac1",buttons:"#d6d1c8",gold:"#efb449",goldLight:"#fadc8c"};function b_(i,t=Bu){const e=new Re;e.name="Clay explorer";const n=new Re;e.add(n);const s=new gn(1,14,10),r=s.toNonIndexed();s.dispose();const a=new $e({vertexColors:!0,roughness:.82,...i,normalScale:new At(.35,.35)}),o=new $e({color:"#2c1d1a",roughness:.12}),c=new Jo({color:"#fff8e9"}),l=new Map;function u(X,T,R){const k=X.attributes.position,J=new Float32Array(k.count*3),W=new Kt(T),et=R?new Kt(R):null;for(let ct=0;ct<k.count;ct++){const B=k.getX(ct),q=k.getY(ct),nt=k.getZ(ct),_t=.98+.038*Math.sin(29*B+19*nt)*Math.cos(23*q-13*nt),vt=et?.66*Ye.smoothstep(nt,.135,.226)*Math.exp(-(((Math.abs(B)-.18)/.08)**2+((q+.075)/.067)**2)):0;J[ct*3]=(W.r+(((et==null?void 0:et.r)??W.r)-W.r)*vt)*_t,J[ct*3+1]=(W.g+(((et==null?void 0:et.g)??W.g)-W.g)*vt)*_t,J[ct*3+2]=(W.b+(((et==null?void 0:et.b)??W.b)-W.b)*vt)*_t}return X.setAttribute("color",new an(J,3)),X}function d(X,T,R,k=1,J=0){const W=r.clone(),et=W.attributes.position,ct=W.attributes.uv,B=Math.PI*(R[0]+R[2])/3,q=Math.PI*R[1]/3,nt=.25+Math.sin(T[0]*5.6+T[1]*4.2)*.19,_t=.32+Math.sin(T[2]*7.2-T[1]*5.1)*.21;for(let mt=0;mt<et.count;mt++){const wt=et.getX(mt),Gt=et.getY(mt),Wt=et.getZ(mt),Qt=1+.027*Math.sin(wt*4+Gt*2+1)*Math.cos(Wt*5-Gt*3)+.011*Math.sin(Gt*8+Wt*3+wt*4);et.setXYZ(mt,Math.sign(wt)*Math.pow(Math.abs(wt),k)*R[0]*Qt,Math.sign(Gt)*Math.pow(Math.abs(Gt),k)*R[1]*Qt,Math.sign(Wt)*Math.pow(Math.abs(Wt),k)*R[2]*Qt),ct.setXY(mt,nt+(ct.getX(mt)-.5)*B,_t+(ct.getY(mt)-.5)*q)}const vt=W.attributes.normal;for(let mt=0;mt<vt.count;mt++){const wt=et.getX(mt),Gt=et.getY(mt),Wt=et.getZ(mt),Qt=2/k-1,O=Math.sign(wt)*Math.pow(Math.abs(wt/R[0]),Qt)/R[0],ce=Math.sign(Gt)*Math.pow(Math.abs(Gt/R[1]),Qt)/R[1],Yt=Math.sign(Wt)*Math.pow(Math.abs(Wt/R[2]),Qt)/R[2],Bt=Math.hypot(O,ce,Yt)||1;vt.setXYZ(mt,O/Bt,ce/Bt,Yt/Bt)}return W.rotateZ(J),W.translate(...T),u(W,X)}function h(X,T,R,k=10){const J=new zs(T.map(ct=>new F(...ct))),W=new rs(J,k,R,6,!1),et=W.toNonIndexed();return W.dispose(),u(et,X)}function f(X){const T=ea(X);for(const R of X)R.dispose();return T}function g(X){const T=new Jr;T.moveTo(X*.018,.961),T.quadraticCurveTo(X*.05,1.033,X*.093,1.003),T.quadraticCurveTo(X*.129,.981,X*.135,.951),T.lineTo(X*.094,.875),T.lineTo(X*.018,.961);const R=new $s(T,{depth:.008,bevelSize:.008,bevelThickness:.007,bevelSegments:2,steps:1,curveSegments:5}),k=R.attributes.position;for(let J=0;J<k.count;J++)k.setZ(J,k.getZ(J)+.186-(k.getY(J)-.875)*.32);return R.computeVertexNormals(),u(R,hn.collar)}function v(X,T,R){const k=X.toNonIndexed();return X.dispose(),u(k,T,R)}function p(X,T,R,k=!1){X.computeVertexNormals();const J=X.attributes.normal,W=new F,et=new F,ct=T+1;for(let B=0;B<=R;B++){const q=B*ct,nt=q+T;if(k&&(B===0||B===R)){W.set(0,0,0);for(let _t=q;_t<=nt;_t++)W.add(et.fromBufferAttribute(J,_t));W.normalize();for(let _t=q;_t<=nt;_t++)J.setXYZ(_t,W.x,W.y,W.z)}else W.fromBufferAttribute(J,q).add(et.fromBufferAttribute(J,nt)).normalize(),J.setXYZ(q,W.x,W.y,W.z),J.setXYZ(nt,W.x,W.y,W.z)}}function m(X){const T=new gn(.31,56,44),R=T.attributes.position,k=T.attributes.uv;for(let J=0;J<R.count;J++){const W=R.getX(J),et=R.getY(J)*.882-.017,ct=R.getZ(J),B=Ye.smoothstep(ct,.06,.235),q=Math.exp(-(((et+.091)/.098)**2)),nt=Ye.smoothstep(-et,.145,.292),_t=Math.exp(-(((Math.abs(W)-.123)/.054)**2+((et-.015)/.043)**2)),vt=Math.exp(-(((Math.abs(W)-.126)/.086)**2+((et-.076)/.037)**2)),mt=Math.exp(-(((W-.01)/.042)**2+((et+.023)/.066)**2)),wt=Math.exp(-(((W-.011)/.042)**2+((et+.057)/.032)**2)),Gt=.0019*Math.sin(13*W+8*ct)*Math.cos(15*et-8*ct);R.setXYZ(J,W*(.962+.088*q*B-.18*nt)+Gt*W,et+Gt,ct*.928+.01+B*(.013*q-.018*_t+.008*vt+.012*mt+.034*wt)),k.setXY(J,.24+k.getX(J)*.55,.15+k.getY(J)*.63)}return p(T,56,44,!0),v(T,X.skin,X.blush)}function _(X,T,R,k=0,J=0){const et=new nl(T.map(([mt,wt])=>new At(mt,wt))).getPoints(20);for(const mt of et)mt.x=Math.max(0,mt.x);const ct=new Qr(et,24),B=ct.attributes.position;for(let mt=0;mt<B.count;mt++){const wt=B.getX(mt),Gt=B.getY(mt),Wt=B.getZ(mt),Qt=1+.022*Math.sin(23*wt+13*Gt)*Math.cos(14*Wt-9*Gt);B.setXYZ(mt,wt*Qt,Gt,Wt*R*Qt+k+Math.max(0,Wt)*J)}ct.computeVertexNormals();const q=ct.attributes.normal,nt=new F,_t=new F,vt=et.length*24;for(let mt=0;mt<et.length;mt++)nt.fromBufferAttribute(q,mt).add(_t.fromBufferAttribute(q,vt+mt)).normalize(),q.setXYZ(mt,nt.x,nt.y,nt.z),q.setXYZ(vt+mt,nt.x,nt.y,nt.z);return v(ct,X)}function b(X,T,R,k=1,J=0){const W=new zs(T.map(mt=>new F(...mt))),et=24,ct=12,B=new rs(W,et,1,ct,!1),q=B.attributes.position,nt=new F,_t=new F,vt=new F(-J*.78,-.14,.61).normalize();for(let mt=0;mt<=et;mt++){const wt=mt/et;W.getPointAt(wt,nt);const Gt=wt*(R.length-1),Wt=Math.min(R.length-2,Math.floor(Gt)),Qt=Ye.lerp(R[Wt],R[Wt+1],Gt-Wt);for(let O=0;O<=ct;O++){const ce=mt*(ct+1)+O;_t.fromBufferAttribute(q,ce).sub(nt);const Yt=J?.036*Math.exp(-(((wt-.78)/.127)**2))*Math.max(0,_t.dot(vt))**5:0,Bt=Qt*(1+.025*Math.cos(O*2*Math.PI/ct*3+wt*9))+Yt;q.setXYZ(ce,nt.x+_t.x*Bt,nt.y+_t.y*Bt,nt.z+_t.z*Bt*k)}}return p(B,ct,et),v(B,X)}function M(X,T,R=1){return[-.315*Math.cos(X)*Math.sin(T)*R,-.012+.312*Math.cos(T)*R,-.024+.319*Math.sin(X)*Math.sin(T)*R]}function A(X){const R=X.style==="fade"||X.style==="puffs",k=72,J=26,W=new gn(1,k,J,0,Math.PI*2,0,Math.PI*.75),et=W.attributes.position,ct=W.attributes.uv;for(let q=0;q<et.count;q++){const nt=ct.getX(q)*Math.PI*2,_t=Math.sin(nt),vt=1-ct.getY(q),wt=((R?1.54-_t*.33:1.81-_t*.52)+.03*Math.cos(nt*3+.5)+.027*Math.sin(nt*6))*vt,Gt=Math.sin(wt),Wt=Math.sin(nt*14+wt*6+.8*Math.cos(nt*3)),Qt=.58*Math.cos(nt*17+wt*15)+.42*Math.sin(nt*11-wt*21),O=.012*Math.cos(nt*4+wt*4)*Gt,ce=R?.043*Qt*Gt:-.03*Wt**6*Gt,Yt=Ye.smoothstep(vt,.7,.93),Bt=Ye.smoothstep(vt,.93,1),pt=M(nt,wt,1+(ce+O)*(1-Yt)+Yt*.038-Bt*.031);pt[0]+=.016*Math.sin(nt)*Bt,pt[2]+=.014*Math.max(0,_t)**2*Yt,et.setXYZ(q,...pt)}p(W,k,J);const B=W.attributes.normal;for(let q=0;q<=k;q++)B.setXYZ(q,0,1,0);return v(W,X.hair)}function w(X,T){const J=new gn(1,32,16),W=J.attributes.position,et=J.attributes.uv;for(let ct=0;ct<W.count;ct++){const B=W.getX(ct),q=W.getY(ct),nt=W.getZ(ct),_t=et.getX(ct)*8*Math.PI+q*5.4,vt=1+.115*Math.cos(_t)*Math.sqrt(Math.max(0,1-q*q))+.057*Math.sin(q*5+B*2);W.setXYZ(ct,T*.283+B*.113*vt+T*q*.025,.222+q*.121*vt,-.176+nt*.109*vt)}return p(J,32,16,!0),v(J,X)}function x(X){const{hair:T,hairLight:R,style:k,band:J}=X,W=[A(X)];if(k==="fringe"||k==="pony"){const et=k==="pony"?-1:1;for(let ct=0;ct<6;ct++){const B=.67+ct*.275,q=Math.sin(Math.PI*(ct+.5)/6);W.push(b(ct===2?R:T,[M(B-.48*et,.47,.96),M(B-.3*et,.83,1.006),M(B-.1*et,1.11,1.032),M(B+.16*et,1.24+.125*q,1.025),M(B+.29*et,1.27+.18*q,.992)],[.004,.032,.041,.029,.001],.7))}}if(k==="puffs")for(const et of[-1,1])W.push(d(J,[et*.228,.175,-.151],[.073,.056,.07],.86)),W.push(w(T,et));return k==="pony"&&W.push(b(T,[[-.025,-.052,-.252],[-.063,-.09,-.318],[-.13,-.177,-.367],[-.177,-.264,-.372],[-.225,-.354,-.327]],[.035,.072,.092,.071,.002],.86),d(J,[-.065,-.089,-.326],[.073,.029,.064],.85),b(R,[[-.087,-.113,-.382],[-.15,-.199,-.44],[-.195,-.277,-.414],[-.218,-.327,-.361]],[.003,.016,.012,.001],.5)),W}function y(X){const{skin:T,hair:R,shirt:k,shoes:J,style:W}=X,et=W==="puffs",ct=et||W==="pony",B=W==="fade",q=[_(T,[[.081,.914],[.115,.984],[.1,1.103],[.116,1.133]],.92,.01),_(k,[[.153,.515],[.215,.54],[.222,.619],[.209,.69],[.229,.829],[.246,.898],[.209,.96],[.132,1.002],[.104,.993]],.78),_(hn.navy,ct?[[.158,.424],[.232,.43],[.258,.456],[.243,.541],[.222,.647],[.19,.672]]:[[.099,.409],[.202,.431],[.231,.501],[.222,.564],[.198,.574]],.78),_(hn.collar,[[.103,.954],[.133,.964],[.141,.999],[.108,1.025],[.098,1.013]],.94,.001),g(-1),g(1)];if(et){q.push(b(hn.navy,[[0,.602,.137],[0,.687,.155],[0,.739,.161]],[.14,.143,.074],.24));for(const mt of[-1,1])q.push(b(hn.navy,[[mt*.101,.69,.163],[mt*.124,.806,.166],[mt*.144,.93,.143],[mt*.142,.968,.1]],[.031,.039,.038,.013],.47))}else{q.push(h(hn.shirtSeam,[[0,.909,.193],[0,.83,.184],[.003,B?.797:.658,.17]],.0045,8));for(const[mt,wt]of B?[[.873,.19],[.82,.182]]:[[.871,.19],[.793,.18],[.714,.172]])q.push(d(hn.buttons,[.012,mt,wt],[.013,.013,.007]))}const nt=mt=>f([b(k,[[-mt*.054,.037,-.008],[mt*.011,.005,.003],[mt*.035,-.071,.01],[mt*.053,-.161,.02]],[.034,.085,.087,.079,.073,.077,.07],.96),b(T,[[mt*.042,-.128,.012],[mt*.055,-.203,.03],[mt*.065,-.276,.057],[mt*.06,-.316,.07],[mt*.057,-.365,.067]],[.058,.064,.059,.054,.064,.06,.001],.94,mt)]),_t=f([_(T,[[.062,-.309],[.067,-.273],[.071,-.2],[.074,-.136],[.086,-.051]],.97,.009),...ct?[]:[_(hn.navy,[[.074,-.168],[.094,-.171],[.103,-.151],[.107,-.072],[.112,-.012],[.09,.022]],.95)],_(hn.sock,[[.063,-.369],[.072,-.345],[.072,-.293],[.079,-.281],[.078,-.258],[.069,-.254]],.99,.013),_(B?"#d5d7d1":hn.sole,[[0,-.463],[.102,-.464],[.116,-.45],[.116,-.43],[.108,-.42],[0,-.42]],1.02,.046,.4),_(J,[[0,-.431],[.101,-.431],[.105,-.41],[.102,-.382],[.077,-.354],[.066,-.336],[0,-.332]],1.02,.049,.39)]),vt=[m(X),...x(X),h(W==="fade"||W==="puffs"?"#925248":"#552b25",[[-.071,-.104,.271],[-.049,-.126,.283],[-.008,-.14,.286],[.033,-.137,.284],[.064,-.116,.276]],.0075,14)];for(const mt of[-1,1])vt.push(d(T,[mt*.278,-.059,.012],[.047,.077,.048],.92,mt*.2),h(R,[[mt*.173,.08,.241],[mt*.136,.093,.269],[mt*.097,.083,.274]],.0095,8));return{torso:f(q),arms:[nt(-1),nt(1)],leg:_t,head:f(vt),crownSeat:W==="fade"?.321:.324}}function D(X,T,R,k=!0){const J=new ze(R,a);return J.name=T,J.castShadow=k,X.add(J),J}let P=t,L=y(Vs.find(X=>X.id===t));l.set(t,L);const I=D(n,"School uniform",L.torso),Y=[-1,1].map((X,T)=>{const R=new Re;return R.position.set(X*.22,.922,.007),n.add(R),{pivot:R,mesh:D(R,"Sleeve and clay hand",L.arms[T])}}),N=[-1,1].map(X=>{const T=new Re;return T.position.set(X*.125,.465,X*.046),n.add(T),{pivot:T,mesh:D(T,"School shoe and leg",L.leg)}}),V=new Re;V.position.set(.009,1.314,.019),n.add(V);const Q=D(V,"Sculpted head and hair",L.head),H=y_(i);V.add(H.head),n.add(H.torso);const at=new gn(1,14,10),j=[-1,1].map(X=>{const T=new Re;T.name="Blink pivot",T.position.set(X*.122,.012+X*.004,.265);const R=new ze(at,o);R.scale.set(.04,.048,.025);const k=new ze(at,c);return k.position.set(-.01,.016,.022),k.scale.setScalar(.008),T.add(R,k),V.add(T),T}),lt=new Re;lt.name="Ten-jump crown",lt.position.set(0,L.crownSeat,-.027);const st=Array.from({length:18},(X,T)=>{const R=T*Math.PI/9;return[Math.sin(R)*.184,.021+(T%3===0?.09:0),Math.cos(R)*.155]});st.push(st[0]);const xt=f([d(hn.gold,[0,0,0],[.195,.048,.167],.69),h(hn.gold,st,.042,45),d(hn.goldLight,[0,.111,.154],[.041,.044,.042])]);D(lt,"Moulded amber crown",xt,!1),lt.visible=!1,V.add(lt);let zt=0,G=-1/0;function ht(X,T,R,k,J=0,W=-1){k===0&&(G=-1/0),k>zt&&k%10===0&&(G=X),zt=k;const et=Ye.clamp(R,0,1),ct=Math.floor(et*13)/13,B=Math.sin(X*3.7),q=T==="flight"?Math.sin(Math.PI*ct):0,nt=T==="flight"?Math.max(0,1-et/.14):0,_t=T==="land"?Math.exp(-et*5)*Math.cos(et*9):0;n.scale.set(1+_t*.15+nt*.08,1-_t*.19-nt*.11+.1*q+B*.013,1+_t*.11+nt*.07),n.rotation.set(.012*B,1.04-.1*q,-.11*q-.085*nt),V.rotation.set(-.08*q+.025*B,-.095+.08*q,.065*q-.055*_t),Y[0].pivot.rotation.set(-.13-q*.82+_t*.16,0,-.12-.6*q),Y[1].pivot.rotation.set(-.18-q*1.13+_t*.22,0,.095+.36*q),W>=.2&&(Y[1].pivot.rotation.x=-1.15+Math.sin(W*21)*.21,Y[1].pivot.rotation.z=1.04),N[0].pivot.rotation.set(-.78*q+.07*_t,-.04,-.1*q),N[1].pivot.rotation.set(-.12+.59*q-.1*_t,.12,.15*q),N[0].pivot.position.z=-.046+.09*q,N[1].pivot.position.z=.046-.085*q,N[1].pivot.position.y=.465+.09*q;const vt=(X+.7)%3.8,mt=vt>3.63?1-.93*Math.sin((vt-3.63)/.17*Math.PI):1;for(const Wt of j)Wt.scale.y=mt;const wt=X-G,Gt=J>=15;if(lt.visible=Gt||wt<1.65,lt.visible){const Wt=Gt?1:Math.min(1,wt*7),Qt=J>=75?1.16:J>=50?1.1:J>=30?1.05:1;lt.scale.setScalar(Qt*Math.max(.03,Wt+.19*Math.sin(Math.PI*Wt))),lt.rotation.z=Gt?B*.02:Math.sin(wt*9)*.15*Math.exp(-wt*2),lt.position.y=L.crownSeat+(Gt?0:.12*Math.exp(-wt*2.5)*Math.sin(wt*8))}}return ht(0,"idle",0,0),{group:e,pose:ht,equip(X){H.setItem(X,P)},setCharacter(X){if(X===P)return;let T=l.get(X);T||(T=y(Vs.find(R=>R.id===X)),l.set(X,T)),P=X,L=T,I.geometry=T.torso,Q.geometry=T.head,Y.forEach(({mesh:R},k)=>{R.geometry=T.arms[k]}),N.forEach(({mesh:R})=>{R.geometry=T.leg}),lt.position.y=T.crownSeat},dispose(){e.removeFromParent(),H.dispose();for(const X of l.values())for(const T of[X.torso,X.head,X.leg,...X.arms])T.dispose();r.dispose(),at.dispose(),xt.dispose(),a.dispose(),o.dispose(),c.dispose()}}}const Oa=64,E_=["#bc7650","#d88450","#e3a465","#c65c47","#f3be72","#a96649"],w_=["#ffd381","#f6a04e","#f5bf51","#e98d70","#e5c49a"],al=.38,Tc=Math.atan(Math.PI/al)/Math.PI,A_=1.56/(Math.exp(-al*Tc)*Math.sin(Math.PI*Tc));function Rc(i){const t=Ye.clamp(i,0,1);return A_*Math.exp(-al*t)*Math.sin(Math.PI*t)}function T_(i){return i<0||i>=.46?1:1-.14*Math.min(1,i*48)*Math.exp(-i*10)*Math.cos(i*23)}function R_(i){var v;const t=new Kr(1,1),e=t.attributes.position;for(let p=0;p<e.count;p++){const m=e.getX(p),_=e.getY(p),b=e.getZ(p),M=1+.12*Math.sin(m*3+_*2)*Math.cos(b*4);e.setXYZ(p,m*M,_*M*.68,b*M*.84)}const n=new $e({roughness:.86}),s=new Qe(t,n,Oa);s.name="Pooled clay crumbs",s.instanceMatrix.setUsage(Qi),s.frustumCulled=!1;const r=new Te,a=E_.map(p=>new Kt(p)),o=w_.map(p=>new Kt(p)),c=["#f5ad2a","#ffd567","#fff0a5"].map(p=>new Kt(p)),l=Array.from({length:Oa},(p,m)=>{const _=a[m%a.length];return s.setColorAt(m,_),{x:0,y:0,z:0,floor:0,dx:0,dy:0,dz:0,size:0,spin:0,age:0,life:0,color:_}});(v=s.instanceColor)==null||v.setUsage(Qi),s.count=0,i.add(s);let u=0,d=48021;function h(){return d=Math.imul(d,1664525)+1013904223>>>0,d/4294967296}function f(p,m,_,b){const M=b==="reward"||b==="gold",A=b==="hop",w=b==="gold"?c:M?o:a;for(let x=0;x<_;x++){const y=l[u];u=(u+1)%Oa,y.x=p+(h()-.5)*(M?1.02:.42),y.y=m+(M?.38:.05),y.z=.15+(h()-.5)*.65,y.floor=m,y.dx=(h()-.5)*(M?3.45:2.8)-(A?.6:0),y.dy=M?2.5+h()*1.7:.7+h()*(A?1.18:1.8),y.dz=(h()-.46)*1.55,y.size=(M?.052:.039)+h()*(M?.065:.068),y.spin=(h()-.5)*17,y.age=0,y.life=M?.67+h()*.6:.3+h()*.28,y.color=w[Math.floor(h()*w.length)]}}function g(p){let m=0;for(const _ of l){if(_.age>=_.life||(_.age+=p,_.age>=_.life))continue;_.dy-=7.2*p,_.x+=_.dx*p,_.y+=_.dy*p,_.z+=_.dz*p,_.y<_.floor&&(_.y=_.floor,_.dy=Math.max(0,-_.dy*.28),_.dx*=.82,_.dz*=.82);const b=Math.min(1,(_.life-_.age)*6);r.position.set(_.x,_.y+_.size*.68,_.z),r.rotation.set(_.age*_.spin,_.spin*.23,_.age*_.spin*.69),r.scale.setScalar(_.size*b),r.updateMatrix(),s.setMatrixAt(m,r.matrix),s.setColorAt(m,_.color),m++}s.count=m,m>0&&(s.instanceMatrix.needsUpdate=!0,s.instanceColor&&(s.instanceColor.needsUpdate=!0))}return{takeoff(p,m){f(p,m,5,"hop")},golden(p,m){f(p,m,16,"gold")},land(p,m,_){f(p,m,11,"land"),_&&f(p,m,18,"reward")},update:g,reset(){for(const p of l)p.life=0;u=0,d=48021,s.count=0},dispose(){s.removeFromParent(),s.dispose(),t.dispose(),n.dispose()}}}const Ba=[0,2,4,7,9],_i=Math.PI*2;function Xi(i,t,e){const n=i.sampleRate,s=i.createBuffer(1,Math.ceil(n*t),n),r=s.getChannelData(0);for(let a=0;a<r.length;a++){const o=a/n,c=Math.min(1,o*450,(t-o)*140);r[a]=e(o)*c}return s}function C_(i){let t=891345,e=0;function n(){return t=Math.imul(t,1664525)+1013904223>>>0,e=e*.72+(t/2147483648-1)*.28,e}return{hop:Xi(i,.155,s=>{const r=_i*(101*s+344*s*s);return(Math.sin(r)*.46+Math.sin(r*1.61)*.13+n()*.12)*Math.exp(-s*16)}),thud:Xi(i,.165,s=>{const r=_i*(51*s+3.8*(1-Math.exp(-s*23)));return Math.sin(r)*.66*Math.exp(-s*27)+n()*.51*Math.exp(-s*55)}),bloop:Xi(i,.24,s=>{const r=_i*(112*s+3.6*(1-Math.exp(-s*28)))+Math.sin(s*_i*15)*1.24*Math.exp(-s*11);return(Math.sin(r)*.67+Math.sin(r*2)*.16)*Math.exp(-s*16)+n()*.22*Math.exp(-s*56)}),marimba:Xi(i,.5,s=>{const r=s*_i*261.6256;return .62*Math.sin(r)*Math.exp(-s*9)+.16*Math.sin(r*3.98)*Math.exp(-s*26)+.067*Math.sin(r*9.23)*Math.exp(-s*60)+n()*.12*Math.exp(-s*100)}),flow:Xi(i,.31,s=>{const r=_i*329.628*s;return(1-Math.exp(-s*96))*(.23*Math.sin(r)*Math.exp(-s*11)+.09*Math.sin(r*2.01)*Math.exp(-s*17)+.04*Math.sin(r*3.96)*Math.exp(-s*34))}),ceramic:Xi(i,.4,s=>{const r=_i*587.33*s;return .27*Math.sin(r)*Math.exp(-s*8)+.11*Math.sin(r*1.57)*Math.exp(-s*14)+.08*Math.sin(r*2.41)*Math.exp(-s*28)+.035*n()*Math.exp(-s*84)})}}function P_(){let i,t,e,n=!1,s=!1;function r(){if(!s){if(!i){const o=window,c=window.AudioContext??o.webkitAudioContext;if(!c)return;try{i=new c,t=i.createGain(),t.gain.value=n?0:.64;const l=i.createDynamicsCompressor();l.threshold.value=-13,l.ratio.value=5,t.connect(l).connect(i.destination),e=C_(i)}catch{return}}i.state==="suspended"&&i.resume().catch(()=>{})}}function a(o,c=1,l=0){if(!i||!t||!e||n||s)return;const u=i.createBufferSource();u.buffer=e[o],u.playbackRate.value=c,u.connect(t),u.onended=()=>u.disconnect(),u.start(i.currentTime+l)}return{unlock:r,setMuted(o){n=o,i&&t&&t.gain.setTargetAtTime(n?0:.64,i.currentTime,.015)},hop(){a("hop")},land(o){a("thud");const c=Math.max(0,Math.min(14,o-1)),l=Ba[c%Ba.length]+Math.floor(c/Ba.length)*12;a("marimba",2**((l+2)/12),.025),o>0&&o%10===0&&a("marimba",2**((l+9)/12),.103)},wrong(){a("bloop")},flow(o){a("flow",o===2?1.25:1,.045)},golden(){a("ceramic")},flag(){a("marimba",2**(4/12),.03)},complete(o){const c=[7,12,16];for(let l=0;l<Math.min(c.length,o);l++)a("marimba",2**(c[l]/12),.13+l*.115)},dispose(){s=!0,t==null||t.disconnect(),i&&i.state!=="closed"&&i.close().catch(()=>{}),t=void 0,e=void 0,i=void 0}}}const Cc=["#ec814c","#97ba72","#f79f63","#61d0c2","#b590ed"],No=1.2;function L_(i){const t=new Jr;for(let l=0;l<10;l++){const u=Math.PI/2+l*Math.PI/5,d=l%2?.49:1,h=Math.cos(u)*d,f=Math.sin(u)*d;l===0?t.moveTo(h,f):t.lineTo(h,f)}t.closePath();const e=new $s(t,{depth:.31,bevelEnabled:!0,bevelSegments:1,bevelSize:.09,bevelThickness:.09}),n=new $e({roughness:.81,metalness:0}),s=new Qe(e,n,22),r=new Kt,a=new Te;let o=0,c=0;return s.frustumCulled=!1,s.visible=!1,i.add(s),{start(l,u,d){o=l,c=u;for(let h=0;h<s.count;h++)r.set(h%3?"#ffd36f":Cc[d]??Cc[0]),s.setColorAt(h,r);s.instanceColor.needsUpdate=!0},apply(l,u){if(s.visible=u>=0&&u<No,l.rotation.y=0,!s.visible)return;const d=Math.min(1,u/.69);l.position.y+=.61*Math.sin(d*Math.PI),l.rotation.y=2*Math.PI*(d*d*(3-2*d));for(let h=0;h<s.count;h++){const f=h*2.39996,g=1.8+h%7*.38;a.position.set(o+Math.cos(f)*u*(1.05+h%4*.25),c+1.18+g*u-2.25*u*u,.11+Math.sin(f)*u*1.1),a.rotation.set(u*3.2+h,u*4.7,h+u*2.1),a.scale.setScalar((.064+h%4*.023)*Math.min(1,(No-u)*5)),a.updateMatrix(),s.setMatrixAt(h,a.matrix)}s.instanceMatrix.needsUpdate=!0},dispose(){s.removeFromParent(),s.dispose(),e.dispose(),n.dispose()}}}function N_(){const i=new Re;i.name="Personal Best Clay Ghost",i.visible=!1;const t=[];function e(f,g,v,p,m=0,_=m,b=v){const M=f.index?f.toNonIndexed():f.clone(),A=M.clone();f.dispose(),M.scale(...p).rotateZ(m).translate(...v),A.scale(...p).rotateZ(_).translate(...b);const w=new Kt(g),x=M.attributes.position.count,y=new Float32Array(x*3);for(let D=0;D<x;D++){const P=M.attributes.position.getX(D),L=M.attributes.position.getY(D),I=1+Math.sin(P*19+L*21)*.025;y[D*3]=w.r*I,y[D*3+1]=w.g*I,y[D*3+2]=w.b*I}M.setAttribute("color",new me(y,3)),M.morphAttributes.position=[A.attributes.position],M.morphAttributes.normal=[A.attributes.normal],A.dispose(),t.push(M)}const n=()=>new gn(1,12,8),s=()=>new Vr(.075,.19,3,8);e(n(),"#c7f3fc",[0,1.25,.01],[.277,.288,.245]),e(n(),"#80c3d4",[-.028,1.388,-.042],[.269,.166,.206],-.15),e(n(),"#c7f3fc",[.006,1.21,.246],[.047,.035,.036]),e(n(),"#b9e8f2",[0,.739,0],[.21,.259,.15]),e(n(),"#84c9d9",[0,.487,-.014],[.183,.097,.134]);for(const f of[-1,1])e(n(),"#528997",[f*.094,1.279,.234],[.024,.035,.019]),e(s(),"#b4e8f2",[f*.236,.715,.015],[1,1,.92],f*.26,f*.82,[f*.267,.77,.084]),e(new Vr(.06,.21,3,8),"#8cd3e5",[f*.103,.269,f*.044],[1,1,1],f*-.08,f*-.46,[f*.117,.325,f*.097]),e(n(),"#71b6cc",[f*.114,.074,.056],[.091,.063,.14],0,f*-.29,[f*.149,.17,f*.098+.056]);const r=ea(t);for(const f of t)f.dispose();const a=new $e({vertexColors:!0,color:"#ccf6ff",emissive:"#64c5db",emissiveIntensity:.28,roughness:.82,metalness:.02,transparent:!0,opacity:.42,depthWrite:!1}),o=new ze(r,a);o.castShadow=o.receiveShadow=!1,i.add(o);const c=document.createElement("canvas");c.width=144,c.height=80;const l=c.getContext("2d");l&&(l.beginPath(),l.moveTo(36,7),l.arcTo(136,7,136,71,31),l.arcTo(136,71,8,71,31),l.arcTo(8,71,8,7,31),l.arcTo(8,7,136,7,31),l.closePath(),l.fillStyle="#164756",l.fill(),l.lineWidth=4,l.strokeStyle="#a3e6ee",l.stroke(),l.font="bold 43px system-ui, sans-serif",l.textAlign="center",l.textBaseline="middle",l.fillStyle="#e8fcfa",l.fillText("PB",72,40));const u=new qs(c);u.colorSpace=qe;const d=new cu({map:u,depthWrite:!1,toneMapped:!1}),h=new pf(d);return h.position.set(0,1.83,.05),h.scale.set(.63,.35,1),i.add(h),{group:i,pose(f,g,v,p){const m=p?Math.sin(Math.PI*v):0;i.position.set(f,g,-.58),o.rotation.set(0,1.015-.1*m,-.18*m),o.scale.y=1+.08*m,o.morphTargetInfluences[0]=m,h.position.y=1.83+.13*m},dispose(){i.removeFromParent(),r.dispose(),a.dispose(),d.dispose(),u.dispose()}}}function I_(i){const t=new Map,e=new Map,n=new Kt("#ffc47d"),s=new Kt("#ffd36a"),r=document.createElement("canvas");r.width=r.height=128;const a=r.getContext("2d");if(a){a.fillStyle="#f5d9b9",a.fillRect(0,0,128,128);for(let p=0;p<96;p++)a.fillStyle=p%4===0?"#875b4b":"#b28466",a.globalAlpha=p%4===0?.55:.29,a.beginPath(),a.ellipse((p*47.93+5.1)%128,(p*73.29+13.8)%128,.44+p%5*.17,.48+p%7*.13,p,0,Math.PI*2),a.fill()}const o=new qs(r);o.colorSpace=qe,o.wrapS=o.wrapT=Ds;const c=new $e({color:"#ffc846",emissive:"#bd5906",emissiveIntensity:.22,roughness:.42,metalness:.25,vertexColors:!0,normalMap:(i==null?void 0:i.normalMap)??null,roughnessMap:(i==null?void 0:i.roughnessMap)??null,normalScale:new At(.51,.51)});c.name="Golden Glaze Stone";function l(p){const m=p==="speckled",_=new $e({color:m?"#f2d4b8":"#6cbb9a",map:m?o:null,roughness:m?.84:.61,metalness:m?.02:.06,vertexColors:!0,...i,normalScale:new At(.64,.64)});_.name=m?"Speckled Stoneware Glaze":"Jade Celadon Glaze";const b=u(_);return d(b,_),b}function u(p){const m=p.clone();m.name="Kiln Flow",m.emissive.copy(n),m.emissiveIntensity=.065;const _=p.clone();return _.name="Master Kiln Flow",_.emissive.copy(s),_.emissiveIntensity=.12,[p,m,_]}function d(p,m){p[1].color.copy(m.color).lerp(n,.16),p[2].color.copy(m.color).lerp(s,.3)}const h=l("speckled"),f=l("jade");function g(p){if(t.has(p))return;const m=p.children[1];if(!(m instanceof ze)||!(m.material instanceof $e))return;const _=m.material;let b=e.get(_);b||(b=u(_),e.set(_,b)),t.set(p,{mesh:m,original:_,flow:b})}function v(p,m,_,b){const M=t.get(p);if(!M)return;if(_){M.mesh.material=c;return}const A=b==="speckled"?h:b==="jade"?f:M.flow;M.flow===A&&m&&A[m].color.copy(M.original.color).lerp(m===1?n:s,m===1?.16:.3),M.mesh.material=A[m]}return{bind:g,apply:v,shimmer(p){c.emissiveIntensity=.21+Math.sin(p*3.6)*.045},dispose(){for(const{mesh:p,original:m}of t.values())p.material=m;for(const p of e.values())p[1].dispose(),p[2].dispose();t.clear(),e.clear();for(const p of h)p.dispose();for(const p of f)p.dispose();c.dispose(),o.dispose()}}}const Ls=[2,3,4,5,6,7,8,9,10,11,12],D_=[6,7,8,9,12];function Ir(i){return`${i.left}x${i.right}`}function Io(i,t){for(let e=i.length-1;e>0;e--){const n=Math.floor(t()*(e+1));[i[e],i[n]]=[i[n],i[e]]}return i}function U_(i,t=Math.random){const e=i==="mix"?Ls:i==="tricky"?D_:[i];if(e.some(a=>!Ls.includes(a)))throw new RangeError("Select a times table from 2 through 12.");const n=e.flatMap(a=>Ls.map(o=>({left:a,right:o,answer:a*o})));let s=[],r=-1;return{next(a){s.length===0&&(s=Io([...n],t));const o=u=>!(a!=null&&a.has(Ir(u)));let c=s.findIndex(u=>o(u)&&u.answer!==r);c<0&&(c=s.findIndex(o));const l=c>=0?s.splice(c,1)[0]:n.find(u=>o(u)&&u.answer!==r)??n.find(o)??n.find(u=>u.answer!==r)??n[0];return r=l.answer,l}}}function F_(i,t=Math.random){const{left:e,right:n,answer:s}=i,r=new Set;function a(l,u){Ls.includes(l)&&Ls.includes(u)&&l*u!==s&&r.add(l*u)}a(e-1,n),a(e+1,n),a(e,n-1),a(e,n+1),r.size<2&&(a(e-1,n-1),a(e+1,n+1));const o=Io([...r],t),c=[s,o[0],o[1]];return Io(c,t),c}function Pc(i,t=Math.random){const e=U_(i,t),n=new Map,s=new Map;let r=0,a,o;return{next(){let c;for(const d of s.values())d.dueAfter<=r&&(!c||d.dueAfter<c.dueAfter)&&(c=d);if(c)return a=Ir(c.fact),o=a,c.fact;o=void 0;const l=new Set(s.keys());a&&l.add(a);const u=e.next(l);return a=Ir(u),u},record(c,l){const u=Ir(c);if(l){if(r++,o===u){s.delete(u);const m=n.get(u);m&&(m.recovered=!0),o=void 0}return}const d=n.get(u)??{fact:c,misses:0,recovered:!1};d.misses++,d.recovered=!1,n.set(u,d),o=void 0,s.delete(u);const h=t()<.5?3:4,f=new Set(Array.from(s.values(),m=>m.dueAfter)),g=r+h,v=r+(7-h);let p=g;f.has(g)&&(p=f.has(v)?r+4:v),s.set(u,{fact:c,dueAfter:p})},review(){return Array.from(n.values(),c=>({...c})).sort((c,l)=>l.misses-c.misses)}}}const za=60,O_=1e-9;function Lc(i){let t=0,e=0,n=0,s=0,r=0,a=!1;return{advance(o){a||!Number.isFinite(o)||o<=0||(t+=o,i&&t>=za-O_&&(t=za,a=!0))},record(o){a||(o?(e++,s++,r=Math.max(s,r)):(n++,s=0))},snapshot(){const o=e+n;return{elapsed:t,remaining:i?za-t:1/0,correct:e,incorrect:n,accuracy:o===0?0:e/o*100,streak:s,bestStreak:r,factsPerMinute:t===0?0:e/t*60,finished:a}}}}const Ws=12,Dr=[2,3,4,5,6,7,8,9,10,11,12],B_=[{name:"Sunlit Terracotta Canyon",badge:"☀",description:"Anchor Tables"},{name:"Mossy Forest Creek",badge:"♣",description:"Doubling Chain"},{name:"Golden Sunset Mesa",badge:"◆",description:"Pattern Tables"},{name:"Twilight Glaze Lagoon",badge:"☾",description:"Core & Tricky Tables"},{name:"Starlight Summit Kiln",badge:"✦",description:"12×12 Fluency Mastery"}],z_=[["×10","×10",[10],"Ten groups of a number make ten times that number."],["×5","×5",[5],"Multiply by ten, then halve."],["×2","×2",[2],"Double the other factor."],["×10 & ×5 Mix","×10 and ×5",[10,5],"A five-times fact is half the ten-times fact."],["Anchor Canyon Crossing","×2, ×5 and ×10",[2,5,10],"Choose your quickest anchor fact."],["×4","×4",[4],"Double twice to multiply by four."],["×8","×8",[8],"Double the four-times fact."],["×2 & ×4 Doubling","×2 and ×4",[2,4],"A four-times fact is twice the two-times fact."],["×4 & ×8 Doubling","×4 and ×8",[4,8],"Double the four-times fact to get the eight-times fact."],["Doubling Creek Crossing","×2, ×4 and ×8",[2,4,8],"Start by doubling. Repeat as needed for fours and eights."],["×9 (10× − 1×)","×9",[9],"Find ten groups, then subtract one group."],["×11","×11",[11],"Add one group to the ten-times fact."],["Square Numbers","2×2 to 12×12",Dr,"A square number has two equal factors.",!0],["×9 & ×11 Mix","×9 and ×11",[9,11],"Use ten groups. Take away one for nine or add one for eleven."],["Pattern Mesa Crossing","×9, ×10 and ×11",[9,10,11],"Look for a fact close to ten groups."],["×3","×3",[3],"Double, then add one group."],["×6","×6",[6],"Double the three-times fact or add one group to the five-times fact."],["×7","×7",[7],"Put five groups and two groups together."],["×12","×12",[12],"Add the ten-times and two-times facts."],["Tricky Lagoon Crossing","×3, ×6, ×7 and ×12",[3,6,7,12],"Build a tricky fact from an anchor fact you remember."],["6s, 7s & 8s Power Mix","×6, ×7 and ×8",[6,7,8],"Recall first. Split or double if you need a bridge."],["7s, 8s & 9s Gauntlet","×7, ×8 and ×9",[7,8,9],"Switch between splitting, doubling and subtracting from ten groups."],["8s, 9s & 12s Gauntlet","×8, ×9 and ×12",[8,9,12],"Recall a related fact if the product does not come to mind."],["12×12 Speed Run","All tables ×2–×12",Dr,"Aim for accurate recall across all the tables."],["Grand Clay Summit","All tables ×2–×12",Dr,"Choose the quickest reliable way to each product."]],_n=z_.map(([i,t,e,n,s],r)=>{const a=Math.floor(r/5);return{id:r+1,title:i,focus:t,chapter:a,crossing:(r+1)%5===0,goal:(24-a)/10,tables:e,strategy:n,squares:s}});function qr(i,t,e){return i>=1&&i<=_n.length&&(e||i===1||(t[i]??0)>0||(t[i-1]??0)>0)}function Yr(i,t=Math.random){var r;const e=[...i.tables];for(let a=e.length-1;a>0;a--){const o=Math.floor(t()*(a+1));[e[o],e[a]]=[e[a],e[o]]}const n=new Set,s=[];for(let a=0;a<Ws;a++){const o=e[a%e.length],c=(r=s.at(-1))==null?void 0:r.answer,l=(i.squares?[o]:Dr).filter(g=>o*g!==c),u=l.filter(g=>!n.has(`${Math.min(o,g)}x${Math.max(o,g)}`)),d=u.length>0?u:l.length>0?l:[o],h=d[Math.floor(t()*d.length)];n.add(`${Math.min(o,h)}x${Math.max(o,h)}`);const f=a%2===1;s.push({left:f?h:o,right:f?o:h,answer:o*h})}return s}function k_(i,t,e,n,s){const r=i+t,a=r?i/r*100:0,o=i>=Ws,c=a>=90,l=Number.isFinite(e)&&e>0&&e<=n*1e3,u=o?c?(s?t===0:l)?3:2:1:0;let d;return o?c?u===3?d=s?"Spotless accuracy unlocked Star 3 in Calm Mode!":"You met the speed and accuracy goals for Star 3!":s?d="Finish with spotless accuracy for Star 3 in Calm Mode.":!Number.isFinite(e)||e<=0?d=`Aim for ${n.toFixed(1)}s per jump for Star 3.`:d=`${(Math.ceil((e-n*1e3)/100)/10).toFixed(1)}s faster per jump for Star 3!`:d="Make at most one mistake on your next run for Star 2.":d=`${Ws-i} more jumps to finish the stage.`,{stars:u,accuracy:a,averageMs:e,coaching:d}}function G_(i,t,e,n){const s=Math.min(t.left,t.right),r=Math.max(t.left,t.right);if(!Number.isInteger(s)||!Number.isInteger(r)||s<2||r>12||!Number.isFinite(n)||n<0)return;const a=`${s}x${r}`,o=i[a]??(i[a]={attempts:0,correct:0,totalMs:0});o.attempts++,o.correct+=Number(e),o.totalMs+=Math.round(n)}function Gu(i,t){return i===null||t===null?"Not started":i>=90&&t<=2200?"Automatic":i>=85&&t<=3800?"Getting Faster":"Needs Practice"}function Hu(i){return Object.entries(i).filter(([,t])=>t.attempts>0).map(([t,e])=>{const[n,s]=t.split("x").map(Number),r=e.totalMs/e.attempts,a=100*e.correct/e.attempts,o=Gu(a,r),c=Math.max(0,r-2200)/1e3+(100-a)/20;return{fact:{left:n,right:s,answer:n*s},history:e,averageMs:r,accuracy:a,status:o,need:c}}).sort((t,e)=>e.need-t.need||e.averageMs-t.averageMs||t.fact.left-e.fact.left||t.fact.right-e.fact.right)}function ol(i){const t=Hu(i),e=Array.from({length:11},(s,r)=>{const a=r+2;let o=0,c=0,l=0;for(const{fact:h,history:f}of t)(h.left===a||h.right===a)&&(o+=f.attempts,c+=f.correct,l+=f.totalMs);const u=o?100*c/o:null,d=o?l/o:null;return{table:a,attempts:o,status:Gu(u,d),averageMs:d,accuracy:u}}),n=t.filter(({status:s})=>s!=="Automatic").slice(0,5).map(({fact:s,averageMs:r,accuracy:a,status:o})=>({fact:s,averageMs:r,accuracy:a,status:o}));return{tables:e,facts:n}}function Vu(i,t=Math.random){const e=Hu(i);if(!e.length)return Yr(_n[0],t);const n=e.filter(({status:c})=>c!=="Automatic"),s=(n.length?n:e).slice(0,5),r=[],a=new Map;function o(c){const l=a.get(c)??0;a.set(c,l+1);const u=l%2===1;r.push(u?{left:c.right,right:c.left,answer:c.answer}:c)}for(const{fact:c}of s)o(c);for(;r.length<12;){const c=r.at(-1),l=s.filter(({fact:f})=>f.answer!==(c==null?void 0:c.answer)),u=l.length?l:s;let d=t()*u.reduce((f,g)=>f+1+g.need,0);const h=u.find(f=>(d-=1+f.need)<0)??u.at(-1);o(h.fact)}return r}function ka(i){return typeof i=="object"&&i!==null&&!Array.isArray(i)}function H_(i){const t={};if(!ka(i))return t;for(const{id:e}of _n){const n=i[e];if(!ka(n))continue;const{stars:s,duration:r,jumps:a}=n;if(typeof s!="number"||!Number.isInteger(s)||s<1||s>3||typeof r!="number"||!Number.isSafeInteger(r)||r<=0||!Array.isArray(a)||a.length!==Ws)continue;let o=0;const c=[];for(const l of a){if(!ka(l))break;const{launch:u,land:d,lane:h}=l;if(typeof u!="number"||!Number.isSafeInteger(u)||u<o||typeof d!="number"||!Number.isSafeInteger(d)||d<=u||d>r||typeof h!="number"||!Number.isInteger(h)||h<0||h>2)break;c.push({launch:u,land:d,lane:h}),o=d}c.length===Ws&&o===r&&(t[e]={stars:s,duration:r,jumps:c})}return t}function V_(i,t,e){const n=i[t];return n&&(e.stars<n.stars||e.stars===n.stars&&e.duration>=n.duration)?!1:(i[t]=e,!0)}function W_(i){const t={stone:0,progress:0,finished:!1};return function(n,s){const r=i[n];if(t.stone=0,t.progress=0,t.finished=!r||s>=r.duration,!r)return t;for(const a of r.jumps){if(s<a.land)return t.progress=Math.max(0,(s-a.launch)/(a.land-a.launch)),t;t.stone++}return t}}const yi=[{id:"satchel",name:"Explorer Satchel",kind:"wearable",goal:"Earn 5 Journey stars"},{id:"scarf",name:"Striped Clay Scarf",kind:"wearable",goal:"Earn 12 Journey stars"},{id:"glasses",name:"Round Scholar Glasses",kind:"wearable",goal:"Turn any 3 tables Automatic in Brain Map"},{id:"headphones",name:"Studio Clay Headphones",kind:"wearable",goal:"Earn 25 Journey stars"},{id:"capelet",name:"7-Table Explorer Capelet",kind:"wearable",goal:"Turn ×7 Automatic in Brain Map"},{id:"goggles",name:"8-Table Star Goggles",kind:"wearable",goal:"Turn ×8 Automatic in Brain Map"},{id:"speckled",name:"Speckled Stoneware Glaze",kind:"glaze",goal:"Earn 35 Journey stars"},{id:"jade",name:"Jade Celadon Glaze",kind:"glaze",goal:"Turn ×12 Automatic in Brain Map"}];function Wu(i){const t=i&&typeof i=="object"?i:{},e=Array.isArray(t.unlocked)?t.unlocked:[],n=yi.filter(r=>e.includes(r.id)).map(r=>r.id);function s(r){var a;return((a=yi.find(o=>o.kind===r&&o.id===t[r]&&n.includes(o.id)))==null?void 0:a.id)??null}return{unlocked:n,wearable:s("wearable"),glaze:s("glaze")}}function X_(i,t,e){const n=ol(e).tables.filter(a=>a.status==="Automatic").map(a=>a.table),s={satchel:t>=5,scarf:t>=12,glasses:n.length>=3,headphones:t>=25,capelet:n.includes(7),goggles:n.includes(8),speckled:t>=35,jade:n.includes(12)},r=yi.filter(a=>s[a.id]&&!i.unlocked.includes(a.id)).map(a=>a.id);return i.unlocked.push(...r),r}function q_(i,t){const e=yi.find(n=>n.id===t);return!e||!i.unlocked.includes(t)?!1:(i[e.kind]=i[e.kind]===t?null:t,!0)}const Nc="clay-leap-journey-v1",Ic=6,hi=["#bf684b","#287b74","#a17aab","#cf9b38","#3b73a6","#72843e"],Ji=i=>typeof i=="object"&&i!==null&&!Array.isArray(i);function Xu(i){return i.replace(/[\u0000-\u001f\u007f-\u009f\u202a-\u202e\u2066-\u2069]/g,"").trim().replace(/\s+/gu," ").slice(0,18).trim()}function Do(i,t){var n,s;const e=Xu(i);if(!e)throw new Error("Enter a short learner name.");return{id:((s=(n=globalThis.crypto)==null?void 0:n.randomUUID)==null?void 0:s.call(n))??`${Date.now()}-${Math.random().toString(36).slice(2)}`,name:e,color:hi.includes(t)?t:hi[0],calm:!1,character:Bu,stars:{},diagnostics:{},workshop:Wu(void 0),ghosts:{},ghostOn:!0}}function qu(i,t=!1){if(!Ji(i)||typeof i.name!="string"||!Xu(i.name))return null;const e=Do(i.name,typeof i.color=="string"?i.color:hi[0]);if(!t&&typeof i.id=="string"&&/^[a-zA-Z0-9-]{1,72}$/.test(i.id)&&(e.id=i.id),e.calm=i.calm===!0,zu(i.character)&&(e.character=i.character),e.workshop=Wu(i.workshop),e.ghosts=H_(i.ghosts),e.ghostOn=i.ghostOn!==!1,Ji(i.stars))for(let n=1;n<=25;n++){const s=i.stars[n];typeof s=="number"&&Number.isInteger(s)&&s>=1&&s<=3&&(e.stars[n]=s)}if(Ji(i.diagnostics))for(let n=2;n<=12;n++)for(let s=n;s<=12;s++){const r=`${n}x${s}`,a=i.diagnostics[r];if(!Ji(a))continue;const{attempts:o,correct:c,totalMs:l}=a;typeof o=="number"&&Number.isSafeInteger(o)&&o>0&&typeof c=="number"&&Number.isSafeInteger(c)&&c>=0&&c<=o&&typeof l=="number"&&Number.isSafeInteger(l)&&l>=0&&(e.diagnostics[r]={attempts:o,correct:c,totalMs:l})}return e}function Yu(i){let t=2166136261;for(const e of i)t=Math.imul(t^e,16777619);return(t>>>0).toString(36).padStart(7,"0")}function Y_(i){const t=Array.from({length:25},(o,c)=>i.stars[c+1]??0).join("").replace(/0+$/,""),e=Object.entries(i.diagnostics).map(([o,c])=>{const[l,u]=o.split("x").map(Number);return[l*13+u,c.attempts,c.correct,c.totalMs]}),n=[1,i.name,hi.indexOf(i.color),i.calm?1:0,t,e,i.character];(i.workshop.unlocked.length||Object.keys(i.ghosts).length||!i.ghostOn)&&n.push({workshop:i.workshop,ghosts:i.ghosts,ghostOn:i.ghostOn});const s=new TextEncoder().encode(JSON.stringify(n));let r="";for(const o of s)r+=String.fromCharCode(o);const a=btoa(r).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,"");return`CLAY-${Yu(s)}.${a}`}function $_(i){if(i.length>48e3)throw new Error("This Save Code is too long.");const t=/^CLAY-([0-9a-z]{7})\.([A-Za-z0-9_-]+)$/.exec(i.trim());if(!t)throw new Error("Paste a complete CLAY Save Code.");try{const e=Uint8Array.from(atob(t[2].replace(/-/g,"+").replace(/_/g,"/")),g=>g.charCodeAt(0));if(Yu(e)!==t[1])throw new Error("checksum");const n=JSON.parse(new TextDecoder("utf-8",{fatal:!0}).decode(e));if(!Array.isArray(n)||n[0]!==1)throw new Error("version");const[,s,r,a,o,c,l,u]=n;if(!Number.isInteger(r)||!hi[r]||typeof o!="string"||!/^[0-3]{0,25}$/.test(o)||!Array.isArray(c)||c.length>66)throw new Error("format");const d=Object.fromEntries(Array.from(o,(g,v)=>[v+1,Number(g)])),h={};for(const g of c){if(!Array.isArray(g)||g.length!==4||!Number.isInteger(g[0]))throw new Error("fact");const[v,p,m,_]=g;h[`${Math.floor(v/13)}x${v%13}`]={attempts:p,correct:m,totalMs:_}}const f=qu({...Ji(u)?u:{},name:s,color:hi[r],calm:a===1,character:l,stars:d,diagnostics:h},!0);if(f)return f}catch{}throw new Error("This Save Code could not be verified. Copy it again and retry.")}function Z_(i){if(!i)try{i=globalThis.localStorage}catch{}let t=[],e="",n=!1;try{const o=JSON.parse((i==null?void 0:i.getItem(Nc))??"null");if(Ji(o)&&Array.isArray(o.profiles)){const c=new Set;t=o.profiles.slice(0,Ic).flatMap(l=>{const u=qu(l);return!u||c.has(u.id)?[]:(c.add(u.id),[u])}),e=typeof o.activeId=="string"?o.activeId:"",n=o.teacher===!0}}catch{}t.length||t.push(Do("Player 1",hi[0])),t.some(o=>o.id===e)||(e=t[0].id);function s(){try{i==null||i.setItem(Nc,JSON.stringify({profiles:t,activeId:e,teacher:n}))}catch{}}function r(){return t.find(o=>o.id===e)}function a(o){if(t.length>=Ic)throw new Error("All six learner slots are in use.");return t.push(o),e=o.id,s(),o}return{list:()=>[...t],active:r,save:s,select(o){if(!t.some(c=>c.id===o))throw new Error("That learner is unavailable.");e=o,s()},add(o,c){return a(Do(o,c))},exportCode(){return Y_(r())},importCode(o){return a($_(o))},teacherUnlocked:()=>n,setTeacherUnlocked(o){n=o,s()}}}function J_(){let i=0;return{tier(){return i>=6?2:i>=3?1:0},upcomingGolden(){return i>0&&(i+1)%5===0},accept(t,e,n){return i=t&&(n||e<=2e3)?i+1:0,i>0&&i%5===0},reset(){i=0}}}const K_=["Rhythm Warm-Up","Brain Map Rescue","Journey Push"],Dc=1.5;function Q_(i){return _n.find(t=>!i[t.id]&&qr(t.id,i,!1))??_n.find(t=>(i[t.id]??0)<3&&qr(t.id,i,!1))??_n[_n.length-1]}function j_(i,t,e,n=Math.random){const s=Yr(_n[t.chapter*5],n);if(i===2)return Yr(t,n);if(i===1)return(ol(e).facts.length?Vu(e,n):s).slice(0,10);const r=Object.entries(e).filter(([,c])=>c.attempts>=2&&c.correct/c.attempts>=.9).sort(([,c],[,l])=>l.attempts-c.attempts||c.totalMs/c.attempts-l.totalMs/l.attempts).map(([c],l)=>{const[u,d]=c.split("x").map(Number);return{left:l%2?d:u,right:l%2?u:d,answer:u*d}}),a=new Set;return[...r,...s].filter(c=>a.has(c.answer)?!1:(a.add(c.answer),!0)).slice(0,8)}function tv(i,t,e){const n=`${Math.min(t.left,t.right)}x${Math.max(t.left,t.right)}`,s=i.get(n);s?(s.totalMs+=e,s.count++):i.set(n,{totalMs:e,count:1})}function ev(i,t){let e=0,n=0;for(const[s,r]of i){const a=t.get(s);a&&(e+=r.totalMs/r.count-a.totalMs/a.count,n++)}return n>0?Math.round(e/n):null}function nv(i){const t=new F;let e=-3.3,n=0;return{update(s,r,a,o,c=!1,l=s,u=0,d=!1){const h=i.aspect<.85,f=Math.max(h?1.65:2.3,(l-s)*.46),g=d?h?0:-2.35:o?h?-1.8:-3.35:s+f,v=d?h?-1.45:.75:o?h?-5.1:.15:r*.63+.59+u*.32,p=c?1:1-Math.exp(-Math.min(a,.055)*(o?4.8:10));e+=(g-e)*p,n+=(v-n)*p;const m=d?h?8.6:7.4:h?Math.max(16.8,10.3/i.aspect):Math.max(o?13.2:14.5,17/i.aspect),_=h?58:36;return i.fov!==_&&(i.fov=_,i.updateProjectionMatrix()),i.position.set(e+(d?4.3:.53),n+m*(d?.13:.215),m),i.lookAt(e,n,0),i.updateMatrixWorld(),e},project(s,r,a,o,c,l){t.set(s,r,a).project(i),l.x=(t.x+1)*o/2,l.y=(1-t.y)*c/2}}}const Er=1/120,$u=.1;function iv(i){let t=0;return{step(e){for(t+=Math.min(Math.max(0,e),$u);t+1e-9>=Er;)i(Er),t-=Er;return Math.max(0,t/Er)},reset(){t=0}}}function sv(i,t){const e=iv(i);let n=performance.now(),s=0,r=requestAnimationFrame(a);function a(o){const c=Math.max(0,(o-n)/1e3);n=o,s+=Math.min(c,$u),t(e.step(c),c,s),r=requestAnimationFrame(a)}return{reset(){e.reset(),n=performance.now()},dispose(){cancelAnimationFrame(r)}}}function rv(){let i="";return{get value(){return i},clear(){i=""},erase(){i=i.slice(0,-1)},push(t,e){i+=t;const n=String(e);return i===n?"correct":n.startsWith(i)?"pending":"wrong"}}}function av(i){function t(e){if(!(e.repeat||e.altKey||e.ctrlKey||e.metaKey)){if(e.key==="Escape"){i.pause();return}i.active()&&(i.mode()==="stones"&&/^[1-3]$/.test(e.key)?(e.preventDefault(),i.stone(Number(e.key)-1)):i.mode()==="type"&&/^\d$/.test(e.key)?(e.preventDefault(),i.digit(e.key)):i.mode()==="type"&&e.key==="Backspace"&&(e.preventDefault(),i.erase()))}}return window.addEventListener("keydown",t),()=>window.removeEventListener("keydown",t)}const wr=[{name:"Automatic",style:"automatic",mark:"◆"},{name:"Getting Faster",style:"getting-faster",mark:"▲"},{name:"Needs Practice",style:"needs-practice",mark:"●"},{name:"Not Played",style:"not-played",mark:"○"}];function ov(i,t){i.innerHTML=`<header class="journey-heading">
    <div><h2 id="modal-title">My Brain Map</h2><p>See how fast and accurately you answered the facts you’ve played.</p></div>
    <button class="journey-close" type="button" data-action="title" aria-label="Close My Brain Map">×</button>
  </header>
  <div class="brain-tables" aria-label="Table readiness"></div>
  <div class="brain-legend" aria-label="Readiness key">${wr.map(s=>`<span class="${s.style}">${s.mark} ${s.name}</span>`).join("")}</div>
  <section class="brain-facts"><h3>Facts to Speed Up</h3><ul></ul></section>
  <button class="primary" type="button" data-action="weak-spots">Practice Weak Spots <span aria-hidden="true">→</span></button>`;const e=i.querySelector(".brain-tables");for(const s of t.tables){const r=document.createElement("div"),a=s.status.toLowerCase().replace(/[^a-z]/g,""),o=s.averageMs===null?wr[3]:wr.find(c=>c.name.toLowerCase().replace(/[^a-z]/g,"")===a)??wr[2];r.className=`brain-table ${o.style}`,r.title=`×${s.table}: ${o.name}${s.averageMs===null?"":` · ${(s.averageMs/1e3).toFixed(1)}s avg`}`,r.setAttribute("aria-label",r.title),r.innerHTML=`<strong>×${s.table}</strong><span aria-hidden="true">${o.mark}</span>`,e.append(r)}const n=i.querySelector("ul");for(const s of t.facts.slice(0,5)){const r=document.createElement("li"),a=document.createElement("strong");a.textContent=`${s.fact.left} × ${s.fact.right}`;const o=document.createElement("span");o.textContent=`${(s.averageMs/1e3).toFixed(1)}s avg`,r.append(a,o),n.append(r)}if(!n.children.length){const s=document.createElement("li");s.textContent="Take a few leaps to find the facts worth another try.",n.append(s)}}const lv=["canyon","forest","mesa","lagoon","summit"];function cv(i,t,e,n,s){i.innerHTML=`
    <header class="journey-heading">
      <div><h2 id="modal-title">Journey Map</h2><p>Five chapters · 25 stages</p></div>
      <strong class="journey-total"></strong>
      <button class="journey-close" type="button" data-action="title" aria-label="Close journey map">×</button>
    </header>
    <div class="journey-chapters"></div>
    <footer class="journey-actions">
      <button class="clay-secondary teacher-toggle" type="button" data-action="teacher" aria-pressed="${s}">Teacher: Unlock All <span>${s?"On":"Off"}</span></button>
      <button class="clay-secondary" type="button" data-action="quick">Quick Practice <small>60s Sprint / Endless</small></button>
    </footer>`,i.querySelector(".journey-total").textContent=`${t.reduce((a,o)=>a+(n[o.id]??0),0)} / 75 ★`;const r=i.querySelector(".journey-chapters");e.forEach((a,o)=>{const c=document.createElement("section");c.className=`journey-band ${lv[o]}`;const l=document.createElement("div");l.className="chapter-heading";const u=document.createElement("span");u.className="chapter-badge",u.textContent=a.badge,u.setAttribute("aria-hidden","true");const d=document.createElement("div"),h=document.createElement("h3");h.textContent=a.name;const f=document.createElement("p");f.textContent=a.description,d.append(h,f),l.append(u,d);const g=document.createElement("ol");g.className="stage-nodes";for(const v of t.filter(p=>p.chapter===o)){const p=document.createElement("li"),m=document.createElement("button"),_=n[v.id]??0,b=qr(v.id,n,s);m.type="button",m.dataset.stage=String(v.id),m.className=`stage-node${v.crossing?" stage-crossing":""}`,m.disabled=!b,m.setAttribute("aria-label",`Stage ${v.id} · ${v.title} · ${_} of 3 stars${b?"":" · Locked"}`),m.title=`${v.title} · ${v.focus}${v.crossing?" · Chapter Crossing":""}`;const M=document.createElement("span");M.className="stage-position",M.textContent=v.crossing?`${v.id} ⚑`:String(v.id);const A=document.createElement("span");A.className="stage-title",A.textContent=v.title;const w=document.createElement("span");w.className="stage-focus",w.textContent=v.focus,w.hidden=v.title===v.focus;const x=document.createElement("span");x.className="stage-rating",x.innerHTML=`<b>${"★".repeat(_)}</b>${"☆".repeat(3-_)}`,x.setAttribute("aria-hidden","true"),m.append(M,A,w,x),p.append(m),g.append(p)}c.append(l,g),r.append(c)})}const uv={satchel:"#a95a3e",scarf:"#bc7b31",glasses:"#76513e",headphones:"#765778",capelet:"#a35349",goggles:"#b98435",speckled:"#bf9b75",jade:"#61896b"};function hv(i,t){i.innerHTML=`<header class="journey-heading">
    <div><h2 id="modal-title">Clay Workshop</h2><p>Choose one accessory and one stone glaze.</p></div>
    <button class="journey-close" type="button" data-action="close-workshop" aria-label="Close Clay Workshop">×</button>
  </header>
  <div class="workshop-items"></div>`;const e=i.querySelector(".workshop-items");for(const n of yi){const s=t.unlocked.includes(n.id),r=n.id===(n.kind==="wearable"?t.wearable:t.glaze),a=document.createElement("div");a.className="workshop-item",a.dataset.kind=n.kind;const o=document.createElement("button");o.type="button",o.className="clay-secondary",o.dataset.item=n.id,o.disabled=!s,o.setAttribute("aria-label",n.name),o.setAttribute("aria-pressed",String(r));const c=document.createElement("i");c.className=`workshop-swatch ${n.id}`,c.style.setProperty("--item-color",uv[n.id]),c.setAttribute("aria-hidden","true");const l=document.createElement("span");l.className="workshop-item-details";const u=document.createElement("strong");u.textContent=n.name;const d=document.createElement("small");d.id=`workshop-${n.id}-status`,d.textContent=r?"Equipped · Tap to remove":s?"Tap to equip":`Locked · ${n.goal}`,o.setAttribute("aria-describedby",d.id),l.append(u,d),o.append(c,l),a.append(o),e.append(a)}}const Ga=i=>`${i.left} × ${i.right}`,fv=[...Array.from({length:11},(i,t)=>`<option value="${t+2}">×${t+2} Table</option>`),'<option value="tricky">Tricky Tables · 6, 7, 8, 9, 12</option>','<option value="mix" selected>Full Mix · 2–12</option>'].join(""),dv='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 9v6h4l5 4V5L7 9H3zm13 1a3 3 0 0 1 0 4m2-7a7 7 0 0 1 0 10"/></svg>',pv='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 6v12m6-12v12"/></svg>',qi='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h13m-5-5 5 5-5 5"/></svg>',mv=["Terracotta","Lagoon","Glaze","Amber","Sky","Moss"],Uc=(i=!1)=>`<button class="clay-secondary calm-toggle" data-action="calm" aria-pressed="${i}" type="button">Calm Mode <span>${i?"On":"Off"}</span></button>`,Fc=i=>`<button class="clay-secondary ghost-toggle ${i}" data-action="ghost" aria-pressed="true" type="button" hidden>PB Ghost: <span>On</span></button>`;function gv(i,t){i.innerHTML=`
    <div class="top-controls">
      ${Fc("ghost-hud")}
      <button class="icon-button" data-action="mute" aria-label="Mute sound" aria-pressed="false">${dv}</button>
      <button class="icon-button" data-action="pause" aria-label="Pause" hidden>${pv}</button>
    </div>
    <section class="start-screen" aria-label="Set up your practice">
      <div class="clay-card start-card">
        <span class="wordmark"><span class="brand-seed" aria-hidden="true"></span> JoGo Clay Lab</span>
        <h1>Clay Leap</h1>
        <p class="subtitle">Times Tables</p>
        <div class="learner-row" hidden>
          <label class="learner-label" for="learner-profile"><i class="avatar-dot" aria-hidden="true"></i> Learner</label>
          <div class="select-wrap"><select id="learner-profile"></select></div>
          <button class="clay-secondary profile-add" data-action="toggle-add-profile" type="button" aria-label="Add learner" aria-expanded="false" aria-controls="learner-form">+</button>
        </div>
        <form id="learner-form" class="learner-form" hidden>
          <label for="learner-name">Short name</label>
          <input id="learner-name" name="name" maxlength="18" autocomplete="off" required placeholder="e.g. Sam">
          <label class="sr-only" for="learner-color">Avatar colour</label>
          <div class="select-wrap"><select id="learner-color" name="color">${hi.map((T,R)=>`<option value="${T}">${mv[R]}</option>`).join("")}</select></div>
          <button class="clay-secondary" type="submit" data-action="add-profile">Add</button>
          <p class="profile-feedback" role="status" hidden></p>
        </form>
        <fieldset class="character-picker"><legend>Character</legend><div class="character-options">
          ${Vs.map(({id:T,name:R,skin:k,hair:J})=>`<button type="button" data-character="${T}" aria-pressed="false">
            <span class="character-icon" aria-hidden="true" style="--skin:${k};--hair:${J}"></span>${R}</button>`).join("")}
        </div></fieldset>
        <nav class="start-nav" aria-label="Journey tools">
          <button class="clay-secondary" data-action="journey" type="button">Journey Map</button>
          <button class="clay-secondary" data-action="diagnostics" type="button">My Brain Map</button>
          <button class="clay-secondary" data-action="workshop" type="button">Clay Workshop</button>
          <button class="clay-secondary" data-action="save" type="button">Save Code</button>
        </nav>
        <button class="primary smart-start" data-action="smart" type="button" aria-describedby="smart-length">
          <span>Start Smart Session <small id="smart-length" aria-hidden="true">3 rounds · 30 jumps</small></span>${qi}
        </button>
        <div class="settings-form">
          <label class="field-label" for="table-picker">Choose your tables</label>
          <div class="select-wrap"><select id="table-picker">${fv}</select></div>
          <fieldset><legend>How to leap</legend><div class="pills">
            <button data-input="type" type="button">Type to Leap</button><button data-input="stones" type="button">3-Stone Tap</button>
          </div></fieldset>
          <fieldset><legend>Practice mode</legend><div class="pills">
            <button data-round="sprint" type="button">60s Sprint</button><button data-round="endless" type="button">Endless Flow</button>
          </div></fieldset>
        </div>
        <div class="quick-actions">
          ${Uc()}
          <button class="clay-secondary quick-launch" data-action="start" type="button">Start leaping ${qi}</button>
        </div>
        <p class="control-hint title-hint">Type the answer to jump. No Enter needed.</p>
      </div>
    </section>
    <section class="play-hud" aria-label="Practice status" hidden>
      <div class="run-stats" aria-label="Progress">
        <div class="clock-stat"><span id="run-time">1:00</span><small id="run-mode">SPRINT</small></div>
        <div class="streak-stat"><span id="run-streak">0</span><small>STREAK</small></div>
        <span id="stage-progress" hidden></span>
      </div>
      <p class="kiln-badge" id="kiln-flow" role="status" hidden><span></span><small hidden>Golden Glaze Stone</small></p>
      <div class="prompt-area">
        <div id="prompt-card" class="prompt-card" aria-live="polite">
          <span id="fact"></span><span id="typed" aria-label="Typed answer"></span>
        </div>
        <div id="feedback" class="feedback" aria-live="assertive" hidden></div>
      </div>
      <p class="control-hint play-hint"></p>
      <p id="milestone" class="milestone" aria-live="polite" hidden></p>
    </section>
    <div class="clay-numpad" role="group" aria-label="Answer keypad" hidden>
      ${[1,2,3,4,5,6,7,8,9,0].map(T=>`<button type="button" data-digit="${T}">${T}</button>`).join("")}
      <button type="button" data-action="erase" aria-label="Backspace">⌫</button>
      <button type="button" data-action="clear">Clear</button>
    </div>
    <div class="answers" aria-label="Choose a landing stone" hidden>
      ${[1,2,3].map(T=>`<button type="button" class="stone-answer" data-choice="${T-1}"><span class="answer-stamp"><span class="stone-key">${T}</span><strong></strong></span></button>`).join("")}
    </div>
    <div class="round-transition" role="status" aria-live="polite" hidden>
      <p class="clay-card round-banner"><span></span><strong></strong></p>
    </div>
    <div class="modal-backdrop" hidden>
  <section class="clay-card modal-card" role="dialog" aria-modal="true" aria-labelledby="modal-title" tabindex="-1"></section>
    </div>`;function e(T){const R=i.querySelector(T);if(!R)throw new Error(`Missing HUD element ${T}`);return R}const n=e(".start-screen"),s=e(".play-hud"),r=e(".answers"),a=e(".clay-numpad"),o=[...a.querySelectorAll("button")],c=e("[data-action=pause]"),l=e("[data-action=mute]"),u=e(".top-controls"),d=e("#table-picker"),h=e("#learner-profile"),f=e("[data-action=toggle-add-profile]"),g=e("#learner-form"),v=e("#learner-name"),p=e("#fact"),m=e("#typed"),_=e("#run-time"),b=e("#run-mode"),M=e("#run-streak"),A=e("#feedback"),w=e("#milestone"),x=e("#kiln-flow"),y=x.querySelector("span"),D=x.querySelector("small"),P=e(".round-transition"),L=e("#stage-progress"),I=e(".clock-stat"),Y=e(".modal-backdrop"),N=e(".modal-card"),V=[...r.querySelectorAll("button")];let Q="title",H="type",at=!1,j=!0;const lt=V.map(()=>({x:NaN,y:NaN,width:NaN,height:NaN}));function st(T,R){T.textContent!==R&&(T.textContent=R)}function xt(T){g.hidden=!T,f.setAttribute("aria-expanded",String(T)),T&&v.focus()}function zt(T,R=".primary"){X(T),N.scrollTop=0,(N.querySelector(R)??N).focus({preventScroll:!0})}function G(){for(const T of i.querySelectorAll("[data-action=ghost]")){const R=T.classList.contains("ghost-hud");T.hidden=!at||Q!==(R?"play":"pause"),T.setAttribute("aria-pressed",String(j)),st(T.querySelector("span"),j?"On":"Off")}}function ht(T){const R=e(".unlock-banner");R.hidden=!(T!=null&&T.length),T!=null&&T.length&&(st(R.querySelector("strong"),T.length===1?"New Item Unlocked!":"New Items Unlocked!"),st(R.querySelector("span"),T.join(" · ")))}i.addEventListener("click",T=>{const R=T.target.closest("button");if(!(!R||R.disabled)){if(R.dataset.input&&t.setting({input:R.dataset.input}),R.dataset.round&&t.setting({round:R.dataset.round}),R.dataset.choice!==void 0&&t.choose(Number(R.dataset.choice)),R.dataset.digit!==void 0&&t.digit(R.dataset.digit),R.dataset.stage!==void 0&&t.stage(Number(R.dataset.stage)),zu(R.dataset.character)&&t.setCharacter(R.dataset.character),R.dataset.item){const k=yi.find(({id:J})=>J===R.dataset.item);k&&t.equip(k.id)}switch(R.dataset.action){case"start":t.start();break;case"smart":t.smart();break;case"workshop":t.workshop();break;case"close-workshop":t.closeWorkshop();break;case"ghost":t.toggleGhost();break;case"pause":t.pause();break;case"title":t.title();break;case"mute":t.mute();break;case"erase":t.erase();break;case"clear":t.clear();break;case"journey":t.journey();break;case"diagnostics":t.diagnostics();break;case"save":t.saveCodes();break;case"quick":t.quick();break;case"next-stage":t.nextStage();break;case"replay-stage":t.replayStage();break;case"weak-spots":t.weakSpots();break;case"calm":t.setCalm(R.getAttribute("aria-pressed")!=="true");break;case"teacher":t.setTeacher(R.getAttribute("aria-pressed")!=="true");break;case"toggle-add-profile":xt(g.hidden);break;case"copy-code":{const k=e("#export-code");k.select();const J=e(".save-feedback");navigator.clipboard?navigator.clipboard.writeText(k.value).then(()=>st(J,"Code copied."),()=>st(J,"Code selected. Use your device’s Copy command.")):st(J,"Code selected. Use your device’s Copy command.");break}}}}),h.addEventListener("change",()=>t.selectProfile(h.value)),g.addEventListener("submit",T=>{T.preventDefault();const R=v.value.trim();if(!R)return;const k=e(".profile-feedback");try{t.addProfile(R,e("#learner-color").value),v.value="",k.hidden=!0,xt(!1),h.focus()}catch(J){st(k,J instanceof Error?J.message:"This learner could not be added."),k.hidden=!1}}),N.addEventListener("submit",T=>{T.target.id==="save-import-form"&&(T.preventDefault(),t.importCode(e("#import-code").value))}),d.addEventListener("change",()=>{const T=d.value;t.setting({table:T==="tricky"||T==="mix"?T:Number(T)})}),N.addEventListener("keydown",T=>{if(T.key!=="Tab")return;const R=[...N.querySelectorAll("button:not(:disabled):not([hidden]), textarea, input, select")],k=R[0],J=R.at(-1);T.shiftKey&&document.activeElement===k&&J?(T.preventDefault(),J.focus()):!T.shiftKey&&document.activeElement===J&&k&&(T.preventDefault(),k.focus())});function X(T){const R=!Y.hidden;Q=T,i.dataset.screen=T,n.hidden=T!=="title",s.hidden=T!=="play",c.hidden=T!=="play",r.hidden=T!=="play"||H!=="stones",r.style.visibility="hidden",a.hidden=T!=="play"||H!=="type",Y.hidden=T==="title"||T==="play"||T==="transition",P.hidden=T!=="transition",Y.classList.toggle("workshop-backdrop",T==="workshop"),N.classList.toggle("journey-card",T==="journey"),N.classList.toggle("brain-card",T==="diagnostics"),N.classList.toggle("workshop-card",T==="workshop"),u.inert=!Y.hidden||T==="transition",G(),R&&T==="play"&&c.focus({preventScroll:!0}),R&&T==="title"&&d.focus({preventScroll:!0})}return{setScreen:X,setCharacter(T){for(const R of i.querySelectorAll(".character-options button"))R.setAttribute("aria-pressed",String(R.dataset.character===T))},setProfiles(T,R,k){var J;e(".learner-row").hidden=!1,h.replaceChildren();for(const W of T){const et=document.createElement("option");et.value=W.id,et.textContent=W.name,h.append(et)}h.value=R,e(".avatar-dot").style.backgroundColor=((J=T.find(W=>W.id===R))==null?void 0:J.color)??"#c77839",f.disabled=T.length>=6,f.title=f.disabled?"All six learner slots are in use":"Add learner";for(const W of i.querySelectorAll("[data-action=calm]"))W.setAttribute("aria-pressed",String(k)),st(W.querySelector("span"),k?"On":"Off")},settings(T){H=T.input,d.value=String(T.table),r.hidden=Q!=="play"||H!=="stones",a.hidden=Q!=="play"||H!=="type",i.querySelectorAll("[data-input], [data-round]").forEach(R=>{const k=R.dataset.input===H||R.dataset.round===T.round;R.setAttribute("aria-pressed",String(k))}),st(e(".title-hint"),H==="type"?"Type or tap the answer to jump. No Enter needed.":"Choose a landing stone with a tap or 1, 2, 3."),e(".play-hint").hidden=H==="type",st(e(".play-hint"),"Tap a stone or press 1, 2, 3")},setMuted(T){l.setAttribute("aria-pressed",String(T)),l.setAttribute("aria-label",T?"Unmute sound":"Mute sound")},fact(T,R){st(p,Ga(T)),V.forEach((k,J)=>{st(k.querySelector("strong"),String(R[J])),k.setAttribute("aria-label",`Stone ${J+1}, ${R[J]}`),k.classList.remove("wrong-stone")})},input(T,R){m.hidden=H!=="type",st(m,T||"?"),V.forEach(k=>{k.disabled=!R});for(const k of o)k.setAttribute("aria-disabled",String(!R));i.dataset.answering=String(R)},choiceVisibility(T){const R=T?"visible":"hidden";r.style.visibility!==R&&(r.style.visibility=R)},locate(T,R,k,J,W){const et=V[T],ct=lt[T],B=Math.round(R-J/2),q=Math.round(k-W/2),nt=Math.round(J),_t=Math.round(W);(B!==ct.x||q!==ct.y)&&(et.style.transform=`translate3d(${B}px, ${q}px, 0)`),nt!==ct.width&&(et.style.width=`${nt}px`),_t!==ct.height&&(et.style.height=`${_t}px`),ct.x=B,ct.y=q,ct.width=nt,ct.height=_t},wrong(T,R){st(A,`${Ga(T)} = ${T.answer}`),A.hidden=!1,i.classList.add("bonk"),R!==null&&V[R].classList.add("wrong-stone")},clearFeedback(){A.hidden=!0,i.classList.remove("bonk"),V.forEach(T=>T.classList.remove("wrong-stone"))},milestone(T){w.hidden=T===0,T&&st(w,`${T} in a row!`)},kilnFlow(T,R){const k=T===0&&!R;x.hidden!==k&&(x.hidden=k),D.hidden===R&&(D.hidden=!R),k||st(y,T===2?"Master Kiln Flow":T===1?"Kiln Flow":""),x.classList.toggle("master",T===2)},setGhost(T,R){T===j&&R===at||(j=T,at=R,G())},stageProgress(T,R,k){L.hidden=R<=0,I.hidden=k,R>0&&st(L,`Jump ${Math.min(R,Math.max(1,T))} / ${R}`)},update(T,R,k=!1){I.hidden=k;const J=R==="sprint"?Math.ceil(T.remaining):Math.floor(T.elapsed);st(_,`${Math.floor(J/60)}:${String(J%60).padStart(2,"0")}`),st(b,L.hidden?R==="sprint"?"SPRINT":"FLOW":"JOURNEY"),st(M,String(T.streak))},showPause(T,R=!1){N.innerHTML=`<h2 id="modal-title">Take a breather</h2>
        ${Uc(R)}
        <fieldset><legend>How to leap</legend><div class="pills">
        <button data-input="type" type="button" aria-pressed="${T.input==="type"}">Type to Leap</button>
        <button data-input="stones" type="button" aria-pressed="${T.input==="stones"}">3-Stone Tap</button>
        </div></fieldset>
        ${Fc("ghost-pause")}
        <button class="primary" data-action="pause">Keep leaping ${qi}</button>
        <button class="text-button" data-action="title">Practice setup</button>`,zt("pause")},showJourney(T,R,k,J){var ct;const W=((ct=document.activeElement)==null?void 0:ct.dataset.action)==="teacher",et=Q==="journey"?N.scrollTop:0;cv(N,T,R,k,J),zt("journey",W?"[data-action=teacher]":"[data-stage]:not(:disabled)"),N.scrollTop=et},showDiagnostics(T){ov(N,T),zt("diagnostics",".journey-close")},showWorkshop(T){var W;const R=Q==="workshop",k=R?N.scrollTop:0,J=R?(W=document.activeElement)==null?void 0:W.dataset.item:void 0;hv(N,T),zt("workshop",J?`[data-item=${J}]`:".journey-close"),N.scrollTop=k},showRound(T,R){st(P.querySelector("span"),`Round ${T} of 3`),st(P.querySelector("strong"),R),X("transition")},showSmartSummary(T){const R=T.improvementMs,k=R===null?"—":Math.abs(R)<50?"Steady":`${(Math.abs(R)/1e3).toFixed(1)}s ${R>0?"faster":"slower"}`;N.innerHTML=`<h2 id="modal-title">Smart Session Summary</h2>
        <div class="summary-stats smart-stats"><div><strong>${T.jumps}</strong><span>Total jumps</span></div>
        <div><strong>${k}</strong><span>${R===null?"No comparable facts yet":"On repeated facts"}</span></div>
        <div><strong>${T.stars} ★</strong><span>Journey result</span></div></div>
        <div class="unlock-banner" role="status" hidden><strong></strong><span></span></div>
        <button class="primary" type="button" data-action="smart">Start Smart Session Again ${qi}</button>
        <div class="stage-actions"><button class="clay-secondary" type="button" data-action="workshop">Clay Workshop</button>
          <button class="clay-secondary" type="button" data-action="title">Practice setup</button></div>`,ht(T.unlocked),zt("summary")},showSave(T,R=""){N.innerHTML=`<header class="journey-heading">
        <div><h2 id="modal-title">Save Codes</h2><p>Carry this learner’s stars and Brain Map to another device.</p></div>
        <button type="button" class="journey-close" data-action="title" aria-label="Close Save Codes">×</button>
      </header>
      <div class="save-code-block"><label for="export-code">Your learner’s code</label>
        <textarea id="export-code" rows="2" readonly spellcheck="false"></textarea>
        <button class="clay-secondary" type="button" data-action="copy-code">Copy Save Code</button>
      </div>
      <form id="save-import-form" class="save-code-block"><label for="import-code">Import a learner</label>
        <textarea id="import-code" rows="2" required spellcheck="false" autocapitalize="off" autocomplete="off" placeholder="CLAY-…"></textarea>
        <button class="primary" type="submit" data-action="import-code">Import Save Code</button>
      </form><p class="save-feedback" role="status"></p>`,e("#export-code").value=T,st(e(".save-feedback"),R),zt("save",".journey-close")},showStageComplete(T){const R=Array.from({length:3},(k,J)=>`<span class="clay-star${J<T.stars?" earned":""}" style="--star-order:${J}" aria-hidden="true">${J<T.stars?"★":"☆"}</span>`).join("");N.innerHTML=`<h2 id="modal-title">Stage Complete</h2>
        <p class="stage-complete-title"></p>
        <div class="stage-stars" role="img" aria-label="${T.stars} of 3 stars">${R}</div>
        <div class="summary-stats stage-results"><div><strong>${(T.averageMs/1e3).toFixed(1)}s</strong><span>Average / jump</span></div>
        <div><strong>${Math.round(T.accuracy)}%</strong><span>Accuracy</span></div></div>
        <p class="stage-coaching"></p>
        <div class="unlock-banner" role="status" hidden><strong></strong><span></span></div>
        ${T.next?`<button class="primary" type="button" data-action="next-stage">Next Stage ${qi}</button>`:""}
        <div class="stage-actions"><button class="clay-secondary" type="button" data-action="replay-stage">Replay for 3★</button>
        <button class="clay-secondary" type="button" data-action="journey">Journey Map</button>
        <button class="clay-secondary stage-workshop" type="button" data-action="workshop">Clay Workshop</button></div>`,st(e(".stage-complete-title"),T.title),st(e(".stage-coaching"),T.coaching),ht(T.unlocked),zt("summary",T.next?"[data-action=next-stage]":"[data-action=replay-stage]")},showSummary(T,R){N.innerHTML=`<h2 id="modal-title">Sprint complete</h2>
        <div class="summary-stats"><div><strong>${Math.round(T.factsPerMinute)}</strong><span>Facts / min</span></div>
        <div><strong>${Math.round(T.accuracy)}%</strong><span>Accuracy</span></div>
        <div><strong>${T.bestStreak}</strong><span>Best streak</span></div></div>
        <div class="review"><h3>Facts to review</h3><ul></ul></div>
        <button class="primary" data-action="start">Leap again ${qi}</button>
        <button class="text-button" data-action="title">Practice setup</button>`;const k=N.querySelector("ul"),J=R.length?R.map(({fact:W,misses:et,recovered:ct})=>({text:`${Ga(W)} = ${W.answer}`,state:ct?"Recovered":`${et} ${et===1?"miss":"misses"}`})):[{text:"No missed facts this round.",state:""}];for(const W of J){const et=document.createElement("li"),ct=document.createElement("span"),B=document.createElement("small");ct.textContent=W.text,B.textContent=W.state,et.append(ct,B),k.append(et)}X("summary"),N.querySelector(".primary").focus()}}}const Ar=document.querySelector("#world"),ri=document.querySelector("#ui"),Ha=document.querySelector("#game");try{_v()}catch(i){console.error(i),ri.innerHTML='<div class="clay-card fatal" role="alert"><h2>Clay Leap needs WebGL 2</h2><p>Try opening this game in Edge or Chrome with graphics acceleration enabled.</p></div>'}function _v(){var Ht;const i=d_(Ar),t=I_(i.clayMaps),e=J_(),n=N_();n.group.visible=!1,i.scene.add(n.group);const s=R_(i.scene),r=L_(i.scene),a=nv(i.camera),o=P_(),c=rv(),l=Z_();let u=l.active();const d=b_(i.clayMaps,u.character);let h=ut();i.scene.add(d.group);const f={input:"type",table:"mix",round:"sprint"},g=gv(ri,{start:gt,pause:Kn,title:St,mute:Ut,choose:ge,setting:tt,digit:qt,erase:Dt,clear:ne,journey:se,diagnostics:kt,saveCodes:xe,quick:St,stage:Zn,nextStage:Ti,replayStage:vn,weakSpots:Jn,setCalm:Ai,selectProfile:on,addProfile:fi,setTeacher:Ce,importCode:ln,setCharacter:U,smart:Jt,workshop:ot,closeWorkshop:Ct,equip:yt,toggleGhost:Lt});g.settings(f),g.setScreen("title");let v="title",p=!1;try{p=localStorage.getItem("clay-leap-muted")==="1"}catch{}g.setMuted(p),o.setMuted(p);const m=4.7,_=1.67,b=.52,M=.33,A=.58,w=12,x=Array.from({length:w},(it,Tt)=>({index:-1,stones:Array.from({length:3},(te,Nt)=>{const ie=i.makeStone((Nt+Math.floor(Tt/2))%3);return t.bind(ie),ie.visible=!1,i.scene.add(ie),ie})})),y=i.makeStone(0);y.visible=!1,y.position.set(.77,.21,.55),y.scale.setScalar(.34),i.scene.add(y),t.bind(y);let D=Pc(f.table),P=Lc(!0),L=null,I=null,Y=!1,N=null,V=[],Q,H,at=[],j=!0,lt=!1,st=0;const xt=new Set;let zt="title",G=null,ht=-1,X=0,T=0,R=0,k=0,J=!1,W=!1,et,ct=[],B=0,q=null,nt=0,_t=-1,vt=1/0,mt=-1,wt=1,Gt=0,Wt=0,Qt=0,O=0,ce=0,Yt=!0;const Bt={x:0,y:0,ground:0,lastX:0,lastY:0,lastGround:0},pt={active:!1,time:0,fromX:0,fromY:0,x:0,y:0,lane:1,golden:!1,launched:0},Se=new Map,Zt={x:0,y:0},ee={x:0,y:0};function C(it,Tt){return it*m+(Tt-1)*.56}function S(it,Tt){return Math.sin(it*.69)*.24+(1-Tt)*_}function $(it=!1){it||(et=I?I[B]:D.next(),ct=F_(et),j=!0),J=!1,g.fact(et,ct),ri.dataset.step=String(B),T=X,g.input("",!0),g.stageProgress(I?B+1:0,(I==null?void 0:I.length)??0,u.calm),De()}function Mt(){B=0,Se.clear(),Bt.x=Bt.y=Bt.ground=Bt.lastX=Bt.lastY=Bt.lastGround=0,pt.active=!1,q=null,nt=0,_t=-1,vt=1/0,mt=-1,Gt=0,Wt=0,N=null,V=[],at=[],e.reset(),j=!0,lt=!1,st=0,pt.golden=!1,xt.clear(),De(),ht=-1,X=T=R=k=0,J=!1,c.clear(),s.reset(),g.clearFeedback(),g.milestone(0),Yt=!0}function gt(){G=null,Rt(null,null)}function Rt(it,Tt){o.unlock(),Xt(),L=it,I=Tt,Y=!!Tt&&!it,i.setStage((L==null?void 0:L.id)??null),ri.dataset.stageId=L?String(L.id):Y?"weak":"quick",G||delete ri.dataset.smartRound,D=Pc(f.table),P=Lc(!I&&f.round==="sprint"),Mt(),Q=L?u.ghosts[L.id]:void 0,H=L&&Q?W_({[L.id]:Q}):void 0,g.setGhost(u.ghostOn,!!Q),v="play",g.setScreen(v),$(),g.update(P.snapshot(),I?"endless":f.round,u.calm),G||Ot.reset()}function St(){Xt(),I=null,L=null,Y=!1,G=null,delete ri.dataset.smartRound,Q=void 0,H=void 0,g.setGhost(u.ghostOn,!1),i.setStage(null),Mt(),v="title",g.setScreen(v),ft()}function ut(){return Object.values(u.stars).reduce((it,Tt)=>it+Tt,0)}function ft(){u=l.active(),h=ut();const it=u.workshop.unlocked.length;dt(),u.workshop.unlocked.length>it&&l.save(),g.setProfiles(l.list(),u.id,u.calm),Pt(u.character)}function Pt(it){d.setCharacter(it),d.equip(u.workshop.wearable),g.setCharacter(it),Ar.dataset.character=it}function U(it){u.character!==it&&(u.character=it,Pt(it),l.save())}function dt(){const it=X_(u.workshop,h,u.diagnostics);for(const Tt of it){const te=yi.find(Nt=>Nt.id===Tt).name;V.push(te),G==null||G.unlocked.add(te)}}function ot(){zt=v==="summary"?"summary":"title",Xt(),v="workshop",Yt=!0,g.showWorkshop(u.workshop)}function Ct(){v==="workshop"&&(Yt=!0,zt==="summary"&&N?Et():St())}function yt(it){v!=="workshop"||!q_(u.workshop,it)||(d.equip(u.workshop.wearable),l.save(),g.showWorkshop(u.workshop))}function Lt(){Q&&(u.ghostOn=!u.ghostOn,g.setGhost(u.ghostOn,!0),l.save())}function Jt(){o.unlock(),Xt(),G={round:0,stage:Q_(u.stars),banner:Dc,jumps:0,stars:0,warm:new Map,push:new Map,unlocked:new Set},I=null,L=null,Q=void 0,H=void 0,i.setStage(null),Mt(),re()}function re(){G&&(G.banner=Dc,v="transition",ri.dataset.smartRound=String(G.round+1),g.showRound(G.round+1,K_[G.round]))}function Et(){N&&(v="summary",G?g.showSmartSummary({jumps:G.jumps,improvementMs:ev(G.warm,G.push),unlocked:[...G.unlocked],stars:G.stars}):g.showStageComplete({title:(L==null?void 0:L.title)??"Weak Spots",next:!!L&&L.id<_n.length,...N,unlocked:V}))}function Xt(){W&&(dt(),l.save()),W=!1}function se(){Xt(),v="journey",g.showJourney(_n,B_,u.stars,l.teacherUnlocked())}function kt(){Xt(),v="diagnostics",g.showDiagnostics(ol(u.diagnostics))}function xe(){Xt(),v="save",g.showSave(l.exportCode())}function Ce(it){l.setTeacherUnlocked(it),se()}function on(it){Xt(),l.select(it),ft()}function fi(it,Tt){Xt(),l.add(it,Tt),ft()}function ln(it){try{l.importCode(it),ft(),g.showSave(l.exportCode(),"Learner imported into a separate slot.")}catch(Tt){g.showSave(l.exportCode(),Tt instanceof Error?Tt.message:"That save code could not be read.")}}function Ai(it){u.calm=it,l.save(),ft(),g.stageProgress(I?Math.min(B+1,I.length):0,(I==null?void 0:I.length)??0,u.calm)}function Zn(it){const Tt=_n[it-1];!Tt||!qr(it,u.stars,l.teacherUnlocked())||(G=null,Rt(Tt,Yr(Tt)))}function Ti(){L&&L.id<_n.length?Zn(L.id+1):se()}function vn(){L?Zn(L.id):Y?Jn():gt()}function Jn(){G=null,Rt(null,Vu(u.diagnostics))}function Kn(){v==="play"?(Xt(),v="pause",g.showPause(f,u.calm)):v==="pause"?(v="play",g.setScreen(v),g.input(c.value,bt()),Ot.reset()):v==="workshop"?Ct():(v==="journey"||v==="diagnostics"||v==="save"||v==="transition")&&St()}function tt(it){it.input&&it.input!==f.input&&c.clear(),Object.assign(f,it),g.settings(f),g.input(c.value,bt())}function Ut(){p=!p,o.setMuted(p),p||o.unlock(),g.setMuted(p);try{localStorage.setItem("clay-leap-muted",p?"1":"0")}catch{}}function bt(){return v==="play"&&nt<=0&&q===null&&(!I||B<I.length)}function qt(it){if(!bt()||f.input!=="type")return;const Tt=c.push(it,et.answer);g.input(c.value,!0),Tt==="correct"?oe(1):Tt==="wrong"&&Ie(null)}function Dt(){!bt()||f.input!=="type"||(c.erase(),g.input(c.value,!0))}function ne(){!bt()||f.input!=="type"||(c.clear(),g.input("",!0))}function ge(it){!bt()||f.input!=="stones"||!Number.isInteger(it)||it<0||it>2||I&&!J||(ct[it]===et.answer?oe(it):Ie(it))}function Ie(it){He(!1),j=!1,e.reset(),De(),P.record(!1),I||D.record(et,!1),o.wrong(),c.clear(),_t=it??1,nt=A,g.wrong(et,it),g.input("",!1)}function oe(it){const Tt=He(!0);lt=e.accept(j,Tt,u.calm),st=e.tier(),G&&j&&(G.round===0||G.round===2)&&tv(G.round===0?G.warm:G.push,et,Tt),c.clear(),q=it,g.input("",!1),pt.active||Qn()}function He(it){const Tt=Math.max(1,Math.round(X-T));return G_(u.diagnostics,et,it,Tt),W=!0,R+=Tt,it&&(k+=R,R=0),Tt}function De(){g.kilnFlow(e.tier(),pt.active&&pt.golden||lt||e.upcomingGolden())}function Qn(){q!==null&&(P.record(!0),I||D.record(et,!0),Wt=P.snapshot().streak,pt.active=!0,pt.time=0,pt.fromX=Bt.x,pt.fromY=Bt.ground,pt.lane=q,pt.launched=Math.round(X),pt.golden=lt,lt=!1,pt.x=C(++B,q),pt.y=S(B,q),Se.set(B,q),Se.delete(B-w),xt.delete(B-w),pt.golden&&xt.add(B),q=null,o.hop(),st!==0&&o.flow(st),s.takeoff(Bt.x,Bt.ground),!I||B<I.length?$():(ri.dataset.step=String(B),g.input("",!1),g.choiceVisibility(!1),De()))}function E(){Bt.x=pt.x,Bt.y=Bt.ground=pt.y,pt.active=!1,vt=0,mt=B,wt=pt.lane;const it=Wt>0&&Wt%10===0;if(s.land(Bt.x,Bt.y,it),o.land(Wt),pt.golden&&(s.golden(Bt.x,Bt.y),o.golden()),De(),L&&at.push({launch:pt.launched,land:Math.max(pt.launched+1,Math.round(X)),lane:pt.lane}),I&&B===I.length){const Tt=P.snapshot();if(N=k_(B,Tt.incorrect,k/B,(L==null?void 0:L.goal)??2.2,u.calm),L){const te=u.stars[L.id]??0;u.stars[L.id]=Math.max(te,N.stars),V_(u.ghosts,L.id,{stars:N.stars,duration:at.at(-1).land,jumps:at}),G&&(G.stars=N.stars)}G&&(G.jumps+=B),h=ut(),dt(),l.save(),W=!1,ht=0,r.start(Bt.x,Bt.y,(L==null?void 0:L.chapter)??0),o.flag(),o.complete(N.stars)}it&&(Gt=1.3,g.milestone(Wt))}function z(it){if(v==="transition"&&G){G.banner-=it,G.banner<=0&&Rt(G.round===2?G.stage:null,j_(G.round,G.stage,u.diagnostics));return}if(!(v!=="play"&&v!=="title"&&v!=="workshop")&&(Qt+=it,s.update(it),v==="play")){if(Bt.lastX=Bt.x,Bt.lastY=Bt.y,Bt.lastGround=Bt.ground,vt+=it,ht>=0&&(ht+=it,ht>=No&&N)){ht=-1,G&&G.round<2?(G.round=G.round===0?1:2,re()):Et();return}if(Gt>0&&(Gt-=it,Gt<=0&&g.milestone(0)),pt.active){pt.time+=it;const Tt=Math.min(1,pt.time/b);Bt.x=pt.fromX+(pt.x-pt.fromX)*Tt,Bt.ground=pt.fromY+(pt.y-pt.fromY)*Tt,Bt.y=Bt.ground+Rc(Tt),Tt===1&&E()}else q!==null&&vt>=.05&&Qn();nt>0&&(nt-=it,nt<=0&&(g.clearFeedback(),$(!!I)))}}function rt(){const it=v==="workshop",Tt=f.input==="stones"&&v!=="title"&&!it,te=it?1:Math.max(1,B-3),Nt=e.upcomingGolden()||lt,ie=e.tier();for(let pe=0;pe<w;pe++){const jt=te+pe,ue=x[jt%w],Ae=Se.get(jt);if(ue.index!==jt){ue.index=jt;for(let It=0;It<3;It++)ue.stones[It].position.set(C(jt,It),S(jt,It),0)}for(let It=0;It<3;It++){const be=ue.stones[It];if(be.visible=it?It===1:(!I||jt<=I.length)&&(jt<=B?It===Ae:Tt||It===1),be.visible){const fe=!it&&(xt.has(jt)||jt===B+1&&Nt);t.apply(be,!it&&(jt===B||jt===B+1)?ie:0,fe,u.workshop.glaze)}be.scale.y=jt===mt&&It===wt?T_(vt):1,be.rotation.z=jt===B+1&&It===_t&&nt>0?Math.sin((A-nt)*44)*nt*.13:0}}if(Tt&&v==="play"&&(!I||B<I.length)){let pe=!0;for(let jt=0;jt<3;jt++){const ue=C(B+1,jt),Ae=S(B+1,jt);a.project(ue,Ae-.2,1.1,O,ce,Zt),a.project(ue+1.22,Ae-.2,1.1,O,ce,ee);const It=Math.max(60,(ee.x-Zt.x)*2),be=Math.max(44,It*.39),fe=Zt.y-be*.17;g.locate(jt,Zt.x,fe,It,be),pe&&(pe=Zt.x-It/2>=3&&Zt.x+It/2<=O-3&&fe-be/2>=3&&fe+be/2<=ce-3)}g.choiceVisibility(pe),J=pe}}function Z(){var Ae;if(v!=="play"||!u.ghostOn||!L||!H||!Q){n.group.visible=!1;return}const it=H(L.id,X),Tt=it.stone>0?Q.jumps[it.stone-1].lane:1,te=((Ae=Q.jumps[it.stone])==null?void 0:Ae.lane)??Tt,Nt=C(it.stone,Tt),ie=S(it.stone,Tt),pe=it.progress,jt=Nt+(C(it.stone+1,te)-Nt)*pe,ue=ie+(S(it.stone+1,te)-ie)*pe+Rc(pe);n.group.visible=!0,n.pose(jt,ue,pe,pe>0&&!it.finished)}function K(it,Tt,te){if(v==="play"){X+=Tt*1e3,!u.calm&&e.tier()&&bt()&&X-T>2e3&&(e.reset(),De()),P.advance(Tt);const Ue=P.snapshot();g.update(Ue,I?"endless":f.round,u.calm),Ue.finished&&(v="summary",Xt(),g.showSummary(Ue,D.review()))}const Nt=v==="workshop",ie=v!=="play"&&v!=="title"&&!Nt,pe=ie?1:it,jt=Nt?0:Bt.lastX+(Bt.x-Bt.lastX)*pe,ue=Nt?0:Bt.lastY+(Bt.y-Bt.lastY)*pe,Ae=Nt?0:Bt.lastGround+(Bt.ground-Bt.lastGround)*pe,It=Nt?"idle":pt.active?"flight":vt<M?"land":"idle",be=It==="flight"?Math.max(0,pt.time/b):It==="land"?vt/M:0;d.group.position.set(jt,ue,0),d.pose(Qt,It,be,Nt?0:Wt,h,Nt?-1:ht),r.apply(d.group,Nt?-1:ht),Ar.dataset.phase!==It&&(Ar.dataset.phase=It);const fe=f.input==="stones"&&pt.active?C(B+1,1):jt,Fn=a.update(jt,Ae,ie&&!Yt?0:Tt,v==="title",Yt,fe,ue-Ae,Nt);Yt=!1,rt(),y.visible=Nt&&!!u.workshop.glaze,y.visible&&t.apply(y,0,!1,u.workshop.glaze);const Be=I?Se.get(I.length)??(f.input==="stones"&&B===I.length-1?Math.max(0,ct.indexOf(et.answer)):1):1,jn=(I==null?void 0:I.length)??12;i.setCheckpoint(!Nt&&!!I&&B>=jn-4,!!(L!=null&&L.crossing),C(jn,Be),S(jn,Be));const xn=pt.active&&be<.5,On=pt.active?xn?pt.fromX:pt.x:Bt.x,_e=pt.active?xn?pt.fromY:pt.y:Bt.ground;i.updateFootContact(jt,ue,Nt?0:On,Nt?0:_e),i.update(Fn,te,!ie&&pt.active),Z(),t.shimmer(te),i.render()}function Ft(){var te,Nt;const it=Math.max(1,Math.floor(((te=window.visualViewport)==null?void 0:te.width)??window.innerWidth)),Tt=Math.max(1,Math.floor(((Nt=window.visualViewport)==null?void 0:Nt.height)??window.innerHeight));(O!==it||ce!==Tt)&&(O=it,ce=Tt,Ha.style.setProperty("--viewport-width",`${O}px`),Ha.style.setProperty("--viewport-height",`${ce}px`),Ha.classList.toggle("compact-landscape",O>ce&&ce<=700),Yt=!0),i.resize(O,ce)}av({active:bt,mode:()=>f.input,digit:qt,erase:Dt,stone:ge,pause:Kn});const $t=()=>{document.hidden&&v==="play"&&Kn()};document.addEventListener("visibilitychange",$t),window.addEventListener("pagehide",Xt),window.addEventListener("resize",Ft),window.addEventListener("orientationchange",Ft),(Ht=window.visualViewport)==null||Ht.addEventListener("resize",Ft),Ft(),ft();const Ot=sv(z,K)}

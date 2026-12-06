(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&n(a)}).observe(document,{childList:!0,subtree:!0});function e(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(s){if(s.ep)return;s.ep=!0;const r=e(s);fetch(s.href,r)}})();/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const zo="187",sh=0,ml=1,rh=2,As=1,ah=2,bs=3,gi=0,dn=1,Cn=2,Qi=0,Ts=1,gl=2,_l=3,vl=4,oh=5,$i=100,lh=101,ch=102,uh=103,hh=104,fh=200,dh=201,ph=202,mh=203,Hc=204,Vc=205,gh=206,_h=207,vh=208,xh=209,Mh=210,Sh=211,yh=212,bh=213,Eh=214,qa=0,Ya=1,$a=2,Is=3,Za=4,Ja=5,Ka=6,Qa=7,ko=0,wh=1,Ah=2,Yn=0,Wc=1,Xc=2,qc=3,Go=4,Yc=5,$c=6,Zc=7,Jc=300,es=301,Ds=302,aa=303,oa=304,Us=1e3,qn=1001,ja=1002,je=1003,Th=1004,Ks=1005,fn=1006,la=1007,ri=1008,vn=1009,Kc=1010,Qc=1011,Fs=1012,Ho=1013,Bn=1014,Pn=1015,zn=1016,Vo=1017,Wo=1018,ns=1020,jc=35902,tu=35899,eu=1021,nu=1022,Fn=1023,oi=1026,ai=1027,Xo=1028,qo=1029,_i=1030,Yo=1031,$o=1033,Rr=33776,Cr=33777,Pr=33778,Lr=33779,to=35840,eo=35841,no=35842,io=35843,so=36196,ro=37492,ao=37496,oo=37488,lo=37489,Fr=37490,co=37491,uo=37808,ho=37809,fo=37810,po=37811,mo=37812,go=37813,_o=37814,vo=37815,xo=37816,Mo=37817,So=37818,yo=37819,bo=37820,Eo=37821,wo=36492,Ao=36494,To=36495,Ro=36283,Co=36284,Or=36285,Po=36286,Rh=3200,Br=0,Ch=1,si="",Je="srgb",zr="srgb-linear",kr="linear",Ae="srgb",ca=7680,Ph=519,Lh=512,Nh=513,Ih=514,iu=515,Dh=516,Uh=517,su=518,ru=519,au=35044,ji=35048,xl="300 es",Ln=2e3,Os=2001;function Fh(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Gr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Oh(){const i=Gr("canvas");return i.style.display="block",i}const Ml={};function Hr(...i){const t="THREE."+i.shift();console.log(t,...i)}function ou(i){const t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){const e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function se(...i){i=ou(i);const t="THREE."+i.shift();{const e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Se(...i){i=ou(i);const t="THREE."+i.shift();{const e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Nr(...i){const t=i.join(" ");t in Ml||(Ml[t]=!0,se(...i))}function Bh(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}const zh={[qa]:qa,[$a]:Ka,[Za]:Za,[Is]:Ja,[Ya]:Ya,[Ka]:$a,[Qa]:Qa,[Ja]:Is};class yi{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){const n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){const n=this._listeners;if(n===void 0)return;const s=n[t];if(s!==void 0){const r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const n=e[t.type];if(n!==void 0){t.target=this;const s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}}const tn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Sl=1234567;const Rs=Math.PI/180,Bs=180/Math.PI;function Jn(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(tn[i&255]+tn[i>>8&255]+tn[i>>16&255]+tn[i>>24&255]+"-"+tn[t&255]+tn[t>>8&255]+"-"+tn[t>>16&15|64]+tn[t>>24&255]+"-"+tn[e&63|128]+tn[e>>8&255]+"-"+tn[e>>16&255]+tn[e>>24&255]+tn[n&255]+tn[n>>8&255]+tn[n>>16&255]+tn[n>>24&255]).toLowerCase()}function de(i,t,e){return Math.max(t,Math.min(e,i))}function Zo(i,t){return(i%t+t)%t}function kh(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function Gh(i,t,e){return i!==t?(e-i)/(t-i):0}function Cs(i,t,e){return(1-e)*i+e*t}function Hh(i,t,e,n){return Cs(i,t,1-Math.exp(-e*n))}function Vh(i,t=1){return t-Math.abs(Zo(i,t*2)-t)}function Wh(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function Xh(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function qh(i,t){return i+Math.floor(Math.random()*(t-i+1))}function Yh(i,t){return i+Math.random()*(t-i)}function $h(i){return i*(.5-Math.random())}function Zh(i){i!==void 0&&(Sl=i);let t=Sl+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Jh(i){return i*Rs}function Kh(i){return i*Bs}function Qh(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function jh(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function lu(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function tf(i,t,e,n,s){const r=Math.cos,a=Math.sin,o=r(e/2),l=a(e/2),c=r((t+n)/2),u=a((t+n)/2),d=r((t-n)/2),h=a((t-n)/2),f=r((n-t)/2),g=a((n-t)/2);switch(s){case"XYX":i.set(o*u,l*d,l*h,o*c);break;case"YZY":i.set(l*h,o*u,l*d,o*c);break;case"ZXZ":i.set(l*d,l*h,o*u,o*c);break;case"XZX":i.set(o*u,l*g,l*f,o*c);break;case"YXY":i.set(l*f,o*u,l*g,o*c);break;case"ZYZ":i.set(l*g,l*f,o*u,o*c);break;default:se("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Jr(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Jo(i,t){if(t.constructor===Float32Array)return i;const e=Jr(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function Ko(i,t){if(t.constructor===Float32Array)return i;const e=Jr(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}const Ke={DEG2RAD:Rs,RAD2DEG:Bs,generateUUID:Jn,clamp:de,euclideanModulo:Zo,mapLinear:kh,inverseLerp:Gh,lerp:Cs,damp:Hh,pingpong:Vh,smoothstep:Wh,smootherstep:Xh,randInt:qh,randFloat:Yh,randFloatSpread:$h,seededRandom:Zh,degToRad:Jh,radToDeg:Kh,isPowerOfTwo:Qh,ceilPowerOfTwo:jh,floorPowerOfTwo:lu,setQuaternionFromProperEuler:tf,normalize:Ko,denormalize:Jo},hl=class hl{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=de(this.x,t.x,e.x),this.y=de(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=de(this.x,t,e),this.y=de(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(de(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(de(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};hl.prototype.isVector2=!0;let Et=hl;class ls{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],u=n[s+2],d=n[s+3],h=r[a+0],f=r[a+1],g=r[a+2],v=r[a+3];if(d!==v||l!==h||c!==f||u!==g){let p=l*h+c*f+u*g+d*v;p<0&&(h=-h,f=-f,g=-g,v=-v,p=-p);let m=1-o;if(p<.9995){const _=Math.acos(p),y=Math.sin(_);m=Math.sin(m*_)/y,o=Math.sin(o*_)/y,l=l*m+h*o,c=c*m+f*o,u=u*m+g*o,d=d*m+v*o}else{l=l*m+h*o,c=c*m+f*o,u=u*m+g*o,d=d*m+v*o;const _=1/Math.sqrt(l*l+c*c+u*u+d*d);l*=_,c*=_,u*=_,d*=_}}t[e]=l,t[e+1]=c,t[e+2]=u,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,s,r,a){const o=n[s],l=n[s+1],c=n[s+2],u=n[s+3],d=r[a],h=r[a+1],f=r[a+2],g=r[a+3];return t[e]=o*g+u*d+l*f-c*h,t[e+1]=l*g+u*h+c*d-o*f,t[e+2]=c*g+u*f+o*h-l*d,t[e+3]=u*g-o*d-l*h-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),u=o(s/2),d=o(r/2),h=l(n/2),f=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=h*u*d+c*f*g,this._y=c*f*d-h*u*g,this._z=c*u*g+h*f*d,this._w=c*u*d-h*f*g;break;case"YXZ":this._x=h*u*d+c*f*g,this._y=c*f*d-h*u*g,this._z=c*u*g-h*f*d,this._w=c*u*d+h*f*g;break;case"ZXY":this._x=h*u*d-c*f*g,this._y=c*f*d+h*u*g,this._z=c*u*g+h*f*d,this._w=c*u*d-h*f*g;break;case"ZYX":this._x=h*u*d-c*f*g,this._y=c*f*d+h*u*g,this._z=c*u*g-h*f*d,this._w=c*u*d+h*f*g;break;case"YZX":this._x=h*u*d+c*f*g,this._y=c*f*d+h*u*g,this._z=c*u*g-h*f*d,this._w=c*u*d-h*f*g;break;case"XZY":this._x=h*u*d-c*f*g,this._y=c*f*d-h*u*g,this._z=c*u*g+h*f*d,this._w=c*u*d+h*f*g;break;default:se("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],u=e[6],d=e[10],h=n+o+d;if(h>0){const f=.5/Math.sqrt(h+1);this._w=.25/f,this._x=(u-l)*f,this._y=(r-c)*f,this._z=(a-s)*f}else if(n>o&&n>d){const f=2*Math.sqrt(1+n-o-d);this._w=(u-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+c)/f}else if(o>d){const f=2*Math.sqrt(1+o-n-d);this._w=(r-c)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+u)/f}else{const f=2*Math.sqrt(1+d-n-o);this._w=(a-s)/f,this._x=(r+c)/f,this._y=(l+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(de(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,u=e._w;return this._x=n*u+a*o+s*c-r*l,this._y=s*u+a*l+r*o-n*c,this._z=r*u+a*c+n*l-s*o,this._w=a*u-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){const c=Math.acos(o),u=Math.sin(c);l=Math.sin(l*c)/u,e=Math.sin(e*c)/u,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const fl=class fl{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(yl.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(yl.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){const e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),u=2*(o*e-r*s),d=2*(r*n-a*e);return this.x=e+l*c+a*d-o*u,this.y=n+l*u+o*c-r*d,this.z=s+l*d+r*u-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=de(this.x,t.x,e.x),this.y=de(this.y,t.y,e.y),this.z=de(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=de(this.x,t,e),this.y=de(this.y,t,e),this.z=de(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(de(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return ua.copy(this).projectOnVector(t),this.sub(ua)}reflect(t){return this.sub(ua.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(de(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};fl.prototype.isVector3=!0;let U=fl;const ua=new U,yl=new ls,dl=class dl{constructor(t,e,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){const u=this.elements;return u[0]=t,u[1]=s,u[2]=o,u[3]=e,u[4]=r,u[5]=l,u[6]=n,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],u=n[4],d=n[7],h=n[2],f=n[5],g=n[8],v=s[0],p=s[3],m=s[6],_=s[1],y=s[4],M=s[7],w=s[2],A=s[5],x=s[8];return r[0]=a*v+o*_+l*w,r[3]=a*p+o*y+l*A,r[6]=a*m+o*M+l*x,r[1]=c*v+u*_+d*w,r[4]=c*p+u*y+d*A,r[7]=c*m+u*M+d*x,r[2]=h*v+f*_+g*w,r[5]=h*p+f*y+g*A,r[8]=h*m+f*M+g*x,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8];return e*a*u-e*o*c-n*r*u+n*o*l+s*r*c-s*a*l}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8],d=u*a-o*c,h=o*l-u*r,f=c*r-a*l,g=e*d+n*h+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/g;return t[0]=d*v,t[1]=(s*c-u*n)*v,t[2]=(o*n-s*a)*v,t[3]=h*v,t[4]=(u*e-s*l)*v,t[5]=(s*r-o*e)*v,t[6]=f*v,t[7]=(n*l-c*e)*v,t[8]=(a*e-n*r)*v,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){const l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return Nr("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(ha.makeScale(t,e)),this}rotate(t){return Nr("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(ha.makeRotation(-t)),this}translate(t,e){return Nr("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(ha.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};dl.prototype.isMatrix3=!0;let oe=dl;const ha=new oe,bl=new oe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),El=new oe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function ef(){const i={enabled:!0,workingColorSpace:zr,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Ae&&(s.r=$n(s.r),s.g=$n(s.g),s.b=$n(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Ae&&(s.r=ts(s.r),s.g=ts(s.g),s.b=ts(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===si?kr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[zr]:{primaries:t,whitePoint:n,transfer:kr,toXYZ:bl,fromXYZ:El,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Je},outputColorSpaceConfig:{drawingBufferColorSpace:Je}},[Je]:{primaries:t,whitePoint:n,transfer:Ae,toXYZ:bl,fromXYZ:El,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Je}}}),i}const ve=ef();function $n(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ts(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let Ci;class nf{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Ci===void 0&&(Ci=Gr("canvas")),Ci.width=t.width,Ci.height=t.height;const s=Ci.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Ci}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Gr("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=$n(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor($n(e[n]/255)*255):e[n]=$n(e[n]);return{data:e,width:t.width,height:t.height}}else return se("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let sf=0;class Qo{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:sf++}),this.uuid=Jn(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(fa(s[a].image)):r.push(fa(s[a]))}else r=fa(s);n.url=r}return e||(t.images[this.uuid]=n),n}}function fa(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?nf.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(se("Texture: Unable to serialize Texture."),{})}let rf=0;const da=new U;class sn extends yi{constructor(t=sn.DEFAULT_IMAGE,e=sn.DEFAULT_MAPPING,n=qn,s=qn,r=fn,a=ri,o=Fn,l=vn,c=sn.DEFAULT_ANISOTROPY,u=si){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:rf++}),this.uuid=Jn(),this.name="",this.source=new Qo(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Et(0,0),this.repeat=new Et(1,1),this.center=new Et(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new oe,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(da).x}get height(){return this.source.getSize(da).y}get depth(){return this.source.getSize(da).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const n=t[e];if(n===void 0){se(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){se(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Jc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Us:t.x=t.x-Math.floor(t.x);break;case qn:t.x=t.x<0?0:1;break;case ja:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Us:t.y=t.y-Math.floor(t.y);break;case qn:t.y=t.y<0?0:1;break;case ja:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}sn.DEFAULT_IMAGE=null;sn.DEFAULT_MAPPING=Jc;sn.DEFAULT_ANISOTROPY=1;const pl=class pl{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r;const l=t.elements,c=l[0],u=l[4],d=l[8],h=l[1],f=l[5],g=l[9],v=l[2],p=l[6],m=l[10];if(Math.abs(u-h)<.01&&Math.abs(d-v)<.01&&Math.abs(g-p)<.01){if(Math.abs(u+h)<.1&&Math.abs(d+v)<.1&&Math.abs(g+p)<.1&&Math.abs(c+f+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const y=(c+1)/2,M=(f+1)/2,w=(m+1)/2,A=(u+h)/4,x=(d+v)/4,b=(g+p)/4;return y>M&&y>w?y<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(y),s=A/n,r=x/n):M>w?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=A/s,r=b/s):w<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(w),n=x/r,s=b/r),this.set(n,s,r,e),this}let _=Math.sqrt((p-g)*(p-g)+(d-v)*(d-v)+(h-u)*(h-u));return Math.abs(_)<.001&&(_=1),this.x=(p-g)/_,this.y=(d-v)/_,this.z=(h-u)/_,this.w=Math.acos((c+f+m-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=de(this.x,t.x,e.x),this.y=de(this.y,t.y,e.y),this.z=de(this.z,t.z,e.z),this.w=de(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=de(this.x,t,e),this.y=de(this.y,t,e),this.z=de(this.z,t,e),this.w=de(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(de(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};pl.prototype.isVector4=!0;let De=pl;class af extends yi{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:fn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new De(0,0,t,e),this.scissorTest=!1,this.viewport=new De(0,0,t,e),this.textures=[];const s=n.count;for(let r=0;r<s;r++)this.textures[r]=new sn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){const e={minFilter:fn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const s=Object.assign({},t.textures[e].image);this.textures[e].source=new Qo(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){const e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class On extends af{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class cu extends sn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=je,this.minFilter=je,this.wrapR=qn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class of extends sn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=je,this.minFilter=je,this.wrapR=qn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}}const Zr=class Zr{constructor(t,e,n,s,r,a,o,l,c,u,d,h,f,g,v,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,u,d,h,f,g,v,p)}set(t,e,n,s,r,a,o,l,c,u,d,h,f,g,v,p){const m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=u,m[10]=d,m[14]=h,m[3]=f,m[7]=g,m[11]=v,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Zr().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();const e=this.elements,n=t.elements,s=1/Pi.setFromMatrixColumn(t,0).length(),r=1/Pi.setFromMatrixColumn(t,1).length(),a=1/Pi.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){const h=a*u,f=a*d,g=o*u,v=o*d;e[0]=l*u,e[4]=-l*d,e[8]=c,e[1]=f+g*c,e[5]=h-v*c,e[9]=-o*l,e[2]=v-h*c,e[6]=g+f*c,e[10]=a*l}else if(t.order==="YXZ"){const h=l*u,f=l*d,g=c*u,v=c*d;e[0]=h+v*o,e[4]=g*o-f,e[8]=a*c,e[1]=a*d,e[5]=a*u,e[9]=-o,e[2]=f*o-g,e[6]=v+h*o,e[10]=a*l}else if(t.order==="ZXY"){const h=l*u,f=l*d,g=c*u,v=c*d;e[0]=h-v*o,e[4]=-a*d,e[8]=g+f*o,e[1]=f+g*o,e[5]=a*u,e[9]=v-h*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){const h=a*u,f=a*d,g=o*u,v=o*d;e[0]=l*u,e[4]=g*c-f,e[8]=h*c+v,e[1]=l*d,e[5]=v*c+h,e[9]=f*c-g,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){const h=a*l,f=a*c,g=o*l,v=o*c;e[0]=l*u,e[4]=v-h*d,e[8]=g*d+f,e[1]=d,e[5]=a*u,e[9]=-o*u,e[2]=-c*u,e[6]=f*d+g,e[10]=h-v*d}else if(t.order==="XZY"){const h=a*l,f=a*c,g=o*l,v=o*c;e[0]=l*u,e[4]=-d,e[8]=c*u,e[1]=h*d+v,e[5]=a*u,e[9]=f*d-g,e[2]=g*d-f,e[6]=o*u,e[10]=v*d+h}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(lf,t,cf)}lookAt(t,e,n){const s=this.elements;return mn.subVectors(t,e),mn.lengthSq()===0&&(mn.z=1),mn.normalize(),Kn.crossVectors(n,mn),Kn.lengthSq()===0&&(Math.abs(n.z)===1?mn.x+=1e-4:mn.z+=1e-4,mn.normalize(),Kn.crossVectors(n,mn)),Kn.normalize(),Qs.crossVectors(mn,Kn),s[0]=Kn.x,s[4]=Qs.x,s[8]=mn.x,s[1]=Kn.y,s[5]=Qs.y,s[9]=mn.y,s[2]=Kn.z,s[6]=Qs.z,s[10]=mn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],u=n[1],d=n[5],h=n[9],f=n[13],g=n[2],v=n[6],p=n[10],m=n[14],_=n[3],y=n[7],M=n[11],w=n[15],A=s[0],x=s[4],b=s[8],I=s[12],C=s[1],P=s[5],N=s[9],Z=s[13],D=s[2],W=s[6],$=s[10],V=s[14],at=s[3],Q=s[7],st=s[11],mt=s[15];return r[0]=a*A+o*C+l*D+c*at,r[4]=a*x+o*P+l*W+c*Q,r[8]=a*b+o*N+l*$+c*st,r[12]=a*I+o*Z+l*V+c*mt,r[1]=u*A+d*C+h*D+f*at,r[5]=u*x+d*P+h*W+f*Q,r[9]=u*b+d*N+h*$+f*st,r[13]=u*I+d*Z+h*V+f*mt,r[2]=g*A+v*C+p*D+m*at,r[6]=g*x+v*P+p*W+m*Q,r[10]=g*b+v*N+p*$+m*st,r[14]=g*I+v*Z+p*V+m*mt,r[3]=_*A+y*C+M*D+w*at,r[7]=_*x+y*P+M*W+w*Q,r[11]=_*b+y*N+M*$+w*st,r[15]=_*I+y*Z+M*V+w*mt,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],u=t[2],d=t[6],h=t[10],f=t[14],g=t[3],v=t[7],p=t[11],m=t[15],_=l*f-c*h,y=o*f-c*d,M=o*h-l*d,w=a*f-c*u,A=a*h-l*u,x=a*d-o*u;return e*(v*_-p*y+m*M)-n*(g*_-p*w+m*A)+s*(g*y-v*w+m*x)-r*(g*M-v*A+p*x)}determinantAffine(){const t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],u=t[10];return e*(a*u-o*c)-n*(r*u-o*l)+s*(r*c-a*l)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8],d=t[9],h=t[10],f=t[11],g=t[12],v=t[13],p=t[14],m=t[15],_=e*o-n*a,y=e*l-s*a,M=e*c-r*a,w=n*l-s*o,A=n*c-r*o,x=s*c-r*l,b=u*v-d*g,I=u*p-h*g,C=u*m-f*g,P=d*p-h*v,N=d*m-f*v,Z=h*m-f*p,D=_*Z-y*N+M*P+w*C-A*I+x*b;if(D===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const W=1/D;return t[0]=(o*Z-l*N+c*P)*W,t[1]=(s*N-n*Z-r*P)*W,t[2]=(v*x-p*A+m*w)*W,t[3]=(h*A-d*x-f*w)*W,t[4]=(l*C-a*Z-c*I)*W,t[5]=(e*Z-s*C+r*I)*W,t[6]=(p*M-g*x-m*y)*W,t[7]=(u*x-h*M+f*y)*W,t[8]=(a*N-o*C+c*b)*W,t[9]=(n*C-e*N-r*b)*W,t[10]=(g*A-v*M+m*_)*W,t[11]=(d*M-u*A-f*_)*W,t[12]=(o*I-a*P-l*b)*W,t[13]=(e*P-n*I+s*b)*W,t[14]=(v*y-g*w-p*_)*W,t[15]=(u*w-d*y+h*_)*W,this}scale(t){const e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,u=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,u*o+n,u*l-s*a,0,c*l-s*o,u*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){const s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,u=a+a,d=o+o,h=r*c,f=r*u,g=r*d,v=a*u,p=a*d,m=o*d,_=l*c,y=l*u,M=l*d,w=n.x,A=n.y,x=n.z;return s[0]=(1-(v+m))*w,s[1]=(f+M)*w,s[2]=(g-y)*w,s[3]=0,s[4]=(f-M)*A,s[5]=(1-(h+m))*A,s[6]=(p+_)*A,s[7]=0,s[8]=(g+y)*x,s[9]=(p-_)*x,s[10]=(1-(h+v))*x,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){const s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];const r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=Pi.set(s[0],s[1],s[2]).length();const o=Pi.set(s[4],s[5],s[6]).length(),l=Pi.set(s[8],s[9],s[10]).length();r<0&&(a=-a),wn.copy(this);const c=1/a,u=1/o,d=1/l;return wn.elements[0]*=c,wn.elements[1]*=c,wn.elements[2]*=c,wn.elements[4]*=u,wn.elements[5]*=u,wn.elements[6]*=u,wn.elements[8]*=d,wn.elements[9]*=d,wn.elements[10]*=d,e.setFromRotationMatrix(wn),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,s,r,a,o=Ln,l=!1){const c=this.elements,u=2*r/(e-t),d=2*r/(n-s),h=(e+t)/(e-t),f=(n+s)/(n-s);let g,v;if(l)g=r/(a-r),v=a*r/(a-r);else if(o===Ln)g=-(a+r)/(a-r),v=-2*a*r/(a-r);else if(o===Os)g=-a/(a-r),v=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=d,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=Ln,l=!1){const c=this.elements,u=2/(e-t),d=2/(n-s),h=-(e+t)/(e-t),f=-(n+s)/(n-s);let g,v;if(l)g=1/(a-r),v=a/(a-r);else if(o===Ln)g=-2/(a-r),v=-(a+r)/(a-r);else if(o===Os)g=-1/(a-r),v=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=0,c[12]=h,c[1]=0,c[5]=d,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=g,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};Zr.prototype.isMatrix4=!0;let Re=Zr;const Pi=new U,wn=new Re,lf=new U(0,0,0),cf=new U(1,1,1),Kn=new U,Qs=new U,mn=new U,wl=new Re,Al=new ls;class Zn{constructor(t=0,e=0,n=0,s=Zn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],u=s[9],d=s[2],h=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(de(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-de(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(de(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-de(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(h,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(de(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-de(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,f),this._y=0);break;default:se("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return wl.makeRotationFromQuaternion(t),this.setFromRotationMatrix(wl,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Al.setFromEuler(this),this.setFromQuaternion(Al,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Zn.DEFAULT_ORDER="XYZ";class uu{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let uf=0;const Tl=new U,Li=new ls,Gn=new Re,js=new U,fs=new U,hf=new U,ff=new ls,Rl=new U(1,0,0),Cl=new U(0,1,0),Pl=new U(0,0,1),Ll={type:"added"},df={type:"removed"},Ni={type:"childadded",child:null},pa={type:"childremoved",child:null};class Pe extends yi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:uf++}),this.uuid=Jn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Pe.DEFAULT_UP.clone();const t=new U,e=new Zn,n=new ls,s=new U(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Re},normalMatrix:{value:new oe}}),this.matrix=new Re,this.matrixWorld=new Re,this.matrixAutoUpdate=Pe.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Pe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new uu,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Li.setFromAxisAngle(t,e),this.quaternion.multiply(Li),this}rotateOnWorldAxis(t,e){return Li.setFromAxisAngle(t,e),this.quaternion.premultiply(Li),this}rotateX(t){return this.rotateOnAxis(Rl,t)}rotateY(t){return this.rotateOnAxis(Cl,t)}rotateZ(t){return this.rotateOnAxis(Pl,t)}translateOnAxis(t,e){return Tl.copy(t).applyQuaternion(this.quaternion),this.position.add(Tl.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Rl,t)}translateY(t){return this.translateOnAxis(Cl,t)}translateZ(t){return this.translateOnAxis(Pl,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Gn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?js.copy(t):js.set(t,e,n);const s=this.parent;this.updateWorldMatrix(!0,!1),fs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Gn.lookAt(fs,js,this.up):Gn.lookAt(js,fs,this.up),this.quaternion.setFromRotationMatrix(Gn),s&&(Gn.extractRotation(s.matrixWorld),Li.setFromRotationMatrix(Gn),this.quaternion.premultiply(Li.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Se("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Ll),Ni.child=t,this.dispatchEvent(Ni),Ni.child=null):Se("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(df),pa.child=t,this.dispatchEvent(pa),pa.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Gn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Gn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Gn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Ll),Ni.child=t,this.dispatchEvent(Ni),Ni.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){const a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(fs,t,hf),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(fs,ff,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const t=this.pivot;if(t!==null){const e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){const s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){const r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){const d=l[c];r(t.shapes,d)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){const o=a(t.geometries),l=a(t.materials),c=a(t.textures),u=a(t.images),d=a(t.shapes),h=a(t.skeletons),f=a(t.animations),g=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),d.length>0&&(n.shapes=d),h.length>0&&(n.skeletons=h),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(o){const l=[];for(const c in o){const u=o[c];delete u.metadata,l.push(u)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}Pe.DEFAULT_UP=new U(0,1,0);Pe.DEFAULT_MATRIX_AUTO_UPDATE=!0;Pe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class Ne extends Pe{constructor(){super(),this.isGroup=!0,this.type="Group"}}const pf={type:"move"};class ma{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ne,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ne,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ne,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(const v of t.hand.values()){const p=e.getJointPose(v,n),m=this._getHandJoint(c,v);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}const u=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],h=u.position.distanceTo(d.position),f=.02,g=.005;c.inputState.pinching&&h>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&h<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(pf)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new Ne;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}const hu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Qn={h:0,s:0,l:0},tr={h:0,s:0,l:0};function ga(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class Kt{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Je){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ve.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=ve.workingColorSpace){return this.r=t,this.g=e,this.b=n,ve.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=ve.workingColorSpace){if(t=Zo(t,1),e=de(e,0,1),n=de(n,0,1),e===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=ga(a,r,t+1/3),this.g=ga(a,r,t),this.b=ga(a,r,t-1/3)}return ve.colorSpaceToWorking(this,s),this}setStyle(t,e=Je){function n(r){r!==void 0&&parseFloat(r)<1&&se("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:se("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);se("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Je){const n=hu[t.toLowerCase()];return n!==void 0?this.setHex(n,e):se("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=$n(t.r),this.g=$n(t.g),this.b=$n(t.b),this}copyLinearToSRGB(t){return this.r=ts(t.r),this.g=ts(t.g),this.b=ts(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Je){return ve.workingToColorSpace(en.copy(this),t),Math.round(de(en.r*255,0,255))*65536+Math.round(de(en.g*255,0,255))*256+Math.round(de(en.b*255,0,255))}getHexString(t=Je){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ve.workingColorSpace){ve.workingToColorSpace(en.copy(this),e);const n=en.r,s=en.g,r=en.b,a=Math.max(n,s,r),o=Math.min(n,s,r);let l,c;const u=(o+a)/2;if(o===a)l=0,c=0;else{const d=a-o;switch(c=u<=.5?d/(a+o):d/(2-a-o),a){case n:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-n)/d+2;break;case r:l=(n-s)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=u,t}getRGB(t,e=ve.workingColorSpace){return ve.workingToColorSpace(en.copy(this),e),t.r=en.r,t.g=en.g,t.b=en.b,t}getStyle(t=Je){ve.workingToColorSpace(en.copy(this),t);const e=en.r,n=en.g,s=en.b;return t!==Je?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Qn),this.setHSL(Qn.h+t,Qn.s+e,Qn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Qn),t.getHSL(tr);const n=Cs(Qn.h,tr.h,e),s=Cs(Qn.s,tr.s,e),r=Cs(Qn.l,tr.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const en=new Kt;Kt.NAMES=hu;class jo{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Kt(t),this.near=e,this.far=n}clone(){return new jo(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class mf extends Pe{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Zn,this.environmentIntensity=1,this.environmentRotation=new Zn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}}const An=new U,Hn=new U,_a=new U,Vn=new U,Ii=new U,Di=new U,Nl=new U,va=new U,xa=new U,Ma=new U,Sa=new De,ya=new De,ba=new De;class Sn{constructor(t=new U,e=new U,n=new U){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),An.subVectors(t,e),s.cross(An);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){An.subVectors(s,e),Hn.subVectors(n,e),_a.subVectors(t,e);const a=An.dot(An),o=An.dot(Hn),l=An.dot(_a),c=Hn.dot(Hn),u=Hn.dot(_a),d=a*c-o*o;if(d===0)return r.set(0,0,0),null;const h=1/d,f=(c*l-o*u)*h,g=(a*u-o*l)*h;return r.set(1-f-g,g,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Vn)===null?!1:Vn.x>=0&&Vn.y>=0&&Vn.x+Vn.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,Vn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Vn.x),l.addScaledVector(a,Vn.y),l.addScaledVector(o,Vn.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return Sa.setScalar(0),ya.setScalar(0),ba.setScalar(0),Sa.fromBufferAttribute(t,e),ya.fromBufferAttribute(t,n),ba.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Sa,r.x),a.addScaledVector(ya,r.y),a.addScaledVector(ba,r.z),a}static isFrontFacing(t,e,n,s){return An.subVectors(n,e),Hn.subVectors(t,e),An.cross(Hn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return An.subVectors(this.c,this.b),Hn.subVectors(this.a,this.b),An.cross(Hn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Sn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return Sn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return Sn.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return Sn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Sn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,s=this.b,r=this.c;let a,o;Ii.subVectors(s,n),Di.subVectors(r,n),va.subVectors(t,n);const l=Ii.dot(va),c=Di.dot(va);if(l<=0&&c<=0)return e.copy(n);xa.subVectors(t,s);const u=Ii.dot(xa),d=Di.dot(xa);if(u>=0&&d<=u)return e.copy(s);const h=l*d-u*c;if(h<=0&&l>=0&&u<=0&&l-u>0)return a=l/(l-u),e.copy(n).addScaledVector(Ii,a);Ma.subVectors(t,r);const f=Ii.dot(Ma),g=Di.dot(Ma);if(g>=0&&f<=g)return e.copy(r);const v=f*c-l*g;if(v<=0&&c>=0&&g<=0)return o=c/(c-g),e.copy(n).addScaledVector(Di,o);const p=u*g-f*d;if(p<=0&&d-u>=0&&f-g>=0)return Nl.subVectors(r,s),o=(d-u)/(d-u+(f-g)),e.copy(s).addScaledVector(Nl,o);const m=1/(p+v+h);return a=v*m,o=h*m,e.copy(n).addScaledVector(Ii,a).addScaledVector(Di,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}class bi{constructor(t=new U(1/0,1/0,1/0),e=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Tn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Tn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=Tn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Tn):Tn.fromBufferAttribute(r,a),Tn.applyMatrix4(t.matrixWorld),this.expandByPoint(Tn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),er.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),er.copy(n.boundingBox)),er.applyMatrix4(t.matrixWorld),this.union(er)}const s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Tn),Tn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(ds),nr.subVectors(this.max,ds),Ui.subVectors(t.a,ds),Fi.subVectors(t.b,ds),Oi.subVectors(t.c,ds),jn.subVectors(Fi,Ui),ti.subVectors(Oi,Fi),hi.subVectors(Ui,Oi);let e=[0,-jn.z,jn.y,0,-ti.z,ti.y,0,-hi.z,hi.y,jn.z,0,-jn.x,ti.z,0,-ti.x,hi.z,0,-hi.x,-jn.y,jn.x,0,-ti.y,ti.x,0,-hi.y,hi.x,0];return!Ea(e,Ui,Fi,Oi,nr)||(e=[1,0,0,0,1,0,0,0,1],!Ea(e,Ui,Fi,Oi,nr))?!1:(ir.crossVectors(jn,ti),e=[ir.x,ir.y,ir.z],Ea(e,Ui,Fi,Oi,nr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Tn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Tn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Wn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Wn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Wn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Wn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Wn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Wn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Wn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Wn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Wn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const Wn=[new U,new U,new U,new U,new U,new U,new U,new U],Tn=new U,er=new bi,Ui=new U,Fi=new U,Oi=new U,jn=new U,ti=new U,hi=new U,ds=new U,nr=new U,ir=new U,fi=new U;function Ea(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){fi.fromArray(i,r);const o=s.x*Math.abs(fi.x)+s.y*Math.abs(fi.y)+s.z*Math.abs(fi.z),l=t.dot(fi),c=e.dot(fi),u=n.dot(fi);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}const ze=new U,sr=new Et;let gf=0;class pn extends yi{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:gf++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=au,this.updateRanges=[],this.gpuType=Pn,this.version=0,this._normalizationScale=t!==void 0?Jr(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)sr.fromBufferAttribute(this,e),sr.applyMatrix3(t),this.setXY(e,sr.x,sr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)ze.fromBufferAttribute(this,e),ze.applyMatrix3(t),this.setXYZ(e,ze.x,ze.y,ze.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)ze.fromBufferAttribute(this,e),ze.applyMatrix4(t),this.setXYZ(e,ze.x,ze.y,ze.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)ze.fromBufferAttribute(this,e),ze.applyNormalMatrix(t),this.setXYZ(e,ze.x,ze.y,ze.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)ze.fromBufferAttribute(this,e),ze.transformDirection(t),this.setXYZ(e,ze.x,ze.y,ze.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){const e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Jo(t,this.array)}_normalize(t){const e=this._normalizationScale;return e!==void 0?Math.round(t*e):Ko(t,this.array)}}class fu extends pn{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class du extends pn{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class me extends pn{constructor(t,e,n){super(new Float32Array(t),e,n)}}const _f=new bi,ps=new U,wa=new U;class Xs{constructor(t=new U,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):_f.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ps.subVectors(t,this.center);const e=ps.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(ps,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(wa.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ps.copy(t.center).add(wa)),this.expandByPoint(ps.copy(t.center).sub(wa))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}let vf=0;const xn=new Re,Aa=new Pe,Bi=new U,gn=new bi,ms=new bi,Ye=new U;class ke extends yi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:vf++}),this.uuid=Jn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Fh(t)?du:fu)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new oe().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return xn.makeRotationFromQuaternion(t),this.applyMatrix4(xn),this}rotateX(t){return xn.makeRotationX(t),this.applyMatrix4(xn),this}rotateY(t){return xn.makeRotationY(t),this.applyMatrix4(xn),this}rotateZ(t){return xn.makeRotationZ(t),this.applyMatrix4(xn),this}translate(t,e,n){return xn.makeTranslation(t,e,n),this.applyMatrix4(xn),this}scale(t,e,n){return xn.makeScale(t,e,n),this.applyMatrix4(xn),this}lookAt(t){return Aa.lookAt(t),Aa.updateMatrix(),this.applyMatrix4(Aa.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Bi).negate(),this.translate(Bi.x,Bi.y,Bi.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let s=0,r=t.length;s<r;s++){const a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new me(n,3))}else{const n=Math.min(t.length,e.count);for(let s=0;s<n;s++){const r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&se("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new bi);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Se("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){const r=e[n];gn.setFromBufferAttribute(r),this.morphTargetsRelative?(Ye.addVectors(this.boundingBox.min,gn.min),this.boundingBox.expandByPoint(Ye),Ye.addVectors(this.boundingBox.max,gn.max),this.boundingBox.expandByPoint(Ye)):(this.boundingBox.expandByPoint(gn.min),this.boundingBox.expandByPoint(gn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Se('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Xs);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Se("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(t){const n=this.boundingSphere.center;if(gn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){const o=e[r];ms.setFromBufferAttribute(o),this.morphTargetsRelative?(Ye.addVectors(gn.min,ms.min),gn.expandByPoint(Ye),Ye.addVectors(gn.max,ms.max),gn.expandByPoint(Ye)):(gn.expandByPoint(ms.min),gn.expandByPoint(ms.max))}gn.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)Ye.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Ye));if(e)for(let r=0,a=e.length;r<a;r++){const o=e[r],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)Ye.fromBufferAttribute(o,c),l&&(Bi.fromBufferAttribute(t,c),Ye.add(Bi)),s=Math.max(s,n.distanceToSquared(Ye))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Se('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Se("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,s=e.normal,r=e.uv;let a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new pn(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));const o=[],l=[],c=new Uint8Array(n.count);for(let I=0;I<n.count;I++)o[I]=new U,l[I]=new U;const u=new U,d=new U,h=new U,f=new Et,g=new Et,v=new Et,p=new U,m=new U;function _(I,C,P){c[I]=c[C]=c[P]=1,u.fromBufferAttribute(n,I),d.fromBufferAttribute(n,C),h.fromBufferAttribute(n,P),f.fromBufferAttribute(r,I),g.fromBufferAttribute(r,C),v.fromBufferAttribute(r,P),d.sub(u),h.sub(u),g.sub(f),v.sub(f);const N=1/(g.x*v.y-v.x*g.y);isFinite(N)&&(p.copy(d).multiplyScalar(v.y).addScaledVector(h,-g.y).multiplyScalar(N),m.copy(h).multiplyScalar(g.x).addScaledVector(d,-v.x).multiplyScalar(N),o[I].add(p),o[C].add(p),o[P].add(p),l[I].add(m),l[C].add(m),l[P].add(m))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let I=0,C=y.length;I<C;++I){const P=y[I],N=P.start,Z=P.count;for(let D=N,W=N+Z;D<W;D+=3)_(t.getX(D+0),t.getX(D+1),t.getX(D+2))}const M=new U,w=new U,A=new U,x=new U;function b(I){A.fromBufferAttribute(s,I),x.copy(A);const C=o[I];M.copy(C),M.sub(A.multiplyScalar(A.dot(C))).normalize(),w.crossVectors(x,C);const N=w.dot(l[I])<0?-1:1;a.setXYZW(I,M.x,M.y,M.z,N)}for(let I=0,C=n.count;I<C;++I)c[I]&&b(I);this._transformed=!0}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new pn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let h=0,f=n.count;h<f;h++)n.setXYZ(h,0,0,0);const s=new U,r=new U,a=new U,o=new U,l=new U,c=new U,u=new U,d=new U;if(t)for(let h=0,f=t.count;h<f;h+=3){const g=t.getX(h+0),v=t.getX(h+1),p=t.getX(h+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,v),a.fromBufferAttribute(e,p),u.subVectors(a,r),d.subVectors(s,r),u.cross(d),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,p),o.add(u),l.add(u),c.add(u),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let h=0,f=e.count;h<f;h+=3)s.fromBufferAttribute(e,h+0),r.fromBufferAttribute(e,h+1),a.fromBufferAttribute(e,h+2),u.subVectors(a,r),d.subVectors(s,r),u.cross(d),n.setXYZ(h+0,u.x,u.y,u.z),n.setXYZ(h+1,u.x,u.y,u.z),n.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ye.fromBufferAttribute(t,e),Ye.normalize(),t.setXYZ(e,Ye.x,Ye.y,Ye.z)}toNonIndexed(){function t(o,l){const c=o.array,u=o.itemSize,d=o.normalized,h=new c.constructor(l.length*u);let f=0,g=0;for(let v=0,p=l.length;v<p;v++){o.isInterleavedBufferAttribute?f=l[v]*o.data.stride+o.offset:f=l[v]*u;for(let m=0;m<u;m++)h[g++]=c[f++]}return new pn(h,u,d)}if(this.index===null)return se("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new ke,n=this.index.array,s=this.attributes;for(const o in s){const l=s[o],c=t(l,n);e.setAttribute(o,c)}const r=this.morphAttributes;for(const o in r){const l=[],c=r[o];for(let u=0,d=c.length;u<d;u++){const h=c[u],f=t(h,n);l.push(f)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const c=n[l];t.data.attributes[l]=c.toJSON(t.data)}const s={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],u=[];for(let d=0,h=c.length;d<h;d++){const f=c[d];u.push(f.toJSON(t.data))}u.length>0&&(s[l]=u,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone());const s=t.attributes;for(const c in s){const u=s[c];this.setAttribute(c,u.clone(e))}const r=t.morphAttributes;for(const c in r){const u=[],d=r[c];for(let h=0,f=d.length;h<f;h++)u.push(d[h].clone(e));this.morphAttributes[c]=u}this.morphTargetsRelative=t.morphTargetsRelative;const a=t.groups;for(let c=0,u=a.length;c<u;c++){const d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}const o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}class xf{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=au,this.updateRanges=[],this.version=0,this.uuid=Jn()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});const e=Il(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);const n=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});const e=Il(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));const n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}}function Il(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=Jn()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}const on=new U;class Vr{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s,this._normalizationScale=t!==void 0?Jr(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)on.fromBufferAttribute(this,e),on.applyMatrix4(t),this.setXYZ(e,on.x,on.y,on.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)on.fromBufferAttribute(this,e),on.applyNormalMatrix(t),this.setXYZ(e,on.x,on.y,on.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)on.fromBufferAttribute(this,e),on.transformDirection(t),this.setXYZ(e,on.x,on.y,on.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){Hr("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new pn(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new Vr(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){Hr("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){const e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Jo(t,this.data.array)}_normalize(t){const e=this._normalizationScale;return e!==void 0?Math.round(t*e):Ko(t,this.data.array)}}const Ta=new U,Mf=new U,Sf=new oe;class ii{constructor(t=new U(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const s=Ta.subVectors(n,e).cross(Mf.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){const s=t.delta(Ta),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||Sf.getNormalMatrix(t),s=this.coplanarPoint(Ta).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}}let yf=0;class Ei extends yi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:yf++}),this.uuid=Jn(),this.name="",this.type="Material",this.blending=Ts,this.side=gi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Hc,this.blendDst=Vc,this.blendEquation=$i,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Kt(0,0,0),this.blendAlpha=0,this.depthFunc=Is,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ph,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ca,this.stencilZFail=ca,this.stencilZPass=ca,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){se(`Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){se(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const a=[];for(const o in r){const l=r[o];delete l.metadata,a.push(l)}return a}if(e){const r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Kt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new ii().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Et().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Et().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class pu extends Ei{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Kt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let zi;const gs=new U,ki=new U,Gi=new U,Hi=new Et,_s=new Et,mu=new Re,rr=new U,vs=new U,ar=new U,Dl=new Et,Ra=new Et,Ul=new Et;class bf extends Pe{constructor(t=new pu){if(super(),this.isSprite=!0,this.type="Sprite",zi===void 0){zi=new ke;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new xf(e,5);zi.setIndex([0,1,2,0,2,3]),zi.setAttribute("position",new Vr(n,3,0,!1)),zi.setAttribute("uv",new Vr(n,2,3,!1))}this.geometry=zi,this.material=t,this.center=new Et(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&Se('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),ki.setFromMatrixScale(this.matrixWorld),mu.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Gi.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&ki.multiplyScalar(-Gi.z);const n=this.material.rotation;let s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));const a=this.center;or(rr.set(-.5,-.5,0),Gi,a,ki,s,r),or(vs.set(.5,-.5,0),Gi,a,ki,s,r),or(ar.set(.5,.5,0),Gi,a,ki,s,r),Dl.set(0,0),Ra.set(1,0),Ul.set(1,1);let o=t.ray.intersectTriangle(rr,vs,ar,!1,gs);if(o===null&&(or(vs.set(-.5,.5,0),Gi,a,ki,s,r),Ra.set(0,1),o=t.ray.intersectTriangle(rr,ar,vs,!1,gs),o===null))return;const l=t.ray.origin.distanceTo(gs);l<t.near||l>t.far||e.push({distance:l,point:gs.clone(),uv:Sn.getInterpolation(gs,rr,vs,ar,Dl,Ra,Ul,new Et),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}toJSON(t){const e=super.toJSON(t);return e.object.center=this.center.toArray(),e}}function or(i,t,e,n,s,r){Hi.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(_s.x=r*Hi.x-s*Hi.y,_s.y=s*Hi.x+r*Hi.y):_s.copy(Hi),i.copy(t),i.x+=_s.x,i.y+=_s.y,i.applyMatrix4(mu)}const Xn=new U,Ca=new U,lr=new U,cr=new U;class Ef{constructor(t=new U,e=new U(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Xn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Xn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Xn.copy(this.origin).addScaledVector(this.direction,e),Xn.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Ca.copy(t).add(e).multiplyScalar(.5),lr.copy(e).sub(t).normalize(),cr.copy(this.origin).sub(Ca);const r=t.distanceTo(e)*.5,a=-this.direction.dot(lr),o=cr.dot(this.direction),l=-cr.dot(lr),c=cr.lengthSq(),u=Math.abs(1-a*a);let d,h,f,g;if(u>0)if(d=a*l-o,h=a*o-l,g=r*u,d>=0)if(h>=-g)if(h<=g){const v=1/u;d*=v,h*=v,f=d*(d+a*h+2*o)+h*(a*d+h+2*l)+c}else h=r,d=Math.max(0,-(a*h+o)),f=-d*d+h*(h+2*l)+c;else h=-r,d=Math.max(0,-(a*h+o)),f=-d*d+h*(h+2*l)+c;else h<=-g?(d=Math.max(0,-(-a*r+o)),h=d>0?-r:Math.min(Math.max(-r,-l),r),f=-d*d+h*(h+2*l)+c):h<=g?(d=0,h=Math.min(Math.max(-r,-l),r),f=h*(h+2*l)+c):(d=Math.max(0,-(a*r+o)),h=d>0?r:Math.min(Math.max(-r,-l),r),f=-d*d+h*(h+2*l)+c);else h=a>0?-r:r,d=Math.max(0,-(a*h+o)),f=-d*d+h*(h+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(Ca).addScaledVector(lr,h),f}intersectSphere(t,e){if(t.radius<0)return null;Xn.subVectors(t.center,this.origin);const n=Xn.dot(this.direction),s=Xn.dot(Xn)-n*n,r=t.radius*t.radius;if(s>r)return null;const a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l;const c=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,h=this.origin;return c>=0?(n=(t.min.x-h.x)*c,s=(t.max.x-h.x)*c):(n=(t.max.x-h.x)*c,s=(t.min.x-h.x)*c),u>=0?(r=(t.min.y-h.y)*u,a=(t.max.y-h.y)*u):(r=(t.max.y-h.y)*u,a=(t.min.y-h.y)*u),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(t.min.z-h.z)*d,l=(t.max.z-h.z)*d):(o=(t.max.z-h.z)*d,l=(t.min.z-h.z)*d),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Xn)!==null}intersectTriangle(t,e,n,s,r){const a=this.origin,o=this.direction,l=o.x,c=o.y,u=o.z,d=t.x-a.x,h=t.y-a.y,f=t.z-a.z,g=e.x-a.x,v=e.y-a.y,p=e.z-a.z,m=n.x-a.x,_=n.y-a.y,y=n.z-a.z,M=Math.abs(l),w=Math.abs(c),A=Math.abs(u);let x,b,I,C,P,N,Z,D,W,$,V,at;if(M>=w&&M>=A?(I=l,N=d,W=g,at=m,l>=0?(x=c,b=u,C=h,P=f,Z=v,D=p,$=_,V=y):(x=u,b=c,C=f,P=h,Z=p,D=v,$=y,V=_)):w>=A?(I=c,N=h,W=v,at=_,c>=0?(x=u,b=l,C=f,P=d,Z=p,D=g,$=y,V=m):(x=l,b=u,C=d,P=f,Z=g,D=p,$=m,V=y)):(I=u,N=f,W=p,at=y,u>=0?(x=l,b=c,C=d,P=h,Z=g,D=v,$=m,V=_):(x=c,b=l,C=h,P=d,Z=v,D=g,$=_,V=m)),I===0)return null;const Q=x/I,st=b/I,mt=1/I,xt=C-Q*N,St=P-st*N,tt=Z-Q*W,ct=D-st*W,Y=$-Q*at,j=V-st*at,G=Y*ct-j*tt,R=xt*j-St*Y,L=tt*St-ct*xt;if(s){if(G<0||R<0||L<0)return null}else if((G<0||R<0||L<0)&&(G>0||R>0||L>0))return null;const B=G+R+L;if(B===0)return null;const q=mt*(G*N+R*W+L*at);return(B>0?q<0:q>0)?null:this.at(q/B,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class tl extends Ei{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Kt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Zn,this.combine=ko,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Fl=new Re,di=new Ef,ur=new Xs,Ol=new U,hr=new U,fr=new U,dr=new U,Pa=new U,pr=new U,Bl=new U,mr=new U;class He extends Pe{constructor(t=new ke,e=new tl){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);const o=this.morphTargetInfluences;if(r&&o){pr.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const u=o[l],d=r[l];u!==0&&(Pa.fromBufferAttribute(d,t),a?pr.addScaledVector(Pa,u):pr.addScaledVector(Pa.sub(e),u))}e.add(pr)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ur.copy(n.boundingSphere),ur.applyMatrix4(r),di.copy(t.ray).recast(t.near),!(ur.containsPoint(di.origin)===!1&&(di.intersectSphere(ur,Ol)===null||di.origin.distanceToSquared(Ol)>(t.far-t.near)**2))&&(Fl.copy(r).invert(),di.copy(t.ray).applyMatrix4(Fl),!(n.boundingBox!==null&&di.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,di)))}_computeIntersections(t,e,n){let s;const r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,d=r.attributes.normal,h=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,v=h.length;g<v;g++){const p=h[g],m=a[p.materialIndex],_=Math.max(p.start,f.start),y=Math.min(o.count,Math.min(p.start+p.count,f.start+f.count));for(let M=_,w=y;M<w;M+=3){const A=o.getX(M),x=o.getX(M+1),b=o.getX(M+2);s=gr(this,m,t,n,c,u,d,A,x,b),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{const g=Math.max(0,f.start),v=Math.min(o.count,f.start+f.count);for(let p=g,m=v;p<m;p+=3){const _=o.getX(p),y=o.getX(p+1),M=o.getX(p+2);s=gr(this,a,t,n,c,u,d,_,y,M),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,v=h.length;g<v;g++){const p=h[g],m=a[p.materialIndex],_=Math.max(p.start,f.start),y=Math.min(l.count,Math.min(p.start+p.count,f.start+f.count));for(let M=_,w=y;M<w;M+=3){const A=M,x=M+1,b=M+2;s=gr(this,m,t,n,c,u,d,A,x,b),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{const g=Math.max(0,f.start),v=Math.min(l.count,f.start+f.count);for(let p=g,m=v;p<m;p+=3){const _=p,y=p+1,M=p+2;s=gr(this,a,t,n,c,u,d,_,y,M),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}}}function wf(i,t,e,n,s,r,a,o){let l;if(t.side===dn?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===gi,o),l===null)return null;mr.copy(o),mr.applyMatrix4(i.matrixWorld);const c=e.ray.origin.distanceTo(mr);return c<e.near||c>e.far?null:{distance:c,point:mr.clone(),object:i}}function gr(i,t,e,n,s,r,a,o,l,c){i.getVertexPosition(o,hr),i.getVertexPosition(l,fr),i.getVertexPosition(c,dr);const u=wf(i,t,e,n,hr,fr,dr,Bl);if(u){const d=new U;Sn.getBarycoord(Bl,hr,fr,dr,d),s&&(u.uv=Sn.getInterpolatedAttribute(s,o,l,c,d,new Et)),r&&(u.uv1=Sn.getInterpolatedAttribute(r,o,l,c,d,new Et)),a&&(u.normal=Sn.getInterpolatedAttribute(a,o,l,c,d,new U),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));const h={a:o,b:l,c,normal:new U,materialIndex:0};Sn.getNormal(hr,fr,dr,h.normal),u.face=h,u.barycoord=d}return u}class gu extends sn{constructor(t=null,e=1,n=1,s,r,a,o,l,c=je,u=je,d,h){super(null,a,o,l,c,u,s,r,d,h),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class zl extends pn{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const Vi=new Re,kl=new Re,_r=[],Gl=new bi,Af=new Re,xs=new He,Ms=new Xs;class nn extends He{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new zl(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Af)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new bi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Vi),Gl.copy(t.boundingBox).applyMatrix4(Vi),this.boundingBox.union(Gl)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Xs),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Vi),Ms.copy(t.boundingSphere).applyMatrix4(Vi),this.boundingSphere.union(Ms)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){const n=this.matrixWorld,s=this.count;if(xs.geometry=this.geometry,xs.material=this.material,xs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ms.copy(this.boundingSphere),Ms.applyMatrix4(n),t.ray.intersectsSphere(Ms)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Vi),kl.multiplyMatrices(n,Vi),xs.matrixWorld=kl,xs.raycast(t,_r);for(let a=0,o=_r.length;a<o;a++){const l=_r[a];l.instanceId=r,l.object=this,e.push(l)}_r.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new zl(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){const n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new gu(new Float32Array(s*this.count),s,this.count,Xo,Pn));const r=this.morphTexture.source.data.data;let a=0;for(let c=0;c<n.length;c++)a+=n[c];const o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const pi=new Xs,Tf=new Et(.5,.5),vr=new U;class zs{constructor(t=new ii,e=new ii,n=new ii,s=new ii,r=new ii,a=new ii){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){const o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Ln,n=!1){const s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],u=r[4],d=r[5],h=r[6],f=r[7],g=r[8],v=r[9],p=r[10],m=r[11],_=r[12],y=r[13],M=r[14],w=r[15];if(s[0].setComponents(c-a,f-u,m-g,w-_).normalize(),s[1].setComponents(c+a,f+u,m+g,w+_).normalize(),s[2].setComponents(c+o,f+d,m+v,w+y).normalize(),s[3].setComponents(c-o,f-d,m-v,w-y).normalize(),n)s[4].setComponents(l,h,p,M).normalize(),s[5].setComponents(c-l,f-h,m-p,w-M).normalize();else if(s[4].setComponents(c-l,f-h,m-p,w-M).normalize(),e===Ln)s[5].setComponents(c+l,f+h,m+p,w+M).normalize();else if(e===Os)s[5].setComponents(l,h,p,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),pi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),pi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(pi)}intersectsSprite(t){pi.center.set(0,0,0);const e=Tf.distanceTo(t.center);return pi.radius=.7071067811865476+e,pi.applyMatrix4(t.matrixWorld),this.intersectsSphere(pi)}intersectsSphere(t){const e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const s=e[n];if(vr.x=s.normal.x>0?t.max.x:t.min.x,vr.y=s.normal.y>0?t.max.y:t.min.y,vr.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(vr)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const Hl=new Re;class el{constructor(){this.coordinateSystem=Ln,this._frustums=[],this._count=0}setFromArrayCamera(t){const e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){const r=e[s];Hl.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new zs),n[s].setFromProjectionMatrix(Hl,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;const e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new zs),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new el().copy(this)}}class _u extends sn{constructor(t=[],e=es,n,s,r,a,o,l,c,u){super(t,e,n,s,r,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class qs extends sn{constructor(t,e,n,s,r,a,o,l,c){super(t,e,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class is extends sn{constructor(t,e,n=Bn,s,r,a,o=je,l=je,c,u=oi,d=1){if(u!==oi&&u!==ai)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const h={width:t,height:e,depth:d};super(h,s,r,a,o,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Qo(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}}class vu extends is{constructor(t,e=Bn,n=es,s,r,a=je,o=je,l,c=oi){const u={width:t,height:t,depth:1},d=[u,u,u,u,u,u];super(t,t,e,n,s,r,a,o,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}}class xu extends sn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class cs extends ke{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};const o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);const l=[],c=[],u=[],d=[];let h=0,f=0;g("z","y","x",-1,-1,n,e,t,a,r,0),g("z","y","x",1,-1,n,e,-t,a,r,1),g("x","z","y",1,1,t,n,e,s,a,2),g("x","z","y",1,-1,t,n,-e,s,a,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new me(c,3)),this.setAttribute("normal",new me(u,3)),this.setAttribute("uv",new me(d,2));function g(v,p,m,_,y,M,w,A,x,b,I){const C=M/x,P=w/b,N=M/2,Z=w/2,D=A/2,W=x+1,$=b+1;let V=0,at=0;const Q=new U;for(let st=0;st<$;st++){const mt=st*P-Z;for(let xt=0;xt<W;xt++){const St=xt*C-N;Q[v]=St*_,Q[p]=mt*y,Q[m]=D,c.push(Q.x,Q.y,Q.z),Q[v]=0,Q[p]=0,Q[m]=A>0?1:-1,u.push(Q.x,Q.y,Q.z),d.push(xt/x),d.push(1-st/b),V+=1}}for(let st=0;st<b;st++)for(let mt=0;mt<x;mt++){const xt=h+mt+W*st,St=h+mt+W*(st+1),tt=h+(mt+1)+W*(st+1),ct=h+(mt+1)+W*st;l.push(xt,St,ct),l.push(St,tt,ct),at+=6}o.addGroup(f,at,I),f+=at,h+=V}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new cs(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}class Wr extends ke{constructor(t=1,e=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:s,heightSegments:r},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));const a=[],o=[],l=[],c=[],u=e/2,d=Math.PI/2*t,h=e,f=2*d+h,g=n*2+r,v=s+1,p=new U,m=new U;for(let _=0;_<=g;_++){let y=0,M=0,w=0,A=0;if(_<=n){const I=_/n,C=I*Math.PI/2;M=-u-t*Math.cos(C),w=t*Math.sin(C),A=-t*Math.cos(C),y=I*d}else if(_<=n+r){const I=(_-n)/r;M=-u+I*e,w=t,A=0,y=d+I*h}else{const I=(_-n-r)/n,C=I*Math.PI/2;M=u+t*Math.sin(C),w=t*Math.cos(C),A=t*Math.sin(C),y=d+h+I*d}const x=Math.max(0,Math.min(1,y/f));let b=0;_===0?b=.5/s:_===g&&(b=-.5/s);for(let I=0;I<=s;I++){const C=I/s,P=C*Math.PI*2,N=Math.sin(P),Z=Math.cos(P);m.x=-w*Z,m.y=M,m.z=w*N,o.push(m.x,m.y,m.z),p.set(-w*Z,A,w*N),p.normalize(),l.push(p.x,p.y,p.z),c.push(C+b,x)}if(_>0){const I=(_-1)*v;for(let C=0;C<s;C++){const P=I+C,N=I+C+1,Z=_*v+C,D=_*v+C+1;a.push(P,N,Z),a.push(N,D,Z)}}}this.setIndex(a),this.setAttribute("position",new me(o,3)),this.setAttribute("normal",new me(l,3)),this.setAttribute("uv",new me(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Wr(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}}class Ys extends ke{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};const c=this;s=Math.floor(s),r=Math.floor(r);const u=[],d=[],h=[],f=[];let g=0;const v=[],p=n/2;let m=0;_(),a===!1&&(t>0&&y(!0),e>0&&y(!1)),this.setIndex(u),this.setAttribute("position",new me(d,3)),this.setAttribute("normal",new me(h,3)),this.setAttribute("uv",new me(f,2));function _(){const M=new U,w=new U;let A=0;const x=(e-t)/n;for(let b=0;b<=r;b++){const I=[],C=b/r,P=C*(e-t)+t;for(let N=0;N<=s;N++){const Z=N/s,D=Z*l+o,W=Math.sin(D),$=Math.cos(D);w.x=P*W,w.y=-C*n+p,w.z=P*$,d.push(w.x,w.y,w.z),M.set(W,x,$).normalize(),h.push(M.x,M.y,M.z),f.push(Z,1-C),I.push(g++)}v.push(I)}for(let b=0;b<s;b++)for(let I=0;I<r;I++){const C=v[I][b],P=v[I+1][b],N=v[I+1][b+1],Z=v[I][b+1];(t>0||I!==0)&&(u.push(C,P,Z),A+=3),(e>0||I!==r-1)&&(u.push(P,N,Z),A+=3)}c.addGroup(m,A,0),m+=A}function y(M){const w=g,A=new Et,x=new U;let b=0;const I=M===!0?t:e,C=M===!0?1:-1;for(let N=1;N<=s;N++)d.push(0,p*C,0),h.push(0,C,0),f.push(.5,.5),g++;const P=g;for(let N=0;N<=s;N++){const D=N/s*l+o,W=Math.cos(D),$=Math.sin(D);x.x=I*$,x.y=p*C,x.z=I*W,d.push(x.x,x.y,x.z),h.push(0,C,0),A.x=W*.5+.5,A.y=$*.5*C+.5,f.push(A.x,A.y),g++}for(let N=0;N<s;N++){const Z=w+N,D=P+N;M===!0?u.push(D,D+1,Z):u.push(D+1,D,Z),b+=3}c.addGroup(m,b,M===!0?1:2),m+=b}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ys(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class nl extends Ys{constructor(t=1,e=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new nl(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class il extends ke{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};const r=[],a=[];o(s),c(n),u(),this.setAttribute("position",new me(r,3)),this.setAttribute("normal",new me(r.slice(),3)),this.setAttribute("uv",new me(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(_){const y=new U,M=new U,w=new U;for(let A=0;A<e.length;A+=3)f(e[A+0],y),f(e[A+1],M),f(e[A+2],w),l(y,M,w,_)}function l(_,y,M,w){const A=w+1,x=[];for(let b=0;b<=A;b++){x[b]=[];const I=_.clone().lerp(M,b/A),C=y.clone().lerp(M,b/A),P=A-b;for(let N=0;N<=P;N++)N===0&&b===A?x[b][N]=I:x[b][N]=I.clone().lerp(C,N/P)}for(let b=0;b<A;b++)for(let I=0;I<2*(A-b)-1;I++){const C=Math.floor(I/2);I%2===0?(h(x[b][C+1]),h(x[b+1][C]),h(x[b][C])):(h(x[b][C+1]),h(x[b+1][C+1]),h(x[b+1][C]))}}function c(_){const y=new U;for(let M=0;M<r.length;M+=3)y.x=r[M+0],y.y=r[M+1],y.z=r[M+2],y.normalize().multiplyScalar(_),r[M+0]=y.x,r[M+1]=y.y,r[M+2]=y.z}function u(){const _=new U;for(let y=0;y<r.length;y+=3){_.x=r[y+0],_.y=r[y+1],_.z=r[y+2];const M=p(_)/2/Math.PI+.5,w=m(_)/Math.PI+.5;a.push(M,1-w)}g(),d()}function d(){for(let _=0;_<a.length;_+=6){const y=a[_+0],M=a[_+2],w=a[_+4],A=Math.max(y,M,w),x=Math.min(y,M,w);A>.9&&x<.1&&(y<.2&&(a[_+0]+=1),M<.2&&(a[_+2]+=1),w<.2&&(a[_+4]+=1))}}function h(_){r.push(_.x,_.y,_.z)}function f(_,y){const M=_*3;y.x=t[M+0],y.y=t[M+1],y.z=t[M+2]}function g(){const _=new U,y=new U,M=new U,w=new U,A=new Et,x=new Et,b=new Et;for(let I=0,C=0;I<r.length;I+=9,C+=6){_.set(r[I+0],r[I+1],r[I+2]),y.set(r[I+3],r[I+4],r[I+5]),M.set(r[I+6],r[I+7],r[I+8]),A.set(a[C+0],a[C+1]),x.set(a[C+2],a[C+3]),b.set(a[C+4],a[C+5]),w.copy(_).add(y).add(M).divideScalar(3);const P=p(w);v(A,C+0,_,P),v(x,C+2,y,P),v(b,C+4,M,P)}}function v(_,y,M,w){w<0&&_.x===1&&(a[y]=_.x-1),M.x===0&&M.z===0&&(a[y]=w/2/Math.PI+.5)}function p(_){return Math.atan2(_.z,-_.x)}function m(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new il(t.vertices,t.indices,t.radius,t.detail)}}class kn{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){se("Curve: .getPoint() not implemented.")}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const n=this.getLengths();let s=0;const r=n.length;let a;e?a=e:a=t*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);const u=n[s],h=n[s+1]-u,f=(a-u)/h;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);const a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new Et:new U);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){const n=new U,s=[],r=[],a=[],o=new U,l=new Re;for(let f=0;f<=t;f++){const g=f/t;s[f]=this.getTangentAt(g,new U)}r[0]=new U,a[0]=new U;let c=Number.MAX_VALUE;const u=Math.abs(s[0].x),d=Math.abs(s[0].y),h=Math.abs(s[0].z);u<=c&&(c=u,n.set(1,0,0)),d<=c&&(c=d,n.set(0,1,0)),h<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();const g=Math.acos(de(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(o,g))}a[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(de(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(f=-f);for(let g=1;g<=t;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],f*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){const t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}}class sl extends kn{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new Et){const n=e,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);const o=this.aStartAngle+t*r;let l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const u=Math.cos(this.aRotation),d=Math.sin(this.aRotation),h=l-this.aX,f=c-this.aY;l=h*u-f*d+this.aX,c=h*d+f*u+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class Rf extends sl{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}}function rl(){let i=0,t=0,e=0,n=0;function s(r,a,o,l){i=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,u,d){let h=(a-r)/c-(o-r)/(c+u)+(o-a)/u,f=(o-a)/u-(l-a)/(u+d)+(l-o)/d;h*=u,f*=u,s(a,o,h,f)},calc:function(r){const a=r*r,o=a*r;return i+t*r+e*a+n*o}}}const Vl=new U,Wl=new U,La=new rl,Na=new rl,Ia=new rl;class ss extends kn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new U){const n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t;let o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,u;this.closed||o>0?c=s[(o-1)%r]:(Wl.subVectors(s[0],s[1]).add(s[0]),c=Wl);const d=s[o%r],h=s[(o+1)%r];if(this.closed||o+2<r?u=s[(o+2)%r]:(Vl.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=Vl),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let g=Math.pow(c.distanceToSquared(d),f),v=Math.pow(d.distanceToSquared(h),f),p=Math.pow(h.distanceToSquared(u),f);v<1e-4&&(v=1),g<1e-4&&(g=v),p<1e-4&&(p=v),La.initNonuniformCatmullRom(c.x,d.x,h.x,u.x,g,v,p),Na.initNonuniformCatmullRom(c.y,d.y,h.y,u.y,g,v,p),Ia.initNonuniformCatmullRom(c.z,d.z,h.z,u.z,g,v,p)}else this.curveType==="catmullrom"&&(La.initCatmullRom(c.x,d.x,h.x,u.x,this.tension),Na.initCatmullRom(c.y,d.y,h.y,u.y,this.tension),Ia.initCatmullRom(c.z,d.z,h.z,u.z,this.tension));return n.set(La.calc(l),Na.calc(l),Ia.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new U().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function Xl(i,t,e,n,s){const r=(n-t)*.5,a=(s-e)*.5,o=i*i,l=i*o;return(2*e-2*n+r+a)*l+(-3*e+3*n-2*r-a)*o+r*i+e}function Cf(i,t){const e=1-i;return e*e*t}function Pf(i,t){return 2*(1-i)*i*t}function Lf(i,t){return i*i*t}function Ps(i,t,e,n){return Cf(i,t)+Pf(i,e)+Lf(i,n)}function Nf(i,t){const e=1-i;return e*e*e*t}function If(i,t){const e=1-i;return 3*e*e*i*t}function Df(i,t){return 3*(1-i)*i*i*t}function Uf(i,t){return i*i*i*t}function Ls(i,t,e,n,s){return Nf(i,t)+If(i,e)+Df(i,n)+Uf(i,s)}class Mu extends kn{constructor(t=new Et,e=new Et,n=new Et,s=new Et){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new Et){const n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Ls(t,s.x,r.x,a.x,o.x),Ls(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Ff extends kn{constructor(t=new U,e=new U,n=new U,s=new U){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new U){const n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Ls(t,s.x,r.x,a.x,o.x),Ls(t,s.y,r.y,a.y,o.y),Ls(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Su extends kn{constructor(t=new Et,e=new Et){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Et){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Et){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Of extends kn{constructor(t=new U,e=new U){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new U){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new U){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class yu extends kn{constructor(t=new Et,e=new Et,n=new Et){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Et){const n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Ps(t,s.x,r.x,a.x),Ps(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class bu extends kn{constructor(t=new U,e=new U,n=new U){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new U){const n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Ps(t,s.x,r.x,a.x),Ps(t,s.y,r.y,a.y),Ps(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Kr extends kn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Et){const n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],u=s[a>s.length-2?s.length-1:a+1],d=s[a>s.length-3?s.length-1:a+2];return n.set(Xl(o,l.x,c.x,u.x,d.x),Xl(o,l.y,c.y,u.y,d.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new Et().fromArray(s))}return this}}var Xr=Object.freeze({__proto__:null,ArcCurve:Rf,CatmullRomCurve3:ss,CubicBezierCurve:Mu,CubicBezierCurve3:Ff,EllipseCurve:sl,LineCurve:Su,LineCurve3:Of,QuadraticBezierCurve:yu,QuadraticBezierCurve3:bu,SplineCurve:Kr});class Bf extends kn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Xr[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=n){const a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let s=0,r=this.curves;s<r.length;s++){const a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){const u=l[c];n&&n.equals(u)||(e.push(u),n=u)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(new Xr[s.type]().fromJSON(s))}return this.cacheLengths=null,this}}class ql extends Bf{constructor(t){super(),this.type="Path",this.currentPoint=new Et,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new Su(this.currentPoint.clone(),new Et(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){const r=new yu(this.currentPoint.clone(),new Et(t,e),new Et(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){const o=new Mu(this.currentPoint.clone(),new Et(t,e),new Et(n,s),new Et(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new Kr(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){const o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,o,l){const c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(t+c,e+u,n,s,r,a,o,l),this}absellipse(t,e,n,s,r,a,o,l){const c=new sl(t,e,n,s,r,a,o,l);if(this.curves.length>0){const d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);const u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class Qr extends ql{constructor(t){super(t),this.uuid=Jn(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){const s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(new ql().fromJSON(s))}return this}}function zf(i,t,e=2){const n=t&&t.length,s=n?t[0]*e:i.length;let r=Eu(i,0,s,e,!0);const a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=Wf(i,t,r,e)),i.length>80*e){o=i[0],l=i[1];let u=o,d=l;for(let h=e;h<s;h+=e){const f=i[h],g=i[h+1];f<o&&(o=f),g<l&&(l=g),f>u&&(u=f),g>d&&(d=g)}c=Math.max(u-o,d-l),c=c!==0?32767/c:0}return ks(r,a,e,o,l,c,0),a}function Eu(i,t,e,n,s){let r;if(s===ed(i,t,e,n)>0)for(let a=t;a<e;a+=n)r=Yl(a/n|0,i[a],i[a+1],r);else for(let a=e-n;a>=t;a-=n)r=Yl(a/n|0,i[a],i[a+1],r);return r&&rs(r,r.next)&&(Hs(r),r=r.next),r}function vi(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(rs(e,e.next)||Ue(e.prev,e,e.next)===0)){if(Hs(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function ks(i,t,e,n,s,r,a){if(!i)return;!a&&r&&Zf(i,n,s,r);let o=i;for(;i.prev!==i.next;){const l=i.prev,c=i.next;if(r?Gf(i,n,s,r):kf(i)){t.push(l.i,i.i,c.i),Hs(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=Hf(vi(i),t),ks(i,t,e,n,s,r,2)):a===2&&Vf(i,t,e,n,s,r):ks(vi(i),t,e,n,s,r,1);break}}}function kf(i){const t=i.prev,e=i,n=i.next;if(Ue(t,e,n)>=0)return!1;const s=t.x,r=e.x,a=n.x,o=t.y,l=e.y,c=n.y,u=Math.min(s,r,a),d=Math.min(o,l,c),h=Math.max(s,r,a),f=Math.max(o,l,c);let g=n.next;for(;g!==t;){if(g.x>=u&&g.x<=h&&g.y>=d&&g.y<=f&&Es(s,o,r,l,a,c,g.x,g.y)&&Ue(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Gf(i,t,e,n){const s=i.prev,r=i,a=i.next;if(Ue(s,r,a)>=0)return!1;const o=s.x,l=r.x,c=a.x,u=s.y,d=r.y,h=a.y,f=Math.min(o,l,c),g=Math.min(u,d,h),v=Math.max(o,l,c),p=Math.max(u,d,h),m=Lo(f,g,t,e,n),_=Lo(v,p,t,e,n);let y=i.prevZ,M=i.nextZ;for(;y&&y.z>=m&&M&&M.z<=_;){if(y.x>=f&&y.x<=v&&y.y>=g&&y.y<=p&&y!==s&&y!==a&&Es(o,u,l,d,c,h,y.x,y.y)&&Ue(y.prev,y,y.next)>=0||(y=y.prevZ,M.x>=f&&M.x<=v&&M.y>=g&&M.y<=p&&M!==s&&M!==a&&Es(o,u,l,d,c,h,M.x,M.y)&&Ue(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;y&&y.z>=m;){if(y.x>=f&&y.x<=v&&y.y>=g&&y.y<=p&&y!==s&&y!==a&&Es(o,u,l,d,c,h,y.x,y.y)&&Ue(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;M&&M.z<=_;){if(M.x>=f&&M.x<=v&&M.y>=g&&M.y<=p&&M!==s&&M!==a&&Es(o,u,l,d,c,h,M.x,M.y)&&Ue(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function Hf(i,t){let e=i;do{const n=e.prev,s=e.next.next;!rs(n,s)&&Au(n,e,e.next,s)&&Gs(n,s)&&Gs(s,n)&&(t.push(n.i,e.i,s.i),Hs(e),Hs(e.next),e=i=s),e=e.next}while(e!==i);return vi(e)}function Vf(i,t,e,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Qf(a,o)){let l=Tu(a,o);a=vi(a,a.next),l=vi(l,l.next),ks(a,t,e,n,s,r,0),ks(l,t,e,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function Wf(i,t,e,n){const s=[];for(let r=0,a=t.length;r<a;r++){const o=t[r]*n,l=r<a-1?t[r+1]*n:i.length,c=Eu(i,o,l,n,!1);c===c.next&&(c.steiner=!0),s.push(Kf(c))}s.sort(Xf);for(let r=0;r<s.length;r++)e=qf(s[r],e);return e}function Xf(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){const n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function qf(i,t){const e=Yf(i,t);if(!e)return t;const n=Tu(e,i);return vi(n,n.next),vi(e,e.next)}function Yf(i,t){let e=t;const n=i.x,s=i.y;let r=-1/0,a;if(rs(i,e))return e;do{if(rs(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){const d=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=n&&d>r&&(r=d,a=e.x<e.next.x?e:e.next,d===n))return a}e=e.next}while(e!==t);if(!a)return null;const o=a,l=a.x,c=a.y;let u=1/0;e=a;do{if(n>=e.x&&e.x>=l&&n!==e.x&&wu(s<c?n:r,s,l,c,s<c?r:n,s,e.x,e.y)){const d=Math.abs(s-e.y)/(n-e.x);Gs(e,i)&&(d<u||d===u&&(e.x>a.x||e.x===a.x&&$f(a,e)))&&(a=e,u=d)}e=e.next}while(e!==o);return a}function $f(i,t){return Ue(i.prev,i,t.prev)<0&&Ue(t.next,i,i.next)<0}function Zf(i,t,e,n){let s=i;do s.z===0&&(s.z=Lo(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Jf(s)}function Jf(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let a=n,o=0;for(let c=0;c<e&&(o++,a=a.nextZ,!!a);c++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,e*=2}while(t>1);return i}function Lo(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function Kf(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function wu(i,t,e,n,s,r,a,o){return(s-a)*(t-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(n-o)}function Es(i,t,e,n,s,r,a,o){return!(i===a&&t===o)&&wu(i,t,e,n,s,r,a,o)}function Qf(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!jf(i,t)&&(Gs(i,t)&&Gs(t,i)&&td(i,t)&&(Ue(i.prev,i,t.prev)||Ue(i,t.prev,t))||rs(i,t)&&Ue(i.prev,i,i.next)>0&&Ue(t.prev,t,t.next)>0)}function Ue(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function rs(i,t){return i.x===t.x&&i.y===t.y}function Au(i,t,e,n){const s=Mr(Ue(i,t,e)),r=Mr(Ue(i,t,n)),a=Mr(Ue(e,n,i)),o=Mr(Ue(e,n,t));return!!(s!==r&&a!==o||s===0&&xr(i,e,t)||r===0&&xr(i,n,t)||a===0&&xr(e,i,n)||o===0&&xr(e,t,n))}function xr(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Mr(i){return i>0?1:i<0?-1:0}function jf(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Au(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Gs(i,t){return Ue(i.prev,i,i.next)<0?Ue(i,t,i.next)>=0&&Ue(i,i.prev,t)>=0:Ue(i,t,i.prev)<0||Ue(i,i.next,t)<0}function td(i,t){let e=i,n=!1;const s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Tu(i,t){const e=No(i.i,i.x,i.y),n=No(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Yl(i,t,e,n){const s=No(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Hs(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function No(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function ed(i,t,e,n){let s=0;for(let r=t,a=e-n;r<e;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}class nd{static triangulate(t,e,n=2){return zf(t,e,n)}}class Ji{static area(t){const e=t.length;let n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return Ji.area(t)<0}static triangulateShape(t,e){const n=[],s=[],r=[];$l(t),Zl(n,t);let a=t.length;e.forEach($l);for(let l=0;l<e.length;l++)s.push(a),a+=e[l].length,Zl(n,e[l]);const o=nd.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}}function $l(i){const t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Zl(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}class $s extends ke{constructor(t=new Qr([new Et(.5,.5),new Et(-.5,.5),new Et(-.5,-.5),new Et(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const n=this,s=[],r=[];for(let o=0,l=t.length;o<l;o++){const c=t[o];a(c)}this.setAttribute("position",new me(s,3)),this.setAttribute("uv",new me(r,2)),this.computeVertexNormals();function a(o){const l=[],c=e.curveSegments!==void 0?e.curveSegments:12,u=e.steps!==void 0?e.steps:1,d=e.depth!==void 0?e.depth:1;let h=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:f-.1,v=e.bevelOffset!==void 0?e.bevelOffset:0,p=e.bevelSegments!==void 0?e.bevelSegments:3;const m=e.extrudePath,_=e.UVGenerator!==void 0?e.UVGenerator:id;let y,M=!1,w,A,x,b;if(m){y=m.getSpacedPoints(u),M=!0,h=!1;const H=m.isCatmullRomCurve3?m.closed:!1;w=m.computeFrenetFrames(u,H),A=new U,x=new U,b=new U}h||(p=0,f=0,g=0,v=0);const I=o.extractPoints(c);let C=I.shape;const P=I.holes;if(!Ji.isClockWise(C)){C=C.reverse();for(let H=0,X=P.length;H<X;H++){const nt=P[H];Ji.isClockWise(nt)&&(P[H]=nt.reverse())}}function Z(H){const nt=10000000000000001e-36;let vt=H[0];for(let ht=1;ht<=H.length;ht++){const _t=ht%H.length,dt=H[_t],Bt=dt.x-vt.x,Ht=dt.y-vt.y,jt=Bt*Bt+Ht*Ht,O=Math.max(Math.abs(dt.x),Math.abs(dt.y),Math.abs(vt.x),Math.abs(vt.y)),ye=nt*O*O;if(jt<=ye){H.splice(_t,1),ht--;continue}vt=dt}}Z(C),P.forEach(Z);const D=P.length,W=C;for(let H=0;H<D;H++){const X=P[H];C=C.concat(X)}function $(H,X,nt){return X||Se("ExtrudeGeometry: vec does not exist"),H.clone().addScaledVector(X,nt)}const V=C.length;function at(H,X,nt){let vt,ht,_t;const dt=H.x-X.x,Bt=H.y-X.y,Ht=nt.x-H.x,jt=nt.y-H.y,O=dt*dt+Bt*Bt,ye=dt*jt-Bt*Ht;if(Math.abs(ye)>Number.EPSILON){const Zt=Math.sqrt(O),le=Math.sqrt(Ht*Ht+jt*jt),At=X.x-Bt/Zt,Te=X.y+dt/Zt,Wt=nt.x-jt/le,Qt=nt.y+Ht/le,T=((Wt-At)*jt-(Qt-Te)*Ht)/(dt*jt-Bt*Ht);vt=At+dt*T-H.x,ht=Te+Bt*T-H.y;const S=vt*vt+ht*ht;if(S<=2)return new Et(vt,ht);_t=Math.sqrt(S/2)}else{let Zt=!1;dt>Number.EPSILON?Ht>Number.EPSILON&&(Zt=!0):dt<-Number.EPSILON?Ht<-Number.EPSILON&&(Zt=!0):Math.sign(Bt)===Math.sign(jt)&&(Zt=!0),Zt?(vt=-Bt,ht=dt,_t=Math.sqrt(O)):(vt=dt,ht=Bt,_t=Math.sqrt(O/2))}return new Et(vt/_t,ht/_t)}const Q=[];for(let H=0,X=W.length,nt=X-1,vt=H+1;H<X;H++,nt++,vt++)nt===X&&(nt=0),vt===X&&(vt=0),Q[H]=at(W[H],W[nt],W[vt]);const st=[];let mt,xt=Q.concat();for(let H=0,X=D;H<X;H++){const nt=P[H];mt=[];for(let vt=0,ht=nt.length,_t=ht-1,dt=vt+1;vt<ht;vt++,_t++,dt++)_t===ht&&(_t=0),dt===ht&&(dt=0),mt[vt]=at(nt[vt],nt[_t],nt[dt]);st.push(mt),xt=xt.concat(mt)}let St;if(p===0)St=Ji.triangulateShape(W,P);else{const H=[],X=[];for(let nt=0;nt<p;nt++){const vt=nt/p,ht=f*Math.cos(vt*Math.PI/2),_t=g*Math.sin(vt*Math.PI/2)+v;for(let dt=0,Bt=W.length;dt<Bt;dt++){const Ht=$(W[dt],Q[dt],_t);R(Ht.x,Ht.y,-ht),vt===0&&H.push(Ht)}for(let dt=0,Bt=D;dt<Bt;dt++){const Ht=P[dt];mt=st[dt];const jt=[];for(let O=0,ye=Ht.length;O<ye;O++){const Zt=$(Ht[O],mt[O],_t);R(Zt.x,Zt.y,-ht),vt===0&&jt.push(Zt)}vt===0&&X.push(jt)}}St=Ji.triangulateShape(H,X)}const tt=St.length,ct=g+v;for(let H=0;H<V;H++){const X=h?$(C[H],xt[H],ct):C[H];M?(x.copy(w.normals[0]).multiplyScalar(X.x),A.copy(w.binormals[0]).multiplyScalar(X.y),b.copy(y[0]).add(x).add(A),R(b.x,b.y,b.z)):R(X.x,X.y,0)}for(let H=1;H<=u;H++)for(let X=0;X<V;X++){const nt=h?$(C[X],xt[X],ct):C[X];M?(x.copy(w.normals[H]).multiplyScalar(nt.x),A.copy(w.binormals[H]).multiplyScalar(nt.y),b.copy(y[H]).add(x).add(A),R(b.x,b.y,b.z)):R(nt.x,nt.y,d/u*H)}for(let H=p-1;H>=0;H--){const X=H/p,nt=f*Math.cos(X*Math.PI/2),vt=g*Math.sin(X*Math.PI/2)+v;for(let ht=0,_t=W.length;ht<_t;ht++){const dt=$(W[ht],Q[ht],vt);R(dt.x,dt.y,d+nt)}for(let ht=0,_t=P.length;ht<_t;ht++){const dt=P[ht];mt=st[ht];for(let Bt=0,Ht=dt.length;Bt<Ht;Bt++){const jt=$(dt[Bt],mt[Bt],vt);M?R(jt.x,jt.y+y[u-1].y,y[u-1].x+nt):R(jt.x,jt.y,d+nt)}}}Y(),j();function Y(){const H=s.length/3;if(h){let X=0,nt=V*X;for(let vt=0;vt<tt;vt++){const ht=St[vt];L(ht[2]+nt,ht[1]+nt,ht[0]+nt)}X=u+p*2,nt=V*X;for(let vt=0;vt<tt;vt++){const ht=St[vt];L(ht[0]+nt,ht[1]+nt,ht[2]+nt)}}else{for(let X=0;X<tt;X++){const nt=St[X];L(nt[2],nt[1],nt[0])}for(let X=0;X<tt;X++){const nt=St[X];L(nt[0]+V*u,nt[1]+V*u,nt[2]+V*u)}}n.addGroup(H,s.length/3-H,0)}function j(){const H=s.length/3;let X=0;G(W,X),X+=W.length;for(let nt=0,vt=P.length;nt<vt;nt++){const ht=P[nt];G(ht,X),X+=ht.length}n.addGroup(H,s.length/3-H,1)}function G(H,X){let nt=H.length;for(;--nt>=0;){const vt=nt;let ht=nt-1;ht<0&&(ht=H.length-1);for(let _t=0,dt=u+p*2;_t<dt;_t++){const Bt=V*_t,Ht=V*(_t+1),jt=X+vt+Bt,O=X+ht+Bt,ye=X+ht+Ht,Zt=X+vt+Ht;B(jt,O,ye,Zt)}}}function R(H,X,nt){l.push(H),l.push(X),l.push(nt)}function L(H,X,nt){q(H),q(X),q(nt);const vt=s.length/3,ht=_.generateTopUV(n,s,vt-3,vt-2,vt-1);ot(ht[0]),ot(ht[1]),ot(ht[2])}function B(H,X,nt,vt){q(H),q(X),q(vt),q(X),q(nt),q(vt);const ht=s.length/3,_t=_.generateSideWallUV(n,s,ht-6,ht-3,ht-2,ht-1);ot(_t[0]),ot(_t[1]),ot(_t[3]),ot(_t[1]),ot(_t[2]),ot(_t[3])}function q(H){s.push(l[H*3+0]),s.push(l[H*3+1]),s.push(l[H*3+2])}function ot(H){r.push(H.x),r.push(H.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return sd(e,n,t)}static fromJSON(t,e){const n=[];for(let r=0,a=t.shapes.length;r<a;r++){const o=e[t.shapes[r]];n.push(o)}const s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Xr[s.type]().fromJSON(s)),new $s(n,t.options)}}const id={generateTopUV:function(i,t,e,n,s){const r=t[e*3],a=t[e*3+1],o=t[n*3],l=t[n*3+1],c=t[s*3],u=t[s*3+1];return[new Et(r,a),new Et(o,l),new Et(c,u)]},generateSideWallUV:function(i,t,e,n,s,r){const a=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[n*3],u=t[n*3+1],d=t[n*3+2],h=t[s*3],f=t[s*3+1],g=t[s*3+2],v=t[r*3],p=t[r*3+1],m=t[r*3+2];return Math.abs(o-u)<Math.abs(a-c)?[new Et(a,1-l),new Et(c,1-d),new Et(h,1-g),new Et(v,1-m)]:[new Et(o,1-l),new Et(u,1-d),new Et(f,1-g),new Et(p,1-m)]}};function sd(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){const r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class jr extends il{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new jr(t.radius,t.detail)}}class ta extends ke{constructor(t=[new Et(0,-.5),new Et(.5,0),new Et(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=de(s,0,Math.PI*2);const r=[],a=[],o=[],l=[],c=[],u=1/e,d=new U,h=new Et,f=new U,g=new U,v=new U;let p=0,m=0;for(let _=0;_<=t.length-1;_++)switch(_){case 0:p=t[_+1].x-t[_].x,m=t[_+1].y-t[_].y,f.x=m*1,f.y=-p,f.z=m*0,v.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case t.length-1:v.normalize(),l.push(v.x,v.y,v.z);break;default:p=t[_+1].x-t[_].x,m=t[_+1].y-t[_].y,f.x=m*1,f.y=-p,f.z=m*0,g.copy(f),f.x+=v.x,f.y+=v.y,f.z+=v.z,f.normalize(),l.push(f.x,f.y,f.z),v.copy(g)}for(let _=0;_<=e;_++){const y=n+_*u*s,M=Math.sin(y),w=Math.cos(y);for(let A=0;A<=t.length-1;A++){d.x=t[A].x*M,d.y=t[A].y,d.z=t[A].x*w,a.push(d.x,d.y,d.z),h.x=_/e,h.y=A/(t.length-1),o.push(h.x,h.y);const x=l[3*A+0]*M,b=l[3*A+1],I=l[3*A+0]*w;c.push(x,b,I)}}for(let _=0;_<e;_++)for(let y=0;y<t.length-1;y++){const M=y+_*t.length,w=M,A=M+t.length,x=M+t.length+1,b=M+1;r.push(w,A,b),r.push(x,b,A)}this.setIndex(r),this.setAttribute("position",new me(a,3)),this.setAttribute("uv",new me(o,2)),this.setAttribute("normal",new me(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ta(t.points,t.segments,t.phiStart,t.phiLength)}}class as extends ke{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};const r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,u=l+1,d=t/o,h=e/l,f=[],g=[],v=[],p=[];for(let m=0;m<u;m++){const _=m*h-a;for(let y=0;y<c;y++){const M=y*d-r;g.push(M,-_,0),v.push(0,0,1),p.push(y/o),p.push(1-m/l)}}for(let m=0;m<l;m++)for(let _=0;_<o;_++){const y=_+c*m,M=_+c*(m+1),w=_+1+c*(m+1),A=_+1+c*m;f.push(y,M,A),f.push(M,w,A)}this.setIndex(f),this.setAttribute("position",new me(g,3)),this.setAttribute("normal",new me(v,3)),this.setAttribute("uv",new me(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new as(t.width,t.height,t.widthSegments,t.heightSegments)}}class yn extends ke{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const l=Math.min(a+o,Math.PI);let c=0;const u=[],d=new U,h=new U,f=[],g=[],v=[],p=[];for(let m=0;m<=n;m++){const _=[],y=m/n,M=a+y*o,w=t*Math.cos(M),A=Math.sqrt(t*t-w*w);let x=0;m===0&&a===0?x=.5/e:m===n&&l===Math.PI&&(x=-.5/e);for(let b=0;b<=e;b++){const I=b/e,C=s+I*r;d.x=-A*Math.cos(C),d.y=w,d.z=A*Math.sin(C),g.push(d.x,d.y,d.z),h.copy(d).normalize(),v.push(h.x,h.y,h.z),p.push(I+x,1-y),_.push(c++)}u.push(_)}for(let m=0;m<n;m++)for(let _=0;_<e;_++){const y=u[m][_+1],M=u[m][_],w=u[m+1][_],A=u[m+1][_+1];(m!==0||a>0)&&f.push(y,M,A),(m!==n-1||l<Math.PI)&&f.push(M,w,A)}this.setIndex(f),this.setAttribute("position",new me(g,3)),this.setAttribute("normal",new me(v,3)),this.setAttribute("uv",new me(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new yn(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class al extends ke{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);const l=[],c=[],u=[],d=[],h=new U,f=new U,g=new U;for(let v=0;v<=n;v++){const p=a+v/n*o;for(let m=0;m<=s;m++){const _=m/s*r;f.x=(t+e*Math.cos(p))*Math.cos(_),f.y=(t+e*Math.cos(p))*Math.sin(_),f.z=e*Math.sin(p),c.push(f.x,f.y,f.z),h.x=t*Math.cos(_),h.y=t*Math.sin(_),g.subVectors(f,h).normalize(),u.push(g.x,g.y,g.z),d.push(m/s),d.push(v/n)}}for(let v=1;v<=n;v++)for(let p=1;p<=s;p++){const m=(s+1)*v+p-1,_=(s+1)*(v-1)+p-1,y=(s+1)*(v-1)+p,M=(s+1)*v+p;l.push(m,_,M),l.push(_,y,M)}this.setIndex(l),this.setAttribute("position",new me(c,3)),this.setAttribute("normal",new me(u,3)),this.setAttribute("uv",new me(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new al(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}}class xi extends ke{constructor(t=new bu(new U(-1,-1,0),new U(-1,1,0),new U(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};const a=t.computeFrenetFrames(e,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;const o=new U,l=new U,c=new Et;let u=new U;const d=[],h=[],f=[],g=[];v(),this.setIndex(g),this.setAttribute("position",new me(d,3)),this.setAttribute("normal",new me(h,3)),this.setAttribute("uv",new me(f,2));function v(){for(let y=0;y<e;y++)p(y);p(r===!1?e:0),_(),m()}function p(y){u=t.getPointAt(y/e,u);const M=a.normals[y],w=a.binormals[y];for(let A=0;A<=s;A++){const x=A/s*Math.PI*2,b=Math.sin(x),I=-Math.cos(x);l.x=I*M.x+b*w.x,l.y=I*M.y+b*w.y,l.z=I*M.z+b*w.z,l.normalize(),h.push(l.x,l.y,l.z),o.x=u.x+n*l.x,o.y=u.y+n*l.y,o.z=u.z+n*l.z,d.push(o.x,o.y,o.z)}}function m(){for(let y=1;y<=e;y++)for(let M=1;M<=s;M++){const w=(s+1)*(y-1)+(M-1),A=(s+1)*y+(M-1),x=(s+1)*y+M,b=(s+1)*(y-1)+M;g.push(w,A,b),g.push(A,x,b)}}function _(){for(let y=0;y<=e;y++)for(let M=0;M<=s;M++)c.x=y/e,c.y=M/s,f.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new xi(new Xr[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}}function os(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const s=i[e][n];if(Jl(s))s.isRenderTargetTexture?(se("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(Jl(s[0])){const r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function ln(i){const t={};for(let e=0;e<i.length;e++){const n=os(i[e]);for(const s in n)t[s]=n[s]}return t}function Jl(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function rd(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Ru(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ve.workingColorSpace}const ad={clone:os,merge:ln};var od=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ld=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Mi extends Ei{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=od,this.fragmentShader=ld,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=os(t.uniforms),this.uniformsGroups=rd(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(const n in t.uniforms){const s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new Kt().setHex(s.value);break;case"v2":this.uniforms[n].value=new Et().fromArray(s.value);break;case"v3":this.uniforms[n].value=new U().fromArray(s.value);break;case"v4":this.uniforms[n].value=new De().fromArray(s.value);break;case"m3":this.uniforms[n].value=new oe().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Re().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(const n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}}class cd extends Mi{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Qe extends Ei{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Kt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Kt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Br,this.normalScale=new Et(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Zn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class ud extends Ei{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Kt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Kt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Br,this.normalScale=new Et(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Zn,this.combine=ko,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class hd extends Ei{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Rh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class fd extends Ei{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class Cu extends Pe{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Kt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}}class dd extends Cu{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Pe.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Kt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){const e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}}const Da=new Re,Kl=new U,Ql=new U;class pd{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Et(512,512),this.mapType=vn,this.map=null,this.mapPass=null,this.matrix=new Re,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new zs,this._frameExtents=new Et(1,1),this._viewportCount=1,this._viewports=[new De(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera;Kl.setFromMatrixPosition(t.matrixWorld),e.position.copy(Kl),Ql.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Ql),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){Da.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Da,t.coordinateSystem,t.reversedDepth);const r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===Os||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(Da)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const Sr=new U,yr=new ls,In=new U;class Pu extends Pe{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Re,this.projectionMatrix=new Re,this.projectionMatrixInverse=new Re,this.coordinateSystem=Ln,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Sr,yr,In),In.x===1&&In.y===1&&In.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Sr,yr,In.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(Sr,yr,In),In.x===1&&In.y===1&&In.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Sr,yr,In.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const ei=new U,jl=new Et,tc=new Et;class Rn extends Pu{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Bs*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Rs*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Bs*2*Math.atan(Math.tan(Rs*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){ei.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ei.x,ei.y).multiplyScalar(-t/ei.z),ei.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ei.x,ei.y).multiplyScalar(-t/ei.z)}getViewSize(t,e){return this.getViewBounds(t,jl,tc),e.subVectors(tc,jl)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Rs*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}const o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}class Lu extends Pu{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class md extends pd{constructor(){super(new Lu(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class ec extends Cu{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Pe.DEFAULT_UP),this.updateMatrix(),this.target=new Pe,this.shadow=new md}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){const e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}}const Wi=-90,Xi=1;class Io extends Pe{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new Rn(Wi,Xi,t,e);s.layers=this.layers,this.add(s);const r=new Rn(Wi,Xi,t,e);r.layers=this.layers,this.add(r);const a=new Rn(Wi,Xi,t,e);a.layers=this.layers,this.add(a);const o=new Rn(Wi,Xi,t,e);o.layers=this.layers,this.add(o);const l=new Rn(Wi,Xi,t,e);l.layers=this.layers,this.add(l);const c=new Rn(Wi,Xi,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(const c of e)this.remove(c);if(t===Ln)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Os)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,l,c,u]=this.children,d=t.getRenderTarget(),h=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const v=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let p=!1;t.isWebGLRenderer===!0?p=t.state.buffers.depth.getReversed():p=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=v,t.setRenderTarget(n,5,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,u),t.setRenderTarget(d,h,f),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class gd extends Rn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}}function nc(i,t,e,n){const s=_d(n);switch(e){case eu:return i*t;case Xo:return i*t/s.components*s.byteLength;case qo:return i*t/s.components*s.byteLength;case _i:return i*t*2/s.components*s.byteLength;case Yo:return i*t*2/s.components*s.byteLength;case nu:return i*t*3/s.components*s.byteLength;case Fn:return i*t*4/s.components*s.byteLength;case $o:return i*t*4/s.components*s.byteLength;case Rr:case Cr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Pr:case Lr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case eo:case io:return Math.max(i,16)*Math.max(t,8)/4;case to:case no:return Math.max(i,8)*Math.max(t,8)/2;case so:case ro:case oo:case lo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ao:case Fr:case co:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case uo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ho:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case fo:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case po:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case mo:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case go:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case _o:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case vo:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case xo:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Mo:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case So:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case yo:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case bo:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Eo:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case wo:case Ao:case To:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Ro:case Co:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Or:case Po:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function _d(i){switch(i){case vn:case Kc:return{byteLength:1,components:1};case Fs:case Qc:case zn:return{byteLength:2,components:1};case Vo:case Wo:return{byteLength:2,components:4};case Bn:case Ho:case Pn:return{byteLength:4,components:1};case jc:case tu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:zo}}));typeof window<"u"&&(window.__THREE__?se("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=zo);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Nu(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function vd(i){const t=new WeakMap;function e(o,l){const c=o.array,u=o.usage,d=c.byteLength,h=i.createBuffer();i.bindBuffer(l,h),i.bufferData(l,c,u),o.onUploadCallback();let f;if(c instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=i.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=i.SHORT;else if(c instanceof Uint32Array)f=i.UNSIGNED_INT;else if(c instanceof Int32Array)f=i.INT;else if(c instanceof Int8Array)f=i.BYTE;else if(c instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:h,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:d}}function n(o,l,c){const u=l.array,d=l.updateRanges;if(i.bindBuffer(c,o),d.length===0)i.bufferSubData(c,0,u);else{d.sort((f,g)=>f.start-g.start);let h=0;for(let f=1;f<d.length;f++){const g=d[h],v=d[f];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++h,d[h]=v)}d.length=h+1;for(let f=0,g=d.length;f<g;f++){const v=d[f];i.bufferSubData(c,v.start*u.BYTES_PER_ELEMENT,u,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=t.get(o);l&&(i.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const u=t.get(o);(!u||u.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var xd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Md=`#ifdef USE_ALPHAHASH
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
#endif`,Sd=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,yd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,bd=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Ed=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,wd=`#ifdef USE_AOMAP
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
#endif`,Ad=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Td=`#ifdef USE_BATCHING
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
#endif`,Rd=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Cd=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Pd=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Ld=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Nd=`#ifdef USE_IRIDESCENCE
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
#endif`,Id=`#ifdef USE_BUMPMAP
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
#endif`,Dd=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Ud=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Fd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Od=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Bd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,zd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,kd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Gd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Hd=`#define PI 3.141592653589793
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
} // validated`,Vd=`vec3 transformedNormal = objectNormal;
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
#endif`,Wd=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Xd=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,qd=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Yd=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,$d="gl_FragColor = linearToOutputTexel( gl_FragColor );",Zd=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Jd=`#ifdef USE_ENVMAP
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
#endif`,Kd=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Qd=`#ifdef USE_ENVMAP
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
#endif`,jd=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,tp=`#ifdef USE_ENVMAP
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
#endif`,ep=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,np=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,ip=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,sp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,rp=`#ifdef USE_GRADIENTMAP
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
}`,ap=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,op=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,cp=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,up=`#ifdef USE_ENVMAP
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
#endif`,hp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,fp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,dp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,pp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,mp=`PhysicalMaterial material;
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
#endif`,gp=`uniform sampler2D dfgLUT;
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
}`,_p=`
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
#endif`,vp=`#if defined( RE_IndirectDiffuse )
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
#endif`,xp=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Mp=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Sp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,yp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,bp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ep=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,wp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Ap=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Tp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Rp=`#if defined( USE_POINTS_UV )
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
#endif`,Cp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Pp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Lp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Np=`#if defined( USE_MORPHCOLORS )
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
#endif`,Ip=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Dp=`#ifdef USE_MORPHTARGETS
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
#endif`,Up=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Fp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Op=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Bp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,zp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,kp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Gp=`#ifdef USE_NORMALMAP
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
#endif`,Hp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Vp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Wp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Xp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,qp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Yp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,$p=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Zp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Jp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Kp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Qp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,jp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,tm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,em=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,nm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,im=`float getShadowMask() {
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
}`,sm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,rm=`#ifdef USE_SKINNING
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
#endif`,am=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,om=`#ifdef USE_SKINNING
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
#endif`,lm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,cm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,um=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,hm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,fm=`#ifdef USE_TRANSMISSION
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
#endif`,dm=`#ifdef USE_TRANSMISSION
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
#endif`,pm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,mm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,gm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,_m=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const vm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,xm=`uniform sampler2D t2D;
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
}`,Mm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Sm=`uniform float backgroundBlurriness;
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
}`,ym=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,bm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Em=`#include <common>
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
}`,wm=`#if DEPTH_PACKING == 3200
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
}`,Am=`#define DISTANCE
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
}`,Tm=`#define DISTANCE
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
}`,Rm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Cm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Pm=`uniform float scale;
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
}`,Lm=`uniform vec3 diffuse;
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
}`,Nm=`#include <common>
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
}`,Im=`uniform vec3 diffuse;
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
}`,Dm=`#define LAMBERT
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
}`,Um=`#define LAMBERT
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
}`,Fm=`#define MATCAP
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
}`,Om=`#define MATCAP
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
}`,Bm=`#define NORMAL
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
}`,zm=`#define NORMAL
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
}`,km=`#define PHONG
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
}`,Gm=`#define PHONG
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
}`,Hm=`#define STANDARD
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
}`,Vm=`#define STANDARD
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
}`,Wm=`#define TOON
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
}`,Xm=`#define TOON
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
}`,qm=`uniform float size;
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
}`,Ym=`uniform vec3 diffuse;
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
}`,$m=`#include <common>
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
}`,Zm=`uniform vec3 color;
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
}`,Jm=`uniform float rotation;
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
}`,Km=`uniform vec3 diffuse;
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
}`,he={alphahash_fragment:xd,alphahash_pars_fragment:Md,alphamap_fragment:Sd,alphamap_pars_fragment:yd,alphatest_fragment:bd,alphatest_pars_fragment:Ed,aomap_fragment:wd,aomap_pars_fragment:Ad,batching_pars_vertex:Td,batching_vertex:Rd,begin_vertex:Cd,beginnormal_vertex:Pd,bsdfs:Ld,iridescence_fragment:Nd,bumpmap_pars_fragment:Id,clipping_planes_fragment:Dd,clipping_planes_pars_fragment:Ud,clipping_planes_pars_vertex:Fd,clipping_planes_vertex:Od,color_fragment:Bd,color_pars_fragment:zd,color_pars_vertex:kd,color_vertex:Gd,common:Hd,defaultnormal_vertex:Vd,displacementmap_pars_vertex:Wd,displacementmap_vertex:Xd,emissivemap_fragment:qd,emissivemap_pars_fragment:Yd,colorspace_fragment:$d,colorspace_pars_fragment:Zd,envmap_fragment:Jd,envmap_common_pars_fragment:Kd,envmap_pars_fragment:Qd,envmap_pars_vertex:jd,envmap_physical_pars_fragment:up,envmap_vertex:tp,fog_vertex:ep,fog_pars_vertex:np,fog_fragment:ip,fog_pars_fragment:sp,gradientmap_pars_fragment:rp,lightmap_pars_fragment:ap,lights_lambert_fragment:op,lights_lambert_pars_fragment:lp,lights_pars_begin:cp,lights_toon_fragment:hp,lights_toon_pars_fragment:fp,lights_phong_fragment:dp,lights_phong_pars_fragment:pp,lights_physical_fragment:mp,lights_physical_pars_fragment:gp,lights_fragment_begin:_p,lights_fragment_maps:vp,lights_fragment_end:xp,lightprobes_pars_fragment:Mp,logdepthbuf_fragment:Sp,logdepthbuf_pars_fragment:yp,logdepthbuf_pars_vertex:bp,logdepthbuf_vertex:Ep,map_fragment:wp,map_pars_fragment:Ap,map_particle_fragment:Tp,map_particle_pars_fragment:Rp,metalnessmap_fragment:Cp,metalnessmap_pars_fragment:Pp,morphinstance_vertex:Lp,morphcolor_vertex:Np,morphnormal_vertex:Ip,morphtarget_pars_vertex:Dp,morphtarget_vertex:Up,normal_fragment_begin:Fp,normal_fragment_maps:Op,normal_pars_fragment:Bp,normal_pars_vertex:zp,normal_vertex:kp,normalmap_pars_fragment:Gp,clearcoat_normal_fragment_begin:Hp,clearcoat_normal_fragment_maps:Vp,clearcoat_pars_fragment:Wp,iridescence_pars_fragment:Xp,opaque_fragment:qp,packing:Yp,premultiplied_alpha_fragment:$p,project_vertex:Zp,dithering_fragment:Jp,dithering_pars_fragment:Kp,roughnessmap_fragment:Qp,roughnessmap_pars_fragment:jp,shadowmap_pars_fragment:tm,shadowmap_pars_vertex:em,shadowmap_vertex:nm,shadowmask_pars_fragment:im,skinbase_vertex:sm,skinning_pars_vertex:rm,skinning_vertex:am,skinnormal_vertex:om,specularmap_fragment:lm,specularmap_pars_fragment:cm,tonemapping_fragment:um,tonemapping_pars_fragment:hm,transmission_fragment:fm,transmission_pars_fragment:dm,uv_pars_fragment:pm,uv_pars_vertex:mm,uv_vertex:gm,worldpos_vertex:_m,background_vert:vm,background_frag:xm,backgroundCube_vert:Mm,backgroundCube_frag:Sm,cube_vert:ym,cube_frag:bm,depth_vert:Em,depth_frag:wm,distance_vert:Am,distance_frag:Tm,equirect_vert:Rm,equirect_frag:Cm,linedashed_vert:Pm,linedashed_frag:Lm,meshbasic_vert:Nm,meshbasic_frag:Im,meshlambert_vert:Dm,meshlambert_frag:Um,meshmatcap_vert:Fm,meshmatcap_frag:Om,meshnormal_vert:Bm,meshnormal_frag:zm,meshphong_vert:km,meshphong_frag:Gm,meshphysical_vert:Hm,meshphysical_frag:Vm,meshtoon_vert:Wm,meshtoon_frag:Xm,points_vert:qm,points_frag:Ym,shadow_vert:$m,shadow_frag:Zm,sprite_vert:Jm,sprite_frag:Km},Gt={common:{diffuse:{value:new Kt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new oe},alphaMap:{value:null},alphaMapTransform:{value:new oe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new oe}},envmap:{envMap:{value:null},envMapRotation:{value:new oe},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new oe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new oe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new oe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new oe},normalScale:{value:new Et(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new oe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new oe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new oe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new oe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Kt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Kt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new oe},alphaTest:{value:0},uvTransform:{value:new oe}},sprite:{diffuse:{value:new Kt(16777215)},opacity:{value:1},center:{value:new Et(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new oe},alphaMap:{value:null},alphaMapTransform:{value:new oe},alphaTest:{value:0}}},Un={basic:{uniforms:ln([Gt.common,Gt.specularmap,Gt.envmap,Gt.aomap,Gt.lightmap,Gt.fog]),vertexShader:he.meshbasic_vert,fragmentShader:he.meshbasic_frag},lambert:{uniforms:ln([Gt.common,Gt.specularmap,Gt.envmap,Gt.aomap,Gt.lightmap,Gt.emissivemap,Gt.bumpmap,Gt.normalmap,Gt.displacementmap,Gt.fog,Gt.lights,{emissive:{value:new Kt(0)},envMapIntensity:{value:1}}]),vertexShader:he.meshlambert_vert,fragmentShader:he.meshlambert_frag},phong:{uniforms:ln([Gt.common,Gt.specularmap,Gt.envmap,Gt.aomap,Gt.lightmap,Gt.emissivemap,Gt.bumpmap,Gt.normalmap,Gt.displacementmap,Gt.fog,Gt.lights,{emissive:{value:new Kt(0)},specular:{value:new Kt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:he.meshphong_vert,fragmentShader:he.meshphong_frag},standard:{uniforms:ln([Gt.common,Gt.envmap,Gt.aomap,Gt.lightmap,Gt.emissivemap,Gt.bumpmap,Gt.normalmap,Gt.displacementmap,Gt.roughnessmap,Gt.metalnessmap,Gt.fog,Gt.lights,{emissive:{value:new Kt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:he.meshphysical_vert,fragmentShader:he.meshphysical_frag},toon:{uniforms:ln([Gt.common,Gt.aomap,Gt.lightmap,Gt.emissivemap,Gt.bumpmap,Gt.normalmap,Gt.displacementmap,Gt.gradientmap,Gt.fog,Gt.lights,{emissive:{value:new Kt(0)}}]),vertexShader:he.meshtoon_vert,fragmentShader:he.meshtoon_frag},matcap:{uniforms:ln([Gt.common,Gt.bumpmap,Gt.normalmap,Gt.displacementmap,Gt.fog,{matcap:{value:null}}]),vertexShader:he.meshmatcap_vert,fragmentShader:he.meshmatcap_frag},points:{uniforms:ln([Gt.points,Gt.fog]),vertexShader:he.points_vert,fragmentShader:he.points_frag},dashed:{uniforms:ln([Gt.common,Gt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:he.linedashed_vert,fragmentShader:he.linedashed_frag},depth:{uniforms:ln([Gt.common,Gt.displacementmap]),vertexShader:he.depth_vert,fragmentShader:he.depth_frag},normal:{uniforms:ln([Gt.common,Gt.bumpmap,Gt.normalmap,Gt.displacementmap,{opacity:{value:1}}]),vertexShader:he.meshnormal_vert,fragmentShader:he.meshnormal_frag},sprite:{uniforms:ln([Gt.sprite,Gt.fog]),vertexShader:he.sprite_vert,fragmentShader:he.sprite_frag},background:{uniforms:{uvTransform:{value:new oe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:he.background_vert,fragmentShader:he.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new oe}},vertexShader:he.backgroundCube_vert,fragmentShader:he.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:he.cube_vert,fragmentShader:he.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:he.equirect_vert,fragmentShader:he.equirect_frag},distance:{uniforms:ln([Gt.common,Gt.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:he.distance_vert,fragmentShader:he.distance_frag},shadow:{uniforms:ln([Gt.lights,Gt.fog,{color:{value:new Kt(0)},opacity:{value:1}}]),vertexShader:he.shadow_vert,fragmentShader:he.shadow_frag}};Un.physical={uniforms:ln([Un.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new oe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new oe},clearcoatNormalScale:{value:new Et(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new oe},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new oe},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new oe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new oe},sheen:{value:0},sheenColor:{value:new Kt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new oe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new oe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new oe},transmissionSamplerSize:{value:new Et},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new oe},attenuationDistance:{value:0},attenuationColor:{value:new Kt(0)},specularColor:{value:new Kt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new oe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new oe},anisotropyVector:{value:new Et},anisotropyMap:{value:null},anisotropyMapTransform:{value:new oe}}]),vertexShader:he.meshphysical_vert,fragmentShader:he.meshphysical_frag};const br={r:0,b:0,g:0},Qm=new Re,Iu=new oe;Iu.set(-1,0,0,0,1,0,0,0,1);function jm(i,t,e,n,s,r){const a=new Kt(0);let o=s===!0?0:1,l,c,u=null,d=0,h=null;function f(_){let y=_.isScene===!0?_.background:null;if(y&&y.isTexture){const M=_.backgroundBlurriness>0;y=t.get(y,M)}return y}function g(_){let y=!1;const M=f(_);M===null?p(a,o):M&&M.isColor&&(p(M,1),y=!0);const w=i.xr.getEnvironmentBlendMode();w==="additive"?e.buffers.color.setClear(0,0,0,1,r):w==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||y)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function v(_,y){const M=f(y);M&&M.isCubeTexture?(c===void 0&&(c=new He(new cs(1,1,1),new Mi({name:"BackgroundCubeMaterial",uniforms:os(Un.backgroundCube.uniforms),vertexShader:Un.backgroundCube.vertexShader,fragmentShader:Un.backgroundCube.fragmentShader,side:dn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(w,A,x){this.matrixWorld.copyPosition(x.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=M,c.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Qm.makeRotationFromEuler(y.backgroundRotation)).transpose(),M.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Iu),c.material.toneMapped=ve.getTransfer(M.colorSpace)!==Ae,(u!==M||d!==M.version||h!==i.toneMapping)&&(c.material.needsUpdate=!0,u=M,d=M.version,h=i.toneMapping),c.layers.enableAll(),_.unshift(c,c.geometry,c.material,0,0,null)):M&&M.isTexture&&(l===void 0&&(l=new He(new as(2,2),new Mi({name:"BackgroundMaterial",uniforms:os(Un.background.uniforms),vertexShader:Un.background.vertexShader,fragmentShader:Un.background.fragmentShader,side:gi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=M,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=ve.getTransfer(M.colorSpace)!==Ae,M.matrixAutoUpdate===!0&&M.updateMatrix(),l.material.uniforms.uvTransform.value.copy(M.matrix),(u!==M||d!==M.version||h!==i.toneMapping)&&(l.material.needsUpdate=!0,u=M,d=M.version,h=i.toneMapping),l.layers.enableAll(),_.unshift(l,l.geometry,l.material,0,0,null))}function p(_,y){_.getRGB(br,Ru(i)),e.buffers.color.setClear(br.r,br.g,br.b,y,r)}function m(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(_,y=1){a.set(_),o=y,p(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(_){o=_,p(a,o)},render:g,addToRenderList:v,dispose:m}}function t0(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=h(null);let r=s,a=!1;function o(P,N,Z,D,W){let $=!1;const V=d(P,D,Z,N);r!==V&&(r=V,c(r.object)),$=f(P,D,Z,W),$&&g(P,D,Z,W),W!==null&&t.update(W,i.ELEMENT_ARRAY_BUFFER),($||a)&&(a=!1,M(P,N,Z,D),W!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(W).buffer))}function l(){return i.createVertexArray()}function c(P){return i.bindVertexArray(P)}function u(P){return i.deleteVertexArray(P)}function d(P,N,Z,D){const W=D.wireframe===!0;let $=n[N.id];$===void 0&&($={},n[N.id]=$);const V=P.isInstancedMesh===!0?P.id:0;let at=$[V];at===void 0&&(at={},$[V]=at);let Q=at[Z.id];Q===void 0&&(Q={},at[Z.id]=Q);let st=Q[W];return st===void 0&&(st=h(l()),Q[W]=st),st}function h(P){const N=[],Z=[],D=[];for(let W=0;W<e;W++)N[W]=0,Z[W]=0,D[W]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:N,enabledAttributes:Z,attributeDivisors:D,object:P,attributes:{},index:null}}function f(P,N,Z,D){const W=r.attributes,$=N.attributes;let V=0;const at=Z.getAttributes();for(const Q in at)if(at[Q].location>=0){const mt=W[Q];let xt=$[Q];if(xt===void 0&&(Q==="instanceMatrix"&&P.instanceMatrix&&(xt=P.instanceMatrix),Q==="instanceColor"&&P.instanceColor&&(xt=P.instanceColor)),mt===void 0||mt.attribute!==xt||xt&&mt.data!==xt.data)return!0;V++}return r.attributesNum!==V||r.index!==D}function g(P,N,Z,D){const W={},$=N.attributes;let V=0;const at=Z.getAttributes();for(const Q in at)if(at[Q].location>=0){let mt=$[Q];mt===void 0&&(Q==="instanceMatrix"&&P.instanceMatrix&&(mt=P.instanceMatrix),Q==="instanceColor"&&P.instanceColor&&(mt=P.instanceColor));const xt={};xt.attribute=mt,mt&&mt.data&&(xt.data=mt.data),W[Q]=xt,V++}r.attributes=W,r.attributesNum=V,r.index=D}function v(){const P=r.newAttributes;for(let N=0,Z=P.length;N<Z;N++)P[N]=0}function p(P){m(P,0)}function m(P,N){const Z=r.newAttributes,D=r.enabledAttributes,W=r.attributeDivisors;Z[P]=1,D[P]===0&&(i.enableVertexAttribArray(P),D[P]=1),W[P]!==N&&(i.vertexAttribDivisor(P,N),W[P]=N)}function _(){const P=r.newAttributes,N=r.enabledAttributes;for(let Z=0,D=N.length;Z<D;Z++)N[Z]!==P[Z]&&(i.disableVertexAttribArray(Z),N[Z]=0)}function y(P,N,Z,D,W,$,V){V===!0?i.vertexAttribIPointer(P,N,Z,W,$):i.vertexAttribPointer(P,N,Z,D,W,$)}function M(P,N,Z,D){v();const W=D.attributes,$=Z.getAttributes(),V=N.defaultAttributeValues;for(const at in $){const Q=$[at];if(Q.location>=0){let st=W[at];if(st===void 0&&(at==="instanceMatrix"&&P.instanceMatrix&&(st=P.instanceMatrix),at==="instanceColor"&&P.instanceColor&&(st=P.instanceColor)),st!==void 0){const mt=st.normalized,xt=st.itemSize,St=t.get(st);if(St===void 0)continue;const tt=St.buffer,ct=St.type,Y=St.bytesPerElement,j=ct===i.INT||ct===i.UNSIGNED_INT||st.gpuType===Ho;if(st.isInterleavedBufferAttribute){const G=st.data,R=G.isInterleavedBuffer===!0?G.stride:G.itemSize,L=st.offset;if(G.isInstancedInterleavedBuffer||G.isInstancedBufferAttribute){for(let B=0;B<Q.locationSize;B++)m(Q.location+B,G.meshPerAttribute);P.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=G.meshPerAttribute*G.count)}else for(let B=0;B<Q.locationSize;B++)p(Q.location+B);i.bindBuffer(i.ARRAY_BUFFER,tt);for(let B=0;B<Q.locationSize;B++)y(Q.location+B,xt/Q.locationSize,ct,mt,R*Y,(L+xt/Q.locationSize*B)*Y,j)}else{if(st.isInstancedBufferAttribute){for(let G=0;G<Q.locationSize;G++)m(Q.location+G,st.meshPerAttribute);P.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=st.meshPerAttribute*st.count)}else for(let G=0;G<Q.locationSize;G++)p(Q.location+G);i.bindBuffer(i.ARRAY_BUFFER,tt);for(let G=0;G<Q.locationSize;G++)y(Q.location+G,xt/Q.locationSize,ct,mt,xt*Y,xt/Q.locationSize*G*Y,j)}}else if(V!==void 0){const mt=V[at];if(mt!==void 0)switch(mt.length){case 2:i.vertexAttrib2fv(Q.location,mt);break;case 3:i.vertexAttrib3fv(Q.location,mt);break;case 4:i.vertexAttrib4fv(Q.location,mt);break;default:i.vertexAttrib1fv(Q.location,mt)}}}}_()}function w(){I();for(const P in n){const N=n[P];for(const Z in N){const D=N[Z];for(const W in D){const $=D[W];for(const V in $)u($[V].object),delete $[V];delete D[W]}}delete n[P]}}function A(P){if(n[P.id]===void 0)return;const N=n[P.id];for(const Z in N){const D=N[Z];for(const W in D){const $=D[W];for(const V in $)u($[V].object),delete $[V];delete D[W]}}delete n[P.id]}function x(P){for(const N in n){const Z=n[N];for(const D in Z){const W=Z[D];if(W[P.id]===void 0)continue;const $=W[P.id];for(const V in $)u($[V].object),delete $[V];delete W[P.id]}}}function b(P){for(const N in n){const Z=n[N],D=P.isInstancedMesh===!0?P.id:0,W=Z[D];if(W!==void 0){for(const $ in W){const V=W[$];for(const at in V)u(V[at].object),delete V[at];delete W[$]}delete Z[D],Object.keys(Z).length===0&&delete n[N]}}}function I(){C(),a=!0,r!==s&&(r=s,c(r.object))}function C(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:I,resetDefaultState:C,dispose:w,releaseStatesOfGeometry:A,releaseStatesOfObject:b,releaseStatesOfProgram:x,initAttributes:v,enableAttribute:p,disableUnusedAttributes:_}}function e0(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function a(l,c,u){u!==0&&(i.drawArraysInstanced(n,l,c,u),e.update(c,n,u))}function o(l,c,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,u);let h=0;for(let f=0;f<u;f++)h+=c[f];e.update(h,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function n0(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const x=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(x){return!(x!==Fn&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(x){const b=x===zn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(x!==vn&&x!==Pn&&!b&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const u=l(c);u!==c&&(se("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);const d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),h=e.logarithmicDepthBuffer===!0&&d===!1;e.reversedDepthBuffer===!0&&d===!1&&se("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&d===!0&&se("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),_=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),y=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),w=i.getParameter(i.MAX_SAMPLES),A=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:_,maxVaryings:y,maxFragmentUniforms:M,maxSamples:w,samples:A}}function i0(i){const t=this;let e=null,n=0,s=!1,r=!1;const a=new ii,o=new oe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,h){const f=d.length!==0||h||n!==0||s;return s=h,n=d.length,f},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,h){e=u(d,h,0)},this.setState=function(d,h,f){const g=d.clippingPlanes,v=d.clipIntersection,p=d.clipShadows,m=i.get(d);if(!s||g===null||g.length===0||r&&!p)r?u(null):c();else{const _=r?0:n,y=_*4;let M=m.clippingState||null;l.value=M,M=u(g,h,y,f);for(let w=0;w!==y;++w)M[w]=e[w];m.clippingState=M,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function u(d,h,f,g){const v=d!==null?d.length:0;let p=null;if(v!==0){if(p=l.value,g!==!0||p===null){const m=f+v*4,_=h.matrixWorldInverse;o.getNormalMatrix(_),(p===null||p.length<m)&&(p=new Float32Array(m));for(let y=0,M=f;y!==v;++y,M+=4)a.copy(d[y]).applyMatrix4(_,o),a.normal.toArray(p,M),p[M+3]=a.constant}l.value=p,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,p}}class ol extends On{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new _u(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new cs(5,5,5),r=new Mi({name:"CubemapFromEquirect",uniforms:os(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:dn,blending:Qi});r.uniforms.tEquirect.value=e;const a=new He(s,r),o=e.minFilter;return e.minFilter===ri&&(e.minFilter=fn),new Io(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){const r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}}const ic=256,s0=3,r0=20,Du=256,Uu=16,a0=3,o0=new U,l0=new Kt;class qr{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Io(1,10,null),this._boxMesh=new He(new cs(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){const{size:a=256,position:o=o0}=r,l=this._renderer;this._setSize(a);const c=this._allocateTarget(),u=this._getSourceTarget(!0);e>0&&(u.texture.mipmapsAutoUpdate=!1);const d=l.autoClear,h=l.autoClearColor,f=l.autoClearDepth,g=l.autoClearStencil,v=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,v===null&&(t.background=l.getClearColor(l0));const p=new Io(n,s,u);return p.position.copy(o),p.update(l,t),l.autoClear=d,l.autoClearColor=h,l.autoClearDepth=f,l.autoClearStencil=g,t.background=v,e>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ac(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=rc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(ic,lu(t))}_fromTexture(t,e){t.mapping===es||t.mapping===Ds?this._setSize(t.image.length===0?ic:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);const n=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(n),n}_allocateTarget(){const t=this._cubeSize,e=sc(t,!1,!1),n=Math.log2(t)-s0;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){const e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=sc(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,n){const s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;const a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===es||t.mapping===Ds?(this._cubemapMaterial===null&&(this._cubemapMaterial=ac()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=rc()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=c0(),this._integrationMaterial=u0());const e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;const r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Uu);for(let a=0;a<=n;a++){const o=qr.lodToRoughness(a,n);if(a>n-a0)r.roughness.value=o,this._renderCube(t,a,this._integrationMaterial);else{const l=o>0?Math.log2(e)+.5*Math.log2(6/(Du*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._renderCube(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=h0());const n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(t,0,n),s.envMap.value=t.texture,this._renderCube(r,0,n)}}function sc(i,t,e){return new ol(i,{minFilter:ri,generateMipmaps:t,type:zn,colorSpace:zr,depthBuffer:e})}function Zs(i,t,e){return new Mi({name:i,uniforms:t,vertexShader:he.cube_vert,fragmentShader:e,side:dn,blending:Qi,depthTest:!1,depthWrite:!1})}function c0(){return Zs("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Du}u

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
	`)}function u0(){return Zs("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Uu}},`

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
	`)}function h0(){return Zs("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${r0}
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
	`)}function rc(){return Zs("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function ac(){return Zs("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function f0(i){let t=new WeakMap,e=new WeakMap,n=null;function s(h,f=!1){return h==null?null:f?a(h):r(h)}function r(h){if(h&&h.isTexture){const f=h.mapping;if(f===aa||f===oa)if(t.has(h)){const g=t.get(h).texture;return o(g,h.mapping)}else{const g=h.image;if(g&&g.height>0){const v=new ol(g.height);return v.fromEquirectangularTexture(i,h),t.set(h,v),h.addEventListener("dispose",c),o(v.texture,h.mapping)}else return null}}return h}function a(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){const f=h.mapping,g=f===aa||f===oa,v=f===es||f===Ds;if(g||v){let p=e.get(h);const m=p!==void 0?p.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==m)return n===null&&(n=new qr(i)),p=g?n.fromEquirectangular(h,p):n.fromCubemap(h,p),p.texture.pmremVersion=h.pmremVersion,e.set(h,p),p.texture;if(p!==void 0)return p.texture;{const _=h.image;return g&&_&&_.height>0||v&&_&&l(_)?(n===null&&(n=new qr(i)),p=g?n.fromEquirectangular(h):n.fromCubemap(h),p.texture.pmremVersion=h.pmremVersion,e.set(h,p),h.addEventListener("dispose",u),p.texture):null}}}return h}function o(h,f){return f===aa?h.mapping=es:f===oa&&(h.mapping=Ds),h}function l(h){let f=0;const g=6;for(let v=0;v<g;v++)h[v]!==void 0&&f++;return f===g}function c(h){const f=h.target;f.removeEventListener("dispose",c);const g=t.get(f);g!==void 0&&(t.delete(f),g.dispose())}function u(h){const f=h.target;f.removeEventListener("dispose",u);const g=e.get(f);g!==void 0&&(e.delete(f),g.dispose())}function d(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:d}}function d0(i){const t={};function e(n){if(t[n]!==void 0)return t[n];const s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const s=e(n);return s===null&&Nr("WebGLRenderer: "+n+" extension not supported."),s}}}function p0(i,t,e,n){const s={},r=new WeakMap,a=new FinalizationRegistry(g=>delete s[g]);function o(g){l(g.target)}function l(g){g.index!==null&&t.remove(g.index);for(const p in g.attributes)t.remove(g.attributes[p]);g.removeEventListener("dispose",o),delete s[g.id],a.unregister(g);const v=r.get(g);v&&(t.remove(v),r.delete(g)),n.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,e.memory.geometries--}function c(g,v){return s[v.id]!==void 0||(v.addEventListener("dispose",o),s[v.id]=new WeakRef(v),a.register(v,v.id,v),e.memory.geometries++),v}function u(g){const v=g.attributes;for(const p in v)t.update(v[p],i.ARRAY_BUFFER)}function d(g){const v=g.index,p=g.attributes.position;let m=0;if(p===void 0)return;const _=v!==null?v.array.length:p.array.length/3-1,y=p.count>=65535?du:fu,M=new y(Math.ceil(_/3)*6,1),w=M.array;if(v!==null){const x=v.array;m=v.version;for(let b=0,I=0;b<_;b+=3){const C=x[b+0],P=x[b+1],N=x[b+2];w[I++]=C,w[I++]=P,w[I++]=P,w[I++]=N,w[I++]=N,w[I++]=C}}else{m=p.version;for(let x=0,b=0;x<_;x+=3){const I=x+0,C=x+1,P=x+2;w[b++]=I,w[b++]=C,w[b++]=C,w[b++]=P,w[b++]=P,w[b++]=I}}M.version=m;const A=r.get(g);A&&t.remove(A),r.set(g,M)}function h(g){const v=r.get(g);if(v){const p=g.index;p!==null&&v.version<p.version&&d(g)}else d(g);return r.get(g)}function f(){for(const g in s){const v=s[g].deref();v!==void 0&&l(v)}}return{get:c,update:u,getWireframeAttribute:h,dispose:f}}function m0(i,t,e){let n;function s(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,h){i.drawElements(n,h,r,d*a),e.update(h,n,1)}function c(d,h,f){f!==0&&(i.drawElementsInstanced(n,h,r,d*a,f),e.update(h,n,f))}function u(d,h,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,h,0,r,d,0,f);let v=0;for(let p=0;p<f;p++)v+=h[p];e.update(v,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function g0(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:Se("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function _0(i,t,e){const n=new WeakMap,s=new De;function r(a,o,l){const c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=u!==void 0?u.length:0;let h=n.get(o);if(h===void 0||h.count!==d){let C=function(){b.dispose(),n.delete(o),o.removeEventListener("dispose",C)};var f=C;h!==void 0&&h.texture.dispose();const g=o.morphAttributes.position!==void 0,v=o.morphAttributes.normal!==void 0,p=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],_=o.morphAttributes.normal||[],y=o.morphAttributes.color||[];let M=0;g===!0&&(M=1),v===!0&&(M=2),p===!0&&(M=3);let w=o.attributes.position.count*M,A=1;w>t.maxTextureSize&&(A=Math.ceil(w/t.maxTextureSize),w=t.maxTextureSize);const x=new Float32Array(w*A*4*d),b=new cu(x,w,A,d);b.type=Pn,b.needsUpdate=!0;const I=M*4;for(let P=0;P<d;P++){const N=m[P],Z=_[P],D=y[P],W=w*A*4*P;for(let $=0;$<N.count;$++){const V=$*I;g===!0&&(s.fromBufferAttribute(N,$),x[W+V+0]=s.x,x[W+V+1]=s.y,x[W+V+2]=s.z,x[W+V+3]=0),v===!0&&(s.fromBufferAttribute(Z,$),x[W+V+4]=s.x,x[W+V+5]=s.y,x[W+V+6]=s.z,x[W+V+7]=0),p===!0&&(s.fromBufferAttribute(D,$),x[W+V+8]=s.x,x[W+V+9]=s.y,x[W+V+10]=s.z,x[W+V+11]=D.itemSize===4?s.w:1)}}h={count:d,texture:b,size:new Et(w,A)},n.set(o,h),o.addEventListener("dispose",C)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let g=0;for(let p=0;p<c.length;p++)g+=c[p];const v=o.morphTargetsRelative?1:1-g;l.getUniforms().setValue(i,"morphTargetBaseInfluence",v),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",h.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",h.size)}return{update:r}}function v0(i,t,e,n,s){let r=new WeakMap;function a(c){const u=s.render.frame,d=c.geometry,h=t.get(c,d);if(r.get(h)!==u&&(t.update(h),r.set(h,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==u&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){const f=c.skeleton;r.get(f)!==u&&(f.update(),r.set(f,u))}return h}function o(){r=new WeakMap}function l(c){const u=c.target;u.removeEventListener("dispose",l),n.releaseStatesOfObject(u),e.remove(u.instanceMatrix),u.instanceColor!==null&&e.remove(u.instanceColor)}return{update:a,dispose:o}}const x0={[Wc]:"LINEAR_TONE_MAPPING",[Xc]:"REINHARD_TONE_MAPPING",[qc]:"CINEON_TONE_MAPPING",[Go]:"ACES_FILMIC_TONE_MAPPING",[$c]:"AGX_TONE_MAPPING",[Zc]:"NEUTRAL_TONE_MAPPING",[Yc]:"CUSTOM_TONE_MAPPING"};function M0(i,t,e,n,s,r){const a=new On(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let o=null,l=null,c=null;const u=new ke;u.setAttribute("position",new me([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new me([0,2,0,0,2,0],2));const d=new cd({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),h=new He(u,d),f=new Lu(-1,1,1,-1,0,1);let g=null,v=null,p=!1,m,_=null,y=[],M=!1;this.setSize=function(w,A){a.setSize(w,A),o!==null&&o.setSize(w,A),l!==null&&l.setSize(w,A);for(let x=0;x<y.length;x++){const b=y[x];b.setSize&&b.setSize(w,A)}},this.setEffects=function(w){y=w,M=y.length>0&&y[0].isRenderPass===!0;const A=a.width,x=a.height;y.length>0&&o===null&&(o=new On(A,x,{type:zn,depthBuffer:!1,stencilBuffer:!1}),l=new On(A,x,{type:zn,depthBuffer:!1,stencilBuffer:!1}));const b=s===!0&&y.some(I=>I.needsDepthTexture===!0);b!==(a.depthTexture!==null)&&(b===!0&&c===null&&(c=new is(A,x),r===!0&&(c.format=ai,c.type=ns)),a.dispose(),a.depthTexture=b?c:null,a.resolveDepthBuffer=b,a.storeMultisampledDepthBuffer=b);for(let I=0;I<y.length;I++){const C=y[I];C.setSize&&C.setSize(A,x),b&&C.needsDepthTexture===!0&&C.setDepthTexture&&C.setDepthTexture(c)}},this.begin=function(w,A){if(p||w.toneMapping===Yn&&y.length===0)return!1;if(_=A,A!==null){const x=A.width,b=A.height;(a.width!==x||a.height!==b)&&this.setSize(x,b)}return M===!1&&w.setRenderTarget(a),m=w.toneMapping,w.toneMapping=Yn,!0},this.hasRenderPass=function(){return M},this.end=function(w,A){w.toneMapping=m,p=!0;let x=a,b=o;for(let I=0;I<y.length;I++){const C=y[I];C.enabled!==!1&&(C.render(w,b,x,A),C.needsSwap!==!1&&(x=b,b=b===o?l:o))}if(g!==w.outputColorSpace||v!==w.toneMapping){g=w.outputColorSpace,v=w.toneMapping,d.defines={},ve.getTransfer(g)===Ae&&(d.defines.SRGB_TRANSFER="");const I=x0[v];I&&(d.defines[I]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=x.texture,w.setRenderTarget(_),w.render(h,f),_=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),u.dispose(),d.dispose()}}const Fu=new sn,Ou=new is(1,1),Bu=new vu(1),zu=new cu,ku=new of,Gu=new _u,oc=[],lc=[],cc=new Float32Array(16),uc=new Float32Array(9),hc=new Float32Array(4);function us(i,t,e){const n=i[0];if(n<=0||n>0)return i;const s=t*e;let r=oc[s];if(r===void 0&&(r=new Float32Array(s),oc[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function Ve(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function We(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function ea(i,t){let e=lc[t];e===void 0&&(e=new Int32Array(t),lc[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function S0(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function y0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ve(e,t))return;i.uniform2fv(this.addr,t),We(e,t)}}function b0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ve(e,t))return;i.uniform3fv(this.addr,t),We(e,t)}}function E0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ve(e,t))return;i.uniform4fv(this.addr,t),We(e,t)}}function w0(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ve(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),We(e,t)}else{if(Ve(e,n))return;hc.set(n),i.uniformMatrix2fv(this.addr,!1,hc),We(e,n)}}function A0(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ve(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),We(e,t)}else{if(Ve(e,n))return;uc.set(n),i.uniformMatrix3fv(this.addr,!1,uc),We(e,n)}}function T0(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ve(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),We(e,t)}else{if(Ve(e,n))return;cc.set(n),i.uniformMatrix4fv(this.addr,!1,cc),We(e,n)}}function R0(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function C0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ve(e,t))return;i.uniform2iv(this.addr,t),We(e,t)}}function P0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ve(e,t))return;i.uniform3iv(this.addr,t),We(e,t)}}function L0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ve(e,t))return;i.uniform4iv(this.addr,t),We(e,t)}}function N0(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function I0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ve(e,t))return;i.uniform2uiv(this.addr,t),We(e,t)}}function D0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ve(e,t))return;i.uniform3uiv(this.addr,t),We(e,t)}}function U0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ve(e,t))return;i.uniform4uiv(this.addr,t),We(e,t)}}function na(i){return i.version===0&&(i.compareFunction=ru,i.needsUpdate=!0),i}function F0(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=na(Ou):r=Fu,e.setTexture2D(t||r,s)}function O0(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||ku,s)}function B0(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=na(Bu):r=Gu,e.setTextureCube(t||r,s)}function z0(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||zu,s)}function k0(i){switch(i){case 5126:return S0;case 35664:return y0;case 35665:return b0;case 35666:return E0;case 35674:return w0;case 35675:return A0;case 35676:return T0;case 5124:case 35670:return R0;case 35667:case 35671:return C0;case 35668:case 35672:return P0;case 35669:case 35673:return L0;case 5125:return N0;case 36294:return I0;case 36295:return D0;case 36296:return U0;case 35678:case 36198:case 36298:case 36306:case 35682:return F0;case 35679:case 36299:case 36307:return O0;case 35680:case 36300:case 36308:case 36293:return B0;case 36289:case 36303:case 36311:case 36292:return z0}}function G0(i,t){i.uniform1fv(this.addr,t)}function H0(i,t){const e=us(t,this.size,2);i.uniform2fv(this.addr,e)}function V0(i,t){const e=us(t,this.size,3);i.uniform3fv(this.addr,e)}function W0(i,t){const e=us(t,this.size,4);i.uniform4fv(this.addr,e)}function X0(i,t){const e=us(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function q0(i,t){const e=us(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Y0(i,t){const e=us(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function $0(i,t){i.uniform1iv(this.addr,t)}function Z0(i,t){i.uniform2iv(this.addr,t)}function J0(i,t){i.uniform3iv(this.addr,t)}function K0(i,t){i.uniform4iv(this.addr,t)}function Q0(i,t){i.uniform1uiv(this.addr,t)}function j0(i,t){i.uniform2uiv(this.addr,t)}function tg(i,t){i.uniform3uiv(this.addr,t)}function eg(i,t){i.uniform4uiv(this.addr,t)}function ng(i,t,e){const n=this.cache,s=t.length,r=ea(e,s);Ve(n,r)||(i.uniform1iv(this.addr,r),We(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=na(Ou):a=Fu;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function ig(i,t,e){const n=this.cache,s=t.length,r=ea(e,s);Ve(n,r)||(i.uniform1iv(this.addr,r),We(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||ku,r[a])}function sg(i,t,e){const n=this.cache,s=t.length,r=ea(e,s);Ve(n,r)||(i.uniform1iv(this.addr,r),We(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=na(Bu):a=Gu;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function rg(i,t,e){const n=this.cache,s=t.length,r=ea(e,s);Ve(n,r)||(i.uniform1iv(this.addr,r),We(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||zu,r[a])}function ag(i){switch(i){case 5126:return G0;case 35664:return H0;case 35665:return V0;case 35666:return W0;case 35674:return X0;case 35675:return q0;case 35676:return Y0;case 5124:case 35670:return $0;case 35667:case 35671:return Z0;case 35668:case 35672:return J0;case 35669:case 35673:return K0;case 5125:return Q0;case 36294:return j0;case 36295:return tg;case 36296:return eg;case 35678:case 36198:case 36298:case 36306:case 35682:return ng;case 35679:case 36299:case 36307:return ig;case 35680:case 36300:case 36308:case 36293:return sg;case 36289:case 36303:case 36311:case 36292:return rg}}class og{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=k0(e.type)}}class lg{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=ag(e.type)}}class cg{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const s=this.seq;for(let r=0,a=s.length;r!==a;++r){const o=s[r];o.setValue(t,e[o.id],n)}}}const Ua=/(\w+)(\])?(\[|\.)?/g;function fc(i,t){i.seq.push(t),i.map[t.id]=t}function ug(i,t,e){const n=i.name,s=n.length;for(Ua.lastIndex=0;;){const r=Ua.exec(n),a=Ua.lastIndex;let o=r[1];const l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){fc(e,c===void 0?new og(o,i,t):new lg(o,i,t));break}else{let d=e.map[o];d===void 0&&(d=new cg(o),fc(e,d)),e=d}}}class Ir{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){const o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);ug(o,l,this)}const s=[],r=[];for(const a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){const r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){const s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){const o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){const n=[];for(let s=0,r=t.length;s!==r;++s){const a=t[s];a.id in e&&n.push(a)}return n}}function dc(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const hg=37297;let fg=0;function dg(i,t){const e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){const o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}const pc=new oe;function pg(i){ve._getMatrix(pc,ve.workingColorSpace,i);const t=`mat3( ${pc.elements.map(e=>e.toFixed(4))} )`;switch(ve.getTransfer(i)){case kr:return[t,"LinearTransferOETF"];case Ae:return[t,"sRGBTransferOETF"];default:return se("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function mc(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";const a=/ERROR: 0:(\d+)/.exec(r);if(a){const o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+dg(i.getShaderSource(t),o)}else return r}function mg(i,t){const e=pg(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const gg={[Wc]:"Linear",[Xc]:"Reinhard",[qc]:"Cineon",[Go]:"ACESFilmic",[$c]:"AgX",[Zc]:"Neutral",[Yc]:"Custom"};function _g(i,t){const e=gg[t];return e===void 0?(se("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Er=new U;function vg(){ve.getLuminanceCoefficients(Er);const i=Er.x.toFixed(4),t=Er.y.toFixed(4),e=Er.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function xg(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ws).join(`
`)}function Mg(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Sg(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(t,s),a=r.name;let o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function ws(i){return i!==""}function gc(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function _c(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const yg=/^[ \t]*#include +<([\w\d./]+)>/gm;function Do(i){return i.replace(yg,bg)}function bg(i,t){const e=he[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Do(e)}const Eg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function vc(i){return i.replace(Eg,wg)}function wg(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function xc(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}const Ag={[As]:"SHADOWMAP_TYPE_PCF",[bs]:"SHADOWMAP_TYPE_VSM"};function Tg(i){return Ag[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const Rg={[Ds]:"ENVMAP_MODE_REFRACTION"};function Cg(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Rg[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}const Pg={[ko]:"ENVMAP_BLENDING_MULTIPLY",[wh]:"ENVMAP_BLENDING_MIX",[Ah]:"ENVMAP_BLENDING_ADD"};function Lg(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Pg[i.combine]||"ENVMAP_BLENDING_NONE"}function Ng(i,t,e,n){const s=i.getContext(),r=e.defines;let a=e.vertexShader,o=e.fragmentShader;const l=Tg(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=Cg(e),d=Lg(e),h=xg(e),f=Mg(r),g=s.createProgram();let v,p,m=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(v=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(ws).join(`
`),v.length>0&&(v+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(ws).join(`
`),p.length>0&&(p+=`
`)):(v=[xc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ws).join(`
`),p=[xc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",e.envMap?"#define "+d:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Yn?"#define TONE_MAPPING":"",e.toneMapping!==Yn?he.tonemapping_pars_fragment:"",e.toneMapping!==Yn?_g("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",he.colorspace_pars_fragment,mg("linearToOutputTexel",e.outputColorSpace),vg(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ws).join(`
`)),a=Do(a),a=gc(a,e),a=_c(a,e),o=Do(o),o=gc(o,e),o=_c(o,e),a=vc(a),o=vc(o),e.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,v=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,p=["#define varying in",e.glslVersion===xl?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===xl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const _=m+v+a,y=m+p+o,M=dc(s,s.VERTEX_SHADER,_),w=dc(s,s.FRAGMENT_SHADER,y);s.attachShader(g,M),s.attachShader(g,w),e.index0AttributeName!==void 0?s.bindAttribLocation(g,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function A(C){if(i.debug.checkShaderErrors){const P=s.getProgramInfoLog(g)||"",N=s.getShaderInfoLog(M)||"",Z=s.getShaderInfoLog(w)||"",D=P.trim(),W=N.trim(),$=Z.trim();let V=!0,at=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(V=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,g,M,w);else{const Q=mc(s,M,"vertex"),st=mc(s,w,"fragment");Se("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+D+`
`+Q+`
`+st)}else D!==""?se("WebGLProgram: Program Info Log:",D):(W===""||$==="")&&(at=!1);at&&(C.diagnostics={runnable:V,programLog:D,vertexShader:{log:W,prefix:v},fragmentShader:{log:$,prefix:p}})}s.deleteShader(M),s.deleteShader(w),x=new Ir(s,g),b=Sg(s,g)}let x;this.getUniforms=function(){return x===void 0&&A(this),x};let b;this.getAttributes=function(){return b===void 0&&A(this),b};let I=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return I===!1&&(I=s.getProgramParameter(g,hg)),I},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=fg++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=M,this.fragmentShader=w,this}let Ig=0;class Dg{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){const s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new Ug(t),e.set(t,n)),n}}class Ug{constructor(t){this.id=Ig++,this.code=t,this.usedTimes=0}}function Fg(i){return i===_i||i===Fr||i===Or}function Og(i,t,e,n,s,r){const a=new uu,o=new Dg,l=new Set,c=[],u=new Map,d=n.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(x){return l.add(x),x===0?"uv":`uv${x}`}function g(x,b,I,C,P,N){const Z=C.fog,D=P.geometry,W=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?C.environment:null,$=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,V=t.get(x.envMap||W,$),at=h[x.type];let Q=n.precision;x.precision!==null&&(Q=n.getMaxPrecision(x.precision),Q!==x.precision&&se("WebGLProgram.getParameters:",x.precision,"not supported, using",Q,"instead."));const st=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,mt=st!==void 0?st.length:0;let xt=0;D.morphAttributes.position!==void 0&&(xt=1),D.morphAttributes.normal!==void 0&&(xt=2),D.morphAttributes.color!==void 0&&(xt=3);let St,tt,ct,Y;if(at){const zt=Un[at];St=zt.vertexShader,tt=zt.fragmentShader}else{St=x.vertexShader,tt=x.fragmentShader;const zt=o.getVertexShaderStage(x),xe=o.getFragmentShaderStage(x);o.update(x,zt,xe),ct=zt.id,Y=xe.id}const j=i.getRenderTarget(),G=i.state.buffers.depth.getReversed(),R=P.isInstancedMesh===!0,L=P.isBatchedMesh===!0,B=!!x.map,q=!!x.matcap,ot=!!V,H=ot&&V.isPMREMTexture===!0,X=!!x.aoMap,nt=!!x.lightMap,vt=!!x.bumpMap&&x.wireframe===!1,ht=!!x.normalMap,_t=!!x.displacementMap,dt=!!x.emissiveMap,Bt=!!x.metalnessMap,Ht=!!x.roughnessMap,jt=x.anisotropy>0,O=x.clearcoat>0,ye=x.diffuseRoughness>0,Zt=x.dispersion>0,le=x.retroreflectivity>0,At=x.iridescence>0,Te=x.sheen>0,Wt=x.transmission>0,Qt=jt&&!!x.anisotropyMap,T=O&&!!x.clearcoatMap,S=O&&!!x.clearcoatNormalMap,z=O&&!!x.clearcoatRoughnessMap,bt=ye&&!!x.diffuseRoughnessMap,pt=At&&!!x.iridescenceMap,Ct=At&&!!x.iridescenceThicknessMap,yt=Te&&!!x.sheenColorMap,lt=Te&&!!x.sheenRoughnessMap,ft=!!x.specularMap,Pt=!!x.specularColorMap,F=!!x.specularIntensityMap,ut=Wt&&!!x.transmissionMap,rt=Wt&&!!x.thicknessMap,Rt=!!x.gradientMap,Mt=!!x.alphaMap,Lt=x.alphaTest>0,$t=!!x.alphaHash,ne=!!x.extensions;let wt=Yn;x.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(wt=i.toneMapping);const Jt=H?V.isCompressedCubeTexture?V.image[0].mipmaps:V.mipmaps:null,re={shaderID:at,shaderType:x.type,shaderName:x.name,vertexShader:St,fragmentShader:tt,defines:x.defines,customVertexShaderID:ct,customFragmentShaderID:Y,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:Q,batching:L,batchingColor:L&&P._colorsTexture!==null,instancing:R,instancingColor:R&&P.instanceColor!==null,instancingMorph:R&&P.morphTexture!==null,outputColorSpace:j===null?i.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:ve.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:B,matcap:q,envMap:ot,envMapMode:ot&&V.mapping,envMapPMREM:H,envMapMaxLod:H?Jt.length-1:null,envMapSize:H?Jt[0].width:null,aoMap:X,lightMap:nt,bumpMap:vt,normalMap:ht,displacementMap:_t,emissiveMap:dt,normalMapObjectSpace:ht&&x.normalMapType===Ch,normalMapTangentSpace:ht&&x.normalMapType===Br,packedNormalMap:ht&&x.normalMapType===Br&&Fg(x.normalMap.format),metalnessMap:Bt,roughnessMap:Ht,anisotropy:jt,anisotropyMap:Qt,clearcoat:O,clearcoatMap:T,clearcoatNormalMap:S,clearcoatRoughnessMap:z,diffuseRoughness:ye,diffuseRoughnessMap:bt,dispersion:Zt,retroreflection:le,iridescence:At,iridescenceMap:pt,iridescenceThicknessMap:Ct,sheen:Te,sheenColorMap:yt,sheenRoughnessMap:lt,specularMap:ft,specularColorMap:Pt,specularIntensityMap:F,transmission:Wt,transmissionMap:ut,thicknessMap:rt,gradientMap:Rt,opaque:x.transparent===!1&&x.blending===Ts&&x.alphaToCoverage===!1,alphaMap:Mt,alphaTest:Lt,alphaHash:$t,combine:x.combine,mapUv:B&&f(x.map.channel),aoMapUv:X&&f(x.aoMap.channel),lightMapUv:nt&&f(x.lightMap.channel),bumpMapUv:vt&&f(x.bumpMap.channel),normalMapUv:ht&&f(x.normalMap.channel),displacementMapUv:_t&&f(x.displacementMap.channel),emissiveMapUv:dt&&f(x.emissiveMap.channel),metalnessMapUv:Bt&&f(x.metalnessMap.channel),roughnessMapUv:Ht&&f(x.roughnessMap.channel),anisotropyMapUv:Qt&&f(x.anisotropyMap.channel),clearcoatMapUv:T&&f(x.clearcoatMap.channel),clearcoatNormalMapUv:S&&f(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:z&&f(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:bt&&f(x.diffuseRoughnessMap.channel),iridescenceMapUv:pt&&f(x.iridescenceMap.channel),iridescenceThicknessMapUv:Ct&&f(x.iridescenceThicknessMap.channel),sheenColorMapUv:yt&&f(x.sheenColorMap.channel),sheenRoughnessMapUv:lt&&f(x.sheenRoughnessMap.channel),specularMapUv:ft&&f(x.specularMap.channel),specularColorMapUv:Pt&&f(x.specularColorMap.channel),specularIntensityMapUv:F&&f(x.specularIntensityMap.channel),transmissionMapUv:ut&&f(x.transmissionMap.channel),thicknessMapUv:rt&&f(x.thicknessMap.channel),alphaMapUv:Mt&&f(x.alphaMap.channel),vertexTangents:!!D.attributes.tangent&&(ht||jt),vertexNormals:!!D.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!D.attributes.color&&D.attributes.color.itemSize===4,pointsUvs:P.isPoints===!0&&!!D.attributes.uv&&(B||Mt),fog:!!Z,useFog:x.fog===!0,fogExp2:!!Z&&Z.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||D.attributes.normal===void 0&&ht===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:G,skinning:P.isSkinnedMesh===!0,hasPositionAttribute:D.attributes.position!==void 0,morphTargets:D.morphAttributes.position!==void 0,morphNormals:D.morphAttributes.normal!==void 0,morphColors:D.morphAttributes.color!==void 0,morphTargetsCount:mt,morphTextureStride:xt,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numLightProbeGrids:N.filter(zt=>zt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&I.length>0,shadowMapType:i.shadowMap.type,toneMapping:wt,decodeVideoTexture:B&&x.map.isVideoTexture===!0&&ve.getTransfer(x.map.colorSpace)===Ae,decodeVideoTextureEmissive:dt&&x.emissiveMap.isVideoTexture===!0&&ve.getTransfer(x.emissiveMap.colorSpace)===Ae,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===Cn,flipSided:x.side===dn,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:ne&&x.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ne&&x.extensions.multiDraw===!0||L)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return re.vertexUv1s=l.has(1),re.vertexUv2s=l.has(2),re.vertexUv3s=l.has(3),l.clear(),re}function v(x){const b=[];if(x.shaderID?b.push(x.shaderID):(b.push(x.customVertexShaderID),b.push(x.customFragmentShaderID)),x.defines!==void 0)for(const I in x.defines)b.push(I),b.push(x.defines[I]);return x.isRawShaderMaterial===!1&&(p(b,x),m(b,x),b.push(i.outputColorSpace)),b.push(x.customProgramCacheKey),b.join()}function p(x,b){x.push(b.precision),x.push(b.outputColorSpace),x.push(b.envMapMode),x.push(b.envMapPMREM),x.push(b.envMapMaxLod),x.push(b.envMapSize),x.push(b.mapUv),x.push(b.alphaMapUv),x.push(b.lightMapUv),x.push(b.aoMapUv),x.push(b.bumpMapUv),x.push(b.normalMapUv),x.push(b.displacementMapUv),x.push(b.emissiveMapUv),x.push(b.metalnessMapUv),x.push(b.roughnessMapUv),x.push(b.anisotropyMapUv),x.push(b.clearcoatMapUv),x.push(b.clearcoatNormalMapUv),x.push(b.clearcoatRoughnessMapUv),x.push(b.diffuseRoughnessMapUv),x.push(b.iridescenceMapUv),x.push(b.iridescenceThicknessMapUv),x.push(b.sheenColorMapUv),x.push(b.sheenRoughnessMapUv),x.push(b.specularMapUv),x.push(b.specularColorMapUv),x.push(b.specularIntensityMapUv),x.push(b.transmissionMapUv),x.push(b.thicknessMapUv),x.push(b.combine),x.push(b.fogExp2),x.push(b.sizeAttenuation),x.push(b.morphTargetsCount),x.push(b.numSunLights),x.push(b.numDirLights),x.push(b.numPointLights),x.push(b.numSpotLights),x.push(b.numSpotLightMaps),x.push(b.numHemiLights),x.push(b.numRectAreaLights),x.push(b.numSunLightShadows),x.push(b.numDirLightShadows),x.push(b.numPointLightShadows),x.push(b.numSpotLightShadows),x.push(b.numSpotLightShadowsWithMaps),x.push(b.numLightProbes),x.push(b.numLightProbeGrids),x.push(b.shadowMapType),x.push(b.toneMapping),x.push(b.numClippingPlanes),x.push(b.numClipIntersection),x.push(b.depthPacking)}function m(x,b){a.disableAll(),b.instancing&&a.enable(0),b.instancingColor&&a.enable(1),b.instancingMorph&&a.enable(2),b.matcap&&a.enable(3),b.envMap&&a.enable(4),b.normalMapObjectSpace&&a.enable(5),b.normalMapTangentSpace&&a.enable(6),b.clearcoat&&a.enable(7),b.iridescence&&a.enable(8),b.alphaTest&&a.enable(9),b.vertexColors&&a.enable(10),b.vertexAlphas&&a.enable(11),b.vertexUv1s&&a.enable(12),b.vertexUv2s&&a.enable(13),b.vertexUv3s&&a.enable(14),b.vertexTangents&&a.enable(15),b.anisotropy&&a.enable(16),b.alphaHash&&a.enable(17),b.batching&&a.enable(18),b.dispersion&&a.enable(19),b.retroreflection&&a.enable(24),b.diffuseRoughness&&a.enable(25),b.batchingColor&&a.enable(20),b.gradientMap&&a.enable(21),b.packedNormalMap&&a.enable(22),b.vertexNormals&&a.enable(23),x.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),b.numLightProbeGrids>0&&a.enable(22),b.hasPositionAttribute&&a.enable(23),x.push(a.mask)}function _(x){const b=h[x.type];let I;if(b){const C=Un[b];I=ad.clone(C.uniforms)}else I=x.uniforms;return I}function y(x,b){let I=u.get(b);return I!==void 0?++I.usedTimes:(I=new Ng(i,b,x,s),c.push(I),u.set(b,I)),I}function M(x){if(--x.usedTimes===0){const b=c.indexOf(x);c[b]=c[c.length-1],c.pop(),u.delete(x.cacheKey),x.destroy()}}function w(x){o.remove(x)}function A(){o.dispose()}return{getParameters:g,getProgramCacheKey:v,getUniforms:_,acquireProgram:y,releaseProgram:M,releaseShaderCache:w,programs:c,dispose:A}}function Bg(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function zg(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Mc(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Sc(){const i=[];let t=0;const e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(h){let f=0;return h.isInstancedMesh&&(f+=2),h.isSkinnedMesh&&(f+=1),f}function o(h,f,g,v,p,m){let _=i[t];return _===void 0?(_={id:h.id,object:h,geometry:f,material:g,materialVariant:a(h),groupOrder:v,renderOrder:h.renderOrder,z:p,group:m},i[t]=_):(_.id=h.id,_.object=h,_.geometry=f,_.material=g,_.materialVariant=a(h),_.groupOrder=v,_.renderOrder=h.renderOrder,_.z=p,_.group=m),t++,_}function l(h,f,g,v,p,m,_){_.reversedDepth===!0&&(p=-p);const y=o(h,f,g,v,p,m);g.transmission>0?n.push(y):g.transparent===!0?s.push(y):e.push(y)}function c(h,f,g,v,p,m){const _=o(h,f,g,v,p,m);g.transmission>0?n.unshift(_):g.transparent===!0?s.unshift(_):e.unshift(_)}function u(h,f){e.length>1&&e.sort(h||zg),n.length>1&&n.sort(f||Mc),s.length>1&&s.sort(f||Mc)}function d(){for(let h=t,f=i.length;h<f;h++){const g=i[h];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:d,sort:u}}function kg(){let i=new WeakMap;function t(n,s){const r=i.get(n);let a;return r===void 0?(a=new Sc,i.set(n,[a])):s>=r.length?(a=new Sc,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function Gg(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new U,color:new Kt};break;case"SpotLight":e={position:new U,direction:new U,color:new Kt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new U,color:new Kt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new U,skyColor:new Kt,groundColor:new Kt};break;case"RectAreaLight":e={color:new Kt,position:new U,halfWidth:new U,halfHeight:new U};break}return i[t.id]=e,e}}}function Hg(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Et};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Et};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Et,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let Vg=0;function Wg(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Xg(i){const t=new Gg,e=Hg(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new U);const s=new U,r=new Re,a=new Re;function o(c){let u=0,d=0,h=0;for(let N=0;N<9;N++)n.probe[N].set(0,0,0);let f=0,g=0,v=0,p=0,m=0,_=0,y=0,M=0,w=0,A=0,x=0,b=0,I=0,C=0;c.sort(Wg);for(let N=0,Z=c.length;N<Z;N++){const D=c[N],W=D.color,$=D.intensity,V=D.distance;let at=null;if(D.shadow&&D.shadow.map&&(D.shadow.map.texture.format===_i?at=D.shadow.map.texture:at=D.shadow.map.depthTexture||D.shadow.map.texture),D.isAmbientLight)u+=W.r*$,d+=W.g*$,h+=W.b*$;else if(D.isLightProbe){for(let Q=0;Q<9;Q++)n.probe[Q].addScaledVector(D.sh.coefficients[Q],$);C++}else if(D.isSunLight){const Q=t.get(D);if(Q.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){const st=D.shadow,mt=e.get(D);mt.shadowIntensity=st.intensity,mt.shadowBias=st.bias,mt.shadowNormalBias=st.normalBias,mt.shadowRadius=st.radius,mt.shadowMapSize.copy(st.mapSize).multiply(st.getFrameExtents()),n.sunShadow[g]=mt,n.sunShadowMap[g]=at;const xt=st.getViewportCount();for(let St=0;St<xt;St++)n.sunShadowMatrix[v+St]=st.getMatrix(St),n.sunShadowCascade[v+St]=st._cascadeData[St];v+=xt,g++}n.sun[f]=Q,f++}else if(D.isDirectionalLight){const Q=t.get(D);if(Q.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){const st=D.shadow,mt=e.get(D);mt.shadowIntensity=st.intensity,mt.shadowBias=st.bias,mt.shadowNormalBias=st.normalBias,mt.shadowRadius=st.radius,mt.shadowMapSize=st.mapSize,n.directionalShadow[p]=mt,n.directionalShadowMap[p]=at,n.directionalShadowMatrix[p]=D.shadow.matrix,w++}n.directional[p]=Q,p++}else if(D.isSpotLight){const Q=t.get(D);Q.position.setFromMatrixPosition(D.matrixWorld),Q.color.copy(W).multiplyScalar($),Q.distance=V,Q.coneCos=Math.cos(D.angle),Q.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),Q.decay=D.decay,n.spot[_]=Q;const st=D.shadow;if(D.map&&(n.spotLightMap[b]=D.map,b++,st.updateMatrices(D),D.castShadow&&I++),n.spotLightMatrix[_]=st.matrix,D.castShadow){const mt=e.get(D);mt.shadowIntensity=st.intensity,mt.shadowBias=st.bias,mt.shadowNormalBias=st.normalBias,mt.shadowRadius=st.radius,mt.shadowMapSize=st.mapSize,n.spotShadow[_]=mt,n.spotShadowMap[_]=at,x++}_++}else if(D.isRectAreaLight){const Q=t.get(D);Q.color.copy(W).multiplyScalar($),Q.halfWidth.set(D.width*.5,0,0),Q.halfHeight.set(0,D.height*.5,0),n.rectArea[y]=Q,y++}else if(D.isPointLight){const Q=t.get(D);if(Q.color.copy(D.color).multiplyScalar(D.intensity),Q.distance=D.distance,Q.decay=D.decay,D.castShadow){const st=D.shadow,mt=e.get(D);mt.shadowIntensity=st.intensity,mt.shadowBias=st.bias,mt.shadowNormalBias=st.normalBias,mt.shadowRadius=st.radius,mt.shadowMapSize=st.mapSize,mt.shadowCameraNear=st.camera.near,mt.shadowCameraFar=st.camera.far,n.pointShadow[m]=mt,n.pointShadowMap[m]=at,n.pointShadowMatrix[m]=D.shadow.matrix,A++}n.point[m]=Q,m++}else if(D.isHemisphereLight){const Q=t.get(D);Q.skyColor.copy(D.color).multiplyScalar($),Q.groundColor.copy(D.groundColor).multiplyScalar($),n.hemi[M]=Q,M++}}y>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Gt.LTC_FLOAT_1,n.rectAreaLTC2=Gt.LTC_FLOAT_2):(n.rectAreaLTC1=Gt.LTC_HALF_1,n.rectAreaLTC2=Gt.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=d,n.ambient[2]=h;const P=n.hash;(P.sunLength!==f||P.directionalLength!==p||P.pointLength!==m||P.spotLength!==_||P.rectAreaLength!==y||P.hemiLength!==M||P.numSunShadows!==g||P.numDirectionalShadows!==w||P.numPointShadows!==A||P.numSpotShadows!==x||P.numSpotMaps!==b||P.numLightProbes!==C)&&(n.sun.length=f,n.directional.length=p,n.spot.length=_,n.rectArea.length=y,n.point.length=m,n.hemi.length=M,n.sunShadow.length=g,n.sunShadowMap.length=g,n.sunShadowMatrix.length=v,n.sunShadowCascade.length=v,n.directionalShadow.length=w,n.directionalShadowMap.length=w,n.directionalShadowMatrix.length=w,n.pointShadow.length=A,n.pointShadowMap.length=A,n.pointShadowMatrix.length=A,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+b-I,n.spotLightMap.length=b,n.numSpotLightShadowsWithMaps=I,n.numLightProbes=C,P.sunLength=f,P.directionalLength=p,P.pointLength=m,P.spotLength=_,P.rectAreaLength=y,P.hemiLength=M,P.numSunShadows=g,P.numDirectionalShadows=w,P.numPointShadows=A,P.numSpotShadows=x,P.numSpotMaps=b,P.numLightProbes=C,n.version=Vg++)}function l(c,u){let d=0,h=0,f=0,g=0,v=0,p=0;const m=u.matrixWorldInverse;for(let _=0,y=c.length;_<y;_++){const M=c[_];if(M.isSunLight){const w=n.sun[d];w.direction.setFromMatrixPosition(M.matrixWorld),w.direction.transformDirection(m),d++}else if(M.isDirectionalLight){const w=n.directional[h];w.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(m),h++}else if(M.isSpotLight){const w=n.spot[g];w.position.setFromMatrixPosition(M.matrixWorld),w.position.applyMatrix4(m),w.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(m),g++}else if(M.isRectAreaLight){const w=n.rectArea[v];w.position.setFromMatrixPosition(M.matrixWorld),w.position.applyMatrix4(m),a.identity(),r.copy(M.matrixWorld),r.premultiply(m),a.extractRotation(r),w.halfWidth.set(M.width*.5,0,0),w.halfHeight.set(0,M.height*.5,0),w.halfWidth.applyMatrix4(a),w.halfHeight.applyMatrix4(a),v++}else if(M.isPointLight){const w=n.point[f];w.position.setFromMatrixPosition(M.matrixWorld),w.position.applyMatrix4(m),f++}else if(M.isHemisphereLight){const w=n.hemi[p];w.direction.setFromMatrixPosition(M.matrixWorld),w.direction.transformDirection(m),p++}}}return{setup:o,setupView:l,state:n}}function yc(i){const t=new Xg(i),e=[],n=[],s=[];function r(d){u.camera=d,e.length=0,n.length=0,s.length=0}function a(d){d.isLightProbeGrid?s.push(d):e.push(d)}function o(d){n.push(d)}function l(){t.setup(e),s.sort((d,h)=>d.priority-h.priority||d.id-h.id)}function c(d){t.setupView(e,d)}const u={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function qg(i){let t=new WeakMap;function e(s,r=0){const a=t.get(s);let o;return a===void 0?(o=new yc(i),t.set(s,[o])):r>=a.length?(o=new yc(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}const Yg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,$g=`uniform sampler2D shadow_pass;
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
}`,Zg=[new U(1,0,0),new U(-1,0,0),new U(0,1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1)],Jg=[new U(0,-1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1),new U(0,-1,0),new U(0,-1,0)],bc=new Re,Ss=new U,Fa=new U;function Kg(i,t,e){let n=new zs;const s=new Et,r=new Et,a=new De,o=new hd,l=new fd,c={},u=e.maxTextureSize,d={[gi]:dn,[dn]:gi,[Cn]:Cn},h=new Mi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Et},radius:{value:4}},vertexShader:Yg,fragmentShader:$g}),f=h.clone();f.defines.HORIZONTAL_PASS=1;const g=new ke;g.setAttribute("position",new pn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new He(g,h),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=As;let m=this.type;this.render=function(A,x,b){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||A.length===0)return;this.type===ah&&(se("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=As);const I=i.getRenderTarget(),C=i.getActiveCubeFace(),P=i.getActiveMipmapLevel(),N=i.state;N.setBlending(Qi),N.buffers.depth.getReversed()===!0?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);const Z=m!==this.type;Z&&x.traverse(function(D){D.material&&(Array.isArray(D.material)?D.material.forEach(W=>W.needsUpdate=!0):D.material.needsUpdate=!0)});for(let D=0,W=A.length;D<W;D++){const $=A[D],V=$.shadow;if(V===void 0){se("WebGLShadowMap:",$,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;s.copy(V.mapSize);const at=V.getFrameExtents();s.multiply(at),r.copy(V.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/at.x),s.x=r.x*at.x,V.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/at.y),s.y=r.y*at.y,V.mapSize.y=r.y));const Q=i.state.buffers.depth.getReversed();if(V.camera._reversedDepth=Q,V.map===null||Z===!0){if(V.map!==null&&(V.map.depthTexture!==null&&(V.map.depthTexture.dispose(),V.map.depthTexture=null),V.map.dispose()),this.type===bs){if($.isPointLight){se("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}V.map=new On(s.x,s.y,{format:_i,type:zn,minFilter:fn,magFilter:fn,generateMipmaps:!1}),V.map.texture.name=$.name+".shadowMap",V.map.depthTexture=new is(s.x,s.y,Pn),V.map.depthTexture.name=$.name+".shadowMapDepth",V.map.depthTexture.format=oi,V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=je,V.map.depthTexture.magFilter=je}else $.isPointLight?(V.map=new ol(s.x),V.map.depthTexture=new vu(s.x,Bn)):(V.map=new On(s.x,s.y),V.map.depthTexture=new is(s.x,s.y,Bn)),V.map.depthTexture.name=$.name+".shadowMap",V.map.depthTexture.format=oi,this.type===As?(V.map.depthTexture.compareFunction=Q?su:iu,V.map.depthTexture.minFilter=fn,V.map.depthTexture.magFilter=fn):(V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=je,V.map.depthTexture.magFilter=je);V.camera.updateProjectionMatrix()}V.map.isWebGLCubeRenderTarget!==!0&&(V.map.width!==s.x||V.map.height!==s.y)&&V.map.setSize(s.x,s.y);const st=V.map.isWebGLCubeRenderTarget?6:V.getViewportCount();$.isPointLight!==!0&&V.updateMatrices($,b);const mt=(V.camera.layers.mask&4294967294)!==0?V.camera.layers:b.layers;for(let xt=0;xt<st;xt++){const St=V.getCamera(xt);if($.isPointLight){const tt=V.camera,ct=V.matrix,Y=$.distance||tt.far;Y!==tt.far&&(tt.far=Y,tt.updateProjectionMatrix()),Ss.setFromMatrixPosition($.matrixWorld),tt.position.copy(Ss),Fa.copy(tt.position),Fa.add(Zg[xt]),tt.up.copy(Jg[xt]),tt.lookAt(Fa),tt.updateMatrixWorld(),ct.makeTranslation(-Ss.x,-Ss.y,-Ss.z),bc.multiplyMatrices(tt.projectionMatrix,tt.matrixWorldInverse),V._frustum.setFromProjectionMatrix(bc,tt.coordinateSystem,tt.reversedDepth)}if(V.map.isWebGLCubeRenderTarget)i.setRenderTarget(V.map,xt),i.clear();else{xt===0&&(i.setRenderTarget(V.map),i.clear());const tt=V.getViewport(xt);a.set(r.x*tt.x,r.y*tt.y,r.x*tt.z,r.y*tt.w),N.viewport(a)}n=V.getFrustum(xt),M(x,b,St,$,mt,this.type)}V.isPointLightShadow!==!0&&this.type===bs&&_(V,b),V.needsUpdate=!1}m=this.type,p.needsUpdate=!1,i.setRenderTarget(I,C,P)};function _(A,x){const b=t.update(v);h.defines.VSM_SAMPLES!==A.blurSamples&&(h.defines.VSM_SAMPLES=A.blurSamples,f.defines.VSM_SAMPLES=A.blurSamples,h.needsUpdate=!0,f.needsUpdate=!0),A.mapPass===null?A.mapPass=new On(s.x,s.y,{format:_i,type:zn}):(A.mapPass.width!==A.map.width||A.mapPass.height!==A.map.height)&&A.mapPass.setSize(A.map.width,A.map.height),h.uniforms.shadow_pass.value=A.map.depthTexture,h.uniforms.resolution.value.set(A.map.width,A.map.height),h.uniforms.radius.value=A.radius,i.setRenderTarget(A.mapPass),i.clear(),i.renderBufferDirect(x,null,b,h,v,null),f.uniforms.shadow_pass.value=A.mapPass.texture,f.uniforms.resolution.value.set(A.map.width,A.map.height),f.uniforms.radius.value=A.radius,i.setRenderTarget(A.map),i.clear(),i.renderBufferDirect(x,null,b,f,v,null)}function y(A,x,b,I){let C=null;const P=b.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(P!==void 0)C=P;else if(C=b.isPointLight===!0?l:o,i.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){const N=C.uuid,Z=x.uuid;let D=c[N];D===void 0&&(D={},c[N]=D);let W=D[Z];W===void 0&&(W=C.clone(),D[Z]=W,x.addEventListener("dispose",w)),C=W}if(C.visible=x.visible,C.wireframe=x.wireframe,I===bs?C.side=x.shadowSide!==null?x.shadowSide:x.side:C.side=x.shadowSide!==null?x.shadowSide:d[x.side],C.alphaMap=x.alphaMap,C.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,C.map=x.map,C.clipShadows=x.clipShadows,C.clippingPlanes=x.clippingPlanes,C.clipIntersection=x.clipIntersection,C.displacementMap=x.displacementMap,C.displacementScale=x.displacementScale,C.displacementBias=x.displacementBias,C.wireframeLinewidth=x.wireframeLinewidth,C.linewidth=x.linewidth,b.isPointLight===!0&&C.isMeshDistanceMaterial===!0){const N=i.properties.get(C);N.light=b}return C}function M(A,x,b,I,C,P){if(A.visible===!1)return;if(A.layers.test(C)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&P===bs)&&(!A.frustumCulled||A.intersectsFrustum(n))){A.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,A.matrixWorld);const D=t.update(A),W=A.material;if(Array.isArray(W)){const $=D.groups;for(let V=0,at=$.length;V<at;V++){const Q=$[V],st=W[Q.materialIndex];if(st&&st.visible){const mt=y(A,st,I,P);A.onBeforeShadow(i,A,x,b,D,mt,Q),i.renderBufferDirect(b,null,D,mt,A,Q),A.onAfterShadow(i,A,x,b,D,mt,Q)}}}else if(W.visible){const $=y(A,W,I,P);A.onBeforeShadow(i,A,x,b,D,$,null),i.renderBufferDirect(b,null,D,$,A,null),A.onAfterShadow(i,A,x,b,D,$,null)}}const Z=A.children;for(let D=0,W=Z.length;D<W;D++)M(Z[D],x,b,I,C,P)}function w(A){A.target.removeEventListener("dispose",w);for(const b in c){const I=c[b],C=A.target.uuid;C in I&&(I[C].dispose(),delete I[C])}}}function Qg(i,t){function e(){let F=!1;const ut=new De;let rt=null;const Rt=new De(0,0,0,0);return{setMask:function(Mt){rt!==Mt&&!F&&(i.colorMask(Mt,Mt,Mt,Mt),rt=Mt)},setLocked:function(Mt){F=Mt},setClear:function(Mt,Lt,$t,ne,wt){wt===!0&&(Mt*=ne,Lt*=ne,$t*=ne),ut.set(Mt,Lt,$t,ne),Rt.equals(ut)===!1&&(i.clearColor(Mt,Lt,$t,ne),Rt.copy(ut))},reset:function(){F=!1,rt=null,Rt.set(-1,0,0,0)}}}function n(){let F=!1,ut=!1,rt=null,Rt=null,Mt=null;return{setReversed:function(Lt){if(ut!==Lt){const $t=t.get("EXT_clip_control");Lt?$t.clipControlEXT($t.LOWER_LEFT_EXT,$t.ZERO_TO_ONE_EXT):$t.clipControlEXT($t.LOWER_LEFT_EXT,$t.NEGATIVE_ONE_TO_ONE_EXT),ut=Lt;const ne=Mt;Mt=null,this.setClear(ne)}},getReversed:function(){return ut},setTest:function(Lt){Lt?G(i.DEPTH_TEST):R(i.DEPTH_TEST)},setMask:function(Lt){rt!==Lt&&!F&&(i.depthMask(Lt),rt=Lt)},setFunc:function(Lt){if(ut&&(Lt=zh[Lt]),Rt!==Lt){switch(Lt){case qa:i.depthFunc(i.NEVER);break;case Ya:i.depthFunc(i.ALWAYS);break;case $a:i.depthFunc(i.LESS);break;case Is:i.depthFunc(i.LEQUAL);break;case Za:i.depthFunc(i.EQUAL);break;case Ja:i.depthFunc(i.GEQUAL);break;case Ka:i.depthFunc(i.GREATER);break;case Qa:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Rt=Lt}},setLocked:function(Lt){F=Lt},setClear:function(Lt){Mt!==Lt&&(Mt=Lt,ut&&(Lt=1-Lt),i.clearDepth(Lt))},reset:function(){F=!1,rt=null,Rt=null,Mt=null,ut=!1}}}function s(){let F=!1,ut=null,rt=null,Rt=null,Mt=null,Lt=null,$t=null,ne=null,wt=null;return{setTest:function(Jt){F||(Jt?G(i.STENCIL_TEST):R(i.STENCIL_TEST))},setMask:function(Jt){ut!==Jt&&!F&&(i.stencilMask(Jt),ut=Jt)},setFunc:function(Jt,re,zt){(rt!==Jt||Rt!==re||Mt!==zt)&&(i.stencilFunc(Jt,re,zt),rt=Jt,Rt=re,Mt=zt)},setOp:function(Jt,re,zt){(Lt!==Jt||$t!==re||ne!==zt)&&(i.stencilOp(Jt,re,zt),Lt=Jt,$t=re,ne=zt)},setLocked:function(Jt){F=Jt},setClear:function(Jt){wt!==Jt&&(i.clearStencil(Jt),wt=Jt)},reset:function(){F=!1,ut=null,rt=null,Rt=null,Mt=null,Lt=null,$t=null,ne=null,wt=null}}}const r=new e,a=new n,o=new s;let l={};const c=new WeakMap;let u={},d={},h={},f=new WeakMap,g=[],v=null,p=!1,m=null,_=null,y=null,M=null,w=null,A=null,x=null,b=new Kt(0,0,0),I=0,C=!1,P=null,N=null,Z=null,D=null,W=null;const $=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let V=!1,at=0;const Q=i.getParameter(i.VERSION);Q.indexOf("WebGL")!==-1?(at=parseFloat(/^WebGL (\d)/.exec(Q)[1]),V=at>=1):Q.indexOf("OpenGL ES")!==-1&&(at=parseFloat(/^OpenGL ES (\d)/.exec(Q)[1]),V=at>=2);let st=null,mt={};const xt=i.getParameter(i.SCISSOR_BOX),St=i.getParameter(i.VIEWPORT),tt=new De().fromArray(xt),ct=new De().fromArray(St);function Y(F,ut,rt,Rt){const Mt=new Uint8Array(4),Lt=i.createTexture();i.bindTexture(F,Lt),i.texParameteri(F,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(F,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let $t=0;$t<rt;$t++)F===i.TEXTURE_3D||F===i.TEXTURE_2D_ARRAY?i.texImage3D(ut,0,i.RGBA,1,1,Rt,0,i.RGBA,i.UNSIGNED_BYTE,Mt):i.texImage2D(ut+$t,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Mt);return Lt}const j={};j[i.TEXTURE_2D]=Y(i.TEXTURE_2D,i.TEXTURE_2D,1),j[i.TEXTURE_CUBE_MAP]=Y(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),j[i.TEXTURE_2D_ARRAY]=Y(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),j[i.TEXTURE_3D]=Y(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),G(i.DEPTH_TEST),a.setFunc(Is),vt(!1),ht(ml),G(i.CULL_FACE),X(Qi);function G(F){u[F]!==!0&&(i.enable(F),u[F]=!0)}function R(F){u[F]!==!1&&(i.disable(F),u[F]=!1)}function L(F,ut){return h[F]!==ut?(i.bindFramebuffer(F,ut),h[F]=ut,F===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=ut),F===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=ut),!0):!1}function B(F,ut){let rt=g,Rt=!1;if(F){rt=f.get(ut),rt===void 0&&(rt=[],f.set(ut,rt));const Mt=F.textures;if(rt.length!==Mt.length||rt[0]!==i.COLOR_ATTACHMENT0){for(let Lt=0,$t=Mt.length;Lt<$t;Lt++)rt[Lt]=i.COLOR_ATTACHMENT0+Lt;rt.length=Mt.length,Rt=!0}}else rt[0]!==i.BACK&&(rt[0]=i.BACK,Rt=!0);Rt&&i.drawBuffers(rt)}function q(F){return v!==F?(i.useProgram(F),v=F,!0):!1}const ot={[$i]:i.FUNC_ADD,[lh]:i.FUNC_SUBTRACT,[ch]:i.FUNC_REVERSE_SUBTRACT};ot[uh]=i.MIN,ot[hh]=i.MAX;const H={[fh]:i.ZERO,[dh]:i.ONE,[ph]:i.SRC_COLOR,[Hc]:i.SRC_ALPHA,[Mh]:i.SRC_ALPHA_SATURATE,[vh]:i.DST_COLOR,[gh]:i.DST_ALPHA,[mh]:i.ONE_MINUS_SRC_COLOR,[Vc]:i.ONE_MINUS_SRC_ALPHA,[xh]:i.ONE_MINUS_DST_COLOR,[_h]:i.ONE_MINUS_DST_ALPHA,[Sh]:i.CONSTANT_COLOR,[yh]:i.ONE_MINUS_CONSTANT_COLOR,[bh]:i.CONSTANT_ALPHA,[Eh]:i.ONE_MINUS_CONSTANT_ALPHA};function X(F,ut,rt,Rt,Mt,Lt,$t,ne,wt,Jt){if(F===Qi){p===!0&&(R(i.BLEND),p=!1);return}if(p===!1&&(G(i.BLEND),p=!0),F!==oh){if(F!==m||Jt!==C){if((_!==$i||w!==$i)&&(i.blendEquation(i.FUNC_ADD),_=$i,w=$i),Jt)switch(F){case Ts:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case gl:i.blendFunc(i.ONE,i.ONE);break;case _l:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case vl:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Se("WebGLState: Invalid blending: ",F);break}else switch(F){case Ts:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case gl:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case _l:Se("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case vl:Se("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Se("WebGLState: Invalid blending: ",F);break}y=null,M=null,A=null,x=null,b.set(0,0,0),I=0,m=F,C=Jt}return}Mt=Mt||ut,Lt=Lt||rt,$t=$t||Rt,(ut!==_||Mt!==w)&&(i.blendEquationSeparate(ot[ut],ot[Mt]),_=ut,w=Mt),(rt!==y||Rt!==M||Lt!==A||$t!==x)&&(i.blendFuncSeparate(H[rt],H[Rt],H[Lt],H[$t]),y=rt,M=Rt,A=Lt,x=$t),(ne.equals(b)===!1||wt!==I)&&(i.blendColor(ne.r,ne.g,ne.b,wt),b.copy(ne),I=wt),m=F,C=!1}function nt(F,ut){F.side===Cn?R(i.CULL_FACE):G(i.CULL_FACE);let rt=F.side===dn;ut&&(rt=!rt),vt(rt),F.blending===Ts&&F.transparent===!1?X(Qi):X(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),a.setFunc(F.depthFunc),a.setTest(F.depthTest),a.setMask(F.depthWrite),r.setMask(F.colorWrite);const Rt=F.stencilWrite;o.setTest(Rt),Rt&&(o.setMask(F.stencilWriteMask),o.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),o.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),dt(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?G(i.SAMPLE_ALPHA_TO_COVERAGE):R(i.SAMPLE_ALPHA_TO_COVERAGE)}function vt(F){P!==F&&(F?i.frontFace(i.CW):i.frontFace(i.CCW),P=F)}function ht(F){F!==sh?(G(i.CULL_FACE),F!==N&&(F===ml?i.cullFace(i.BACK):F===rh?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):R(i.CULL_FACE),N=F}function _t(F){F!==Z&&(V&&i.lineWidth(F),Z=F)}function dt(F,ut,rt){F?(G(i.POLYGON_OFFSET_FILL),(D!==ut||W!==rt)&&(D=ut,W=rt,a.getReversed()&&(ut=-ut,rt=-rt),i.polygonOffset(ut,rt))):R(i.POLYGON_OFFSET_FILL)}function Bt(F){F?G(i.SCISSOR_TEST):R(i.SCISSOR_TEST)}function Ht(F){F===void 0&&(F=i.TEXTURE0+$-1),st!==F&&(i.activeTexture(F),st=F)}function jt(F,ut,rt){rt===void 0&&(st===null?rt=i.TEXTURE0+$-1:rt=st);let Rt=mt[rt];Rt===void 0&&(Rt={type:void 0,texture:void 0},mt[rt]=Rt),(Rt.type!==F||Rt.texture!==ut)&&(st!==rt&&(i.activeTexture(rt),st=rt),i.bindTexture(F,ut||j[F]),Rt.type=F,Rt.texture=ut)}function O(){const F=mt[st];F!==void 0&&F.type!==void 0&&(i.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function ye(){try{i.compressedTexImage2D(...arguments)}catch(F){Se("WebGLState:",F)}}function Zt(){try{i.compressedTexImage3D(...arguments)}catch(F){Se("WebGLState:",F)}}function le(){try{i.texSubImage2D(...arguments)}catch(F){Se("WebGLState:",F)}}function At(){try{i.texSubImage3D(...arguments)}catch(F){Se("WebGLState:",F)}}function Te(){try{i.compressedTexSubImage2D(...arguments)}catch(F){Se("WebGLState:",F)}}function Wt(){try{i.compressedTexSubImage3D(...arguments)}catch(F){Se("WebGLState:",F)}}function Qt(){try{i.texStorage2D(...arguments)}catch(F){Se("WebGLState:",F)}}function T(){try{i.texStorage3D(...arguments)}catch(F){Se("WebGLState:",F)}}function S(){try{i.texImage2D(...arguments)}catch(F){Se("WebGLState:",F)}}function z(){try{i.texImage3D(...arguments)}catch(F){Se("WebGLState:",F)}}function bt(F){return d[F]!==void 0?d[F]:i.getParameter(F)}function pt(F,ut){d[F]!==ut&&(i.pixelStorei(F,ut),d[F]=ut)}function Ct(F){tt.equals(F)===!1&&(i.scissor(F.x,F.y,F.z,F.w),tt.copy(F))}function yt(F){ct.equals(F)===!1&&(i.viewport(F.x,F.y,F.z,F.w),ct.copy(F))}function lt(F,ut){let rt=c.get(ut);rt===void 0&&(rt=new WeakMap,c.set(ut,rt));let Rt=rt.get(F);Rt===void 0&&(Rt=i.getUniformBlockIndex(ut,F.name),i.uniformBlockBinding(ut,Rt,Rt),rt.set(F,Rt))}function ft(F,ut,rt){const Mt=c.get(ut).get(F);l[Mt]!==rt&&(i.bindBufferBase(i.UNIFORM_BUFFER,Mt,rt),l[Mt]=rt)}function Pt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},d={},st=null,mt={},h={},l={},f=new WeakMap,g=[],v=null,p=!1,m=null,_=null,y=null,M=null,w=null,A=null,x=null,b=new Kt(0,0,0),I=0,C=!1,P=null,N=null,Z=null,D=null,W=null,tt.set(0,0,i.canvas.width,i.canvas.height),ct.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:G,disable:R,bindFramebuffer:L,drawBuffers:B,useProgram:q,setBlending:X,setMaterial:nt,setFlipSided:vt,setCullFace:ht,setLineWidth:_t,setPolygonOffset:dt,setScissorTest:Bt,activeTexture:Ht,bindTexture:jt,unbindTexture:O,compressedTexImage2D:ye,compressedTexImage3D:Zt,texImage2D:S,texImage3D:z,pixelStorei:pt,getParameter:bt,updateUBOMapping:lt,uniformBlockBinding:ft,texStorage2D:Qt,texStorage3D:T,texSubImage2D:le,texSubImage3D:At,compressedTexSubImage2D:Te,compressedTexSubImage3D:Wt,scissor:Ct,viewport:yt,reset:Pt}}function jg(i,t,e,n,s,r,a){const o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Et,u=new WeakMap,d=new Set;let h;const f=new WeakMap,g=new Set,v=new FinalizationRegistry(T=>g.delete(T));let p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(T,S){return p?new OffscreenCanvas(T,S):Gr("canvas")}function _(T,S,z){let bt=1;const pt=Qt(T);if((pt.width>z||pt.height>z)&&(bt=z/Math.max(pt.width,pt.height)),bt<1)if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap||typeof VideoFrame<"u"&&T instanceof VideoFrame){const Ct=Math.floor(bt*pt.width),yt=Math.floor(bt*pt.height);h===void 0&&(h=m(Ct,yt));const lt=S?m(Ct,yt):h;return lt.width=Ct,lt.height=yt,lt.getContext("2d").drawImage(T,0,0,Ct,yt),se("WebGLRenderer: Texture has been resized from ("+pt.width+"x"+pt.height+") to ("+Ct+"x"+yt+")."),lt}else return"data"in T&&se("WebGLRenderer: Image in DataTexture is too big ("+pt.width+"x"+pt.height+")."),T;return T}function y(T){return T.generateMipmaps}function M(T){i.generateMipmap(T)}function w(T){return T.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:T.isWebGL3DRenderTarget?i.TEXTURE_3D:T.isWebGLArrayRenderTarget||T.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function A(T,S,z,bt,pt,Ct=!1){if(T!==null){if(i[T]!==void 0)return i[T];se("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let yt;bt&&(yt=t.get("EXT_texture_norm16"),yt||se("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let lt=S;if(S===i.RED&&(z===i.FLOAT&&(lt=i.R32F),z===i.HALF_FLOAT&&(lt=i.R16F),z===i.UNSIGNED_BYTE&&(lt=i.R8),z===i.UNSIGNED_SHORT&&yt&&(lt=yt.R16_EXT),z===i.SHORT&&yt&&(lt=yt.R16_SNORM_EXT)),S===i.RED_INTEGER&&(z===i.UNSIGNED_BYTE&&(lt=i.R8UI),z===i.UNSIGNED_SHORT&&(lt=i.R16UI),z===i.UNSIGNED_INT&&(lt=i.R32UI),z===i.BYTE&&(lt=i.R8I),z===i.SHORT&&(lt=i.R16I),z===i.INT&&(lt=i.R32I)),S===i.RG&&(z===i.FLOAT&&(lt=i.RG32F),z===i.HALF_FLOAT&&(lt=i.RG16F),z===i.UNSIGNED_BYTE&&(lt=i.RG8),z===i.UNSIGNED_SHORT&&yt&&(lt=yt.RG16_EXT),z===i.SHORT&&yt&&(lt=yt.RG16_SNORM_EXT)),S===i.RG_INTEGER&&(z===i.UNSIGNED_BYTE&&(lt=i.RG8UI),z===i.UNSIGNED_SHORT&&(lt=i.RG16UI),z===i.UNSIGNED_INT&&(lt=i.RG32UI),z===i.BYTE&&(lt=i.RG8I),z===i.SHORT&&(lt=i.RG16I),z===i.INT&&(lt=i.RG32I)),S===i.RGB_INTEGER&&(z===i.UNSIGNED_BYTE&&(lt=i.RGB8UI),z===i.UNSIGNED_SHORT&&(lt=i.RGB16UI),z===i.UNSIGNED_INT&&(lt=i.RGB32UI),z===i.BYTE&&(lt=i.RGB8I),z===i.SHORT&&(lt=i.RGB16I),z===i.INT&&(lt=i.RGB32I)),S===i.RGBA_INTEGER&&(z===i.UNSIGNED_BYTE&&(lt=i.RGBA8UI),z===i.UNSIGNED_SHORT&&(lt=i.RGBA16UI),z===i.UNSIGNED_INT&&(lt=i.RGBA32UI),z===i.BYTE&&(lt=i.RGBA8I),z===i.SHORT&&(lt=i.RGBA16I),z===i.INT&&(lt=i.RGBA32I)),S===i.RGB&&(z===i.UNSIGNED_SHORT&&yt&&(lt=yt.RGB16_EXT),z===i.SHORT&&yt&&(lt=yt.RGB16_SNORM_EXT),z===i.UNSIGNED_INT_5_9_9_9_REV&&(lt=i.RGB9_E5),z===i.UNSIGNED_INT_10F_11F_11F_REV&&(lt=i.R11F_G11F_B10F)),S===i.RGBA){const ft=Ct?kr:ve.getTransfer(pt);z===i.FLOAT&&(lt=i.RGBA32F),z===i.HALF_FLOAT&&(lt=i.RGBA16F),z===i.UNSIGNED_BYTE&&(lt=ft===Ae?i.SRGB8_ALPHA8:i.RGBA8),z===i.UNSIGNED_SHORT&&yt&&(lt=yt.RGBA16_EXT),z===i.SHORT&&yt&&(lt=yt.RGBA16_SNORM_EXT),z===i.UNSIGNED_SHORT_4_4_4_4&&(lt=i.RGBA4),z===i.UNSIGNED_SHORT_5_5_5_1&&(lt=i.RGB5_A1)}return(lt===i.R16F||lt===i.R32F||lt===i.RG16F||lt===i.RG32F||lt===i.RGBA16F||lt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),lt}function x(T,S){let z;return T?S===null||S===Bn||S===ns?z=i.DEPTH24_STENCIL8:S===Pn?z=i.DEPTH32F_STENCIL8:S===Fs&&(z=i.DEPTH24_STENCIL8,se("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===Bn||S===ns?z=i.DEPTH_COMPONENT24:S===Pn?z=i.DEPTH_COMPONENT32F:S===Fs&&(z=i.DEPTH_COMPONENT16),z}function b(T,S){return y(T)===!0||T.isFramebufferTexture&&T.minFilter!==je&&T.minFilter!==fn?Math.log2(Math.max(S.width,S.height))+1:T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?S.mipmaps.length:1}function I(T){const S=new WeakRef(T);n.get(T).__ref=S,g.add(S),v.register(T,S,S)}function C(T){const S=n.get(T).__ref;S!==void 0&&(g.delete(S),v.unregister(S))}function P(T){Z(T.target)}function N(T){D(T.target)}function Z(T){T.removeEventListener("dispose",P),C(T),$(T),T.isVideoTexture&&u.delete(T),T.isHTMLTexture&&d.delete(T)}function D(T){T.removeEventListener("dispose",N),C(T),at(T)}function W(){for(const T of g){const S=T.deref();S!==void 0&&(S.isRenderTarget===!0?D(S):Z(S))}g.clear(),d.clear()}function $(T){const S=n.get(T);if(S.__webglInit===void 0)return;const z=T.source,bt=f.get(z);if(bt){const pt=bt[S.__cacheKey];pt.usedTimes--,pt.usedTimes===0&&V(T),Object.keys(bt).length===0&&f.delete(z)}n.remove(T)}function V(T){const S=n.get(T);i.deleteTexture(S.__webglTexture);const z=T.source,bt=f.get(z);delete bt[S.__cacheKey],a.memory.textures--}function at(T){const S=n.get(T);S.__depthDisposeCallback&&S.__depthDisposeCallback();const z=T.depthTexture;if(z&&z.renderTarget===T&&Z(z),T.isWebGLCubeRenderTarget)for(let pt=0;pt<6;pt++){if(Array.isArray(S.__webglFramebuffer[pt]))for(let Ct=0;Ct<S.__webglFramebuffer[pt].length;Ct++)i.deleteFramebuffer(S.__webglFramebuffer[pt][Ct]);else i.deleteFramebuffer(S.__webglFramebuffer[pt]);S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer[pt])}else{if(Array.isArray(S.__webglFramebuffer))for(let pt=0;pt<S.__webglFramebuffer.length;pt++)i.deleteFramebuffer(S.__webglFramebuffer[pt]);else i.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&i.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let pt=0;pt<S.__webglColorRenderbuffer.length;pt++)S.__webglColorRenderbuffer[pt]&&i.deleteRenderbuffer(S.__webglColorRenderbuffer[pt]);S.__webglDepthRenderbuffer&&i.deleteRenderbuffer(S.__webglDepthRenderbuffer)}const bt=T.textures;for(let pt=0,Ct=bt.length;pt<Ct;pt++){const yt=n.get(bt[pt]);yt.__webglTexture&&(i.deleteTexture(yt.__webglTexture),a.memory.textures--),n.remove(bt[pt])}n.remove(T)}let Q=0;function st(){Q=0}function mt(){return Q}function xt(T){Q=T}function St(){const T=Q;return T>=s.maxTextures&&se("WebGLTextures: Trying to use "+(T+1)+" texture units while this GPU supports only "+s.maxTextures),Q+=1,T}function tt(T){const S=[];return S.push(T.wrapS),S.push(T.wrapT),S.push(T.wrapR||0),S.push(T.magFilter),S.push(T.minFilter),S.push(T.anisotropy),S.push(T.internalFormat),S.push(T.format),S.push(T.type),S.push(T.generateMipmaps),S.push(T.mipmapsAutoUpdate),S.push(T.premultiplyAlpha),S.push(T.flipY),S.push(T.unpackAlignment),S.push(T.colorSpace),S.join()}function ct(T,S){const z=n.get(T);if(T.isVideoTexture&&Te(T),T.isRenderTargetTexture===!1&&T.isExternalTexture!==!0&&T.version>0&&z.__version!==T.version){const bt=T.image;if(bt===null)se("WebGLRenderer: Texture marked for update but no image data found.");else if(bt.complete===!1)se("WebGLRenderer: Texture marked for update but image is incomplete");else{nt(z,T,S);return}}else T.isExternalTexture&&(z.__webglTexture=T.sourceTexture?T.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,z.__webglTexture,i.TEXTURE0+S)}function Y(T,S){const z=n.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&z.__version!==T.version){nt(z,T,S);return}else T.isExternalTexture&&(z.__webglTexture=T.sourceTexture?T.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,z.__webglTexture,i.TEXTURE0+S)}function j(T,S){const z=n.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&z.__version!==T.version){nt(z,T,S);return}e.bindTexture(i.TEXTURE_3D,z.__webglTexture,i.TEXTURE0+S)}function G(T,S){const z=n.get(T);if(T.version>0&&z.__version!==T.version){vt(z,T,S);return}e.bindTexture(i.TEXTURE_CUBE_MAP,z.__webglTexture,i.TEXTURE0+S)}const R={[Us]:i.REPEAT,[qn]:i.CLAMP_TO_EDGE,[ja]:i.MIRRORED_REPEAT},L={[je]:i.NEAREST,[Th]:i.NEAREST_MIPMAP_NEAREST,[Ks]:i.NEAREST_MIPMAP_LINEAR,[fn]:i.LINEAR,[la]:i.LINEAR_MIPMAP_NEAREST,[ri]:i.LINEAR_MIPMAP_LINEAR},B={[Lh]:i.NEVER,[ru]:i.ALWAYS,[Nh]:i.LESS,[iu]:i.LEQUAL,[Ih]:i.EQUAL,[su]:i.GEQUAL,[Dh]:i.GREATER,[Uh]:i.NOTEQUAL};function q(T,S){if(S.type===Pn&&t.has("OES_texture_float_linear")===!1&&(S.magFilter===fn||S.magFilter===la||S.magFilter===Ks||S.magFilter===ri||S.minFilter===fn||S.minFilter===la||S.minFilter===Ks||S.minFilter===ri)&&se("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(T,i.TEXTURE_WRAP_S,R[S.wrapS]),i.texParameteri(T,i.TEXTURE_WRAP_T,R[S.wrapT]),(T===i.TEXTURE_3D||T===i.TEXTURE_2D_ARRAY)&&i.texParameteri(T,i.TEXTURE_WRAP_R,R[S.wrapR]),i.texParameteri(T,i.TEXTURE_MAG_FILTER,L[S.magFilter]),i.texParameteri(T,i.TEXTURE_MIN_FILTER,L[S.minFilter]),S.compareFunction&&(i.texParameteri(T,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(T,i.TEXTURE_COMPARE_FUNC,B[S.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===je||S.minFilter!==Ks&&S.minFilter!==ri||S.type===Pn&&t.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){const z=t.get("EXT_texture_filter_anisotropic");i.texParameterf(T,z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function ot(T,S){let z=!1;T.__webglInit===void 0&&(T.__webglInit=!0,S.addEventListener("dispose",P),I(S));const bt=S.source;let pt=f.get(bt);pt===void 0&&(pt={},f.set(bt,pt));const Ct=tt(S);if(Ct!==T.__cacheKey){pt[Ct]===void 0&&(pt[Ct]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,z=!0),pt[Ct].usedTimes++;const yt=pt[T.__cacheKey];yt!==void 0&&(pt[T.__cacheKey].usedTimes--,yt.usedTimes===0&&V(S)),T.__cacheKey=Ct,T.__webglTexture=pt[Ct].texture}return z}function H(T,S,z){return Math.floor(Math.floor(T/z)/S)}function X(T,S,z,bt){const Ct=T.updateRanges;if(Ct.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,S.width,S.height,z,bt,S.data);else{Ct.sort((F,ut)=>F.start-ut.start);let yt=0;for(let F=1;F<Ct.length;F++){const ut=Ct[yt],rt=Ct[F],Rt=ut.start+ut.count,Mt=H(rt.start,S.width,4),Lt=H(ut.start,S.width,4);rt.start<=Rt+1&&Mt===Lt&&H(rt.start+rt.count-1,S.width,4)===Mt?ut.count=Math.max(ut.count,rt.start+rt.count-ut.start):(++yt,Ct[yt]=rt)}Ct.length=yt+1;const lt=e.getParameter(i.UNPACK_ROW_LENGTH),ft=e.getParameter(i.UNPACK_SKIP_PIXELS),Pt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,S.width);for(let F=0,ut=Ct.length;F<ut;F++){const rt=Ct[F],Rt=Math.floor(rt.start/4),Mt=Math.ceil(rt.count/4),Lt=Rt%S.width,$t=Math.floor(Rt/S.width),ne=Mt,wt=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,Lt),e.pixelStorei(i.UNPACK_SKIP_ROWS,$t),e.texSubImage2D(i.TEXTURE_2D,0,Lt,$t,ne,wt,z,bt,S.data)}T.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,lt),e.pixelStorei(i.UNPACK_SKIP_PIXELS,ft),e.pixelStorei(i.UNPACK_SKIP_ROWS,Pt)}}function nt(T,S,z){let bt=i.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(bt=i.TEXTURE_2D_ARRAY),S.isData3DTexture&&(bt=i.TEXTURE_3D);const pt=ot(T,S),Ct=S.source;e.bindTexture(bt,T.__webglTexture,i.TEXTURE0+z);const yt=n.get(Ct);if(Ct.version!==yt.__version||pt===!0){if(e.activeTexture(i.TEXTURE0+z),(typeof ImageBitmap<"u"&&S.image instanceof ImageBitmap)===!1){const wt=ve.getPrimaries(ve.workingColorSpace),Jt=S.colorSpace===si?null:ve.getPrimaries(S.colorSpace),re=S.colorSpace===si||wt===Jt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,re)}e.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment);let ft=_(S.image,!1,s.maxTextureSize);ft=Wt(S,ft);const Pt=r.convert(S.format,S.colorSpace),F=r.convert(S.type);let ut=A(S.internalFormat,Pt,F,S.normalized,S.colorSpace,S.isVideoTexture);q(bt,S);let rt;const Rt=S.mipmaps,Mt=S.isVideoTexture!==!0,Lt=yt.__version===void 0||pt===!0,$t=Ct.dataReady,ne=b(S,ft);if(S.isDepthTexture)ut=x(S.format===ai,S.type),Lt&&(Mt?e.texStorage2D(i.TEXTURE_2D,1,ut,ft.width,ft.height):e.texImage2D(i.TEXTURE_2D,0,ut,ft.width,ft.height,0,Pt,F,null));else if(S.isDataTexture)if(Rt.length>0){Mt&&Lt&&e.texStorage2D(i.TEXTURE_2D,ne,ut,Rt[0].width,Rt[0].height);for(let wt=0,Jt=Rt.length;wt<Jt;wt++)rt=Rt[wt],Mt?$t&&e.texSubImage2D(i.TEXTURE_2D,wt,0,0,rt.width,rt.height,Pt,F,rt.data):e.texImage2D(i.TEXTURE_2D,wt,ut,rt.width,rt.height,0,Pt,F,rt.data);S.generateMipmaps=!1}else Mt?(Lt&&e.texStorage2D(i.TEXTURE_2D,ne,ut,ft.width,ft.height),$t&&X(S,ft,Pt,F)):e.texImage2D(i.TEXTURE_2D,0,ut,ft.width,ft.height,0,Pt,F,ft.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){Mt&&Lt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ne,ut,Rt[0].width,Rt[0].height,ft.depth);for(let wt=0,Jt=Rt.length;wt<Jt;wt++)if(rt=Rt[wt],S.format!==Fn)if(Pt!==null)if(Mt){if($t)if(S.layerUpdates.size>0){const re=nc(rt.width,rt.height,S.format,S.type);for(const zt of S.layerUpdates){const xe=rt.data.subarray(zt*re/rt.data.BYTES_PER_ELEMENT,(zt+1)*re/rt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,wt,0,0,zt,rt.width,rt.height,1,Pt,xe)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,wt,0,0,0,rt.width,rt.height,ft.depth,Pt,rt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,wt,ut,rt.width,rt.height,ft.depth,0,rt.data,0,0);else se("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Mt?$t&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,wt,0,0,0,rt.width,rt.height,ft.depth,Pt,F,rt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,wt,ut,rt.width,rt.height,ft.depth,0,Pt,F,rt.data);S.layerUpdates.size>0&&S.clearLayerUpdates()}else{Mt&&Lt&&e.texStorage2D(i.TEXTURE_2D,ne,ut,Rt[0].width,Rt[0].height);for(let wt=0,Jt=Rt.length;wt<Jt;wt++)rt=Rt[wt],S.format!==Fn?Pt!==null?Mt?$t&&e.compressedTexSubImage2D(i.TEXTURE_2D,wt,0,0,rt.width,rt.height,Pt,rt.data):e.compressedTexImage2D(i.TEXTURE_2D,wt,ut,rt.width,rt.height,0,rt.data):se("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Mt?$t&&e.texSubImage2D(i.TEXTURE_2D,wt,0,0,rt.width,rt.height,Pt,F,rt.data):e.texImage2D(i.TEXTURE_2D,wt,ut,rt.width,rt.height,0,Pt,F,rt.data)}else if(S.isDataArrayTexture)if(Mt){if(Lt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ne,ut,ft.width,ft.height,ft.depth),$t)if(S.layerUpdates.size>0){const wt=nc(ft.width,ft.height,S.format,S.type);for(const Jt of S.layerUpdates){const re=ft.data.subarray(Jt*wt/ft.data.BYTES_PER_ELEMENT,(Jt+1)*wt/ft.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Jt,ft.width,ft.height,1,Pt,F,re)}S.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ft.width,ft.height,ft.depth,Pt,F,ft.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,ut,ft.width,ft.height,ft.depth,0,Pt,F,ft.data);else if(S.isData3DTexture)Mt?(Lt&&e.texStorage3D(i.TEXTURE_3D,ne,ut,ft.width,ft.height,ft.depth),$t&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ft.width,ft.height,ft.depth,Pt,F,ft.data)):e.texImage3D(i.TEXTURE_3D,0,ut,ft.width,ft.height,ft.depth,0,Pt,F,ft.data);else if(S.isFramebufferTexture){if(Lt)if(Mt)e.texStorage2D(i.TEXTURE_2D,ne,ut,ft.width,ft.height);else{let wt=ft.width,Jt=ft.height;for(let re=0;re<ne;re++)e.texImage2D(i.TEXTURE_2D,re,ut,wt,Jt,0,Pt,F,null),wt>>=1,Jt>>=1}}else if(S.isHTMLTexture){if("texElementImage2D"in i){const wt=i.canvas;if(wt.hasAttribute("layoutsubtree")||wt.setAttribute("layoutsubtree","true"),ft.parentNode!==wt){wt.appendChild(ft),d.add(S),wt.onpaint=Jt=>{const re=Jt.changedElements;for(const zt of d)re.includes(zt.image)&&(zt.needsUpdate=!0)},wt.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,ft);else{const re=i.RGBA,zt=i.RGBA,xe=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,re,zt,xe,ft)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Rt.length>0){if(Mt&&Lt){const wt=Qt(Rt[0]);e.texStorage2D(i.TEXTURE_2D,ne,ut,wt.width,wt.height)}for(let wt=0,Jt=Rt.length;wt<Jt;wt++)rt=Rt[wt],Mt?$t&&e.texSubImage2D(i.TEXTURE_2D,wt,0,0,Pt,F,rt):e.texImage2D(i.TEXTURE_2D,wt,ut,Pt,F,rt);S.generateMipmaps=!1}else if(Mt){if(Lt){const wt=Qt(ft);e.texStorage2D(i.TEXTURE_2D,ne,ut,wt.width,wt.height)}$t&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Pt,F,ft)}else e.texImage2D(i.TEXTURE_2D,0,ut,Pt,F,ft);y(S)&&S.mipmapsAutoUpdate===!0&&M(bt),yt.__version=Ct.version,S.onUpdate&&S.onUpdate(S)}T.__version=S.version}function vt(T,S,z){if(S.image.length!==6)return;const bt=ot(T,S),pt=S.source;e.bindTexture(i.TEXTURE_CUBE_MAP,T.__webglTexture,i.TEXTURE0+z);const Ct=n.get(pt);if(pt.version!==Ct.__version||bt===!0){e.activeTexture(i.TEXTURE0+z);const yt=ve.getPrimaries(ve.workingColorSpace),lt=S.colorSpace===si?null:ve.getPrimaries(S.colorSpace),ft=S.colorSpace===si||yt===lt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ft);const Pt=S.isCompressedTexture||S.image[0].isCompressedTexture,F=S.image[0]&&S.image[0].isDataTexture,ut=[];for(let zt=0;zt<6;zt++)!Pt&&!F?ut[zt]=_(S.image[zt],!0,s.maxCubemapSize):ut[zt]=F?S.image[zt].image:S.image[zt],ut[zt]=Wt(S,ut[zt]);const rt=ut[0],Rt=r.convert(S.format,S.colorSpace),Mt=r.convert(S.type);let Lt=A(S.internalFormat,Rt,Mt,S.normalized,S.colorSpace);const $t=S.isVideoTexture!==!0,ne=Ct.__version===void 0||bt===!0,wt=pt.dataReady;let Jt=b(S,rt);q(i.TEXTURE_CUBE_MAP,S);let re;if(S.isDepthTexture){if(Lt=x(S.format===ai,S.type),ne)if($t)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,Lt,rt.width,rt.height);else for(let zt=0;zt<6;zt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+zt,0,Lt,rt.width,rt.height,0,Rt,Mt,null)}else if(Pt){$t&&ne&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Jt,Lt,rt.width,rt.height);for(let zt=0;zt<6;zt++){re=ut[zt].mipmaps;for(let xe=0;xe<re.length;xe++){const Le=re[xe];S.format!==Fn?Rt!==null?$t?wt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+zt,xe,0,0,Le.width,Le.height,Rt,Le.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+zt,xe,Lt,Le.width,Le.height,0,Le.data):se("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):$t?wt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+zt,xe,0,0,Le.width,Le.height,Rt,Mt,Le.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+zt,xe,Lt,Le.width,Le.height,0,Rt,Mt,Le.data)}}}else{if(re=S.mipmaps,$t&&ne){re.length>0&&Jt++;const zt=Qt(ut[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Jt,Lt,zt.width,zt.height)}for(let zt=0;zt<6;zt++)if(F){$t?wt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+zt,0,0,0,ut[zt].width,ut[zt].height,Rt,Mt,ut[zt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+zt,0,Lt,ut[zt].width,ut[zt].height,0,Rt,Mt,ut[zt].data);for(let xe=0;xe<re.length;xe++){const un=re[xe].image[zt].image;$t?wt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+zt,xe+1,0,0,un.width,un.height,Rt,Mt,un.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+zt,xe+1,Lt,un.width,un.height,0,Rt,Mt,un.data)}}else{$t?wt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+zt,0,0,0,Rt,Mt,ut[zt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+zt,0,Lt,Rt,Mt,ut[zt]);for(let xe=0;xe<re.length;xe++){const Le=re[xe];$t?wt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+zt,xe+1,0,0,Rt,Mt,Le.image[zt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+zt,xe+1,Lt,Rt,Mt,Le.image[zt])}}}y(S)&&S.mipmapsAutoUpdate===!0&&M(i.TEXTURE_CUBE_MAP),Ct.__version=pt.version,S.onUpdate&&S.onUpdate(S)}T.__version=S.version}function ht(T,S,z,bt,pt,Ct){const yt=r.convert(z.format,z.colorSpace),lt=r.convert(z.type),ft=A(z.internalFormat,yt,lt,z.normalized,z.colorSpace),Pt=n.get(S),F=n.get(z);if(F.__renderTarget=S,!Pt.__hasExternalTextures){const ut=Math.max(1,S.width>>Ct),rt=Math.max(1,S.height>>Ct);pt===i.TEXTURE_3D||pt===i.TEXTURE_2D_ARRAY?e.texImage3D(pt,Ct,ft,ut,rt,S.depth,0,yt,lt,null):e.texImage2D(pt,Ct,ft,ut,rt,0,yt,lt,null)}e.bindFramebuffer(i.FRAMEBUFFER,T),At(S)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,bt,pt,F.__webglTexture,0,le(S)):(pt===i.TEXTURE_2D||pt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&pt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,bt,pt,F.__webglTexture,Ct),e.bindFramebuffer(i.FRAMEBUFFER,null)}function _t(T,S,z){if(i.bindRenderbuffer(i.RENDERBUFFER,T),S.depthBuffer){const bt=S.depthTexture,pt=bt&&bt.isDepthTexture?bt.type:null,Ct=x(S.stencilBuffer,pt),yt=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;At(S)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,le(S),Ct,S.width,S.height):z?i.renderbufferStorageMultisample(i.RENDERBUFFER,le(S),Ct,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,Ct,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,yt,i.RENDERBUFFER,T)}else{const bt=S.textures;for(let pt=0;pt<bt.length;pt++){const Ct=bt[pt],yt=r.convert(Ct.format,Ct.colorSpace),lt=r.convert(Ct.type),ft=A(Ct.internalFormat,yt,lt,Ct.normalized,Ct.colorSpace);At(S)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,le(S),ft,S.width,S.height):z?i.renderbufferStorageMultisample(i.RENDERBUFFER,le(S),ft,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,ft,S.width,S.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function dt(T,S,z){const bt=S.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,T),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const pt=n.get(S.depthTexture);pt.__renderTarget=S;const Ct=bt?S.depthTexture.image[0]:S.depthTexture.image;(!pt.__webglTexture||Ct.width!==S.width||Ct.height!==S.height)&&(Ct.width=S.width,Ct.height=S.height,S.depthTexture.needsUpdate=!0),bt?G(S.depthTexture,0):ct(S.depthTexture,0);const yt=pt.__webglTexture,lt=le(S),ft=bt?i.TEXTURE_CUBE_MAP_POSITIVE_X+z:i.TEXTURE_2D,Pt=S.depthTexture.format===ai?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(S.depthTexture.format===oi)At(S)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Pt,ft,yt,0,lt):i.framebufferTexture2D(i.FRAMEBUFFER,Pt,ft,yt,0);else if(S.depthTexture.format===ai)At(S)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Pt,ft,yt,0,lt):i.framebufferTexture2D(i.FRAMEBUFFER,Pt,ft,yt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Bt(T){const S=n.get(T),z=T.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==T.depthTexture){const bt=T.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),bt){const pt=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,bt.removeEventListener("dispose",pt)};bt.addEventListener("dispose",pt),S.__depthDisposeCallback=pt}S.__boundDepthTexture=bt}if(T.depthTexture&&!S.__autoAllocateDepthBuffer)if(z)for(let bt=0;bt<6;bt++)dt(S.__webglFramebuffer[bt],T,bt);else T.texture.mipmaps.length>0?dt(S.__webglFramebuffer[0],T,0):dt(S.__webglFramebuffer,T,0);else if(z){S.__webglDepthbuffer=[];for(let bt=0;bt<6;bt++)if(e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[bt]),S.__webglDepthbuffer[bt]===void 0)S.__webglDepthbuffer[bt]=i.createRenderbuffer(),_t(S.__webglDepthbuffer[bt],T,!1);else{const pt=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ct=S.__webglDepthbuffer[bt];i.bindRenderbuffer(i.RENDERBUFFER,Ct),i.framebufferRenderbuffer(i.FRAMEBUFFER,pt,i.RENDERBUFFER,Ct)}}else if(T.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=i.createRenderbuffer(),_t(S.__webglDepthbuffer,T,!1);else{const pt=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ct=S.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Ct),i.framebufferRenderbuffer(i.FRAMEBUFFER,pt,i.RENDERBUFFER,Ct)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Ht(T,S,z){const bt=n.get(T);S!==void 0&&ht(bt.__webglFramebuffer,T,T.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),z!==void 0&&Bt(T)}function jt(T){const S=T.texture,z=n.get(T),bt=n.get(S);T.addEventListener("dispose",N),I(T);const pt=T.textures,Ct=T.isWebGLCubeRenderTarget===!0,yt=pt.length>1;if(yt||(bt.__webglTexture===void 0&&(bt.__webglTexture=i.createTexture()),bt.__version=S.version,a.memory.textures++),Ct){z.__webglFramebuffer=[];for(let lt=0;lt<6;lt++)if(S.mipmaps.length>0){z.__webglFramebuffer[lt]=[];for(let ft=0;ft<S.mipmaps.length;ft++)z.__webglFramebuffer[lt][ft]=i.createFramebuffer()}else z.__webglFramebuffer[lt]=i.createFramebuffer()}else{if(S.mipmaps.length>0){z.__webglFramebuffer=[];for(let lt=0;lt<S.mipmaps.length;lt++)z.__webglFramebuffer[lt]=i.createFramebuffer()}else z.__webglFramebuffer=i.createFramebuffer();if(yt)for(let lt=0,ft=pt.length;lt<ft;lt++){const Pt=n.get(pt[lt]);Pt.__webglTexture===void 0&&(Pt.__webglTexture=i.createTexture(),a.memory.textures++)}if(T.samples>0&&At(T)===!1){z.__webglMultisampledFramebuffer=i.createFramebuffer(),z.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let lt=0;lt<pt.length;lt++){const ft=pt[lt];z.__webglColorRenderbuffer[lt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,z.__webglColorRenderbuffer[lt]);const Pt=r.convert(ft.format,ft.colorSpace),F=r.convert(ft.type),ut=A(ft.internalFormat,Pt,F,ft.normalized,ft.colorSpace,T.isXRRenderTarget===!0),rt=le(T);i.renderbufferStorageMultisample(i.RENDERBUFFER,rt,ut,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+lt,i.RENDERBUFFER,z.__webglColorRenderbuffer[lt])}i.bindRenderbuffer(i.RENDERBUFFER,null),T.depthBuffer&&(z.__webglDepthRenderbuffer=i.createRenderbuffer(),_t(z.__webglDepthRenderbuffer,T,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Ct){e.bindTexture(i.TEXTURE_CUBE_MAP,bt.__webglTexture),q(i.TEXTURE_CUBE_MAP,S);for(let lt=0;lt<6;lt++)if(S.mipmaps.length>0)for(let ft=0;ft<S.mipmaps.length;ft++)ht(z.__webglFramebuffer[lt][ft],T,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,ft);else ht(z.__webglFramebuffer[lt],T,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0);y(S)?M(i.TEXTURE_CUBE_MAP):S.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),e.unbindTexture()}else if(yt){for(let lt=0,ft=pt.length;lt<ft;lt++){const Pt=pt[lt],F=n.get(Pt);let ut=i.TEXTURE_2D;(T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(ut=T.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(ut,F.__webglTexture),q(ut,Pt),ht(z.__webglFramebuffer,T,Pt,i.COLOR_ATTACHMENT0+lt,ut,0),y(Pt)&&M(ut)}e.unbindTexture()}else{let lt=i.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(lt=T.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(lt,bt.__webglTexture),q(lt,S),S.mipmaps.length>0)for(let ft=0;ft<S.mipmaps.length;ft++)ht(z.__webglFramebuffer[ft],T,S,i.COLOR_ATTACHMENT0,lt,ft);else ht(z.__webglFramebuffer,T,S,i.COLOR_ATTACHMENT0,lt,0);y(S)?M(lt):S.mipmaps.length>0&&i.texParameteri(lt,i.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),e.unbindTexture()}T.depthBuffer&&Bt(T)}function O(T){const S=T.textures;for(let z=0,bt=S.length;z<bt;z++){const pt=S[z];if(y(pt)&&pt.mipmapsAutoUpdate===!0){const Ct=w(T),yt=n.get(pt).__webglTexture;e.bindTexture(Ct,yt),M(Ct),e.unbindTexture()}}}const ye=[];function Zt(T){if(T.samples>0){if(At(T)===!1){const S=T.textures,z=T.width,bt=T.height;let pt=i.COLOR_BUFFER_BIT;const Ct=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,yt=n.get(T),lt=S.length>1;if(lt)for(let Pt=0;Pt<S.length;Pt++)e.bindFramebuffer(i.FRAMEBUFFER,yt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Pt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,yt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Pt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,yt.__webglMultisampledFramebuffer),T.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,yt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,yt.__webglFramebuffer);for(let Pt=0;Pt<S.length;Pt++){if(T.resolveDepthBuffer&&(T.depthBuffer&&(pt|=i.DEPTH_BUFFER_BIT),T.stencilBuffer&&T.resolveStencilBuffer&&(pt|=i.STENCIL_BUFFER_BIT)),lt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,yt.__webglColorRenderbuffer[Pt]);const F=n.get(S[Pt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,F,0)}i.blitFramebuffer(0,0,z,bt,0,0,z,bt,pt,i.NEAREST),l===!0&&(ye.length=0,ye.push(i.COLOR_ATTACHMENT0+Pt),T.depthBuffer&&T.storeMultisampledDepthBuffer===!1&&ye.push(Ct),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ye))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),lt)for(let Pt=0;Pt<S.length;Pt++){e.bindFramebuffer(i.FRAMEBUFFER,yt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Pt,i.RENDERBUFFER,yt.__webglColorRenderbuffer[Pt]);const F=n.get(S[Pt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,yt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Pt,i.TEXTURE_2D,F,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,yt.__webglMultisampledFramebuffer)}else if(T.depthBuffer&&T.storeMultisampledDepthBuffer===!1&&l){const S=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[S])}}}function le(T){return Math.min(s.maxSamples,T.samples)}function At(T){const S=n.get(T);return T.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function Te(T){const S=a.render.frame;u.get(T)!==S&&(u.set(T,S),T.update())}function Wt(T,S){const z=T.colorSpace,bt=T.format,pt=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||z!==zr&&z!==si&&(ve.getTransfer(z)===Ae?(bt!==Fn||pt!==vn)&&se("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Se("WebGLTextures: Unsupported texture color space:",z)),S}function Qt(T){return typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement?(c.width=T.naturalWidth||T.width,c.height=T.naturalHeight||T.height):typeof VideoFrame<"u"&&T instanceof VideoFrame?(c.width=T.displayWidth,c.height=T.displayHeight):(c.width=T.width,c.height=T.height),c}this.allocateTextureUnit=St,this.resetTextureUnits=st,this.getTextureUnits=mt,this.setTextureUnits=xt,this.setTexture2D=ct,this.setTexture2DArray=Y,this.setTexture3D=j,this.setTextureCube=G,this.rebindTextures=Ht,this.setupRenderTarget=jt,this.updateRenderTargetMipmap=O,this.updateMultisampleRenderTarget=Zt,this.setupDepthRenderbuffer=Bt,this.setupFrameBufferTexture=ht,this.useMultisampledRTT=At,this.dispose=W}function t_(i,t){function e(n,s=si){let r;const a=ve.getTransfer(s);if(n===vn)return i.UNSIGNED_BYTE;if(n===Vo)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Wo)return i.UNSIGNED_SHORT_5_5_5_1;if(n===jc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===tu)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Kc)return i.BYTE;if(n===Qc)return i.SHORT;if(n===Fs)return i.UNSIGNED_SHORT;if(n===Ho)return i.INT;if(n===Bn)return i.UNSIGNED_INT;if(n===Pn)return i.FLOAT;if(n===zn)return i.HALF_FLOAT;if(n===eu)return i.ALPHA;if(n===nu)return i.RGB;if(n===Fn)return i.RGBA;if(n===oi)return i.DEPTH_COMPONENT;if(n===ai)return i.DEPTH_STENCIL;if(n===Xo)return i.RED;if(n===qo)return i.RED_INTEGER;if(n===_i)return i.RG;if(n===Yo)return i.RG_INTEGER;if(n===$o)return i.RGBA_INTEGER;if(n===Rr||n===Cr||n===Pr||n===Lr)if(a===Ae)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Rr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Cr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Pr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Lr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Rr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Cr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Pr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Lr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===to||n===eo||n===no||n===io)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===to)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===eo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===no)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===io)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===so||n===ro||n===ao||n===oo||n===lo||n===Fr||n===co)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===so||n===ro)return a===Ae?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===ao)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===oo)return r.COMPRESSED_R11_EAC;if(n===lo)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Fr)return r.COMPRESSED_RG11_EAC;if(n===co)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===uo||n===ho||n===fo||n===po||n===mo||n===go||n===_o||n===vo||n===xo||n===Mo||n===So||n===yo||n===bo||n===Eo)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===uo)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===ho)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===fo)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===po)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===mo)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===go)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===_o)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===vo)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===xo)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Mo)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===So)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===yo)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===bo)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Eo)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===wo||n===Ao||n===To)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===wo)return a===Ae?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ao)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===To)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Ro||n===Co||n===Or||n===Po)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Ro)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Co)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Or)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Po)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ns?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}const e_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,n_=`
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

}`;class i_{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const n=new xu(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new Mi({vertexShader:e_,fragmentShader:n_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new He(new as(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class s_ extends yi{constructor(t,e){super();const n=this;let s=null,r=1,a=null,o="local-floor",l=1,c=null,u=null,d=null,h=null,f=null,g=null;const v=typeof XRWebGLBinding<"u",p=new i_,m={},_=e.getContextAttributes();let y=null,M=null;const w=[],A=[],x=new Et;let b=null,I=null;const C=new Rn;C.viewport=new De;const P=new Rn;P.viewport=new De;const N=[C,P],Z=new gd;let D=null,W=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(tt){let ct=w[tt];return ct===void 0&&(ct=new ma,w[tt]=ct),ct.getTargetRaySpace()},this.getControllerGrip=function(tt){let ct=w[tt];return ct===void 0&&(ct=new ma,w[tt]=ct),ct.getGripSpace()},this.getHand=function(tt){let ct=w[tt];return ct===void 0&&(ct=new ma,w[tt]=ct),ct.getHandSpace()};function $(tt){const ct=A.indexOf(tt.inputSource);if(ct===-1)return;const Y=w[ct];Y!==void 0&&(Y.update(tt.inputSource,tt.frame,c||a),Y.dispatchEvent({type:tt.type,data:tt.inputSource}))}function V(){s.removeEventListener("select",$),s.removeEventListener("selectstart",$),s.removeEventListener("selectend",$),s.removeEventListener("squeeze",$),s.removeEventListener("squeezestart",$),s.removeEventListener("squeezeend",$),s.removeEventListener("end",V),s.removeEventListener("inputsourceschange",at);for(let tt=0;tt<w.length;tt++){const ct=A[tt];ct!==null&&(A[tt]=null,w[tt].disconnect(ct))}D=null,W=null,p.reset();for(const tt in m)delete m[tt];if(t.setRenderTarget(y),f=null,h=null,d=null,s=null,M=null,St.stop(),n.isPresenting=!1,t.setPixelRatio(b),t.setSize(x.width,x.height,!1),I!==null){const tt=I.camera;tt.fov=I.fov,tt.zoom=I.zoom,tt.updateProjectionMatrix(),I=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(tt){r=tt,n.isPresenting===!0&&se("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(tt){o=tt,n.isPresenting===!0&&se("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(tt){c=tt},this.getBaseLayer=function(){return h!==null?h:f},this.getBinding=function(){return d===null&&v&&(d=new XRWebGLBinding(s,e)),d},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(tt){if(s=tt,s!==null){if(y=t.getRenderTarget(),s.addEventListener("select",$),s.addEventListener("selectstart",$),s.addEventListener("selectend",$),s.addEventListener("squeeze",$),s.addEventListener("squeezestart",$),s.addEventListener("squeezeend",$),s.addEventListener("end",V),s.addEventListener("inputsourceschange",at),_.xrCompatible!==!0&&await e.makeXRCompatible(),b=t.getPixelRatio(),t.getSize(x),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let Y=null,j=null,G=null;_.depth&&(G=_.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Y=_.stencil?ai:oi,j=_.stencil?ns:Bn);const R={colorFormat:e.RGBA8,depthFormat:G,scaleFactor:r};d=this.getBinding(),h=d.createProjectionLayer(R),s.updateRenderState({layers:[h]}),t.setPixelRatio(1),t.setSize(h.textureWidth,h.textureHeight,!1),M=new On(h.textureWidth,h.textureHeight,{format:Fn,type:vn,depthTexture:new is(h.textureWidth,h.textureHeight,j,void 0,void 0,void 0,void 0,void 0,void 0,Y),stencilBuffer:_.stencil,colorSpace:t.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{const Y={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,Y),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),M=new On(f.framebufferWidth,f.framebufferHeight,{format:Fn,type:vn,colorSpace:t.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),St.setContext(s),St.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function at(tt){for(let ct=0;ct<tt.removed.length;ct++){const Y=tt.removed[ct],j=A.indexOf(Y);j>=0&&(A[j]=null,w[j].disconnect(Y))}for(let ct=0;ct<tt.added.length;ct++){const Y=tt.added[ct];let j=A.indexOf(Y);if(j===-1){for(let R=0;R<w.length;R++)if(R>=A.length){A.push(Y),j=R;break}else if(A[R]===null){A[R]=Y,j=R;break}if(j===-1)break}const G=w[j];G&&G.connect(Y)}}function Q(tt,ct){ct===null?tt.matrixWorld.copy(tt.matrix):tt.matrixWorld.multiplyMatrices(ct.matrixWorld,tt.matrix),tt.matrixWorldInverse.copy(tt.matrixWorld).invert()}this.updateCamera=function(tt){if(s===null)return;let ct=tt.near,Y=tt.far;p.texture!==null&&(p.depthNear>0&&(ct=p.depthNear),p.depthFar>0&&(Y=p.depthFar)),Z.near=P.near=C.near=ct,Z.far=P.far=C.far=Y,(D!==Z.near||W!==Z.far)&&(s.updateRenderState({depthNear:Z.near,depthFar:Z.far}),D=Z.near,W=Z.far),Z.layers.mask=tt.layers.mask|6,C.layers.mask=Z.layers.mask&-5,P.layers.mask=Z.layers.mask&-3;const j=tt.parent,G=Z.cameras;Q(Z,j);for(let R=0;R<G.length;R++)Q(G[R],j);Z.projectionMatrix.copy(C.projectionMatrix),Z.projectionMatrixInverse.copy(C.projectionMatrixInverse),I===null&&tt.isPerspectiveCamera&&(I={camera:tt,fov:tt.fov,zoom:tt.zoom}),st(tt,Z,j)};function st(tt,ct,Y){Y===null?tt.matrix.copy(ct.matrixWorld):(tt.matrix.copy(Y.matrixWorld),tt.matrix.invert(),tt.matrix.multiply(ct.matrixWorld)),tt.matrix.decompose(tt.position,tt.quaternion,tt.scale),tt.updateMatrixWorld(!0),tt.projectionMatrix.copy(ct.projectionMatrix),tt.projectionMatrixInverse.copy(ct.projectionMatrixInverse),tt.isPerspectiveCamera&&(tt.fov=Bs*2*Math.atan(1/tt.projectionMatrix.elements[5]),tt.zoom=1)}this.getCamera=function(){return Z},this.getFoveation=function(){if(!(h===null&&f===null))return l},this.setFoveation=function(tt){l=tt,h!==null&&(h.fixedFoveation=tt),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=tt)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(Z)},this.getCameraTexture=function(tt){return m[tt]};let mt=null;function xt(tt,ct){if(u=ct.getViewerPose(c||a),g=ct,u!==null){const Y=u.views;f!==null&&(t.setRenderTargetFramebuffer(M,f.framebuffer),t.setRenderTarget(M));let j=!1;Y.length!==Z.cameras.length&&(Z.cameras.length=0,j=!0);for(let B=0;B<Y.length;B++){const q=Y[B];let ot=null;if(f!==null)ot=f.getViewport(q);else{const X=d.getViewSubImage(h,q);ot=X.viewport,B===0&&(t.setRenderTargetTextures(M,X.colorTexture,X.depthStencilTexture),t.setRenderTarget(M))}let H=N[B];H===void 0&&(H=new Rn,H.layers.enable(B),H.viewport=new De,N[B]=H),H.matrix.fromArray(q.transform.matrix),H.matrix.decompose(H.position,H.quaternion,H.scale),H.projectionMatrix.fromArray(q.projectionMatrix),H.projectionMatrixInverse.copy(H.projectionMatrix).invert(),H.viewport.set(ot.x,ot.y,ot.width,ot.height),B===0&&(Z.matrix.copy(H.matrix),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale)),j===!0&&Z.cameras.push(H)}const G=s.enabledFeatures;if(G&&G.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){d=n.getBinding();const B=d.getDepthInformation(Y[0]);B&&B.isValid&&B.texture&&p.init(B,s.renderState)}if(G&&G.includes("camera-access")&&v){t.state.unbindTexture(),d=n.getBinding();for(let B=0;B<Y.length;B++){const q=Y[B].camera;if(q){let ot=m[q];ot||(ot=new xu,m[q]=ot);const H=d.getCameraImage(q);ot.sourceTexture=H}}}}for(let Y=0;Y<w.length;Y++){const j=A[Y],G=w[Y];j!==null&&G!==void 0&&G.update(j,ct,c||a)}mt&&mt(tt,ct),ct.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ct}),g=null}const St=new Nu;St.setAnimationLoop(xt),this.setAnimationLoop=function(tt){mt=tt},this.dispose=function(){}}}const r_=new Re,Hu=new oe;Hu.set(-1,0,0,0,1,0,0,0,1);function a_(i,t){function e(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function n(p,m){m.color.getRGB(p.fogColor.value,Ru(i)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function s(p,m,_,y,M){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(p,m):m.isMeshLambertMaterial?(r(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(p,m),d(p,m)):m.isMeshPhongMaterial?(r(p,m),u(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(p,m),h(p,m),m.isMeshPhysicalMaterial&&f(p,m,M)):m.isMeshMatcapMaterial?(r(p,m),g(p,m)):m.isMeshDepthMaterial?r(p,m):m.isMeshDistanceMaterial?(r(p,m),v(p,m)):m.isMeshNormalMaterial?r(p,m):m.isLineBasicMaterial?(a(p,m),m.isLineDashedMaterial&&o(p,m)):m.isPointsMaterial?l(p,m,_,y):m.isSpriteMaterial?c(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,e(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===dn&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,e(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===dn&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,e(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,e(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);const _=t.get(m),y=_.envMap,M=_.envMapRotation;y&&(p.envMap.value=y,p.envMapRotation.value.setFromMatrix4(r_.makeRotationFromEuler(M)).transpose(),y.isCubeTexture&&y.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(Hu),p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,p.aoMapTransform))}function a(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform))}function o(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function l(p,m,_,y){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*_,p.scale.value=y*.5,m.map&&(p.map.value=m.map,e(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function c(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function u(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function d(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function h(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function f(p,m,_){p.ior.value=m.ior,m.diffuseRoughness>0&&(p.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=m.diffuseRoughnessMap,e(m.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===dn&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.retroreflectivity>0&&(p.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=_.texture,p.transmissionSamplerSize.value.set(_.width,_.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,m){m.matcap&&(p.matcap.value=m.matcap)}function v(p,m){const _=t.get(m).light;p.referencePosition.value.setFromMatrixPosition(_.matrixWorld),p.nearDistance.value=_.shadow.camera.near,p.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function o_(i,t,e,n){let s={},r={};function a(_,y){const M=y.program;n.uniformBlockBinding(_,M,s[_.id])}function o(_,y){let M=s[_.id];M===void 0&&(g(_),M=l(_),s[_.id]=M,_.addEventListener("dispose",p));const w=y.program;n.updateUBOMapping(_,w);const A=t.render.frame;r[_.id]!==A&&(c(_),r[_.id]=A)}function l(_){const y=i.createBuffer(),M=_.__size,w=_.usage;return i.bindBuffer(i.UNIFORM_BUFFER,y),i.bufferData(i.UNIFORM_BUFFER,M,w),i.bindBuffer(i.UNIFORM_BUFFER,null),y}function c(_){const y=s[_.id],M=_.uniforms,w=_.__cache;i.bindBuffer(i.UNIFORM_BUFFER,y);for(let A=0,x=M.length;A<x;A++){const b=M[A];if(Array.isArray(b))for(let I=0,C=b.length;I<C;I++)u(b[I],A,I,w);else u(b,A,0,w)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(_,y,M,w){if(h(_,y,M,w)===!0){const A=_.__offset,x=_.value;if(Array.isArray(x)){let b=0;for(let I=0;I<x.length;I++){const C=x[I],P=v(C,!0);d(C,_.__data,b),b+=P.storage/Float32Array.BYTES_PER_ELEMENT}}else d(x,_.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,A,_.__data)}}function d(_,y,M){typeof _=="number"||typeof _=="boolean"?y[M]=_:_.isMatrix3?(y[M]=_.elements[0],y[M+1]=_.elements[1],y[M+2]=_.elements[2],y[M+3]=0,y[M+4]=_.elements[3],y[M+5]=_.elements[4],y[M+6]=_.elements[5],y[M+7]=0,y[M+8]=_.elements[6],y[M+9]=_.elements[7],y[M+10]=_.elements[8],y[M+11]=0):ArrayBuffer.isView(_)?y.set(_.subarray(0,y.length-M),M):_.toArray(y,M)}function h(_,y,M,w){const A=_.value,x=y+"_"+M;if(Array.isArray(A)){w[x]===void 0&&(w[x]=[]);const b=w[x];let I=!1;for(let C=0;C<A.length;C++)f(A[C],b,C)===!0&&(I=!0);return I}return f(A,w,x)}function f(_,y,M){if(y[M]===void 0)return typeof _=="number"||typeof _=="boolean"?y[M]=_:ArrayBuffer.isView(_)?y[M]=_.slice():y[M]=_.clone(),!0;{const w=y[M];if(typeof _=="number"||typeof _=="boolean"){if(w!==_)return y[M]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(w.equals(_)===!1)return w.copy(_),!0}}return!1}function g(_){const y=_.uniforms;let M=0;const w=16;for(let x=0,b=y.length;x<b;x++){const I=Array.isArray(y[x])?y[x]:[y[x]];for(let C=0,P=I.length;C<P;C++){const N=I[C],Z=Array.isArray(N.value)?N.value:[N.value],D=Array.isArray(y[x])||Array.isArray(N.value);let W=M;for(let V=0,at=Z.length;V<at;V++){const Q=Z[V],st=v(Q,D),mt=M%w,xt=mt%st.boundary,St=mt+xt;M+=xt,St!==0&&w-St<st.storage&&(M+=w-St),V===0&&(W=M),M+=st.storage}const $=N.type==="int"?Int32Array:N.type==="uint"?Uint32Array:Float32Array;N.__data=new $((M-W)/Float32Array.BYTES_PER_ELEMENT),N.__offset=W}}const A=M%w;return A>0&&(M+=w-A),_.__size=M,_.__cache={},this}function v(_,y){const M={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(M.boundary=4,M.storage=4):_.isVector2?(M.boundary=8,M.storage=8):_.isVector3||_.isColor?(M.boundary=16,M.storage=12):_.isVector4?(M.boundary=16,M.storage=16):_.isMatrix3?(M.boundary=16,M.storage=48):_.isMatrix4?(M.boundary=16,M.storage=64):_.isTexture?se("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(M.boundary=16,M.storage=_.byteLength):se("WebGLRenderer: Unsupported uniform value type.",_),y===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function p(_){const y=_.target;y.removeEventListener("dispose",p),i.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function m(){for(const _ in s)i.deleteBuffer(s[_]);s={},r={}}return{bind:a,update:o,dispose:m}}const l_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Dn=null;function c_(){return Dn===null&&(Dn=new gu(l_,16,16,_i,zn),Dn.name="DFG_LUT",Dn.minFilter=fn,Dn.magFilter=fn,Dn.wrapS=qn,Dn.wrapT=qn,Dn.generateMipmaps=!1,Dn.needsUpdate=!0),Dn}class u_{constructor(t={}){const{canvas:e=Oh(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:h=!1,outputBufferType:f=vn}=t;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=a;const v=f,p=new Set([$o,Yo,qo]),m=new Set([vn,Bn,Fs,ns,Vo,Wo]),_=new Uint32Array(4),y=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[]};let w=null,A=null;const x=[],b=[];let I=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Yn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const C=this;let P=!1,N=null,Z=null,D=null,W=null;this._outputColorSpace=Je;let $=0,V=0,at=null,Q=-1,st=null;const mt=new De,xt=new De;let St=null;const tt=new Kt(0);let ct=0,Y=e.width,j=e.height,G=1,R=null,L=null;const B=new De(0,0,Y,j),q=new De(0,0,Y,j);let ot=!1;const H=new zs,X=new el;let nt=!1,vt=!1;const ht=new Re,_t=new U,dt=new De,Bt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Ht=!1;function jt(){return at===null?G:1}let O=n;function ye(E,k){return e.getContext(E,k)}let Zt,le,At,Te,Wt,Qt,T,S,z,bt,pt,Ct,yt,lt,ft,Pt,F,ut,rt,Rt,Mt,Lt,$t;try{const E={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${zo}`),e.addEventListener("webglcontextlost",Jt,!1),e.addEventListener("webglcontextrestored",re,!1),e.addEventListener("webglcontextcreationerror",zt,!1),O===null){const k="webgl2";if(O=ye(k,E),O===null)throw ye(k)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ne()}catch(E){throw e.removeEventListener("webglcontextlost",Jt,!1),e.removeEventListener("webglcontextrestored",re,!1),e.removeEventListener("webglcontextcreationerror",zt,!1),Se("WebGLRenderer: "+E.message),E}function ne(){Zt=new d0(O),Zt.init(),Mt=new t_(O,Zt),le=new n0(O,Zt,t,Mt),At=new Qg(O,Zt),le.reversedDepthBuffer&&h&&At.buffers.depth.setReversed(!0),Z=O.createFramebuffer(),D=O.createFramebuffer(),W=O.createFramebuffer(),Te=new g0(O),Wt=new Bg,Qt=new jg(O,Zt,At,Wt,le,Mt,Te),T=new f0(C),S=new vd(O),Lt=new t0(O,S),z=new p0(O,S,Te,Lt),bt=new v0(O,z,S,Lt,Te),ut=new _0(O,le,Qt),ft=new i0(Wt),pt=new Og(C,T,Zt,le,Lt,ft),Ct=new a_(C,Wt),yt=new kg,lt=new qg(Zt),F=new jm(C,T,At,bt,g,l),Pt=new Kg(C,bt,le),$t=new o_(O,Te,le,At),rt=new e0(O,Zt,Te),Rt=new m0(O,Zt,Te),Te.programs=pt.programs,C.capabilities=le,C.extensions=Zt,C.properties=Wt,C.renderLists=yt,C.shadowMap=Pt,C.state=At,C.info=Te}v!==vn&&(I=new M0(v,e.width,e.height,o,s,r));const wt=new s_(C,O);this.xr=wt,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){const E=Zt.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){const E=Zt.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return G},this.setPixelRatio=function(E){E!==void 0&&(G=E,this.setSize(Y,j,!1))},this.getSize=function(E){return E.set(Y,j)},this.setSize=function(E,k,it=!0){if(wt.isPresenting){se("WebGLRenderer: Can't change size while VR device is presenting.");return}Y=E,j=k,e.width=Math.floor(E*G),e.height=Math.floor(k*G),it===!0&&(e.style.width=E+"px",e.style.height=k+"px"),I!==null&&I.setSize(e.width,e.height),this.setViewport(0,0,E,k)},this.getDrawingBufferSize=function(E){return E.set(Y*G,j*G).floor()},this.setDrawingBufferSize=function(E,k,it){Y=E,j=k,G=it,e.width=Math.floor(E*it),e.height=Math.floor(k*it),this.setViewport(0,0,E,k)},this.setEffects=function(E){if(v===vn){Se("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(E){for(let k=0;k<E.length;k++)if(E[k].isOutputPass===!0){se("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}I.setEffects(E||[])},this.getCurrentViewport=function(E){return E.copy(mt)},this.getViewport=function(E){return E.copy(B)},this.setViewport=function(E,k,it,J){E.isVector4?B.set(E.x,E.y,E.z,E.w):B.set(E,k,it,J),At.viewport(mt.copy(B).multiplyScalar(jt()).round())},this.getScissor=function(E){return E.copy(q)},this.setScissor=function(E,k,it,J){E.isVector4?q.set(E.x,E.y,E.z,E.w):q.set(E,k,it,J),At.scissor(xt.copy(q).multiplyScalar(jt()).round())},this.getScissorTest=function(){return ot},this.setScissorTest=function(E){At.setScissorTest(ot=E)},this.setOpaqueSort=function(E){R=E},this.setTransparentSort=function(E){L=E},this.getClearColor=function(E){return E.copy(F.getClearColor())},this.setClearColor=function(){F.setClearColor(...arguments)},this.getClearAlpha=function(){return F.getClearAlpha()},this.setClearAlpha=function(){F.setClearAlpha(...arguments)},this.clear=function(E=!0,k=!0,it=!0){let J=0;if(E){let K=!1;if(at!==null){const Ut=at.texture.format;K=p.has(Ut)}if(K){const Ut=at.texture.type,Xt=m.has(Ut),Ft=F.getClearColor(),kt=F.getClearAlpha(),Yt=Ft.r,ae=Ft.g,ce=Ft.b;Xt?(_[0]=Yt,_[1]=ae,_[2]=ce,_[3]=kt,O.clearBufferuiv(O.COLOR,0,_)):(y[0]=Yt,y[1]=ae,y[2]=ce,y[3]=kt,O.clearBufferiv(O.COLOR,0,y))}else J|=O.COLOR_BUFFER_BIT}k&&(J|=O.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),it&&(J|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),J!==0&&O.clear(J)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(E){E.setRenderer(this),N=E},this.dispose=function(){e.removeEventListener("webglcontextlost",Jt,!1),e.removeEventListener("webglcontextrestored",re,!1),e.removeEventListener("webglcontextcreationerror",zt,!1),F.dispose(),yt.dispose(),lt.dispose(),Qt.dispose(),Wt.dispose(),T.dispose(),bt.dispose(),z.dispose(),Lt.dispose(),$t.dispose(),pt.dispose(),wt.dispose(),wt.removeEventListener("sessionstart",Ai),wt.removeEventListener("sessionend",Ti),bn.stop()};function Jt(E){E.preventDefault(),Hr("WebGLRenderer: Context Lost."),P=!0}function re(){Hr("WebGLRenderer: Context Restored."),P=!1;const E=Te.autoReset,k=Pt.enabled,it=Pt.autoUpdate,J=Pt.needsUpdate,K=Pt.type;ne(),Te.autoReset=E,Pt.enabled=k,Pt.autoUpdate=it,Pt.needsUpdate=J,Pt.type=K}function zt(E){Se("WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function xe(E){const k=E.target;k.removeEventListener("dispose",xe),Le(k)}function Le(E){un(E),Wt.remove(E)}function un(E){const k=Wt.get(E).programs;k!==void 0&&(k.forEach(function(it){pt.releaseProgram(it)}),E.isShaderMaterial&&pt.releaseShaderCache(E))}this.renderBufferDirect=function(E,k,it,J,K,Ut){k===null&&(k=Bt);const Xt=K.isMesh&&K.matrixWorld.determinantAffine()<0,Ft=ee(E,k,it,J,K);At.setMaterial(J,Xt);let kt=it.index,Yt=1;if(J.wireframe===!0){if(kt=z.getWireframeAttribute(it),kt===void 0)return;Yt=2}const ae=it.drawRange,ce=it.attributes.position;let qt=ae.start*Yt,fe=(ae.start+ae.count)*Yt;Ut!==null&&(qt=Math.max(qt,Ut.start*Yt),fe=Math.min(fe,(Ut.start+Ut.count)*Yt)),kt!==null?(qt=Math.max(qt,0),fe=Math.min(fe,kt.count)):ce!=null&&(qt=Math.max(qt,0),fe=Math.min(fe,ce.count));const Ie=fe-qt;if(Ie<0||Ie===1/0)return;Lt.setup(K,J,Ft,it,kt);let gt,Ot=rt;if(kt!==null&&(gt=S.get(kt),Ot=Rt,Ot.setIndex(gt)),K.isMesh)J.wireframe===!0?(At.setLineWidth(J.wireframeLinewidth*jt()),Ot.setMode(O.LINES)):Ot.setMode(O.TRIANGLES);else if(K.isLine){let pe=J.linewidth;pe===void 0&&(pe=1),At.setLineWidth(pe*jt()),K.isLineSegments?Ot.setMode(O.LINES):K.isLineLoop?Ot.setMode(O.LINE_LOOP):Ot.setMode(O.LINE_STRIP)}else K.isPoints?Ot.setMode(O.POINTS):K.isSprite&&Ot.setMode(O.TRIANGLES);if(K.isBatchedMesh)if(Zt.get("WEBGL_multi_draw"))Ot.renderMultiDraw(K._multiDrawStarts,K._multiDrawCounts,K._multiDrawCount);else{const pe=K._multiDrawStarts,Nt=K._multiDrawCounts,we=K._multiDrawCount,ie=kt?S.get(kt).bytesPerElement:1,_e=Wt.get(J).currentProgram.getUniforms();for(let be=0;be<we;be++)_e.setValue(O,"_gl_DrawID",be),Ot.render(pe[be]/ie,Nt[be])}else if(K.isInstancedMesh)Ot.renderInstances(qt,Ie,K.count);else if(it.isInstancedBufferGeometry){const pe=it._maxInstanceCount!==void 0?it._maxInstanceCount:1/0,Nt=Math.min(it.instanceCount,pe);Ot.renderInstances(qt,Ie,Nt)}else Ot.render(qt,Ie)};function Xe(E,k,it,J){N!==null&&E.isNodeMaterial&&N.setObject(J,E),nt===!0&&ft.setState(E,it,!1),E.transparent===!0&&E.side===Cn&&E.forceSinglePass===!1?(E.side=dn,E.needsUpdate=!0,Dt(E,k,J),E.side=gi,E.needsUpdate=!0,Dt(E,k,J),E.side=Cn):Dt(E,k,J)}this.compile=function(E,k,it=null){it===null&&(it=E),N!==null&&N.renderStart(E,k,it),A=lt.get(it),A.init(k),b.push(A),it.traverseVisible(function(K){K.isLight&&K.layers.test(k.layers)&&(A.pushLight(K),K.castShadow&&A.pushShadow(K))}),E!==it&&E.traverseVisible(function(K){K.isLight&&K.layers.test(k.layers)&&(A.pushLight(K),K.castShadow&&A.pushShadow(K))}),A.setupLights(),N!==null&&N.updateLights(A.state.lightsArray),vt=this.localClippingEnabled,nt=ft.init(this.clippingPlanes,vt),nt===!0&&ft.setGlobalState(this.clippingPlanes,k),N!==null&&Pt.render(A.state.shadowsArray,it,k);const J=new Set;return E.traverse(function(K){if(!(K.isMesh||K.isPoints||K.isLine||K.isSprite))return;const Ut=K.material;if(Ut)if(Array.isArray(Ut))for(let Xt=0;Xt<Ut.length;Xt++){const Ft=Ut[Xt];Xe(Ft,it,k,K),J.add(Ft)}else Xe(Ut,it,k,K),J.add(Ut)}),A=b.pop(),N!==null&&N.renderEnd(),J},this.compileAsync=function(E,k,it=null){const J=this.compile(E,k,it);return new Promise(K=>{function Ut(){if(J.forEach(function(Xt){const kt=Wt.get(Xt).currentProgram;(kt===void 0||kt.isReady())&&J.delete(Xt)}),J.size===0){K(E);return}setTimeout(Ut,10)}Zt.get("KHR_parallel_shader_compile")!==null?Ut():setTimeout(Ut,10)})};let rn=null;function wi(E){rn&&rn(E)}function Ai(){bn.stop()}function Ti(){bn.start()}const bn=new Nu;bn.setAnimationLoop(wi),typeof self<"u"&&bn.setContext(self),this.setAnimationLoop=function(E){rn=E,wt.setAnimationLoop(E),E===null?bn.stop():bn.start()},wt.addEventListener("sessionstart",Ai),wt.addEventListener("sessionend",Ti),this.render=function(E,k){if(k!==void 0&&k.isCamera!==!0){Se("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;N!==null&&N.renderStart(E,k);const it=wt.enabled===!0&&wt.isPresenting===!0,J=I!==null&&(at===null||it)&&I.begin(C,at);if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),k.parent===null&&k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),wt.enabled===!0&&wt.isPresenting===!0&&(I===null||I.isCompositing()===!1)&&(wt.cameraAutoUpdate===!0&&wt.updateCamera(k),k=wt.getCamera()),E.isScene===!0&&E.onBeforeRender(C,E,k,at),A=lt.get(E,b.length),A.init(k),A.state.textureUnits=Qt.getTextureUnits(),b.push(A),ht.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),k.isArrayCamera?X.setFromArrayCamera(k):H.setFromProjectionMatrix(ht,Ln,k.reversedDepth),vt=this.localClippingEnabled,nt=ft.init(this.clippingPlanes,vt),w=yt.get(E,x.length),w.init(),x.push(w),this.info.render.frame++,wt.enabled===!0&&wt.isPresenting===!0){const Xt=C.xr.getDepthSensingMesh();Xt!==null&&ci(Xt,k,-1/0,C.sortObjects)}ci(E,k,0,C.sortObjects),w.finish(),N!==null&&N.updateLights(A.state.lightsArray),C.sortObjects===!0&&w.sort(R,L),Ht=wt.enabled===!1||wt.isPresenting===!1||wt.hasDepthSensing()===!1,Ht&&F.addToRenderList(w,E),this.info.autoReset===!0&&this.info.reset(),nt===!0&&ft.beginShadows();const K=A.state.shadowsArray;if(Pt.render(K,E,k),nt===!0&&ft.endShadows(),(J&&I.hasRenderPass())===!1){const Xt=w.opaque,Ft=w.transmissive;if(A.setupLights(),k.isArrayCamera){const kt=k.cameras;if(Ft.length>0)for(let Yt=0,ae=kt.length;Yt<ae;Yt++){const ce=kt[Yt];et(Xt,Ft,E,ce)}Ht&&F.render(E);for(let Yt=0,ae=kt.length;Yt<ae;Yt++){const ce=kt[Yt];Ri(w,E,ce,ce.viewport)}}else Ft.length>0&&et(Xt,Ft,E,k),Ht&&F.render(E),Ri(w,E,k)}at!==null&&V===0&&(Qt.updateMultisampleRenderTarget(at),Qt.updateRenderTargetMipmap(at)),J&&I.end(C),E.isScene===!0&&E.onAfterRender(C,E,k),Lt.resetDefaultState(),Q=-1,st=null,b.pop(),b.length>0?(A=b[b.length-1],Qt.setTextureUnits(A.state.textureUnits),nt===!0&&ft.setGlobalState(C.clippingPlanes,A.state.camera)):A=null,x.pop(),x.length>0?w=x[x.length-1]:w=null,N!==null&&N.renderEnd()};function ci(E,k,it,J){if(E.visible===!1)return;if(E.layers.test(k.layers)){if(E.isGroup)it=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(k);else if(E.isLight)A.pushLight(E),E.castShadow&&A.pushShadow(E);else if(E.isSprite){const Xt=k.isArrayCamera?X:H;if(!E.frustumCulled||E.intersectsFrustum(Xt)){J&&dt.setFromMatrixPosition(E.matrixWorld).applyMatrix4(ht);const Ft=bt.update(E),kt=E.material;kt.visible&&w.push(E,Ft,kt,it,dt.z,null,k)}}else if(E.isMesh||E.isLine||E.isPoints){const Xt=k.isArrayCamera?X:H;if(!E.frustumCulled||E.intersectsFrustum(Xt)){const Ft=bt.update(E),kt=E.material;if(J&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),dt.copy(E.boundingSphere.center)):(Ft.boundingSphere===null&&Ft.computeBoundingSphere(),dt.copy(Ft.boundingSphere.center)),dt.applyMatrix4(E.matrixWorld).applyMatrix4(ht)),Array.isArray(kt)){const Yt=Ft.groups;for(let ae=0,ce=Yt.length;ae<ce;ae++){const qt=Yt[ae],fe=kt[qt.materialIndex];fe&&fe.visible&&w.push(E,Ft,fe,it,dt.z,qt,k)}}else kt.visible&&w.push(E,Ft,kt,it,dt.z,null,k)}}}const Ut=E.children;for(let Xt=0,Ft=Ut.length;Xt<Ft;Xt++)ci(Ut[Xt],k,it,J)}function Ri(E,k,it,J){const{opaque:K,transmissive:Ut,transparent:Xt}=E;A.setupLightsView(it),nt===!0&&ft.setGlobalState(C.clippingPlanes,it),J&&At.viewport(mt.copy(J)),K.length>0&&It(K,k,it),Ut.length>0&&It(Ut,k,it),Xt.length>0&&It(Xt,k,it),At.buffers.depth.setTest(!0),At.buffers.depth.setMask(!0),At.buffers.color.setMask(!0),At.setPolygonOffset(!1)}function et(E,k,it,J){if((it.isScene===!0?it.overrideMaterial:null)!==null)return;if(A.state.transmissionRenderTarget[J.id]===void 0){const qt=Zt.has("EXT_color_buffer_half_float")||Zt.has("EXT_color_buffer_float");A.state.transmissionRenderTarget[J.id]=new On(1,1,{generateMipmaps:!0,type:qt?zn:vn,minFilter:ri,samples:Math.max(4,le.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ve.workingColorSpace})}const Ut=A.state.transmissionRenderTarget[J.id],Xt=J.viewport||mt;Ut.setSize(Xt.z*C.transmissionResolutionScale,Xt.w*C.transmissionResolutionScale);const Ft=C.getRenderTarget(),kt=C.getActiveCubeFace(),Yt=C.getActiveMipmapLevel();C.setRenderTarget(Ut),C.getClearColor(tt),ct=C.getClearAlpha(),ct<1&&C.setClearColor(16777215,.5),C.clear(),Ht&&F.render(it);const ae=C.toneMapping;C.toneMapping=Yn;const ce=J.viewport;if(J.viewport!==void 0&&(J.viewport=void 0),A.setupLightsView(J),nt===!0&&ft.setGlobalState(C.clippingPlanes,J),It(E,it,J),Qt.updateMultisampleRenderTarget(Ut),Qt.updateRenderTargetMipmap(Ut),Zt.has("WEBGL_multisampled_render_to_texture")===!1){let qt=!1;for(let fe=0,Ie=k.length;fe<Ie;fe++){const gt=k[fe],{object:Ot,geometry:pe,material:Nt,group:we}=gt;if(Nt.side===Cn&&Ot.layers.test(J.layers)){const ie=Nt.side;Nt.side=dn,Nt.needsUpdate=!0,Tt(Ot,it,J,pe,Nt,we),Nt.side=ie,Nt.needsUpdate=!0,qt=!0}}qt===!0&&(Qt.updateMultisampleRenderTarget(Ut),Qt.updateRenderTargetMipmap(Ut))}C.setRenderTarget(Ft,kt,Yt),C.setClearColor(tt,ct),ce!==void 0&&(J.viewport=ce),C.toneMapping=ae}function It(E,k,it){const J=k.isScene===!0?k.overrideMaterial:null;for(let K=0,Ut=E.length;K<Ut;K++){const Xt=E[K],{object:Ft,geometry:kt,group:Yt}=Xt;let ae=Xt.material;ae.allowOverride===!0&&J!==null&&(ae=J),Ft.layers.test(it.layers)&&Tt(Ft,k,it,kt,ae,Yt)}}function Tt(E,k,it,J,K,Ut){N!==null&&K.isNodeMaterial&&N.setObject(E,K),E.onBeforeRender(C,k,it,J,K,Ut),E.modelViewMatrix.multiplyMatrices(it.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),K.onBeforeRender(C,k,it,J,E,Ut),K.transparent===!0&&K.side===Cn&&K.forceSinglePass===!1?(K.side=dn,K.needsUpdate=!0,C.renderBufferDirect(it,k,J,K,E,Ut),K.side=gi,K.needsUpdate=!0,C.renderBufferDirect(it,k,J,K,E,Ut),K.side=Cn):C.renderBufferDirect(it,k,J,K,E,Ut),E.onAfterRender(C,k,it,J,K,Ut)}function Vt(E){let k=0;for(const it of E)it.texture!==null&&k++;return k}function Dt(E,k,it){k.isScene!==!0&&(k=Bt);const J=Wt.get(E),K=A.state.lights,Ut=A.state.shadowsArray,Xt=K.state.version,Ft=pt.getParameters(E,K.state,Ut,k,it,A.state.lightProbeGridArray),kt=pt.getProgramCacheKey(Ft);let Yt=J.programs;J.environment=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?k.environment:null,J.fog=k.fog;const ae=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap;J.envMap=T.get(E.envMap||J.environment,ae),J.envMapRotation=J.environment!==null&&E.envMap===null?k.environmentRotation:E.envMapRotation,Yt===void 0&&(E.addEventListener("dispose",xe),Yt=new Map,J.programs=Yt,J.programVariants=new Map);let ce=Yt.get(kt);if(ce!==void 0){if(J.currentProgram===ce&&J.lightsStateVersion===Xt)return Fe(E,Ft),ce}else Ft.uniforms=pt.getUniforms(E),N!==null&&E.isNodeMaterial&&N.build(E,it,Ft),E.onBeforeCompile(Ft,C),ce=pt.acquireProgram(Ft,kt),Yt.set(kt,ce),J.uniforms=Ft.uniforms;const qt=J.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(qt.clippingPlanes=ft.uniform),Fe(E,Ft),J.needsLights=Ze(E),J.lightsStateVersion=Xt,J.needsLights&&(qt.ambientLightColor.value=K.state.ambient,qt.lightProbe.value=K.state.probe,qt.sunLights.value=K.state.sun,qt.sunLightShadows.value=K.state.sunShadow,qt.directionalLights.value=K.state.directional,qt.directionalLightShadows.value=K.state.directionalShadow,qt.spotLights.value=K.state.spot,qt.spotLightShadows.value=K.state.spotShadow,qt.rectAreaLights.value=K.state.rectArea,qt.ltc_1.value=K.state.rectAreaLTC1,qt.ltc_2.value=K.state.rectAreaLTC2,qt.pointLights.value=K.state.point,qt.pointLightShadows.value=K.state.pointShadow,qt.hemisphereLights.value=K.state.hemi,qt.sunShadowMatrix.value=K.state.sunShadowMatrix,qt.sunShadowCascade.value=K.state.sunShadowCascade,qt.directionalShadowMatrix.value=K.state.directionalShadowMatrix,qt.spotLightMatrix.value=K.state.spotLightMatrix,qt.spotLightMap.value=K.state.spotLightMap,qt.pointShadowMatrix.value=K.state.pointShadowMatrix),J.numLightProbeGrids=Vt(A.state.lightProbeGridArray),J.currentProgram=ce,J.uniformsList=null,ce}function te(E,k,it,J,K){const Ut=Wt.get(E),Xt=Ut.currentProgram.id+","+J+","+K;let Ft=Ut.programVariants.get(Xt);return Ft===void 0?(Ft=Dt(E,k,it),Ut.programVariants.set(Xt,Ft)):(Ut.currentProgram=Ft,Ut.uniformsList=null,Ut.outputColorSpace=J,Ut.toneMapping=K),Ft}function ge(E){if(E.uniformsList===null){const k=E.currentProgram.getUniforms();E.uniformsList=Ir.seqWithValue(k.seq,E.uniforms)}return E.uniformsList}function Fe(E,k){const it=Wt.get(E);it.outputColorSpace=k.outputColorSpace,it.batching=k.batching,it.batchingColor=k.batchingColor,it.instancing=k.instancing,it.instancingColor=k.instancingColor,it.instancingMorph=k.instancingMorph,it.skinning=k.skinning,it.morphTargets=k.morphTargets,it.morphNormals=k.morphNormals,it.morphColors=k.morphColors,it.morphTargetsCount=k.morphTargetsCount,it.numClippingPlanes=k.numClippingPlanes,it.numIntersection=k.numClipIntersection,it.vertexAlphas=k.vertexAlphas,it.vertexTangents=k.vertexTangents,it.toneMapping=k.toneMapping}function ee(E,k,it,J,K){k.isScene!==!0&&(k=Bt),Qt.resetTextureUnits();const Ut=k.fog,Xt=J.isMeshStandardMaterial||J.isMeshLambertMaterial||J.isMeshPhongMaterial?k.environment:null,Ft=at===null?C.outputColorSpace:at.isXRRenderTarget===!0?at.texture.colorSpace:ve.workingColorSpace,kt=J.isMeshStandardMaterial||J.isMeshLambertMaterial&&!J.envMap||J.isMeshPhongMaterial&&!J.envMap,Yt=T.get(J.envMap||Xt,kt),ae=J.vertexColors===!0&&!!it.attributes.color&&it.attributes.color.itemSize===4,ce=!!it.attributes.tangent&&(!!J.normalMap||J.anisotropy>0),qt=!!it.morphAttributes.position,fe=!!it.morphAttributes.normal,Ie=!!it.morphAttributes.color;let gt=Yn;J.toneMapped&&(at===null||at.isXRRenderTarget===!0)&&(gt=C.toneMapping);const Ot=it.morphAttributes.position||it.morphAttributes.normal||it.morphAttributes.color,pe=Ot!==void 0?Ot.length:0,Nt=Wt.get(J),we=A.state.lights;if(nt===!0&&(vt===!0||E!==st)){const Ce=E===st&&J.id===Q;ft.setState(J,E,Ce)}let ie=!1,_e=!1;J.version===Nt.__version?Nt.needsLights&&Nt.lightsStateVersion!==we.state.version||K.isBatchedMesh&&Nt.batching===!1||!K.isBatchedMesh&&Nt.batching===!0||K.isBatchedMesh&&Nt.batchingColor===!0&&K._colorsTexture===null||K.isBatchedMesh&&Nt.batchingColor===!1&&K._colorsTexture!==null||K.isInstancedMesh&&Nt.instancing===!1||!K.isInstancedMesh&&Nt.instancing===!0||K.isSkinnedMesh&&Nt.skinning===!1||!K.isSkinnedMesh&&Nt.skinning===!0||K.isInstancedMesh&&Nt.instancingColor===!0&&K.instanceColor===null||K.isInstancedMesh&&Nt.instancingColor===!1&&K.instanceColor!==null||K.isInstancedMesh&&Nt.instancingMorph===!0&&K.morphTexture===null||K.isInstancedMesh&&Nt.instancingMorph===!1&&K.morphTexture!==null||Nt.envMap!==Yt||J.fog===!0&&Nt.fog!==Ut||Nt.numClippingPlanes!==void 0&&(Nt.numClippingPlanes!==ft.numPlanes||Nt.numIntersection!==ft.numIntersection)||Nt.vertexAlphas!==ae||Nt.vertexTangents!==ce||Nt.morphTargets!==qt||Nt.morphNormals!==fe||Nt.morphColors!==Ie||Nt.morphTargetsCount!==pe||Nt.numLightProbeGrids!==Vt(A.state.lightProbeGridArray)?ie=!0:(Nt.outputColorSpace!==Ft||Nt.toneMapping!==gt)&&(_e=!0):(ie=!0,Nt.__version=J.version);let be=Nt.currentProgram;(ie===!0||_e===!0)&&(be=_e===!0?te(J,k,K,Ft,gt):Dt(J,k,K),N&&J.isNodeMaterial&&N.onUpdateProgram(J,be,Nt));let an=!1,Me=!1,Oe=!1;const ue=be.getUniforms(),Ge=Nt.uniforms;if(At.useProgram(be.program)&&(an=!0,Me=!0,Oe=!0),J.id!==Q&&(Q=J.id,Me=!0),an||st!==E){At.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),ue.setValue(O,"projectionMatrix",E.projectionMatrix),ue.setValue(O,"viewMatrix",E.matrixWorldInverse);const Be=ue.map.cameraPosition;Be!==void 0&&Be.setValue(O,_t.setFromMatrixPosition(E.matrixWorld)),le.logarithmicDepthBuffer&&ue.setValue(O,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(J.isMeshPhongMaterial||J.isMeshToonMaterial||J.isMeshLambertMaterial||J.isMeshBasicMaterial||J.isMeshStandardMaterial||J.isShaderMaterial)&&ue.setValue(O,"isOrthographic",E.isOrthographicCamera===!0),st!==E&&(st=E,Me=!0,Oe=!0)}if(Nt.needsLights&&(we.state.sunShadowMap.length>0&&ue.setValue(O,"sunShadowMap",we.state.sunShadowMap,Qt),we.state.directionalShadowMap.length>0&&ue.setValue(O,"directionalShadowMap",we.state.directionalShadowMap,Qt),we.state.spotShadowMap.length>0&&ue.setValue(O,"spotShadowMap",we.state.spotShadowMap,Qt),we.state.pointShadowMap.length>0&&ue.setValue(O,"pointShadowMap",we.state.pointShadowMap,Qt)),K.isSkinnedMesh){ue.setOptional(O,K,"bindMatrix"),ue.setOptional(O,K,"bindMatrixInverse");const Ce=K.skeleton;Ce&&(Ce.boneTexture===null&&Ce.computeBoneTexture(),ue.setValue(O,"boneTexture",Ce.boneTexture,Qt))}K.isBatchedMesh&&(ue.setOptional(O,K,"batchingTexture"),ue.setValue(O,"batchingTexture",K._matricesTexture,Qt),ue.setOptional(O,K,"batchingIdTexture"),ue.setValue(O,"batchingIdTexture",K._indirectTexture,Qt),ue.setOptional(O,K,"batchingColorTexture"),K._colorsTexture!==null&&ue.setValue(O,"batchingColorTexture",K._colorsTexture,Qt));const hn=it.morphAttributes;if((hn.position!==void 0||hn.normal!==void 0||hn.color!==void 0)&&ut.update(K,it,be),(Me||Nt.receiveShadow!==K.receiveShadow)&&(Nt.receiveShadow=K.receiveShadow,ue.setValue(O,"receiveShadow",K.receiveShadow)),(J.isMeshStandardMaterial||J.isMeshLambertMaterial||J.isMeshPhongMaterial)&&J.envMap===null&&k.environment!==null&&(Ge.envMapIntensity.value=k.environmentIntensity),Ge.dfgLUT!==void 0&&(Ge.dfgLUT.value=c_()),Me){if(ue.setValue(O,"toneMappingExposure",C.toneMappingExposure),Nt.needsLights&&qe(Ge,Oe),Ut&&J.fog===!0&&Ct.refreshFogUniforms(Ge,Ut),Ct.refreshMaterialUniforms(Ge,J,G,j,A.state.transmissionRenderTarget[E.id]),Nt.needsLights&&Nt.numLightProbeGrids>0){const Ce=M;let Be=0;for(const En of A.state.lightProbeGridArray)En.texture!==null&&(Ce.textures[Be]=En.texture,Ce.min[Be]=En.boundingBox.min,Ce.max[Be]=En.boundingBox.max,Ce.resolution[Be]=En.resolution,Be++);for(const En in Ce)Ce[En].length=Be;Ge.probesSH.value=Ce.textures,Ge.probesMin.value=Ce.min,Ge.probesMax.value=Ce.max,Ge.probesResolution.value=Ce.resolution}Ir.upload(O,ge(Nt),Ge,Qt)}if(J.isShaderMaterial&&J.uniformsNeedUpdate===!0&&(Ir.upload(O,ge(Nt),Ge,Qt),J.uniformsNeedUpdate=!1),J.isSpriteMaterial&&ue.setValue(O,"center",K.center),ue.setValue(O,"modelViewMatrix",K.modelViewMatrix),ue.setValue(O,"normalMatrix",K.normalMatrix),ue.setValue(O,"modelMatrix",K.matrixWorld),J.uniformsGroups!==void 0){const Ce=J.uniformsGroups;for(let Be=0,En=Ce.length;Be<En;Be++){const Js=Ce[Be];$t.update(Js,be),$t.bind(Js,be)}}return be}function qe(E,k){E.ambientLightColor.needsUpdate=k,E.lightProbe.needsUpdate=k,E.sunLights.needsUpdate=k,E.sunLightShadows.needsUpdate=k,E.directionalLights.needsUpdate=k,E.directionalLightShadows.needsUpdate=k,E.pointLights.needsUpdate=k,E.pointLightShadows.needsUpdate=k,E.spotLights.needsUpdate=k,E.spotLightShadows.needsUpdate=k,E.rectAreaLights.needsUpdate=k,E.hemisphereLights.needsUpdate=k}function Ze(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return $},this.getActiveMipmapLevel=function(){return V},this.getRenderTarget=function(){return at},this.setRenderTargetTextures=function(E,k,it){const J=Wt.get(E);J.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,J.__autoAllocateDepthBuffer===!1&&(J.__useRenderToTexture=!1),Wt.get(E.texture).__webglTexture=k,Wt.get(E.depthTexture).__webglTexture=J.__autoAllocateDepthBuffer?void 0:it,J.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,k){const it=Wt.get(E);it.__webglFramebuffer=k,it.__useDefaultFramebuffer=k===void 0},this.setRenderTarget=function(E,k=0,it=0){at=E,$=k,V=it;let J=null,K=!1,Ut=!1;if(E){const Ft=Wt.get(E);if(Ft.__useDefaultFramebuffer!==void 0){At.bindFramebuffer(O.FRAMEBUFFER,Ft.__webglFramebuffer),mt.copy(E.viewport),xt.copy(E.scissor),St=E.scissorTest,At.viewport(mt),At.scissor(xt),At.setScissorTest(St),Q=-1;return}else if(Ft.__webglFramebuffer===void 0)Qt.setupRenderTarget(E);else if(Ft.__hasExternalTextures)Qt.rebindTextures(E,Wt.get(E.texture).__webglTexture,Wt.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){const ae=E.depthTexture;if(Ft.__boundDepthTexture!==ae){if(ae!==null&&Wt.has(ae)&&(E.width!==ae.image.width||E.height!==ae.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Qt.setupDepthRenderbuffer(E)}}const kt=E.texture;(kt.isData3DTexture||kt.isDataArrayTexture||kt.isCompressedArrayTexture)&&(Ut=!0);const Yt=Wt.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Yt[k])?J=Yt[k][it]:J=Yt[k],K=!0):E.samples>0&&Qt.useMultisampledRTT(E)===!1?J=Wt.get(E).__webglMultisampledFramebuffer:Array.isArray(Yt)?J=Yt[it]:J=Yt,mt.copy(E.viewport),xt.copy(E.scissor),St=E.scissorTest}else mt.copy(B).multiplyScalar(G).floor(),xt.copy(q).multiplyScalar(G).floor(),St=ot;if(it!==0&&(J=Z),At.bindFramebuffer(O.FRAMEBUFFER,J)&&At.drawBuffers(E,J),At.viewport(mt),At.scissor(xt),At.setScissorTest(St),K){const Ft=Wt.get(E.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+k,Ft.__webglTexture,it)}else if(Ut){const Ft=k;for(let kt=0;kt<E.textures.length;kt++){const Yt=Wt.get(E.textures[kt]);O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0+kt,Yt.__webglTexture,it,Ft)}}else if(E!==null&&it!==0){const Ft=Wt.get(E.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,Ft.__webglTexture,it)}Q=-1};function ui(E){const k=Wt.get(E);return(k.__readFormat!==E.format||k.__readType!==E.type)&&(k.__readFormat=E.format,k.__readType=E.type,k.__formatReadable=le.textureFormatReadable(E.format),k.__typeReadable=le.textureTypeReadable(E.type)),k}this.readRenderTargetPixels=function(E,k,it,J,K,Ut,Xt,Ft=0){if(!(E&&E.isWebGLRenderTarget)){Se("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let kt=Wt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Xt!==void 0&&(kt=kt[Xt],Array.isArray(kt)&&(kt=kt[0])),kt){At.bindFramebuffer(O.FRAMEBUFFER,kt);try{const Yt=E.textures[Ft],ae=Yt.format,ce=Yt.type;E.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+Ft);const qt=ui(Yt);if(qt.__formatReadable===!1){Se("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(qt.__typeReadable===!1){Se("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}k>=0&&k<=E.width-J&&it>=0&&it<=E.height-K&&O.readPixels(k,it,J,K,Mt.convert(ae),Mt.convert(ce),Ut)}finally{const Yt=at!==null?Wt.get(at).__webglFramebuffer:null;At.bindFramebuffer(O.FRAMEBUFFER,Yt)}}},this.readRenderTargetPixelsAsync=async function(E,k,it,J,K,Ut,Xt,Ft=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let kt=Wt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Xt!==void 0&&(kt=kt[Xt],Array.isArray(kt)&&(kt=kt[0])),kt)if(k>=0&&k<=E.width-J&&it>=0&&it<=E.height-K){At.bindFramebuffer(O.FRAMEBUFFER,kt);const Yt=E.textures[Ft],ae=Yt.format,ce=Yt.type;E.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+Ft);const qt=ui(Yt);if(qt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(qt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const fe=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,fe),O.bufferData(O.PIXEL_PACK_BUFFER,Ut.byteLength,O.STREAM_READ),O.readPixels(k,it,J,K,Mt.convert(ae),Mt.convert(ce),0),O.bindBuffer(O.PIXEL_PACK_BUFFER,null);const Ie=at!==null?Wt.get(at).__webglFramebuffer:null;At.bindFramebuffer(O.FRAMEBUFFER,Ie);const gt=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await Bh(O,gt,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,fe),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,Ut),O.bindBuffer(O.PIXEL_PACK_BUFFER,null),O.deleteBuffer(fe),O.deleteSync(gt),Ut}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,k=null,it=0){const J=Math.pow(2,-it),K=Math.floor(E.image.width*J),Ut=Math.floor(E.image.height*J),Xt=k!==null?k.x:0,Ft=k!==null?k.y:0;Qt.setTexture2D(E,0),O.copyTexSubImage2D(O.TEXTURE_2D,it,0,0,Xt,Ft,K,Ut),At.unbindTexture()},this.copyTextureToTexture=function(E,k,it=null,J=null,K=0,Ut=0){let Xt,Ft,kt,Yt,ae,ce,qt,fe,Ie;const gt=E.isCompressedTexture?E.mipmaps[Ut]:E.image;if(it!==null)Xt=it.max.x-it.min.x,Ft=it.max.y-it.min.y,kt=it.isBox3?it.max.z-it.min.z:1,Yt=it.min.x,ae=it.min.y,ce=it.isBox3?it.min.z:0;else{const ue=Math.pow(2,-K);Xt=Math.floor(gt.width*ue),Ft=Math.floor(gt.height*ue),E.isDataArrayTexture?kt=gt.depth:E.isData3DTexture?kt=Math.floor(gt.depth*ue):kt=1,Yt=0,ae=0,ce=0}J!==null?(qt=J.x,fe=J.y,Ie=J.z):(qt=0,fe=0,Ie=0);const Ot=Mt.convert(k.format),pe=Mt.convert(k.type);let Nt;k.isData3DTexture?(Qt.setTexture3D(k,0),Nt=O.TEXTURE_3D):k.isDataArrayTexture||k.isCompressedArrayTexture?(Qt.setTexture2DArray(k,0),Nt=O.TEXTURE_2D_ARRAY):(Qt.setTexture2D(k,0),Nt=O.TEXTURE_2D),At.activeTexture(O.TEXTURE0),At.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,k.flipY),At.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),At.pixelStorei(O.UNPACK_ALIGNMENT,k.unpackAlignment);const we=At.getParameter(O.UNPACK_ROW_LENGTH),ie=At.getParameter(O.UNPACK_IMAGE_HEIGHT),_e=At.getParameter(O.UNPACK_SKIP_PIXELS),be=At.getParameter(O.UNPACK_SKIP_ROWS),an=At.getParameter(O.UNPACK_SKIP_IMAGES);At.pixelStorei(O.UNPACK_ROW_LENGTH,gt.width),At.pixelStorei(O.UNPACK_IMAGE_HEIGHT,gt.height),At.pixelStorei(O.UNPACK_SKIP_PIXELS,Yt),At.pixelStorei(O.UNPACK_SKIP_ROWS,ae),At.pixelStorei(O.UNPACK_SKIP_IMAGES,ce);const Me=E.isDataArrayTexture||E.isData3DTexture,Oe=k.isDataArrayTexture||k.isData3DTexture;if(E.isDepthTexture){const ue=Wt.get(E),Ge=Wt.get(k),hn=Wt.get(ue.__renderTarget),Ce=Wt.get(Ge.__renderTarget);At.bindFramebuffer(O.READ_FRAMEBUFFER,hn.__webglFramebuffer),At.bindFramebuffer(O.DRAW_FRAMEBUFFER,Ce.__webglFramebuffer);for(let Be=0;Be<kt;Be++)Me&&(O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Wt.get(E).__webglTexture,K,ce+Be),O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Wt.get(k).__webglTexture,Ut,Ie+Be)),O.blitFramebuffer(Yt,ae,Yt+Xt,ae+Ft,qt,fe,qt+Xt,fe+Ft,O.DEPTH_BUFFER_BIT,O.NEAREST);At.bindFramebuffer(O.READ_FRAMEBUFFER,null),At.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else if(K!==0||E.isRenderTargetTexture||Wt.has(E)){const ue=Wt.get(E),Ge=Wt.get(k);At.bindFramebuffer(O.READ_FRAMEBUFFER,D),At.bindFramebuffer(O.DRAW_FRAMEBUFFER,W);for(let hn=0;hn<kt;hn++)Me?O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,ue.__webglTexture,K,ce+hn):O.framebufferTexture2D(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,ue.__webglTexture,K),Oe?O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Ge.__webglTexture,Ut,Ie+hn):O.framebufferTexture2D(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,Ge.__webglTexture,Ut),K!==0?O.blitFramebuffer(Yt,ae,Yt+Xt,ae+Ft,qt,fe,qt+Xt,fe+Ft,O.COLOR_BUFFER_BIT,O.NEAREST):Oe?O.copyTexSubImage3D(Nt,Ut,qt,fe,Ie+hn,Yt,ae,Xt,Ft):O.copyTexSubImage2D(Nt,Ut,qt,fe,Yt,ae,Xt,Ft);At.bindFramebuffer(O.READ_FRAMEBUFFER,null),At.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else Oe?E.isDataTexture||E.isData3DTexture?O.texSubImage3D(Nt,Ut,qt,fe,Ie,Xt,Ft,kt,Ot,pe,gt.data):k.isCompressedArrayTexture?O.compressedTexSubImage3D(Nt,Ut,qt,fe,Ie,Xt,Ft,kt,Ot,gt.data):O.texSubImage3D(Nt,Ut,qt,fe,Ie,Xt,Ft,kt,Ot,pe,gt):E.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,Ut,qt,fe,Xt,Ft,Ot,pe,gt.data):E.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,Ut,qt,fe,gt.width,gt.height,Ot,gt.data):O.texSubImage2D(O.TEXTURE_2D,Ut,qt,fe,Xt,Ft,Ot,pe,gt);At.pixelStorei(O.UNPACK_ROW_LENGTH,we),At.pixelStorei(O.UNPACK_IMAGE_HEIGHT,ie),At.pixelStorei(O.UNPACK_SKIP_PIXELS,_e),At.pixelStorei(O.UNPACK_SKIP_ROWS,be),At.pixelStorei(O.UNPACK_SKIP_IMAGES,an),Ut===0&&k.generateMipmaps===!0&&k.mipmapsAutoUpdate===!0&&O.generateMipmap(Nt),At.unbindTexture()},this.initRenderTarget=function(E){Wt.get(E).__webglFramebuffer===void 0&&Qt.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?Qt.setTextureCube(E,0):E.isData3DTexture?Qt.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?Qt.setTexture2DArray(E,0):Qt.setTexture2D(E,0),At.unbindTexture()},this.resetState=function(){$=0,V=0,at=null,At.reset(),Lt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ln}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=ve._getDrawingBufferColorSpace(t),e.unpackColorSpace=ve._getUnpackColorSpace()}}function ia(i,t=!1){const e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,l=new ke;l.morphTargetsRelative=o;let c=0;for(let u=0;u<i.length;++u){const d=i[u];let h=0,f=0;if(e!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const g in d.attributes){if(!n.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+g+'" attribute exists among all geometries, or in none of them.'),null;r[g]===void 0&&(r[g]=[]),r[g].push(d.attributes[g]),h++}if(h!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(o!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const g in d.morphAttributes){if(!s.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;if(d.morphAttributes[g].length!==i[0].morphAttributes[g].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have the same number of morph targets for the "'+g+'" morph attribute.'),null;a[g]===void 0&&(a[g]=[]),a[g].push(d.morphAttributes[g]),f++}if(f!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of morph attributes."),null;if(t){let g;if(e)g=d.index.count;else if(d.attributes.position!==void 0)g=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,g,u),c+=g}}if(e){let u=0;const d=[];for(let h=0;h<i.length;++h){const f=i[h].index;for(let g=0;g<f.count;++g)d.push(f.getX(g)+u);u+=i[h].attributes.position.count}l.setIndex(d)}for(const u in r){const d=Ec(r[u]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;l.setAttribute(u,d)}for(const u in a){const d=a[u][0].length;if(d!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[u]=[];for(let h=0;h<d;++h){const f=[];for(let v=0;v<a[u].length;++v)f.push(a[u][v][h]);const g=Ec(f);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;l.morphAttributes[u].push(g)}}}return l}function Ec(i){let t,e,n,s=-1,r=0;for(let c=0;c<i.length;++c){const u=i[c];if(t===void 0&&(t=u.array.constructor),t!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=u.itemSize),e!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=u.gpuType),s!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*e}const a=new t(r),o=new pn(a,e,n);let l=0;for(let c=0;c<i.length;++c){const u=i[c];if(u.isInterleavedBufferAttribute){const d=l/e;for(let h=0,f=u.count;h<f;h++)for(let g=0;g<e;g++){const v=u.getComponent(h,g);o.setComponent(h+d,g,v)}}else a.set(u.array,l);l+=u.count*e}return s!==void 0&&(o.gpuType=s),o}const Ee=512,Oa=Math.PI*2;function h_(i){return()=>(i=Math.imul(i,1664525)+1013904223>>>0,i/4294967296)}function Ba(i,t){const e=Float32Array.from({length:i*i},()=>t()*2-1);return(n,s)=>{const r=n*i,a=s*i,o=Math.floor(r),l=Math.floor(a),c=r-o,u=a-l,d=c*c*(3-2*c),h=u*u*(3-2*u),f=l*i,g=(l+1)%i*i,v=(o+1)%i;return Ke.lerp(Ke.lerp(e[f+o],e[f+v],d),Ke.lerp(e[g+o],e[g+v],d),h)}}function wc(){const i=document.createElement("canvas");i.width=Ee,i.height=Ee;const t=i.getContext("2d");if(!t)throw new Error("Clay surfaces need Canvas 2D.");return{canvas:i,context:t,image:t.createImageData(Ee,Ee)}}function Ac(i){const t=new qs(i);return t.wrapS=t.wrapT=Us,t.anisotropy=4,t}function f_(){const i=h_(248097),t=Ba(9,i),e=Ba(27,i),n=Ba(92,i),s=new Float32Array(Ee*Ee);for(let c=0;c<Ee;c++)for(let u=0;u<Ee;u++){const d=u/Ee,h=c/Ee;s[c*Ee+u]=.63*t(d,h)+.15*e(d,h)+.032*n(d,h)}const r=(c,u,d,h,f)=>{const g=Math.sin(h),v=Math.cos(h);for(let p=-d;p<=d;p++)for(let m=-d;m<=d;m++){const _=(c+m+Ee)%Ee+(u+p+Ee)%Ee*Ee;s[_]+=f(m*v+p*g,-m*g+p*v)}};for(const[c,u,d,h]of[[125,172,-.46,1],[388,397,.81,.77]])r(c,u,81,d,(f,g)=>{const v=f/(52*h),p=g/(69*h),m=Math.max(0,1-v*v-p*p),_=Math.hypot(v+.27,p*.87+.48),y=Math.cos(_*Oa*9+Math.sin(p*6+v)*.61),M=.55+.45*Math.sin(v*12+p*6+Math.cos(p*7));return m*m*(-.36+.18*y*M)});for(let c=0;c<34;c++){const u=7+i()*28,d=.1+i()*.19;r(Math.floor(i()*Ee),Math.floor(i()*Ee),Math.ceil(u+8),i()*Oa,(h,f)=>{const g=Math.max(0,1-(h/u)**2),v=f-Math.sin(h/u*2.1)*4;return g**2*d*(-Math.exp(-v*v*.28)+.46*Math.exp(-((v-3)**2)*.21))})}for(let c=0;c<140;c++){const u=1.5+i()*5,d=.034+i()*.15;r(Math.floor(i()*Ee),Math.floor(i()*Ee),Math.ceil(u*2),i()*Oa,(h,f)=>-d*Math.exp(-(h*h+f*f*1.6)/(u*u)))}const a=wc(),o=wc(),l=(c,u)=>s[(c+Ee)%Ee+(u+Ee)%Ee*Ee];for(let c=0;c<Ee;c++)for(let u=0;u<Ee;u++){const d=(c*Ee+u)*4,h=(l(u-1,c)-l(u+1,c))*2.45,f=(l(u,c+1)-l(u,c-1))*2.45,g=Math.hypot(h,f,1);a.image.data[d]=128+127*h/g,a.image.data[d+1]=128+127*f/g,a.image.data[d+2]=128+127/g,a.image.data[d+3]=255;const v=221+37*l(u,c)+13*e(u/Ee,c/Ee);o.image.data[d]=o.image.data[d+1]=o.image.data[d+2]=v,o.image.data[d+3]=255}return a.context.putImageData(a.image,0,0),o.context.putImageData(o.image,0,0),{normalMap:Ac(a.canvas),roughnessMap:Ac(o.canvas)}}const ys=new U;function Mn(i,t,e,n,s,r){const a=2*Math.PI*s/4,o=Math.max(r-2*s,0),l=Math.PI/4;ys.copy(t),ys[n]=0,ys.normalize();const c=.5*a/(a+o),u=1-ys.angleTo(i)/l;return Math.sign(ys[e])===1?u*c:o/(a+o)+c+c*(1-u)}class ll extends cs{constructor(t=1,e=1,n=1,s=2,r=.1){const a=s*2+1;if(r=Math.min(t/2,e/2,n/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:n,segments:s,radius:r},a===1)return;const o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;const l=new U,c=new U,u=new U(t,e,n).divideScalar(2).subScalar(r),d=this.attributes.position.array,h=this.attributes.normal.array,f=this.attributes.uv.array,g=d.length/6,v=new U,p=.5/a;for(let m=0,_=0;m<d.length;m+=3,_+=2)switch(l.fromArray(d,m),c.copy(l),c.x-=Math.sign(c.x)*p,c.y-=Math.sign(c.y)*p,c.z-=Math.sign(c.z)*p,c.normalize(),d[m+0]=u.x*Math.sign(l.x)+c.x*r,d[m+1]=u.y*Math.sign(l.y)+c.y*r,d[m+2]=u.z*Math.sign(l.z)+c.z*r,h[m+0]=c.x,h[m+1]=c.y,h[m+2]=c.z,Math.floor(m/g)){case 0:v.set(1,0,0),f[_+0]=Mn(v,c,"z","y",r,n),f[_+1]=1-Mn(v,c,"y","z",r,e);break;case 1:v.set(-1,0,0),f[_+0]=1-Mn(v,c,"z","y",r,n),f[_+1]=1-Mn(v,c,"y","z",r,e);break;case 2:v.set(0,1,0),f[_+0]=1-Mn(v,c,"x","z",r,t),f[_+1]=Mn(v,c,"z","x",r,n);break;case 3:v.set(0,-1,0),f[_+0]=1-Mn(v,c,"x","z",r,t),f[_+1]=1-Mn(v,c,"z","x",r,n);break;case 4:v.set(0,0,1),f[_+0]=1-Mn(v,c,"x","y",r,t),f[_+1]=1-Mn(v,c,"y","x",r,e);break;case 5:v.set(0,0,-1),f[_+0]=Mn(v,c,"x","y",r,t),f[_+1]=1-Mn(v,c,"y","x",r,e);break}}static fromJSON(t){return new ll(t.width,t.height,t.depth,t.segments,t.radius)}}function Zi({width:i,height:t,depth:e,radius:n=.25,segments:s=3,softness:r=.11,seed:a=1,flatTop:o=!1}){const l=new ll(i,t,e,s,n),c=l.attributes.position,u=l.attributes.normal,d=l.attributes.uv,h=new Float32Array(c.count*3),f=Math.sin(a*53.19)*.75+.11,g=Math.cos(a*23.37)*.75+.42,v=new Kt;for(let p=0;p<c.count;p++){const m=c.getX(p),_=c.getY(p),y=c.getZ(p),M=u.getX(p),w=u.getY(p),A=u.getZ(p),x=Math.sin(m*2.05+_*1.73+y*1.7+a*1.7),b=Math.sin(m*3.15-_*2.45+y*2.3-a*2.3),I=_/t+.5,C=(1-Math.max(0,w)**2)*(.62+.38*Math.sin(Math.PI*I)),P=r*(.71*x+.29*b)*C,N=o?.91+.09*I:1,Z=o?0:P*w*.7;c.setXYZ(p,m*N+M*P,_+Z-(o?t/2:0),y*N+A*P);const D=Math.floor(p/(c.count/6)),W=D<2?e:i,$=D===2||D===3?e:t;d.setXY(p,f+d.getX(p)*W/3,g+d.getY(p)*$/3);const V=Math.sin(m*1.8+_*3.3+y*1.2+a)*.035+b*.025,at=.89+.12*I+(.025+.025*C)*x+V*C;v.setRGB(at,at*(.96+.042*I),at*(.93+.06*I)),h.set([v.r,v.g,v.b],p*3)}return c.needsUpdate=!0,l.setAttribute("color",new pn(h,3)),l.computeBoundingBox(),l.computeBoundingSphere(),l}const Tc=[{sky:["#5194ac","#93bdbd","#ecd8ac","#edaf8b"],glow:"#fff2bc",fog:"#e4c7ab",landscape:["#a0a0aa","#a7867a","#94a093"],bank:["#af563d","#a7442f","#c2744b","#df8954"],stone:["#dc8957","#c6a355","#b5788c"],seam:["#b16248","#a07a43","#8f586f"],stream:["#6f9b91","#a7ba9b"],key:"#ffd6a3",keyHeight:8,fill:"#a9d6f0",cloud:"#e3e0c4",motif:["#657650","#859164","#a3a374"],accent:"#f4cf8e"},{sky:["#507e69","#83a992","#bece9d","#e1d9b6"],glow:"#eef6b7",fog:"#adc3a3",landscape:["#889b84","#5f8f74","#617e54"],bank:["#6e5f43","#5c5140","#92664a","#788b52"],stone:["#9cb969","#7fa795","#c19874"],seam:["#627c43","#4d7b71","#946747"],stream:["#5f9d8e","#a5c8a5"],key:"#f9eaba",keyHeight:10.8,fill:"#b4e6da",cloud:"#d9dfb5",motif:["#5c8646","#a35044","#e4d6b1"],accent:"#def0a1"},{sky:["#936f9a","#d28786","#f3bc77","#e38e63"],glow:"#fff0b2",fog:"#e8b095",landscape:["#b18b9f","#bd7d71","#98747d"],bank:["#a75555","#834550","#c27152","#d58862"],stone:["#ecac66","#d87972","#a982b0"],seam:["#aa623a","#8f444d","#6c567a"],stream:["#af7f87","#e3b297"],key:"#ffc587",keyHeight:5.9,fill:"#c4b4ed",cloud:"#edb8a2",motif:["#ad6556","#d48969","#674866"],accent:"#ffd18a"},{sky:["#24365e","#465d88","#7383aa","#b197af"],glow:"#ffcabc",fog:"#697ba1",landscape:["#7584a8","#556a94","#627fb0"],bank:["#3d6385","#414f83","#4a758f","#73a4ae"],stone:["#5db9bc","#7797e9","#d1ad80"],seam:["#486f96","#465e9c","#8e7680"],stream:["#47778f","#92d1cf"],key:"#ffcea5",keyHeight:7.6,fill:"#a8c7ff",cloud:"#8e90b3",motif:["#568b8c","#df9e60","#ffe4a1"],accent:"#83f0da"},{sky:["#1a2142","#2c3769","#5a5791","#a27887"],glow:"#dba9ee",fog:"#595581",landscape:["#69638a","#575781","#585388"],bank:["#564b78","#403c6a","#655184","#826699"],stone:["#a18acf","#7a9ed0","#e2a663"],seam:["#675480","#405877","#94704f"],stream:["#6761a0","#b3a4da"],key:"#ffc98d",keyHeight:9.5,fill:"#b0c1ff",cloud:"#81749f",motif:["#806bab","#c37457","#ffbd6e"],accent:"#ffc778"}],d_=[[],[[0,-.77],[.53,-.75],[.79,-.62],[1,-.36],[.99,-.26],[.93,-.14],[.71,-.045],[.55,0],[0,0]],[[0,-.79],[.65,-.79],[.82,-.72],[.87,-.47],[1,-.4],[1,-.23],[.96,-.13],[.83,0],[0,0]],[[0,-.73],[.72,-.73],[.83,-.64],[.83,-.52],[.93,-.48],[.94,-.36],[.85,-.32],[.85,-.26],[1,-.22],[1,-.14],[.86,-.035],[.76,0],[0,0]],[[0,-.91],[.61,-.91],[.68,-.76],[.68,-.63],[.79,-.58],[.8,-.44],[.91,-.4],[.93,-.29],[1,-.23],[1,-.15],[.86,0],[0,0]]];function p_(i,t){const e=d_[i],n=i===2?6:i===4?8:24,s=new ta(e.map(([l,c])=>new Et(l,c)),n);s.scale(1.28+t*.025,1,1.02-t*.035),s.rotateY(i===2?Math.PI/6:.16+t*.16);const r=s.attributes.position,a=s.attributes.uv,o=new Float32Array(r.count*3);for(let l=0;l<r.count;l++){const c=r.getX(l),u=r.getY(l),d=r.getZ(l),h=1+.031*Math.sin(c*4.1+d*3.2+t*2+u*2)+.013*Math.cos(d*7.1-u*5);r.setXYZ(l,c*h,u,d*h),a.setXY(l,a.getX(l)*1.9+t*.34,a.getY(l)*.62+t*.19);const f=i>=3&&u<-.22&&u>-.55?.13:0,g=Math.max(.45,.97+u*.33-f+(h-1)*.6);o[l*3]=g,o[l*3+1]=g*(1-f*.3),o[l*3+2]=g*(1-f*.5)}return s.setAttribute("color",new pn(o,3)),s.computeBoundingBox(),s.computeBoundingSphere(),s}function m_(){const i=new Qr;return i.moveTo(0,.24),i.quadraticCurveTo(.36,.26,.87,.12),i.lineTo(.69,-.015),i.lineTo(.83,-.17),i.quadraticCurveTo(.36,-.09,0,-.18),i.closePath(),new $s(i,{depth:.025,bevelEnabled:!0,bevelSize:.018,bevelThickness:.017,bevelSegments:1,curveSegments:5,steps:1})}function g_(){const i=new ss([new U(-.95,.03,0),new U(-.91,.78,-.04),new U(-.59,1.68,.045),new U(.02,1.97,.07),new U(.65,1.66,-.06),new U(.96,.81,.02),new U(1.02,.04,0)]);return new xi(i,14,.24,7,!1)}function __(i){const t=new Ne;i.add(t);const e=new Pe,n=new Qe({roughness:.93}),s=new Qe({roughness:.8,emissive:"#bc6d2c",emissiveIntensity:.55}),r=new yn(1,9,6),a=new Ys(.56,.78,1,7),o=new nl(1,1,7),l=g_(),c=m_(),u=Zi({width:.63,height:.34,depth:.55,radius:.14,segments:2,softness:.06}),d=new nn(r,n,90),h=new nn(a,n,32),f=new nn(o,n,16),g=new nn(l,n,8),v=new nn(c,n,8),p=new nn(r,s,32),m=[d,h,f,g,v,p];for(const xt of m)xt.frustumCulled=!1,xt.instanceMatrix.setUsage(ji),xt.count=0,t.add(xt);const _=new Ne;_.visible=!1,i.add(_);const y=new Ne;_.add(y);const M=new Qe({color:"#bc6253",roughness:.89}),w=new Qe({color:"#bd795c",roughness:.94}),A=new Qe({color:"#956140",roughness:.91}),x=new Qe({color:"#f0bb59",roughness:.75}),b=new Ne,I=new Ne,C=new Ne;function P(xt,St,tt,ct,Y,j,G=1,R=1,L=1){const B=new He(St,tt);return B.position.set(ct,Y,j),B.scale.set(G,R,L),xt.add(B),B}b.position.set(.62,1.35,.02),P(b,c,M,0,-.2,0),_.add(b),P(_,a,A,.62,.74,.02,.076,1.48,.076),P(_,r,x,.62,1.52,.02,.073,.088,.073),P(_,u,w,.62,.095,.02,.66,.64,.66),P(y,l,w,0,0,-.43,1.14,1.15,.94);for(const xt of[-1,1])P(y,u,w,xt*1.12,.13,-.43,1.12,1,1.05),P(y,r,x,xt*1.13,1.23,-.2,.08,.09,.074);I.position.set(-1.1,1.12,-.18),C.position.set(1.1,1.12,-.18),P(I,c,M,0,0,0,-.83,.88,1),P(C,c,M,0,0,0,.83,.88,1),y.add(I,C),P(y,r,x,.02,2.32,-.32,.16,.16,.105);const N=[new Kt,new Kt,new Kt],Z=new Kt;let D=-1,W=0,$=Number.NaN;function V(xt,St,tt){D=xt,W=St,$=Number.NaN;for(let ct=0;ct<N.length;ct++)N[ct].set(tt.motif[ct]);Z.set(tt.accent),M.color.copy(Z).lerp(N[1],.45),w.color.set(tt.stone[0]),x.color.copy(Z),t.visible=D>=0}function at(xt,St,tt,ct,Y,j,G,R,L=0,B=0){const q=xt.count;e.position.set(tt,ct,Y),e.scale.set(j,G,R),e.rotation.set(0,B,L),e.updateMatrix(),xt.setMatrixAt(q,e.matrix),xt.setColorAt(q,St),xt.count=q+1}function Q(xt,St){if(_.visible&&_.position.x>xt-18&&_.position.x<xt+18){const ct=Math.sin(St*4.6);b.rotation.y=.14+.34*ct,I.rotation.y=-.2-.27*ct,C.rotation.y=.19+.31*Math.sin(St*4.6+.9)}if(D<0)return;const tt=Math.floor(xt/9);if($!==tt){$=tt;for(const ct of m)ct.count=0;for(let ct=-2;ct<=3;ct++){const Y=$+ct,j=Y*1.87+W*.77,G=Y*9+3.15+Math.sin(j)*1.14,R=-2.87+Math.cos(j*.84)*.33,L=-6.9+Math.sin(j+1)*.51,B=.76+(1+Math.sin(j))*.22;if(D===0)at(h,N[0],G,R+.58,L,.27,1.22,.29,-.12),at(d,N[1],G-.04,R+1.17,L,.22,.25,.22),at(d,N[1],G-.28,R+.64,L,.18,.37,.17,.6),at(d,N[2],G+.31,R+.78,L,.17,.36,.16,-.55);else if(D===1){const q=B*3.25;at(h,N[1],G+1.25,R+q*.31,L-5.3,.48,q*.74,.48);for(let ot=0;ot<3;ot++)at(d,N[0],G+1.23+(ot-1)*.57,R+q*(.83+ot%2*.13),L-5.1,.95,.92*B,.82,(ot-1)*.15);for(let ot=0;ot<2+(W%5>2?1:0);ot++){const H=(ot-.5)*.6,X=.56*B/(1+ot*.28);at(h,N[2],G+H,R+X*.5,L,.16,X,.16,H*.22),at(d,N[1],G+H+.03,R+X,L,X*.65,X*.35,X*.66,-H*.19);for(let nt=0;nt<3;nt++)at(d,N[0],G+H+.3+(nt-1)*.11,R+.21,L+.33,.066,.23+nt*.027,.071,(nt-1)*.58)}}else if(D===2)at(g,N[0],G+1.1,R-.25,L-7.8,1.58*B,2.05*B,1.52,-.06,-.2),at(d,N[1],G-.53,R+.08,L,.39,.19,.35,.19),at(d,N[2],G-.12,R+.18,L,.27,.32,.22,-.21),at(d,Z,G-.21,R+.42,L,.19,.093,.14,-.13);else if(D===3){for(let q=0;q<3+(W%5>2?1:0);q++){const ot=(.67+q*.18)*B,H=q*.27-.42;at(h,N[0],G+H,R+ot*.47,L,.075,ot,.07,H*-.38),at(p,N[2],G+H*1.16,R+ot,L,.13,.18,.13,.19),at(d,N[1],G+H*1.16,R+ot-.15,L,.135,.057,.14)}at(d,N[0],G+.83,R+.12,L+.53,.53,.16,.33,-.17),at(p,Z,G+1.44,R+.83,L-.4,.045,.047,.041)}else{const q=2.8*B;at(f,N[0],G+1.1,R+q*.35,L-6.8,1.3,q,1.45,-.09),at(p,N[1],G+1.28,R+q*.71,L-6.08,.34,.45,.48),at(p,N[2],G+1.05,R+q*.83,L-6.65,.18,.21,.28),at(h,N[0],G+.45,R+.63,L,.11,1.29,.1),at(v,N[1],G+.45,R+1.05,L+.02,.78,.82,.74,-.14,.16),at(p,N[2],G+.42,R+1.31,L,.095,.11,.095)}}for(const ct of m)ct.count&&(ct.instanceMatrix.needsUpdate=!0,ct.instanceColor&&(ct.instanceColor.needsUpdate=!0))}}function st(xt,St,tt,ct){_.visible=xt,xt&&(y.visible=St,_.position.set(tt,ct,St?-.71:-.86))}function mt(){t.removeFromParent(),_.removeFromParent();for(const xt of m)xt.dispose();for(const xt of[r,a,o,l,c,u])xt.dispose();for(const xt of[n,s,M,w,A,x])xt.dispose()}return{setStage:V,update:Q,setCheckpoint:st,dispose:mt}}const v_="#e4c7ab",x_=Math.PI*2;function M_(){const i=document.createElement("canvas");i.width=640,i.height=512;const t=i.getContext("2d");if(!t)throw new Error("The canyon sky needs Canvas 2D.");const e=new qs(i);e.colorSpace=Je;const n=["#61999d","#a6c4b1","#e4d2a9","#e7b393"],s=new Kt,r=new Kt;function a(o,l=0,c=-1){const u=l>0?(l-1)%5/4:0,d=(o==null?void 0:o.sky)??n,h=t.createLinearGradient(0,0,0,512);o&&r.set(o.glow);for(let m=0;m<d.length;m++)s.set(d[m]),o&&s.lerp(r,u*(.025+m*.023)),h.addColorStop([0,.3,.64,1][m],s.getStyle());t.fillStyle=h,t.fillRect(0,0,640,512);const f=o?507-Math.sin(l*.62)*23:507,g=c===2?244-u*19:113-u*45,v=(o==null?void 0:o.glow)??"#fff2bc",p=t.createRadialGradient(f,g,8,f,g,c===2?222:176);if(p.addColorStop(0,v+(c===4?"96":"d5")),p.addColorStop(.19,v+(c===4?"44":"85")),p.addColorStop(1,v+"00"),t.fillStyle=p,t.fillRect(0,0,640,512),c===4){for(let m=0;m<50+u*16;m++){const _=(m*71.53+17)%640,y=(m*31.71+19)%276,M=m%11===0?1.65:.8;t.fillStyle=m%4===0?"#f9e6b4":"#c9c3eb",t.globalAlpha=.4+m%5*.11,t.fillRect(_,y,M,M)}t.globalAlpha=1}e.needsUpdate=!0}return a(),{sky:e,paintSky:a}}function S_(){const i=document.createElement("canvas");i.width=i.height=64;const t=i.getContext("2d");if(!t)throw new Error("Clay contact shadows need Canvas 2D.");const e=t.createRadialGradient(32,32,4,32,32,30);e.addColorStop(0,"#44251a88"),e.addColorStop(.5,"#52312262"),e.addColorStop(1,"#52312200"),t.fillStyle=e,t.fillRect(0,0,64,64);const n=new qs(i);return n.colorSpace=Je,n}function Rc(i,t){const e=[[0,1.45],[.2,1.28],[.37,1.18],[.43,1.22],[.53,.92],[.71,.84],[.77,.66],[.94,.61],[1,.44]],n=22,s=[],r=[],a=[];for(let c=0;c<e.length;c++){const[u,d]=e[c];for(let h=0;h<n;h++){const f=h/n*x_,g=1+.125*Math.sin(f*5+i)+.092*Math.cos(f*3-i),v=1+.059*Math.sin(h*2.6+c*1.7+i),p=[.01,.1,.03,.1,.03,.08,.02,.1,.05][c],m=u*(.19*Math.sin(i)+.1**2*c),_=.72+u*.16+Math.cos(f+.6)*.066+p;s.push(Math.cos(f)*d*g*v+m,u+Math.cos(f*3+i)*.021*u,Math.sin(f)*d*(t?.69:.83)*g);const y=Math.sin(c*2.15+i*.3)*.08;if(r.push(_*(1.01+y),_*(.97-y*.48),_*(.95-y*.3)),c===0)continue;const M=(c-1)*n+h,w=(c-1)*n+(h+1)%n;a.push(M,M+n,w,w,M+n,w+n)}}const o=(e.length-1)*n;for(let c=1;c<n-1;c++)a.push(o,o+c+1,o+c);const l=new ke;return l.setAttribute("position",new me(s,3)),l.setAttribute("color",new me(r,3)),l.setIndex(a),l.computeVertexNormals(),l}function za(i,t,e){const{z:n,floor:s,stride:r,parallax:a,variation:o}=e,l=[[-.45,4.2,7.9,3.4],[.14,2.1,9.7,2.7],[.41,3.7,10.8,2.5],[.09,2.9,5.9,3.9],[.37,3.4,8.3,2.5],[-.27,2.2,5.3,3.1]],c=new Pe,u=[Rc(2+o,!1),Rc(8+o,!0)],d=[-1,0,1].map(()=>{const h=new Ne;for(let f=0;f<u.length;f++){const g=new nn(u[f],t,l.length/2);for(let v=0;v<g.count;v++){const[p,m,_,y]=l[f*g.count+v],M=Math.sin(o*2+v+f)*1.16;c.position.set(p*r+M,s-Math.abs(M)*.47,n+(v-1)*1.8+f),c.scale.set(m*(1+o*.026),_*(1+M*.11),y),c.rotation.set(0,M*.37,0),c.updateMatrix(),g.setMatrixAt(v,c.matrix);const w=.82+Math.sin(v*2.3+f-o)*.11;g.setColorAt(v,new Kt(w,w*.985,w))}g.instanceMatrix.needsUpdate=!0,g.computeBoundingSphere(),h.add(g)}return i.add(h),h});return h=>{const f=h*a,g=Math.round((h-f)/r);for(let v=0;v<d.length;v++)d[v].position.x=(g+v-1)*r+f}}function y_(i){const t=new mf,{sky:e,paintSky:n}=M_();t.background=e,t.fog=new jo(v_,16,58);const s=new Rn(36,1,.1,115),r=new u_({canvas:i,antialias:!0,powerPreference:"high-performance"});r.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),r.outputColorSpace=Je,r.toneMapping=Go,r.toneMappingExposure=1.04,r.shadowMap.enabled=!0,r.shadowMap.type=As,r.shadowMap.autoUpdate=!1;const a=new dd("#c9e5f2","#a56852",1.27);t.add(a);const o=new ec("#ffd6a3",2.94);o.castShadow=!0,o.shadow.mapSize.set(1024,1024),Object.assign(o.shadow.camera,{left:-13,right:13,top:8,bottom:-8,near:1,far:36}),o.shadow.camera.updateProjectionMatrix(),o.shadow.normalBias=.032,o.shadow.bias=-18e-5,o.shadow.radius=4,o.shadow.intensity=.87;const l=new ec("#a9d6f0",.53);l.position.set(4,4.5,-4),t.add(o,o.target,l);const c=f_(),u=new Set,d=new Set,h=et=>(d.add(et),et),f=(et,It=.94,Tt=.82)=>{const Vt=new Qe({color:et,roughness:It,metalness:0,vertexColors:!0,...c,normalScale:new Et(Tt,Tt)});return u.add(Vt),Vt},g=(et,It=.94)=>{const Tt=new Qe({color:et,roughness:It});return u.add(Tt),Tt},v=et=>{const It=new ud({color:et,vertexColors:!0,emissive:et,emissiveIntensity:.19});return u.add(It),It},p=Tc[0].landscape.map(v),m=za(t,p[0],{z:-33,floor:-9.7,stride:33,parallax:.6,variation:11}),_=za(t,p[1],{z:-17,floor:-8.1,stride:25,parallax:.31,variation:3}),y=za(t,p[2],{z:-12.4,floor:-13.1,stride:19,parallax:.15,variation:0}),M=f("#af563d"),w=f("#a7442f"),A=f("#c2744b"),x=f("#df8954",.98,.66),b=[f("#dc8957",.96,.91),f("#c6a355",.98,.88),f("#b5788c",.97,.91)],I=[f("#b16248"),f("#a07a43"),f("#8f586f")],C=g("#587456"),P=g("#78916a"),N=g("#426455"),Z=g("#e9b769"),D=g("#eac4a0"),W=g("#77493a"),$=g("#cf7755",.99);$.side=Cn;const V=S_(),at=new tl({map:V,transparent:!0,depthWrite:!1});u.add(at);const Q=h(new as(1,1)),st=[M,w,A],mt=[0,1,2].map(et=>h(Zi({width:2.48+et*.04,height:.66-et*.04,depth:2.29-et*.06,radius:.302-et*.022,segments:4,softness:.124,seed:19+et*5,flatTop:!0}))),xt=[0,1,2].map(et=>h(Zi({width:1.91+et*.09,height:.69-et*.055,depth:1.63,radius:.295,segments:3,softness:.126,seed:27+et*7}))),St=[mt,...[1,2,3,4].map(et=>[0,1,2].map(It=>h(p_(et,It))))],tt=[];let ct=-1;for(const et of xt){const It=et.attributes.position,Tt=et.attributes.color,Vt=et.boundingBox.max.y;for(let Dt=0;Dt<It.count;Dt++){const te=(It.getY(Dt)-Vt+.14)/.18,ge=1-.41*Math.exp(-te*te);Tt.setXYZ(Dt,Tt.getX(Dt)*ge,Tt.getY(Dt)*ge,Tt.getZ(Dt)*ge)}}const Y=(et,It,Tt,Vt,Dt,te,ge=!0)=>{const Fe=new He(It,Tt);return Fe.position.set(Vt,Dt,te),Fe.castShadow=Fe.receiveShadow=ge,et.add(Fe),Fe};function j(et){const It=Ke.euclideanModulo(et,3),Tt=new Ne,Vt=Y(Tt,xt[It],I[It],-.035,-.66,-.052);Vt.rotation.set(.04,-.04+It*.05,-.07+It*.055);const Dt=Y(Tt,St[Math.max(0,ct)][It],b[It],0,0,0);return Vt.visible=ct<=0,tt.push({top:Dt,root:Vt,variant:It}),Tt}const G=h(Zi({width:10.65,height:.49,depth:3.8,radius:.235,segments:6,softness:.081,seed:25,flatTop:!0}));Y(t,G,x,-4.05,0,-.23);const R=[[1.81,1.35,2.88,35],[2.09,1.48,3.09,43],[2.39,1.57,2.93,53],[2.27,1.51,3.03,61],[2.18,1.44,3.18,67]].map(([et,It,Tt,Vt])=>h(Zi({width:et,height:It,depth:Tt,radius:.36,segments:4,softness:.18,seed:Vt}))),L=[[],[],[]],B=new Pe;for(let et=0;et<4;et++){let It=1.24+et*.17;for(let Tt=0;Tt<6;Tt++){const Vt=(et*3+Tt)%R.length,Dt=R[Vt],te=Dt.boundingBox,ge=te.max.x-te.min.x;B.position.set(It-ge*.5,-.92-et*1.23+Math.sin(Tt*1.66+et)*.08,-.29+et*.09),B.rotation.z=Math.cos(Tt*2.5+et)*.048,B.scale.z=1+Math.sin(Tt)*.07,B.updateMatrix(),L[(et+Tt*2)%3].push(Dt.clone().applyMatrix4(B.matrix)),It-=ge*.91}}for(let et=0;et<L.length;et++){const It=ia(L[et]);It&&Y(t,h(It),st[et],0,0,0);for(const Tt of L[et])Tt.dispose()}const q=h(new jr(1,2)),ot=h(new yn(1,10,7)),H=h(new Ys(.07,.12,1,8)),X=(et,It,Tt,Vt,Dt,te,ge,Fe,ee,qe=!0)=>{const Ze=Y(et,ot,It,Tt,Vt,Dt,qe);return Ze.scale.set(te,ge,Fe),Ze.rotation.z=ee,Ze},nt=(et,It,Tt,Vt,Dt,te,ge,Fe)=>{const ee=Y(et,q,It,Tt,Vt,Dt);ee.scale.set(te,ge,Fe),ee.rotation.set(.18,Tt*.7,Dt*.2)},vt=(et,It,Tt,Vt,Dt,te)=>{const ge=Y(et,Q,at,It,Tt,Vt,!1);ge.rotation.x=-Math.PI*.5,ge.scale.set(Dt,te,1)},ht=at.clone();u.add(ht);const _t=new He(Q,ht);_t.rotation.x=-Math.PI*.5,_t.renderOrder=1,t.add(_t);function dt(et,It,Tt,Vt){const Dt=Math.abs(et-Tt),te=Math.max(0,It-Vt),ge=(1-Ke.smoothstep(Dt,.27,.77))*(1-Ke.smoothstep(te,.05,.8));_t.visible=ge>.015,_t.visible&&(_t.position.set(et,Vt+.015,.04),_t.scale.set(1.01+te*.31,.69+te*.22,1),ht.opacity=ge)}const Bt=new Ne;Bt.position.set(-5.9,0,-.85),t.add(Bt),vt(t,-5.9,.009,-.74,2.75,1.6);for(let et=0;et<11;et++){const It=et*2.39,Tt=.37+Math.sin(et*1.76)*.13,Vt=.4+et%5*.155,Dt=.13+et%3*.027,te=X(Bt,[C,N,P][et%3],Math.cos(It)*Tt,Vt*.67,Math.sin(It)*Tt,Dt,Vt,.105,-Math.cos(It)*(.37+Tt));te.rotation.x=Math.sin(It)*.46}const Ht=Y(t,H,W,-6.62,.58,-.97);Ht.scale.set(.37,1.13,.37),Ht.rotation.z=.12;for(let et=0;et<5;et++){const It=X(t,Z,-6.69+Math.sin(et*2.45)*.13,1.16+et*.066,-.97,.15-et*.013,.058,.074,Math.cos(et)*.32);It.rotation.y=et*1.7}for(let et=0;et<13;et++){const It=-8.8+et*.71,Tt=.075+et%4*.025,Vt=et%2?.84+.08*Math.sin(et):-1.47;nt(t,et%3?D:W,It,.034+Tt*.15,Vt,Tt,Tt*.56,Tt*.72)}const jt=Y(t,H,W,-2.58,.7,-1.17);jt.scale.set(.5,1.4,.49),jt.rotation.z=-.067,X(t,Z,-2.535,1.45,-1.17,.083,.089,.086,0);const O=h(new as(.68,.32,8,3));O.translate(.34,0,0);const ye=Y(t,O,$,-2.54,1.19,-1.15),Zt=ye.geometry.attributes.position,le=ye.geometry.attributes.normal,At=new Float32Array(Zt.count);for(let et=0;et<Zt.count;et++){const It=Zt.getX(et)/.68,Tt=Zt.getY(et)/.16;Zt.setX(et,Zt.getX(et)-.13*(1-Math.abs(Tt))*It**5),Zt.setY(et,Zt.getY(et)*(1-It*.21)-.041*It),At[et]=It}const Te=g("#e3e0c4"),Wt=[];for(let et=0;et<5;et++){const It=new Ne,Tt=3+et%3,Vt=new nn(ot,Te,Tt);for(let Dt=0;Dt<Tt;Dt++){const te=.83+Math.sin(Dt*1.6+et)*.21;B.position.set((Dt-(Tt-1)/2)*.65,Math.sin(Dt/Tt*Math.PI)*(.18+et*.035),Math.cos(Dt)*.08),B.scale.set(te,.31+Dt%3*.1,.41+Dt%2*.08),B.rotation.z=.02*Dt,B.updateMatrix(),Vt.setMatrixAt(Dt,B.matrix)}Vt.computeBoundingSphere(),It.add(Vt),It.position.set(0,5.8+et%3*1.13,-15-et%3*5),It.scale.setScalar(.8+et%3*.32),Wt.push(It),t.add(It)}const Qt=h(Zi({width:4.5,height:1.68,depth:2.9,radius:.51,softness:.21,seed:57})),T=new nn(Qt,f("#ffffff",.98,.76),15),S=new nn(q,g("#ffffff"),35),z=new nn(ot,g("#ffffff"),45),bt=["#b97b61","#945541","#8d523f"].map(et=>new Kt(et)),pt=["#c8976f","#ecc494","#865a48"].map(et=>new Kt(et)),Ct=["#657650","#859164","#a3a374"].map(et=>new Kt(et)),yt=new Pe;let lt=Number.NaN;for(const et of[T,S,z])et.frustumCulled=!1,et.instanceMatrix.setUsage(ji),t.add(et);function ft(et){const It=Math.round(et/8.5);if(It!==lt){lt=It;for(let Tt=0;Tt<5;Tt++){const Vt=It+Tt-2,Dt=Ke.euclideanModulo(Vt,5),te=Vt*8.5+3.45,ge=-2.84+Math.sin(Vt*1.72)*.41,Fe=-6.85+Math.sin(Vt*.81)*.55;for(let ee=0;ee<3;ee++)yt.position.set(te+ee*.51,ge-.84-ee*.74,Fe-ee*.25),yt.rotation.set(0,.12+.075*Math.sin(Vt+ee),ee*.035),yt.scale.set(1-ee*.12,1+ee*.22,1-ee*.12),yt.updateMatrix(),T.setMatrixAt(Dt*3+ee,yt.matrix),T.setColorAt(Dt*3+ee,bt[ee]);for(let ee=0;ee<7;ee++){const qe=.065+.09*(.5+.5*Math.sin(ee*3.3+Vt));yt.position.set(te-1.2+ee*.36,ge+qe*.29,Fe+.65+Math.cos(ee*2.31)*.22),yt.scale.set(qe,qe*.55,qe*.82),yt.rotation.set(.09,ee*1.12,ee*.21),yt.updateMatrix(),S.setMatrixAt(Dt*7+ee,yt.matrix),S.setColorAt(Dt*7+ee,pt[ee%pt.length])}for(let ee=0;ee<9;ee++){const qe=Math.floor(ee/3),Ze=ee%3-1,ui=.16+.07*(1-Math.abs(Ze))+.07*Math.sin(Vt+ee);yt.position.set(te-1.25+qe*.86+Ze*.11,ge+ui*.6,Fe-.05-qe*.22),yt.rotation.set(Ze*.14,qe*.5,-Ze*.47),yt.scale.set(.07+.022*Math.abs(Ze),ui,.073),yt.updateMatrix(),z.setMatrixAt(Dt*9+ee,yt.matrix),z.setColorAt(Dt*9+ee,Ct[ee%Ct.length])}}for(const Tt of[T,S,z])Tt.instanceMatrix.needsUpdate=!0,Tt.instanceColor.needsUpdate=!0}}const Pt=g("#6f9b91"),F=g("#a7ba9b"),ut=new nn(h(new yn(1,20,8)),Pt,9),rt=new nn(ot,F,16);ut.frustumCulled=rt.frustumCulled=!1,ut.instanceMatrix.setUsage(ji),rt.instanceMatrix.setUsage(ji),t.add(ut,rt);const Rt=__(t),Mt=new Pe;let Lt=Number.NaN;function $t(et,It){const Tt=Math.floor(et/4.6);if(Tt!==Lt){Lt=Tt;for(let Vt=0;Vt<ut.count;Vt++){const Dt=(Tt+Vt-4)*4.6,te=Dt*.13;Mt.position.set(Dt,-6.5,-3.7+Math.sin(te)*1.45),Mt.scale.set(3.4,.12,1.52+Math.cos(te)*.21),Mt.rotation.set(0,-Math.cos(te)*.18,0),Mt.updateMatrix(),ut.setMatrixAt(Vt,Mt.matrix)}ut.instanceMatrix.needsUpdate=!0}for(let Vt=0;Vt<rt.count;Vt++){const Dt=et+Ke.euclideanModulo(Vt*2.7+It*.41-et,43.2)-21.6,te=Dt*.13;Mt.position.set(Dt,-6.375,-3.7+Math.sin(te)*1.45+Math.sin(Vt*3.1)*.64),Mt.scale.set(.18+Vt%4*.14,.012,.027),Mt.rotation.set(0,-Math.cos(te)*.18,0),Mt.updateMatrix(),rt.setMatrixAt(Vt,Mt.matrix)}rt.instanceMatrix.needsUpdate=!0}let ne=0,wt=!0,Jt=!1,re=Number.NaN,zt=0,xe=0,Le=null,un=9,Xe=7;const rn=new Kt,wi=[M,w,A,x];function Ai(et){if(et===Le)return;Le=et;const It=et===null?-1:Math.max(0,Math.min(4,Math.floor((et-1)/5))),Tt=Tc[Math.max(0,It)],Vt=et===null?0:(et-1)%5/4;if(ct!==It){ct=It;for(const{top:Dt,root:te,variant:ge}of tt)Dt.geometry=St[Math.max(0,ct)][ge],te.visible=ct<=0}n(et===null?void 0:Tt,et??0,ct),rn.set(Tt.accent),t.fog.color.set(Tt.fog).lerp(rn,Vt*.075);for(let Dt=0;Dt<wi.length;Dt++)wi[Dt].color.set(Tt.bank[Dt]).lerp(rn,Vt*(Dt===3?.12:.055));for(let Dt=0;Dt<b.length;Dt++)b[Dt].color.set(Tt.stone[Dt]).lerp(rn,Vt*.15),I[Dt].color.set(Tt.seam[Dt]),p[Dt].color.set(Tt.landscape[Dt]).lerp(rn,Vt*.07),p[Dt].emissive.copy(p[Dt].color),bt[Dt].set(ct<=0?["#b97b61","#945541","#8d523f"][Dt]:Tt.bank[Dt]).lerp(rn,Vt*.05),Ct[Dt].set(ct<=0?["#657650","#859164","#a3a374"][Dt]:Tt.motif[0]).lerp(rn,Dt*.075);o.color.set(Tt.key),un=et===null?9:Tt.keyHeight+Vt*(It===0?2.9:1.1),Xe=ct===2?10.6:7,a.color.set(ct<=0?"#c9e5f2":Tt.fill),a.groundColor.set(ct<=0?"#a56852":Tt.bank[2]),a.intensity=ct>=3?1.23:1.27,l.color.set(Tt.fill),Te.color.set(Tt.cloud);for(const Dt of Wt)Dt.visible=ct!==4;$.color.set(ct<=0?"#cf7755":Tt.motif[1]),Pt.color.set(Tt.stream[0]),F.color.set(Tt.stream[1]),Rt.setStage(ct,et??0,Tt),Rt.setCheckpoint(!1,!1,0,0),lt=Number.NaN,re=Number.NaN,wt=!0}function Ti(et,It,Tt){m(et),_(et),y(et),$t(et,It),Rt.update(et,It),Jt=Tt;const Vt=Math.round(et*4)/4;Vt!==re&&(re=Vt,o.position.set(Vt-Xe,un,7.8),o.target.position.set(Vt,-1.6,0),wt=!0);const Dt=It*.19;for(let te=0;te<Wt.length;te++){const ge=te*12.3+Math.sin(te*2.1)*1.9+Dt;Wt[te].position.x=et+Ke.euclideanModulo(ge-et*.55+28,64)-28}ft(et),Bt.rotation.z=.028*Math.sin(It*1.5);for(let te=0;te<Zt.count;te++){const ge=At[te],Fe=ge*5.1-It*4.3,ee=Math.sin(Fe),qe=(ee+ge*5.1*Math.cos(Fe))*.125,Ze=Math.hypot(qe,1);Zt.setZ(te,ee*.085*ge),le.setXYZ(te,-qe/Ze,0,1/Ze)}Zt.needsUpdate=!0,le.needsUpdate=!0}function bn(){r.shadowMap.needsUpdate=ne%2===0&&(wt||Jt||ne%4===0),r.render(t,s),ne%2===0&&(wt=!1),ne++}function ci(et,It){const Tt=Math.min(window.devicePixelRatio||1,2);et===zt&&It===xe&&Tt===r.getPixelRatio()||(zt=et,xe=It,r.setPixelRatio(Tt),r.setSize(et,It,!1),s.aspect=et/Math.max(1,It),s.updateProjectionMatrix())}function Ri(){Rt.dispose(),t.traverse(et=>{et instanceof nn&&et.dispose(),et instanceof He&&d.add(et.geometry)});for(const et of d)et.dispose();for(const et of u)et.dispose();c.normalMap.dispose(),c.roughnessMap.dispose(),V.dispose(),e.dispose(),o.shadow.dispose(),r.dispose(),t.clear()}return{scene:t,renderer:r,camera:s,clayMaps:c,makeStone:j,updateFootContact:dt,update:Ti,render:bn,resize:ci,dispose:Ri,setStage:Ai,setCheckpoint:Rt.setCheckpoint}}const Vu=.064,Wu=Vu*.85,b_=Wu*1.3,E_=new Kr([.058,.063,Vu,.061,.057,Wu,.06,.068,b_,.069,.063,.046,0].map((i,t)=>new Et(t,i)));function Xu(i){const t=new ss([new U(i*.042,-.128,.012),new U(i*.055,-.202,.03),new U(i*.065,-.267,.057),new U(i*.063,-.348,.077),new U(i*.058,-.457,.078)]),e=24,n=12,s=n+1,r=new xi(t,e,1,n,!1),a=r.attributes.position,o=new U,l=new U,c=new Et,u=new U(-i*.81,-.07,.58).normalize();for(let h=0;h<=e;h++){const f=h/e;t.getPointAt(f,o);const g=E_.getPoint(f,c).y,v=.024*Math.exp(-(((f-.62)/.12)**2)),p=.0022*Math.exp(-(((f-.85)/.085)**2));for(let m=0;m<=n;m++){const _=h*s+m;l.fromBufferAttribute(a,_).sub(o);const y=Math.max(0,l.dot(u)),M=Math.max(0,l.z)*Math.cos(l.x*9),w=h===e?0:g+v*y**5+p*M;a.setXYZ(_,o.x+l.x*w,o.y+l.y*w,o.z+l.z*w*.87)}}r.computeVertexNormals();const d=r.attributes.normal;for(let h=0;h<e;h++){const f=h*s,g=f+n;l.fromBufferAttribute(d,f).add(o.fromBufferAttribute(d,g)).normalize(),d.setXYZ(f,l.x,l.y,l.z),d.setXYZ(g,l.x,l.y,l.z)}t.getTangentAt(1,l);for(let h=e*s;h<a.count;h++)d.setXYZ(h,l.x,l.y,l.z);return r}const Vs=[{id:"leo",name:"Leo",skin:"#bd8257",blush:"#c56d60",hair:"#462d1e",hairLight:"#4d3221",shirt:"#f6f4ef",shoes:"#3a2518",style:"fringe",band:"#55777a"},{id:"sbu",name:"Sbu",skin:"#794a37",blush:"#98523f",hair:"#241a19",hairLight:"#382923",shirt:"#edf2ec",shoes:"#30434c",style:"fade",band:"#55777a"},{id:"nala",name:"Nala",skin:"#81503d",blush:"#9c5849",hair:"#261a20",hairLight:"#3d292e",shirt:"#faf1e7",shoes:"#39282d",style:"puffs",band:"#be6572"},{id:"mia",name:"Mia",skin:"#ecad87",blush:"#d9786a",hair:"#8f5232",hairLight:"#a86640",shirt:"#fff3e7",shoes:"#45302d",style:"pony",band:"#537e83"}],qu=Vs[0].id;function Yu(i){return Vs.some(t=>t.id===i)}const hs={terracotta:"#bc6347",claySeam:"#8d4734",clayFlap:"#d98252",brass:"#f1be68",darkGold:"#a96a34",teal:"#347574",seaGlass:"#477d86",deepTeal:"#214851",amber:"#e2a555",cream:"#f5db91",plum:"#553946"};function sa(i,t){const e=i.attributes.position,n=new Float32Array(e.count*3),s=new Kt(t);for(let a=0;a<e.count;a++){const o=.985+.033*Math.sin(23*e.getX(a)+14*e.getZ(a))*Math.cos(17*e.getY(a)-6*e.getZ(a));n[a*3]=s.r*o,n[a*3+1]=s.g*o,n[a*3+2]=s.b*o}if(i.setAttribute("color",new pn(n,3)),!i.index)return i;const r=i.toNonIndexed();return i.dispose(),r}function cn(i,t,e,n=.9,s=0){const r=new yn(1,16,10),a=r.attributes.position;for(let o=0;o<a.count;o++){const l=a.getX(o),c=a.getY(o),u=a.getZ(o),d=1+.026*Math.sin(l*6+u)*Math.cos(c*5-u*3);a.setXYZ(o,Math.sign(l)*Math.abs(l)**n*e[0]*d,Math.sign(c)*Math.abs(c)**n*e[1]*d,Math.sign(u)*Math.abs(u)**n*e[2]*d)}return r.computeVertexNormals(),r.rotateZ(s),r.translate(...t),sa(r,i)}function $e(i,t,e,n=14,s=!1){const r=new ss(t.map(a=>new U(...a)),s);return sa(new xi(r,n,e,6,s),i)}function $u(i,t,e,n,s,r=1){const a=new al(e,n,6,20);return a.scale(1,r,1),a.rotateY(s),a.translate(...t),sa(a,i)}function w_(){const{terracotta:i,claySeam:t,clayFlap:e,brass:n,darkGold:s}=hs,r=[cn(t,[0,.756,-.223],[.184,.185,.116],.66,-.03),cn(i,[0,.745,-.262],[.178,.166,.102],.67,-.03),cn(e,[-.002,.849,-.308],[.168,.091,.048],.66,-.03),$e(t,[[-.145,.831,-.337],[-.094,.792,-.351],[.01,.779,-.361],[.105,.794,-.354],[.154,.831,-.335]],.009),cn(s,[0,.773,-.363],[.03,.038,.012],.62),cn(n,[0,.766,-.372],[.024,.021,.011],.56)];for(const a of[-1,1])r.push($e(t,[[a*.131,.886,-.203],[a*.153,.969,-.089],[a*.15,.944,.127],[a*.152,.827,.16],[a*.167,.645,.135],[a*.187,.625,-.06],[a*.153,.638,-.256]],.019,18),cn(n,[a*.151,.82,.18],[.027,.02,.009],.6));return r}function A_(){const{amber:i,clayFlap:t,teal:e,cream:n}=hs,s=(a,o)=>Array.from({length:12},(l,c)=>{const u=c/12*Math.PI*2;return[Math.sin(u)*o,a+.009*Math.sin(u-.6),Math.cos(u)*o+.01]}),r=[$e(i,s(.986,.131),.035,26,!0),$e(e,s(.971,.151),.017,26,!0),$e(n,s(1.001,.15),.007,26,!0),cn(t,[-.065,.925,.182],[.061,.042,.036],.78,-.27),cn(i,[-.06,.856,.19],[.061,.085,.028],.66,.12),$e(e,[[-.116,.84,.21],[-.06,.835,.22],[-.006,.845,.21]],.012),$e(n,[[-.111,.815,.207],[-.058,.809,.215],[-.012,.817,.205]],.006)];for(let a=0;a<4;a++){const o=-.106+a*.028;r.push($e(i,[[o,.805,.204],[o+.002,.787,.209],[o-.003,.771,.2]],.007,6))}for(let a=0;a<3;a++){const o=.903-a*.02;for(let l=0;l<3;l++){const c=-.087+l*.024;r.push($e(t,[[c-.007,o+.004,.215],[c,o-.006,.22],[c+.007,o+.003,.217]],.003,5))}}return r}function T_(){const{plum:i,brass:t}=hs,e=[$e(i,[[-.061,.017,.326],[-.034,.028,.334],[0,.031,.337],[.034,.028,.334],[.061,.017,.326]],.013)];for(const n of[-1,1])e.push($u(i,[n*.122,.015,.311],.063,.014,n*.36,.97),$e(i,[[n*.188,.03,.286],[n*.235,.032,.236],[n*.273,.009,.142],[n*.291,-.024,.065]],.012),cn(t,[n*.186,.034,.299],[.014,.013,.008]));return e}function R_(){const{plum:i,teal:t,deepTeal:e,brass:n}=hs,r=[$e(e,[[-.31,-.01,-.028],[-.29,.103,-.116],[-.214,.173,-.213],[-.103,.225,-.229],[0,.233,-.239],[.103,.225,-.229],[.214,.173,-.213],[.29,.103,-.116],[.31,-.01,-.028]],.025,22)];for(const a of[-1,1])r.push(cn(i,[a*.295,-.058,-.039],[.04,.08,.061],.76),cn(t,[a*.324,-.058,-.047],[.037,.072,.056],.68),cn(n,[a*.353,-.058,-.045],[.008,.03,.024],.71));return r}function C_(){const{teal:i,deepTeal:t,brass:e}=hs,n=24,s=5,r=Math.PI*2-.94,a=[],o=[],l=[],c=[];for(let d=0;d<=s;d++){const h=d/s;for(let f=0;f<=n;f++){const g=f/n,v=.47+g*r,p=(-Math.cos(v)+1)/2,m=Math.abs(Math.sin(v)),_=.009*Math.sin(v*6),y=Math.sin(h*Math.PI/2),M=[Math.sin(v)*(.129+(.149+_)*y),1.005-h*(.112+.149*p-.128*m)+_*h,Math.cos(v)*(.136+(.126+_)*y)];if(o.push(...M),l.push(g,h),d===s&&a.push(M),d<s&&f<n){const w=d*(n+1)+f,A=w+n+1;c.push(w,A,w+1,w+1,A,A+1)}}}const u=new ke;return u.setAttribute("position",new me(o,3)),u.setAttribute("uv",new me(l,2)),u.setIndex(c),u.computeVertexNormals(),[sa(u,i),$e(t,a,.013,26),$e(t,[[-.121,.939,.225],[-.065,.934,.236],[0,.937,.244],[.065,.934,.236],[.121,.939,.225]],.014),cn(e,[0,.937,.254],[.032,.029,.012],.82),$e(t,[[-.014,.949,.265],[.013,.949,.265],[-.004,.924,.265]],.004,6)]}function P_(){const{darkGold:i,brass:t,teal:e,seaGlass:n,cream:s}=hs,r=[$e(i,[[-.229,.119,.226],[-.278,.132,.12],[-.273,.151,-.081],[-.176,.161,-.204],[0,.164,-.255],[.176,.161,-.204],[.273,.151,-.081],[.278,.132,.12],[.229,.119,.226]],.017,24),$e(i,[[-.035,.126,.332],[0,.135,.348],[.035,.126,.332]],.016)];for(const a of[-1,1])r.push(cn(e,[a*.105,.131,.332],[.087,.055,.026],.83),$u(t,[a*.099,.134,.352],.069,.012,a*.22,.72),cn(n,[a*.099,.135,.354],[.059,.041,.019],.88),$e(s,[[a*.1-.024,.154,.37],[a*.1-.014,.162,.371],[a*.1+.005,.166,.37]],.005,6));return r}const L_={satchel:w_,scarf:A_,glasses:T_,headphones:R_,capelet:C_,goggles:P_},N_={leo:{},sbu:{goggles:[0,.002,-.009],headphones:[0,0,.004]},nala:{goggles:[0,.003,-.006],headphones:[0,-.018,-.018],capelet:[0,0,.009]},mia:{goggles:[0,.005,.008],headphones:[0,-.002,-.01],satchel:[0,-.031,0]}};function I_(i){const t=new Ne;t.name="Clay Workshop head mount";const e=new Ne;e.name="Clay Workshop torso mount";const n=new Qe({...i,vertexColors:!0,roughness:.82,side:Cn,normalScale:new Et(.35,.35)}),s=new Map,r=new ke,a=new He(r,n);let o=null,l;function c(u,d){if(u===o&&d===l)return;if(o=u,l=d,!u||u==="speckled"||u==="jade"){a.removeFromParent();return}let h=s.get(u);if(!h){const v=L_[u]();h=ia(v);for(const p of v)p.dispose();s.set(u,h)}a.geometry=h,a.name=`Clay Workshop ${u}`;const f=N_[d][u];a.position.set((f==null?void 0:f[0])??0,(f==null?void 0:f[1])??0,(f==null?void 0:f[2])??0);const g=u==="glasses"||u==="headphones"||u==="goggles"?t:e;a.parent!==g&&g.add(a)}return{head:t,torso:e,setItem:c,dispose(){a.removeFromParent();for(const u of s.values())u.dispose();s.clear(),r.dispose(),n.dispose()}}}const _n={navy:"#182234",sock:"#f4f2ed",sole:"#22150e",collar:"#fffdf6",shirtSeam:"#b9bac1",buttons:"#d6d1c8",gold:"#efb449",goldLight:"#fadc8c"};function D_(i,t=qu){const e=new Ne;e.name="Clay explorer";const n=new Ne;e.add(n);const s=new yn(1,14,10),r=s.toNonIndexed();s.dispose();const a=new Qe({vertexColors:!0,roughness:.82,...i,normalScale:new Et(.35,.35)}),o=new Qe({color:"#2c1d1a",roughness:.12}),l=new tl({color:"#fff8e9"}),c=new Map;function u(Y,j,G){const R=Y.attributes.position,L=new Float32Array(R.count*3),B=new Kt(j),q=G?new Kt(G):null;for(let ot=0;ot<R.count;ot++){const H=R.getX(ot),X=R.getY(ot),nt=R.getZ(ot),vt=.98+.038*Math.sin(29*H+19*nt)*Math.cos(23*X-13*nt),ht=q?.66*Ke.smoothstep(nt,.135,.226)*Math.exp(-(((Math.abs(H)-.18)/.08)**2+((X+.075)/.067)**2)):0;L[ot*3]=(B.r+(((q==null?void 0:q.r)??B.r)-B.r)*ht)*vt,L[ot*3+1]=(B.g+(((q==null?void 0:q.g)??B.g)-B.g)*ht)*vt,L[ot*3+2]=(B.b+(((q==null?void 0:q.b)??B.b)-B.b)*ht)*vt}return Y.setAttribute("color",new pn(L,3)),Y}function d(Y,j,G,R=1,L=0){const B=r.clone(),q=B.attributes.position,ot=B.attributes.uv,H=Math.PI*(G[0]+G[2])/3,X=Math.PI*G[1]/3,nt=.25+Math.sin(j[0]*5.6+j[1]*4.2)*.19,vt=.32+Math.sin(j[2]*7.2-j[1]*5.1)*.21;for(let _t=0;_t<q.count;_t++){const dt=q.getX(_t),Bt=q.getY(_t),Ht=q.getZ(_t),jt=1+.027*Math.sin(dt*4+Bt*2+1)*Math.cos(Ht*5-Bt*3)+.011*Math.sin(Bt*8+Ht*3+dt*4);q.setXYZ(_t,Math.sign(dt)*Math.pow(Math.abs(dt),R)*G[0]*jt,Math.sign(Bt)*Math.pow(Math.abs(Bt),R)*G[1]*jt,Math.sign(Ht)*Math.pow(Math.abs(Ht),R)*G[2]*jt),ot.setXY(_t,nt+(ot.getX(_t)-.5)*H,vt+(ot.getY(_t)-.5)*X)}const ht=B.attributes.normal;for(let _t=0;_t<ht.count;_t++){const dt=q.getX(_t),Bt=q.getY(_t),Ht=q.getZ(_t),jt=2/R-1,O=Math.sign(dt)*Math.pow(Math.abs(dt/G[0]),jt)/G[0],ye=Math.sign(Bt)*Math.pow(Math.abs(Bt/G[1]),jt)/G[1],Zt=Math.sign(Ht)*Math.pow(Math.abs(Ht/G[2]),jt)/G[2],le=Math.hypot(O,ye,Zt)||1;ht.setXYZ(_t,O/le,ye/le,Zt/le)}return B.rotateZ(L),B.translate(...j),u(B,Y)}function h(Y,j,G,R=10){const L=new ss(j.map(ot=>new U(...ot))),B=new xi(L,R,G,6,!1),q=B.toNonIndexed();return B.dispose(),u(q,Y)}function f(Y){const j=ia(Y);for(const G of Y)G.dispose();return j}function g(Y){const j=new Qr;j.moveTo(Y*.018,.961),j.quadraticCurveTo(Y*.05,1.033,Y*.093,1.003),j.quadraticCurveTo(Y*.129,.981,Y*.135,.951),j.lineTo(Y*.094,.875),j.lineTo(Y*.018,.961);const G=new $s(j,{depth:.008,bevelSize:.008,bevelThickness:.007,bevelSegments:2,steps:1,curveSegments:5}),R=G.attributes.position;for(let L=0;L<R.count;L++)R.setZ(L,R.getZ(L)+.186-(R.getY(L)-.875)*.32);return G.computeVertexNormals(),u(G,_n.collar)}function v(Y,j,G){const R=Y.toNonIndexed();return Y.dispose(),u(R,j,G)}function p(Y,j,G,R=!1){Y.computeVertexNormals();const L=Y.attributes.normal,B=new U,q=new U,ot=j+1;for(let H=0;H<=G;H++){const X=H*ot,nt=X+j;if(R&&(H===0||H===G)){B.set(0,0,0);for(let vt=X;vt<=nt;vt++)B.add(q.fromBufferAttribute(L,vt));B.normalize();for(let vt=X;vt<=nt;vt++)L.setXYZ(vt,B.x,B.y,B.z)}else B.fromBufferAttribute(L,X).add(q.fromBufferAttribute(L,nt)).normalize(),L.setXYZ(X,B.x,B.y,B.z),L.setXYZ(nt,B.x,B.y,B.z)}}function m(Y){const j=new yn(.31,56,44),G=j.attributes.position,R=j.attributes.uv;for(let L=0;L<G.count;L++){const B=G.getX(L),q=G.getY(L)*.882-.017,ot=G.getZ(L),H=Ke.smoothstep(ot,.06,.235),X=Math.exp(-(((q+.091)/.098)**2)),nt=Ke.smoothstep(-q,.145,.292),vt=Math.exp(-(((Math.abs(B)-.123)/.054)**2+((q-.015)/.043)**2)),ht=Math.exp(-(((Math.abs(B)-.126)/.086)**2+((q-.076)/.037)**2)),_t=Math.exp(-(((B-.01)/.042)**2+((q+.023)/.066)**2)),dt=Math.exp(-(((B-.011)/.042)**2+((q+.057)/.032)**2)),Bt=.0019*Math.sin(13*B+8*ot)*Math.cos(15*q-8*ot);G.setXYZ(L,B*(.962+.088*X*H-.18*nt)+Bt*B,q+Bt,ot*.928+.01+H*(.013*X-.018*vt+.008*ht+.012*_t+.034*dt)),R.setXY(L,.24+R.getX(L)*.55,.15+R.getY(L)*.63)}return p(j,56,44,!0),v(j,Y.skin,Y.blush)}function _(Y,j,G,R=0,L=0){const q=new Kr(j.map(([_t,dt])=>new Et(_t,dt))).getPoints(20);for(const _t of q)_t.x=Math.max(0,_t.x);const ot=new ta(q,24),H=ot.attributes.position;for(let _t=0;_t<H.count;_t++){const dt=H.getX(_t),Bt=H.getY(_t),Ht=H.getZ(_t),jt=1+.022*Math.sin(23*dt+13*Bt)*Math.cos(14*Ht-9*Bt);H.setXYZ(_t,dt*jt,Bt,Ht*G*jt+R+Math.max(0,Ht)*L)}ot.computeVertexNormals();const X=ot.attributes.normal,nt=new U,vt=new U,ht=q.length*24;for(let _t=0;_t<q.length;_t++)nt.fromBufferAttribute(X,_t).add(vt.fromBufferAttribute(X,ht+_t)).normalize(),X.setXYZ(_t,nt.x,nt.y,nt.z),X.setXYZ(ht+_t,nt.x,nt.y,nt.z);return v(ot,Y)}function y(Y,j,G,R=1){const L=new ss(j.map(vt=>new U(...vt))),B=24,q=12,ot=new xi(L,B,1,q,!1),H=ot.attributes.position,X=new U,nt=new U;for(let vt=0;vt<=B;vt++){const ht=vt/B;L.getPointAt(ht,X);const _t=ht*(G.length-1),dt=Math.min(G.length-2,Math.floor(_t)),Bt=Ke.lerp(G[dt],G[dt+1],_t-dt);for(let Ht=0;Ht<=q;Ht++){const jt=vt*(q+1)+Ht;nt.fromBufferAttribute(H,jt).sub(X);const O=Bt*(1+.025*Math.cos(Ht*2*Math.PI/q*3+ht*9));H.setXYZ(jt,X.x+nt.x*O,X.y+nt.y*O,X.z+nt.z*O*R)}}return p(ot,q,B),v(ot,Y)}function M(Y,j,G=1){return[-.315*Math.cos(Y)*Math.sin(j)*G,-.012+.312*Math.cos(j)*G,-.024+.319*Math.sin(Y)*Math.sin(j)*G]}function w(Y){const G=Y.style==="fade"||Y.style==="puffs",R=72,L=26,B=new yn(1,R,L,0,Math.PI*2,0,Math.PI*.75),q=B.attributes.position,ot=B.attributes.uv;for(let X=0;X<q.count;X++){const nt=ot.getX(X)*Math.PI*2,vt=Math.sin(nt),ht=1-ot.getY(X),dt=((G?1.54-vt*.33:1.81-vt*.52)+.03*Math.cos(nt*3+.5)+.027*Math.sin(nt*6))*ht,Bt=Math.sin(dt),Ht=Math.sin(nt*14+dt*6+.8*Math.cos(nt*3)),jt=.58*Math.cos(nt*17+dt*15)+.42*Math.sin(nt*11-dt*21),O=.012*Math.cos(nt*4+dt*4)*Bt,ye=G?.043*jt*Bt:-.03*Ht**6*Bt,Zt=Ke.smoothstep(ht,.7,.93),le=Ke.smoothstep(ht,.93,1),At=M(nt,dt,1+(ye+O)*(1-Zt)+Zt*.038-le*.031);At[0]+=.016*Math.sin(nt)*le,At[2]+=.014*Math.max(0,vt)**2*Zt,q.setXYZ(X,...At)}p(B,R,L);const H=B.attributes.normal;for(let X=0;X<=R;X++)H.setXYZ(X,0,1,0);return v(B,Y.hair)}function A(Y,j){const L=new yn(1,32,16),B=L.attributes.position,q=L.attributes.uv;for(let ot=0;ot<B.count;ot++){const H=B.getX(ot),X=B.getY(ot),nt=B.getZ(ot),vt=q.getX(ot)*8*Math.PI+X*5.4,ht=1+.115*Math.cos(vt)*Math.sqrt(Math.max(0,1-X*X))+.057*Math.sin(X*5+H*2);B.setXYZ(ot,j*.283+H*.113*ht+j*X*.025,.222+X*.121*ht,-.176+nt*.109*ht)}return p(L,32,16,!0),v(L,Y)}function x(Y){const{hair:j,hairLight:G,style:R,band:L}=Y,B=[w(Y)];if(R==="fringe"||R==="pony"){const q=R==="pony"?-1:1;for(let ot=0;ot<6;ot++){const H=.67+ot*.275,X=Math.sin(Math.PI*(ot+.5)/6);B.push(y(ot===2?G:j,[M(H-.48*q,.47,.96),M(H-.3*q,.83,1.006),M(H-.1*q,1.11,1.032),M(H+.16*q,1.24+.125*X,1.025),M(H+.29*q,1.27+.18*X,.992)],[.004,.032,.041,.029,.001],.7))}}if(R==="puffs")for(const q of[-1,1])B.push(d(L,[q*.228,.175,-.151],[.073,.056,.07],.86)),B.push(A(j,q));return R==="pony"&&B.push(y(j,[[-.025,-.052,-.252],[-.063,-.09,-.318],[-.13,-.177,-.367],[-.177,-.264,-.372],[-.225,-.354,-.327]],[.035,.072,.092,.071,.002],.86),d(L,[-.065,-.089,-.326],[.073,.029,.064],.85),y(G,[[-.087,-.113,-.382],[-.15,-.199,-.44],[-.195,-.277,-.414],[-.218,-.327,-.361]],[.003,.016,.012,.001],.5)),B}function b(Y){const{skin:j,hair:G,shirt:R,shoes:L,style:B}=Y,q=B==="puffs",ot=q||B==="pony",H=B==="fade",X=[_(j,[[.081,.914],[.115,.984],[.1,1.103],[.116,1.133]],.92,.01),_(R,[[.153,.515],[.215,.54],[.222,.619],[.209,.69],[.229,.829],[.246,.898],[.209,.96],[.132,1.002],[.104,.993]],.78),_(_n.navy,ot?[[.158,.424],[.232,.43],[.258,.456],[.243,.541],[.222,.647],[.19,.672]]:[[.099,.409],[.202,.431],[.231,.501],[.222,.564],[.198,.574]],.78),_(_n.collar,[[.103,.954],[.133,.964],[.141,.999],[.108,1.025],[.098,1.013]],.94,.001),g(-1),g(1)];if(q){X.push(y(_n.navy,[[0,.602,.137],[0,.687,.155],[0,.739,.161]],[.14,.143,.074],.24));for(const _t of[-1,1])X.push(y(_n.navy,[[_t*.101,.69,.163],[_t*.124,.806,.166],[_t*.144,.93,.143],[_t*.142,.968,.1]],[.031,.039,.038,.013],.47))}else{X.push(h(_n.shirtSeam,[[0,.909,.193],[0,.83,.184],[.003,H?.797:.658,.17]],.0045,8));for(const[_t,dt]of H?[[.873,.19],[.82,.182]]:[[.871,.19],[.793,.18],[.714,.172]])X.push(d(_n.buttons,[.012,_t,dt],[.013,.013,.007]))}const nt=_t=>f([y(R,[[-_t*.054,.037,-.008],[_t*.011,.005,.003],[_t*.035,-.071,.01],[_t*.053,-.161,.02]],[.034,.085,.087,.079,.073,.077,.07],.96),v(Xu(_t),j)]),vt=f([_(j,[[.062,-.309],[.067,-.273],[.071,-.2],[.074,-.136],[.086,-.051]],.97,.009),...ot?[]:[_(_n.navy,[[.074,-.168],[.094,-.171],[.103,-.151],[.107,-.072],[.112,-.012],[.09,.022]],.95)],_(_n.sock,[[.063,-.369],[.072,-.345],[.072,-.293],[.079,-.281],[.078,-.258],[.069,-.254]],.99,.013),_(H?"#d5d7d1":_n.sole,[[0,-.463],[.102,-.464],[.116,-.45],[.116,-.43],[.108,-.42],[0,-.42]],1.02,.046,.4),_(L,[[0,-.431],[.101,-.431],[.105,-.41],[.102,-.382],[.077,-.354],[.066,-.336],[0,-.332]],1.02,.049,.39)]),ht=[m(Y),...x(Y),h(B==="fade"||B==="puffs"?"#925248":"#552b25",[[-.071,-.104,.271],[-.049,-.126,.283],[-.008,-.14,.286],[.033,-.137,.284],[.064,-.116,.276]],.0075,14)];for(const _t of[-1,1])ht.push(d(j,[_t*.278,-.059,.012],[.047,.077,.048],.92,_t*.2),h(G,[[_t*.173,.08,.241],[_t*.136,.093,.269],[_t*.097,.083,.274]],.0095,8));return{torso:f(X),arms:[nt(-1),nt(1)],leg:vt,head:f(ht),crownSeat:B==="fade"?.321:.324}}function I(Y,j,G,R=!0){const L=new He(G,a);return L.name=j,L.castShadow=R,Y.add(L),L}let C=t,P=b(Vs.find(Y=>Y.id===t));c.set(t,P);const N=I(n,"School uniform",P.torso),Z=[-1,1].map((Y,j)=>{const G=new Ne;return G.position.set(Y*.22,.922,.007),n.add(G),{pivot:G,mesh:I(G,"Sleeve and clay hand",P.arms[j])}}),D=[-1,1].map(Y=>{const j=new Ne;return j.position.set(Y*.125,.465,Y*.046),n.add(j),{pivot:j,mesh:I(j,"School shoe and leg",P.leg)}}),W=new Ne;W.position.set(.009,1.314,.019),n.add(W);const $=I(W,"Sculpted head and hair",P.head),V=I_(i);W.add(V.head),n.add(V.torso);const at=new yn(1,14,10),Q=[-1,1].map(Y=>{const j=new Ne;j.name="Blink pivot",j.position.set(Y*.122,.012+Y*.004,.265);const G=new He(at,o);G.scale.set(.04,.048,.025);const R=new He(at,l);return R.position.set(-.01,.016,.022),R.scale.setScalar(.008),j.add(G,R),W.add(j),j}),st=new Ne;st.name="Ten-jump crown",st.position.set(0,P.crownSeat,-.027);const mt=Array.from({length:18},(Y,j)=>{const G=j*Math.PI/9;return[Math.sin(G)*.184,.021+(j%3===0?.09:0),Math.cos(G)*.155]});mt.push(mt[0]);const xt=f([d(_n.gold,[0,0,0],[.195,.048,.167],.69),h(_n.gold,mt,.042,45),d(_n.goldLight,[0,.111,.154],[.041,.044,.042])]);I(st,"Moulded amber crown",xt,!1),st.visible=!1,W.add(st);let St=0,tt=-1/0;function ct(Y,j,G,R,L=0,B=-1){R===0&&(tt=-1/0),R>St&&R%10===0&&(tt=Y),St=R;const q=Ke.clamp(G,0,1),ot=Math.floor(q*13)/13,H=Math.sin(Y*3.7),X=j==="flight"?Math.sin(Math.PI*ot):0,nt=j==="flight"?Math.max(0,1-q/.14):0,vt=j==="land"?Math.exp(-q*5)*Math.cos(q*9):0;n.scale.set(1+vt*.15+nt*.08,1-vt*.19-nt*.11+.1*X+H*.013,1+vt*.11+nt*.07),n.rotation.set(.012*H,1.04-.1*X,-.11*X-.085*nt),W.rotation.set(-.08*X+.025*H,-.095+.08*X,.065*X-.055*vt),Z[0].pivot.rotation.set(-.13-X*.82+vt*.16,0,-.12-.6*X),Z[1].pivot.rotation.set(-.18-X*1.13+vt*.22,0,.095+.36*X),B>=.2&&(Z[1].pivot.rotation.x=-1.15+Math.sin(B*21)*.21,Z[1].pivot.rotation.z=1.04),D[0].pivot.rotation.set(-.78*X+.07*vt,-.04,-.1*X),D[1].pivot.rotation.set(-.12+.59*X-.1*vt,.12,.15*X),D[0].pivot.position.z=-.046+.09*X,D[1].pivot.position.z=.046-.085*X,D[1].pivot.position.y=.465+.09*X;const ht=(Y+.7)%3.8,_t=ht>3.63?1-.93*Math.sin((ht-3.63)/.17*Math.PI):1;for(const Ht of Q)Ht.scale.y=_t;const dt=Y-tt,Bt=L>=15;if(st.visible=Bt||dt<1.65,st.visible){const Ht=Bt?1:Math.min(1,dt*7),jt=L>=75?1.16:L>=50?1.1:L>=30?1.05:1;st.scale.setScalar(jt*Math.max(.03,Ht+.19*Math.sin(Math.PI*Ht))),st.rotation.z=Bt?H*.02:Math.sin(dt*9)*.15*Math.exp(-dt*2),st.position.y=P.crownSeat+(Bt?0:.12*Math.exp(-dt*2.5)*Math.sin(dt*8))}}return ct(0,"idle",0,0),{group:e,pose:ct,equip(Y){V.setItem(Y,C)},setCharacter(Y){if(Y===C)return;let j=c.get(Y);j||(j=b(Vs.find(G=>G.id===Y)),c.set(Y,j)),C=Y,P=j,N.geometry=j.torso,$.geometry=j.head,Z.forEach(({mesh:G},R)=>{G.geometry=j.arms[R]}),D.forEach(({mesh:G})=>{G.geometry=j.leg}),st.position.y=j.crownSeat},dispose(){e.removeFromParent(),V.dispose();for(const Y of c.values())for(const j of[Y.torso,Y.head,Y.leg,...Y.arms])j.dispose();r.dispose(),at.dispose(),xt.dispose(),a.dispose(),o.dispose(),l.dispose()}}}const ka=64,U_=["#bc7650","#d88450","#e3a465","#c65c47","#f3be72","#a96649"],F_=["#ffd381","#f6a04e","#f5bf51","#e98d70","#e5c49a"],cl=.38,Cc=Math.atan(Math.PI/cl)/Math.PI,O_=1.56/(Math.exp(-cl*Cc)*Math.sin(Math.PI*Cc));function Pc(i){const t=Ke.clamp(i,0,1);return O_*Math.exp(-cl*t)*Math.sin(Math.PI*t)}function B_(i){return i<0||i>=.46?1:1-.14*Math.min(1,i*48)*Math.exp(-i*10)*Math.cos(i*23)}function z_(i){var v;const t=new jr(1,1),e=t.attributes.position;for(let p=0;p<e.count;p++){const m=e.getX(p),_=e.getY(p),y=e.getZ(p),M=1+.12*Math.sin(m*3+_*2)*Math.cos(y*4);e.setXYZ(p,m*M,_*M*.68,y*M*.84)}const n=new Qe({roughness:.86}),s=new nn(t,n,ka);s.name="Pooled clay crumbs",s.instanceMatrix.setUsage(ji),s.frustumCulled=!1;const r=new Pe,a=U_.map(p=>new Kt(p)),o=F_.map(p=>new Kt(p)),l=["#f5ad2a","#ffd567","#fff0a5"].map(p=>new Kt(p)),c=Array.from({length:ka},(p,m)=>{const _=a[m%a.length];return s.setColorAt(m,_),{x:0,y:0,z:0,floor:0,dx:0,dy:0,dz:0,size:0,spin:0,age:0,life:0,color:_}});(v=s.instanceColor)==null||v.setUsage(ji),s.count=0,i.add(s);let u=0,d=48021;function h(){return d=Math.imul(d,1664525)+1013904223>>>0,d/4294967296}function f(p,m,_,y){const M=y==="reward"||y==="gold",w=y==="hop",A=y==="gold"?l:M?o:a;for(let x=0;x<_;x++){const b=c[u];u=(u+1)%ka,b.x=p+(h()-.5)*(M?1.02:.42),b.y=m+(M?.38:.05),b.z=.15+(h()-.5)*.65,b.floor=m,b.dx=(h()-.5)*(M?3.45:2.8)-(w?.6:0),b.dy=M?2.5+h()*1.7:.7+h()*(w?1.18:1.8),b.dz=(h()-.46)*1.55,b.size=(M?.052:.039)+h()*(M?.065:.068),b.spin=(h()-.5)*17,b.age=0,b.life=M?.67+h()*.6:.3+h()*.28,b.color=A[Math.floor(h()*A.length)]}}function g(p){let m=0;for(const _ of c){if(_.age>=_.life||(_.age+=p,_.age>=_.life))continue;_.dy-=7.2*p,_.x+=_.dx*p,_.y+=_.dy*p,_.z+=_.dz*p,_.y<_.floor&&(_.y=_.floor,_.dy=Math.max(0,-_.dy*.28),_.dx*=.82,_.dz*=.82);const y=Math.min(1,(_.life-_.age)*6);r.position.set(_.x,_.y+_.size*.68,_.z),r.rotation.set(_.age*_.spin,_.spin*.23,_.age*_.spin*.69),r.scale.setScalar(_.size*y),r.updateMatrix(),s.setMatrixAt(m,r.matrix),s.setColorAt(m,_.color),m++}s.count=m,m>0&&(s.instanceMatrix.needsUpdate=!0,s.instanceColor&&(s.instanceColor.needsUpdate=!0))}return{takeoff(p,m){f(p,m,5,"hop")},golden(p,m){f(p,m,16,"gold")},land(p,m,_){f(p,m,11,"land"),_&&f(p,m,18,"reward")},update:g,reset(){for(const p of c)p.life=0;u=0,d=48021,s.count=0},dispose(){s.removeFromParent(),s.dispose(),t.dispose(),n.dispose()}}}const Ga=[0,2,4,7,9],mi=Math.PI*2;function qi(i,t,e){const n=i.sampleRate,s=i.createBuffer(1,Math.ceil(n*t),n),r=s.getChannelData(0);for(let a=0;a<r.length;a++){const o=a/n,l=Math.min(1,o*450,(t-o)*140);r[a]=e(o)*l}return s}function k_(i){let t=891345,e=0;function n(){return t=Math.imul(t,1664525)+1013904223>>>0,e=e*.72+(t/2147483648-1)*.28,e}return{hop:qi(i,.155,s=>{const r=mi*(101*s+344*s*s);return(Math.sin(r)*.46+Math.sin(r*1.61)*.13+n()*.12)*Math.exp(-s*16)}),thud:qi(i,.165,s=>{const r=mi*(51*s+3.8*(1-Math.exp(-s*23)));return Math.sin(r)*.66*Math.exp(-s*27)+n()*.51*Math.exp(-s*55)}),bloop:qi(i,.24,s=>{const r=mi*(112*s+3.6*(1-Math.exp(-s*28)))+Math.sin(s*mi*15)*1.24*Math.exp(-s*11);return(Math.sin(r)*.67+Math.sin(r*2)*.16)*Math.exp(-s*16)+n()*.22*Math.exp(-s*56)}),marimba:qi(i,.5,s=>{const r=s*mi*261.6256;return .62*Math.sin(r)*Math.exp(-s*9)+.16*Math.sin(r*3.98)*Math.exp(-s*26)+.067*Math.sin(r*9.23)*Math.exp(-s*60)+n()*.12*Math.exp(-s*100)}),flow:qi(i,.31,s=>{const r=mi*329.628*s;return(1-Math.exp(-s*96))*(.23*Math.sin(r)*Math.exp(-s*11)+.09*Math.sin(r*2.01)*Math.exp(-s*17)+.04*Math.sin(r*3.96)*Math.exp(-s*34))}),ceramic:qi(i,.4,s=>{const r=mi*587.33*s;return .27*Math.sin(r)*Math.exp(-s*8)+.11*Math.sin(r*1.57)*Math.exp(-s*14)+.08*Math.sin(r*2.41)*Math.exp(-s*28)+.035*n()*Math.exp(-s*84)})}}function G_(){let i,t,e,n=!1,s=!1;function r(){if(!s){if(!i){const o=window,l=window.AudioContext??o.webkitAudioContext;if(!l)return;try{i=new l,t=i.createGain(),t.gain.value=n?0:.64;const c=i.createDynamicsCompressor();c.threshold.value=-13,c.ratio.value=5,t.connect(c).connect(i.destination),e=k_(i)}catch{return}}i.state==="suspended"&&i.resume().catch(()=>{})}}function a(o,l=1,c=0){if(!i||!t||!e||n||s)return;const u=i.createBufferSource();u.buffer=e[o],u.playbackRate.value=l,u.connect(t),u.onended=()=>u.disconnect(),u.start(i.currentTime+c)}return{unlock:r,setMuted(o){n=o,i&&t&&t.gain.setTargetAtTime(n?0:.64,i.currentTime,.015)},hop(){a("hop")},land(o){a("thud");const l=Math.max(0,Math.min(14,o-1)),c=Ga[l%Ga.length]+Math.floor(l/Ga.length)*12;a("marimba",2**((c+2)/12),.025),o>0&&o%10===0&&a("marimba",2**((c+9)/12),.103)},wrong(){a("bloop")},flow(o){a("flow",o===2?1.25:1,.045)},golden(){a("ceramic")},flag(){a("marimba",2**(4/12),.03)},complete(o){const l=[7,12,16];for(let c=0;c<Math.min(l.length,o);c++)a("marimba",2**(l[c]/12),.13+c*.115)},dispose(){s=!0,t==null||t.disconnect(),i&&i.state!=="closed"&&i.close().catch(()=>{}),t=void 0,e=void 0,i=void 0}}}const Lc=["#ec814c","#97ba72","#f79f63","#61d0c2","#b590ed"],Uo=1.2;function H_(i){const t=new Qr;for(let c=0;c<10;c++){const u=Math.PI/2+c*Math.PI/5,d=c%2?.49:1,h=Math.cos(u)*d,f=Math.sin(u)*d;c===0?t.moveTo(h,f):t.lineTo(h,f)}t.closePath();const e=new $s(t,{depth:.31,bevelEnabled:!0,bevelSegments:1,bevelSize:.09,bevelThickness:.09}),n=new Qe({roughness:.81,metalness:0}),s=new nn(e,n,22),r=new Kt,a=new Pe;let o=0,l=0;return s.frustumCulled=!1,s.visible=!1,i.add(s),{start(c,u,d){o=c,l=u;for(let h=0;h<s.count;h++)r.set(h%3?"#ffd36f":Lc[d]??Lc[0]),s.setColorAt(h,r);s.instanceColor.needsUpdate=!0},apply(c,u){if(s.visible=u>=0&&u<Uo,c.rotation.y=0,!s.visible)return;const d=Math.min(1,u/.69);c.position.y+=.61*Math.sin(d*Math.PI),c.rotation.y=2*Math.PI*(d*d*(3-2*d));for(let h=0;h<s.count;h++){const f=h*2.39996,g=1.8+h%7*.38;a.position.set(o+Math.cos(f)*u*(1.05+h%4*.25),l+1.18+g*u-2.25*u*u,.11+Math.sin(f)*u*1.1),a.rotation.set(u*3.2+h,u*4.7,h+u*2.1),a.scale.setScalar((.064+h%4*.023)*Math.min(1,(Uo-u)*5)),a.updateMatrix(),s.setMatrixAt(h,a.matrix)}s.instanceMatrix.needsUpdate=!0},dispose(){s.removeFromParent(),s.dispose(),e.dispose(),n.dispose()}}}function V_(){const i=new Ne;i.name="Personal Best Clay Ghost",i.visible=!1;const t=[];function e(f,g,v,p,m=0,_=m,y=v){const M=f.index?f.toNonIndexed():f.clone(),w=M.clone();f.dispose(),M.scale(...p).rotateZ(m).translate(...v),w.scale(...p).rotateZ(_).translate(...y);const A=new Kt(g),x=M.attributes.position.count,b=new Float32Array(x*3);for(let I=0;I<x;I++){const C=M.attributes.position.getX(I),P=M.attributes.position.getY(I),N=1+Math.sin(C*19+P*21)*.025;b[I*3]=A.r*N,b[I*3+1]=A.g*N,b[I*3+2]=A.b*N}M.setAttribute("color",new me(b,3)),M.morphAttributes.position=[w.attributes.position],M.morphAttributes.normal=[w.attributes.normal],w.dispose(),t.push(M)}const n=()=>new yn(1,12,8),s=()=>new Wr(.075,.19,3,8);e(n(),"#c7f3fc",[0,1.25,.01],[.277,.288,.245]),e(n(),"#80c3d4",[-.028,1.388,-.042],[.269,.166,.206],-.15),e(n(),"#c7f3fc",[.006,1.21,.246],[.047,.035,.036]),e(n(),"#b9e8f2",[0,.739,0],[.21,.259,.15]),e(n(),"#84c9d9",[0,.487,-.014],[.183,.097,.134]);for(const f of[-1,1])e(n(),"#528997",[f*.094,1.279,.234],[.024,.035,.019]),e(s(),"#b4e8f2",[f*.236,.715,.015],[1,1,.92],f*.26,f*.82,[f*.267,.77,.084]),e(Xu(f),"#b9e8f2",[f*.204,.678,.009],[.76,.76,.76],f*.26,f*.82,[f*.214,.741,.079]),e(new Wr(.06,.21,3,8),"#8cd3e5",[f*.103,.269,f*.044],[1,1,1],f*-.08,f*-.46,[f*.117,.325,f*.097]),e(n(),"#71b6cc",[f*.114,.074,.056],[.091,.063,.14],0,f*-.29,[f*.149,.17,f*.098+.056]);const r=ia(t);for(const f of t)f.dispose();const a=new Qe({vertexColors:!0,color:"#ccf6ff",emissive:"#64c5db",emissiveIntensity:.28,roughness:.82,metalness:.02,transparent:!0,opacity:.42,depthWrite:!1}),o=new He(r,a);o.castShadow=o.receiveShadow=!1,i.add(o);const l=document.createElement("canvas");l.width=144,l.height=80;const c=l.getContext("2d");c&&(c.beginPath(),c.moveTo(36,7),c.arcTo(136,7,136,71,31),c.arcTo(136,71,8,71,31),c.arcTo(8,71,8,7,31),c.arcTo(8,7,136,7,31),c.closePath(),c.fillStyle="#164756",c.fill(),c.lineWidth=4,c.strokeStyle="#a3e6ee",c.stroke(),c.font="bold 43px system-ui, sans-serif",c.textAlign="center",c.textBaseline="middle",c.fillStyle="#e8fcfa",c.fillText("PB",72,40));const u=new qs(l);u.colorSpace=Je;const d=new pu({map:u,depthWrite:!1,toneMapped:!1}),h=new bf(d);return h.position.set(0,1.83,.05),h.scale.set(.63,.35,1),i.add(h),{group:i,pose(f,g,v,p){const m=p?Math.sin(Math.PI*v):0;i.position.set(f,g,-.58),o.rotation.set(0,1.015-.1*m,-.18*m),o.scale.y=1+.08*m,o.morphTargetInfluences[0]=m,h.position.y=1.83+.13*m},dispose(){i.removeFromParent(),r.dispose(),a.dispose(),d.dispose(),u.dispose()}}}function W_(i){const t=new Map,e=new Map,n=new Kt("#ffc47d"),s=new Kt("#ffd36a"),r=document.createElement("canvas");r.width=r.height=128;const a=r.getContext("2d");if(a){a.fillStyle="#f5d9b9",a.fillRect(0,0,128,128);for(let p=0;p<96;p++)a.fillStyle=p%4===0?"#875b4b":"#b28466",a.globalAlpha=p%4===0?.55:.29,a.beginPath(),a.ellipse((p*47.93+5.1)%128,(p*73.29+13.8)%128,.44+p%5*.17,.48+p%7*.13,p,0,Math.PI*2),a.fill()}const o=new qs(r);o.colorSpace=Je,o.wrapS=o.wrapT=Us;const l=new Qe({color:"#ffc846",emissive:"#bd5906",emissiveIntensity:.22,roughness:.42,metalness:.25,vertexColors:!0,normalMap:(i==null?void 0:i.normalMap)??null,roughnessMap:(i==null?void 0:i.roughnessMap)??null,normalScale:new Et(.51,.51)});l.name="Golden Glaze Stone";function c(p){const m=p==="speckled",_=new Qe({color:m?"#f2d4b8":"#6cbb9a",map:m?o:null,roughness:m?.84:.61,metalness:m?.02:.06,vertexColors:!0,...i,normalScale:new Et(.64,.64)});_.name=m?"Speckled Stoneware Glaze":"Jade Celadon Glaze";const y=u(_);return d(y,_),y}function u(p){const m=p.clone();m.name="Kiln Flow",m.emissive.copy(n),m.emissiveIntensity=.065;const _=p.clone();return _.name="Master Kiln Flow",_.emissive.copy(s),_.emissiveIntensity=.12,[p,m,_]}function d(p,m){p[1].color.copy(m.color).lerp(n,.16),p[2].color.copy(m.color).lerp(s,.3)}const h=c("speckled"),f=c("jade");function g(p){if(t.has(p))return;const m=p.children[1];if(!(m instanceof He)||!(m.material instanceof Qe))return;const _=m.material;let y=e.get(_);y||(y=u(_),e.set(_,y)),t.set(p,{mesh:m,original:_,flow:y})}function v(p,m,_,y){const M=t.get(p);if(!M)return;if(_){M.mesh.material=l;return}const w=y==="speckled"?h:y==="jade"?f:M.flow;M.flow===w&&m&&w[m].color.copy(M.original.color).lerp(m===1?n:s,m===1?.16:.3),M.mesh.material=w[m]}return{bind:g,apply:v,shimmer(p){l.emissiveIntensity=.21+Math.sin(p*3.6)*.045},dispose(){for(const{mesh:p,original:m}of t.values())p.material=m;for(const p of e.values())p[1].dispose(),p[2].dispose();t.clear(),e.clear();for(const p of h)p.dispose();for(const p of f)p.dispose();l.dispose(),o.dispose()}}}const Ns=[2,3,4,5,6,7,8,9,10,11,12],X_=[6,7,8,9,12];function Dr(i){return`${i.left}x${i.right}`}function Fo(i,t){for(let e=i.length-1;e>0;e--){const n=Math.floor(t()*(e+1));[i[e],i[n]]=[i[n],i[e]]}return i}function q_(i,t=Math.random){const e=i==="mix"?Ns:i==="tricky"?X_:[i];if(e.some(a=>!Ns.includes(a)))throw new RangeError("Select a times table from 2 through 12.");const n=e.flatMap(a=>Ns.map(o=>({left:a,right:o,answer:a*o})));let s=[],r=-1;return{next(a){s.length===0&&(s=Fo([...n],t));const o=u=>!(a!=null&&a.has(Dr(u)));let l=s.findIndex(u=>o(u)&&u.answer!==r);l<0&&(l=s.findIndex(o));const c=l>=0?s.splice(l,1)[0]:n.find(u=>o(u)&&u.answer!==r)??n.find(o)??n.find(u=>u.answer!==r)??n[0];return r=c.answer,c}}}function Y_(i,t=Math.random){const{left:e,right:n,answer:s}=i,r=new Set;function a(c,u){Ns.includes(c)&&Ns.includes(u)&&c*u!==s&&r.add(c*u)}a(e-1,n),a(e+1,n),a(e,n-1),a(e,n+1),r.size<2&&(a(e-1,n-1),a(e+1,n+1));const o=Fo([...r],t),l=[s,o[0],o[1]];return Fo(l,t),l}function $_(i,t){const n=[2,10,5,4,9,11,12,3,6,7,8].find(r=>r===i||r===t)??i,s=n===i?t:i;switch(n){case 2:return`Double ${s}: ${s} + ${s}.`;case 10:return`Ten groups of ${s}: multiply ${s} by 10.`;case 5:return`Find 10 × ${s}, then halve it.`;case 4:return`Double ${s}, then double again.`;case 8:return`Double ${s} three times.`;case 9:return`Find 10 × ${s}, then subtract ${s}.`;case 11:return`Find 10 × ${s}, then add ${s}.`;case 12:return`Add 10 × ${s} and 2 × ${s}.`;case 3:return`Double ${s}, then add ${s}.`;case 6:return`Add 5 × ${s} and 1 × ${s}.`;case 7:return`Add 5 × ${s} and 2 × ${s}.`;default:return`Think of ${i} groups of ${t}.`}}const wr=i=>`${Math.min(i.left,i.right)}x${Math.max(i.left,i.right)}`;function Z_(i,t,e){const n=i[t];if(!n||e.has(wr(n)))return!1;e.add(wr(n));const s=t+4,r=i.filter(a=>!a.review&&wr(a)!==wr(n));for(;i.length<s;){const a=i.at(-1),o=r.find(l=>l.answer!==(a==null?void 0:a.answer))??r[0]??n;i.push({...o,review:!0})}return i.splice(s,0,{left:n.right,right:n.left,answer:n.answer,review:!0}),!0}function Nc(i,t=Math.random){const e=q_(i,t),n=new Map,s=new Map;let r=0,a,o;return{next(){let l;for(const d of s.values())d.dueAfter<=r&&(!l||d.dueAfter<l.dueAfter)&&(l=d);if(l)return a=Dr(l.fact),o=a,l.fact;o=void 0;const c=new Set(s.keys());a&&c.add(a);const u=e.next(c);return a=Dr(u),u},record(l,c){const u=Dr(l);if(c){if(r++,o===u){s.delete(u);const h=n.get(u);h&&(h.recovered=!0),o=void 0}return}const d=n.get(u)??{fact:l,misses:0,recovered:!1};d.misses++,d.recovered=!1,n.set(u,d),o=void 0,s.delete(u),s.set(u,{fact:l,dueAfter:r+4})},review(){return Array.from(n.values(),l=>({...l})).sort((l,c)=>c.misses-l.misses)}}}const Ha=60,J_=1e-9;function Ic(i){let t=0,e=0,n=0,s=0,r=0,a=!1;return{advance(o){a||!Number.isFinite(o)||o<=0||(t+=o,i&&t>=Ha-J_&&(t=Ha,a=!0))},record(o){a||(o?(e++,s++,r=Math.max(s,r)):(n++,s=0))},snapshot(){const o=e+n;return{elapsed:t,remaining:i?Ha-t:1/0,correct:e,incorrect:n,accuracy:o===0?0:e/o*100,streak:s,bestStreak:r,factsPerMinute:t===0?0:e/t*60,finished:a}}}}const Yr=12,Ur=[2,3,4,5,6,7,8,9,10,11,12],K_=[{name:"Sunlit Terracotta Canyon",badge:"☀",description:"Anchor Tables"},{name:"Mossy Forest Creek",badge:"♣",description:"Doubling Chain"},{name:"Golden Sunset Mesa",badge:"◆",description:"Pattern Tables"},{name:"Twilight Glaze Lagoon",badge:"☾",description:"Core & Tricky Tables"},{name:"Starlight Summit Kiln",badge:"✦",description:"12×12 Fluency Mastery"}],Q_=[["×10","×10",[10],"Ten groups of a number make ten times that number."],["×5","×5",[5],"Multiply by ten, then halve."],["×2","×2",[2],"Double the other factor."],["×10 & ×5 Mix","×10 and ×5",[10,5],"A five-times fact is half the ten-times fact."],["Anchor Canyon Crossing","×2, ×5 and ×10",[2,5,10],"Choose your quickest anchor fact."],["×4","×4",[4],"Double twice to multiply by four."],["×8","×8",[8],"Double the four-times fact."],["×2 & ×4 Doubling","×2 and ×4",[2,4],"A four-times fact is twice the two-times fact."],["×4 & ×8 Doubling","×4 and ×8",[4,8],"Double the four-times fact to get the eight-times fact."],["Doubling Creek Crossing","×2, ×4 and ×8",[2,4,8],"Start by doubling. Repeat as needed for fours and eights."],["×9 (10× − 1×)","×9",[9],"Find ten groups, then subtract one group."],["×11","×11",[11],"Add one group to the ten-times fact."],["Square Numbers","2×2 to 12×12",Ur,"A square number has two equal factors.",!0],["×9 & ×11 Mix","×9 and ×11",[9,11],"Use ten groups. Take away one for nine or add one for eleven."],["Pattern Mesa Crossing","×9, ×10 and ×11",[9,10,11],"Look for a fact close to ten groups."],["×3","×3",[3],"Double, then add one group."],["×6","×6",[6],"Double the three-times fact or add one group to the five-times fact."],["×7","×7",[7],"Put five groups and two groups together."],["×12","×12",[12],"Add the ten-times and two-times facts."],["Tricky Lagoon Crossing","×3, ×6, ×7 and ×12",[3,6,7,12],"Build a tricky fact from an anchor fact you remember."],["6s, 7s & 8s Power Mix","×6, ×7 and ×8",[6,7,8],"Recall first. Split or double if you need a bridge."],["7s, 8s & 9s Gauntlet","×7, ×8 and ×9",[7,8,9],"Switch between splitting, doubling and subtracting from ten groups."],["8s, 9s & 12s Gauntlet","×8, ×9 and ×12",[8,9,12],"Recall a related fact if the product does not come to mind."],["12×12 Speed Run","All tables ×2–×12",Ur,"Aim for accurate recall across all the tables."],["Grand Clay Summit","All tables ×2–×12",Ur,"Choose the quickest reliable way to each product."]],Nn=Q_.map(([i,t,e,n,s],r)=>{const a=Math.floor(r/5);return{id:r+1,title:i,focus:t,chapter:a,crossing:(r+1)%5===0,goal:(24-a)/10,tables:e,strategy:n,squares:s}});function Ws(i,t,e){return i>=1&&i<=Nn.length&&(e||i===1||(t[i-1]??0)>=2)}function $r(i,t=Math.random){var r;const e=[...i.tables];for(let a=e.length-1;a>0;a--){const o=Math.floor(t()*(a+1));[e[o],e[a]]=[e[a],e[o]]}const n=new Set,s=[];for(let a=0;a<Yr;a++){const o=e[a%e.length],l=(r=s.at(-1))==null?void 0:r.answer,c=(i.squares?[o]:Ur).filter(g=>o*g!==l),u=c.filter(g=>!n.has(`${Math.min(o,g)}x${Math.max(o,g)}`)),d=u.length>0?u:c.length>0?c:[o],h=d[Math.floor(t()*d.length)];n.add(`${Math.min(o,h)}x${Math.max(o,h)}`);const f=a%2===1;s.push({left:f?h:o,right:f?o:h,answer:o*h})}return s}const Dc=(i,t,e=!1)=>i==="type"&&t&&!e;function j_(i,t,e,n,s,r={}){const a=r.total??Yr,o=r.firstTryCorrect??Math.max(0,i-t),l=i?Math.min(100,100*o/a):0,c=i>=a,u=l>=80,d=Number.isFinite(e)&&e>0&&e<=n*1e3,h=c?r.assisted||!u?1:(s?l===100:l>=90&&d)?3:2:0;let f;return c?r.assisted?f="1★ Complete — Score 2★ (80%+ accuracy) to unlock the next stage! Switch to Type to Leap for 2★–3★ mastery!":h===1?f="1★ Complete — Score 2★ (80%+ accuracy) to unlock the next stage!":h===3?f=s?"Spotless accuracy unlocked Star 3 in Calm Mode!":"You met the speed and accuracy goals for Star 3!":s?f="Finish with spotless accuracy for Star 3 in Calm Mode.":l<90?f="Aim for 90%+ first-try accuracy for Star 3.":!Number.isFinite(e)||e<=0?f=`Aim for ${n.toFixed(1)}s per jump for Star 3.`:f=`${(Math.ceil((e-n*1e3)/100)/10).toFixed(1)}s faster per jump for Star 3!`:f=`${a-i} more jumps to finish the stage.`,{stars:h,accuracy:l,averageMs:e,coaching:f}}const tv=8;function Zu(i){var r;const t=[...new Set(i.filter(a=>!a.assisted).map(a=>a.day))].slice(-2),e=(r=i.at(-1))==null?void 0:r.day,n=new Set([...t,e]),s=new Set;for(const a of n){const o=i.filter(c=>c.day===a);for(const c of o.filter(u=>!u.assisted).slice(-6))s.add(c);const l=o.at(-1);l!=null&&l.assisted&&s.add(l)}return i.filter(a=>s.has(a))}function ev(i=new Date){return[i.getFullYear(),String(i.getMonth()+1).padStart(2,"0"),String(i.getDate()).padStart(2,"0")].join("-")}function Ju(i){return Array.isArray(i)?Zu(i.flatMap(t=>{if(!t||typeof t!="object")return[];const{day:e,correct:n,assisted:s,calm:r,ms:a}=t;return typeof e!="string"||!/^\d{4}-\d{2}-\d{2}$/.test(e)||typeof n!="boolean"||typeof s!="boolean"||typeof r!="boolean"||typeof a!="number"||!Number.isSafeInteger(a)||a<0?[]:[{day:e,correct:n,assisted:s,calm:r,ms:a}]})):[]}function nv(i,t,e,n,s={}){const r=Math.min(t.left,t.right),a=Math.max(t.left,t.right);if(!Number.isInteger(r)||!Number.isInteger(a)||r<2||a>12||!Number.isFinite(n)||n<0)return;const o=`${r}x${a}`,l=i[o]??(i[o]={attempts:0,correct:0,totalMs:0});l.attempts++,l.correct+=Number(e),l.totalMs+=Math.round(n),l.evidence=Zu([...l.evidence??[],{day:s.day??ev(),correct:e,assisted:s.assisted??!1,calm:s.calm??!1,ms:Math.round(n)}])}function iv(i){if(!i.length)return null;i.sort((e,n)=>e-n);const t=Math.floor(i.length/2);return i.length%2?i[t]:(i[t-1]+i[t])/2}function Uc(i,t,e){const n=i.map(d=>(d.evidence??[]).filter(h=>!e||h.day===e)),s=n.flatMap(d=>d.filter(h=>!h.assisted)),r=s.filter(d=>d.correct),a=n.filter(d=>d.some(h=>!h.assisted)).length,o=s.length?100*r.length/s.length:null,l=iv(r.filter(d=>!d.calm).map(d=>d.ms)),c=n.some(d=>{const h=d.at(-1);return h&&(!h.correct||h.assisted)});let u="Unsampled";return a>=t&&o!==null&&(o<85||c?u="Developing":o>=90&&l!==null&&l<=2200?u="Automatic":u="Accurate"),{coverage:a,attempts:s.length,accuracy:o,medianMs:l,averageMs:l,status:u}}function Oo(i,t){const e=Uc(i,t),s=[...new Set(i.flatMap(r=>(r.evidence??[]).filter(a=>a.correct&&!a.assisted).map(a=>a.day)))].filter(r=>Uc(i,t,r).status==="Automatic");return{...e,durableCrossDay:e.status==="Automatic"&&s.length>=2}}function Ku(i){return Object.entries(i).filter(([,t])=>t.attempts>0).map(([t,e])=>{const[n,s]=t.split("x").map(Number),r=Oo([e],1),a=Math.max(0,(r.medianMs??2200)-2200)/1e3+(100-(r.accuracy??0))/20+(r.status==="Developing"?3:0);return{fact:{left:n,right:s,answer:n*s},history:e,...r,need:a}}).sort((t,e)=>e.need-t.need||(e.medianMs??0)-(t.medianMs??0)||t.fact.left-e.fact.left||t.fact.right-e.fact.right)}function ul(i){const t=Ku(i),e=Array.from({length:11},(r,a)=>{const o=a+2,l=t.filter(({fact:c})=>c.left===o||c.right===o).map(c=>c.history);return{table:o,...Oo(l,tv)}}),n=t.filter(({status:r})=>r!=="Automatic").slice(0,5).map(({fact:r,medianMs:a,averageMs:o,accuracy:l,status:c,durableCrossDay:u})=>({fact:r,medianMs:a,averageMs:o,accuracy:l,status:c,durableCrossDay:u})),s=Array.from({length:11},(r,a)=>a+2).flatMap(r=>Array.from({length:13-r},(a,o)=>{const l=r+o,c=i[`${r}x${l}`];return{fact:{left:r,right:l,answer:r*l},...Oo(c?[c]:[],1)}}));return{tables:e,facts:n,allFacts:s}}function Qu(i,t=Math.random){const e=Ku(i);if(!e.length)return $r(Nn[0],t);const n=e.filter(({status:l})=>l!=="Automatic"),s=(n.length?n:e).slice(0,5),r=[],a=new Map;function o(l){const c=a.get(l)??0;a.set(l,c+1);const u=c%2===1;r.push(u?{left:l.right,right:l.left,answer:l.answer}:l)}for(const{fact:l}of s)o(l);for(;r.length<12;){const l=r.at(-1),c=s.filter(({fact:f})=>f.answer!==(l==null?void 0:l.answer)),u=c.length?c:s;let d=t()*u.reduce((f,g)=>f+1+g.need,0);const h=u.find(f=>(d-=1+f.need)<0)??u.at(-1);o(h.fact)}return r}function Va(i){return typeof i=="object"&&i!==null&&!Array.isArray(i)}function sv(i){const t={};if(!Va(i))return t;for(const{id:e}of Nn){const n=i[e];if(!Va(n))continue;const{stars:s,duration:r,jumps:a}=n;if(typeof s!="number"||!Number.isInteger(s)||s<1||s>3||typeof r!="number"||!Number.isSafeInteger(r)||r<=0||!Array.isArray(a)||a.length!==Yr)continue;let o=0;const l=[];for(const c of a){if(!Va(c))break;const{launch:u,land:d,lane:h}=c;if(typeof u!="number"||!Number.isSafeInteger(u)||u<o||typeof d!="number"||!Number.isSafeInteger(d)||d<=u||d>r||typeof h!="number"||!Number.isInteger(h)||h<0||h>2)break;l.push({launch:u,land:d,lane:h}),o=d}l.length===Yr&&o===r&&(t[e]={stars:s,duration:r,jumps:l})}return t}function rv(i,t,e){const n=i[t];return n&&(e.stars<n.stars||e.stars===n.stars&&e.duration>=n.duration)?!1:(i[t]=e,!0)}function av(i){const t={stone:0,progress:0,finished:!1};return function(n,s){const r=i[n];if(t.stone=0,t.progress=0,t.finished=!r||s>=r.duration,!r)return t;for(const a of r.jumps){if(s<a.land)return t.progress=Math.max(0,(s-a.launch)/(a.land-a.launch)),t;t.stone++}return t}}const Si=[{id:"satchel",name:"Explorer Satchel",kind:"wearable",goal:"Earn 5 Journey stars"},{id:"scarf",name:"Striped Clay Scarf",kind:"wearable",goal:"Earn 12 Journey stars"},{id:"glasses",name:"Round Scholar Glasses",kind:"wearable",goal:"Turn any 3 tables Automatic in Brain Map"},{id:"headphones",name:"Studio Clay Headphones",kind:"wearable",goal:"Earn 25 Journey stars"},{id:"capelet",name:"7-Table Explorer Capelet",kind:"wearable",goal:"Turn ×7 Automatic in Brain Map"},{id:"goggles",name:"8-Table Star Goggles",kind:"wearable",goal:"Turn ×8 Automatic in Brain Map"},{id:"speckled",name:"Speckled Stoneware Glaze",kind:"glaze",goal:"Earn 35 Journey stars"},{id:"jade",name:"Jade Celadon Glaze",kind:"glaze",goal:"Turn ×12 Automatic in Brain Map"}];function ju(i){const t=i&&typeof i=="object"?i:{},e=Array.isArray(t.unlocked)?t.unlocked:[],n=Si.filter(r=>e.includes(r.id)).map(r=>r.id);function s(r){var a;return((a=Si.find(o=>o.kind===r&&o.id===t[r]&&n.includes(o.id)))==null?void 0:a.id)??null}return{unlocked:n,wearable:s("wearable"),glaze:s("glaze")}}function ov(i,t,e){const n=ul(e).tables.filter(a=>a.status==="Automatic").map(a=>a.table),s={satchel:t>=5,scarf:t>=12,glasses:n.length>=3,headphones:t>=25,capelet:n.includes(7),goggles:n.includes(8),speckled:t>=35,jade:n.includes(12)},r=Si.filter(a=>s[a.id]&&!i.unlocked.includes(a.id)).map(a=>a.id);return i.unlocked.push(...r),r}function lv(i,t){const e=Si.find(n=>n.id===t);return!e||!i.unlocked.includes(t)?!1:(i[e.kind]=i[e.kind]===t?null:t,!0)}const Fc="clay-leap-journey-v1",Oc=6,li=["#bf684b","#287b74","#a17aab","#cf9b38","#3b73a6","#72843e"],Ki=i=>typeof i=="object"&&i!==null&&!Array.isArray(i);function th(i){return i.replace(/[\u0000-\u001f\u007f-\u009f\u202a-\u202e\u2066-\u2069]/g,"").trim().replace(/\s+/gu," ").slice(0,18).trim()}function Bo(i,t){var n,s;const e=th(i);if(!e)throw new Error("Enter a short learner name.");return{id:((s=(n=globalThis.crypto)==null?void 0:n.randomUUID)==null?void 0:s.call(n))??`${Date.now()}-${Math.random().toString(36).slice(2)}`,name:e,color:li.includes(t)?t:li[0],calm:!1,character:qu,stars:{},diagnostics:{},workshop:ju(void 0),ghosts:{},ghostOn:!0}}function eh(i,t=!1){if(!Ki(i)||typeof i.name!="string"||!th(i.name))return null;const e=Bo(i.name,typeof i.color=="string"?i.color:li[0]);if(!t&&typeof i.id=="string"&&/^[a-zA-Z0-9-]{1,72}$/.test(i.id)&&(e.id=i.id),e.calm=i.calm===!0,Yu(i.character)&&(e.character=i.character),e.workshop=ju(i.workshop),e.ghosts=sv(i.ghosts),e.ghostOn=i.ghostOn!==!1,Ki(i.stars))for(let n=1;n<=25;n++){const s=i.stars[n];typeof s=="number"&&Number.isInteger(s)&&s>=1&&s<=3&&(e.stars[n]=s)}if(Ki(i.diagnostics))for(let n=2;n<=12;n++)for(let s=n;s<=12;s++){const r=`${n}x${s}`,a=i.diagnostics[r];if(!Ki(a))continue;const{attempts:o,correct:l,totalMs:c}=a;typeof o=="number"&&Number.isSafeInteger(o)&&o>0&&typeof l=="number"&&Number.isSafeInteger(l)&&l>=0&&l<=o&&typeof c=="number"&&Number.isSafeInteger(c)&&c>=0&&(e.diagnostics[r]={attempts:o,correct:l,totalMs:c,evidence:Ju(a.evidence)})}return e}function nh(i){let t=2166136261;for(const e of i)t=Math.imul(t^e,16777619);return(t>>>0).toString(36).padStart(7,"0")}function cv(i){const t=Array.from({length:25},(o,l)=>i.stars[l+1]??0).join("").replace(/0+$/,""),e=Object.entries(i.diagnostics).map(([o,l])=>{const[c,u]=o.split("x").map(Number);return[c*13+u,l.attempts,l.correct,l.totalMs,(l.evidence??[]).map(d=>[d.day,Number(d.correct)+2*Number(d.assisted)+4*Number(d.calm),d.ms])]}),n=[1,i.name,li.indexOf(i.color),i.calm?1:0,t,e,i.character];(i.workshop.unlocked.length||Object.keys(i.ghosts).length||!i.ghostOn)&&n.push({workshop:i.workshop,ghosts:i.ghosts,ghostOn:i.ghostOn});const s=new TextEncoder().encode(JSON.stringify(n));let r="";for(const o of s)r+=String.fromCharCode(o);const a=btoa(r).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,"");return`CLAY-${nh(s)}.${a}`}function uv(i){if(i.length>48e3)throw new Error("This Save Code is too long.");const t=/^CLAY-([0-9a-z]{7})\.([A-Za-z0-9_-]+)$/.exec(i.trim());if(!t)throw new Error("Paste a complete CLAY Save Code.");try{const e=Uint8Array.from(atob(t[2].replace(/-/g,"+").replace(/_/g,"/")),g=>g.charCodeAt(0));if(nh(e)!==t[1])throw new Error("checksum");const n=JSON.parse(new TextDecoder("utf-8",{fatal:!0}).decode(e));if(!Array.isArray(n)||n[0]!==1)throw new Error("version");const[,s,r,a,o,l,c,u]=n;if(!Number.isInteger(r)||!li[r]||typeof o!="string"||!/^[0-3]{0,25}$/.test(o)||!Array.isArray(l)||l.length>66)throw new Error("format");const d=Object.fromEntries(Array.from(o,(g,v)=>[v+1,Number(g)])),h={};for(const g of l){if(!Array.isArray(g)||g.length!==4&&g.length!==5||!Number.isInteger(g[0]))throw new Error("fact");const[v,p,m,_,y]=g,M=Ju(Array.isArray(y)?y.map(w=>!Array.isArray(w)||w.length!==3||!Number.isInteger(w[1])||w[1]<0||w[1]>7?null:{day:w[0],correct:!!(w[1]&1),assisted:!!(w[1]&2),calm:!!(w[1]&4),ms:w[2]}):[]);h[`${Math.floor(v/13)}x${v%13}`]={attempts:p,correct:m,totalMs:_,evidence:M}}const f=eh({...Ki(u)?u:{},name:s,color:li[r],calm:a===1,character:c,stars:d,diagnostics:h},!0);if(f)return f}catch{}throw new Error("This Save Code could not be verified. Copy it again and retry.")}function hv(i){if(!i)try{i=globalThis.localStorage}catch{}let t=[],e="",n=!1;try{const o=JSON.parse((i==null?void 0:i.getItem(Fc))??"null");if(Ki(o)&&Array.isArray(o.profiles)){const l=new Set;t=o.profiles.slice(0,Oc).flatMap(c=>{const u=eh(c);return!u||l.has(u.id)?[]:(l.add(u.id),[u])}),e=typeof o.activeId=="string"?o.activeId:"",n=o.teacher===!0}}catch{}t.length||t.push(Bo("Player 1",li[0])),t.some(o=>o.id===e)||(e=t[0].id);function s(){try{i==null||i.setItem(Fc,JSON.stringify({profiles:t,activeId:e,teacher:n}))}catch{}}function r(){return t.find(o=>o.id===e)}function a(o){if(t.length>=Oc)throw new Error("All six learner slots are in use.");return t.push(o),e=o.id,s(),o}return{list:()=>[...t],active:r,save:s,select(o){if(!t.some(l=>l.id===o))throw new Error("That learner is unavailable.");e=o,s()},add(o,l){return a(Bo(o,l))},exportCode(){return cv(r())},importCode(o){return a(uv(o))},teacherUnlocked:()=>n,setTeacherUnlocked(o){n=o,s()}}}function fv(){let i=0;return{tier(){return i>=6?2:i>=3?1:0},upcomingGolden(){return i>0&&(i+1)%5===0},accept(t,e,n){return i=t&&(n||e<=2e3)?i+1:0,i>0&&i%5===0},reset(){i=0}}}const dv=["Rhythm Warm-Up","Brain Map Rescue","Journey Push"],Bc=1.5;function pv(i){return Nn.find(t=>(i[t.id]??0)<2&&Ws(t.id,i,!1))??Nn.find(t=>(i[t.id]??0)<3&&Ws(t.id,i,!1))??Nn[Nn.length-1]}function mv(i,t,e,n=Math.random){const s=$r(Nn[t.chapter*5],n);if(i===2)return $r(t,n);if(i===1)return(ul(e).facts.length?Qu(e,n):s).slice(0,10);const r=Object.entries(e).filter(([,l])=>(l.evidence??[]).filter(c=>!c.assisted).length>=2&&(l.evidence??[]).filter(c=>!c.assisted&&c.correct).length/(l.evidence??[]).filter(c=>!c.assisted).length>=.9).sort(([,l],[,c])=>c.attempts-l.attempts||l.totalMs/l.attempts-c.totalMs/c.attempts).map(([l],c)=>{const[u,d]=l.split("x").map(Number);return{left:c%2?d:u,right:c%2?u:d,answer:u*d}}),a=new Set;return[...r,...s].filter(l=>a.has(l.answer)?!1:(a.add(l.answer),!0)).slice(0,8)}function gv(i,t,e){const n=`${Math.min(t.left,t.right)}x${Math.max(t.left,t.right)}`,s=i.get(n);s?(s.totalMs+=e,s.count++):i.set(n,{totalMs:e,count:1})}function _v(i,t){let e=0,n=0;for(const[s,r]of i){const a=t.get(s);a&&(e+=r.totalMs/r.count-a.totalMs/a.count,n++)}return n>0?Math.round(e/n):null}function vv(i){const t=new U;let e=-3.3,n=0;return{update(s,r,a,o,l=!1,c=s,u=0,d=!1){const h=i.aspect<.85,f=Math.max(h?1.65:2.3,(c-s)*.46),g=d?h?0:-2.35:o?h?-1.8:-3.35:s+f,v=d?h?-1.45:.75:o?h?-5.1:.15:r*.63+.59+u*.32,p=l?1:1-Math.exp(-Math.min(a,.055)*(o?4.8:10));e+=(g-e)*p,n+=(v-n)*p;const m=d?h?8.6:7.4:h?Math.max(16.8,10.3/i.aspect):Math.max(o?13.2:14.5,17/i.aspect),_=h?58:36;return i.fov!==_&&(i.fov=_,i.updateProjectionMatrix()),i.position.set(e+(d?4.3:.53),n+m*(d?.13:.215),m),i.lookAt(e,n,0),i.updateMatrixWorld(),e},project(s,r,a,o,l,c){t.set(s,r,a).project(i),c.x=(t.x+1)*o/2,c.y=(1-t.y)*l/2}}}const Ar=1/120,ih=.1;function xv(i){let t=0;return{step(e){for(t+=Math.min(Math.max(0,e),ih);t+1e-9>=Ar;)i(Ar),t-=Ar;return Math.max(0,t/Ar)},reset(){t=0}}}function Mv(i,t){const e=xv(i);let n=performance.now(),s=0,r=requestAnimationFrame(a);function a(o){const l=Math.max(0,(o-n)/1e3);n=o,s+=Math.min(l,ih),t(e.step(l),l,s),r=requestAnimationFrame(a)}return{reset(){e.reset(),n=performance.now()},dispose(){cancelAnimationFrame(r)}}}function Sv(){let i="";return{get value(){return i},clear(){i=""},erase(){i=i.slice(0,-1)},push(t,e){i+=t;const n=String(e);return i===n?"correct":n.startsWith(i)?"pending":"wrong"}}}function yv(i){function t(e){if(!(e.repeat||e.altKey||e.ctrlKey||e.metaKey)){if(e.key==="Escape"){i.pause();return}i.active()&&(i.mode()==="stones"&&/^[1-3]$/.test(e.key)?(e.preventDefault(),i.stone(Number(e.key)-1)):i.mode()==="type"&&/^\d$/.test(e.key)?(e.preventDefault(),i.digit(e.key)):i.mode()==="type"&&e.key==="Backspace"&&(e.preventDefault(),i.erase()))}}return window.addEventListener("keydown",t),()=>window.removeEventListener("keydown",t)}const Wa=[{name:"Automatic",style:"automatic",mark:"◆"},{name:"Accurate",style:"getting-faster",mark:"▲"},{name:"Developing",style:"needs-practice",mark:"●"},{name:"Unsampled",style:"not-played",mark:"○"}];function bv(i,t){i.innerHTML=`<header class="journey-heading">
    <div><h2 id="modal-title">My Brain Map</h2><p>Independent first tries count. Practise at least 8 of 11 facts to reveal a table’s readiness.</p></div>
    <button class="journey-close" type="button" data-action="title" aria-label="Close My Brain Map">×</button>
  </header>
  <div class="brain-tables" aria-label="Table readiness"></div>
  <div class="brain-legend" aria-label="Readiness key">${Wa.map(s=>`<span class="${s.style}">${s.mark} ${s.name}</span>`).join("")}</div>
  <section class="brain-facts"><h3>Facts to Practise</h3><ul></ul></section>
  <button class="primary" type="button" data-action="weak-spots">Practice Weak Spots <span aria-hidden="true">→</span></button>`;const e=i.querySelector(".brain-tables");for(const s of t.tables){const r=document.createElement("div"),a=Wa.find(o=>o.name===s.status)??Wa[3];r.className=`brain-table ${a.style}`,r.title=`×${s.table}: ${a.name} · ${s.coverage}/11 independent facts${s.accuracy===null?"":` · ${Math.round(s.accuracy)}% first try`}${s.medianMs===null?"":` · ${(s.medianMs/1e3).toFixed(1)}s median`}${s.durableCrossDay?" · 2-Day Durable":""}`,r.setAttribute("aria-label",r.title),r.innerHTML=`<strong>×${s.table}</strong><span aria-hidden="true">${a.mark}</span><small style="font-size:.6rem;line-height:1.15">${s.coverage}/11</small>${s.durableCrossDay?'<small style="font-size:.56rem;line-height:1.1">2-Day Durable</small>':""}`,e.append(r)}const n=i.querySelector("ul");for(const s of t.facts.slice(0,5)){const r=document.createElement("li"),a=document.createElement("strong");a.textContent=`${s.fact.left} × ${s.fact.right}`;const o=document.createElement("span");o.textContent=`${s.status}${s.medianMs===null?"":` · ${(s.medianMs/1e3).toFixed(1)}s`}`,r.append(a,o),n.append(r)}if(!n.children.length){const s=document.createElement("li");s.textContent="Keep leaping to sample more facts across your tables.",n.append(s)}}const Ev=["canyon","forest","mesa","lagoon","summit"];function wv(i,t,e,n,s){i.innerHTML=`
    <header class="journey-heading">
      <div><h2 id="modal-title">Journey Map</h2><p>Five chapters · 25 stages</p></div>
      <strong class="journey-total"></strong>
      <button class="journey-close" type="button" data-action="title" aria-label="Close journey map">×</button>
    </header>
    <div class="journey-chapters"></div>
    <footer class="journey-actions">
      <button class="clay-secondary teacher-toggle" type="button" data-action="teacher" aria-pressed="${s}">Teacher: Unlock All <span>${s?"On":"Off"}</span></button>
      <button class="clay-secondary" type="button" data-action="quick">Quick Practice <small>60s Sprint / Endless</small></button>
    </footer>`,i.querySelector(".journey-total").textContent=`${t.reduce((a,o)=>a+(n[o.id]??0),0)} / 75 ★`;const r=i.querySelector(".journey-chapters");e.forEach((a,o)=>{const l=document.createElement("section");l.className=`journey-band ${Ev[o]}`;const c=document.createElement("div");c.className="chapter-heading";const u=document.createElement("span");u.className="chapter-badge",u.textContent=a.badge,u.setAttribute("aria-hidden","true");const d=document.createElement("div"),h=document.createElement("h3");h.textContent=a.name;const f=document.createElement("p");f.textContent=a.description,d.append(h,f),c.append(u,d);const g=document.createElement("ol");g.className="stage-nodes";for(const v of t.filter(p=>p.chapter===o)){const p=document.createElement("li"),m=document.createElement("button"),_=n[v.id]??0,y=Ws(v.id,n,s);m.type="button",m.dataset.stage=String(v.id),m.className=`stage-node${v.crossing?" stage-crossing":""}`,m.disabled=!y,m.setAttribute("aria-label",`Stage ${v.id} · ${v.title} · ${_} of 3 stars${y?"":" · Locked"}`),m.title=`${v.title} · ${v.focus}${v.crossing?" · Chapter Crossing":""}`;const M=document.createElement("span");M.className="stage-position",M.textContent=v.crossing?`${v.id} ⚑`:String(v.id);const w=document.createElement("span");w.className="stage-title",w.textContent=v.title;const A=document.createElement("span");A.className="stage-focus",A.textContent=v.focus,A.hidden=v.title===v.focus;const x=document.createElement("span");x.className="stage-rating",x.innerHTML=`<b>${"★".repeat(_)}</b>${"☆".repeat(3-_)}`,x.setAttribute("aria-hidden","true"),m.append(M,w,A,x),p.append(m),g.append(p)}l.append(c,g),r.append(l)})}const Av={satchel:"#a95a3e",scarf:"#bc7b31",glasses:"#76513e",headphones:"#765778",capelet:"#a35349",goggles:"#b98435",speckled:"#bf9b75",jade:"#61896b"};function Tv(i,t){i.innerHTML=`<header class="journey-heading">
    <div><h2 id="modal-title">Clay Workshop</h2><p>Choose one accessory and one stone glaze.</p></div>
    <button class="journey-close" type="button" data-action="close-workshop" aria-label="Close Clay Workshop">×</button>
  </header>
  <div class="workshop-items"></div>`;const e=i.querySelector(".workshop-items");for(const n of Si){const s=t.unlocked.includes(n.id),r=n.id===(n.kind==="wearable"?t.wearable:t.glaze),a=document.createElement("div");a.className="workshop-item",a.dataset.kind=n.kind;const o=document.createElement("button");o.type="button",o.className="clay-secondary",o.dataset.item=n.id,o.disabled=!s,o.setAttribute("aria-label",n.name),o.setAttribute("aria-pressed",String(r));const l=document.createElement("i");l.className=`workshop-swatch ${n.id}`,l.style.setProperty("--item-color",Av[n.id]),l.setAttribute("aria-hidden","true");const c=document.createElement("span");c.className="workshop-item-details";const u=document.createElement("strong");u.textContent=n.name;const d=document.createElement("small");d.id=`workshop-${n.id}-status`,d.textContent=r?"Equipped · Tap to remove":s?"Tap to equip":`Locked · ${n.goal}`,o.setAttribute("aria-describedby",d.id),c.append(u,d),o.append(l,c),a.append(o),e.append(a)}}const zc=i=>`${i.left} × ${i.right}`,Rv=[...Array.from({length:11},(i,t)=>`<option value="${t+2}">×${t+2} Table</option>`),'<option value="tricky">Tricky Tables · 6, 7, 8, 9, 12</option>','<option value="mix" selected>Full Mix · 2–12</option>'].join(""),Cv='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 9v6h4l5 4V5L7 9H3zm13 1a3 3 0 0 1 0 4m2-7a7 7 0 0 1 0 10"/></svg>',Pv='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 6v12m6-12v12"/></svg>',Yi='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h13m-5-5 5 5-5 5"/></svg>',Lv=["Terracotta","Lagoon","Glaze","Amber","Sky","Moss"],kc=(i=!1)=>`<button class="clay-secondary calm-toggle" data-action="calm" aria-pressed="${i}" type="button">Calm Mode <span>${i?"On":"Off"}</span></button>`,Gc=i=>`<button class="clay-secondary ghost-toggle ${i}" data-action="ghost" aria-pressed="true" type="button" hidden>PB Ghost: <span>On</span></button>`;function Nv(i,t){i.innerHTML=`
    <div class="top-controls">
      ${Gc("ghost-hud")}
      <button class="icon-button" data-action="mute" aria-label="Mute sound" aria-pressed="false">${Cv}</button>
      <button class="icon-button" data-action="pause" aria-label="Pause" hidden>${Pv}</button>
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
          <div class="select-wrap"><select id="learner-color" name="color">${li.map((R,L)=>`<option value="${R}">${Lv[L]}</option>`).join("")}</select></div>
          <button class="clay-secondary" type="submit" data-action="add-profile">Add</button>
          <p class="profile-feedback" role="status" hidden></p>
        </form>
        <fieldset class="character-picker"><legend>Character</legend><div class="character-options">
          ${Vs.map(({id:R,name:L,skin:B,hair:q})=>`<button type="button" data-character="${R}" aria-pressed="false">
            <span class="character-icon" aria-hidden="true" style="--skin:${B};--hair:${q}"></span>${L}</button>`).join("")}
        </div></fieldset>
        <nav class="start-nav" aria-label="Journey tools">
          <button class="clay-secondary" data-action="journey" type="button">Journey Map</button>
          <button class="clay-secondary" data-action="diagnostics" type="button">My Brain Map</button>
          <button class="clay-secondary" data-action="workshop" type="button">Clay Workshop</button>
          <button class="clay-secondary" data-action="save" type="button">Save Code</button>
        </nav>
        <button class="primary smart-start" data-action="smart" type="button" aria-describedby="smart-length">
          <span>Start Smart Session <small id="smart-length" aria-hidden="true">3 rounds · 30 core jumps</small></span>${Yi}
        </button>
        <div class="settings-form">
          <label class="field-label" for="table-picker">Choose your tables</label>
          <div class="select-wrap"><select id="table-picker">${Rv}</select></div>
          <fieldset><legend>How to leap</legend><div class="pills">
            <button data-input="type" type="button">Type to Leap</button><button data-input="stones" type="button">3-Stone Tap</button>
          </div></fieldset>
          <fieldset><legend>Practice mode</legend><div class="pills">
            <button data-round="sprint" type="button">60s Sprint</button><button data-round="endless" type="button">Endless Flow</button>
          </div></fieldset>
        </div>
        <div class="quick-actions">
          ${kc()}
          <button class="clay-secondary quick-launch" data-action="start" type="button">Start leaping ${Yi}</button>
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
      <div id="strategy-coach" role="status" aria-live="polite" style="grid-column:1/-1; padding:5px 8px; border-radius:9px; background:#fff3d6; color:#613820; font-weight:700; font-size:.84rem; text-align:center; line-height:1.3" hidden></div>
      ${[1,2,3,4,5,6,7,8,9,0].map(R=>`<button type="button" data-digit="${R}">${R}</button>`).join("")}
      <button type="button" data-action="erase" aria-label="Backspace">⌫</button>
      <button type="button" data-action="clear">Clear</button>
    </div>
    <div class="answers" aria-label="Choose a landing stone" hidden>
      ${[1,2,3].map(R=>`<button type="button" class="stone-answer" data-choice="${R-1}"><span class="answer-stamp"><span class="stone-key">${R}</span><strong></strong></span></button>`).join("")}
    </div>
    <div class="round-transition" role="status" aria-live="polite" hidden>
      <p class="clay-card round-banner"><span></span><strong></strong></p>
    </div>
    <div class="modal-backdrop" hidden>
  <section class="clay-card modal-card" role="dialog" aria-modal="true" aria-labelledby="modal-title" tabindex="-1"></section>
    </div>`;function e(R){const L=i.querySelector(R);if(!L)throw new Error(`Missing HUD element ${R}`);return L}const n=e(".start-screen"),s=e(".play-hud"),r=e(".answers"),a=e(".clay-numpad"),o=[...a.querySelectorAll("button")],l=e("[data-action=pause]"),c=e("[data-action=mute]"),u=e(".top-controls"),d=e("#table-picker"),h=e("#learner-profile"),f=e("[data-action=toggle-add-profile]"),g=e("#learner-form"),v=e("#learner-name"),p=e("#fact"),m=e("#typed"),_=e("#run-time"),y=e("#run-mode"),M=e("#run-streak"),w=e("#feedback"),A=e("#strategy-coach");let x="";const b=e("#milestone"),I=e("#kiln-flow"),C=I.querySelector("span"),P=I.querySelector("small"),N=e(".round-transition"),Z=e("#stage-progress"),D=e(".clock-stat"),W=e(".modal-backdrop"),$=e(".modal-card"),V=[...r.querySelectorAll("button")];let at="title",Q="type",st=!1,mt=!0;const xt=V.map(()=>({x:NaN,y:NaN,width:NaN,height:NaN}));function St(R,L){R.textContent!==L&&(R.textContent=L)}function tt(R){g.hidden=!R,f.setAttribute("aria-expanded",String(R)),R&&v.focus()}function ct(R,L=".primary"){G(R),$.scrollTop=0,($.querySelector(L)??$).focus({preventScroll:!0})}function Y(){for(const R of i.querySelectorAll("[data-action=ghost]")){const L=R.classList.contains("ghost-hud");R.hidden=!st||at!==(L?"play":"pause"),R.setAttribute("aria-pressed",String(mt)),St(R.querySelector("span"),mt?"On":"Off")}}function j(R){const L=e(".unlock-banner");L.hidden=!(R!=null&&R.length),R!=null&&R.length&&(St(L.querySelector("strong"),R.length===1?"New Item Unlocked!":"New Items Unlocked!"),St(L.querySelector("span"),R.join(" · ")))}i.addEventListener("click",R=>{const L=R.target.closest("button");if(!(!L||L.disabled)){if(L.dataset.input&&t.setting({input:L.dataset.input}),L.dataset.round&&t.setting({round:L.dataset.round}),L.dataset.choice!==void 0&&t.choose(Number(L.dataset.choice)),L.dataset.digit!==void 0&&t.digit(L.dataset.digit),L.dataset.stage!==void 0&&t.stage(Number(L.dataset.stage)),Yu(L.dataset.character)&&t.setCharacter(L.dataset.character),L.dataset.item){const B=Si.find(({id:q})=>q===L.dataset.item);B&&t.equip(B.id)}switch(L.dataset.action){case"start":t.start();break;case"smart":t.smart();break;case"workshop":t.workshop();break;case"close-workshop":t.closeWorkshop();break;case"ghost":t.toggleGhost();break;case"pause":t.pause();break;case"title":t.title();break;case"mute":t.mute();break;case"erase":t.erase();break;case"clear":t.clear();break;case"journey":t.journey();break;case"diagnostics":t.diagnostics();break;case"save":t.saveCodes();break;case"quick":t.quick();break;case"next-stage":t.nextStage();break;case"replay-stage":t.replayStage();break;case"weak-spots":t.weakSpots();break;case"calm":t.setCalm(L.getAttribute("aria-pressed")!=="true");break;case"teacher":t.setTeacher(L.getAttribute("aria-pressed")!=="true");break;case"toggle-add-profile":tt(g.hidden);break;case"copy-code":{const B=e("#export-code");B.select();const q=e(".save-feedback");navigator.clipboard?navigator.clipboard.writeText(B.value).then(()=>St(q,"Code copied."),()=>St(q,"Code selected. Use your device’s Copy command.")):St(q,"Code selected. Use your device’s Copy command.");break}}}}),h.addEventListener("change",()=>t.selectProfile(h.value)),g.addEventListener("submit",R=>{R.preventDefault();const L=v.value.trim();if(!L)return;const B=e(".profile-feedback");try{t.addProfile(L,e("#learner-color").value),v.value="",B.hidden=!0,tt(!1),h.focus()}catch(q){St(B,q instanceof Error?q.message:"This learner could not be added."),B.hidden=!1}}),$.addEventListener("submit",R=>{R.target.id==="save-import-form"&&(R.preventDefault(),t.importCode(e("#import-code").value))}),d.addEventListener("change",()=>{const R=d.value;t.setting({table:R==="tricky"||R==="mix"?R:Number(R)})}),$.addEventListener("keydown",R=>{if(R.key!=="Tab")return;const L=[...$.querySelectorAll("button:not(:disabled):not([hidden]), textarea, input, select")],B=L[0],q=L.at(-1);R.shiftKey&&document.activeElement===B&&q?(R.preventDefault(),q.focus()):!R.shiftKey&&document.activeElement===q&&B&&(R.preventDefault(),B.focus())});function G(R){const L=!W.hidden;at=R,i.dataset.screen=R,n.hidden=R!=="title",s.hidden=R!=="play",l.hidden=R!=="play",r.hidden=R!=="play"||Q!=="stones",r.style.visibility="hidden",a.hidden=R!=="play"||Q!=="type",W.hidden=R==="title"||R==="play"||R==="transition",N.hidden=R!=="transition",W.classList.toggle("workshop-backdrop",R==="workshop"),$.classList.toggle("journey-card",R==="journey"),$.classList.toggle("brain-card",R==="diagnostics"),$.classList.toggle("workshop-card",R==="workshop"),u.inert=!W.hidden||R==="transition",Y(),L&&R==="play"&&l.focus({preventScroll:!0}),L&&R==="title"&&d.focus({preventScroll:!0})}return{setScreen:G,setCharacter(R){for(const L of i.querySelectorAll(".character-options button"))L.setAttribute("aria-pressed",String(L.dataset.character===R))},setProfiles(R,L,B){var q;e(".learner-row").hidden=!1,h.replaceChildren();for(const ot of R){const H=document.createElement("option");H.value=ot.id,H.textContent=ot.name,h.append(H)}h.value=L,e(".avatar-dot").style.backgroundColor=((q=R.find(ot=>ot.id===L))==null?void 0:q.color)??"#c77839",f.disabled=R.length>=6,f.title=f.disabled?"All six learner slots are in use":"Add learner";for(const ot of i.querySelectorAll("[data-action=calm]"))ot.setAttribute("aria-pressed",String(B)),St(ot.querySelector("span"),B?"On":"Off")},settings(R){Q=R.input,d.value=String(R.table),r.hidden=at!=="play"||Q!=="stones",a.hidden=at!=="play"||Q!=="type",i.querySelectorAll("[data-input], [data-round]").forEach(L=>{const B=L.dataset.input===Q||L.dataset.round===R.round;L.setAttribute("aria-pressed",String(B))}),St(e(".title-hint"),Q==="type"?"Type or tap the answer to jump. No Enter needed.":"Choose a landing stone with a tap or 1, 2, 3."),e(".play-hint").hidden=Q==="type",St(e(".play-hint"),x?`Try this: ${x}`:"Tap a stone or press 1, 2, 3")},setMuted(R){c.setAttribute("aria-pressed",String(R)),c.setAttribute("aria-label",R?"Unmute sound":"Mute sound")},fact(R,L){x="",A.hidden=!0,St(e(".play-hint"),"Tap a stone or press 1, 2, 3"),St(p,zc(R)),V.forEach((B,q)=>{St(B.querySelector("strong"),String(L[q])),B.setAttribute("aria-label",`Stone ${q+1}, ${L[q]}`),B.classList.remove("wrong-stone")})},input(R,L){m.hidden=Q!=="type",St(m,R||"?"),V.forEach(B=>{B.disabled=!L||B.classList.contains("wrong-stone")});for(const B of o)B.setAttribute("aria-disabled",String(!L));i.dataset.answering=String(L)},choiceVisibility(R){const L=R?"visible":"hidden";r.style.visibility!==L&&(r.style.visibility=L)},locate(R,L,B,q,ot){const H=V[R],X=xt[R],nt=Math.round(L-q/2),vt=Math.round(B-ot/2),ht=Math.round(q),_t=Math.round(ot);(nt!==X.x||vt!==X.y)&&(H.style.transform=`translate3d(${nt}px, ${vt}px, 0)`),ht!==X.width&&(H.style.width=`${ht}px`),_t!==X.height&&(H.style.height=`${_t}px`),X.x=nt,X.y=vt,X.width=ht,X.height=_t},wrong(R,L,B){x=B,St(A,`Try this: ${B}`),A.hidden=!1,St(e(".play-hint"),`Try this: ${B}`),St(w,"Try again"),w.hidden=!1,i.classList.add("bonk"),L!==null&&V[L].classList.add("wrong-stone")},clearFeedback(){w.hidden=!0,i.classList.remove("bonk")},milestone(R){b.hidden=R===0,R&&St(b,`${R} in a row!`)},kilnFlow(R,L){const B=R===0&&!L;I.hidden!==B&&(I.hidden=B),P.hidden===L&&(P.hidden=!L),B||St(C,R===2?"Master Kiln Flow":R===1?"Kiln Flow":""),I.classList.toggle("master",R===2)},setGhost(R,L){R===mt&&L===st||(mt=R,st=L,Y())},stageProgress(R,L,B){Z.hidden=L<=0,D.hidden=B,L>0&&St(Z,`Jump ${Math.min(L,Math.max(1,R))} / ${L}`)},update(R,L,B=!1){D.hidden=B;const q=L==="sprint"?Math.ceil(R.remaining):Math.floor(R.elapsed);St(_,`${Math.floor(q/60)}:${String(q%60).padStart(2,"0")}`),St(y,Z.hidden?L==="sprint"?"SPRINT":"FLOW":"JOURNEY"),St(M,String(R.streak))},showPause(R,L=!1){$.innerHTML=`<h2 id="modal-title">Take a breather</h2>
        ${kc(L)}
        <fieldset><legend>How to leap</legend><div class="pills">
        <button data-input="type" type="button" aria-pressed="${R.input==="type"}">Type to Leap</button>
        <button data-input="stones" type="button" aria-pressed="${R.input==="stones"}">3-Stone Tap</button>
        </div></fieldset>
        ${Gc("ghost-pause")}
        <button class="primary" data-action="pause">Keep leaping ${Yi}</button>
        <button class="text-button" data-action="title">Practice setup</button>`,ct("pause")},showJourney(R,L,B,q){var X;const ot=((X=document.activeElement)==null?void 0:X.dataset.action)==="teacher",H=at==="journey"?$.scrollTop:0;wv($,R,L,B,q),ct("journey",ot?"[data-action=teacher]":"[data-stage]:not(:disabled)"),$.scrollTop=H},showDiagnostics(R){bv($,R),ct("diagnostics",".journey-close")},showWorkshop(R){var ot;const L=at==="workshop",B=L?$.scrollTop:0,q=L?(ot=document.activeElement)==null?void 0:ot.dataset.item:void 0;Tv($,R),ct("workshop",q?`[data-item=${q}]`:".journey-close"),$.scrollTop=B},showRound(R,L){St(N.querySelector("span"),`Round ${R} of 3`),St(N.querySelector("strong"),L),G("transition")},showSmartSummary(R){const L=R.improvementMs,B=L===null?"—":Math.abs(L)<50?"Steady":`${(Math.abs(L)/1e3).toFixed(1)}s ${L>0?"faster":"slower"}`;$.innerHTML=`<h2 id="modal-title">Smart Session Summary</h2>
        <div class="summary-stats smart-stats"><div><strong>${R.jumps}</strong><span>Total jumps</span></div>
        <div><strong>${B}</strong><span>${L===null?"No comparable facts yet":"On repeated facts"}</span></div>
        <div><strong>${R.stars} ★</strong><span>Journey result</span></div></div>
        <div class="unlock-banner" role="status" hidden><strong></strong><span></span></div>
        <button class="primary" type="button" data-action="smart">Start Smart Session Again ${Yi}</button>
        <div class="stage-actions"><button class="clay-secondary" type="button" data-action="workshop">Clay Workshop</button>
          <button class="clay-secondary" type="button" data-action="title">Practice setup</button></div>`,j(R.unlocked),ct("summary")},showSave(R,L=""){$.innerHTML=`<header class="journey-heading">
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
      </form><p class="save-feedback" role="status"></p>`,e("#export-code").value=R,St(e(".save-feedback"),L),ct("save",".journey-close")},showStageComplete(R){const L=Array.from({length:3},(B,q)=>`<span class="clay-star${q<R.stars?" earned":""}" style="--star-order:${q}" aria-hidden="true">${q<R.stars?"★":"☆"}</span>`).join("");$.innerHTML=`<h2 id="modal-title">Stage Complete</h2>
        <p class="stage-complete-title"></p>
        <div class="stage-stars" role="img" aria-label="${R.stars} of 3 stars">${L}</div>
        <div class="summary-stats stage-results"><div><strong>${(R.averageMs/1e3).toFixed(1)}s</strong><span>Average / jump</span></div>
        <div><strong>${Math.round(R.accuracy)}%</strong><span>Accuracy</span></div></div>
        <p class="stage-coaching"></p>
        <div class="unlock-banner" role="status" hidden><strong></strong><span></span></div>
        ${R.next?`<button class="primary" type="button" data-action="next-stage">Next Stage ${Yi}</button>`:""}
        <div class="stage-actions"><button class="clay-secondary" type="button" data-action="replay-stage">Replay for 3★</button>
        <button class="clay-secondary" type="button" data-action="journey">Journey Map</button>
        <button class="clay-secondary stage-workshop" type="button" data-action="workshop">Clay Workshop</button></div>`,St(e(".stage-complete-title"),R.title),St(e(".stage-coaching"),R.coaching),j(R.unlocked),ct("summary",R.next?"[data-action=next-stage]":"[data-action=replay-stage]")},showSummary(R,L){$.innerHTML=`<h2 id="modal-title">Sprint complete</h2>
        <div class="summary-stats"><div><strong>${Math.round(R.factsPerMinute)}</strong><span>Facts / min</span></div>
        <div><strong>${Math.round(R.accuracy)}%</strong><span>Accuracy</span></div>
        <div><strong>${R.bestStreak}</strong><span>Best streak</span></div></div>
        <div class="review"><h3>Facts to review</h3><ul></ul></div>
        <button class="primary" data-action="start">Leap again ${Yi}</button>
        <button class="text-button" data-action="title">Practice setup</button>`;const B=$.querySelector("ul"),q=L.length?L.map(({fact:ot,misses:H,recovered:X})=>({text:`${zc(ot)} = ${ot.answer}`,state:X?"Recovered":`${H} ${H===1?"miss":"misses"}`})):[{text:"No missed facts this round.",state:""}];for(const ot of q){const H=document.createElement("li"),X=document.createElement("span"),nt=document.createElement("small");X.textContent=ot.text,nt.textContent=ot.state,H.append(X,nt),B.append(H)}G("summary"),$.querySelector(".primary").focus()}}}const Tr=document.querySelector("#world"),ni=document.querySelector("#ui"),Xa=document.querySelector("#game");try{Iv()}catch(i){console.error(i),ni.innerHTML='<div class="clay-card fatal" role="alert"><h2>Clay Leap needs WebGL 2</h2><p>Try opening this game in Edge or Chrome with graphics acceleration enabled.</p></div>'}function Iv(){var Ie;const i=y_(Tr),t=W_(i.clayMaps),e=fv(),n=V_();n.group.visible=!1,i.scene.add(n.group);const s=z_(i.scene),r=H_(i.scene),a=vv(i.camera),o=G_(),l=Sv(),c=hv();let u=c.active();const d=D_(i.clayMaps,u.character);let h=Rt();i.scene.add(d.group);const f={input:"type",table:"mix",round:"sprint"},g=Nv(ni,{start:F,pause:te,title:rt,mute:Fe,choose:E,setting:ge,digit:qe,erase:Ze,clear:ui,journey:rn,diagnostics:wi,saveCodes:Ai,quick:rt,stage:It,nextStage:Tt,replayStage:Vt,weakSpots:Dt,setCalm:et,selectProfile:bn,addProfile:ci,setTeacher:Ti,importCode:Ri,setCharacter:$t,smart:xe,workshop:wt,closeWorkshop:Jt,equip:re,toggleGhost:zt});g.settings(f),g.setScreen("title");let v="title",p=!1;try{p=localStorage.getItem("clay-leap-muted")==="1"}catch{}g.setMuted(p),o.setMuted(p);const m=4.7,_=1.67,y=.52,M=.33,w=.58,A=12,x=Array.from({length:A},(gt,Ot)=>({index:-1,stones:Array.from({length:3},(pe,Nt)=>{const we=i.makeStone((Nt+Math.floor(Ot/2))%3);return t.bind(we),we.visible=!1,i.scene.add(we),we})})),b=i.makeStone(0);b.visible=!1,b.position.set(.77,.21,.55),b.scale.setScalar(.34),i.scene.add(b),t.bind(b);let I=Nc(f.table),C=Ic(!0),P=null,N=null,Z=0,D=0,W=!1,$=!1;const V=new Set,at=new Set;let Q=!1,st=null,mt=[],xt,St,tt=[],ct=!0,Y=!1,j=0;const G=new Set;let R="title",L=null,B=-1,q=0,ot=0,H=0,X=0,nt=!1,vt=!1,ht,_t=[],dt=0,Bt=null,Ht=0,jt=-1,O=1/0,ye=-1,Zt=1,le=0,At=0,Te=0,Wt=0,Qt=0,T=!0;const S={x:0,y:0,ground:0,lastX:0,lastY:0,lastGround:0},z={active:!1,time:0,fromX:0,fromY:0,x:0,y:0,lane:1,golden:!1,launched:0},bt=new Map,pt={x:0,y:0},Ct={x:0,y:0};function yt(gt,Ot){return gt*m+(Ot-1)*.56}function lt(gt,Ot){return Math.sin(gt*.69)*.24+(1-Ot)*_}function ft(gt=!1){gt||(ht=N?N[dt]:I.next(),_t=Y_(ht),ct=!0,$=f.input==="stones",V.clear(),g.fact(ht,_t)),nt=!1,ni.dataset.step=String(dt),ot=q,g.input("",!0),g.stageProgress(N?dt+1:0,(N==null?void 0:N.length)??0,u.calm),K()}function Pt(){dt=0,bt.clear(),S.x=S.y=S.ground=S.lastX=S.lastY=S.lastGround=0,z.active=!1,Bt=null,Ht=0,jt=-1,O=1/0,ye=-1,le=0,At=0,st=null,mt=[],tt=[],e.reset(),ct=!0,D=0,W=f.input==="stones",$=!1,V.clear(),at.clear(),Y=!1,j=0,z.golden=!1,G.clear(),K(),B=-1,q=ot=H=X=0,nt=!1,l.clear(),s.reset(),g.clearFeedback(),g.milestone(0),T=!0}function F(){L=null,ut(null,null)}function ut(gt,Ot){o.unlock(),Xe(),P=gt,(L==null?void 0:L.round)===1&&(f.input="type",g.settings(f)),N=Ot?Ot.map(pe=>({...pe})):null,Z=(Ot==null?void 0:Ot.length)??0,Q=!!Ot&&!gt,i.setStage((P==null?void 0:P.id)??null),ni.dataset.stageId=P?String(P.id):Q?"weak":"quick",L||delete ni.dataset.smartRound,I=Nc(f.table),C=Ic(!N&&f.round==="sprint"),Pt(),xt=P?u.ghosts[P.id]:void 0,St=P&&xt?av({[P.id]:xt}):void 0,g.setGhost(u.ghostOn,!!xt),v="play",g.setScreen(v),ft(),g.update(C.snapshot(),N?"endless":f.round,u.calm),L||fe.reset()}function rt(){Xe(),N=null,P=null,Q=!1,L=null,delete ni.dataset.smartRound,xt=void 0,St=void 0,g.setGhost(u.ghostOn,!1),i.setStage(null),Pt(),v="title",g.setScreen(v),Mt()}function Rt(){return Object.values(u.stars).reduce((gt,Ot)=>gt+Ot,0)}function Mt(){u=c.active(),h=Rt();const gt=u.workshop.unlocked.length;ne(),u.workshop.unlocked.length>gt&&c.save(),g.setProfiles(c.list(),u.id,u.calm),Lt(u.character)}function Lt(gt){d.setCharacter(gt),d.equip(u.workshop.wearable),g.setCharacter(gt),Tr.dataset.character=gt}function $t(gt){u.character!==gt&&(u.character=gt,Lt(gt),c.save())}function ne(){const gt=ov(u.workshop,h,u.diagnostics);for(const Ot of gt){const pe=Si.find(Nt=>Nt.id===Ot).name;mt.push(pe),L==null||L.unlocked.add(pe)}}function wt(){R=v==="summary"?"summary":"title",Xe(),v="workshop",T=!0,g.showWorkshop(u.workshop)}function Jt(){v==="workshop"&&(T=!0,R==="summary"&&st?un():rt())}function re(gt){v!=="workshop"||!lv(u.workshop,gt)||(d.equip(u.workshop.wearable),c.save(),g.showWorkshop(u.workshop))}function zt(){xt&&(u.ghostOn=!u.ghostOn,g.setGhost(u.ghostOn,!0),c.save())}function xe(){o.unlock(),Xe(),L={round:0,stage:pv(u.stars),banner:Bc,jumps:0,stars:0,warm:new Map,push:new Map,unlocked:new Set},N=null,P=null,xt=void 0,St=void 0,i.setStage(null),Pt(),Le()}function Le(){L&&(L.banner=Bc,v="transition",ni.dataset.smartRound=String(L.round+1),g.showRound(L.round+1,dv[L.round]))}function un(){st&&(v="summary",L?g.showSmartSummary({jumps:L.jumps,improvementMs:_v(L.warm,L.push),unlocked:[...L.unlocked],stars:L.stars}):g.showStageComplete({title:(P==null?void 0:P.title)??"Weak Spots",next:!!P&&Ws(P.id+1,u.stars,c.teacherUnlocked()),...st,unlocked:mt}))}function Xe(){vt&&(ne(),c.save()),vt=!1}function rn(){Xe(),v="journey",g.showJourney(Nn,K_,u.stars,c.teacherUnlocked())}function wi(){Xe(),v="diagnostics",g.showDiagnostics(ul(u.diagnostics))}function Ai(){Xe(),v="save",g.showSave(c.exportCode())}function Ti(gt){c.setTeacherUnlocked(gt),rn()}function bn(gt){Xe(),c.select(gt),Mt()}function ci(gt,Ot){Xe(),c.add(gt,Ot),Mt()}function Ri(gt){try{c.importCode(gt),Mt(),g.showSave(c.exportCode(),"Learner imported into a separate slot.")}catch(Ot){g.showSave(c.exportCode(),Ot instanceof Error?Ot.message:"That save code could not be read.")}}function et(gt){u.calm=gt,c.save(),Mt(),g.stageProgress(N?Math.min(dt+1,N.length):0,(N==null?void 0:N.length)??0,u.calm)}function It(gt){const Ot=Nn[gt-1];!Ot||!Ws(gt,u.stars,c.teacherUnlocked())||(L=null,ut(Ot,$r(Ot)))}function Tt(){P&&P.id<Nn.length?It(P.id+1):rn()}function Vt(){P?It(P.id):Q?Dt():F()}function Dt(){L=null,ut(null,Qu(u.diagnostics))}function te(){v==="play"?(Xe(),v="pause",g.showPause(f,u.calm)):v==="pause"?(v="play",g.setScreen(v),g.input(l.value,ee()),fe.reset()):v==="workshop"?Jt():(v==="journey"||v==="diagnostics"||v==="save"||v==="transition")&&rt()}function ge(gt){(L==null?void 0:L.round)===1&&(v==="play"||v==="pause")&&gt.input==="stones"||(gt.input&&gt.input!==f.input&&l.clear(),gt.input==="stones"&&(v==="play"||v==="pause")&&(W=!0,$=!0),Object.assign(f,gt),g.settings(f),g.input(l.value,ee()))}function Fe(){p=!p,o.setMuted(p),p||o.unlock(),g.setMuted(p);try{localStorage.setItem("clay-leap-muted",p?"1":"0")}catch{}}function ee(){return v==="play"&&Ht<=0&&Bt===null&&(!N||dt<N.length)}function qe(gt){if(!ee()||f.input!=="type")return;const Ot=l.push(gt,ht.answer);g.input(l.value,!0),Ot==="correct"?it(1):Ot==="wrong"&&k(null)}function Ze(){!ee()||f.input!=="type"||(l.erase(),g.input(l.value,!0))}function ui(){!ee()||f.input!=="type"||(l.clear(),g.input("",!0))}function E(gt){!ee()||f.input!=="stones"||!Number.isInteger(gt)||gt<0||gt>2||V.has(gt)||N&&!nt||(_t[gt]===ht.answer?it(gt):k(gt))}function k(gt){J(!1),ct=!1,gt!==null&&V.add(gt),N&&Z_(N,dt,at),e.reset(),K(),C.record(!1),N||I.record(ht,!1),o.wrong(),l.clear(),jt=gt??1,Ht=w,g.wrong(ht,gt,$_(ht.left,ht.right)),g.input("",!1)}function it(gt){const Ot=J(!0),pe=Dc(f.input,ct,$);N&&!N[dt].review&&ct&&D++,Y=e.accept(pe,Ot,u.calm),j=e.tier(),L&&pe&&(L.round===0||L.round===2)&&gv(L.round===0?L.warm:L.push,ht,Ot),l.clear(),Bt=gt,g.input("",!1),z.active||Ut()}function J(gt){const Ot=Math.max(1,Math.round(q-ot));return nv(u.diagnostics,ht,gt,Ot,{assisted:!Dc(f.input,ct,$),calm:u.calm}),vt=!0,H+=Ot,gt&&((!N||!N[dt].review)&&(X+=H),H=0),Ot}function K(){g.kilnFlow(e.tier(),z.active&&z.golden||Y||e.upcomingGolden())}function Ut(){Bt!==null&&(C.record(!0),N||I.record(ht,!0),At=C.snapshot().streak,z.active=!0,z.time=0,z.fromX=S.x,z.fromY=S.ground,z.lane=Bt,z.launched=Math.round(q),z.golden=Y,Y=!1,z.x=yt(++dt,Bt),z.y=lt(dt,Bt),bt.set(dt,Bt),bt.delete(dt-A),G.delete(dt-A),z.golden&&G.add(dt),Bt=null,o.hop(),j!==0&&o.flow(j),s.takeoff(S.x,S.ground),!N||dt<N.length?ft():(ni.dataset.step=String(dt),g.input("",!1),g.choiceVisibility(!1),K()))}function Xt(){S.x=z.x,S.y=S.ground=z.y,z.active=!1,O=0,ye=dt,Zt=z.lane;const gt=At>0&&At%10===0;if(s.land(S.x,S.y,gt),o.land(At),z.golden&&(s.golden(S.x,S.y),o.golden()),K(),P&&tt.push({launch:z.launched,land:Math.max(z.launched+1,Math.round(q)),lane:z.lane}),N&&dt===N.length){const Ot=C.snapshot();if(st=j_(Z,Ot.incorrect,X/Z,(P==null?void 0:P.goal)??2.2,u.calm,{assisted:W,total:Z,firstTryCorrect:D}),P){const pe=u.stars[P.id]??0;u.stars[P.id]=Math.max(pe,st.stars),!W&&N.length===Z&&rv(u.ghosts,P.id,{stars:st.stars,duration:tt.at(-1).land,jumps:tt}),L&&(L.stars=st.stars)}L&&(L.jumps+=dt),h=Rt(),ne(),c.save(),vt=!1,B=0,r.start(S.x,S.y,(P==null?void 0:P.chapter)??0),o.flag(),o.complete(st.stars)}gt&&(le=1.3,g.milestone(At))}function Ft(gt){if(v==="transition"&&L){L.banner-=gt,L.banner<=0&&ut(L.round===2?L.stage:null,mv(L.round,L.stage,u.diagnostics));return}if(!(v!=="play"&&v!=="title"&&v!=="workshop")&&(Te+=gt,s.update(gt),v==="play")){if(S.lastX=S.x,S.lastY=S.y,S.lastGround=S.ground,O+=gt,B>=0&&(B+=gt,B>=Uo&&st)){B=-1,L&&L.round<2?(L.round=L.round===0?1:2,Le()):un();return}if(le>0&&(le-=gt,le<=0&&g.milestone(0)),z.active){z.time+=gt;const Ot=Math.min(1,z.time/y);S.x=z.fromX+(z.x-z.fromX)*Ot,S.ground=z.fromY+(z.y-z.fromY)*Ot,S.y=S.ground+Pc(Ot),Ot===1&&Xt()}else Bt!==null&&O>=.05&&Ut();Ht>0&&(Ht-=gt,Ht<=0&&(g.clearFeedback(),ft(!0)))}}function kt(){const gt=v==="workshop",Ot=f.input==="stones"&&v!=="title"&&!gt,pe=gt?1:Math.max(1,dt-3),Nt=e.upcomingGolden()||Y,we=e.tier();for(let ie=0;ie<A;ie++){const _e=pe+ie,be=x[_e%A],an=bt.get(_e);if(be.index!==_e){be.index=_e;for(let Me=0;Me<3;Me++)be.stones[Me].position.set(yt(_e,Me),lt(_e,Me),0)}for(let Me=0;Me<3;Me++){const Oe=be.stones[Me];if(Oe.visible=gt?Me===1:(!N||_e<=N.length)&&(_e<=dt?Me===an:Ot||Me===1),Oe.visible){const ue=!gt&&(G.has(_e)||_e===dt+1&&Nt);t.apply(Oe,!gt&&(_e===dt||_e===dt+1)?we:0,ue,u.workshop.glaze)}Oe.scale.y=_e===ye&&Me===Zt?B_(O):1,Oe.rotation.z=_e===dt+1&&Me===jt&&Ht>0?Math.sin((w-Ht)*44)*Ht*.13:0}}if(Ot&&v==="play"&&(!N||dt<N.length)){let ie=!0;for(let _e=0;_e<3;_e++){const be=yt(dt+1,_e),an=lt(dt+1,_e);a.project(be,an-.2,1.1,Wt,Qt,pt),a.project(be+1.22,an-.2,1.1,Wt,Qt,Ct);const Me=Math.max(60,(Ct.x-pt.x)*2),Oe=Math.max(44,Me*.39),ue=pt.y-Oe*.17;g.locate(_e,pt.x,ue,Me,Oe),ie&&(ie=pt.x-Me/2>=3&&pt.x+Me/2<=Wt-3&&ue-Oe/2>=3&&ue+Oe/2<=Qt-3)}g.choiceVisibility(ie),nt=ie}}function Yt(){var an;if(v!=="play"||!u.ghostOn||!P||!St||!xt){n.group.visible=!1;return}const gt=St(P.id,q),Ot=gt.stone>0?xt.jumps[gt.stone-1].lane:1,pe=((an=xt.jumps[gt.stone])==null?void 0:an.lane)??Ot,Nt=yt(gt.stone,Ot),we=lt(gt.stone,Ot),ie=gt.progress,_e=Nt+(yt(gt.stone+1,pe)-Nt)*ie,be=we+(lt(gt.stone+1,pe)-we)*ie+Pc(ie);n.group.visible=!0,n.pose(_e,be,ie,ie>0&&!gt.finished)}function ae(gt,Ot,pe){if(v==="play"){q+=Ot*1e3,!u.calm&&e.tier()&&ee()&&q-ot>2e3&&(e.reset(),K()),C.advance(Ot);const ra=C.snapshot();g.update(ra,N?"endless":f.round,u.calm),ra.finished&&(v="summary",Xe(),g.showSummary(ra,I.review()))}const Nt=v==="workshop",we=v!=="play"&&v!=="title"&&!Nt,ie=we?1:gt,_e=Nt?0:S.lastX+(S.x-S.lastX)*ie,be=Nt?0:S.lastY+(S.y-S.lastY)*ie,an=Nt?0:S.lastGround+(S.ground-S.lastGround)*ie,Me=Nt?"idle":z.active?"flight":O<M?"land":"idle",Oe=Me==="flight"?Math.max(0,z.time/y):Me==="land"?O/M:0;d.group.position.set(_e,be,0),d.pose(Te,Me,Oe,Nt?0:At,h,Nt?-1:B),r.apply(d.group,Nt?-1:B),Tr.dataset.phase!==Me&&(Tr.dataset.phase=Me);const ue=f.input==="stones"&&z.active?yt(dt+1,1):_e,Ge=a.update(_e,an,we&&!T?0:Ot,v==="title",T,ue,be-an,Nt);T=!1,kt(),b.visible=Nt&&!!u.workshop.glaze,b.visible&&t.apply(b,0,!1,u.workshop.glaze);const hn=N?bt.get(N.length)??(f.input==="stones"&&dt===N.length-1?Math.max(0,_t.indexOf(ht.answer)):1):1,Ce=(N==null?void 0:N.length)??12;i.setCheckpoint(!Nt&&!!N&&dt>=Ce-4,!!(P!=null&&P.crossing),yt(Ce,hn),lt(Ce,hn));const Be=z.active&&Oe<.5,En=z.active?Be?z.fromX:z.x:S.x,Js=z.active?Be?z.fromY:z.y:S.ground;i.updateFootContact(_e,be,Nt?0:En,Nt?0:Js),i.update(Ge,pe,!we&&z.active),Yt(),t.shimmer(pe),i.render()}function ce(){var pe,Nt;const gt=Math.max(1,Math.floor(((pe=window.visualViewport)==null?void 0:pe.width)??window.innerWidth)),Ot=Math.max(1,Math.floor(((Nt=window.visualViewport)==null?void 0:Nt.height)??window.innerHeight));(Wt!==gt||Qt!==Ot)&&(Wt=gt,Qt=Ot,Xa.style.setProperty("--viewport-width",`${Wt}px`),Xa.style.setProperty("--viewport-height",`${Qt}px`),Xa.classList.toggle("compact-landscape",Wt>Qt&&Qt<=700),T=!0),i.resize(Wt,Qt)}yv({active:ee,mode:()=>f.input,digit:qe,erase:Ze,stone:E,pause:te});const qt=()=>{document.hidden&&v==="play"&&te()};document.addEventListener("visibilitychange",qt),window.addEventListener("pagehide",Xe),window.addEventListener("resize",ce),window.addEventListener("orientationchange",ce),(Ie=window.visualViewport)==null||Ie.addEventListener("resize",ce),ce(),Mt();const fe=Mv(Ft,ae)}

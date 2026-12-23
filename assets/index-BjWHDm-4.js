var Fh=Object.defineProperty;var Oh=(r,e,t)=>e in r?Fh(r,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):r[e]=t;var E=(r,e,t)=>Oh(r,typeof e!="symbol"?e+"":e,t);(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))n(i);new MutationObserver(i=>{for(const s of i)if(s.type==="childList")for(const a of s.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&n(a)}).observe(document,{childList:!0,subtree:!0});function t(i){const s={};return i.integrity&&(s.integrity=i.integrity),i.referrerPolicy&&(s.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?s.credentials="include":i.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function n(i){if(i.ep)return;i.ep=!0;const s=t(i);fetch(i.href,s)}})();/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Mo="169",kh=0,Qo=1,zh=2,Lc=1,Ic=2,Cn=3,Fn=0,xt=1,vt=2,Un=0,Ni=1,un=2,el=3,tl=4,Hh=5,li=100,Gh=101,Vh=102,Wh=103,Xh=104,qh=200,$h=201,Yh=202,Kh=203,Aa=204,Ra=205,jh=206,Zh=207,Jh=208,Qh=209,eu=210,tu=211,nu=212,iu=213,su=214,Ca=0,Pa=1,La=2,zi=3,Ia=4,Da=5,Ua=6,Na=7,Dc=0,ru=1,au=2,jn=0,Uc=1,Nc=2,Bc=3,Pr=4,ou=5,Fc=6,Oc=7,nl="attached",lu="detached",kc=300,Hi=301,Gi=302,Ba=303,Fa=304,Lr=306,Zn=1e3,Yn=1001,xr=1002,kt=1003,zc=1004,vs=1005,Wt=1006,dr=1007,gn=1008,On=1009,Hc=1010,Gc=1011,Ss=1012,bo=1013,hi=1014,hn=1015,Nn=1016,So=1017,To=1018,Vi=1020,Vc=35902,Wc=1021,Xc=1022,tn=1023,qc=1024,$c=1025,Bi=1026,Wi=1027,wo=1028,Eo=1029,Yc=1030,Ao=1031,Ro=1033,fr=33776,pr=33777,mr=33778,gr=33779,Oa=35840,ka=35841,za=35842,Ha=35843,Ga=36196,Va=37492,Wa=37496,Xa=37808,qa=37809,$a=37810,Ya=37811,Ka=37812,ja=37813,Za=37814,Ja=37815,Qa=37816,eo=37817,to=37818,no=37819,io=37820,so=37821,vr=36492,ro=36494,ao=36495,Kc=36283,oo=36284,lo=36285,co=36286,Ts=2300,ws=2301,Hr=2302,il=2400,sl=2401,rl=2402,cu=2500,hu=0,jc=1,ho=2,uu=3200,du=3201,Zc=0,fu=1,Ln="",Dt="srgb",Pt="srgb-linear",Co="display-p3",Ir="display-p3-linear",Mr="linear",ct="srgb",br="rec709",Sr="p3",di=7680,al=519,pu=512,mu=513,gu=514,Jc=515,vu=516,_u=517,yu=518,xu=519,uo=35044,ol="300 es",Dn=2e3,Tr=2001;class Zi{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;const n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;const i=this._listeners[e];if(i!==void 0){const s=i.indexOf(t);s!==-1&&i.splice(s,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const n=this._listeners[e.type];if(n!==void 0){e.target=this;const i=n.slice(0);for(let s=0,a=i.length;s<a;s++)i[s].call(this,e);e.target=null}}}const Lt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let ll=1234567;const ys=Math.PI/180,Xi=180/Math.PI;function dn(){const r=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Lt[r&255]+Lt[r>>8&255]+Lt[r>>16&255]+Lt[r>>24&255]+"-"+Lt[e&255]+Lt[e>>8&255]+"-"+Lt[e>>16&15|64]+Lt[e>>24&255]+"-"+Lt[t&63|128]+Lt[t>>8&255]+"-"+Lt[t>>16&255]+Lt[t>>24&255]+Lt[n&255]+Lt[n>>8&255]+Lt[n>>16&255]+Lt[n>>24&255]).toLowerCase()}function Ut(r,e,t){return Math.max(e,Math.min(t,r))}function Po(r,e){return(r%e+e)%e}function Mu(r,e,t,n,i){return n+(r-e)*(i-n)/(t-e)}function bu(r,e,t){return r!==e?(t-r)/(e-r):0}function xs(r,e,t){return(1-t)*r+t*e}function Su(r,e,t,n){return xs(r,e,1-Math.exp(-t*n))}function Tu(r,e=1){return e-Math.abs(Po(r,e*2)-e)}function wu(r,e,t){return r<=e?0:r>=t?1:(r=(r-e)/(t-e),r*r*(3-2*r))}function Eu(r,e,t){return r<=e?0:r>=t?1:(r=(r-e)/(t-e),r*r*r*(r*(r*6-15)+10))}function Au(r,e){return r+Math.floor(Math.random()*(e-r+1))}function Ru(r,e){return r+Math.random()*(e-r)}function Cu(r){return r*(.5-Math.random())}function Pu(r){r!==void 0&&(ll=r);let e=ll+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Lu(r){return r*ys}function Iu(r){return r*Xi}function Du(r){return(r&r-1)===0&&r!==0}function Uu(r){return Math.pow(2,Math.ceil(Math.log(r)/Math.LN2))}function Nu(r){return Math.pow(2,Math.floor(Math.log(r)/Math.LN2))}function Bu(r,e,t,n,i){const s=Math.cos,a=Math.sin,o=s(t/2),l=a(t/2),c=s((e+n)/2),h=a((e+n)/2),u=s((e-n)/2),f=a((e-n)/2),d=s((n-e)/2),g=a((n-e)/2);switch(i){case"XYX":r.set(o*h,l*u,l*f,o*c);break;case"YZY":r.set(l*f,o*h,l*u,o*c);break;case"ZXZ":r.set(l*u,l*f,o*h,o*c);break;case"XZX":r.set(o*h,l*g,l*d,o*c);break;case"YXY":r.set(l*d,o*h,l*g,o*c);break;case"ZYZ":r.set(l*g,l*d,o*h,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function ln(r,e){switch(e.constructor){case Float32Array:return r;case Uint32Array:return r/4294967295;case Uint16Array:return r/65535;case Uint8Array:return r/255;case Int32Array:return Math.max(r/2147483647,-1);case Int16Array:return Math.max(r/32767,-1);case Int8Array:return Math.max(r/127,-1);default:throw new Error("Invalid component type.")}}function it(r,e){switch(e.constructor){case Float32Array:return r;case Uint32Array:return Math.round(r*4294967295);case Uint16Array:return Math.round(r*65535);case Uint8Array:return Math.round(r*255);case Int32Array:return Math.round(r*2147483647);case Int16Array:return Math.round(r*32767);case Int8Array:return Math.round(r*127);default:throw new Error("Invalid component type.")}}const vn={DEG2RAD:ys,RAD2DEG:Xi,generateUUID:dn,clamp:Ut,euclideanModulo:Po,mapLinear:Mu,inverseLerp:bu,lerp:xs,damp:Su,pingpong:Tu,smoothstep:wu,smootherstep:Eu,randInt:Au,randFloat:Ru,randFloatSpread:Cu,seededRandom:Pu,degToRad:Lu,radToDeg:Iu,isPowerOfTwo:Du,ceilPowerOfTwo:Uu,floorPowerOfTwo:Nu,setQuaternionFromProperEuler:Bu,normalize:it,denormalize:ln};class Me{constructor(e=0,t=0){Me.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Ut(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),i=Math.sin(t),s=this.x-e.x,a=this.y-e.y;return this.x=s*n-a*i+e.x,this.y=s*i+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class ze{constructor(e,t,n,i,s,a,o,l,c){ze.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,s,a,o,l,c)}set(e,t,n,i,s,a,o,l,c){const h=this.elements;return h[0]=e,h[1]=i,h[2]=o,h[3]=t,h[4]=s,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,i=t.elements,s=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],f=n[2],d=n[5],g=n[8],v=i[0],p=i[3],m=i[6],y=i[1],x=i[4],T=i[7],I=i[2],R=i[5],S=i[8];return s[0]=a*v+o*y+l*I,s[3]=a*p+o*x+l*R,s[6]=a*m+o*T+l*S,s[1]=c*v+h*y+u*I,s[4]=c*p+h*x+u*R,s[7]=c*m+h*T+u*S,s[2]=f*v+d*y+g*I,s[5]=f*p+d*x+g*R,s[8]=f*m+d*T+g*S,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-n*s*h+n*o*l+i*s*c-i*a*l}invert(){const e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=h*a-o*c,f=o*l-h*s,d=c*s-a*l,g=t*u+n*f+i*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/g;return e[0]=u*v,e[1]=(i*c-h*n)*v,e[2]=(o*n-i*a)*v,e[3]=f*v,e[4]=(h*t-i*l)*v,e[5]=(i*s-o*t)*v,e[6]=d*v,e[7]=(n*l-c*t)*v,e[8]=(a*t-n*s)*v,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,s,a,o){const l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-i*c,i*l,-i*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(Gr.makeScale(e,t)),this}rotate(e){return this.premultiply(Gr.makeRotation(-e)),this}translate(e,t){return this.premultiply(Gr.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const Gr=new ze;function Qc(r){for(let e=r.length-1;e>=0;--e)if(r[e]>=65535)return!0;return!1}function Es(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function Fu(){const r=Es("canvas");return r.style.display="block",r}const cl={};function _r(r){r in cl||(cl[r]=!0,console.warn(r))}function Ou(r,e,t){return new Promise(function(n,i){function s(){switch(r.clientWaitSync(e,r.SYNC_FLUSH_COMMANDS_BIT,0)){case r.WAIT_FAILED:i();break;case r.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:n()}}setTimeout(s,t)})}function ku(r){const e=r.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function zu(r){const e=r.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const hl=new ze().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),ul=new ze().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),is={[Pt]:{transfer:Mr,primaries:br,luminanceCoefficients:[.2126,.7152,.0722],toReference:r=>r,fromReference:r=>r},[Dt]:{transfer:ct,primaries:br,luminanceCoefficients:[.2126,.7152,.0722],toReference:r=>r.convertSRGBToLinear(),fromReference:r=>r.convertLinearToSRGB()},[Ir]:{transfer:Mr,primaries:Sr,luminanceCoefficients:[.2289,.6917,.0793],toReference:r=>r.applyMatrix3(ul),fromReference:r=>r.applyMatrix3(hl)},[Co]:{transfer:ct,primaries:Sr,luminanceCoefficients:[.2289,.6917,.0793],toReference:r=>r.convertSRGBToLinear().applyMatrix3(ul),fromReference:r=>r.applyMatrix3(hl).convertLinearToSRGB()}},Hu=new Set([Pt,Ir]),$e={enabled:!0,_workingColorSpace:Pt,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(r){if(!Hu.has(r))throw new Error(`Unsupported working color space, "${r}".`);this._workingColorSpace=r},convert:function(r,e,t){if(this.enabled===!1||e===t||!e||!t)return r;const n=is[e].toReference,i=is[t].fromReference;return i(n(r))},fromWorkingColorSpace:function(r,e){return this.convert(r,this._workingColorSpace,e)},toWorkingColorSpace:function(r,e){return this.convert(r,e,this._workingColorSpace)},getPrimaries:function(r){return is[r].primaries},getTransfer:function(r){return r===Ln?Mr:is[r].transfer},getLuminanceCoefficients:function(r,e=this._workingColorSpace){return r.fromArray(is[e].luminanceCoefficients)}};function Fi(r){return r<.04045?r*.0773993808:Math.pow(r*.9478672986+.0521327014,2.4)}function Vr(r){return r<.0031308?r*12.92:1.055*Math.pow(r,.41666)-.055}let fi;class Gu{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{fi===void 0&&(fi=Es("canvas")),fi.width=e.width,fi.height=e.height;const n=fi.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=fi}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Es("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const i=n.getImageData(0,0,e.width,e.height),s=i.data;for(let a=0;a<s.length;a++)s[a]=Fi(s[a]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Fi(t[n]/255)*255):t[n]=Fi(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Vu=0;class eh{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Vu++}),this.uuid=dn(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?s.push(Wr(i[a].image)):s.push(Wr(i[a]))}else s=Wr(i);n.url=s}return t||(e.images[this.uuid]=n),n}}function Wr(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?Gu.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Wu=0;class bt extends Zi{constructor(e=bt.DEFAULT_IMAGE,t=bt.DEFAULT_MAPPING,n=Yn,i=Yn,s=Wt,a=gn,o=tn,l=On,c=bt.DEFAULT_ANISOTROPY,h=Ln){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Wu++}),this.uuid=dn(),this.name="",this.source=new eh(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Me(0,0),this.repeat=new Me(1,1),this.center=new Me(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ze,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==kc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Zn:e.x=e.x-Math.floor(e.x);break;case Yn:e.x=e.x<0?0:1;break;case xr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Zn:e.y=e.y-Math.floor(e.y);break;case Yn:e.y=e.y<0?0:1;break;case xr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}bt.DEFAULT_IMAGE=null;bt.DEFAULT_MAPPING=kc;bt.DEFAULT_ANISOTROPY=1;class Je{constructor(e=0,t=0,n=0,i=1){Je.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,i=this.z,s=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*i+a[12]*s,this.y=a[1]*t+a[5]*n+a[9]*i+a[13]*s,this.z=a[2]*t+a[6]*n+a[10]*i+a[14]*s,this.w=a[3]*t+a[7]*n+a[11]*i+a[15]*s,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,s;const l=e.elements,c=l[0],h=l[4],u=l[8],f=l[1],d=l[5],g=l[9],v=l[2],p=l[6],m=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-v)<.01&&Math.abs(g-p)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+v)<.1&&Math.abs(g+p)<.1&&Math.abs(c+d+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const x=(c+1)/2,T=(d+1)/2,I=(m+1)/2,R=(h+f)/4,S=(u+v)/4,P=(g+p)/4;return x>T&&x>I?x<.01?(n=0,i=.707106781,s=.707106781):(n=Math.sqrt(x),i=R/n,s=S/n):T>I?T<.01?(n=.707106781,i=0,s=.707106781):(i=Math.sqrt(T),n=R/i,s=P/i):I<.01?(n=.707106781,i=.707106781,s=0):(s=Math.sqrt(I),n=S/s,i=P/s),this.set(n,i,s,t),this}let y=Math.sqrt((p-g)*(p-g)+(u-v)*(u-v)+(f-h)*(f-h));return Math.abs(y)<.001&&(y=1),this.x=(p-g)/y,this.y=(u-v)/y,this.z=(f-h)/y,this.w=Math.acos((c+d+m-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Xu extends Zi{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new Je(0,0,e,t),this.scissorTest=!1,this.viewport=new Je(0,0,e,t);const i={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Wt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const s=new bt(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);s.flipY=!1,s.generateMipmaps=n.generateMipmaps,s.internalFormat=n.internalFormat,this.textures=[];const a=n.count;for(let o=0;o<a;o++)this.textures[o]=s.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,s=this.textures.length;i<s;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,i=e.textures.length;n<i;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;const t=Object.assign({},e.texture.image);return this.texture.source=new eh(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class fn extends Xu{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class th extends bt{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=kt,this.minFilter=kt,this.wrapR=Yn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class qu extends bt{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=kt,this.minFilter=kt,this.wrapR=Yn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class kn{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,s,a,o){let l=n[i+0],c=n[i+1],h=n[i+2],u=n[i+3];const f=s[a+0],d=s[a+1],g=s[a+2],v=s[a+3];if(o===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u;return}if(o===1){e[t+0]=f,e[t+1]=d,e[t+2]=g,e[t+3]=v;return}if(u!==v||l!==f||c!==d||h!==g){let p=1-o;const m=l*f+c*d+h*g+u*v,y=m>=0?1:-1,x=1-m*m;if(x>Number.EPSILON){const I=Math.sqrt(x),R=Math.atan2(I,m*y);p=Math.sin(p*R)/I,o=Math.sin(o*R)/I}const T=o*y;if(l=l*p+f*T,c=c*p+d*T,h=h*p+g*T,u=u*p+v*T,p===1-o){const I=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=I,c*=I,h*=I,u*=I}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,i,s,a){const o=n[i],l=n[i+1],c=n[i+2],h=n[i+3],u=s[a],f=s[a+1],d=s[a+2],g=s[a+3];return e[t]=o*g+h*u+l*d-c*f,e[t+1]=l*g+h*f+c*u-o*d,e[t+2]=c*g+h*d+o*f-l*u,e[t+3]=h*g-o*u-l*f-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,i=e._y,s=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(i/2),u=o(s/2),f=l(n/2),d=l(i/2),g=l(s/2);switch(a){case"XYZ":this._x=f*h*u+c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u-f*d*g;break;case"YXZ":this._x=f*h*u+c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u+f*d*g;break;case"ZXY":this._x=f*h*u-c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u-f*d*g;break;case"ZYX":this._x=f*h*u-c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u+f*d*g;break;case"YZX":this._x=f*h*u+c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u-f*d*g;break;case"XZY":this._x=f*h*u-c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u+f*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],i=t[4],s=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],u=t[10],f=n+o+u;if(f>0){const d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(s-c)*d,this._z=(a-i)*d}else if(n>o&&n>u){const d=2*Math.sqrt(1+n-o-u);this._w=(h-l)/d,this._x=.25*d,this._y=(i+a)/d,this._z=(s+c)/d}else if(o>u){const d=2*Math.sqrt(1+o-n-u);this._w=(s-c)/d,this._x=(i+a)/d,this._y=.25*d,this._z=(l+h)/d}else{const d=2*Math.sqrt(1+u-n-o);this._w=(a-i)/d,this._x=(s+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ut(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,i=e._y,s=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+a*o+i*c-s*l,this._y=i*h+a*l+s*o-n*c,this._z=s*h+a*c+n*l-i*o,this._w=a*h-n*o-i*l-s*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const n=this._x,i=this._y,s=this._z,a=this._w;let o=a*e._w+n*e._x+i*e._y+s*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=i,this._z=s,this;const l=1-o*o;if(l<=Number.EPSILON){const d=1-t;return this._w=d*a+t*this._w,this._x=d*n+t*this._x,this._y=d*i+t*this._y,this._z=d*s+t*this._z,this.normalize(),this}const c=Math.sqrt(l),h=Math.atan2(c,o),u=Math.sin((1-t)*h)/c,f=Math.sin(t*h)/c;return this._w=a*u+this._w*f,this._x=n*u+this._x*f,this._y=i*u+this._y*f,this._z=s*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class C{constructor(e=0,t=0,n=0){C.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(dl.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(dl.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*i,this.y=s[1]*t+s[4]*n+s[7]*i,this.z=s[2]*t+s[5]*n+s[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,i=this.z,s=e.elements,a=1/(s[3]*t+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*i+s[12])*a,this.y=(s[1]*t+s[5]*n+s[9]*i+s[13])*a,this.z=(s[2]*t+s[6]*n+s[10]*i+s[14])*a,this}applyQuaternion(e){const t=this.x,n=this.y,i=this.z,s=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*i-o*n),h=2*(o*t-s*i),u=2*(s*n-a*t);return this.x=t+l*c+a*u-o*h,this.y=n+l*h+o*c-s*u,this.z=i+l*u+s*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*i,this.y=s[1]*t+s[5]*n+s[9]*i,this.z=s[2]*t+s[6]*n+s[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,i=e.y,s=e.z,a=t.x,o=t.y,l=t.z;return this.x=i*l-s*o,this.y=s*a-n*l,this.z=n*o-i*a,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Xr.copy(this).projectOnVector(e),this.sub(Xr)}reflect(e){return this.sub(Xr.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Ut(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Xr=new C,dl=new kn;class jt{constructor(e=new C(1/0,1/0,1/0),t=new C(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(sn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(sn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=sn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,sn):sn.fromBufferAttribute(s,a),sn.applyMatrix4(e.matrixWorld),this.expandByPoint(sn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Us.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Us.copy(n.boundingBox)),Us.applyMatrix4(e.matrixWorld),this.union(Us)}const i=e.children;for(let s=0,a=i.length;s<a;s++)this.expandByObject(i[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,sn),sn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ss),Ns.subVectors(this.max,ss),pi.subVectors(e.a,ss),mi.subVectors(e.b,ss),gi.subVectors(e.c,ss),Hn.subVectors(mi,pi),Gn.subVectors(gi,mi),Qn.subVectors(pi,gi);let t=[0,-Hn.z,Hn.y,0,-Gn.z,Gn.y,0,-Qn.z,Qn.y,Hn.z,0,-Hn.x,Gn.z,0,-Gn.x,Qn.z,0,-Qn.x,-Hn.y,Hn.x,0,-Gn.y,Gn.x,0,-Qn.y,Qn.x,0];return!qr(t,pi,mi,gi,Ns)||(t=[1,0,0,0,1,0,0,0,1],!qr(t,pi,mi,gi,Ns))?!1:(Bs.crossVectors(Hn,Gn),t=[Bs.x,Bs.y,Bs.z],qr(t,pi,mi,gi,Ns))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,sn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(sn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Sn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Sn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Sn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Sn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Sn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Sn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Sn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Sn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Sn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const Sn=[new C,new C,new C,new C,new C,new C,new C,new C],sn=new C,Us=new jt,pi=new C,mi=new C,gi=new C,Hn=new C,Gn=new C,Qn=new C,ss=new C,Ns=new C,Bs=new C,ei=new C;function qr(r,e,t,n,i){for(let s=0,a=r.length-3;s<=a;s+=3){ei.fromArray(r,s);const o=i.x*Math.abs(ei.x)+i.y*Math.abs(ei.y)+i.z*Math.abs(ei.z),l=e.dot(ei),c=t.dot(ei),h=n.dot(ei);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}const $u=new jt,rs=new C,$r=new C;class yn{constructor(e=new C,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):$u.setFromPoints(e).getCenter(n);let i=0;for(let s=0,a=e.length;s<a;s++)i=Math.max(i,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;rs.subVectors(e,this.center);const t=rs.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(rs,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):($r.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(rs.copy(e.center).add($r)),this.expandByPoint(rs.copy(e.center).sub($r))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Tn=new C,Yr=new C,Fs=new C,Vn=new C,Kr=new C,Os=new C,jr=new C;class Ps{constructor(e=new C,t=new C(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Tn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Tn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Tn.copy(this.origin).addScaledVector(this.direction,t),Tn.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){Yr.copy(e).add(t).multiplyScalar(.5),Fs.copy(t).sub(e).normalize(),Vn.copy(this.origin).sub(Yr);const s=e.distanceTo(t)*.5,a=-this.direction.dot(Fs),o=Vn.dot(this.direction),l=-Vn.dot(Fs),c=Vn.lengthSq(),h=Math.abs(1-a*a);let u,f,d,g;if(h>0)if(u=a*l-o,f=a*o-l,g=s*h,u>=0)if(f>=-g)if(f<=g){const v=1/h;u*=v,f*=v,d=u*(u+a*f+2*o)+f*(a*u+f+2*l)+c}else f=s,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;else f=-s,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;else f<=-g?(u=Math.max(0,-(-a*s+o)),f=u>0?-s:Math.min(Math.max(-s,-l),s),d=-u*u+f*(f+2*l)+c):f<=g?(u=0,f=Math.min(Math.max(-s,-l),s),d=f*(f+2*l)+c):(u=Math.max(0,-(a*s+o)),f=u>0?s:Math.min(Math.max(-s,-l),s),d=-u*u+f*(f+2*l)+c);else f=a>0?-s:s,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(Yr).addScaledVector(Fs,f),d}intersectSphere(e,t){Tn.subVectors(e.center,this.origin);const n=Tn.dot(this.direction),i=Tn.dot(Tn)-n*n,s=e.radius*e.radius;if(i>s)return null;const a=Math.sqrt(s-i),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,s,a,o,l;const c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(e.min.x-f.x)*c,i=(e.max.x-f.x)*c):(n=(e.max.x-f.x)*c,i=(e.min.x-f.x)*c),h>=0?(s=(e.min.y-f.y)*h,a=(e.max.y-f.y)*h):(s=(e.max.y-f.y)*h,a=(e.min.y-f.y)*h),n>a||s>i||((s>n||isNaN(n))&&(n=s),(a<i||isNaN(i))&&(i=a),u>=0?(o=(e.min.z-f.z)*u,l=(e.max.z-f.z)*u):(o=(e.max.z-f.z)*u,l=(e.min.z-f.z)*u),n>l||o>i)||((o>n||n!==n)&&(n=o),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,Tn)!==null}intersectTriangle(e,t,n,i,s){Kr.subVectors(t,e),Os.subVectors(n,e),jr.crossVectors(Kr,Os);let a=this.direction.dot(jr),o;if(a>0){if(i)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Vn.subVectors(this.origin,e);const l=o*this.direction.dot(Os.crossVectors(Vn,Os));if(l<0)return null;const c=o*this.direction.dot(Kr.cross(Vn));if(c<0||l+c>a)return null;const h=-o*Vn.dot(jr);return h<0?null:this.at(h/a,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Be{constructor(e,t,n,i,s,a,o,l,c,h,u,f,d,g,v,p){Be.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,s,a,o,l,c,h,u,f,d,g,v,p)}set(e,t,n,i,s,a,o,l,c,h,u,f,d,g,v,p){const m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=i,m[1]=s,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=h,m[10]=u,m[14]=f,m[3]=d,m[7]=g,m[11]=v,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Be().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,n=e.elements,i=1/vi.setFromMatrixColumn(e,0).length(),s=1/vi.setFromMatrixColumn(e,1).length(),a=1/vi.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,i=e.y,s=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(s),u=Math.sin(s);if(e.order==="XYZ"){const f=a*h,d=a*u,g=o*h,v=o*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=d+g*c,t[5]=f-v*c,t[9]=-o*l,t[2]=v-f*c,t[6]=g+d*c,t[10]=a*l}else if(e.order==="YXZ"){const f=l*h,d=l*u,g=c*h,v=c*u;t[0]=f+v*o,t[4]=g*o-d,t[8]=a*c,t[1]=a*u,t[5]=a*h,t[9]=-o,t[2]=d*o-g,t[6]=v+f*o,t[10]=a*l}else if(e.order==="ZXY"){const f=l*h,d=l*u,g=c*h,v=c*u;t[0]=f-v*o,t[4]=-a*u,t[8]=g+d*o,t[1]=d+g*o,t[5]=a*h,t[9]=v-f*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){const f=a*h,d=a*u,g=o*h,v=o*u;t[0]=l*h,t[4]=g*c-d,t[8]=f*c+v,t[1]=l*u,t[5]=v*c+f,t[9]=d*c-g,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){const f=a*l,d=a*c,g=o*l,v=o*c;t[0]=l*h,t[4]=v-f*u,t[8]=g*u+d,t[1]=u,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=d*u+g,t[10]=f-v*u}else if(e.order==="XZY"){const f=a*l,d=a*c,g=o*l,v=o*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=f*u+v,t[5]=a*h,t[9]=d*u-g,t[2]=g*u-d,t[6]=o*h,t[10]=v*u+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Yu,e,Ku)}lookAt(e,t,n){const i=this.elements;return Yt.subVectors(e,t),Yt.lengthSq()===0&&(Yt.z=1),Yt.normalize(),Wn.crossVectors(n,Yt),Wn.lengthSq()===0&&(Math.abs(n.z)===1?Yt.x+=1e-4:Yt.z+=1e-4,Yt.normalize(),Wn.crossVectors(n,Yt)),Wn.normalize(),ks.crossVectors(Yt,Wn),i[0]=Wn.x,i[4]=ks.x,i[8]=Yt.x,i[1]=Wn.y,i[5]=ks.y,i[9]=Yt.y,i[2]=Wn.z,i[6]=ks.z,i[10]=Yt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,i=t.elements,s=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],f=n[9],d=n[13],g=n[2],v=n[6],p=n[10],m=n[14],y=n[3],x=n[7],T=n[11],I=n[15],R=i[0],S=i[4],P=i[8],N=i[12],_=i[1],M=i[5],B=i[9],U=i[13],z=i[2],Y=i[6],W=i[10],Z=i[14],$=i[3],ue=i[7],de=i[11],Se=i[15];return s[0]=a*R+o*_+l*z+c*$,s[4]=a*S+o*M+l*Y+c*ue,s[8]=a*P+o*B+l*W+c*de,s[12]=a*N+o*U+l*Z+c*Se,s[1]=h*R+u*_+f*z+d*$,s[5]=h*S+u*M+f*Y+d*ue,s[9]=h*P+u*B+f*W+d*de,s[13]=h*N+u*U+f*Z+d*Se,s[2]=g*R+v*_+p*z+m*$,s[6]=g*S+v*M+p*Y+m*ue,s[10]=g*P+v*B+p*W+m*de,s[14]=g*N+v*U+p*Z+m*Se,s[3]=y*R+x*_+T*z+I*$,s[7]=y*S+x*M+T*Y+I*ue,s[11]=y*P+x*B+T*W+I*de,s[15]=y*N+x*U+T*Z+I*Se,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],i=e[8],s=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],u=e[6],f=e[10],d=e[14],g=e[3],v=e[7],p=e[11],m=e[15];return g*(+s*l*u-i*c*u-s*o*f+n*c*f+i*o*d-n*l*d)+v*(+t*l*d-t*c*f+s*a*f-i*a*d+i*c*h-s*l*h)+p*(+t*c*u-t*o*d-s*a*u+n*a*d+s*o*h-n*c*h)+m*(-i*o*h-t*l*u+t*o*f+i*a*u-n*a*f+n*l*h)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=e[9],f=e[10],d=e[11],g=e[12],v=e[13],p=e[14],m=e[15],y=u*p*c-v*f*c+v*l*d-o*p*d-u*l*m+o*f*m,x=g*f*c-h*p*c-g*l*d+a*p*d+h*l*m-a*f*m,T=h*v*c-g*u*c+g*o*d-a*v*d-h*o*m+a*u*m,I=g*u*l-h*v*l-g*o*f+a*v*f+h*o*p-a*u*p,R=t*y+n*x+i*T+s*I;if(R===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const S=1/R;return e[0]=y*S,e[1]=(v*f*s-u*p*s-v*i*d+n*p*d+u*i*m-n*f*m)*S,e[2]=(o*p*s-v*l*s+v*i*c-n*p*c-o*i*m+n*l*m)*S,e[3]=(u*l*s-o*f*s-u*i*c+n*f*c+o*i*d-n*l*d)*S,e[4]=x*S,e[5]=(h*p*s-g*f*s+g*i*d-t*p*d-h*i*m+t*f*m)*S,e[6]=(g*l*s-a*p*s-g*i*c+t*p*c+a*i*m-t*l*m)*S,e[7]=(a*f*s-h*l*s+h*i*c-t*f*c-a*i*d+t*l*d)*S,e[8]=T*S,e[9]=(g*u*s-h*v*s-g*n*d+t*v*d+h*n*m-t*u*m)*S,e[10]=(a*v*s-g*o*s+g*n*c-t*v*c-a*n*m+t*o*m)*S,e[11]=(h*o*s-a*u*s-h*n*c+t*u*c+a*n*d-t*o*d)*S,e[12]=I*S,e[13]=(h*v*i-g*u*i+g*n*f-t*v*f-h*n*p+t*u*p)*S,e[14]=(g*o*i-a*v*i-g*n*l+t*v*l+a*n*p-t*o*p)*S,e[15]=(a*u*i-h*o*i+h*n*l-t*u*l-a*n*f+t*o*f)*S,this}scale(e){const t=this.elements,n=e.x,i=e.y,s=e.z;return t[0]*=n,t[4]*=i,t[8]*=s,t[1]*=n,t[5]*=i,t[9]*=s,t[2]*=n,t[6]*=i,t[10]*=s,t[3]*=n,t[7]*=i,t[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),i=Math.sin(t),s=1-n,a=e.x,o=e.y,l=e.z,c=s*a,h=s*o;return this.set(c*a+n,c*o-i*l,c*l+i*o,0,c*o+i*l,h*o+n,h*l-i*a,0,c*l-i*o,h*l+i*a,s*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,s,a){return this.set(1,n,s,0,e,1,a,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){const i=this.elements,s=t._x,a=t._y,o=t._z,l=t._w,c=s+s,h=a+a,u=o+o,f=s*c,d=s*h,g=s*u,v=a*h,p=a*u,m=o*u,y=l*c,x=l*h,T=l*u,I=n.x,R=n.y,S=n.z;return i[0]=(1-(v+m))*I,i[1]=(d+T)*I,i[2]=(g-x)*I,i[3]=0,i[4]=(d-T)*R,i[5]=(1-(f+m))*R,i[6]=(p+y)*R,i[7]=0,i[8]=(g+x)*S,i[9]=(p-y)*S,i[10]=(1-(f+v))*S,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){const i=this.elements;let s=vi.set(i[0],i[1],i[2]).length();const a=vi.set(i[4],i[5],i[6]).length(),o=vi.set(i[8],i[9],i[10]).length();this.determinant()<0&&(s=-s),e.x=i[12],e.y=i[13],e.z=i[14],rn.copy(this);const c=1/s,h=1/a,u=1/o;return rn.elements[0]*=c,rn.elements[1]*=c,rn.elements[2]*=c,rn.elements[4]*=h,rn.elements[5]*=h,rn.elements[6]*=h,rn.elements[8]*=u,rn.elements[9]*=u,rn.elements[10]*=u,t.setFromRotationMatrix(rn),n.x=s,n.y=a,n.z=o,this}makePerspective(e,t,n,i,s,a,o=Dn){const l=this.elements,c=2*s/(t-e),h=2*s/(n-i),u=(t+e)/(t-e),f=(n+i)/(n-i);let d,g;if(o===Dn)d=-(a+s)/(a-s),g=-2*a*s/(a-s);else if(o===Tr)d=-a/(a-s),g=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=d,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,i,s,a,o=Dn){const l=this.elements,c=1/(t-e),h=1/(n-i),u=1/(a-s),f=(t+e)*c,d=(n+i)*h;let g,v;if(o===Dn)g=(a+s)*u,v=-2*u;else if(o===Tr)g=s*u,v=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-f,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-d,l[2]=0,l[6]=0,l[10]=v,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}const vi=new C,rn=new Be,Yu=new C(0,0,0),Ku=new C(1,1,1),Wn=new C,ks=new C,Yt=new C,fl=new Be,pl=new kn;class _n{constructor(e=0,t=0,n=0,i=_n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const i=e.elements,s=i[0],a=i[4],o=i[8],l=i[1],c=i[5],h=i[9],u=i[2],f=i[6],d=i[10];switch(t){case"XYZ":this._y=Math.asin(Ut(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ut(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(Ut(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-Ut(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Ut(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-Ut(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return fl.makeRotationFromQuaternion(e),this.setFromRotationMatrix(fl,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return pl.setFromEuler(this),this.setFromQuaternion(pl,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}_n.DEFAULT_ORDER="XYZ";class Lo{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let ju=0;const ml=new C,_i=new kn,wn=new Be,zs=new C,as=new C,Zu=new C,Ju=new kn,gl=new C(1,0,0),vl=new C(0,1,0),_l=new C(0,0,1),yl={type:"added"},Qu={type:"removed"},yi={type:"childadded",child:null},Zr={type:"childremoved",child:null};class pt extends Zi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ju++}),this.uuid=dn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=pt.DEFAULT_UP.clone();const e=new C,t=new _n,n=new kn,i=new C(1,1,1);function s(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Be},normalMatrix:{value:new ze}}),this.matrix=new Be,this.matrixWorld=new Be,this.matrixAutoUpdate=pt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=pt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Lo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return _i.setFromAxisAngle(e,t),this.quaternion.multiply(_i),this}rotateOnWorldAxis(e,t){return _i.setFromAxisAngle(e,t),this.quaternion.premultiply(_i),this}rotateX(e){return this.rotateOnAxis(gl,e)}rotateY(e){return this.rotateOnAxis(vl,e)}rotateZ(e){return this.rotateOnAxis(_l,e)}translateOnAxis(e,t){return ml.copy(e).applyQuaternion(this.quaternion),this.position.add(ml.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(gl,e)}translateY(e){return this.translateOnAxis(vl,e)}translateZ(e){return this.translateOnAxis(_l,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(wn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?zs.copy(e):zs.set(e,t,n);const i=this.parent;this.updateWorldMatrix(!0,!1),as.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?wn.lookAt(as,zs,this.up):wn.lookAt(zs,as,this.up),this.quaternion.setFromRotationMatrix(wn),i&&(wn.extractRotation(i.matrixWorld),_i.setFromRotationMatrix(wn),this.quaternion.premultiply(_i.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(yl),yi.child=e,this.dispatchEvent(yi),yi.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Qu),Zr.child=e,this.dispatchEvent(Zr),Zr.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),wn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),wn.multiply(e.parent.matrixWorld)),e.applyMatrix4(wn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(yl),yi.child=e,this.dispatchEvent(yi),yi.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){const a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const i=this.children;for(let s=0,a=i.length;s<a;s++)i[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(as,e,Zu),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(as,Ju,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){const n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const i=this.children;for(let s=0,a=i.length;s<a;s++)i[s].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const u=l[c];s(e.shapes,u)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(s(e.materials,this.material[l]));i.material=o}else i.material=s(e.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];i.animations.push(s(e.animations,l))}}if(t){const o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),u=a(e.shapes),f=a(e.skeletons),d=a(e.animations),g=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),g.length>0&&(n.nodes=g)}return n.object=i,n;function a(o){const l=[];for(const c in o){const h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const i=e.children[n];this.add(i.clone())}return this}}pt.DEFAULT_UP=new C(0,1,0);pt.DEFAULT_MATRIX_AUTO_UPDATE=!0;pt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const an=new C,En=new C,Jr=new C,An=new C,xi=new C,Mi=new C,xl=new C,Qr=new C,ea=new C,ta=new C,na=new Je,ia=new Je,sa=new Je;class en{constructor(e=new C,t=new C,n=new C){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),an.subVectors(e,t),i.cross(an);const s=i.lengthSq();return s>0?i.multiplyScalar(1/Math.sqrt(s)):i.set(0,0,0)}static getBarycoord(e,t,n,i,s){an.subVectors(i,t),En.subVectors(n,t),Jr.subVectors(e,t);const a=an.dot(an),o=an.dot(En),l=an.dot(Jr),c=En.dot(En),h=En.dot(Jr),u=a*c-o*o;if(u===0)return s.set(0,0,0),null;const f=1/u,d=(c*l-o*h)*f,g=(a*h-o*l)*f;return s.set(1-d-g,g,d)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,An)===null?!1:An.x>=0&&An.y>=0&&An.x+An.y<=1}static getInterpolation(e,t,n,i,s,a,o,l){return this.getBarycoord(e,t,n,i,An)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,An.x),l.addScaledVector(a,An.y),l.addScaledVector(o,An.z),l)}static getInterpolatedAttribute(e,t,n,i,s,a){return na.setScalar(0),ia.setScalar(0),sa.setScalar(0),na.fromBufferAttribute(e,t),ia.fromBufferAttribute(e,n),sa.fromBufferAttribute(e,i),a.setScalar(0),a.addScaledVector(na,s.x),a.addScaledVector(ia,s.y),a.addScaledVector(sa,s.z),a}static isFrontFacing(e,t,n,i){return an.subVectors(n,t),En.subVectors(e,t),an.cross(En).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return an.subVectors(this.c,this.b),En.subVectors(this.a,this.b),an.cross(En).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return en.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return en.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,s){return en.getInterpolation(e,this.a,this.b,this.c,t,n,i,s)}containsPoint(e){return en.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return en.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,i=this.b,s=this.c;let a,o;xi.subVectors(i,n),Mi.subVectors(s,n),Qr.subVectors(e,n);const l=xi.dot(Qr),c=Mi.dot(Qr);if(l<=0&&c<=0)return t.copy(n);ea.subVectors(e,i);const h=xi.dot(ea),u=Mi.dot(ea);if(h>=0&&u<=h)return t.copy(i);const f=l*u-h*c;if(f<=0&&l>=0&&h<=0)return a=l/(l-h),t.copy(n).addScaledVector(xi,a);ta.subVectors(e,s);const d=xi.dot(ta),g=Mi.dot(ta);if(g>=0&&d<=g)return t.copy(s);const v=d*c-l*g;if(v<=0&&c>=0&&g<=0)return o=c/(c-g),t.copy(n).addScaledVector(Mi,o);const p=h*g-d*u;if(p<=0&&u-h>=0&&d-g>=0)return xl.subVectors(s,i),o=(u-h)/(u-h+(d-g)),t.copy(i).addScaledVector(xl,o);const m=1/(p+v+f);return a=v*m,o=f*m,t.copy(n).addScaledVector(xi,a).addScaledVector(Mi,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const nh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Xn={h:0,s:0,l:0},Hs={h:0,s:0,l:0};function ra(r,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?r+(e-r)*6*t:t<1/2?e:t<2/3?r+(e-r)*6*(2/3-t):r}class ye{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Dt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,$e.toWorkingColorSpace(this,t),this}setRGB(e,t,n,i=$e.workingColorSpace){return this.r=e,this.g=t,this.b=n,$e.toWorkingColorSpace(this,i),this}setHSL(e,t,n,i=$e.workingColorSpace){if(e=Po(e,1),t=Ut(t,0,1),n=Ut(n,0,1),t===0)this.r=this.g=this.b=n;else{const s=n<=.5?n*(1+t):n+t-n*t,a=2*n-s;this.r=ra(a,s,e+1/3),this.g=ra(a,s,e),this.b=ra(a,s,e-1/3)}return $e.toWorkingColorSpace(this,i),this}setStyle(e,t=Dt){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=i[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Dt){const n=nh[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Fi(e.r),this.g=Fi(e.g),this.b=Fi(e.b),this}copyLinearToSRGB(e){return this.r=Vr(e.r),this.g=Vr(e.g),this.b=Vr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Dt){return $e.fromWorkingColorSpace(It.copy(this),e),Math.round(Ut(It.r*255,0,255))*65536+Math.round(Ut(It.g*255,0,255))*256+Math.round(Ut(It.b*255,0,255))}getHexString(e=Dt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=$e.workingColorSpace){$e.fromWorkingColorSpace(It.copy(this),t);const n=It.r,i=It.g,s=It.b,a=Math.max(n,i,s),o=Math.min(n,i,s);let l,c;const h=(o+a)/2;if(o===a)l=0,c=0;else{const u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(i-s)/u+(i<s?6:0);break;case i:l=(s-n)/u+2;break;case s:l=(n-i)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=$e.workingColorSpace){return $e.fromWorkingColorSpace(It.copy(this),t),e.r=It.r,e.g=It.g,e.b=It.b,e}getStyle(e=Dt){$e.fromWorkingColorSpace(It.copy(this),e);const t=It.r,n=It.g,i=It.b;return e!==Dt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(Xn),this.setHSL(Xn.h+e,Xn.s+t,Xn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Xn),e.getHSL(Hs);const n=xs(Xn.h,Hs.h,t),i=xs(Xn.s,Hs.s,t),s=xs(Xn.l,Hs.l,t);return this.setHSL(n,i,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,i=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*i,this.g=s[1]*t+s[4]*n+s[7]*i,this.b=s[2]*t+s[5]*n+s[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const It=new ye;ye.NAMES=nh;let ed=0;class pn extends Zi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ed++}),this.uuid=dn(),this.name="",this.type="Material",this.blending=Ni,this.side=Fn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Aa,this.blendDst=Ra,this.blendEquation=li,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ye(0,0,0),this.blendAlpha=0,this.depthFunc=zi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=al,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=di,this.stencilZFail=di,this.stencilZPass=di,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const i=this[t];if(i===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Ni&&(n.blending=this.blending),this.side!==Fn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Aa&&(n.blendSrc=this.blendSrc),this.blendDst!==Ra&&(n.blendDst=this.blendDst),this.blendEquation!==li&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==zi&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==al&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==di&&(n.stencilFail=this.stencilFail),this.stencilZFail!==di&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==di&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(s){const a=[];for(const o in s){const l=s[o];delete l.metadata,a.push(l)}return a}if(t){const s=i(e.textures),a=i(e.images);s.length>0&&(n.textures=s),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const i=t.length;n=new Array(i);for(let s=0;s!==i;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Ae extends pn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ye(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new _n,this.combine=Dc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const yt=new C,Gs=new Me;class Ht{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=uo,this.updateRanges=[],this.gpuType=hn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Gs.fromBufferAttribute(this,t),Gs.applyMatrix3(e),this.setXY(t,Gs.x,Gs.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)yt.fromBufferAttribute(this,t),yt.applyMatrix3(e),this.setXYZ(t,yt.x,yt.y,yt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)yt.fromBufferAttribute(this,t),yt.applyMatrix4(e),this.setXYZ(t,yt.x,yt.y,yt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)yt.fromBufferAttribute(this,t),yt.applyNormalMatrix(e),this.setXYZ(t,yt.x,yt.y,yt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)yt.fromBufferAttribute(this,t),yt.transformDirection(e),this.setXYZ(t,yt.x,yt.y,yt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=ln(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=it(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=ln(t,this.array)),t}setX(e,t){return this.normalized&&(t=it(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=ln(t,this.array)),t}setY(e,t){return this.normalized&&(t=it(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=ln(t,this.array)),t}setZ(e,t){return this.normalized&&(t=it(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=ln(t,this.array)),t}setW(e,t){return this.normalized&&(t=it(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=it(t,this.array),n=it(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=it(t,this.array),n=it(n,this.array),i=it(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,s){return e*=this.itemSize,this.normalized&&(t=it(t,this.array),n=it(n,this.array),i=it(i,this.array),s=it(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==uo&&(e.usage=this.usage),e}}class ih extends Ht{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class sh extends Ht{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class ht extends Ht{constructor(e,t,n){super(new Float32Array(e),t,n)}}let td=0;const Jt=new Be,aa=new pt,bi=new C,Kt=new jt,os=new jt,wt=new C;class Et extends Zi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:td++}),this.uuid=dn(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Qc(e)?sh:ih)(e,1):this.index=e,this}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const s=new ze().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Jt.makeRotationFromQuaternion(e),this.applyMatrix4(Jt),this}rotateX(e){return Jt.makeRotationX(e),this.applyMatrix4(Jt),this}rotateY(e){return Jt.makeRotationY(e),this.applyMatrix4(Jt),this}rotateZ(e){return Jt.makeRotationZ(e),this.applyMatrix4(Jt),this}translate(e,t,n){return Jt.makeTranslation(e,t,n),this.applyMatrix4(Jt),this}scale(e,t,n){return Jt.makeScale(e,t,n),this.applyMatrix4(Jt),this}lookAt(e){return aa.lookAt(e),aa.updateMatrix(),this.applyMatrix4(aa.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(bi).negate(),this.translate(bi.x,bi.y,bi.z),this}setFromPoints(e){const t=[];for(let n=0,i=e.length;n<i;n++){const s=e[n];t.push(s.x,s.y,s.z||0)}return this.setAttribute("position",new ht(t,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new jt);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new C(-1/0,-1/0,-1/0),new C(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){const s=t[n];Kt.setFromBufferAttribute(s),this.morphTargetsRelative?(wt.addVectors(this.boundingBox.min,Kt.min),this.boundingBox.expandByPoint(wt),wt.addVectors(this.boundingBox.max,Kt.max),this.boundingBox.expandByPoint(wt)):(this.boundingBox.expandByPoint(Kt.min),this.boundingBox.expandByPoint(Kt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new yn);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new C,1/0);return}if(e){const n=this.boundingSphere.center;if(Kt.setFromBufferAttribute(e),t)for(let s=0,a=t.length;s<a;s++){const o=t[s];os.setFromBufferAttribute(o),this.morphTargetsRelative?(wt.addVectors(Kt.min,os.min),Kt.expandByPoint(wt),wt.addVectors(Kt.max,os.max),Kt.expandByPoint(wt)):(Kt.expandByPoint(os.min),Kt.expandByPoint(os.max))}Kt.getCenter(n);let i=0;for(let s=0,a=e.count;s<a;s++)wt.fromBufferAttribute(e,s),i=Math.max(i,n.distanceToSquared(wt));if(t)for(let s=0,a=t.length;s<a;s++){const o=t[s],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)wt.fromBufferAttribute(o,c),l&&(bi.fromBufferAttribute(e,c),wt.add(bi)),i=Math.max(i,n.distanceToSquared(wt))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,i=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ht(new Float32Array(4*n.count),4));const a=this.getAttribute("tangent"),o=[],l=[];for(let P=0;P<n.count;P++)o[P]=new C,l[P]=new C;const c=new C,h=new C,u=new C,f=new Me,d=new Me,g=new Me,v=new C,p=new C;function m(P,N,_){c.fromBufferAttribute(n,P),h.fromBufferAttribute(n,N),u.fromBufferAttribute(n,_),f.fromBufferAttribute(s,P),d.fromBufferAttribute(s,N),g.fromBufferAttribute(s,_),h.sub(c),u.sub(c),d.sub(f),g.sub(f);const M=1/(d.x*g.y-g.x*d.y);isFinite(M)&&(v.copy(h).multiplyScalar(g.y).addScaledVector(u,-d.y).multiplyScalar(M),p.copy(u).multiplyScalar(d.x).addScaledVector(h,-g.x).multiplyScalar(M),o[P].add(v),o[N].add(v),o[_].add(v),l[P].add(p),l[N].add(p),l[_].add(p))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let P=0,N=y.length;P<N;++P){const _=y[P],M=_.start,B=_.count;for(let U=M,z=M+B;U<z;U+=3)m(e.getX(U+0),e.getX(U+1),e.getX(U+2))}const x=new C,T=new C,I=new C,R=new C;function S(P){I.fromBufferAttribute(i,P),R.copy(I);const N=o[P];x.copy(N),x.sub(I.multiplyScalar(I.dot(N))).normalize(),T.crossVectors(R,N);const M=T.dot(l[P])<0?-1:1;a.setXYZW(P,x.x,x.y,x.z,M)}for(let P=0,N=y.length;P<N;++P){const _=y[P],M=_.start,B=_.count;for(let U=M,z=M+B;U<z;U+=3)S(e.getX(U+0)),S(e.getX(U+1)),S(e.getX(U+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Ht(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);const i=new C,s=new C,a=new C,o=new C,l=new C,c=new C,h=new C,u=new C;if(e)for(let f=0,d=e.count;f<d;f+=3){const g=e.getX(f+0),v=e.getX(f+1),p=e.getX(f+2);i.fromBufferAttribute(t,g),s.fromBufferAttribute(t,v),a.fromBufferAttribute(t,p),h.subVectors(a,s),u.subVectors(i,s),h.cross(u),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,p),o.add(h),l.add(h),c.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let f=0,d=t.count;f<d;f+=3)i.fromBufferAttribute(t,f+0),s.fromBufferAttribute(t,f+1),a.fromBufferAttribute(t,f+2),h.subVectors(a,s),u.subVectors(i,s),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)wt.fromBufferAttribute(e,t),wt.normalize(),e.setXYZ(t,wt.x,wt.y,wt.z)}toNonIndexed(){function e(o,l){const c=o.array,h=o.itemSize,u=o.normalized,f=new c.constructor(l.length*h);let d=0,g=0;for(let v=0,p=l.length;v<p;v++){o.isInterleavedBufferAttribute?d=l[v]*o.data.stride+o.offset:d=l[v]*h;for(let m=0;m<h;m++)f[g++]=c[d++]}return new Ht(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Et,n=this.index.array,i=this.attributes;for(const o in i){const l=i[o],c=e(l,n);t.setAttribute(o,c)}const s=this.morphAttributes;for(const o in s){const l=[],c=s[o];for(let h=0,u=c.length;h<u;h++){const f=c[h],d=e(f,n);l.push(d)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const l in n){const c=n[l];e.data.attributes[l]=c.toJSON(e.data)}const i={};let s=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){const d=c[u];h.push(d.toJSON(e.data))}h.length>0&&(i[l]=h,s=!0)}s&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone(t));const i=e.attributes;for(const c in i){const h=i[c];this.setAttribute(c,h.clone(t))}const s=e.morphAttributes;for(const c in s){const h=[],u=s[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let c=0,h=a.length;c<h;c++){const u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Ml=new Be,ti=new Ps,Vs=new yn,bl=new C,Ws=new C,Xs=new C,qs=new C,oa=new C,$s=new C,Sl=new C,Ys=new C;class L extends pt{constructor(e=new Et,t=new Ae){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=i.length;s<a;s++){const o=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(e,t){const n=this.geometry,i=n.attributes.position,s=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(i,e);const o=this.morphTargetInfluences;if(s&&o){$s.set(0,0,0);for(let l=0,c=s.length;l<c;l++){const h=o[l],u=s[l];h!==0&&(oa.fromBufferAttribute(u,e),a?$s.addScaledVector(oa,h):$s.addScaledVector(oa.sub(t),h))}t.add($s)}return t}raycast(e,t){const n=this.geometry,i=this.material,s=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Vs.copy(n.boundingSphere),Vs.applyMatrix4(s),ti.copy(e.ray).recast(e.near),!(Vs.containsPoint(ti.origin)===!1&&(ti.intersectSphere(Vs,bl)===null||ti.origin.distanceToSquared(bl)>(e.far-e.near)**2))&&(Ml.copy(s).invert(),ti.copy(e.ray).applyMatrix4(Ml),!(n.boundingBox!==null&&ti.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,ti)))}_computeIntersections(e,t,n){let i;const s=this.geometry,a=this.material,o=s.index,l=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,u=s.attributes.normal,f=s.groups,d=s.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,v=f.length;g<v;g++){const p=f[g],m=a[p.materialIndex],y=Math.max(p.start,d.start),x=Math.min(o.count,Math.min(p.start+p.count,d.start+d.count));for(let T=y,I=x;T<I;T+=3){const R=o.getX(T),S=o.getX(T+1),P=o.getX(T+2);i=Ks(this,m,e,n,c,h,u,R,S,P),i&&(i.faceIndex=Math.floor(T/3),i.face.materialIndex=p.materialIndex,t.push(i))}}else{const g=Math.max(0,d.start),v=Math.min(o.count,d.start+d.count);for(let p=g,m=v;p<m;p+=3){const y=o.getX(p),x=o.getX(p+1),T=o.getX(p+2);i=Ks(this,a,e,n,c,h,u,y,x,T),i&&(i.faceIndex=Math.floor(p/3),t.push(i))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,v=f.length;g<v;g++){const p=f[g],m=a[p.materialIndex],y=Math.max(p.start,d.start),x=Math.min(l.count,Math.min(p.start+p.count,d.start+d.count));for(let T=y,I=x;T<I;T+=3){const R=T,S=T+1,P=T+2;i=Ks(this,m,e,n,c,h,u,R,S,P),i&&(i.faceIndex=Math.floor(T/3),i.face.materialIndex=p.materialIndex,t.push(i))}}else{const g=Math.max(0,d.start),v=Math.min(l.count,d.start+d.count);for(let p=g,m=v;p<m;p+=3){const y=p,x=p+1,T=p+2;i=Ks(this,a,e,n,c,h,u,y,x,T),i&&(i.faceIndex=Math.floor(p/3),t.push(i))}}}}function nd(r,e,t,n,i,s,a,o){let l;if(e.side===xt?l=n.intersectTriangle(a,s,i,!0,o):l=n.intersectTriangle(i,s,a,e.side===Fn,o),l===null)return null;Ys.copy(o),Ys.applyMatrix4(r.matrixWorld);const c=t.ray.origin.distanceTo(Ys);return c<t.near||c>t.far?null:{distance:c,point:Ys.clone(),object:r}}function Ks(r,e,t,n,i,s,a,o,l,c){r.getVertexPosition(o,Ws),r.getVertexPosition(l,Xs),r.getVertexPosition(c,qs);const h=nd(r,e,t,n,Ws,Xs,qs,Sl);if(h){const u=new C;en.getBarycoord(Sl,Ws,Xs,qs,u),i&&(h.uv=en.getInterpolatedAttribute(i,o,l,c,u,new Me)),s&&(h.uv1=en.getInterpolatedAttribute(s,o,l,c,u,new Me)),a&&(h.normal=en.getInterpolatedAttribute(a,o,l,c,u,new C),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const f={a:o,b:l,c,normal:new C,materialIndex:0};en.getNormal(Ws,Xs,qs,f.normal),h.face=f,h.barycoord=u}return h}class ae extends Et{constructor(e=1,t=1,n=1,i=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:s,depthSegments:a};const o=this;i=Math.floor(i),s=Math.floor(s),a=Math.floor(a);const l=[],c=[],h=[],u=[];let f=0,d=0;g("z","y","x",-1,-1,n,t,e,a,s,0),g("z","y","x",1,-1,n,t,-e,a,s,1),g("x","z","y",1,1,e,n,t,i,a,2),g("x","z","y",1,-1,e,n,-t,i,a,3),g("x","y","z",1,-1,e,t,n,i,s,4),g("x","y","z",-1,-1,e,t,-n,i,s,5),this.setIndex(l),this.setAttribute("position",new ht(c,3)),this.setAttribute("normal",new ht(h,3)),this.setAttribute("uv",new ht(u,2));function g(v,p,m,y,x,T,I,R,S,P,N){const _=T/S,M=I/P,B=T/2,U=I/2,z=R/2,Y=S+1,W=P+1;let Z=0,$=0;const ue=new C;for(let de=0;de<W;de++){const Se=de*M-U;for(let je=0;je<Y;je++){const tt=je*_-B;ue[v]=tt*y,ue[p]=Se*x,ue[m]=z,c.push(ue.x,ue.y,ue.z),ue[v]=0,ue[p]=0,ue[m]=R>0?1:-1,h.push(ue.x,ue.y,ue.z),u.push(je/S),u.push(1-de/P),Z+=1}}for(let de=0;de<P;de++)for(let Se=0;Se<S;Se++){const je=f+Se+Y*de,tt=f+Se+Y*(de+1),K=f+(Se+1)+Y*(de+1),te=f+(Se+1)+Y*de;l.push(je,tt,te),l.push(tt,K,te),$+=6}o.addGroup(d,$,N),d+=$,f+=Z}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ae(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function qi(r){const e={};for(const t in r){e[t]={};for(const n in r[t]){const i=r[t][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone():Array.isArray(i)?e[t][n]=i.slice():e[t][n]=i}}return e}function Ft(r){const e={};for(let t=0;t<r.length;t++){const n=qi(r[t]);for(const i in n)e[i]=n[i]}return e}function id(r){const e=[];for(let t=0;t<r.length;t++)e.push(r[t].clone());return e}function rh(r){const e=r.getRenderTarget();return e===null?r.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:$e.workingColorSpace}const As={clone:qi,merge:Ft};var sd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,rd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class zt extends pn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=sd,this.fragmentShader=rd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=qi(e.uniforms),this.uniformsGroups=id(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const i in this.uniforms){const a=this.uniforms[i].value;a&&a.isTexture?t.uniforms[i]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[i]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[i]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[i]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[i]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[i]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[i]={type:"m4",value:a.toArray()}:t.uniforms[i]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}}class ah extends pt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Be,this.projectionMatrix=new Be,this.projectionMatrixInverse=new Be,this.coordinateSystem=Dn}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const qn=new C,Tl=new Me,wl=new Me;class Ct extends ah{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Xi*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(ys*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Xi*2*Math.atan(Math.tan(ys*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){qn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(qn.x,qn.y).multiplyScalar(-e/qn.z),qn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(qn.x,qn.y).multiplyScalar(-e/qn.z)}getViewSize(e,t){return this.getViewBounds(e,Tl,wl),t.subVectors(wl,Tl)}setViewOffset(e,t,n,i,s,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(ys*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,s=-.5*i;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;s+=a.offsetX*i/l,t-=a.offsetY*n/c,i*=a.width/l,n*=a.height/c}const o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+i,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const Si=-90,Ti=1;class ad extends pt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new Ct(Si,Ti,e,t);i.layers=this.layers,this.add(i);const s=new Ct(Si,Ti,e,t);s.layers=this.layers,this.add(s);const a=new Ct(Si,Ti,e,t);a.layers=this.layers,this.add(a);const o=new Ct(Si,Ti,e,t);o.layers=this.layers,this.add(o);const l=new Ct(Si,Ti,e,t);l.layers=this.layers,this.add(l);const c=new Ct(Si,Ti,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,i,s,a,o,l]=t;for(const c of t)this.remove(c);if(e===Dn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Tr)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,a,o,l,c,h]=this.children,u=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;const v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,i),e.render(t,s),e.setRenderTarget(n,1,i),e.render(t,a),e.setRenderTarget(n,2,i),e.render(t,o),e.setRenderTarget(n,3,i),e.render(t,l),e.setRenderTarget(n,4,i),e.render(t,c),n.texture.generateMipmaps=v,e.setRenderTarget(n,5,i),e.render(t,h),e.setRenderTarget(u,f,d),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class oh extends bt{constructor(e,t,n,i,s,a,o,l,c,h){e=e!==void 0?e:[],t=t!==void 0?t:Hi,super(e,t,n,i,s,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class od extends fn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new oh(i,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Wt}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new ae(5,5,5),s=new zt({name:"CubemapFromEquirect",uniforms:qi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:xt,blending:Un});s.uniforms.tEquirect.value=t;const a=new L(i,s),o=t.minFilter;return t.minFilter===gn&&(t.minFilter=Wt),new ad(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,n,i){const s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,i);e.setRenderTarget(s)}}const la=new C,ld=new C,cd=new ze;class ai{constructor(e=new C(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const i=la.subVectors(n,t).cross(ld.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const n=e.delta(la),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const s=-(e.start.dot(this.normal)+this.constant)/i;return s<0||s>1?null:t.copy(e.start).addScaledVector(n,s)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||cd.getNormalMatrix(e),i=this.coplanarPoint(la).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const ni=new yn,js=new C;class Io{constructor(e=new ai,t=new ai,n=new ai,i=new ai,s=new ai,a=new ai){this.planes=[e,t,n,i,s,a]}set(e,t,n,i,s,a){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(i),o[4].copy(s),o[5].copy(a),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Dn){const n=this.planes,i=e.elements,s=i[0],a=i[1],o=i[2],l=i[3],c=i[4],h=i[5],u=i[6],f=i[7],d=i[8],g=i[9],v=i[10],p=i[11],m=i[12],y=i[13],x=i[14],T=i[15];if(n[0].setComponents(l-s,f-c,p-d,T-m).normalize(),n[1].setComponents(l+s,f+c,p+d,T+m).normalize(),n[2].setComponents(l+a,f+h,p+g,T+y).normalize(),n[3].setComponents(l-a,f-h,p-g,T-y).normalize(),n[4].setComponents(l-o,f-u,p-v,T-x).normalize(),t===Dn)n[5].setComponents(l+o,f+u,p+v,T+x).normalize();else if(t===Tr)n[5].setComponents(o,u,v,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ni.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ni.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ni)}intersectsSprite(e){return ni.center.set(0,0,0),ni.radius=.7071067811865476,ni.applyMatrix4(e.matrixWorld),this.intersectsSphere(ni)}intersectsSphere(e){const t=this.planes,n=e.center,i=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const i=t[n];if(js.x=i.normal.x>0?e.max.x:e.min.x,js.y=i.normal.y>0?e.max.y:e.min.y,js.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(js)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function lh(){let r=null,e=!1,t=null,n=null;function i(s,a){t(s,a),n=r.requestAnimationFrame(i)}return{start:function(){e!==!0&&t!==null&&(n=r.requestAnimationFrame(i),e=!0)},stop:function(){r.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){r=s}}}function hd(r){const e=new WeakMap;function t(o,l){const c=o.array,h=o.usage,u=c.byteLength,f=r.createBuffer();r.bindBuffer(l,f),r.bufferData(l,c,h),o.onUploadCallback();let d;if(c instanceof Float32Array)d=r.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?d=r.HALF_FLOAT:d=r.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=r.SHORT;else if(c instanceof Uint32Array)d=r.UNSIGNED_INT;else if(c instanceof Int32Array)d=r.INT;else if(c instanceof Int8Array)d=r.BYTE;else if(c instanceof Uint8Array)d=r.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=r.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,l,c){const h=l.array,u=l.updateRanges;if(r.bindBuffer(c,o),u.length===0)r.bufferSubData(c,0,h);else{u.sort((d,g)=>d.start-g.start);let f=0;for(let d=1;d<u.length;d++){const g=u[f],v=u[d];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++f,u[f]=v)}u.length=f+1;for(let d=0,g=u.length;d<g;d++){const v=u[d];r.bufferSubData(c,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=e.get(o);l&&(r.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:i,remove:s,update:a}}class Nt extends Et{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};const s=e/2,a=t/2,o=Math.floor(n),l=Math.floor(i),c=o+1,h=l+1,u=e/o,f=t/l,d=[],g=[],v=[],p=[];for(let m=0;m<h;m++){const y=m*f-a;for(let x=0;x<c;x++){const T=x*u-s;g.push(T,-y,0),v.push(0,0,1),p.push(x/o),p.push(1-m/l)}}for(let m=0;m<l;m++)for(let y=0;y<o;y++){const x=y+c*m,T=y+c*(m+1),I=y+1+c*(m+1),R=y+1+c*m;d.push(x,T,R),d.push(T,I,R)}this.setIndex(d),this.setAttribute("position",new ht(g,3)),this.setAttribute("normal",new ht(v,3)),this.setAttribute("uv",new ht(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Nt(e.width,e.height,e.widthSegments,e.heightSegments)}}var ud=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,dd=`#ifdef USE_ALPHAHASH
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
#endif`,pd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,md=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,gd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,vd=`#ifdef USE_AOMAP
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
#endif`,yd=`#ifdef USE_BATCHING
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
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,xd=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Md=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,bd=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Sd=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Td=`#ifdef USE_IRIDESCENCE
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
#endif`,wd=`#ifdef USE_BUMPMAP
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
#endif`,Ed=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Rd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Cd=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Pd=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Ld=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Id=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Dd=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,Ud=`#define PI 3.141592653589793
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
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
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
} // validated`,Nd=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,Bd=`vec3 transformedNormal = objectNormal;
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
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,Fd=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Od=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,kd=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,zd=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Hd="gl_FragColor = linearToOutputTexel( gl_FragColor );",Gd=`
const mat3 LINEAR_SRGB_TO_LINEAR_DISPLAY_P3 = mat3(
	vec3( 0.8224621, 0.177538, 0.0 ),
	vec3( 0.0331941, 0.9668058, 0.0 ),
	vec3( 0.0170827, 0.0723974, 0.9105199 )
);
const mat3 LINEAR_DISPLAY_P3_TO_LINEAR_SRGB = mat3(
	vec3( 1.2249401, - 0.2249404, 0.0 ),
	vec3( - 0.0420569, 1.0420571, 0.0 ),
	vec3( - 0.0196376, - 0.0786361, 1.0982735 )
);
vec4 LinearSRGBToLinearDisplayP3( in vec4 value ) {
	return vec4( value.rgb * LINEAR_SRGB_TO_LINEAR_DISPLAY_P3, value.a );
}
vec4 LinearDisplayP3ToLinearSRGB( in vec4 value ) {
	return vec4( value.rgb * LINEAR_DISPLAY_P3_TO_LINEAR_SRGB, value.a );
}
vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Vd=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,Wd=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Xd=`#ifdef USE_ENVMAP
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
#endif`,qd=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,$d=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Yd=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Kd=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,jd=`#ifdef USE_FOG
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
}`,Qd=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,ef=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,tf=`varying vec3 vViewPosition;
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
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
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
#endif`,sf=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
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
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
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
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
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
#endif`,hf=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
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
		vec3 iridescenceF0;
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
		float v = 0.5 / ( gv + gl );
		return saturate(v);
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
		float roughness = material.clearcoatRoughness;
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
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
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
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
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
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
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
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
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
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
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
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,uf=`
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
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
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
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,df=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,ff=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,pf=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,mf=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,gf=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,vf=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,_f=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,yf=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,xf=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Mf=`#if defined( USE_POINTS_UV )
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
#endif`,bf=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Sf=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Tf=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,wf=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Ef=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Af=`#ifdef USE_MORPHTARGETS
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
#endif`,Rf=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Cf=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Pf=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Lf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,If=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Df=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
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
#endif`,Nf=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Bf=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Ff=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Of=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,kf=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,zf=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,Hf=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Gf=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Vf=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Wf=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Xf=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,qf=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,$f=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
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
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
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
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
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
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,Yf=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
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
#endif`,Kf=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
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
#endif`,jf=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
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
	#if NUM_POINT_LIGHT_SHADOWS > 0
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
}`,Zf=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Jf=`#ifdef USE_SKINNING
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
#endif`,Qf=`#ifdef USE_SKINNING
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
#endif`,tp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,np=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,ip=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,sp=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,rp=`#ifdef USE_TRANSMISSION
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
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,ap=`#ifdef USE_TRANSMISSION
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
#endif`,op=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,lp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,cp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,hp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const up=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,dp=`uniform sampler2D t2D;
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
}`,fp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,pp=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,mp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,gp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,vp=`#include <common>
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
}`,_p=`#if DEPTH_PACKING == 3200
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
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,yp=`#define DISTANCE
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
}`,xp=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,Mp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,bp=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Sp=`uniform float scale;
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
}`,wp=`#include <common>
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
}`,Ep=`uniform vec3 diffuse;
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
}`,Ap=`#define LAMBERT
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
}`,Rp=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,Cp=`#define MATCAP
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
}`,Pp=`#define MATCAP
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
}`,Lp=`#define NORMAL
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
}`,Ip=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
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
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Dp=`#define PHONG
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
#include <packing>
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
}`,Np=`#define STANDARD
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
}`,Bp=`#define STANDARD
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
#ifdef USE_DISPERSION
	uniform float dispersion;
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
#include <packing>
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
#include <cube_uv_reflection_fragment>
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
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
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
}`,Fp=`#define TOON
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
}`,Op=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,kp=`uniform float size;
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
}`,zp=`uniform vec3 diffuse;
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
}`,Gp=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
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
}`,Vp=`uniform float rotation;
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
}`,Wp=`uniform vec3 diffuse;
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
}`,ke={alphahash_fragment:ud,alphahash_pars_fragment:dd,alphamap_fragment:fd,alphamap_pars_fragment:pd,alphatest_fragment:md,alphatest_pars_fragment:gd,aomap_fragment:vd,aomap_pars_fragment:_d,batching_pars_vertex:yd,batching_vertex:xd,begin_vertex:Md,beginnormal_vertex:bd,bsdfs:Sd,iridescence_fragment:Td,bumpmap_pars_fragment:wd,clipping_planes_fragment:Ed,clipping_planes_pars_fragment:Ad,clipping_planes_pars_vertex:Rd,clipping_planes_vertex:Cd,color_fragment:Pd,color_pars_fragment:Ld,color_pars_vertex:Id,color_vertex:Dd,common:Ud,cube_uv_reflection_fragment:Nd,defaultnormal_vertex:Bd,displacementmap_pars_vertex:Fd,displacementmap_vertex:Od,emissivemap_fragment:kd,emissivemap_pars_fragment:zd,colorspace_fragment:Hd,colorspace_pars_fragment:Gd,envmap_fragment:Vd,envmap_common_pars_fragment:Wd,envmap_pars_fragment:Xd,envmap_pars_vertex:qd,envmap_physical_pars_fragment:sf,envmap_vertex:$d,fog_vertex:Yd,fog_pars_vertex:Kd,fog_fragment:jd,fog_pars_fragment:Zd,gradientmap_pars_fragment:Jd,lightmap_pars_fragment:Qd,lights_lambert_fragment:ef,lights_lambert_pars_fragment:tf,lights_pars_begin:nf,lights_toon_fragment:rf,lights_toon_pars_fragment:af,lights_phong_fragment:of,lights_phong_pars_fragment:lf,lights_physical_fragment:cf,lights_physical_pars_fragment:hf,lights_fragment_begin:uf,lights_fragment_maps:df,lights_fragment_end:ff,logdepthbuf_fragment:pf,logdepthbuf_pars_fragment:mf,logdepthbuf_pars_vertex:gf,logdepthbuf_vertex:vf,map_fragment:_f,map_pars_fragment:yf,map_particle_fragment:xf,map_particle_pars_fragment:Mf,metalnessmap_fragment:bf,metalnessmap_pars_fragment:Sf,morphinstance_vertex:Tf,morphcolor_vertex:wf,morphnormal_vertex:Ef,morphtarget_pars_vertex:Af,morphtarget_vertex:Rf,normal_fragment_begin:Cf,normal_fragment_maps:Pf,normal_pars_fragment:Lf,normal_pars_vertex:If,normal_vertex:Df,normalmap_pars_fragment:Uf,clearcoat_normal_fragment_begin:Nf,clearcoat_normal_fragment_maps:Bf,clearcoat_pars_fragment:Ff,iridescence_pars_fragment:Of,opaque_fragment:kf,packing:zf,premultiplied_alpha_fragment:Hf,project_vertex:Gf,dithering_fragment:Vf,dithering_pars_fragment:Wf,roughnessmap_fragment:Xf,roughnessmap_pars_fragment:qf,shadowmap_pars_fragment:$f,shadowmap_pars_vertex:Yf,shadowmap_vertex:Kf,shadowmask_pars_fragment:jf,skinbase_vertex:Zf,skinning_pars_vertex:Jf,skinning_vertex:Qf,skinnormal_vertex:ep,specularmap_fragment:tp,specularmap_pars_fragment:np,tonemapping_fragment:ip,tonemapping_pars_fragment:sp,transmission_fragment:rp,transmission_pars_fragment:ap,uv_pars_fragment:op,uv_pars_vertex:lp,uv_vertex:cp,worldpos_vertex:hp,background_vert:up,background_frag:dp,backgroundCube_vert:fp,backgroundCube_frag:pp,cube_vert:mp,cube_frag:gp,depth_vert:vp,depth_frag:_p,distanceRGBA_vert:yp,distanceRGBA_frag:xp,equirect_vert:Mp,equirect_frag:bp,linedashed_vert:Sp,linedashed_frag:Tp,meshbasic_vert:wp,meshbasic_frag:Ep,meshlambert_vert:Ap,meshlambert_frag:Rp,meshmatcap_vert:Cp,meshmatcap_frag:Pp,meshnormal_vert:Lp,meshnormal_frag:Ip,meshphong_vert:Dp,meshphong_frag:Up,meshphysical_vert:Np,meshphysical_frag:Bp,meshtoon_vert:Fp,meshtoon_frag:Op,points_vert:kp,points_frag:zp,shadow_vert:Hp,shadow_frag:Gp,sprite_vert:Vp,sprite_frag:Wp},se={common:{diffuse:{value:new ye(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ze},alphaMap:{value:null},alphaMapTransform:{value:new ze},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ze}},envmap:{envMap:{value:null},envMapRotation:{value:new ze},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ze}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ze}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ze},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ze},normalScale:{value:new Me(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ze},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ze}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ze}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ze}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ye(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ye(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ze},alphaTest:{value:0},uvTransform:{value:new ze}},sprite:{diffuse:{value:new ye(16777215)},opacity:{value:1},center:{value:new Me(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ze},alphaMap:{value:null},alphaMapTransform:{value:new ze},alphaTest:{value:0}}},mn={basic:{uniforms:Ft([se.common,se.specularmap,se.envmap,se.aomap,se.lightmap,se.fog]),vertexShader:ke.meshbasic_vert,fragmentShader:ke.meshbasic_frag},lambert:{uniforms:Ft([se.common,se.specularmap,se.envmap,se.aomap,se.lightmap,se.emissivemap,se.bumpmap,se.normalmap,se.displacementmap,se.fog,se.lights,{emissive:{value:new ye(0)}}]),vertexShader:ke.meshlambert_vert,fragmentShader:ke.meshlambert_frag},phong:{uniforms:Ft([se.common,se.specularmap,se.envmap,se.aomap,se.lightmap,se.emissivemap,se.bumpmap,se.normalmap,se.displacementmap,se.fog,se.lights,{emissive:{value:new ye(0)},specular:{value:new ye(1118481)},shininess:{value:30}}]),vertexShader:ke.meshphong_vert,fragmentShader:ke.meshphong_frag},standard:{uniforms:Ft([se.common,se.envmap,se.aomap,se.lightmap,se.emissivemap,se.bumpmap,se.normalmap,se.displacementmap,se.roughnessmap,se.metalnessmap,se.fog,se.lights,{emissive:{value:new ye(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ke.meshphysical_vert,fragmentShader:ke.meshphysical_frag},toon:{uniforms:Ft([se.common,se.aomap,se.lightmap,se.emissivemap,se.bumpmap,se.normalmap,se.displacementmap,se.gradientmap,se.fog,se.lights,{emissive:{value:new ye(0)}}]),vertexShader:ke.meshtoon_vert,fragmentShader:ke.meshtoon_frag},matcap:{uniforms:Ft([se.common,se.bumpmap,se.normalmap,se.displacementmap,se.fog,{matcap:{value:null}}]),vertexShader:ke.meshmatcap_vert,fragmentShader:ke.meshmatcap_frag},points:{uniforms:Ft([se.points,se.fog]),vertexShader:ke.points_vert,fragmentShader:ke.points_frag},dashed:{uniforms:Ft([se.common,se.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ke.linedashed_vert,fragmentShader:ke.linedashed_frag},depth:{uniforms:Ft([se.common,se.displacementmap]),vertexShader:ke.depth_vert,fragmentShader:ke.depth_frag},normal:{uniforms:Ft([se.common,se.bumpmap,se.normalmap,se.displacementmap,{opacity:{value:1}}]),vertexShader:ke.meshnormal_vert,fragmentShader:ke.meshnormal_frag},sprite:{uniforms:Ft([se.sprite,se.fog]),vertexShader:ke.sprite_vert,fragmentShader:ke.sprite_frag},background:{uniforms:{uvTransform:{value:new ze},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ke.background_vert,fragmentShader:ke.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ze}},vertexShader:ke.backgroundCube_vert,fragmentShader:ke.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ke.cube_vert,fragmentShader:ke.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ke.equirect_vert,fragmentShader:ke.equirect_frag},distanceRGBA:{uniforms:Ft([se.common,se.displacementmap,{referencePosition:{value:new C},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ke.distanceRGBA_vert,fragmentShader:ke.distanceRGBA_frag},shadow:{uniforms:Ft([se.lights,se.fog,{color:{value:new ye(0)},opacity:{value:1}}]),vertexShader:ke.shadow_vert,fragmentShader:ke.shadow_frag}};mn.physical={uniforms:Ft([mn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ze},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ze},clearcoatNormalScale:{value:new Me(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ze},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ze},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ze},sheen:{value:0},sheenColor:{value:new ye(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ze},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ze},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ze},transmissionSamplerSize:{value:new Me},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ze},attenuationDistance:{value:0},attenuationColor:{value:new ye(0)},specularColor:{value:new ye(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ze},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ze},anisotropyVector:{value:new Me},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ze}}]),vertexShader:ke.meshphysical_vert,fragmentShader:ke.meshphysical_frag};const Zs={r:0,b:0,g:0},ii=new _n,Xp=new Be;function qp(r,e,t,n,i,s,a){const o=new ye(0);let l=s===!0?0:1,c,h,u=null,f=0,d=null;function g(y){let x=y.isScene===!0?y.background:null;return x&&x.isTexture&&(x=(y.backgroundBlurriness>0?t:e).get(x)),x}function v(y){let x=!1;const T=g(y);T===null?m(o,l):T&&T.isColor&&(m(T,1),x=!0);const I=r.xr.getEnvironmentBlendMode();I==="additive"?n.buffers.color.setClear(0,0,0,1,a):I==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(r.autoClear||x)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil))}function p(y,x){const T=g(x);T&&(T.isCubeTexture||T.mapping===Lr)?(h===void 0&&(h=new L(new ae(1,1,1),new zt({name:"BackgroundCubeMaterial",uniforms:qi(mn.backgroundCube.uniforms),vertexShader:mn.backgroundCube.vertexShader,fragmentShader:mn.backgroundCube.fragmentShader,side:xt,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(I,R,S){this.matrixWorld.copyPosition(S.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),ii.copy(x.backgroundRotation),ii.x*=-1,ii.y*=-1,ii.z*=-1,T.isCubeTexture&&T.isRenderTargetTexture===!1&&(ii.y*=-1,ii.z*=-1),h.material.uniforms.envMap.value=T,h.material.uniforms.flipEnvMap.value=T.isCubeTexture&&T.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Xp.makeRotationFromEuler(ii)),h.material.toneMapped=$e.getTransfer(T.colorSpace)!==ct,(u!==T||f!==T.version||d!==r.toneMapping)&&(h.material.needsUpdate=!0,u=T,f=T.version,d=r.toneMapping),h.layers.enableAll(),y.unshift(h,h.geometry,h.material,0,0,null)):T&&T.isTexture&&(c===void 0&&(c=new L(new Nt(2,2),new zt({name:"BackgroundMaterial",uniforms:qi(mn.background.uniforms),vertexShader:mn.background.vertexShader,fragmentShader:mn.background.fragmentShader,side:Fn,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=T,c.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,c.material.toneMapped=$e.getTransfer(T.colorSpace)!==ct,T.matrixAutoUpdate===!0&&T.updateMatrix(),c.material.uniforms.uvTransform.value.copy(T.matrix),(u!==T||f!==T.version||d!==r.toneMapping)&&(c.material.needsUpdate=!0,u=T,f=T.version,d=r.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null))}function m(y,x){y.getRGB(Zs,rh(r)),n.buffers.color.setClear(Zs.r,Zs.g,Zs.b,x,a)}return{getClearColor:function(){return o},setClearColor:function(y,x=1){o.set(y),l=x,m(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(y){l=y,m(o,l)},render:v,addToRenderList:p}}function $p(r,e){const t=r.getParameter(r.MAX_VERTEX_ATTRIBS),n={},i=f(null);let s=i,a=!1;function o(_,M,B,U,z){let Y=!1;const W=u(U,B,M);s!==W&&(s=W,c(s.object)),Y=d(_,U,B,z),Y&&g(_,U,B,z),z!==null&&e.update(z,r.ELEMENT_ARRAY_BUFFER),(Y||a)&&(a=!1,T(_,M,B,U),z!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,e.get(z).buffer))}function l(){return r.createVertexArray()}function c(_){return r.bindVertexArray(_)}function h(_){return r.deleteVertexArray(_)}function u(_,M,B){const U=B.wireframe===!0;let z=n[_.id];z===void 0&&(z={},n[_.id]=z);let Y=z[M.id];Y===void 0&&(Y={},z[M.id]=Y);let W=Y[U];return W===void 0&&(W=f(l()),Y[U]=W),W}function f(_){const M=[],B=[],U=[];for(let z=0;z<t;z++)M[z]=0,B[z]=0,U[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:M,enabledAttributes:B,attributeDivisors:U,object:_,attributes:{},index:null}}function d(_,M,B,U){const z=s.attributes,Y=M.attributes;let W=0;const Z=B.getAttributes();for(const $ in Z)if(Z[$].location>=0){const de=z[$];let Se=Y[$];if(Se===void 0&&($==="instanceMatrix"&&_.instanceMatrix&&(Se=_.instanceMatrix),$==="instanceColor"&&_.instanceColor&&(Se=_.instanceColor)),de===void 0||de.attribute!==Se||Se&&de.data!==Se.data)return!0;W++}return s.attributesNum!==W||s.index!==U}function g(_,M,B,U){const z={},Y=M.attributes;let W=0;const Z=B.getAttributes();for(const $ in Z)if(Z[$].location>=0){let de=Y[$];de===void 0&&($==="instanceMatrix"&&_.instanceMatrix&&(de=_.instanceMatrix),$==="instanceColor"&&_.instanceColor&&(de=_.instanceColor));const Se={};Se.attribute=de,de&&de.data&&(Se.data=de.data),z[$]=Se,W++}s.attributes=z,s.attributesNum=W,s.index=U}function v(){const _=s.newAttributes;for(let M=0,B=_.length;M<B;M++)_[M]=0}function p(_){m(_,0)}function m(_,M){const B=s.newAttributes,U=s.enabledAttributes,z=s.attributeDivisors;B[_]=1,U[_]===0&&(r.enableVertexAttribArray(_),U[_]=1),z[_]!==M&&(r.vertexAttribDivisor(_,M),z[_]=M)}function y(){const _=s.newAttributes,M=s.enabledAttributes;for(let B=0,U=M.length;B<U;B++)M[B]!==_[B]&&(r.disableVertexAttribArray(B),M[B]=0)}function x(_,M,B,U,z,Y,W){W===!0?r.vertexAttribIPointer(_,M,B,z,Y):r.vertexAttribPointer(_,M,B,U,z,Y)}function T(_,M,B,U){v();const z=U.attributes,Y=B.getAttributes(),W=M.defaultAttributeValues;for(const Z in Y){const $=Y[Z];if($.location>=0){let ue=z[Z];if(ue===void 0&&(Z==="instanceMatrix"&&_.instanceMatrix&&(ue=_.instanceMatrix),Z==="instanceColor"&&_.instanceColor&&(ue=_.instanceColor)),ue!==void 0){const de=ue.normalized,Se=ue.itemSize,je=e.get(ue);if(je===void 0)continue;const tt=je.buffer,K=je.type,te=je.bytesPerElement,xe=K===r.INT||K===r.UNSIGNED_INT||ue.gpuType===bo;if(ue.isInterleavedBufferAttribute){const fe=ue.data,Fe=fe.stride,Pe=ue.offset;if(fe.isInstancedInterleavedBuffer){for(let We=0;We<$.locationSize;We++)m($.location+We,fe.meshPerAttribute);_.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=fe.meshPerAttribute*fe.count)}else for(let We=0;We<$.locationSize;We++)p($.location+We);r.bindBuffer(r.ARRAY_BUFFER,tt);for(let We=0;We<$.locationSize;We++)x($.location+We,Se/$.locationSize,K,de,Fe*te,(Pe+Se/$.locationSize*We)*te,xe)}else{if(ue.isInstancedBufferAttribute){for(let fe=0;fe<$.locationSize;fe++)m($.location+fe,ue.meshPerAttribute);_.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=ue.meshPerAttribute*ue.count)}else for(let fe=0;fe<$.locationSize;fe++)p($.location+fe);r.bindBuffer(r.ARRAY_BUFFER,tt);for(let fe=0;fe<$.locationSize;fe++)x($.location+fe,Se/$.locationSize,K,de,Se*te,Se/$.locationSize*fe*te,xe)}}else if(W!==void 0){const de=W[Z];if(de!==void 0)switch(de.length){case 2:r.vertexAttrib2fv($.location,de);break;case 3:r.vertexAttrib3fv($.location,de);break;case 4:r.vertexAttrib4fv($.location,de);break;default:r.vertexAttrib1fv($.location,de)}}}}y()}function I(){P();for(const _ in n){const M=n[_];for(const B in M){const U=M[B];for(const z in U)h(U[z].object),delete U[z];delete M[B]}delete n[_]}}function R(_){if(n[_.id]===void 0)return;const M=n[_.id];for(const B in M){const U=M[B];for(const z in U)h(U[z].object),delete U[z];delete M[B]}delete n[_.id]}function S(_){for(const M in n){const B=n[M];if(B[_.id]===void 0)continue;const U=B[_.id];for(const z in U)h(U[z].object),delete U[z];delete B[_.id]}}function P(){N(),a=!0,s!==i&&(s=i,c(s.object))}function N(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:P,resetDefaultState:N,dispose:I,releaseStatesOfGeometry:R,releaseStatesOfProgram:S,initAttributes:v,enableAttribute:p,disableUnusedAttributes:y}}function Yp(r,e,t){let n;function i(c){n=c}function s(c,h){r.drawArrays(n,c,h),t.update(h,n,1)}function a(c,h,u){u!==0&&(r.drawArraysInstanced(n,c,h,u),t.update(h,n,u))}function o(c,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let d=0;for(let g=0;g<u;g++)d+=h[g];t.update(d,n,1)}function l(c,h,u,f){if(u===0)return;const d=e.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<c.length;g++)a(c[g],h[g],f[g]);else{d.multiDrawArraysInstancedWEBGL(n,c,0,h,0,f,0,u);let g=0;for(let v=0;v<u;v++)g+=h[v];for(let v=0;v<f.length;v++)t.update(g,n,f[v])}}this.setMode=i,this.render=s,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function Kp(r,e,t,n){let i;function s(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){const S=e.get("EXT_texture_filter_anisotropic");i=r.getParameter(S.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function a(S){return!(S!==tn&&n.convert(S)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(S){const P=S===Nn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(S!==On&&n.convert(S)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_TYPE)&&S!==hn&&!P)}function l(S){if(S==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";S="mediump"}return S==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const u=t.logarithmicDepthBuffer===!0,f=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control");if(f===!0){const S=e.get("EXT_clip_control");S.clipControlEXT(S.LOWER_LEFT_EXT,S.ZERO_TO_ONE_EXT)}const d=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),g=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=r.getParameter(r.MAX_TEXTURE_SIZE),p=r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),m=r.getParameter(r.MAX_VERTEX_ATTRIBS),y=r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),x=r.getParameter(r.MAX_VARYING_VECTORS),T=r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),I=g>0,R=r.getParameter(r.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:f,maxTextures:d,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:y,maxVaryings:x,maxFragmentUniforms:T,vertexTextures:I,maxSamples:R}}function jp(r){const e=this;let t=null,n=0,i=!1,s=!1;const a=new ai,o=new ze,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){const d=u.length!==0||f||n!==0||i;return i=f,n=u.length,d},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(u,f){t=h(u,f,0)},this.setState=function(u,f,d){const g=u.clippingPlanes,v=u.clipIntersection,p=u.clipShadows,m=r.get(u);if(!i||g===null||g.length===0||s&&!p)s?h(null):c();else{const y=s?0:n,x=y*4;let T=m.clippingState||null;l.value=T,T=h(g,f,x,d);for(let I=0;I!==x;++I)T[I]=t[I];m.clippingState=T,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,f,d,g){const v=u!==null?u.length:0;let p=null;if(v!==0){if(p=l.value,g!==!0||p===null){const m=d+v*4,y=f.matrixWorldInverse;o.getNormalMatrix(y),(p===null||p.length<m)&&(p=new Float32Array(m));for(let x=0,T=d;x!==v;++x,T+=4)a.copy(u[x]).applyMatrix4(y,o),a.normal.toArray(p,T),p[T+3]=a.constant}l.value=p,l.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,p}}function Zp(r){let e=new WeakMap;function t(a,o){return o===Ba?a.mapping=Hi:o===Fa&&(a.mapping=Gi),a}function n(a){if(a&&a.isTexture){const o=a.mapping;if(o===Ba||o===Fa)if(e.has(a)){const l=e.get(a).texture;return t(l,a.mapping)}else{const l=a.image;if(l&&l.height>0){const c=new od(l.height);return c.fromEquirectangularTexture(r,a),e.set(a,c),a.addEventListener("dispose",i),t(c.texture,a.mapping)}else return null}}return a}function i(a){const o=a.target;o.removeEventListener("dispose",i);const l=e.get(o);l!==void 0&&(e.delete(o),l.dispose())}function s(){e=new WeakMap}return{get:n,dispose:s}}class Dr extends ah{constructor(e=-1,t=1,n=1,i=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let s=n-e,a=n+e,o=i+t,l=i-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,a=s+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}const Ui=4,El=[.125,.215,.35,.446,.526,.582],ci=20,ca=new Dr,Al=new ye;let ha=null,ua=0,da=0,fa=!1;const oi=(1+Math.sqrt(5))/2,wi=1/oi,Rl=[new C(-oi,wi,0),new C(oi,wi,0),new C(-wi,0,oi),new C(wi,0,oi),new C(0,oi,-wi),new C(0,oi,wi),new C(-1,1,-1),new C(1,1,-1),new C(-1,1,1),new C(1,1,1)];class wr{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,i=100){ha=this._renderer.getRenderTarget(),ua=this._renderer.getActiveCubeFace(),da=this._renderer.getActiveMipmapLevel(),fa=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(e,n,i,s),t>0&&this._blur(s,0,0,t),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ll(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Pl(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(ha,ua,da),this._renderer.xr.enabled=fa,e.scissorTest=!1,Js(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Hi||e.mapping===Gi?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),ha=this._renderer.getRenderTarget(),ua=this._renderer.getActiveCubeFace(),da=this._renderer.getActiveMipmapLevel(),fa=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Wt,minFilter:Wt,generateMipmaps:!1,type:Nn,format:tn,colorSpace:Pt,depthBuffer:!1},i=Cl(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Cl(e,t,n);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Jp(s)),this._blurMaterial=Qp(s,e,t)}return i}_compileMaterial(e){const t=new L(this._lodPlanes[0],e);this._renderer.compile(t,ca)}_sceneToCubeUV(e,t,n,i){const o=new Ct(90,1,t,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,f=h.toneMapping;h.getClearColor(Al),h.toneMapping=jn,h.autoClear=!1;const d=new Ae({name:"PMREM.Background",side:xt,depthWrite:!1,depthTest:!1}),g=new L(new ae,d);let v=!1;const p=e.background;p?p.isColor&&(d.color.copy(p),e.background=null,v=!0):(d.color.copy(Al),v=!0);for(let m=0;m<6;m++){const y=m%3;y===0?(o.up.set(0,l[m],0),o.lookAt(c[m],0,0)):y===1?(o.up.set(0,0,l[m]),o.lookAt(0,c[m],0)):(o.up.set(0,l[m],0),o.lookAt(0,0,c[m]));const x=this._cubeSize;Js(i,y*x,m>2?x:0,x,x),h.setRenderTarget(i),v&&h.render(g,o),h.render(e,o)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=f,h.autoClear=u,e.background=p}_textureToCubeUV(e,t){const n=this._renderer,i=e.mapping===Hi||e.mapping===Gi;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ll()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Pl());const s=i?this._cubemapMaterial:this._equirectMaterial,a=new L(this._lodPlanes[0],s),o=s.uniforms;o.envMap.value=e;const l=this._cubeSize;Js(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(a,ca)}_applyPMREM(e){const t=this._renderer,n=t.autoClear;t.autoClear=!1;const i=this._lodPlanes.length;for(let s=1;s<i;s++){const a=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=Rl[(i-s-1)%Rl.length];this._blur(e,s-1,s,a,o)}t.autoClear=n}_blur(e,t,n,i,s){const a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,i,"latitudinal",s),this._halfBlur(a,e,n,n,i,"longitudinal",s)}_halfBlur(e,t,n,i,s,a,o){const l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new L(this._lodPlanes[i],c),f=c.uniforms,d=this._sizeLods[n]-1,g=isFinite(s)?Math.PI/(2*d):2*Math.PI/(2*ci-1),v=s/g,p=isFinite(s)?1+Math.floor(h*v):ci;p>ci&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${ci}`);const m=[];let y=0;for(let S=0;S<ci;++S){const P=S/v,N=Math.exp(-P*P/2);m.push(N),S===0?y+=N:S<p&&(y+=2*N)}for(let S=0;S<m.length;S++)m[S]=m[S]/y;f.envMap.value=e.texture,f.samples.value=p,f.weights.value=m,f.latitudinal.value=a==="latitudinal",o&&(f.poleAxis.value=o);const{_lodMax:x}=this;f.dTheta.value=g,f.mipInt.value=x-n;const T=this._sizeLods[i],I=3*T*(i>x-Ui?i-x+Ui:0),R=4*(this._cubeSize-T);Js(t,I,R,3*T,2*T),l.setRenderTarget(t),l.render(u,ca)}}function Jp(r){const e=[],t=[],n=[];let i=r;const s=r-Ui+1+El.length;for(let a=0;a<s;a++){const o=Math.pow(2,i);t.push(o);let l=1/o;a>r-Ui?l=El[a-r+Ui-1]:a===0&&(l=0),n.push(l);const c=1/(o-2),h=-c,u=1+c,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,g=6,v=3,p=2,m=1,y=new Float32Array(v*g*d),x=new Float32Array(p*g*d),T=new Float32Array(m*g*d);for(let R=0;R<d;R++){const S=R%3*2/3-1,P=R>2?0:-1,N=[S,P,0,S+2/3,P,0,S+2/3,P+1,0,S,P,0,S+2/3,P+1,0,S,P+1,0];y.set(N,v*g*R),x.set(f,p*g*R);const _=[R,R,R,R,R,R];T.set(_,m*g*R)}const I=new Et;I.setAttribute("position",new Ht(y,v)),I.setAttribute("uv",new Ht(x,p)),I.setAttribute("faceIndex",new Ht(T,m)),e.push(I),i>Ui&&i--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Cl(r,e,t){const n=new fn(r,e,t);return n.texture.mapping=Lr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Js(r,e,t,n,i){r.viewport.set(e,t,n,i),r.scissor.set(e,t,n,i)}function Qp(r,e,t){const n=new Float32Array(ci),i=new C(0,1,0);return new zt({name:"SphericalGaussianBlur",defines:{n:ci,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${r}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:Do(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:Un,depthTest:!1,depthWrite:!1})}function Pl(){return new zt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Do(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:Un,depthTest:!1,depthWrite:!1})}function Ll(){return new zt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Do(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Un,depthTest:!1,depthWrite:!1})}function Do(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function em(r){let e=new WeakMap,t=null;function n(o){if(o&&o.isTexture){const l=o.mapping,c=l===Ba||l===Fa,h=l===Hi||l===Gi;if(c||h){let u=e.get(o);const f=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==f)return t===null&&(t=new wr(r)),u=c?t.fromEquirectangular(o,u):t.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),u.texture;if(u!==void 0)return u.texture;{const d=o.image;return c&&d&&d.height>0||h&&d&&i(d)?(t===null&&(t=new wr(r)),u=c?t.fromEquirectangular(o):t.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),o.addEventListener("dispose",s),u.texture):null}}}return o}function i(o){let l=0;const c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function s(o){const l=o.target;l.removeEventListener("dispose",s);const c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:a}}function tm(r){const e={};function t(n){if(e[n]!==void 0)return e[n];let i;switch(n){case"WEBGL_depth_texture":i=r.getExtension("WEBGL_depth_texture")||r.getExtension("MOZ_WEBGL_depth_texture")||r.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=r.getExtension("EXT_texture_filter_anisotropic")||r.getExtension("MOZ_EXT_texture_filter_anisotropic")||r.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=r.getExtension("WEBGL_compressed_texture_s3tc")||r.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=r.getExtension("WEBGL_compressed_texture_pvrtc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=r.getExtension(n)}return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const i=t(n);return i===null&&_r("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function nm(r,e,t,n){const i={},s=new WeakMap;function a(u){const f=u.target;f.index!==null&&e.remove(f.index);for(const g in f.attributes)e.remove(f.attributes[g]);for(const g in f.morphAttributes){const v=f.morphAttributes[g];for(let p=0,m=v.length;p<m;p++)e.remove(v[p])}f.removeEventListener("dispose",a),delete i[f.id];const d=s.get(f);d&&(e.remove(d),s.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function o(u,f){return i[f.id]===!0||(f.addEventListener("dispose",a),i[f.id]=!0,t.memory.geometries++),f}function l(u){const f=u.attributes;for(const g in f)e.update(f[g],r.ARRAY_BUFFER);const d=u.morphAttributes;for(const g in d){const v=d[g];for(let p=0,m=v.length;p<m;p++)e.update(v[p],r.ARRAY_BUFFER)}}function c(u){const f=[],d=u.index,g=u.attributes.position;let v=0;if(d!==null){const y=d.array;v=d.version;for(let x=0,T=y.length;x<T;x+=3){const I=y[x+0],R=y[x+1],S=y[x+2];f.push(I,R,R,S,S,I)}}else if(g!==void 0){const y=g.array;v=g.version;for(let x=0,T=y.length/3-1;x<T;x+=3){const I=x+0,R=x+1,S=x+2;f.push(I,R,R,S,S,I)}}else return;const p=new(Qc(f)?sh:ih)(f,1);p.version=v;const m=s.get(u);m&&e.remove(m),s.set(u,p)}function h(u){const f=s.get(u);if(f){const d=u.index;d!==null&&f.version<d.version&&c(u)}else c(u);return s.get(u)}return{get:o,update:l,getWireframeAttribute:h}}function im(r,e,t){let n;function i(f){n=f}let s,a;function o(f){s=f.type,a=f.bytesPerElement}function l(f,d){r.drawElements(n,d,s,f*a),t.update(d,n,1)}function c(f,d,g){g!==0&&(r.drawElementsInstanced(n,d,s,f*a,g),t.update(d,n,g))}function h(f,d,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,s,f,0,g);let p=0;for(let m=0;m<g;m++)p+=d[m];t.update(p,n,1)}function u(f,d,g,v){if(g===0)return;const p=e.get("WEBGL_multi_draw");if(p===null)for(let m=0;m<f.length;m++)c(f[m]/a,d[m],v[m]);else{p.multiDrawElementsInstancedWEBGL(n,d,0,s,f,0,v,0,g);let m=0;for(let y=0;y<g;y++)m+=d[y];for(let y=0;y<v.length;y++)t.update(m,n,v[y])}}this.setMode=i,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function sm(r){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,a,o){switch(t.calls++,a){case r.TRIANGLES:t.triangles+=o*(s/3);break;case r.LINES:t.lines+=o*(s/2);break;case r.LINE_STRIP:t.lines+=o*(s-1);break;case r.LINE_LOOP:t.lines+=o*s;break;case r.POINTS:t.points+=o*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function rm(r,e,t){const n=new WeakMap,i=new Je;function s(a,o,l){const c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0;let f=n.get(o);if(f===void 0||f.count!==u){let _=function(){P.dispose(),n.delete(o),o.removeEventListener("dispose",_)};var d=_;f!==void 0&&f.texture.dispose();const g=o.morphAttributes.position!==void 0,v=o.morphAttributes.normal!==void 0,p=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],y=o.morphAttributes.normal||[],x=o.morphAttributes.color||[];let T=0;g===!0&&(T=1),v===!0&&(T=2),p===!0&&(T=3);let I=o.attributes.position.count*T,R=1;I>e.maxTextureSize&&(R=Math.ceil(I/e.maxTextureSize),I=e.maxTextureSize);const S=new Float32Array(I*R*4*u),P=new th(S,I,R,u);P.type=hn,P.needsUpdate=!0;const N=T*4;for(let M=0;M<u;M++){const B=m[M],U=y[M],z=x[M],Y=I*R*4*M;for(let W=0;W<B.count;W++){const Z=W*N;g===!0&&(i.fromBufferAttribute(B,W),S[Y+Z+0]=i.x,S[Y+Z+1]=i.y,S[Y+Z+2]=i.z,S[Y+Z+3]=0),v===!0&&(i.fromBufferAttribute(U,W),S[Y+Z+4]=i.x,S[Y+Z+5]=i.y,S[Y+Z+6]=i.z,S[Y+Z+7]=0),p===!0&&(i.fromBufferAttribute(z,W),S[Y+Z+8]=i.x,S[Y+Z+9]=i.y,S[Y+Z+10]=i.z,S[Y+Z+11]=z.itemSize===4?i.w:1)}}f={count:u,texture:P,size:new Me(I,R)},n.set(o,f),o.addEventListener("dispose",_)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(r,"morphTexture",a.morphTexture,t);else{let g=0;for(let p=0;p<c.length;p++)g+=c[p];const v=o.morphTargetsRelative?1:1-g;l.getUniforms().setValue(r,"morphTargetBaseInfluence",v),l.getUniforms().setValue(r,"morphTargetInfluences",c)}l.getUniforms().setValue(r,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(r,"morphTargetsTextureSize",f.size)}return{update:s}}function am(r,e,t,n){let i=new WeakMap;function s(l){const c=n.render.frame,h=l.geometry,u=e.get(l,h);if(i.get(u)!==c&&(e.update(u),i.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),i.get(l)!==c&&(t.update(l.instanceMatrix,r.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,r.ARRAY_BUFFER),i.set(l,c))),l.isSkinnedMesh){const f=l.skeleton;i.get(f)!==c&&(f.update(),i.set(f,c))}return u}function a(){i=new WeakMap}function o(l){const c=l.target;c.removeEventListener("dispose",o),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:s,dispose:a}}class ch extends bt{constructor(e,t,n,i,s,a,o,l,c,h=Bi){if(h!==Bi&&h!==Wi)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Bi&&(n=hi),n===void 0&&h===Wi&&(n=Vi),super(null,i,s,a,o,l,h,n,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:kt,this.minFilter=l!==void 0?l:kt,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}const hh=new bt,Il=new ch(1,1),uh=new th,dh=new qu,fh=new oh,Dl=[],Ul=[],Nl=new Float32Array(16),Bl=new Float32Array(9),Fl=new Float32Array(4);function Ji(r,e,t){const n=r[0];if(n<=0||n>0)return r;const i=e*t;let s=Dl[i];if(s===void 0&&(s=new Float32Array(i),Dl[i]=s),e!==0){n.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=t,r[a].toArray(s,o)}return s}function St(r,e){if(r.length!==e.length)return!1;for(let t=0,n=r.length;t<n;t++)if(r[t]!==e[t])return!1;return!0}function Tt(r,e){for(let t=0,n=e.length;t<n;t++)r[t]=e[t]}function Ur(r,e){let t=Ul[e];t===void 0&&(t=new Int32Array(e),Ul[e]=t);for(let n=0;n!==e;++n)t[n]=r.allocateTextureUnit();return t}function om(r,e){const t=this.cache;t[0]!==e&&(r.uniform1f(this.addr,e),t[0]=e)}function lm(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(St(t,e))return;r.uniform2fv(this.addr,e),Tt(t,e)}}function cm(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(r.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(St(t,e))return;r.uniform3fv(this.addr,e),Tt(t,e)}}function hm(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(St(t,e))return;r.uniform4fv(this.addr,e),Tt(t,e)}}function um(r,e){const t=this.cache,n=e.elements;if(n===void 0){if(St(t,e))return;r.uniformMatrix2fv(this.addr,!1,e),Tt(t,e)}else{if(St(t,n))return;Fl.set(n),r.uniformMatrix2fv(this.addr,!1,Fl),Tt(t,n)}}function dm(r,e){const t=this.cache,n=e.elements;if(n===void 0){if(St(t,e))return;r.uniformMatrix3fv(this.addr,!1,e),Tt(t,e)}else{if(St(t,n))return;Bl.set(n),r.uniformMatrix3fv(this.addr,!1,Bl),Tt(t,n)}}function fm(r,e){const t=this.cache,n=e.elements;if(n===void 0){if(St(t,e))return;r.uniformMatrix4fv(this.addr,!1,e),Tt(t,e)}else{if(St(t,n))return;Nl.set(n),r.uniformMatrix4fv(this.addr,!1,Nl),Tt(t,n)}}function pm(r,e){const t=this.cache;t[0]!==e&&(r.uniform1i(this.addr,e),t[0]=e)}function mm(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(St(t,e))return;r.uniform2iv(this.addr,e),Tt(t,e)}}function gm(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(St(t,e))return;r.uniform3iv(this.addr,e),Tt(t,e)}}function vm(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(St(t,e))return;r.uniform4iv(this.addr,e),Tt(t,e)}}function _m(r,e){const t=this.cache;t[0]!==e&&(r.uniform1ui(this.addr,e),t[0]=e)}function ym(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(St(t,e))return;r.uniform2uiv(this.addr,e),Tt(t,e)}}function xm(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(St(t,e))return;r.uniform3uiv(this.addr,e),Tt(t,e)}}function Mm(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(St(t,e))return;r.uniform4uiv(this.addr,e),Tt(t,e)}}function bm(r,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i);let s;this.type===r.SAMPLER_2D_SHADOW?(Il.compareFunction=Jc,s=Il):s=hh,t.setTexture2D(e||s,i)}function Sm(r,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||dh,i)}function Tm(r,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.setTextureCube(e||fh,i)}function wm(r,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||uh,i)}function Em(r){switch(r){case 5126:return om;case 35664:return lm;case 35665:return cm;case 35666:return hm;case 35674:return um;case 35675:return dm;case 35676:return fm;case 5124:case 35670:return pm;case 35667:case 35671:return mm;case 35668:case 35672:return gm;case 35669:case 35673:return vm;case 5125:return _m;case 36294:return ym;case 36295:return xm;case 36296:return Mm;case 35678:case 36198:case 36298:case 36306:case 35682:return bm;case 35679:case 36299:case 36307:return Sm;case 35680:case 36300:case 36308:case 36293:return Tm;case 36289:case 36303:case 36311:case 36292:return wm}}function Am(r,e){r.uniform1fv(this.addr,e)}function Rm(r,e){const t=Ji(e,this.size,2);r.uniform2fv(this.addr,t)}function Cm(r,e){const t=Ji(e,this.size,3);r.uniform3fv(this.addr,t)}function Pm(r,e){const t=Ji(e,this.size,4);r.uniform4fv(this.addr,t)}function Lm(r,e){const t=Ji(e,this.size,4);r.uniformMatrix2fv(this.addr,!1,t)}function Im(r,e){const t=Ji(e,this.size,9);r.uniformMatrix3fv(this.addr,!1,t)}function Dm(r,e){const t=Ji(e,this.size,16);r.uniformMatrix4fv(this.addr,!1,t)}function Um(r,e){r.uniform1iv(this.addr,e)}function Nm(r,e){r.uniform2iv(this.addr,e)}function Bm(r,e){r.uniform3iv(this.addr,e)}function Fm(r,e){r.uniform4iv(this.addr,e)}function Om(r,e){r.uniform1uiv(this.addr,e)}function km(r,e){r.uniform2uiv(this.addr,e)}function zm(r,e){r.uniform3uiv(this.addr,e)}function Hm(r,e){r.uniform4uiv(this.addr,e)}function Gm(r,e,t){const n=this.cache,i=e.length,s=Ur(t,i);St(n,s)||(r.uniform1iv(this.addr,s),Tt(n,s));for(let a=0;a!==i;++a)t.setTexture2D(e[a]||hh,s[a])}function Vm(r,e,t){const n=this.cache,i=e.length,s=Ur(t,i);St(n,s)||(r.uniform1iv(this.addr,s),Tt(n,s));for(let a=0;a!==i;++a)t.setTexture3D(e[a]||dh,s[a])}function Wm(r,e,t){const n=this.cache,i=e.length,s=Ur(t,i);St(n,s)||(r.uniform1iv(this.addr,s),Tt(n,s));for(let a=0;a!==i;++a)t.setTextureCube(e[a]||fh,s[a])}function Xm(r,e,t){const n=this.cache,i=e.length,s=Ur(t,i);St(n,s)||(r.uniform1iv(this.addr,s),Tt(n,s));for(let a=0;a!==i;++a)t.setTexture2DArray(e[a]||uh,s[a])}function qm(r){switch(r){case 5126:return Am;case 35664:return Rm;case 35665:return Cm;case 35666:return Pm;case 35674:return Lm;case 35675:return Im;case 35676:return Dm;case 5124:case 35670:return Um;case 35667:case 35671:return Nm;case 35668:case 35672:return Bm;case 35669:case 35673:return Fm;case 5125:return Om;case 36294:return km;case 36295:return zm;case 36296:return Hm;case 35678:case 36198:case 36298:case 36306:case 35682:return Gm;case 35679:case 36299:case 36307:return Vm;case 35680:case 36300:case 36308:case 36293:return Wm;case 36289:case 36303:case 36311:case 36292:return Xm}}class $m{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Em(t.type)}}class Ym{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=qm(t.type)}}class Km{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const i=this.seq;for(let s=0,a=i.length;s!==a;++s){const o=i[s];o.setValue(e,t[o.id],n)}}}const pa=/(\w+)(\])?(\[|\.)?/g;function Ol(r,e){r.seq.push(e),r.map[e.id]=e}function jm(r,e,t){const n=r.name,i=n.length;for(pa.lastIndex=0;;){const s=pa.exec(n),a=pa.lastIndex;let o=s[1];const l=s[2]==="]",c=s[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===i){Ol(t,c===void 0?new $m(o,r,e):new Ym(o,r,e));break}else{let u=t.map[o];u===void 0&&(u=new Km(o),Ol(t,u)),t=u}}}class yr{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){const s=e.getActiveUniform(t,i),a=e.getUniformLocation(t,s.name);jm(s,a,this)}}setValue(e,t,n,i){const s=this.map[t];s!==void 0&&s.setValue(e,n,i)}setOptional(e,t,n){const i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let s=0,a=t.length;s!==a;++s){const o=t[s],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,i)}}static seqWithValue(e,t){const n=[];for(let i=0,s=e.length;i!==s;++i){const a=e[i];a.id in t&&n.push(a)}return n}}function kl(r,e,t){const n=r.createShader(e);return r.shaderSource(n,t),r.compileShader(n),n}const Zm=37297;let Jm=0;function Qm(r,e){const t=r.split(`
`),n=[],i=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let a=i;a<s;a++){const o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}function e0(r){const e=$e.getPrimaries($e.workingColorSpace),t=$e.getPrimaries(r);let n;switch(e===t?n="":e===Sr&&t===br?n="LinearDisplayP3ToLinearSRGB":e===br&&t===Sr&&(n="LinearSRGBToLinearDisplayP3"),r){case Pt:case Ir:return[n,"LinearTransferOETF"];case Dt:case Co:return[n,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",r),[n,"LinearTransferOETF"]}}function zl(r,e,t){const n=r.getShaderParameter(e,r.COMPILE_STATUS),i=r.getShaderInfoLog(e).trim();if(n&&i==="")return"";const s=/ERROR: 0:(\d+)/.exec(i);if(s){const a=parseInt(s[1]);return t.toUpperCase()+`

`+i+`

`+Qm(r.getShaderSource(e),a)}else return i}function t0(r,e){const t=e0(e);return`vec4 ${r}( vec4 value ) { return ${t[0]}( ${t[1]}( value ) ); }`}function n0(r,e){let t;switch(e){case Uc:t="Linear";break;case Nc:t="Reinhard";break;case Bc:t="Cineon";break;case Pr:t="ACESFilmic";break;case Fc:t="AgX";break;case Oc:t="Neutral";break;case ou:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+r+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Qs=new C;function i0(){$e.getLuminanceCoefficients(Qs);const r=Qs.x.toFixed(4),e=Qs.y.toFixed(4),t=Qs.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${r}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function s0(r){return[r.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",r.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(_s).join(`
`)}function r0(r){const e=[];for(const t in r){const n=r[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function a0(r,e){const t={},n=r.getProgramParameter(e,r.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const s=r.getActiveAttrib(e,i),a=s.name;let o=1;s.type===r.FLOAT_MAT2&&(o=2),s.type===r.FLOAT_MAT3&&(o=3),s.type===r.FLOAT_MAT4&&(o=4),t[a]={type:s.type,location:r.getAttribLocation(e,a),locationSize:o}}return t}function _s(r){return r!==""}function Hl(r,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return r.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Gl(r,e){return r.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const o0=/^[ \t]*#include +<([\w\d./]+)>/gm;function fo(r){return r.replace(o0,c0)}const l0=new Map;function c0(r,e){let t=ke[e];if(t===void 0){const n=l0.get(e);if(n!==void 0)t=ke[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return fo(t)}const h0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Vl(r){return r.replace(h0,u0)}function u0(r,e,t,n){let i="";for(let s=parseInt(e);s<parseInt(t);s++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return i}function Wl(r){let e=`precision ${r.precision} float;
	precision ${r.precision} int;
	precision ${r.precision} sampler2D;
	precision ${r.precision} samplerCube;
	precision ${r.precision} sampler3D;
	precision ${r.precision} sampler2DArray;
	precision ${r.precision} sampler2DShadow;
	precision ${r.precision} samplerCubeShadow;
	precision ${r.precision} sampler2DArrayShadow;
	precision ${r.precision} isampler2D;
	precision ${r.precision} isampler3D;
	precision ${r.precision} isamplerCube;
	precision ${r.precision} isampler2DArray;
	precision ${r.precision} usampler2D;
	precision ${r.precision} usampler3D;
	precision ${r.precision} usamplerCube;
	precision ${r.precision} usampler2DArray;
	`;return r.precision==="highp"?e+=`
#define HIGH_PRECISION`:r.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:r.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function d0(r){let e="SHADOWMAP_TYPE_BASIC";return r.shadowMapType===Lc?e="SHADOWMAP_TYPE_PCF":r.shadowMapType===Ic?e="SHADOWMAP_TYPE_PCF_SOFT":r.shadowMapType===Cn&&(e="SHADOWMAP_TYPE_VSM"),e}function f0(r){let e="ENVMAP_TYPE_CUBE";if(r.envMap)switch(r.envMapMode){case Hi:case Gi:e="ENVMAP_TYPE_CUBE";break;case Lr:e="ENVMAP_TYPE_CUBE_UV";break}return e}function p0(r){let e="ENVMAP_MODE_REFLECTION";if(r.envMap)switch(r.envMapMode){case Gi:e="ENVMAP_MODE_REFRACTION";break}return e}function m0(r){let e="ENVMAP_BLENDING_NONE";if(r.envMap)switch(r.combine){case Dc:e="ENVMAP_BLENDING_MULTIPLY";break;case ru:e="ENVMAP_BLENDING_MIX";break;case au:e="ENVMAP_BLENDING_ADD";break}return e}function g0(r){const e=r.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),7*16)),texelHeight:n,maxMip:t}}function v0(r,e,t,n){const i=r.getContext(),s=t.defines;let a=t.vertexShader,o=t.fragmentShader;const l=d0(t),c=f0(t),h=p0(t),u=m0(t),f=g0(t),d=s0(t),g=r0(s),v=i.createProgram();let p,m,y=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(_s).join(`
`),p.length>0&&(p+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(_s).join(`
`),m.length>0&&(m+=`
`)):(p=[Wl(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(_s).join(`
`),m=[Wl(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==jn?"#define TONE_MAPPING":"",t.toneMapping!==jn?ke.tonemapping_pars_fragment:"",t.toneMapping!==jn?n0("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ke.colorspace_pars_fragment,t0("linearToOutputTexel",t.outputColorSpace),i0(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(_s).join(`
`)),a=fo(a),a=Hl(a,t),a=Gl(a,t),o=fo(o),o=Hl(o,t),o=Gl(o,t),a=Vl(a),o=Vl(o),t.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,p=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,m=["#define varying in",t.glslVersion===ol?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===ol?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const x=y+p+a,T=y+m+o,I=kl(i,i.VERTEX_SHADER,x),R=kl(i,i.FRAGMENT_SHADER,T);i.attachShader(v,I),i.attachShader(v,R),t.index0AttributeName!==void 0?i.bindAttribLocation(v,0,t.index0AttributeName):t.morphTargets===!0&&i.bindAttribLocation(v,0,"position"),i.linkProgram(v);function S(M){if(r.debug.checkShaderErrors){const B=i.getProgramInfoLog(v).trim(),U=i.getShaderInfoLog(I).trim(),z=i.getShaderInfoLog(R).trim();let Y=!0,W=!0;if(i.getProgramParameter(v,i.LINK_STATUS)===!1)if(Y=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(i,v,I,R);else{const Z=zl(i,I,"vertex"),$=zl(i,R,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(v,i.VALIDATE_STATUS)+`

Material Name: `+M.name+`
Material Type: `+M.type+`

Program Info Log: `+B+`
`+Z+`
`+$)}else B!==""?console.warn("THREE.WebGLProgram: Program Info Log:",B):(U===""||z==="")&&(W=!1);W&&(M.diagnostics={runnable:Y,programLog:B,vertexShader:{log:U,prefix:p},fragmentShader:{log:z,prefix:m}})}i.deleteShader(I),i.deleteShader(R),P=new yr(i,v),N=a0(i,v)}let P;this.getUniforms=function(){return P===void 0&&S(this),P};let N;this.getAttributes=function(){return N===void 0&&S(this),N};let _=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return _===!1&&(_=i.getProgramParameter(v,Zm)),_},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Jm++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=I,this.fragmentShader=R,this}let _0=0;class y0{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,n=e.fragmentShader,i=this._getShaderStage(t),s=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(i)===!1&&(a.add(i),i.usedTimes++),a.has(s)===!1&&(a.add(s),s.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new x0(e),t.set(e,n)),n}}class x0{constructor(e){this.id=_0++,this.code=e,this.usedTimes=0}}function M0(r,e,t,n,i,s,a){const o=new Lo,l=new y0,c=new Set,h=[],u=i.logarithmicDepthBuffer,f=i.reverseDepthBuffer,d=i.vertexTextures;let g=i.precision;const v={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(_){return c.add(_),_===0?"uv":`uv${_}`}function m(_,M,B,U,z){const Y=U.fog,W=z.geometry,Z=_.isMeshStandardMaterial?U.environment:null,$=(_.isMeshStandardMaterial?t:e).get(_.envMap||Z),ue=$&&$.mapping===Lr?$.image.height:null,de=v[_.type];_.precision!==null&&(g=i.getMaxPrecision(_.precision),g!==_.precision&&console.warn("THREE.WebGLProgram.getParameters:",_.precision,"not supported, using",g,"instead."));const Se=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,je=Se!==void 0?Se.length:0;let tt=0;W.morphAttributes.position!==void 0&&(tt=1),W.morphAttributes.normal!==void 0&&(tt=2),W.morphAttributes.color!==void 0&&(tt=3);let K,te,xe,fe;if(de){const Vt=mn[de];K=Vt.vertexShader,te=Vt.fragmentShader}else K=_.vertexShader,te=_.fragmentShader,l.update(_),xe=l.getVertexShaderID(_),fe=l.getFragmentShaderID(_);const Fe=r.getRenderTarget(),Pe=z.isInstancedMesh===!0,We=z.isBatchedMesh===!0,at=!!_.map,Xe=!!_.matcap,D=!!$,Xt=!!_.aoMap,Ge=!!_.lightMap,Ye=!!_.bumpMap,Ie=!!_.normalMap,ut=!!_.displacementMap,Ne=!!_.emissiveMap,A=!!_.metalnessMap,b=!!_.roughnessMap,H=_.anisotropy>0,J=_.clearcoat>0,ee=_.dispersion>0,j=_.iridescence>0,Te=_.sheen>0,re=_.transmission>0,pe=H&&!!_.anisotropyMap,Ke=J&&!!_.clearcoatMap,ne=J&&!!_.clearcoatNormalMap,me=J&&!!_.clearcoatRoughnessMap,De=j&&!!_.iridescenceMap,Ue=j&&!!_.iridescenceThicknessMap,ge=Te&&!!_.sheenColorMap,Ve=Te&&!!_.sheenRoughnessMap,Oe=!!_.specularMap,lt=!!_.specularColorMap,F=!!_.specularIntensityMap,ce=re&&!!_.transmissionMap,X=re&&!!_.thicknessMap,Q=!!_.gradientMap,oe=!!_.alphaMap,he=_.alphaTest>0,qe=!!_.alphaHash,_t=!!_.extensions;let Gt=jn;_.toneMapped&&(Fe===null||Fe.isXRRenderTarget===!0)&&(Gt=r.toneMapping);const Ze={shaderID:de,shaderType:_.type,shaderName:_.name,vertexShader:K,fragmentShader:te,defines:_.defines,customVertexShaderID:xe,customFragmentShaderID:fe,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:g,batching:We,batchingColor:We&&z._colorsTexture!==null,instancing:Pe,instancingColor:Pe&&z.instanceColor!==null,instancingMorph:Pe&&z.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:Fe===null?r.outputColorSpace:Fe.isXRRenderTarget===!0?Fe.texture.colorSpace:Pt,alphaToCoverage:!!_.alphaToCoverage,map:at,matcap:Xe,envMap:D,envMapMode:D&&$.mapping,envMapCubeUVHeight:ue,aoMap:Xt,lightMap:Ge,bumpMap:Ye,normalMap:Ie,displacementMap:d&&ut,emissiveMap:Ne,normalMapObjectSpace:Ie&&_.normalMapType===fu,normalMapTangentSpace:Ie&&_.normalMapType===Zc,metalnessMap:A,roughnessMap:b,anisotropy:H,anisotropyMap:pe,clearcoat:J,clearcoatMap:Ke,clearcoatNormalMap:ne,clearcoatRoughnessMap:me,dispersion:ee,iridescence:j,iridescenceMap:De,iridescenceThicknessMap:Ue,sheen:Te,sheenColorMap:ge,sheenRoughnessMap:Ve,specularMap:Oe,specularColorMap:lt,specularIntensityMap:F,transmission:re,transmissionMap:ce,thicknessMap:X,gradientMap:Q,opaque:_.transparent===!1&&_.blending===Ni&&_.alphaToCoverage===!1,alphaMap:oe,alphaTest:he,alphaHash:qe,combine:_.combine,mapUv:at&&p(_.map.channel),aoMapUv:Xt&&p(_.aoMap.channel),lightMapUv:Ge&&p(_.lightMap.channel),bumpMapUv:Ye&&p(_.bumpMap.channel),normalMapUv:Ie&&p(_.normalMap.channel),displacementMapUv:ut&&p(_.displacementMap.channel),emissiveMapUv:Ne&&p(_.emissiveMap.channel),metalnessMapUv:A&&p(_.metalnessMap.channel),roughnessMapUv:b&&p(_.roughnessMap.channel),anisotropyMapUv:pe&&p(_.anisotropyMap.channel),clearcoatMapUv:Ke&&p(_.clearcoatMap.channel),clearcoatNormalMapUv:ne&&p(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:me&&p(_.clearcoatRoughnessMap.channel),iridescenceMapUv:De&&p(_.iridescenceMap.channel),iridescenceThicknessMapUv:Ue&&p(_.iridescenceThicknessMap.channel),sheenColorMapUv:ge&&p(_.sheenColorMap.channel),sheenRoughnessMapUv:Ve&&p(_.sheenRoughnessMap.channel),specularMapUv:Oe&&p(_.specularMap.channel),specularColorMapUv:lt&&p(_.specularColorMap.channel),specularIntensityMapUv:F&&p(_.specularIntensityMap.channel),transmissionMapUv:ce&&p(_.transmissionMap.channel),thicknessMapUv:X&&p(_.thicknessMap.channel),alphaMapUv:oe&&p(_.alphaMap.channel),vertexTangents:!!W.attributes.tangent&&(Ie||H),vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,pointsUvs:z.isPoints===!0&&!!W.attributes.uv&&(at||oe),fog:!!Y,useFog:_.fog===!0,fogExp2:!!Y&&Y.isFogExp2,flatShading:_.flatShading===!0,sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:f,skinning:z.isSkinnedMesh===!0,morphTargets:W.morphAttributes.position!==void 0,morphNormals:W.morphAttributes.normal!==void 0,morphColors:W.morphAttributes.color!==void 0,morphTargetsCount:je,morphTextureStride:tt,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:_.dithering,shadowMapEnabled:r.shadowMap.enabled&&B.length>0,shadowMapType:r.shadowMap.type,toneMapping:Gt,decodeVideoTexture:at&&_.map.isVideoTexture===!0&&$e.getTransfer(_.map.colorSpace)===ct,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===vt,flipSided:_.side===xt,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:_t&&_.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(_t&&_.extensions.multiDraw===!0||We)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return Ze.vertexUv1s=c.has(1),Ze.vertexUv2s=c.has(2),Ze.vertexUv3s=c.has(3),c.clear(),Ze}function y(_){const M=[];if(_.shaderID?M.push(_.shaderID):(M.push(_.customVertexShaderID),M.push(_.customFragmentShaderID)),_.defines!==void 0)for(const B in _.defines)M.push(B),M.push(_.defines[B]);return _.isRawShaderMaterial===!1&&(x(M,_),T(M,_),M.push(r.outputColorSpace)),M.push(_.customProgramCacheKey),M.join()}function x(_,M){_.push(M.precision),_.push(M.outputColorSpace),_.push(M.envMapMode),_.push(M.envMapCubeUVHeight),_.push(M.mapUv),_.push(M.alphaMapUv),_.push(M.lightMapUv),_.push(M.aoMapUv),_.push(M.bumpMapUv),_.push(M.normalMapUv),_.push(M.displacementMapUv),_.push(M.emissiveMapUv),_.push(M.metalnessMapUv),_.push(M.roughnessMapUv),_.push(M.anisotropyMapUv),_.push(M.clearcoatMapUv),_.push(M.clearcoatNormalMapUv),_.push(M.clearcoatRoughnessMapUv),_.push(M.iridescenceMapUv),_.push(M.iridescenceThicknessMapUv),_.push(M.sheenColorMapUv),_.push(M.sheenRoughnessMapUv),_.push(M.specularMapUv),_.push(M.specularColorMapUv),_.push(M.specularIntensityMapUv),_.push(M.transmissionMapUv),_.push(M.thicknessMapUv),_.push(M.combine),_.push(M.fogExp2),_.push(M.sizeAttenuation),_.push(M.morphTargetsCount),_.push(M.morphAttributeCount),_.push(M.numDirLights),_.push(M.numPointLights),_.push(M.numSpotLights),_.push(M.numSpotLightMaps),_.push(M.numHemiLights),_.push(M.numRectAreaLights),_.push(M.numDirLightShadows),_.push(M.numPointLightShadows),_.push(M.numSpotLightShadows),_.push(M.numSpotLightShadowsWithMaps),_.push(M.numLightProbes),_.push(M.shadowMapType),_.push(M.toneMapping),_.push(M.numClippingPlanes),_.push(M.numClipIntersection),_.push(M.depthPacking)}function T(_,M){o.disableAll(),M.supportsVertexTextures&&o.enable(0),M.instancing&&o.enable(1),M.instancingColor&&o.enable(2),M.instancingMorph&&o.enable(3),M.matcap&&o.enable(4),M.envMap&&o.enable(5),M.normalMapObjectSpace&&o.enable(6),M.normalMapTangentSpace&&o.enable(7),M.clearcoat&&o.enable(8),M.iridescence&&o.enable(9),M.alphaTest&&o.enable(10),M.vertexColors&&o.enable(11),M.vertexAlphas&&o.enable(12),M.vertexUv1s&&o.enable(13),M.vertexUv2s&&o.enable(14),M.vertexUv3s&&o.enable(15),M.vertexTangents&&o.enable(16),M.anisotropy&&o.enable(17),M.alphaHash&&o.enable(18),M.batching&&o.enable(19),M.dispersion&&o.enable(20),M.batchingColor&&o.enable(21),_.push(o.mask),o.disableAll(),M.fog&&o.enable(0),M.useFog&&o.enable(1),M.flatShading&&o.enable(2),M.logarithmicDepthBuffer&&o.enable(3),M.reverseDepthBuffer&&o.enable(4),M.skinning&&o.enable(5),M.morphTargets&&o.enable(6),M.morphNormals&&o.enable(7),M.morphColors&&o.enable(8),M.premultipliedAlpha&&o.enable(9),M.shadowMapEnabled&&o.enable(10),M.doubleSided&&o.enable(11),M.flipSided&&o.enable(12),M.useDepthPacking&&o.enable(13),M.dithering&&o.enable(14),M.transmission&&o.enable(15),M.sheen&&o.enable(16),M.opaque&&o.enable(17),M.pointsUvs&&o.enable(18),M.decodeVideoTexture&&o.enable(19),M.alphaToCoverage&&o.enable(20),_.push(o.mask)}function I(_){const M=v[_.type];let B;if(M){const U=mn[M];B=As.clone(U.uniforms)}else B=_.uniforms;return B}function R(_,M){let B;for(let U=0,z=h.length;U<z;U++){const Y=h[U];if(Y.cacheKey===M){B=Y,++B.usedTimes;break}}return B===void 0&&(B=new v0(r,M,_,s),h.push(B)),B}function S(_){if(--_.usedTimes===0){const M=h.indexOf(_);h[M]=h[h.length-1],h.pop(),_.destroy()}}function P(_){l.remove(_)}function N(){l.dispose()}return{getParameters:m,getProgramCacheKey:y,getUniforms:I,acquireProgram:R,releaseProgram:S,releaseShaderCache:P,programs:h,dispose:N}}function b0(){let r=new WeakMap;function e(a){return r.has(a)}function t(a){let o=r.get(a);return o===void 0&&(o={},r.set(a,o)),o}function n(a){r.delete(a)}function i(a,o,l){r.get(a)[o]=l}function s(){r=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:s}}function S0(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.material.id!==e.material.id?r.material.id-e.material.id:r.z!==e.z?r.z-e.z:r.id-e.id}function Xl(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.z!==e.z?e.z-r.z:r.id-e.id}function ql(){const r=[];let e=0;const t=[],n=[],i=[];function s(){e=0,t.length=0,n.length=0,i.length=0}function a(u,f,d,g,v,p){let m=r[e];return m===void 0?(m={id:u.id,object:u,geometry:f,material:d,groupOrder:g,renderOrder:u.renderOrder,z:v,group:p},r[e]=m):(m.id=u.id,m.object=u,m.geometry=f,m.material=d,m.groupOrder=g,m.renderOrder=u.renderOrder,m.z=v,m.group=p),e++,m}function o(u,f,d,g,v,p){const m=a(u,f,d,g,v,p);d.transmission>0?n.push(m):d.transparent===!0?i.push(m):t.push(m)}function l(u,f,d,g,v,p){const m=a(u,f,d,g,v,p);d.transmission>0?n.unshift(m):d.transparent===!0?i.unshift(m):t.unshift(m)}function c(u,f){t.length>1&&t.sort(u||S0),n.length>1&&n.sort(f||Xl),i.length>1&&i.sort(f||Xl)}function h(){for(let u=e,f=r.length;u<f;u++){const d=r[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:n,transparent:i,init:s,push:o,unshift:l,finish:h,sort:c}}function T0(){let r=new WeakMap;function e(n,i){const s=r.get(n);let a;return s===void 0?(a=new ql,r.set(n,[a])):i>=s.length?(a=new ql,s.push(a)):a=s[i],a}function t(){r=new WeakMap}return{get:e,dispose:t}}function w0(){const r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new C,color:new ye};break;case"SpotLight":t={position:new C,direction:new C,color:new ye,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new C,color:new ye,distance:0,decay:0};break;case"HemisphereLight":t={direction:new C,skyColor:new ye,groundColor:new ye};break;case"RectAreaLight":t={color:new ye,position:new C,halfWidth:new C,halfHeight:new C};break}return r[e.id]=t,t}}}function E0(){const r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Me};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Me};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Me,shadowCameraNear:1,shadowCameraFar:1e3};break}return r[e.id]=t,t}}}let A0=0;function R0(r,e){return(e.castShadow?2:0)-(r.castShadow?2:0)+(e.map?1:0)-(r.map?1:0)}function C0(r){const e=new w0,t=E0(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new C);const i=new C,s=new Be,a=new Be;function o(c){let h=0,u=0,f=0;for(let N=0;N<9;N++)n.probe[N].set(0,0,0);let d=0,g=0,v=0,p=0,m=0,y=0,x=0,T=0,I=0,R=0,S=0;c.sort(R0);for(let N=0,_=c.length;N<_;N++){const M=c[N],B=M.color,U=M.intensity,z=M.distance,Y=M.shadow&&M.shadow.map?M.shadow.map.texture:null;if(M.isAmbientLight)h+=B.r*U,u+=B.g*U,f+=B.b*U;else if(M.isLightProbe){for(let W=0;W<9;W++)n.probe[W].addScaledVector(M.sh.coefficients[W],U);S++}else if(M.isDirectionalLight){const W=e.get(M);if(W.color.copy(M.color).multiplyScalar(M.intensity),M.castShadow){const Z=M.shadow,$=t.get(M);$.shadowIntensity=Z.intensity,$.shadowBias=Z.bias,$.shadowNormalBias=Z.normalBias,$.shadowRadius=Z.radius,$.shadowMapSize=Z.mapSize,n.directionalShadow[d]=$,n.directionalShadowMap[d]=Y,n.directionalShadowMatrix[d]=M.shadow.matrix,y++}n.directional[d]=W,d++}else if(M.isSpotLight){const W=e.get(M);W.position.setFromMatrixPosition(M.matrixWorld),W.color.copy(B).multiplyScalar(U),W.distance=z,W.coneCos=Math.cos(M.angle),W.penumbraCos=Math.cos(M.angle*(1-M.penumbra)),W.decay=M.decay,n.spot[v]=W;const Z=M.shadow;if(M.map&&(n.spotLightMap[I]=M.map,I++,Z.updateMatrices(M),M.castShadow&&R++),n.spotLightMatrix[v]=Z.matrix,M.castShadow){const $=t.get(M);$.shadowIntensity=Z.intensity,$.shadowBias=Z.bias,$.shadowNormalBias=Z.normalBias,$.shadowRadius=Z.radius,$.shadowMapSize=Z.mapSize,n.spotShadow[v]=$,n.spotShadowMap[v]=Y,T++}v++}else if(M.isRectAreaLight){const W=e.get(M);W.color.copy(B).multiplyScalar(U),W.halfWidth.set(M.width*.5,0,0),W.halfHeight.set(0,M.height*.5,0),n.rectArea[p]=W,p++}else if(M.isPointLight){const W=e.get(M);if(W.color.copy(M.color).multiplyScalar(M.intensity),W.distance=M.distance,W.decay=M.decay,M.castShadow){const Z=M.shadow,$=t.get(M);$.shadowIntensity=Z.intensity,$.shadowBias=Z.bias,$.shadowNormalBias=Z.normalBias,$.shadowRadius=Z.radius,$.shadowMapSize=Z.mapSize,$.shadowCameraNear=Z.camera.near,$.shadowCameraFar=Z.camera.far,n.pointShadow[g]=$,n.pointShadowMap[g]=Y,n.pointShadowMatrix[g]=M.shadow.matrix,x++}n.point[g]=W,g++}else if(M.isHemisphereLight){const W=e.get(M);W.skyColor.copy(M.color).multiplyScalar(U),W.groundColor.copy(M.groundColor).multiplyScalar(U),n.hemi[m]=W,m++}}p>0&&(r.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=se.LTC_FLOAT_1,n.rectAreaLTC2=se.LTC_FLOAT_2):(n.rectAreaLTC1=se.LTC_HALF_1,n.rectAreaLTC2=se.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;const P=n.hash;(P.directionalLength!==d||P.pointLength!==g||P.spotLength!==v||P.rectAreaLength!==p||P.hemiLength!==m||P.numDirectionalShadows!==y||P.numPointShadows!==x||P.numSpotShadows!==T||P.numSpotMaps!==I||P.numLightProbes!==S)&&(n.directional.length=d,n.spot.length=v,n.rectArea.length=p,n.point.length=g,n.hemi.length=m,n.directionalShadow.length=y,n.directionalShadowMap.length=y,n.pointShadow.length=x,n.pointShadowMap.length=x,n.spotShadow.length=T,n.spotShadowMap.length=T,n.directionalShadowMatrix.length=y,n.pointShadowMatrix.length=x,n.spotLightMatrix.length=T+I-R,n.spotLightMap.length=I,n.numSpotLightShadowsWithMaps=R,n.numLightProbes=S,P.directionalLength=d,P.pointLength=g,P.spotLength=v,P.rectAreaLength=p,P.hemiLength=m,P.numDirectionalShadows=y,P.numPointShadows=x,P.numSpotShadows=T,P.numSpotMaps=I,P.numLightProbes=S,n.version=A0++)}function l(c,h){let u=0,f=0,d=0,g=0,v=0;const p=h.matrixWorldInverse;for(let m=0,y=c.length;m<y;m++){const x=c[m];if(x.isDirectionalLight){const T=n.directional[u];T.direction.setFromMatrixPosition(x.matrixWorld),i.setFromMatrixPosition(x.target.matrixWorld),T.direction.sub(i),T.direction.transformDirection(p),u++}else if(x.isSpotLight){const T=n.spot[d];T.position.setFromMatrixPosition(x.matrixWorld),T.position.applyMatrix4(p),T.direction.setFromMatrixPosition(x.matrixWorld),i.setFromMatrixPosition(x.target.matrixWorld),T.direction.sub(i),T.direction.transformDirection(p),d++}else if(x.isRectAreaLight){const T=n.rectArea[g];T.position.setFromMatrixPosition(x.matrixWorld),T.position.applyMatrix4(p),a.identity(),s.copy(x.matrixWorld),s.premultiply(p),a.extractRotation(s),T.halfWidth.set(x.width*.5,0,0),T.halfHeight.set(0,x.height*.5,0),T.halfWidth.applyMatrix4(a),T.halfHeight.applyMatrix4(a),g++}else if(x.isPointLight){const T=n.point[f];T.position.setFromMatrixPosition(x.matrixWorld),T.position.applyMatrix4(p),f++}else if(x.isHemisphereLight){const T=n.hemi[v];T.direction.setFromMatrixPosition(x.matrixWorld),T.direction.transformDirection(p),v++}}}return{setup:o,setupView:l,state:n}}function $l(r){const e=new C0(r),t=[],n=[];function i(h){c.camera=h,t.length=0,n.length=0}function s(h){t.push(h)}function a(h){n.push(h)}function o(){e.setup(t)}function l(h){e.setupView(t,h)}const c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:i,state:c,setupLights:o,setupLightsView:l,pushLight:s,pushShadow:a}}function P0(r){let e=new WeakMap;function t(i,s=0){const a=e.get(i);let o;return a===void 0?(o=new $l(r),e.set(i,[o])):s>=a.length?(o=new $l(r),a.push(o)):o=a[s],o}function n(){e=new WeakMap}return{get:t,dispose:n}}class L0 extends pn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=uu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class I0 extends pn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const D0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,U0=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function N0(r,e,t){let n=new Io;const i=new Me,s=new Me,a=new Je,o=new L0({depthPacking:du}),l=new I0,c={},h=t.maxTextureSize,u={[Fn]:xt,[xt]:Fn,[vt]:vt},f=new zt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Me},radius:{value:4}},vertexShader:D0,fragmentShader:U0}),d=f.clone();d.defines.HORIZONTAL_PASS=1;const g=new Et;g.setAttribute("position",new Ht(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new L(g,f),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Lc;let m=this.type;this.render=function(R,S,P){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||R.length===0)return;const N=r.getRenderTarget(),_=r.getActiveCubeFace(),M=r.getActiveMipmapLevel(),B=r.state;B.setBlending(Un),B.buffers.color.setClear(1,1,1,1),B.buffers.depth.setTest(!0),B.setScissorTest(!1);const U=m!==Cn&&this.type===Cn,z=m===Cn&&this.type!==Cn;for(let Y=0,W=R.length;Y<W;Y++){const Z=R[Y],$=Z.shadow;if($===void 0){console.warn("THREE.WebGLShadowMap:",Z,"has no shadow.");continue}if($.autoUpdate===!1&&$.needsUpdate===!1)continue;i.copy($.mapSize);const ue=$.getFrameExtents();if(i.multiply(ue),s.copy($.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(s.x=Math.floor(h/ue.x),i.x=s.x*ue.x,$.mapSize.x=s.x),i.y>h&&(s.y=Math.floor(h/ue.y),i.y=s.y*ue.y,$.mapSize.y=s.y)),$.map===null||U===!0||z===!0){const Se=this.type!==Cn?{minFilter:kt,magFilter:kt}:{};$.map!==null&&$.map.dispose(),$.map=new fn(i.x,i.y,Se),$.map.texture.name=Z.name+".shadowMap",$.camera.updateProjectionMatrix()}r.setRenderTarget($.map),r.clear();const de=$.getViewportCount();for(let Se=0;Se<de;Se++){const je=$.getViewport(Se);a.set(s.x*je.x,s.y*je.y,s.x*je.z,s.y*je.w),B.viewport(a),$.updateMatrices(Z,Se),n=$.getFrustum(),T(S,P,$.camera,Z,this.type)}$.isPointLightShadow!==!0&&this.type===Cn&&y($,P),$.needsUpdate=!1}m=this.type,p.needsUpdate=!1,r.setRenderTarget(N,_,M)};function y(R,S){const P=e.update(v);f.defines.VSM_SAMPLES!==R.blurSamples&&(f.defines.VSM_SAMPLES=R.blurSamples,d.defines.VSM_SAMPLES=R.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),R.mapPass===null&&(R.mapPass=new fn(i.x,i.y)),f.uniforms.shadow_pass.value=R.map.texture,f.uniforms.resolution.value=R.mapSize,f.uniforms.radius.value=R.radius,r.setRenderTarget(R.mapPass),r.clear(),r.renderBufferDirect(S,null,P,f,v,null),d.uniforms.shadow_pass.value=R.mapPass.texture,d.uniforms.resolution.value=R.mapSize,d.uniforms.radius.value=R.radius,r.setRenderTarget(R.map),r.clear(),r.renderBufferDirect(S,null,P,d,v,null)}function x(R,S,P,N){let _=null;const M=P.isPointLight===!0?R.customDistanceMaterial:R.customDepthMaterial;if(M!==void 0)_=M;else if(_=P.isPointLight===!0?l:o,r.localClippingEnabled&&S.clipShadows===!0&&Array.isArray(S.clippingPlanes)&&S.clippingPlanes.length!==0||S.displacementMap&&S.displacementScale!==0||S.alphaMap&&S.alphaTest>0||S.map&&S.alphaTest>0){const B=_.uuid,U=S.uuid;let z=c[B];z===void 0&&(z={},c[B]=z);let Y=z[U];Y===void 0&&(Y=_.clone(),z[U]=Y,S.addEventListener("dispose",I)),_=Y}if(_.visible=S.visible,_.wireframe=S.wireframe,N===Cn?_.side=S.shadowSide!==null?S.shadowSide:S.side:_.side=S.shadowSide!==null?S.shadowSide:u[S.side],_.alphaMap=S.alphaMap,_.alphaTest=S.alphaTest,_.map=S.map,_.clipShadows=S.clipShadows,_.clippingPlanes=S.clippingPlanes,_.clipIntersection=S.clipIntersection,_.displacementMap=S.displacementMap,_.displacementScale=S.displacementScale,_.displacementBias=S.displacementBias,_.wireframeLinewidth=S.wireframeLinewidth,_.linewidth=S.linewidth,P.isPointLight===!0&&_.isMeshDistanceMaterial===!0){const B=r.properties.get(_);B.light=P}return _}function T(R,S,P,N,_){if(R.visible===!1)return;if(R.layers.test(S.layers)&&(R.isMesh||R.isLine||R.isPoints)&&(R.castShadow||R.receiveShadow&&_===Cn)&&(!R.frustumCulled||n.intersectsObject(R))){R.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse,R.matrixWorld);const U=e.update(R),z=R.material;if(Array.isArray(z)){const Y=U.groups;for(let W=0,Z=Y.length;W<Z;W++){const $=Y[W],ue=z[$.materialIndex];if(ue&&ue.visible){const de=x(R,ue,N,_);R.onBeforeShadow(r,R,S,P,U,de,$),r.renderBufferDirect(P,null,U,de,R,$),R.onAfterShadow(r,R,S,P,U,de,$)}}}else if(z.visible){const Y=x(R,z,N,_);R.onBeforeShadow(r,R,S,P,U,Y,null),r.renderBufferDirect(P,null,U,Y,R,null),R.onAfterShadow(r,R,S,P,U,Y,null)}}const B=R.children;for(let U=0,z=B.length;U<z;U++)T(B[U],S,P,N,_)}function I(R){R.target.removeEventListener("dispose",I);for(const P in c){const N=c[P],_=R.target.uuid;_ in N&&(N[_].dispose(),delete N[_])}}}const B0={[Ca]:Pa,[La]:Ua,[Ia]:Na,[zi]:Da,[Pa]:Ca,[Ua]:La,[Na]:Ia,[Da]:zi};function F0(r){function e(){let F=!1;const ce=new Je;let X=null;const Q=new Je(0,0,0,0);return{setMask:function(oe){X!==oe&&!F&&(r.colorMask(oe,oe,oe,oe),X=oe)},setLocked:function(oe){F=oe},setClear:function(oe,he,qe,_t,Gt){Gt===!0&&(oe*=_t,he*=_t,qe*=_t),ce.set(oe,he,qe,_t),Q.equals(ce)===!1&&(r.clearColor(oe,he,qe,_t),Q.copy(ce))},reset:function(){F=!1,X=null,Q.set(-1,0,0,0)}}}function t(){let F=!1,ce=!1,X=null,Q=null,oe=null;return{setReversed:function(he){ce=he},setTest:function(he){he?xe(r.DEPTH_TEST):fe(r.DEPTH_TEST)},setMask:function(he){X!==he&&!F&&(r.depthMask(he),X=he)},setFunc:function(he){if(ce&&(he=B0[he]),Q!==he){switch(he){case Ca:r.depthFunc(r.NEVER);break;case Pa:r.depthFunc(r.ALWAYS);break;case La:r.depthFunc(r.LESS);break;case zi:r.depthFunc(r.LEQUAL);break;case Ia:r.depthFunc(r.EQUAL);break;case Da:r.depthFunc(r.GEQUAL);break;case Ua:r.depthFunc(r.GREATER);break;case Na:r.depthFunc(r.NOTEQUAL);break;default:r.depthFunc(r.LEQUAL)}Q=he}},setLocked:function(he){F=he},setClear:function(he){oe!==he&&(r.clearDepth(he),oe=he)},reset:function(){F=!1,X=null,Q=null,oe=null}}}function n(){let F=!1,ce=null,X=null,Q=null,oe=null,he=null,qe=null,_t=null,Gt=null;return{setTest:function(Ze){F||(Ze?xe(r.STENCIL_TEST):fe(r.STENCIL_TEST))},setMask:function(Ze){ce!==Ze&&!F&&(r.stencilMask(Ze),ce=Ze)},setFunc:function(Ze,Vt,bn){(X!==Ze||Q!==Vt||oe!==bn)&&(r.stencilFunc(Ze,Vt,bn),X=Ze,Q=Vt,oe=bn)},setOp:function(Ze,Vt,bn){(he!==Ze||qe!==Vt||_t!==bn)&&(r.stencilOp(Ze,Vt,bn),he=Ze,qe=Vt,_t=bn)},setLocked:function(Ze){F=Ze},setClear:function(Ze){Gt!==Ze&&(r.clearStencil(Ze),Gt=Ze)},reset:function(){F=!1,ce=null,X=null,Q=null,oe=null,he=null,qe=null,_t=null,Gt=null}}}const i=new e,s=new t,a=new n,o=new WeakMap,l=new WeakMap;let c={},h={},u=new WeakMap,f=[],d=null,g=!1,v=null,p=null,m=null,y=null,x=null,T=null,I=null,R=new ye(0,0,0),S=0,P=!1,N=null,_=null,M=null,B=null,U=null;const z=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let Y=!1,W=0;const Z=r.getParameter(r.VERSION);Z.indexOf("WebGL")!==-1?(W=parseFloat(/^WebGL (\d)/.exec(Z)[1]),Y=W>=1):Z.indexOf("OpenGL ES")!==-1&&(W=parseFloat(/^OpenGL ES (\d)/.exec(Z)[1]),Y=W>=2);let $=null,ue={};const de=r.getParameter(r.SCISSOR_BOX),Se=r.getParameter(r.VIEWPORT),je=new Je().fromArray(de),tt=new Je().fromArray(Se);function K(F,ce,X,Q){const oe=new Uint8Array(4),he=r.createTexture();r.bindTexture(F,he),r.texParameteri(F,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(F,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let qe=0;qe<X;qe++)F===r.TEXTURE_3D||F===r.TEXTURE_2D_ARRAY?r.texImage3D(ce,0,r.RGBA,1,1,Q,0,r.RGBA,r.UNSIGNED_BYTE,oe):r.texImage2D(ce+qe,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,oe);return he}const te={};te[r.TEXTURE_2D]=K(r.TEXTURE_2D,r.TEXTURE_2D,1),te[r.TEXTURE_CUBE_MAP]=K(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),te[r.TEXTURE_2D_ARRAY]=K(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),te[r.TEXTURE_3D]=K(r.TEXTURE_3D,r.TEXTURE_3D,1,1),i.setClear(0,0,0,1),s.setClear(1),a.setClear(0),xe(r.DEPTH_TEST),s.setFunc(zi),Ge(!1),Ye(Qo),xe(r.CULL_FACE),D(Un);function xe(F){c[F]!==!0&&(r.enable(F),c[F]=!0)}function fe(F){c[F]!==!1&&(r.disable(F),c[F]=!1)}function Fe(F,ce){return h[F]!==ce?(r.bindFramebuffer(F,ce),h[F]=ce,F===r.DRAW_FRAMEBUFFER&&(h[r.FRAMEBUFFER]=ce),F===r.FRAMEBUFFER&&(h[r.DRAW_FRAMEBUFFER]=ce),!0):!1}function Pe(F,ce){let X=f,Q=!1;if(F){X=u.get(ce),X===void 0&&(X=[],u.set(ce,X));const oe=F.textures;if(X.length!==oe.length||X[0]!==r.COLOR_ATTACHMENT0){for(let he=0,qe=oe.length;he<qe;he++)X[he]=r.COLOR_ATTACHMENT0+he;X.length=oe.length,Q=!0}}else X[0]!==r.BACK&&(X[0]=r.BACK,Q=!0);Q&&r.drawBuffers(X)}function We(F){return d!==F?(r.useProgram(F),d=F,!0):!1}const at={[li]:r.FUNC_ADD,[Gh]:r.FUNC_SUBTRACT,[Vh]:r.FUNC_REVERSE_SUBTRACT};at[Wh]=r.MIN,at[Xh]=r.MAX;const Xe={[qh]:r.ZERO,[$h]:r.ONE,[Yh]:r.SRC_COLOR,[Aa]:r.SRC_ALPHA,[eu]:r.SRC_ALPHA_SATURATE,[Jh]:r.DST_COLOR,[jh]:r.DST_ALPHA,[Kh]:r.ONE_MINUS_SRC_COLOR,[Ra]:r.ONE_MINUS_SRC_ALPHA,[Qh]:r.ONE_MINUS_DST_COLOR,[Zh]:r.ONE_MINUS_DST_ALPHA,[tu]:r.CONSTANT_COLOR,[nu]:r.ONE_MINUS_CONSTANT_COLOR,[iu]:r.CONSTANT_ALPHA,[su]:r.ONE_MINUS_CONSTANT_ALPHA};function D(F,ce,X,Q,oe,he,qe,_t,Gt,Ze){if(F===Un){g===!0&&(fe(r.BLEND),g=!1);return}if(g===!1&&(xe(r.BLEND),g=!0),F!==Hh){if(F!==v||Ze!==P){if((p!==li||x!==li)&&(r.blendEquation(r.FUNC_ADD),p=li,x=li),Ze)switch(F){case Ni:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case un:r.blendFunc(r.ONE,r.ONE);break;case el:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case tl:r.blendFuncSeparate(r.ZERO,r.SRC_COLOR,r.ZERO,r.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}else switch(F){case Ni:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case un:r.blendFunc(r.SRC_ALPHA,r.ONE);break;case el:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case tl:r.blendFunc(r.ZERO,r.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}m=null,y=null,T=null,I=null,R.set(0,0,0),S=0,v=F,P=Ze}return}oe=oe||ce,he=he||X,qe=qe||Q,(ce!==p||oe!==x)&&(r.blendEquationSeparate(at[ce],at[oe]),p=ce,x=oe),(X!==m||Q!==y||he!==T||qe!==I)&&(r.blendFuncSeparate(Xe[X],Xe[Q],Xe[he],Xe[qe]),m=X,y=Q,T=he,I=qe),(_t.equals(R)===!1||Gt!==S)&&(r.blendColor(_t.r,_t.g,_t.b,Gt),R.copy(_t),S=Gt),v=F,P=!1}function Xt(F,ce){F.side===vt?fe(r.CULL_FACE):xe(r.CULL_FACE);let X=F.side===xt;ce&&(X=!X),Ge(X),F.blending===Ni&&F.transparent===!1?D(Un):D(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),s.setFunc(F.depthFunc),s.setTest(F.depthTest),s.setMask(F.depthWrite),i.setMask(F.colorWrite);const Q=F.stencilWrite;a.setTest(Q),Q&&(a.setMask(F.stencilWriteMask),a.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),a.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),ut(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?xe(r.SAMPLE_ALPHA_TO_COVERAGE):fe(r.SAMPLE_ALPHA_TO_COVERAGE)}function Ge(F){N!==F&&(F?r.frontFace(r.CW):r.frontFace(r.CCW),N=F)}function Ye(F){F!==kh?(xe(r.CULL_FACE),F!==_&&(F===Qo?r.cullFace(r.BACK):F===zh?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):fe(r.CULL_FACE),_=F}function Ie(F){F!==M&&(Y&&r.lineWidth(F),M=F)}function ut(F,ce,X){F?(xe(r.POLYGON_OFFSET_FILL),(B!==ce||U!==X)&&(r.polygonOffset(ce,X),B=ce,U=X)):fe(r.POLYGON_OFFSET_FILL)}function Ne(F){F?xe(r.SCISSOR_TEST):fe(r.SCISSOR_TEST)}function A(F){F===void 0&&(F=r.TEXTURE0+z-1),$!==F&&(r.activeTexture(F),$=F)}function b(F,ce,X){X===void 0&&($===null?X=r.TEXTURE0+z-1:X=$);let Q=ue[X];Q===void 0&&(Q={type:void 0,texture:void 0},ue[X]=Q),(Q.type!==F||Q.texture!==ce)&&($!==X&&(r.activeTexture(X),$=X),r.bindTexture(F,ce||te[F]),Q.type=F,Q.texture=ce)}function H(){const F=ue[$];F!==void 0&&F.type!==void 0&&(r.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function J(){try{r.compressedTexImage2D.apply(r,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function ee(){try{r.compressedTexImage3D.apply(r,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function j(){try{r.texSubImage2D.apply(r,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Te(){try{r.texSubImage3D.apply(r,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function re(){try{r.compressedTexSubImage2D.apply(r,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function pe(){try{r.compressedTexSubImage3D.apply(r,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Ke(){try{r.texStorage2D.apply(r,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function ne(){try{r.texStorage3D.apply(r,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function me(){try{r.texImage2D.apply(r,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function De(){try{r.texImage3D.apply(r,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Ue(F){je.equals(F)===!1&&(r.scissor(F.x,F.y,F.z,F.w),je.copy(F))}function ge(F){tt.equals(F)===!1&&(r.viewport(F.x,F.y,F.z,F.w),tt.copy(F))}function Ve(F,ce){let X=l.get(ce);X===void 0&&(X=new WeakMap,l.set(ce,X));let Q=X.get(F);Q===void 0&&(Q=r.getUniformBlockIndex(ce,F.name),X.set(F,Q))}function Oe(F,ce){const Q=l.get(ce).get(F);o.get(ce)!==Q&&(r.uniformBlockBinding(ce,Q,F.__bindingPointIndex),o.set(ce,Q))}function lt(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),c={},$=null,ue={},h={},u=new WeakMap,f=[],d=null,g=!1,v=null,p=null,m=null,y=null,x=null,T=null,I=null,R=new ye(0,0,0),S=0,P=!1,N=null,_=null,M=null,B=null,U=null,je.set(0,0,r.canvas.width,r.canvas.height),tt.set(0,0,r.canvas.width,r.canvas.height),i.reset(),s.reset(),a.reset()}return{buffers:{color:i,depth:s,stencil:a},enable:xe,disable:fe,bindFramebuffer:Fe,drawBuffers:Pe,useProgram:We,setBlending:D,setMaterial:Xt,setFlipSided:Ge,setCullFace:Ye,setLineWidth:Ie,setPolygonOffset:ut,setScissorTest:Ne,activeTexture:A,bindTexture:b,unbindTexture:H,compressedTexImage2D:J,compressedTexImage3D:ee,texImage2D:me,texImage3D:De,updateUBOMapping:Ve,uniformBlockBinding:Oe,texStorage2D:Ke,texStorage3D:ne,texSubImage2D:j,texSubImage3D:Te,compressedTexSubImage2D:re,compressedTexSubImage3D:pe,scissor:Ue,viewport:ge,reset:lt}}function Yl(r,e,t,n){const i=O0(n);switch(t){case Wc:return r*e;case qc:return r*e;case $c:return r*e*2;case wo:return r*e/i.components*i.byteLength;case Eo:return r*e/i.components*i.byteLength;case Yc:return r*e*2/i.components*i.byteLength;case Ao:return r*e*2/i.components*i.byteLength;case Xc:return r*e*3/i.components*i.byteLength;case tn:return r*e*4/i.components*i.byteLength;case Ro:return r*e*4/i.components*i.byteLength;case fr:case pr:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*8;case mr:case gr:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case ka:case Ha:return Math.max(r,16)*Math.max(e,8)/4;case Oa:case za:return Math.max(r,8)*Math.max(e,8)/2;case Ga:case Va:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*8;case Wa:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case Xa:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case qa:return Math.floor((r+4)/5)*Math.floor((e+3)/4)*16;case $a:return Math.floor((r+4)/5)*Math.floor((e+4)/5)*16;case Ya:return Math.floor((r+5)/6)*Math.floor((e+4)/5)*16;case Ka:return Math.floor((r+5)/6)*Math.floor((e+5)/6)*16;case ja:return Math.floor((r+7)/8)*Math.floor((e+4)/5)*16;case Za:return Math.floor((r+7)/8)*Math.floor((e+5)/6)*16;case Ja:return Math.floor((r+7)/8)*Math.floor((e+7)/8)*16;case Qa:return Math.floor((r+9)/10)*Math.floor((e+4)/5)*16;case eo:return Math.floor((r+9)/10)*Math.floor((e+5)/6)*16;case to:return Math.floor((r+9)/10)*Math.floor((e+7)/8)*16;case no:return Math.floor((r+9)/10)*Math.floor((e+9)/10)*16;case io:return Math.floor((r+11)/12)*Math.floor((e+9)/10)*16;case so:return Math.floor((r+11)/12)*Math.floor((e+11)/12)*16;case vr:case ro:case ao:return Math.ceil(r/4)*Math.ceil(e/4)*16;case Kc:case oo:return Math.ceil(r/4)*Math.ceil(e/4)*8;case lo:case co:return Math.ceil(r/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function O0(r){switch(r){case On:case Hc:return{byteLength:1,components:1};case Ss:case Gc:case Nn:return{byteLength:2,components:1};case So:case To:return{byteLength:2,components:4};case hi:case bo:case hn:return{byteLength:4,components:1};case Vc:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${r}.`)}function k0(r,e,t,n,i,s,a){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Me,h=new WeakMap;let u;const f=new WeakMap;let d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(A,b){return d?new OffscreenCanvas(A,b):Es("canvas")}function v(A,b,H){let J=1;const ee=Ne(A);if((ee.width>H||ee.height>H)&&(J=H/Math.max(ee.width,ee.height)),J<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){const j=Math.floor(J*ee.width),Te=Math.floor(J*ee.height);u===void 0&&(u=g(j,Te));const re=b?g(j,Te):u;return re.width=j,re.height=Te,re.getContext("2d").drawImage(A,0,0,j,Te),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ee.width+"x"+ee.height+") to ("+j+"x"+Te+")."),re}else return"data"in A&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ee.width+"x"+ee.height+")."),A;return A}function p(A){return A.generateMipmaps&&A.minFilter!==kt&&A.minFilter!==Wt}function m(A){r.generateMipmap(A)}function y(A,b,H,J,ee=!1){if(A!==null){if(r[A]!==void 0)return r[A];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let j=b;if(b===r.RED&&(H===r.FLOAT&&(j=r.R32F),H===r.HALF_FLOAT&&(j=r.R16F),H===r.UNSIGNED_BYTE&&(j=r.R8)),b===r.RED_INTEGER&&(H===r.UNSIGNED_BYTE&&(j=r.R8UI),H===r.UNSIGNED_SHORT&&(j=r.R16UI),H===r.UNSIGNED_INT&&(j=r.R32UI),H===r.BYTE&&(j=r.R8I),H===r.SHORT&&(j=r.R16I),H===r.INT&&(j=r.R32I)),b===r.RG&&(H===r.FLOAT&&(j=r.RG32F),H===r.HALF_FLOAT&&(j=r.RG16F),H===r.UNSIGNED_BYTE&&(j=r.RG8)),b===r.RG_INTEGER&&(H===r.UNSIGNED_BYTE&&(j=r.RG8UI),H===r.UNSIGNED_SHORT&&(j=r.RG16UI),H===r.UNSIGNED_INT&&(j=r.RG32UI),H===r.BYTE&&(j=r.RG8I),H===r.SHORT&&(j=r.RG16I),H===r.INT&&(j=r.RG32I)),b===r.RGB_INTEGER&&(H===r.UNSIGNED_BYTE&&(j=r.RGB8UI),H===r.UNSIGNED_SHORT&&(j=r.RGB16UI),H===r.UNSIGNED_INT&&(j=r.RGB32UI),H===r.BYTE&&(j=r.RGB8I),H===r.SHORT&&(j=r.RGB16I),H===r.INT&&(j=r.RGB32I)),b===r.RGBA_INTEGER&&(H===r.UNSIGNED_BYTE&&(j=r.RGBA8UI),H===r.UNSIGNED_SHORT&&(j=r.RGBA16UI),H===r.UNSIGNED_INT&&(j=r.RGBA32UI),H===r.BYTE&&(j=r.RGBA8I),H===r.SHORT&&(j=r.RGBA16I),H===r.INT&&(j=r.RGBA32I)),b===r.RGB&&H===r.UNSIGNED_INT_5_9_9_9_REV&&(j=r.RGB9_E5),b===r.RGBA){const Te=ee?Mr:$e.getTransfer(J);H===r.FLOAT&&(j=r.RGBA32F),H===r.HALF_FLOAT&&(j=r.RGBA16F),H===r.UNSIGNED_BYTE&&(j=Te===ct?r.SRGB8_ALPHA8:r.RGBA8),H===r.UNSIGNED_SHORT_4_4_4_4&&(j=r.RGBA4),H===r.UNSIGNED_SHORT_5_5_5_1&&(j=r.RGB5_A1)}return(j===r.R16F||j===r.R32F||j===r.RG16F||j===r.RG32F||j===r.RGBA16F||j===r.RGBA32F)&&e.get("EXT_color_buffer_float"),j}function x(A,b){let H;return A?b===null||b===hi||b===Vi?H=r.DEPTH24_STENCIL8:b===hn?H=r.DEPTH32F_STENCIL8:b===Ss&&(H=r.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===hi||b===Vi?H=r.DEPTH_COMPONENT24:b===hn?H=r.DEPTH_COMPONENT32F:b===Ss&&(H=r.DEPTH_COMPONENT16),H}function T(A,b){return p(A)===!0||A.isFramebufferTexture&&A.minFilter!==kt&&A.minFilter!==Wt?Math.log2(Math.max(b.width,b.height))+1:A.mipmaps!==void 0&&A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?b.mipmaps.length:1}function I(A){const b=A.target;b.removeEventListener("dispose",I),S(b),b.isVideoTexture&&h.delete(b)}function R(A){const b=A.target;b.removeEventListener("dispose",R),N(b)}function S(A){const b=n.get(A);if(b.__webglInit===void 0)return;const H=A.source,J=f.get(H);if(J){const ee=J[b.__cacheKey];ee.usedTimes--,ee.usedTimes===0&&P(A),Object.keys(J).length===0&&f.delete(H)}n.remove(A)}function P(A){const b=n.get(A);r.deleteTexture(b.__webglTexture);const H=A.source,J=f.get(H);delete J[b.__cacheKey],a.memory.textures--}function N(A){const b=n.get(A);if(A.depthTexture&&A.depthTexture.dispose(),A.isWebGLCubeRenderTarget)for(let J=0;J<6;J++){if(Array.isArray(b.__webglFramebuffer[J]))for(let ee=0;ee<b.__webglFramebuffer[J].length;ee++)r.deleteFramebuffer(b.__webglFramebuffer[J][ee]);else r.deleteFramebuffer(b.__webglFramebuffer[J]);b.__webglDepthbuffer&&r.deleteRenderbuffer(b.__webglDepthbuffer[J])}else{if(Array.isArray(b.__webglFramebuffer))for(let J=0;J<b.__webglFramebuffer.length;J++)r.deleteFramebuffer(b.__webglFramebuffer[J]);else r.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&r.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&r.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let J=0;J<b.__webglColorRenderbuffer.length;J++)b.__webglColorRenderbuffer[J]&&r.deleteRenderbuffer(b.__webglColorRenderbuffer[J]);b.__webglDepthRenderbuffer&&r.deleteRenderbuffer(b.__webglDepthRenderbuffer)}const H=A.textures;for(let J=0,ee=H.length;J<ee;J++){const j=n.get(H[J]);j.__webglTexture&&(r.deleteTexture(j.__webglTexture),a.memory.textures--),n.remove(H[J])}n.remove(A)}let _=0;function M(){_=0}function B(){const A=_;return A>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+A+" texture units while this GPU supports only "+i.maxTextures),_+=1,A}function U(A){const b=[];return b.push(A.wrapS),b.push(A.wrapT),b.push(A.wrapR||0),b.push(A.magFilter),b.push(A.minFilter),b.push(A.anisotropy),b.push(A.internalFormat),b.push(A.format),b.push(A.type),b.push(A.generateMipmaps),b.push(A.premultiplyAlpha),b.push(A.flipY),b.push(A.unpackAlignment),b.push(A.colorSpace),b.join()}function z(A,b){const H=n.get(A);if(A.isVideoTexture&&Ie(A),A.isRenderTargetTexture===!1&&A.version>0&&H.__version!==A.version){const J=A.image;if(J===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(J.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{tt(H,A,b);return}}t.bindTexture(r.TEXTURE_2D,H.__webglTexture,r.TEXTURE0+b)}function Y(A,b){const H=n.get(A);if(A.version>0&&H.__version!==A.version){tt(H,A,b);return}t.bindTexture(r.TEXTURE_2D_ARRAY,H.__webglTexture,r.TEXTURE0+b)}function W(A,b){const H=n.get(A);if(A.version>0&&H.__version!==A.version){tt(H,A,b);return}t.bindTexture(r.TEXTURE_3D,H.__webglTexture,r.TEXTURE0+b)}function Z(A,b){const H=n.get(A);if(A.version>0&&H.__version!==A.version){K(H,A,b);return}t.bindTexture(r.TEXTURE_CUBE_MAP,H.__webglTexture,r.TEXTURE0+b)}const $={[Zn]:r.REPEAT,[Yn]:r.CLAMP_TO_EDGE,[xr]:r.MIRRORED_REPEAT},ue={[kt]:r.NEAREST,[zc]:r.NEAREST_MIPMAP_NEAREST,[vs]:r.NEAREST_MIPMAP_LINEAR,[Wt]:r.LINEAR,[dr]:r.LINEAR_MIPMAP_NEAREST,[gn]:r.LINEAR_MIPMAP_LINEAR},de={[pu]:r.NEVER,[xu]:r.ALWAYS,[mu]:r.LESS,[Jc]:r.LEQUAL,[gu]:r.EQUAL,[yu]:r.GEQUAL,[vu]:r.GREATER,[_u]:r.NOTEQUAL};function Se(A,b){if(b.type===hn&&e.has("OES_texture_float_linear")===!1&&(b.magFilter===Wt||b.magFilter===dr||b.magFilter===vs||b.magFilter===gn||b.minFilter===Wt||b.minFilter===dr||b.minFilter===vs||b.minFilter===gn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),r.texParameteri(A,r.TEXTURE_WRAP_S,$[b.wrapS]),r.texParameteri(A,r.TEXTURE_WRAP_T,$[b.wrapT]),(A===r.TEXTURE_3D||A===r.TEXTURE_2D_ARRAY)&&r.texParameteri(A,r.TEXTURE_WRAP_R,$[b.wrapR]),r.texParameteri(A,r.TEXTURE_MAG_FILTER,ue[b.magFilter]),r.texParameteri(A,r.TEXTURE_MIN_FILTER,ue[b.minFilter]),b.compareFunction&&(r.texParameteri(A,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(A,r.TEXTURE_COMPARE_FUNC,de[b.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===kt||b.minFilter!==vs&&b.minFilter!==gn||b.type===hn&&e.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){const H=e.get("EXT_texture_filter_anisotropic");r.texParameterf(A,H.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,i.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function je(A,b){let H=!1;A.__webglInit===void 0&&(A.__webglInit=!0,b.addEventListener("dispose",I));const J=b.source;let ee=f.get(J);ee===void 0&&(ee={},f.set(J,ee));const j=U(b);if(j!==A.__cacheKey){ee[j]===void 0&&(ee[j]={texture:r.createTexture(),usedTimes:0},a.memory.textures++,H=!0),ee[j].usedTimes++;const Te=ee[A.__cacheKey];Te!==void 0&&(ee[A.__cacheKey].usedTimes--,Te.usedTimes===0&&P(b)),A.__cacheKey=j,A.__webglTexture=ee[j].texture}return H}function tt(A,b,H){let J=r.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(J=r.TEXTURE_2D_ARRAY),b.isData3DTexture&&(J=r.TEXTURE_3D);const ee=je(A,b),j=b.source;t.bindTexture(J,A.__webglTexture,r.TEXTURE0+H);const Te=n.get(j);if(j.version!==Te.__version||ee===!0){t.activeTexture(r.TEXTURE0+H);const re=$e.getPrimaries($e.workingColorSpace),pe=b.colorSpace===Ln?null:$e.getPrimaries(b.colorSpace),Ke=b.colorSpace===Ln||re===pe?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,b.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,b.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ke);let ne=v(b.image,!1,i.maxTextureSize);ne=ut(b,ne);const me=s.convert(b.format,b.colorSpace),De=s.convert(b.type);let Ue=y(b.internalFormat,me,De,b.colorSpace,b.isVideoTexture);Se(J,b);let ge;const Ve=b.mipmaps,Oe=b.isVideoTexture!==!0,lt=Te.__version===void 0||ee===!0,F=j.dataReady,ce=T(b,ne);if(b.isDepthTexture)Ue=x(b.format===Wi,b.type),lt&&(Oe?t.texStorage2D(r.TEXTURE_2D,1,Ue,ne.width,ne.height):t.texImage2D(r.TEXTURE_2D,0,Ue,ne.width,ne.height,0,me,De,null));else if(b.isDataTexture)if(Ve.length>0){Oe&&lt&&t.texStorage2D(r.TEXTURE_2D,ce,Ue,Ve[0].width,Ve[0].height);for(let X=0,Q=Ve.length;X<Q;X++)ge=Ve[X],Oe?F&&t.texSubImage2D(r.TEXTURE_2D,X,0,0,ge.width,ge.height,me,De,ge.data):t.texImage2D(r.TEXTURE_2D,X,Ue,ge.width,ge.height,0,me,De,ge.data);b.generateMipmaps=!1}else Oe?(lt&&t.texStorage2D(r.TEXTURE_2D,ce,Ue,ne.width,ne.height),F&&t.texSubImage2D(r.TEXTURE_2D,0,0,0,ne.width,ne.height,me,De,ne.data)):t.texImage2D(r.TEXTURE_2D,0,Ue,ne.width,ne.height,0,me,De,ne.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){Oe&&lt&&t.texStorage3D(r.TEXTURE_2D_ARRAY,ce,Ue,Ve[0].width,Ve[0].height,ne.depth);for(let X=0,Q=Ve.length;X<Q;X++)if(ge=Ve[X],b.format!==tn)if(me!==null)if(Oe){if(F)if(b.layerUpdates.size>0){const oe=Yl(ge.width,ge.height,b.format,b.type);for(const he of b.layerUpdates){const qe=ge.data.subarray(he*oe/ge.data.BYTES_PER_ELEMENT,(he+1)*oe/ge.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,X,0,0,he,ge.width,ge.height,1,me,qe,0,0)}b.clearLayerUpdates()}else t.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,X,0,0,0,ge.width,ge.height,ne.depth,me,ge.data,0,0)}else t.compressedTexImage3D(r.TEXTURE_2D_ARRAY,X,Ue,ge.width,ge.height,ne.depth,0,ge.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Oe?F&&t.texSubImage3D(r.TEXTURE_2D_ARRAY,X,0,0,0,ge.width,ge.height,ne.depth,me,De,ge.data):t.texImage3D(r.TEXTURE_2D_ARRAY,X,Ue,ge.width,ge.height,ne.depth,0,me,De,ge.data)}else{Oe&&lt&&t.texStorage2D(r.TEXTURE_2D,ce,Ue,Ve[0].width,Ve[0].height);for(let X=0,Q=Ve.length;X<Q;X++)ge=Ve[X],b.format!==tn?me!==null?Oe?F&&t.compressedTexSubImage2D(r.TEXTURE_2D,X,0,0,ge.width,ge.height,me,ge.data):t.compressedTexImage2D(r.TEXTURE_2D,X,Ue,ge.width,ge.height,0,ge.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Oe?F&&t.texSubImage2D(r.TEXTURE_2D,X,0,0,ge.width,ge.height,me,De,ge.data):t.texImage2D(r.TEXTURE_2D,X,Ue,ge.width,ge.height,0,me,De,ge.data)}else if(b.isDataArrayTexture)if(Oe){if(lt&&t.texStorage3D(r.TEXTURE_2D_ARRAY,ce,Ue,ne.width,ne.height,ne.depth),F)if(b.layerUpdates.size>0){const X=Yl(ne.width,ne.height,b.format,b.type);for(const Q of b.layerUpdates){const oe=ne.data.subarray(Q*X/ne.data.BYTES_PER_ELEMENT,(Q+1)*X/ne.data.BYTES_PER_ELEMENT);t.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,Q,ne.width,ne.height,1,me,De,oe)}b.clearLayerUpdates()}else t.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,ne.width,ne.height,ne.depth,me,De,ne.data)}else t.texImage3D(r.TEXTURE_2D_ARRAY,0,Ue,ne.width,ne.height,ne.depth,0,me,De,ne.data);else if(b.isData3DTexture)Oe?(lt&&t.texStorage3D(r.TEXTURE_3D,ce,Ue,ne.width,ne.height,ne.depth),F&&t.texSubImage3D(r.TEXTURE_3D,0,0,0,0,ne.width,ne.height,ne.depth,me,De,ne.data)):t.texImage3D(r.TEXTURE_3D,0,Ue,ne.width,ne.height,ne.depth,0,me,De,ne.data);else if(b.isFramebufferTexture){if(lt)if(Oe)t.texStorage2D(r.TEXTURE_2D,ce,Ue,ne.width,ne.height);else{let X=ne.width,Q=ne.height;for(let oe=0;oe<ce;oe++)t.texImage2D(r.TEXTURE_2D,oe,Ue,X,Q,0,me,De,null),X>>=1,Q>>=1}}else if(Ve.length>0){if(Oe&&lt){const X=Ne(Ve[0]);t.texStorage2D(r.TEXTURE_2D,ce,Ue,X.width,X.height)}for(let X=0,Q=Ve.length;X<Q;X++)ge=Ve[X],Oe?F&&t.texSubImage2D(r.TEXTURE_2D,X,0,0,me,De,ge):t.texImage2D(r.TEXTURE_2D,X,Ue,me,De,ge);b.generateMipmaps=!1}else if(Oe){if(lt){const X=Ne(ne);t.texStorage2D(r.TEXTURE_2D,ce,Ue,X.width,X.height)}F&&t.texSubImage2D(r.TEXTURE_2D,0,0,0,me,De,ne)}else t.texImage2D(r.TEXTURE_2D,0,Ue,me,De,ne);p(b)&&m(J),Te.__version=j.version,b.onUpdate&&b.onUpdate(b)}A.__version=b.version}function K(A,b,H){if(b.image.length!==6)return;const J=je(A,b),ee=b.source;t.bindTexture(r.TEXTURE_CUBE_MAP,A.__webglTexture,r.TEXTURE0+H);const j=n.get(ee);if(ee.version!==j.__version||J===!0){t.activeTexture(r.TEXTURE0+H);const Te=$e.getPrimaries($e.workingColorSpace),re=b.colorSpace===Ln?null:$e.getPrimaries(b.colorSpace),pe=b.colorSpace===Ln||Te===re?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,b.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,b.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,pe);const Ke=b.isCompressedTexture||b.image[0].isCompressedTexture,ne=b.image[0]&&b.image[0].isDataTexture,me=[];for(let Q=0;Q<6;Q++)!Ke&&!ne?me[Q]=v(b.image[Q],!0,i.maxCubemapSize):me[Q]=ne?b.image[Q].image:b.image[Q],me[Q]=ut(b,me[Q]);const De=me[0],Ue=s.convert(b.format,b.colorSpace),ge=s.convert(b.type),Ve=y(b.internalFormat,Ue,ge,b.colorSpace),Oe=b.isVideoTexture!==!0,lt=j.__version===void 0||J===!0,F=ee.dataReady;let ce=T(b,De);Se(r.TEXTURE_CUBE_MAP,b);let X;if(Ke){Oe&&lt&&t.texStorage2D(r.TEXTURE_CUBE_MAP,ce,Ve,De.width,De.height);for(let Q=0;Q<6;Q++){X=me[Q].mipmaps;for(let oe=0;oe<X.length;oe++){const he=X[oe];b.format!==tn?Ue!==null?Oe?F&&t.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Q,oe,0,0,he.width,he.height,Ue,he.data):t.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Q,oe,Ve,he.width,he.height,0,he.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Oe?F&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Q,oe,0,0,he.width,he.height,Ue,ge,he.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Q,oe,Ve,he.width,he.height,0,Ue,ge,he.data)}}}else{if(X=b.mipmaps,Oe&&lt){X.length>0&&ce++;const Q=Ne(me[0]);t.texStorage2D(r.TEXTURE_CUBE_MAP,ce,Ve,Q.width,Q.height)}for(let Q=0;Q<6;Q++)if(ne){Oe?F&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,me[Q].width,me[Q].height,Ue,ge,me[Q].data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,Ve,me[Q].width,me[Q].height,0,Ue,ge,me[Q].data);for(let oe=0;oe<X.length;oe++){const qe=X[oe].image[Q].image;Oe?F&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Q,oe+1,0,0,qe.width,qe.height,Ue,ge,qe.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Q,oe+1,Ve,qe.width,qe.height,0,Ue,ge,qe.data)}}else{Oe?F&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,Ue,ge,me[Q]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,Ve,Ue,ge,me[Q]);for(let oe=0;oe<X.length;oe++){const he=X[oe];Oe?F&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Q,oe+1,0,0,Ue,ge,he.image[Q]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Q,oe+1,Ve,Ue,ge,he.image[Q])}}}p(b)&&m(r.TEXTURE_CUBE_MAP),j.__version=ee.version,b.onUpdate&&b.onUpdate(b)}A.__version=b.version}function te(A,b,H,J,ee,j){const Te=s.convert(H.format,H.colorSpace),re=s.convert(H.type),pe=y(H.internalFormat,Te,re,H.colorSpace);if(!n.get(b).__hasExternalTextures){const ne=Math.max(1,b.width>>j),me=Math.max(1,b.height>>j);ee===r.TEXTURE_3D||ee===r.TEXTURE_2D_ARRAY?t.texImage3D(ee,j,pe,ne,me,b.depth,0,Te,re,null):t.texImage2D(ee,j,pe,ne,me,0,Te,re,null)}t.bindFramebuffer(r.FRAMEBUFFER,A),Ye(b)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,J,ee,n.get(H).__webglTexture,0,Ge(b)):(ee===r.TEXTURE_2D||ee>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&ee<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,J,ee,n.get(H).__webglTexture,j),t.bindFramebuffer(r.FRAMEBUFFER,null)}function xe(A,b,H){if(r.bindRenderbuffer(r.RENDERBUFFER,A),b.depthBuffer){const J=b.depthTexture,ee=J&&J.isDepthTexture?J.type:null,j=x(b.stencilBuffer,ee),Te=b.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,re=Ge(b);Ye(b)?o.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,re,j,b.width,b.height):H?r.renderbufferStorageMultisample(r.RENDERBUFFER,re,j,b.width,b.height):r.renderbufferStorage(r.RENDERBUFFER,j,b.width,b.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,Te,r.RENDERBUFFER,A)}else{const J=b.textures;for(let ee=0;ee<J.length;ee++){const j=J[ee],Te=s.convert(j.format,j.colorSpace),re=s.convert(j.type),pe=y(j.internalFormat,Te,re,j.colorSpace),Ke=Ge(b);H&&Ye(b)===!1?r.renderbufferStorageMultisample(r.RENDERBUFFER,Ke,pe,b.width,b.height):Ye(b)?o.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,Ke,pe,b.width,b.height):r.renderbufferStorage(r.RENDERBUFFER,pe,b.width,b.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function fe(A,b){if(b&&b.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(r.FRAMEBUFFER,A),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!n.get(b.depthTexture).__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),z(b.depthTexture,0);const J=n.get(b.depthTexture).__webglTexture,ee=Ge(b);if(b.depthTexture.format===Bi)Ye(b)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,J,0,ee):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,J,0);else if(b.depthTexture.format===Wi)Ye(b)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,J,0,ee):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,J,0);else throw new Error("Unknown depthTexture format")}function Fe(A){const b=n.get(A),H=A.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==A.depthTexture){const J=A.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),J){const ee=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,J.removeEventListener("dispose",ee)};J.addEventListener("dispose",ee),b.__depthDisposeCallback=ee}b.__boundDepthTexture=J}if(A.depthTexture&&!b.__autoAllocateDepthBuffer){if(H)throw new Error("target.depthTexture not supported in Cube render targets");fe(b.__webglFramebuffer,A)}else if(H){b.__webglDepthbuffer=[];for(let J=0;J<6;J++)if(t.bindFramebuffer(r.FRAMEBUFFER,b.__webglFramebuffer[J]),b.__webglDepthbuffer[J]===void 0)b.__webglDepthbuffer[J]=r.createRenderbuffer(),xe(b.__webglDepthbuffer[J],A,!1);else{const ee=A.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,j=b.__webglDepthbuffer[J];r.bindRenderbuffer(r.RENDERBUFFER,j),r.framebufferRenderbuffer(r.FRAMEBUFFER,ee,r.RENDERBUFFER,j)}}else if(t.bindFramebuffer(r.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=r.createRenderbuffer(),xe(b.__webglDepthbuffer,A,!1);else{const J=A.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,ee=b.__webglDepthbuffer;r.bindRenderbuffer(r.RENDERBUFFER,ee),r.framebufferRenderbuffer(r.FRAMEBUFFER,J,r.RENDERBUFFER,ee)}t.bindFramebuffer(r.FRAMEBUFFER,null)}function Pe(A,b,H){const J=n.get(A);b!==void 0&&te(J.__webglFramebuffer,A,A.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),H!==void 0&&Fe(A)}function We(A){const b=A.texture,H=n.get(A),J=n.get(b);A.addEventListener("dispose",R);const ee=A.textures,j=A.isWebGLCubeRenderTarget===!0,Te=ee.length>1;if(Te||(J.__webglTexture===void 0&&(J.__webglTexture=r.createTexture()),J.__version=b.version,a.memory.textures++),j){H.__webglFramebuffer=[];for(let re=0;re<6;re++)if(b.mipmaps&&b.mipmaps.length>0){H.__webglFramebuffer[re]=[];for(let pe=0;pe<b.mipmaps.length;pe++)H.__webglFramebuffer[re][pe]=r.createFramebuffer()}else H.__webglFramebuffer[re]=r.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){H.__webglFramebuffer=[];for(let re=0;re<b.mipmaps.length;re++)H.__webglFramebuffer[re]=r.createFramebuffer()}else H.__webglFramebuffer=r.createFramebuffer();if(Te)for(let re=0,pe=ee.length;re<pe;re++){const Ke=n.get(ee[re]);Ke.__webglTexture===void 0&&(Ke.__webglTexture=r.createTexture(),a.memory.textures++)}if(A.samples>0&&Ye(A)===!1){H.__webglMultisampledFramebuffer=r.createFramebuffer(),H.__webglColorRenderbuffer=[],t.bindFramebuffer(r.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let re=0;re<ee.length;re++){const pe=ee[re];H.__webglColorRenderbuffer[re]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,H.__webglColorRenderbuffer[re]);const Ke=s.convert(pe.format,pe.colorSpace),ne=s.convert(pe.type),me=y(pe.internalFormat,Ke,ne,pe.colorSpace,A.isXRRenderTarget===!0),De=Ge(A);r.renderbufferStorageMultisample(r.RENDERBUFFER,De,me,A.width,A.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+re,r.RENDERBUFFER,H.__webglColorRenderbuffer[re])}r.bindRenderbuffer(r.RENDERBUFFER,null),A.depthBuffer&&(H.__webglDepthRenderbuffer=r.createRenderbuffer(),xe(H.__webglDepthRenderbuffer,A,!0)),t.bindFramebuffer(r.FRAMEBUFFER,null)}}if(j){t.bindTexture(r.TEXTURE_CUBE_MAP,J.__webglTexture),Se(r.TEXTURE_CUBE_MAP,b);for(let re=0;re<6;re++)if(b.mipmaps&&b.mipmaps.length>0)for(let pe=0;pe<b.mipmaps.length;pe++)te(H.__webglFramebuffer[re][pe],A,b,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+re,pe);else te(H.__webglFramebuffer[re],A,b,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+re,0);p(b)&&m(r.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Te){for(let re=0,pe=ee.length;re<pe;re++){const Ke=ee[re],ne=n.get(Ke);t.bindTexture(r.TEXTURE_2D,ne.__webglTexture),Se(r.TEXTURE_2D,Ke),te(H.__webglFramebuffer,A,Ke,r.COLOR_ATTACHMENT0+re,r.TEXTURE_2D,0),p(Ke)&&m(r.TEXTURE_2D)}t.unbindTexture()}else{let re=r.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(re=A.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),t.bindTexture(re,J.__webglTexture),Se(re,b),b.mipmaps&&b.mipmaps.length>0)for(let pe=0;pe<b.mipmaps.length;pe++)te(H.__webglFramebuffer[pe],A,b,r.COLOR_ATTACHMENT0,re,pe);else te(H.__webglFramebuffer,A,b,r.COLOR_ATTACHMENT0,re,0);p(b)&&m(re),t.unbindTexture()}A.depthBuffer&&Fe(A)}function at(A){const b=A.textures;for(let H=0,J=b.length;H<J;H++){const ee=b[H];if(p(ee)){const j=A.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:r.TEXTURE_2D,Te=n.get(ee).__webglTexture;t.bindTexture(j,Te),m(j),t.unbindTexture()}}}const Xe=[],D=[];function Xt(A){if(A.samples>0){if(Ye(A)===!1){const b=A.textures,H=A.width,J=A.height;let ee=r.COLOR_BUFFER_BIT;const j=A.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,Te=n.get(A),re=b.length>1;if(re)for(let pe=0;pe<b.length;pe++)t.bindFramebuffer(r.FRAMEBUFFER,Te.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+pe,r.RENDERBUFFER,null),t.bindFramebuffer(r.FRAMEBUFFER,Te.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+pe,r.TEXTURE_2D,null,0);t.bindFramebuffer(r.READ_FRAMEBUFFER,Te.__webglMultisampledFramebuffer),t.bindFramebuffer(r.DRAW_FRAMEBUFFER,Te.__webglFramebuffer);for(let pe=0;pe<b.length;pe++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(ee|=r.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(ee|=r.STENCIL_BUFFER_BIT)),re){r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,Te.__webglColorRenderbuffer[pe]);const Ke=n.get(b[pe]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,Ke,0)}r.blitFramebuffer(0,0,H,J,0,0,H,J,ee,r.NEAREST),l===!0&&(Xe.length=0,D.length=0,Xe.push(r.COLOR_ATTACHMENT0+pe),A.depthBuffer&&A.resolveDepthBuffer===!1&&(Xe.push(j),D.push(j),r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,D)),r.invalidateFramebuffer(r.READ_FRAMEBUFFER,Xe))}if(t.bindFramebuffer(r.READ_FRAMEBUFFER,null),t.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),re)for(let pe=0;pe<b.length;pe++){t.bindFramebuffer(r.FRAMEBUFFER,Te.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+pe,r.RENDERBUFFER,Te.__webglColorRenderbuffer[pe]);const Ke=n.get(b[pe]).__webglTexture;t.bindFramebuffer(r.FRAMEBUFFER,Te.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+pe,r.TEXTURE_2D,Ke,0)}t.bindFramebuffer(r.DRAW_FRAMEBUFFER,Te.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.resolveDepthBuffer===!1&&l){const b=A.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[b])}}}function Ge(A){return Math.min(i.maxSamples,A.samples)}function Ye(A){const b=n.get(A);return A.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function Ie(A){const b=a.render.frame;h.get(A)!==b&&(h.set(A,b),A.update())}function ut(A,b){const H=A.colorSpace,J=A.format,ee=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||H!==Pt&&H!==Ln&&($e.getTransfer(H)===ct?(J!==tn||ee!==On)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",H)),b}function Ne(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(c.width=A.naturalWidth||A.width,c.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(c.width=A.displayWidth,c.height=A.displayHeight):(c.width=A.width,c.height=A.height),c}this.allocateTextureUnit=B,this.resetTextureUnits=M,this.setTexture2D=z,this.setTexture2DArray=Y,this.setTexture3D=W,this.setTextureCube=Z,this.rebindTextures=Pe,this.setupRenderTarget=We,this.updateRenderTargetMipmap=at,this.updateMultisampleRenderTarget=Xt,this.setupDepthRenderbuffer=Fe,this.setupFrameBufferTexture=te,this.useMultisampledRTT=Ye}function z0(r,e){function t(n,i=Ln){let s;const a=$e.getTransfer(i);if(n===On)return r.UNSIGNED_BYTE;if(n===So)return r.UNSIGNED_SHORT_4_4_4_4;if(n===To)return r.UNSIGNED_SHORT_5_5_5_1;if(n===Vc)return r.UNSIGNED_INT_5_9_9_9_REV;if(n===Hc)return r.BYTE;if(n===Gc)return r.SHORT;if(n===Ss)return r.UNSIGNED_SHORT;if(n===bo)return r.INT;if(n===hi)return r.UNSIGNED_INT;if(n===hn)return r.FLOAT;if(n===Nn)return r.HALF_FLOAT;if(n===Wc)return r.ALPHA;if(n===Xc)return r.RGB;if(n===tn)return r.RGBA;if(n===qc)return r.LUMINANCE;if(n===$c)return r.LUMINANCE_ALPHA;if(n===Bi)return r.DEPTH_COMPONENT;if(n===Wi)return r.DEPTH_STENCIL;if(n===wo)return r.RED;if(n===Eo)return r.RED_INTEGER;if(n===Yc)return r.RG;if(n===Ao)return r.RG_INTEGER;if(n===Ro)return r.RGBA_INTEGER;if(n===fr||n===pr||n===mr||n===gr)if(a===ct)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===fr)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===pr)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===mr)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===gr)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===fr)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===pr)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===mr)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===gr)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Oa||n===ka||n===za||n===Ha)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===Oa)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ka)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===za)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ha)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ga||n===Va||n===Wa)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(n===Ga||n===Va)return a===ct?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===Wa)return a===ct?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Xa||n===qa||n===$a||n===Ya||n===Ka||n===ja||n===Za||n===Ja||n===Qa||n===eo||n===to||n===no||n===io||n===so)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(n===Xa)return a===ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===qa)return a===ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===$a)return a===ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ya)return a===ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Ka)return a===ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===ja)return a===ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Za)return a===ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ja)return a===ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Qa)return a===ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===eo)return a===ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===to)return a===ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===no)return a===ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===io)return a===ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===so)return a===ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===vr||n===ro||n===ao)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(n===vr)return a===ct?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===ro)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===ao)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Kc||n===oo||n===lo||n===co)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(n===vr)return s.COMPRESSED_RED_RGTC1_EXT;if(n===oo)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===lo)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===co)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Vi?r.UNSIGNED_INT_24_8:r[n]!==void 0?r[n]:null}return{convert:t}}class H0 extends Ct{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}}class ot extends pt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const G0={type:"move"};class ma{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ot,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ot,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new C,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new C),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ot,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new C,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new C),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,s=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(const v of e.hand.values()){const p=t.getJointPose(v,n),m=this._getHandJoint(c,v);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}const h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,g=.005;c.inputState.pinching&&f>d+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=d-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&s!==null&&(i=s),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(G0)))}return o!==null&&(o.visible=i!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new ot;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}const V0=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,W0=`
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

}`;class X0{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){const i=new bt,s=e.properties.get(i);s.__webglTexture=t.texture,(t.depthNear!=n.depthNear||t.depthFar!=n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new zt({vertexShader:V0,fragmentShader:W0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new L(new Nt(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class q0 extends Zi{constructor(e,t){super();const n=this;let i=null,s=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,f=null,d=null,g=null;const v=new X0,p=t.getContextAttributes();let m=null,y=null;const x=[],T=[],I=new Me;let R=null;const S=new Ct;S.layers.enable(1),S.viewport=new Je;const P=new Ct;P.layers.enable(2),P.viewport=new Je;const N=[S,P],_=new H0;_.layers.enable(1),_.layers.enable(2);let M=null,B=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let te=x[K];return te===void 0&&(te=new ma,x[K]=te),te.getTargetRaySpace()},this.getControllerGrip=function(K){let te=x[K];return te===void 0&&(te=new ma,x[K]=te),te.getGripSpace()},this.getHand=function(K){let te=x[K];return te===void 0&&(te=new ma,x[K]=te),te.getHandSpace()};function U(K){const te=T.indexOf(K.inputSource);if(te===-1)return;const xe=x[te];xe!==void 0&&(xe.update(K.inputSource,K.frame,c||a),xe.dispatchEvent({type:K.type,data:K.inputSource}))}function z(){i.removeEventListener("select",U),i.removeEventListener("selectstart",U),i.removeEventListener("selectend",U),i.removeEventListener("squeeze",U),i.removeEventListener("squeezestart",U),i.removeEventListener("squeezeend",U),i.removeEventListener("end",z),i.removeEventListener("inputsourceschange",Y);for(let K=0;K<x.length;K++){const te=T[K];te!==null&&(T[K]=null,x[K].disconnect(te))}M=null,B=null,v.reset(),e.setRenderTarget(m),d=null,f=null,u=null,i=null,y=null,tt.stop(),n.isPresenting=!1,e.setPixelRatio(R),e.setSize(I.width,I.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){s=K,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){o=K,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(K){c=K},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function(K){if(i=K,i!==null){if(m=e.getRenderTarget(),i.addEventListener("select",U),i.addEventListener("selectstart",U),i.addEventListener("selectend",U),i.addEventListener("squeeze",U),i.addEventListener("squeezestart",U),i.addEventListener("squeezeend",U),i.addEventListener("end",z),i.addEventListener("inputsourceschange",Y),p.xrCompatible!==!0&&await t.makeXRCompatible(),R=e.getPixelRatio(),e.getSize(I),i.renderState.layers===void 0){const te={antialias:p.antialias,alpha:!0,depth:p.depth,stencil:p.stencil,framebufferScaleFactor:s};d=new XRWebGLLayer(i,t,te),i.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),y=new fn(d.framebufferWidth,d.framebufferHeight,{format:tn,type:On,colorSpace:e.outputColorSpace,stencilBuffer:p.stencil})}else{let te=null,xe=null,fe=null;p.depth&&(fe=p.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,te=p.stencil?Wi:Bi,xe=p.stencil?Vi:hi);const Fe={colorFormat:t.RGBA8,depthFormat:fe,scaleFactor:s};u=new XRWebGLBinding(i,t),f=u.createProjectionLayer(Fe),i.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),y=new fn(f.textureWidth,f.textureHeight,{format:tn,type:On,depthTexture:new ch(f.textureWidth,f.textureHeight,xe,void 0,void 0,void 0,void 0,void 0,void 0,te),stencilBuffer:p.stencil,colorSpace:e.outputColorSpace,samples:p.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await i.requestReferenceSpace(o),tt.setContext(i),tt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function Y(K){for(let te=0;te<K.removed.length;te++){const xe=K.removed[te],fe=T.indexOf(xe);fe>=0&&(T[fe]=null,x[fe].disconnect(xe))}for(let te=0;te<K.added.length;te++){const xe=K.added[te];let fe=T.indexOf(xe);if(fe===-1){for(let Pe=0;Pe<x.length;Pe++)if(Pe>=T.length){T.push(xe),fe=Pe;break}else if(T[Pe]===null){T[Pe]=xe,fe=Pe;break}if(fe===-1)break}const Fe=x[fe];Fe&&Fe.connect(xe)}}const W=new C,Z=new C;function $(K,te,xe){W.setFromMatrixPosition(te.matrixWorld),Z.setFromMatrixPosition(xe.matrixWorld);const fe=W.distanceTo(Z),Fe=te.projectionMatrix.elements,Pe=xe.projectionMatrix.elements,We=Fe[14]/(Fe[10]-1),at=Fe[14]/(Fe[10]+1),Xe=(Fe[9]+1)/Fe[5],D=(Fe[9]-1)/Fe[5],Xt=(Fe[8]-1)/Fe[0],Ge=(Pe[8]+1)/Pe[0],Ye=We*Xt,Ie=We*Ge,ut=fe/(-Xt+Ge),Ne=ut*-Xt;if(te.matrixWorld.decompose(K.position,K.quaternion,K.scale),K.translateX(Ne),K.translateZ(ut),K.matrixWorld.compose(K.position,K.quaternion,K.scale),K.matrixWorldInverse.copy(K.matrixWorld).invert(),Fe[10]===-1)K.projectionMatrix.copy(te.projectionMatrix),K.projectionMatrixInverse.copy(te.projectionMatrixInverse);else{const A=We+ut,b=at+ut,H=Ye-Ne,J=Ie+(fe-Ne),ee=Xe*at/b*A,j=D*at/b*A;K.projectionMatrix.makePerspective(H,J,ee,j,A,b),K.projectionMatrixInverse.copy(K.projectionMatrix).invert()}}function ue(K,te){te===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(te.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(i===null)return;let te=K.near,xe=K.far;v.texture!==null&&(v.depthNear>0&&(te=v.depthNear),v.depthFar>0&&(xe=v.depthFar)),_.near=P.near=S.near=te,_.far=P.far=S.far=xe,(M!==_.near||B!==_.far)&&(i.updateRenderState({depthNear:_.near,depthFar:_.far}),M=_.near,B=_.far);const fe=K.parent,Fe=_.cameras;ue(_,fe);for(let Pe=0;Pe<Fe.length;Pe++)ue(Fe[Pe],fe);Fe.length===2?$(_,S,P):_.projectionMatrix.copy(S.projectionMatrix),de(K,_,fe)};function de(K,te,xe){xe===null?K.matrix.copy(te.matrixWorld):(K.matrix.copy(xe.matrixWorld),K.matrix.invert(),K.matrix.multiply(te.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(te.projectionMatrix),K.projectionMatrixInverse.copy(te.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=Xi*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return _},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(K){l=K,f!==null&&(f.fixedFoveation=K),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=K)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(_)};let Se=null;function je(K,te){if(h=te.getViewerPose(c||a),g=te,h!==null){const xe=h.views;d!==null&&(e.setRenderTargetFramebuffer(y,d.framebuffer),e.setRenderTarget(y));let fe=!1;xe.length!==_.cameras.length&&(_.cameras.length=0,fe=!0);for(let Pe=0;Pe<xe.length;Pe++){const We=xe[Pe];let at=null;if(d!==null)at=d.getViewport(We);else{const D=u.getViewSubImage(f,We);at=D.viewport,Pe===0&&(e.setRenderTargetTextures(y,D.colorTexture,f.ignoreDepthValues?void 0:D.depthStencilTexture),e.setRenderTarget(y))}let Xe=N[Pe];Xe===void 0&&(Xe=new Ct,Xe.layers.enable(Pe),Xe.viewport=new Je,N[Pe]=Xe),Xe.matrix.fromArray(We.transform.matrix),Xe.matrix.decompose(Xe.position,Xe.quaternion,Xe.scale),Xe.projectionMatrix.fromArray(We.projectionMatrix),Xe.projectionMatrixInverse.copy(Xe.projectionMatrix).invert(),Xe.viewport.set(at.x,at.y,at.width,at.height),Pe===0&&(_.matrix.copy(Xe.matrix),_.matrix.decompose(_.position,_.quaternion,_.scale)),fe===!0&&_.cameras.push(Xe)}const Fe=i.enabledFeatures;if(Fe&&Fe.includes("depth-sensing")){const Pe=u.getDepthInformation(xe[0]);Pe&&Pe.isValid&&Pe.texture&&v.init(e,Pe,i.renderState)}}for(let xe=0;xe<x.length;xe++){const fe=T[xe],Fe=x[xe];fe!==null&&Fe!==void 0&&Fe.update(fe,te,c||a)}Se&&Se(K,te),te.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:te}),g=null}const tt=new lh;tt.setAnimationLoop(je),this.setAnimationLoop=function(K){Se=K},this.dispose=function(){}}}const si=new _n,$0=new Be;function Y0(r,e){function t(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function n(p,m){m.color.getRGB(p.fogColor.value,rh(r)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function i(p,m,y,x,T){m.isMeshBasicMaterial||m.isMeshLambertMaterial?s(p,m):m.isMeshToonMaterial?(s(p,m),u(p,m)):m.isMeshPhongMaterial?(s(p,m),h(p,m)):m.isMeshStandardMaterial?(s(p,m),f(p,m),m.isMeshPhysicalMaterial&&d(p,m,T)):m.isMeshMatcapMaterial?(s(p,m),g(p,m)):m.isMeshDepthMaterial?s(p,m):m.isMeshDistanceMaterial?(s(p,m),v(p,m)):m.isMeshNormalMaterial?s(p,m):m.isLineBasicMaterial?(a(p,m),m.isLineDashedMaterial&&o(p,m)):m.isPointsMaterial?l(p,m,y,x):m.isSpriteMaterial?c(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function s(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,t(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===xt&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,t(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===xt&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,t(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,t(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);const y=e.get(m),x=y.envMap,T=y.envMapRotation;x&&(p.envMap.value=x,si.copy(T),si.x*=-1,si.y*=-1,si.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(si.y*=-1,si.z*=-1),p.envMapRotation.value.setFromMatrix4($0.makeRotationFromEuler(si)),p.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,p.aoMapTransform))}function a(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform))}function o(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function l(p,m,y,x){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*y,p.scale.value=x*.5,m.map&&(p.map.value=m.map,t(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function c(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function h(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function u(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function f(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function d(p,m,y){p.ior.value=m.ior,m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===xt&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=y.texture,p.transmissionSamplerSize.value.set(y.width,y.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,m){m.matcap&&(p.matcap.value=m.matcap)}function v(p,m){const y=e.get(m).light;p.referencePosition.value.setFromMatrixPosition(y.matrixWorld),p.nearDistance.value=y.shadow.camera.near,p.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function K0(r,e,t,n){let i={},s={},a=[];const o=r.getParameter(r.MAX_UNIFORM_BUFFER_BINDINGS);function l(y,x){const T=x.program;n.uniformBlockBinding(y,T)}function c(y,x){let T=i[y.id];T===void 0&&(g(y),T=h(y),i[y.id]=T,y.addEventListener("dispose",p));const I=x.program;n.updateUBOMapping(y,I);const R=e.render.frame;s[y.id]!==R&&(f(y),s[y.id]=R)}function h(y){const x=u();y.__bindingPointIndex=x;const T=r.createBuffer(),I=y.__size,R=y.usage;return r.bindBuffer(r.UNIFORM_BUFFER,T),r.bufferData(r.UNIFORM_BUFFER,I,R),r.bindBuffer(r.UNIFORM_BUFFER,null),r.bindBufferBase(r.UNIFORM_BUFFER,x,T),T}function u(){for(let y=0;y<o;y++)if(a.indexOf(y)===-1)return a.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(y){const x=i[y.id],T=y.uniforms,I=y.__cache;r.bindBuffer(r.UNIFORM_BUFFER,x);for(let R=0,S=T.length;R<S;R++){const P=Array.isArray(T[R])?T[R]:[T[R]];for(let N=0,_=P.length;N<_;N++){const M=P[N];if(d(M,R,N,I)===!0){const B=M.__offset,U=Array.isArray(M.value)?M.value:[M.value];let z=0;for(let Y=0;Y<U.length;Y++){const W=U[Y],Z=v(W);typeof W=="number"||typeof W=="boolean"?(M.__data[0]=W,r.bufferSubData(r.UNIFORM_BUFFER,B+z,M.__data)):W.isMatrix3?(M.__data[0]=W.elements[0],M.__data[1]=W.elements[1],M.__data[2]=W.elements[2],M.__data[3]=0,M.__data[4]=W.elements[3],M.__data[5]=W.elements[4],M.__data[6]=W.elements[5],M.__data[7]=0,M.__data[8]=W.elements[6],M.__data[9]=W.elements[7],M.__data[10]=W.elements[8],M.__data[11]=0):(W.toArray(M.__data,z),z+=Z.storage/Float32Array.BYTES_PER_ELEMENT)}r.bufferSubData(r.UNIFORM_BUFFER,B,M.__data)}}}r.bindBuffer(r.UNIFORM_BUFFER,null)}function d(y,x,T,I){const R=y.value,S=x+"_"+T;if(I[S]===void 0)return typeof R=="number"||typeof R=="boolean"?I[S]=R:I[S]=R.clone(),!0;{const P=I[S];if(typeof R=="number"||typeof R=="boolean"){if(P!==R)return I[S]=R,!0}else if(P.equals(R)===!1)return P.copy(R),!0}return!1}function g(y){const x=y.uniforms;let T=0;const I=16;for(let S=0,P=x.length;S<P;S++){const N=Array.isArray(x[S])?x[S]:[x[S]];for(let _=0,M=N.length;_<M;_++){const B=N[_],U=Array.isArray(B.value)?B.value:[B.value];for(let z=0,Y=U.length;z<Y;z++){const W=U[z],Z=v(W),$=T%I,ue=$%Z.boundary,de=$+ue;T+=ue,de!==0&&I-de<Z.storage&&(T+=I-de),B.__data=new Float32Array(Z.storage/Float32Array.BYTES_PER_ELEMENT),B.__offset=T,T+=Z.storage}}}const R=T%I;return R>0&&(T+=I-R),y.__size=T,y.__cache={},this}function v(y){const x={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(x.boundary=4,x.storage=4):y.isVector2?(x.boundary=8,x.storage=8):y.isVector3||y.isColor?(x.boundary=16,x.storage=12):y.isVector4?(x.boundary=16,x.storage=16):y.isMatrix3?(x.boundary=48,x.storage=48):y.isMatrix4?(x.boundary=64,x.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),x}function p(y){const x=y.target;x.removeEventListener("dispose",p);const T=a.indexOf(x.__bindingPointIndex);a.splice(T,1),r.deleteBuffer(i[x.id]),delete i[x.id],delete s[x.id]}function m(){for(const y in i)r.deleteBuffer(i[y]);a=[],i={},s={}}return{bind:l,update:c,dispose:m}}class ph{constructor(e={}){const{canvas:t=Fu(),context:n=null,depth:i=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1}=e;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=a;const d=new Uint32Array(4),g=new Int32Array(4);let v=null,p=null;const m=[],y=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Dt,this.toneMapping=jn,this.toneMappingExposure=1;const x=this;let T=!1,I=0,R=0,S=null,P=-1,N=null;const _=new Je,M=new Je;let B=null;const U=new ye(0);let z=0,Y=t.width,W=t.height,Z=1,$=null,ue=null;const de=new Je(0,0,Y,W),Se=new Je(0,0,Y,W);let je=!1;const tt=new Io;let K=!1,te=!1;const xe=new Be,fe=new Be,Fe=new C,Pe=new Je,We={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let at=!1;function Xe(){return S===null?Z:1}let D=n;function Xt(w,O){return t.getContext(w,O)}try{const w={alpha:!0,depth:i,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Mo}`),t.addEventListener("webglcontextlost",Q,!1),t.addEventListener("webglcontextrestored",oe,!1),t.addEventListener("webglcontextcreationerror",he,!1),D===null){const O="webgl2";if(D=Xt(O,w),D===null)throw Xt(O)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(w){throw console.error("THREE.WebGLRenderer: "+w.message),w}let Ge,Ye,Ie,ut,Ne,A,b,H,J,ee,j,Te,re,pe,Ke,ne,me,De,Ue,ge,Ve,Oe,lt,F;function ce(){Ge=new tm(D),Ge.init(),Oe=new z0(D,Ge),Ye=new Kp(D,Ge,e,Oe),Ie=new F0(D),Ye.reverseDepthBuffer&&Ie.buffers.depth.setReversed(!0),ut=new sm(D),Ne=new b0,A=new k0(D,Ge,Ie,Ne,Ye,Oe,ut),b=new Zp(x),H=new em(x),J=new hd(D),lt=new $p(D,J),ee=new nm(D,J,ut,lt),j=new am(D,ee,J,ut),Ue=new rm(D,Ye,A),ne=new jp(Ne),Te=new M0(x,b,H,Ge,Ye,lt,ne),re=new Y0(x,Ne),pe=new T0,Ke=new P0(Ge),De=new qp(x,b,H,Ie,j,f,l),me=new N0(x,j,Ye),F=new K0(D,ut,Ye,Ie),ge=new Yp(D,Ge,ut),Ve=new im(D,Ge,ut),ut.programs=Te.programs,x.capabilities=Ye,x.extensions=Ge,x.properties=Ne,x.renderLists=pe,x.shadowMap=me,x.state=Ie,x.info=ut}ce();const X=new q0(x,D);this.xr=X,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){const w=Ge.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){const w=Ge.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return Z},this.setPixelRatio=function(w){w!==void 0&&(Z=w,this.setSize(Y,W,!1))},this.getSize=function(w){return w.set(Y,W)},this.setSize=function(w,O,G=!0){if(X.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}Y=w,W=O,t.width=Math.floor(w*Z),t.height=Math.floor(O*Z),G===!0&&(t.style.width=w+"px",t.style.height=O+"px"),this.setViewport(0,0,w,O)},this.getDrawingBufferSize=function(w){return w.set(Y*Z,W*Z).floor()},this.setDrawingBufferSize=function(w,O,G){Y=w,W=O,Z=G,t.width=Math.floor(w*G),t.height=Math.floor(O*G),this.setViewport(0,0,w,O)},this.getCurrentViewport=function(w){return w.copy(_)},this.getViewport=function(w){return w.copy(de)},this.setViewport=function(w,O,G,V){w.isVector4?de.set(w.x,w.y,w.z,w.w):de.set(w,O,G,V),Ie.viewport(_.copy(de).multiplyScalar(Z).round())},this.getScissor=function(w){return w.copy(Se)},this.setScissor=function(w,O,G,V){w.isVector4?Se.set(w.x,w.y,w.z,w.w):Se.set(w,O,G,V),Ie.scissor(M.copy(Se).multiplyScalar(Z).round())},this.getScissorTest=function(){return je},this.setScissorTest=function(w){Ie.setScissorTest(je=w)},this.setOpaqueSort=function(w){$=w},this.setTransparentSort=function(w){ue=w},this.getClearColor=function(w){return w.copy(De.getClearColor())},this.setClearColor=function(){De.setClearColor.apply(De,arguments)},this.getClearAlpha=function(){return De.getClearAlpha()},this.setClearAlpha=function(){De.setClearAlpha.apply(De,arguments)},this.clear=function(w=!0,O=!0,G=!0){let V=0;if(w){let k=!1;if(S!==null){const ie=S.texture.format;k=ie===Ro||ie===Ao||ie===Eo}if(k){const ie=S.texture.type,le=ie===On||ie===hi||ie===Ss||ie===Vi||ie===So||ie===To,_e=De.getClearColor(),be=De.getClearAlpha(),Ce=_e.r,Le=_e.g,we=_e.b;le?(d[0]=Ce,d[1]=Le,d[2]=we,d[3]=be,D.clearBufferuiv(D.COLOR,0,d)):(g[0]=Ce,g[1]=Le,g[2]=we,g[3]=be,D.clearBufferiv(D.COLOR,0,g))}else V|=D.COLOR_BUFFER_BIT}O&&(V|=D.DEPTH_BUFFER_BIT,D.clearDepth(this.capabilities.reverseDepthBuffer?0:1)),G&&(V|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),D.clear(V)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Q,!1),t.removeEventListener("webglcontextrestored",oe,!1),t.removeEventListener("webglcontextcreationerror",he,!1),pe.dispose(),Ke.dispose(),Ne.dispose(),b.dispose(),H.dispose(),j.dispose(),lt.dispose(),F.dispose(),Te.dispose(),X.dispose(),X.removeEventListener("sessionstart",Xo),X.removeEventListener("sessionend",qo),Jn.stop()};function Q(w){w.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),T=!0}function oe(){console.log("THREE.WebGLRenderer: Context Restored."),T=!1;const w=ut.autoReset,O=me.enabled,G=me.autoUpdate,V=me.needsUpdate,k=me.type;ce(),ut.autoReset=w,me.enabled=O,me.autoUpdate=G,me.needsUpdate=V,me.type=k}function he(w){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function qe(w){const O=w.target;O.removeEventListener("dispose",qe),_t(O)}function _t(w){Gt(w),Ne.remove(w)}function Gt(w){const O=Ne.get(w).programs;O!==void 0&&(O.forEach(function(G){Te.releaseProgram(G)}),w.isShaderMaterial&&Te.releaseShaderCache(w))}this.renderBufferDirect=function(w,O,G,V,k,ie){O===null&&(O=We);const le=k.isMesh&&k.matrixWorld.determinant()<0,_e=Dh(w,O,G,V,k);Ie.setMaterial(V,le);let be=G.index,Ce=1;if(V.wireframe===!0){if(be=ee.getWireframeAttribute(G),be===void 0)return;Ce=2}const Le=G.drawRange,we=G.attributes.position;let nt=Le.start*Ce,dt=(Le.start+Le.count)*Ce;ie!==null&&(nt=Math.max(nt,ie.start*Ce),dt=Math.min(dt,(ie.start+ie.count)*Ce)),be!==null?(nt=Math.max(nt,0),dt=Math.min(dt,be.count)):we!=null&&(nt=Math.max(nt,0),dt=Math.min(dt,we.count));const mt=dt-nt;if(mt<0||mt===1/0)return;lt.setup(k,V,_e,G,be);let qt,Qe=ge;if(be!==null&&(qt=J.get(be),Qe=Ve,Qe.setIndex(qt)),k.isMesh)V.wireframe===!0?(Ie.setLineWidth(V.wireframeLinewidth*Xe()),Qe.setMode(D.LINES)):Qe.setMode(D.TRIANGLES);else if(k.isLine){let Ee=V.linewidth;Ee===void 0&&(Ee=1),Ie.setLineWidth(Ee*Xe()),k.isLineSegments?Qe.setMode(D.LINES):k.isLineLoop?Qe.setMode(D.LINE_LOOP):Qe.setMode(D.LINE_STRIP)}else k.isPoints?Qe.setMode(D.POINTS):k.isSprite&&Qe.setMode(D.TRIANGLES);if(k.isBatchedMesh)if(k._multiDrawInstances!==null)Qe.renderMultiDrawInstances(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount,k._multiDrawInstances);else if(Ge.get("WEBGL_multi_draw"))Qe.renderMultiDraw(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount);else{const Ee=k._multiDrawStarts,At=k._multiDrawCounts,et=k._multiDrawCount,nn=be?J.get(be).bytesPerElement:1,ui=Ne.get(V).currentProgram.getUniforms();for(let $t=0;$t<et;$t++)ui.setValue(D,"_gl_DrawID",$t),Qe.render(Ee[$t]/nn,At[$t])}else if(k.isInstancedMesh)Qe.renderInstances(nt,mt,k.count);else if(G.isInstancedBufferGeometry){const Ee=G._maxInstanceCount!==void 0?G._maxInstanceCount:1/0,At=Math.min(G.instanceCount,Ee);Qe.renderInstances(nt,mt,At)}else Qe.render(nt,mt)};function Ze(w,O,G){w.transparent===!0&&w.side===vt&&w.forceSinglePass===!1?(w.side=xt,w.needsUpdate=!0,Ds(w,O,G),w.side=Fn,w.needsUpdate=!0,Ds(w,O,G),w.side=vt):Ds(w,O,G)}this.compile=function(w,O,G=null){G===null&&(G=w),p=Ke.get(G),p.init(O),y.push(p),G.traverseVisible(function(k){k.isLight&&k.layers.test(O.layers)&&(p.pushLight(k),k.castShadow&&p.pushShadow(k))}),w!==G&&w.traverseVisible(function(k){k.isLight&&k.layers.test(O.layers)&&(p.pushLight(k),k.castShadow&&p.pushShadow(k))}),p.setupLights();const V=new Set;return w.traverse(function(k){if(!(k.isMesh||k.isPoints||k.isLine||k.isSprite))return;const ie=k.material;if(ie)if(Array.isArray(ie))for(let le=0;le<ie.length;le++){const _e=ie[le];Ze(_e,G,k),V.add(_e)}else Ze(ie,G,k),V.add(ie)}),y.pop(),p=null,V},this.compileAsync=function(w,O,G=null){const V=this.compile(w,O,G);return new Promise(k=>{function ie(){if(V.forEach(function(le){Ne.get(le).currentProgram.isReady()&&V.delete(le)}),V.size===0){k(w);return}setTimeout(ie,10)}Ge.get("KHR_parallel_shader_compile")!==null?ie():setTimeout(ie,10)})};let Vt=null;function bn(w){Vt&&Vt(w)}function Xo(){Jn.stop()}function qo(){Jn.start()}const Jn=new lh;Jn.setAnimationLoop(bn),typeof self<"u"&&Jn.setContext(self),this.setAnimationLoop=function(w){Vt=w,X.setAnimationLoop(w),w===null?Jn.stop():Jn.start()},X.addEventListener("sessionstart",Xo),X.addEventListener("sessionend",qo),this.render=function(w,O){if(O!==void 0&&O.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),X.enabled===!0&&X.isPresenting===!0&&(X.cameraAutoUpdate===!0&&X.updateCamera(O),O=X.getCamera()),w.isScene===!0&&w.onBeforeRender(x,w,O,S),p=Ke.get(w,y.length),p.init(O),y.push(p),fe.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),tt.setFromProjectionMatrix(fe),te=this.localClippingEnabled,K=ne.init(this.clippingPlanes,te),v=pe.get(w,m.length),v.init(),m.push(v),X.enabled===!0&&X.isPresenting===!0){const ie=x.xr.getDepthSensingMesh();ie!==null&&Fr(ie,O,-1/0,x.sortObjects)}Fr(w,O,0,x.sortObjects),v.finish(),x.sortObjects===!0&&v.sort($,ue),at=X.enabled===!1||X.isPresenting===!1||X.hasDepthSensing()===!1,at&&De.addToRenderList(v,w),this.info.render.frame++,K===!0&&ne.beginShadows();const G=p.state.shadowsArray;me.render(G,w,O),K===!0&&ne.endShadows(),this.info.autoReset===!0&&this.info.reset();const V=v.opaque,k=v.transmissive;if(p.setupLights(),O.isArrayCamera){const ie=O.cameras;if(k.length>0)for(let le=0,_e=ie.length;le<_e;le++){const be=ie[le];Yo(V,k,w,be)}at&&De.render(w);for(let le=0,_e=ie.length;le<_e;le++){const be=ie[le];$o(v,w,be,be.viewport)}}else k.length>0&&Yo(V,k,w,O),at&&De.render(w),$o(v,w,O);S!==null&&(A.updateMultisampleRenderTarget(S),A.updateRenderTargetMipmap(S)),w.isScene===!0&&w.onAfterRender(x,w,O),lt.resetDefaultState(),P=-1,N=null,y.pop(),y.length>0?(p=y[y.length-1],K===!0&&ne.setGlobalState(x.clippingPlanes,p.state.camera)):p=null,m.pop(),m.length>0?v=m[m.length-1]:v=null};function Fr(w,O,G,V){if(w.visible===!1)return;if(w.layers.test(O.layers)){if(w.isGroup)G=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(O);else if(w.isLight)p.pushLight(w),w.castShadow&&p.pushShadow(w);else if(w.isSprite){if(!w.frustumCulled||tt.intersectsSprite(w)){V&&Pe.setFromMatrixPosition(w.matrixWorld).applyMatrix4(fe);const le=j.update(w),_e=w.material;_e.visible&&v.push(w,le,_e,G,Pe.z,null)}}else if((w.isMesh||w.isLine||w.isPoints)&&(!w.frustumCulled||tt.intersectsObject(w))){const le=j.update(w),_e=w.material;if(V&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),Pe.copy(w.boundingSphere.center)):(le.boundingSphere===null&&le.computeBoundingSphere(),Pe.copy(le.boundingSphere.center)),Pe.applyMatrix4(w.matrixWorld).applyMatrix4(fe)),Array.isArray(_e)){const be=le.groups;for(let Ce=0,Le=be.length;Ce<Le;Ce++){const we=be[Ce],nt=_e[we.materialIndex];nt&&nt.visible&&v.push(w,le,nt,G,Pe.z,we)}}else _e.visible&&v.push(w,le,_e,G,Pe.z,null)}}const ie=w.children;for(let le=0,_e=ie.length;le<_e;le++)Fr(ie[le],O,G,V)}function $o(w,O,G,V){const k=w.opaque,ie=w.transmissive,le=w.transparent;p.setupLightsView(G),K===!0&&ne.setGlobalState(x.clippingPlanes,G),V&&Ie.viewport(_.copy(V)),k.length>0&&Is(k,O,G),ie.length>0&&Is(ie,O,G),le.length>0&&Is(le,O,G),Ie.buffers.depth.setTest(!0),Ie.buffers.depth.setMask(!0),Ie.buffers.color.setMask(!0),Ie.setPolygonOffset(!1)}function Yo(w,O,G,V){if((G.isScene===!0?G.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[V.id]===void 0&&(p.state.transmissionRenderTarget[V.id]=new fn(1,1,{generateMipmaps:!0,type:Ge.has("EXT_color_buffer_half_float")||Ge.has("EXT_color_buffer_float")?Nn:On,minFilter:gn,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:$e.workingColorSpace}));const ie=p.state.transmissionRenderTarget[V.id],le=V.viewport||_;ie.setSize(le.z,le.w);const _e=x.getRenderTarget();x.setRenderTarget(ie),x.getClearColor(U),z=x.getClearAlpha(),z<1&&x.setClearColor(16777215,.5),x.clear(),at&&De.render(G);const be=x.toneMapping;x.toneMapping=jn;const Ce=V.viewport;if(V.viewport!==void 0&&(V.viewport=void 0),p.setupLightsView(V),K===!0&&ne.setGlobalState(x.clippingPlanes,V),Is(w,G,V),A.updateMultisampleRenderTarget(ie),A.updateRenderTargetMipmap(ie),Ge.has("WEBGL_multisampled_render_to_texture")===!1){let Le=!1;for(let we=0,nt=O.length;we<nt;we++){const dt=O[we],mt=dt.object,qt=dt.geometry,Qe=dt.material,Ee=dt.group;if(Qe.side===vt&&mt.layers.test(V.layers)){const At=Qe.side;Qe.side=xt,Qe.needsUpdate=!0,Ko(mt,G,V,qt,Qe,Ee),Qe.side=At,Qe.needsUpdate=!0,Le=!0}}Le===!0&&(A.updateMultisampleRenderTarget(ie),A.updateRenderTargetMipmap(ie))}x.setRenderTarget(_e),x.setClearColor(U,z),Ce!==void 0&&(V.viewport=Ce),x.toneMapping=be}function Is(w,O,G){const V=O.isScene===!0?O.overrideMaterial:null;for(let k=0,ie=w.length;k<ie;k++){const le=w[k],_e=le.object,be=le.geometry,Ce=V===null?le.material:V,Le=le.group;_e.layers.test(G.layers)&&Ko(_e,O,G,be,Ce,Le)}}function Ko(w,O,G,V,k,ie){w.onBeforeRender(x,O,G,V,k,ie),w.modelViewMatrix.multiplyMatrices(G.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),k.onBeforeRender(x,O,G,V,w,ie),k.transparent===!0&&k.side===vt&&k.forceSinglePass===!1?(k.side=xt,k.needsUpdate=!0,x.renderBufferDirect(G,O,V,k,w,ie),k.side=Fn,k.needsUpdate=!0,x.renderBufferDirect(G,O,V,k,w,ie),k.side=vt):x.renderBufferDirect(G,O,V,k,w,ie),w.onAfterRender(x,O,G,V,k,ie)}function Ds(w,O,G){O.isScene!==!0&&(O=We);const V=Ne.get(w),k=p.state.lights,ie=p.state.shadowsArray,le=k.state.version,_e=Te.getParameters(w,k.state,ie,O,G),be=Te.getProgramCacheKey(_e);let Ce=V.programs;V.environment=w.isMeshStandardMaterial?O.environment:null,V.fog=O.fog,V.envMap=(w.isMeshStandardMaterial?H:b).get(w.envMap||V.environment),V.envMapRotation=V.environment!==null&&w.envMap===null?O.environmentRotation:w.envMapRotation,Ce===void 0&&(w.addEventListener("dispose",qe),Ce=new Map,V.programs=Ce);let Le=Ce.get(be);if(Le!==void 0){if(V.currentProgram===Le&&V.lightsStateVersion===le)return Zo(w,_e),Le}else _e.uniforms=Te.getUniforms(w),w.onBeforeCompile(_e,x),Le=Te.acquireProgram(_e,be),Ce.set(be,Le),V.uniforms=_e.uniforms;const we=V.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(we.clippingPlanes=ne.uniform),Zo(w,_e),V.needsLights=Nh(w),V.lightsStateVersion=le,V.needsLights&&(we.ambientLightColor.value=k.state.ambient,we.lightProbe.value=k.state.probe,we.directionalLights.value=k.state.directional,we.directionalLightShadows.value=k.state.directionalShadow,we.spotLights.value=k.state.spot,we.spotLightShadows.value=k.state.spotShadow,we.rectAreaLights.value=k.state.rectArea,we.ltc_1.value=k.state.rectAreaLTC1,we.ltc_2.value=k.state.rectAreaLTC2,we.pointLights.value=k.state.point,we.pointLightShadows.value=k.state.pointShadow,we.hemisphereLights.value=k.state.hemi,we.directionalShadowMap.value=k.state.directionalShadowMap,we.directionalShadowMatrix.value=k.state.directionalShadowMatrix,we.spotShadowMap.value=k.state.spotShadowMap,we.spotLightMatrix.value=k.state.spotLightMatrix,we.spotLightMap.value=k.state.spotLightMap,we.pointShadowMap.value=k.state.pointShadowMap,we.pointShadowMatrix.value=k.state.pointShadowMatrix),V.currentProgram=Le,V.uniformsList=null,Le}function jo(w){if(w.uniformsList===null){const O=w.currentProgram.getUniforms();w.uniformsList=yr.seqWithValue(O.seq,w.uniforms)}return w.uniformsList}function Zo(w,O){const G=Ne.get(w);G.outputColorSpace=O.outputColorSpace,G.batching=O.batching,G.batchingColor=O.batchingColor,G.instancing=O.instancing,G.instancingColor=O.instancingColor,G.instancingMorph=O.instancingMorph,G.skinning=O.skinning,G.morphTargets=O.morphTargets,G.morphNormals=O.morphNormals,G.morphColors=O.morphColors,G.morphTargetsCount=O.morphTargetsCount,G.numClippingPlanes=O.numClippingPlanes,G.numIntersection=O.numClipIntersection,G.vertexAlphas=O.vertexAlphas,G.vertexTangents=O.vertexTangents,G.toneMapping=O.toneMapping}function Dh(w,O,G,V,k){O.isScene!==!0&&(O=We),A.resetTextureUnits();const ie=O.fog,le=V.isMeshStandardMaterial?O.environment:null,_e=S===null?x.outputColorSpace:S.isXRRenderTarget===!0?S.texture.colorSpace:Pt,be=(V.isMeshStandardMaterial?H:b).get(V.envMap||le),Ce=V.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,Le=!!G.attributes.tangent&&(!!V.normalMap||V.anisotropy>0),we=!!G.morphAttributes.position,nt=!!G.morphAttributes.normal,dt=!!G.morphAttributes.color;let mt=jn;V.toneMapped&&(S===null||S.isXRRenderTarget===!0)&&(mt=x.toneMapping);const qt=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,Qe=qt!==void 0?qt.length:0,Ee=Ne.get(V),At=p.state.lights;if(K===!0&&(te===!0||w!==N)){const Zt=w===N&&V.id===P;ne.setState(V,w,Zt)}let et=!1;V.version===Ee.__version?(Ee.needsLights&&Ee.lightsStateVersion!==At.state.version||Ee.outputColorSpace!==_e||k.isBatchedMesh&&Ee.batching===!1||!k.isBatchedMesh&&Ee.batching===!0||k.isBatchedMesh&&Ee.batchingColor===!0&&k.colorTexture===null||k.isBatchedMesh&&Ee.batchingColor===!1&&k.colorTexture!==null||k.isInstancedMesh&&Ee.instancing===!1||!k.isInstancedMesh&&Ee.instancing===!0||k.isSkinnedMesh&&Ee.skinning===!1||!k.isSkinnedMesh&&Ee.skinning===!0||k.isInstancedMesh&&Ee.instancingColor===!0&&k.instanceColor===null||k.isInstancedMesh&&Ee.instancingColor===!1&&k.instanceColor!==null||k.isInstancedMesh&&Ee.instancingMorph===!0&&k.morphTexture===null||k.isInstancedMesh&&Ee.instancingMorph===!1&&k.morphTexture!==null||Ee.envMap!==be||V.fog===!0&&Ee.fog!==ie||Ee.numClippingPlanes!==void 0&&(Ee.numClippingPlanes!==ne.numPlanes||Ee.numIntersection!==ne.numIntersection)||Ee.vertexAlphas!==Ce||Ee.vertexTangents!==Le||Ee.morphTargets!==we||Ee.morphNormals!==nt||Ee.morphColors!==dt||Ee.toneMapping!==mt||Ee.morphTargetsCount!==Qe)&&(et=!0):(et=!0,Ee.__version=V.version);let nn=Ee.currentProgram;et===!0&&(nn=Ds(V,O,k));let ui=!1,$t=!1,Or=!1;const gt=nn.getUniforms(),zn=Ee.uniforms;if(Ie.useProgram(nn.program)&&(ui=!0,$t=!0,Or=!0),V.id!==P&&(P=V.id,$t=!0),ui||N!==w){Ye.reverseDepthBuffer?(xe.copy(w.projectionMatrix),ku(xe),zu(xe),gt.setValue(D,"projectionMatrix",xe)):gt.setValue(D,"projectionMatrix",w.projectionMatrix),gt.setValue(D,"viewMatrix",w.matrixWorldInverse);const Zt=gt.map.cameraPosition;Zt!==void 0&&Zt.setValue(D,Fe.setFromMatrixPosition(w.matrixWorld)),Ye.logarithmicDepthBuffer&&gt.setValue(D,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(V.isMeshPhongMaterial||V.isMeshToonMaterial||V.isMeshLambertMaterial||V.isMeshBasicMaterial||V.isMeshStandardMaterial||V.isShaderMaterial)&&gt.setValue(D,"isOrthographic",w.isOrthographicCamera===!0),N!==w&&(N=w,$t=!0,Or=!0)}if(k.isSkinnedMesh){gt.setOptional(D,k,"bindMatrix"),gt.setOptional(D,k,"bindMatrixInverse");const Zt=k.skeleton;Zt&&(Zt.boneTexture===null&&Zt.computeBoneTexture(),gt.setValue(D,"boneTexture",Zt.boneTexture,A))}k.isBatchedMesh&&(gt.setOptional(D,k,"batchingTexture"),gt.setValue(D,"batchingTexture",k._matricesTexture,A),gt.setOptional(D,k,"batchingIdTexture"),gt.setValue(D,"batchingIdTexture",k._indirectTexture,A),gt.setOptional(D,k,"batchingColorTexture"),k._colorsTexture!==null&&gt.setValue(D,"batchingColorTexture",k._colorsTexture,A));const kr=G.morphAttributes;if((kr.position!==void 0||kr.normal!==void 0||kr.color!==void 0)&&Ue.update(k,G,nn),($t||Ee.receiveShadow!==k.receiveShadow)&&(Ee.receiveShadow=k.receiveShadow,gt.setValue(D,"receiveShadow",k.receiveShadow)),V.isMeshGouraudMaterial&&V.envMap!==null&&(zn.envMap.value=be,zn.flipEnvMap.value=be.isCubeTexture&&be.isRenderTargetTexture===!1?-1:1),V.isMeshStandardMaterial&&V.envMap===null&&O.environment!==null&&(zn.envMapIntensity.value=O.environmentIntensity),$t&&(gt.setValue(D,"toneMappingExposure",x.toneMappingExposure),Ee.needsLights&&Uh(zn,Or),ie&&V.fog===!0&&re.refreshFogUniforms(zn,ie),re.refreshMaterialUniforms(zn,V,Z,W,p.state.transmissionRenderTarget[w.id]),yr.upload(D,jo(Ee),zn,A)),V.isShaderMaterial&&V.uniformsNeedUpdate===!0&&(yr.upload(D,jo(Ee),zn,A),V.uniformsNeedUpdate=!1),V.isSpriteMaterial&&gt.setValue(D,"center",k.center),gt.setValue(D,"modelViewMatrix",k.modelViewMatrix),gt.setValue(D,"normalMatrix",k.normalMatrix),gt.setValue(D,"modelMatrix",k.matrixWorld),V.isShaderMaterial||V.isRawShaderMaterial){const Zt=V.uniformsGroups;for(let zr=0,Bh=Zt.length;zr<Bh;zr++){const Jo=Zt[zr];F.update(Jo,nn),F.bind(Jo,nn)}}return nn}function Uh(w,O){w.ambientLightColor.needsUpdate=O,w.lightProbe.needsUpdate=O,w.directionalLights.needsUpdate=O,w.directionalLightShadows.needsUpdate=O,w.pointLights.needsUpdate=O,w.pointLightShadows.needsUpdate=O,w.spotLights.needsUpdate=O,w.spotLightShadows.needsUpdate=O,w.rectAreaLights.needsUpdate=O,w.hemisphereLights.needsUpdate=O}function Nh(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return I},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return S},this.setRenderTargetTextures=function(w,O,G){Ne.get(w.texture).__webglTexture=O,Ne.get(w.depthTexture).__webglTexture=G;const V=Ne.get(w);V.__hasExternalTextures=!0,V.__autoAllocateDepthBuffer=G===void 0,V.__autoAllocateDepthBuffer||Ge.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),V.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(w,O){const G=Ne.get(w);G.__webglFramebuffer=O,G.__useDefaultFramebuffer=O===void 0},this.setRenderTarget=function(w,O=0,G=0){S=w,I=O,R=G;let V=!0,k=null,ie=!1,le=!1;if(w){const be=Ne.get(w);if(be.__useDefaultFramebuffer!==void 0)Ie.bindFramebuffer(D.FRAMEBUFFER,null),V=!1;else if(be.__webglFramebuffer===void 0)A.setupRenderTarget(w);else if(be.__hasExternalTextures)A.rebindTextures(w,Ne.get(w.texture).__webglTexture,Ne.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){const we=w.depthTexture;if(be.__boundDepthTexture!==we){if(we!==null&&Ne.has(we)&&(w.width!==we.image.width||w.height!==we.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");A.setupDepthRenderbuffer(w)}}const Ce=w.texture;(Ce.isData3DTexture||Ce.isDataArrayTexture||Ce.isCompressedArrayTexture)&&(le=!0);const Le=Ne.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(Le[O])?k=Le[O][G]:k=Le[O],ie=!0):w.samples>0&&A.useMultisampledRTT(w)===!1?k=Ne.get(w).__webglMultisampledFramebuffer:Array.isArray(Le)?k=Le[G]:k=Le,_.copy(w.viewport),M.copy(w.scissor),B=w.scissorTest}else _.copy(de).multiplyScalar(Z).floor(),M.copy(Se).multiplyScalar(Z).floor(),B=je;if(Ie.bindFramebuffer(D.FRAMEBUFFER,k)&&V&&Ie.drawBuffers(w,k),Ie.viewport(_),Ie.scissor(M),Ie.setScissorTest(B),ie){const be=Ne.get(w.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+O,be.__webglTexture,G)}else if(le){const be=Ne.get(w.texture),Ce=O||0;D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,be.__webglTexture,G||0,Ce)}P=-1},this.readRenderTargetPixels=function(w,O,G,V,k,ie,le){if(!(w&&w.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let _e=Ne.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&le!==void 0&&(_e=_e[le]),_e){Ie.bindFramebuffer(D.FRAMEBUFFER,_e);try{const be=w.texture,Ce=be.format,Le=be.type;if(!Ye.textureFormatReadable(Ce)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ye.textureTypeReadable(Le)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=w.width-V&&G>=0&&G<=w.height-k&&D.readPixels(O,G,V,k,Oe.convert(Ce),Oe.convert(Le),ie)}finally{const be=S!==null?Ne.get(S).__webglFramebuffer:null;Ie.bindFramebuffer(D.FRAMEBUFFER,be)}}},this.readRenderTargetPixelsAsync=async function(w,O,G,V,k,ie,le){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let _e=Ne.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&le!==void 0&&(_e=_e[le]),_e){const be=w.texture,Ce=be.format,Le=be.type;if(!Ye.textureFormatReadable(Ce))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ye.textureTypeReadable(Le))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(O>=0&&O<=w.width-V&&G>=0&&G<=w.height-k){Ie.bindFramebuffer(D.FRAMEBUFFER,_e);const we=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,we),D.bufferData(D.PIXEL_PACK_BUFFER,ie.byteLength,D.STREAM_READ),D.readPixels(O,G,V,k,Oe.convert(Ce),Oe.convert(Le),0);const nt=S!==null?Ne.get(S).__webglFramebuffer:null;Ie.bindFramebuffer(D.FRAMEBUFFER,nt);const dt=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await Ou(D,dt,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,we),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,ie),D.deleteBuffer(we),D.deleteSync(dt),ie}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(w,O=null,G=0){w.isTexture!==!0&&(_r("WebGLRenderer: copyFramebufferToTexture function signature has changed."),O=arguments[0]||null,w=arguments[1]);const V=Math.pow(2,-G),k=Math.floor(w.image.width*V),ie=Math.floor(w.image.height*V),le=O!==null?O.x:0,_e=O!==null?O.y:0;A.setTexture2D(w,0),D.copyTexSubImage2D(D.TEXTURE_2D,G,0,0,le,_e,k,ie),Ie.unbindTexture()},this.copyTextureToTexture=function(w,O,G=null,V=null,k=0){w.isTexture!==!0&&(_r("WebGLRenderer: copyTextureToTexture function signature has changed."),V=arguments[0]||null,w=arguments[1],O=arguments[2],k=arguments[3]||0,G=null);let ie,le,_e,be,Ce,Le;G!==null?(ie=G.max.x-G.min.x,le=G.max.y-G.min.y,_e=G.min.x,be=G.min.y):(ie=w.image.width,le=w.image.height,_e=0,be=0),V!==null?(Ce=V.x,Le=V.y):(Ce=0,Le=0);const we=Oe.convert(O.format),nt=Oe.convert(O.type);A.setTexture2D(O,0),D.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,O.flipY),D.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),D.pixelStorei(D.UNPACK_ALIGNMENT,O.unpackAlignment);const dt=D.getParameter(D.UNPACK_ROW_LENGTH),mt=D.getParameter(D.UNPACK_IMAGE_HEIGHT),qt=D.getParameter(D.UNPACK_SKIP_PIXELS),Qe=D.getParameter(D.UNPACK_SKIP_ROWS),Ee=D.getParameter(D.UNPACK_SKIP_IMAGES),At=w.isCompressedTexture?w.mipmaps[k]:w.image;D.pixelStorei(D.UNPACK_ROW_LENGTH,At.width),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,At.height),D.pixelStorei(D.UNPACK_SKIP_PIXELS,_e),D.pixelStorei(D.UNPACK_SKIP_ROWS,be),w.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,k,Ce,Le,ie,le,we,nt,At.data):w.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,k,Ce,Le,At.width,At.height,we,At.data):D.texSubImage2D(D.TEXTURE_2D,k,Ce,Le,ie,le,we,nt,At),D.pixelStorei(D.UNPACK_ROW_LENGTH,dt),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,mt),D.pixelStorei(D.UNPACK_SKIP_PIXELS,qt),D.pixelStorei(D.UNPACK_SKIP_ROWS,Qe),D.pixelStorei(D.UNPACK_SKIP_IMAGES,Ee),k===0&&O.generateMipmaps&&D.generateMipmap(D.TEXTURE_2D),Ie.unbindTexture()},this.copyTextureToTexture3D=function(w,O,G=null,V=null,k=0){w.isTexture!==!0&&(_r("WebGLRenderer: copyTextureToTexture3D function signature has changed."),G=arguments[0]||null,V=arguments[1]||null,w=arguments[2],O=arguments[3],k=arguments[4]||0);let ie,le,_e,be,Ce,Le,we,nt,dt;const mt=w.isCompressedTexture?w.mipmaps[k]:w.image;G!==null?(ie=G.max.x-G.min.x,le=G.max.y-G.min.y,_e=G.max.z-G.min.z,be=G.min.x,Ce=G.min.y,Le=G.min.z):(ie=mt.width,le=mt.height,_e=mt.depth,be=0,Ce=0,Le=0),V!==null?(we=V.x,nt=V.y,dt=V.z):(we=0,nt=0,dt=0);const qt=Oe.convert(O.format),Qe=Oe.convert(O.type);let Ee;if(O.isData3DTexture)A.setTexture3D(O,0),Ee=D.TEXTURE_3D;else if(O.isDataArrayTexture||O.isCompressedArrayTexture)A.setTexture2DArray(O,0),Ee=D.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}D.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,O.flipY),D.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),D.pixelStorei(D.UNPACK_ALIGNMENT,O.unpackAlignment);const At=D.getParameter(D.UNPACK_ROW_LENGTH),et=D.getParameter(D.UNPACK_IMAGE_HEIGHT),nn=D.getParameter(D.UNPACK_SKIP_PIXELS),ui=D.getParameter(D.UNPACK_SKIP_ROWS),$t=D.getParameter(D.UNPACK_SKIP_IMAGES);D.pixelStorei(D.UNPACK_ROW_LENGTH,mt.width),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,mt.height),D.pixelStorei(D.UNPACK_SKIP_PIXELS,be),D.pixelStorei(D.UNPACK_SKIP_ROWS,Ce),D.pixelStorei(D.UNPACK_SKIP_IMAGES,Le),w.isDataTexture||w.isData3DTexture?D.texSubImage3D(Ee,k,we,nt,dt,ie,le,_e,qt,Qe,mt.data):O.isCompressedArrayTexture?D.compressedTexSubImage3D(Ee,k,we,nt,dt,ie,le,_e,qt,mt.data):D.texSubImage3D(Ee,k,we,nt,dt,ie,le,_e,qt,Qe,mt),D.pixelStorei(D.UNPACK_ROW_LENGTH,At),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,et),D.pixelStorei(D.UNPACK_SKIP_PIXELS,nn),D.pixelStorei(D.UNPACK_SKIP_ROWS,ui),D.pixelStorei(D.UNPACK_SKIP_IMAGES,$t),k===0&&O.generateMipmaps&&D.generateMipmap(Ee),Ie.unbindTexture()},this.initRenderTarget=function(w){Ne.get(w).__webglFramebuffer===void 0&&A.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?A.setTextureCube(w,0):w.isData3DTexture?A.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?A.setTexture2DArray(w,0):A.setTexture2D(w,0),Ie.unbindTexture()},this.resetState=function(){I=0,R=0,S=null,Ie.reset(),lt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Dn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=e===Co?"display-p3":"srgb",t.unpackColorSpace=$e.workingColorSpace===Ir?"display-p3":"srgb"}}class Uo{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new ye(e),this.density=t}clone(){return new Uo(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class No extends pt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new _n,this.environmentIntensity=1,this.environmentRotation=new _n,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class mh{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=uo,this.updateRanges=[],this.version=0,this.uuid=dn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,s=this.stride;i<s;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=dn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=dn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Bt=new C;class Rs{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Bt.fromBufferAttribute(this,t),Bt.applyMatrix4(e),this.setXYZ(t,Bt.x,Bt.y,Bt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Bt.fromBufferAttribute(this,t),Bt.applyNormalMatrix(e),this.setXYZ(t,Bt.x,Bt.y,Bt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Bt.fromBufferAttribute(this,t),Bt.transformDirection(e),this.setXYZ(t,Bt.x,Bt.y,Bt.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=ln(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=it(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=it(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=it(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=it(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=it(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=ln(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=ln(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=ln(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=ln(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=it(t,this.array),n=it(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=it(t,this.array),n=it(n,this.array),i=it(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=it(t,this.array),n=it(n,this.array),i=it(i,this.array),s=it(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=s,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[i+s])}return new Ht(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new Rs(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[i+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class Bo extends pn{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new ye(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let Ei;const ls=new C,Ai=new C,Ri=new C,Ci=new Me,cs=new Me,gh=new Be,er=new C,hs=new C,tr=new C,Kl=new Me,ga=new Me,jl=new Me;class vh extends pt{constructor(e=new Bo){if(super(),this.isSprite=!0,this.type="Sprite",Ei===void 0){Ei=new Et;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new mh(t,5);Ei.setIndex([0,1,2,0,2,3]),Ei.setAttribute("position",new Rs(n,3,0,!1)),Ei.setAttribute("uv",new Rs(n,2,3,!1))}this.geometry=Ei,this.material=e,this.center=new Me(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Ai.setFromMatrixScale(this.matrixWorld),gh.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Ri.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Ai.multiplyScalar(-Ri.z);const n=this.material.rotation;let i,s;n!==0&&(s=Math.cos(n),i=Math.sin(n));const a=this.center;nr(er.set(-.5,-.5,0),Ri,a,Ai,i,s),nr(hs.set(.5,-.5,0),Ri,a,Ai,i,s),nr(tr.set(.5,.5,0),Ri,a,Ai,i,s),Kl.set(0,0),ga.set(1,0),jl.set(1,1);let o=e.ray.intersectTriangle(er,hs,tr,!1,ls);if(o===null&&(nr(hs.set(-.5,.5,0),Ri,a,Ai,i,s),ga.set(0,1),o=e.ray.intersectTriangle(er,tr,hs,!1,ls),o===null))return;const l=e.ray.origin.distanceTo(ls);l<e.near||l>e.far||t.push({distance:l,point:ls.clone(),uv:en.getInterpolation(ls,er,hs,tr,Kl,ga,jl,new Me),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}}function nr(r,e,t,n,i,s){Ci.subVectors(r,t).addScalar(.5).multiply(n),i!==void 0?(cs.x=s*Ci.x-i*Ci.y,cs.y=i*Ci.x+s*Ci.y):cs.copy(Ci),r.copy(e),r.x+=cs.x,r.y+=cs.y,r.applyMatrix4(gh)}const Zl=new C,Jl=new Je,Ql=new Je,j0=new C,ec=new Be,ir=new C,va=new yn,tc=new Be,_a=new Ps;class Z0 extends L{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=nl,this.bindMatrix=new Be,this.bindMatrixInverse=new Be,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){const e=this.geometry;this.boundingBox===null&&(this.boundingBox=new jt),this.boundingBox.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,ir),this.boundingBox.expandByPoint(ir)}computeBoundingSphere(){const e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new yn),this.boundingSphere.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,ir),this.boundingSphere.expandByPoint(ir)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){const n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),va.copy(this.boundingSphere),va.applyMatrix4(i),e.ray.intersectsSphere(va)!==!1&&(tc.copy(i).invert(),_a.copy(e.ray).applyMatrix4(tc),!(this.boundingBox!==null&&_a.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,_a)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const e=new Je,t=this.geometry.attributes.skinWeight;for(let n=0,i=t.count;n<i;n++){e.fromBufferAttribute(t,n);const s=1/e.manhattanLength();s!==1/0?e.multiplyScalar(s):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===nl?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===lu?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){const n=this.skeleton,i=this.geometry;Jl.fromBufferAttribute(i.attributes.skinIndex,e),Ql.fromBufferAttribute(i.attributes.skinWeight,e),Zl.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let s=0;s<4;s++){const a=Ql.getComponent(s);if(a!==0){const o=Jl.getComponent(s);ec.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),t.addScaledVector(j0.copy(Zl).applyMatrix4(ec),a)}}return t.applyMatrix4(this.bindMatrixInverse)}}class _h extends pt{constructor(){super(),this.isBone=!0,this.type="Bone"}}class yh extends bt{constructor(e=null,t=1,n=1,i,s,a,o,l,c=kt,h=kt,u,f){super(null,a,o,l,c,h,i,s,u,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const nc=new Be,J0=new Be;class Fo{constructor(e=[],t=[]){this.uuid=dn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){const e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new Be)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){const n=new Be;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){const e=this.bones,t=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let s=0,a=e.length;s<a;s++){const o=e[s]?e[s].matrixWorld:J0;nc.multiplyMatrices(o,t[s]),nc.toArray(n,s*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new Fo(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);const t=new Float32Array(e*e*4);t.set(this.boneMatrices);const n=new yh(t,e,e,tn,hn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){const i=this.bones[t];if(i.name===e)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,i=e.bones.length;n<i;n++){const s=e.bones[n];let a=t[s];a===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",s),a=new _h),this.bones.push(a),this.boneInverses.push(new Be().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){const e={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;const t=this.bones,n=this.boneInverses;for(let i=0,s=t.length;i<s;i++){const a=t[i];e.bones.push(a.uuid);const o=n[i];e.boneInverses.push(o.toArray())}return e}}class po extends Ht{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const Pi=new Be,ic=new Be,sr=[],sc=new jt,Q0=new Be,us=new L,ds=new yn;class eg extends L{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new po(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,Q0)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new jt),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Pi),sc.copy(e.boundingBox).applyMatrix4(Pi),this.boundingBox.union(sc)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new yn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Pi),ds.copy(e.boundingSphere).applyMatrix4(Pi),this.boundingSphere.union(ds)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,s=n.length+1,a=e*s+1;for(let o=0;o<n.length;o++)n[o]=i[a+o]}raycast(e,t){const n=this.matrixWorld,i=this.count;if(us.geometry=this.geometry,us.material=this.material,us.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ds.copy(this.boundingSphere),ds.applyMatrix4(n),e.ray.intersectsSphere(ds)!==!1))for(let s=0;s<i;s++){this.getMatrixAt(s,Pi),ic.multiplyMatrices(n,Pi),us.matrixWorld=ic,us.raycast(e,sr);for(let a=0,o=sr.length;a<o;a++){const l=sr[a];l.instanceId=s,l.object=this,t.push(l)}sr.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new po(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){const n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new yh(new Float32Array(i*this.count),i,this.count,wo,hn));const s=this.morphTexture.source.data.data;let a=0;for(let c=0;c<n.length;c++)a+=n[c];const o=this.geometry.morphTargetsRelative?1:1-a,l=i*e;s[l]=o,s.set(n,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}class Er extends pn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new ye(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const Ar=new C,Rr=new C,rc=new Be,fs=new Ps,rr=new yn,ya=new C,ac=new C;class Nr extends pt{constructor(e=new Et,t=new Er){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[0];for(let i=1,s=t.count;i<s;i++)Ar.fromBufferAttribute(t,i-1),Rr.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=Ar.distanceTo(Rr);e.setAttribute("lineDistance",new ht(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const n=this.geometry,i=this.matrixWorld,s=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),rr.copy(n.boundingSphere),rr.applyMatrix4(i),rr.radius+=s,e.ray.intersectsSphere(rr)===!1)return;rc.copy(i).invert(),fs.copy(e.ray).applyMatrix4(rc);const o=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){const d=Math.max(0,a.start),g=Math.min(h.count,a.start+a.count);for(let v=d,p=g-1;v<p;v+=c){const m=h.getX(v),y=h.getX(v+1),x=ar(this,e,fs,l,m,y);x&&t.push(x)}if(this.isLineLoop){const v=h.getX(g-1),p=h.getX(d),m=ar(this,e,fs,l,v,p);m&&t.push(m)}}else{const d=Math.max(0,a.start),g=Math.min(f.count,a.start+a.count);for(let v=d,p=g-1;v<p;v+=c){const m=ar(this,e,fs,l,v,v+1);m&&t.push(m)}if(this.isLineLoop){const v=ar(this,e,fs,l,g-1,d);v&&t.push(v)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=i.length;s<a;s++){const o=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}}function ar(r,e,t,n,i,s){const a=r.geometry.attributes.position;if(Ar.fromBufferAttribute(a,i),Rr.fromBufferAttribute(a,s),t.distanceSqToSegment(Ar,Rr,ya,ac)>n)return;ya.applyMatrix4(r.matrixWorld);const l=e.ray.origin.distanceTo(ya);if(!(l<e.near||l>e.far))return{distance:l,point:ac.clone().applyMatrix4(r.matrixWorld),index:i,face:null,faceIndex:null,barycoord:null,object:r}}const oc=new C,lc=new C;class tg extends Nr{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[];for(let i=0,s=t.count;i<s;i+=2)oc.fromBufferAttribute(t,i),lc.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+oc.distanceTo(lc);e.setAttribute("lineDistance",new ht(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class ng extends Nr{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}}class xh extends pn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ye(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const cc=new Be,mo=new Ps,or=new yn,lr=new C;class ig extends pt{constructor(e=new Et,t=new xh){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){const n=this.geometry,i=this.matrixWorld,s=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),or.copy(n.boundingSphere),or.applyMatrix4(i),or.radius+=s,e.ray.intersectsSphere(or)===!1)return;cc.copy(i).invert(),mo.copy(e.ray).applyMatrix4(cc);const o=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,u=n.attributes.position;if(c!==null){const f=Math.max(0,a.start),d=Math.min(c.count,a.start+a.count);for(let g=f,v=d;g<v;g++){const p=c.getX(g);lr.fromBufferAttribute(u,p),hc(lr,p,l,i,e,t,this)}}else{const f=Math.max(0,a.start),d=Math.min(u.count,a.start+a.count);for(let g=f,v=d;g<v;g++)lr.fromBufferAttribute(u,g),hc(lr,g,l,i,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=i.length;s<a;s++){const o=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}}function hc(r,e,t,n,i,s,a){const o=mo.distanceSqToPoint(r);if(o<t){const l=new C;mo.closestPointToPoint(r,l),l.applyMatrix4(n);const c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;s.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}class sg extends bt{constructor(e,t,n,i,s,a,o,l,c){super(e,t,n,i,s,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Oo extends Et{constructor(e=1,t=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:i},t=Math.max(3,t);const s=[],a=[],o=[],l=[],c=new C,h=new Me;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,f=3;u<=t;u++,f+=3){const d=n+u/t*i;c.x=e*Math.cos(d),c.y=e*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[f]/e+1)/2,h.y=(a[f+1]/e+1)/2,l.push(h.x,h.y)}for(let u=1;u<=t;u++)s.push(u,u+1,0);this.setIndex(s),this.setAttribute("position",new ht(a,3)),this.setAttribute("normal",new ht(o,3)),this.setAttribute("uv",new ht(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Oo(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class ve extends Et{constructor(e=1,t=1,n=1,i=32,s=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:l};const c=this;i=Math.floor(i),s=Math.floor(s);const h=[],u=[],f=[],d=[];let g=0;const v=[],p=n/2;let m=0;y(),a===!1&&(e>0&&x(!0),t>0&&x(!1)),this.setIndex(h),this.setAttribute("position",new ht(u,3)),this.setAttribute("normal",new ht(f,3)),this.setAttribute("uv",new ht(d,2));function y(){const T=new C,I=new C;let R=0;const S=(t-e)/n;for(let P=0;P<=s;P++){const N=[],_=P/s,M=_*(t-e)+e;for(let B=0;B<=i;B++){const U=B/i,z=U*l+o,Y=Math.sin(z),W=Math.cos(z);I.x=M*Y,I.y=-_*n+p,I.z=M*W,u.push(I.x,I.y,I.z),T.set(Y,S,W).normalize(),f.push(T.x,T.y,T.z),d.push(U,1-_),N.push(g++)}v.push(N)}for(let P=0;P<i;P++)for(let N=0;N<s;N++){const _=v[N][P],M=v[N+1][P],B=v[N+1][P+1],U=v[N][P+1];e>0&&(h.push(_,M,U),R+=3),t>0&&(h.push(M,B,U),R+=3)}c.addGroup(m,R,0),m+=R}function x(T){const I=g,R=new Me,S=new C;let P=0;const N=T===!0?e:t,_=T===!0?1:-1;for(let B=1;B<=i;B++)u.push(0,p*_,0),f.push(0,_,0),d.push(.5,.5),g++;const M=g;for(let B=0;B<=i;B++){const z=B/i*l+o,Y=Math.cos(z),W=Math.sin(z);S.x=N*W,S.y=p*_,S.z=N*Y,u.push(S.x,S.y,S.z),f.push(0,_,0),R.x=Y*.5+.5,R.y=W*.5*_+.5,d.push(R.x,R.y),g++}for(let B=0;B<i;B++){const U=I+B,z=M+B;T===!0?h.push(z,z+1,U):h.push(z+1,z,U),P+=3}c.addGroup(m,P,T===!0?1:2),m+=P}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ve(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Bn extends ve{constructor(e=1,t=1,n=32,i=1,s=!1,a=0,o=Math.PI*2){super(0,e,t,n,i,s,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:i,openEnded:s,thetaStart:a,thetaLength:o}}static fromJSON(e){return new Bn(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class ko extends Et{constructor(e=.5,t=1,n=32,i=1,s=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:i,thetaStart:s,thetaLength:a},n=Math.max(3,n),i=Math.max(1,i);const o=[],l=[],c=[],h=[];let u=e;const f=(t-e)/i,d=new C,g=new Me;for(let v=0;v<=i;v++){for(let p=0;p<=n;p++){const m=s+p/n*a;d.x=u*Math.cos(m),d.y=u*Math.sin(m),l.push(d.x,d.y,d.z),c.push(0,0,1),g.x=(d.x/t+1)/2,g.y=(d.y/t+1)/2,h.push(g.x,g.y)}u+=f}for(let v=0;v<i;v++){const p=v*(n+1);for(let m=0;m<n;m++){const y=m+p,x=y,T=y+n+1,I=y+n+2,R=y+1;o.push(x,T,R),o.push(T,I,R)}}this.setIndex(o),this.setAttribute("position",new ht(l,3)),this.setAttribute("normal",new ht(c,3)),this.setAttribute("uv",new ht(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ko(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class rt extends Et{constructor(e=1,t=32,n=16,i=0,s=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:s,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const l=Math.min(a+o,Math.PI);let c=0;const h=[],u=new C,f=new C,d=[],g=[],v=[],p=[];for(let m=0;m<=n;m++){const y=[],x=m/n;let T=0;m===0&&a===0?T=.5/t:m===n&&l===Math.PI&&(T=-.5/t);for(let I=0;I<=t;I++){const R=I/t;u.x=-e*Math.cos(i+R*s)*Math.sin(a+x*o),u.y=e*Math.cos(a+x*o),u.z=e*Math.sin(i+R*s)*Math.sin(a+x*o),g.push(u.x,u.y,u.z),f.copy(u).normalize(),v.push(f.x,f.y,f.z),p.push(R+T,1-x),y.push(c++)}h.push(y)}for(let m=0;m<n;m++)for(let y=0;y<t;y++){const x=h[m][y+1],T=h[m][y],I=h[m+1][y],R=h[m+1][y+1];(m!==0||a>0)&&d.push(x,T,R),(m!==n-1||l<Math.PI)&&d.push(T,I,R)}this.setIndex(d),this.setAttribute("position",new ht(g,3)),this.setAttribute("normal",new ht(v,3)),this.setAttribute("uv",new ht(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new rt(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class Rt extends Et{constructor(e=1,t=.4,n=12,i=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:s},n=Math.floor(n),i=Math.floor(i);const a=[],o=[],l=[],c=[],h=new C,u=new C,f=new C;for(let d=0;d<=n;d++)for(let g=0;g<=i;g++){const v=g/i*s,p=d/n*Math.PI*2;u.x=(e+t*Math.cos(p))*Math.cos(v),u.y=(e+t*Math.cos(p))*Math.sin(v),u.z=t*Math.sin(p),o.push(u.x,u.y,u.z),h.x=e*Math.cos(v),h.y=e*Math.sin(v),f.subVectors(u,h).normalize(),l.push(f.x,f.y,f.z),c.push(g/i),c.push(d/n)}for(let d=1;d<=n;d++)for(let g=1;g<=i;g++){const v=(i+1)*d+g-1,p=(i+1)*(d-1)+g-1,m=(i+1)*(d-1)+g,y=(i+1)*d+g;a.push(v,p,y),a.push(p,m,y)}this.setIndex(a),this.setAttribute("position",new ht(o,3)),this.setAttribute("normal",new ht(l,3)),this.setAttribute("uv",new ht(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Rt(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class rg extends zt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Re extends pn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new ye(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ye(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Zc,this.normalScale=new Me(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new _n,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class xn extends Re{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Me(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Ut(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new ye(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new ye(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new ye(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}function cr(r,e,t){return!r||!t&&r.constructor===e?r:typeof e.BYTES_PER_ELEMENT=="number"?new e(r):Array.prototype.slice.call(r)}function ag(r){return ArrayBuffer.isView(r)&&!(r instanceof DataView)}function og(r){function e(i,s){return r[i]-r[s]}const t=r.length,n=new Array(t);for(let i=0;i!==t;++i)n[i]=i;return n.sort(e),n}function uc(r,e,t){const n=r.length,i=new r.constructor(n);for(let s=0,a=0;a!==n;++s){const o=t[s]*e;for(let l=0;l!==e;++l)i[a++]=r[o+l]}return i}function Mh(r,e,t,n){let i=1,s=r[0];for(;s!==void 0&&s[n]===void 0;)s=r[i++];if(s===void 0)return;let a=s[n];if(a!==void 0)if(Array.isArray(a))do a=s[n],a!==void 0&&(e.push(s.time),t.push.apply(t,a)),s=r[i++];while(s!==void 0);else if(a.toArray!==void 0)do a=s[n],a!==void 0&&(e.push(s.time),a.toArray(t,t.length)),s=r[i++];while(s!==void 0);else do a=s[n],a!==void 0&&(e.push(s.time),t.push(a)),s=r[i++];while(s!==void 0)}class Ls{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){const t=this.parameterPositions;let n=this._cachedIndex,i=t[n],s=t[n-1];n:{e:{let a;t:{i:if(!(e<i)){for(let o=n+2;;){if(i===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(s=i,i=t[++n],e<i)break e}a=t.length;break t}if(!(e>=s)){const o=t[1];e<o&&(n=2,s=o);for(let l=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=s,s=t[--n-1],e>=s)break e}a=n,n=0;break t}break n}for(;n<a;){const o=n+a>>>1;e<t[o]?a=o:n=o+1}if(i=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=e*i;for(let a=0;a!==i;++a)t[a]=n[s+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}}class lg extends Ls{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:il,endingEnd:il}}intervalChanged_(e,t,n){const i=this.parameterPositions;let s=e-2,a=e+1,o=i[s],l=i[a];if(o===void 0)switch(this.getSettings_().endingStart){case sl:s=e,o=2*t-n;break;case rl:s=i.length-2,o=t+i[s]-i[s+1];break;default:s=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case sl:a=e,l=2*n-t;break;case rl:a=1,l=n+i[1]-i[0];break;default:a=e-1,l=t}const c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=s*h,this._offsetNext=a*h}interpolate_(e,t,n,i){const s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,g=(n-t)/(i-t),v=g*g,p=v*g,m=-f*p+2*f*v-f*g,y=(1+f)*p+(-1.5-2*f)*v+(-.5+f)*g+1,x=(-1-d)*p+(1.5+d)*v+.5*g,T=d*p-d*v;for(let I=0;I!==o;++I)s[I]=m*a[h+I]+y*a[c+I]+x*a[l+I]+T*a[u+I];return s}}class cg extends Ls{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){const s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(n-t)/(i-t),u=1-h;for(let f=0;f!==o;++f)s[f]=a[c+f]*u+a[l+f]*h;return s}}class hg extends Ls{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}}class Mn{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=cr(t,this.TimeBufferType),this.values=cr(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){const t=e.constructor;let n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:cr(e.times,Array),values:cr(e.values,Array)};const i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new hg(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new cg(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new lg(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Ts:t=this.InterpolantFactoryMethodDiscrete;break;case ws:t=this.InterpolantFactoryMethodLinear;break;case Hr:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){const n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ts;case this.InterpolantFactoryMethodLinear:return ws;case this.InterpolantFactoryMethodSmooth:return Hr}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){const t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e}return this}scale(e){if(e!==1){const t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e}return this}trim(e,t){const n=this.times,i=n.length;let s=0,a=i-1;for(;s!==i&&n[s]<e;)++s;for(;a!==-1&&n[a]>t;)--a;if(++a,s!==0||a!==i){s>=a&&(a=Math.max(a,1),s=a-1);const o=this.getValueSize();this.times=n.slice(s,a),this.values=this.values.slice(s*o,a*o)}return this}validate(){let e=!0;const t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);const n=this.times,i=this.values,s=n.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==s;o++){const l=n[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(i!==void 0&&ag(i))for(let o=0,l=i.length;o!==l;++o){const c=i[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){const e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===Hr,s=e.length-1;let a=1;for(let o=1;o<s;++o){let l=!1;const c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(i)l=!0;else{const u=o*n,f=u-n,d=u+n;for(let g=0;g!==n;++g){const v=t[u+g];if(v!==t[f+g]||v!==t[d+g]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];const u=o*n,f=a*n;for(let d=0;d!==n;++d)t[f+d]=t[u+d]}++a}}if(s>0){e[a]=e[s];for(let o=s*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){const e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}}Mn.prototype.TimeBufferType=Float32Array;Mn.prototype.ValueBufferType=Float32Array;Mn.prototype.DefaultInterpolation=ws;class Qi extends Mn{constructor(e,t,n){super(e,t,n)}}Qi.prototype.ValueTypeName="bool";Qi.prototype.ValueBufferType=Array;Qi.prototype.DefaultInterpolation=Ts;Qi.prototype.InterpolantFactoryMethodLinear=void 0;Qi.prototype.InterpolantFactoryMethodSmooth=void 0;class bh extends Mn{}bh.prototype.ValueTypeName="color";class $i extends Mn{}$i.prototype.ValueTypeName="number";class ug extends Ls{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){const s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(i-t);let c=e*o;for(let h=c+o;c!==h;c+=4)kn.slerpFlat(s,0,a,c-o,a,c,l);return s}}class Yi extends Mn{InterpolantFactoryMethodLinear(e){return new ug(this.times,this.values,this.getValueSize(),e)}}Yi.prototype.ValueTypeName="quaternion";Yi.prototype.InterpolantFactoryMethodSmooth=void 0;class es extends Mn{constructor(e,t,n){super(e,t,n)}}es.prototype.ValueTypeName="string";es.prototype.ValueBufferType=Array;es.prototype.DefaultInterpolation=Ts;es.prototype.InterpolantFactoryMethodLinear=void 0;es.prototype.InterpolantFactoryMethodSmooth=void 0;class Ki extends Mn{}Ki.prototype.ValueTypeName="vector";class dg{constructor(e="",t=-1,n=[],i=cu){this.name=e,this.tracks=n,this.duration=t,this.blendMode=i,this.uuid=dn(),this.duration<0&&this.resetDuration()}static parse(e){const t=[],n=e.tracks,i=1/(e.fps||1);for(let a=0,o=n.length;a!==o;++a)t.push(pg(n[a]).scale(i));const s=new this(e.name,e.duration,t,e.blendMode);return s.uuid=e.uuid,s}static toJSON(e){const t=[],n=e.tracks,i={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode};for(let s=0,a=n.length;s!==a;++s)t.push(Mn.toJSON(n[s]));return i}static CreateFromMorphTargetSequence(e,t,n,i){const s=t.length,a=[];for(let o=0;o<s;o++){let l=[],c=[];l.push((o+s-1)%s,o,(o+1)%s),c.push(0,1,0);const h=og(l);l=uc(l,1,h),c=uc(c,1,h),!i&&l[0]===0&&(l.push(s),c.push(c[0])),a.push(new $i(".morphTargetInfluences["+t[o].name+"]",l,c).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){const i=e;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===t)return n[i];return null}static CreateClipsFromMorphTargetSequences(e,t,n){const i={},s=/^([\w-]*?)([\d]+)$/;for(let o=0,l=e.length;o<l;o++){const c=e[o],h=c.name.match(s);if(h&&h.length>1){const u=h[1];let f=i[u];f||(i[u]=f=[]),f.push(c)}}const a=[];for(const o in i)a.push(this.CreateFromMorphTargetSequence(o,i[o],t,n));return a}static parseAnimation(e,t){if(!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;const n=function(u,f,d,g,v){if(d.length!==0){const p=[],m=[];Mh(d,p,m,g),p.length!==0&&v.push(new u(f,p,m))}},i=[],s=e.name||"default",a=e.fps||30,o=e.blendMode;let l=e.length||-1;const c=e.hierarchy||[];for(let u=0;u<c.length;u++){const f=c[u].keys;if(!(!f||f.length===0))if(f[0].morphTargets){const d={};let g;for(g=0;g<f.length;g++)if(f[g].morphTargets)for(let v=0;v<f[g].morphTargets.length;v++)d[f[g].morphTargets[v]]=-1;for(const v in d){const p=[],m=[];for(let y=0;y!==f[g].morphTargets.length;++y){const x=f[g];p.push(x.time),m.push(x.morphTarget===v?1:0)}i.push(new $i(".morphTargetInfluence["+v+"]",p,m))}l=d.length*a}else{const d=".bones["+t[u].name+"]";n(Ki,d+".position",f,"pos",i),n(Yi,d+".quaternion",f,"rot",i),n(Ki,d+".scale",f,"scl",i)}}return i.length===0?null:new this(s,l,i,o)}resetDuration(){const e=this.tracks;let t=0;for(let n=0,i=e.length;n!==i;++n){const s=this.tracks[n];t=Math.max(t,s.times[s.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){const e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());return new this.constructor(this.name,this.duration,e,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}}function fg(r){switch(r.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return $i;case"vector":case"vector2":case"vector3":case"vector4":return Ki;case"color":return bh;case"quaternion":return Yi;case"bool":case"boolean":return Qi;case"string":return es}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+r)}function pg(r){if(r.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");const e=fg(r.type);if(r.times===void 0){const t=[],n=[];Mh(r.keys,t,n,"value"),r.times=t,r.values=n}return e.parse!==void 0?e.parse(r):new e(r.name,r.times,r.values,r.interpolation)}const Kn={enabled:!1,files:{},add:function(r,e){this.enabled!==!1&&(this.files[r]=e)},get:function(r){if(this.enabled!==!1)return this.files[r]},remove:function(r){delete this.files[r]},clear:function(){this.files={}}};class mg{constructor(e,t,n){const i=this;let s=!1,a=0,o=0,l;const c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(h){o++,s===!1&&i.onStart!==void 0&&i.onStart(h,a,o),s=!0},this.itemEnd=function(h){a++,i.onProgress!==void 0&&i.onProgress(h,a,o),a===o&&(s=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){const u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){const d=c[u],g=c[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return g}return null}}}const gg=new mg;class ts{constructor(e){this.manager=e!==void 0?e:gg,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){const n=this;return new Promise(function(i,s){n.load(e,i,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}}ts.DEFAULT_MATERIAL_NAME="__DEFAULT";const Rn={};class vg extends Error{constructor(e,t){super(e),this.response=t}}class Sh extends ts{constructor(e){super(e)}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const s=Kn.get(e);if(s!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(s),this.manager.itemEnd(e)},0),s;if(Rn[e]!==void 0){Rn[e].push({onLoad:t,onProgress:n,onError:i});return}Rn[e]=[],Rn[e].push({onLoad:t,onProgress:n,onError:i});const a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),o=this.mimeType,l=this.responseType;fetch(a).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;const h=Rn[e],u=c.body.getReader(),f=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),d=f?parseInt(f):0,g=d!==0;let v=0;const p=new ReadableStream({start(m){y();function y(){u.read().then(({done:x,value:T})=>{if(x)m.close();else{v+=T.byteLength;const I=new ProgressEvent("progress",{lengthComputable:g,loaded:v,total:d});for(let R=0,S=h.length;R<S;R++){const P=h[R];P.onProgress&&P.onProgress(I)}m.enqueue(T),y()}},x=>{m.error(x)})}}});return new Response(p)}else throw new vg(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,o));case"json":return c.json();default:if(o===void 0)return c.text();{const u=/charset="?([^;"\s]*)"?/i.exec(o),f=u&&u[1]?u[1].toLowerCase():void 0,d=new TextDecoder(f);return c.arrayBuffer().then(g=>d.decode(g))}}}).then(c=>{Kn.add(e,c);const h=Rn[e];delete Rn[e];for(let u=0,f=h.length;u<f;u++){const d=h[u];d.onLoad&&d.onLoad(c)}}).catch(c=>{const h=Rn[e];if(h===void 0)throw this.manager.itemError(e),c;delete Rn[e];for(let u=0,f=h.length;u<f;u++){const d=h[u];d.onError&&d.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}}class _g extends ts{constructor(e){super(e)}load(e,t,n,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const s=this,a=Kn.get(e);if(a!==void 0)return s.manager.itemStart(e),setTimeout(function(){t&&t(a),s.manager.itemEnd(e)},0),a;const o=Es("img");function l(){h(),Kn.add(e,this),t&&t(this),s.manager.itemEnd(e)}function c(u){h(),i&&i(u),s.manager.itemError(e),s.manager.itemEnd(e)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),s.manager.itemStart(e),o.src=e,o}}class yg extends ts{constructor(e){super(e)}load(e,t,n,i){const s=new bt,a=new _g(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){s.image=o,s.needsUpdate=!0,t!==void 0&&t(s)},n,i),s}}class Br extends pt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new ye(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class Th extends Br{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(pt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ye(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const xa=new Be,dc=new C,fc=new C;class zo{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Me(512,512),this.map=null,this.mapPass=null,this.matrix=new Be,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Io,this._frameExtents=new Me(1,1),this._viewportCount=1,this._viewports=[new Je(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,n=this.matrix;dc.setFromMatrixPosition(e.matrixWorld),t.position.copy(dc),fc.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(fc),t.updateMatrixWorld(),xa.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(xa),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(xa)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class xg extends zo{constructor(){super(new Ct(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){const t=this.camera,n=Xi*2*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height,s=e.distance||t.far;(n!==t.fov||i!==t.aspect||s!==t.far)&&(t.fov=n,t.aspect=i,t.far=s,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}}class Mg extends Br{constructor(e,t,n=0,i=Math.PI/3,s=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(pt.DEFAULT_UP),this.updateMatrix(),this.target=new pt,this.distance=n,this.angle=i,this.penumbra=s,this.decay=a,this.map=null,this.shadow=new xg}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}const pc=new Be,ps=new C,Ma=new C;class bg extends zo{constructor(){super(new Ct(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Me(4,2),this._viewportCount=6,this._viewports=[new Je(2,1,1,1),new Je(0,1,1,1),new Je(3,1,1,1),new Je(1,1,1,1),new Je(3,0,1,1),new Je(1,0,1,1)],this._cubeDirections=[new C(1,0,0),new C(-1,0,0),new C(0,0,1),new C(0,0,-1),new C(0,1,0),new C(0,-1,0)],this._cubeUps=[new C(0,1,0),new C(0,1,0),new C(0,1,0),new C(0,1,0),new C(0,0,1),new C(0,0,-1)]}updateMatrices(e,t=0){const n=this.camera,i=this.matrix,s=e.distance||n.far;s!==n.far&&(n.far=s,n.updateProjectionMatrix()),ps.setFromMatrixPosition(e.matrixWorld),n.position.copy(ps),Ma.copy(n.position),Ma.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Ma),n.updateMatrixWorld(),i.makeTranslation(-ps.x,-ps.y,-ps.z),pc.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(pc)}}class Ms extends Br{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new bg}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}}class Sg extends zo{constructor(){super(new Dr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Cs extends Br{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(pt.DEFAULT_UP),this.updateMatrix(),this.target=new pt,this.shadow=new Sg}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class bs{static decodeText(e){if(console.warn("THREE.LoaderUtils: decodeText() has been deprecated with r165 and will be removed with r175. Use TextDecoder instead."),typeof TextDecoder<"u")return new TextDecoder().decode(e);let t="";for(let n=0,i=e.length;n<i;n++)t+=String.fromCharCode(e[n]);try{return decodeURIComponent(escape(t))}catch{return t}}static extractUrlBase(e){const t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}}class Tg extends ts{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(e){return this.options=e,this}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const s=this,a=Kn.get(e);if(a!==void 0){if(s.manager.itemStart(e),a.then){a.then(c=>{t&&t(c),s.manager.itemEnd(e)}).catch(c=>{i&&i(c)});return}return setTimeout(function(){t&&t(a),s.manager.itemEnd(e)},0),a}const o={};o.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",o.headers=this.requestHeader;const l=fetch(e,o).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign(s.options,{colorSpaceConversion:"none"}))}).then(function(c){return Kn.add(e,c),t&&t(c),s.manager.itemEnd(e),c}).catch(function(c){i&&i(c),Kn.remove(e),s.manager.itemError(e),s.manager.itemEnd(e)});Kn.add(e,l),s.manager.itemStart(e)}}class wg{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=mc(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const t=mc();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}}function mc(){return performance.now()}const Ho="\\[\\]\\.:\\/",Eg=new RegExp("["+Ho+"]","g"),Go="[^"+Ho+"]",Ag="[^"+Ho.replace("\\.","")+"]",Rg=/((?:WC+[\/:])*)/.source.replace("WC",Go),Cg=/(WCOD+)?/.source.replace("WCOD",Ag),Pg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Go),Lg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Go),Ig=new RegExp("^"+Rg+Cg+Pg+Lg+"$"),Dg=["material","materials","bones","map"];class Ug{constructor(e,t,n){const i=n||st.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();const n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){const n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=n.length;i!==s;++i)n[i].setValue(e,t)}bind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}}class st{constructor(e,t,n){this.path=t,this.parsedPath=n||st.parseTrackName(t),this.node=st.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new st.Composite(e,t,n):new st(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Eg,"")}static parseTrackName(e){const t=Ig.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);const n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){const s=n.nodeName.substring(i+1);Dg.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){const n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){const n=function(s){for(let a=0;a<s.length;a++){const o=s[a];if(o.name===t||o.uuid===t)return o;const l=n(o.children);if(l)return l}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){const n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){const n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){const n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){const n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node;const t=this.parsedPath,n=t.objectName,i=t.propertyName;let s=t.propertyIndex;if(e||(e=st.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}const a=e[i];if(a===void 0){const c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=s}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}st.Composite=Ug;st.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};st.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};st.prototype.GetterByBindingType=[st.prototype._getValue_direct,st.prototype._getValue_array,st.prototype._getValue_arrayElement,st.prototype._getValue_toArray];st.prototype.SetterByBindingTypeAndVersioning=[[st.prototype._setValue_direct,st.prototype._setValue_direct_setNeedsUpdate,st.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[st.prototype._setValue_array,st.prototype._setValue_array_setNeedsUpdate,st.prototype._setValue_array_setMatrixWorldNeedsUpdate],[st.prototype._setValue_arrayElement,st.prototype._setValue_arrayElement_setNeedsUpdate,st.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[st.prototype._setValue_fromArray,st.prototype._setValue_fromArray_setNeedsUpdate,st.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];const gc=new Be;class wh{constructor(e,t,n=0,i=1/0){this.ray=new Ps(e,t),this.near=n,this.far=i,this.camera=null,this.layers=new Lo,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return gc.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(gc),this}intersectObject(e,t=!0,n=[]){return go(e,this,n,t),n.sort(vc),n}intersectObjects(e,t=!0,n=[]){for(let i=0,s=e.length;i<s;i++)go(e[i],this,n,t);return n.sort(vc),n}}function vc(r,e){return r.distance-e.distance}function go(r,e,t,n){let i=!0;if(r.layers.test(e.layers)&&r.raycast(e,t)===!1&&(i=!1),i===!0&&n===!0){const s=r.children;for(let a=0,o=s.length;a<o;a++)go(s[a],e,t,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Mo}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Mo);class Eh extends No{constructor(){super();const e=new ae;e.deleteAttribute("uv");const t=new Re({side:xt}),n=new Re,i=new Ms(16777215,900,28,2);i.position.set(.418,16.199,.3),this.add(i);const s=new L(e,t);s.position.set(-.757,13.219,.717),s.scale.set(31.713,28.305,28.591),this.add(s);const a=new L(e,n);a.position.set(-10.906,2.009,1.846),a.rotation.set(0,-.195,0),a.scale.set(2.328,7.905,4.651),this.add(a);const o=new L(e,n);o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),this.add(o);const l=new L(e,n);l.position.set(6.167,.857,7.803),l.rotation.set(0,.561,0),l.scale.set(3.927,6.285,3.687),this.add(l);const c=new L(e,n);c.position.set(-2.017,.018,6.124),c.rotation.set(0,.333,0),c.scale.set(2.002,4.566,2.064),this.add(c);const h=new L(e,n);h.position.set(2.291,-.756,-2.621),h.rotation.set(0,-.286,0),h.scale.set(1.546,1.552,1.496),this.add(h);const u=new L(e,n);u.position.set(-2.193,-.369,-5.547),u.rotation.set(0,.516,0),u.scale.set(3.875,3.487,2.986),this.add(u);const f=new L(e,Li(50));f.position.set(-16.116,14.37,8.208),f.scale.set(.1,2.428,2.739),this.add(f);const d=new L(e,Li(50));d.position.set(-16.109,18.021,-8.207),d.scale.set(.1,2.425,2.751),this.add(d);const g=new L(e,Li(17));g.position.set(14.904,12.198,-1.832),g.scale.set(.15,4.265,6.331),this.add(g);const v=new L(e,Li(43));v.position.set(-.462,8.89,14.52),v.scale.set(4.38,5.441,.088),this.add(v);const p=new L(e,Li(20));p.position.set(3.235,11.486,-12.541),p.scale.set(2.5,2,.1),this.add(p);const m=new L(e,Li(100));m.position.set(0,20,0),m.scale.set(1,.1,1),this.add(m)}dispose(){const e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(const t of e)t.dispose()}}function Li(r){const e=new Ae;return e.color.setScalar(r),e}const Ah={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};class ns{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const Ng=new Dr(-1,1,1,-1,0,1);class Bg extends Et{constructor(){super(),this.setAttribute("position",new ht([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new ht([0,2,0,0,2,0],2))}}const Fg=new Bg;class Vo{constructor(e){this._mesh=new L(Fg,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,Ng)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}class Og extends ns{constructor(e,t){super(),this.textureID=t!==void 0?t:"tDiffuse",e instanceof zt?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=As.clone(e.uniforms),this.material=new zt({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this.fsQuad=new Vo(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this.fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}class _c extends ns{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){const i=e.getContext(),s=e.state;s.buffers.color.setMask(!1),s.buffers.depth.setMask(!1),s.buffers.color.setLocked(!0),s.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),s.buffers.stencil.setTest(!0),s.buffers.stencil.setOp(i.REPLACE,i.REPLACE,i.REPLACE),s.buffers.stencil.setFunc(i.ALWAYS,a,4294967295),s.buffers.stencil.setClear(o),s.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),s.buffers.color.setLocked(!1),s.buffers.depth.setLocked(!1),s.buffers.color.setMask(!0),s.buffers.depth.setMask(!0),s.buffers.stencil.setLocked(!1),s.buffers.stencil.setFunc(i.EQUAL,1,4294967295),s.buffers.stencil.setOp(i.KEEP,i.KEEP,i.KEEP),s.buffers.stencil.setLocked(!0)}}class kg extends ns{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}class zg{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){const n=e.getSize(new Me);this._width=n.width,this._height=n.height,t=new fn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Nn}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Og(Ah),this.copyPass.material.blending=Un,this.clock=new wg}swapBuffers(){const e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){const t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());const t=this.renderer.getRenderTarget();let n=!1;for(let i=0,s=this.passes.length;i<s;i++){const a=this.passes[i];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(i),a.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),a.needsSwap){if(n){const o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}_c!==void 0&&(a instanceof _c?n=!0:a instanceof kg&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){const t=this.renderer.getSize(new Me);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;const n=this._width*this._pixelRatio,i=this._height*this._pixelRatio;this.renderTarget1.setSize(n,i),this.renderTarget2.setSize(n,i);for(let s=0;s<this.passes.length;s++)this.passes[s].setSize(n,i)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class Hg extends ns{constructor(e,t,n=null,i=null,s=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=i,this.clearAlpha=s,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new ye}render(e,t,n){const i=e.autoClear;e.autoClear=!1;let s,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(s=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(s),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=i}}const Gg={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new ye(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};class ji extends ns{constructor(e,t,n,i){super(),this.strength=t!==void 0?t:1,this.radius=n,this.threshold=i,this.resolution=e!==void 0?new Me(e.x,e.y):new Me(256,256),this.clearColor=new ye(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let s=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new fn(s,a,{type:Nn}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){const f=new fn(s,a,{type:Nn});f.texture.name="UnrealBloomPass.h"+u,f.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(f);const d=new fn(s,a,{type:Nn});d.texture.name="UnrealBloomPass.v"+u,d.texture.generateMipmaps=!1,this.renderTargetsVertical.push(d),s=Math.round(s/2),a=Math.round(a/2)}const o=Gg;this.highPassUniforms=As.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=i,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new zt({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];const l=[3,5,7,9,11];s=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(l[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new Me(1/s,1/a),s=Math.round(s/2),a=Math.round(a/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;const c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new C(1,1,1),new C(1,1,1),new C(1,1,1),new C(1,1,1),new C(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;const h=Ah;this.copyUniforms=As.clone(h.uniforms),this.blendMaterial=new zt({uniforms:this.copyUniforms,vertexShader:h.vertexShader,fragmentShader:h.fragmentShader,blending:un,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new ye,this.oldClearAlpha=1,this.basic=new Ae,this.fsQuad=new Vo(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),i=Math.round(t/2);this.renderTargetBright.setSize(n,i);for(let s=0;s<this.nMips;s++)this.renderTargetsHorizontal[s].setSize(n,i),this.renderTargetsVertical[s].setSize(n,i),this.separableBlurMaterials[s].uniforms.invSize.value=new Me(1/n,1/i),n=Math.round(n/2),i=Math.round(i/2)}render(e,t,n,i,s){e.getClearColor(this._oldClearColor),this.oldClearAlpha=e.getClearAlpha();const a=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),s&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=n.texture,e.setRenderTarget(null),e.clear(),this.fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this.fsQuad.render(e);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this.fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=ji.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this.fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=ji.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this.fsQuad.render(e),o=this.renderTargetsVertical[l];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this.fsQuad.render(e),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,s&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(n),this.fsQuad.render(e)),e.setClearColor(this._oldClearColor,this.oldClearAlpha),e.autoClear=a}getSeperableBlurMaterial(e){const t=[];for(let n=0;n<e;n++)t.push(.39894*Math.exp(-.5*n*n/(e*e))/e);return new zt({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new Me(.5,.5)},direction:{value:new Me(.5,.5)},gaussianCoefficients:{value:t}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`#include <common>
				varying vec2 vUv;
				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float gaussianCoefficients[KERNEL_RADIUS];

				void main() {
					float weightSum = gaussianCoefficients[0];
					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * weightSum;
					for( int i = 1; i < KERNEL_RADIUS; i ++ ) {
						float x = float(i);
						float w = gaussianCoefficients[i];
						vec2 uvOffset = direction * invSize * x;
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += (sample1 + sample2) * w;
						weightSum += 2.0 * w;
					}
					gl_FragColor = vec4(diffuseSum/weightSum, 1.0);
				}`})}getCompositeMaterial(e){return new zt({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`varying vec2 vUv;
				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor(const in float factor) {
					float mirrorFactor = 1.2 - factor;
					return mix(factor, mirrorFactor, bloomRadius);
				}

				void main() {
					gl_FragColor = bloomStrength * ( lerpBloomFactor(bloomFactors[0]) * vec4(bloomTintColors[0], 1.0) * texture2D(blurTexture1, vUv) +
						lerpBloomFactor(bloomFactors[1]) * vec4(bloomTintColors[1], 1.0) * texture2D(blurTexture2, vUv) +
						lerpBloomFactor(bloomFactors[2]) * vec4(bloomTintColors[2], 1.0) * texture2D(blurTexture3, vUv) +
						lerpBloomFactor(bloomFactors[3]) * vec4(bloomTintColors[3], 1.0) * texture2D(blurTexture4, vUv) +
						lerpBloomFactor(bloomFactors[4]) * vec4(bloomTintColors[4], 1.0) * texture2D(blurTexture5, vUv) );
				}`})}}ji.BlurDirectionX=new Me(1,0);ji.BlurDirectionY=new Me(0,1);const Vg={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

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

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};class Wg extends ns{constructor(){super();const e=Vg;this.uniforms=As.clone(e.uniforms),this.material=new rg({name:e.name,uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader}),this.fsQuad=new Vo(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},$e.getTransfer(this._outputColorSpace)===ct&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Uc?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Nc?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Bc?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Pr?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Fc?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Oc&&(this.material.defines.NEUTRAL_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}const Xg=["spaceStation","allianceTower","roseManor","ancientTomb"],cn={spaceStation:{id:"spaceStation",name:"空间站",englishName:"SPACE STATION",yearTag:"2014 经典",radarTitle:"SPACE STATION // 空间站",description:"单人 5 口（3 地 + 2 空）：左右正门绕双独立中台 90° 内折 + 中路透明玻璃直道汇入双立柱主防区 + 两侧二楼防空平台。",features:["双翼绕中台","玻璃中路","二楼防空台","双高空飞碟"],accentColor:"#38bdf8",hasSidePortals:!0,startGoldBonus:0,hpMul:1,speedMul:1,goldMul:1,techMul:1,clearColor:330520,fogColor:792880,fogDensity:.0042,hemiSky:15792639,hemiGround:3886443,hemiIntensity:1.35,dirColor:16777215,dirIntensity:1.45,fillColor:9684477,fillIntensity:.55},allianceTower:{id:"allianceTower",name:"联盟大厦",englishName:"ALLIANCE TOWER",yearTag:"2013 首图",radarTitle:"ALLIANCE TOWER // 联盟大厦",description:"单人 4 口（3 地 + 1 空）：正门大拱门 + 东西外廊 90° 折弯三路一口袋合流 + 中央监控大台俯瞰左右夹道电墙。",features:["大拱门三路","中央监控台","夹道电墙","开局 +200G"],accentColor:"#22d3ee",hasSidePortals:!1,startGoldBonus:200,hpMul:.95,speedMul:1,goldMul:1,techMul:1,clearColor:462879,fogColor:858931,fogDensity:.0052,hemiSky:12573694,hemiGround:1976635,hemiIntensity:1.15,dirColor:14742270,dirIntensity:1.35,fillColor:3718648,fillIntensity:.55},roseManor:{id:"roseManor",name:"蔷薇庄园",englishName:"ROSE MANOR",yearTag:"2014 人气",radarTitle:"ROSE MANOR // 蔷薇庄园",description:"单人 5 口（4 地 + 1 空）：一楼喷泉对称双正门绕花墙 → 东西双翼宽石阶上二楼 → W9 二楼上层门阶口合流二楼核心。",features:["喷泉双正门","双翼石阶","二楼正殿核心","科技点 ×1.2"],accentColor:"#fb7185",hasSidePortals:!0,startGoldBonus:100,hpMul:1.08,speedMul:1.02,goldMul:1.08,techMul:1.2,clearColor:592924,fogColor:1315624,fogDensity:.0058,hemiSky:13095678,hemiGround:3875626,hemiIntensity:1.08,dirColor:16639626,dirIntensity:1.18,fillColor:16007006,fillIntensity:.38},ancientTomb:{id:"ancientTomb",name:"古墓魔影",englishName:"ANCIENT TOMB",yearTag:"2014 地宫",radarTitle:"ANCIENT TOMB // 古墓魔影",description:"单人 6 口（4 地 + 2 空）：核心回归底层一楼！双 L 墓道绕中央石砌大高台，W9 二楼侧门下楼梯四路总合流。",features:["底层一楼核心","中央大高台","二楼下楼梯","金币 +15% · 科技 ×1.3"],accentColor:"#34d399",hasSidePortals:!0,startGoldBonus:150,hpMul:1.12,speedMul:1.06,goldMul:1.15,techMul:1.3,clearColor:397069,fogColor:662551,fogDensity:.0068,hemiSky:11006928,hemiGround:2696484,hemiIntensity:1,dirColor:16708551,dirIntensity:1.2,fillColor:1096065,fillIntensity:.45}},Rh=[{id:"startGold",name:"启动资金",desc:"开局额外携带的金币数量",maxLevel:5,costs:[3,5,8,12,16],valueText:r=>`+${r*300}G`},{id:"slotCap",name:"陷阱扩容",desc:"提升单局可部署的陷阱格上限（基础 50 格）",maxLevel:5,costs:[4,7,10,14,18],valueText:r=>`${50+r*2} 格`},{id:"refundRate",name:"资金回流",desc:"拆除陷阱返还造价比例（满级 100% 无损回收）",maxLevel:2,costs:[6,12],valueText:r=>`${80+r*10}%`},{id:"weaponDmg",name:"武器精炼",desc:"脉冲猎手步枪与龙息霰弹伤害提升",maxLevel:5,costs:[3,6,9,13,17],valueText:r=>`+${r*12}%`},{id:"ultCharge",name:"狂热蓄能",desc:"击杀怪物时 V 键狂热超载能量充能效率",maxLevel:4,costs:[4,7,11,15],valueText:r=>`+${r*15}%`}],Ch="nz_retro_td_save_v1";function ba(){return{techPoints:6,techLevels:{startGold:0,slotCap:0,refundRate:0,weaponDmg:0,ultCharge:0},bestWave:0,wins:{normal:0,hero:0,inferno:0}}}function qg(){try{const r=localStorage.getItem(Ch);if(!r)return ba();const e=JSON.parse(r),t=ba();return{techPoints:typeof e.techPoints=="number"?e.techPoints:t.techPoints,techLevels:{startGold:e.techLevels?.startGold??0,slotCap:e.techLevels?.slotCap??0,refundRate:e.techLevels?.refundRate??0,weaponDmg:e.techLevels?.weaponDmg??0,ultCharge:e.techLevels?.ultCharge??0},bestWave:typeof e.bestWave=="number"?e.bestWave:0,wins:{normal:e.wins?.normal??0,hero:e.wins?.hero??0,inferno:e.wins?.inferno??0}}}catch{return ba()}}function yc(r){try{localStorage.setItem(Ch,JSON.stringify(r))}catch{}}function $g(r){return{startGold:2200+r.techLevels.startGold*300,slotCap:50+r.techLevels.slotCap*2,refundRate:.8+r.techLevels.refundRate*.1,weaponDmgMul:1+r.techLevels.weaponDmg*.12,ultChargeMul:1+r.techLevels.ultCharge*.15}}const xc=["aegis88","titan98","crynet","flamer","sentry","skysam","wallLaser","windTox","plasmaCeil","qRepair"],Yg=["aegis88","titan98","crynet","skysam","wallLaser","qRepair"],Mt={aegis88:{id:"aegis88",name:"自修复磁暴塔",shortName:"88自修",code:"88-AEGIS",surface:"ground",slotsCost:2,cost:1200,upgradeCosts:[900,1400,2200],maxHp:1200,range:4.8,fireRate:1,damage:34,blocksGround:!0,canTargetAir:!1,canTargetGround:!0,color:"#38bdf8",accentColor:"#bae6fd",iconText:"88",description:"老版经典堵门神塔：厚血抗伤 + 持续自修复 + 近身磁暴电弧",branches:[{key:"A",name:"磁暴阵列",shortTag:"阵列",color:"#38bdf8",desc:"经典原版分支！相邻 88 自动能量连线，电击伤害 +45%、自修效率 +40%"},{key:"B",name:"泰坦壁垒",shortTag:"壁垒",color:"#facc15",desc:"护盾与血量大幅提升，减伤 35% 并反弹近战拆塔伤害"}]},titan98:{id:"titan98",name:"破坏者（大炮/98）",shortName:"98大炮",code:"98-CANNON",surface:"ground",slotsCost:2,cost:1500,upgradeCosts:[1100,1700,2600],maxHp:400,range:21,fireRate:.72,damage:102,blocksGround:!1,canTargetAir:!1,canTargetGround:!0,color:"#f97316",accentColor:"#fed7aa",iconText:"98",description:"老版地面主力大炮：超远群伤炮击（近身 4.8m 内存在盲区）",branches:[{key:"A",name:"歼灭者",shortTag:"歼灭",color:"#fb923c",desc:"经典原版分支！每次齐射 3 枚高爆炮弹，大范围轰炸怪海"},{key:"B",name:"天启激光",shortTag:"天启",color:"#c084fc",desc:"彻底消除近身盲区！切换持续紫光锁定，越打越痛"}]},crynet:{id:"crynet",name:"减速陷阱",shortName:"减速",code:"SLOW-PAD",surface:"ground",slotsCost:1,cost:400,upgradeCosts:[500,850,1400],maxHp:260,range:2.35,fireRate:2.5,damage:6,blocksGround:!1,canTargetAir:!1,canTargetGround:!0,color:"#22d3ee",accentColor:"#a5f3fc",iconText:"减",description:"降低移速 45% + 赏金印记（死亡额外 +25% 金币，经典卡钱神器）",branches:[{key:"A",name:"弱化陷阱",shortTag:"弱化",color:"#a855f7",desc:"经典原版分支！弱化敌人承伤 +30%，赏金加成提升至 +45%"},{key:"B",name:"冰霜速冻",shortTag:"冰冻",color:"#67e8f9",desc:"周期释放寒冰脉冲，短暂冻结经过的地面怪物"}]},flamer:{id:"flamer",name:"火焰发射器",shortName:"喷火器",code:"FLAMER",surface:"ground",slotsCost:1,cost:600,upgradeCosts:[550,900,1450],maxHp:320,range:7.5,fireRate:2.4,damage:28,blocksGround:!1,canTargetAir:!1,canTargetGround:!0,color:"#ef4444",accentColor:"#fdba74",iconText:"火",description:"老版清怪神器：前方扇形持续喷射烈焰 AOE 并附带灼烧伤害",branches:[{key:"A",name:"烈焰喷射",shortTag:"烈焰",color:"#f97316",desc:"射程扩展至 10m，火焰扇面更宽，清小怪与疾行犬极快"},{key:"B",name:"地狱熔岩",shortTag:"熔岩",color:"#dc2626",desc:"高额持续灼烧 DPS 翻倍，持续融化重装盾兵与大铁锤"}]},sentry:{id:"sentry",name:"机枪哨兵",shortName:"机关枪",code:"SENTRY-MG",surface:"ground",slotsCost:1,cost:350,upgradeCosts:[420,720,1150],maxHp:280,range:15.5,fireRate:4.2,damage:14,blocksGround:!1,canTargetAir:!0,canTargetGround:!0,color:"#94a3b8",accentColor:"#fde047",iconText:"枪",description:"老版最便宜高射速过渡塔，地面与低空目标通吃",branches:[{key:"A",name:"加特林哨兵",shortTag:"加特林",color:"#facc15",desc:"六管旋转加速扫射，射速翻倍疯狂压制小怪潮"},{key:"B",name:"穿甲狙击塔",shortTag:"狙击",color:"#38bdf8",desc:"超远 26m 射程高单发穿甲弹，专克精英与飞碟"}]},skysam:{id:"skysam",name:"防空导弹",shortName:"防空炮",code:"SKY-SAM",surface:"ground",slotsCost:1,cost:800,upgradeCosts:[700,1150,1800],maxHp:260,range:38,fireRate:.92,damage:92,blocksGround:!1,canTargetAir:!0,canTargetGround:!1,color:"#65a30d",accentColor:"#facc15",iconText:"空",description:"老版对空专武，架在二楼/高台打飞碟与战舰，需旁边放维修站保护",branches:[{key:"A",name:"蜂群追踪弹",shortTag:"蜂群",color:"#fb923c",desc:"每次齐射 4 枚迷你追踪导弹，横扫成群飞碟"},{key:"B",name:"穿甲重防空",shortTag:"穿甲",color:"#facc15",desc:"超重型破甲飞弹，对飞舰造成 2.8 倍爆发伤害"}]},wallLaser:{id:"wallLaser",name:"激光发射器",shortName:"电墙",code:"W-LASER",surface:"wall",slotsCost:1,cost:700,upgradeCosts:[650,1050,1650],maxHp:300,range:10.5,fireRate:1.8,damage:36,blocksGround:!1,canTargetAir:!1,canTargetGround:!0,color:"#f43f5e",accentColor:"#fda4af",iconText:"电",description:"初代墙面主力；走廊两侧正对放置自动触发「交叉共振 +40% 伤害」",branches:[{key:"A",name:"穿透灼烧墙",shortTag:"穿透",color:"#fb7185",desc:"粗壮高能光束贯穿整条走廊，伤害提升 35%"},{key:"B",name:"连锁电弧网",shortTag:"电弧",color:"#c084fc",desc:"命中后向周围地面目标弹射高压电弧"}]},windTox:{id:"windTox",name:"狂风陷阱",shortName:"风墙",code:"WIND-TOX",surface:"wall",slotsCost:1,cost:800,upgradeCosts:[680,1100,1750],maxHp:300,range:9.8,fireRate:.48,damage:18,blocksGround:!1,canTargetAir:!1,canTargetGround:!0,color:"#2dd4bf",accentColor:"#5eead4",iconText:"风",description:"强力吹飞并击退地面怪，将自爆苦工阻截在电墙杀伤区内",branches:[{key:"A",name:"毒煞风盾",shortTag:"毒煞",color:"#4ade80",desc:"吹风附加剧毒雾气，造成持续高额毒素伤害"},{key:"B",name:"飓风压制",shortTag:"飓风",color:"#22d3ee",desc:"击退力度 +65%，连大铁锤重装也会被吹退"}]},plasmaCeil:{id:"plasmaCeil",name:"聚能炮",shortName:"聚能炮",code:"PLASMA-C",surface:"ceiling",slotsCost:2,cost:1400,upgradeCosts:[1050,1650,2500],maxHp:360,range:21,fireRate:.85,damage:112,blocksGround:!1,canTargetAir:!0,canTargetGround:!0,color:"#6366f1",accentColor:"#c7d2fe",iconText:"聚",description:"天花板重型大炮，俯瞰轰击地面重甲并兼顾对空补刀",branches:[{key:"A",name:"多管连发炮",shortTag:"连发",color:"#38bdf8",desc:"射速翻倍并附加小范围电浆溅射，强力压制怪海"},{key:"B",name:"轨道破甲炮",shortTag:"破甲",color:"#e879f9",desc:"极高单发穿甲伤害，对重装/BOSS 造成额外 50% 破甲伤"}]},qRepair:{id:"qRepair",name:"维修站",shortName:"维修站",code:"REPAIR-S",surface:"ground",slotsCost:1,cost:700,upgradeCosts:[600,1e3,1650],maxHp:440,range:10.5,fireRate:1.5,damage:0,blocksGround:!1,canTargetAir:!1,canTargetGround:!1,color:"#4ade80",accentColor:"#86efac",iconText:"修",description:"老版必备后勤维修站！自动治疗周围陷阱，保 88 与防空炮生命线",branches:[{key:"A",name:"聚能维修站",shortTag:"聚能修",color:"#4ade80",desc:"治疗范围扩大至 15.5m，每秒维修量翻倍"},{key:"B",name:"量子防御塔",shortTag:"量子塔",color:"#22d3ee",desc:"经典进阶分支！拦截飞舰/BOSS炮弹 + 周围减伤30%并免疫 EMP"}]}};function Sa(r){switch(r){case 2:return{hpMul:1.38,dmgMul:1.42,rateMul:1.08};case 3:return{hpMul:1.85,dmgMul:1.98,rateMul:1.18};case 4:return{hpMul:2.55,dmgMul:2.8,rateMul:1.32};default:return{hpMul:1,dmgMul:1,rateMul:1}}}const Oi={ground:"地面",wall:"墙面",ceiling:"顶棚"},In={normal:{id:"normal",name:"普通模式",subtitle:"轻松怀旧 · 熟悉防线",hpMul:1,speedMul:1,goldMul:1.15,techMul:1,startGoldBonus:200,color:"#4ade80"},hero:{id:"hero",name:"英雄模式",subtitle:"经典逆战 · 均衡挑战",hpMul:1.48,speedMul:1.06,goldMul:1,techMul:1.6,startGoldBonus:0,color:"#fb923c"},inferno:{id:"inferno",name:"炼狱模式",subtitle:"极限博弈 · 高额科技点",hpMul:2.2,speedMul:1.14,goldMul:.95,techMul:2.5,startGoldBonus:300,color:"#f43f5e"}},vo=15,hr=[{wave:1,prepTime:18,bonusGold:300,banner:"第 1 波：赛博格先遣队 — 铺减速卡钱，步枪补漏！",groups:[{type:"cyborg",count:8,interval:1.15,lane:"left",delay:.2},{type:"cyborg",count:6,interval:1.25,lane:"right",delay:4.5}]},{wave:2,prepTime:15,bonusGold:340,groups:[{type:"cyborg",count:10,interval:.95,lane:"both",delay:.2},{type:"hound",count:6,interval:.85,lane:"left",delay:5.5}]},{wave:3,prepTime:15,bonusGold:380,groups:[{type:"hound",count:10,interval:.72,lane:"both",delay:.2},{type:"cyborg",count:14,interval:.85,lane:"both",delay:3.5}]},{wave:4,prepTime:16,bonusGold:440,banner:"第 4 波：盾剑赛博格与侧门出怪！快部署 88 磁暴塔堵路！",groups:[{type:"cyborg",count:14,interval:.78,lane:"both",delay:.2},{type:"heavy",count:4,interval:2.6,lane:"both",delay:2.8},{type:"hound",count:6,interval:1.1,lane:"sideBoth",delay:4.5}]},{wave:5,prepTime:20,bonusGold:520,banner:"⚠ 空袭警报！空间站飞碟来袭 — 在二楼防空平台架设防空导弹！",dangerBanner:!0,groups:[{type:"cyborg",count:14,interval:.8,lane:"both",delay:.2},{type:"fighter",count:6,interval:1.65,lane:"air",delay:3.5},{type:"heavy",count:4,interval:2.4,lane:"both",delay:6.5}]},{wave:6,prepTime:15,bonusGold:560,groups:[{type:"hound",count:14,interval:.58,lane:"sideBoth",delay:.2},{type:"heavy",count:6,interval:2,lane:"both",delay:3},{type:"fighter",count:8,interval:1.35,lane:"air",delay:5}]},{wave:7,prepTime:18,bonusGold:640,banner:"⚠ 警告：自爆苦工从主门与侧门突袭！用死神猎手点杀或风墙吹退！",dangerBanner:!0,groups:[{type:"cyborg",count:16,interval:.65,lane:"both",delay:.2},{type:"bomber",count:6,interval:2.2,lane:"sideBoth",delay:2.5},{type:"fighter",count:7,interval:1.4,lane:"air",delay:6}]},{wave:8,prepTime:16,bonusGold:700,banner:"第 8 波：大铁锤重装登场 — 注意照看 88 堵路塔血量！",groups:[{type:"heavy",count:8,interval:1.7,lane:"both",delay:.2},{type:"hammer",count:4,interval:3.4,lane:"both",delay:3.5},{type:"bomber",count:6,interval:2,lane:"both",delay:8.5}]},{wave:9,prepTime:18,bonusGold:780,banner:"⚠ 重型攻击飞舰逼近 — 部署量子防御塔拦截反击炮弹！",dangerBanner:!0,groups:[{type:"fighter",count:10,interval:1.1,lane:"air",delay:.2},{type:"gunship",count:3,interval:4.5,lane:"air",delay:3.2},{type:"hound",count:16,interval:.52,lane:"both",delay:1},{type:"heavy",count:8,interval:1.6,lane:"both",delay:5.5}]},{wave:10,prepTime:17,bonusGold:860,banner:"第 10 波：电磁干扰兵混编 — 量子护盾可免疫瘫痪！",groups:[{type:"cyborg",count:22,interval:.5,lane:"both",delay:.2},{type:"emp",count:6,interval:2.5,lane:"both",delay:2},{type:"hammer",count:6,interval:2.6,lane:"both",delay:4.5},{type:"gunship",count:3,interval:4.2,lane:"air",delay:6.5}]},{wave:11,prepTime:16,bonusGold:950,groups:[{type:"hound",count:24,interval:.42,lane:"both",delay:.2},{type:"bomber",count:10,interval:1.5,lane:"both",delay:2},{type:"fighter",count:14,interval:.9,lane:"air",delay:3.5},{type:"hammer",count:6,interval:2.4,lane:"both",delay:6}]},{wave:12,prepTime:16,bonusGold:1050,banner:"第 12 波：双门狂潮 — 经济充足，速升 4 级分支进化！",groups:[{type:"heavy",count:14,interval:1.15,lane:"both",delay:.2},{type:"emp",count:8,interval:2,lane:"both",delay:2.5},{type:"gunship",count:5,interval:3.4,lane:"air",delay:3},{type:"bomber",count:10,interval:1.35,lane:"both",delay:7}]},{wave:13,prepTime:16,bonusGold:1150,groups:[{type:"cyborg",count:28,interval:.4,lane:"both",delay:.2},{type:"hammer",count:10,interval:1.9,lane:"both",delay:2},{type:"fighter",count:16,interval:.78,lane:"air",delay:1.5},{type:"gunship",count:5,interval:3,lane:"air",delay:6},{type:"emp",count:8,interval:1.9,lane:"both",delay:8}]},{wave:14,prepTime:18,bonusGold:1350,banner:"第 14 波：总攻前夜！守住这波即可迎战最终 BOSS！",dangerBanner:!0,groups:[{type:"hound",count:26,interval:.36,lane:"both",delay:.2},{type:"bomber",count:14,interval:1.1,lane:"both",delay:1.5},{type:"hammer",count:12,interval:1.65,lane:"both",delay:3},{type:"emp",count:8,interval:1.8,lane:"both",delay:5},{type:"gunship",count:6,interval:2.6,lane:"air",delay:3.5}]},{wave:15,prepTime:22,bonusGold:1500,banner:"☠ 最终决战：《重装赛博领主》降临！集火胸口蓄力弱点！",dangerBanner:!0,groups:[{type:"boss",count:1,interval:1,lane:"air",delay:1},{type:"cyborg",count:16,interval:1.4,lane:"both",delay:4},{type:"fighter",count:8,interval:2.6,lane:"air",delay:10},{type:"bomber",count:6,interval:3.6,lane:"both",delay:16}]}];class Kg{constructor(){E(this,"ctx",null);E(this,"masterGain",null);E(this,"compressor",null);E(this,"sfxGain",null);E(this,"bgmGain",null);E(this,"noiseBuffer",null);E(this,"muted",!1);E(this,"sfxVolume",.85);E(this,"bgmVolume",.35);E(this,"bgmMode","off");E(this,"bgmTimer",null);E(this,"bgmStep",0);E(this,"lastGoldTime",0);E(this,"lastLaserTime",0);E(this,"lastHitTime",0);E(this,"lastTeslaTime",0);E(this,"lastCannonTime",0);E(this,"lastSentryTime",0);E(this,"lastFlameTime",0);E(this,"globalUnlock",()=>{this.unlock()});window.addEventListener("pointerdown",this.globalUnlock,{passive:!0}),window.addEventListener("keydown",this.globalUnlock,{passive:!0})}unlock(){try{if(!this.ctx){const e=window.AudioContext||window.webkitAudioContext;if(!e)return;this.ctx=new e,this.noiseBuffer=this.createNoiseBuffer(this.ctx),this.compressor=this.ctx.createDynamicsCompressor(),this.compressor.threshold.setValueAtTime(-16,this.ctx.currentTime),this.compressor.knee.setValueAtTime(18,this.ctx.currentTime),this.compressor.ratio.setValueAtTime(5,this.ctx.currentTime),this.compressor.attack.setValueAtTime(.005,this.ctx.currentTime),this.compressor.release.setValueAtTime(.14,this.ctx.currentTime),this.masterGain=this.ctx.createGain(),this.sfxGain=this.ctx.createGain(),this.bgmGain=this.ctx.createGain(),this.sfxGain.connect(this.compressor),this.bgmGain.connect(this.compressor),this.compressor.connect(this.masterGain),this.masterGain.connect(this.ctx.destination),this.applyGains()}this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{}),this.ensureBgmLoop()}catch{}}applyGains(){if(!this.ctx||!this.masterGain||!this.sfxGain||!this.bgmGain)return;const e=this.ctx.currentTime;this.masterGain.gain.setTargetAtTime(this.muted?0:1,e,.02),this.sfxGain.gain.setTargetAtTime(this.sfxVolume,e,.02),this.bgmGain.gain.setTargetAtTime(this.bgmVolume,e,.03)}getSfxVolume(){return this.sfxVolume}getBgmVolume(){return this.bgmVolume}setSfxVolume(e){this.sfxVolume=Math.max(0,Math.min(1,e)),this.unlock(),this.applyGains()}setBgmVolume(e){this.bgmVolume=Math.max(0,Math.min(1,e)),this.unlock(),this.applyGains()}isMuted(){return this.muted}toggleMute(){return this.muted=!this.muted,this.unlock(),this.applyGains(),this.muted}setBgmMode(e){this.bgmMode!==e&&(this.bgmMode=e,this.bgmStep=0,this.ensureBgmLoop())}ensureBgmLoop(){if(this.bgmMode==="off"){this.bgmTimer!==null&&(window.clearInterval(this.bgmTimer),this.bgmTimer=null);return}this.bgmTimer===null&&(this.bgmTimer=window.setInterval(()=>this.tickBgm(),220))}tickBgm(){if(this.muted||this.bgmVolume<=.01||this.bgmMode==="off"||!this.ctx||!this.bgmGain||this.ctx.state!=="running")return;const e=this.ctx,t=this.bgmGain,n=e.currentTime,i=this.bgmStep++,s=[110,0,110,0,87.31,0,98,0,110,0,130.81,0,98,0,82.41,0],a=[110,110,130.81,110,87.31,87.31,98,98,110,110,146.83,130.81,98,98,82.41,98],o=[110,110,116.54,110,87.31,87.31,110,98,110,130.81,146.83,130.81,116.54,110,82.41,73.42],l=[440,0,523.25,0,587.33,0,523.25,440,392,0,440,0,523.25,0,329.63,0],c=i%16,u=(this.bgmMode==="boss"?o:this.bgmMode==="combat"?a:s)[c];if(u>0){const f=e.createOscillator(),d=e.createBiquadFilter(),g=e.createGain();f.type=this.bgmMode==="menu"||this.bgmMode==="prep"?"triangle":"sawtooth",f.frequency.setValueAtTime(u,n),d.type="lowpass",d.frequency.setValueAtTime(this.bgmMode==="boss"?680:this.bgmMode==="combat"?460:280,n);const v=this.bgmMode==="menu"||this.bgmMode==="prep"?.14:.2;g.gain.setValueAtTime(v,n),g.gain.exponentialRampToValueAtTime(.001,n+.2),f.connect(d).connect(g).connect(t),f.start(n),f.stop(n+.21)}if(this.bgmMode==="combat"||this.bgmMode==="boss"){if(c%4===0||this.bgmMode==="boss"&&c%4===2){const d=e.createOscillator(),g=e.createGain();d.type="sine",d.frequency.setValueAtTime(125,n),d.frequency.exponentialRampToValueAtTime(38,n+.11),g.gain.setValueAtTime(.28,n),g.gain.exponentialRampToValueAtTime(.001,n+.13),d.connect(g).connect(t),d.start(n),d.stop(n+.14)}if(this.noiseBuffer&&c%2===1){const d=e.createBufferSource();d.buffer=this.noiseBuffer;const g=e.createBiquadFilter();g.type="highpass",g.frequency.setValueAtTime(6500,n);const v=e.createGain();v.gain.setValueAtTime(.045,n),v.gain.exponentialRampToValueAtTime(.001,n+.035),d.connect(g).connect(v).connect(t),d.start(n),d.stop(n+.04)}const f=l[c];if(f>0&&Math.floor(i/16)%2===1){const d=e.createOscillator(),g=e.createGain();d.type="triangle",d.frequency.setValueAtTime(this.bgmMode==="boss"?f*1.122:f,n),g.gain.setValueAtTime(.075,n),g.gain.exponentialRampToValueAtTime(.001,n+.19),d.connect(g).connect(t),d.start(n),d.stop(n+.2)}}}createNoiseBuffer(e){const t=e.sampleRate*.65,n=e.createBuffer(1,t,e.sampleRate),i=n.getChannelData(0);for(let s=0;s<t;s++)i[s]=Math.random()*2-1;return n}ready(){return this.muted||this.sfxVolume<=.005||(this.ctx||this.unlock(),!this.ctx||!this.sfxGain)?null:(this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{}),{ctx:this.ctx,out:this.sfxGain})}playTestSound(){this.muted=!1,this.unlock(),this.applyGains();const e=this.ready();if(!e)return;const{ctx:t,out:n}=e,i=t.currentTime+.01;[523.25,659.25,783.99,1046.5].forEach((a,o)=>{const l=t.createOscillator(),c=t.createGain();l.type="triangle",l.frequency.setValueAtTime(a,i+o*.065),c.gain.setValueAtTime(.26,i+o*.065),c.gain.exponentialRampToValueAtTime(.001,i+o*.065+.16),l.connect(c).connect(n),l.start(i+o*.065),l.stop(i+o*.065+.18)})}playRifleShot(){const e=this.ready();if(!e)return;const{ctx:t,out:n}=e,i=t.currentTime,s=t.createOscillator(),a=t.createGain();if(s.type="sawtooth",s.frequency.setValueAtTime(1240,i),s.frequency.exponentialRampToValueAtTime(195,i+.08),a.gain.setValueAtTime(.26,i),a.gain.exponentialRampToValueAtTime(.001,i+.09),s.connect(a).connect(n),s.start(i),s.stop(i+.095),this.noiseBuffer){const o=t.createBufferSource();o.buffer=this.noiseBuffer;const l=t.createBiquadFilter();l.type="bandpass",l.frequency.setValueAtTime(2400,i);const c=t.createGain();c.gain.setValueAtTime(.34,i),c.gain.exponentialRampToValueAtTime(.001,i+.055),o.connect(l).connect(c).connect(n),o.start(i),o.stop(i+.06)}}playShotgunShot(){const e=this.ready();if(!e||!this.noiseBuffer)return;const{ctx:t,out:n}=e,i=t.currentTime,s=t.createBufferSource();s.buffer=this.noiseBuffer;const a=t.createBiquadFilter();a.type="lowpass",a.frequency.setValueAtTime(2200,i),a.frequency.exponentialRampToValueAtTime(130,i+.36);const o=t.createGain();o.gain.setValueAtTime(.58,i),o.gain.exponentialRampToValueAtTime(.001,i+.38),s.connect(a).connect(o).connect(n),s.start(i),s.stop(i+.4);const l=t.createOscillator(),c=t.createGain();l.type="triangle",l.frequency.setValueAtTime(170,i),l.frequency.exponentialRampToValueAtTime(32,i+.24),c.gain.setValueAtTime(.52,i),c.gain.exponentialRampToValueAtTime(.001,i+.26),l.connect(c).connect(n),l.start(i),l.stop(i+.27)}playTesla(){const e=this.ready();if(!e)return;const{ctx:t,out:n}=e,i=t.currentTime;if(i-this.lastTeslaTime<.14)return;this.lastTeslaTime=i;const s=t.createOscillator(),a=t.createGain();s.type="sawtooth",s.frequency.setValueAtTime(340,i),s.frequency.linearRampToValueAtTime(1180,i+.035),s.frequency.exponentialRampToValueAtTime(180,i+.12),a.gain.setValueAtTime(.2,i),a.gain.exponentialRampToValueAtTime(.001,i+.13),s.connect(a).connect(n),s.start(i),s.stop(i+.14)}playCannon(){const e=this.ready();if(!e)return;const{ctx:t,out:n}=e,i=t.currentTime;if(i-this.lastCannonTime<.12)return;this.lastCannonTime=i;const s=t.createOscillator(),a=t.createGain();s.type="sine",s.frequency.setValueAtTime(200,i),s.frequency.exponentialRampToValueAtTime(44,i+.2),a.gain.setValueAtTime(.35,i),a.gain.exponentialRampToValueAtTime(.001,i+.22),s.connect(a).connect(n),s.start(i),s.stop(i+.23)}playSentryShot(){const e=this.ready();if(!e)return;const{ctx:t,out:n}=e,i=t.currentTime;if(i-this.lastSentryTime<.08)return;this.lastSentryTime=i;const s=t.createOscillator(),a=t.createGain();s.type="square",s.frequency.setValueAtTime(760,i),s.frequency.exponentialRampToValueAtTime(220,i+.04),a.gain.setValueAtTime(.11,i),a.gain.exponentialRampToValueAtTime(.001,i+.045),s.connect(a).connect(n),s.start(i),s.stop(i+.05)}playFlame(){const e=this.ready();if(!e||!this.noiseBuffer)return;const{ctx:t,out:n}=e,i=t.currentTime;if(i-this.lastFlameTime<.16)return;this.lastFlameTime=i;const s=t.createBufferSource();s.buffer=this.noiseBuffer;const a=t.createBiquadFilter();a.type="lowpass",a.frequency.setValueAtTime(720,i);const o=t.createGain();o.gain.setValueAtTime(.14,i),o.gain.exponentialRampToValueAtTime(.001,i+.17),s.connect(a).connect(o).connect(n),s.start(i),s.stop(i+.18)}playWaveClear(){const e=this.ready();if(!e)return;const{ctx:t,out:n}=e,i=t.currentTime;[440,554.37,659.25,880].forEach((a,o)=>{const l=t.createOscillator(),c=t.createGain();l.type="triangle",l.frequency.setValueAtTime(a,i+o*.09),c.gain.setValueAtTime(.28,i+o*.09),c.gain.exponentialRampToValueAtTime(.001,i+o*.09+.3),l.connect(c).connect(n),l.start(i+o*.09),l.stop(i+o*.09+.32)})}playRepairHum(){const e=this.ready();if(!e)return;const{ctx:t,out:n}=e,i=t.currentTime,s=t.createOscillator(),a=t.createGain();s.type="sine",s.frequency.setValueAtTime(420,i),s.frequency.linearRampToValueAtTime(620,i+.1),a.gain.setValueAtTime(.18,i),a.gain.exponentialRampToValueAtTime(.001,i+.11),s.connect(a).connect(n),s.start(i),s.stop(i+.12)}playBuild(){const e=this.ready();if(!e)return;const{ctx:t,out:n}=e,i=t.currentTime;[240,440].forEach((a,o)=>{const l=t.createOscillator(),c=t.createGain();l.type="square",l.frequency.setValueAtTime(a,i+o*.055),c.gain.setValueAtTime(.24,i+o*.055),c.gain.exponentialRampToValueAtTime(.001,i+o*.055+.095),l.connect(c).connect(n),l.start(i+o*.055),l.stop(i+o*.055+.11)})}playSell(){const e=this.ready();if(!e)return;const{ctx:t,out:n}=e,i=t.currentTime,s=t.createOscillator(),a=t.createGain();s.type="square",s.frequency.setValueAtTime(380,i),s.frequency.exponentialRampToValueAtTime(140,i+.14),a.gain.setValueAtTime(.22,i),a.gain.exponentialRampToValueAtTime(.001,i+.15),s.connect(a).connect(n),s.start(i),s.stop(i+.16)}playUpgrade(){const e=this.ready();if(!e)return;const{ctx:t,out:n}=e,i=t.currentTime;[523.25,659.25,783.99,1046.5].forEach((a,o)=>{const l=t.createOscillator(),c=t.createGain();l.type="triangle",l.frequency.setValueAtTime(a,i+o*.05),c.gain.setValueAtTime(.28,i+o*.05),c.gain.exponentialRampToValueAtTime(.001,i+o*.05+.18),l.connect(c).connect(n),l.start(i+o*.05),l.stop(i+o*.05+.2)})}playGold(){const e=this.ready();if(!e)return;const{ctx:t,out:n}=e,i=t.currentTime;if(i-this.lastGoldTime<.07)return;this.lastGoldTime=i;const s=t.createOscillator(),a=t.createGain();s.type="sine",s.frequency.setValueAtTime(1180,i),s.frequency.setValueAtTime(1580,i+.04),a.gain.setValueAtTime(.18,i),a.gain.exponentialRampToValueAtTime(.001,i+.12),s.connect(a).connect(n),s.start(i),s.stop(i+.13)}playHit(e){const t=this.ready();if(!t)return;const{ctx:n,out:i}=t,s=n.currentTime;if(s-this.lastHitTime<.04)return;if(this.lastHitTime=s,e){const l=n.createOscillator(),c=n.createGain();l.type="sine",l.frequency.setValueAtTime(1920,s),l.frequency.exponentialRampToValueAtTime(1400,s+.13),c.gain.setValueAtTime(.32,s),c.gain.exponentialRampToValueAtTime(.001,s+.14),l.connect(c).connect(i),l.start(s),l.stop(s+.15);return}const a=n.createOscillator(),o=n.createGain();a.type="triangle",a.frequency.setValueAtTime(540,s),a.frequency.exponentialRampToValueAtTime(260,s+.055),o.gain.setValueAtTime(.16,s),o.gain.exponentialRampToValueAtTime(.001,s+.065),a.connect(o).connect(i),a.start(s),a.stop(s+.075)}playLaser(){const e=this.ready();if(!e)return;const{ctx:t,out:n}=e,i=t.currentTime;if(i-this.lastLaserTime<.09)return;this.lastLaserTime=i;const s=t.createOscillator(),a=t.createGain();s.type="sawtooth",s.frequency.setValueAtTime(880,i),s.frequency.exponentialRampToValueAtTime(220,i+.085),a.gain.setValueAtTime(.16,i),a.gain.exponentialRampToValueAtTime(.001,i+.09),s.connect(a).connect(n),s.start(i),s.stop(i+.095)}playMissile(){const e=this.ready();if(!e||!this.noiseBuffer)return;const{ctx:t,out:n}=e,i=t.currentTime,s=t.createBufferSource();s.buffer=this.noiseBuffer;const a=t.createBiquadFilter();a.type="bandpass",a.frequency.setValueAtTime(580,i),a.frequency.exponentialRampToValueAtTime(1950,i+.18);const o=t.createGain();o.gain.setValueAtTime(.26,i),o.gain.exponentialRampToValueAtTime(.001,i+.2),s.connect(a).connect(o).connect(n),s.start(i),s.stop(i+.22)}playWind(){const e=this.ready();if(!e||!this.noiseBuffer)return;const{ctx:t,out:n}=e,i=t.currentTime,s=t.createBufferSource();s.buffer=this.noiseBuffer;const a=t.createBiquadFilter();a.type="bandpass",a.frequency.setValueAtTime(300,i),a.frequency.linearRampToValueAtTime(920,i+.18),a.frequency.linearRampToValueAtTime(220,i+.36);const o=t.createGain();o.gain.setValueAtTime(.26,i),o.gain.exponentialRampToValueAtTime(.001,i+.38),s.connect(a).connect(o).connect(n),s.start(i),s.stop(i+.4)}playExplosion(e=!1){const t=this.ready();if(!t||!this.noiseBuffer)return;const{ctx:n,out:i}=t,s=n.currentTime,a=e?.48:.26,o=n.createBufferSource();o.buffer=this.noiseBuffer;const l=n.createBiquadFilter();l.type="lowpass",l.frequency.setValueAtTime(e?760:1050,s),l.frequency.exponentialRampToValueAtTime(70,s+a);const c=n.createGain();c.gain.setValueAtTime(e?.52:.32,s),c.gain.exponentialRampToValueAtTime(.001,s+a),o.connect(l).connect(c).connect(i),o.start(s),o.stop(s+a+.02)}playAlert(){const e=this.ready();if(!e)return;const{ctx:t,out:n}=e,i=t.currentTime;for(let s=0;s<2;s++){const a=t.createOscillator(),o=t.createGain();a.type="sawtooth";const l=t.createBiquadFilter();l.type="lowpass",l.frequency.setValueAtTime(1150,i+s*.42),a.frequency.setValueAtTime(300,i+s*.42),a.frequency.linearRampToValueAtTime(540,i+s*.42+.2),a.frequency.linearRampToValueAtTime(330,i+s*.42+.36),o.gain.setValueAtTime(.32,i+s*.42),o.gain.exponentialRampToValueAtTime(.001,i+s*.42+.38),a.connect(l).connect(o).connect(n),a.start(i+s*.42),a.stop(i+s*.42+.4)}}playCoreHit(){const e=this.ready();if(!e)return;const{ctx:t,out:n}=e,i=t.currentTime,s=t.createOscillator(),a=t.createGain();s.type="square",s.frequency.setValueAtTime(150,i),s.frequency.exponentialRampToValueAtTime(50,i+.3),a.gain.setValueAtTime(.38,i),a.gain.exponentialRampToValueAtTime(.001,i+.32),s.connect(a).connect(n),s.start(i),s.stop(i+.34)}playUlt(){const e=this.ready();if(!e)return;const{ctx:t,out:n}=e,i=t.currentTime,s=t.createOscillator(),a=t.createGain();s.type="sawtooth",s.frequency.setValueAtTime(180,i),s.frequency.exponentialRampToValueAtTime(920,i+.45),a.gain.setValueAtTime(.34,i),a.gain.exponentialRampToValueAtTime(.001,i+.56),s.connect(a).connect(n),s.start(i),s.stop(i+.58)}dispose(){window.removeEventListener("pointerdown",this.globalUnlock),window.removeEventListener("keydown",this.globalUnlock),this.bgmTimer!==null&&(window.clearInterval(this.bgmTimer),this.bgmTimer=null),this.ctx?.close().catch(()=>{})}}class jg{constructor(){E(this,"phase","menu");E(this,"mapId","spaceStation");E(this,"highQuality",!0);E(this,"difficulty","normal");E(this,"loadout",[...Yg]);E(this,"viewMode","fps");E(this,"gold",2200);E(this,"usedSlots",0);E(this,"maxSlots",50);E(this,"refundRate",.8);E(this,"weaponDmgMul",1);E(this,"ultChargeMul",1);E(this,"coreHp",100);E(this,"coreMaxHp",100);E(this,"wave",1);E(this,"totalWaves",vo);E(this,"isPrep",!0);E(this,"prepTimer",18);E(this,"waveActive",!1);E(this,"activeWeapon",1);E(this,"selectedTrapSlotIndex",null);E(this,"trapLevels",this.createInitialLevels());E(this,"trapBranches",{});E(this,"pendingBranch",null);E(this,"playerHp",100);E(this,"playerMaxHp",100);E(this,"playerShield",100);E(this,"playerMaxShield",100);E(this,"lastDamagedTime",-10);E(this,"isDead",!1);E(this,"respawnTimer",0);E(this,"ultEnergy",0);E(this,"ultActive",!1);E(this,"ultTimer",0);E(this,"elapsedTime",0);E(this,"kills",0);E(this,"leaks",0);E(this,"weaponDamageDealt",0);E(this,"trapDamageDealt",0);E(this,"damageByTrap",{});E(this,"bountyGoldEarned",0)}createInitialLevels(){return{aegis88:1,titan98:1,crynet:1,flamer:1,sentry:1,skysam:1,wallLaser:1,windTox:1,plasmaCeil:1,qRepair:1}}resetForMatch(e,t,n,i){const s=$g(e);this.difficulty=t,this.loadout=[...n],this.viewMode="fps",this.gold=s.startGold+i,this.usedSlots=0,this.maxSlots=s.slotCap,this.refundRate=s.refundRate,this.weaponDmgMul=s.weaponDmgMul,this.ultChargeMul=s.ultChargeMul,this.coreHp=100,this.coreMaxHp=100,this.wave=1,this.isPrep=!0,this.prepTimer=20,this.waveActive=!1,this.activeWeapon=1,this.selectedTrapSlotIndex=null,this.trapLevels=this.createInitialLevels(),this.trapBranches={},this.pendingBranch=null,this.playerHp=100,this.playerShield=100,this.lastDamagedTime=-10,this.isDead=!1,this.respawnTimer=0,this.ultEnergy=25,this.ultActive=!1,this.ultTimer=0,this.elapsedTime=0,this.kills=0,this.leaks=0,this.weaponDamageDealt=0,this.trapDamageDealt=0,this.damageByTrap={},this.bountyGoldEarned=0}getSelectedTrapId(){return this.selectedTrapSlotIndex===null?null:this.loadout[this.selectedTrapSlotIndex]??null}addTrapDamage(e,t){this.trapDamageDealt+=t,this.damageByTrap[e]=(this.damageByTrap[e]??0)+t}}class Zg{constructor(e){E(this,"keys",new Set);E(this,"mouseX",0);E(this,"mouseY",0);E(this,"mouseDownLeft",!1);E(this,"mouseDownRight",!1);E(this,"isPointerLocked",!1);E(this,"dx",0);E(this,"dy",0);E(this,"wheelDelta",0);E(this,"enabled",!1);E(this,"onAction");E(this,"onLeftClick");E(this,"onRightClick");E(this,"onLockChange");E(this,"canvas");E(this,"handleKeyDown",e=>{this.enabled&&((e.code==="Tab"||e.code==="Space")&&e.preventDefault(),e.repeat||this.onAction?.(e.code),this.keys.add(e.code))});E(this,"handleKeyUp",e=>{this.keys.delete(e.code)});E(this,"handleMouseMove",e=>{this.mouseX=e.clientX,this.mouseY=e.clientY,this.isPointerLocked&&this.enabled&&(this.dx+=e.movementX,this.dy+=e.movementY)});E(this,"handleMouseDown",e=>{if(!this.enabled)return;const t=e.target;t&&t!==this.canvas&&t.closest(".pointer-auto, button, .trap-hotbar-slot, .weapon-chip, .branch-modal, .menu-backdrop")||(e.button===0?(this.mouseDownLeft=!0,this.onLeftClick?.()):e.button===2&&(this.mouseDownRight=!0,this.onRightClick?.()))});E(this,"handleMouseUp",e=>{e.button===0&&(this.mouseDownLeft=!1),e.button===2&&(this.mouseDownRight=!1)});E(this,"handleWheel",e=>{this.enabled&&(this.wheelDelta+=e.deltaY)});E(this,"handleContextMenu",e=>{this.enabled&&e.preventDefault()});E(this,"handlePointerLockChange",()=>{this.isPointerLocked=document.pointerLockElement===this.canvas,this.onLockChange?.(this.isPointerLocked)});this.canvas=e,window.addEventListener("keydown",this.handleKeyDown),window.addEventListener("keyup",this.handleKeyUp),window.addEventListener("mousemove",this.handleMouseMove),window.addEventListener("mousedown",this.handleMouseDown),window.addEventListener("mouseup",this.handleMouseUp),window.addEventListener("wheel",this.handleWheel,{passive:!0}),window.addEventListener("contextmenu",this.handleContextMenu),document.addEventListener("pointerlockchange",this.handlePointerLockChange)}bindCallbacks(e){this.onAction=e.onAction,this.onLeftClick=e.onLeftClick,this.onRightClick=e.onRightClick,this.onLockChange=e.onLockChange}setEnabled(e){this.enabled=e,e||(this.keys.clear(),this.mouseDownLeft=!1,this.mouseDownRight=!1,this.exitPointerLock())}requestPointerLock(){try{const e=this.canvas.requestPointerLock?.();e&&typeof e.catch=="function"&&e.catch(()=>{})}catch{}}exitPointerLock(){try{document.pointerLockElement&&document.exitPointerLock?.()}catch{}}consumeMouseDelta(){const e={dx:this.dx,dy:this.dy};return this.dx=0,this.dy=0,e}consumeWheel(){const e=this.wheelDelta;return this.wheelDelta=0,e}getMouseNDC(){const e=this.canvas.getBoundingClientRect(),t=(this.mouseX-e.left)/Math.max(1,e.width)*2-1,n=-((this.mouseY-e.top)/Math.max(1,e.height))*2+1;return{x:t,y:n}}dispose(){window.removeEventListener("keydown",this.handleKeyDown),window.removeEventListener("keyup",this.handleKeyUp),window.removeEventListener("mousemove",this.handleMouseMove),window.removeEventListener("mousedown",this.handleMouseDown),window.removeEventListener("mouseup",this.handleMouseUp),window.removeEventListener("wheel",this.handleWheel),window.removeEventListener("contextmenu",this.handleContextMenu),document.removeEventListener("pointerlockchange",this.handlePointerLockChange)}}function Mc(r,e){if(e===hu)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),r;if(e===ho||e===jc){let t=r.getIndex();if(t===null){const a=[],o=r.getAttribute("position");if(o!==void 0){for(let l=0;l<o.count;l++)a.push(l);r.setIndex(a),t=r.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),r}const n=t.count-2,i=[];if(e===ho)for(let a=1;a<=n;a++)i.push(t.getX(0)),i.push(t.getX(a)),i.push(t.getX(a+1));else for(let a=0;a<n;a++)a%2===0?(i.push(t.getX(a)),i.push(t.getX(a+1)),i.push(t.getX(a+2))):(i.push(t.getX(a+2)),i.push(t.getX(a+1)),i.push(t.getX(a)));i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");const s=r.clone();return s.setIndex(i),s.clearGroups(),s}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),r}class Jg extends ts{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new iv(t)}),this.register(function(t){return new sv(t)}),this.register(function(t){return new fv(t)}),this.register(function(t){return new pv(t)}),this.register(function(t){return new mv(t)}),this.register(function(t){return new av(t)}),this.register(function(t){return new ov(t)}),this.register(function(t){return new lv(t)}),this.register(function(t){return new cv(t)}),this.register(function(t){return new nv(t)}),this.register(function(t){return new hv(t)}),this.register(function(t){return new rv(t)}),this.register(function(t){return new dv(t)}),this.register(function(t){return new uv(t)}),this.register(function(t){return new ev(t)}),this.register(function(t){return new gv(t)}),this.register(function(t){return new vv(t)})}load(e,t,n,i){const s=this;let a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){const c=bs.extractUrlBase(e);a=bs.resolveURL(c,this.path)}else a=bs.extractUrlBase(e);this.manager.itemStart(e);const o=function(c){i?i(c):console.error(c),s.manager.itemError(e),s.manager.itemEnd(e)},l=new Sh(this.manager);l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{s.parse(c,a,function(h){t(h),s.manager.itemEnd(e)},o)}catch(h){o(h)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,i){let s;const a={},o={},l=new TextDecoder;if(typeof e=="string")s=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===Ph){try{a[He.KHR_BINARY_GLTF]=new _v(e)}catch(u){i&&i(u);return}s=JSON.parse(a[He.KHR_BINARY_GLTF].content)}else s=JSON.parse(l.decode(e));else s=e;if(s.asset===void 0||s.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}const c=new Lv(s,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){const u=this.pluginCallbacks[h](c);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[u.name]=u,a[u.name]=!0}if(s.extensionsUsed)for(let h=0;h<s.extensionsUsed.length;++h){const u=s.extensionsUsed[h],f=s.extensionsRequired||[];switch(u){case He.KHR_MATERIALS_UNLIT:a[u]=new tv;break;case He.KHR_DRACO_MESH_COMPRESSION:a[u]=new yv(s,this.dracoLoader);break;case He.KHR_TEXTURE_TRANSFORM:a[u]=new xv;break;case He.KHR_MESH_QUANTIZATION:a[u]=new Mv;break;default:f.indexOf(u)>=0&&o[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}c.setExtensions(a),c.setPlugins(o),c.parse(n,i)}parseAsync(e,t){const n=this;return new Promise(function(i,s){n.parse(e,t,i,s)})}}function Qg(){let r={};return{get:function(e){return r[e]},add:function(e,t){r[e]=t},remove:function(e){delete r[e]},removeAll:function(){r={}}}}const He={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"};class ev{constructor(e){this.parser=e,this.name=He.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){const e=this.parser,t=this.parser.json.nodes||[];for(let n=0,i=t.length;n<i;n++){const s=t[n];s.extensions&&s.extensions[this.name]&&s.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,s.extensions[this.name].light)}}_loadLight(e){const t=this.parser,n="light:"+e;let i=t.cache.get(n);if(i)return i;const s=t.json,l=((s.extensions&&s.extensions[this.name]||{}).lights||[])[e];let c;const h=new ye(16777215);l.color!==void 0&&h.setRGB(l.color[0],l.color[1],l.color[2],Pt);const u=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new Cs(h),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new Ms(h),c.distance=u;break;case"spot":c=new Mg(h),c.distance=u,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),c.decay=2,Pn(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),i=Promise.resolve(c),t.cache.add(n,i),i}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){const t=this,n=this.parser,s=n.json.nodes[e],o=(s.extensions&&s.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(l){return n._getNodeRef(t.cache,o,l)})}}class tv{constructor(){this.name=He.KHR_MATERIALS_UNLIT}getMaterialType(){return Ae}extendParams(e,t,n){const i=[];e.color=new ye(1,1,1),e.opacity=1;const s=t.pbrMetallicRoughness;if(s){if(Array.isArray(s.baseColorFactor)){const a=s.baseColorFactor;e.color.setRGB(a[0],a[1],a[2],Pt),e.opacity=a[3]}s.baseColorTexture!==void 0&&i.push(n.assignTexture(e,"map",s.baseColorTexture,Dt))}return Promise.all(i)}}class nv{constructor(e){this.parser=e,this.name=He.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){const i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=i.extensions[this.name].emissiveStrength;return s!==void 0&&(t.emissiveIntensity=s),Promise.resolve()}}class iv{constructor(e){this.parser=e,this.name=He.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:xn}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=[],a=i.extensions[this.name];if(a.clearcoatFactor!==void 0&&(t.clearcoat=a.clearcoatFactor),a.clearcoatTexture!==void 0&&s.push(n.assignTexture(t,"clearcoatMap",a.clearcoatTexture)),a.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=a.clearcoatRoughnessFactor),a.clearcoatRoughnessTexture!==void 0&&s.push(n.assignTexture(t,"clearcoatRoughnessMap",a.clearcoatRoughnessTexture)),a.clearcoatNormalTexture!==void 0&&(s.push(n.assignTexture(t,"clearcoatNormalMap",a.clearcoatNormalTexture)),a.clearcoatNormalTexture.scale!==void 0)){const o=a.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new Me(o,o)}return Promise.all(s)}}class sv{constructor(e){this.parser=e,this.name=He.KHR_MATERIALS_DISPERSION}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:xn}extendMaterialParams(e,t){const i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=i.extensions[this.name];return t.dispersion=s.dispersion!==void 0?s.dispersion:0,Promise.resolve()}}class rv{constructor(e){this.parser=e,this.name=He.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:xn}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=[],a=i.extensions[this.name];return a.iridescenceFactor!==void 0&&(t.iridescence=a.iridescenceFactor),a.iridescenceTexture!==void 0&&s.push(n.assignTexture(t,"iridescenceMap",a.iridescenceTexture)),a.iridescenceIor!==void 0&&(t.iridescenceIOR=a.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),a.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=a.iridescenceThicknessMinimum),a.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=a.iridescenceThicknessMaximum),a.iridescenceThicknessTexture!==void 0&&s.push(n.assignTexture(t,"iridescenceThicknessMap",a.iridescenceThicknessTexture)),Promise.all(s)}}class av{constructor(e){this.parser=e,this.name=He.KHR_MATERIALS_SHEEN}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:xn}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=[];t.sheenColor=new ye(0,0,0),t.sheenRoughness=0,t.sheen=1;const a=i.extensions[this.name];if(a.sheenColorFactor!==void 0){const o=a.sheenColorFactor;t.sheenColor.setRGB(o[0],o[1],o[2],Pt)}return a.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=a.sheenRoughnessFactor),a.sheenColorTexture!==void 0&&s.push(n.assignTexture(t,"sheenColorMap",a.sheenColorTexture,Dt)),a.sheenRoughnessTexture!==void 0&&s.push(n.assignTexture(t,"sheenRoughnessMap",a.sheenRoughnessTexture)),Promise.all(s)}}class ov{constructor(e){this.parser=e,this.name=He.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:xn}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=[],a=i.extensions[this.name];return a.transmissionFactor!==void 0&&(t.transmission=a.transmissionFactor),a.transmissionTexture!==void 0&&s.push(n.assignTexture(t,"transmissionMap",a.transmissionTexture)),Promise.all(s)}}class lv{constructor(e){this.parser=e,this.name=He.KHR_MATERIALS_VOLUME}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:xn}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=[],a=i.extensions[this.name];t.thickness=a.thicknessFactor!==void 0?a.thicknessFactor:0,a.thicknessTexture!==void 0&&s.push(n.assignTexture(t,"thicknessMap",a.thicknessTexture)),t.attenuationDistance=a.attenuationDistance||1/0;const o=a.attenuationColor||[1,1,1];return t.attenuationColor=new ye().setRGB(o[0],o[1],o[2],Pt),Promise.all(s)}}class cv{constructor(e){this.parser=e,this.name=He.KHR_MATERIALS_IOR}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:xn}extendMaterialParams(e,t){const i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=i.extensions[this.name];return t.ior=s.ior!==void 0?s.ior:1.5,Promise.resolve()}}class hv{constructor(e){this.parser=e,this.name=He.KHR_MATERIALS_SPECULAR}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:xn}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=[],a=i.extensions[this.name];t.specularIntensity=a.specularFactor!==void 0?a.specularFactor:1,a.specularTexture!==void 0&&s.push(n.assignTexture(t,"specularIntensityMap",a.specularTexture));const o=a.specularColorFactor||[1,1,1];return t.specularColor=new ye().setRGB(o[0],o[1],o[2],Pt),a.specularColorTexture!==void 0&&s.push(n.assignTexture(t,"specularColorMap",a.specularColorTexture,Dt)),Promise.all(s)}}class uv{constructor(e){this.parser=e,this.name=He.EXT_MATERIALS_BUMP}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:xn}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=[],a=i.extensions[this.name];return t.bumpScale=a.bumpFactor!==void 0?a.bumpFactor:1,a.bumpTexture!==void 0&&s.push(n.assignTexture(t,"bumpMap",a.bumpTexture)),Promise.all(s)}}class dv{constructor(e){this.parser=e,this.name=He.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:xn}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=[],a=i.extensions[this.name];return a.anisotropyStrength!==void 0&&(t.anisotropy=a.anisotropyStrength),a.anisotropyRotation!==void 0&&(t.anisotropyRotation=a.anisotropyRotation),a.anisotropyTexture!==void 0&&s.push(n.assignTexture(t,"anisotropyMap",a.anisotropyTexture)),Promise.all(s)}}class fv{constructor(e){this.parser=e,this.name=He.KHR_TEXTURE_BASISU}loadTexture(e){const t=this.parser,n=t.json,i=n.textures[e];if(!i.extensions||!i.extensions[this.name])return null;const s=i.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,s.source,a)}}class pv{constructor(e){this.parser=e,this.name=He.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(e){const t=this.name,n=this.parser,i=n.json,s=i.textures[e];if(!s.extensions||!s.extensions[t])return null;const a=s.extensions[t],o=i.images[a.source];let l=n.textureLoader;if(o.uri){const c=n.options.manager.getHandler(o.uri);c!==null&&(l=c)}return this.detectSupport().then(function(c){if(c)return n.loadTextureImage(e,a.source,l);if(i.extensionsRequired&&i.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){const t=new Image;t.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}}class mv{constructor(e){this.parser=e,this.name=He.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(e){const t=this.name,n=this.parser,i=n.json,s=i.textures[e];if(!s.extensions||!s.extensions[t])return null;const a=s.extensions[t],o=i.images[a.source];let l=n.textureLoader;if(o.uri){const c=n.options.manager.getHandler(o.uri);c!==null&&(l=c)}return this.detectSupport().then(function(c){if(c)return n.loadTextureImage(e,a.source,l);if(i.extensionsRequired&&i.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){const t=new Image;t.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}}class gv{constructor(e){this.name=He.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){const t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){const i=n.extensions[this.name],s=this.parser.getDependency("buffer",i.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return s.then(function(o){const l=i.byteOffset||0,c=i.byteLength||0,h=i.count,u=i.byteStride,f=new Uint8Array(o,l,c);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(h,u,f,i.mode,i.filter).then(function(d){return d.buffer}):a.ready.then(function(){const d=new ArrayBuffer(h*u);return a.decodeGltfBuffer(new Uint8Array(d),h,u,f,i.mode,i.filter),d})})}else return null}}class vv{constructor(e){this.name=He.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){const t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;const i=t.meshes[n.mesh];for(const c of i.primitives)if(c.mode!==Qt.TRIANGLES&&c.mode!==Qt.TRIANGLE_STRIP&&c.mode!==Qt.TRIANGLE_FAN&&c.mode!==void 0)return null;const a=n.extensions[this.name].attributes,o=[],l={};for(const c in a)o.push(this.parser.getDependency("accessor",a[c]).then(h=>(l[c]=h,l[c])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(c=>{const h=c.pop(),u=h.isGroup?h.children:[h],f=c[0].count,d=[];for(const g of u){const v=new Be,p=new C,m=new kn,y=new C(1,1,1),x=new eg(g.geometry,g.material,f);for(let T=0;T<f;T++)l.TRANSLATION&&p.fromBufferAttribute(l.TRANSLATION,T),l.ROTATION&&m.fromBufferAttribute(l.ROTATION,T),l.SCALE&&y.fromBufferAttribute(l.SCALE,T),x.setMatrixAt(T,v.compose(p,m,y));for(const T in l)if(T==="_COLOR_0"){const I=l[T];x.instanceColor=new po(I.array,I.itemSize,I.normalized)}else T!=="TRANSLATION"&&T!=="ROTATION"&&T!=="SCALE"&&g.geometry.setAttribute(T,l[T]);pt.prototype.copy.call(x,g),this.parser.assignFinalMaterial(x),d.push(x)}return h.isGroup?(h.clear(),h.add(...d),h):d[0]}))}}const Ph="glTF",ms=12,bc={JSON:1313821514,BIN:5130562};class _v{constructor(e){this.name=He.KHR_BINARY_GLTF,this.content=null,this.body=null;const t=new DataView(e,0,ms),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Ph)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");const i=this.header.length-ms,s=new DataView(e,ms);let a=0;for(;a<i;){const o=s.getUint32(a,!0);a+=4;const l=s.getUint32(a,!0);if(a+=4,l===bc.JSON){const c=new Uint8Array(e,ms+a,o);this.content=n.decode(c)}else if(l===bc.BIN){const c=ms+a;this.body=e.slice(c,c+o)}a+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}}class yv{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=He.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){const n=this.json,i=this.dracoLoader,s=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},l={},c={};for(const h in a){const u=_o[h]||h.toLowerCase();o[u]=a[h]}for(const h in e.attributes){const u=_o[h]||h.toLowerCase();if(a[h]!==void 0){const f=n.accessors[e.attributes[h]],d=ki[f.componentType];c[u]=d.name,l[u]=f.normalized===!0}}return t.getDependency("bufferView",s).then(function(h){return new Promise(function(u,f){i.decodeDracoFile(h,function(d){for(const g in d.attributes){const v=d.attributes[g],p=l[g];p!==void 0&&(v.normalized=p)}u(d)},o,c,Pt,f)})})}}class xv{constructor(){this.name=He.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}}class Mv{constructor(){this.name=He.KHR_MESH_QUANTIZATION}}class Lh extends Ls{constructor(e,t,n,i){super(e,t,n,i)}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=e*i*3+i;for(let a=0;a!==i;a++)t[a]=n[s+a];return t}interpolate_(e,t,n,i){const s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=o*2,c=o*3,h=i-t,u=(n-t)/h,f=u*u,d=f*u,g=e*c,v=g-c,p=-2*d+3*f,m=d-f,y=1-p,x=m-f+u;for(let T=0;T!==o;T++){const I=a[v+T+o],R=a[v+T+l]*h,S=a[g+T+o],P=a[g+T]*h;s[T]=y*I+x*R+p*S+m*P}return s}}const bv=new kn;class Sv extends Lh{interpolate_(e,t,n,i){const s=super.interpolate_(e,t,n,i);return bv.fromArray(s).normalize().toArray(s),s}}const Qt={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6},ki={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Sc={9728:kt,9729:Wt,9984:zc,9985:dr,9986:vs,9987:gn},Tc={33071:Yn,33648:xr,10497:Zn},Ta={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},_o={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},$n={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},Tv={CUBICSPLINE:void 0,LINEAR:ws,STEP:Ts},wa={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function wv(r){return r.DefaultMaterial===void 0&&(r.DefaultMaterial=new Re({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Fn})),r.DefaultMaterial}function ri(r,e,t){for(const n in t.extensions)r[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Pn(r,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(r.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function Ev(r,e,t){let n=!1,i=!1,s=!1;for(let c=0,h=e.length;c<h;c++){const u=e[c];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(i=!0),u.COLOR_0!==void 0&&(s=!0),n&&i&&s)break}if(!n&&!i&&!s)return Promise.resolve(r);const a=[],o=[],l=[];for(let c=0,h=e.length;c<h;c++){const u=e[c];if(n){const f=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):r.attributes.position;a.push(f)}if(i){const f=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):r.attributes.normal;o.push(f)}if(s){const f=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):r.attributes.color;l.push(f)}}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l)]).then(function(c){const h=c[0],u=c[1],f=c[2];return n&&(r.morphAttributes.position=h),i&&(r.morphAttributes.normal=u),s&&(r.morphAttributes.color=f),r.morphTargetsRelative=!0,r})}function Av(r,e){if(r.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)r.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){const t=e.extras.targetNames;if(r.morphTargetInfluences.length===t.length){r.morphTargetDictionary={};for(let n=0,i=t.length;n<i;n++)r.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function Rv(r){let e;const t=r.extensions&&r.extensions[He.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Ea(t.attributes):e=r.indices+":"+Ea(r.attributes)+":"+r.mode,r.targets!==void 0)for(let n=0,i=r.targets.length;n<i;n++)e+=":"+Ea(r.targets[n]);return e}function Ea(r){let e="";const t=Object.keys(r).sort();for(let n=0,i=t.length;n<i;n++)e+=t[n]+":"+r[t[n]]+";";return e}function yo(r){switch(r){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function Cv(r){return r.search(/\.jpe?g($|\?)/i)>0||r.search(/^data\:image\/jpeg/)===0?"image/jpeg":r.search(/\.webp($|\?)/i)>0||r.search(/^data\:image\/webp/)===0?"image/webp":"image/png"}const Pv=new Be;class Lv{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new Qg,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,i=-1,s=!1,a=-1;if(typeof navigator<"u"){const o=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(o)===!0;const l=o.match(/Version\/(\d+)/);i=n&&l?parseInt(l[1],10):-1,s=o.indexOf("Firefox")>-1,a=s?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&i<17||s&&a<98?this.textureLoader=new yg(this.options.manager):this.textureLoader=new Tg(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Sh(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){const n=this,i=this.json,s=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(a){const o={scene:a[0][i.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:i.asset,parser:n,userData:{}};return ri(s,o,i),Pn(o,i),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(o)})).then(function(){for(const l of o.scenes)l.updateMatrixWorld();e(o)})}).catch(t)}_markDefs(){const e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let i=0,s=t.length;i<s;i++){const a=t[i].joints;for(let o=0,l=a.length;o<l;o++)e[a[o]].isBone=!0}for(let i=0,s=e.length;i<s;i++){const a=e[i];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(n[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;const i=n.clone(),s=(a,o)=>{const l=this.associations.get(a);l!=null&&this.associations.set(o,l);for(const[c,h]of a.children.entries())s(h,o.children[c])};return s(n,i),i.name+="_instance_"+e.uses[t]++,i}_invokeOne(e){const t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){const i=e(t[n]);if(i)return i}return null}_invokeAll(e){const t=Object.values(this.plugins);t.unshift(this);const n=[];for(let i=0;i<t.length;i++){const s=e(t[i]);s&&n.push(s)}return n}getDependency(e,t){const n=e+":"+t;let i=this.cache.get(n);if(!i){switch(e){case"scene":i=this.loadScene(t);break;case"node":i=this._invokeOne(function(s){return s.loadNode&&s.loadNode(t)});break;case"mesh":i=this._invokeOne(function(s){return s.loadMesh&&s.loadMesh(t)});break;case"accessor":i=this.loadAccessor(t);break;case"bufferView":i=this._invokeOne(function(s){return s.loadBufferView&&s.loadBufferView(t)});break;case"buffer":i=this.loadBuffer(t);break;case"material":i=this._invokeOne(function(s){return s.loadMaterial&&s.loadMaterial(t)});break;case"texture":i=this._invokeOne(function(s){return s.loadTexture&&s.loadTexture(t)});break;case"skin":i=this.loadSkin(t);break;case"animation":i=this._invokeOne(function(s){return s.loadAnimation&&s.loadAnimation(t)});break;case"camera":i=this.loadCamera(t);break;default:if(i=this._invokeOne(function(s){return s!=this&&s.getDependency&&s.getDependency(e,t)}),!i)throw new Error("Unknown type: "+e);break}this.cache.add(n,i)}return i}getDependencies(e){let t=this.cache.get(e);if(!t){const n=this,i=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(i.map(function(s,a){return n.getDependency(e,a)})),this.cache.add(e,t)}return t}loadBuffer(e){const t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[He.KHR_BINARY_GLTF].body);const i=this.options;return new Promise(function(s,a){n.load(bs.resolveURL(t.uri,i.path),s,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){const t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){const i=t.byteLength||0,s=t.byteOffset||0;return n.slice(s,s+i)})}loadAccessor(e){const t=this,n=this.json,i=this.json.accessors[e];if(i.bufferView===void 0&&i.sparse===void 0){const a=Ta[i.type],o=ki[i.componentType],l=i.normalized===!0,c=new o(i.count*a);return Promise.resolve(new Ht(c,a,l))}const s=[];return i.bufferView!==void 0?s.push(this.getDependency("bufferView",i.bufferView)):s.push(null),i.sparse!==void 0&&(s.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),s.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(s).then(function(a){const o=a[0],l=Ta[i.type],c=ki[i.componentType],h=c.BYTES_PER_ELEMENT,u=h*l,f=i.byteOffset||0,d=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,g=i.normalized===!0;let v,p;if(d&&d!==u){const m=Math.floor(f/d),y="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+m+":"+i.count;let x=t.cache.get(y);x||(v=new c(o,m*d,i.count*d/h),x=new mh(v,d/h),t.cache.add(y,x)),p=new Rs(x,l,f%d/h,g)}else o===null?v=new c(i.count*l):v=new c(o,f,i.count*l),p=new Ht(v,l,g);if(i.sparse!==void 0){const m=Ta.SCALAR,y=ki[i.sparse.indices.componentType],x=i.sparse.indices.byteOffset||0,T=i.sparse.values.byteOffset||0,I=new y(a[1],x,i.sparse.count*m),R=new c(a[2],T,i.sparse.count*l);o!==null&&(p=new Ht(p.array.slice(),p.itemSize,p.normalized)),p.normalized=!1;for(let S=0,P=I.length;S<P;S++){const N=I[S];if(p.setX(N,R[S*l]),l>=2&&p.setY(N,R[S*l+1]),l>=3&&p.setZ(N,R[S*l+2]),l>=4&&p.setW(N,R[S*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}p.normalized=g}return p})}loadTexture(e){const t=this.json,n=this.options,s=t.textures[e].source,a=t.images[s];let o=this.textureLoader;if(a.uri){const l=n.manager.getHandler(a.uri);l!==null&&(o=l)}return this.loadTextureImage(e,s,o)}loadTextureImage(e,t,n){const i=this,s=this.json,a=s.textures[e],o=s.images[t],l=(o.uri||o.bufferView)+":"+a.sampler;if(this.textureCache[l])return this.textureCache[l];const c=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=a.name||o.name||"",h.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(h.name=o.uri);const f=(s.samplers||{})[a.sampler]||{};return h.magFilter=Sc[f.magFilter]||Wt,h.minFilter=Sc[f.minFilter]||gn,h.wrapS=Tc[f.wrapS]||Zn,h.wrapT=Tc[f.wrapT]||Zn,i.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){const n=this,i=this.json,s=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(u=>u.clone());const a=i.images[e],o=self.URL||self.webkitURL;let l=a.uri||"",c=!1;if(a.bufferView!==void 0)l=n.getDependency("bufferView",a.bufferView).then(function(u){c=!0;const f=new Blob([u],{type:a.mimeType});return l=o.createObjectURL(f),l});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");const h=Promise.resolve(l).then(function(u){return new Promise(function(f,d){let g=f;t.isImageBitmapLoader===!0&&(g=function(v){const p=new bt(v);p.needsUpdate=!0,f(p)}),t.load(bs.resolveURL(u,s.path),g,void 0,d)})}).then(function(u){return c===!0&&o.revokeObjectURL(l),Pn(u,a),u.userData.mimeType=a.mimeType||Cv(a.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),u});return this.sourceCache[e]=h,h}assignTexture(e,t,n,i){const s=this;return this.getDependency("texture",n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),s.extensions[He.KHR_TEXTURE_TRANSFORM]){const o=n.extensions!==void 0?n.extensions[He.KHR_TEXTURE_TRANSFORM]:void 0;if(o){const l=s.associations.get(a);a=s.extensions[He.KHR_TEXTURE_TRANSFORM].extendTexture(a,o),s.associations.set(a,l)}}return i!==void 0&&(a.colorSpace=i),e[t]=a,a})}assignFinalMaterial(e){const t=e.geometry;let n=e.material;const i=t.attributes.tangent===void 0,s=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){const o="PointsMaterial:"+n.uuid;let l=this.cache.get(o);l||(l=new xh,pn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(o,l)),n=l}else if(e.isLine){const o="LineBasicMaterial:"+n.uuid;let l=this.cache.get(o);l||(l=new Er,pn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(o,l)),n=l}if(i||s||a){let o="ClonedMaterial:"+n.uuid+":";i&&(o+="derivative-tangents:"),s&&(o+="vertex-colors:"),a&&(o+="flat-shading:");let l=this.cache.get(o);l||(l=n.clone(),s&&(l.vertexColors=!0),a&&(l.flatShading=!0),i&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(o,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return Re}loadMaterial(e){const t=this,n=this.json,i=this.extensions,s=n.materials[e];let a;const o={},l=s.extensions||{},c=[];if(l[He.KHR_MATERIALS_UNLIT]){const u=i[He.KHR_MATERIALS_UNLIT];a=u.getMaterialType(),c.push(u.extendParams(o,s,t))}else{const u=s.pbrMetallicRoughness||{};if(o.color=new ye(1,1,1),o.opacity=1,Array.isArray(u.baseColorFactor)){const f=u.baseColorFactor;o.color.setRGB(f[0],f[1],f[2],Pt),o.opacity=f[3]}u.baseColorTexture!==void 0&&c.push(t.assignTexture(o,"map",u.baseColorTexture,Dt)),o.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,o.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(o,"metalnessMap",u.metallicRoughnessTexture)),c.push(t.assignTexture(o,"roughnessMap",u.metallicRoughnessTexture))),a=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(e,o)})))}s.doubleSided===!0&&(o.side=vt);const h=s.alphaMode||wa.OPAQUE;if(h===wa.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,h===wa.MASK&&(o.alphaTest=s.alphaCutoff!==void 0?s.alphaCutoff:.5)),s.normalTexture!==void 0&&a!==Ae&&(c.push(t.assignTexture(o,"normalMap",s.normalTexture)),o.normalScale=new Me(1,1),s.normalTexture.scale!==void 0)){const u=s.normalTexture.scale;o.normalScale.set(u,u)}if(s.occlusionTexture!==void 0&&a!==Ae&&(c.push(t.assignTexture(o,"aoMap",s.occlusionTexture)),s.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=s.occlusionTexture.strength)),s.emissiveFactor!==void 0&&a!==Ae){const u=s.emissiveFactor;o.emissive=new ye().setRGB(u[0],u[1],u[2],Pt)}return s.emissiveTexture!==void 0&&a!==Ae&&c.push(t.assignTexture(o,"emissiveMap",s.emissiveTexture,Dt)),Promise.all(c).then(function(){const u=new a(o);return s.name&&(u.name=s.name),Pn(u,s),t.associations.set(u,{materials:e}),s.extensions&&ri(i,u,s),u})}createUniqueName(e){const t=st.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){const t=this,n=this.extensions,i=this.primitiveCache;function s(o){return n[He.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(l){return wc(l,o,t)})}const a=[];for(let o=0,l=e.length;o<l;o++){const c=e[o],h=Rv(c),u=i[h];if(u)a.push(u.promise);else{let f;c.extensions&&c.extensions[He.KHR_DRACO_MESH_COMPRESSION]?f=s(c):f=wc(new Et,c,t),i[h]={primitive:c,promise:f},a.push(f)}}return Promise.all(a)}loadMesh(e){const t=this,n=this.json,i=this.extensions,s=n.meshes[e],a=s.primitives,o=[];for(let l=0,c=a.length;l<c;l++){const h=a[l].material===void 0?wv(this.cache):this.getDependency("material",a[l].material);o.push(h)}return o.push(t.loadGeometries(a)),Promise.all(o).then(function(l){const c=l.slice(0,l.length-1),h=l[l.length-1],u=[];for(let d=0,g=h.length;d<g;d++){const v=h[d],p=a[d];let m;const y=c[d];if(p.mode===Qt.TRIANGLES||p.mode===Qt.TRIANGLE_STRIP||p.mode===Qt.TRIANGLE_FAN||p.mode===void 0)m=s.isSkinnedMesh===!0?new Z0(v,y):new L(v,y),m.isSkinnedMesh===!0&&m.normalizeSkinWeights(),p.mode===Qt.TRIANGLE_STRIP?m.geometry=Mc(m.geometry,jc):p.mode===Qt.TRIANGLE_FAN&&(m.geometry=Mc(m.geometry,ho));else if(p.mode===Qt.LINES)m=new tg(v,y);else if(p.mode===Qt.LINE_STRIP)m=new Nr(v,y);else if(p.mode===Qt.LINE_LOOP)m=new ng(v,y);else if(p.mode===Qt.POINTS)m=new ig(v,y);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+p.mode);Object.keys(m.geometry.morphAttributes).length>0&&Av(m,s),m.name=t.createUniqueName(s.name||"mesh_"+e),Pn(m,s),p.extensions&&ri(i,m,p),t.assignFinalMaterial(m),u.push(m)}for(let d=0,g=u.length;d<g;d++)t.associations.set(u[d],{meshes:e,primitives:d});if(u.length===1)return s.extensions&&ri(i,u[0],s),u[0];const f=new ot;s.extensions&&ri(i,f,s),t.associations.set(f,{meshes:e});for(let d=0,g=u.length;d<g;d++)f.add(u[d]);return f})}loadCamera(e){let t;const n=this.json.cameras[e],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new Ct(vn.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(t=new Dr(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Pn(t,n),Promise.resolve(t)}loadSkin(e){const t=this.json.skins[e],n=[];for(let i=0,s=t.joints.length;i<s;i++)n.push(this._loadNodeShallow(t.joints[i]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){const s=i.pop(),a=i,o=[],l=[];for(let c=0,h=a.length;c<h;c++){const u=a[c];if(u){o.push(u);const f=new Be;s!==null&&f.fromArray(s.array,c*16),l.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new Fo(o,l)})}loadAnimation(e){const t=this.json,n=this,i=t.animations[e],s=i.name?i.name:"animation_"+e,a=[],o=[],l=[],c=[],h=[];for(let u=0,f=i.channels.length;u<f;u++){const d=i.channels[u],g=i.samplers[d.sampler],v=d.target,p=v.node,m=i.parameters!==void 0?i.parameters[g.input]:g.input,y=i.parameters!==void 0?i.parameters[g.output]:g.output;v.node!==void 0&&(a.push(this.getDependency("node",p)),o.push(this.getDependency("accessor",m)),l.push(this.getDependency("accessor",y)),c.push(g),h.push(v))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l),Promise.all(c),Promise.all(h)]).then(function(u){const f=u[0],d=u[1],g=u[2],v=u[3],p=u[4],m=[];for(let y=0,x=f.length;y<x;y++){const T=f[y],I=d[y],R=g[y],S=v[y],P=p[y];if(T===void 0)continue;T.updateMatrix&&T.updateMatrix();const N=n._createAnimationTracks(T,I,R,S,P);if(N)for(let _=0;_<N.length;_++)m.push(N[_])}return new dg(s,void 0,m)})}createNodeMesh(e){const t=this.json,n=this,i=t.nodes[e];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(s){const a=n._getNodeRef(n.meshCache,i.mesh,s);return i.weights!==void 0&&a.traverse(function(o){if(o.isMesh)for(let l=0,c=i.weights.length;l<c;l++)o.morphTargetInfluences[l]=i.weights[l]}),a})}loadNode(e){const t=this.json,n=this,i=t.nodes[e],s=n._loadNodeShallow(e),a=[],o=i.children||[];for(let c=0,h=o.length;c<h;c++)a.push(n.getDependency("node",o[c]));const l=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([s,Promise.all(a),l]).then(function(c){const h=c[0],u=c[1],f=c[2];f!==null&&h.traverse(function(d){d.isSkinnedMesh&&d.bind(f,Pv)});for(let d=0,g=u.length;d<g;d++)h.add(u[d]);return h})}_loadNodeShallow(e){const t=this.json,n=this.extensions,i=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];const s=t.nodes[e],a=s.name?i.createUniqueName(s.name):"",o=[],l=i._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&o.push(l),s.camera!==void 0&&o.push(i.getDependency("camera",s.camera).then(function(c){return i._getNodeRef(i.cameraCache,s.camera,c)})),i._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){o.push(c)}),this.nodeCache[e]=Promise.all(o).then(function(c){let h;if(s.isBone===!0?h=new _h:c.length>1?h=new ot:c.length===1?h=c[0]:h=new pt,h!==c[0])for(let u=0,f=c.length;u<f;u++)h.add(c[u]);if(s.name&&(h.userData.name=s.name,h.name=a),Pn(h,s),s.extensions&&ri(n,h,s),s.matrix!==void 0){const u=new Be;u.fromArray(s.matrix),h.applyMatrix4(u)}else s.translation!==void 0&&h.position.fromArray(s.translation),s.rotation!==void 0&&h.quaternion.fromArray(s.rotation),s.scale!==void 0&&h.scale.fromArray(s.scale);return i.associations.has(h)||i.associations.set(h,{}),i.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){const t=this.extensions,n=this.json.scenes[e],i=this,s=new ot;n.name&&(s.name=i.createUniqueName(n.name)),Pn(s,n),n.extensions&&ri(t,s,n);const a=n.nodes||[],o=[];for(let l=0,c=a.length;l<c;l++)o.push(i.getDependency("node",a[l]));return Promise.all(o).then(function(l){for(let h=0,u=l.length;h<u;h++)s.add(l[h]);const c=h=>{const u=new Map;for(const[f,d]of i.associations)(f instanceof pn||f instanceof bt)&&u.set(f,d);return h.traverse(f=>{const d=i.associations.get(f);d!=null&&u.set(f,d)}),u};return i.associations=c(s),s})}_createAnimationTracks(e,t,n,i,s){const a=[],o=e.name?e.name:e.uuid,l=[];$n[s.path]===$n.weights?e.traverse(function(f){f.morphTargetInfluences&&l.push(f.name?f.name:f.uuid)}):l.push(o);let c;switch($n[s.path]){case $n.weights:c=$i;break;case $n.rotation:c=Yi;break;case $n.position:case $n.scale:c=Ki;break;default:switch(n.itemSize){case 1:c=$i;break;case 2:case 3:default:c=Ki;break}break}const h=i.interpolation!==void 0?Tv[i.interpolation]:ws,u=this._getArrayFromAccessor(n);for(let f=0,d=l.length;f<d;f++){const g=new c(l[f]+"."+$n[s.path],t.array,u,h);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(g),a.push(g)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){const n=yo(t.constructor),i=new Float32Array(t.length);for(let s=0,a=t.length;s<a;s++)i[s]=t[s]*n;t=i}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){const i=this instanceof Yi?Sv:Lh;return new i(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}function Iv(r,e,t){const n=e.attributes,i=new jt;if(n.POSITION!==void 0){const o=t.json.accessors[n.POSITION],l=o.min,c=o.max;if(l!==void 0&&c!==void 0){if(i.set(new C(l[0],l[1],l[2]),new C(c[0],c[1],c[2])),o.normalized){const h=yo(ki[o.componentType]);i.min.multiplyScalar(h),i.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;const s=e.targets;if(s!==void 0){const o=new C,l=new C;for(let c=0,h=s.length;c<h;c++){const u=s[c];if(u.POSITION!==void 0){const f=t.json.accessors[u.POSITION],d=f.min,g=f.max;if(d!==void 0&&g!==void 0){if(l.setX(Math.max(Math.abs(d[0]),Math.abs(g[0]))),l.setY(Math.max(Math.abs(d[1]),Math.abs(g[1]))),l.setZ(Math.max(Math.abs(d[2]),Math.abs(g[2]))),f.normalized){const v=yo(ki[f.componentType]);l.multiplyScalar(v)}o.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(o)}r.boundingBox=i;const a=new yn;i.getCenter(a.center),a.radius=i.min.distanceTo(i.max)/2,r.boundingSphere=a}function wc(r,e,t){const n=e.attributes,i=[];function s(a,o){return t.getDependency("accessor",a).then(function(l){r.setAttribute(o,l)})}for(const a in n){const o=_o[a]||a.toLowerCase();o in r.attributes||i.push(s(n[a],o))}if(e.indices!==void 0&&!r.index){const a=t.getDependency("accessor",e.indices).then(function(o){r.setIndex(o)});i.push(a)}return $e.workingColorSpace!==Pt&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${$e.workingColorSpace}" not supported.`),Pn(r,e),Iv(r,e,t),Promise.all(i).then(function(){return e.targets!==void 0?Ev(r,e.targets,t):r})}class Dv{constructor(){E(this,"loader",new Jg);E(this,"trapCache",new Map);E(this,"enemyCache",new Map);E(this,"loaded",!1)}async preloadFromManifest(){if(!this.loaded){this.loaded=!0;try{const e=await fetch("./models/manifest.json",{cache:"no-cache"});if(!e.ok)return;const t=await e.json(),n=[];if(t.traps)for(const[i,s]of Object.entries(t.traps))s&&n.push(this.loadOne(s).then(a=>{a&&this.trapCache.set(i,a)}));if(t.enemies)for(const[i,s]of Object.entries(t.enemies))s&&n.push(this.loadOne(s).then(a=>{a&&this.enemyCache.set(i,a)}));await Promise.all(n)}catch{}}}async loadOne(e){try{const t=/^https?:\/\//i.test(e)?e:`./${e.replace(/^\/+/,"")}`,n=await this.loader.loadAsync(t);return n.scene.traverse(i=>{i.isMesh&&(i.castShadow=!0,i.receiveShadow=!0)}),n.scene}catch{return null}}getTrapClone(e,t=1.9){const n=this.trapCache.get(e);return n?this.normalizeClone(n,t):null}getEnemyClone(e,t=2){const n=this.enemyCache.get(e);return n?this.normalizeClone(n,t):null}normalizeClone(e,t){const n=e.clone(!0),s=new jt().setFromObject(n).getSize(new C),a=t/Math.max(.01,s.y);n.scale.setScalar(a);const o=new jt().setFromObject(n),l=o.getCenter(new C);return n.position.set(-l.x,-o.min.y,-l.z),n}}const Wo=new Dv;function ft(r,e,t=!0){const n=document.createElement("canvas");n.width=r,n.height=r;const i=n.getContext("2d");i.imageSmoothingEnabled=!0,i.imageSmoothingQuality="high",e(i,r);const s=new sg(n);return s.magFilter=Wt,s.minFilter=gn,s.generateMipmaps=!0,s.anisotropy=8,s.colorSpace=t?Dt:Ln,s.wrapS=Zn,s.wrapT=Zn,s.needsUpdate=!0,s}function Ii(r,e,t,n){r.fillStyle=t,r.fillRect(0,0,e,e);for(let i=0;i<480;i++){const s=i*73%e,a=i*137%e,o=18+i%55;r.fillStyle=i%2===0?`rgba(255,255,255,${n})`:`rgba(0,0,0,${n*1.4})`,r.fillRect(a,s,o,1)}}class Uv{constructor(){E(this,"floorMetal");E(this,"floorBump");E(this,"floorLane");E(this,"wallPanel");E(this,"wallBump");E(this,"trussMetal");E(this,"hazardStripe");E(this,"airLaneArrows");E(this,"portalSwirl");E(this,"coreEnergy");E(this,"slotBorderGround");E(this,"slotBorderWall");E(this,"slotBorderCeiling");E(this,"cryNetHex");E(this,"cryNetRipple");E(this,"spaceSky");E(this,"earthTex");E(this,"glowParticle");E(this,"contactShadow");E(this,"citySkyline");E(this,"allianceFloor");E(this,"allianceWall");E(this,"manorStoneFloor");E(this,"manorRoseWall");E(this,"moonNightSky");E(this,"tombStoneFloor");E(this,"tombRuneWall");this.floorMetal=ft(256,(e,t)=>{Ii(e,t,"#8a99ad",.032),e.strokeStyle="#334155",e.lineWidth=4,e.strokeRect(2,2,t-4,t-4),e.beginPath(),e.moveTo(t/2,0),e.lineTo(t/2,t),e.moveTo(0,t/2),e.lineTo(t,t/2),e.stroke(),e.strokeStyle="rgba(241, 245, 249, 0.35)",e.lineWidth=2;for(const n of[0,t/2])for(const i of[0,t/2]){e.strokeRect(n+6,i+6,t/2-12,t/2-12),e.strokeStyle="rgba(14, 165, 233, 0.22)",e.strokeRect(n+12,i+12,t/2-24,t/2-24),e.strokeStyle="rgba(241, 245, 249, 0.35)",e.fillStyle="rgba(51, 65, 85, 0.2)";for(let s=20;s<t/2-16;s+=16)for(let a=20;a<t/2-16;a+=16)e.save(),e.translate(n+a,i+s),e.rotate(((a+s)%32===0?1:-1)*Math.PI/4),e.fillRect(-4,-1.2,8,2.4),e.restore();e.fillStyle="#334155";for(const[s,a]of[[10,10],[t/2-10,10],[10,t/2-10],[t/2-10,t/2-10]])e.beginPath(),e.arc(n+s,i+a,2.4,0,Math.PI*2),e.fill(),e.fillStyle="#cbd5e1",e.beginPath(),e.arc(n+s-.6,i+a-.6,1.1,0,Math.PI*2),e.fill(),e.fillStyle="#334155"}}),this.floorMetal.repeat.set(10,12),this.floorBump=ft(256,(e,t)=>{e.fillStyle="#808080",e.fillRect(0,0,t,t),e.strokeStyle="#181818",e.lineWidth=5,e.strokeRect(2,2,t-4,t-4),e.beginPath(),e.moveTo(t/2,0),e.lineTo(t/2,t),e.moveTo(0,t/2),e.lineTo(t,t/2),e.stroke(),e.fillStyle="#c8c8c8";for(const n of[0,t/2])for(const i of[0,t/2])for(let s=18;s<t/2-16;s+=16)for(let a=18;a<t/2-16;a+=16)e.save(),e.translate(n+a,i+s),e.rotate(((a+s)%32===0?1:-1)*Math.PI/4),e.fillRect(-4,-1.5,8,3),e.restore()},!1),this.floorBump.repeat.set(10,12),this.floorLane=ft(256,(e,t)=>{Ii(e,t,"#9aa8ba",.03),e.fillStyle="#475569",e.fillRect(0,0,18,t),e.fillRect(t-18,0,18,t),e.fillStyle="#f97316",e.fillRect(6,0,4,t),e.fillRect(t-10,0,4,t);const n=e.createLinearGradient(14,0,34,0);n.addColorStop(0,"rgba(56, 189, 248, 0)"),n.addColorStop(.5,"rgba(14, 165, 233, 0.95)"),n.addColorStop(1,"rgba(56, 189, 248, 0)"),e.fillStyle=n,e.fillRect(14,0,20,t);const i=e.createLinearGradient(t-34,0,t-14,0);i.addColorStop(0,"rgba(56, 189, 248, 0)"),i.addColorStop(.5,"rgba(14, 165, 233, 0.95)"),i.addColorStop(1,"rgba(56, 189, 248, 0)"),e.fillStyle=i,e.fillRect(t-34,0,20,t),e.strokeStyle="#475569",e.lineWidth=4,e.beginPath(),e.moveTo(0,t/2),e.lineTo(t,t/2),e.stroke(),e.fillStyle="#64748b",e.fillRect(58,22,t-116,t-44),e.fillStyle="#334155";for(let s=32;s<t-32;s+=14)e.fillRect(66,s,t-132,6);e.strokeStyle="rgba(241, 245, 249, 0.45)",e.lineWidth=2,e.strokeRect(58,22,t-116,t-44)}),this.floorLane.repeat.set(1,5),this.wallPanel=ft(256,(e,t)=>{Ii(e,t,"#cfd8e3",.025),e.fillStyle="#475569",e.fillRect(0,0,t,26),e.fillRect(0,t-36,t,36),e.fillStyle="#f97316",e.fillRect(0,26,t,6),e.fillStyle="#1e293b",e.fillRect(0,t-40,t,4);const n=e.createLinearGradient(0,38,0,t-46);n.addColorStop(0,"#e2e8f0"),n.addColorStop(.5,"#cbd5e1"),n.addColorStop(1,"#94a3b8"),e.fillStyle=n,e.fillRect(14,38,t-28,t-84),e.strokeStyle="#475569",e.lineWidth=4,e.strokeRect(14,38,t-28,t-84),e.fillStyle="#64748b",e.fillRect(36,134,t-72,54);for(let s=142;s<184;s+=9)e.fillStyle="#334155",e.fillRect(42,s,t-84,4),e.fillStyle="rgba(241, 245, 249, 0.35)",e.fillRect(42,s+4,t-84,1);const i=e.createLinearGradient(0,96,0,114);i.addColorStop(0,"rgba(14,165,233,0)"),i.addColorStop(.5,"rgba(56,189,248,0.95)"),i.addColorStop(1,"rgba(14,165,233,0)"),e.fillStyle=i,e.fillRect(28,96,t-56,18),e.fillStyle="#f0f9ff",e.fillRect(34,103,t-68,4),e.fillStyle="#334155";for(const[s,a]of[[24,48],[t-24,48],[24,t-56],[t-24,t-56]])e.beginPath(),e.arc(s,a,3.2,0,Math.PI*2),e.fill()}),this.wallPanel.repeat.set(2,1),this.wallBump=ft(256,(e,t)=>{e.fillStyle="#909090",e.fillRect(0,0,t,t),e.fillStyle="#404040",e.fillRect(14,38,t-28,t-84),e.fillStyle="#b0b0b0",e.fillRect(20,44,t-40,t-96),e.fillStyle="#202020";for(let n=142;n<184;n+=9)e.fillRect(42,n,t-84,5)},!1),this.wallBump.repeat.set(2,1),this.trussMetal=ft(256,(e,t)=>{Ii(e,t,"#94a3b8",.03),e.fillStyle="#cbd5e1",e.fillRect(0,0,t,26),e.fillRect(0,t-26,t,26),e.fillStyle="#e2e8f0",e.fillRect(0,22,t,4),e.fillRect(0,t-26,t,4),e.strokeStyle="#64748b",e.lineWidth=16,e.beginPath(),e.moveTo(0,24),e.lineTo(t/2,t-24),e.lineTo(t,24),e.moveTo(0,t-24),e.lineTo(t/2,24),e.lineTo(t,t-24),e.stroke(),e.strokeStyle="rgba(248, 250, 252, 0.45)",e.lineWidth=3,e.beginPath(),e.moveTo(0,20),e.lineTo(t/2,t-28),e.lineTo(t,20),e.stroke()}),this.hazardStripe=ft(256,(e,t)=>{e.fillStyle="#1e293b",e.fillRect(0,0,t,t),e.fillStyle="#eab308",e.save();for(let n=-t;n<t*2;n+=64)e.beginPath(),e.moveTo(n,0),e.lineTo(n+32,0),e.lineTo(n+32-t*.65,t),e.lineTo(n-t*.65,t),e.closePath(),e.fill();e.restore();for(let n=0;n<160;n++)e.fillStyle=`rgba(15, 23, 42, ${.06+n%5*.03})`,e.fillRect(n*59%t,n*97%t,8+n%22,2)}),this.airLaneArrows=ft(256,(e,t)=>{e.clearRect(0,0,t,t);const n=e.createLinearGradient(0,0,t,0);n.addColorStop(0,"rgba(139, 92, 246, 0.45)"),n.addColorStop(.1,"rgba(30, 27, 75, 0.35)"),n.addColorStop(.9,"rgba(30, 27, 75, 0.35)"),n.addColorStop(1,"rgba(139, 92, 246, 0.45)"),e.fillStyle=n,e.fillRect(0,0,t,t),e.fillStyle="#c084fc",e.fillRect(0,0,8,t),e.fillRect(t-8,0,8,t),e.fillStyle="#7dd3fc",e.fillRect(12,0,3,t),e.fillRect(t-15,0,3,t);for(const i of[85,213]){const s=e.createLinearGradient(0,i-42,0,i+32);s.addColorStop(0,"rgba(56, 189, 248, 0.05)"),s.addColorStop(.6,"rgba(56, 189, 248, 0.9)"),s.addColorStop(1,"rgba(192, 132, 252, 0.95)"),e.strokeStyle=s,e.lineWidth=14,e.lineCap="round",e.lineJoin="round",e.beginPath(),e.moveTo(64,i-30),e.lineTo(t/2,i+28),e.lineTo(t-64,i-30),e.stroke()}}),this.airLaneArrows.repeat.set(1,8),this.portalSwirl=ft(256,(e,t)=>{e.clearRect(0,0,t,t);const n=t/2,i=t/2,s=e.createRadialGradient(n,i,4,n,i,t/2);s.addColorStop(0,"#fff1f2"),s.addColorStop(.24,"#fda4af"),s.addColorStop(.5,"#f43f5e"),s.addColorStop(.78,"#881337"),s.addColorStop(1,"rgba(15, 5, 12, 0)"),e.fillStyle=s,e.fillRect(0,0,t,t);for(let a=0;a<6;a++)e.save(),e.translate(n,i),e.rotate(a*Math.PI/3),e.strokeStyle="rgba(255, 228, 230, 0.65)",e.lineWidth=6,e.beginPath(),e.arc(28,0,48,.2,2.2),e.stroke(),e.restore()}),this.coreEnergy=ft(256,(e,t)=>{const n=e.createRadialGradient(t/2,t/2,10,t/2,t/2,t*.65);n.addColorStop(0,"#ffffff"),n.addColorStop(.3,"#7dd3fc"),n.addColorStop(.65,"#0284c7"),n.addColorStop(1,"#0c4a6e"),e.fillStyle=n,e.fillRect(0,0,t,t),e.strokeStyle="rgba(224, 242, 254, 0.4)",e.lineWidth=3;for(let i=24;i<t;i+=36)e.beginPath(),e.moveTo(0,i),e.bezierCurveTo(t*.3,i-16,t*.7,i+16,t,i),e.stroke()}),this.slotBorderGround=this.makeSlotTex("#38bdf8"),this.slotBorderWall=this.makeSlotTex("#fb7185"),this.slotBorderCeiling=this.makeSlotTex("#c084fc"),this.cryNetHex=ft(256,(e,t)=>{e.clearRect(0,0,t,t);const n=e.createRadialGradient(t/2,t/2,10,t/2,t/2,t*.5);n.addColorStop(0,"rgba(34, 211, 238, 0.38)"),n.addColorStop(.85,"rgba(56, 189, 248, 0.16)"),n.addColorStop(1,"rgba(34, 211, 238, 0)"),e.fillStyle=n,e.fillRect(0,0,t,t),e.strokeStyle="rgba(125, 211, 252, 0.85)",e.lineWidth=3;const i=24,s=i*1.5,a=i*Math.sqrt(3);for(let o=-1;o<8;o++)for(let l=-1;l<8;l++){const c=l*s+20,h=o*a+(l%2===0?0:a/2)+20;e.beginPath();for(let u=0;u<6;u++){const f=Math.PI/3*u,d=c+Math.cos(f)*i,g=h+Math.sin(f)*i;u===0?e.moveTo(d,g):e.lineTo(d,g)}e.closePath(),e.stroke()}e.strokeStyle="#67e8f9",e.lineWidth=6,e.strokeRect(8,8,t-16,t-16)}),this.cryNetRipple=ft(256,(e,t)=>{e.clearRect(0,0,t,t);const n=t/2,i=e.createRadialGradient(n,n,8,n,n,n-4);i.addColorStop(0,"rgba(56, 189, 248, 0.55)"),i.addColorStop(.6,"rgba(14, 165, 233, 0.22)"),i.addColorStop(1,"rgba(14, 165, 233, 0)"),e.fillStyle=i,e.fillRect(0,0,t,t);for(const s of[30,58,86,112])e.strokeStyle=s===112?"rgba(125, 211, 252, 0.95)":"rgba(56, 189, 248, 0.72)",e.lineWidth=s===112?5:3,e.beginPath(),e.arc(n,n,s,0,Math.PI*2),e.stroke();e.strokeStyle="rgba(186, 230, 253, 0.55)",e.lineWidth=2;for(let s=0;s<8;s++){const a=s*Math.PI/4;e.beginPath(),e.moveTo(n+Math.cos(a)*26,n+Math.sin(a)*26),e.lineTo(n+Math.cos(a)*114,n+Math.sin(a)*114),e.stroke()}}),this.spaceSky=ft(512,(e,t)=>{const n=e.createLinearGradient(0,0,0,t);n.addColorStop(0,"#020617"),n.addColorStop(.5,"#07142c"),n.addColorStop(1,"#020512"),e.fillStyle=n,e.fillRect(0,0,t,t);for(const[a,o,l,c]of[[160,180,170,"rgba(56, 189, 248, 0.14)"],[340,260,190,"rgba(99, 102, 241, 0.12)"],[240,340,150,"rgba(14, 165, 233, 0.10)"]]){const h=e.createRadialGradient(a,o,10,a,o,l);h.addColorStop(0,c),h.addColorStop(1,"rgba(0,0,0,0)"),e.fillStyle=h,e.fillRect(0,0,t,t)}let i=1337;const s=()=>(i=i*16807%2147483647,(i-1)/2147483646);for(let a=0;a<420;a++){const o=s()*t,l=s()*t,c=s(),h=c>.94?2.6:c>.72?1.7:1;e.fillStyle=c>.88?"#bae6fd":"#f8fafc",e.globalAlpha=.45+c*.55,e.beginPath(),e.arc(o,l,h*.65,0,Math.PI*2),e.fill()}e.globalAlpha=1}),this.earthTex=ft(512,(e,t)=>{const n=e.createLinearGradient(0,0,0,t);n.addColorStop(0,"#1d4ed8"),n.addColorStop(.5,"#0284c7"),n.addColorStop(1,"#1e3a8a"),e.fillStyle=n,e.fillRect(0,0,t,t);const i=[[110,165,95,62,"#15803d"],[160,210,62,48,"#4d7c0f"],[280,140,120,74,"#166534"],[335,225,86,56,"#3f6212"],[410,315,72,42,"#854d0e"],[120,300,58,72,"#15803d"],[260,465,210,38,"#e2e8f0"],[250,18,220,32,"#f1f5f9"]];for(const[o,l,c,h,u]of i)e.fillStyle=u,e.beginPath(),e.ellipse(o,l,c,h,.22,0,Math.PI*2),e.fill(),e.beginPath(),e.ellipse(o+c*.45,l-h*.2,c*.52,h*.45,-.35,0,Math.PI*2),e.fill();let s=4201;const a=()=>(s=s*16807%2147483647,(s-1)/2147483646);for(let o=0;o<42;o++){const l=a()*t,c=40+a()*(t-80),h=28+a()*75,u=8+a()*18;e.fillStyle=`rgba(248, 250, 252, ${.18+a()*.36})`,e.beginPath(),e.ellipse(l,c,h,u,(a()-.5)*.4,0,Math.PI*2),e.fill()}}),this.glowParticle=ft(64,(e,t)=>{const n=t/2,i=e.createRadialGradient(n,n,0,n,n,n);i.addColorStop(0,"rgba(255, 255, 255, 1)"),i.addColorStop(.28,"rgba(255, 255, 255, 0.85)"),i.addColorStop(.65,"rgba(255, 255, 255, 0.25)"),i.addColorStop(1,"rgba(255, 255, 255, 0)"),e.fillStyle=i,e.fillRect(0,0,t,t)}),this.contactShadow=ft(64,(e,t)=>{const n=t/2,i=e.createRadialGradient(n,n,4,n,n,n);i.addColorStop(0,"rgba(2, 6, 23, 0.62)"),i.addColorStop(.55,"rgba(2, 6, 23, 0.28)"),i.addColorStop(1,"rgba(2, 6, 23, 0)"),e.fillStyle=i,e.fillRect(0,0,t,t)}),this.citySkyline=ft(512,(e,t)=>{const n=e.createLinearGradient(0,0,0,t);n.addColorStop(0,"#040a18"),n.addColorStop(.55,"#0b1d3a"),n.addColorStop(1,"#172554"),e.fillStyle=n,e.fillRect(0,0,t,t);let i=9001;const s=()=>(i=i*16807%2147483647,(i-1)/2147483646);for(let a=0;a<65;a++)e.fillStyle=`rgba(224,242,254,${.3+s()*.6})`,e.fillRect(s()*t,s()*(t*.45),1.5,1.5);for(let a=0;a<t;a+=26){const o=20+Math.floor(s()*20),l=90+Math.floor(s()*210);e.fillStyle=s()>.5?"#0f172a":"#13213c",e.fillRect(a,t-l,o,l);for(let c=t-l+10;c<t-10;c+=12)for(let h=a+4;h<a+o-5;h+=7)s()>.48&&(e.fillStyle=s()>.2?"rgba(125,211,252,0.72)":"rgba(253,224,71,0.68)",e.fillRect(h,c,4,6))}}),this.allianceFloor=ft(256,(e,t)=>{Ii(e,t,"#25334a",.04),e.strokeStyle="#0f172a",e.lineWidth=5,e.strokeRect(2,2,t-4,t-4),e.beginPath(),e.moveTo(t/2,0),e.lineTo(t/2,t),e.moveTo(0,t/2),e.lineTo(t,t/2),e.stroke(),e.strokeStyle="rgba(56,189,248,0.22)",e.lineWidth=2,e.strokeRect(10,10,t-20,t-20)}),this.allianceFloor.repeat.set(10,12),this.allianceWall=ft(256,(e,t)=>{Ii(e,t,"#2d3f59",.038),e.fillStyle="#0f172a",e.fillRect(0,0,t,24),e.fillRect(0,t-30,t,30),e.fillStyle="#38bdf8",e.fillRect(0,24,t,4),e.fillStyle="#3b4e6b",e.fillRect(16,38,t-32,t-80),e.strokeStyle="#111827",e.lineWidth=4,e.strokeRect(16,38,t-32,t-80),e.fillStyle="#7dd3fc",e.fillRect(36,102,t-72,4)}),this.allianceWall.repeat.set(2,1),this.manorStoneFloor=ft(256,(e,t)=>{e.fillStyle="#3b3d4a",e.fillRect(0,0,t,t);let n=311;const i=()=>(n=n*16807%2147483647,(n-1)/2147483646);for(let s=0;s<4;s++){const a=s%2*32;for(let o=-1;o<5;o++){const l=o*64+a,c=s*64,h=52+Math.floor(i()*24);e.fillStyle=`rgb(${h}, ${h+2}, ${h+14})`,e.fillRect(l+2,c+2,60,60),e.strokeStyle="#1f222c",e.lineWidth=3,e.strokeRect(l+2,c+2,60,60)}}}),this.manorStoneFloor.repeat.set(10,12),this.manorRoseWall=ft(256,(e,t)=>{e.fillStyle="#47434d",e.fillRect(0,0,t,t);for(let i=0;i<8;i++){const s=i%2*32;for(let a=-1;a<5;a++)e.fillStyle=(i+a)%2===0?"#575361":"#4a4552",e.fillRect(a*64+s+2,i*32+2,60,28)}e.strokeStyle="#166534",e.lineWidth=6,e.beginPath(),e.moveTo(0,42),e.bezierCurveTo(75,110,175,25,256,86),e.moveTo(0,195),e.bezierCurveTo(90,145,165,225,256,170),e.stroke();const n=[[34,62],[88,86],[148,56],[212,74],[48,180],[116,172],[186,200],[232,178]];for(const[i,s]of n)e.fillStyle="#9f1239",e.beginPath(),e.arc(i,s,10,0,Math.PI*2),e.fill(),e.fillStyle="#fb7185",e.beginPath(),e.arc(i-2,s-2,4.5,0,Math.PI*2),e.fill()}),this.manorRoseWall.repeat.set(2,1),this.moonNightSky=ft(512,(e,t)=>{const n=e.createLinearGradient(0,0,0,t);n.addColorStop(0,"#070a1b"),n.addColorStop(.55,"#191a38"),n.addColorStop(1,"#2b192d"),e.fillStyle=n,e.fillRect(0,0,t,t);const i=e.createRadialGradient(340,145,16,340,145,110);i.addColorStop(0,"rgba(254, 249, 195, 1)"),i.addColorStop(.28,"rgba(254, 243, 199, 0.72)"),i.addColorStop(1,"rgba(254, 243, 199, 0)"),e.fillStyle=i,e.fillRect(220,25,240,240),e.fillStyle="#fefce8",e.beginPath(),e.arc(340,145,32,0,Math.PI*2),e.fill();let s=712;const a=()=>(s=s*16807%2147483647,(s-1)/2147483646);for(let o=0;o<160;o++)e.fillStyle=`rgba(254,249,195,${.3+a()*.65})`,e.fillRect(a()*t,a()*(t*.7),1.6,1.6)}),this.tombStoneFloor=ft(256,(e,t)=>{e.fillStyle="#3f382d",e.fillRect(0,0,t,t),e.strokeStyle="#1c1917",e.lineWidth=4,e.strokeRect(2,2,t-4,t-4),e.strokeRect(t/2,0,t/2,t),e.strokeRect(0,t/2,t,t/2),e.strokeStyle="rgba(217, 119, 6, 0.4)",e.lineWidth=3,e.strokeRect(18,18,t/2-36,t/2-36),e.strokeRect(t/2+18,t/2+18,t/2-36,t/2-36),e.strokeStyle="rgba(16, 185, 129, 0.25)",e.strokeRect(t/2+18,18,t/2-36,t/2-36),e.strokeRect(18,t/2+18,t/2-36,t/2-36)}),this.tombStoneFloor.repeat.set(10,12),this.tombRuneWall=ft(256,(e,t)=>{e.fillStyle="#2c2923",e.fillRect(0,0,t,t),e.fillStyle="#b45309",e.fillRect(0,22,t,6),e.fillRect(0,t-28,t,6);for(let n=1;n<7;n++)e.fillStyle="#1c1917",e.fillRect(0,n*34,t,3);e.strokeStyle="#34d399",e.lineWidth=4;for(const n of[48,128,208])e.beginPath(),e.moveTo(n,72),e.lineTo(n,178),e.moveTo(n-18,96),e.lineTo(n+18,96),e.moveTo(n-14,134),e.lineTo(n,152),e.lineTo(n+14,134),e.stroke()}),this.tombRuneWall.repeat.set(2,1)}makeSlotTex(e){return ft(128,(t,n)=>{t.clearRect(0,0,n,n),t.strokeStyle=e,t.lineWidth=6,t.lineCap="square";const i=24,s=6;t.beginPath(),t.moveTo(s,s+i),t.lineTo(s,s),t.lineTo(s+i,s),t.moveTo(n-s-i,s),t.lineTo(n-s,s),t.lineTo(n-s,s+i),t.moveTo(s,n-s-i),t.lineTo(s,n-s),t.lineTo(s+i,n-s),t.moveTo(n-s-i,n-s),t.lineTo(n-s,n-s),t.lineTo(n-s,n-s-i),t.stroke(),t.globalAlpha=.45,t.lineWidth=3,t.beginPath(),t.moveTo(n/2-10,n/2),t.lineTo(n/2+10,n/2),t.moveTo(n/2,n/2-10),t.lineTo(n/2,n/2+10),t.stroke(),t.globalAlpha=1})}updateAnimated(e){this.airLaneArrows.offset.y-=e*.72}dispose(){const e=[this.floorMetal,this.floorBump,this.floorLane,this.wallPanel,this.wallBump,this.trussMetal,this.hazardStripe,this.airLaneArrows,this.portalSwirl,this.coreEnergy,this.slotBorderGround,this.slotBorderWall,this.slotBorderCeiling,this.cryNetHex,this.cryNetRipple,this.spaceSky,this.earthTex,this.glowParticle,this.contactShadow,this.citySkyline,this.allianceFloor,this.allianceWall,this.manorStoneFloor,this.manorRoseWall,this.moonNightSky,this.tombStoneFloor,this.tombRuneWall];for(const t of e)t.dispose()}}const gs=new C,Nv=new C(0,1,0);class Bv{constructor(e,t){E(this,"group",new ot);E(this,"textures");E(this,"particles",[]);E(this,"beams",[]);E(this,"projectiles",[]);E(this,"floaters",[]);E(this,"floaterLayer");E(this,"beamGeo",new ve(1,1,1,10,1,!0));E(this,"projGeo",new rt(.24,12,10));this.floaterLayer=e,this.textures=t}spawnParticles(e,t,n,i=5.5,s=9,a=1){if(this.particles.length>260)return;const o=new ye(t);for(let l=0;l<n;l++){const c=new Bo({map:this.textures.glowParticle,color:o,transparent:!0,opacity:.95,blending:un,depthWrite:!1}),h=new vh(c);h.position.copy(e);const u=a*(.48+Math.random()*.62);h.scale.set(u,u,1),this.group.add(h);const f=Math.random()*Math.PI*2,d=i*(.35+Math.random()*.85);this.particles.push({sprite:h,mat:c,vel:new C(Math.cos(f)*d,(Math.random()*.85+.25)*i*.78,Math.sin(f)*d),life:0,maxLife:.28+Math.random()*.3,gravity:s,scale0:u})}}spawnBeam(e,t,n,i=.075,s=.12){if(this.beams.length>60)return;const a=gs.subVectors(t,e),o=a.length();if(o<.05)return;const l=e.clone().addScaledVector(a,.5),c=new kn().setFromUnitVectors(Nv,a.clone().normalize()),h=new Ae({color:16777215,transparent:!0,opacity:.95,blending:un,depthWrite:!1}),u=new L(this.beamGeo,h);u.position.copy(l),u.scale.set(i*.55,o,i*.55),u.quaternion.copy(c),this.group.add(u);const f=new Ae({color:new ye(n),transparent:!0,opacity:.58,blending:un,depthWrite:!1}),d=new L(this.beamGeo,f);d.position.copy(l),d.scale.set(i*1.9,o,i*1.9),d.quaternion.copy(c),this.group.add(d),this.beams.push({mesh:u,outerMesh:d,mat:h,outerMat:f,life:0,maxLife:s})}spawnProjectile(e){const t=new C().subVectors(e.to,e.from).normalize(),n=new Ae({color:new ye(e.color)}),i=new L(this.projGeo,n);i.position.copy(e.from);const s=e.scale??1;i.scale.set(s*.9,s*.9,s*1.65),i.lookAt(e.to),this.group.add(i);const a=e.from.distanceTo(e.to),o={mesh:i,pos:e.from.clone(),vel:t.multiplyScalar(e.speed),life:a/Math.max(1,e.speed),isEnemy:!!e.isEnemy,damage:e.damage??0,splashRadius:e.splashRadius??0,targetPos:e.to.clone(),onHit:e.onHit};return this.projectiles.push(o),o}removeProjectile(e){const t=this.projectiles[e];t&&(this.group.remove(t.mesh),t.mesh.material.dispose(),this.projectiles.splice(e,1))}spawnFloater(e,t,n="normal"){this.floaters.length>42&&this.floaters.shift()?.el.remove();const i=document.createElement("div");i.className=`dmg-floater ${n}`,i.textContent=t,this.floaterLayer.appendChild(i),this.floaters.push({el:i,worldPos:e.clone().add(new C((Math.random()-.5)*.5,.3,(Math.random()-.5)*.5)),life:0,maxLife:n==="gold"?.85:.65,vy:n==="crit"?2.6:1.7})}update(e,t,n){for(let a=this.particles.length-1;a>=0;a--){const o=this.particles[a];if(o.life+=e,o.life>=o.maxLife){this.group.remove(o.sprite),o.mat.dispose(),this.particles.splice(a,1);continue}o.vel.y-=o.gravity*e,o.sprite.position.addScaledVector(o.vel,e);const l=o.life/o.maxLife;o.mat.opacity=(1-l)*.95;const c=o.scale0*(1+l*.55);o.sprite.scale.set(c,c,1)}for(let a=this.beams.length-1;a>=0;a--){const o=this.beams[a];if(o.life+=e,o.life>=o.maxLife){this.group.remove(o.mesh),this.group.remove(o.outerMesh),o.mat.dispose(),o.outerMat.dispose(),this.beams.splice(a,1);continue}const l=1-o.life/o.maxLife;o.mat.opacity=l*.95,o.outerMat.opacity=l*.55}for(let a=this.projectiles.length-1;a>=0;a--){const o=this.projectiles[a];o.life-=e,o.pos.addScaledVector(o.vel,e),o.mesh.position.copy(o.pos),o.life<=0&&(o.isEnemy?n?.(o):o.onHit?.(),this.removeProjectile(a))}const i=window.innerWidth,s=window.innerHeight;for(let a=this.floaters.length-1;a>=0;a--){const o=this.floaters[a];if(o.life+=e,o.life>=o.maxLife){o.el.remove(),this.floaters.splice(a,1);continue}if(o.worldPos.y+=o.vy*e,gs.copy(o.worldPos).project(t),gs.z>1)o.el.style.display="none";else{const l=(gs.x*.5+.5)*i,c=(-gs.y*.5+.5)*s;o.el.style.display="block",o.el.style.left=`${l}px`,o.el.style.top=`${c}px`,o.el.style.opacity=`${1-o.life/o.maxLife}`}}}clear(){for(const e of this.particles)this.group.remove(e.sprite),e.mat.dispose();this.particles=[];for(const e of this.beams)this.group.remove(e.mesh),this.group.remove(e.outerMesh),e.mat.dispose(),e.outerMat.dispose();this.beams=[];for(const e of this.projectiles)this.group.remove(e.mesh),e.mesh.material.dispose();this.projectiles.length=0;for(const e of this.floaters)e.el.remove();this.floaters=[]}}const Cr={cyborg:{type:"cyborg",name:"赛博格苦工",maxHp:115,speed:3.1,gold:42,coreDamage:5,trapDamage:24,attackRate:1,isAir:!1,isHeavy:!1,radius:.65,height:1.95,headY:1.68,color:"#64748b",accentColor:"#f43f5e",ultCharge:2.8,score:20},hound:{type:"hound",name:"机械疾行狗",maxHp:78,speed:5.5,gold:46,coreDamage:5,trapDamage:20,attackRate:1.4,isAir:!1,isHeavy:!1,radius:.55,height:1.05,headY:.78,color:"#475569",accentColor:"#fb923c",ultCharge:3.2,score:28},heavy:{type:"heavy",name:"盾剑赛博格",maxHp:460,speed:2.1,gold:95,coreDamage:10,trapDamage:58,attackRate:.78,isAir:!1,isHeavy:!0,radius:.9,height:2.45,headY:2.08,color:"#334155",accentColor:"#38bdf8",ultCharge:6,score:65},hammer:{type:"hammer",name:"大铁锤赛博格",maxHp:880,speed:1.85,gold:165,coreDamage:14,trapDamage:128,attackRate:.58,isAir:!1,isHeavy:!0,radius:1.05,height:2.85,headY:2.45,color:"#1e293b",accentColor:"#ef4444",ultCharge:10,score:110},bomber:{type:"bomber",name:"自爆苦工",maxHp:170,speed:4.5,gold:88,coreDamage:12,trapDamage:480,attackRate:1,isAir:!1,isHeavy:!1,radius:.72,height:1.65,headY:1.38,color:"#7f1d1d",accentColor:"#facc15",ultCharge:6.5,score:85},emp:{type:"emp",name:"武装双刀(猴子)",maxHp:390,speed:2.9,gold:120,coreDamage:8,trapDamage:44,attackRate:1.15,isAir:!1,isHeavy:!1,radius:.82,height:2.25,headY:1.92,color:"#1e293b",accentColor:"#f43f5e",ultCharge:8,score:95},fighter:{type:"fighter",name:"空间站飞碟",maxHp:210,speed:5.2,gold:78,coreDamage:8,trapDamage:0,attackRate:0,isAir:!0,isHeavy:!1,radius:1.1,height:.9,headY:.45,color:"#cbd5e1",accentColor:"#f43f5e",ultCharge:5.5,score:70},gunship:{type:"gunship",name:"太空攻击战舰",maxHp:760,speed:2.7,gold:185,coreDamage:16,trapDamage:105,attackRate:.35,isAir:!0,isHeavy:!0,radius:1.75,height:1.4,headY:.7,color:"#475569",accentColor:"#fb7185",ultCharge:12,score:150},boss:{type:"boss",name:"机械先锋·领主",maxHp:19500,speed:1.25,gold:2e3,coreDamage:100,trapDamage:260,attackRate:.5,isAir:!1,isHeavy:!0,radius:2.1,height:5.4,headY:4.5,color:"#1f2937",accentColor:"#f43f5e",ultCharge:100,score:3e3}},Ot=24,on=30,ur=10.2,Ec=8.2;function Fv(r,e,t,n){let i=0;for(const s of n.ramps)if(r>=s.minX&&r<=s.maxX){const a=Math.min(s.zStart,s.zEnd),o=Math.max(s.zStart,s.zEnd);if(e>=a&&e<=o){const l=(e-s.zStart)/Math.max(.001,s.zEnd-s.zStart),c=s.yStart+l*(s.yEnd-s.yStart);c>i&&(i=c)}}for(const s of n.walkables)r>=s.minX&&r<=s.maxX&&e>=s.minZ&&e<=s.maxZ&&(t>=s.y-1.9||i>=s.y-1.9)&&s.y>i&&(i=s.y);return i}function Ov(r,e,t){r.x=vn.clamp(r.x,-Ot+1,Ot-1),r.z=vn.clamp(r.z,-on+1,on-1);const i=.6;for(const s of t.solids)if(!(r.y+1.6<=s.minY||r.y>=s.maxY)&&r.x>s.minX-i&&r.x<s.maxX+i&&r.z>s.minZ-i&&r.z<s.maxZ+i){const a=Math.abs(r.x-(s.minX-i)),o=Math.abs(s.maxX+i-r.x),l=Math.abs(r.z-(s.minZ-i)),c=Math.abs(s.maxZ+i-r.z),h=Math.min(a,o,l,c);h===a?r.x=s.minX-i:h===o?r.x=s.maxX+i:h===l?r.z=s.minZ-i:r.z=s.maxZ+i}for(const s of t.walkables)r.x>=s.minX&&r.x<=s.maxX&&r.z>=s.minZ&&r.z<=s.maxZ&&e.y<s.y-1.6&&(t.ramps.some(l=>r.x>=l.minX&&r.x<=l.maxX&&r.z>=Math.min(l.zStart,l.zEnd)-.5&&r.z<=Math.max(l.zStart,l.zEnd)+.5)||(r.x=e.x,r.z=e.z))}function kv(r,e,t){const n=Math.max(0,e);let i=0;const s=new C(0,0,1);for(let a=1;a<r.length;a++){const o=r[a-1],l=r[a],c=o.distanceTo(l);if(!(c<=1e-4)){if(s.subVectors(l,o).divideScalar(c),i+c>=n){const h=(n-i)/c;return t.lerpVectors(o,l,h),{done:!1,tangent:s}}i+=c}}return t.copy(r[r.length-1]),{done:!0,tangent:s}}function Ih(r,e){const t=Cr[r],n=new ot,i=[],s=new Re({color:new ye(t.color),roughness:.44,metalness:.58}),a=new Re({color:1976635,roughness:.52,metalness:.55}),o=new Re({color:13358561,roughness:.24,metalness:.85}),l=new Re({color:new ye(t.accentColor),emissive:new ye(t.accentColor),emissiveIntensity:1.45,roughness:.2}),c=new Re({color:3718648,emissive:165063,emissiveIntensity:1.2,roughness:.15});if(!t.isAir){const y=new L(new Nt(t.radius*3.1,t.radius*3.1),new Ae({map:e.contactShadow,transparent:!0,depthWrite:!1}));y.rotation.x=-Math.PI/2,y.position.y=.03,n.add(y)}let h,u,f;const d=Wo.getEnemyClone(r,t.height);if(d)n.add(d),h=new L(new ae(.1,.1,.1),new Ae({visible:!1})),u=new L(new ae(.4,.4,.4),new Ae({visible:!1})),u.position.y=t.headY,u.userData.isHead=!0,n.add(h,u);else if(r==="hound"){h=new L(new ve(.28,.34,1.15,12),s),h.rotation.x=Math.PI/2,h.position.y=.58,n.add(h),u=new L(new Bn(.26,.56,10),s),u.rotation.x=Math.PI/2,u.position.set(0,.72,.72),u.userData.isHead=!0,n.add(u);for(const y of[-.12,.12]){const x=new L(new rt(.06,8,8),l);x.position.set(y,.78,.82),n.add(x)}for(const[y,x]of[[-.24,.36],[.24,.36],[-.24,-.36],[.24,-.36]]){const T=new L(new ve(.07,.05,.48,8),o);T.position.set(y,.24,x),n.add(T),i.push(T)}}else if(r==="fighter"){h=new L(new ve(.85,1.38,.42,24),o),n.add(h);const y=new L(new ve(1.32,.65,.28,24),a);y.position.y=-.32,n.add(y);const x=new L(new Rt(1.12,.08,8,24),l);x.rotation.x=Math.PI/2,x.position.y=-.18,n.add(x),u=new L(new rt(.56,18,12,0,Math.PI*2,0,Math.PI/2),l),u.position.y=.18,u.userData.isHead=!0,n.add(u)}else if(r==="gunship"){h=new L(new ve(.95,1.18,3.3,16),s),h.rotation.x=Math.PI/2,h.scale.set(1.25,1,.65),n.add(h);const y=new L(new ae(4.6,.22,1.3),o);y.position.set(0,.08,-.25),n.add(y);for(const x of[-1.85,1.85]){const T=new L(new ve(.32,.36,1.7,12),a);T.rotation.x=Math.PI/2,T.position.set(x,-.16,-.1),n.add(T);const I=new L(new rt(.28,12,8),l);I.position.set(x,-.16,-.98),n.add(I)}u=new L(new rt(.56,16,12),c),u.scale.set(1.1,.62,1.35),u.position.set(0,.16,1.28),u.userData.isHead=!0,n.add(u)}else if(r==="boss"){h=new L(new ve(1.48,1.18,2.4,12),s),h.position.y=2.95,n.add(h);const y=new L(new ae(2.75,1.7,1.4),a);y.position.set(0,3.1,.32),n.add(y);for(const I of[-1,1]){const R=new L(new rt(.92,16,12),o);R.scale.set(1,.85,1.15),R.position.set(I*2,3.88,0),n.add(R);const S=new L(new ve(.38,.46,2.15,12),a);if(S.position.set(I*2.08,2.25,.18),I===1){const N=new L(new ve(.14,.14,2.6,10),o);N.rotation.x=Math.PI/2,N.position.set(0,-1.05,.9);const _=new L(new ve(.65,.65,1.45,8),l);_.rotation.z=Math.PI/2,_.position.set(0,-1.05,2.05),S.add(N,_)}else{const N=new L(new ve(.38,.42,1.9,10),o);N.rotation.x=Math.PI/2,N.position.set(0,-.85,1.15);const _=new L(new ve(.4,.4,.25,10),l);_.rotation.x=Math.PI/2,_.position.set(0,-.85,2.1),S.add(N,_)}n.add(S),i.push(S);const P=new L(new ve(.46,.56,1.75,12),a);P.position.set(I*.88,.88,0),n.add(P),i.push(P)}u=new L(new rt(.68,16,12),a),u.position.set(0,4.65,.15),u.userData.isHead=!0,n.add(u);const x=new L(new ae(.96,.24,.35),l);x.position.set(0,4.68,.65),n.add(x),f=new L(new rt(.68,20,14),new Ae({color:16436245})),f.position.set(0,3.05,1.16),f.userData.isWeakSpot=!0,n.add(f);const T=new L(new Rt(.84,.08,10,28),o);T.position.set(0,3.05,1.02),n.add(T)}else{const y=r==="hammer"?1.42:r==="heavy"?1.24:r==="emp"?1.05:r==="bomber"?.96:.98,x=r==="cyborg"||r==="bomber"?.28:.08;h=new L(new ve(.36*y,.28*y,.92*y,12),s),h.position.y=1.08*y,h.rotation.x=x,n.add(h);const T=new L(new ae(.66*y,.54*y,.42*y),a);T.position.set(0,1.24*y,(r==="cyborg"||r==="bomber"?.14:.06)*y),T.rotation.x=x,n.add(T);for(const R of[-1,1]){const S=new L(new rt(.2*y,10,8),o);S.position.set(R*.42*y,1.42*y,(x>.2?.18:0)*y),n.add(S);const P=new L(new ve(.09*y,.08*y,.65*y,8),a);P.position.set(R*.46*y,1.08*y,.2*y),P.rotation.x=-.55,n.add(P);const N=new L(new ve(.13*y,.11*y,.72*y,10),a);N.position.set(R*.2*y,.36*y,0),n.add(N),i.push(N)}u=new L(new rt(.24*y,14,10),a),u.position.set(0,(x>.2?1.68:1.8)*y,(x>.2?.26:.04)*y),u.userData.isHead=!0,n.add(u);const I=new L(new ae(.36*y,.1*y,.16*y),l);if(I.position.set(0,u.position.y+.02,u.position.z+.2*y),n.add(I),r==="cyborg"){const R=new L(new ve(.36,.36,.06,16),o);R.rotation.z=Math.PI/2,R.position.set(.55,1.02,.56),n.add(R)}else if(r==="heavy"){const R=new L(new ae(.88,1.48,.16),a);R.position.set(-.56,1.15,.58);const S=new L(new ae(.96,1.56,.08),c);S.position.set(-.56,1.15,.64);const P=new L(new ae(.12,.14,1.45),o);P.position.set(.62,1.25,.8),n.add(R,S,P)}else if(r==="hammer"){const R=new L(new ve(.055,.055,1.9,8),o);R.rotation.x=Math.PI/2,R.position.set(.75,1.45,.62);const S=new L(new ve(.36,.36,.82,8),l);S.rotation.z=Math.PI/2,S.position.set(.75,1.45,1.5),n.add(R,S)}else if(r==="bomber"){const R=new L(new ve(.3,.3,.82,14),l);R.position.set(0,1.22,-.32),n.add(R)}else if(r==="emp")for(const R of[-1,1]){const S=new L(new ae(.09,.12,1.25),l);S.position.set(R*.54,1.05,.68),S.rotation.y=R*-.18,n.add(S)}}const g=t.isAir?1.2:t.height+.42,v=r==="boss"?4.2:t.isHeavy?1.65:1.1,p=new L(new Nt(v,.15),new Ae({color:593174,side:vt}));p.position.set(0,g,0),n.add(p);const m=new L(new Nt(v-.06,.095),new Ae({color:t.isAir?3718648:16007006,side:vt}));return m.position.set(0,g,.02),n.add(m),n.traverse(y=>{const x=y;x.isMesh&&x!==p&&x!==m&&(x.material?.transparent||(x.castShadow=!0))}),{root:n,bodyMesh:h,headMesh:u,weakSpot:f,legs:i,hpBg:p,hpFill:m,baseMat:s,accentMat:l}}let zv=1;const Ac=new C;class Hv{constructor(e,t,n,i){E(this,"group",new ot);E(this,"enemies",[]);E(this,"textures");E(this,"effects");E(this,"audio");E(this,"mapBuilder");this.textures=e,this.effects=t,this.audio=n,this.mapBuilder=i}setMapBuilder(e){this.mapBuilder=e}spawnEnemy(e,t,n){const i=Cr[e],s=this.mapBuilder.blueprint,a=e==="boss"?s.paths.boss:s.paths[t]??s.paths.left,o=Ih(e,this.textures),l=Math.round(i.maxHp*n),c=a[0].clone();o.root.position.copy(c),this.group.add(o.root);const h={uid:`en_${zv++}`,type:e,cfg:i,hp:l,maxHp:l,path:a,pathProgress:0,position:c,visual:o,animTime:Math.random()*6,attackCooldown:.4,hitFlashTimer:0,slowTimer:0,freezeTimer:0,weakenTimer:0,bountyBonus:0,poisonTimer:0,poisonDps:0,bomberPrimed:!1,bomberTimer:0,empCooldown:3.5,bossSlamTimer:9,bossSlamWarning:!1,bossSlamPos:new C,bossSummonTimer:16,bossChargeTimer:22,bossCharging:!1,bossChargeDmgTaken:0,bossStunTimer:0};return o.root.traverse(u=>{u.userData.enemyUid=h.uid}),this.enemies.push(h),h}getActiveBoss(){return this.enemies.find(e=>e.type==="boss")??null}removeEnemy(e){const t=this.enemies.indexOf(e);t!==-1&&this.enemies.splice(t,1),this.group.remove(e.visual.root),e.type==="boss"&&this.mapBuilder.setBossDangerRing(!1)}update(e,t,n,i,s,a,o,l,c,h,u){for(let f=this.enemies.length-1;f>=0;f--){const d=this.enemies[f];if(!d||d.hp<=0)continue;if(d.slowTimer>0&&(d.slowTimer-=e),d.freezeTimer>0&&(d.freezeTimer-=e),d.weakenTimer>0&&(d.weakenTimer-=e),d.bossStunTimer>0&&(d.bossStunTimer-=e),d.poisonTimer>0&&(d.poisonTimer-=e,d.hp-=d.poisonDps*e,Math.random()<e*4&&this.effects.spawnParticles(d.position.clone().add(new C(0,1,0)),"#4ade80",1,1.5,-1,.7),d.hp<=0)){h(d);continue}d.hitFlashTimer>0?(d.hitFlashTimer-=e,d.visual.baseMat.emissive.setHex(16777215),d.visual.baseMat.emissiveIntensity=.85):(d.visual.baseMat.emissive.setHex(d.freezeTimer>0?2282478:0),d.visual.baseMat.emissiveIntensity=d.freezeTimer>0?.5:0),d.visual.hpBg.lookAt(n.position),d.visual.hpFill.lookAt(n.position);const g=Math.max(.01,d.hp/d.maxHp);if(d.visual.hpFill.scale.x=g,d.type==="bomber"){const y=i.traps.find(T=>T.slot.surface!=="ceiling"&&T.position.distanceTo(d.position)<=3.4),x=!t.isDead&&s.distanceTo(d.position)<=3.2;if((y||x)&&!d.bomberPrimed&&(d.bomberPrimed=!0,d.bomberTimer=.65,this.audio.playAlert()),d.bomberPrimed){if(d.bomberTimer-=e,d.visual.accentMat.color.setHex(Math.floor(d.bomberTimer*18)%2===0?16777215:16007006),d.bomberTimer<=0){this.audio.playExplosion(!0),this.effects.spawnParticles(d.position.clone().add(new C(0,1,0)),"#f97316",24,9,10,1.4);for(const T of[...i.traps])T.position.distanceTo(d.position)<=5.2&&i.damageTrap(T,d.cfg.trapDamage,t);!t.isDead&&s.distanceTo(d.position)<=5.5&&c(32),this.removeEnemy(d);continue}continue}}if(d.type==="emp"&&(d.empCooldown-=e,d.empCooldown<=0)){d.empCooldown=6.2,this.effects.spawnParticles(d.position.clone().add(new C(0,1.4,0)),"#38bdf8",14,7,1);for(const y of i.traps)!y.immuneToEmp&&y.position.distanceTo(d.position)<=7.5&&(y.empTimer=Math.max(y.empTimer,2.5))}if(d.type==="gunship"&&(d.attackCooldown-=e,d.attackCooldown<=0)){const y=i.traps.find(x=>x.trapId==="skysam"&&x.position.distanceTo(d.position)<=28);if(y){d.attackCooldown=1/Math.max(.1,d.cfg.attackRate);const x=y.position.clone();this.effects.spawnProjectile({from:d.position.clone(),to:x,speed:14,color:"#fb7185",isEnemy:!0,damage:d.cfg.trapDamage,scale:1.4})}}if(d.type==="boss"){if(d.bossStunTimer>0){d.visual.weakSpot?.scale.setScalar(1.3);continue}if(d.bossCharging){d.bossChargeTimer-=e;const y=1.2+Math.sin(d.bossChargeTimer*18)*.35;d.visual.weakSpot?.scale.setScalar(y),d.bossChargeDmgTaken>=950?(d.bossCharging=!1,d.bossStunTimer=4.5,d.bossChargeTimer=24,u("✓ 成功打断 BOSS 蓄力！BOSS 进入眩晕易伤状态！"),this.audio.playUpgrade()):d.bossChargeTimer<=0&&(d.bossCharging=!1,d.bossChargeTimer=24,l(18),u("✗ 未能打断！BOSS 能量光束重创基地核心 (-18 HP)！",!0),this.effects.spawnBeam(d.position.clone().add(new C(0,3,0)),this.mapBuilder.blueprint.corePos.clone().add(new C(0,3.5,0)),"#f43f5e",.45,.5))}else d.bossChargeTimer-=e,d.bossChargeTimer<=0&&(d.bossCharging=!0,d.bossChargeTimer=6,d.bossChargeDmgTaken=0,u("⚠ BOSS 胸口核心蓄力中！快用步枪集火发光弱点打断！",!0),this.audio.playAlert());if(d.bossSlamWarning){d.bossSlamTimer-=e;const y=1-Math.max(0,d.bossSlamTimer/2.2);if(this.mapBuilder.setBossDangerRing(!0,d.bossSlamPos,y),d.bossSlamTimer<=0){d.bossSlamWarning=!1,this.mapBuilder.setBossDangerRing(!1),this.audio.playExplosion(!0),this.effects.spawnParticles(d.bossSlamPos,"#f43f5e",28,10,12,1.5);for(const x of[...i.traps])x.slot.surface==="ground"&&x.position.distanceTo(d.bossSlamPos)<=6&&i.damageTrap(x,460,t);!t.isDead&&s.distanceTo(d.bossSlamPos)<=6&&c(35),d.bossSlamTimer=10.5}}else if(d.bossSlamTimer-=e,d.bossSlamTimer<=0){const y=i.traps.find(x=>x.slot.surface==="ground"&&x.position.distanceTo(d.position)<=10);y?(d.bossSlamWarning=!0,d.bossSlamTimer=2.2,d.bossSlamPos.copy(y.position),this.audio.playAlert()):d.bossSlamTimer=3}d.bossSummonTimer-=e,d.bossSummonTimer<=0&&(d.bossSummonTimer=20,this.spawnEnemy("fighter","air",o*.85),this.spawnEnemy("fighter","air",o*.85))}let v=null;if(!d.cfg.isAir){let y=1/0;for(const x of i.traps){if(x.trapId!=="aegis88"||Math.abs(x.position.y-d.position.y)>2.2)continue;const T=x.position.distanceTo(d.position);T<=d.cfg.radius+1.95&&T<y&&(y=T,v=x)}}if(v){if(d.attackCooldown-=e*(d.slowTimer>0?.65:1),d.attackCooldown<=0&&(d.attackCooldown=1/Math.max(.2,d.cfg.attackRate),i.damageTrap(v,d.cfg.trapDamage,t),this.effects.spawnParticles(v.position.clone().add(new C(0,1.2,0)),"#facc15",5,3,6),t.trapBranches.aegis88==="B"&&(d.hp-=28,d.hp<=0))){h(d);continue}continue}if(d.freezeTimer<=0){const y=d.slowTimer>0?.55:1;d.pathProgress+=d.cfg.speed*a*y*e}const p=kv(d.path,d.pathProgress,Ac);d.position.copy(Ac),d.visual.root.position.copy(d.position);const m=Math.atan2(p.tangent.x,p.tangent.z);d.visual.root.rotation.y=m,d.visual.legs.length>0&&d.freezeTimer<=0?(d.animTime+=e*d.cfg.speed*2.2,d.visual.legs.forEach((y,x)=>{y.rotation.x=Math.sin(d.animTime+(x%2===0?0:Math.PI))*.45})):d.cfg.isAir&&(d.animTime+=e*4,d.visual.root.position.y+=Math.sin(d.animTime)*.25),p.done&&(l(d.cfg.coreDamage),this.removeEnemy(d))}}clear(){for(const e of this.enemies)this.group.remove(e.visual.root);this.enemies.length=0,this.mapBuilder.setBossDangerRing(!1)}}class Gv{constructor(e,t,n,i){E(this,"position",new C);E(this,"velocityY",0);E(this,"onGround",!0);E(this,"yaw",0);E(this,"pitch",0);E(this,"fireCooldown",0);E(this,"bobTime",0);E(this,"recoil",0);E(this,"viewModelGroup",new ot);E(this,"gunMeshes");E(this,"muzzleLight");E(this,"muzzleTimer",0);E(this,"audio");E(this,"effects");E(this,"raycaster",new wh);this.audio=t,this.effects=n,this.gunMeshes={1:this.buildRifleMesh(),2:this.buildShotgunMesh(),3:this.buildToolMesh()},this.viewModelGroup.add(this.gunMeshes[1],this.gunMeshes[2],this.gunMeshes[3]),this.viewModelGroup.position.set(.4,-.32,-.66),this.muzzleLight=new vh(new Bo({map:i.glowParticle,color:16638023,transparent:!0,blending:un,depthWrite:!1})),this.muzzleLight.scale.set(.46,.46,1),this.muzzleLight.position.set(0,.05,-.82),this.muzzleLight.visible=!1,this.viewModelGroup.add(this.muzzleLight),e.add(this.viewModelGroup),this.reset()}buildRifleMesh(){const e=new ot,t=new Re({color:1120295,roughness:.34,metalness:.78}),n=new Re({color:4674921,roughness:.26,metalness:.86}),i=new Re({color:1096065,emissive:366185,emissiveIntensity:1.65,roughness:.16}),s=new L(new ae(.13,.18,.92),t),a=new L(new ae(.16,.08,.56),n);a.position.set(0,.06,-.2);const o=new L(new ve(.028,.036,.85,14),n);o.rotation.x=Math.PI/2,o.position.set(0,.035,-.74);const l=new L(new ve(.044,.038,.16,12),t);l.rotation.x=Math.PI/2,l.position.set(0,.035,-1.16);for(const d of[-.08,.08]){const g=new L(new ae(.016,.034,.62),i);g.position.set(d,.02,-.2);const v=new L(new ae(.05,.02,.32),i);v.position.set(d*1.35,.08,-.26),v.rotation.z=d>0?-.35:.35,e.add(g,v)}const c=new L(new ae(.025,.09,.34),i);c.position.set(0,-.055,-.9),c.rotation.x=-.18;const h=new L(new ve(.044,.04,.38,16),t);h.rotation.x=Math.PI/2,h.position.set(0,.165,-.05);const u=new L(new ve(.036,.036,.02,16),i);u.rotation.x=Math.PI/2,u.position.set(0,.165,-.24);const f=new L(new ae(.065,.24,.13),n);return f.position.set(0,-.17,-.06),f.rotation.x=.22,e.add(s,a,o,l,c,h,u,f),e}buildShotgunMesh(){const e=new ot,t=new Re({color:8330525,roughness:.35,metalness:.62}),n=new Re({color:16096779,roughness:.22,metalness:.92}),i=new Re({color:2042167,roughness:.4,metalness:.72}),s=new Re({color:16347926,emissive:15357964,emissiveIntensity:1.75,roughness:.15}),a=new L(new ae(.22,.22,.8),t),o=new L(new ae(.14,.05,.74),n);o.position.set(0,.13,-.1);for(const f of[-.048,.048]){const d=new L(new ve(.046,.048,.68,14),n);d.rotation.x=Math.PI/2,d.position.set(f,.045,-.62),e.add(d)}const l=new L(new ae(.24,.18,.28),n);l.position.set(0,.07,-.78);const c=new L(new ae(.2,.07,.24),t);c.position.set(0,-.05,-.82),c.rotation.x=.28;for(const f of[-.085,.085]){const d=new L(new Bn(.025,.2,6),n);d.position.set(f,.2,-.64),d.rotation.x=-.65;const g=new L(new rt(.022,8,8),s);g.position.set(f*1.15,.1,-.84),e.add(d,g)}const h=new L(new ve(.11,.11,.18,14),i);h.rotation.z=Math.PI/2,h.position.set(0,-.14,-.12);const u=new L(new ve(.055,.055,.3,12),s);return u.rotation.x=Math.PI/2,u.position.set(0,-.06,-.45),e.add(a,o,l,c,h,u),e}buildToolMesh(){const e=new ot,t=new Re({color:14870768,roughness:.32,metalness:.38}),n=new Re({color:165063,roughness:.3,metalness:.55}),i=new Ae({color:3718648,transparent:!0,opacity:.85}),s=new Re({color:4906624,emissive:2278750,emissiveIntensity:1.5,roughness:.15}),a=new L(new ae(.18,.16,.52),t),o=new L(new ae(.03,.12,.4),n);o.position.set(-.1,0,-.04);const l=new L(new ae(.03,.12,.4),n);l.position.set(.1,0,-.04);const c=new L(new Nt(.22,.13),i);c.position.set(0,.16,-.02),c.rotation.x=-.55;const h=new L(new Rt(.1,.02,10,20),n);h.position.set(0,.01,-.34);const u=new L(new rt(.068,16,12),s);return u.position.set(0,.01,-.36),e.add(a,o,l,c,h,u),e}reset(e){e?this.position.copy(e):this.position.set(0,0,17),this.velocityY=0,this.onGround=!0,this.yaw=0,this.pitch=.02,this.fireCooldown=0,this.recoil=0}setWeaponVisible(e,t){this.viewModelGroup.visible=t,this.gunMeshes[1].visible=e===1,this.gunMeshes[2].visible=e===2,this.gunMeshes[3].visible=e===3}updateFps(e,t,n,i,s){if(t.isPointerLocked&&!i.isDead){const{dx:g,dy:v}=t.consumeMouseDelta(),p=.0022;this.yaw-=g*p,this.pitch=vn.clamp(this.pitch-v*p,-1.35,1.35)}else t.consumeMouseDelta();const a=new C(-Math.sin(this.yaw),0,-Math.cos(this.yaw)),o=new C(Math.cos(this.yaw),0,-Math.sin(this.yaw)),l=this.position.clone(),c=new C;i.isDead||(t.keys.has("KeyW")&&c.add(a),t.keys.has("KeyS")&&c.sub(a),t.keys.has("KeyD")&&c.add(o),t.keys.has("KeyA")&&c.sub(o));const h=i.ultActive?12.2:9.8;c.lengthSq()>.01&&(c.normalize().multiplyScalar(h*e),this.position.add(c),this.bobTime+=e*11),!i.isDead&&t.keys.has("Space")&&this.onGround&&(this.velocityY=8.4,this.onGround=!1),this.velocityY-=21*e,this.position.y+=this.velocityY*e,Ov(this.position,l,s);const u=Fv(this.position.x,this.position.z,l.y,s);this.position.y<=u&&(this.position.y=u,this.velocityY=0,this.onGround=!0),n.position.set(this.position.x,this.position.y+1.85,this.position.z),n.rotation.order="YXZ",n.rotation.y=this.yaw,n.rotation.x=this.pitch,n.rotation.z=0,this.recoil=vn.lerp(this.recoil,0,Math.min(1,e*14));const f=Math.sin(this.bobTime)*.015,d=Math.abs(Math.cos(this.bobTime))*.015;this.viewModelGroup.position.set(.42+f,-.34-d+this.recoil*.06,-.68+this.recoil*.14),this.viewModelGroup.rotation.x=this.recoil*.12,this.muzzleTimer>0?(this.muzzleTimer-=e,this.muzzleLight.visible=!0):this.muzzleLight.visible=!1,this.fireCooldown>0&&(this.fireCooldown-=e)}tryFireWeapon(e,t,n,i,s,a){if(this.fireCooldown>0||t.isDead)return!1;const o=t.ultActive?1.9:1,l=t.weaponDmgMul*(t.ultActive?1.35:1),c=[];for(const u of n)c.push(u.visual.root);const h=new C(.28,-.22,-.9).applyMatrix4(e.matrixWorld);if(t.activeWeapon===1){this.fireCooldown=.145/o,this.recoil=.5,this.muzzleTimer=.045,this.audio.playRifleShot(),this.raycaster.setFromCamera(new Me(0,0),e);const u=this.raycaster.intersectObjects(c,!0),f=this.raycaster.ray.origin.clone().addScaledVector(this.raycaster.ray.direction,65),d=new Set;let g=0;for(const v of u){const p=v.object.userData.enemyUid;if(!p||d.has(p))continue;const m=n.find(R=>R.uid===p);if(!m||m.hp<=0)continue;d.add(p),g++;const y=!!v.object.userData.isHead,x=!!v.object.userData.isWeakSpot,T=y||x,I=42*l*(T?2:1);if(s(m,I,T,x),this.effects.spawnParticles(v.point,T?"#facc15":"#34d399",5,4,5),g>=3){f.copy(v.point);break}}return this.effects.spawnBeam(h,f,t.ultActive?"#facc15":"#10b981",.048,.085),!0}if(t.activeWeapon===2){this.fireCooldown=.58/o,this.recoil=1.1,this.muzzleTimer=.075,this.audio.playShotgunShot();for(let u=0;u<7;u++){const f=new Me((Math.random()-.5)*.14,(Math.random()-.5)*.11);this.raycaster.setFromCamera(f,e);const d=this.raycaster.intersectObjects(c,!0),g=this.raycaster.ray.origin.clone().addScaledVector(this.raycaster.ray.direction,22);if(d.length>0&&d[0].distance<=22){const v=d[0];g.copy(v.point);const p=v.object.userData.enemyUid,m=n.find(y=>y.uid===p);if(m&&m.hp>0){const y=!!v.object.userData.isHead||!!v.object.userData.isWeakSpot,x=26*l*(y?1.65:1);s(m,x,y,!!v.object.userData.isWeakSpot),!m.cfg.isAir&&m.type!=="boss"&&(m.pathProgress=Math.max(0,m.pathProgress-(m.cfg.isHeavy?.35:.9))),this.effects.spawnParticles(v.point,"#fb923c",4,4,5)}}this.effects.spawnBeam(h,g,"#fb923c",.035,.09)}return!0}if(t.activeWeapon===3){this.fireCooldown=.14,this.raycaster.setFromCamera(new Me(0,0),e);const u=i.map(d=>d.visual.root),f=this.raycaster.intersectObjects(u,!0);if(f.length>0&&f[0].distance<=14){const d=f[0].object,g=i.find(v=>{let p=d;for(;p;){if(p===v.visual.root)return!0;p=p.parent}return!1});if(g&&g.hp<g.maxHp)return a(g,26),this.effects.spawnBeam(h,f[0].point,"#4ade80",.06,.12),this.audio.playRepairHum(),!0}}return!1}}function xo(r,e,t,n,i=1){const s=Mt[r],a=new ot,o=[];let l,c;const h=t==="A"?s.branches[0].color:t==="B"?s.branches[1].color:s.color,u=new Re({color:14410991,roughness:.34,metalness:.45}),f=new Re({color:1976635,roughness:.46,metalness:.68}),d=new Re({color:9741240,roughness:.25,metalness:.85}),g=new Re({color:5073724,roughness:.55,metalness:.38}),v=new Re({color:15357964,roughness:.4,metalness:.35}),p=new Re({color:new ye(h),emissive:new ye(h),emissiveIntensity:1.5,roughness:.18}),m=new Re({color:t==="B"?16436245:3718648,emissive:t==="B"?14251782:165063,emissiveIntensity:1.6,roughness:.15}),y=Wo.getTrapClone(r,s.surface==="ceiling"?1.5:1.9);if(y)a.add(y);else switch(r){case"aegis88":{const P=new L(new ve(1.12,1.48,.95,4),u);P.rotation.y=Math.PI/4,P.position.y=.48,a.add(P);const N=new L(new ve(.88,1.08,.52,4),f);N.rotation.y=Math.PI/4,N.position.y=1.18,a.add(N);for(const[Y,W]of[[-.95,-.95],[.95,-.95],[-.95,.95],[.95,.95]]){const Z=new L(new ae(.32,.72,.32),d);Z.position.set(Y,.36,W),a.add(Z)}for(let Y=0;Y<4;Y++){const W=Y*Math.PI/2,Z=new L(new ae(.75,.36,.08),m);Z.position.set(Math.sin(W)*.92,.56,Math.cos(W)*.92),Z.rotation.y=W,a.add(Z),o.push(Z)}const _=new ot;_.position.y=1.62;const M=new L(new ae(1.2,.14,.14),d),B=new L(new ae(.14,.14,1.2),d),U=new L(new rt(.28,16,12),m);U.position.y=.2,_.add(M,B,U);const z=new L(new Rt(.55,.055,8,22),m);z.rotation.x=Math.PI/2,_.add(z),a.add(_),l=_;break}case"titan98":{const P=new L(new ve(.95,1.25,.48,8),f);P.position.y=.24,a.add(P);for(const B of[-.65,.65]){const U=new L(new ae(.26,.85,.48),u);U.position.set(B,.72,0),a.add(U)}const N=new ot;N.position.y=1.22;const _=new L(new ae(1.05,.62,1.45),t==="B"?u:f);N.add(_);const M=new L(new ae(1.12,.14,.9),t==="B"?p:v);if(M.position.set(0,.34,0),N.add(M),t==="B"){const B=new L(new rt(.32,16,12),p);B.position.set(0,.1,.92),N.add(B),o.push(B);for(let U=0;U<3;U++){const z=U*Math.PI*2/3,Y=new L(new Bn(.14,1.1,6),u);Y.position.set(Math.cos(z)*.36,.1+Math.sin(z)*.36,1.05),Y.rotation.x=Math.PI/2,N.add(Y)}}else if(t==="A")for(const B of[-.32,0,.32]){const U=new L(new ve(.12,.14,1.65,12),d);U.rotation.x=Math.PI/2,U.position.set(B,.04,1.05),N.add(U);const z=new L(new ve(.14,.14,.22,12),v);z.rotation.x=Math.PI/2,z.position.set(B,.04,1.82),N.add(z),o.push(z)}else{const B=new L(new ae(.56,.36,1.45),d);B.position.set(0,.04,1),N.add(B);const U=new L(new ve(.18,.2,.3,14),p);U.rotation.x=Math.PI/2,U.position.set(0,.04,1.72),N.add(U),o.push(U)}a.add(N),l=N;break}case"flamer":{const P=new L(new ve(.85,1.08,.45,12),f);P.position.y=.22,a.add(P);const N=new Re({color:12131356,roughness:.32,metalness:.55}),_=new ot;_.position.y=.85;for(const U of[-.32,.32]){const z=new L(new ve(.22,.22,.78,14),N);z.position.set(U,.08,-.25),_.add(z)}const M=new L(new ve(.2,.14,.95,12),d);M.rotation.x=Math.PI/2,M.position.set(0,.02,.52),_.add(M);const B=new L(new rt(.18,12,10),p);B.position.set(0,.02,1.02),_.add(B),o.push(B),a.add(_),l=_;break}case"sentry":{const P=new L(new ve(.45,.65,.55,8),f);P.position.y=.28,a.add(P);for(let B=0;B<3;B++){const U=B*Math.PI*2/3,z=new L(new ae(.16,.18,.95),d);z.position.set(Math.sin(U)*.62,.12,Math.cos(U)*.62),z.rotation.y=U,a.add(z)}const N=new ot;N.position.y=.92;const _=new L(new ae(.68,.48,.86),g);N.add(_);const M=new L(new ae(.26,.36,.42),v);if(M.position.set(-.46,-.05,-.05),N.add(M),t==="A")for(let B=0;B<4;B++){const U=B*Math.PI/2,z=new L(new ve(.055,.055,1.35,8),d);z.rotation.x=Math.PI/2,z.position.set(Math.cos(U)*.12,Math.sin(U)*.12,.98),N.add(z)}else{const B=t==="B"?1.85:1.15,U=new L(new ve(.065,.08,B,10),d);U.rotation.x=Math.PI/2,U.position.set(0,.04,.45+B/2),N.add(U)}a.add(N),l=N;break}case"crynet":{const P=new L(new ve(1.18,1.32,.12,24),f);P.position.y=.06,a.add(P);for(let B=0;B<4;B++){const U=B*Math.PI/2,z=new L(new ae(.32,.18,.26),v);z.position.set(Math.sin(U)*1.15,.12,Math.cos(U)*1.15),z.rotation.y=U,a.add(z)}const N=new L(new ve(.28,.34,.18,16),p);N.position.y=.12,a.add(N);const _=new Ae({map:n.cryNetRipple,color:new ye(t==="A"?"#a855f7":"#38bdf8"),transparent:!0,opacity:.92,blending:un,depthWrite:!1}),M=new L(new Nt(2.65,2.65),_);M.rotation.x=-Math.PI/2,M.position.y=.16,a.add(M),o.push(M),l=M;break}case"skysam":{const P=new L(new ve(.76,.98,.3,12),f);P.position.y=.15,a.add(P);for(let U=0;U<4;U++){const z=U*Math.PI/2+Math.PI/4,Y=new L(new ae(.22,.22,.72),d);Y.position.set(Math.sin(z)*.85,.12,Math.cos(z)*.85),Y.rotation.y=z,a.add(Y)}const N=new L(new ve(.42,.56,.72,12),g);N.position.y=.62,a.add(N);const _=new ot;_.position.y=1.25;const M=new L(new ae(1.18,.68,1.05),g);M.rotation.x=-.35,_.add(M);const B=new Re({color:16007006,emissive:10033947,emissiveIntensity:.35});for(const U of[-.34,.34])for(const z of[-.16,.16]){const Y=new L(new ve(.14,.14,1.12,12),f);Y.rotation.x=Math.PI/2-.35,Y.position.set(U,z+.04,.08),_.add(Y);const W=new L(new Bn(.1,.28,10),B);W.rotation.x=Math.PI/2-.35,W.position.set(U,z+.26,.62),_.add(W),o.push(W)}a.add(_),l=_;break}case"wallLaser":{const P=new L(new ae(.32,2.25,2),u);a.add(P);const N=new L(new ae(.26,1.95,1.35),f),_=i>0?.2:-.2;N.position.x=_,a.add(N);for(const M of[-.6,0,.6]){const B=new L(new ve(.18,.22,.26,14),d);B.rotation.z=Math.PI/2,B.position.set(_*1.4,M,0),a.add(B);const U=new L(new rt(.14,12,10),p);U.position.set(_*1.9,M,0),a.add(U),o.push(U)}break}case"windTox":{const P=new L(new ae(.42,2.25,2.25),v);a.add(P);const N=new L(new ve(.98,.98,.48,22),f);N.rotation.z=Math.PI/2,a.add(N);const _=new ot;_.position.x=i>0?.26:-.26;const M=new L(new rt(.25,14,10),p);_.add(M),o.push(M);for(let B=0;B<6;B++){const U=B*Math.PI*2/6,z=new L(new ae(.06,.78,.26),d);z.position.set(0,Math.cos(U)*.56,Math.sin(U)*.56),z.rotation.x=U,z.rotation.y=.35,_.add(z)}a.add(_),l=_;break}case"plasmaCeil":{const P=new L(new ve(.98,.76,.55,16),u);P.position.y=-.28,a.add(P);const N=new ot;N.position.y=-1.05;const _=new L(new ve(.52,.62,1.35,14),f);_.rotation.x=Math.PI/2,N.add(_);for(const B of[.2,.55,.9]){const U=new L(new Rt(.46-B*.08,.055,10,20),p);U.position.z=B,N.add(U)}const M=new L(new rt(.36,18,14),p);M.position.set(0,0,1.15),N.add(M),o.push(M),a.add(N),l=N;break}case"qRepair":{const P=new L(new ve(.86,1.18,.42,12),u);P.position.y=.21,a.add(P);const N=new L(new Rt(.92,.075,10,28),p);N.rotation.x=Math.PI/2,N.position.y=.46,a.add(N);const _=new L(new ve(.26,.34,.72,12),f);_.position.y=.72,a.add(_);const M=new L(new rt(.38,18,14),p);if(M.position.y=1.32,a.add(M),o.push(M),l=M,t==="B"){const B=new Re({color:2282478,emissive:440020,emissiveIntensity:.42,transparent:!0,opacity:.22,roughness:.08,depthWrite:!1});c=new L(new rt(1.22,22,14),B),c.position.y=1.02,a.add(c)}break}}const x=1+(e-1)*.055;a.scale.setScalar(x);const T=s.surface==="ceiling"?-1.9:2.22,I=new L(new Nt(1.85,.18),new Ae({color:593174,side:vt}));I.position.set(0,T,0),I.visible=!1,a.add(I);const R=new L(new Nt(1.76,.12),new Ae({color:4906624,side:vt}));R.position.set(0,T,.02),R.visible=!1,a.add(R);const S=new L(new Rt(.32,.06,8,18),new Ae({color:3718648}));return S.position.set(0,T+.45,0),S.visible=!1,a.add(S),a.traverse(P=>{const N=P;N.isMesh&&N!==c&&N!==I&&N!==R&&N!==S&&(N.material?.transparent||(N.castShadow=!0,N.receiveShadow=!0))}),{root:a,turret:l,accentMeshes:o,shieldMesh:c,hpBarBg:I,hpBarFill:R,empIcon:S}}let Vv=1;class Wv{constructor(e,t,n,i){E(this,"group",new ot);E(this,"traps",[]);E(this,"textures");E(this,"slotManager");E(this,"effects");E(this,"audio");E(this,"resonanceBeams",new Map);this.textures=e,this.slotManager=t,this.effects=n,this.audio=i}placeTrap(e,t,n){if(!this.slotManager.checkCanPlace(e,t,n).ok)return null;const s=Mt[t],a=n.trapLevels[t],o=n.trapBranches[t],l=Sa(a);let c=Math.round(s.maxHp*l.hpMul);t==="aegis88"&&o==="B"&&(c=Math.round(c*1.9));const h=xo(t,a,o,this.textures,e.normal.x);h.root.position.copy(e.position),this.group.add(h.root);const u=`trap_${Vv++}`,f={uid:u,trapId:t,slot:e,position:e.position.clone(),hp:c,maxHp:c,cooldown:.25,empTimer:0,shieldedByQuantum:!1,immuneToEmp:!1,resonant:!1,arrayLinked:!1,visual:h,totalSpent:s.cost,focusStacks:0};return e.occupiedTrapUid=u,e.visualMesh.visible=!1,this.traps.push(f),n.gold-=s.cost,n.usedSlots+=s.slotsCost,this.audio.playBuild(),this.effects.spawnParticles(e.position.clone().addScaledVector(e.normal,.5),s.color,10,4.5,6),this.refreshLaserResonance(n),f}sellTrapBySlot(e,t){if(!e.occupiedTrapUid)return 0;const n=this.traps.findIndex(i=>i.uid===e.occupiedTrapUid);return n===-1?0:this.removeTrapAtIndex(n,t,!0)}removeTrapAtIndex(e,t,n){const i=this.traps[e];if(!i)return 0;const s=Mt[i.trapId];i.slot.occupiedTrapUid=null,i.slot.visualMesh.visible=!0,this.group.remove(i.visual.root),t.usedSlots=Math.max(0,t.usedSlots-s.slotsCost);let a=0;return n?(a=Math.round(i.totalSpent*t.refundRate),t.gold+=a,this.audio.playSell(),this.effects.spawnFloater(i.position.clone().add(new C(0,1.4,0)),`+${a}G`,"gold")):(this.audio.playExplosion(!0),this.effects.spawnParticles(i.position.clone().add(new C(0,.8,0)),"#fb923c",18,6.5,10,1.2)),this.traps.splice(e,1),this.refreshLaserResonance(t),a}damageTrap(e,t,n){if(e.hp<=0)return!1;let i=t;const s=n.trapBranches[e.trapId];if(e.trapId==="aegis88"&&s==="B"&&(i*=.65),e.shieldedByQuantum&&(i*=.7),e.hp-=i,e.hp<=0){const a=this.traps.indexOf(e);return a!==-1&&this.removeTrapAtIndex(a,n,!1),!0}return!1}repairTrap(e,t){if(e.hp>=e.maxHp)return 0;const n=e.hp;return e.hp=Math.min(e.maxHp,e.hp+t),e.hp-n}upgradeTrapType(e,t){const n=t.trapLevels[e];if(n>=4)return!1;const s=Mt[e].upgradeCosts[n-1];if(t.gold<s)return!1;t.gold-=s;const a=n+1;return t.trapLevels[e]=a,this.audio.playUpgrade(),this.rebuildVisualsForType(e,t),a===4&&(t.pendingBranch={trapId:e}),!0}selectBranch(e,t,n){n.trapBranches[e]=t,n.pendingBranch=null,this.audio.playUpgrade(),this.rebuildVisualsForType(e,n)}rebuildVisualsForType(e,t){const n=Mt[e],i=t.trapLevels[e],s=t.trapBranches[e],a=Sa(i);for(const o of this.traps){if(o.trapId!==e)continue;const l=o.hp/Math.max(1,o.maxHp);let c=Math.round(n.maxHp*a.hpMul);e==="aegis88"&&s==="B"&&(c=Math.round(c*1.9)),o.maxHp=c,o.hp=Math.min(c,Math.max(1,Math.round(c*l+(c-o.hp)*.25))),this.group.remove(o.visual.root),o.visual=xo(e,i,s,this.textures,o.slot.normal.x),o.visual.root.position.copy(o.position),this.group.add(o.visual.root),this.effects.spawnParticles(o.position.clone().addScaledVector(o.slot.normal,.8),n.accentColor,10,4,4)}this.refreshLaserResonance(t)}refreshLaserResonance(e){for(const n of this.resonanceBeams.values())this.group.remove(n),n.material.dispose();this.resonanceBeams.clear();for(const n of this.traps)n.resonant=!1,n.arrayLinked=!1;const t=new Set;for(const n of this.traps){if(n.trapId!=="wallLaser"||!n.slot.pairSlotId)continue;const i=[n.slot.id,n.slot.pairSlotId].sort().join("|");if(t.has(i))continue;t.add(i);const s=this.traps.find(h=>h.slot.id===n.slot.pairSlotId&&h.trapId==="wallLaser");if(!s)continue;n.resonant=!0,s.resonant=!0;const a=n.position.distanceTo(s.position),o=new ve(.06,.06,a,8),l=new Ae({color:16007006,transparent:!0,opacity:.48}),c=new L(o,l);c.position.copy(n.position).lerp(s.position,.5),c.rotation.z=Math.PI/2,this.group.add(c),this.resonanceBeams.set(i,c)}if(e?.trapBranches.aegis88==="A"){const n=this.traps.filter(i=>i.trapId==="aegis88");for(let i=0;i<n.length;i++)for(let s=i+1;s<n.length;s++){const a=n[i],o=n[s],l=a.position.distanceTo(o.position);if(l<=6.8&&Math.abs(a.position.y-o.position.y)<.8){a.arrayLinked=!0,o.arrayLinked=!0;const c=`arr_${a.uid}_${o.uid}`,h=new C().subVectors(o.position,a.position),u=new ve(.075,.075,l,8),f=new Ae({color:3718648,transparent:!0,opacity:.72}),d=new L(u,f);d.position.copy(a.position).lerp(o.position,.5).add(new C(0,1.45,0)),d.quaternion.setFromUnitVectors(new C(0,1,0),h.normalize()),this.group.add(d),this.resonanceBeams.set(c,d)}}}}update(e,t,n,i,s,a){for(const l of this.traps)l.shieldedByQuantum=!1,l.immuneToEmp=!1;for(const l of this.traps){if(l.trapId!=="qRepair"||l.empTimer>0)continue;const c=n.trapLevels.qRepair,h=n.trapBranches.qRepair,u=h==="A"?15.5:10.5,f=(18+c*12)*(h==="A"?2:1);for(const g of this.traps)g.position.distanceTo(l.position)<=u&&(h==="B"&&(g.shieldedByQuantum=!0,g.immuneToEmp=!0),g.hp<g.maxHp&&this.repairTrap(g,f*e));const d=h==="B"?14:6;for(let g=this.effects.projectiles.length-1;g>=0;g--){const v=this.effects.projectiles[g];v.isEnemy&&v.pos.distanceTo(l.position)<=d&&(this.effects.spawnBeam(l.position.clone().add(new C(0,1.3,0)),v.pos,"#22d3ee",.08,.14),this.effects.spawnParticles(v.pos,"#67e8f9",6,3.5,4),this.effects.removeProjectile(g))}}const o=n.ultActive?1.65:1;for(const l of this.traps){const c=Mt[l.trapId],h=n.trapLevels[l.trapId],u=n.trapBranches[l.trapId],f=Sa(h);if(l.hp<l.maxHp){l.visual.hpBarBg.visible=!0,l.visual.hpBarFill.visible=!0,l.visual.hpBarBg.lookAt(s.position),l.visual.hpBarFill.lookAt(s.position);const v=Math.max(.01,l.hp/l.maxHp);l.visual.hpBarFill.scale.x=v,l.visual.hpBarFill.material.color.setHex(v>.5?4906624:v>.25?16436245:16007006)}else l.visual.hpBarBg.visible=!1,l.visual.hpBarFill.visible=!1;if(l.empTimer>0){l.empTimer=Math.max(0,l.empTimer-e),l.visual.empIcon.visible=!0,l.visual.empIcon.rotation.y+=e*5;continue}else l.visual.empIcon.visible=!1;if(l.trapId==="aegis88"){const v=(14+h*10)*(u==="B"?2:l.arrayLinked?1.4:1);l.hp<l.maxHp&&this.repairTrap(l,v*e),l.visual.shieldMesh&&(l.visual.shieldMesh.visible=l.hp>l.maxHp*.15)}if(l.trapId==="windTox"&&l.visual.turret?l.visual.turret.rotation.x+=e*9:l.trapId==="crynet"&&l.visual.turret?l.visual.turret.rotation.z+=e*1.4:l.trapId==="aegis88"&&l.visual.turret?l.visual.turret.rotation.y+=e*1.8:l.trapId==="qRepair"&&l.visual.turret&&(l.visual.turret.rotation.y+=e*2.1,l.visual.turret.position.y=1.32+Math.sin(t*3)*.12),l.cooldown-=e*o,l.cooldown>0)continue;const d=c.damage*f.dmgMul,g=1/Math.max(.1,c.fireRate*f.rateMul);switch(l.trapId){case"aegis88":{const v=l.arrayLinked?6.8:c.range,p=i.filter(m=>!m.cfg.isAir&&m.position.distanceTo(l.position)<=v);if(p.length>0){l.cooldown=g,this.audio.playTesla();const m=d*(l.arrayLinked?1.45:1),y=l.arrayLinked?5:3;for(const x of p.slice(0,y))this.effects.spawnBeam(l.position.clone().add(new C(0,1.45,0)),x.position.clone().add(new C(0,1,0)),u==="B"?"#facc15":"#38bdf8",.09,.15),a(x,m,"aegis88")}break}case"flamer":{const v=u==="A"?10.2:c.range,p=i.filter(m=>!m.cfg.isAir&&m.position.distanceTo(l.position)<=v&&Math.abs(m.position.y-l.position.y)<2.2);if(p.length>0){l.cooldown=g,p.sort((x,T)=>x.position.distanceTo(l.position)-T.position.distanceTo(l.position));const m=p[0];l.visual.turret?.lookAt(m.position.x,l.position.y+.85,m.position.z),this.audio.playFlame();const y=l.position.clone().add(new C(0,.9,0));this.effects.spawnBeam(y,m.position.clone().add(new C(0,.9,0)),"#f97316",.24,.16),this.effects.spawnParticles(m.position.clone().add(new C(0,.8,0)),"#fb923c",6,4.5,-1.5,1.1);for(const x of p.slice(0,5))a(x,d,"flamer"),x.poisonTimer=Math.max(x.poisonTimer,2.6),x.poisonDps=Math.max(x.poisonDps,(u==="B"?38:16)*f.dmgMul)}break}case"sentry":{const v=u==="B"?26:c.range;let p=null,m=-1;for(const y of i)y.position.distanceTo(l.position)<=v&&y.pathProgress>m&&(m=y.pathProgress,p=y);if(p){l.cooldown=u==="A"?g*.5:u==="B"?g*2.1:g,l.visual.turret?.lookAt(p.position.x,p.position.y+.8,p.position.z),this.audio.playSentryShot();const y=l.position.clone().add(new C(0,1.05,0)),x=d*(u==="B"?3.2:u==="A"?.88:1);this.effects.spawnBeam(y,p.position.clone().add(new C(0,.9,0)),u==="B"?"#38bdf8":"#fde047",u==="B"?.08:.04,.065),a(p,x,"sentry",u==="B")}break}case"crynet":{const v=c.range,p=i.filter(m=>!m.cfg.isAir&&Math.hypot(m.position.x-l.position.x,m.position.z-l.position.z)<=v);if(p.length>0){l.cooldown=g;const m=u==="A"?.45:.25;for(const y of p)y.slowTimer=Math.max(y.slowTimer,1.2),y.bountyBonus=Math.max(y.bountyBonus,m),u==="A"&&(y.weakenTimer=Math.max(y.weakenTimer,2)),u==="B"&&Math.random()<.22&&(y.freezeTimer=Math.max(y.freezeTimer,1.1),this.effects.spawnParticles(y.position,"#67e8f9",5,3,2)),a(y,d,"crynet")}break}case"titan98":{const v=u==="B",p=u==="A",m=p?25:c.range,y=v?0:4.8;let x=null,T=-1;for(const I of i){if(I.cfg.isAir)continue;const R=I.position.distanceTo(l.position);R<=m&&R>=y&&I.pathProgress>T&&(T=I.pathProgress,x=I)}if(x){l.visual.turret?.lookAt(x.position.x,l.position.y+1.2,x.position.z);const I=l.position.clone().add(new C(0,1.32,0));if(v){l.cooldown=.25,l.focusTargetUid===x.uid?l.focusStacks=Math.min(10,l.focusStacks+1):(l.focusTargetUid=x.uid,l.focusStacks=1);const R=d*.44*(1+l.focusStacks*.14);this.effects.spawnBeam(I,x.position.clone().add(new C(0,1,0)),"#c084fc",.16,.18),this.audio.playLaser(),a(x,R,"titan98",l.focusStacks>=6)}else{l.cooldown=g,this.audio.playCannon();const R=p?4.6:3.8,S=p?[-2.4,0,2.4]:[0],P=d*(p?.78:1);for(const N of S){const _=x.position.clone().add(new C(N,0,N*.3));this.effects.spawnProjectile({from:I,to:_,speed:35,color:p?"#fb923c":"#e879f9",scale:p?1.15:1.25,onHit:()=>{this.audio.playExplosion(!1),this.effects.spawnParticles(_,"#fb923c",10,6,8);for(const M of i)!M.cfg.isAir&&M.position.distanceTo(_)<=R&&a(M,P,"titan98")}})}}}else l.focusStacks=0;break}case"skysam":{const v=i.filter(p=>p.cfg.isAir&&p.position.distanceTo(l.position)<=c.range);if(v.length>0){l.cooldown=g,v.sort((y,x)=>x.pathProgress-y.pathProgress);const p=v[0];l.visual.turret?.lookAt(p.position),this.audio.playMissile();const m=u==="A"?4:1;for(let y=0;y<m;y++){const x=v[y%v.length],T=u==="B",I=d*(u==="A"?.55:T?x.cfg.isHeavy?2.8:1.75:1),R=x.position.clone();this.effects.spawnProjectile({from:l.position.clone().add(new C((y-1.5)*.22,1.35,0)),to:R,speed:44,color:T?"#facc15":"#fb923c",scale:T?1.5:1,onHit:()=>{this.effects.spawnParticles(x.position,"#fb923c",10,5,3),x.hp>0&&a(x,I,"skysam",T)}})}}break}case"wallLaser":{const v=i.filter(p=>!p.cfg.isAir&&Math.abs(p.position.y-l.position.y)<=3&&Math.abs(p.position.z-l.position.z)<=2.3&&Math.abs(p.position.x-l.position.x)<=c.range&&Math.sign(p.position.x-l.position.x)===Math.sign(l.slot.normal.x));if(v.length>0){l.cooldown=g;const p=l.resonant?1.4:1,m=d*p*(u==="A"?1.35:1);this.audio.playLaser();const y=l.position.clone().addScaledVector(l.slot.normal,9);this.effects.spawnBeam(l.position,y,u==="B"?"#c084fc":"#f43f5e",u==="A"?.16:.1,.16);for(const x of v)if(a(x,m,"wallLaser"),u==="B"){let T=0;for(const I of i)I.uid!==x.uid&&!I.cfg.isAir&&I.position.distanceTo(x.position)<=5.5&&T<2&&(T++,this.effects.spawnBeam(x.position.clone().add(new C(0,1,0)),I.position.clone().add(new C(0,1,0)),"#c084fc",.06,.12),a(I,m*.55,"wallLaser"))}}break}case"windTox":{const v=i.filter(p=>!p.cfg.isAir&&p.cfg.type!=="boss"&&Math.abs(p.position.y-l.position.y)<=3&&Math.abs(p.position.z-l.position.z)<=3.1&&Math.abs(p.position.x-l.position.x)<=c.range&&Math.sign(p.position.x-l.position.x)===Math.sign(l.slot.normal.x));if(v.length>0){l.cooldown=g,this.audio.playWind();const p=(u==="B"?5.6:3.4)+h*.35,m=u==="A"?"#4ade80":"#2dd4bf";this.effects.spawnParticles(l.position.clone().addScaledVector(l.slot.normal,1.5),m,12,5.5,-1,1.15);for(const y of v)y.cfg.isHeavy&&u!=="B"?y.pathProgress=Math.max(0,y.pathProgress-p*.35):y.pathProgress=Math.max(0,y.pathProgress-p),u==="A"&&(y.poisonTimer=Math.max(y.poisonTimer,4),y.poisonDps=Math.max(y.poisonDps,26*f.dmgMul)),a(y,d,"windTox")}break}case"plasmaCeil":{let v=null,p=-1;for(const m of i)m.position.distanceTo(l.position)<=c.range&&m.pathProgress>p&&(p=m.pathProgress,v=m);if(v){l.cooldown=u==="A"?g*.5:g,l.visual.turret?.lookAt(v.position);const m=l.position.clone().add(new C(0,-1.2,0)),y=d*(u==="B"?v.cfg.isHeavy?2.1:1.45:.9),x=v.position.clone();if(this.effects.spawnBeam(m,x,u==="B"?"#e879f9":"#38bdf8",u==="B"?.18:.11,.16),this.audio.playLaser(),u==="A")for(const T of i)T.position.distanceTo(x)<=3.6&&a(T,y,"plasmaCeil");else a(v,y,"plasmaCeil",v.cfg.isHeavy)}break}}}}clear(){for(const e of this.traps)this.group.remove(e.visual.root);this.traps.length=0;for(const e of this.resonanceBeams.values())this.group.remove(e),e.material.dispose();this.resonanceBeams.clear()}}class Xv{constructor(e,t){E(this,"container");E(this,"floaterLayer");E(this,"cbs");E(this,"goldEl");E(this,"slotsEl");E(this,"viewBtn");E(this,"waveEl");E(this,"coreFillEl");E(this,"coreLabelEl");E(this,"prepEl");E(this,"bossWrapEl");E(this,"bossNameEl");E(this,"bossFillEl");E(this,"bossChargeEl");E(this,"radarCanvas");E(this,"radarCtx");E(this,"hpFillEl");E(this,"hpTextEl");E(this,"shieldFillEl");E(this,"shieldTextEl");E(this,"ultFillEl");E(this,"ultTextEl");E(this,"hotbarEl");E(this,"crosshairEl");E(this,"aimPromptEl");E(this,"bannerEl");E(this,"ultFrameEl");E(this,"dmgFlashEl");E(this,"respawnEl");E(this,"lockHintEl");E(this,"branchModalEl");E(this,"muteBtn");E(this,"qualityBtn");E(this,"radarTitleEl");E(this,"bannerTimer",0);E(this,"hitMarkerTimer",0);E(this,"hitCrit",!1);E(this,"dmgFlashTimer",0);E(this,"lastGold",-1);E(this,"lastHotbarSig","");E(this,"lastBranchTrapId",null);this.cbs=t,this.floaterLayer=document.createElement("div"),this.floaterLayer.className="floater-layer",e.appendChild(this.floaterLayer),this.container=document.createElement("div"),this.container.style.display="none",e.appendChild(this.container),this.buildDom()}buildDom(){this.container.innerHTML=`
      <div class="ult-frame" id="hud-ult-frame" style="display:none;"></div>
      <div class="damage-flash" id="hud-dmg-flash" style="display:none;"></div>

      <div class="hud-top-left">
        <div class="hud-stat px-panel" style="color:#fde047;">
          <span>●</span> <span id="hud-gold">2200</span> G
        </div>
        <div class="hud-stat px-panel" style="color:#38bdf8;font-size:13px;">
          <span>陷阱格</span> <span id="hud-slots">0 / 50</span>
        </div>
        <div style="display:flex;gap:6px;flex-wrap:wrap;">
          <button class="px-btn px-btn-sm" id="hud-view-btn">[Tab] 战术俯瞰</button>
          <button class="px-btn px-btn-sm" id="hud-mute-btn">音效开</button>
          <button class="px-btn px-btn-sm" id="hud-quality-btn">高画质</button>
        </div>
      </div>

      <div class="hud-top-center">
        <div class="wave-banner-chip" id="hud-wave">WAVE 01 / 15</div>
        <div class="core-bar-wrap">
          <div class="core-bar-fill" id="hud-core-fill" style="width:100%;"></div>
          <div class="core-bar-label" id="hud-core-label">基地核心 100 / 100</div>
        </div>
        <button class="prep-chip pointer-auto" id="hud-prep-btn" style="display:none;cursor:pointer;"></button>
        <div class="boss-bar-wrap" id="hud-boss-wrap" style="display:none;">
          <div style="display:flex;justify-content:space-between;font-size:11px;font-weight:900;color:#ffe4e6;margin-bottom:2px;">
            <span id="hud-boss-name">重装赛博领主</span>
            <span style="color:#facc15;">弱点：胸口核心</span>
          </div>
          <div class="boss-bar-track"><div class="boss-bar-fill" id="hud-boss-fill" style="width:100%;"></div></div>
          <div class="boss-charge-track" id="hud-boss-charge-wrap" style="display:none;">
            <div class="boss-charge-fill" id="hud-boss-charge" style="width:0%;"></div>
          </div>
        </div>
      </div>

      <div class="hud-radar">
        <canvas class="radar-canvas" id="hud-radar-canvas" width="148" height="148"></canvas>
        <div id="hud-radar-title" style="font-size:10px;color:#38bdf8;letter-spacing:0.12em;font-weight:800;">SPACE STATION // 空间站</div>
      </div>

      <div class="hud-bottom-left">
        <div class="player-vitals px-panel">
          <div class="vital-row">
            <span style="color:#4ade80;width:28px;">HP</span>
            <div class="vital-track"><div class="vital-fill-hp" id="hud-hp-fill" style="width:100%;"></div></div>
            <span id="hud-hp-text" style="font-size:11px;width:30px;text-align:right;">100</span>
          </div>
          <div class="vital-row">
            <span style="color:#22d3ee;width:28px;">护盾</span>
            <div class="vital-track"><div class="vital-fill-shield" id="hud-shield-fill" style="width:100%;"></div></div>
            <span id="hud-shield-text" style="font-size:11px;width:30px;text-align:right;">100</span>
          </div>
          <div class="vital-row">
            <span style="color:#facc15;width:28px;">V</span>
            <div class="vital-track"><div class="vital-fill-ult" id="hud-ult-fill" style="width:0%;"></div></div>
            <span id="hud-ult-text" style="font-size:11px;width:30px;text-align:right;">0%</span>
          </div>
        </div>
        <div class="weapon-strip">
          <div class="weapon-chip active" data-wep="1">1 死神猎手</div>
          <div class="weapon-chip" data-wep="2">2 飓风之龙</div>
          <div class="weapon-chip" data-wep="3">3 装置枪</div>
        </div>
      </div>

      <div class="hud-bottom-center" id="hud-hotbar"></div>

      <div class="hud-bottom-right">
        <div class="key-hint"><span class="key-cap">U</span>全局升级选中陷阱</div>
        <div class="key-hint"><span class="key-cap">X/右键</span>拆除返还金币</div>
        <div class="key-hint"><span class="key-cap">G</span>提前开波奖金币</div>
        <div class="key-hint"><span class="key-cap">Esc</span>暂停/释放指针</div>
      </div>

      <div class="crosshair" id="hud-crosshair"></div>
      <div class="aim-prompt" id="hud-aim-prompt" style="display:none;"></div>
      <div class="banner-toast" id="hud-banner" style="display:none;"></div>
      <div class="respawn-overlay" id="hud-respawn" style="display:none;">
        <div class="px-panel" style="padding:18px 28px;text-align:center;border-color:#f43f5e;">
          <div style="font-size:22px;font-weight:900;color:#fb7185;">你已倒下 — 正在核心重构</div>
          <div id="hud-respawn-sec" style="font-size:15px;margin-top:6px;color:#fde047;">5 秒后复活</div>
        </div>
      </div>
      <div class="lock-hint" id="hud-lock-hint" style="display:none;">点击画面锁定 FPS 准星（或按 Tab 切战术俯瞰）</div>
      <div id="hud-branch-wrap"></div>
    `;const e=t=>this.container.querySelector(t);this.goldEl=e("#hud-gold"),this.slotsEl=e("#hud-slots"),this.viewBtn=e("#hud-view-btn"),this.muteBtn=e("#hud-mute-btn"),this.qualityBtn=e("#hud-quality-btn"),this.radarTitleEl=e("#hud-radar-title"),this.waveEl=e("#hud-wave"),this.coreFillEl=e("#hud-core-fill"),this.coreLabelEl=e("#hud-core-label"),this.prepEl=e("#hud-prep-btn"),this.bossWrapEl=e("#hud-boss-wrap"),this.bossNameEl=e("#hud-boss-name"),this.bossFillEl=e("#hud-boss-fill"),this.bossChargeEl=e("#hud-boss-charge"),this.radarCanvas=e("#hud-radar-canvas"),this.radarCtx=this.radarCanvas.getContext("2d"),this.hpFillEl=e("#hud-hp-fill"),this.hpTextEl=e("#hud-hp-text"),this.shieldFillEl=e("#hud-shield-fill"),this.shieldTextEl=e("#hud-shield-text"),this.ultFillEl=e("#hud-ult-fill"),this.ultTextEl=e("#hud-ult-text"),this.hotbarEl=e("#hud-hotbar"),this.crosshairEl=e("#hud-crosshair"),this.aimPromptEl=e("#hud-aim-prompt"),this.bannerEl=e("#hud-banner"),this.ultFrameEl=e("#hud-ult-frame"),this.dmgFlashEl=e("#hud-dmg-flash"),this.respawnEl=e("#hud-respawn"),this.lockHintEl=e("#hud-lock-hint"),this.branchModalEl=e("#hud-branch-wrap"),this.viewBtn.addEventListener("click",()=>this.cbs.onToggleViewMode()),this.muteBtn.addEventListener("click",()=>{const t=this.cbs.onToggleMute();this.muteBtn.textContent=t?"音效关":"音效开"}),this.qualityBtn.addEventListener("click",()=>{const t=this.cbs.onToggleQuality();this.qualityBtn.textContent=t?"高画质":"流畅"}),this.prepEl.addEventListener("click",()=>this.cbs.onStartWaveEarly()),this.lockHintEl.addEventListener("click",()=>this.cbs.onRequestLock()),this.container.querySelectorAll("[data-wep]").forEach(t=>{t.addEventListener("click",()=>{this.cbs.onSelectWeapon(Number(t.dataset.wep))})})}setVisible(e){this.container.style.display=e?"block":"none",e||(this.branchModalEl.innerHTML="",this.lastBranchTrapId=null,this.lastHotbarSig="")}showBanner(e,t=!1,n=3.8){this.bannerEl.textContent=e,this.bannerEl.className=`banner-toast ${t?"danger":""}`,this.bannerEl.style.display="block",this.bannerTimer=n}triggerHitMarker(e){this.hitMarkerTimer=.14,this.hitCrit=e}triggerDamageFlash(){this.dmgFlashTimer=.25}setAimPrompt(e,t){if(!e){this.aimPromptEl.style.display="none";return}this.aimPromptEl.style.display="block",this.aimPromptEl.textContent=e,this.aimPromptEl.className=`aim-prompt ${t===!0?"valid":t===!1?"invalid":""}`}update(e,t,n,i,s,a,o,l){this.lastGold!==t.gold&&(this.goldEl.textContent=String(t.gold),this.lastGold!==-1&&t.gold>this.lastGold&&(this.goldEl.classList.remove("gold-flash"),this.goldEl.offsetWidth,this.goldEl.classList.add("gold-flash")),this.lastGold=t.gold),this.slotsEl.textContent=`${t.usedSlots} / ${t.maxSlots}`,this.viewBtn.textContent=t.viewMode==="fps"?"[Tab] 战术俯瞰":"[Tab] 回 FPS 视角",this.radarTitleEl.textContent=cn[t.mapId].radarTitle,this.waveEl.textContent=`WAVE ${String(t.wave).padStart(2,"0")} / ${t.totalWaves}`;const c=Math.max(0,Math.min(100,t.coreHp/t.coreMaxHp*100));if(this.coreFillEl.style.width=`${c}%`,this.coreFillEl.className=`core-bar-fill ${c<=35?"danger":""}`,this.coreLabelEl.textContent=`基地核心 ${Math.ceil(t.coreHp)} / ${t.coreMaxHp}`,t.isPrep){this.prepEl.style.display="block";const d=Math.max(50,Math.round(t.prepTimer*10));this.prepEl.textContent=`准备中 ${Math.ceil(t.prepTimer)}s · 按 [G] 或点击提前开波 (+${d}G)`}else this.prepEl.style.display="none";const h=i.find(d=>d.type==="boss");if(h){this.bossWrapEl.style.display="block",this.bossNameEl.textContent=h.bossStunTimer>0?"重装赛博领主 [眩晕易伤]":"重装赛博领主",this.bossFillEl.style.width=`${Math.max(0,h.hp/h.maxHp*100)}%`;const d=this.bossWrapEl.querySelector("#hud-boss-charge-wrap");h.bossCharging?(d.style.display="block",this.bossChargeEl.style.width=`${Math.min(100,h.bossChargeDmgTaken/950*100)}%`):d.style.display="none"}else this.bossWrapEl.style.display="none";if(this.hpFillEl.style.width=`${Math.max(0,t.playerHp/t.playerMaxHp*100)}%`,this.hpTextEl.textContent=String(Math.ceil(t.playerHp)),this.shieldFillEl.style.width=`${Math.max(0,t.playerShield/t.playerMaxShield*100)}%`,this.shieldTextEl.textContent=String(Math.ceil(t.playerShield)),this.ultFillEl.style.width=`${Math.min(100,t.ultEnergy)}%`,this.ultTextEl.textContent=t.ultActive?"超载!":t.ultEnergy>=100?"就绪!":`${Math.floor(t.ultEnergy)}%`,this.ultFrameEl.style.display=t.ultActive?"block":"none",this.dmgFlashTimer>0?(this.dmgFlashTimer-=e,this.dmgFlashEl.style.display="block"):this.dmgFlashEl.style.display="none",t.isDead){this.respawnEl.style.display="grid";const d=this.respawnEl.querySelector("#hud-respawn-sec");d&&(d.textContent=`${Math.ceil(t.respawnTimer)} 秒后复活`)}else this.respawnEl.style.display="none";this.container.querySelectorAll("[data-wep]").forEach(d=>{const g=Number(d.dataset.wep);d.classList.toggle("active",t.selectedTrapSlotIndex===null&&t.activeWeapon===g)}),this.crosshairEl.style.display=t.viewMode==="fps"?"block":"none",this.hitMarkerTimer>0?(this.hitMarkerTimer-=e,this.crosshairEl.className=`crosshair hit ${this.hitCrit?"crit":""}`):this.crosshairEl.className="crosshair",this.lockHintEl.style.display=t.phase==="playing"&&t.viewMode==="fps"&&!n&&!t.pendingBranch?"block":"none",this.bannerTimer>0&&(this.bannerTimer-=e,this.bannerTimer<=0&&(this.bannerEl.style.display="none"));const u=t.loadout.map((d,g)=>{const v=t.trapLevels[d],p=t.trapBranches[d]??"",m=v<4?Mt[d].upgradeCosts[v-1]:0,y=v<4&&t.gold>=m?1:0;return`${d}:${v}:${p}:${y}:${t.selectedTrapSlotIndex===g?1:0}`}).join("|");u!==this.lastHotbarSig&&(this.lastHotbarSig=u,this.renderHotbar(t));const f=t.pendingBranch?.trapId??null;f!==this.lastBranchTrapId&&(this.lastBranchTrapId=f,this.renderBranchModal(f)),this.drawRadar(i,s,a,o,l)}renderHotbar(e){this.hotbarEl.innerHTML=e.loadout.map((t,n)=>{const i=Mt[t],s=e.trapLevels[t],a=e.trapBranches[t],o=a?i.branches[a==="A"?0:1].shortTag:"",l=e.selectedTrapSlotIndex===n,c=s<4?i.upgradeCosts[s-1]:0,h=s<4&&e.gold>=c;return`
          <div class="trap-hotbar-slot ${l?"active":""}" data-slot="${n}" title="${i.description}（${Oi[i.surface]}）">
            <span class="hotbar-key">${n+4}</span>
            <span class="hotbar-lv">${a?o:`LV.${s}`}</span>
            <div class="hotbar-icon" style="background:${i.color};">${i.iconText}</div>
            <div class="hotbar-name">${i.shortName}</div>
            <div class="hotbar-cost">${i.cost}G·${Oi[i.surface]}</div>
            <button class="hotbar-upg-btn" data-upg="${t}" ${h?"":"disabled"}>
              ${s<4?`升${s+1}级 ${c}`:"满级"}
            </button>
          </div>
        `}).join(""),this.hotbarEl.querySelectorAll("[data-slot]").forEach(t=>{t.addEventListener("click",n=>{n.target.closest("[data-upg]")||this.cbs.onSelectTrapSlot(Number(t.dataset.slot))})}),this.hotbarEl.querySelectorAll("[data-upg]").forEach(t=>{t.addEventListener("click",n=>{n.stopPropagation(),this.cbs.onUpgradeTrap(t.dataset.upg)})})}renderBranchModal(e){if(!e){this.branchModalEl.innerHTML="";return}const t=Mt[e];this.branchModalEl.innerHTML=`
      <div class="branch-modal px-panel px-panel-glow" style="border-color:#facc15;">
        <div style="text-align:center;font-size:18px;font-weight:900;color:#fde047;">
          ★ ${t.name} 已升至满级 4 级！请选择进化分支
        </div>
        <div style="text-align:center;font-size:11px;color:#94a3b8;margin-top:3px;">
          按 <b>Q</b> 选择左侧分支，按 <b>E</b> 选择右侧分支，或直接点击卡片
        </div>
        <div class="branch-cards">
          ${t.branches.map((n,i)=>`
            <div class="branch-card" data-branch="${n.key}">
              <div style="font-size:15px;font-weight:900;color:${n.color};">
                [${i===0?"Q":"E"}] ${n.name}
              </div>
              <div style="font-size:12px;color:#e2e8f0;margin-top:6px;line-height:1.5;">${n.desc}</div>
            </div>
          `).join("")}
        </div>
      </div>
    `,this.branchModalEl.querySelectorAll("[data-branch]").forEach(n=>{n.addEventListener("click",()=>{this.cbs.onChooseBranch(e,n.dataset.branch)})})}drawRadar(e,t,n,i,s){const a=this.radarCtx,o=this.radarCanvas.width,l=this.radarCanvas.height,c=o/2,h=l/2,u=o*.42/Ot,f=l*.42/on;a.clearRect(0,0,o,l),a.strokeStyle="rgba(34, 211, 238, 0.25)",a.lineWidth=1,a.beginPath(),a.arc(c,h,o*.3,0,Math.PI*2),a.stroke(),a.beginPath(),a.moveTo(c,6),a.lineTo(c,l-6),a.moveTo(6,h),a.lineTo(o-6,h),a.stroke(),a.save(),a.lineCap="round",a.lineJoin="round",a.lineWidth=4.5;for(const v of s.radarPaths){if(v.length<2)continue;const p=v[0].y>=3.5;a.strokeStyle=p?"rgba(192, 132, 252, 0.58)":"rgba(56, 189, 248, 0.48)",a.beginPath(),a.moveTo(c+v[0].x*u,h+v[0].z*f);for(let m=1;m<v.length;m++)a.lineTo(c+v[m].x*u,h+v[m].z*f);a.stroke()}if(s.radarAirPaths){a.strokeStyle="rgba(244, 114, 182, 0.65)",a.lineWidth=2,a.setLineDash([3,3]);for(const v of s.radarAirPaths)if(!(v.length<2)){a.beginPath(),a.moveTo(c+v[0].x*u,h+v[0].z*f);for(let p=1;p<v.length;p++)a.lineTo(c+v[p].x*u,h+v[p].z*f);a.stroke()}a.setLineDash([])}a.restore();for(const v of s.portals){const p=c+v.pos.x*u,m=h+v.pos.z*f;a.fillStyle=v.kind==="upper"?"#c084fc":"#f43f5e",v.kind==="main"?a.fillRect(p-3.5,m-3.5,7,7):(a.beginPath(),a.arc(p,m,3.2,0,Math.PI*2),a.fill())}a.fillStyle="#38bdf8",a.beginPath(),a.arc(c+s.corePos.x*u,h+s.corePos.z*f,5,0,Math.PI*2),a.fill();for(const v of t)a.fillStyle=Mt[v.trapId].color,a.fillRect(c+v.position.x*u-2,h+v.position.z*f-2,4,4);for(const v of e){const p=c+v.position.x*u,m=h+v.position.z*f;v.type==="boss"?(a.fillStyle="#facc15",a.beginPath(),a.arc(p,m,5.5,0,Math.PI*2),a.fill()):v.cfg.isAir?(a.fillStyle="#c084fc",a.fillRect(p-3,m-3,6,6)):(a.fillStyle=v.type==="bomber"?"#fb923c":"#f43f5e",a.beginPath(),a.arc(p,m,v.cfg.isHeavy?3.5:2.5,0,Math.PI*2),a.fill())}const d=c+n.x*u,g=h+n.z*f;a.save(),a.translate(d,g),a.rotate(-i),a.fillStyle="#4ade80",a.beginPath(),a.moveTo(0,-6),a.lineTo(4,4),a.lineTo(-4,4),a.closePath(),a.fill(),a.restore()}}class Rc{constructor(e,t){E(this,"canvas");E(this,"renderer");E(this,"scene");E(this,"camera");E(this,"textures");E(this,"modelGroup",new ot);E(this,"rafId",0);E(this,"rotY",.55);E(this,"rotX",.22);E(this,"dist",4.6);E(this,"dragging",!1);E(this,"lastX",0);E(this,"lastY",0);E(this,"disposed",!1);E(this,"onDown",e=>{this.dragging=!0,this.lastX=e.clientX,this.lastY=e.clientY});E(this,"onMove",e=>{this.dragging&&(this.rotY+=(e.clientX-this.lastX)*.012,this.rotX=vn.clamp(this.rotX+(e.clientY-this.lastY)*.008,-.35,1.15),this.lastX=e.clientX,this.lastY=e.clientY)});E(this,"onUp",()=>{this.dragging=!1});E(this,"onWheel",e=>{e.preventDefault(),this.dist=vn.clamp(this.dist+e.deltaY*.004,2.2,8)});E(this,"loop",()=>{if(this.disposed)return;this.rafId=requestAnimationFrame(this.loop),this.dragging||(this.rotY+=.008);const e=this.canvas.clientWidth||380,t=this.canvas.clientHeight||250;(this.canvas.width!==e||this.canvas.height!==t)&&(this.renderer.setSize(e,t,!1),this.camera.aspect=e/Math.max(1,t),this.camera.updateProjectionMatrix());const n=Math.sin(this.rotY)*Math.cos(this.rotX)*this.dist,i=Math.cos(this.rotY)*Math.cos(this.rotX)*this.dist,s=.95+Math.sin(this.rotX)*this.dist;this.camera.position.set(n,s,i),this.camera.lookAt(0,.95,0),this.renderer.render(this.scene,this.camera)});this.canvas=e,this.textures=t,this.renderer=new ph({canvas:e,antialias:!0,alpha:!0}),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),this.renderer.setSize(e.clientWidth||380,e.clientHeight||250,!1),this.renderer.toneMapping=Pr,this.renderer.toneMappingExposure=1.25,this.scene=new No;const n=new wr(this.renderer);this.scene.environment=n.fromScene(new Eh,.04).texture,n.dispose();const i=new Th(14742270,1976635,1.3),s=new Cs(16777215,1.5);s.position.set(5,8,6);const a=new Cs(3718648,.85);a.position.set(-5,3,-4),this.scene.add(i,s,a);const o=new L(new ve(1.55,1.72,.16,32),new Re({color:1976635,roughness:.35,metalness:.78}));o.position.y=-.08;const l=new L(new Rt(1.56,.03,8,40),new Ae({color:3718648}));l.rotation.x=Math.PI/2,l.position.y=.01,this.scene.add(o,l),this.scene.add(this.modelGroup);const c=(e.clientWidth||380)/Math.max(1,e.clientHeight||250);this.camera=new Ct(42,c,.1,40),e.addEventListener("pointerdown",this.onDown),window.addEventListener("pointermove",this.onMove),window.addEventListener("pointerup",this.onUp),e.addEventListener("wheel",this.onWheel,{passive:!1}),this.loop()}clearModel(){for(;this.modelGroup.children.length>0;){const e=this.modelGroup.children[0];this.modelGroup.remove(e)}}fitObject(e){e.traverse(l=>{const c=l;c.isMesh&&c.material&&c.material.side===vt&&c.geometry instanceof Nt&&(c.position.y>.9||c.position.y<-1.5)&&(c.visible=!1)});const n=new jt().setFromObject(e).getSize(new C),s=2.05/Math.max(n.x,n.y,n.z,.5);e.scale.setScalar(s);const a=new jt().setFromObject(e),o=a.getCenter(new C);e.position.set(-o.x,-a.min.y+.04,-o.z),this.dist=4.3}showTrap(e,t=1,n){this.clearModel();const i=xo(e,t,n,this.textures,1);i.hpBarBg.visible=!1,i.hpBarFill.visible=!1,i.empIcon.visible=!1,this.fitObject(i.root),this.modelGroup.add(i.root)}showEnemy(e){this.clearModel();const t=Ih(e,this.textures);t.hpBg.visible=!1,t.hpFill.visible=!1,this.fitObject(t.root),this.modelGroup.add(t.root)}dispose(){this.disposed||(this.disposed=!0,cancelAnimationFrame(this.rafId),this.canvas.removeEventListener("pointerdown",this.onDown),window.removeEventListener("pointermove",this.onMove),window.removeEventListener("pointerup",this.onUp),this.canvas.removeEventListener("wheel",this.onWheel),this.clearModel(),this.renderer.dispose())}}const Cc={cyborg:{tag:"地面·杂兵",skill:"手持圆盘电锯成群涌入，数量多血量低。",counter:"路口铺减速网“卡钱”，死神猎手直线穿透收割。"},hound:{tag:"地面·高速",skill:"移速极快，容易趁火力空档钻过防线。",counter:"减速网或飓风之龙近身击退补漏。"},heavy:{tag:"地面·重装",skill:"手持蓝光合金巨盾与宽剑，血厚专门消耗 88 血量。",counter:"88 堵路抗伤，配合后排 98 重炮/电墙交叉输出。"},hammer:{tag:"地面·拆塔",skill:"挥舞巨型工业战锤，对 88 磁暴塔伤害极高。",counter:"尽早升 88 至 4 级泰坦壁垒并搭配量子/维修站回血。"},bomber:{tag:"地面·高危",skill:"背绑赤红 C4 炸药，贴近陷阱瞬间引爆摧毁周围防线！",counter:"用死神猎手远距离优先点杀，或用风墙吹退。"},emp:{tag:"地面·刺客",skill:"矫健黑红双刀“猴子”，移速快且周期释放电磁瘫痪附近陷阱。",counter:"量子塔 4 级“护盾穹顶”可免疫瘫痪，集火优先击杀。"},fighter:{tag:"空军·飞碟",skill:"无视地面防线，沿高空航道高速直奔基地核心。",counter:"第 5 波前务必在二楼防空平台或高台架设防空导弹。"},gunship:{tag:"空军·战舰",skill:"高血量太空重舰，会发射炮弹反击摧毁防空导弹！",counter:"防空导弹旁放置量子防御塔维修并拦截来袭炮弹。"},boss:{tag:"第15波·BOSS",skill:"右锤震荡预警砸毁前排塔 + 左臂加特林 + 召唤飞碟 + 胸口蓄力激光。",counter:"胸口亮起金色弱点时，全火力用死神猎手打断可使其眩晕易伤！"}},qv=["cyborg","hound","heavy","hammer","bomber","emp","fighter","gunship","boss"];class $v{constructor(e,t,n,i){E(this,"container");E(this,"cbs");E(this,"textures");E(this,"audio");E(this,"showcase",null);E(this,"activeEnemy","cyborg");E(this,"activeTrap","aegis88");E(this,"activeTrapPreview","lv1");this.container=document.createElement("div"),this.textures=t,this.audio=n,this.cbs=i,e.appendChild(this.container)}destroyShowcase(){this.showcase&&(this.showcase.dispose(),this.showcase=null)}hide(){this.destroyShowcase(),this.container.innerHTML=""}renderTopNav(e,t){return`
      <header class="lobby-topbar px-panel">
        <div class="lobby-brand">
          <div class="lobby-logo">逆战 · 怀旧塔防</div>
          <div class="lobby-logo-sub">CLASSIC TD HALL</div>
        </div>
        <nav class="lobby-tabs">
          ${[{id:"maps",label:"地图模式"},{id:"monsters",label:"怪物图鉴"},{id:"traps",label:"陷阱图鉴"},{id:"guide",label:"玩法指南"},{id:"tech",label:`科技树 (${t.techPoints})`}].map(i=>`<button class="lobby-tab ${e===i.id?"active":""}" data-tab="${i.id}">${i.label}</button>`).join("")}
        </nav>
        <div class="lobby-audio">
          <label class="audio-slider-label">音效
            <input type="range" id="vol-sfx" min="0" max="100" value="${Math.round(this.audio.getSfxVolume()*100)}" />
          </label>
          <label class="audio-slider-label">音乐
            <input type="range" id="vol-bgm" min="0" max="100" value="${Math.round(this.audio.getBgmVolume()*100)}" />
          </label>
          <button class="px-btn px-btn-sm px-btn-green" id="btn-test-audio">试音</button>
        </div>
      </header>
    `}bindTopNav(e,t){this.container.querySelectorAll("[data-tab]").forEach(s=>{s.addEventListener("click",()=>{const a=s.dataset.tab;this.audio.unlock(),this.audio.playHit(!1),a==="maps"?this.showMainMenu(e,t):a==="monsters"?this.showMonsterBook(e,t):a==="traps"?this.showTrapBook(e,t):a==="guide"?this.showGuide(e,t):a==="tech"&&this.cbs.onOpenTech()})});const n=this.container.querySelector("#vol-sfx");n?.addEventListener("input",()=>{this.audio.setSfxVolume(Number(n.value)/100)});const i=this.container.querySelector("#vol-bgm");i?.addEventListener("input",()=>{this.audio.setBgmVolume(Number(i.value)/100)}),this.container.querySelector("#btn-test-audio")?.addEventListener("click",()=>{this.audio.playTestSound()})}showMainMenu(e,t){this.destroyShowcase();const n=e.difficulty,i=Xg.map(a=>{const o=cn[a];return`
        <div class="map-card ${e.mapId===a?"active":""}" data-map="${a}" style="--map-accent:${o.accentColor};">
          <div class="map-card-top">
            <span class="map-year">${o.yearTag}</span>
            <span class="map-tech-tag">科技点 ×${o.techMul.toFixed(1)}</span>
          </div>
          <div class="map-name">${o.name}</div>
          <div class="map-en">${o.englishName}</div>
          <div class="map-desc">${o.description}</div>
          <div class="map-tags">
            ${o.features.map(c=>`<span class="map-chip">${c}</span>`).join("")}
          </div>
        </div>
      `}).join(""),s=Object.keys(In).map(a=>{const o=In[a];return`
          <div class="diff-card ${n===a?"active":""}" data-diff="${a}">
            <div style="color:${o.color};font-weight:900;font-size:14px;">${o.name}</div>
            <div style="color:#94a3b8;font-size:11px;margin-top:2px;">${o.subtitle}</div>
          </div>
        `}).join("");this.container.innerHTML=`
      <div class="lobby-shell">
        ${this.renderTopNav("maps",t)}
        <main class="lobby-main">
          <div class="lobby-panel px-panel px-panel-glow">
            <div class="lobby-section-head">
              <div>
                <h2 style="font-size:18px;font-weight:900;color:#f0f9ff;">选择经典塔防地图（背景 3D 场景实时预览）</h2>
                <div style="font-size:12px;color:#94a3b8;margin-top:2px;">
                  当前已选：<b style="color:${cn[e.mapId].accentColor};">${cn[e.mapId].name}</b> · 最高波次 <b style="color:#38bdf8;">${t.bestWave}/15</b> · 通关（普通 ${t.wins.normal} / 英雄 ${t.wins.hero} / 炼狱 ${t.wins.inferno}）
                </div>
              </div>
              <button class="px-btn px-btn-orange" id="btn-to-loadout" style="font-size:15px;padding:10px 26px;">
                配置 6 槽陷阱 &amp; 进入游戏 ▶
              </button>
            </div>

            <div class="map-grid">${i}</div>

            <div class="diff-row" style="margin:12px 0 4px;">${s}</div>
          </div>
        </main>
      </div>
    `,this.bindTopNav(e,t),this.container.querySelectorAll("[data-map]").forEach(a=>{a.addEventListener("click",()=>{this.audio.unlock(),this.audio.playBuild(),this.cbs.onSelectMap(a.dataset.map)})}),this.container.querySelectorAll("[data-diff]").forEach(a=>{a.addEventListener("click",()=>{this.audio.unlock(),this.cbs.onSelectDifficulty(a.dataset.diff)})}),this.container.querySelector("#btn-to-loadout")?.addEventListener("click",()=>this.cbs.onOpenLoadout())}showMonsterBook(e,t){this.destroyShowcase();const n=Cr[this.activeEnemy],i=Cc[this.activeEnemy];this.container.innerHTML=`
      <div class="lobby-shell">
        ${this.renderTopNav("monsters",t)}
        <main class="lobby-main">
          <div class="lobby-panel px-panel px-panel-glow codex-layout">
            <aside class="codex-list">
              ${qv.map(a=>{const o=Cr[a],l=Cc[a];return`
                  <div class="codex-item ${this.activeEnemy===a?"active":""}" data-enemy="${a}">
                    <span class="codex-dot" style="background:${o.accentColor};"></span>
                    <div>
                      <div style="font-size:13px;font-weight:800;color:#f1f5f9;">${o.name}</div>
                      <div style="font-size:10px;color:#94a3b8;">${l.tag}</div>
                    </div>
                  </div>
                `}).join("")}
            </aside>
            <section class="codex-detail">
              <div class="showcase-wrap">
                <canvas id="showcase-canvas" class="showcase-canvas"></canvas>
                <div class="showcase-hint">鼠标左键拖拽 360° 旋转 · 滚轮缩放</div>
              </div>
              <div class="codex-info">
                <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;">
                  <div style="font-size:20px;font-weight:900;color:#f0f9ff;">${n.name}</div>
                  <span class="map-chip" style="border-color:${n.accentColor};color:${n.accentColor};">${i.tag}</span>
                </div>
                <div class="codex-stats">
                  <div><span>基础血量</span><b>${n.maxHp}</b></div>
                  <div><span>移动速度</span><b>${n.speed.toFixed(1)} m/s</b></div>
                  <div><span>击杀赏金</span><b style="color:#fde047;">+${n.gold}G</b></div>
                  <div><span>核心伤害</span><b style="color:#fb7185;">-${n.coreDamage}</b></div>
                </div>
                <div class="codex-text"><b>特征技能：</b>${i.skill}</div>
                <div class="codex-text" style="color:#86efac;"><b>应对技巧：</b>${i.counter}</div>
              </div>
            </section>
          </div>
        </main>
      </div>
    `,this.bindTopNav(e,t);const s=this.container.querySelector("#showcase-canvas");this.showcase=new Rc(s,this.textures),this.showcase.showEnemy(this.activeEnemy),this.container.querySelectorAll("[data-enemy]").forEach(a=>{a.addEventListener("click",()=>{this.activeEnemy=a.dataset.enemy,this.audio.playHit(!1),this.showMonsterBook(e,t)})})}showTrapBook(e,t){this.destroyShowcase();const n=Mt[this.activeTrap];this.container.innerHTML=`
      <div class="lobby-shell">
        ${this.renderTopNav("traps",t)}
        <main class="lobby-main">
          <div class="lobby-panel px-panel px-panel-glow codex-layout">
            <aside class="codex-list">
              ${xc.map(o=>{const l=Mt[o];return`
                  <div class="codex-item ${this.activeTrap===o?"active":""}" data-trap-book="${o}">
                    <span class="codex-badge" style="background:${l.color};">${l.iconText}</span>
                    <div>
                      <div style="font-size:13px;font-weight:800;color:#f1f5f9;">${l.name}</div>
                      <div style="font-size:10px;color:#94a3b8;">${Oi[l.surface]} · ${l.cost}G · ${l.slotsCost}格</div>
                    </div>
                  </div>
                `}).join("")}
            </aside>
            <section class="codex-detail">
              <div class="showcase-wrap">
                <canvas id="showcase-canvas" class="showcase-canvas"></canvas>
                <div class="showcase-controls">
                  <button class="px-btn px-btn-sm ${this.activeTrapPreview==="lv1"?"px-btn-orange":""}" data-prev="lv1">LV.1 原型</button>
                  <button class="px-btn px-btn-sm ${this.activeTrapPreview==="A"?"px-btn-orange":""}" data-prev="A">4级 · ${n.branches[0].shortTag}</button>
                  <button class="px-btn px-btn-sm ${this.activeTrapPreview==="B"?"px-btn-orange":""}" data-prev="B">4级 · ${n.branches[1].shortTag}</button>
                </div>
                <div class="showcase-hint">鼠标左键拖拽 360° 旋转 · 滚轮缩放</div>
              </div>
              <div class="codex-info">
                <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;">
                  <div style="font-size:20px;font-weight:900;color:#f0f9ff;">${n.name} <span style="font-size:12px;color:#94a3b8;">${n.code}</span></div>
                  <span class="surface-tag surface-${n.surface}">${Oi[n.surface]}安装</span>
                </div>
                <div class="codex-stats">
                  <div><span>初始造价</span><b style="color:#fde047;">${n.cost}G</b></div>
                  <div><span>占用格数</span><b>${n.slotsCost} 格</b></div>
                  <div><span>基础耐久</span><b style="color:#4ade80;">${n.maxHp}</b></div>
                  <div><span>基础伤害</span><b style="color:#38bdf8;">${n.damage}</b></div>
                </div>
                <div class="codex-text">${n.description}</div>
                <div class="codex-branches">
                  <div class="codex-branch-box" style="border-color:${n.branches[0].color};">
                    <b style="color:${n.branches[0].color};">分支 A · ${n.branches[0].name}</b>
                    <div>${n.branches[0].desc}</div>
                  </div>
                  <div class="codex-branch-box" style="border-color:${n.branches[1].color};">
                    <b style="color:${n.branches[1].color};">分支 B · ${n.branches[1].name}</b>
                    <div>${n.branches[1].desc}</div>
                  </div>
                </div>
              </div>
            </section>
          </div>
        </main>
      </div>
    `,this.bindTopNav(e,t);const i=this.container.querySelector("#showcase-canvas");this.showcase=new Rc(i,this.textures);const s=this.activeTrapPreview==="lv1"?1:4,a=this.activeTrapPreview==="lv1"?void 0:this.activeTrapPreview;this.showcase.showTrap(this.activeTrap,s,a),this.container.querySelectorAll("[data-trap-book]").forEach(o=>{o.addEventListener("click",()=>{this.activeTrap=o.dataset.trapBook,this.activeTrapPreview="lv1",this.audio.playHit(!1),this.showTrapBook(e,t)})}),this.container.querySelectorAll("[data-prev]").forEach(o=>{o.addEventListener("click",()=>{this.activeTrapPreview=o.dataset.prev,this.audio.playUpgrade(),this.showTrapBook(e,t)})})}showGuide(e,t){this.destroyShowcase(),this.container.innerHTML=`
      <div class="lobby-shell">
        ${this.renderTopNav("guide",t)}
        <main class="lobby-main">
          <div class="lobby-panel px-panel px-panel-glow">
            <h2 style="font-size:20px;font-weight:900;color:#f0f9ff;margin-bottom:12px;">老版本逆战塔防 · 玩法指南与老玩家技巧</h2>
            <div class="guide-grid">
              <div class="guide-card">
                <h3>1. 胜负目标与节奏</h3>
                <p>守护基地核心 <b>100 HP</b>，顶住 <b>15 波</b> 进攻并击败最终 BOSS。准备期按 <b>G</b> 提前开波可获得额外早鸟金币！</p>
              </div>
              <div class="guide-card">
                <h3>2. 三面立体防线 &amp; 10 大经典老陷阱</h3>
                <p>从<b>10 大经典陷阱</b>（含 88 磁暴阵列、98 破坏者/歼灭者/天启、维修站/量子塔、火焰发射器、机枪哨兵、减速网、防空导弹、墙面电墙/风墙、顶棚等离子）中携带 6 种。<b>减速陷阱</b>踩中死亡额外掉 <b>+25%~45% 金币</b>！相对<b>激光电墙</b>触发 <b>+40% 共振增伤</b>。</p>
              </div>
              <div class="guide-card">
                <h3>3. 四大经典单人拓扑 &amp; 二楼防空</h3>
                <p><b>空间站（5口）</b>双翼绕中台 90° 内折 + 玻璃中道 + 二楼防空台；<b>联盟大厦（4口）</b>大拱门三路合流 + 中央监控大台俯瞰夹道；<b>蔷薇庄园（5口）</b>一楼喷泉双正门爬双石阶汇合二楼核心；<b>古墓魔影（6口）</b>底层一楼核心 + 中央大高台 + W9 二楼侧门下楼梯四路合流。飞舰会反击防空塔，旁放<b>维修站/量子塔</b>保驾护航。</p>
              </div>
              <div class="guide-card">
                <h3>4. 经典三把神器 &amp; 狂热大招</h3>
                <p><b>1 死神猎手</b>：直线穿透 3 怪，爆头双倍伤害，远狙自爆苦工神器。<br/><b>2 飓风之龙</b>：近距多弹丸高爆击退清漏。<br/><b>3 装置枪</b>：建塔、拆塔与左键手动抢修残血 88。<br/><b>V 狂热超载</b>：10 秒武器射速翻倍 + 陷阱攻速 +65%！</p>
              </div>
              <div class="guide-card" style="grid-column:1 / -1;">
                <h3>5. 完整快捷操作表</h3>
                <div class="guide-keys">
                  <span><b class="key-cap">WASD / Space</b> 移动跳跃 / 俯瞰平移</span>
                  <span><b class="key-cap">Tab</b> 切换 FPS ↔ 高空俯瞰直建直拆</span>
                  <span><b class="key-cap">4 ~ 9</b> 选择 6 个陷阱槽建造</span>
                  <span><b class="key-cap">U</b> 一键全局升级选中陷阱</span>
                  <span><b class="key-cap">Q / E</b> 4 级分支进化二选一</span>
                  <span><b class="key-cap">X / 右键</b> 拆除陷阱返还 80%（科技满级 100%）</span>
                  <span><b class="key-cap">G</b> 准备期提前开波领金币</span>
                  <span><b class="key-cap">V</b> 满能释放狂热超载</span>
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    `,this.bindTopNav(e,t)}showLoadout(e){this.destroyShowcase();const t=cn[e.mapId],n=xc.map(s=>{const a=Mt[s],o=e.loadout.indexOf(s),l=o!==-1,c=`surface-${a.surface}`;return`
        <div class="trap-card ${l?"selected":""}" data-trap="${s}">
          ${l?`<div class="trap-slot-badge">${o+4}</div>`:""}
          <div style="display:flex;align-items:center;gap:8px;">
            <div style="width:30px;height:26px;background:${a.color};color:#020617;font-weight:900;font-size:12px;display:grid;place-items:center;border:2px solid rgba(255,255,255,0.35);">${a.iconText}</div>
            <div>
              <div style="font-weight:900;font-size:13px;color:#f1f5f9;">${a.name}</div>
              <div style="font-size:10px;color:#94a3b8;">${a.code}</div>
            </div>
          </div>
          <div style="display:flex;align-items:center;gap:6px;margin-top:2px;">
            <span class="surface-tag ${c}">${Oi[a.surface]}</span>
            <span style="font-size:11px;color:#fde047;font-weight:800;">${a.cost}G</span>
            <span style="font-size:11px;color:#94a3b8;">${a.slotsCost}格</span>
          </div>
          <div style="font-size:11px;color:#cbd5e1;line-height:1.45;margin-top:2px;">${a.description}</div>
          <div style="font-size:10px;color:#94a3b8;margin-top:auto;padding-top:4px;border-top:1px dashed rgba(148,163,184,0.22);">
            4级：<span style="color:${a.branches[0].color}">${a.branches[0].shortTag}</span> / <span style="color:${a.branches[1].color}">${a.branches[1].shortTag}</span>
          </div>
        </div>
      `}).join(""),i=e.loadout.length===6;this.container.innerHTML=`
      <div class="menu-backdrop">
        <div class="menu-box px-panel px-panel-glow">
          <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;">
            <div>
              <div style="font-size:20px;font-weight:900;color:#e0f2fe;">战前配装 — ${t.name}（选择 6 种陷阱 · 快捷键 4~9）</div>
              <div style="font-size:12px;color:#94a3b8;margin-top:2px;">难度：<b style="color:${In[e.difficulty].color}">${In[e.difficulty].name}</b> · 陷阱格上限 ${e.maxSlots} 格 · 10 大经典陷阱任选 6</div>
            </div>
            <div style="font-size:14px;font-weight:900;color:${i?"#4ade80":"#facc15"};">
              已选 ${e.loadout.length} / 6
            </div>
          </div>

          <div class="loadout-grid">${n}</div>

          <div style="display:flex;justify-content:space-between;align-items:center;margin-top:14px;gap:12px;flex-wrap:wrap;">
            <button class="px-btn" id="btn-back-menu">← 返回大厅选图</button>
            <div style="font-size:11px;color:#94a3b8;">建议携带：88 磁暴阵列 + 98 歼灭者/天启 + 减速卡钱 + 防空导弹 + 喷火/电墙 + 维修站</div>
            <button class="px-btn px-btn-orange" id="btn-start-match" ${i?"":"disabled"}>进入战场 ▶</button>
          </div>
        </div>
      </div>
    `,this.container.querySelectorAll("[data-trap]").forEach(s=>{s.addEventListener("click",()=>{this.audio.playHit(!1),this.cbs.onToggleTrapLoadout(s.dataset.trap)})}),this.container.querySelector("#btn-back-menu")?.addEventListener("click",()=>this.cbs.onBackToMenu()),this.container.querySelector("#btn-start-match")?.addEventListener("click",()=>this.cbs.onStartMatch())}showTechTree(e,t){this.destroyShowcase();const n=Rh.map(i=>{const s=t.techLevels[i.id],a=s>=i.maxLevel,o=a?0:i.costs[s],l=!a&&t.techPoints>=o;return`
        <div class="tech-card">
          <div>
            <div style="font-weight:900;font-size:14px;color:#e0f2fe;">
              ${i.name} <span style="color:#facc15;font-size:12px;">LV.${s}/${i.maxLevel}</span>
            </div>
            <div style="font-size:11px;color:#94a3b8;margin-top:3px;">${i.desc}</div>
            <div style="font-size:12px;color:#4ade80;margin-top:4px;font-weight:800;">
              当前加成：${i.valueText(s)} ${a?"（已满级）":`→ ${i.valueText(s+1)}`}
            </div>
          </div>
          <button class="px-btn px-btn-green px-btn-sm" data-tech="${i.id}" ${l?"":"disabled"}>
            ${a?"已满级":`升级 (${o}点)`}
          </button>
        </div>
      `}).join("");this.container.innerHTML=`
      <div class="lobby-shell">
        ${this.renderTopNav("tech",t)}
        <main class="lobby-main">
          <div class="lobby-panel px-panel px-panel-glow" style="max-width:860px;margin:0 auto;">
            <div style="display:flex;justify-content:space-between;align-items:center;">
              <div style="font-size:20px;font-weight:900;color:#e0f2fe;">局外科技树（本地自动存档）</div>
              <div style="font-size:16px;font-weight:900;color:#facc15;">可用科技点：${t.techPoints}</div>
            </div>
            <div class="tech-grid">${n}</div>
            <div style="display:flex;justify-content:flex-end;margin-top:12px;">
              <button class="px-btn px-btn-orange" id="btn-to-loadout">去配装出击 →</button>
            </div>
          </div>
        </main>
      </div>
    `,this.bindTopNav(e,t),this.container.querySelectorAll("[data-tech]").forEach(i=>{i.addEventListener("click",()=>{this.cbs.onUpgradeTech(i.dataset.tech)})}),this.container.querySelector("#btn-to-loadout")?.addEventListener("click",()=>this.cbs.onOpenLoadout())}showPaused(){this.destroyShowcase(),this.container.innerHTML=`
      <div class="menu-backdrop">
        <div class="menu-box px-panel px-panel-glow" style="max-width:420px;text-align:center;">
          <div style="font-size:26px;font-weight:900;color:#e0f2fe;">战术暂停</div>
          <div style="display:flex;flex-direction:column;gap:10px;margin-top:20px;">
            <button class="px-btn px-btn-green" id="btn-resume">继续战斗</button>
            <button class="px-btn px-btn-orange" id="btn-restart">重新开始本局</button>
            <button class="px-btn" id="btn-back-menu">返回大厅首页</button>
          </div>
        </div>
      </div>
    `,this.container.querySelector("#btn-resume")?.addEventListener("click",()=>this.cbs.onResume()),this.container.querySelector("#btn-restart")?.addEventListener("click",()=>this.cbs.onRestart()),this.container.querySelector("#btn-back-menu")?.addEventListener("click",()=>this.cbs.onBackToMenu())}showResult(e,t,n){this.destroyShowcase();const i=Math.max(1,t.weaponDamageDealt+t.trapDamageDealt),s=Math.round(t.weaponDamageDealt/i*100),a=100-s,o=e?t.coreHp>=85?"S":t.coreHp>=55?"A":"B":"C",l=Math.floor(t.elapsedTime/60),c=Math.floor(t.elapsedTime%60),h=Object.entries(t.damageByTrap).sort((u,f)=>(f[1]??0)-(u[1]??0)).slice(0,4).map(([u,f])=>{const d=Mt[u];return`<div style="display:flex;justify-content:space-between;font-size:12px;">
          <span style="color:${d.color}">${d.name}</span>
          <span>${Math.round(f??0).toLocaleString()}</span>
        </div>`}).join("");this.container.innerHTML=`
      <div class="menu-backdrop">
        <div class="menu-box px-panel px-panel-glow" style="max-width:560px;text-align:center;">
          <div style="font-size:32px;font-weight:900;color:${e?"#4ade80":"#f43f5e"};">
            ${e?"防线守卫成功！":"基地核心已失守"}
          </div>
          <div style="font-size:13px;color:#94a3b8;margin-top:4px;">
            ${cn[t.mapId].name} · ${In[t.difficulty].name} · 波次 ${t.wave}/${t.totalWaves} · 用时 ${l}分${c}秒
          </div>
          <div style="margin:14px auto;width:72px;height:72px;border:3px solid #facc15;display:grid;place-items:center;font-size:38px;font-weight:900;color:#facc15;box-shadow:0 0 20px rgba(250,204,21,0.4);">
            ${o}
          </div>

          <div style="text-align:left;background:rgba(15,23,42,0.75);padding:12px 14px;border:1px solid rgba(56,189,248,0.28);display:flex;flex-direction:column;gap:8px;font-size:12px;">
            <div style="display:flex;justify-content:space-between;"><span>总击杀 / 漏怪</span><span><b>${t.kills}</b> / <b style="color:#fb7185">${t.leaks}</b></span></div>
            <div style="display:flex;justify-content:space-between;"><span>减速赏金额外收益</span><span style="color:#fde047;font-weight:800;">+${Math.round(t.bountyGoldEarned)}G</span></div>
            <div style="display:flex;justify-content:space-between;"><span>结算科技点奖励</span><span style="color:#4ade80;font-weight:900;">+${n} 科技点</span></div>
            <div style="margin-top:4px;">
              <div style="display:flex;justify-content:space-between;font-size:11px;margin-bottom:3px;">
                <span style="color:#22d3ee;">随身武器 ${s}%</span>
                <span style="color:#fb923c;">陷阱防线 ${a}%</span>
              </div>
              <div style="height:10px;background:#020617;display:flex;overflow:hidden;border:1px solid rgba(255,255,255,0.2);">
                <div style="width:${s}%;background:#22d3ee;"></div>
                <div style="width:${a}%;background:#fb923c;"></div>
              </div>
            </div>
            ${h?`<div style="padding-top:6px;border-top:1px dashed rgba(148,163,184,0.25);display:flex;flex-direction:column;gap:3px;">${h}</div>`:""}
          </div>

          <div style="display:flex;gap:12px;justify-content:center;margin-top:18px;flex-wrap:wrap;">
            <button class="px-btn px-btn-orange" id="btn-restart">再来一局</button>
            <button class="px-btn" id="btn-to-loadout">调整配装</button>
            <button class="px-btn" id="btn-back-menu">返回大厅首页</button>
          </div>
        </div>
      </div>
    `,this.container.querySelector("#btn-restart")?.addEventListener("click",()=>this.cbs.onRestart()),this.container.querySelector("#btn-to-loadout")?.addEventListener("click",()=>this.cbs.onOpenLoadout()),this.container.querySelector("#btn-back-menu")?.addEventListener("click",()=>this.cbs.onBackToMenu())}}const q=(r,e,t)=>new C(r,e,t);function Yv(){const r=[q(-14.2,0,-25.5),q(-14.2,0,11),q(-5.2,0,11),q(-4.5,0,18),q(0,0,24)],e=[q(14.2,0,-25.5),q(14.2,0,11),q(5.2,0,11),q(4.5,0,18),q(0,0,24)],t=[q(0,0,-25.5),q(0,0,24)],n=[q(-10,8.2,-28.5),q(-10,8.2,16),q(0,8.2,24)],i=[q(10,8.2,-28.5),q(10,8.2,16),q(0,8.2,24)],s=[];for(const l of[-16,-12,-8,-4,0,4,8])s.push({x:-14.2,y:.02,z:l,lane:"left"}),s.push({x:14.2,y:.02,z:l,lane:"right"});for(const l of[-14.2,-10.8,-7.4])s.push({x:l,y:.02,z:11,lane:"left"}),s.push({x:-l,y:.02,z:11,lane:"right"});for(const l of[-15,-11,-7,-3,1,5,9])s.push({x:-3,y:.06,z:l,lane:"center"}),s.push({x:3,y:.06,z:l,lane:"center"});for(const l of[14,17,20])for(const c of[-3.6,0,3.6])s.push({x:c,y:.02,z:l,lane:"center"});for(const l of[-11,-7,-3,1,5])s.push({x:-8.8,y:4.22,z:l,lane:"left"}),s.push({x:8.8,y:4.22,z:l,lane:"right"});for(const l of[-14,-10.5,-7,-3.5,0,3.5,7,10.5])s.push({x:-20.4,y:4.22,z:l,lane:"left"}),s.push({x:20.4,y:4.22,z:l,lane:"right"});const a=[];for(const l of[-12,-5,2])a.push({x:-11.2,y:2.05,z:l,nx:-1,lane:"left",pairKey:`SS_L_${l}`}),a.push({x:-16.9,y:2.05,z:l,nx:1,lane:"left",pairKey:`SS_L_${l}`}),a.push({x:11.2,y:2.05,z:l,nx:1,lane:"right",pairKey:`SS_R_${l}`}),a.push({x:16.9,y:2.05,z:l,nx:-1,lane:"right",pairKey:`SS_R_${l}`});for(const l of[-10,-3,4])a.push({x:-6.4,y:2.05,z:l,nx:1,lane:"center",pairKey:`SS_C_${l}`}),a.push({x:6.4,y:2.05,z:l,nx:-1,lane:"center",pairKey:`SS_C_${l}`});const o=[];for(const l of[-12,-2,8,16])for(const c of[-12,0,12])o.push({x:c,y:10.2,z:l,lane:c<-4?"left":c>4?"right":"center"});return{id:"spaceStation",corePos:q(0,0,24),playerSpawn:q(0,0,18.5),portals:[{pos:q(-14.2,0,-26.5),rotY:0,scale:.94,kind:"main"},{pos:q(0,0,-26.5),rotY:0,scale:1,kind:"main"},{pos:q(14.2,0,-26.5),rotY:0,scale:.94,kind:"main"}],airPortalXs:[-10,10],paths:{left:r,right:e,center:t,sideLeft:r,sideRight:e,upperLeft:r,upperRight:e,air:[q(-10,8.2,-28.5),q(-10,8.2,16),q(0,8.2,24)],airLeft:n,airRight:i,boss:t},radarPaths:[r,e,t],radarAirPaths:[n,i],blocks:[{x:0,y:.04,z:-3,w:11.4,h:.08,d:38,role:"glass"},{x:-8.8,y:2.1,z:-4,w:4.6,h:4.2,d:22,role:"platform"},{x:-8.8,y:4.12,z:-4,w:4.8,h:.24,d:22.2,role:"trim"},{x:8.8,y:2.1,z:-4,w:4.6,h:4.2,d:22,role:"platform"},{x:8.8,y:4.12,z:-4,w:4.8,h:.24,d:22.2,role:"trim"},{x:-7.2,y:2.75,z:17.5,w:1.8,h:5.5,d:1.8,role:"pillar"},{x:7.2,y:2.75,z:17.5,w:1.8,h:5.5,d:1.8,role:"pillar"},{x:-20.4,y:3.92,z:-3,w:6,h:.56,d:30,role:"balcony"},{x:20.4,y:3.92,z:-3,w:6,h:.56,d:30,role:"balcony"},{x:-17.4,y:2,z:-3,w:.8,h:4,d:30,role:"wall"},{x:17.4,y:2,z:-3,w:.8,h:4,d:30,role:"wall"}],walkables:[{minX:-23.4,maxX:-17.4,minZ:-18,maxZ:12,y:4.2},{minX:17.4,maxX:23.4,minZ:-18,maxZ:12,y:4.2}],ramps:[{minX:-23.2,maxX:-17.6,zStart:12,zEnd:18,yStart:4.2,yEnd:0},{minX:17.6,maxX:23.2,zStart:12,zEnd:18,yStart:4.2,yEnd:0}],solids:[{minX:-11.1,maxX:-6.5,minZ:-15,maxZ:7,minY:0,maxY:4.2},{minX:6.5,maxX:11.1,minZ:-15,maxZ:7,minY:0,maxY:4.2},{minX:-17.8,maxX:-17,minZ:-18,maxZ:12,minY:0,maxY:4},{minX:17,maxX:17.8,minZ:-18,maxZ:12,minY:0,maxY:4},{minX:-8.1,maxX:-6.3,minZ:16.6,maxZ:18.4,minY:0,maxY:5.5},{minX:6.3,maxX:8.1,minZ:16.6,maxZ:18.4,minY:0,maxY:5.5}],groundSlots:s,wallSlots:a,ceilingSlots:o,trussZs:[-12,-2,8,16]}}function Kv(){const r=[q(0,0,-25.5),q(0,0,-10),q(-9.8,0,-6),q(-9.8,0,15.5),q(-4.5,0,20.5),q(0,0,24)],e=[q(0,0,-25.5),q(0,0,-10),q(9.8,0,-6),q(9.8,0,15.5),q(4.5,0,20.5),q(0,0,24)],t=[q(-21.2,0,-18),q(-17.8,0,-18),q(-17.8,0,-10),q(-4,0,-10),q(-9.8,0,-6),q(-9.8,0,15.5),q(-4.5,0,20.5),q(0,0,24)],n=[q(21.2,0,-18),q(17.8,0,-18),q(17.8,0,-10),q(4,0,-10),q(9.8,0,-6),q(9.8,0,15.5),q(4.5,0,20.5),q(0,0,24)],i=[q(0,8.4,-28.5),q(0,8.4,24)],s=[];for(const l of[-13,-10,-7])for(const c of[-6,-3,0,3,6])l===-7&&c===0||s.push({x:c,y:.02,z:l,lane:c<-1?"left":c>1?"right":"center"});for(const l of[0,3.5,7,10.5,14])s.push({x:-9.8,y:.02,z:l,lane:"left"}),s.push({x:9.8,y:.02,z:l,lane:"right"});for(const l of[-4.5,0,4.5])s.push({x:l,y:.02,z:19.5,lane:"center"});for(const l of[1.5,5,8.5,11.5])s.push({x:-3.2,y:4.22,z:l,lane:"center"}),s.push({x:3.2,y:4.22,z:l,lane:"center"});for(const l of[1.5,5,8.5,11.5])s.push({x:-19.6,y:4.22,z:l,lane:"left"}),s.push({x:19.6,y:4.22,z:l,lane:"right"});const a=[];for(const l of[1,6.5,12])a.push({x:-5.7,y:2.05,z:l,nx:-1,lane:"left",pairKey:`AT_L_${l}`}),a.push({x:-13.9,y:2.05,z:l,nx:1,lane:"left",pairKey:`AT_L_${l}`}),a.push({x:5.7,y:2.05,z:l,nx:1,lane:"right",pairKey:`AT_R_${l}`}),a.push({x:13.9,y:2.05,z:l,nx:-1,lane:"right",pairKey:`AT_R_${l}`});const o=[];for(const l of[-10,6.5,16])for(const c of[-10,0,10])o.push({x:c,y:10.2,z:l,lane:c<-2?"left":c>2?"right":"center"});return{id:"allianceTower",corePos:q(0,0,24),playerSpawn:q(0,4.2,6.5),portals:[{pos:q(0,0,-26.5),rotY:0,scale:1.04,kind:"main"},{pos:q(-22.4,0,-18),rotY:Math.PI/2,scale:.78,kind:"side"},{pos:q(22.4,0,-18),rotY:-Math.PI/2,scale:.78,kind:"side"}],airPortalXs:[0],paths:{left:r,right:e,center:r,sideLeft:t,sideRight:n,upperLeft:t,upperRight:n,air:i,airLeft:i,airRight:i,boss:r},radarPaths:[r,e,t,n],radarAirPaths:[i],blocks:[{x:-11.5,y:2.1,z:-17,w:11,h:4.2,d:1.4,role:"wall"},{x:11.5,y:2.1,z:-17,w:11,h:4.2,d:1.4,role:"wall"},{x:0,y:4.9,z:-17,w:12.6,h:1.2,d:1.6,role:"trim"},{x:0,y:2.1,z:6.5,w:11.2,h:4.2,d:14,role:"platform"},{x:0,y:4.12,z:6.5,w:11.4,h:.24,d:14.2,role:"trim"},{x:-14.8,y:2.1,z:6.5,w:1.6,h:4.2,d:14,role:"wall"},{x:14.8,y:2.1,z:6.5,w:1.6,h:4.2,d:14,role:"wall"},{x:-19.6,y:2.1,z:6.5,w:7.4,h:4.2,d:14,role:"balcony"},{x:19.6,y:2.1,z:6.5,w:7.4,h:4.2,d:14,role:"balcony"}],walkables:[{minX:-5.6,maxX:5.6,minZ:-.5,maxZ:13.5,y:4.2},{minX:-23.3,maxX:-15.9,minZ:-.5,maxZ:13.5,y:4.2},{minX:15.9,maxX:23.3,minZ:-.5,maxZ:13.5,y:4.2}],ramps:[{minX:-2.8,maxX:2.8,zStart:-5.5,zEnd:-.5,yStart:0,yEnd:4.2},{minX:-2.8,maxX:2.8,zStart:13.5,zEnd:18.5,yStart:4.2,yEnd:0},{minX:-22.2,maxX:-17,zStart:13.5,zEnd:18.5,yStart:4.2,yEnd:0},{minX:17,maxX:22.2,zStart:13.5,zEnd:18.5,yStart:4.2,yEnd:0}],solids:[{minX:-17,maxX:-6,minZ:-17.7,maxZ:-16.3,minY:0,maxY:4.2},{minX:6,maxX:17,minZ:-17.7,maxZ:-16.3,minY:0,maxY:4.2},{minX:-15.6,maxX:-14,minZ:-.5,maxZ:13.5,minY:0,maxY:4.2},{minX:14,maxX:15.6,minZ:-.5,maxZ:13.5,minY:0,maxY:4.2}],groundSlots:s,wallSlots:a,ceilingSlots:o,trussZs:[-10,6.5,16]}}function jv(){const r=[q(-11.5,0,-25.5),q(-11.5,0,-10),q(-14.5,0,-2),q(-14.5,4.2,8),q(-14.5,4.2,14.5),q(-8.5,4.2,19.5),q(0,4.2,24)],e=[q(11.5,0,-25.5),q(11.5,0,-10),q(14.5,0,-2),q(14.5,4.2,8),q(14.5,4.2,14.5),q(8.5,4.2,19.5),q(0,4.2,24)],t=[q(-21.2,4.2,12.5),q(-14.5,4.2,14.5),q(-8.5,4.2,19.5),q(0,4.2,24)],n=[q(21.2,4.2,12.5),q(14.5,4.2,14.5),q(8.5,4.2,19.5),q(0,4.2,24)],i=[q(0,10.6,-28.5),q(0,10.6,24)],s=[];for(const l of[-21,-17.5,-14,-10.5])s.push({x:-11.5,y:.02,z:l,lane:"left"}),s.push({x:11.5,y:.02,z:l,lane:"right"});for(const l of[-14.5,-10.5])s.push({x:l,y:.02,z:-5.5,lane:"left"}),s.push({x:-l,y:.02,z:-5.5,lane:"right"});for(const l of[11,14.5])s.push({x:-14.5,y:4.22,z:l,lane:"left"}),s.push({x:14.5,y:4.22,z:l,lane:"right"});for(const l of[-11,-7.2,-3.6,0,3.6,7.2,11])s.push({x:l,y:4.22,z:17.5,lane:l<-2?"left":l>2?"right":"center"});for(const l of[-7.2,-3.6,0,3.6,7.2])s.push({x:l,y:4.22,z:20.5,lane:"center"});const a=[];for(const l of[-18,-12])a.push({x:-23.1,y:2.05,z:l,nx:1,lane:"left"}),a.push({x:23.1,y:2.05,z:l,nx:-1,lane:"right"});for(const l of[18,22])a.push({x:-23.1,y:6.25,z:l,nx:1,lane:"left"}),a.push({x:23.1,y:6.25,z:l,nx:-1,lane:"right"});const o=[];for(const l of[-12,12,19])for(const c of[-11,0,11])o.push({x:c,y:10.6,z:l,lane:c<-2?"left":c>2?"right":"center"});return{id:"roseManor",corePos:q(0,4.2,24),playerSpawn:q(0,4.2,18),portals:[{pos:q(-11.5,0,-26.5),rotY:0,scale:.96,kind:"main"},{pos:q(11.5,0,-26.5),rotY:0,scale:.96,kind:"main"},{pos:q(-22.4,4.2,12.5),rotY:Math.PI/2,scale:.72,kind:"upper"},{pos:q(22.4,4.2,12.5),rotY:-Math.PI/2,scale:.72,kind:"upper"}],airPortalXs:[0],paths:{left:r,right:e,center:r,sideLeft:t,sideRight:n,upperLeft:t,upperRight:n,air:i,airLeft:i,airRight:i,boss:r},radarPaths:[r,e,t,n],radarAirPaths:[i],blocks:[{x:0,y:.7,z:-14.5,w:7.2,h:1.4,d:7.2,role:"fountain"},{x:0,y:1.6,z:-5.5,w:15,h:3.2,d:2,role:"wall"},{x:-17.5,y:2.1,z:12,w:12,h:4.2,d:8,role:"platform"},{x:17.5,y:2.1,z:12,w:12,h:4.2,d:8,role:"platform"},{x:-17.5,y:4.12,z:8.1,w:12.2,h:.24,d:.4,role:"trim"},{x:17.5,y:4.12,z:8.1,w:12.2,h:.24,d:.4,role:"trim"},{x:0,y:2.1,z:21.5,w:47,h:4.2,d:15,role:"platform"},{x:0,y:4.12,z:14.1,w:23.4,h:.24,d:.4,role:"trim"}],walkables:[{minX:-23.5,maxX:-11.5,minZ:8,maxZ:16,y:4.2},{minX:11.5,maxX:23.5,minZ:8,maxZ:16,y:4.2},{minX:-23.5,maxX:23.5,minZ:14,maxZ:29,y:4.2}],ramps:[{minX:-17.5,maxX:-11.5,zStart:-2,zEnd:8,yStart:0,yEnd:4.2},{minX:11.5,maxX:17.5,zStart:-2,zEnd:8,yStart:0,yEnd:4.2}],solids:[{minX:-3.6,maxX:3.6,minZ:-18.1,maxZ:-10.9,minY:0,maxY:2.2},{minX:-7.5,maxX:7.5,minZ:-6.5,maxZ:-4.5,minY:0,maxY:3.2}],groundSlots:s,wallSlots:a,ceilingSlots:o,trussZs:[-12,12,19]}}function Zv(){const r=[q(-15.5,0,-25.5),q(-15.5,0,-15),q(-12.2,0,-11),q(-12.2,0,16.5),q(-5.5,0,20.5),q(0,0,24)],e=[q(15.5,0,-25.5),q(15.5,0,-15),q(12.2,0,-11),q(12.2,0,16.5),q(5.5,0,20.5),q(0,0,24)],t=[q(-21.2,4.2,3.5),q(-19.5,4.2,8),q(-19.5,0,15.5),q(-12.2,0,16.5),q(-5.5,0,20.5),q(0,0,24)],n=[q(21.2,4.2,3.5),q(19.5,4.2,8),q(19.5,0,15.5),q(12.2,0,16.5),q(5.5,0,20.5),q(0,0,24)],i=[q(-7,9.2,-28.5),q(-7,9.2,16),q(0,9.2,24)],s=[q(7,9.2,-28.5),q(7,9.2,16),q(0,9.2,24)],a=[];for(const c of[-22,-19,-16])a.push({x:-15.5,y:.02,z:c,lane:"left"}),a.push({x:15.5,y:.02,z:c,lane:"right"});for(const c of[-7,-3.5,0,3.5,7,10.5,13.5])a.push({x:-12.2,y:.02,z:c,lane:"left"}),a.push({x:12.2,y:.02,z:c,lane:"right"});for(const c of[-12.2,-8.8,-5.4,5.4,8.8,12.2])a.push({x:c,y:.02,z:16.5,lane:c<0?"left":"right"});for(const c of[-5.5,0,5.5])a.push({x:c,y:.02,z:19.5,lane:"center"});for(const c of[-7.5,-4,-.5,3])for(const h of[-4.5,0,4.5])a.push({x:h,y:4.22,z:c,lane:h<-2?"left":h>2?"right":"center"});for(const c of[1,5.5])a.push({x:-19.5,y:4.22,z:c,lane:"left"}),a.push({x:19.5,y:4.22,z:c,lane:"right"});const o=[];for(const c of[.5,5])o.push({x:-7.9,y:2.05,z:c,nx:-1,lane:"left",pairKey:`TB_L_${c}`}),o.push({x:-16.4,y:2.05,z:c,nx:1,lane:"left",pairKey:`TB_L_${c}`}),o.push({x:7.9,y:2.05,z:c,nx:1,lane:"right",pairKey:`TB_R_${c}`}),o.push({x:16.4,y:2.05,z:c,nx:-1,lane:"right",pairKey:`TB_R_${c}`});const l=[];for(const c of[-12,16,20])for(const h of[-9,0,9])l.push({x:h,y:10.6,z:c,lane:h<-2?"left":h>2?"right":"center"});return{id:"ancientTomb",corePos:q(0,0,24),playerSpawn:q(0,4.2,4.5),portals:[{pos:q(-15.5,0,-26.5),rotY:0,scale:.96,kind:"main"},{pos:q(15.5,0,-26.5),rotY:0,scale:.96,kind:"main"},{pos:q(-22.4,4.2,3.5),rotY:Math.PI/2,scale:.72,kind:"upper"},{pos:q(22.4,4.2,3.5),rotY:-Math.PI/2,scale:.72,kind:"upper"}],airPortalXs:[-7,7],paths:{left:r,right:e,center:r,sideLeft:t,sideRight:n,upperLeft:t,upperRight:n,air:i,airLeft:i,airRight:s,boss:r},radarPaths:[r,e,t,n],radarAirPaths:[i,s],blocks:[{x:-9.5,y:2.1,z:-18.5,w:1.8,h:4.2,d:11,role:"wall"},{x:9.5,y:2.1,z:-18.5,w:1.8,h:4.2,d:11,role:"wall"},{x:0,y:2.1,z:-2,w:15.6,h:4.2,d:17,role:"platform"},{x:0,y:4.12,z:-2,w:15.8,h:.24,d:17.2,role:"trim"},{x:-20,y:2.1,z:3.5,w:7,h:4.2,d:9,role:"platform"},{x:20,y:2.1,z:3.5,w:7,h:4.2,d:9,role:"platform"},{x:-20,y:4.12,z:3.5,w:7.2,h:.24,d:9.2,role:"trim"},{x:20,y:4.12,z:3.5,w:7.2,h:.24,d:9.2,role:"trim"}],walkables:[{minX:-7.8,maxX:7.8,minZ:-10.5,maxZ:6.5,y:4.2},{minX:-23.5,maxX:-16.5,minZ:-1,maxZ:8,y:4.2},{minX:16.5,maxX:23.5,minZ:-1,maxZ:8,y:4.2}],ramps:[{minX:-2.6,maxX:2.6,zStart:6.5,zEnd:12,yStart:4.2,yEnd:0},{minX:-22.5,maxX:-17,zStart:8,zEnd:15.5,yStart:4.2,yEnd:0},{minX:17,maxX:22.5,zStart:8,zEnd:15.5,yStart:4.2,yEnd:0}],solids:[{minX:-10.4,maxX:-8.6,minZ:-24,maxZ:-13,minY:0,maxY:4.2},{minX:8.6,maxX:10.4,minZ:-24,maxZ:-13,minY:0,maxY:4.2}],groundSlots:a,wallSlots:o,ceilingSlots:l,trussZs:[-12,16,20]}}const Di={};function Jv(r){if(!Di[r])switch(r){case"spaceStation":Di[r]=Yv();break;case"allianceTower":Di[r]=Kv();break;case"roseManor":Di[r]=jv();break;case"ancientTomb":Di[r]=Zv();break}return Di[r]}class Pc{constructor(e,t="spaceStation"){E(this,"group",new ot);E(this,"mapId");E(this,"blueprint");E(this,"coreOrb");E(this,"coreRing");E(this,"coreRing2");E(this,"coreMat");E(this,"coreGlowMat");E(this,"portals",[]);E(this,"earthMesh");E(this,"torches",[]);E(this,"coreFlashTimer",0);E(this,"previewBox");E(this,"previewMat");E(this,"bossDangerRing");E(this,"trussMat");E(this,"trussStripMat");E(this,"lightStripMat");this.mapId=t,this.blueprint=Jv(t),this.buildEnvironment(e),this.buildBlueprintGeometry(e),this.buildPortals(e),this.buildCore(e),this.buildAirLanes(e),this.buildTrussesAndDome(e),this.buildMapLandmarks(),this.previewMat=new Ae({color:4906624,transparent:!0,opacity:.36,depthWrite:!1}),this.previewBox=new L(new ae(2.58,.45,2.58),this.previewMat),this.previewBox.visible=!1,this.group.add(this.previewBox);const n=new ko(.4,5.5,40),i=new Ae({color:16007006,transparent:!0,opacity:.55,side:vt,depthWrite:!1});this.bossDangerRing=new L(n,i),this.bossDangerRing.rotation.x=-Math.PI/2,this.bossDangerRing.visible=!1,this.group.add(this.bossDangerRing),this.group.traverse(s=>{const a=s;if(a.isMesh&&a!==this.previewBox&&a!==this.bossDangerRing){const o=a.material;!o?.transparent&&!o.isMeshBasicMaterial&&(a.receiveShadow=!0)}})}buildEnvironment(e){if(this.mapId==="spaceStation"){const t=new L(new rt(140,28,18),new Ae({map:e.spaceSky,side:xt,fog:!1,depthWrite:!1}));this.group.add(t);const n=new Re({map:e.earthTex,roughness:.72,metalness:.05,fog:!1,emissive:new ye(223649),emissiveIntensity:.3});this.earthMesh=new L(new rt(24,36,24),n),this.earthMesh.position.set(16,36,-78),this.earthMesh.rotation.z=.28,this.group.add(this.earthMesh);const i=new L(new rt(26.2,32,20),new Ae({color:3718648,transparent:!0,opacity:.2,side:xt,blending:un,fog:!1,depthWrite:!1}));i.position.copy(this.earthMesh.position),this.group.add(i);const s=new Re({color:1920728,emissive:805486,emissiveIntensity:.35,roughness:.22,metalness:.85,fog:!1}),a=new ae(18,.35,36),o=new L(a,s);o.position.set(-40,12,-10),o.rotation.z=.16;const l=new L(a,s);l.position.set(40,12,-10),l.rotation.z=-.16,this.group.add(o,l)}else if(this.mapId==="allianceTower"){const t=new L(new ve(92,92,85,36,1,!0),new Ae({map:e.citySkyline,side:xt,fog:!1}));t.position.y=18,this.group.add(t);const n=new Re({color:988970,roughness:.4,metalness:.7,fog:!1}),i=new Ae({color:8246268,fog:!1}),s=[[-42,-55,14,48],[-18,-62,16,62],[6,-60,14,52],[32,-56,18,66],[-48,-18,12,42],[-50,14,14,50],[48,-16,12,46],[52,16,14,56]];for(const[a,o,l,c]of s){const h=new L(new ae(l,c,l),n);h.position.set(a,c/2-14,o),this.group.add(h);const u=new L(new ae(l+.3,.7,l+.3),i);u.position.set(a,c-16,o),this.group.add(u)}}else if(this.mapId==="roseManor"){const t=new L(new rt(135,28,18),new Ae({map:e.moonNightSky,side:xt,fog:!1,depthWrite:!1}));this.group.add(t)}else{const t=new L(new rt(95,20,14),new Ae({color:463889,side:xt,fog:!0}));this.group.add(t)}}buildBlueprintGeometry(e){const t=this.mapId==="spaceStation",n=this.mapId==="allianceTower",i=this.mapId==="roseManor",s=t?e.floorMetal:n?e.allianceFloor:i?e.manorStoneFloor:e.tombStoneFloor,a=t?e.wallPanel:n?e.allianceWall:i?e.manorRoseWall:e.tombRuneWall,o=t?14410990:n?3359061:i?4932691:7887400,l=t?15792639:n?8246268:i?16486972:3462041,c=new Re({map:s,bumpMap:e.floorBump,bumpScale:i?.08:.045,roughness:t||n?.42:.72,metalness:t||n?.48:.18}),h=new Re({map:a,bumpMap:e.wallBump,bumpScale:i?.09:.055,roughness:t||n?.42:.75,metalness:t||n?.38:.15}),u=new Re({color:o,roughness:t||n?.32:.52,metalness:i?.2:.52}),f=new Re({map:i?e.manorStoneFloor:t||n?e.hazardStripe:e.tombStoneFloor,roughness:.5,metalness:.22}),d=new Re({color:3718648,transparent:!0,opacity:.28,roughness:.08,metalness:.25}),g=new Re({color:i?16622767:this.mapId==="ancientTomb"?3462041:8246268,transparent:!0,opacity:.2,roughness:.1,metalness:.2}),v=new Re({color:7434618,roughness:.55,metalness:.2}),p=new Ae({color:3718648,transparent:!0,opacity:.65}),m=new Ae({color:l}),y=new L(new Nt(Ot*2,on*2),c);y.rotation.x=-Math.PI/2,this.group.add(y);const x=new L(new ae(Ot*2+1,7,1.2),h);if(x.position.set(0,3.5,-on),this.group.add(x),this.mapId!=="ancientTomb"){const S=new L(new ae(Ot*2,7.6,.14),g);S.position.set(0,10.8,-on),this.group.add(S)}else{const S=new L(new ae(Ot*2+1,7.5,1.2),h);S.position.set(0,10.75,-on),this.group.add(S)}const T=new L(new ae(Ot*2+1,11.5,1.2),h);T.position.set(0,5.75,on),this.group.add(T);for(const S of[-1,1]){const P=new L(new ae(1.2,8.2,on*2+1),h);if(P.position.set(S*Ot,4.1,0),this.group.add(P),this.mapId!=="ancientTomb"){const N=new L(new ae(.14,5,on*2),g);N.position.set(S*Ot,10.5,0),this.group.add(N)}for(const N of[-21,-12,-3,6,15,24]){const _=new L(new ae(.95,12.2,1.25),u);_.position.set(S*(Ot-.75),6.1,N),_.castShadow=!0,this.group.add(_);const M=new L(new ae(.18,3.2,.35),m);M.position.set(S*(Ot-1.28),5.6,N),this.group.add(M)}}for(const S of this.blueprint.blocks){let P=h;S.role==="platform"?P=c:S.role==="balcony"||S.role==="pillar"?P=u:S.role==="trim"?P=f:S.role==="glass"?P=d:S.role==="fountain"&&(P=v);const N=new L(new ae(S.w,S.h,S.d),P);if(N.position.set(S.x,S.y,S.z),(S.role==="wall"||S.role==="platform"||S.role==="balcony"||S.role==="pillar")&&(N.castShadow=!0),this.group.add(N),S.role==="pillar"){const _=new L(new ae(S.w+.16,.28,S.d+.16),m);_.position.set(S.x,S.y+.6,S.z),this.group.add(_)}if(S.role==="fountain"){const _=new L(new ve(2.7,2.7,.28,24),p);_.position.set(S.x,S.y+S.h/2+.08,S.z);const M=new L(new Bn(.7,2.8,12),u);M.position.set(S.x,S.y+S.h/2+1.4,S.z),this.group.add(_,M)}}for(const S of this.blueprint.ramps){const P=Math.min(S.zStart,S.zEnd),N=Math.max(S.zStart,S.zEnd),_=S.zStart<=S.zEnd?S.yStart:S.yEnd,M=S.zStart<=S.zEnd?S.yEnd:S.yStart,B=Math.max(.01,N-P),U=M-_,z=Math.hypot(B,Math.abs(U)),Y=Math.atan2(U,B),W=S.maxX-S.minX,Z=new L(new ae(W,.36,z),f);Z.position.set((S.minX+S.maxX)/2,(_+M)/2-.16,(P+N)/2),Z.rotation.x=-Y,Z.castShadow=!0,this.group.add(Z)}const I=new Er({color:this.mapId==="ancientTomb"?3462041:i?16478597:3718648,transparent:!0,opacity:.58}),R=new Er({color:11032055,transparent:!0,opacity:.72});for(const S of this.blueprint.radarPaths){const P=S.map(M=>new C(M.x,M.y+.09,M.z)),N=new Et().setFromPoints(P),_=S.length>0&&S[0].y>=3.5;this.group.add(new Nr(N,_?R:I))}}buildMapLandmarks(){if(this.mapId==="roseManor"){const e=new Re({color:2696484,roughness:.45,metalness:.72}),t=new Ae({color:16486972}),n=[[-6.5,0,-14.5],[6.5,0,-14.5],[-8.5,0,-5.5],[8.5,0,-5.5],[-10.5,4.2,15],[10.5,4.2,15],[-14,4.2,24],[14,4.2,24]];for(const[i,s,a]of n){const o=new L(new ve(.55,.3,.85,8),e);o.position.set(i,s+.42,a),o.castShadow=!0,this.group.add(o);const l=new L(new Bn(.36,.9,8),t);l.position.set(i,s+1.15,a),this.group.add(l),this.torches.push(l)}}else if(this.mapId==="ancientTomb"){const e=new Re({color:14251782,roughness:.32,metalness:.85}),t=new Ae({color:3462041});for(const[n,i]of[[-20,-22],[20,-22],[-19,23],[19,23]]){const s=new L(new ae(2.2,2,2.2),e);s.position.set(n,1,i),s.castShadow=!0;const a=new L(new ve(.7,.9,3.8,6),e);a.position.set(n,3.9,i);const o=new L(new Bn(.9,1.4,6),t);o.position.set(n,6.4,i),this.group.add(s,a,o),this.torches.push(o)}}}buildPortals(e){const t=this.mapId==="roseManor",n=this.mapId==="ancientTomb",i=this.mapId==="spaceStation"?14870768:t?5722958:n?11817737:3359061,s=n?1096065:16007006,a=new Re({color:i,metalness:.45,roughness:.34}),o=new Re({color:1976635,metalness:.65,roughness:.42}),l=new Ae({map:e.portalSwirl,color:n?3462041:16777215,transparent:!0,opacity:.96,side:vt,blending:un,depthWrite:!1}),c=new Ae({color:s});for(const h of this.blueprint.portals){const u=new ot;u.position.copy(h.pos),u.rotation.y=h.rotY,u.scale.setScalar(h.scale);for(const v of[-1,1]){const p=new L(new ae(1.15,6,1.4),a);p.position.set(v*3,3,0),p.castShadow=!0,u.add(p);const m=new L(new ae(.18,4.9,.25),c);m.position.set(v*2.38,2.65,.7),u.add(m)}const f=new L(new ae(7.6,1.15,1.5),a);f.position.set(0,6,0),f.castShadow=!0,u.add(f);const d=new L(new Rt(2.6,.26,12,32,Math.PI),o);d.position.set(0,2.75,.32),u.add(d);const g=new L(new Oo(2.65,32),l);g.position.set(0,2.75,.32),u.add(g),this.portals.push(g),this.group.add(u)}for(const h of this.blueprint.airPortalXs){const u=new L(new Rt(2.3,.28,12,32),a);u.position.set(h,Ec,-on+1.1),this.group.add(u);const f=new L(new Rt(2,.1,10,32),new Ae({color:n?3462041:t?16478597:3718648}));f.position.copy(u.position),this.group.add(f)}}buildCore(e){const t=this.blueprint.corePos,n=new Re({color:14870768,roughness:.34,metalness:.48}),i=new Re({color:4674921,roughness:.4,metalness:.68}),s=new L(new ve(4.2,4.9,.6,24),n);s.position.set(t.x,t.y+.3,t.z);const a=new L(new ve(3.2,3.8,.6,24),i);a.position.set(t.x,t.y+.9,t.z),this.group.add(s,a);const o=new L(new Rt(3.85,.12,12,40),new Ae({color:3718648}));o.rotation.x=Math.PI/2,o.position.set(t.x,t.y+1.25,t.z),this.group.add(o),this.coreMat=new Re({map:e.coreEnergy,emissive:new ye(959977),emissiveIntensity:1.55,roughness:.15,metalness:.1}),this.coreOrb=new L(new rt(1.65,28,20),this.coreMat),this.coreOrb.position.set(t.x,t.y+3.5,t.z),this.group.add(this.coreOrb),this.coreGlowMat=new Ae({color:3718648,transparent:!0,opacity:.25,blending:un,depthWrite:!1});const l=new L(new rt(2.3,24,16),this.coreGlowMat);l.position.copy(this.coreOrb.position),this.group.add(l);const c=new Re({color:12248829,emissive:165063,emissiveIntensity:.6,metalness:.85,roughness:.2});this.coreRing=new L(new Rt(2.55,.11,12,40),c),this.coreRing.position.copy(this.coreOrb.position),this.coreRing2=new L(new Rt(2.95,.08,12,40),n),this.coreRing2.position.copy(this.coreOrb.position),this.group.add(this.coreRing,this.coreRing2)}buildAirLanes(e){const t=new Ae({map:e.airLaneArrows,transparent:!0,opacity:.48,side:vt,depthWrite:!1});for(const n of this.blueprint.airPortalXs){const i=new L(new Nt(3.8,52),t);i.rotation.x=-Math.PI/2,i.position.set(n,Ec-1.2,-3),this.group.add(i)}}buildTrussesAndDome(e){const t=this.mapId==="roseManor",n=this.mapId==="ancientTomb";this.trussMat=new Re({map:e.trussMetal,color:t?10265519:n?14251782:16777215,roughness:.42,metalness:.55,transparent:!0,opacity:1}),this.trussStripMat=new Ae({color:t?16478597:n?3462041:3718648,transparent:!0,opacity:.72}),this.lightStripMat=new Ae({color:t?16708551:n?11006928:16317180,transparent:!0,opacity:.94});for(const i of this.blueprint.trussZs){const s=new L(new ae(Ot*2,1,1.45),this.trussMat);s.position.set(0,ur+.5,i),this.group.add(s);const a=new L(new ae(Ot*2-2,.1,.18),this.trussStripMat);if(a.position.set(0,ur+.04,i+.68),this.group.add(a),this.mapId==="spaceStation"||t){const o=new L(new Rt(Ot,.55,8,28,Math.PI),this.trussMat);o.position.set(0,ur+.4,i),this.group.add(o)}for(const o of[-15,-5,5,15]){const l=new L(new ae(3.8,.12,.36),this.lightStripMat);l.position.set(o,ur+.01,i-.5),this.group.add(l)}}}setTrussOpacity(e){const t=e>=.99;this.trussMat.opacity=e,this.trussMat.depthWrite=t,this.trussStripMat.opacity=Math.min(1,e+.08),this.trussStripMat.depthWrite=t,this.lightStripMat.opacity=t?.94:e*.55,this.lightStripMat.depthWrite=t}triggerCoreHitFlash(){this.coreFlashTimer=.35}setPreview(e,t,n,i){this.previewBox.visible=e,!(!e||!t||!n)&&(this.previewMat.color.setHex(i?4906624:16007006),n==="ground"?(this.previewBox.scale.set(1,1,1),this.previewBox.position.set(t.x,t.y+.24,t.z)):n==="ceiling"?(this.previewBox.scale.set(1,1,1),this.previewBox.position.set(t.x,t.y-.24,t.z)):(this.previewBox.scale.set(.32,2.2,1),this.previewBox.position.set(t.x,t.y,t.z)))}setBossDangerRing(e,t,n=0){if(this.bossDangerRing.visible=e,!e||!t)return;this.bossDangerRing.position.set(t.x,t.y+.14,t.z);const i=.4+n*.6;this.bossDangerRing.scale.set(i,i,1)}update(e,t){this.earthMesh&&(this.earthMesh.rotation.y+=e*.035);const n=this.blueprint.corePos.y+3.5;this.coreOrb.rotation.y+=e*.75,this.coreOrb.position.y=n+Math.sin(t*2)*.2,this.coreRing.rotation.x+=e*1.1,this.coreRing.rotation.y+=e*.55,this.coreRing2.rotation.z+=e*.75,this.coreRing2.rotation.x=Math.PI/3+Math.sin(t*.8)*.25;for(const i of this.portals)i.rotation.z-=e*1.35;this.torches.forEach((i,s)=>{const a=.92+Math.sin(t*7+s*1.3)*.12;i.scale.set(1,a,1)}),this.coreFlashTimer>0?(this.coreFlashTimer-=e,this.coreMat.emissive.setHex(16007006),this.coreMat.emissiveIntensity=2.6,this.coreGlowMat.color.setHex(16007006)):(this.coreMat.emissive.setHex(959977),this.coreMat.emissiveIntensity=1.55,this.coreGlowMat.color.setHex(3718648))}dispose(){this.group.traverse(e=>{const t=e;if(t.isMesh){t.geometry?.dispose();const n=Array.isArray(t.material)?t.material:[t.material];for(const i of n)i?.dispose()}})}}class Qv{constructor(e,t){E(this,"slots",[]);E(this,"slotMap",new Map);E(this,"group",new ot);E(this,"hitMeshesBySurface",{ground:[],wall:[],ceiling:[]});E(this,"allHitMeshes",[]);E(this,"visualMats");this.visualMats={ground:new Ae({map:e.slotBorderGround,transparent:!0,opacity:.42,depthWrite:!1}),wall:new Ae({map:e.slotBorderWall,transparent:!0,opacity:.5,depthWrite:!1,side:vt}),ceiling:new Ae({map:e.slotBorderCeiling,transparent:!0,opacity:.55,depthWrite:!1,side:vt})},this.rebuildForBlueprint(t)}addSlot(e,t,n,i,s,a){const o=new Nt(2.92,2.92),l=new Ae({visible:!1,side:vt}),c=new L(o,l);c.position.copy(n);const h=new Nt(2.68,2.68),u=new L(h,this.visualMats[t]);u.position.copy(n).addScaledVector(i,.04),t==="ground"?(c.rotation.x=-Math.PI/2,u.rotation.x=-Math.PI/2):t==="ceiling"?(c.rotation.x=Math.PI/2,u.rotation.x=Math.PI/2):(c.rotation.y=i.x>0?Math.PI/2:-Math.PI/2,u.rotation.y=c.rotation.y),c.userData.slotId=e,this.group.add(c,u);const f={id:e,surface:t,position:n.clone(),normal:i.clone(),lane:s,pairSlotId:a,occupiedTrapUid:null,hitMesh:c,visualMesh:u};this.slots.push(f),this.slotMap.set(e,f),this.allHitMeshes.push(c),this.hitMeshesBySurface[t].push(c)}rebuildForBlueprint(e){for(;this.group.children.length>0;){const n=this.group.children[0];this.group.remove(n),n.geometry?.dispose()}this.slots.length=0,this.slotMap.clear(),this.allHitMeshes.length=0,this.hitMeshesBySurface.ground.length=0,this.hitMeshesBySurface.wall.length=0,this.hitMeshesBySurface.ceiling.length=0,e.groundSlots.forEach((n,i)=>{this.addSlot(`g_${e.id}_${i}`,"ground",new C(n.x,n.y,n.z),new C(0,1,0),n.lane)});const t=new Map;e.wallSlots.forEach((n,i)=>{const s=`w_${e.id}_${i}`;if(this.addSlot(s,"wall",new C(n.x,n.y,n.z),new C(n.nx,0,0),n.lane),n.pairKey){const a=t.get(n.pairKey)??[];a.push(s),t.set(n.pairKey,a)}});for(const n of t.values())if(n.length===2){const i=this.slotMap.get(n[0]),s=this.slotMap.get(n[1]);i&&s&&(i.pairSlotId=s.id,s.pairSlotId=i.id)}e.ceilingSlots.forEach((n,i)=>{this.addSlot(`c_${e.id}_${i}`,"ceiling",new C(n.x,n.y,n.z),new C(0,-1,0),n.lane)})}getHitMeshesForFilter(e){return e?this.hitMeshesBySurface[e]:this.allHitMeshes}updateSlotVisibility(e,t){const n=["ground","wall","ceiling"];for(const i of n)t?e===i?this.visualMats[i].opacity=.85:this.visualMats[i].opacity=.1:this.visualMats[i].opacity=i==="ground"?.14:.18;for(const i of this.slots)i.visualMesh.visible=!i.occupiedTrapUid}checkCanPlace(e,t,n){const i=Mt[t];return e.occupiedTrapUid?{ok:!1,reason:"该槽位已有陷阱（右键或 X 拆除）"}:e.surface!==i.surface?{ok:!1,reason:`${i.shortName} 只能安装在【${Oi[i.surface]}】槽位`}:n.usedSlots+i.slotsCost>n.maxSlots?{ok:!1,reason:`陷阱格已满（需要 ${i.slotsCost} 格）`}:n.gold<i.cost?{ok:!1,reason:`金币不足（需要 ${i.cost}G）`}:{ok:!0,reason:`左键建造 ${i.shortName} (${i.cost}G · ${i.slotsCost}格)`}}resetAll(){for(const e of this.slots)e.occupiedTrapUid=null,e.visualMesh.visible=!0}}class e_{constructor(e,t){E(this,"canvas");E(this,"uiRoot");E(this,"renderer");E(this,"composer");E(this,"renderPass");E(this,"bloomPass");E(this,"scene");E(this,"fog");E(this,"hemiLight");E(this,"dirLight");E(this,"fillLight");E(this,"fpsCamera");E(this,"tacticalCamera");E(this,"textures");E(this,"audio");E(this,"input");E(this,"state");E(this,"save");E(this,"mapBuilder");E(this,"slotManager");E(this,"effects");E(this,"trapSystem");E(this,"enemySystem");E(this,"player");E(this,"menu");E(this,"hud");E(this,"rafId",0);E(this,"lastTime",0);E(this,"elapsed",0);E(this,"raycaster",new wh);E(this,"hoveredSlot",null);E(this,"tacticalTarget",new C(0,0,2));E(this,"tacticalHeight",46);E(this,"waveQueue",[]);E(this,"waveElapsed",0);E(this,"loop",e=>{this.rafId=requestAnimationFrame(this.loop);const t=Math.min(.05,Math.max(.001,(e-this.lastTime)/1e3));if(this.lastTime=e,this.elapsed+=t,this.textures.updateAnimated(t),this.mapBuilder.update(t,this.elapsed),this.state.phase==="playing"){if(this.state.elapsedTime+=t,this.state.viewMode==="fps")this.player.updateFps(t,this.input,this.fpsCamera,this.state,this.mapBuilder.blueprint),this.input.mouseDownLeft&&this.input.isPointerLocked&&this.state.selectedTrapSlotIndex===null&&!this.state.pendingBranch&&this.firePlayerWeapon();else{const a=28*t;this.input.keys.has("KeyW")&&(this.tacticalTarget.z-=a),this.input.keys.has("KeyS")&&(this.tacticalTarget.z+=a),this.input.keys.has("KeyA")&&(this.tacticalTarget.x-=a),this.input.keys.has("KeyD")&&(this.tacticalTarget.x+=a),this.tacticalTarget.x=vn.clamp(this.tacticalTarget.x,-20,20),this.tacticalTarget.z=vn.clamp(this.tacticalTarget.z,-24,24);const o=this.input.consumeWheel();o!==0&&(this.tacticalHeight=vn.clamp(this.tacticalHeight+o*.03,24,68)),this.updateTacticalCamera()}this.updateHoverAndPreview(),this.state.isDead?(this.state.respawnTimer-=t,this.state.respawnTimer<=0&&(this.state.isDead=!1,this.state.playerHp=this.state.playerMaxHp,this.state.playerShield=this.state.playerMaxShield,this.player.reset(this.mapBuilder.blueprint.playerSpawn))):this.elapsed-this.state.lastDamagedTime>4&&this.state.playerShield<this.state.playerMaxShield&&(this.state.playerShield=Math.min(this.state.playerMaxShield,this.state.playerShield+18*t)),this.state.ultActive&&(this.state.ultTimer-=t,this.state.ultTimer<=0&&(this.state.ultActive=!1));const n=In[this.state.difficulty],i=cn[this.state.mapId];if(this.state.isPrep)this.state.prepTimer-=t,this.state.prepTimer<=0&&this.startWaveNow(!1);else if(this.state.waveActive){for(this.waveElapsed+=t;this.waveQueue.length>0&&this.waveQueue[0].time<=this.waveElapsed;){const a=this.waveQueue.shift();this.enemySystem.spawnEnemy(a.type,a.lane,n.hpMul*i.hpMul)}if(this.waveQueue.length===0&&this.enemySystem.enemies.length===0){if(this.state.waveActive=!1,this.state.wave>=vo){this.finishMatch(!0);return}const a=hr[this.state.wave-1].bonusGold;this.state.gold+=a,this.audio.playWaveClear(),this.audio.setBgmMode("prep"),this.hud.showBanner(`第 ${this.state.wave} 波守卫成功！波次奖金 +${a}G`,!1,2.8),this.state.wave++,this.state.isPrep=!0,this.state.prepTimer=hr[this.state.wave-1].prepTime}}const s=this.state.viewMode==="fps"?this.fpsCamera:this.tacticalCamera;this.trapSystem.update(t,this.elapsed,this.state,this.enemySystem.enemies,s,(a,o,l,c)=>this.applyDamageToEnemy(a,o,l,c)),this.enemySystem.update(t,this.state,s,this.trapSystem,this.player.position,n.speedMul*i.speedMul,n.hpMul*i.hpMul,a=>this.damageCore(a),a=>this.damagePlayer(a),a=>this.handleEnemyKilled(a),(a,o)=>this.hud.showBanner(a,o,3.6)),this.effects.update(t,s,a=>{if(a.targetPos){this.effects.spawnParticles(a.pos,"#fb7185",10,5,6);for(const o of[...this.trapSystem.traps])o.position.distanceTo(a.targetPos)<=3.2&&this.trapSystem.damageTrap(o,a.damage,this.state)}}),this.hud.update(t,this.state,this.input.isPointerLocked,this.enemySystem.enemies,this.trapSystem.traps,this.player.position,this.fpsCamera.rotation.y,this.mapBuilder.blueprint),this.renderSceneWithCamera(s)}else{const n=this.elapsed*.14;this.tacticalCamera.position.set(Math.sin(n)*32,26,Math.cos(n)*34),this.tacticalCamera.lookAt(0,2,0),this.renderSceneWithCamera(this.tacticalCamera)}});E(this,"handleResize",()=>{const e=window.innerWidth,t=Math.max(1,window.innerHeight);this.renderer.setSize(e,t),this.composer.setSize(e,t),this.bloomPass.setSize(e,t),this.fpsCamera.aspect=e/t,this.fpsCamera.updateProjectionMatrix(),this.tacticalCamera.aspect=e/t,this.tacticalCamera.updateProjectionMatrix()});this.canvas=e,this.uiRoot=t,Wo.preloadFromManifest(),this.renderer=new ph({canvas:this.canvas,antialias:!0,powerPreference:"high-performance"}),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),this.renderer.setSize(window.innerWidth,window.innerHeight),this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=Ic,this.renderer.toneMapping=Pr,this.renderer.toneMappingExposure=1.16,this.scene=new No,this.fog=new Uo(792880,.0042),this.scene.fog=this.fog;const n=new wr(this.renderer);this.scene.environment=n.fromScene(new Eh,.04).texture,n.dispose(),this.hemiLight=new Th(15792639,3886443,1.35),this.scene.add(this.hemiLight),this.dirLight=new Cs(16777215,1.45),this.dirLight.position.set(16,36,14),this.dirLight.castShadow=!0,this.dirLight.shadow.mapSize.set(1024,1024),this.dirLight.shadow.camera.left=-34,this.dirLight.shadow.camera.right=34,this.dirLight.shadow.camera.top=34,this.dirLight.shadow.camera.bottom=-34,this.dirLight.shadow.camera.near=4,this.dirLight.shadow.camera.far=95,this.dirLight.shadow.bias=-5e-4,this.scene.add(this.dirLight),this.fillLight=new Cs(9684477,.55),this.fillLight.position.set(-18,22,-16),this.scene.add(this.fillLight);const i=new Ms(16007006,1.8,30);i.position.set(-12,4.5,-22);const s=new Ms(16007006,1.8,30);s.position.set(12,4.5,-22);const a=new Ms(3718648,2.2,34);a.position.set(0,5.5,23),this.scene.add(i,s,a);const o=window.innerWidth/Math.max(1,window.innerHeight);this.fpsCamera=new Ct(72,o,.15,260),this.scene.add(this.fpsCamera),this.tacticalCamera=new Ct(52,o,.5,280),this.updateTacticalCamera(),this.composer=new zg(this.renderer),this.renderPass=new Hg(this.scene,this.tacticalCamera),this.bloomPass=new ji(new Me(window.innerWidth,window.innerHeight),.24,.34,.94);const l=new Wg;this.composer.addPass(this.renderPass),this.composer.addPass(this.bloomPass),this.composer.addPass(l),this.textures=new Uv,this.audio=new Kg,this.input=new Zg(e),this.state=new jg,this.save=qg(),this.mapBuilder=new Pc(this.textures,this.state.mapId),this.applyMapAtmosphere(this.state.mapId),this.slotManager=new Qv(this.textures,this.mapBuilder.blueprint),this.scene.add(this.mapBuilder.group),this.scene.add(this.slotManager.group),this.hud=new Xv(this.uiRoot,{onSelectWeapon:c=>this.selectWeapon(c),onSelectTrapSlot:c=>this.selectTrapSlot(c),onUpgradeTrap:c=>this.trapSystem.upgradeTrapType(c,this.state),onChooseBranch:(c,h)=>this.chooseBranch(c,h),onToggleViewMode:()=>this.toggleViewMode(),onStartWaveEarly:()=>this.startWaveNow(!0),onRequestLock:()=>this.input.requestPointerLock(),onToggleMute:()=>this.audio.toggleMute(),onToggleQuality:()=>(this.state.highQuality=!this.state.highQuality,this.renderer.shadowMap.enabled=this.state.highQuality,this.state.highQuality)}),this.effects=new Bv(this.hud.floaterLayer,this.textures),this.scene.add(this.effects.group),this.trapSystem=new Wv(this.textures,this.slotManager,this.effects,this.audio),this.scene.add(this.trapSystem.group),this.enemySystem=new Hv(this.textures,this.effects,this.audio,this.mapBuilder),this.scene.add(this.enemySystem.group),this.player=new Gv(this.fpsCamera,this.audio,this.effects,this.textures),this.menu=new $v(this.uiRoot,this.textures,this.audio,{onSelectMap:c=>{this.selectMap(c),this.menu.showMainMenu(this.state,this.save)},onSelectDifficulty:c=>{this.audio.unlock(),this.state.difficulty=c,this.menu.showMainMenu(this.state,this.save)},onOpenLoadout:()=>{this.audio.unlock(),this.state.phase="loadout",this.menu.showLoadout(this.state)},onOpenTech:()=>{this.audio.unlock(),this.state.phase="tech",this.menu.showTechTree(this.state,this.save)},onBackToMenu:()=>{this.state.phase="menu",this.input.setEnabled(!1),this.hud.setVisible(!1),this.audio.setBgmMode("menu"),this.menu.showMainMenu(this.state,this.save)},onToggleTrapLoadout:c=>{const h=this.state.loadout.indexOf(c);h!==-1?this.state.loadout.splice(h,1):this.state.loadout.length<6&&this.state.loadout.push(c),this.menu.showLoadout(this.state)},onStartMatch:()=>this.startMatch(),onUpgradeTech:c=>this.upgradeTech(c),onResume:()=>this.resumeMatch(),onRestart:()=>this.startMatch()}),this.input.bindCallbacks({onAction:c=>this.handleActionKey(c),onLeftClick:()=>this.handleLeftClick(),onRightClick:()=>this.handleRightClick(),onLockChange:()=>{}}),window.addEventListener("resize",this.handleResize),this.audio.setBgmMode("menu"),this.menu.showMainMenu(this.state,this.save),this.lastTime=performance.now(),this.loop(this.lastTime)}applyMapAtmosphere(e){const t=cn[e];this.renderer.setClearColor(t.clearColor),this.fog.color.setHex(t.fogColor),this.fog.density=t.fogDensity,this.hemiLight.color.setHex(t.hemiSky),this.hemiLight.groundColor.setHex(t.hemiGround),this.hemiLight.intensity=t.hemiIntensity,this.dirLight.color.setHex(t.dirColor),this.dirLight.intensity=t.dirIntensity,this.fillLight.color.setHex(t.fillColor),this.fillLight.intensity=t.fillIntensity}selectMap(e){this.state.mapId!==e&&(this.state.mapId=e,this.scene.remove(this.mapBuilder.group),this.mapBuilder.dispose(),this.mapBuilder=new Pc(this.textures,e),this.scene.add(this.mapBuilder.group),this.slotManager.rebuildForBlueprint(this.mapBuilder.blueprint),this.enemySystem.setMapBuilder(this.mapBuilder),this.applyMapAtmosphere(e))}upgradeTech(e){const t=Rh.find(s=>s.id===e);if(!t)return;const n=this.save.techLevels[e];if(n>=t.maxLevel)return;const i=t.costs[n];this.save.techPoints<i||(this.save.techPoints-=i,this.save.techLevels[e]=n+1,yc(this.save),this.audio.playUpgrade(),this.menu.showTechTree(this.state,this.save))}startMatch(){this.audio.unlock(),this.audio.setBgmMode("prep"),this.trapSystem.clear(),this.enemySystem.clear(),this.effects.clear(),this.slotManager.resetAll(),this.player.reset(this.mapBuilder.blueprint.playerSpawn),this.waveQueue=[],this.waveElapsed=0;const e=In[this.state.difficulty],t=cn[this.state.mapId];this.state.resetForMatch(this.save,this.state.difficulty,this.state.loadout,e.startGoldBonus+t.startGoldBonus),this.state.phase="playing",this.state.prepTimer=hr[0].prepTime,this.tacticalTarget.set(0,0,2),this.tacticalHeight=46,this.updateTacticalCamera(),this.menu.hide(),this.hud.setVisible(!0),this.input.setEnabled(!0),this.player.setWeaponVisible(this.state.activeWeapon,!0),this.hud.showBanner(`【${t.name}】准备就绪：按 [4~9] 建塔，[Tab] 俯瞰直建直拆，[G] 提前开波！`,!1,4),this.input.requestPointerLock()}resumeMatch(){this.state.phase="playing",this.menu.hide(),this.input.setEnabled(!0),this.state.viewMode==="fps"&&this.input.requestPointerLock()}selectWeapon(e){this.state.activeWeapon=e,this.state.selectedTrapSlotIndex=null,this.player.setWeaponVisible(e,this.state.viewMode==="fps")}selectTrapSlot(e){e<0||e>=this.state.loadout.length||(this.state.selectedTrapSlotIndex===e?this.selectWeapon(1):(this.state.selectedTrapSlotIndex=e,this.state.activeWeapon=3,this.player.setWeaponVisible(3,this.state.viewMode==="fps")))}chooseBranch(e,t){this.trapSystem.selectBranch(e,t,this.state);const n=Mt[e].branches[t==="A"?0:1].name;this.hud.showBanner(`★ ${Mt[e].name} 已进化为【${n}】！`,!1,3.2),this.state.viewMode==="fps"&&this.input.requestPointerLock()}toggleViewMode(){this.state.phase==="playing"&&(this.state.viewMode==="fps"?(this.state.viewMode="tactical",this.input.exitPointerLock(),this.player.setWeaponVisible(this.state.activeWeapon,!1)):(this.state.viewMode="fps",this.player.setWeaponVisible(this.state.activeWeapon,!0),this.input.requestPointerLock()))}handleActionKey(e){if(this.state.pendingBranch){if(e==="KeyQ"){this.chooseBranch(this.state.pendingBranch.trapId,"A");return}if(e==="KeyE"){this.chooseBranch(this.state.pendingBranch.trapId,"B");return}}if(e==="Escape"){this.state.phase==="playing"?(this.state.phase="paused",this.input.setEnabled(!1),this.menu.showPaused()):this.state.phase==="paused"&&this.resumeMatch();return}if(this.state.phase==="playing")if(e==="Tab")this.toggleViewMode();else if(e==="Digit1")this.selectWeapon(1);else if(e==="Digit2")this.selectWeapon(2);else if(e==="Digit3")this.selectWeapon(3);else if(e>="Digit4"&&e<="Digit9")this.selectTrapSlot(Number(e.replace("Digit",""))-4);else if(e==="KeyU"){const t=this.state.getSelectedTrapId();t&&this.trapSystem.upgradeTrapType(t,this.state)}else e==="KeyX"?this.trySellHovered():e==="KeyG"?this.state.isPrep&&this.startWaveNow(!0):e==="KeyV"&&this.activateUltimate()}handleLeftClick(){if(this.audio.unlock(),this.state.phase!=="playing"||this.state.pendingBranch)return;if(this.state.viewMode==="fps"&&!this.input.isPointerLocked){this.input.requestPointerLock();return}const e=this.state.getSelectedTrapId();if(e){this.hoveredSlot&&this.trapSystem.placeTrap(this.hoveredSlot,e,this.state);return}this.state.viewMode==="fps"&&this.firePlayerWeapon()}handleRightClick(){this.state.phase==="playing"&&this.trySellHovered()}trySellHovered(){this.hoveredSlot?.occupiedTrapUid&&this.trapSystem.sellTrapBySlot(this.hoveredSlot,this.state)}activateUltimate(){this.state.ultEnergy<100||this.state.ultActive||(this.state.ultEnergy=0,this.state.ultActive=!0,this.state.ultTimer=10,this.audio.playUlt(),this.hud.showBanner("★ 狂热超载开启！武器射速翻倍 + 全场陷阱攻速 +65%！",!1,3))}startWaveNow(e){if(!this.state.isPrep||this.state.phase!=="playing")return;if(e){const n=Math.max(50,Math.round(this.state.prepTimer*10));this.state.gold+=n,this.audio.playGold(),this.hud.showBanner(`提前开波奖励 +${n}G！`,!1,2)}const t=hr[this.state.wave-1];this.state.isPrep=!1,this.state.waveActive=!0,this.waveElapsed=0,this.waveQueue=[],this.audio.setBgmMode(this.state.wave===vo?"boss":"combat");for(const n of t.groups)for(let i=0;i<n.count;i++){let s;const a=this.state.mapId;if(n.lane==="air")a==="spaceStation"||a==="ancientTomb"?s=i%2===0?"airLeft":"airRight":s="air";else if(a==="spaceStation"){const o=this.state.wave>=4;n.lane==="both"||n.lane==="sideBoth"?s=o?i%3===0?"left":i%3===1?"center":"right":i%2===0?"left":"right":n.lane==="sideLeft"?s=o&&i%2===1?"center":"left":n.lane==="sideRight"?s=o&&i%2===1?"center":"right":s=n.lane}else if(a==="allianceTower"){const o=this.state.wave>=4;n.lane==="both"?s=i%2===0?"left":"right":n.lane==="sideBoth"?s=o?i%2===0?"sideLeft":"sideRight":i%2===0?"left":"right":n.lane==="sideLeft"?s=o?"sideLeft":"left":n.lane==="sideRight"?s=o?"sideRight":"right":s=n.lane}else if(a==="roseManor"){const o=this.state.wave>=9;n.lane==="both"?s=i%2===0?"left":"right":n.lane==="sideBoth"?s=o?i%2===0?"upperLeft":"upperRight":i%2===0?"left":"right":n.lane==="sideLeft"?s=o?"upperLeft":"left":n.lane==="sideRight"?s=o?"upperRight":"right":s=n.lane}else{const o=this.state.wave>=9;n.lane==="both"?s=i%2===0?"left":"right":n.lane==="sideBoth"?s=o?i%2===0?"upperLeft":"upperRight":i%2===0?"left":"right":n.lane==="sideLeft"?s=o?"upperLeft":"left":n.lane==="sideRight"?s=o?"upperRight":"right":s=n.lane}this.waveQueue.push({type:n.type,lane:s,time:n.delay+i*n.interval})}this.waveQueue.sort((n,i)=>n.time-i.time),t.banner?(this.hud.showBanner(t.banner,!!t.dangerBanner,4.6),t.dangerBanner&&this.audio.playAlert()):this.hud.showBanner(`WAVE ${this.state.wave} 开始进攻！`,!1,2.2)}applyDamageToEnemy(e,t,n,i=!1,s=!1){if(e.hp<=0)return;let a=t;e.weakenTimer>0&&(a*=1.3),e.bossStunTimer>0&&(a*=1.4),s&&e.bossCharging&&(e.bossChargeDmgTaken+=a),e.hp-=a,e.hitFlashTimer=.08,n?this.state.addTrapDamage(n,a):(this.state.weaponDamageDealt+=a,this.hud.triggerHitMarker(i),this.audio.playHit(i)),this.effects.spawnFloater(e.position.clone().add(new C(0,e.cfg.height*.9,0)),`-${Math.round(a)}`,i?"crit":"normal"),e.hp<=0&&this.handleEnemyKilled(e)}handleEnemyKilled(e){const t=In[this.state.difficulty],n=cn[this.state.mapId],i=Math.round(e.cfg.gold*t.goldMul*n.goldMul),s=e.bountyBonus>0?Math.round(i*e.bountyBonus):0,a=i+s;this.state.gold+=a,this.state.bountyGoldEarned+=s,this.state.kills++,this.state.ultActive||(this.state.ultEnergy=Math.min(100,this.state.ultEnergy+e.cfg.ultCharge*this.state.ultChargeMul)),this.audio.playGold(),this.effects.spawnParticles(e.position.clone().add(new C(0,e.cfg.height*.5,0)),e.cfg.accentColor,e.type==="boss"?40:e.cfg.isHeavy?14:8,e.type==="boss"?11:5.5,8,e.type==="boss"?1.5:1),s>0&&this.effects.spawnFloater(e.position.clone().add(new C(0,1.5,0)),`+${a}G★`,"gold"),this.enemySystem.removeEnemy(e)}firePlayerWeapon(){this.player.tryFireWeapon(this.fpsCamera,this.state,this.enemySystem.enemies,this.trapSystem.traps,(e,t,n,i)=>this.applyDamageToEnemy(e,t,null,n,i),(e,t)=>{const n=this.trapSystem.repairTrap(e,t);n>0&&this.effects.spawnFloater(e.position.clone().add(new C(0,1.6,0)),`+${Math.round(n)}`,"heal")})}damageCore(e){this.state.coreHp=Math.max(0,this.state.coreHp-e),this.state.leaks++,this.mapBuilder.triggerCoreHitFlash(),this.audio.playCoreHit(),this.hud.triggerDamageFlash(),this.state.coreHp<=0&&this.state.phase==="playing"&&this.finishMatch(!1)}damagePlayer(e){if(this.state.isDead)return;this.state.lastDamagedTime=this.elapsed,this.hud.triggerDamageFlash();let t=e;if(this.state.playerShield>0){const n=Math.min(this.state.playerShield,t);this.state.playerShield-=n,t-=n}this.state.playerHp=Math.max(0,this.state.playerHp-t),this.state.playerHp<=0&&(this.state.isDead=!0,this.state.respawnTimer=5)}finishMatch(e){this.state.phase=e?"victory":"defeat",this.input.setEnabled(!1),this.hud.setVisible(!1),this.audio.setBgmMode("menu");const t=In[this.state.difficulty],n=cn[this.state.mapId],i=e?12:Math.floor(this.state.wave*.6),s=Math.max(1,Math.round(i*t.techMul*n.techMul));this.save.techPoints+=s,this.save.bestWave=Math.max(this.save.bestWave,this.state.wave),e&&this.save.wins[this.state.difficulty]++,yc(this.save),this.menu.showResult(e,this.state,s)}updateTacticalCamera(){this.tacticalCamera.position.set(this.tacticalTarget.x,this.tacticalHeight,this.tacticalTarget.z+this.tacticalHeight*.68),this.tacticalCamera.lookAt(this.tacticalTarget.x,1.5,this.tacticalTarget.z)}updateHoverAndPreview(){const e=this.state.getSelectedTrapId(),t=e!==null,n=this.state.viewMode==="fps"?this.fpsCamera:this.tacticalCamera,i=t?Mt[e].surface:null;this.slotManager.updateSlotVisibility(i,t||this.state.viewMode==="tactical"),this.state.viewMode==="tactical"?this.mapBuilder.setTrussOpacity(i==="ceiling"?.55:.16):this.mapBuilder.setTrussOpacity(1);const s=this.state.viewMode==="fps"?new Me(0,0):new Me(this.input.getMouseNDC().x,this.input.getMouseNDC().y);this.raycaster.setFromCamera(s,n);const a=this.slotManager.getHitMeshesForFilter(i),o=this.raycaster.intersectObjects(a,!1);if(o.length>0&&(this.state.viewMode==="tactical"||o[0].distance<=26)){const l=o[0].object.userData.slotId,c=this.slotManager.slotMap.get(l)??null;if(this.hoveredSlot=c,c&&e){const h=this.slotManager.checkCanPlace(c,e,this.state);this.mapBuilder.setPreview(!0,c.position,c.surface,h.ok),this.hud.setAimPrompt(h.reason,h.ok);return}if(c&&c.occupiedTrapUid&&!e){const h=this.trapSystem.traps.find(u=>u.uid===c.occupiedTrapUid);if(h){const u=Math.round(h.totalSpent*this.state.refundRate);this.hud.setAimPrompt(`${Mt[h.trapId].shortName} HP:${Math.ceil(h.hp)}/${h.maxHp} · 右键/X 拆除(+${u}G)`),this.mapBuilder.setPreview(!1);return}}}else this.hoveredSlot=null;this.mapBuilder.setPreview(!1),this.hud.setAimPrompt(null)}renderSceneWithCamera(e){this.state.highQuality?(this.renderPass.camera=e,this.composer.render()):this.renderer.render(this.scene,e)}dispose(){cancelAnimationFrame(this.rafId),window.removeEventListener("resize",this.handleResize),this.audio.dispose(),this.input.dispose(),this.mapBuilder.dispose(),this.textures.dispose(),this.renderer.dispose()}}const t_=document.getElementById("game-canvas"),n_=document.getElementById("ui-root"),i_=new e_(t_,n_);window.addEventListener("beforeunload",()=>{i_.dispose()});

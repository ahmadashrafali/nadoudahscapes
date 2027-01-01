(()=>{var fx=Object.defineProperty;var px=(i,e)=>{for(var t in e)fx(i,t,{get:e[t],enumerable:!0})};var Im=0,fd=1,Pm=2;var Mr=1,Lm=2,Co=3,Bi=0,gn=1,It=2,gs=0,Io=1,$a=2,pd=3,md=4,Dm=5;var Sr=100,Nm=101,Fm=102,Um=103,Om=104,Bm=200,zm=201,km=202,Hm=203,gd=204,xd=205,Gm=206,Vm=207,Wm=208,Xm=209,qm=210,Ym=211,$m=212,Km=213,Zm=214,vc=0,Mc=1,Sc=2,ao=3,bc=4,Ec=5,Tc=6,wc=7,_d=0,Jm=1,jm=2,ci=0,Ka=1,Za=2,Ja=3,br=4,ja=5,Qa=6,el=7,id="attached",Qm="detached",yd=300,xs=301,ks=302,tl=303,nl=304,Mi=1e3,zn=1001,lo=1002,Rt=1003,Po=1004;var il=1005;var Kt=1006,Zc=1007;var zi=1008;var Gn=1009,vd=1010,Md=1011,Lo=1012,Jc=1013,Ei=1014,bn=1015,rn=1016,jc=1017,Qc=1018,Er=1020,Sd=35902,bd=35899,Ed=1021,Td=1022,hi=1023,Fi=1026,ki=1027,eh=1028,th=1029,Hs=1030,nh=1031;var ih=1033,sl=33776,rl=33777,ol=33778,al=33779,sh=35840,rh=35841,oh=35842,ah=35843,lh=36196,ch=37492,hh=37496,uh=37488,dh=37489,ll=37490,fh=37491,ph=37808,mh=37809,gh=37810,xh=37811,_h=37812,yh=37813,vh=37814,Mh=37815,Sh=37816,bh=37817,Eh=37818,Th=37819,wh=37820,Ah=37821,Rh=36492,Ch=36494,Ih=36495,Ph=36283,Lh=36284,cl=36285,Dh=36286,hl=2200,e0=2201,t0=2202,lr=2300,cr=2301,_c=2302,sd=2303,or=2400,ar=2401,ba=2402,Nh=2500,n0=2501,wd=0,ul=1,Do=2,i0=3200,Fh=3201;var Uh=0,s0=1,_s="",Mt="srgb",Dn="srgb-linear",Ea="linear",dt="srgb";var yc=7680;var r0=519,o0=512,a0=513,l0=514,Ad=515,c0=516,h0=517,Rd=518,Cd=519,Id=35044;var Pd="300 es",oi=2e3,co=2001;function mx(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}var gx={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(gx.Float16Array=Float16Array);function xx(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function ho(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function u0(){let i=ho("canvas");return i.style.display="block",i}var Np={},uo=null;function Ta(...i){let e="THREE."+i.shift();uo?uo("log",e,...i):console.log(e,...i)}function d0(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Fe(...i){i=d0(i);let e="THREE."+i.shift();if(uo)uo("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function ze(...i){i=d0(i);let e="THREE."+i.shift();if(uo)uo("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function ai(...i){let e=i.join(" ");e in Np||(Np[e]=!0,Fe(...i))}function f0(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var p0={[vc]:vc,[Sc]:Tc,[bc]:bc,[ao]:Ec,[Mc]:Mc,[Tc]:Sc,[wc]:wc,[Ec]:ao},Si=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},vn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Fp=1234567,ya=Math.PI/180,hr=180/Math.PI;function Hi(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(vn[i&255]+vn[i>>8&255]+vn[i>>16&255]+vn[i>>24&255]+"-"+vn[e&255]+vn[e>>8&255]+"-"+vn[e>>16&15|64]+vn[e>>24&255]+"-"+vn[t&63|128]+vn[t>>8&255]+"-"+vn[t>>16&255]+vn[t>>24&255]+vn[n&255]+vn[n>>8&255]+vn[n>>16&255]+vn[n>>24&255]).toLowerCase()}function je(i,e,t){return Math.max(e,Math.min(t,i))}function Ld(i,e){return(i%e+e)%e}function _x(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function yx(i,e,t){return i!==e?(t-i)/(e-i):0}function va(i,e,t){return(1-t)*i+t*e}function vx(i,e,t,n){return va(i,e,1-Math.exp(-t*n))}function Mx(i,e=1){return e-Math.abs(Ld(i,e*2)-e)}function Sx(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function bx(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Ex(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Tx(i,e){return i+Math.random()*(e-i)}function wx(i){return i*(.5-Math.random())}function Ax(i){i!==void 0&&(Fp=i);let e=Fp+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Rx(i){return i*ya}function Cx(i){return i*hr}function Ix(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function Px(i){return Math.pow(2,Math.ceil(Math.log2(i)))}function dl(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Lx(i,e,t,n,s){let r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+n)/2),h=o((e+n)/2),u=r((e-n)/2),d=o((e-n)/2),f=r((n-e)/2),m=o((n-e)/2);switch(s){case"XYX":i.set(a*h,l*u,l*d,a*c);break;case"YZY":i.set(l*d,a*h,l*u,a*c);break;case"ZXZ":i.set(l*u,l*d,a*h,a*c);break;case"XZX":i.set(a*h,l*m,l*f,a*c);break;case"YXY":i.set(l*f,a*h,l*m,a*c);break;case"ZYZ":i.set(l*m,l*f,a*h,a*c);break;default:Fe("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Oh(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Dd(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=Oh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function Nd(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=Oh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var Bh={DEG2RAD:ya,RAD2DEG:hr,generateUUID:Hi,clamp:je,euclideanModulo:Ld,mapLinear:_x,inverseLerp:yx,lerp:va,damp:vx,pingpong:Mx,smoothstep:Sx,smootherstep:bx,randInt:Ex,randFloat:Tx,randFloatSpread:wx,seededRandom:Ax,degToRad:Rx,radToDeg:Cx,isPowerOfTwo:Ix,ceilPowerOfTwo:Px,floorPowerOfTwo:dl,setQuaternionFromProperEuler:Lx,normalize:Nd,denormalize:Dd},ue=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=je(this.x,e.x,t.x),this.y=je(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=je(this.x,e,t),this.y=je(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(je(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(je(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},$t=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],d=r[o+0],f=r[o+1],m=r[o+2],y=r[o+3];if(u!==y||l!==d||c!==f||h!==m){let g=l*d+c*f+h*m+u*y;g<0&&(d=-d,f=-f,m=-m,y=-y,g=-g);let x=1-a;if(g<.9995){let E=Math.acos(g),b=Math.sin(E);x=Math.sin(x*E)/b,a=Math.sin(a*E)/b,l=l*x+d*a,c=c*x+f*a,h=h*x+m*a,u=u*x+y*a}else{l=l*x+d*a,c=c*x+f*a,h=h*x+m*a,u=u*x+y*a;let E=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=E,c*=E,h*=E,u*=E}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[o],d=r[o+1],f=r[o+2],m=r[o+3];return e[t]=a*m+h*u+l*f-c*d,e[t+1]=l*m+h*d+c*u-a*f,e[t+2]=c*m+h*f+a*d-l*u,e[t+3]=h*m-a*u-l*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),u=a(r/2),d=l(n/2),f=l(s/2),m=l(r/2);switch(o){case"XYZ":this._x=d*h*u+c*f*m,this._y=c*f*u-d*h*m,this._z=c*h*m+d*f*u,this._w=c*h*u-d*f*m;break;case"YXZ":this._x=d*h*u+c*f*m,this._y=c*f*u-d*h*m,this._z=c*h*m-d*f*u,this._w=c*h*u+d*f*m;break;case"ZXY":this._x=d*h*u-c*f*m,this._y=c*f*u+d*h*m,this._z=c*h*m+d*f*u,this._w=c*h*u-d*f*m;break;case"ZYX":this._x=d*h*u-c*f*m,this._y=c*f*u+d*h*m,this._z=c*h*m-d*f*u,this._w=c*h*u+d*f*m;break;case"YZX":this._x=d*h*u+c*f*m,this._y=c*f*u+d*h*m,this._z=c*h*m-d*f*u,this._w=c*h*u-d*f*m;break;case"XZY":this._x=d*h*u-c*f*m,this._y=c*f*u-d*h*m,this._z=c*h*m+d*f*u,this._w=c*h*u+d*f*m;break;default:Fe("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],h=t[6],u=t[10],d=n+a+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(o-s)*f}else if(n>a&&n>u){let f=2*Math.sqrt(1+n-a-u);this._w=(h-l)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+c)/f}else if(a>u){let f=2*Math.sqrt(1+a-n-u);this._w=(r-c)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-n-a);this._w=(o-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(je(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=this.dot(e);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let l=1-t;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},D=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Up.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Up.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*n),h=2*(a*t-r*s),u=2*(r*n-o*t);return this.x=t+l*c+o*u-a*h,this.y=n+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=je(this.x,e.x,t.x),this.y=je(this.y,e.y,t.y),this.z=je(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=je(this.x,e,t),this.y=je(this.y,e,t),this.z=je(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(je(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Au.copy(this).projectOnVector(e),this.sub(Au)}reflect(e){return this.sub(Au.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(je(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Au=new D,Up=new $t,We=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c)}set(e,t,n,s,r,o,a,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],f=n[5],m=n[8],y=s[0],g=s[3],x=s[6],E=s[1],b=s[4],M=s[7],_=s[2],v=s[5],p=s[8];return r[0]=o*y+a*E+l*_,r[3]=o*g+a*b+l*v,r[6]=o*x+a*M+l*p,r[1]=c*y+h*E+u*_,r[4]=c*g+h*b+u*v,r[7]=c*x+h*M+u*p,r[2]=d*y+f*E+m*_,r[5]=d*g+f*b+m*v,r[8]=d*x+f*M+m*p,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*o*h-t*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=h*o-a*c,d=a*l-h*r,f=c*r-o*l,m=t*u+n*d+s*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/m;return e[0]=u*y,e[1]=(s*c-h*n)*y,e[2]=(a*n-s*o)*y,e[3]=d*y,e[4]=(h*t-s*l)*y,e[5]=(s*r-a*t)*y,e[6]=f*y,e[7]=(n*l-c*t)*y,e[8]=(o*t-n*r)*y,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return ai("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Ru.makeScale(e,t)),this}rotate(e){return ai("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Ru.makeRotation(-e)),this}translate(e,t){return ai("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Ru.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Ru=new We,Op=new We().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Bp=new We().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Dx(){let i={enabled:!0,workingColorSpace:Dn,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===dt&&(s.r=ss(s.r),s.g=ss(s.g),s.b=ss(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===dt&&(s.r=oo(s.r),s.g=oo(s.g),s.b=oo(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===_s?Ea:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Dn]:{primaries:e,whitePoint:n,transfer:Ea,toXYZ:Op,fromXYZ:Bp,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Mt},outputColorSpaceConfig:{drawingBufferColorSpace:Mt}},[Mt]:{primaries:e,whitePoint:n,transfer:dt,toXYZ:Op,fromXYZ:Bp,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Mt}}}),i}var Ze=Dx();function ss(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function oo(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Gr,Ac=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Gr===void 0&&(Gr=ho("canvas")),Gr.width=e.width,Gr.height=e.height;let s=Gr.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Gr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=ho("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=ss(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(ss(t[n]/255)*255):t[n]=ss(t[n]);return{data:t,width:e.width,height:e.height}}else return Fe("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Nx=0,fo=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Nx++}),this.uuid=Hi(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Cu(s[o].image)):r.push(Cu(s[o]))}else r=Cu(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Cu(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Ac.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Fe("Texture: Unable to serialize Texture."),{})}var Fx=0,Iu=new D,sn=class i extends Si{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=zn,s=zn,r=Kt,o=zi,a=hi,l=Gn,c=i.DEFAULT_ANISOTROPY,h=_s){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Fx++}),this.uuid=Hi(),this.name="",this.source=new fo(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new ue(0,0),this.repeat=new ue(1,1),this.center=new ue(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new We,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Iu).x}get height(){return this.source.getSize(Iu).y}get depth(){return this.source.getSize(Iu).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Fe(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Fe(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==yd)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Mi:e.x=e.x-Math.floor(e.x);break;case zn:e.x=e.x<0?0:1;break;case lo:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Mi:e.y=e.y-Math.floor(e.y);break;case zn:e.y=e.y<0?0:1;break;case lo:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};sn.DEFAULT_IMAGE=null;sn.DEFAULT_MAPPING=yd;sn.DEFAULT_ANISOTROPY=1;var ut=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=je(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],m=l[9],y=l[2],g=l[6],x=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-y)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+y)<.1&&Math.abs(m+g)<.1&&Math.abs(c+f+x-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let b=(c+1)/2,M=(f+1)/2,_=(x+1)/2,v=(h+d)/4,p=(u+y)/4,S=(m+g)/4;return b>M&&b>_?b<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(b),s=v/n,r=p/n):M>_?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=v/s,r=S/s):_<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(_),n=p/r,s=S/r),this.set(n,s,r,t),this}let E=Math.sqrt((g-m)*(g-m)+(u-y)*(u-y)+(d-h)*(d-h));return Math.abs(E)<.001&&(E=1),this.x=(g-m)/E,this.y=(u-y)/E,this.z=(d-h)/E,this.w=Math.acos((c+f+x-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=je(this.x,e.x,t.x),this.y=je(this.y,e.y,t.y),this.z=je(this.z,e.z,t.z),this.w=je(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=je(this.x,e,t),this.y=je(this.y,e,t),this.z=je(this.z,e,t),this.w=je(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(je(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Rc=class extends Si{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Kt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new ut(0,0,e,t),this.scissorTest=!1,this.viewport=new ut(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new sn({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Kt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,o=this.textures.length;r<o;r++){let a=this.textures[r],l=a.images?a.images[0]:a.image;l.width=e,l.height=t,l.depth=n,a.isData3DTexture!==!0&&(a.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new fo(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Xt=class extends Rc{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},wa=class extends sn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Rt,this.minFilter=Rt,this.wrapR=zn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Cc=class extends sn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Rt,this.minFilter=Rt,this.wrapR=zn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Ce=class i{static{this.prototype.isMatrix4=!0}constructor(e,t,n,s,r,o,a,l,c,h,u,d,f,m,y,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c,h,u,d,f,m,y,g)}set(e,t,n,s,r,o,a,l,c,h,u,d,f,m,y,g){let x=this.elements;return x[0]=e,x[4]=t,x[8]=n,x[12]=s,x[1]=r,x[5]=o,x[9]=a,x[13]=l,x[2]=c,x[6]=h,x[10]=u,x[14]=d,x[3]=f,x[7]=m,x[11]=y,x[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/Vr.setFromMatrixColumn(e,0).length(),r=1/Vr.setFromMatrixColumn(e,1).length(),o=1/Vr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let d=o*h,f=o*u,m=a*h,y=a*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=f+m*c,t[5]=d-y*c,t[9]=-a*l,t[2]=y-d*c,t[6]=m+f*c,t[10]=o*l}else if(e.order==="YXZ"){let d=l*h,f=l*u,m=c*h,y=c*u;t[0]=d+y*a,t[4]=m*a-f,t[8]=o*c,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=f*a-m,t[6]=y+d*a,t[10]=o*l}else if(e.order==="ZXY"){let d=l*h,f=l*u,m=c*h,y=c*u;t[0]=d-y*a,t[4]=-o*u,t[8]=m+f*a,t[1]=f+m*a,t[5]=o*h,t[9]=y-d*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let d=o*h,f=o*u,m=a*h,y=a*u;t[0]=l*h,t[4]=m*c-f,t[8]=d*c+y,t[1]=l*u,t[5]=y*c+d,t[9]=f*c-m,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let d=o*l,f=o*c,m=a*l,y=a*c;t[0]=l*h,t[4]=y-d*u,t[8]=m*u+f,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-c*h,t[6]=f*u+m,t[10]=d-y*u}else if(e.order==="XZY"){let d=o*l,f=o*c,m=a*l,y=a*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=d*u+y,t[5]=o*h,t[9]=f*u-m,t[2]=m*u-f,t[6]=a*h,t[10]=y*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Ux,e,Ox)}lookAt(e,t,n){let s=this.elements;return $n.subVectors(e,t),$n.lengthSq()===0&&($n.z=1),$n.normalize(),Is.crossVectors(n,$n),Is.lengthSq()===0&&(Math.abs(n.z)===1?$n.x+=1e-4:$n.z+=1e-4,$n.normalize(),Is.crossVectors(n,$n)),Is.normalize(),zl.crossVectors($n,Is),s[0]=Is.x,s[4]=zl.x,s[8]=$n.x,s[1]=Is.y,s[5]=zl.y,s[9]=$n.y,s[2]=Is.z,s[6]=zl.z,s[10]=$n.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],f=n[13],m=n[2],y=n[6],g=n[10],x=n[14],E=n[3],b=n[7],M=n[11],_=n[15],v=s[0],p=s[4],S=s[8],w=s[12],R=s[1],I=s[5],L=s[9],P=s[13],F=s[2],B=s[6],k=s[10],H=s[14],K=s[3],G=s[7],$=s[11],re=s[15];return r[0]=o*v+a*R+l*F+c*K,r[4]=o*p+a*I+l*B+c*G,r[8]=o*S+a*L+l*k+c*$,r[12]=o*w+a*P+l*H+c*re,r[1]=h*v+u*R+d*F+f*K,r[5]=h*p+u*I+d*B+f*G,r[9]=h*S+u*L+d*k+f*$,r[13]=h*w+u*P+d*H+f*re,r[2]=m*v+y*R+g*F+x*K,r[6]=m*p+y*I+g*B+x*G,r[10]=m*S+y*L+g*k+x*$,r[14]=m*w+y*P+g*H+x*re,r[3]=E*v+b*R+M*F+_*K,r[7]=E*p+b*I+M*B+_*G,r[11]=E*S+b*L+M*k+_*$,r[15]=E*w+b*P+M*H+_*re,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],h=e[2],u=e[6],d=e[10],f=e[14],m=e[3],y=e[7],g=e[11],x=e[15],E=l*f-c*d,b=a*f-c*u,M=a*d-l*u,_=o*f-c*h,v=o*d-l*h,p=o*u-a*h;return t*(y*E-g*b+x*M)-n*(m*E-g*_+x*v)+s*(m*b-y*_+x*p)-r*(m*M-y*v+g*p)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],o=e[5],a=e[9],l=e[2],c=e[6],h=e[10];return t*(o*h-a*c)-n*(r*h-a*l)+s*(r*c-o*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=e[9],d=e[10],f=e[11],m=e[12],y=e[13],g=e[14],x=e[15],E=t*a-n*o,b=t*l-s*o,M=t*c-r*o,_=n*l-s*a,v=n*c-r*a,p=s*c-r*l,S=h*y-u*m,w=h*g-d*m,R=h*x-f*m,I=u*g-d*y,L=u*x-f*y,P=d*x-f*g,F=E*P-b*L+M*I+_*R-v*w+p*S;if(F===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let B=1/F;return e[0]=(a*P-l*L+c*I)*B,e[1]=(s*L-n*P-r*I)*B,e[2]=(y*p-g*v+x*_)*B,e[3]=(d*v-u*p-f*_)*B,e[4]=(l*R-o*P-c*w)*B,e[5]=(t*P-s*R+r*w)*B,e[6]=(g*M-m*p-x*b)*B,e[7]=(h*p-d*M+f*b)*B,e[8]=(o*L-a*R+c*S)*B,e[9]=(n*R-t*L-r*S)*B,e[10]=(m*v-y*M+x*E)*B,e[11]=(u*M-h*v-f*E)*B,e[12]=(a*w-o*I-l*S)*B,e[13]=(t*I-n*w+s*S)*B,e[14]=(y*b-m*_-g*E)*B,e[15]=(h*_-u*b+d*E)*B,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,h=o+o,u=a+a,d=r*c,f=r*h,m=r*u,y=o*h,g=o*u,x=a*u,E=l*c,b=l*h,M=l*u,_=n.x,v=n.y,p=n.z;return s[0]=(1-(y+x))*_,s[1]=(f+M)*_,s[2]=(m-b)*_,s[3]=0,s[4]=(f-M)*v,s[5]=(1-(d+x))*v,s[6]=(g+E)*v,s[7]=0,s[8]=(m+b)*p,s[9]=(g-E)*p,s[10]=(1-(d+y))*p,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let o=Vr.set(s[0],s[1],s[2]).length(),a=Vr.set(s[4],s[5],s[6]).length(),l=Vr.set(s[8],s[9],s[10]).length();r<0&&(o=-o),xi.copy(this);let c=1/o,h=1/a,u=1/l;return xi.elements[0]*=c,xi.elements[1]*=c,xi.elements[2]*=c,xi.elements[4]*=h,xi.elements[5]*=h,xi.elements[6]*=h,xi.elements[8]*=u,xi.elements[9]*=u,xi.elements[10]*=u,t.setFromRotationMatrix(xi),n.x=o,n.y=a,n.z=l,this}makePerspective(e,t,n,s,r,o,a=oi,l=!1){let c=this.elements,h=2*r/(t-e),u=2*r/(n-s),d=(t+e)/(t-e),f=(n+s)/(n-s),m,y;if(l)m=r/(o-r),y=o*r/(o-r);else if(a===oi)m=-(o+r)/(o-r),y=-2*o*r/(o-r);else if(a===co)m=-o/(o-r),y=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=y,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=oi,l=!1){let c=this.elements,h=2/(t-e),u=2/(n-s),d=-(t+e)/(t-e),f=-(n+s)/(n-s),m,y;if(l)m=1/(o-r),y=o/(o-r);else if(a===oi)m=-2/(o-r),y=-(o+r)/(o-r);else if(a===co)m=-1/(o-r),y=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=m,c[14]=y,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Vr=new D,xi=new Ce,Ux=new D(0,0,0),Ox=new D(1,1,1),Is=new D,zl=new D,$n=new D,zp=new Ce,kp=new $t,rs=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(je(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-je(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(je(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-je(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(je(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-je(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:Fe("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return zp.makeRotationFromQuaternion(e),this.setFromRotationMatrix(zp,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return kp.setFromEuler(this),this.setFromQuaternion(kp,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};rs.DEFAULT_ORDER="XYZ";var po=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Bx=0,Hp=new D,Wr=new $t,ji=new Ce,kl=new D,oa=new D,zx=new D,kx=new $t,Gp=new D(1,0,0),Vp=new D(0,1,0),Wp=new D(0,0,1),Xp={type:"added"},Hx={type:"removed"},Xr={type:"childadded",child:null},Pu={type:"childremoved",child:null},Lu=!0,Du=!0,qt=class i extends Si{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Bx++}),this.uuid=Hi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new D,t=new rs,n=new $t,s=new D(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ce},normalMatrix:{value:new We}}),this.matrix=new Ce,this.matrixWorld=new Ce,this.matrixAutoUpdate=Lu,this.matrixWorldAutoUpdate=Du,this.matrixWorldNeedsUpdate=!1,this.layers=new po,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Wr.setFromAxisAngle(e,t),this.quaternion.multiply(Wr),this}rotateOnWorldAxis(e,t){return Wr.setFromAxisAngle(e,t),this.quaternion.premultiply(Wr),this}rotateX(e){return this.rotateOnAxis(Gp,e)}rotateY(e){return this.rotateOnAxis(Vp,e)}rotateZ(e){return this.rotateOnAxis(Wp,e)}translateOnAxis(e,t){return Hp.copy(e).applyQuaternion(this.quaternion),this.position.add(Hp.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Gp,e)}translateY(e){return this.translateOnAxis(Vp,e)}translateZ(e){return this.translateOnAxis(Wp,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ji.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?kl.copy(e):kl.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),oa.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ji.lookAt(oa,kl,this.up):ji.lookAt(kl,oa,this.up),this.quaternion.setFromRotationMatrix(ji),s&&(ji.extractRotation(s.matrixWorld),Wr.setFromRotationMatrix(ji),this.quaternion.premultiply(Wr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(ze("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Xp),Xr.child=e,this.dispatchEvent(Xr),Xr.child=null):ze("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Hx),Pu.child=e,this.dispatchEvent(Pu),Pu.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ji.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ji.multiply(e.parent.matrixWorld)),e.applyMatrix4(ji),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Xp),Xr.child=e,this.dispatchEvent(Xr),Xr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(oa,e,zx),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(oa,kx,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),h=o(e.images),u=o(e.shapes),d=o(e.skeletons),f=o(e.animations),m=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),m.length>0&&(n.nodes=m)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return ai('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Lu}static set DEFAULT_MATRIX_AUTO_UPDATE(e){ai('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Lu=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return ai('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Du}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){ai('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Du=e}};qt.DEFAULT_UP=new D(0,1,0);var qe=class extends qt{constructor(){super(),this.isGroup=!0,this.type="Group"}},Gx={type:"move"},mo=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new qe,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new qe,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new qe,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let y of e.hand.values()){let g=t.getJointPose(y,n),x=this._getHandJoint(c,y);g!==null&&(x.matrix.fromArray(g.transform.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale),x.matrixWorldNeedsUpdate=!0,x.jointRadius=g.radius),x.visible=g!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,m=.005;c.inputState.pinching&&d>f+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=f-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Gx)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new qe;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},m0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},_i={h:0,s:0,l:0},tr={h:0,s:0,l:0};function Nu(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var me=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Mt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ze.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=Ze.workingColorSpace){return this.r=e,this.g=t,this.b=n,Ze.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=Ze.workingColorSpace){if(e=Ld(e,1),t=je(t,0,1),n=je(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=Nu(o,r,e+1/3),this.g=Nu(o,r,e),this.b=Nu(o,r,e-1/3)}return Ze.colorSpaceToWorking(this,s),this}setStyle(e,t=Mt){function n(r){r!==void 0&&parseFloat(r)<1&&Fe("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Fe("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);Fe("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Mt){let n=m0[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Fe("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ss(e.r),this.g=ss(e.g),this.b=ss(e.b),this}copyLinearToSRGB(e){return this.r=oo(e.r),this.g=oo(e.g),this.b=oo(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Mt){return Ze.workingToColorSpace(Mn.copy(this),e),Math.round(je(Mn.r*255,0,255))*65536+Math.round(je(Mn.g*255,0,255))*256+Math.round(je(Mn.b*255,0,255))}getHexString(e=Mt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ze.workingColorSpace){Ze.workingToColorSpace(Mn.copy(this),t);let n=Mn.r,s=Mn.g,r=Mn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=Ze.workingColorSpace){return Ze.workingToColorSpace(Mn.copy(this),t),e.r=Mn.r,e.g=Mn.g,e.b=Mn.b,e}getStyle(e=Mt){Ze.workingToColorSpace(Mn.copy(this),e);let t=Mn.r,n=Mn.g,s=Mn.b;return e!==Mt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(_i),this.setHSL(_i.h+e,_i.s+t,_i.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(_i),e.getHSL(tr),_i.s===0&&(_i.h=tr.h),tr.s===0&&(tr.h=_i.h);let n=va(_i.h,tr.h,t),s=va(_i.s,tr.s,t),r=va(_i.l,tr.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Mn=new me;me.NAMES=m0;var Aa=class i{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new me(e),this.density=t}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var ur=class extends qt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new rs,this.environmentIntensity=1,this.environmentRotation=new rs,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},yi=new D,Qi=new D,Fu=new D,es=new D,qr=new D,Yr=new D,qp=new D,Uu=new D,Ou=new D,Bu=new D,zu=new ut,ku=new ut,Hu=new ut,go=class i{constructor(e=new D,t=new D,n=new D){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),yi.subVectors(e,t),s.cross(yi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){yi.subVectors(s,t),Qi.subVectors(n,t),Fu.subVectors(e,t);let o=yi.dot(yi),a=yi.dot(Qi),l=yi.dot(Fu),c=Qi.dot(Qi),h=Qi.dot(Fu),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(c*l-a*h)*d,m=(o*h-a*l)*d;return r.set(1-f-m,m,f)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,es)===null?!1:es.x>=0&&es.y>=0&&es.x+es.y<=1}static getInterpolation(e,t,n,s,r,o,a,l){return this.getBarycoord(e,t,n,s,es)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,es.x),l.addScaledVector(o,es.y),l.addScaledVector(a,es.z),l)}static getInterpolatedAttribute(e,t,n,s,r,o){return zu.setScalar(0),ku.setScalar(0),Hu.setScalar(0),zu.fromBufferAttribute(e,t),ku.fromBufferAttribute(e,n),Hu.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(zu,r.x),o.addScaledVector(ku,r.y),o.addScaledVector(Hu,r.z),o}static isFrontFacing(e,t,n,s){return yi.subVectors(n,t),Qi.subVectors(e,t),yi.cross(Qi).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return yi.subVectors(this.c,this.b),Qi.subVectors(this.a,this.b),yi.cross(Qi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;qr.subVectors(s,n),Yr.subVectors(r,n),Uu.subVectors(e,n);let l=qr.dot(Uu),c=Yr.dot(Uu);if(l<=0&&c<=0)return t.copy(n);Ou.subVectors(e,s);let h=qr.dot(Ou),u=Yr.dot(Ou);if(h>=0&&u<=h)return t.copy(s);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),t.copy(n).addScaledVector(qr,o);Bu.subVectors(e,r);let f=qr.dot(Bu),m=Yr.dot(Bu);if(m>=0&&f<=m)return t.copy(r);let y=f*c-l*m;if(y<=0&&c>=0&&m<=0)return a=c/(c-m),t.copy(n).addScaledVector(Yr,a);let g=h*m-f*u;if(g<=0&&u-h>=0&&f-m>=0)return qp.subVectors(r,s),a=(u-h)/(u-h+(f-m)),t.copy(s).addScaledVector(qp,a);let x=1/(g+y+d);return o=y*x,a=d*x,t.copy(n).addScaledVector(qr,o).addScaledVector(Yr,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},un=class{constructor(e=new D(1/0,1/0,1/0),t=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(vi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(vi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=vi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,vi):vi.fromBufferAttribute(r,o),vi.applyMatrix4(e.matrixWorld),this.expandByPoint(vi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Hl.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Hl.copy(n.boundingBox)),Hl.applyMatrix4(e.matrixWorld),this.union(Hl)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,vi),vi.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(aa),Gl.subVectors(this.max,aa),$r.subVectors(e.a,aa),Kr.subVectors(e.b,aa),Zr.subVectors(e.c,aa),!Gu(Vx,$r,Kr,Zr,Gl)))return!1;Ps.subVectors(Kr,$r),Ls.subVectors(Zr,Kr),nr.subVectors($r,Zr);let t=[0,-Ps.z,Ps.y,0,-Ls.z,Ls.y,0,-nr.z,nr.y,Ps.z,0,-Ps.x,Ls.z,0,-Ls.x,nr.z,0,-nr.x,-Ps.y,Ps.x,0,-Ls.y,Ls.x,0,-nr.y,nr.x,0];return Gu(t,$r,Kr,Zr,Gl)?(Vl.crossVectors(Ps,Ls),t=[Vl.x,Vl.y,Vl.z],Gu(t,$r,Kr,Zr,Gl)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,vi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(vi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ts[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ts[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ts[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ts[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ts[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ts[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ts[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ts[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ts),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},ts=[new D,new D,new D,new D,new D,new D,new D,new D],vi=new D,Hl=new un,$r=new D,Kr=new D,Zr=new D,Ps=new D,Ls=new D,nr=new D,aa=new D,Gl=new D,Vl=new D,ir=new D,Vx=[1,0,0,0,1,0,0,0,1];function Gu(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){ir.fromArray(i,r);let a=s.x*Math.abs(ir.x)+s.y*Math.abs(ir.y)+s.z*Math.abs(ir.z),l=e.dot(ir),c=t.dot(ir),h=n.dot(ir);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var jt=new D,Wl=new ue,Wx=0,hn=class extends Si{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Wx++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Id,this.updateRanges=[],this.gpuType=bn,this.version=0,this._normalizationScale=e!==void 0?Oh(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Wl.fromBufferAttribute(this,t),Wl.applyMatrix3(e),this.setXY(t,Wl.x,Wl.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)jt.fromBufferAttribute(this,t),jt.applyMatrix3(e),this.setXYZ(t,jt.x,jt.y,jt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)jt.fromBufferAttribute(this,t),jt.applyMatrix4(e),this.setXYZ(t,jt.x,jt.y,jt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)jt.fromBufferAttribute(this,t),jt.applyNormalMatrix(e),this.setXYZ(t,jt.x,jt.y,jt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)jt.fromBufferAttribute(this,t),jt.transformDirection(e),this.setXYZ(t,jt.x,jt.y,jt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Dd(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Nd(e,this.array)}};var xo=class extends hn{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var _o=class extends hn{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var lt=class extends hn{constructor(e,t,n){super(new Float32Array(e),t,n)}},Xx=new un,la=new D,Vu=new D,kn=class{constructor(e=new D,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Xx.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;la.subVectors(e,this.center);let t=la.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(la,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Vu.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(la.copy(e.center).add(Vu)),this.expandByPoint(la.copy(e.center).sub(Vu))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},qx=0,ri=new Ce,Wu=new qt,Jr=new D,Kn=new un,ca=new un,Li=new D,Xl=new D,ql=new D,Et=class i extends Si{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:qx++}),this.uuid=Hi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(mx(e)?_o:xo)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new We().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return ri.makeRotationFromQuaternion(e),this.applyMatrix4(ri),this}rotateX(e){return ri.makeRotationX(e),this.applyMatrix4(ri),this}rotateY(e){return ri.makeRotationY(e),this.applyMatrix4(ri),this}rotateZ(e){return ri.makeRotationZ(e),this.applyMatrix4(ri),this}translate(e,t,n){return ri.makeTranslation(e,t,n),this.applyMatrix4(ri),this}scale(e,t,n){return ri.makeScale(e,t,n),this.applyMatrix4(ri),this}lookAt(e){return Wu.lookAt(e),Wu.updateMatrix(),this.applyMatrix4(Wu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Jr).negate(),this.translate(Jr.x,Jr.y,Jr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new lt(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Fe("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new un);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ze("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Kn.setFromBufferAttribute(r),this.morphTargetsRelative?(Xl.addVectors(this.boundingBox.min,Kn.min),ql.addVectors(this.boundingBox.max,Kn.max),this.boundingBox.expandByPoint(Xl),this.boundingBox.expandByPoint(ql)):(this.boundingBox.expandByPoint(Kn.min),this.boundingBox.expandByPoint(Kn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ze('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new kn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ze("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(e){let n=this.boundingSphere.center;if(Kn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];ca.setFromBufferAttribute(a),this.morphTargetsRelative?(Xl.addVectors(Kn.min,ca.min),ql.addVectors(Kn.max,ca.max),Kn.expandByPoint(Xl),Kn.expandByPoint(ql)):(Kn.expandByPoint(ca.min),Kn.expandByPoint(ca.max))}Kn.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)Li.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Li));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Li.fromBufferAttribute(a,c),l&&(Jr.fromBufferAttribute(e,c),Li.add(Jr)),s=Math.max(s,n.distanceToSquared(Li))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&ze('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){ze("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new hn(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let w=0;w<n.count;w++)a[w]=new D,l[w]=new D;let h=new D,u=new D,d=new D,f=new ue,m=new ue,y=new ue,g=new D,x=new D;function E(w,R,I){c[w]=c[R]=c[I]=1,h.fromBufferAttribute(n,w),u.fromBufferAttribute(n,R),d.fromBufferAttribute(n,I),f.fromBufferAttribute(r,w),m.fromBufferAttribute(r,R),y.fromBufferAttribute(r,I),u.sub(h),d.sub(h),m.sub(f),y.sub(f);let L=1/(m.x*y.y-y.x*m.y);isFinite(L)&&(g.copy(u).multiplyScalar(y.y).addScaledVector(d,-m.y).multiplyScalar(L),x.copy(d).multiplyScalar(m.x).addScaledVector(u,-y.x).multiplyScalar(L),a[w].add(g),a[R].add(g),a[I].add(g),l[w].add(x),l[R].add(x),l[I].add(x))}let b=this.groups;b.length===0&&(b=[{start:0,count:e.count}]);for(let w=0,R=b.length;w<R;++w){let I=b[w],L=I.start,P=I.count;for(let F=L,B=Math.min(e.count,L+P);F<B;F+=3)E(e.getX(F+0),e.getX(F+1),e.getX(F+2))}let M=new D,_=new D,v=new D,p=new D;function S(w){v.fromBufferAttribute(s,w),p.copy(v);let R=a[w];M.copy(R),M.sub(v.multiplyScalar(v.dot(R))).normalize(),M.lengthSq()===0&&(Math.abs(p.x)<.9?M.set(1,0,0):M.set(0,1,0),M.crossVectors(p,M).normalize()),_.crossVectors(p,R);let L=_.dot(l[w])<0?-1:1;o.setXYZW(w,M.x,M.y,M.z,L)}for(let w=0,R=n.count;w<R;++w)c[w]&&S(w);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new hn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let s=new D,r=new D,o=new D,a=new D,l=new D,c=new D,h=new D,u=new D;if(e)for(let d=0,f=e.count;d<f;d+=3){let m=e.getX(d+0),y=e.getX(d+1),g=e.getX(d+2);s.fromBufferAttribute(t,m),r.fromBufferAttribute(t,y),o.fromBufferAttribute(t,g),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,m),l.fromBufferAttribute(n,y),c.fromBufferAttribute(n,g),a.add(h),l.add(h),c.add(h),n.setXYZ(m,a.x,a.y,a.z),n.setXYZ(y,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let d=0,f=t.count;d<f;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Li.fromBufferAttribute(e,t),Li.normalize(),e.setXYZ(t,Li.x,Li.y,Li.z)}toNonIndexed(){function e(a,l){let c=a.array,h=a.itemSize,u=a.normalized,d=new c.constructor(l.length*h),f=0,m=0;for(let y=0,g=l.length;y<g;y++){a.isInterleavedBufferAttribute?f=l[y]*a.data.stride+a.offset:f=l[y]*h;for(let x=0;x<h;x++)d[m++]=c[f++]}return new hn(d,h,u)}if(this.index===null)return Fe("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=e(l,n);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let d=c[h],f=e(d,n);l.push(f)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},dr=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Id,this.updateRanges=[],this.version=0,this.uuid=Hi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Yp(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Yp(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Yp(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=Hi()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var Ln=new D,Fs=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s,this._normalizationScale=e!==void 0?Oh(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Ln.fromBufferAttribute(this,t),Ln.applyMatrix4(e),this.setXYZ(t,Ln.x,Ln.y,Ln.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Ln.fromBufferAttribute(this,t),Ln.applyNormalMatrix(e),this.setXYZ(t,Ln.x,Ln.y,Ln.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Ln.fromBufferAttribute(this,t),Ln.transformDirection(e),this.setXYZ(t,Ln.x,Ln.y,Ln.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){Ta("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new hn(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Ta("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Dd(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Nd(e,this.data.array)}},Xu=new D,Yx=new D,$x=new We,Zn=class{constructor(e=new D(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Xu.subVectors(n,t).cross(Yx.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(Xu),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(s,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||$x.getNormalMatrix(e),s=this.coplanarPoint(Xu).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Kx=0,Nn=class extends Si{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Kx++}),this.uuid=Hi(),this.name="",this.type="Material",this.blending=Io,this.side=Bi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=gd,this.blendDst=xd,this.blendEquation=Sr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new me(0,0,0),this.blendAlpha=0,this.depthFunc=ao,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=r0,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=yc,this.stencilZFail=yc,this.stencilZPass=yc,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Fe(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Fe(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new me().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Zn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new ue().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ue().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},fr=class extends Nn{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new me(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},jr,ha=new D,Qr=new D,eo=new D,to=new ue,ua=new ue,g0=new Ce,Yl=new D,da=new D,$l=new D,$p=new ue,qu=new ue,Kp=new ue,yo=class extends qt{constructor(e=new fr){if(super(),this.isSprite=!0,this.type="Sprite",jr===void 0){jr=new Et;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new dr(t,5);jr.setIndex([0,1,2,0,2,3]),jr.setAttribute("position",new Fs(n,3,0,!1)),jr.setAttribute("uv",new Fs(n,2,3,!1))}this.geometry=jr,this.material=e,this.center=new ue(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&ze('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Qr.setFromMatrixScale(this.matrixWorld),g0.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),eo.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Qr.multiplyScalar(-eo.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;Kl(Yl.set(-.5,-.5,0),eo,o,Qr,s,r),Kl(da.set(.5,-.5,0),eo,o,Qr,s,r),Kl($l.set(.5,.5,0),eo,o,Qr,s,r),$p.set(0,0),qu.set(1,0),Kp.set(1,1);let a=e.ray.intersectTriangle(Yl,da,$l,!1,ha);if(a===null&&(Kl(da.set(-.5,.5,0),eo,o,Qr,s,r),qu.set(0,1),a=e.ray.intersectTriangle(Yl,$l,da,!1,ha),a===null))return;let l=e.ray.origin.distanceTo(ha);l<e.near||l>e.far||t.push({distance:l,point:ha.clone(),uv:go.getInterpolation(ha,Yl,da,$l,$p,qu,Kp,new ue),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this.count=e.count,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t.object.count=this.count,t}};function Kl(i,e,t,n,s,r){to.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(ua.x=r*to.x-s*to.y,ua.y=s*to.x+r*to.y):ua.copy(to),i.copy(e),i.x+=ua.x,i.y+=ua.y,i.applyMatrix4(g0)}var ns=new D,Yu=new D,Zl=new D,Jl=new D,Us=class{constructor(e=new D,t=new D(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ns)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ns.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ns.copy(this.origin).addScaledVector(this.direction,t),ns.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Yu.copy(e).add(t).multiplyScalar(.5),Zl.copy(t).sub(e).normalize(),Jl.copy(this.origin).sub(Yu);let r=e.distanceTo(t)*.5,o=-this.direction.dot(Zl),a=Jl.dot(this.direction),l=-Jl.dot(Zl),c=Jl.lengthSq(),h=Math.abs(1-o*o),u,d,f,m;if(h>0)if(u=o*l-a,d=o*a-l,m=r*h,u>=0)if(d>=-m)if(d<=m){let y=1/h;u*=y,d*=y,f=u*(u+o*d+2*a)+d*(o*u+d+2*l)+c}else d=r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d<=-m?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=m?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Yu).addScaledVector(Zl,d),f}intersectSphere(e,t){if(e.radius<0)return null;ns.subVectors(e.center,this.origin);let n=ns.dot(this.direction),s=ns.dot(ns)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,s=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,s=(e.min.x-d.x)*c),h>=0?(r=(e.min.y-d.y)*h,o=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,o=(e.min.y-d.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(e.min.z-d.z)*u,l=(e.max.z-d.z)*u):(a=(e.max.z-d.z)*u,l=(e.min.z-d.z)*u),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,ns)!==null}intersectTriangle(e,t,n,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,u=e.x-o.x,d=e.y-o.y,f=e.z-o.z,m=t.x-o.x,y=t.y-o.y,g=t.z-o.z,x=n.x-o.x,E=n.y-o.y,b=n.z-o.z,M=Math.abs(l),_=Math.abs(c),v=Math.abs(h),p,S,w,R,I,L,P,F,B,k,H,K;if(M>=_&&M>=v?(w=l,L=u,B=m,K=x,l>=0?(p=c,S=h,R=d,I=f,P=y,F=g,k=E,H=b):(p=h,S=c,R=f,I=d,P=g,F=y,k=b,H=E)):_>=v?(w=c,L=d,B=y,K=E,c>=0?(p=h,S=l,R=f,I=u,P=g,F=m,k=b,H=x):(p=l,S=h,R=u,I=f,P=m,F=g,k=x,H=b)):(w=h,L=f,B=g,K=b,h>=0?(p=l,S=c,R=u,I=d,P=m,F=y,k=x,H=E):(p=c,S=l,R=d,I=u,P=y,F=m,k=E,H=x)),w===0)return null;let G=p/w,$=S/w,re=1/w,ge=R-G*L,ae=I-$*L,q=P-G*B,oe=F-$*B,fe=k-G*K,Re=H-$*K,he=fe*oe-Re*q,ke=ge*Re-ae*fe,Lt=q*ae-oe*ge;if(s){if(he<0||ke<0||Lt<0)return null}else if((he<0||ke<0||Lt<0)&&(he>0||ke>0||Lt>0))return null;let Ue=he+ke+Lt;if(Ue===0)return null;let ot=re*(he*L+ke*B+Lt*K);return(Ue>0?ot<0:ot>0)?null:this.at(ot/Ue,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Tt=class extends Nn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new me(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new rs,this.combine=_d,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Zp=new Ce,sr=new Us,jl=new kn,Jp=new D,Ql=new D,ec=new D,tc=new D,jp=new D,Qp=new D,em=new D,nc=new ue,ic=new ue,sc=new ue,$u=new ut,rc=new ut,tm=new D,oc=new D,te=class extends qt{constructor(e=new Et,t=new Tt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let s=this.geometry,r=s.attributes[e],o=s.morphAttributes[e],a=s.morphTargetsRelative;n.fromBufferAttribute(r,t);let l=this.morphTargetInfluences;if(o&&l){rc.setScalar(0);for(let c=0,h=o.length;c<h;c++){let u=l[c];u!==0&&($u.fromBufferAttribute(o[c],t),a?rc.addScaledVector($u,u):rc.addScaledVector($u.sub(n),u))}n.add(rc)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),jl.copy(n.boundingSphere),jl.applyMatrix4(r),sr.copy(e.ray).recast(e.near),!(jl.containsPoint(sr.origin)===!1&&(sr.intersectSphere(jl,Jp)===null||sr.origin.distanceToSquared(Jp)>(e.far-e.near)**2))&&(Zp.copy(r).invert(),sr.copy(e.ray).applyMatrix4(Zp),!(n.boundingBox!==null&&sr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,sr)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,y=d.length;m<y;m++){let g=d[m],x=o[g.materialIndex],E=Math.max(g.start,f.start),b=Math.min(a.count,Math.min(g.start+g.count,f.start+f.count));for(let M=E,_=b;M<_;M+=3){let v=a.getX(M),p=a.getX(M+1),S=a.getX(M+2);s=ac(this,x,e,n,c,h,u,v,p,S),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let m=Math.max(0,f.start),y=Math.min(a.count,f.start+f.count);for(let g=m,x=y;g<x;g+=3){let E=a.getX(g),b=a.getX(g+1),M=a.getX(g+2);s=ac(this,o,e,n,c,h,u,E,b,M),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let m=0,y=d.length;m<y;m++){let g=d[m],x=o[g.materialIndex],E=Math.max(g.start,f.start),b=Math.min(l.count,Math.min(g.start+g.count,f.start+f.count));for(let M=E,_=b;M<_;M+=3){let v=M,p=M+1,S=M+2;s=ac(this,x,e,n,c,h,u,v,p,S),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let m=Math.max(0,f.start),y=Math.min(l.count,f.start+f.count);for(let g=m,x=y;g<x;g+=3){let E=g,b=g+1,M=g+2;s=ac(this,o,e,n,c,h,u,E,b,M),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}};function Zx(i,e,t,n,s,r,o,a){let l;if(e.side===gn?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,e.side===Bi,a),l===null)return null;oc.copy(a),oc.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(oc);return c<t.near||c>t.far?null:{distance:c,point:oc.clone(),object:i}}function ac(i,e,t,n,s,r,o,a,l,c){i.getVertexAttribute("position",a,Ql),i.getVertexAttribute("position",l,ec),i.getVertexAttribute("position",c,tc);let h=Zx(i,e,t,n,Ql,ec,tc,tm);if(h){let u=new D;go.getBarycoord(tm,Ql,ec,tc,u),s&&(i.getVertexAttribute("uv",a,nc),i.getVertexAttribute("uv",l,ic),i.getVertexAttribute("uv",c,sc),h.uv=new ue().addScaledVector(nc,u.x).addScaledVector(ic,u.y).addScaledVector(sc,u.z)),r&&(i.getVertexAttribute("uv1",a,nc),i.getVertexAttribute("uv1",l,ic),i.getVertexAttribute("uv1",c,sc),h.uv1=new ue().addScaledVector(nc,u.x).addScaledVector(ic,u.y).addScaledVector(sc,u.z)),o&&(i.getVertexAttribute("normal",a,jp),i.getVertexAttribute("normal",l,Qp),i.getVertexAttribute("normal",c,em),h.normal=new D().addScaledVector(jp,u.x).addScaledVector(Qp,u.y).addScaledVector(em,u.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:l,c,normal:new D,materialIndex:0};go.getNormal(Ql,ec,tc,d.normal),h.face=d,h.barycoord=u}return h}var fa=new ut,nm=new ut,im=new ut,sm=new ut,pa=new ut,lc=new D,Ku=new kn,rm=new Ce,Zu=new Us,Ra=class extends te{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=id,this.bindMatrix=new Ce,this.bindMatrixInverse=new Ce,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new un),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,lc),this.boundingBox.expandByPoint(lc)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new kn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,lc),this.boundingSphere.expandByPoint(lc)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ku.copy(this.boundingSphere),Ku.applyMatrix4(s),e.ray.intersectsSphere(Ku)!==!1&&(rm.copy(s).invert(),Zu.copy(e.ray).applyMatrix4(rm),!(this.boundingBox!==null&&Zu.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Zu)))}getVertexAttribute(e,t,n){return super.getVertexAttribute(e,t,n),e==="position"?this.applyBoneTransform(t,n):(e==="normal"||e==="tangent")&&(pa.set(n.x,n.y,n.z,0),this.applyBoneTransform(t,pa),n.x=pa.x,n.y=pa.y,n.z=pa.z),n}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new ut,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===id?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Qm?this.bindMatrixInverse.copy(this.bindMatrix).invert():Fe("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,s=this.geometry;nm.fromBufferAttribute(s.attributes.skinIndex,e),im.fromBufferAttribute(s.attributes.skinWeight,e),t.isVector4?(fa.copy(t),t.set(0,0,0,0)):(fa.set(t.x,t.y,t.z,1),t.set(0,0,0)),fa.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let o=im.getComponent(r);if(o!==0){let a=nm.getComponent(r);sm.copy(fa).applyMatrix4(n.boneInverses[a]).applyMatrix4(n.bones[a].matrixWorld),t.addScaledVector(sm,o)}}return t.isVector4&&(t.w=fa.w),t.applyMatrix4(this.bindMatrixInverse)}},vo=class extends qt{constructor(){super(),this.isBone=!0,this.type="Bone"}},Mo=class extends sn{constructor(e=null,t=1,n=1,s,r,o,a,l,c=Rt,h=Rt,u,d){super(null,o,a,l,c,h,s,r,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},om=new Ce,Jx=new Ce,Ca=class i{constructor(e=[],t=[]){this.uuid=Hi(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){Fe("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new Ce)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new Ce;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let a=e[r]?e[r].matrixWorld:Jx;om.multiplyMatrices(a,t[r]),om.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new Mo(t,e,e,hi,bn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){let r=e.bones[n],o=t[r];o===void 0&&(Fe("Skeleton: No bone found with UUID:",r),o=new vo),this.bones.push(o),this.boneInverses.push(new Ce().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let o=t[s];e.bones.push(o.uuid);let a=n[s];e.boneInverses.push(a.toArray())}return e}},os=class extends hn{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},no=new Ce,am=new Ce,cc=[],lm=new un,jx=new Ce,ma=new te,ga=new kn,pr=class extends te{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new os(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,jx)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new un),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,no),lm.copy(e.boundingBox).applyMatrix4(no),this.boundingBox.union(lm)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new kn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,no),ga.copy(e.boundingSphere).applyMatrix4(no),this.boundingSphere.union(ga)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(ma.geometry=this.geometry,ma.material=this.material,ma.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ga.copy(this.boundingSphere),ga.applyMatrix4(n),e.ray.intersectsSphere(ga)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,no),am.multiplyMatrices(n,no),ma.matrixWorld=am,ma.raycast(e,cc);for(let o=0,a=cc.length;o<a;o++){let l=cc[o];l.instanceId=r,l.object=this,t.push(l)}cc.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new os(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Mo(new Float32Array(s*this.count),s,this.count,eh,bn));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*e;return r[l]=a,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},rr=new kn,Qx=new ue(.5,.5),hc=new D,Os=class{constructor(e=new Zn,t=new Zn,n=new Zn,s=new Zn,r=new Zn,o=new Zn){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=oi,n=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],u=r[5],d=r[6],f=r[7],m=r[8],y=r[9],g=r[10],x=r[11],E=r[12],b=r[13],M=r[14],_=r[15];if(s[0].setComponents(c-o,f-h,x-m,_-E).normalize(),s[1].setComponents(c+o,f+h,x+m,_+E).normalize(),s[2].setComponents(c+a,f+u,x+y,_+b).normalize(),s[3].setComponents(c-a,f-u,x-y,_-b).normalize(),n)s[4].setComponents(l,d,g,M).normalize(),s[5].setComponents(c-l,f-d,x-g,_-M).normalize();else if(s[4].setComponents(c-l,f-d,x-g,_-M).normalize(),t===oi)s[5].setComponents(c+l,f+d,x+g,_+M).normalize();else if(t===co)s[5].setComponents(l,d,g,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),rr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),rr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(rr)}intersectsSprite(e){rr.center.set(0,0,0);let t=Qx.distanceTo(e.center);return rr.radius=.7071067811865476+t,rr.applyMatrix4(e.matrixWorld),this.intersectsSphere(rr)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(hc.x=s.normal.x>0?e.max.x:e.min.x,hc.y=s.normal.y>0?e.max.y:e.min.y,hc.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(hc)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},cm=new Ce,Ic=class i{constructor(){this.coordinateSystem=oi,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];cm.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Os),n[s].setFromProjectionMatrix(cm,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Os),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var as=class extends Nn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new me(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Pc=new D,Lc=new D,hm=new Ce,xa=new Us,uc=new kn,Ju=new D,um=new D,mr=class extends qt{constructor(e=new Et,t=new as){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)Pc.fromBufferAttribute(t,s-1),Lc.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=Pc.distanceTo(Lc);e.setAttribute("lineDistance",new lt(n,1))}else Fe("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),uc.copy(n.boundingSphere),uc.applyMatrix4(s),uc.radius+=r,e.ray.intersectsSphere(uc)===!1)return;hm.copy(s).invert(),xa.copy(e.ray).applyMatrix4(hm);let a=r/s.getMaxScaleOnAxis(),l=a*a,c=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){let f=Math.max(0,o.start),m=Math.min(h.count,o.start+o.count);for(let y=f,g=m-1;y<g;y+=c){let x=h.getX(y),E=h.getX(y+1),b=dc(this,e,xa,l,x,E,y);b&&t.push(b)}if(this.isLineLoop){let y=h.getX(m-1),g=h.getX(f),x=dc(this,e,xa,l,y,g,m-1);x&&t.push(x)}}else{let f=Math.max(0,o.start),m=Math.min(d.count,o.start+o.count);for(let y=f,g=m-1;y<g;y+=c){let x=dc(this,e,xa,l,y,y+1,y);x&&t.push(x)}if(this.isLineLoop){let y=dc(this,e,xa,l,m-1,f,m-1);y&&t.push(y)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function dc(i,e,t,n,s,r,o){let a=i.geometry.attributes.position;if(Pc.fromBufferAttribute(a,s),Lc.fromBufferAttribute(a,r),t.distanceSqToSegment(Pc,Lc,Ju,um)>n)return;Ju.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Ju);if(!(c<e.near||c>e.far))return{distance:c,point:um.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var dm=new D,fm=new D,Bs=class extends mr{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)dm.fromBufferAttribute(t,s),fm.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+dm.distanceTo(fm);e.setAttribute("lineDistance",new lt(n,1))}else Fe("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Ia=class extends mr{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},So=class extends Nn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new me(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},pm=new Ce,rd=new Us,fc=new kn,pc=new D,Pa=class extends qt{constructor(e=new Et,t=new So){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),fc.copy(n.boundingSphere),fc.applyMatrix4(s),fc.radius+=r,e.ray.intersectsSphere(fc)===!1)return;pm.copy(s).invert(),rd.copy(e.ray).applyMatrix4(pm);let a=r/s.getMaxScaleOnAxis(),l=a*a,c=n.index,u=n.attributes.position;if(c!==null){let d=Math.max(0,o.start),f=Math.min(c.count,o.start+o.count);for(let m=d,y=f;m<y;m++){let g=c.getX(m);pc.fromBufferAttribute(u,g),mm(pc,g,l,s,e,t,this)}}else{let d=Math.max(0,o.start),f=Math.min(u.count,o.start+o.count);for(let m=d,y=f;m<y;m++)pc.fromBufferAttribute(u,m),mm(pc,m,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function mm(i,e,t,n,s,r,o){let a=rd.distanceSqToPoint(i);if(a<t){let l=new D;rd.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var La=class extends sn{constructor(e=[],t=xs,n,s,r,o,a,l,c,h){super(e,t,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Da=class extends sn{constructor(e,t,n,s,r,o,a,l,c){super(e,t,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var ls=class extends sn{constructor(e,t,n=Ei,s,r,o,a=Rt,l=Rt,c,h=Fi,u=1){if(h!==Fi&&h!==ki)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:u};super(d,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new fo(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Na=class extends ls{constructor(e,t=Ei,n=xs,s,r,o=Rt,a=Rt,l,c=Fi){let h={width:e,height:e,depth:1},u=[h,h,h,h,h,h];super(e,e,t,n,s,r,o,a,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Fa=class extends sn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},St=class i extends Et{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],d=0,f=0;m("z","y","x",-1,-1,n,t,e,o,r,0),m("z","y","x",1,-1,n,t,-e,o,r,1),m("x","z","y",1,1,e,n,t,s,o,2),m("x","z","y",1,-1,e,n,-t,s,o,3),m("x","y","z",1,-1,e,t,n,s,r,4),m("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new lt(c,3)),this.setAttribute("normal",new lt(h,3)),this.setAttribute("uv",new lt(u,2));function m(y,g,x,E,b,M,_,v,p,S,w){let R=M/p,I=_/S,L=M/2,P=_/2,F=v/2,B=p+1,k=S+1,H=0,K=0,G=new D;for(let $=0;$<k;$++){let re=$*I-P;for(let ge=0;ge<B;ge++){let ae=ge*R-L;G[y]=ae*E,G[g]=re*b,G[x]=F,c.push(G.x,G.y,G.z),G[y]=0,G[g]=0,G[x]=v>0?1:-1,h.push(G.x,G.y,G.z),u.push(ge/p),u.push(1-$/S),H+=1}}for(let $=0;$<S;$++)for(let re=0;re<p;re++){let ge=d+re+B*$,ae=d+re+B*($+1),q=d+(re+1)+B*($+1),oe=d+(re+1)+B*$;l.push(ge,ae,oe),l.push(ae,q,oe),K+=6}a.addGroup(f,K,w),f+=K,d+=H}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var Ua=class i extends Et{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],o=[],a=[],l=[],c=new D,h=new ue;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=t;u++,d+=3){let f=n+u/t*s;c.x=e*Math.cos(f),c.y=e*Math.sin(f),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[d]/e+1)/2,h.y=(o[d+1]/e+1)/2,l.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new lt(o,3)),this.setAttribute("normal",new lt(a,3)),this.setAttribute("uv",new lt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},_t=class i extends Et{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],f=[],m=0,y=[],g=n/2,x=0;E(),o===!1&&(e>0&&b(!0),t>0&&b(!1)),this.setIndex(h),this.setAttribute("position",new lt(u,3)),this.setAttribute("normal",new lt(d,3)),this.setAttribute("uv",new lt(f,2));function E(){let M=new D,_=new D,v=0,p=(t-e)/n;for(let S=0;S<=r;S++){let w=[],R=S/r,I=R*(t-e)+e;for(let L=0;L<=s;L++){let P=L/s,F=P*l+a,B=Math.sin(F),k=Math.cos(F);_.x=I*B,_.y=-R*n+g,_.z=I*k,u.push(_.x,_.y,_.z),M.set(B,p,k).normalize(),d.push(M.x,M.y,M.z),f.push(P,1-R),w.push(m++)}y.push(w)}for(let S=0;S<s;S++)for(let w=0;w<r;w++){let R=y[w][S],I=y[w+1][S],L=y[w+1][S+1],P=y[w][S+1];(e>0||w!==0)&&(h.push(R,I,P),v+=3),(t>0||w!==r-1)&&(h.push(I,L,P),v+=3)}c.addGroup(x,v,0),x+=v}function b(M){let _=m,v=new ue,p=new D,S=0,w=M===!0?e:t,R=M===!0?1:-1;for(let L=1;L<=s;L++)u.push(0,g*R,0),d.push(0,R,0),f.push(.5,.5),m++;let I=m;for(let L=0;L<=s;L++){let F=L/s*l+a,B=Math.cos(F),k=Math.sin(F);p.x=w*k,p.y=g*R,p.z=w*B,u.push(p.x,p.y,p.z),d.push(0,R,0),v.x=B*.5+.5,v.y=k*.5*R+.5,f.push(v.x,v.y),m++}for(let L=0;L<s;L++){let P=_+L,F=I+L;M===!0?h.push(F,F+1,P):h.push(F+1,F,P),S+=3}c.addGroup(x,S,M===!0?1:2),x+=S}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var li=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Fe("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let h=n[s],d=n[s+1]-h,f=(o-h)/d;return(s+f)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=t||(o.isVector2?new ue:new D);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new D,s=[],r=[],o=[],a=new D,l=new Ce;for(let f=0;f<=e;f++){let m=f/e;s[f]=this.getTangentAt(m,new D)}r[0]=new D,o[0]=new D;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();let m=Math.acos(je(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(a,m))}o[f].crossVectors(s[f],r[f])}if(t===!0){let f=Math.acos(je(r[0].dot(r[e]),-1,1));f/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(f=-f);for(let m=1;m<=e;m++)r[m].applyMatrix4(l.makeRotationAxis(s[m],f*m)),o[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},Oa=class extends li{constructor(e=0,t=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new ue){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*h-f*u+this.aX,c=d*u+f*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Dc=class extends Oa{constructor(e,t,n,s,r,o){super(e,t,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Fd(){let i=0,e=0,t=0,n=0;function s(r,o,a,l){i=r,e=a,t=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let d=(o-r)/c-(a-r)/(c+h)+(a-o)/h,f=(a-o)/h-(l-o)/(h+u)+(l-a)/u;d*=h,f*=h,s(o,a,d,f)},calc:function(r){let o=r*r,a=o*r;return i+e*r+t*o+n*a}}}var gm=new D,xm=new D,ju=new Fd,Qu=new Fd,ed=new Fd,gr=class extends li{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new D){let n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(xm.subVectors(s[0],s[1]).add(s[0]),c=xm);let u=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(gm.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=gm),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,m=Math.pow(c.distanceToSquared(u),f),y=Math.pow(u.distanceToSquared(d),f),g=Math.pow(d.distanceToSquared(h),f);y<1e-4&&(y=1),m<1e-4&&(m=y),g<1e-4&&(g=y),ju.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,m,y,g),Qu.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,m,y,g),ed.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,m,y,g)}else this.curveType==="catmullrom"&&(ju.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),Qu.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),ed.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return n.set(ju.calc(l),Qu.calc(l),ed.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new D().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function _m(i,e,t,n,s){let r=(n-e)*.5,o=(s-t)*.5,a=i*i,l=i*a;return(2*t-2*n+r+o)*l+(-3*t+3*n-2*r-o)*a+r*i+t}function e_(i,e){let t=1-i;return t*t*e}function t_(i,e){return 2*(1-i)*i*e}function n_(i,e){return i*i*e}function Ma(i,e,t,n){return e_(i,e)+t_(i,t)+n_(i,n)}function i_(i,e){let t=1-i;return t*t*t*e}function s_(i,e){let t=1-i;return 3*t*t*i*e}function r_(i,e){return 3*(1-i)*i*i*e}function o_(i,e){return i*i*i*e}function Sa(i,e,t,n,s){return i_(i,e)+s_(i,t)+r_(i,n)+o_(i,s)}var Nc=class extends li{constructor(e=new ue,t=new ue,n=new ue,s=new ue){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new ue){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Sa(e,s.x,r.x,o.x,a.x),Sa(e,s.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Fc=class extends li{constructor(e=new D,t=new D,n=new D,s=new D){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new D){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Sa(e,s.x,r.x,o.x,a.x),Sa(e,s.y,r.y,o.y,a.y),Sa(e,s.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Uc=class extends li{constructor(e=new ue,t=new ue){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ue){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ue){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Oc=class extends li{constructor(e=new D,t=new D){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new D){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new D){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Bc=class extends li{constructor(e=new ue,t=new ue,n=new ue){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new ue){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(Ma(e,s.x,r.x,o.x),Ma(e,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ba=class extends li{constructor(e=new D,t=new D,n=new D){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new D){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(Ma(e,s.x,r.x,o.x),Ma(e,s.y,r.y,o.y),Ma(e,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},zc=class extends li{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ue){let n=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set(_m(a,l.x,c.x,h.x,u.x),_m(a,l.y,c.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new ue().fromArray(s))}return this}},a_=Object.freeze({__proto__:null,ArcCurve:Dc,CatmullRomCurve3:gr,CubicBezierCurve:Nc,CubicBezierCurve3:Fc,EllipseCurve:Oa,LineCurve:Uc,LineCurve3:Oc,QuadraticBezierCurve:Bc,QuadraticBezierCurve3:Ba,SplineCurve:zc});var Ct=class i extends Et{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,u=e/a,d=t/l,f=[],m=[],y=[],g=[];for(let x=0;x<h;x++){let E=x*d-o;for(let b=0;b<c;b++){let M=b*u-r;m.push(M,-E,0),y.push(0,0,1),g.push(b/a),g.push(1-x/l)}}for(let x=0;x<l;x++)for(let E=0;E<a;E++){let b=E+c*x,M=E+c*(x+1),_=E+1+c*(x+1),v=E+1+c*x;f.push(b,M,v),f.push(M,_,v)}this.setIndex(f),this.setAttribute("position",new lt(m,3)),this.setAttribute("normal",new lt(y,3)),this.setAttribute("uv",new lt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},za=class i extends Et{constructor(e=.5,t=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],l=[],c=[],h=[],u=e,d=(t-e)/s,f=new D,m=new ue;for(let y=0;y<=s;y++){for(let g=0;g<=n;g++){let x=r+g/n*o;f.x=u*Math.cos(x),f.y=u*Math.sin(x),l.push(f.x,f.y,f.z),c.push(0,0,1),m.x=(f.x/t+1)/2,m.y=(f.y/t+1)/2,h.push(m.x,m.y)}u+=d}for(let y=0;y<s;y++){let g=y*(n+1);for(let x=0;x<n;x++){let E=x+g,b=E,M=E+n+1,_=E+n+2,v=E+1;a.push(b,M,v),a.push(M,_,v)}}this.setIndex(a),this.setAttribute("position",new lt(l,3)),this.setAttribute("normal",new lt(c,3)),this.setAttribute("uv",new lt(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var Sn=class i extends Et{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new D,d=new D,f=[],m=[],y=[],g=[];for(let x=0;x<=n;x++){let E=[],b=x/n,M=o+b*a,_=e*Math.cos(M),v=Math.sqrt(e*e-_*_),p=0;x===0&&o===0?p=.5/t:x===n&&l===Math.PI&&(p=-.5/t);for(let S=0;S<=t;S++){let w=S/t,R=s+w*r;u.x=-v*Math.cos(R),u.y=_,u.z=v*Math.sin(R),m.push(u.x,u.y,u.z),d.copy(u).normalize(),y.push(d.x,d.y,d.z),g.push(w+p,1-b),E.push(c++)}h.push(E)}for(let x=0;x<n;x++)for(let E=0;E<t;E++){let b=h[x][E+1],M=h[x][E],_=h[x+1][E],v=h[x+1][E+1];(x!==0||o>0)&&f.push(b,M,v),(x!==n-1||l<Math.PI)&&f.push(M,_,v)}this.setIndex(f),this.setAttribute("position",new lt(m,3)),this.setAttribute("normal",new lt(y,3)),this.setAttribute("uv",new lt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Jn=class i extends Et{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],h=[],u=[],d=new D,f=new D,m=new D;for(let y=0;y<=n;y++){let g=o+y/n*a;for(let x=0;x<=s;x++){let E=x/s*r;f.x=(e+t*Math.cos(g))*Math.cos(E),f.y=(e+t*Math.cos(g))*Math.sin(E),f.z=t*Math.sin(g),c.push(f.x,f.y,f.z),d.x=e*Math.cos(E),d.y=e*Math.sin(E),m.subVectors(f,d).normalize(),h.push(m.x,m.y,m.z),u.push(x/s),u.push(y/n)}}for(let y=1;y<=n;y++)for(let g=1;g<=s;g++){let x=(s+1)*y+g-1,E=(s+1)*(y-1)+g-1,b=(s+1)*(y-1)+g,M=(s+1)*y+g;l.push(x,E,M),l.push(E,b,M)}this.setIndex(l),this.setAttribute("position",new lt(c,3)),this.setAttribute("normal",new lt(h,3)),this.setAttribute("uv",new lt(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};var bo=class i extends Et{constructor(e=new Ba(new D(-1,-1,0),new D(-1,1,0),new D(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new D,l=new D,c=new ue,h=new D,u=[],d=[],f=[],m=[];y(),this.setIndex(m),this.setAttribute("position",new lt(u,3)),this.setAttribute("normal",new lt(d,3)),this.setAttribute("uv",new lt(f,2));function y(){for(let b=0;b<t;b++)g(b);g(r===!1?t:0),E(),x()}function g(b){h=e.getPointAt(b/t,h);let M=o.normals[b],_=o.binormals[b];for(let v=0;v<=s;v++){let p=v/s*Math.PI*2,S=Math.sin(p),w=-Math.cos(p);l.x=w*M.x+S*_.x,l.y=w*M.y+S*_.y,l.z=w*M.z+S*_.z,l.normalize(),d.push(l.x,l.y,l.z),a.x=h.x+n*l.x,a.y=h.y+n*l.y,a.z=h.z+n*l.z,u.push(a.x,a.y,a.z)}}function x(){for(let b=1;b<=t;b++)for(let M=1;M<=s;M++){let _=(s+1)*(b-1)+(M-1),v=(s+1)*b+(M-1),p=(s+1)*b+M,S=(s+1)*(b-1)+M;m.push(_,v,S),m.push(v,p,S)}}function E(){for(let b=0;b<=t;b++)for(let M=0;M<=s;M++)c.x=b/t,c.y=M/s,f.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this.tangents=e.tangents,this.normals=e.normals,this.binormals=e.binormals,this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new a_[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};function Tr(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(ym(s))s.isRenderTargetTexture?(Fe("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(ym(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function En(i){let e={};for(let t=0;t<i.length;t++){let n=Tr(i[t]);for(let s in n)e[s]=n[s]}return e}function ym(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function l_(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Ud(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ze.workingColorSpace}var ys={clone:Tr,merge:En},c_=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,h_=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Qt=class extends Nn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=c_,this.fragmentShader=h_,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Tr(e.uniforms),this.uniformsGroups=l_(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new me().setHex(s.value);break;case"v2":this.uniforms[n].value=new ue().fromArray(s.value);break;case"v3":this.uniforms[n].value=new D().fromArray(s.value);break;case"v4":this.uniforms[n].value=new ut().fromArray(s.value);break;case"m3":this.uniforms[n].value=new We().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Ce().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Eo=class extends Qt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},cs=class extends Nn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new me(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new me(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Uh,this.normalScale=new ue(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new rs,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Fn=class extends cs{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ue(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new me(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new me(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new me(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return je(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return ai('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){ai('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var xr=class extends Nn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=i0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},kc=class extends Nn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Ns(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function _a(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}function u_(i){function e(s,r){return i[s]-i[r]}let t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function vm(i,e,t){let n=i.length,s=new i.constructor(n);for(let r=0,o=0;o!==n;++r){let a=t[r]*e;for(let l=0;l!==e;++l)s[o++]=i[a+l]}return s}function d_(i,e,t,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(e.push(r.time),t.push(...o)),r=i[s++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=i[s++];while(r!==void 0);else do o=r[n],o!==void 0&&(e.push(r.time),t.push(o)),r=i[s++];while(r!==void 0)}var Ui=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];e:{t:{let o;n:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break t}o=t.length;break n}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break t}o=n,n=0;break n}break e}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Hc=class extends Ui{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:or,endingEnd:or}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case ar:r=e,a=2*t-n;break;case ba:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case ar:o=e,l=2*n-t;break;case ba:o=1,l=n+s[1]-s[0];break;default:o=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,m=(n-t)/(s-t),y=m*m,g=y*m,x=-d*g+2*d*y-d*m,E=(1+d)*g+(-1.5-2*d)*y+(-.5+d)*m+1,b=(-1-f)*g+(1.5+f)*y+.5*m,M=f*g-f*y;for(let _=0;_!==a;++_)r[_]=x*o[h+_]+E*o[c+_]+b*o[l+_]+M*o[u+_];return r}},ka=class extends Ui{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=(n-t)/(s-t),u=1-h;for(let d=0;d!==a;++d)r[d]=o[c+d]*u+o[l+d]*h;return r}},Gc=class extends Ui{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Vc=class extends Ui{interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this.inTangents,u=this.outTangents;if(!h||!u){let m=(n-t)/(s-t),y=1-m;for(let g=0;g!==a;++g)r[g]=o[c+g]*y+o[l+g]*m;return r}let d=a*2,f=e-1;for(let m=0;m!==a;++m){let y=o[c+m],g=o[l+m],x=f*d+m*2,E=u[x],b=u[x+1],M=e*d+m*2,_=h[M],v=h[M+1],p=p_(n,t,E,_,s);r[m]=x0(p,y,b,v,g)}return r}};function x0(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function f_(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function p_(i,e,t,n,s){let r=(i-e)/(s-e);for(let o=0;o<8;o++){let a=x0(r,e,t,n,s)-i;if(Math.abs(a)<1e-10)break;let l=f_(r,e,t,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var Hn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ns(t,this.TimeBufferType),this.values=Ns(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Ns(e.times,Array),values:Ns(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),_a(e.settings)&&(n.settings={inTangents:Ns(e.settings.inTangents,Array),outTangents:Ns(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Gc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new ka(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Hc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Vc(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case lr:t=this.InterpolantFactoryMethodDiscrete;break;case cr:t=this.InterpolantFactoryMethodLinear;break;case _c:t=this.InterpolantFactoryMethodSmooth;break;case sd:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Fe("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return lr;case this.InterpolantFactoryMethodLinear:return cr;case this.InterpolantFactoryMethodSmooth:return _c;case this.InterpolantFactoryMethodBezier:return sd}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;_a(this.settings)&&(Mm(this.settings.inTangents,e),Mm(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;_a(this.settings)&&(Sm(this.settings.inTangents,e),Sm(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(ze("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(ze("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){ze("KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){ze("KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&xx(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){ze("KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===_c,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],h=e[a+1];if(c!==h&&(a!==1||c!==e[0]))if(s)l=!0;else{let u=a*n,d=u-n,f=u+n;for(let m=0;m!==n;++m){let y=t[u+m];if(y!==t[d+m]||y!==t[f+m]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let u=a*n,d=o*n;for(let f=0;f!==n;++f)t[d+f]=t[u+f]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,_a(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Mm(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function Sm(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}Hn.prototype.ValueTypeName="";Hn.prototype.TimeBufferType=Float32Array;Hn.prototype.ValueBufferType=Float32Array;Hn.prototype.DefaultInterpolation=cr;var hs=class extends Hn{constructor(e,t,n){super(e,t,n)}};hs.prototype.ValueTypeName="bool";hs.prototype.ValueBufferType=Array;hs.prototype.DefaultInterpolation=lr;hs.prototype.InterpolantFactoryMethodLinear=void 0;hs.prototype.InterpolantFactoryMethodSmooth=void 0;var Ha=class extends Hn{constructor(e,t,n,s){super(e,t,n,s)}};Ha.prototype.ValueTypeName="color";var us=class extends Hn{constructor(e,t,n,s){super(e,t,n,s)}};us.prototype.ValueTypeName="number";var Wc=class extends Ui{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(s-t),c=e*a;for(let h=c+a;c!==h;c+=4)$t.slerpFlat(r,0,o,c-a,o,c,l);return r}},ds=class extends Hn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new Wc(this.times,this.values,this.getValueSize(),e)}};ds.prototype.ValueTypeName="quaternion";ds.prototype.InterpolantFactoryMethodSmooth=void 0;var fs=class extends Hn{constructor(e,t,n){super(e,t,n)}};fs.prototype.ValueTypeName="string";fs.prototype.ValueBufferType=Array;fs.prototype.DefaultInterpolation=lr;fs.prototype.InterpolantFactoryMethodLinear=void 0;fs.prototype.InterpolantFactoryMethodSmooth=void 0;var zs=class extends Hn{constructor(e,t,n,s){super(e,t,n,s)}};zs.prototype.ValueTypeName="vector";var ps=class{constructor(e="",t=-1,n=[],s=Nh){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=Hi(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,s=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(g_(n[o]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,o=n.length;r!==o;++r)t.push(Hn.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(e,t,n,s){let r=t.length,o=[];for(let a=0;a<r;a++){let l=[],c=[];l.push((a+r-1)%r,a,(a+1)%r),c.push(0,1,0);let h=u_(l);l=vm(l,1,h),c=vm(c,1,h),!s&&l[0]===0&&(l.push(r),c.push(c[0])),o.push(new us(".morphTargetInfluences["+t[a].name+"]",l,c).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let s={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,l=e.length;a<l;a++){let c=e[a],h=c.name.match(r);if(h&&h.length>1){let u=h[1],d=s[u];d||(s[u]=d=[]),d.push(c)}}let o=[];for(let a in s)o.push(this.CreateFromMorphTargetSequence(a,s[a],t,n));return o}resetDuration(){let e=this.tracks,t=0;for(let n=0,s=e.length;n!==s;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function m_(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return us;case"vector":case"vector2":case"vector3":case"vector4":return zs;case"color":return Ha;case"quaternion":return ds;case"bool":case"boolean":return hs;case"string":return fs}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function g_(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=m_(i.type);if(i.times===void 0){let n=[],s=[];d_(i.keys,n,s,"value"),i.times=n,i.values=s}let t;return e.parse!==void 0?t=e.parse(i):t=new e(i.name,i.times,i.values,i.interpolation),_a(i.settings)&&(t.settings={inTangents:Ns(i.settings.inTangents,Float32Array),outTangents:Ns(i.settings.outTangents,Float32Array)}),t}var Ni={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(bm(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!bm(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function bm(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var Xc=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],m=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},_0=new Xc,Oi=class{constructor(e){this.manager=e!==void 0?e:_0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Oi.DEFAULT_MATERIAL_NAME="__DEFAULT";var is={},od=class extends Error{constructor(e,t){super(e),this.response=t}},To=class extends Oi{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=Ni.get(`file:${e}`);if(r!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0);return}if(is[e]!==void 0){is[e].push({onLoad:t,onProgress:n,onError:s});return}is[e]=[],is[e].push({onLoad:t,onProgress:n,onError:s});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,l=this.responseType;fetch(o).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&Fe("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let h=is[e],u=c.body.getReader(),d=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),f=d?parseInt(d):0,m=f!==0,y=0,g=new ReadableStream({start(x){E();function E(){u.read().then(({done:b,value:M})=>{if(b)x.close();else{y+=M.byteLength;let _=new ProgressEvent("progress",{lengthComputable:m,loaded:y,total:f});for(let v=0,p=h.length;v<p;v++){let S=h[v];S.onProgress&&S.onProgress(_)}x.enqueue(M),E()}},b=>{x.error(b)})}}});return new Response(g)}else throw new od(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,a));case"json":return c.json();default:if(a==="")return c.text();{let u=/charset="?([^;"\s]*)"?/i.exec(a),d=u&&u[1]?u[1].toLowerCase():void 0,f=new TextDecoder(d);return c.arrayBuffer().then(m=>f.decode(m))}}}).then(c=>{Ni.add(`file:${e}`,c);let h=is[e];delete is[e];for(let u=0,d=h.length;u<d;u++){let f=h[u];f.onLoad&&f.onLoad(c)}}).catch(c=>{let h=is[e];if(h===void 0)throw this.manager.itemError(e),c;delete is[e];for(let u=0,d=h.length;u<d;u++){let f=h[u];f.onError&&f.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var io=new WeakMap,qc=class extends Oi{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=Ni.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let u=io.get(o);u===void 0&&(u=[],io.set(o,u)),u.push({onLoad:t,onError:s})}return o}let a=ho("img");function l(){h(),t&&t(this);let u=io.get(this)||[];for(let d=0;d<u.length;d++){let f=u[d];f.onLoad&&f.onLoad(this)}io.delete(this),r.manager.itemEnd(e)}function c(u){h(),s&&s(u),Ni.remove(`image:${e}`);let d=io.get(this)||[];for(let f=0;f<d.length;f++){let m=d[f];m.onError&&m.onError(u)}io.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),Ni.add(`image:${e}`,a),r.manager.itemStart(e),a.fetchPriority=this.priority,a.src=e,a}};var _r=class extends Oi{constructor(e){super(e)}load(e,t,n,s){let r=new sn,o=new qc(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},wo=class extends qt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new me(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}};var td=new Ce,Em=new D,Tm=new D,Ao=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ue(512,512),this.mapType=Gn,this.map=null,this.mapPass=null,this.matrix=new Ce,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Os,this._frameExtents=new ue(1,1),this._viewportCount=1,this._viewports=[new ut(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Em.setFromMatrixPosition(e.matrixWorld),t.position.copy(Em),Tm.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Tm),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){td.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(td,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===co||e.reversedDepth?t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),t.multiply(td)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},mc=new D,gc=new $t,Di=new D,Ga=class extends qt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ce,this.projectionMatrix=new Ce,this.projectionMatrixInverse=new Ce,this.coordinateSystem=oi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(mc,gc,Di),Di.x===1&&Di.y===1&&Di.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(mc,gc,Di.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let s=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(mc,gc,Di),Di.x===1&&Di.y===1&&Di.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(mc,gc,Di.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Ds=new D,wm=new ue,Am=new ue,nn=class extends Ga{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=hr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(ya*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return hr*2*Math.atan(Math.tan(ya*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Ds.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ds.x,Ds.y).multiplyScalar(-e/Ds.z),Ds.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ds.x,Ds.y).multiplyScalar(-e/Ds.z)}getViewSize(e,t){return this.getViewBounds(e,wm,Am),t.subVectors(Am,wm)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(ya*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},ad=class extends Ao{constructor(){super(new nn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=hr*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},Va=class extends wo{constructor(e,t,n=0,s=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(qt.DEFAULT_UP),this.updateMatrix(),this.target=new qt,this.distance=n,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new ad}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},ld=class extends Ao{constructor(){super(new nn(90,1,.5,500)),this.isPointLightShadow=!0}},Wa=class extends wo{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new ld}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},bi=class extends Ga{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},cd=class extends Ao{constructor(){super(new bi(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},yr=class extends wo{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(qt.DEFAULT_UP),this.updateMatrix(),this.target=new qt,this.shadow=new cd}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var ms=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var nd=new WeakMap,Xa=class extends Oi{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&Fe("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&Fe("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=Ni.get(`image-bitmap:${e}`);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(c=>{nd.has(o)===!0?(s&&s(nd.get(o)),r.manager.itemError(e),r.manager.itemEnd(e)):(t&&t(c),r.manager.itemEnd(e))});return}setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);return}let a={};a.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",a.headers=this.requestHeader,a.priority=this.priority,a.cache=this.cache,a.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let l=fetch(e,a).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign({},r.options,{colorSpaceConversion:"none"}))}).then(function(c){return Ni.add(`image-bitmap:${e}`,c),t&&t(c),r.manager.itemEnd(e),c}).catch(function(c){s&&s(c),nd.set(l,c),Ni.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});Ni.add(`image-bitmap:${e}`,l),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var so=-90,ro=1,Ro=class extends qt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new nn(so,ro,e,t);s.layers=this.layers,this.add(s);let r=new nn(so,ro,e,t);r.layers=this.layers,this.add(r);let o=new nn(so,ro,e,t);o.layers=this.layers,this.add(o);let a=new nn(so,ro,e,t);a.layers=this.layers,this.add(a);let l=new nn(so,ro,e,t);l.layers=this.layers,this.add(l);let c=new nn(so,ro,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===oi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===co)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let y=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;e.isWebGLRenderer===!0?g=e.state.buffers.depth.getReversed():g=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,2,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,3,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=y,e.setRenderTarget(n,5,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(u,d,f),e.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},Yc=class extends nn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},qa=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=x_.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function x_(){this._document.hidden===!1&&this.reset()}var $c=class{constructor(e,t,n){this.binding=e,this.valueSize=n;let s,r,o;switch(t){case"quaternion":s=this._slerp,r=this._slerpAdditive,o=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(n*6),this._workIndex=5;break;case"string":case"bool":s=this._select,r=this._select,o=this._setAdditiveIdentityOther,this.buffer=new Array(n*5);break;default:s=this._lerp,r=this._lerpAdditive,o=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(n*5)}this._mixBufferRegion=s,this._mixBufferRegionAdditive=r,this._setIdentity=o,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(e,t){let n=this.buffer,s=this.valueSize,r=e*s+s,o=this.cumulativeWeight;if(o===0){for(let a=0;a!==s;++a)n[r+a]=n[a];o=t}else{o+=t;let a=t/o;this._mixBufferRegion(n,r,0,a,s)}this.cumulativeWeight=o}accumulateAdditive(e){let t=this.buffer,n=this.valueSize,s=n*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(t,s,0,e,n),this.cumulativeWeightAdditive+=e}apply(e){let t=this.valueSize,n=this.buffer,s=e*t+t,r=this.cumulativeWeight,o=this.cumulativeWeightAdditive,a=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,r<1){let l=t*this._origIndex;this._mixBufferRegion(n,s,l,1-r,t)}o>0&&this._mixBufferRegionAdditive(n,s,this._addIndex*t,1,t);for(let l=t,c=t+t;l!==c;++l)if(n[l]!==n[l+t]){a.setValue(n,s);break}}saveOriginalState(){let e=this.binding,t=this.buffer,n=this.valueSize,s=n*this._origIndex;e.getValue(t,s);for(let r=n,o=s;r!==o;++r)t[r]=t[s+r%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){let e=this.valueSize*3;this.binding.setValue(this.buffer,e)}_setAdditiveIdentityNumeric(){let e=this._addIndex*this.valueSize,t=e+this.valueSize;for(let n=e;n<t;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){let e=this._origIndex*this.valueSize,t=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[t+n]=this.buffer[e+n]}_select(e,t,n,s,r){if(s>=.5)for(let o=0;o!==r;++o)e[t+o]=e[n+o]}_slerp(e,t,n,s){$t.slerpFlat(e,t,e,t,e,n,s)}_slerpAdditive(e,t,n,s,r){let o=this._workIndex*r;$t.multiplyQuaternionsFlat(e,o,e,t,e,n),$t.slerpFlat(e,t,e,t,e,o,s)}_lerp(e,t,n,s,r){let o=1-s;for(let a=0;a!==r;++a){let l=t+a;e[l]=e[l]*o+e[n+a]*s}}_lerpAdditive(e,t,n,s,r){for(let o=0;o!==r;++o){let a=t+o;e[a]=e[a]+e[n+o]*s}}},Od="\\[\\]\\.:\\/",__=new RegExp("["+Od+"]","g"),Bd="[^"+Od+"]",y_="[^"+Od.replace("\\.","")+"]",v_=/((?:WC+[\/:])*)/.source.replace("WC",Bd),M_=/(WCOD+)?/.source.replace("WCOD",y_),S_=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Bd),b_=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Bd),E_=new RegExp("^"+v_+M_+S_+b_+"$"),T_=["material","materials","bones","map"],xc=["__proto__","constructor","prototype"],hd=class{constructor(e,t,n){let s=n||vt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},vt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(__,"")}static parseTrackName(e){let t=E_.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);T_.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Fe("PropertyBinding: No target node found for track: "+this.path+".");return}if(xc.includes(n)||xc.includes(t.objectIndex)||xc.includes(s)||xc.includes(r)){ze("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){ze("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){ze("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){ze("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){ze("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){ze("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){ze("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){ze("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;ze("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){ze("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){ze("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(o[r]===void 0){ze("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};vt.Composite=hd;vt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};vt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};vt.prototype.GetterByBindingType=[vt.prototype._getValue_direct,vt.prototype._getValue_array,vt.prototype._getValue_arrayElement,vt.prototype._getValue_toArray];vt.prototype.SetterByBindingTypeAndVersioning=[[vt.prototype._setValue_direct,vt.prototype._setValue_direct_setNeedsUpdate,vt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[vt.prototype._setValue_array,vt.prototype._setValue_array_setNeedsUpdate,vt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[vt.prototype._setValue_arrayElement,vt.prototype._setValue_arrayElement_setNeedsUpdate,vt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[vt.prototype._setValue_fromArray,vt.prototype._setValue_fromArray_setNeedsUpdate,vt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Kc=class{constructor(e,t,n=null,s=t.blendMode){this._mixer=e,this._clip=t,this._localRoot=n,this.blendMode=s;let r=t.tracks,o=r.length,a=new Array(o),l={endingStart:or,endingEnd:or};for(let c=0;c!==o;++c){let h=r[c].createInterpolant(null);a[c]=h,h.settings=l}this._interpolantSettings=l,this._interpolants=a,this._propertyBindings=new Array(o),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._restoreTimeScale=null,this._weightInterpolant=null,this.loop=e0,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(e){return this._startTime=e,this}setLoop(e,t){return this.loop=e,this.repetitions=t,this}setEffectiveWeight(e){return this.weight=e,this._effectiveWeight=this.enabled?e:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(e){return this._scheduleFading(e,0,1)}fadeOut(e){return this._scheduleFading(e,1,0)}crossFadeFrom(e,t,n=!1){if(e.fadeOut(t),this.fadeIn(t),n===!0){let s=this._clip.duration,r=e._clip.duration,o=r/s,a=s/r;e._restoreTimeScale=e.timeScale,this._restoreTimeScale=this.timeScale,e.warp(1,o,t),this.warp(a,1,t)}return this}crossFadeTo(e,t,n=!1){return e.crossFadeFrom(this,t,n)}stopFading(){let e=this._weightInterpolant;return e!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}setEffectiveTimeScale(e){return this.timeScale=e,this._effectiveTimeScale=this.paused?0:e,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(e){return this.timeScale=this._clip.duration/e,this.stopWarping()}syncWith(e){return this.time=e.time,this.timeScale=e.timeScale,this.stopWarping()}halt(e){return this.warp(this._effectiveTimeScale,0,e)}warp(e,t,n){let s=this._mixer,r=s.time,o=this.timeScale,a=this._timeScaleInterpolant;a===null&&(a=s._lendControlInterpolant(),this._timeScaleInterpolant=a);let l=a.parameterPositions,c=a.sampleValues;return l[0]=r,l[1]=r+n,c[0]=e/o,c[1]=t/o,this}stopWarping(){let e=this._timeScaleInterpolant;return e!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this._restoreTimeScale=null,this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(e,t,n,s){if(!this.enabled){this._updateWeight(e);return}let r=this._startTime;if(r!==null){let l=(e-r)*n;l<0||n===0?t=0:(this._startTime=null,t=n*l)}t*=this._updateTimeScale(e);let o=this._updateTime(t),a=this._updateWeight(e);if(a>0){let l=this._interpolants,c=this._propertyBindings;switch(this.blendMode){case n0:for(let h=0,u=l.length;h!==u;++h)l[h].evaluate(o),c[h].accumulateAdditive(a);break;case Nh:default:for(let h=0,u=l.length;h!==u;++h)l[h].evaluate(o),c[h].accumulate(s,a)}}}_updateWeight(e){let t=0;if(this.enabled){t=this.weight;let n=this._weightInterpolant;if(n!==null){let s=n.evaluate(e)[0];t*=s,e>n.parameterPositions[1]&&(this.stopFading(),s===0&&(this.enabled=!1))}}return this._effectiveWeight=t,t}_updateTimeScale(e){let t=0;if(!this.paused){t=this.timeScale;let n=this._timeScaleInterpolant;if(n!==null){let s=n.evaluate(e)[0];t*=s,e>n.parameterPositions[1]&&(t===0?this.paused=!0:(this._restoreTimeScale!==null&&(t=this._restoreTimeScale),this.timeScale=t),this.stopWarping())}}return this._effectiveTimeScale=t,t}_updateTime(e){let t=this._clip.duration,n=this.loop,s=this.time+e,r=this._loopCount,o=n===t0;if(e===0)return r===-1?s:o&&(r&1)===1?t-s:s;if(n===hl){r===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));e:{if(s>=t)s=t;else if(s<0)s=0;else{this.time=s;break e}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=s,this._mixer.dispatchEvent({type:"finished",action:this,direction:e<0?-1:1})}}else{if(r===-1&&(e>=0?(r=0,this._setEndings(!0,this.repetitions===0,o)):this._setEndings(this.repetitions===0,!0,o)),s>=t||s<0){let a=Math.floor(s/t);s-=t*a,r+=Math.abs(a);let l=this.repetitions-r;if(l<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,s=e>0?t:0,this.time=s,this._mixer.dispatchEvent({type:"finished",action:this,direction:e>0?1:-1});else{if(l===1){let c=e<0;this._setEndings(c,!c,o)}else this._setEndings(!1,!1,o);this._loopCount=r,this.time=s,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:a})}}else this._loopCount=r,this.time=s;if(o&&(r&1)===1)return t-s}return s}_setEndings(e,t,n){let s=this._interpolantSettings,r=s.endingStart,o=s.endingEnd;if(n?(s.endingStart=ar,s.endingEnd=ar):(e?s.endingStart=this.zeroSlopeAtStart?ar:or:s.endingStart=ba,t?s.endingEnd=this.zeroSlopeAtEnd?ar:or:s.endingEnd=ba),s.endingStart!==r||s.endingEnd!==o){let a=this._interpolants;for(let l=0,c=a.length;l!==c;++l)a[l]._cachedIndex=0}}_scheduleFading(e,t,n){let s=this._mixer,r=s.time,o=this._weightInterpolant;o===null&&(o=s._lendControlInterpolant(),this._weightInterpolant=o);let a=o.parameterPositions,l=o.sampleValues;return a[0]=r,l[0]=t,a[1]=r+e,l[1]=n,this}},w_=new Float32Array(1),vr=class extends Si{constructor(e){super(),this._root=e,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}_bindAction(e,t){let n=e._localRoot||this._root,s=e._clip.tracks,r=s.length,o=e._propertyBindings,a=e._interpolants,l=n.uuid,c=this._bindingsByRootAndName,h=c.get(l);h===void 0&&(h=new Map,c.set(l,h));for(let u=0;u!==r;++u){let d=s[u],f=d.name,m=h.get(f);if(m!==void 0)++m.referenceCount,o[u]=m;else{if(m=o[u],m!==void 0){m._cacheIndex===null&&(++m.referenceCount,this._addInactiveBinding(m,l,f));continue}let y=t&&t._propertyBindings[u].binding.parsedPath;m=new $c(vt.create(n,f,y),d.ValueTypeName,d.getValueSize()),++m.referenceCount,this._addInactiveBinding(m,l,f),o[u]=m}a[u].resultBuffer=m.buffer}}_activateAction(e){if(!this._isActiveAction(e)){if(e._cacheIndex===null){let n=(e._localRoot||this._root).uuid,s=e._clip.uuid,r=this._actionsByClip.get(s);this._bindAction(e,r&&r.knownActions[0]),this._addInactiveAction(e,s,n)}let t=e._propertyBindings;for(let n=0,s=t.length;n!==s;++n){let r=t[n];r.useCount++===0&&(this._lendBinding(r),r.saveOriginalState())}this._lendAction(e)}}_deactivateAction(e){if(this._isActiveAction(e)){let t=e._propertyBindings;for(let n=0,s=t.length;n!==s;++n){let r=t[n];--r.useCount===0&&(r.restoreOriginalState(),this._takeBackBinding(r))}this._takeBackAction(e)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip=new Map,this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName=new Map,this._controlInterpolants=[],this._nActiveControlInterpolants=0;let e=this;this.stats={actions:{get total(){return e._actions.length},get inUse(){return e._nActiveActions}},bindings:{get total(){return e._bindings.length},get inUse(){return e._nActiveBindings}},controlInterpolants:{get total(){return e._controlInterpolants.length},get inUse(){return e._nActiveControlInterpolants}}}}_isActiveAction(e){let t=e._cacheIndex;return t!==null&&t<this._nActiveActions}_addInactiveAction(e,t,n){let s=this._actions,r=this._actionsByClip,o=r.get(t);if(o===void 0)o={knownActions:[e],actionByRoot:new Map},e._byClipCacheIndex=0,r.set(t,o);else{let a=o.knownActions;e._byClipCacheIndex=a.length,a.push(e)}e._cacheIndex=s.length,s.push(e),o.actionByRoot.set(n,e)}_removeInactiveAction(e){let t=this._actions,n=t[t.length-1],s=e._cacheIndex;n._cacheIndex=s,t[s]=n,t.pop(),e._cacheIndex=null;let r=e._clip.uuid,o=this._actionsByClip,a=o.get(r),l=a.knownActions,c=l[l.length-1],h=e._byClipCacheIndex;c._byClipCacheIndex=h,l[h]=c,l.pop(),e._byClipCacheIndex=null;let u=a.actionByRoot,d=(e._localRoot||this._root).uuid;u.delete(d),l.length===0&&o.delete(r),this._removeInactiveBindingsForAction(e)}_removeInactiveBindingsForAction(e){let t=e._propertyBindings;for(let n=0,s=t.length;n!==s;++n){let r=t[n];--r.referenceCount===0&&this._removeInactiveBinding(r)}}_lendAction(e){let t=this._actions,n=e._cacheIndex,s=this._nActiveActions++,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_takeBackAction(e){let t=this._actions,n=e._cacheIndex,s=--this._nActiveActions,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_addInactiveBinding(e,t,n){let s=this._bindingsByRootAndName,r=this._bindings,o=s.get(t);o===void 0&&(o=new Map,s.set(t,o)),o.set(n,e),e._cacheIndex=r.length,r.push(e)}_removeInactiveBinding(e){let t=this._bindings,n=e.binding,s=n.rootNode.uuid,r=n.path,o=this._bindingsByRootAndName,a=o.get(s),l=t[t.length-1],c=e._cacheIndex;l._cacheIndex=c,t[c]=l,t.pop(),a.delete(r),a.size===0&&o.delete(s)}_lendBinding(e){let t=this._bindings,n=e._cacheIndex,s=this._nActiveBindings++,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_takeBackBinding(e){let t=this._bindings,n=e._cacheIndex,s=--this._nActiveBindings,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_lendControlInterpolant(){let e=this._controlInterpolants,t=this._nActiveControlInterpolants++,n=e[t];return n===void 0&&(n=new ka(new Float32Array(2),new Float32Array(2),1,w_),n.__cacheIndex=t,e[t]=n),n}_takeBackControlInterpolant(e){let t=this._controlInterpolants,n=e.__cacheIndex,s=--this._nActiveControlInterpolants,r=t[s];e.__cacheIndex=s,t[s]=e,r.__cacheIndex=n,t[n]=r}clipAction(e,t,n){let s=t||this._root,r=s.uuid,o=typeof e=="string"?ps.findByName(s,e):e,a=o!==null?o.uuid:e,l=this._actionsByClip.get(a),c=null;if(n===void 0&&(o!==null?n=o.blendMode:n=Nh),l!==void 0){let u=l.actionByRoot.get(r);if(u!==void 0&&u.blendMode===n)return u;c=l.knownActions[0],o===null&&(o=c._clip)}if(o===null)return null;let h=new Kc(this,o,t,n);return this._bindAction(h,c),this._addInactiveAction(h,a,r),h}existingAction(e,t){let n=t||this._root,s=n.uuid,r=typeof e=="string"?ps.findByName(n,e):e,o=r?r.uuid:e,a=this._actionsByClip.get(o);return a!==void 0&&a.actionByRoot.get(s)||null}stopAllAction(){let e=this._actions,t=this._nActiveActions;for(let n=t-1;n>=0;--n)e[n].stop();return this}update(e){e*=this.timeScale;let t=this._actions,n=this._nActiveActions,s=this.time+=e,r=Math.sign(e),o=this._accuIndex^=1;for(let c=0;c!==n;++c)t[c]._update(s,e,r,o);let a=this._bindings,l=this._nActiveBindings;for(let c=0;c!==l;++c)a[c].apply(o);return this}setTime(e){this.time=0;for(let t=0;t<this._actions.length;t++)this._actions[t].time=0,this._actions[t]._loopCount=-1;return this.update(e)}getRoot(){return this._root}uncacheClip(e){let t=this._actions,n=e.uuid,s=this._actionsByClip,r=s.get(n);if(r!==void 0){let o=r.knownActions;for(let a=0,l=o.length;a!==l;++a){let c=o[a];this._deactivateAction(c);let h=c._cacheIndex,u=t[t.length-1];c._cacheIndex=null,c._byClipCacheIndex=null,u._cacheIndex=h,t[h]=u,t.pop(),this._removeInactiveBindingsForAction(c)}s.delete(n)}}uncacheRoot(e){let t=e.uuid,n=this._actionsByClip;for(let o of n.values()){let a=o.actionByRoot.get(t);a!==void 0&&(this._deactivateAction(a),this._removeInactiveAction(a))}let s=this._bindingsByRootAndName,r=s.get(t);if(r!==void 0)for(let o of r.values())o.restoreOriginalState(),this._removeInactiveBinding(o)}uncacheAction(e,t){let n=this.existingAction(e,t);n!==null&&(this._deactivateAction(n),this._removeInactiveAction(n))}};var Rm=new Ce,Ya=class{constructor(e,t,n=0,s=1/0){this.ray=new Us(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new po,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):ze("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Rm.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Rm),this}intersectObject(e,t=!0,n=[]){return ud(e,this,n,t),n.sort(Cm),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)ud(e[s],this,n,t);return n.sort(Cm),n}};function Cm(i,e){return i.distance-e.distance}function ud(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)ud(r[o],e,t,!0)}}var dd=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};function zd(i,e,t,n){let s=A_(n);switch(t){case Ed:return i*e;case eh:return i*e/s.components*s.byteLength;case th:return i*e/s.components*s.byteLength;case Hs:return i*e*2/s.components*s.byteLength;case nh:return i*e*2/s.components*s.byteLength;case Td:return i*e*3/s.components*s.byteLength;case hi:return i*e*4/s.components*s.byteLength;case ih:return i*e*4/s.components*s.byteLength;case sl:case rl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case ol:case al:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case rh:case ah:return Math.max(i,16)*Math.max(e,8)/4;case sh:case oh:return Math.max(i,8)*Math.max(e,8)/2;case lh:case ch:case uh:case dh:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case hh:case ll:case fh:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ph:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case mh:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case gh:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case xh:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case _h:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case yh:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case vh:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Mh:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Sh:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case bh:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Eh:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Th:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case wh:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Ah:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Rh:case Ch:case Ih:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Ph:case Lh:return Math.ceil(i/4)*Math.ceil(e/4)*8;case cl:case Dh:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function A_(i){switch(i){case Gn:case vd:return{byteLength:1,components:1};case Lo:case Md:case rn:return{byteLength:2,components:1};case jc:case Qc:return{byteLength:2,components:4};case Ei:case Jc:case bn:return{byteLength:4,components:1};case Sd:case bd:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Fe("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function k0(){let i=null,e=!1,t=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),t(r,o)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function C_(i){let e=new WeakMap;function t(l,c){let h=l.array,u=l.usage,d=h.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,h,u),l.onUploadCallback();let m;if(h instanceof Float32Array)m=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)m=i.HALF_FLOAT;else if(h instanceof Uint16Array)m=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)m=i.SHORT;else if(h instanceof Uint32Array)m=i.UNSIGNED_INT;else if(h instanceof Int32Array)m=i.INT;else if(h instanceof Int8Array)m=i.BYTE;else if(h instanceof Uint8Array)m=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)m=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:f,type:m,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:d}}function n(l,c,h){let u=c.array,d=c.updateRanges;if(i.bindBuffer(h,l),d.length===0)i.bufferSubData(h,0,u);else{d.sort(s);let f=0;for(let m=1;m<d.length;m++){let y=d[f],g=d[m];g.start<=y.start+y.count+1?y.count=Math.max(y.count,g.start+g.count-y.start):(++f,d[f]=g)}d.length=f+1;for(let m=0,y=d.length;m<y;m++){let g=d[m];i.bufferSubData(h,g.start*u.BYTES_PER_ELEMENT,u,g.start,g.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=e.get(l);c&&(i.deleteBuffer(c.buffer),e.delete(l))}function a(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let u=e.get(l);(!u||u.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=e.get(l);if(h===void 0)e.set(l,t(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:o,update:a}}var I_=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,P_=`#ifdef USE_ALPHAHASH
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
#endif`,L_=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,D_=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,N_=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,F_=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,U_=`#ifdef USE_AOMAP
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
#endif`,O_=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,B_=`#ifdef USE_BATCHING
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
#endif`,z_=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,k_=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,H_=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,G_=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,V_=`#ifdef USE_IRIDESCENCE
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
#endif`,W_=`#ifdef USE_BUMPMAP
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
#endif`,X_=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,q_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Y_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,$_=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,K_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Z_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,J_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,j_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Q_=`#define PI 3.141592653589793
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
} // validated`,ey=`vec3 transformedNormal = objectNormal;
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
#endif`,ty=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,ny=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,iy=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,sy=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,ry="gl_FragColor = linearToOutputTexel( gl_FragColor );",oy=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,ay=`#ifdef USE_ENVMAP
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
#endif`,ly=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,cy=`#ifdef USE_ENVMAP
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
#endif`,hy=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,uy=`#ifdef USE_ENVMAP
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
#endif`,dy=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fy=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,py=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,my=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gy=`#ifdef USE_GRADIENTMAP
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
}`,xy=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,_y=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,yy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,vy=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,My=`#ifdef USE_ANISOTROPY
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
#endif`,Sy=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,by=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Ey=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Ty=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,wy=`PhysicalMaterial material;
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
#endif`,Ay=`uniform sampler2D dfgLUT;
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
}`,Ry=`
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
#endif`,Cy=`#if defined( RE_IndirectDiffuse )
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
#endif`,Iy=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Py=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Ly=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Dy=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ny=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Fy=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Uy=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Oy=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,By=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,zy=`#if defined( USE_POINTS_UV )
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
#endif`,ky=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Hy=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Gy=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Vy=`#if defined( USE_MORPHCOLORS )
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
#endif`,Wy=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Xy=`#ifdef USE_MORPHTARGETS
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
#endif`,qy=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Yy=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,$y=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Ky=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Zy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Jy=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,jy=`#ifdef USE_NORMALMAP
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
#endif`,Qy=`#ifdef USE_CLEARCOAT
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
#endif`,ov=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,av=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,lv=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,cv=`float roughnessFactor = roughness;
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
#endif`,dv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,fv=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,_v=`#ifdef USE_SKINNING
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
#endif`,yv=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,vv=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Mv=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Sv=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,bv=`#ifdef USE_TRANSMISSION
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
#endif`,Ev=`#ifdef USE_TRANSMISSION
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
#endif`,Tv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,wv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
}`,Iv=`uniform sampler2D t2D;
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
}`,Pv=`varying vec3 vWorldDirection;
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
}`,Bv=`#define DISTANCE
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
}`,zv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,kv=`uniform sampler2D tEquirect;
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
}`,Xv=`#define LAMBERT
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
}`,qv=`#define LAMBERT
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
}`,Yv=`#define MATCAP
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
}`,$v=`#define MATCAP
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
}`,Kv=`#define NORMAL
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
}`,Zv=`#define NORMAL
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
}`,Jv=`#define PHONG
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
}`,jv=`#define PHONG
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
}`,eM=`#define STANDARD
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
}`,tM=`#define TOON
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
}`,nM=`#define TOON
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
}`,iM=`uniform float size;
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
}`,sM=`uniform vec3 diffuse;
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
}`,rM=`#include <common>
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
}`,oM=`uniform vec3 color;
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
}`,aM=`uniform float rotation;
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
}`,lM=`uniform vec3 diffuse;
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
}`,Qe={alphahash_fragment:I_,alphahash_pars_fragment:P_,alphamap_fragment:L_,alphamap_pars_fragment:D_,alphatest_fragment:N_,alphatest_pars_fragment:F_,aomap_fragment:U_,aomap_pars_fragment:O_,batching_pars_vertex:B_,batching_vertex:z_,begin_vertex:k_,beginnormal_vertex:H_,bsdfs:G_,iridescence_fragment:V_,bumpmap_pars_fragment:W_,clipping_planes_fragment:X_,clipping_planes_pars_fragment:q_,clipping_planes_pars_vertex:Y_,clipping_planes_vertex:$_,color_fragment:K_,color_pars_fragment:Z_,color_pars_vertex:J_,color_vertex:j_,common:Q_,defaultnormal_vertex:ey,displacementmap_pars_vertex:ty,displacementmap_vertex:ny,emissivemap_fragment:iy,emissivemap_pars_fragment:sy,colorspace_fragment:ry,colorspace_pars_fragment:oy,envmap_fragment:ay,envmap_common_pars_fragment:ly,envmap_pars_fragment:cy,envmap_pars_vertex:hy,envmap_physical_pars_fragment:My,envmap_vertex:uy,fog_vertex:dy,fog_pars_vertex:fy,fog_fragment:py,fog_pars_fragment:my,gradientmap_pars_fragment:gy,lightmap_pars_fragment:xy,lights_lambert_fragment:_y,lights_lambert_pars_fragment:yy,lights_pars_begin:vy,lights_toon_fragment:Sy,lights_toon_pars_fragment:by,lights_phong_fragment:Ey,lights_phong_pars_fragment:Ty,lights_physical_fragment:wy,lights_physical_pars_fragment:Ay,lights_fragment_begin:Ry,lights_fragment_maps:Cy,lights_fragment_end:Iy,lightprobes_pars_fragment:Py,logdepthbuf_fragment:Ly,logdepthbuf_pars_fragment:Dy,logdepthbuf_pars_vertex:Ny,logdepthbuf_vertex:Fy,map_fragment:Uy,map_pars_fragment:Oy,map_particle_fragment:By,map_particle_pars_fragment:zy,metalnessmap_fragment:ky,metalnessmap_pars_fragment:Hy,morphinstance_vertex:Gy,morphcolor_vertex:Vy,morphnormal_vertex:Wy,morphtarget_pars_vertex:Xy,morphtarget_vertex:qy,normal_fragment_begin:Yy,normal_fragment_maps:$y,normal_pars_fragment:Ky,normal_pars_vertex:Zy,normal_vertex:Jy,normalmap_pars_fragment:jy,clearcoat_normal_fragment_begin:Qy,clearcoat_normal_fragment_maps:ev,clearcoat_pars_fragment:tv,iridescence_pars_fragment:nv,opaque_fragment:iv,packing:sv,premultiplied_alpha_fragment:rv,project_vertex:ov,dithering_fragment:av,dithering_pars_fragment:lv,roughnessmap_fragment:cv,roughnessmap_pars_fragment:hv,shadowmap_pars_fragment:uv,shadowmap_pars_vertex:dv,shadowmap_vertex:fv,shadowmask_pars_fragment:pv,skinbase_vertex:mv,skinning_pars_vertex:gv,skinning_vertex:xv,skinnormal_vertex:_v,specularmap_fragment:yv,specularmap_pars_fragment:vv,tonemapping_fragment:Mv,tonemapping_pars_fragment:Sv,transmission_fragment:bv,transmission_pars_fragment:Ev,uv_pars_fragment:Tv,uv_pars_vertex:wv,uv_vertex:Av,worldpos_vertex:Rv,background_vert:Cv,background_frag:Iv,backgroundCube_vert:Pv,backgroundCube_frag:Lv,cube_vert:Dv,cube_frag:Nv,depth_vert:Fv,depth_frag:Uv,distance_vert:Ov,distance_frag:Bv,equirect_vert:zv,equirect_frag:kv,linedashed_vert:Hv,linedashed_frag:Gv,meshbasic_vert:Vv,meshbasic_frag:Wv,meshlambert_vert:Xv,meshlambert_frag:qv,meshmatcap_vert:Yv,meshmatcap_frag:$v,meshnormal_vert:Kv,meshnormal_frag:Zv,meshphong_vert:Jv,meshphong_frag:jv,meshphysical_vert:Qv,meshphysical_frag:eM,meshtoon_vert:tM,meshtoon_frag:nM,points_vert:iM,points_frag:sM,shadow_vert:rM,shadow_frag:oM,sprite_vert:aM,sprite_frag:lM},ml=class extends Xt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new La(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new St(5,5,5),r=new Qt({name:"CubemapFromEquirect",uniforms:Tr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:gn,blending:gs});r.uniforms.tEquirect.value=t;let o=new te(s,r),a=t.minFilter;return t.minFilter===zi&&(t.minFilter=Kt),new Ro(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},Hh=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Ro(1,10,null),this._boxMesh=new te(new St(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===xs||e.mapping===ks?(this._cubemapMaterial===null&&(this._cubemapMaterial=v0(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=y0(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=v0(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=y0(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Gh(i,e,t){return new ml(i,{minFilter:zi,generateMipmaps:e,type:rn,colorSpace:Dn,depthBuffer:t})}function Uo(i,e,t){return new Qt({name:i,uniforms:e,vertexShader:Qe.cube_vert,fragmentShader:t,side:gn,blending:gs,depthTest:!1,depthWrite:!1})}function y0(i){return Uo(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function v0(i){return Uo(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var cM=256,M0=256,hM=512,Gd=class{constructor(e){this._cubeMapGenerator=new Hh(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,o=Math.min(Math.max(dl(6/r),16),cM),a=Math.min(2*o,M0),l=2/a,c=2/o,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==o&&(n.dispose(),n=null),n===null&&(n=Gh(o,!1,!1),n.texture.minFilter=Kt);let u=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=uM());let d=this._blurMaterial.uniforms;return d.envMap.value=u.texture,d.falloff.value=-.5/(h*h),d.level.value=Math.log2(u.width/a),d.sourceSize.value=a,d.radius.value=o>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===xs||e.mapping===ks?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(dl(s),M0),hM);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Gh(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function uM(){return Uo("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Ee={common:{diffuse:{value:new me(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new We},alphaMap:{value:null},alphaMapTransform:{value:new We},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new We}},envmap:{envMap:{value:null},envMapRotation:{value:new We},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new We}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new We}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new We},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new We},normalScale:{value:new ue(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new We},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new We}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new We}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new We}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new me(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new me(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new We},alphaTest:{value:0},uvTransform:{value:new We}},sprite:{diffuse:{value:new me(16777215)},opacity:{value:1},center:{value:new ue(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new We},alphaMap:{value:null},alphaMapTransform:{value:new We},alphaTest:{value:0}}},Vi={basic:{uniforms:En([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.fog]),vertexShader:Qe.meshbasic_vert,fragmentShader:Qe.meshbasic_frag},lambert:{uniforms:En([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,Ee.lights,{emissive:{value:new me(0)},envMapIntensity:{value:1}}]),vertexShader:Qe.meshlambert_vert,fragmentShader:Qe.meshlambert_frag},phong:{uniforms:En([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,Ee.lights,{emissive:{value:new me(0)},specular:{value:new me(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Qe.meshphong_vert,fragmentShader:Qe.meshphong_frag},standard:{uniforms:En([Ee.common,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.roughnessmap,Ee.metalnessmap,Ee.fog,Ee.lights,{emissive:{value:new me(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Qe.meshphysical_vert,fragmentShader:Qe.meshphysical_frag},toon:{uniforms:En([Ee.common,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.gradientmap,Ee.fog,Ee.lights,{emissive:{value:new me(0)}}]),vertexShader:Qe.meshtoon_vert,fragmentShader:Qe.meshtoon_frag},matcap:{uniforms:En([Ee.common,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,{matcap:{value:null}}]),vertexShader:Qe.meshmatcap_vert,fragmentShader:Qe.meshmatcap_frag},points:{uniforms:En([Ee.points,Ee.fog]),vertexShader:Qe.points_vert,fragmentShader:Qe.points_frag},dashed:{uniforms:En([Ee.common,Ee.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Qe.linedashed_vert,fragmentShader:Qe.linedashed_frag},depth:{uniforms:En([Ee.common,Ee.displacementmap]),vertexShader:Qe.depth_vert,fragmentShader:Qe.depth_frag},normal:{uniforms:En([Ee.common,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,{opacity:{value:1}}]),vertexShader:Qe.meshnormal_vert,fragmentShader:Qe.meshnormal_frag},sprite:{uniforms:En([Ee.sprite,Ee.fog]),vertexShader:Qe.sprite_vert,fragmentShader:Qe.sprite_frag},background:{uniforms:{uvTransform:{value:new We},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Qe.background_vert,fragmentShader:Qe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new We}},vertexShader:Qe.backgroundCube_vert,fragmentShader:Qe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Qe.cube_vert,fragmentShader:Qe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Qe.equirect_vert,fragmentShader:Qe.equirect_frag},distance:{uniforms:En([Ee.common,Ee.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Qe.distance_vert,fragmentShader:Qe.distance_frag},shadow:{uniforms:En([Ee.lights,Ee.fog,{color:{value:new me(0)},opacity:{value:1}}]),vertexShader:Qe.shadow_vert,fragmentShader:Qe.shadow_frag}};Vi.physical={uniforms:En([Vi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new We},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new We},clearcoatNormalScale:{value:new ue(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new We},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new We},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new We},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new We},sheen:{value:0},sheenColor:{value:new me(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new We},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new We},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new We},transmissionSamplerSize:{value:new ue},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new We},attenuationDistance:{value:0},attenuationColor:{value:new me(0)},specularColor:{value:new me(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new We},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new We},anisotropyVector:{value:new ue},anisotropyMap:{value:null},anisotropyMapTransform:{value:new We}}]),vertexShader:Qe.meshphysical_vert,fragmentShader:Qe.meshphysical_frag};var zh={r:0,b:0,g:0},dM=new Ce,H0=new We;H0.set(-1,0,0,0,1,0,0,0,1);function fM(i,e,t,n,s,r){let o=new me(0),a=s===!0?0:1,l,c,h=null,u=0,d=null,f=new WeakMap,m=null;function y(_){let v=_.isScene===!0?_.background:null;if(v&&v.isTexture){let p=v.mapping;(p===xs||p===ks||p===tl||p===nl)&&_.backgroundBlurriness>0&&v.isPMREMTexture===!1?v=g(_):v=e.get(v)}return v}function g(_){let v=_.background,p=f.get(_);p===void 0&&(p={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){p.texture.removeEventListener("dispose",p.onTextureDispose),p.texture=null,p.renderTarget.dispose(),p.renderTarget=null}},f.set(_,p));let S=_.backgroundBlurriness;if(p.texture!==v||p.version!==v.pmremVersion||p.blurriness!==S){let w=v.image;if(!(w&&(v.isCubeTexture===!0?w.length===6&&w.includes(void 0)===!1:w.height>0)))return null;m===null&&(m=new Gd(i)),p.renderTarget=m.fromTexture(v,S,p.renderTarget),p.texture!==v&&(p.texture!==null&&p.texture.removeEventListener("dispose",p.onTextureDispose),v.addEventListener("dispose",p.onTextureDispose),p.texture=v),p.version=v.pmremVersion,p.blurriness=S}return p.renderTarget.texture}function x(_){let v=!1,p=y(_);p===null?b(o,a):p&&p.isColor&&(b(p,1),v=!0);let S=i.xr.getEnvironmentBlendMode();S==="additive"?t.buffers.color.setClear(0,0,0,1,r):S==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||v)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function E(_,v){let p=y(v);p&&p.isCubeTexture?(c===void 0&&(c=new te(new St(1,1,1),new Qt({name:"BackgroundCubeMaterial",uniforms:Tr(Vi.backgroundCube.uniforms),vertexShader:Vi.backgroundCube.vertexShader,fragmentShader:Vi.backgroundCube.fragmentShader,side:gn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(S,w,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=p,c.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(dM.makeRotationFromEuler(v.backgroundRotation)).transpose(),p.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(H0),c.material.toneMapped=Ze.getTransfer(p.colorSpace)!==dt,(h!==p||u!==p.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,h=p,u=p.version,d=i.toneMapping),c.layers.enableAll(),_.unshift(c,c.geometry,c.material,0,0,null)):p&&p.isTexture&&(l===void 0&&(l=new te(new Ct(2,2),new Qt({name:"BackgroundMaterial",uniforms:Tr(Vi.background.uniforms),vertexShader:Vi.background.vertexShader,fragmentShader:Vi.background.fragmentShader,side:Bi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=p,l.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,l.material.toneMapped=Ze.getTransfer(p.colorSpace)!==dt,p.matrixAutoUpdate===!0&&p.updateMatrix(),l.material.uniforms.uvTransform.value.copy(p.matrix),(h!==p||u!==p.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,h=p,u=p.version,d=i.toneMapping),l.layers.enableAll(),_.unshift(l,l.geometry,l.material,0,0,null))}function b(_,v){_.getRGB(zh,Ud(i)),t.buffers.color.setClear(zh.r,zh.g,zh.b,v,r)}function M(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),f=new WeakMap,m!==null&&(m.dispose(),m=null)}return{getClearColor:function(){return o},setClearColor:function(_,v=1){o.set(_),a=v,b(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(_){a=_,b(o,a)},render:x,addToRenderList:E,dispose:M}}function pM(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,o=!1;function a(I,L,P,F,B){let k=!1,H=u(I,F,P,L);r!==H&&(r=H,c(r.object)),k=f(I,F,P,B),k&&m(I,F,P,B),B!==null&&e.update(B,i.ELEMENT_ARRAY_BUFFER),(k||o)&&(o=!1,M(I,L,P,F),B!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(B).buffer))}function l(){return i.createVertexArray()}function c(I){return i.bindVertexArray(I)}function h(I){return i.deleteVertexArray(I)}function u(I,L,P,F){let B=F.wireframe===!0,k=n[L.id];k===void 0&&(k={},n[L.id]=k);let H=I.isInstancedMesh===!0?I.id:0,K=k[H];K===void 0&&(K={},k[H]=K);let G=K[P.id];G===void 0&&(G={},K[P.id]=G);let $=G[B];return $===void 0&&($=d(l()),G[B]=$),$}function d(I){let L=[],P=[],F=[];for(let B=0;B<t;B++)L[B]=0,P[B]=0,F[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:P,attributeDivisors:F,object:I,attributes:{},index:null}}function f(I,L,P,F){let B=r.attributes,k=L.attributes,H=0,K=P.getAttributes();for(let G in K)if(K[G].location>=0){let re=B[G],ge=k[G];if(ge===void 0&&(G==="instanceMatrix"&&I.instanceMatrix&&(ge=I.instanceMatrix),G==="instanceColor"&&I.instanceColor&&(ge=I.instanceColor)),re===void 0||re.attribute!==ge||ge&&re.data!==ge.data)return!0;H++}return r.attributesNum!==H||r.index!==F}function m(I,L,P,F){let B={},k=L.attributes,H=0,K=P.getAttributes();for(let G in K)if(K[G].location>=0){let re=k[G];re===void 0&&(G==="instanceMatrix"&&I.instanceMatrix&&(re=I.instanceMatrix),G==="instanceColor"&&I.instanceColor&&(re=I.instanceColor));let ge={};ge.attribute=re,re&&re.data&&(ge.data=re.data),B[G]=ge,H++}r.attributes=B,r.attributesNum=H,r.index=F}function y(){let I=r.newAttributes;for(let L=0,P=I.length;L<P;L++)I[L]=0}function g(I){x(I,0)}function x(I,L){let P=r.newAttributes,F=r.enabledAttributes,B=r.attributeDivisors;P[I]=1,F[I]===0&&(i.enableVertexAttribArray(I),F[I]=1),B[I]!==L&&(i.vertexAttribDivisor(I,L),B[I]=L)}function E(){let I=r.newAttributes,L=r.enabledAttributes;for(let P=0,F=L.length;P<F;P++)L[P]!==I[P]&&(i.disableVertexAttribArray(P),L[P]=0)}function b(I,L,P,F,B,k,H){H===!0?i.vertexAttribIPointer(I,L,P,B,k):i.vertexAttribPointer(I,L,P,F,B,k)}function M(I,L,P,F){y();let B=F.attributes,k=P.getAttributes(),H=L.defaultAttributeValues;for(let K in k){let G=k[K];if(G.location>=0){let $=B[K];if($===void 0&&(K==="instanceMatrix"&&I.instanceMatrix&&($=I.instanceMatrix),K==="instanceColor"&&I.instanceColor&&($=I.instanceColor)),$!==void 0){let re=$.normalized,ge=$.itemSize,ae=e.get($);if(ae===void 0)continue;let q=ae.buffer,oe=ae.type,fe=ae.bytesPerElement,Re=oe===i.INT||oe===i.UNSIGNED_INT||$.gpuType===Jc;if($.isInterleavedBufferAttribute){let he=$.data,ke=he.isInterleavedBuffer===!0?he.stride:he.itemSize,Lt=$.offset;if(he.isInstancedInterleavedBuffer||he.isInstancedBufferAttribute){for(let Ue=0;Ue<G.locationSize;Ue++)x(G.location+Ue,he.meshPerAttribute);I.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=he.meshPerAttribute*he.count)}else for(let Ue=0;Ue<G.locationSize;Ue++)g(G.location+Ue);i.bindBuffer(i.ARRAY_BUFFER,q);for(let Ue=0;Ue<G.locationSize;Ue++)b(G.location+Ue,ge/G.locationSize,oe,re,ke*fe,(Lt+ge/G.locationSize*Ue)*fe,Re)}else{if($.isInstancedBufferAttribute){for(let he=0;he<G.locationSize;he++)x(G.location+he,$.meshPerAttribute);I.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=$.meshPerAttribute*$.count)}else for(let he=0;he<G.locationSize;he++)g(G.location+he);i.bindBuffer(i.ARRAY_BUFFER,q);for(let he=0;he<G.locationSize;he++)b(G.location+he,ge/G.locationSize,oe,re,ge*fe,ge/G.locationSize*he*fe,Re)}}else if(H!==void 0){let re=H[K];if(re!==void 0)switch(re.length){case 2:i.vertexAttrib2fv(G.location,re);break;case 3:i.vertexAttrib3fv(G.location,re);break;case 4:i.vertexAttrib4fv(G.location,re);break;default:i.vertexAttrib1fv(G.location,re)}}}}E()}function _(){w();for(let I in n){let L=n[I];for(let P in L){let F=L[P];for(let B in F){let k=F[B];for(let H in k)h(k[H].object),delete k[H];delete F[B]}}delete n[I]}}function v(I){if(n[I.id]===void 0)return;let L=n[I.id];for(let P in L){let F=L[P];for(let B in F){let k=F[B];for(let H in k)h(k[H].object),delete k[H];delete F[B]}}delete n[I.id]}function p(I){for(let L in n){let P=n[L];for(let F in P){let B=P[F];if(B[I.id]===void 0)continue;let k=B[I.id];for(let H in k)h(k[H].object),delete k[H];delete B[I.id]}}}function S(I){for(let L in n){let P=n[L],F=I.isInstancedMesh===!0?I.id:0,B=P[F];if(B!==void 0){for(let k in B){let H=B[k];for(let K in H)h(H[K].object),delete H[K];delete B[k]}delete P[F],Object.keys(P).length===0&&delete n[L]}}}function w(){R(),o=!0,r!==s&&(r=s,c(r.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:w,resetDefaultState:R,dispose:_,releaseStatesOfGeometry:v,releaseStatesOfObject:S,releaseStatesOfProgram:p,initAttributes:y,enableAttribute:g,disableUnusedAttributes:E}}function mM(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function o(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),t.update(c,n,h))}function a(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let d=0;for(let f=0;f<h;f++)d+=c[f];t.update(d,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function gM(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let p=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(p.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(p){return!(p!==hi&&n.convert(p)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(p){let S=p===rn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(p!==Gn&&p!==bn&&!S&&n.convert(p)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(p){if(p==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";p="mediump"}return p==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(Fe("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=t.logarithmicDepthBuffer===!0&&u===!1;t.reversedDepthBuffer===!0&&u===!1&&Fe("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&u===!0&&Fe("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),x=i.getParameter(i.MAX_VERTEX_ATTRIBS),E=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),b=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),_=i.getParameter(i.MAX_SAMPLES),v=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:m,maxTextureSize:y,maxCubemapSize:g,maxAttributes:x,maxVertexUniforms:E,maxVaryings:b,maxFragmentUniforms:M,maxSamples:_,samples:v}}function xM(i){let e=this,t=null,n=0,s=!1,r=!1,o=new Zn,a=new We,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||n!==0||s;return s=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,f){let m=u.clippingPlanes,y=u.clipIntersection,g=u.clipShadows,x=i.get(u);if(!s||m===null||m.length===0||r&&!g)r?h(null):c();else{let E=r?0:n,b=E*4,M=x.clippingState||null;l.value=M,M=h(m,d,b,f);for(let _=0;_!==b;++_)M[_]=t[_];x.clippingState=M,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=E}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,d,f,m){let y=u!==null?u.length:0,g=null;if(y!==0){if(g=l.value,m!==!0||g===null){let x=f+y*4,E=d.matrixWorldInverse;a.getNormalMatrix(E),(g===null||g.length<x)&&(g=new Float32Array(x));for(let b=0,M=f;b!==y;++b,M+=4)o.copy(u[b]).applyMatrix4(E,a),o.normal.toArray(g,M),g[M+3]=o.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=y,e.numIntersection=0,g}}var S0=256,_M=3,yM=20,G0=256,V0=16,vM=3,MM=new D,SM=new me,Fo=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Hh(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:o=256,position:a=MM}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,d=l.autoClearColor,f=l.autoClearDepth,m=l.autoClearStencil,y=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,y===null&&(e.background=l.getClearColor(SM));let g=new Ro(n,s,h);return g.position.copy(a),g.update(l,e),l.autoClear=u,l.autoClearColor=d,l.autoClearDepth=f,l.autoClearStencil=m,e.background=y,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(S0,dl(e))}_fromTexture(e,t){e.mapping===xs||e.mapping===ks?this._setSize(e.image.length===0?S0:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Gh(e,!1,!1),n=Math.log2(e)-_M;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Gh(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=bM(),this._integrationMaterial=EM());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/V0);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-vM)r.roughness.value=a,this._cubeMapGenerator.render(e,o,this._integrationMaterial);else{let l=a>0?Math.log2(t)+.5*Math.log2(6/(G0*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._cubeMapGenerator.render(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=TM());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}};function bM(){return Uo("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${G0}u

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
	`)}function EM(){return Uo("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:V0}},`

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
	`)}function TM(){return Uo("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${yM}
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
	`)}function wM(i){let e=new WeakMap,t=new WeakMap,n=null;function s(d,f=!1){return d==null?null:f?o(d):r(d)}function r(d){if(d&&d.isTexture){let f=d.mapping;if(f===tl||f===nl)if(e.has(d)){let m=e.get(d).texture;return a(m,d.mapping)}else{let m=d.image;if(m&&m.height>0){let y=new ml(m.height);return y.fromEquirectangularTexture(i,d),e.set(d,y),d.addEventListener("dispose",c),a(y.texture,d.mapping)}else return null}}return d}function o(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let f=d.mapping,m=f===tl||f===nl,y=f===xs||f===ks;if(m||y){let g=t.get(d),x=g!==void 0?g.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==x)return n===null&&(n=new Fo(i)),g=m?n.fromEquirectangular(d,g):n.fromCubemap(d,g),g.texture.pmremVersion=d.pmremVersion,t.set(d,g),g.texture;if(g!==void 0)return g.texture;{let E=d.image;return m&&E&&E.height>0||y&&E&&l(E)?(n===null&&(n=new Fo(i)),g=m?n.fromEquirectangular(d):n.fromCubemap(d),g.texture.pmremVersion=d.pmremVersion,t.set(d,g),d.addEventListener("dispose",h),g.texture):null}}}return d}function a(d,f){return f===tl?d.mapping=xs:f===nl&&(d.mapping=ks),d}function l(d){let f=0,m=6;for(let y=0;y<m;y++)d[y]!==void 0&&f++;return f===m}function c(d){let f=d.target;f.removeEventListener("dispose",c);let m=e.get(f);m!==void 0&&(e.delete(f),m.dispose())}function h(d){let f=d.target;f.removeEventListener("dispose",h);let m=t.get(f);m!==void 0&&(t.delete(f),m.dispose())}function u(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function AM(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&ai("WebGLRenderer: "+n+" extension not supported."),s}}}function RM(i,e,t,n){let s={},r=new WeakMap,o=new FinalizationRegistry(m=>delete s[m]);function a(m){l(m.target)}function l(m){m.index!==null&&e.remove(m.index);for(let g in m.attributes)e.remove(m.attributes[g]);m.removeEventListener("dispose",a),delete s[m.id],o.unregister(m);let y=r.get(m);y&&(e.remove(y),r.delete(m)),n.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,t.memory.geometries--}function c(m,y){return s[y.id]!==void 0||(y.addEventListener("dispose",a),s[y.id]=new WeakRef(y),o.register(y,y.id,y),t.memory.geometries++),y}function h(m){let y=m.attributes;for(let g in y)e.update(y[g],i.ARRAY_BUFFER)}function u(m){let y=m.index,g=m.attributes.position,x=0;if(g===void 0)return;let E=y!==null?y.count:g.count-1,b=g.count>=65535?_o:xo,M=new b(Math.ceil(E/3)*6,1),_=M.array;if(y!==null){let p=y.array;x=y.version;for(let S=0,w=0;S<E;S+=3){let R=p[S+0],I=p[S+1],L=p[S+2];_[w++]=R,_[w++]=I,_[w++]=I,_[w++]=L,_[w++]=L,_[w++]=R}}else{x=g.version;for(let p=0,S=0;p<E;p+=3){let w=p+0,R=p+1,I=p+2;_[S++]=w,_[S++]=R,_[S++]=R,_[S++]=I,_[S++]=I,_[S++]=w}}M.version=x;let v=r.get(m);v&&e.remove(v),r.set(m,M)}function d(m){let y=r.get(m);if(y){let g=m.index;g!==null&&y.version<g.version&&u(m)}else u(m);return r.get(m)}function f(){for(let m in s){let y=s[m].deref();y!==void 0&&l(y)}}return{get:c,update:h,getWireframeAttribute:d,dispose:f}}function CM(i,e,t){let n;function s(u){n=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function l(u,d){i.drawElements(n,d,r,u*o),t.update(d,n,1)}function c(u,d,f){f!==0&&(i.drawElementsInstanced(n,d,r,u*o,f),t.update(d,n,f))}function h(u,d,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,u,0,f);let y=0;for(let g=0;g<f;g++)y+=d[g];t.update(y,n,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function IM(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:ze("WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function PM(i,e,t){let n=new WeakMap,s=new ut;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(a);if(d===void 0||d.count!==u){let w=function(){p.dispose(),n.delete(a),a.removeEventListener("dispose",w)};d!==void 0&&d.texture.dispose();let f=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,y=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],x=a.morphAttributes.normal||[],E=a.morphAttributes.color||[],b=0;f===!0&&(b=1),m===!0&&(b=2),y===!0&&(b=3);let M=a.attributes.position.count*b,_=1;M>e.maxTextureSize&&(_=Math.ceil(M/e.maxTextureSize),M=e.maxTextureSize);let v=new Float32Array(M*_*4*u),p=new wa(v,M,_,u);p.type=bn,p.needsUpdate=!0;let S=b*4;for(let R=0;R<u;R++){let I=g[R],L=x[R],P=E[R],F=M*_*4*R;for(let B=0;B<I.count;B++){let k=B*S;f===!0&&(s.fromBufferAttribute(I,B),v[F+k+0]=s.x,v[F+k+1]=s.y,v[F+k+2]=s.z,v[F+k+3]=0),m===!0&&(s.fromBufferAttribute(L,B),v[F+k+4]=s.x,v[F+k+5]=s.y,v[F+k+6]=s.z,v[F+k+7]=0),y===!0&&(s.fromBufferAttribute(P,B),v[F+k+8]=s.x,v[F+k+9]=s.y,v[F+k+10]=s.z,v[F+k+11]=P.itemSize===4?s.w:1)}}d={count:u,texture:p,size:new ue(M,_)},n.set(a,d),a.addEventListener("dispose",w)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let f=0;for(let y=0;y<c.length;y++)f+=c[y];let m=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",m),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function LM(i,e,t,n,s){let r=new WeakMap;function o(c){let h=s.render.frame,u=c.geometry,d=e.get(c,u);if(r.get(d)!==h&&(e.update(d),r.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return d}function a(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:o,dispose:a}}var DM={[Ka]:"LINEAR_TONE_MAPPING",[Za]:"REINHARD_TONE_MAPPING",[Ja]:"CINEON_TONE_MAPPING",[br]:"ACES_FILMIC_TONE_MAPPING",[Qa]:"AGX_TONE_MAPPING",[el]:"NEUTRAL_TONE_MAPPING",[ja]:"CUSTOM_TONE_MAPPING"};function NM(i,e,t,n,s,r){let o=new Xt(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new Et;h.setAttribute("position",new lt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new lt([0,2,0,0,2,0],2));let u=new Eo({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new te(h,u),f=new bi(-1,1,1,-1,0,1),m=null,y=null,g=!1,x,E=null,b=[],M=!1,_=performance.now();this.setSize=function(v,p){o.setSize(v,p),a!==null&&a.setSize(v,p),l!==null&&l.setSize(v,p);for(let S=0;S<b.length;S++){let w=b[S];w.setSize&&w.setSize(v,p)}},this.setEffects=function(v){b=v,M=b.length>0&&b[0].isRenderPass===!0;let p=o.width,S=o.height;b.length>0&&a===null&&(a=new Xt(p,S,{type:rn,depthBuffer:!1,stencilBuffer:!1}),l=new Xt(p,S,{type:rn,depthBuffer:!1,stencilBuffer:!1}));let w=s===!0&&b.some(R=>R.needsDepthTexture===!0);w!==(o.depthTexture!==null)&&(w===!0&&c===null&&(c=new ls(p,S),r===!0&&(c.format=ki,c.type=Er)),o.dispose(),o.depthTexture=w?c:null,o.resolveDepthBuffer=w,o.storeMultisampledDepthBuffer=w);for(let R=0;R<b.length;R++){let I=b[R];I.setSize&&I.setSize(p,S),w&&I.needsDepthTexture===!0&&I.setDepthTexture&&I.setDepthTexture(c)}},this.begin=function(v,p){if(g||v.toneMapping===ci&&b.length===0)return!1;if(E=p,p!==null){let S=p.width,w=p.height;(o.width!==S||o.height!==w)&&this.setSize(S,w)}return M===!1&&v.setRenderTarget(o),x=v.toneMapping,v.toneMapping=ci,!0},this.hasRenderPass=function(){return M},this.end=function(v){v.toneMapping=x,g=!0;let p=performance.now(),S=(p-_)/1e3;_=p;let w=o,R=a;for(let I=0;I<b.length;I++){let L=b[I];L.enabled!==!1&&(L.render(v,R,w,S),L.needsSwap!==!1&&(w=R,R=R===a?l:a))}if(m!==v.outputColorSpace||y!==v.toneMapping){m=v.outputColorSpace,y=v.toneMapping,u.defines={},Ze.getTransfer(m)===dt&&(u.defines.SRGB_TRANSFER="");let I=DM[y];I&&(u.defines[I]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=w.texture,v.setRenderTarget(E),v.render(d,f),E=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),u.dispose()}}var W0=new sn,X0=new ls(1,1),q0=new Na(1),Y0=new wa,$0=new Cc,K0=new La,b0=[],E0=[],T0=new Float32Array(16),w0=new Float32Array(9),A0=new Float32Array(4);function Oo(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=b0[s];if(r===void 0&&(r=new Float32Array(s),b0[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function on(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function an(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Wh(i,e){let t=E0[e];t===void 0&&(t=new Int32Array(e),E0[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function FM(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function UM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(on(t,e))return;i.uniform2fv(this.addr,e),an(t,e)}}function OM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(on(t,e))return;i.uniform3fv(this.addr,e),an(t,e)}}function BM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(on(t,e))return;i.uniform4fv(this.addr,e),an(t,e)}}function zM(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(on(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),an(t,e)}else{if(on(t,n))return;A0.set(n),i.uniformMatrix2fv(this.addr,!1,A0),an(t,n)}}function kM(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(on(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),an(t,e)}else{if(on(t,n))return;w0.set(n),i.uniformMatrix3fv(this.addr,!1,w0),an(t,n)}}function HM(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(on(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),an(t,e)}else{if(on(t,n))return;T0.set(n),i.uniformMatrix4fv(this.addr,!1,T0),an(t,n)}}function GM(i,e){let t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function VM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(on(t,e))return;i.uniform2iv(this.addr,e),an(t,e)}}function WM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(on(t,e))return;i.uniform3iv(this.addr,e),an(t,e)}}function XM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(on(t,e))return;i.uniform4iv(this.addr,e),an(t,e)}}function qM(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function YM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(on(t,e))return;i.uniform2uiv(this.addr,e),an(t,e)}}function $M(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(on(t,e))return;i.uniform3uiv(this.addr,e),an(t,e)}}function KM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(on(t,e))return;i.uniform4uiv(this.addr,e),an(t,e)}}function Xh(i){return i.version===0&&(i.compareFunction=Cd,i.needsUpdate=!0),i}function ZM(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Xh(X0):r=W0,t.setTexture2D(e||r,s)}function JM(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||$0,s)}function jM(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Xh(q0):r=K0,t.setTextureCube(e||r,s)}function QM(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Y0,s)}function eS(i){switch(i){case 5126:return FM;case 35664:return UM;case 35665:return OM;case 35666:return BM;case 35674:return zM;case 35675:return kM;case 35676:return HM;case 5124:case 35670:return GM;case 35667:case 35671:return VM;case 35668:case 35672:return WM;case 35669:case 35673:return XM;case 5125:return qM;case 36294:return YM;case 36295:return $M;case 36296:return KM;case 35678:case 36198:case 36298:case 36306:case 35682:return ZM;case 35679:case 36299:case 36307:return JM;case 35680:case 36300:case 36308:case 36293:return jM;case 36289:case 36303:case 36311:case 36292:return QM}}function tS(i,e){i.uniform1fv(this.addr,e)}function nS(i,e){let t=Oo(e,this.size,2);i.uniform2fv(this.addr,t)}function iS(i,e){let t=Oo(e,this.size,3);i.uniform3fv(this.addr,t)}function sS(i,e){let t=Oo(e,this.size,4);i.uniform4fv(this.addr,t)}function rS(i,e){let t=Oo(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function oS(i,e){let t=Oo(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function aS(i,e){let t=Oo(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function lS(i,e){i.uniform1iv(this.addr,e)}function cS(i,e){i.uniform2iv(this.addr,e)}function hS(i,e){i.uniform3iv(this.addr,e)}function uS(i,e){i.uniform4iv(this.addr,e)}function dS(i,e){i.uniform1uiv(this.addr,e)}function fS(i,e){i.uniform2uiv(this.addr,e)}function pS(i,e){i.uniform3uiv(this.addr,e)}function mS(i,e){i.uniform4uiv(this.addr,e)}function gS(i,e,t){let n=this.cache,s=e.length,r=Wh(t,s);on(n,r)||(i.uniform1iv(this.addr,r),an(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=Xh(X0):o=W0;for(let a=0;a!==s;++a)t.setTexture2D(e[a]||o,r[a])}function xS(i,e,t){let n=this.cache,s=e.length,r=Wh(t,s);on(n,r)||(i.uniform1iv(this.addr,r),an(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||$0,r[o])}function _S(i,e,t){let n=this.cache,s=e.length,r=Wh(t,s);on(n,r)||(i.uniform1iv(this.addr,r),an(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=Xh(q0):o=K0;for(let a=0;a!==s;++a)t.setTextureCube(e[a]||o,r[a])}function yS(i,e,t){let n=this.cache,s=e.length,r=Wh(t,s);on(n,r)||(i.uniform1iv(this.addr,r),an(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||Y0,r[o])}function vS(i){switch(i){case 5126:return tS;case 35664:return nS;case 35665:return iS;case 35666:return sS;case 35674:return rS;case 35675:return oS;case 35676:return aS;case 5124:case 35670:return lS;case 35667:case 35671:return cS;case 35668:case 35672:return hS;case 35669:case 35673:return uS;case 5125:return dS;case 36294:return fS;case 36295:return pS;case 36296:return mS;case 35678:case 36198:case 36298:case 36306:case 35682:return gS;case 35679:case 36299:case 36307:return xS;case 35680:case 36300:case 36308:case 36293:return _S;case 36289:case 36303:case 36311:case 36292:return yS}}var Vd=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=eS(t.type)}},Wd=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=vS(t.type)}},Xd=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},kd=/(\w+)(\])?(\[|\.)?/g;function R0(i,e){i.seq.push(e),i.map[e.id]=e}function MS(i,e,t){let n=i.name,s=n.length;for(kd.lastIndex=0;;){let r=kd.exec(n),o=kd.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){R0(t,c===void 0?new Vd(a,i,e):new Wd(a,i,e));break}else{let u=t.map[a];u===void 0&&(u=new Xd(a),R0(t,u)),t=u}}}var No=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=e.getActiveUniform(t,o),l=e.getUniformLocation(t,a.name);MS(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function C0(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var SS=37297,bS=0;function ES(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var I0=new We;function TS(i){Ze._getMatrix(I0,Ze.workingColorSpace,i);let e=`mat3( ${I0.elements.map(t=>t.toFixed(4))} )`;switch(Ze.getTransfer(i)){case Ea:return[e,"LinearTransferOETF"];case dt:return[e,"sRGBTransferOETF"];default:return Fe("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function P0(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+ES(i.getShaderSource(e),a)}else return r}function wS(i,e){let t=TS(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var AS={[Ka]:"Linear",[Za]:"Reinhard",[Ja]:"Cineon",[br]:"ACESFilmic",[Qa]:"AgX",[el]:"Neutral",[ja]:"Custom"};function RS(i,e){let t=AS[e];return t===void 0?(Fe("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var kh=new D;function CS(){Ze.getLuminanceCoefficients(kh);let i=kh.x.toFixed(4),e=kh.y.toFixed(4),t=kh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function IS(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(pl).join(`
`)}function PS(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function LS(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function pl(i){return i!==""}function L0(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function D0(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var DS=/^[ \t]*#include +<([\w\d./]+)>/gm;function qd(i){return i.replace(DS,NS)}function NS(i,e){let t=Qe[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return qd(t)}var FS=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function N0(i){return i.replace(FS,US)}function US(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function F0(i){let e=`precision ${i.precision} float;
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
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var OS={[Mr]:"SHADOWMAP_TYPE_PCF",[Co]:"SHADOWMAP_TYPE_VSM"};function BS(i){return OS[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var zS={[ks]:"ENVMAP_MODE_REFRACTION"};function kS(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":zS[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var HS={[_d]:"ENVMAP_BLENDING_MULTIPLY",[Jm]:"ENVMAP_BLENDING_MIX",[jm]:"ENVMAP_BLENDING_ADD"};function GS(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":HS[i.combine]||"ENVMAP_BLENDING_NONE"}function VS(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=BS(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=kS(t),u=GS(t),d=IS(t),f=PS(r),m=s.createProgram(),y,g,x=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(y=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(pl).join(`
`),y.length>0&&(y+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(pl).join(`
`),g.length>0&&(g+=`
`)):(y=[F0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(pl).join(`
`),g=[F0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ci?"#define TONE_MAPPING":"",t.toneMapping!==ci?Qe.tonemapping_pars_fragment:"",t.toneMapping!==ci?RS("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Qe.colorspace_pars_fragment,wS("linearToOutputTexel",t.outputColorSpace),CS(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(pl).join(`
`)),o=qd(o),o=L0(o,t),o=D0(o,t),a=qd(a),a=L0(a,t),a=D0(a,t),o=N0(o),a=N0(a),t.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,y=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,g=["#define varying in",t.glslVersion===Pd?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Pd?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let E=x+y+o,b=x+g+a,M=C0(s,s.VERTEX_SHADER,E),_=C0(s,s.FRAGMENT_SHADER,b);s.attachShader(m,M),s.attachShader(m,_),t.index0AttributeName!==void 0?s.bindAttribLocation(m,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function v(R){if(i.debug.checkShaderErrors){let I=s.getProgramInfoLog(m)||"",L=s.getShaderInfoLog(M)||"",P=s.getShaderInfoLog(_)||"",F=I.trim(),B=L.trim(),k=P.trim(),H=!0,K=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(H=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,m,M,_);else{let G=P0(s,M,"vertex"),$=P0(s,_,"fragment");ze("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+F+`
`+G+`
`+$)}else F!==""?Fe("WebGLProgram: Program Info Log:",F):(B===""||k==="")&&(K=!1);K&&(R.diagnostics={runnable:H,programLog:F,vertexShader:{log:B,prefix:y},fragmentShader:{log:k,prefix:g}})}s.deleteShader(M),s.deleteShader(_),p=new No(s,m),S=LS(s,m)}let p;this.getUniforms=function(){return p===void 0&&v(this),p};let S;this.getAttributes=function(){return S===void 0&&v(this),S};let w=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return w===!1&&(w=s.getProgramParameter(m,SS)),w},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=bS++,this.cacheKey=e,this.usedTimes=1,this.program=m,this.vertexShader=M,this.fragmentShader=_,this}var WS=0,Yd=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new $d(e),t.set(e,n)),n}},$d=class{constructor(e){this.id=WS++,this.code=e,this.usedTimes=0}};function XS(i){return i===Hs||i===ll||i===cl}function qS(i,e,t,n,s,r){let o=new po,a=new Yd,l=new Set,c=[],h=new Map,u=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(p){return l.add(p),p===0?"uv":`uv${p}`}function m(p,S,w,R,I,L){let P=R.fog,F=I.geometry,B=p.isMeshStandardMaterial||p.isMeshLambertMaterial||p.isMeshPhongMaterial?R.environment:null,k=p.isMeshStandardMaterial||p.isMeshLambertMaterial&&!p.envMap||p.isMeshPhongMaterial&&!p.envMap,H=e.get(p.envMap||B,k),K=d[p.type],G=n.precision;p.precision!==null&&(G=n.getMaxPrecision(p.precision),G!==p.precision&&Fe("WebGLProgram.getParameters:",p.precision,"not supported, using",G,"instead."));let $=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,re=$!==void 0?$.length:0,ge=0;F.morphAttributes.position!==void 0&&(ge=1),F.morphAttributes.normal!==void 0&&(ge=2),F.morphAttributes.color!==void 0&&(ge=3);let ae,q,oe,fe;if(K){let be=Vi[K];ae=be.vertexShader,q=be.fragmentShader}else{ae=p.vertexShader,q=p.fragmentShader;let be=a.getVertexShaderStage(p),Je=a.getFragmentShaderStage(p);a.update(p,be,Je),oe=be.id,fe=Je.id}let Re=i.getRenderTarget(),he=i.state.buffers.depth.getReversed(),ke=I.isInstancedMesh===!0,Lt=I.isBatchedMesh===!0,Ue=!!p.map,ot=!!p.matcap,xt=!!H,nt=xt&&H.isPMREMTexture===!0,Nt=!!p.aoMap,Vt=!!p.lightMap,ti=!!p.bumpMap&&p.wireframe===!1,Ft=!!p.normalMap,pi=!!p.displacementMap,mn=!!p.emissiveMap,Yn=!!p.metalnessMap,ni=!!p.roughnessMap,ii=p.anisotropy>0,z=p.clearcoat>0,si=p.diffuseRoughness>0,Ut=p.dispersion>0,Ot=p.retroreflectivity>0,xe=p.iridescence>0,en=p.sheen>0,He=p.transmission>0,Xe=ii&&!!p.anisotropyMap,C=z&&!!p.clearcoatMap,T=z&&!!p.clearcoatNormalMap,V=z&&!!p.clearcoatRoughnessMap,ne=si&&!!p.diffuseRoughnessMap,ee=xe&&!!p.iridescenceMap,de=xe&&!!p.iridescenceThicknessMap,_e=en&&!!p.sheenColorMap,J=en&&!!p.sheenRoughnessMap,j=!!p.specularMap,pe=!!p.specularColorMap,Ie=!!p.specularIntensityMap,N=He&&!!p.transmissionMap,Z=He&&!!p.thicknessMap,ie=!!p.gradientMap,le=!!p.alphaMap,Me=p.alphaTest>0,Se=!!p.alphaHash,Ge=!!p.extensions,se=ci;p.toneMapped&&(Re===null||Re.isXRRenderTarget===!0)&&(se=i.toneMapping);let Ke=nt?H.isCompressedCubeTexture?H.image[0].mipmaps:H.mipmaps:null,Ne={shaderID:K,shaderType:p.type,shaderName:p.name,vertexShader:ae,fragmentShader:q,defines:p.defines,customVertexShaderID:oe,customFragmentShaderID:fe,isRawShaderMaterial:p.isRawShaderMaterial===!0,glslVersion:p.glslVersion,precision:G,batching:Lt,batchingColor:Lt&&I._colorsTexture!==null,instancing:ke,instancingColor:ke&&I.instanceColor!==null,instancingMorph:ke&&I.morphTexture!==null,outputColorSpace:Re===null?i.outputColorSpace:Re.isXRRenderTarget===!0?Re.texture.colorSpace:Ze.workingColorSpace,alphaToCoverage:!!p.alphaToCoverage,map:Ue,matcap:ot,envMap:xt,envMapMode:xt&&H.mapping,envMapPMREM:nt,envMapMaxLod:nt?Ke.length-1:null,envMapSize:nt?Ke[0].width:null,aoMap:Nt,lightMap:Vt,bumpMap:ti,normalMap:Ft,displacementMap:pi,emissiveMap:mn,normalMapObjectSpace:Ft&&p.normalMapType===s0,normalMapTangentSpace:Ft&&p.normalMapType===Uh,packedNormalMap:Ft&&p.normalMapType===Uh&&XS(p.normalMap.format),metalnessMap:Yn,roughnessMap:ni,anisotropy:ii,anisotropyMap:Xe,clearcoat:z,clearcoatMap:C,clearcoatNormalMap:T,clearcoatRoughnessMap:V,diffuseRoughness:si,diffuseRoughnessMap:ne,dispersion:Ut,retroreflection:Ot,iridescence:xe,iridescenceMap:ee,iridescenceThicknessMap:de,sheen:en,sheenColorMap:_e,sheenRoughnessMap:J,specularMap:j,specularColorMap:pe,specularIntensityMap:Ie,transmission:He,transmissionMap:N,thicknessMap:Z,gradientMap:ie,opaque:p.transparent===!1&&p.blending===Io&&p.alphaToCoverage===!1,alphaMap:le,alphaTest:Me,alphaHash:Se,combine:p.combine,mapUv:Ue&&f(p.map.channel),aoMapUv:Nt&&f(p.aoMap.channel),lightMapUv:Vt&&f(p.lightMap.channel),bumpMapUv:ti&&f(p.bumpMap.channel),normalMapUv:Ft&&f(p.normalMap.channel),displacementMapUv:pi&&f(p.displacementMap.channel),emissiveMapUv:mn&&f(p.emissiveMap.channel),metalnessMapUv:Yn&&f(p.metalnessMap.channel),roughnessMapUv:ni&&f(p.roughnessMap.channel),anisotropyMapUv:Xe&&f(p.anisotropyMap.channel),clearcoatMapUv:C&&f(p.clearcoatMap.channel),clearcoatNormalMapUv:T&&f(p.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:V&&f(p.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ne&&f(p.diffuseRoughnessMap.channel),iridescenceMapUv:ee&&f(p.iridescenceMap.channel),iridescenceThicknessMapUv:de&&f(p.iridescenceThicknessMap.channel),sheenColorMapUv:_e&&f(p.sheenColorMap.channel),sheenRoughnessMapUv:J&&f(p.sheenRoughnessMap.channel),specularMapUv:j&&f(p.specularMap.channel),specularColorMapUv:pe&&f(p.specularColorMap.channel),specularIntensityMapUv:Ie&&f(p.specularIntensityMap.channel),transmissionMapUv:N&&f(p.transmissionMap.channel),thicknessMapUv:Z&&f(p.thicknessMap.channel),alphaMapUv:le&&f(p.alphaMap.channel),vertexTangents:!!F.attributes.tangent&&(Ft||ii),vertexNormals:!!F.attributes.normal,vertexColors:p.vertexColors,vertexAlphas:p.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!F.attributes.uv&&(Ue||le),fog:!!P,useFog:p.fog===!0,fogExp2:!!P&&P.isFogExp2,flatShading:p.wireframe===!1&&(p.flatShading===!0||F.attributes.normal===void 0&&Ft===!1&&(p.isMeshLambertMaterial||p.isMeshPhongMaterial||p.isMeshStandardMaterial||p.isMeshPhysicalMaterial)),sizeAttenuation:p.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:he,skinning:I.isSkinnedMesh===!0,hasPositionAttribute:F.attributes.position!==void 0,morphTargets:F.morphAttributes.position!==void 0,morphNormals:F.morphAttributes.normal!==void 0,morphColors:F.morphAttributes.color!==void 0,morphTargetsCount:re,morphTextureStride:ge,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbeGrids:L.filter(be=>be.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:p.dithering,shadowMapEnabled:i.shadowMap.enabled&&w.length>0,shadowMapType:i.shadowMap.type,toneMapping:se,decodeVideoTexture:Ue&&p.map.isVideoTexture===!0&&Ze.getTransfer(p.map.colorSpace)===dt,decodeVideoTextureEmissive:mn&&p.emissiveMap.isVideoTexture===!0&&Ze.getTransfer(p.emissiveMap.colorSpace)===dt,premultipliedAlpha:p.premultipliedAlpha,doubleSided:p.side===It,flipSided:p.side===gn,useDepthPacking:p.depthPacking>=0,depthPacking:p.depthPacking||0,index0AttributeName:p.index0AttributeName,extensionClipCullDistance:Ge&&p.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ge&&p.extensions.multiDraw===!0||Lt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:p.customProgramCacheKey()};return Ne.vertexUv1s=l.has(1),Ne.vertexUv2s=l.has(2),Ne.vertexUv3s=l.has(3),l.clear(),Ne}function y(p){let S=[];if(p.shaderID?S.push(p.shaderID):(S.push(p.customVertexShaderID),S.push(p.customFragmentShaderID)),p.defines!==void 0)for(let w in p.defines)S.push(w),S.push(p.defines[w]);return p.isRawShaderMaterial===!1&&(g(S,p),x(S,p)),S.push(p.customProgramCacheKey),S.join()}function g(p,S){p.push(S.precision),p.push(S.outputColorSpace),p.push(S.envMapMode),p.push(S.envMapPMREM),p.push(S.envMapMaxLod),p.push(S.envMapSize),p.push(S.mapUv),p.push(S.alphaMapUv),p.push(S.lightMapUv),p.push(S.aoMapUv),p.push(S.bumpMapUv),p.push(S.normalMapUv),p.push(S.displacementMapUv),p.push(S.emissiveMapUv),p.push(S.metalnessMapUv),p.push(S.roughnessMapUv),p.push(S.anisotropyMapUv),p.push(S.clearcoatMapUv),p.push(S.clearcoatNormalMapUv),p.push(S.clearcoatRoughnessMapUv),p.push(S.diffuseRoughnessMapUv),p.push(S.iridescenceMapUv),p.push(S.iridescenceThicknessMapUv),p.push(S.sheenColorMapUv),p.push(S.sheenRoughnessMapUv),p.push(S.specularMapUv),p.push(S.specularColorMapUv),p.push(S.specularIntensityMapUv),p.push(S.transmissionMapUv),p.push(S.thicknessMapUv),p.push(S.combine),p.push(S.fogExp2),p.push(S.sizeAttenuation),p.push(S.morphTargetsCount),p.push(S.numSunLights),p.push(S.numDirLights),p.push(S.numPointLights),p.push(S.numSpotLights),p.push(S.numSpotLightMaps),p.push(S.numHemiLights),p.push(S.numRectAreaLights),p.push(S.numSunLightShadows),p.push(S.numDirLightShadows),p.push(S.numPointLightShadows),p.push(S.numSpotLightShadows),p.push(S.numSpotLightShadowsWithMaps),p.push(S.numLightProbeGrids),p.push(S.shadowMapType),p.push(S.toneMapping),p.push(S.numClippingPlanes),p.push(S.numClipIntersection),p.push(S.depthPacking)}function x(p,S){o.disableAll(),S.instancing&&o.enable(0),S.instancingColor&&o.enable(1),S.instancingMorph&&o.enable(2),S.matcap&&o.enable(3),S.envMap&&o.enable(4),S.normalMapObjectSpace&&o.enable(5),S.normalMapTangentSpace&&o.enable(6),S.clearcoat&&o.enable(7),S.iridescence&&o.enable(8),S.alphaTest&&o.enable(9),S.vertexColors&&o.enable(10),S.vertexAlphas&&o.enable(11),S.vertexUv1s&&o.enable(12),S.vertexUv2s&&o.enable(13),S.vertexUv3s&&o.enable(14),S.vertexTangents&&o.enable(15),S.anisotropy&&o.enable(16),S.alphaHash&&o.enable(17),S.batching&&o.enable(18),S.dispersion&&o.enable(19),S.retroreflection&&o.enable(24),S.diffuseRoughness&&o.enable(25),S.batchingColor&&o.enable(20),S.gradientMap&&o.enable(21),S.packedNormalMap&&o.enable(22),S.vertexNormals&&o.enable(23),p.push(o.mask),o.disableAll(),S.fog&&o.enable(0),S.useFog&&o.enable(1),S.flatShading&&o.enable(2),S.logarithmicDepthBuffer&&o.enable(3),S.reversedDepthBuffer&&o.enable(4),S.skinning&&o.enable(5),S.morphTargets&&o.enable(6),S.morphNormals&&o.enable(7),S.morphColors&&o.enable(8),S.premultipliedAlpha&&o.enable(9),S.shadowMapEnabled&&o.enable(10),S.doubleSided&&o.enable(11),S.flipSided&&o.enable(12),S.useDepthPacking&&o.enable(13),S.dithering&&o.enable(14),S.transmission&&o.enable(15),S.sheen&&o.enable(16),S.opaque&&o.enable(17),S.pointsUvs&&o.enable(18),S.decodeVideoTexture&&o.enable(19),S.decodeVideoTextureEmissive&&o.enable(20),S.alphaToCoverage&&o.enable(21),S.numLightProbeGrids>0&&o.enable(22),S.hasPositionAttribute&&o.enable(23),p.push(o.mask)}function E(p){let S=d[p.type],w;if(S){let R=Vi[S];w=ys.clone(R.uniforms)}else w=p.uniforms;return w}function b(p,S){let w=h.get(S);return w!==void 0?++w.usedTimes:(w=new VS(i,S,p,s),c.push(w),h.set(S,w)),w}function M(p){if(--p.usedTimes===0){let S=c.indexOf(p);c[S]=c[c.length-1],c.pop(),h.delete(p.cacheKey),p.destroy()}}function _(p){a.remove(p)}function v(){a.dispose()}return{getParameters:m,getProgramCacheKey:y,getUniforms:E,acquireProgram:b,releaseProgram:M,releaseShaderCache:_,programs:c,dispose:v}}function YS(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function $S(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function U0(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function O0(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function a(d,f,m,y,g,x){let E=i[e];return E===void 0?(E={id:d.id,object:d,geometry:f,material:m,materialVariant:o(d),groupOrder:y,renderOrder:d.renderOrder,z:g,group:x},i[e]=E):(E.id=d.id,E.object=d,E.geometry=f,E.material=m,E.materialVariant=o(d),E.groupOrder=y,E.renderOrder=d.renderOrder,E.z=g,E.group=x),e++,E}function l(d,f,m,y,g,x,E){E.reversedDepth===!0&&(g=-g);let b=a(d,f,m,y,g,x);m.transmission>0?n.push(b):m.transparent===!0?s.push(b):t.push(b)}function c(d,f,m,y,g,x){let E=a(d,f,m,y,g,x);m.transmission>0?n.unshift(E):m.transparent===!0?s.unshift(E):t.unshift(E)}function h(d,f){t.length>1&&t.sort(d||$S),n.length>1&&n.sort(f||U0),s.length>1&&s.sort(f||U0)}function u(){for(let d=e,f=i.length;d<f;d++){let m=i[d];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:u,sort:h}}function KS(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new O0,i.set(n,[o])):s>=r.length?(o=new O0,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function ZS(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new D,color:new me};break;case"SpotLight":t={position:new D,direction:new D,color:new me,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new D,color:new me,distance:0,decay:0};break;case"HemisphereLight":t={direction:new D,skyColor:new me,groundColor:new me};break;case"RectAreaLight":t={color:new me,position:new D,halfWidth:new D,halfHeight:new D};break}return i[e.id]=t,t}}}function JS(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ue};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ue};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ue,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var jS=0;function QS(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function eb(i){let e=new ZS,t=JS(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new D,r=new Ce,o=new Ce;function a(c){let h=0,u=0,d=0,f=0,m=0,y=0,g=0,x=0,E=0,b=0,M=0,_=0,v=0,p=0,S=0,w=0;c.sort(QS);for(let I=0,L=c.length;I<L;I++){let P=c[I],F=P.color,B=P.intensity,k=P.distance,H=null;if(P.shadow&&P.shadow.map&&(P.shadow.map.texture.format===Hs?H=P.shadow.map.texture:H=P.shadow.map.depthTexture||P.shadow.map.texture),P.isAmbientLight)h+=F.r*B,u+=F.g*B,d+=F.b*B;else if(P.isSunLight){let K=e.get(P);if(K.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let G=P.shadow,$=t.get(P);$.shadowIntensity=G.intensity,$.shadowBias=G.bias,$.shadowNormalBias=G.normalBias,$.shadowRadius=G.radius,$.shadowMapSize.copy(G.mapSize).multiply(G.getFrameExtents()),n.sunShadow[m]=$,n.sunShadowMap[m]=H;let re=G.getViewportCount();for(let ge=0;ge<re;ge++)n.sunShadowMatrix[y+ge]=G.getMatrix(ge),n.sunShadowCascade[y+ge]=G._cascadeData[ge];y+=re,m++}n.sun[f]=K,f++}else if(P.isDirectionalLight){let K=e.get(P);if(K.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let G=P.shadow,$=t.get(P);$.shadowIntensity=G.intensity,$.shadowBias=G.bias,$.shadowNormalBias=G.normalBias,$.shadowRadius=G.radius,$.shadowMapSize=G.mapSize,n.directionalShadow[g]=$,n.directionalShadowMap[g]=H,n.directionalShadowMatrix[g]=P.shadow.matrix,_++}n.directional[g]=K,g++}else if(P.isSpotLight){let K=e.get(P);K.position.setFromMatrixPosition(P.matrixWorld),K.color.copy(F).multiplyScalar(B),K.distance=k,K.coneCos=Math.cos(P.angle),K.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),K.decay=P.decay,n.spot[E]=K;let G=P.shadow;if(P.map&&(n.spotLightMap[S]=P.map,S++,G.updateMatrices(P),P.castShadow&&w++),n.spotLightMatrix[E]=G.matrix,P.castShadow){let $=t.get(P);$.shadowIntensity=G.intensity,$.shadowBias=G.bias,$.shadowNormalBias=G.normalBias,$.shadowRadius=G.radius,$.shadowMapSize=G.mapSize,n.spotShadow[E]=$,n.spotShadowMap[E]=H,p++}E++}else if(P.isRectAreaLight){let K=e.get(P);K.color.copy(F).multiplyScalar(B),K.halfWidth.set(P.width*.5,0,0),K.halfHeight.set(0,P.height*.5,0),n.rectArea[b]=K,b++}else if(P.isPointLight){let K=e.get(P);if(K.color.copy(P.color).multiplyScalar(P.intensity),K.distance=P.distance,K.decay=P.decay,P.castShadow){let G=P.shadow,$=t.get(P);$.shadowIntensity=G.intensity,$.shadowBias=G.bias,$.shadowNormalBias=G.normalBias,$.shadowRadius=G.radius,$.shadowMapSize=G.mapSize,$.shadowCameraNear=G.camera.near,$.shadowCameraFar=G.camera.far,n.pointShadow[x]=$,n.pointShadowMap[x]=H,n.pointShadowMatrix[x]=P.shadow.matrix,v++}n.point[x]=K,x++}else if(P.isHemisphereLight){let K=e.get(P);K.skyColor.copy(P.color).multiplyScalar(B),K.groundColor.copy(P.groundColor).multiplyScalar(B),n.hemi[M]=K,M++}}b>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ee.LTC_FLOAT_1,n.rectAreaLTC2=Ee.LTC_FLOAT_2):(n.rectAreaLTC1=Ee.LTC_HALF_1,n.rectAreaLTC2=Ee.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let R=n.hash;(R.sunLength!==f||R.directionalLength!==g||R.pointLength!==x||R.spotLength!==E||R.rectAreaLength!==b||R.hemiLength!==M||R.numSunShadows!==m||R.numDirectionalShadows!==_||R.numPointShadows!==v||R.numSpotShadows!==p||R.numSpotMaps!==S)&&(n.sun.length=f,n.directional.length=g,n.spot.length=E,n.rectArea.length=b,n.point.length=x,n.hemi.length=M,n.sunShadow.length=m,n.sunShadowMap.length=m,n.sunShadowMatrix.length=y,n.sunShadowCascade.length=y,n.directionalShadow.length=_,n.directionalShadowMap.length=_,n.directionalShadowMatrix.length=_,n.pointShadow.length=v,n.pointShadowMap.length=v,n.pointShadowMatrix.length=v,n.spotShadow.length=p,n.spotShadowMap.length=p,n.spotLightMatrix.length=p+S-w,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=w,R.sunLength=f,R.directionalLength=g,R.pointLength=x,R.spotLength=E,R.rectAreaLength=b,R.hemiLength=M,R.numSunShadows=m,R.numDirectionalShadows=_,R.numPointShadows=v,R.numSpotShadows=p,R.numSpotMaps=S,n.version=jS++)}function l(c,h){let u=0,d=0,f=0,m=0,y=0,g=0,x=h.matrixWorldInverse;for(let E=0,b=c.length;E<b;E++){let M=c[E];if(M.isSunLight){let _=n.sun[u];_.direction.setFromMatrixPosition(M.matrixWorld),_.direction.transformDirection(x),u++}else if(M.isDirectionalLight){let _=n.directional[d];_.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(x),d++}else if(M.isSpotLight){let _=n.spot[m];_.position.setFromMatrixPosition(M.matrixWorld),_.position.applyMatrix4(x),_.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(x),m++}else if(M.isRectAreaLight){let _=n.rectArea[y];_.position.setFromMatrixPosition(M.matrixWorld),_.position.applyMatrix4(x),o.identity(),r.copy(M.matrixWorld),r.premultiply(x),o.extractRotation(r),_.halfWidth.set(M.width*.5,0,0),_.halfHeight.set(0,M.height*.5,0),_.halfWidth.applyMatrix4(o),_.halfHeight.applyMatrix4(o),y++}else if(M.isPointLight){let _=n.point[f];_.position.setFromMatrixPosition(M.matrixWorld),_.position.applyMatrix4(x),f++}else if(M.isHemisphereLight){let _=n.hemi[g];_.direction.setFromMatrixPosition(M.matrixWorld),_.direction.transformDirection(x),g++}}}return{setup:a,setupView:l,state:n}}function B0(i){let e=new eb(i),t=[],n=[],s=[];function r(u){h.camera=u,t.length=0,n.length=0,s.length=0}function o(u){u.isLightProbeGrid?s.push(u):t.push(u)}function a(u){n.push(u)}function l(){e.setup(t),s.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function c(u){e.setupView(t,u)}let h={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function tb(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new B0(i),e.set(s,[a])):r>=o.length?(a=new B0(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var nb=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,ib=`uniform sampler2D shadow_pass;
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
}`,sb=[new D(1,0,0),new D(-1,0,0),new D(0,1,0),new D(0,-1,0),new D(0,0,1),new D(0,0,-1)],rb=[new D(0,-1,0),new D(0,-1,0),new D(0,0,1),new D(0,0,-1),new D(0,-1,0),new D(0,-1,0)],z0=new Ce,fl=new D,Hd=new D;function ob(i,e,t){let n=new Os,s=new ue,r=new ue,o=new ut,a=new xr,l=new kc,c={},h=t.maxTextureSize,u={[Bi]:gn,[gn]:Bi,[It]:It},d=new Qt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ue},radius:{value:4}},vertexShader:nb,fragmentShader:ib}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let m=new Et;m.setAttribute("position",new hn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new te(m,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Mr;let x=this.type;this.render=function(v,p,S){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||v.length===0)return;this.type===Lm&&(Fe("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Mr);let w=i.getRenderTarget(),R=i.getActiveCubeFace(),I=i.getActiveMipmapLevel(),L=i.state;L.setBlending(gs),L.buffers.depth.getReversed()===!0?L.buffers.color.setClear(0,0,0,0):L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);let P=x!==this.type;P&&p.traverse(function(F){F.material&&(Array.isArray(F.material)?F.material.forEach(B=>B.needsUpdate=!0):F.material.needsUpdate=!0)});for(let F=0,B=v.length;F<B;F++){let k=v[F],H=k.shadow;if(H===void 0){Fe("WebGLShadowMap:",k,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;s.copy(H.mapSize);let K=H.getFrameExtents();s.multiply(K),r.copy(H.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/K.x),s.x=r.x*K.x,H.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/K.y),s.y=r.y*K.y,H.mapSize.y=r.y));let G=i.state.buffers.depth.getReversed();if(H.camera._reversedDepth=G,H.map===null||P===!0){if(H.map!==null&&(H.map.depthTexture!==null&&(H.map.depthTexture.dispose(),H.map.depthTexture=null),H.map.dispose()),this.type===Co){if(k.isPointLight){Fe("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}H.map=new Xt(s.x,s.y,{format:Hs,type:rn,minFilter:Kt,magFilter:Kt,generateMipmaps:!1}),H.map.texture.name=k.name+".shadowMap",H.map.depthTexture=new ls(s.x,s.y,bn),H.map.depthTexture.name=k.name+".shadowMapDepth",H.map.depthTexture.format=Fi,H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=Rt,H.map.depthTexture.magFilter=Rt}else k.isPointLight?(H.map=new ml(s.x),H.map.depthTexture=new Na(s.x,Ei)):(H.map=new Xt(s.x,s.y),H.map.depthTexture=new ls(s.x,s.y,Ei)),H.map.depthTexture.name=k.name+".shadowMap",H.map.depthTexture.format=Fi,this.type===Mr?(H.map.depthTexture.compareFunction=G?Rd:Ad,H.map.depthTexture.minFilter=Kt,H.map.depthTexture.magFilter=Kt):(H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=Rt,H.map.depthTexture.magFilter=Rt);H.camera.updateProjectionMatrix()}H.map.isWebGLCubeRenderTarget!==!0&&(H.map.width!==s.x||H.map.height!==s.y)&&H.map.setSize(s.x,s.y);let $=H.map.isWebGLCubeRenderTarget?6:H.getViewportCount();k.isPointLight!==!0&&H.updateMatrices(k,S);let re=(H.camera.layers.mask&4294967294)!==0?H.camera.layers:S.layers;for(let ge=0;ge<$;ge++){let ae=H.getCamera(ge);if(k.isPointLight){let q=H.camera,oe=H.matrix,fe=k.distance||q.far;fe!==q.far&&(q.far=fe,q.updateProjectionMatrix()),fl.setFromMatrixPosition(k.matrixWorld),q.position.copy(fl),Hd.copy(q.position),Hd.add(sb[ge]),q.up.copy(rb[ge]),q.lookAt(Hd),q.updateMatrixWorld(),oe.makeTranslation(-fl.x,-fl.y,-fl.z),z0.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse),H._frustum.setFromProjectionMatrix(z0,q.coordinateSystem,q.reversedDepth)}if(H.map.isWebGLCubeRenderTarget)i.setRenderTarget(H.map,ge),i.clear();else{ge===0&&(i.setRenderTarget(H.map),i.clear());let q=H.getViewport(ge);o.set(r.x*q.x,r.y*q.y,r.x*q.z,r.y*q.w),L.viewport(o)}n=H.getFrustum(ge),M(p,S,ae,k,re,this.type)}H.isPointLightShadow!==!0&&this.type===Co&&E(H,S),H.needsUpdate=!1}x=this.type,g.needsUpdate=!1,i.setRenderTarget(w,R,I)};function E(v,p){let S=e.update(y);d.defines.VSM_SAMPLES!==v.blurSamples&&(d.defines.VSM_SAMPLES=v.blurSamples,f.defines.VSM_SAMPLES=v.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),v.mapPass===null?v.mapPass=new Xt(s.x,s.y,{format:Hs,type:rn}):(v.mapPass.width!==v.map.width||v.mapPass.height!==v.map.height)&&v.mapPass.setSize(v.map.width,v.map.height),d.uniforms.shadow_pass.value=v.map.depthTexture,d.uniforms.resolution.value.set(v.map.width,v.map.height),d.uniforms.radius.value=v.radius,i.setRenderTarget(v.mapPass),i.clear(),i.renderBufferDirect(p,null,S,d,y,null),f.uniforms.shadow_pass.value=v.mapPass.texture,f.uniforms.resolution.value.set(v.map.width,v.map.height),f.uniforms.radius.value=v.radius,i.setRenderTarget(v.map),i.clear(),i.renderBufferDirect(p,null,S,f,y,null)}function b(v,p,S,w){let R=null,I=S.isPointLight===!0?v.customDistanceMaterial:v.customDepthMaterial;if(I!==void 0)R=I;else if(R=S.isPointLight===!0?l:a,i.localClippingEnabled&&p.clipShadows===!0&&Array.isArray(p.clippingPlanes)&&p.clippingPlanes.length!==0||p.displacementMap&&p.displacementScale!==0||p.alphaMap&&p.alphaTest>0||p.map&&p.alphaTest>0||p.alphaToCoverage===!0){let L=R.uuid,P=p.uuid,F=c[L];F===void 0&&(F={},c[L]=F);let B=F[P];B===void 0&&(B=R.clone(),F[P]=B,p.addEventListener("dispose",_)),R=B}if(R.visible=p.visible,R.wireframe=p.wireframe,w===Co?R.side=p.shadowSide!==null?p.shadowSide:p.side:R.side=p.shadowSide!==null?p.shadowSide:u[p.side],R.alphaMap=p.alphaMap,R.alphaTest=p.alphaToCoverage===!0?.5:p.alphaTest,R.map=p.map,R.clipShadows=p.clipShadows,R.clippingPlanes=p.clippingPlanes,R.clipIntersection=p.clipIntersection,R.displacementMap=p.displacementMap,R.displacementScale=p.displacementScale,R.displacementBias=p.displacementBias,R.wireframeLinewidth=p.wireframeLinewidth,R.linewidth=p.linewidth,S.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let L=i.properties.get(R);L.light=S}return R}function M(v,p,S,w,R,I){if(v.visible===!1)return;if(v.layers.test(R)&&(v.isMesh||v.isLine||v.isPoints)&&(v.castShadow||v.receiveShadow&&I===Co)&&(!v.frustumCulled||v.intersectsFrustum(n))){v.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,v.matrixWorld);let F=e.update(v),B=v.material;if(Array.isArray(B)){let k=F.groups;for(let H=0,K=k.length;H<K;H++){let G=k[H],$=B[G.materialIndex];if($&&$.visible){let re=b(v,$,w,I);v.onBeforeShadow(i,v,p,S,F,re,G),i.renderBufferDirect(S,null,F,re,v,G),v.onAfterShadow(i,v,p,S,F,re,G)}}}else if(B.visible){let k=b(v,B,w,I);v.onBeforeShadow(i,v,p,S,F,k,null),i.renderBufferDirect(S,null,F,k,v,null),v.onAfterShadow(i,v,p,S,F,k,null)}}let P=v.children;for(let F=0,B=P.length;F<B;F++)M(P[F],p,S,w,R,I)}function _(v){v.target.removeEventListener("dispose",_);for(let S in c){let w=c[S],R=v.target.uuid;R in w&&(w[R].dispose(),delete w[R])}}}function ab(i,e){function t(){let N=!1,Z=new ut,ie=null,le=new ut(0,0,0,0);return{setMask:function(Me){ie!==Me&&!N&&(i.colorMask(Me,Me,Me,Me),ie=Me)},setLocked:function(Me){N=Me},setClear:function(Me,Se,Ge,se,Ke){Ke===!0&&(Me*=se,Se*=se,Ge*=se),Z.set(Me,Se,Ge,se),le.equals(Z)===!1&&(i.clearColor(Me,Se,Ge,se),le.copy(Z))},reset:function(){N=!1,ie=null,le.set(-1,0,0,0)}}}function n(){let N=!1,Z=!1,ie=null,le=null,Me=null;return{setReversed:function(Se){if(Z!==Se){let Ge=e.get("EXT_clip_control");Se?Ge.clipControlEXT(Ge.LOWER_LEFT_EXT,Ge.ZERO_TO_ONE_EXT):Ge.clipControlEXT(Ge.LOWER_LEFT_EXT,Ge.NEGATIVE_ONE_TO_ONE_EXT),Z=Se;let se=Me;Me=null,this.setClear(se)}},getReversed:function(){return Z},setTest:function(Se){Se?he(i.DEPTH_TEST):ke(i.DEPTH_TEST)},setMask:function(Se){ie!==Se&&!N&&(i.depthMask(Se),ie=Se)},setFunc:function(Se){if(Z&&(Se=p0[Se]),le!==Se){switch(Se){case vc:i.depthFunc(i.NEVER);break;case Mc:i.depthFunc(i.ALWAYS);break;case Sc:i.depthFunc(i.LESS);break;case ao:i.depthFunc(i.LEQUAL);break;case bc:i.depthFunc(i.EQUAL);break;case Ec:i.depthFunc(i.GEQUAL);break;case Tc:i.depthFunc(i.GREATER);break;case wc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}le=Se}},setLocked:function(Se){N=Se},setClear:function(Se){Me!==Se&&(Me=Se,Z&&(Se=1-Se),i.clearDepth(Se))},reset:function(){N=!1,ie=null,le=null,Me=null,Z=!1}}}function s(){let N=!1,Z=null,ie=null,le=null,Me=null,Se=null,Ge=null,se=null,Ke=null;return{setTest:function(Ne){N||(Ne?he(i.STENCIL_TEST):ke(i.STENCIL_TEST))},setMask:function(Ne){Z!==Ne&&!N&&(i.stencilMask(Ne),Z=Ne)},setFunc:function(Ne,be,Je){(ie!==Ne||le!==be||Me!==Je)&&(i.stencilFunc(Ne,be,Je),ie=Ne,le=be,Me=Je)},setOp:function(Ne,be,Je){(Se!==Ne||Ge!==be||se!==Je)&&(i.stencilOp(Ne,be,Je),Se=Ne,Ge=be,se=Je)},setLocked:function(Ne){N=Ne},setClear:function(Ne){Ke!==Ne&&(i.clearStencil(Ne),Ke=Ne)},reset:function(){N=!1,Z=null,ie=null,le=null,Me=null,Se=null,Ge=null,se=null,Ke=null}}}let r=new t,o=new n,a=new s,l={},c=new WeakMap,h={},u={},d={},f=new WeakMap,m=[],y=null,g=!1,x=null,E=null,b=null,M=null,_=null,v=null,p=null,S=new me(0,0,0),w=0,R=!1,I=null,L=null,P=null,F=null,B=null,k=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),H=!1,K=0,G=i.getParameter(i.VERSION);G.indexOf("WebGL")!==-1?(K=parseFloat(/^WebGL (\d)/.exec(G)[1]),H=K>=1):G.indexOf("OpenGL ES")!==-1&&(K=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),H=K>=2);let $=null,re={},ge=i.getParameter(i.SCISSOR_BOX),ae=i.getParameter(i.VIEWPORT),q=new ut().fromArray(ge),oe=new ut().fromArray(ae);function fe(N,Z,ie,le){let Me=new Uint8Array(4),Se=i.createTexture();i.bindTexture(N,Se),i.texParameteri(N,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(N,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ge=0;Ge<ie;Ge++)N===i.TEXTURE_3D||N===i.TEXTURE_2D_ARRAY?i.texImage3D(Z,0,i.RGBA,1,1,le,0,i.RGBA,i.UNSIGNED_BYTE,Me):i.texImage2D(Z+Ge,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Me);return Se}let Re={};Re[i.TEXTURE_2D]=fe(i.TEXTURE_2D,i.TEXTURE_2D,1),Re[i.TEXTURE_CUBE_MAP]=fe(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Re[i.TEXTURE_2D_ARRAY]=fe(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Re[i.TEXTURE_3D]=fe(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),he(i.DEPTH_TEST),o.setFunc(ao),Ft(!1),pi(fd),he(i.CULL_FACE),Vt(gs);function he(N){h[N]!==!0&&(i.enable(N),h[N]=!0)}function ke(N){h[N]!==!1&&(i.disable(N),h[N]=!1)}function Lt(N,Z){return N===i.FRAMEBUFFER?d[i.DRAW_FRAMEBUFFER]===Z&&d[i.READ_FRAMEBUFFER]===Z?!1:(i.bindFramebuffer(i.FRAMEBUFFER,Z),d[i.DRAW_FRAMEBUFFER]=Z,d[i.READ_FRAMEBUFFER]=Z,!0):d[N]===Z?!1:(i.bindFramebuffer(N,Z),d[N]=Z,!0)}function Ue(N){return N===i.FRAMEBUFFER&&(N=i.DRAW_FRAMEBUFFER),d[N]||null}function ot(N,Z){let ie=m,le=!1;if(N){ie=f.get(Z),ie===void 0&&(ie=[],f.set(Z,ie));let Me=N.textures;if(ie.length!==Me.length||ie[0]!==i.COLOR_ATTACHMENT0){for(let Se=0,Ge=Me.length;Se<Ge;Se++)ie[Se]=i.COLOR_ATTACHMENT0+Se;ie.length=Me.length,le=!0}}else ie[0]!==i.BACK&&(ie[0]=i.BACK,le=!0);le&&i.drawBuffers(ie)}function xt(N){return y!==N?(i.useProgram(N),y=N,!0):!1}let nt={[Sr]:i.FUNC_ADD,[Nm]:i.FUNC_SUBTRACT,[Fm]:i.FUNC_REVERSE_SUBTRACT};nt[Um]=i.MIN,nt[Om]=i.MAX;let Nt={[Bm]:i.ZERO,[zm]:i.ONE,[km]:i.SRC_COLOR,[gd]:i.SRC_ALPHA,[qm]:i.SRC_ALPHA_SATURATE,[Wm]:i.DST_COLOR,[Gm]:i.DST_ALPHA,[Hm]:i.ONE_MINUS_SRC_COLOR,[xd]:i.ONE_MINUS_SRC_ALPHA,[Xm]:i.ONE_MINUS_DST_COLOR,[Vm]:i.ONE_MINUS_DST_ALPHA,[Ym]:i.CONSTANT_COLOR,[$m]:i.ONE_MINUS_CONSTANT_COLOR,[Km]:i.CONSTANT_ALPHA,[Zm]:i.ONE_MINUS_CONSTANT_ALPHA};function Vt(N,Z,ie,le,Me,Se,Ge,se,Ke,Ne){if(N===gs){g===!0&&(ke(i.BLEND),g=!1);return}if(g===!1&&(he(i.BLEND),g=!0),N!==Dm){if(N!==x||Ne!==R){if((E!==Sr||_!==Sr)&&(i.blendEquation(i.FUNC_ADD),E=Sr,_=Sr),Ne)switch(N){case Io:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case $a:i.blendFunc(i.ONE,i.ONE);break;case pd:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case md:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:ze("WebGLState: Invalid blending: ",N);break}else switch(N){case Io:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case $a:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case pd:ze("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case md:ze("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ze("WebGLState: Invalid blending: ",N);break}b=null,M=null,v=null,p=null,S.set(0,0,0),w=0,x=N,R=Ne}return}Me=Me||Z,Se=Se||ie,Ge=Ge||le,(Z!==E||Me!==_)&&(i.blendEquationSeparate(nt[Z],nt[Me]),E=Z,_=Me),(ie!==b||le!==M||Se!==v||Ge!==p)&&(i.blendFuncSeparate(Nt[ie],Nt[le],Nt[Se],Nt[Ge]),b=ie,M=le,v=Se,p=Ge),(se.equals(S)===!1||Ke!==w)&&(i.blendColor(se.r,se.g,se.b,Ke),S.copy(se),w=Ke),x=N,R=!1}function ti(N,Z){N.side===It?ke(i.CULL_FACE):he(i.CULL_FACE);let ie=N.side===gn;Z&&(ie=!ie),Ft(ie),N.blending===Io&&N.transparent===!1?Vt(gs):Vt(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),o.setFunc(N.depthFunc),o.setTest(N.depthTest),o.setMask(N.depthWrite),r.setMask(N.colorWrite);let le=N.stencilWrite;a.setTest(le),le&&(a.setMask(N.stencilWriteMask),a.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),a.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),Yn(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?he(i.SAMPLE_ALPHA_TO_COVERAGE):ke(i.SAMPLE_ALPHA_TO_COVERAGE)}function Ft(N){I!==N&&(N?i.frontFace(i.CW):i.frontFace(i.CCW),I=N)}function pi(N){N!==Im?(he(i.CULL_FACE),N!==L&&(N===fd?i.cullFace(i.BACK):N===Pm?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ke(i.CULL_FACE),L=N}function mn(N){N!==P&&(H&&i.lineWidth(N),P=N)}function Yn(N,Z,ie){N?(he(i.POLYGON_OFFSET_FILL),(F!==Z||B!==ie)&&(F=Z,B=ie,o.getReversed()&&(Z=-Z,ie=-ie),i.polygonOffset(Z,ie))):ke(i.POLYGON_OFFSET_FILL)}function ni(N){N?he(i.SCISSOR_TEST):ke(i.SCISSOR_TEST)}function ii(N){N===void 0&&(N=i.TEXTURE0+k-1),$!==N&&(i.activeTexture(N),$=N)}function z(N,Z,ie){ie===void 0&&($===null?ie=i.TEXTURE0+k-1:ie=$);let le=re[ie];le===void 0&&(le={type:void 0,texture:void 0},re[ie]=le),(le.type!==N||le.texture!==Z)&&($!==ie&&(i.activeTexture(ie),$=ie),i.bindTexture(N,Z||Re[N]),le.type=N,le.texture=Z)}function si(){let N=re[$];N!==void 0&&N.type!==void 0&&(i.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function Ut(){try{i.compressedTexImage2D(...arguments)}catch(N){ze("WebGLState:",N)}}function Ot(){try{i.compressedTexImage3D(...arguments)}catch(N){ze("WebGLState:",N)}}function xe(){try{i.texSubImage2D(...arguments)}catch(N){ze("WebGLState:",N)}}function en(){try{i.texSubImage3D(...arguments)}catch(N){ze("WebGLState:",N)}}function He(){try{i.compressedTexSubImage2D(...arguments)}catch(N){ze("WebGLState:",N)}}function Xe(){try{i.compressedTexSubImage3D(...arguments)}catch(N){ze("WebGLState:",N)}}function C(){try{i.texStorage2D(...arguments)}catch(N){ze("WebGLState:",N)}}function T(){try{i.texStorage3D(...arguments)}catch(N){ze("WebGLState:",N)}}function V(){try{i.texImage2D(...arguments)}catch(N){ze("WebGLState:",N)}}function ne(){try{i.texImage3D(...arguments)}catch(N){ze("WebGLState:",N)}}function ee(N){return u[N]!==void 0?u[N]:i.getParameter(N)}function de(N,Z){u[N]!==Z&&(i.pixelStorei(N,Z),u[N]=Z)}function _e(N){q.equals(N)===!1&&(i.scissor(N.x,N.y,N.z,N.w),q.copy(N))}function J(N){oe.equals(N)===!1&&(i.viewport(N.x,N.y,N.z,N.w),oe.copy(N))}function j(N,Z){let ie=c.get(Z);ie===void 0&&(ie=new WeakMap,c.set(Z,ie));let le=ie.get(N);le===void 0&&(le=i.getUniformBlockIndex(Z,N.name),i.uniformBlockBinding(Z,le,le),ie.set(N,le))}function pe(N,Z,ie){let Me=c.get(Z).get(N);l[Me]!==ie&&(i.bindBufferBase(i.UNIFORM_BUFFER,Me,ie),l[Me]=ie)}function Ie(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},u={},$=null,re={},d={},l={},f=new WeakMap,m=[],y=null,g=!1,x=null,E=null,b=null,M=null,_=null,v=null,p=null,S=new me(0,0,0),w=0,R=!1,I=null,L=null,P=null,F=null,B=null,q.set(0,0,i.canvas.width,i.canvas.height),oe.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:he,disable:ke,bindFramebuffer:Lt,getBoundFramebuffer:Ue,drawBuffers:ot,useProgram:xt,setBlending:Vt,setMaterial:ti,setFlipSided:Ft,setCullFace:pi,setLineWidth:mn,setPolygonOffset:Yn,setScissorTest:ni,activeTexture:ii,bindTexture:z,unbindTexture:si,compressedTexImage2D:Ut,compressedTexImage3D:Ot,texImage2D:V,texImage3D:ne,pixelStorei:de,getParameter:ee,updateUBOMapping:j,uniformBlockBinding:pe,texStorage2D:C,texStorage3D:T,texSubImage2D:xe,texSubImage3D:en,compressedTexSubImage2D:He,compressedTexSubImage3D:Xe,scissor:_e,viewport:J,reset:Ie}}function lb(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ue,h=new WeakMap,u=new Set,d,f=new WeakMap,m=new Set,y=new FinalizationRegistry(C=>m.delete(C)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(C,T){return g?new OffscreenCanvas(C,T):ho("canvas")}function E(C,T,V){let ne=1,ee=Xe(C);if((ee.width>V||ee.height>V)&&(ne=V/Math.max(ee.width,ee.height)),ne<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let de=Math.floor(ne*ee.width),_e=Math.floor(ne*ee.height);d===void 0&&(d=x(de,_e));let J=T?x(de,_e):d;return J.width=de,J.height=_e,J.getContext("2d").drawImage(C,0,0,de,_e),Fe("WebGLRenderer: Texture has been resized from ("+ee.width+"x"+ee.height+") to ("+de+"x"+_e+")."),J}else return"data"in C&&Fe("WebGLRenderer: Image in DataTexture is too big ("+ee.width+"x"+ee.height+")."),C;return C}function b(C){return C.type===bn&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:C.generateMipmaps}function M(C){i.generateMipmap(C)}function _(C){return C.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?i.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function v(C,T,V,ne,ee,de=!1){if(C!==null){if(i[C]!==void 0)return i[C];Fe("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let _e;ne&&(_e=e.get("EXT_texture_norm16"),_e||Fe("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let J=T;if(T===i.RED&&(V===i.FLOAT&&(J=i.R32F),V===i.HALF_FLOAT&&(J=i.R16F),V===i.UNSIGNED_BYTE&&(J=i.R8),V===i.UNSIGNED_SHORT&&_e&&(J=_e.R16_EXT),V===i.SHORT&&_e&&(J=_e.R16_SNORM_EXT)),T===i.RED_INTEGER&&(V===i.UNSIGNED_BYTE&&(J=i.R8UI),V===i.UNSIGNED_SHORT&&(J=i.R16UI),V===i.UNSIGNED_INT&&(J=i.R32UI),V===i.BYTE&&(J=i.R8I),V===i.SHORT&&(J=i.R16I),V===i.INT&&(J=i.R32I)),T===i.RG&&(V===i.FLOAT&&(J=i.RG32F),V===i.HALF_FLOAT&&(J=i.RG16F),V===i.UNSIGNED_BYTE&&(J=i.RG8),V===i.UNSIGNED_SHORT&&_e&&(J=_e.RG16_EXT),V===i.SHORT&&_e&&(J=_e.RG16_SNORM_EXT)),T===i.RG_INTEGER&&(V===i.UNSIGNED_BYTE&&(J=i.RG8UI),V===i.UNSIGNED_SHORT&&(J=i.RG16UI),V===i.UNSIGNED_INT&&(J=i.RG32UI),V===i.BYTE&&(J=i.RG8I),V===i.SHORT&&(J=i.RG16I),V===i.INT&&(J=i.RG32I)),T===i.RGB_INTEGER&&(V===i.UNSIGNED_BYTE&&(J=i.RGB8UI),V===i.UNSIGNED_SHORT&&(J=i.RGB16UI),V===i.UNSIGNED_INT&&(J=i.RGB32UI),V===i.BYTE&&(J=i.RGB8I),V===i.SHORT&&(J=i.RGB16I),V===i.INT&&(J=i.RGB32I)),T===i.RGBA_INTEGER&&(V===i.UNSIGNED_BYTE&&(J=i.RGBA8UI),V===i.UNSIGNED_SHORT&&(J=i.RGBA16UI),V===i.UNSIGNED_INT&&(J=i.RGBA32UI),V===i.BYTE&&(J=i.RGBA8I),V===i.SHORT&&(J=i.RGBA16I),V===i.INT&&(J=i.RGBA32I)),T===i.RGB&&(V===i.UNSIGNED_SHORT&&_e&&(J=_e.RGB16_EXT),V===i.SHORT&&_e&&(J=_e.RGB16_SNORM_EXT),V===i.UNSIGNED_INT_5_9_9_9_REV&&(J=i.RGB9_E5),V===i.UNSIGNED_INT_10F_11F_11F_REV&&(J=i.R11F_G11F_B10F)),T===i.RGBA){let j=de?Ea:Ze.getTransfer(ee);V===i.FLOAT&&(J=i.RGBA32F),V===i.HALF_FLOAT&&(J=i.RGBA16F),V===i.UNSIGNED_BYTE&&(J=j===dt?i.SRGB8_ALPHA8:i.RGBA8),V===i.UNSIGNED_SHORT&&_e&&(J=_e.RGBA16_EXT),V===i.SHORT&&_e&&(J=_e.RGBA16_SNORM_EXT),V===i.UNSIGNED_SHORT_4_4_4_4&&(J=i.RGBA4),V===i.UNSIGNED_SHORT_5_5_5_1&&(J=i.RGB5_A1)}return(J===i.R16F||J===i.R32F||J===i.RG16F||J===i.RG32F||J===i.RGBA16F||J===i.RGBA32F)&&e.get("EXT_color_buffer_float"),J}function p(C,T){let V;return C?T===null||T===Ei||T===Er?V=i.DEPTH24_STENCIL8:T===bn?V=i.DEPTH32F_STENCIL8:T===Lo&&(V=i.DEPTH24_STENCIL8,Fe("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===Ei||T===Er?V=i.DEPTH_COMPONENT24:T===bn?V=i.DEPTH_COMPONENT32F:T===Lo&&(V=i.DEPTH_COMPONENT16),V}function S(C,T){return b(C)===!0||C.isFramebufferTexture&&C.minFilter!==Rt&&C.minFilter!==Kt?Math.log2(Math.max(T.width,T.height))+1:C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?T.mipmaps.length:1}function w(C){let T=new WeakRef(C);n.get(C).__ref=T,m.add(T),y.register(C,T,T)}function R(C){let T=n.get(C).__ref;T!==void 0&&(m.delete(T),y.unregister(T))}function I(C){P(C.target)}function L(C){F(C.target)}function P(C){C.removeEventListener("dispose",I),R(C),k(C),C.isVideoTexture&&h.delete(C),C.isHTMLTexture&&u.delete(C)}function F(C){C.removeEventListener("dispose",L),R(C),K(C)}function B(){for(let C of m){let T=C.deref();T!==void 0&&(T.isRenderTarget===!0?F(T):P(T))}m.clear(),u.clear()}function k(C){let T=n.get(C);if(T.__webglInit===void 0)return;let V=C.source,ne=f.get(V);if(ne){let ee=ne[T.__cacheKey];ee.usedTimes--,ee.usedTimes===0&&H(C),Object.keys(ne).length===0&&f.delete(V)}n.remove(C)}function H(C){let T=n.get(C);i.deleteTexture(T.__webglTexture);let V=C.source,ne=f.get(V);delete ne[T.__cacheKey],o.memory.textures--}function K(C){let T=n.get(C);T.__depthDisposeCallback&&T.__depthDisposeCallback();let V=C.depthTexture;if(V&&V.renderTarget===C&&P(V),C.isWebGLCubeRenderTarget)for(let ee=0;ee<6;ee++){if(Array.isArray(T.__webglFramebuffer[ee]))for(let de=0;de<T.__webglFramebuffer[ee].length;de++)i.deleteFramebuffer(T.__webglFramebuffer[ee][de]);else i.deleteFramebuffer(T.__webglFramebuffer[ee]);T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer[ee])}else{if(Array.isArray(T.__webglFramebuffer))for(let ee=0;ee<T.__webglFramebuffer.length;ee++)i.deleteFramebuffer(T.__webglFramebuffer[ee]);else i.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&i.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let ee=0;ee<T.__webglColorRenderbuffer.length;ee++)T.__webglColorRenderbuffer[ee]&&i.deleteRenderbuffer(T.__webglColorRenderbuffer[ee]);T.__webglDepthRenderbuffer&&i.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let ne=C.textures;for(let ee=0,de=ne.length;ee<de;ee++){let _e=n.get(ne[ee]);_e.__webglTexture&&(i.deleteTexture(_e.__webglTexture),o.memory.textures--),n.remove(ne[ee])}n.remove(C)}let G=0;function $(){G=0}function re(){return G}function ge(C){G=C}function ae(){let C=G;return C>=s.maxTextures&&Fe("WebGLTextures: Trying to use "+(C+1)+" texture units while this GPU supports only "+s.maxTextures),G+=1,C}function q(C){let T=[];return T.push(C.wrapS),T.push(C.wrapT),T.push(C.wrapR||0),T.push(C.magFilter),T.push(C.minFilter),T.push(C.anisotropy),T.push(C.internalFormat),T.push(C.format),T.push(C.type),T.push(C.generateMipmaps),T.push(C.mipmapsAutoUpdate),T.push(C.premultiplyAlpha),T.push(C.flipY),T.push(C.unpackAlignment),T.push(C.colorSpace),T.join()}function oe(C,T){let V=n.get(C);if(C.isVideoTexture&&en(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&V.__version!==C.version){let ne=C.image;if(ne===null)Fe("WebGLRenderer: Texture marked for update but no image data found.");else if(ne.complete===!1)Fe("WebGLRenderer: Texture marked for update but image is incomplete");else{Vt(V,C,T);return}}else C.isExternalTexture&&(V.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,V.__webglTexture,i.TEXTURE0+T)}function fe(C,T){let V=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&V.__version!==C.version){Vt(V,C,T);return}else C.isExternalTexture&&(V.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,V.__webglTexture,i.TEXTURE0+T)}function Re(C,T){let V=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&V.__version!==C.version){Vt(V,C,T);return}t.bindTexture(i.TEXTURE_3D,V.__webglTexture,i.TEXTURE0+T)}function he(C,T){let V=n.get(C);if(C.version>0&&V.__version!==C.version){ti(V,C,T);return}t.bindTexture(i.TEXTURE_CUBE_MAP,V.__webglTexture,i.TEXTURE0+T)}let ke={[Mi]:i.REPEAT,[zn]:i.CLAMP_TO_EDGE,[lo]:i.MIRRORED_REPEAT},Lt={[Rt]:i.NEAREST,[Po]:i.NEAREST_MIPMAP_NEAREST,[il]:i.NEAREST_MIPMAP_LINEAR,[Kt]:i.LINEAR,[Zc]:i.LINEAR_MIPMAP_NEAREST,[zi]:i.LINEAR_MIPMAP_LINEAR},Ue={[o0]:i.NEVER,[Cd]:i.ALWAYS,[a0]:i.LESS,[Ad]:i.LEQUAL,[l0]:i.EQUAL,[Rd]:i.GEQUAL,[c0]:i.GREATER,[h0]:i.NOTEQUAL};function ot(C,T){let V=T.magFilter,ne=T.minFilter;if(T.type===bn&&T.format!==Fi&&T.format!==ki&&e.has("OES_texture_float_linear")===!1&&((V!==Rt||ne!==Rt&&ne!==Po)&&ai("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),V=Rt,ne=ne!==Rt&&ne!==Kt&&T.mipmaps.length>0?Po:Rt),i.texParameteri(C,i.TEXTURE_WRAP_S,ke[T.wrapS]),i.texParameteri(C,i.TEXTURE_WRAP_T,ke[T.wrapT]),(C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY)&&i.texParameteri(C,i.TEXTURE_WRAP_R,ke[T.wrapR]),i.texParameteri(C,i.TEXTURE_MAG_FILTER,Lt[V]),i.texParameteri(C,i.TEXTURE_MIN_FILTER,Lt[ne]),T.compareFunction&&(i.texParameteri(C,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(C,i.TEXTURE_COMPARE_FUNC,Ue[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===Rt||T.minFilter!==il&&T.minFilter!==zi||T.type===bn&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){let ee=e.get("EXT_texture_filter_anisotropic");i.texParameterf(C,ee.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function xt(C,T){let V=!1;C.__webglInit===void 0&&(C.__webglInit=!0,T.addEventListener("dispose",I),w(T));let ne=T.source,ee=f.get(ne);ee===void 0&&(ee={},f.set(ne,ee));let de=q(T);if(de!==C.__cacheKey){ee[de]===void 0&&(ee[de]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,V=!0),ee[de].usedTimes++;let _e=ee[C.__cacheKey];_e!==void 0&&(ee[C.__cacheKey].usedTimes--,_e.usedTimes===0&&H(T)),C.__cacheKey=de,C.__webglTexture=ee[de].texture}return V}function nt(C,T,V){return Math.floor(Math.floor(C/V)/T)}function Nt(C,T,V,ne){let de=C.updateRanges;if(de.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,T.width,T.height,V,ne,T.data);else{de.sort((Ie,N)=>Ie.start-N.start);let _e=0;for(let Ie=1;Ie<de.length;Ie++){let N=de[_e],Z=de[Ie],ie=N.start+N.count,le=nt(Z.start,T.width,4),Me=nt(N.start,T.width,4);Z.start<=ie+1&&le===Me&&nt(Z.start+Z.count-1,T.width,4)===le?N.count=Math.max(N.count,Z.start+Z.count-N.start):(++_e,de[_e]=Z)}de.length=_e+1;let J=t.getParameter(i.UNPACK_ROW_LENGTH),j=t.getParameter(i.UNPACK_SKIP_PIXELS),pe=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,T.width);for(let Ie=0,N=de.length;Ie<N;Ie++){let Z=de[Ie],ie=Math.floor(Z.start/4),le=Math.ceil(Z.count/4),Me=ie%T.width,Se=Math.floor(ie/T.width),Ge=le,se=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,Me),t.pixelStorei(i.UNPACK_SKIP_ROWS,Se),t.texSubImage2D(i.TEXTURE_2D,0,Me,Se,Ge,se,V,ne,T.data)}C.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,J),t.pixelStorei(i.UNPACK_SKIP_PIXELS,j),t.pixelStorei(i.UNPACK_SKIP_ROWS,pe)}}function Vt(C,T,V){let ne=i.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(ne=i.TEXTURE_2D_ARRAY),T.isData3DTexture&&(ne=i.TEXTURE_3D);let ee=xt(C,T),de=T.source;t.bindTexture(ne,C.__webglTexture,i.TEXTURE0+V);let _e=n.get(de);if(de.version!==_e.__version||ee===!0){if(t.activeTexture(i.TEXTURE0+V),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){let se=Ze.getPrimaries(Ze.workingColorSpace),Ke=T.colorSpace===_s?null:Ze.getPrimaries(T.colorSpace),Ne=T.colorSpace===_s||se===Ke?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ne)}t.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment);let j=E(T.image,!1,s.maxTextureSize);j=He(T,j);let pe=r.convert(T.format,T.colorSpace),Ie=r.convert(T.type),N=v(T.internalFormat,pe,Ie,T.normalized,T.colorSpace,T.isVideoTexture);ot(ne,T);let Z,ie=T.mipmaps,le=T.isVideoTexture!==!0,Me=_e.__version===void 0||ee===!0,Se=de.dataReady,Ge=S(T,j);if(T.isDepthTexture)N=p(T.format===ki,T.type),Me&&(le?t.texStorage2D(i.TEXTURE_2D,1,N,j.width,j.height):t.texImage2D(i.TEXTURE_2D,0,N,j.width,j.height,0,pe,Ie,null));else if(T.isDataTexture)if(ie.length>0){le&&Me&&t.texStorage2D(i.TEXTURE_2D,Ge,N,ie[0].width,ie[0].height);for(let se=0,Ke=ie.length;se<Ke;se++)Z=ie[se],le?Se&&t.texSubImage2D(i.TEXTURE_2D,se,0,0,Z.width,Z.height,pe,Ie,Z.data):t.texImage2D(i.TEXTURE_2D,se,N,Z.width,Z.height,0,pe,Ie,Z.data);T.generateMipmaps=!1}else le?(Me&&t.texStorage2D(i.TEXTURE_2D,Ge,N,j.width,j.height),Se&&Nt(T,j,pe,Ie)):t.texImage2D(i.TEXTURE_2D,0,N,j.width,j.height,0,pe,Ie,j.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){le&&Me&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ge,N,ie[0].width,ie[0].height,j.depth);for(let se=0,Ke=ie.length;se<Ke;se++)if(Z=ie[se],T.format!==hi)if(pe!==null)if(le){if(Se)if(T.layerUpdates.size>0){let Ne=zd(Z.width,Z.height,T.format,T.type);for(let be of T.layerUpdates){let Je=Z.data.subarray(be*Ne/Z.data.BYTES_PER_ELEMENT,(be+1)*Ne/Z.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,se,0,0,be,Z.width,Z.height,1,pe,Je)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,se,0,0,0,Z.width,Z.height,j.depth,pe,Z.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,se,N,Z.width,Z.height,j.depth,0,Z.data,0,0);else Fe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else le?Se&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,se,0,0,0,Z.width,Z.height,j.depth,pe,Ie,Z.data):t.texImage3D(i.TEXTURE_2D_ARRAY,se,N,Z.width,Z.height,j.depth,0,pe,Ie,Z.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{le&&Me&&t.texStorage2D(i.TEXTURE_2D,Ge,N,ie[0].width,ie[0].height);for(let se=0,Ke=ie.length;se<Ke;se++)Z=ie[se],T.format!==hi?pe!==null?le?Se&&t.compressedTexSubImage2D(i.TEXTURE_2D,se,0,0,Z.width,Z.height,pe,Z.data):t.compressedTexImage2D(i.TEXTURE_2D,se,N,Z.width,Z.height,0,Z.data):Fe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):le?Se&&t.texSubImage2D(i.TEXTURE_2D,se,0,0,Z.width,Z.height,pe,Ie,Z.data):t.texImage2D(i.TEXTURE_2D,se,N,Z.width,Z.height,0,pe,Ie,Z.data)}else if(T.isDataArrayTexture)if(le){if(Me&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ge,N,j.width,j.height,j.depth),Se)if(T.layerUpdates.size>0){let se=zd(j.width,j.height,T.format,T.type);for(let Ke of T.layerUpdates){let Ne=j.data.subarray(Ke*se/j.data.BYTES_PER_ELEMENT,(Ke+1)*se/j.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Ke,j.width,j.height,1,pe,Ie,Ne)}T.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,j.width,j.height,j.depth,pe,Ie,j.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,N,j.width,j.height,j.depth,0,pe,Ie,j.data);else if(T.isData3DTexture)le?(Me&&t.texStorage3D(i.TEXTURE_3D,Ge,N,j.width,j.height,j.depth),Se&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,j.width,j.height,j.depth,pe,Ie,j.data)):t.texImage3D(i.TEXTURE_3D,0,N,j.width,j.height,j.depth,0,pe,Ie,j.data);else if(T.isFramebufferTexture){if(Me)if(le)t.texStorage2D(i.TEXTURE_2D,Ge,N,j.width,j.height);else{let se=j.width,Ke=j.height;for(let Ne=0;Ne<Ge;Ne++)t.texImage2D(i.TEXTURE_2D,Ne,N,se,Ke,0,pe,Ie,null),se>>=1,Ke>>=1}}else if(T.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let se=i.canvas;if(se.getAttribute("content")!=="drawable"&&se.setAttribute("content","drawable"),j.hasAttribute("drawable")||j.setAttribute("drawable",""),j.parentNode!==se){se.appendChild(j),u.add(T),se.onpaint=Je=>{let Jt=Je.changedElements;for(let mi of u)Jt.includes(mi.image)&&(mi.needsUpdate=!0)},se.requestPaint();return}let Ke;try{Ke=se.getElementImageDefaultSize(j)}catch(Je){if(Je.name!=="InvalidStateError")throw Je;se.requestPaint();return}let Ne=Math.ceil(Ke.width),be=Math.ceil(Ke.height);if(Ne===0||be===0)return;(Me||C.__width!==Ne||C.__height!==be)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Ne,be,0,i.RGBA,i.UNSIGNED_BYTE,null),C.__width=Ne,C.__height=be),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,j,{width:Ne,height:be}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(ie.length>0){if(le&&Me){let se=Xe(ie[0]);t.texStorage2D(i.TEXTURE_2D,Ge,N,se.width,se.height)}for(let se=0,Ke=ie.length;se<Ke;se++)Z=ie[se],le?Se&&t.texSubImage2D(i.TEXTURE_2D,se,0,0,pe,Ie,Z):t.texImage2D(i.TEXTURE_2D,se,N,pe,Ie,Z);T.generateMipmaps=!1}else if(le){if(Me){let se=Xe(j);t.texStorage2D(i.TEXTURE_2D,Ge,N,se.width,se.height)}Se&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,pe,Ie,j)}else t.texImage2D(i.TEXTURE_2D,0,N,pe,Ie,j);b(T)&&T.mipmapsAutoUpdate===!0&&M(ne),_e.__version=de.version,T.onUpdate&&T.onUpdate(T)}C.__version=T.version}function ti(C,T,V){if(T.image.length!==6)return;let ne=xt(C,T),ee=T.source;t.bindTexture(i.TEXTURE_CUBE_MAP,C.__webglTexture,i.TEXTURE0+V);let de=n.get(ee);if(ee.version!==de.__version||ne===!0){t.activeTexture(i.TEXTURE0+V);let _e=Ze.getPrimaries(Ze.workingColorSpace),J=T.colorSpace===_s?null:Ze.getPrimaries(T.colorSpace),j=T.colorSpace===_s||_e===J?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,j);let pe=T.isCompressedTexture||T.image[0].isCompressedTexture,Ie=T.image[0]&&T.image[0].isDataTexture,N=[];for(let be=0;be<6;be++)!pe&&!Ie?N[be]=E(T.image[be],!0,s.maxCubemapSize):N[be]=Ie?T.image[be].image:T.image[be],N[be]=He(T,N[be]);let Z=N[0],ie=r.convert(T.format,T.colorSpace),le=r.convert(T.type),Me=v(T.internalFormat,ie,le,T.normalized,T.colorSpace),Se=T.isVideoTexture!==!0,Ge=de.__version===void 0||ne===!0,se=ee.dataReady,Ke=S(T,Z);ot(i.TEXTURE_CUBE_MAP,T);let Ne;if(T.isDepthTexture){if(Me=p(T.format===ki,T.type),Ge)if(Se)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,Me,Z.width,Z.height);else for(let be=0;be<6;be++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,Me,Z.width,Z.height,0,ie,le,null)}else if(pe){Se&&Ge&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Ke,Me,Z.width,Z.height);for(let be=0;be<6;be++){Ne=N[be].mipmaps;for(let Je=0;Je<Ne.length;Je++){let Jt=Ne[Je];T.format!==hi?ie!==null?Se?se&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,Je,0,0,Jt.width,Jt.height,ie,Jt.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,Je,Me,Jt.width,Jt.height,0,Jt.data):Fe("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Se?se&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,Je,0,0,Jt.width,Jt.height,ie,le,Jt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,Je,Me,Jt.width,Jt.height,0,ie,le,Jt.data)}}}else{if(Ne=T.mipmaps,Se&&Ge){Ne.length>0&&Ke++;let be=Xe(N[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Ke,Me,be.width,be.height)}for(let be=0;be<6;be++)if(Ie){Se?se&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,0,0,N[be].width,N[be].height,ie,le,N[be].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,Me,N[be].width,N[be].height,0,ie,le,N[be].data);for(let Je=0;Je<Ne.length;Je++){let mi=Ne[Je].image[be].image;Se?se&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,Je+1,0,0,mi.width,mi.height,ie,le,mi.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,Je+1,Me,mi.width,mi.height,0,ie,le,mi.data)}}else{Se?se&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,0,0,ie,le,N[be]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,Me,ie,le,N[be]);for(let Je=0;Je<Ne.length;Je++){let Jt=Ne[Je];Se?se&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,Je+1,0,0,ie,le,Jt.image[be]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,Je+1,Me,ie,le,Jt.image[be])}}}b(T)&&T.mipmapsAutoUpdate===!0&&M(i.TEXTURE_CUBE_MAP),de.__version=ee.version,T.onUpdate&&T.onUpdate(T)}C.__version=T.version}function Ft(C,T,V,ne,ee,de){let _e=r.convert(V.format,V.colorSpace),J=r.convert(V.type),j=v(V.internalFormat,_e,J,V.normalized,V.colorSpace),pe=n.get(T),Ie=n.get(V);if(Ie.__renderTarget=T,!pe.__hasExternalTextures){let N=Math.max(1,T.width>>de),Z=Math.max(1,T.height>>de);ee===i.TEXTURE_3D||ee===i.TEXTURE_2D_ARRAY?t.texImage3D(ee,de,j,N,Z,T.depth,0,_e,J,null):t.texImage2D(ee,de,j,N,Z,0,_e,J,null)}t.bindFramebuffer(i.FRAMEBUFFER,C),xe(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ne,ee,Ie.__webglTexture,0,Ot(T)):(ee===i.TEXTURE_2D||ee>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ee<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ne,ee,Ie.__webglTexture,de),t.bindFramebuffer(i.FRAMEBUFFER,null)}function pi(C,T,V){if(i.bindRenderbuffer(i.RENDERBUFFER,C),T.depthBuffer){let ne=T.depthTexture,ee=ne&&ne.isDepthTexture?ne.type:null,de=p(T.stencilBuffer,ee),_e=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;xe(T)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ot(T),de,T.width,T.height):V?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ot(T),de,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,de,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,_e,i.RENDERBUFFER,C)}else{let ne=T.textures;for(let ee=0;ee<ne.length;ee++){let de=ne[ee],_e=r.convert(de.format,de.colorSpace),J=r.convert(de.type),j=v(de.internalFormat,_e,J,de.normalized,de.colorSpace);xe(T)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ot(T),j,T.width,T.height):V?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ot(T),j,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,j,T.width,T.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function mn(C,T,V){let ne=T.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,C),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ee=n.get(T.depthTexture);ee.__renderTarget=T;let de=ne?T.depthTexture.image[0]:T.depthTexture.image;(!ee.__webglTexture||de.width!==T.width||de.height!==T.height)&&(de.width=T.width,de.height=T.height,T.depthTexture.needsUpdate=!0),ne?he(T.depthTexture,0):oe(T.depthTexture,0);let _e=ee.__webglTexture,J=Ot(T),j=ne?i.TEXTURE_CUBE_MAP_POSITIVE_X+V:i.TEXTURE_2D,pe=T.depthTexture.format===ki?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(T.depthTexture.format===Fi)xe(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,pe,j,_e,0,J):i.framebufferTexture2D(i.FRAMEBUFFER,pe,j,_e,0);else if(T.depthTexture.format===ki)xe(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,pe,j,_e,0,J):i.framebufferTexture2D(i.FRAMEBUFFER,pe,j,_e,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Yn(C){let T=n.get(C),V=C.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==C.depthTexture){let ne=C.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),ne){let ee=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,ne.removeEventListener("dispose",ee)};ne.addEventListener("dispose",ee),T.__depthDisposeCallback=ee}T.__boundDepthTexture=ne}if(C.depthTexture&&!T.__autoAllocateDepthBuffer)if(V)for(let ne=0;ne<6;ne++)mn(T.__webglFramebuffer[ne],C,ne);else C.texture.mipmaps.length>0?mn(T.__webglFramebuffer[0],C,0):mn(T.__webglFramebuffer,C,0);else if(V){T.__webglDepthbuffer=[];for(let ne=0;ne<6;ne++)if(t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[ne]),T.__webglDepthbuffer[ne]===void 0)T.__webglDepthbuffer[ne]=i.createRenderbuffer(),pi(T.__webglDepthbuffer[ne],C,!1);else{let ee=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,de=T.__webglDepthbuffer[ne];i.bindRenderbuffer(i.RENDERBUFFER,de),i.framebufferRenderbuffer(i.FRAMEBUFFER,ee,i.RENDERBUFFER,de)}}else if(C.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=i.createRenderbuffer(),pi(T.__webglDepthbuffer,C,!1);else{let ee=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,de=T.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,de),i.framebufferRenderbuffer(i.FRAMEBUFFER,ee,i.RENDERBUFFER,de)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function ni(C,T,V){let ne=n.get(C);T!==void 0&&Ft(ne.__webglFramebuffer,C,C.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),V!==void 0&&Yn(C)}function ii(C){let T=C.texture,V=n.get(C),ne=n.get(T);C.addEventListener("dispose",L),w(C);let ee=C.textures,de=C.isWebGLCubeRenderTarget===!0,_e=ee.length>1;if(_e||(ne.__webglTexture===void 0&&(ne.__webglTexture=i.createTexture()),ne.__version=T.version,o.memory.textures++),de){V.__webglFramebuffer=[];for(let J=0;J<6;J++)if(T.mipmaps.length>0){V.__webglFramebuffer[J]=[];for(let j=0;j<T.mipmaps.length;j++)V.__webglFramebuffer[J][j]=i.createFramebuffer()}else V.__webglFramebuffer[J]=i.createFramebuffer()}else{if(T.mipmaps.length>0){V.__webglFramebuffer=[];for(let J=0;J<T.mipmaps.length;J++)V.__webglFramebuffer[J]=i.createFramebuffer()}else V.__webglFramebuffer=i.createFramebuffer();if(_e)for(let J=0,j=ee.length;J<j;J++){let pe=n.get(ee[J]);pe.__webglTexture===void 0&&(pe.__webglTexture=i.createTexture(),o.memory.textures++)}if(C.samples>0&&xe(C)===!1){V.__webglMultisampledFramebuffer=i.createFramebuffer(),V.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let J=0;J<ee.length;J++){let j=ee[J];V.__webglColorRenderbuffer[J]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,V.__webglColorRenderbuffer[J]);let pe=r.convert(j.format,j.colorSpace),Ie=r.convert(j.type),N=v(j.internalFormat,pe,Ie,j.normalized,j.colorSpace,C.isXRRenderTarget===!0),Z=Ot(C);i.renderbufferStorageMultisample(i.RENDERBUFFER,Z,N,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+J,i.RENDERBUFFER,V.__webglColorRenderbuffer[J])}i.bindRenderbuffer(i.RENDERBUFFER,null),C.depthBuffer&&(V.__webglDepthRenderbuffer=i.createRenderbuffer(),pi(V.__webglDepthRenderbuffer,C,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(de){t.bindTexture(i.TEXTURE_CUBE_MAP,ne.__webglTexture),ot(i.TEXTURE_CUBE_MAP,T);for(let J=0;J<6;J++)if(T.mipmaps.length>0)for(let j=0;j<T.mipmaps.length;j++)Ft(V.__webglFramebuffer[J][j],C,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+J,j);else Ft(V.__webglFramebuffer[J],C,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0);b(T)?M(i.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),t.unbindTexture()}else if(_e){for(let J=0,j=ee.length;J<j;J++){let pe=ee[J],Ie=n.get(pe),N=i.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(N=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(N,Ie.__webglTexture),ot(N,pe),Ft(V.__webglFramebuffer,C,pe,i.COLOR_ATTACHMENT0+J,N,0),b(pe)&&M(N)}t.unbindTexture()}else{let J=i.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(J=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(J,ne.__webglTexture),ot(J,T),T.mipmaps.length>0)for(let j=0;j<T.mipmaps.length;j++)Ft(V.__webglFramebuffer[j],C,T,i.COLOR_ATTACHMENT0,J,j);else Ft(V.__webglFramebuffer,C,T,i.COLOR_ATTACHMENT0,J,0);b(T)?M(J):T.mipmaps.length>0&&i.texParameteri(J,i.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),t.unbindTexture()}C.depthBuffer&&Yn(C)}function z(C){let T=C.textures;for(let V=0,ne=T.length;V<ne;V++){let ee=T[V];if(b(ee)&&ee.mipmapsAutoUpdate===!0){let de=_(C),_e=n.get(ee).__webglTexture;t.bindTexture(de,_e),M(de),t.unbindTexture()}}}let si=[];function Ut(C){if(C.samples>0){if(xe(C)===!1){let T=C.textures,V=C.width,ne=C.height,ee=i.COLOR_BUFFER_BIT,de=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,_e=n.get(C),J=T.length>1;if(J)for(let pe=0;pe<T.length;pe++)t.bindFramebuffer(i.FRAMEBUFFER,_e.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+pe,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,_e.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+pe,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,_e.__webglMultisampledFramebuffer),C.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,_e.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,_e.__webglFramebuffer);for(let pe=0;pe<T.length;pe++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(ee|=i.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(ee|=i.STENCIL_BUFFER_BIT)),J){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,_e.__webglColorRenderbuffer[pe]);let Ie=n.get(T[pe]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Ie,0)}i.blitFramebuffer(0,0,V,ne,0,0,V,ne,ee,i.NEAREST),l===!0&&(si.length=0,si.push(i.COLOR_ATTACHMENT0+pe),C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&si.push(de),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,si))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),J)for(let pe=0;pe<T.length;pe++){t.bindFramebuffer(i.FRAMEBUFFER,_e.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+pe,i.RENDERBUFFER,_e.__webglColorRenderbuffer[pe]);let Ie=n.get(T[pe]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,_e.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+pe,i.TEXTURE_2D,Ie,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,_e.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&l){let T=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[T])}}}function Ot(C){return Math.min(s.maxSamples,C.samples)}function xe(C){let T=n.get(C);return C.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function en(C){let T=o.render.frame;h.get(C)!==T&&(h.set(C,T),C.update())}function He(C,T){let V=C.colorSpace,ne=C.format,ee=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||V!==Dn&&V!==_s&&(Ze.getTransfer(V)===dt?(ne!==hi||ee!==Gn)&&Fe("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ze("WebGLTextures: Unsupported texture color space:",V)),T}function Xe(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=ae,this.resetTextureUnits=$,this.getTextureUnits=re,this.setTextureUnits=ge,this.setTexture2D=oe,this.setTexture2DArray=fe,this.setTexture3D=Re,this.setTextureCube=he,this.rebindTextures=ni,this.setupRenderTarget=ii,this.updateRenderTargetMipmap=z,this.updateMultisampleRenderTarget=Ut,this.setupDepthRenderbuffer=Yn,this.setupFrameBufferTexture=Ft,this.useMultisampledRTT=xe,this.dispose=B}function cb(i,e){function t(n,s=_s){let r,o=Ze.getTransfer(s);if(n===Gn)return i.UNSIGNED_BYTE;if(n===jc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Qc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Sd)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===bd)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===vd)return i.BYTE;if(n===Md)return i.SHORT;if(n===Lo)return i.UNSIGNED_SHORT;if(n===Jc)return i.INT;if(n===Ei)return i.UNSIGNED_INT;if(n===bn)return i.FLOAT;if(n===rn)return i.HALF_FLOAT;if(n===Ed)return i.ALPHA;if(n===Td)return i.RGB;if(n===hi)return i.RGBA;if(n===Fi)return i.DEPTH_COMPONENT;if(n===ki)return i.DEPTH_STENCIL;if(n===eh)return i.RED;if(n===th)return i.RED_INTEGER;if(n===Hs)return i.RG;if(n===nh)return i.RG_INTEGER;if(n===ih)return i.RGBA_INTEGER;if(n===sl||n===rl||n===ol||n===al)if(o===dt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===sl)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===rl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ol)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===al)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===sl)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===rl)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ol)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===al)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===sh||n===rh||n===oh||n===ah)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===sh)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===rh)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===oh)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ah)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===lh||n===ch||n===hh||n===uh||n===dh||n===ll||n===fh)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===lh||n===ch)return o===dt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===hh)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===uh)return r.COMPRESSED_R11_EAC;if(n===dh)return r.COMPRESSED_SIGNED_R11_EAC;if(n===ll)return r.COMPRESSED_RG11_EAC;if(n===fh)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===ph||n===mh||n===gh||n===xh||n===_h||n===yh||n===vh||n===Mh||n===Sh||n===bh||n===Eh||n===Th||n===wh||n===Ah)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===ph)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===mh)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===gh)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===xh)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===_h)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===yh)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===vh)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Mh)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Sh)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===bh)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Eh)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Th)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===wh)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ah)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Rh||n===Ch||n===Ih)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Rh)return o===dt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ch)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ih)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Ph||n===Lh||n===cl||n===Dh)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Ph)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Lh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===cl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Dh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Er?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var hb=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,ub=`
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

}`,Kd=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Fa(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Qt({vertexShader:hb,fragmentShader:ub,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new te(new Ct(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Zd=class extends Si{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,m=null,y=typeof XRWebGLBinding<"u",g=new Kd,x={},E=t.getContextAttributes(),b=null,M=null,_=[],v=[],p=new ue,S=null,w=null,R=new nn;R.viewport=new ut;let I=new nn;I.viewport=new ut;let L=[R,I],P=new Yc,F=null,B=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let oe=_[q];return oe===void 0&&(oe=new mo,_[q]=oe),oe.getTargetRaySpace()},this.getControllerGrip=function(q){let oe=_[q];return oe===void 0&&(oe=new mo,_[q]=oe),oe.getGripSpace()},this.getHand=function(q){let oe=_[q];return oe===void 0&&(oe=new mo,_[q]=oe),oe.getHandSpace()};function k(q){let oe=v.indexOf(q.inputSource);if(oe===-1)return;let fe=_[oe];fe!==void 0&&(fe.update(q.inputSource,q.frame,c||o),fe.dispatchEvent({type:q.type,data:q.inputSource}))}function H(){s.removeEventListener("select",k),s.removeEventListener("selectstart",k),s.removeEventListener("selectend",k),s.removeEventListener("squeeze",k),s.removeEventListener("squeezestart",k),s.removeEventListener("squeezeend",k),s.removeEventListener("end",H),s.removeEventListener("inputsourceschange",K);for(let q=0;q<_.length;q++){let oe=v[q];oe!==null&&(v[q]=null,_[q].disconnect(oe))}F=null,B=null,g.reset();for(let q in x)delete x[q];if(e.setRenderTarget(b),f=null,d=null,u=null,s=null,M=null,ae.stop(),n.isPresenting=!1,e.setPixelRatio(S),e.setSize(p.width,p.height,!1),w!==null){let q=w.camera;q.fov=w.fov,q.zoom=w.zoom,q.updateProjectionMatrix(),w=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){r=q,n.isPresenting===!0&&Fe("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){a=q,n.isPresenting===!0&&Fe("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(q){c=q},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&y&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(q){if(s=q,s!==null){if(b=e.getRenderTarget(),s.addEventListener("select",k),s.addEventListener("selectstart",k),s.addEventListener("selectend",k),s.addEventListener("squeeze",k),s.addEventListener("squeezestart",k),s.addEventListener("squeezeend",k),s.addEventListener("end",H),s.addEventListener("inputsourceschange",K),E.xrCompatible!==!0&&await t.makeXRCompatible(),S=e.getPixelRatio(),e.getSize(p),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let fe=null,Re=null,he=null;E.depth&&(he=E.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,fe=E.stencil?ki:Fi,Re=E.stencil?Er:Ei);let ke={colorFormat:t.RGBA8,depthFormat:he,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(ke),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),M=new Xt(d.textureWidth,d.textureHeight,{format:hi,type:Gn,depthTexture:new ls(d.textureWidth,d.textureHeight,Re,void 0,void 0,void 0,void 0,void 0,void 0,fe),stencilBuffer:E.stencil,colorSpace:e.outputColorSpace,samples:E.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let fe={antialias:E.antialias,alpha:!0,depth:E.depth,stencil:E.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,fe),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),M=new Xt(f.framebufferWidth,f.framebufferHeight,{format:hi,type:Gn,colorSpace:e.outputColorSpace,stencilBuffer:E.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),ae.setContext(s),ae.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function K(q){for(let oe=0;oe<q.removed.length;oe++){let fe=q.removed[oe],Re=v.indexOf(fe);Re>=0&&(v[Re]=null,_[Re].disconnect(fe))}for(let oe=0;oe<q.added.length;oe++){let fe=q.added[oe],Re=v.indexOf(fe);if(Re===-1){for(let ke=0;ke<_.length;ke++)if(ke>=v.length){v.push(fe),Re=ke;break}else if(v[ke]===null){v[ke]=fe,Re=ke;break}if(Re===-1)break}let he=_[Re];he&&he.connect(fe)}}function G(q,oe){oe===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(oe.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(s===null)return;let oe=q.near,fe=q.far;g.texture!==null&&(g.depthNear>0&&(oe=g.depthNear),g.depthFar>0&&(fe=g.depthFar)),P.near=I.near=R.near=oe,P.far=I.far=R.far=fe,(F!==P.near||B!==P.far)&&(s.updateRenderState({depthNear:P.near,depthFar:P.far}),F=P.near,B=P.far),P.layers.mask=q.layers.mask|6,R.layers.mask=P.layers.mask&-5,I.layers.mask=P.layers.mask&-3;let Re=q.parent,he=P.cameras;G(P,Re);for(let ke=0;ke<he.length;ke++)G(he[ke],Re);P.projectionMatrix.copy(R.projectionMatrix),P.projectionMatrixInverse.copy(R.projectionMatrixInverse),w===null&&q.isPerspectiveCamera&&(w={camera:q,fov:q.fov,zoom:q.zoom}),$(q,P,Re)};function $(q,oe,fe){fe===null?q.matrix.copy(oe.matrixWorld):(q.matrix.copy(fe.matrixWorld),q.matrix.invert(),q.matrix.multiply(oe.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(oe.projectionMatrix),q.projectionMatrixInverse.copy(oe.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=hr*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return P},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(q){l=q,d!==null&&(d.fixedFoveation=q),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=q)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(P)},this.getCameraTexture=function(q){return x[q]};let re=null;function ge(q,oe){if(h=oe.getViewerPose(c||o),m=oe,h!==null){let fe=h.views;f!==null&&(e.setRenderTargetFramebuffer(M,f.framebuffer),e.setRenderTarget(M));let Re=!1;fe.length!==P.cameras.length&&(P.cameras.length=0,Re=!0);for(let Ue=0;Ue<fe.length;Ue++){let ot=fe[Ue],xt=null;if(f!==null)xt=f.getViewport(ot);else{let Nt=u.getViewSubImage(d,ot);xt=Nt.viewport,Ue===0&&(e.setRenderTargetTextures(M,Nt.colorTexture,Nt.depthStencilTexture),e.setRenderTarget(M))}let nt=L[Ue];nt===void 0&&(nt=new nn,nt.layers.enable(Ue),nt.viewport=new ut,L[Ue]=nt),nt.matrix.fromArray(ot.transform.matrix),nt.matrix.decompose(nt.position,nt.quaternion,nt.scale),nt.projectionMatrix.fromArray(ot.projectionMatrix),nt.projectionMatrixInverse.copy(nt.projectionMatrix).invert(),nt.viewport.set(xt.x,xt.y,xt.width,xt.height),Ue===0&&(P.matrix.copy(nt.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale)),Re===!0&&P.cameras.push(nt)}let he=s.enabledFeatures;if(he&&he.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&y){u=n.getBinding();let Ue=u.getDepthInformation(fe[0]);Ue&&Ue.isValid&&Ue.texture&&g.init(Ue,s.renderState)}if(he&&he.includes("camera-access")&&y){e.state.unbindTexture(),u=n.getBinding();for(let Ue=0;Ue<fe.length;Ue++){let ot=fe[Ue].camera;if(ot){let xt=x[ot];xt||(xt=new Fa,x[ot]=xt);let nt=u.getCameraImage(ot);xt.sourceTexture=nt}}}}for(let fe=0;fe<_.length;fe++){let Re=v[fe],he=_[fe];Re!==null&&he!==void 0&&he.update(Re,oe,c||o)}re&&re(q,oe),oe.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:oe}),m=null}let ae=new k0;ae.setAnimationLoop(ge),this.setAnimationLoop=function(q){re=q},this.dispose=function(){}}},db=new Ce,Z0=new We;Z0.set(-1,0,0,0,1,0,0,0,1);function fb(i,e){function t(g,x){g.matrixAutoUpdate===!0&&g.updateMatrix(),x.value.copy(g.matrix)}function n(g,x){x.color.getRGB(g.fogColor.value,Ud(i)),x.isFog?(g.fogNear.value=x.near,g.fogFar.value=x.far):x.isFogExp2&&(g.fogDensity.value=x.density)}function s(g,x,E,b,M){x.isNodeMaterial?x.uniformsNeedUpdate=!1:x.isMeshBasicMaterial?r(g,x):x.isMeshLambertMaterial?(r(g,x),x.envMap&&(g.envMapIntensity.value=x.envMapIntensity)):x.isMeshToonMaterial?(r(g,x),u(g,x)):x.isMeshPhongMaterial?(r(g,x),h(g,x),x.envMap&&(g.envMapIntensity.value=x.envMapIntensity)):x.isMeshStandardMaterial?(r(g,x),d(g,x),x.isMeshPhysicalMaterial&&f(g,x,M)):x.isMeshMatcapMaterial?(r(g,x),m(g,x)):x.isMeshDepthMaterial?r(g,x):x.isMeshDistanceMaterial?(r(g,x),y(g,x)):x.isMeshNormalMaterial?r(g,x):x.isLineBasicMaterial?(o(g,x),x.isLineDashedMaterial&&a(g,x)):x.isPointsMaterial?l(g,x,E,b):x.isSpriteMaterial?c(g,x):x.isShadowMaterial?(g.color.value.copy(x.color),g.opacity.value=x.opacity):x.isShaderMaterial&&(x.uniformsNeedUpdate=!1)}function r(g,x){g.opacity.value=x.opacity,x.color&&g.diffuse.value.copy(x.color),x.emissive&&g.emissive.value.copy(x.emissive).multiplyScalar(x.emissiveIntensity),x.map&&(g.map.value=x.map,t(x.map,g.mapTransform)),x.alphaMap&&(g.alphaMap.value=x.alphaMap,t(x.alphaMap,g.alphaMapTransform)),x.bumpMap&&(g.bumpMap.value=x.bumpMap,t(x.bumpMap,g.bumpMapTransform),g.bumpScale.value=x.bumpScale,x.side===gn&&(g.bumpScale.value*=-1)),x.normalMap&&(g.normalMap.value=x.normalMap,t(x.normalMap,g.normalMapTransform),g.normalScale.value.copy(x.normalScale),x.side===gn&&g.normalScale.value.negate()),x.displacementMap&&(g.displacementMap.value=x.displacementMap,t(x.displacementMap,g.displacementMapTransform),g.displacementScale.value=x.displacementScale,g.displacementBias.value=x.displacementBias),x.emissiveMap&&(g.emissiveMap.value=x.emissiveMap,t(x.emissiveMap,g.emissiveMapTransform)),x.specularMap&&(g.specularMap.value=x.specularMap,t(x.specularMap,g.specularMapTransform)),x.alphaTest>0&&(g.alphaTest.value=x.alphaTest);let E=e.get(x),b=E.envMap,M=E.envMapRotation;b&&(g.envMap.value=b,g.envMapRotation.value.setFromMatrix4(db.makeRotationFromEuler(M)).transpose(),b.isCubeTexture&&b.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(Z0),g.reflectivity.value=x.reflectivity,g.ior.value=x.ior,g.refractionRatio.value=x.refractionRatio),x.lightMap&&(g.lightMap.value=x.lightMap,g.lightMapIntensity.value=x.lightMapIntensity,t(x.lightMap,g.lightMapTransform)),x.aoMap&&(g.aoMap.value=x.aoMap,g.aoMapIntensity.value=x.aoMapIntensity,t(x.aoMap,g.aoMapTransform))}function o(g,x){g.diffuse.value.copy(x.color),g.opacity.value=x.opacity,x.map&&(g.map.value=x.map,t(x.map,g.mapTransform))}function a(g,x){g.dashSize.value=x.dashSize,g.totalSize.value=x.dashSize+x.gapSize,g.scale.value=x.scale}function l(g,x,E,b){g.diffuse.value.copy(x.color),g.opacity.value=x.opacity,g.size.value=x.size*E,g.scale.value=b*.5,x.map&&(g.map.value=x.map,t(x.map,g.uvTransform)),x.alphaMap&&(g.alphaMap.value=x.alphaMap,t(x.alphaMap,g.alphaMapTransform)),x.alphaTest>0&&(g.alphaTest.value=x.alphaTest)}function c(g,x){g.diffuse.value.copy(x.color),g.opacity.value=x.opacity,g.rotation.value=x.rotation,x.map&&(g.map.value=x.map,t(x.map,g.mapTransform)),x.alphaMap&&(g.alphaMap.value=x.alphaMap,t(x.alphaMap,g.alphaMapTransform)),x.alphaTest>0&&(g.alphaTest.value=x.alphaTest)}function h(g,x){g.specular.value.copy(x.specular),g.shininess.value=Math.max(x.shininess,1e-4)}function u(g,x){x.gradientMap&&(g.gradientMap.value=x.gradientMap)}function d(g,x){g.metalness.value=x.metalness,x.metalnessMap&&(g.metalnessMap.value=x.metalnessMap,t(x.metalnessMap,g.metalnessMapTransform)),g.roughness.value=x.roughness,x.roughnessMap&&(g.roughnessMap.value=x.roughnessMap,t(x.roughnessMap,g.roughnessMapTransform)),x.envMap&&(g.envMapIntensity.value=x.envMapIntensity)}function f(g,x,E){g.ior.value=x.ior,x.diffuseRoughness>0&&(g.diffuseRoughness.value=x.diffuseRoughness,x.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=x.diffuseRoughnessMap,t(x.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),x.sheen>0&&(g.sheenColor.value.copy(x.sheenColor).multiplyScalar(x.sheen),g.sheenRoughness.value=x.sheenRoughness,x.sheenColorMap&&(g.sheenColorMap.value=x.sheenColorMap,t(x.sheenColorMap,g.sheenColorMapTransform)),x.sheenRoughnessMap&&(g.sheenRoughnessMap.value=x.sheenRoughnessMap,t(x.sheenRoughnessMap,g.sheenRoughnessMapTransform))),x.clearcoat>0&&(g.clearcoat.value=x.clearcoat,g.clearcoatRoughness.value=x.clearcoatRoughness,x.clearcoatMap&&(g.clearcoatMap.value=x.clearcoatMap,t(x.clearcoatMap,g.clearcoatMapTransform)),x.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=x.clearcoatRoughnessMap,t(x.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),x.clearcoatNormalMap&&(g.clearcoatNormalMap.value=x.clearcoatNormalMap,t(x.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(x.clearcoatNormalScale),x.side===gn&&g.clearcoatNormalScale.value.negate())),x.dispersion>0&&(g.dispersion.value=x.dispersion),x.retroreflectivity>0&&(g.retroreflectivity.value=x.retroreflectivity),x.iridescence>0&&(g.iridescence.value=x.iridescence,g.iridescenceIOR.value=x.iridescenceIOR,g.iridescenceThicknessMinimum.value=x.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=x.iridescenceThicknessMaximum,x.iridescenceMap&&(g.iridescenceMap.value=x.iridescenceMap,t(x.iridescenceMap,g.iridescenceMapTransform)),x.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=x.iridescenceThicknessMap,t(x.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),x.transmission>0&&(g.transmission.value=x.transmission,g.transmissionSamplerMap.value=E.texture,g.transmissionSamplerSize.value.set(E.width,E.height),x.transmissionMap&&(g.transmissionMap.value=x.transmissionMap,t(x.transmissionMap,g.transmissionMapTransform)),g.thickness.value=x.thickness,x.thicknessMap&&(g.thicknessMap.value=x.thicknessMap,t(x.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=x.attenuationDistance,g.attenuationColor.value.copy(x.attenuationColor)),x.anisotropy>0&&(g.anisotropyVector.value.set(x.anisotropy*Math.cos(x.anisotropyRotation),x.anisotropy*Math.sin(x.anisotropyRotation)),x.anisotropyMap&&(g.anisotropyMap.value=x.anisotropyMap,t(x.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=x.specularIntensity,g.specularColor.value.copy(x.specularColor),x.specularColorMap&&(g.specularColorMap.value=x.specularColorMap,t(x.specularColorMap,g.specularColorMapTransform)),x.specularIntensityMap&&(g.specularIntensityMap.value=x.specularIntensityMap,t(x.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,x){x.matcap&&(g.matcap.value=x.matcap)}function y(g,x){let E=e.get(x).light;g.referencePosition.value.setFromMatrixPosition(E.matrixWorld),g.nearDistance.value=E.shadow.camera.near,g.farDistance.value=E.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function pb(i,e,t,n){let s={},r={};function o(E,b){let M=b.program;n.uniformBlockBinding(E,M,s[E.id])}function a(E,b){let M=s[E.id];M===void 0&&(m(E),M=l(E),s[E.id]=M,E.addEventListener("dispose",g));let _=b.program;n.updateUBOMapping(E,_);let v=e.render.frame;r[E.id]!==v&&(c(E),r[E.id]=v)}function l(E){let b=i.createBuffer(),M=E.__size,_=E.usage;return i.bindBuffer(i.UNIFORM_BUFFER,b),i.bufferData(i.UNIFORM_BUFFER,M,_),i.bindBuffer(i.UNIFORM_BUFFER,null),b}function c(E){let b=s[E.id],M=E.uniforms,_=E.__cache;i.bindBuffer(i.UNIFORM_BUFFER,b);for(let v=0,p=M.length;v<p;v++){let S=M[v];if(Array.isArray(S))for(let w=0,R=S.length;w<R;w++)h(S[w],v,w,_);else h(S,v,0,_)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(E,b,M,_){if(d(E,b,M,_)===!0){let v=E.__offset,p=E.value;if(Array.isArray(p)){let S=0;for(let w=0;w<p.length;w++){let R=p[w],I=y(R,!0);u(R,E.__data,S),S+=I.storage/Float32Array.BYTES_PER_ELEMENT}}else u(p,E.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,v,E.__data)}}function u(E,b,M){typeof E=="number"||typeof E=="boolean"?b[M]=E:E.isMatrix3?(b[M]=E.elements[0],b[M+1]=E.elements[1],b[M+2]=E.elements[2],b[M+3]=0,b[M+4]=E.elements[3],b[M+5]=E.elements[4],b[M+6]=E.elements[5],b[M+7]=0,b[M+8]=E.elements[6],b[M+9]=E.elements[7],b[M+10]=E.elements[8],b[M+11]=0):ArrayBuffer.isView(E)?b.set(E.subarray(0,b.length-M),M):E.toArray(b,M)}function d(E,b,M,_){let v=E.value,p=b+"_"+M;if(Array.isArray(v)){_[p]===void 0&&(_[p]=[]);let S=_[p],w=!1;for(let R=0;R<v.length;R++)f(v[R],S,R)===!0&&(w=!0);return w}return f(v,_,p)}function f(E,b,M){if(b[M]===void 0)return typeof E=="number"||typeof E=="boolean"?b[M]=E:ArrayBuffer.isView(E)?b[M]=E.slice():b[M]=E.clone(),!0;{let _=b[M];if(typeof E=="number"||typeof E=="boolean"){if(_!==E)return b[M]=E,!0}else{if(ArrayBuffer.isView(E))return!0;if(_.equals(E)===!1)return _.copy(E),!0}}return!1}function m(E){let b=E.uniforms,M=0,_=16;for(let p=0,S=b.length;p<S;p++){let w=Array.isArray(b[p])?b[p]:[b[p]];for(let R=0,I=w.length;R<I;R++){let L=w[R],P=Array.isArray(L.value)?L.value:[L.value],F=Array.isArray(b[p])||Array.isArray(L.value),B=M;for(let H=0,K=P.length;H<K;H++){let G=P[H],$=y(G,F),re=M%_,ge=re%$.boundary,ae=re+ge;M+=ge,ae!==0&&_-ae<$.storage&&(M+=_-ae),H===0&&(B=M),M+=$.storage}let k=L.type==="int"?Int32Array:L.type==="uint"?Uint32Array:Float32Array;L.__data=new k((M-B)/Float32Array.BYTES_PER_ELEMENT),L.__offset=B}}let v=M%_;return v>0&&(M+=_-v),E.__size=M,E.__cache={},this}function y(E,b){let M={boundary:0,storage:0};return typeof E=="number"||typeof E=="boolean"?(M.boundary=4,M.storage=4):E.isVector2?(M.boundary=8,M.storage=8):E.isVector3||E.isColor?(M.boundary=16,M.storage=12):E.isVector4?(M.boundary=16,M.storage=16):E.isMatrix3?(M.boundary=16,M.storage=48):E.isMatrix4?(M.boundary=16,M.storage=64):E.isTexture?Fe("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(E)?(M.boundary=16,M.storage=E.byteLength):Fe("WebGLRenderer: Unsupported uniform value type.",E),b===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function g(E){let b=E.target;b.removeEventListener("dispose",g),i.deleteBuffer(s[b.id]),delete s[b.id],delete r[b.id]}function x(){for(let E in s)i.deleteBuffer(s[E]);s={},r={}}return{bind:o,update:a,dispose:x}}var mb=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Gi=null;function gb(){return Gi===null&&(Gi=new Mo(mb,16,16,Hs,rn),Gi.name="DFG_LUT",Gi.minFilter=Kt,Gi.magFilter=Kt,Gi.wrapS=zn,Gi.wrapT=zn,Gi.generateMipmaps=!1,Gi.needsUpdate=!0),Gi}var Vh=class{constructor(e={}){let{canvas:t=u0(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=Gn}=e;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=o;let y=f,g=new Set([ih,nh,th]),x=new Set([Gn,Ei,Lo,Er,jc,Qc]),E=new Uint32Array(4),b=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[],intensity:[]},_=null,v=null,p=[],S=[],w=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ci,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,I=!1,L=null,P=null,F=null,B=null;this._outputColorSpace=Mt;let k=0,H=0,K=null,G=-1,$=null,re=new ut,ge=new ut,ae=null,q=new me(0),oe=0,fe=t.width,Re=t.height,he=1,ke=null,Lt=null,Ue=new ut(0,0,fe,Re),ot=new ut(0,0,fe,Re),xt=!1,nt=new Os,Nt=new Ic,Vt=!1,ti=!1,Ft=new Ce,pi=new D,mn=new ut,Yn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ni=!1;function ii(){return K===null?he:1}let z=n;function si(A,O){return t.getContext(A,O)}let Ut,Ot,xe,en,He,Xe,C,T,V,ne,ee,de,_e,J,j,pe,Ie,N,Z,ie,le,Me,Se;try{let A={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",Ke,!1),t.addEventListener("webglcontextrestored",Ne,!1),t.addEventListener("webglcontextcreationerror",be,!1),z===null){let O="webgl2";if(z=si(O,A),z===null)throw si(O)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ge()}catch(A){throw t.removeEventListener("webglcontextlost",Ke,!1),t.removeEventListener("webglcontextrestored",Ne,!1),t.removeEventListener("webglcontextcreationerror",be,!1),ze("WebGLRenderer: "+A.message),A}function Ge(){Ut=new AM(z),Ut.init(),le=new cb(z,Ut),Ot=new gM(z,Ut,e,le),xe=new ab(z,Ut),Ot.reversedDepthBuffer&&d&&xe.buffers.depth.setReversed(!0),P=z.createFramebuffer(),F=z.createFramebuffer(),B=z.createFramebuffer(),en=new IM(z),He=new YS,Xe=new lb(z,Ut,xe,He,Ot,le,en),C=new wM(R),T=new C_(z),Me=new pM(z,T),V=new RM(z,T,en,Me),ne=new LM(z,V,T,Me,en),N=new PM(z,Ot,Xe),j=new xM(He),ee=new qS(R,C,Ut,Ot,Me,j),de=new fb(R,He),_e=new KS,J=new tb(Ut),Ie=new fM(R,C,xe,ne,m,l),pe=new ob(R,ne,Ot),Se=new pb(z,en,Ot,xe),Z=new mM(z,Ut,en),ie=new CM(z,Ut,en),en.programs=ee.programs,R.capabilities=Ot,R.extensions=Ut,R.properties=He,R.renderLists=_e,R.shadowMap=pe,R.state=xe,R.info=en}y!==Gn&&(w=new NM(y,t.width,t.height,a,s,r));let se=new Zd(R,z);this.xr=se,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){let A=Ut.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=Ut.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return he},this.setPixelRatio=function(A){A===void 0||A===he||(he=A,this.setSize(fe,Re,!1))},this.getSize=function(A){return A.set(fe,Re)},this.setSize=function(A,O,Y=!0){if(se.isPresenting){Fe("WebGLRenderer: Can't change size while VR device is presenting.");return}fe=A,Re=O,t.width=Math.floor(A*he),t.height=Math.floor(O*he),Y===!0&&(t.style.width=A+"px",t.style.height=O+"px"),w!==null&&w.setSize(t.width,t.height),this.setViewport(0,0,A,O)},this.getDrawingBufferSize=function(A){return A.set(fe*he,Re*he).floor()},this.setDrawingBufferSize=function(A,O,Y){fe=A,Re=O,he=Y,t.width=Math.floor(A*Y),t.height=Math.floor(O*Y),w!==null&&w.setSize(t.width,t.height),this.setViewport(0,0,A,O)},this.setEffects=function(A){if(y===Gn){ze("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let O=0;O<A.length;O++)if(A[O].isOutputPass===!0){Fe("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}w.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(re)},this.getViewport=function(A){return A.copy(Ue)},this.setViewport=function(A,O,Y,W){A.isVector4?Ue.set(A.x,A.y,A.z,A.w):Ue.set(A,O,Y,W),xe.viewport(re.copy(Ue).multiplyScalar(ii()).round())},this.getScissor=function(A){return A.copy(ot)},this.setScissor=function(A,O,Y,W){A.isVector4?ot.set(A.x,A.y,A.z,A.w):ot.set(A,O,Y,W),xe.scissor(ge.copy(ot).multiplyScalar(ii()).round())},this.getScissorTest=function(){return xt},this.setScissorTest=function(A){xe.setScissorTest(xt=A)},this.setOpaqueSort=function(A){ke=A},this.setTransparentSort=function(A){Lt=A},this.getClearColor=function(A){return A.copy(Ie.getClearColor())},this.setClearColor=function(){Ie.setClearColor(...arguments)},this.getClearAlpha=function(){return Ie.getClearAlpha()},this.setClearAlpha=function(){Ie.setClearAlpha(...arguments)},this.clear=function(A=!0,O=!0,Y=!0){let W=0;if(A){let X=!1;if(K!==null){let ye=K.texture.format;X=g.has(ye)}if(X){let ye=K.texture.type,Pe=x.has(ye),ve=Ie.getClearColor(),Te=Ie.getClearAlpha(),Be=ve.r,Ve=ve.g,at=ve.b;Pe?(E[0]=Be,E[1]=Ve,E[2]=at,E[3]=Te,z.clearBufferuiv(z.COLOR,0,E)):(b[0]=Be,b[1]=Ve,b[2]=at,b[3]=Te,z.clearBufferiv(z.COLOR,0,b))}else W|=z.COLOR_BUFFER_BIT}O&&(W|=z.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Y&&(W|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),W!==0&&z.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),L=A},this.dispose=function(){t.removeEventListener("webglcontextlost",Ke,!1),t.removeEventListener("webglcontextrestored",Ne,!1),t.removeEventListener("webglcontextcreationerror",be,!1),w!==null&&w.dispose(),Ie.dispose(),_e.dispose(),J.dispose(),Xe.dispose(),He.dispose(),C.dispose(),ne.dispose(),V.dispose(),Me.dispose(),Se.dispose(),ee.dispose(),se.dispose(),se.removeEventListener("sessionstart",Ep),se.removeEventListener("sessionend",Tp),js.stop()};function Ke(A){A.preventDefault(),Ta("WebGLRenderer: Context Lost."),I=!0}function Ne(){Ta("WebGLRenderer: Context Restored."),I=!1;let A=en.autoReset,O=pe.enabled,Y=pe.autoUpdate,W=pe.needsUpdate,X=pe.type;Ge(),en.autoReset=A,pe.enabled=O,pe.autoUpdate=Y,pe.needsUpdate=W,pe.type=X}function be(A){ze("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function Je(A){let O=A.target;O.removeEventListener("dispose",Je),Jt(O)}function Jt(A){mi(A),He.remove(A)}function mi(A){let O=He.get(A).programs;O!==void 0&&(O.forEach(function(Y){ee.releaseProgram(Y)}),(A.isShaderMaterial||A.isNodeMaterial)&&ee.releaseShaderCache(A))}this.renderBufferDirect=function(A,O,Y,W,X,ye){O===null&&(O=Yn);let Pe=X.isMesh&&X.matrixWorld.determinantAffine()<0,ve=hx(A,O,Y,W,X);xe.setMaterial(W,Pe);let Te=Y.index,Be=1;if(W.wireframe===!0){if(Te=V.getWireframeAttribute(Y),Te===void 0)return;Be=2}let Ve=Y.drawRange,at=Y.attributes.position,De=Ve.start*Be,it=(Ve.start+Ve.count)*Be;ye!==null&&(De=Math.max(De,ye.start*Be),it=Math.min(it,(ye.start+ye.count)*Be)),Te!==null?(De=Math.max(De,0),it=Math.min(it,Te.count)):at!=null&&(De=Math.max(De,0),it=Math.min(it,at.count));let Wt=it-De;if(Wt<0||Wt===1/0)return;Me.setup(X,W,ve,Y,Te);let At,bt=Z;if(Te!==null&&(At=T.get(Te),bt=ie,bt.setIndex(At)),X.isMesh)W.wireframe===!0?(xe.setLineWidth(W.wireframeLinewidth*ii()),bt.setMode(z.LINES)):bt.setMode(z.TRIANGLES);else if(X.isLine){let _n=W.linewidth;_n===void 0&&(_n=1),xe.setLineWidth(_n*ii()),X.isLineSegments?bt.setMode(z.LINES):X.isLineLoop?bt.setMode(z.LINE_LOOP):bt.setMode(z.LINE_STRIP)}else X.isPoints?bt.setMode(z.POINTS):X.isSprite&&bt.setMode(z.TRIANGLES);if(X.isBatchedMesh)if(Ut.get("WEBGL_multi_draw"))bt.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{let _n=X._multiDrawStarts,Le=X._multiDrawCounts,Pn=X._multiDrawCount,ft=Te?T.get(Te).bytesPerElement:1,Qs=He.get(W).currentProgram.getUniforms();for(let yn=0;yn<Pn;yn++)Qs.setValue(z,"_gl_DrawID",yn),bt.render(_n[yn]/ft,Le[yn])}else if(X.isInstancedMesh)bt.renderInstances(De,Wt,X.count);else if(Y.isInstancedBufferGeometry){let _n=Y._maxInstanceCount!==void 0?Y._maxInstanceCount:1/0,Le=Math.min(Y.instanceCount,_n);bt.renderInstances(De,Wt,Le)}else bt.render(De,Wt)};function bp(A,O,Y,W){L!==null&&A.isNodeMaterial&&L.setObject(W,A),Vt===!0&&j.setState(A,Y,!1),A.transparent===!0&&A.side===It&&A.forceSinglePass===!1?(A.side=gn,A.needsUpdate=!0,ra(A,O,W),A.side=Bi,A.needsUpdate=!0,ra(A,O,W),A.side=It):ra(A,O,W)}this.compile=function(A,O,Y=null){Y===null&&(Y=A),L!==null&&L.renderStart(A,O,Y),v=J.get(Y),v.init(O),S.push(v),Y.traverseVisible(function(X){X.isLight&&X.layers.test(O.layers)&&(v.pushLight(X),X.castShadow&&v.pushShadow(X))}),A!==Y&&A.traverseVisible(function(X){X.isLight&&X.layers.test(O.layers)&&(v.pushLight(X),X.castShadow&&v.pushShadow(X))}),v.setupLights(),L!==null&&L.updateLights(v.state.lightsArray),ti=this.localClippingEnabled,Vt=j.init(this.clippingPlanes,ti),Vt===!0&&j.setGlobalState(this.clippingPlanes,O),L!==null&&pe.render(v.state.shadowsArray,Y,O);let W=new Set;return A.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;let ye=X.material;if(ye)if(Array.isArray(ye))for(let Pe=0;Pe<ye.length;Pe++){let ve=ye[Pe];bp(ve,Y,O,X),W.add(ve)}else bp(ye,Y,O,X),W.add(ye)}),v=S.pop(),L!==null&&L.renderEnd(),W},this.compileAsync=function(A,O,Y=null){let W=this.compile(A,O,Y);return new Promise(X=>{function ye(){if(W.forEach(function(Pe){let Te=He.get(Pe).currentProgram;(Te===void 0||Te.isReady())&&W.delete(Pe)}),W.size===0){X(A);return}setTimeout(ye,10)}Ut.get("KHR_parallel_shader_compile")!==null?ye():setTimeout(ye,10)})};let Tu=null;function lx(A){Tu&&Tu(A)}function Ep(){js.stop()}function Tp(){js.start()}let js=new k0;js.setAnimationLoop(lx),typeof self<"u"&&js.setContext(self),this.setAnimationLoop=function(A){Tu=A,se.setAnimationLoop(A),A===null?js.stop():js.start()},se.addEventListener("sessionstart",Ep),se.addEventListener("sessionend",Tp),this.render=function(A,O){if(O!==void 0&&O.isCamera!==!0){ze("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;L!==null&&L.renderStart(A,O);let Y=se.enabled===!0&&se.isPresenting===!0,W=w!==null&&(K===null||Y)&&w.begin(R,K);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),se.enabled===!0&&se.isPresenting===!0&&(w===null||w.isCompositing()===!1)&&(se.cameraAutoUpdate===!0&&se.updateCamera(O),O=se.getCamera()),A.isScene===!0&&A.onBeforeRender(R,A,O,K),v=J.get(A,S.length),v.init(O),v.state.textureUnits=Xe.getTextureUnits(),S.push(v),Ft.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),O.isArrayCamera?Nt.setFromArrayCamera(O):nt.setFromProjectionMatrix(Ft,oi,O.reversedDepth),ti=this.localClippingEnabled,Vt=j.init(this.clippingPlanes,ti),_=_e.get(A,p.length),_.init(),p.push(_),this.info.render.frame++,se.enabled===!0&&se.isPresenting===!0){let Pe=R.xr.getDepthSensingMesh();Pe!==null&&wu(Pe,O,-1/0,R.sortObjects)}wu(A,O,0,R.sortObjects),_.finish(),L!==null&&L.updateLights(v.state.lightsArray),R.sortObjects===!0&&_.sort(ke,Lt),ni=se.enabled===!1||se.isPresenting===!1||se.hasDepthSensing()===!1,ni&&Ie.addToRenderList(_,A),this.info.autoReset===!0&&this.info.reset(),Vt===!0&&j.beginShadows();let X=v.state.shadowsArray;if(pe.render(X,A,O),Vt===!0&&j.endShadows(),(W&&w.hasRenderPass())===!1){let Pe=_.opaque,ve=_.transmissive;if(v.setupLights(),O.isArrayCamera){let Te=O.cameras;if(ve.length>0)for(let Be=0,Ve=Te.length;Be<Ve;Be++){let at=Te[Be];Ap(Pe,ve,A,at)}ni&&Ie.render(A);for(let Be=0,Ve=Te.length;Be<Ve;Be++){let at=Te[Be];wp(_,A,at,at.viewport)}}else ve.length>0&&Ap(Pe,ve,A,O),ni&&Ie.render(A),wp(_,A,O)}K!==null&&H===0&&(Xe.updateMultisampleRenderTarget(K),Xe.updateRenderTargetMipmap(K)),W&&w.end(R),A.isScene===!0&&A.onAfterRender(R,A,O),Me.resetDefaultState(),G=-1,$=null,S.pop(),S.length>0?(v=S[S.length-1],Xe.setTextureUnits(v.state.textureUnits),Vt===!0&&j.setGlobalState(R.clippingPlanes,v.state.camera)):v=null,p.pop(),p.length>0?_=p[p.length-1]:_=null,L!==null&&L.renderEnd()};function wu(A,O,Y,W){if(A.visible===!1)return;if(A.layers.test(O.layers)){if(A.isGroup)Y=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(O);else if(A.isLight)v.pushLight(A),A.castShadow&&v.pushShadow(A);else if(A.isSprite){let Pe=O.isArrayCamera?Nt:nt;if(!A.frustumCulled||A.intersectsFrustum(Pe)){W&&mn.setFromMatrixPosition(A.matrixWorld).applyMatrix4(Ft);let ve=ne.update(A),Te=A.material;Te.visible&&_.push(A,ve,Te,Y,mn.z,null,O)}}else if(A.isMesh||A.isLine||A.isPoints){let Pe=O.isArrayCamera?Nt:nt;if(!A.frustumCulled||A.intersectsFrustum(Pe)){let ve=ne.update(A),Te=A.material;if(W&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),mn.copy(A.boundingSphere.center)):(ve.boundingSphere===null&&ve.computeBoundingSphere(),mn.copy(ve.boundingSphere.center)),mn.applyMatrix4(A.matrixWorld).applyMatrix4(Ft)),Array.isArray(Te)){let Be=ve.groups;for(let Ve=0,at=Be.length;Ve<at;Ve++){let De=Be[Ve],it=Te[De.materialIndex];it&&it.visible&&_.push(A,ve,it,Y,mn.z,De,O)}}else Te.visible&&_.push(A,ve,Te,Y,mn.z,null,O)}}}let ye=A.children;for(let Pe=0,ve=ye.length;Pe<ve;Pe++)wu(ye[Pe],O,Y,W)}function wp(A,O,Y,W){let{opaque:X,transmissive:ye,transparent:Pe}=A;v.setupLightsView(Y),Vt===!0&&j.setGlobalState(R.clippingPlanes,Y),W&&xe.viewport(re.copy(W)),X.length>0&&Ol(X,O,Y),ye.length>0&&Ol(ye,O,Y),Pe.length>0&&Ol(Pe,O,Y),xe.buffers.depth.setTest(!0),xe.buffers.depth.setMask(!0),xe.buffers.color.setMask(!0),xe.setPolygonOffset(!1)}function Ap(A,O,Y,W){if((Y.isScene===!0?Y.overrideMaterial:null)!==null)return;if(v.state.transmissionRenderTarget[W.id]===void 0){let De=Ut.has("EXT_color_buffer_half_float")||Ut.has("EXT_color_buffer_float");v.state.transmissionRenderTarget[W.id]=new Xt(1,1,{generateMipmaps:!0,type:De?rn:Gn,minFilter:zi,samples:Math.max(4,Ot.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Ze.workingColorSpace})}let ye=v.state.transmissionRenderTarget[W.id],Pe=W.viewport||re;ye.setSize(Pe.z*R.transmissionResolutionScale,Pe.w*R.transmissionResolutionScale);let ve=R.getRenderTarget(),Te=R.getActiveCubeFace(),Be=R.getActiveMipmapLevel();R.setRenderTarget(ye),R.getClearColor(q),oe=R.getClearAlpha(),oe<1&&R.setClearColor(16777215,.5),R.clear(),ni&&Ie.render(Y);let Ve=R.toneMapping;R.toneMapping=ci;let at=W.viewport;if(W.viewport!==void 0&&(W.viewport=void 0),v.setupLightsView(W),Vt===!0&&j.setGlobalState(R.clippingPlanes,W),Ol(A,Y,W),Xe.updateMultisampleRenderTarget(ye),Xe.updateRenderTargetMipmap(ye),Ut.has("WEBGL_multisampled_render_to_texture")===!1){let De=!1;for(let it=0,Wt=O.length;it<Wt;it++){let At=O[it],{object:bt,geometry:_n,material:Le,group:Pn}=At;if(Le.side===It&&bt.layers.test(W.layers)){let ft=Le.side;Le.side=gn,Le.needsUpdate=!0,Rp(bt,Y,W,_n,Le,Pn),Le.side=ft,Le.needsUpdate=!0,De=!0}}De===!0&&(Xe.updateMultisampleRenderTarget(ye),Xe.updateRenderTargetMipmap(ye))}R.setRenderTarget(ve,Te,Be),R.setClearColor(q,oe),at!==void 0&&(W.viewport=at),R.toneMapping=Ve}function Ol(A,O,Y){let W=O.isScene===!0?O.overrideMaterial:null;for(let X=0,ye=A.length;X<ye;X++){let Pe=A[X],{object:ve,geometry:Te,group:Be}=Pe,Ve=Pe.material;Ve.allowOverride===!0&&W!==null&&(Ve=W),ve.layers.test(Y.layers)&&Rp(ve,O,Y,Te,Ve,Be)}}function Rp(A,O,Y,W,X,ye){L!==null&&X.isNodeMaterial&&L.setObject(A,X),A.onBeforeRender(R,O,Y,W,X,ye),A.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),X.onBeforeRender(R,O,Y,W,A,ye),X.transparent===!0&&X.side===It&&X.forceSinglePass===!1?(X.side=gn,X.needsUpdate=!0,R.renderBufferDirect(Y,O,W,X,A,ye),X.side=Bi,X.needsUpdate=!0,R.renderBufferDirect(Y,O,W,X,A,ye),X.side=It):R.renderBufferDirect(Y,O,W,X,A,ye),A.onAfterRender(R,O,Y,W,X,ye)}function Cp(A){let O=0;for(let Y of A)Y.texture!==null&&O++;return O}function ra(A,O,Y){O.isScene!==!0&&(O=Yn);let W=He.get(A),X=v.state.lights,ye=v.state.shadowsArray,Pe=X.state.version,ve=ee.getParameters(A,X.state,ye,O,Y,v.state.lightProbeGridArray),Te=ee.getProgramCacheKey(ve),Be=W.programs;W.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?O.environment:null,W.fog=O.fog;let Ve=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;W.envMap=C.get(A.envMap||W.environment,Ve),W.envMapRotation=W.environment!==null&&A.envMap===null?O.environmentRotation:A.envMapRotation,Be===void 0&&(A.addEventListener("dispose",Je),Be=new Map,W.programs=Be,W.programVariants=new Map);let at=Be.get(Te);if(at!==void 0){if(W.currentProgram===at&&W.lightsStateVersion===Pe)return Pp(A,ve),at}else ve.uniforms=ee.getUniforms(A),L!==null&&A.isNodeMaterial&&L.build(A,Y,ve),A.onBeforeCompile(ve,R),at=ee.acquireProgram(ve,Te),Be.set(Te,at),W.uniforms=ve.uniforms;let De=W.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(De.clippingPlanes=j.uniform),Pp(A,ve),W.needsLights=dx(A),W.lightsStateVersion=Pe,W.needsLights&&(De.ambientLightColor.value=X.state.ambient,De.sunLights.value=X.state.sun,De.sunLightShadows.value=X.state.sunShadow,De.directionalLights.value=X.state.directional,De.directionalLightShadows.value=X.state.directionalShadow,De.spotLights.value=X.state.spot,De.spotLightShadows.value=X.state.spotShadow,De.rectAreaLights.value=X.state.rectArea,De.ltc_1.value=X.state.rectAreaLTC1,De.ltc_2.value=X.state.rectAreaLTC2,De.pointLights.value=X.state.point,De.pointLightShadows.value=X.state.pointShadow,De.hemisphereLights.value=X.state.hemi,De.sunShadowMatrix.value=X.state.sunShadowMatrix,De.sunShadowCascade.value=X.state.sunShadowCascade,De.directionalShadowMatrix.value=X.state.directionalShadowMatrix,De.spotLightMatrix.value=X.state.spotLightMatrix,De.spotLightMap.value=X.state.spotLightMap,De.pointShadowMatrix.value=X.state.pointShadowMatrix),W.numLightProbeGrids=Cp(v.state.lightProbeGridArray),W.currentProgram=at,W.uniformsList=null,at}function cx(A,O,Y,W,X){let ye=He.get(A),Pe=ye.currentProgram.id+","+W+","+X,ve=ye.programVariants.get(Pe);return ve===void 0?(ve=ra(A,O,Y),ye.programVariants.set(Pe,ve)):(ye.currentProgram=ve,ye.uniformsList=null,ye.outputColorSpace=W,ye.toneMapping=X),ve}function Ip(A){if(A.uniformsList===null){let O=A.currentProgram.getUniforms();A.uniformsList=No.seqWithValue(O.seq,A.uniforms)}return A.uniformsList}function Pp(A,O){let Y=He.get(A);Y.outputColorSpace=O.outputColorSpace,Y.batching=O.batching,Y.batchingColor=O.batchingColor,Y.instancing=O.instancing,Y.instancingColor=O.instancingColor,Y.instancingMorph=O.instancingMorph,Y.skinning=O.skinning,Y.morphTargets=O.morphTargets,Y.morphNormals=O.morphNormals,Y.morphColors=O.morphColors,Y.morphTargetsCount=O.morphTargetsCount,Y.numClippingPlanes=O.numClippingPlanes,Y.numIntersection=O.numClipIntersection,Y.vertexAlphas=O.vertexAlphas,Y.vertexTangents=O.vertexTangents,Y.toneMapping=O.toneMapping}function hx(A,O,Y,W,X){O.isScene!==!0&&(O=Yn),Xe.resetTextureUnits();let ye=O.fog,Pe=W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial?O.environment:null,ve=K===null?R.outputColorSpace:K.isXRRenderTarget===!0?K.texture.colorSpace:Ze.workingColorSpace,Te=W.isMeshStandardMaterial||W.isMeshLambertMaterial&&!W.envMap||W.isMeshPhongMaterial&&!W.envMap,Be=C.get(W.envMap||Pe,Te),Ve=W.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,at=!!Y.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),De=!!Y.morphAttributes.position,it=!!Y.morphAttributes.normal,Wt=!!Y.morphAttributes.color,At=ci;W.toneMapped&&(K===null||K.isXRRenderTarget===!0)&&(At=R.toneMapping);let bt=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,_n=bt!==void 0?bt.length:0,Le=He.get(W),Pn=v.state.lights;if(Vt===!0&&(ti===!0||A!==$)){let Dt=A===$&&W.id===G;j.setState(W,A,Dt)}let ft=!1,Qs=!1;W.version===Le.__version?Le.needsLights&&Le.lightsStateVersion!==Pn.state.version||X.isBatchedMesh&&Le.batching===!1||!X.isBatchedMesh&&Le.batching===!0||X.isBatchedMesh&&Le.batchingColor===!0&&X._colorsTexture===null||X.isBatchedMesh&&Le.batchingColor===!1&&X._colorsTexture!==null||X.isInstancedMesh&&Le.instancing===!1||!X.isInstancedMesh&&Le.instancing===!0||X.isSkinnedMesh&&Le.skinning===!1||!X.isSkinnedMesh&&Le.skinning===!0||X.isInstancedMesh&&Le.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&Le.instancingColor===!1&&X.instanceColor!==null||X.isInstancedMesh&&Le.instancingMorph===!0&&X.morphTexture===null||X.isInstancedMesh&&Le.instancingMorph===!1&&X.morphTexture!==null||Le.envMap!==Be||W.fog===!0&&Le.fog!==ye||Le.numClippingPlanes!==void 0&&(Le.numClippingPlanes!==j.numPlanes||Le.numIntersection!==j.numIntersection)||Le.vertexAlphas!==Ve||Le.vertexTangents!==at||Le.morphTargets!==De||Le.morphNormals!==it||Le.morphColors!==Wt||Le.morphTargetsCount!==_n||Le.numLightProbeGrids!==Cp(v.state.lightProbeGridArray)?ft=!0:(Le.outputColorSpace!==ve||Le.toneMapping!==At)&&(Qs=!0):(ft=!0,Le.__version=W.version);let yn=Le.currentProgram;(ft===!0||Qs===!0)&&(yn=Qs===!0?cx(W,O,X,ve,At):ra(W,O,X),L&&W.isNodeMaterial&&L.onUpdateProgram(W,yn,Le));let Bl=!1,Cs=!1,er=!1,ht=yn.getUniforms(),cn=Le.uniforms;if(xe.useProgram(yn.program)&&(Bl=!0,Cs=!0,er=!0),W.id!==G&&(G=W.id,Cs=!0),Bl||$!==A){xe.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),ht.setValue(z,"projectionMatrix",A.projectionMatrix),ht.setValue(z,"viewMatrix",A.matrixWorldInverse);let tn=ht.map.cameraPosition;tn!==void 0&&tn.setValue(z,pi.setFromMatrixPosition(A.matrixWorld)),Ot.logarithmicDepthBuffer&&ht.setValue(z,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&ht.setValue(z,"isOrthographic",A.isOrthographicCamera===!0),$!==A&&($=A,Cs=!0,er=!0)}if(Le.needsLights&&(Pn.state.sunShadowMap.length>0&&ht.setValue(z,"sunShadowMap",Pn.state.sunShadowMap,Xe),Pn.state.directionalShadowMap.length>0&&ht.setValue(z,"directionalShadowMap",Pn.state.directionalShadowMap,Xe),Pn.state.spotShadowMap.length>0&&ht.setValue(z,"spotShadowMap",Pn.state.spotShadowMap,Xe),Pn.state.pointShadowMap.length>0&&ht.setValue(z,"pointShadowMap",Pn.state.pointShadowMap,Xe)),X.isSkinnedMesh){ht.setOptional(z,X,"bindMatrix"),ht.setOptional(z,X,"bindMatrixInverse");let Dt=X.skeleton;Dt&&(Dt.boneTexture===null&&Dt.computeBoneTexture(),ht.setValue(z,"boneTexture",Dt.boneTexture,Xe))}X.isBatchedMesh&&(ht.setOptional(z,X,"batchingTexture"),ht.setValue(z,"batchingTexture",X._matricesTexture,Xe),ht.setOptional(z,X,"batchingIdTexture"),ht.setValue(z,"batchingIdTexture",X._indirectTexture,Xe),ht.setOptional(z,X,"batchingColorTexture"),X._colorsTexture!==null&&ht.setValue(z,"batchingColorTexture",X._colorsTexture,Xe));let gi=Y.morphAttributes;if((gi.position!==void 0||gi.normal!==void 0||gi.color!==void 0)&&N.update(X,Y,yn),(Cs||Le.receiveShadow!==X.receiveShadow)&&(Le.receiveShadow=X.receiveShadow,ht.setValue(z,"receiveShadow",X.receiveShadow)),(W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial)&&W.envMap===null&&O.environment!==null&&(cn.envMapIntensity.value=O.environmentIntensity),cn.dfgLUT!==void 0&&(cn.dfgLUT.value=gb()),Cs){if(ht.setValue(z,"toneMappingExposure",R.toneMappingExposure),Le.needsLights&&ux(cn,er),ye&&W.fog===!0&&de.refreshFogUniforms(cn,ye),de.refreshMaterialUniforms(cn,W,he,Re,v.state.transmissionRenderTarget[A.id]),Le.needsLights&&Le.numLightProbeGrids>0){let Dt=M,tn=0;for(let Pi of v.state.lightProbeGridArray)Pi.texture!==null&&(Dt.textures[tn]=Pi.texture,Dt.min[tn]=Pi.boundingBox.min,Dt.max[tn]=Pi.boundingBox.max,Dt.resolution[tn]=Pi.resolution,Dt.intensity[tn]=Pi.intensity,tn++);for(let Pi in Dt)Dt[Pi].length=tn;cn.probesSH.value=Dt.textures,cn.probesMin.value=Dt.min,cn.probesMax.value=Dt.max,cn.probesResolution.value=Dt.resolution,cn.probesIntensity.value=Dt.intensity}No.upload(z,Ip(Le),cn,Xe)}if(W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(No.upload(z,Ip(Le),cn,Xe),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&ht.setValue(z,"center",X.center),ht.setValue(z,"modelViewMatrix",X.modelViewMatrix),ht.setValue(z,"normalMatrix",X.normalMatrix),ht.setValue(z,"modelMatrix",X.matrixWorld),W.uniformsGroups!==void 0){let Dt=W.uniformsGroups;for(let tn=0,Pi=Dt.length;tn<Pi;tn++){let Dp=Dt[tn];Se.update(Dp,yn),Se.bind(Dp,yn)}}return yn}function ux(A,O){A.ambientLightColor.needsUpdate=O,A.sunLights.needsUpdate=O,A.sunLightShadows.needsUpdate=O,A.directionalLights.needsUpdate=O,A.directionalLightShadows.needsUpdate=O,A.pointLights.needsUpdate=O,A.pointLightShadows.needsUpdate=O,A.spotLights.needsUpdate=O,A.spotLightShadows.needsUpdate=O,A.rectAreaLights.needsUpdate=O,A.hemisphereLights.needsUpdate=O}function dx(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return k},this.getActiveMipmapLevel=function(){return H},this.getRenderTarget=function(){return K},this.setRenderTargetTextures=function(A,O,Y){let W=He.get(A);W.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,W.__autoAllocateDepthBuffer===!1&&(W.__useRenderToTexture=!1),He.get(A.texture).__webglTexture=O,He.get(A.depthTexture).__webglTexture=W.__autoAllocateDepthBuffer?void 0:Y,W.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,O){let Y=He.get(A);Y.__webglFramebuffer=O,Y.__useDefaultFramebuffer=O===void 0},this.setRenderTarget=function(A,O=0,Y=0){K=A,k=O,H=Y;let W=null,X=!1,ye=!1;if(A){let ve=He.get(A);if(ve.__useDefaultFramebuffer!==void 0){xe.bindFramebuffer(z.FRAMEBUFFER,ve.__webglFramebuffer),re.copy(A.viewport),ge.copy(A.scissor),ae=A.scissorTest,xe.viewport(re),xe.scissor(ge),xe.setScissorTest(ae),G=-1;return}else if(ve.__webglFramebuffer===void 0)Xe.setupRenderTarget(A);else if(ve.__hasExternalTextures)Xe.rebindTextures(A,He.get(A.texture).__webglTexture,He.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let Ve=A.depthTexture;if(ve.__boundDepthTexture!==Ve){if(Ve!==null&&He.has(Ve)&&(A.width!==Ve.image.width||A.height!==Ve.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Xe.setupDepthRenderbuffer(A)}}let Te=A.texture;(Te.isData3DTexture||Te.isDataArrayTexture||Te.isCompressedArrayTexture)&&(ye=!0);let Be=He.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(Be[O])?W=Be[O][Y]:W=Be[O],X=!0):A.samples>0&&Xe.useMultisampledRTT(A)===!1?W=He.get(A).__webglMultisampledFramebuffer:Array.isArray(Be)?W=Be[Y]:W=Be,re.copy(A.viewport),ge.copy(A.scissor),ae=A.scissorTest}else re.copy(Ue).multiplyScalar(he).round(),ge.copy(ot).multiplyScalar(he).round(),ae=xt;if(Y!==0&&(W=P),xe.bindFramebuffer(z.FRAMEBUFFER,W)&&xe.drawBuffers(A,W),xe.viewport(re),xe.scissor(ge),xe.setScissorTest(ae),X){let ve=He.get(A.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+O,ve.__webglTexture,Y)}else if(ye){let ve=O;for(let Te=0;Te<A.textures.length;Te++){let Be=He.get(A.textures[Te]);z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0+Te,Be.__webglTexture,Y,ve)}}else if(A!==null&&Y!==0){let ve=He.get(A.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,ve.__webglTexture,Y)}G=-1};function Lp(A){let O=He.get(A);return(O.__readFormat!==A.format||O.__readType!==A.type)&&(O.__readFormat=A.format,O.__readType=A.type,O.__formatReadable=Ot.textureFormatReadable(A.format),O.__typeReadable=Ot.textureTypeReadable(A.type)),O}this.readRenderTargetPixels=function(A,O,Y,W,X,ye,Pe,ve=0){if(!(A&&A.isWebGLRenderTarget)){ze("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Te=He.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Pe!==void 0&&(Te=Te[Pe]),Array.isArray(Te)&&(Te=Te[0]),Te){let Be=xe.getBoundFramebuffer(z.READ_FRAMEBUFFER);xe.bindFramebuffer(z.READ_FRAMEBUFFER,Te);try{let Ve=A.textures[ve],at=Ve.format,De=Ve.type;A.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+ve);let it=Lp(Ve);if(it.__formatReadable===!1){ze("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(it.__typeReadable===!1){ze("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=A.width-W&&Y>=0&&Y<=A.height-X&&z.readPixels(O,Y,W,X,le.convert(at),le.convert(De),ye)}finally{xe.bindFramebuffer(z.READ_FRAMEBUFFER,Be)}}},this.readRenderTargetPixelsAsync=async function(A,O,Y,W,X,ye,Pe,ve=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Te=He.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Pe!==void 0&&(Te=Te[Pe]),Array.isArray(Te)&&(Te=Te[0]),Te)if(O>=0&&O<=A.width-W&&Y>=0&&Y<=A.height-X){let Be=xe.getBoundFramebuffer(z.READ_FRAMEBUFFER);xe.bindFramebuffer(z.READ_FRAMEBUFFER,Te);let Ve=A.textures[ve],at=Ve.format,De=Ve.type;A.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+ve);let it=Lp(Ve);if(it.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(it.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Wt=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,Wt),z.bufferData(z.PIXEL_PACK_BUFFER,ye.byteLength,z.STREAM_READ),z.readPixels(O,Y,W,X,le.convert(at),le.convert(De),0),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),xe.bindFramebuffer(z.READ_FRAMEBUFFER,Be);let At=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await f0(z,At,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,Wt),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,ye),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),z.deleteBuffer(Wt),z.deleteSync(At),ye}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,O=null,Y=0){let W=Math.pow(2,-Y),X=Math.floor(A.image.width*W),ye=Math.floor(A.image.height*W),Pe=O!==null?O.x:0,ve=O!==null?O.y:0;Xe.setTexture2D(A,0),xe.activeTexture(z.TEXTURE0),z.copyTexSubImage2D(z.TEXTURE_2D,Y,0,0,Pe,ve,X,ye),xe.unbindTexture()},this.copyTextureToTexture=function(A,O,Y=null,W=null,X=0,ye=0){let Pe,ve,Te,Be,Ve,at,De,it,Wt,At=A.isCompressedTexture?A.mipmaps[ye]:A.image;if(Y!==null)Pe=Y.max.x-Y.min.x,ve=Y.max.y-Y.min.y,Te=Y.isBox3?Y.max.z-Y.min.z:1,Be=Y.min.x,Ve=Y.min.y,at=Y.isBox3?Y.min.z:0;else{let ht=Math.pow(2,-X);Pe=Math.floor(A.width*ht),ve=Math.floor(A.height*ht),A.isDataArrayTexture?Te=At.depth:A.isData3DTexture?Te=Math.floor(At.depth*ht):Te=1,Be=0,Ve=0,at=0}W!==null?(De=W.x,it=W.y,Wt=W.z):(De=0,it=0,Wt=0);let bt=le.convert(O.format),_n=le.convert(O.type),Le;O.isData3DTexture?(Xe.setTexture3D(O,0),Le=z.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(Xe.setTexture2DArray(O,0),Le=z.TEXTURE_2D_ARRAY):(Xe.setTexture2D(O,0),Le=z.TEXTURE_2D),xe.activeTexture(z.TEXTURE0),xe.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,O.flipY),xe.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),xe.pixelStorei(z.UNPACK_ALIGNMENT,O.unpackAlignment);let Pn=xe.getParameter(z.UNPACK_ROW_LENGTH),ft=xe.getParameter(z.UNPACK_IMAGE_HEIGHT),Qs=xe.getParameter(z.UNPACK_SKIP_PIXELS),yn=xe.getParameter(z.UNPACK_SKIP_ROWS),Bl=xe.getParameter(z.UNPACK_SKIP_IMAGES);xe.pixelStorei(z.UNPACK_ROW_LENGTH,At.width),xe.pixelStorei(z.UNPACK_IMAGE_HEIGHT,At.height),xe.pixelStorei(z.UNPACK_SKIP_PIXELS,Be),xe.pixelStorei(z.UNPACK_SKIP_ROWS,Ve),xe.pixelStorei(z.UNPACK_SKIP_IMAGES,at);let Cs=A.isDataArrayTexture||A.isData3DTexture,er=O.isDataArrayTexture||O.isData3DTexture;if(A.isDepthTexture){let ht=He.get(A),cn=He.get(O),gi=He.get(ht.__renderTarget),Dt=He.get(cn.__renderTarget);xe.bindFramebuffer(z.READ_FRAMEBUFFER,gi.__webglFramebuffer),xe.bindFramebuffer(z.DRAW_FRAMEBUFFER,Dt.__webglFramebuffer);for(let tn=0;tn<Te;tn++)Cs&&(z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,He.get(A).__webglTexture,X,at+tn),z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,He.get(O).__webglTexture,ye,Wt+tn)),z.blitFramebuffer(Be,Ve,Be+Pe,Ve+ve,De,it,De+Pe,it+ve,z.DEPTH_BUFFER_BIT,z.NEAREST);xe.bindFramebuffer(z.READ_FRAMEBUFFER,null),xe.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else if(X!==0||A.isRenderTargetTexture||He.has(A)){let ht=He.get(A),cn=He.get(O);xe.bindFramebuffer(z.READ_FRAMEBUFFER,F),xe.bindFramebuffer(z.DRAW_FRAMEBUFFER,B);for(let gi=0;gi<Te;gi++)Cs?z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,ht.__webglTexture,X,at+gi):z.framebufferTexture2D(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,ht.__webglTexture,X),er?z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,cn.__webglTexture,ye,Wt+gi):z.framebufferTexture2D(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,cn.__webglTexture,ye),X!==0?z.blitFramebuffer(Be,Ve,Be+Pe,Ve+ve,De,it,De+Pe,it+ve,z.COLOR_BUFFER_BIT,z.NEAREST):er?z.copyTexSubImage3D(Le,ye,De,it,Wt+gi,Be,Ve,Pe,ve):z.copyTexSubImage2D(Le,ye,De,it,Be,Ve,Pe,ve);xe.bindFramebuffer(z.READ_FRAMEBUFFER,null),xe.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else er?A.isDataTexture||A.isData3DTexture?z.texSubImage3D(Le,ye,De,it,Wt,Pe,ve,Te,bt,_n,At.data):O.isCompressedArrayTexture?z.compressedTexSubImage3D(Le,ye,De,it,Wt,At.width,At.height,Te,bt,At.data):z.texSubImage3D(Le,ye,De,it,Wt,Pe,ve,Te,bt,_n,At):A.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,ye,De,it,Pe,ve,bt,_n,At.data):A.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,ye,De,it,At.width,At.height,bt,At.data):z.texSubImage2D(z.TEXTURE_2D,ye,De,it,Pe,ve,bt,_n,At);xe.pixelStorei(z.UNPACK_ROW_LENGTH,Pn),xe.pixelStorei(z.UNPACK_IMAGE_HEIGHT,ft),xe.pixelStorei(z.UNPACK_SKIP_PIXELS,Qs),xe.pixelStorei(z.UNPACK_SKIP_ROWS,yn),xe.pixelStorei(z.UNPACK_SKIP_IMAGES,Bl),ye===0&&O.generateMipmaps===!0&&O.mipmapsAutoUpdate===!0&&z.generateMipmap(Le),xe.unbindTexture()},this.initRenderTarget=function(A){He.get(A).__webglFramebuffer===void 0&&Xe.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?Xe.setTextureCube(A,0):A.isData3DTexture?Xe.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?Xe.setTexture2DArray(A,0):Xe.setTexture2D(A,0),xe.unbindTexture()},this.resetState=function(){k=0,H=0,K=null,xe.reset(),Me.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return oi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Ze._getDrawingBufferColorSpace(e),t.unpackColorSpace=Ze._getUnpackColorSpace()}};function Gs(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,l=new Et;l.morphTargetsRelative=a;let c=0;for(let h=0;h<i.length;++h){let u=i[h],d=0,f=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let m in u.attributes){if(!n.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+m+'" attribute exists among all geometries, or in none of them.'),null;r[m]===void 0&&(r[m]=[]),r[m].push(u.attributes[m]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let m in u.morphAttributes){if(!s.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(u.morphAttributes[m].length!==i[0].morphAttributes[m].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+m+'" morph attribute.'),null;o[m]===void 0&&(o[m]=[]),o[m].push(u.morphAttributes[m]),f++}if(f!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(e){let m;if(t)m=u.index.count;else if(u.attributes.position!==void 0)m=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,m,h),c+=m}}if(t){let h=0,u=[];for(let d=0;d<i.length;++d){let f=i[d].index;for(let m=0;m<f.count;++m)u.push(f.getX(m)+h);h+=i[d].attributes.position.count}l.setIndex(u)}for(let h in r){let u=J0(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let d=0;d<u;++d){let f=[];for(let y=0;y<o[h].length;++y)f.push(o[h][y][d]);let m=J0(f);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(m)}}}return l}function J0(i){let e,t,n,s=-1,r=0;for(let c=0;c<i.length;++c){let h=i[c];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let u=h.isInterleavedBufferAttribute?bn:h.gpuType;if(s===-1&&(s=u),s!==u)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}let o=new e(r),a=new hn(o,t,n),l=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute){let u=l/t;for(let d=0,f=h.count;d<f;d++)for(let m=0;m<t;m++){let y=h.getComponent(d,m);a.setComponent(d+u,m,y)}}else o.set(h.array,l);l+=h.count*t}return s!==void 0&&(a.gpuType=s),a}var _b=new Float64Array(1),u1=new Int32Array(_b.buffer);function Jd(i,e){if(e===wd)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===Do||e===ul){let t=i.getIndex();if(t===null){let r=[],o=i.getAttribute("position");if(o!==void 0){for(let a=0;a<o.count;a++)r.push(a);i.setIndex(r),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=t.count-2,s=[];if(e===Do)for(let r=1;r<=n;r++)s.push(t.getX(0)),s.push(t.getX(r)),s.push(t.getX(r+1));else for(let r=0;r<n;r++)r%2===0?(s.push(t.getX(r)),s.push(t.getX(r+1)),s.push(t.getX(r+2))):(s.push(t.getX(r+2)),s.push(t.getX(r+1)),s.push(t.getX(r)));return s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),i.setIndex(s),i.clearGroups(),i}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}function j0(i){let e=new Map,t=new Map,n=i.clone();return Q0(i,n,function(s,r){e.set(r,s),t.set(s,r)}),n.traverse(function(s){if(!s.isSkinnedMesh)return;let r=s,o=e.get(s),a=o.skeleton.bones;r.skeleton=o.skeleton.clone(),r.bindMatrix.copy(o.bindMatrix),r.skeleton.bones=a.map(function(l){return t.get(l)}),r.bind(r.skeleton,r.bindMatrix)}),n}function Q0(i,e,t){t(i,e);for(let n=0;n<i.children.length;n++)Q0(i.children[n],e.children[n],t)}var qh=class extends Oi{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new rf(t)}),this.register(function(t){return new of(t)}),this.register(function(t){return new af(t)}),this.register(function(t){return new gf(t)}),this.register(function(t){return new xf(t)}),this.register(function(t){return new _f(t)}),this.register(function(t){return new cf(t)}),this.register(function(t){return new hf(t)}),this.register(function(t){return new uf(t)}),this.register(function(t){return new df(t)}),this.register(function(t){return new sf(t)}),this.register(function(t){return new ff(t)}),this.register(function(t){return new lf(t)}),this.register(function(t){return new mf(t)}),this.register(function(t){return new pf(t)}),this.register(function(t){return new tf(t)}),this.register(function(t){return new Yh(t,tt.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new Yh(t,tt.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new yf(t)})}load(e,t,n,s){let r=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let c=ms.extractUrlBase(e);o=ms.resolveURL(c,this.path)}else o=ms.extractUrlBase(e);this.manager.itemStart(e);let a=function(c){s?s(c):console.error(c),r.manager.itemError(e),r.manager.itemEnd(e)},l=new To(this.manager);l.setPriority(this.priority),l.setCache(this.cache),l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{r.parse(c,o,function(h){t(h),r.manager.itemEnd(e)},a)}catch(h){a(h)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,s){let r,o={},a={},l=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===sg){try{o[tt.KHR_BINARY_GLTF]=new vf(e)}catch(u){s&&s(u);return}r=JSON.parse(o[tt.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new Af(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let u=this.pluginCallbacks[h](c);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[u.name]=u,o[u.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){let u=r.extensionsUsed[h],d=r.extensionsRequired||[];switch(u){case tt.KHR_MATERIALS_UNLIT:o[u]=new nf;break;case tt.KHR_DRACO_MESH_COMPRESSION:o[u]=new Mf(r,this.dracoLoader);break;case tt.KHR_TEXTURE_TRANSFORM:o[u]=new Sf;break;case tt.KHR_MESH_QUANTIZATION:o[u]=new bf;break;default:d.indexOf(u)>=0&&a[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}c.setExtensions(o),c.setPlugins(a),c.parse(n,s)}parseAsync(e,t){let n=this;return new Promise(function(s,r){n.parse(e,t,s,r)})}};function yb(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}function kt(i,e,t){let n=i.json.materials[e];return n.extensions&&n.extensions[t]?n.extensions[t]:null}var tt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},tf=class{constructor(e){this.parser=e,this.name=tt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,s=t.length;n<s;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,s=t.cache.get(n);if(s)return s;let r=t.json,l=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],c,h=new me(16777215);l.color!==void 0&&h.setRGB(l.color[0],l.color[1],l.color[2],Dn);let u=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new yr(h),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new Wa(h),c.distance=u;break;case"spot":c=new Va(h),c.distance=u,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),Wi(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),s=Promise.resolve(c),t.cache.add(n,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(l){return n._getNodeRef(t.cache,a,l)})}},nf=class{constructor(){this.name=tt.KHR_MATERIALS_UNLIT}getMaterialType(){return Tt}extendParams(e,t,n){let s=[];e.color=new me(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],Dn),e.opacity=o[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(e,"map",r.baseColorTexture,Mt))}return Promise.all(s)}},sf=class{constructor(e){this.parser=e,this.name=tt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=kt(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},rf=class{constructor(e){this.parser=e,this.name=tt.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return kt(this.parser,e,this.name)!==null?Fn:null}extendMaterialParams(e,t){let n=kt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatMap",n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(s.push(this.parser.assignTexture(t,"clearcoatNormalMap",n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let r=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new ue(r,r)}return Promise.all(s)}},of=class{constructor(e){this.parser=e,this.name=tt.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return kt(this.parser,e,this.name)!==null?Fn:null}extendMaterialParams(e,t){let n=kt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return t.diffuseRoughness=n.diffuseRoughnessFactor!==void 0?n.diffuseRoughnessFactor:0,n.diffuseRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"diffuseRoughnessMap",n.diffuseRoughnessTexture)),Promise.all(s)}},af=class{constructor(e){this.parser=e,this.name=tt.KHR_MATERIALS_DISPERSION}getMaterialType(e){return kt(this.parser,e,this.name)!==null?Fn:null}extendMaterialParams(e,t){let n=kt(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion!==void 0?n.dispersion:0),Promise.resolve()}},lf=class{constructor(e){this.parser=e,this.name=tt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return kt(this.parser,e,this.name)!==null?Fn:null}extendMaterialParams(e,t){let n=kt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceMap",n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceThicknessMap",n.iridescenceThicknessTexture)),Promise.all(s)}},cf=class{constructor(e){this.parser=e,this.name=tt.KHR_MATERIALS_SHEEN}getMaterialType(e){return kt(this.parser,e,this.name)!==null?Fn:null}extendMaterialParams(e,t){let n=kt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];if(t.sheenColor=new me(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){let r=n.sheenColorFactor;t.sheenColor.setRGB(r[0],r[1],r[2],Dn)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenColorMap",n.sheenColorTexture,Mt)),n.sheenRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenRoughnessMap",n.sheenRoughnessTexture)),Promise.all(s)}},hf=class{constructor(e){this.parser=e,this.name=tt.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return kt(this.parser,e,this.name)!==null?Fn:null}extendMaterialParams(e,t){let n=kt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&s.push(this.parser.assignTexture(t,"transmissionMap",n.transmissionTexture)),Promise.all(s)}},uf=class{constructor(e){this.parser=e,this.name=tt.KHR_MATERIALS_VOLUME}getMaterialType(e){return kt(this.parser,e,this.name)!==null?Fn:null}extendMaterialParams(e,t){let n=kt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];t.thickness=n.thicknessFactor!==void 0?n.thicknessFactor:0,n.thicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"thicknessMap",n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;let r=n.attenuationColor||[1,1,1];return t.attenuationColor=new me().setRGB(r[0],r[1],r[2],Dn),Promise.all(s)}},df=class{constructor(e){this.parser=e,this.name=tt.KHR_MATERIALS_IOR}getMaterialType(e){return kt(this.parser,e,this.name)!==null?Fn:null}extendMaterialParams(e,t){let n=kt(this.parser,e,this.name);return n===null||(t.ior=n.ior!==void 0?n.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},ff=class{constructor(e){this.parser=e,this.name=tt.KHR_MATERIALS_SPECULAR}getMaterialType(e){return kt(this.parser,e,this.name)!==null?Fn:null}extendMaterialParams(e,t){let n=kt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];t.specularIntensity=n.specularFactor!==void 0?n.specularFactor:1,n.specularTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularIntensityMap",n.specularTexture));let r=n.specularColorFactor||[1,1,1];return t.specularColor=new me().setRGB(r[0],r[1],r[2],Dn),n.specularColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularColorMap",n.specularColorTexture,Mt)),Promise.all(s)}},pf=class{constructor(e){this.parser=e,this.name=tt.EXT_MATERIALS_BUMP}getMaterialType(e){return kt(this.parser,e,this.name)!==null?Fn:null}extendMaterialParams(e,t){let n=kt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return t.bumpScale=n.bumpFactor!==void 0?n.bumpFactor:1,n.bumpTexture!==void 0&&s.push(this.parser.assignTexture(t,"bumpMap",n.bumpTexture)),Promise.all(s)}},mf=class{constructor(e){this.parser=e,this.name=tt.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return kt(this.parser,e,this.name)!==null?Fn:null}extendMaterialParams(e,t){let n=kt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&s.push(this.parser.assignTexture(t,"anisotropyMap",n.anisotropyTexture)),Promise.all(s)}},gf=class{constructor(e){this.parser=e,this.name=tt.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,s=n.textures[e];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}},xf=class{constructor(e){this.parser=e,this.name=tt.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],l=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return n.loadTextureImage(e,o.source,l)}},_f=class{constructor(e){this.parser=e,this.name=tt.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],l=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return n.loadTextureImage(e,o.source,l)}},Yh=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){let l=s.byteOffset||0,c=s.byteLength||0,h=s.count,u=s.byteStride,d=new Uint8Array(a,l,c);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(h,u,d,s.mode,s.filter).then(function(f){return f.buffer}):o.ready.then(function(){let f=new ArrayBuffer(h*u);return o.decodeGltfBuffer(new Uint8Array(f),h,u,d,s.mode,s.filter),f})})}else return null}},yf=class{constructor(e){this.name=tt.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let s=t.meshes[n.mesh];for(let c of s.primitives)if(c.mode!==ui.TRIANGLES&&c.mode!==ui.TRIANGLE_STRIP&&c.mode!==ui.TRIANGLE_FAN&&c.mode!==void 0)return null;let o=n.extensions[this.name].attributes,a=[],l={};for(let c in o)a.push(this.parser.getDependency("accessor",o[c]).then(h=>(l[c]=h,l[c])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(c=>{let h=c.pop(),u=h.isGroup?h.children:[h],d=c[0].count,f=[];for(let m of u){let y=new Ce,g=new D,x=new $t,E=new D(1,1,1),b=new pr(m.geometry,m.material,d);for(let _=0;_<d;_++)l.TRANSLATION&&g.fromBufferAttribute(l.TRANSLATION,_),l.ROTATION&&x.fromBufferAttribute(l.ROTATION,_),l.SCALE&&E.fromBufferAttribute(l.SCALE,_),b.setMatrixAt(_,y.compose(g,x,E));let M=null;for(let _ in l)if(_==="_COLOR_0"){let v=l[_];b.instanceColor=new os(v.array,v.itemSize,v.normalized)}else if(_!=="TRANSLATION"&&_!=="ROTATION"&&_!=="SCALE"){if(M===null){let p=b.geometry;M=new Et,M.name=p.name;for(let S in p.attributes)M.setAttribute(S,p.attributes[S]);for(let S in p.morphAttributes)M.morphAttributes[S]=p.morphAttributes[S];p.index!==null&&M.setIndex(p.index),M.morphTargetsRelative=p.morphTargetsRelative;for(let S of p.groups)M.addGroup(S.start,S.count,S.materialIndex);p.boundingBox!==null&&(M.boundingBox=p.boundingBox.clone()),p.boundingSphere!==null&&(M.boundingSphere=p.boundingSphere.clone()),M.drawRange.start=p.drawRange.start,M.drawRange.count=p.drawRange.count,M.userData=Object.assign({},p.userData),b.geometry=M}let v=l[_];M.setAttribute(_,new os(v.array,v.itemSize,v.normalized))}qt.prototype.copy.call(b,m),this.parser.assignFinalMaterial(b),f.push(b)}return h.isGroup?(h.clear(),h.add(...f),h):f[0]}))}},sg="glTF",gl=12,eg={JSON:1313821514,BIN:5130562},vf=class{constructor(e){this.name=tt.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,gl),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==sg)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-gl,r=new DataView(e,gl),o=0;for(;o<s;){let a=r.getUint32(o,!0);o+=4;let l=r.getUint32(o,!0);if(o+=4,l===eg.JSON){let c=new Uint8Array(e,gl+o,a);this.content=n.decode(c)}else if(l===eg.BIN){let c=gl+o;this.body=e.slice(c,c+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},Mf=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=tt.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},l={},c={};for(let h in o){let u=Tf[h]||h.toLowerCase();a[u]=o[h]}for(let h in e.attributes){let u=Tf[h]||h.toLowerCase();if(o[h]!==void 0){let d=n.accessors[e.attributes[h]],f=Bo[d.componentType];c[u]=f.name,l[u]=d.normalized===!0}}return t.getDependency("bufferView",r).then(function(h){return new Promise(function(u,d){s.decodeDracoFile(h,function(f){for(let m in f.attributes){let y=f.attributes[m],g=l[m];g!==void 0&&(y.normalized=g)}u(f)},a,c,Dn,d)})})}},Sf=class{constructor(){this.name=tt.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let n=Math.cos(e.rotation),s=Math.sin(e.rotation);e.matrix.set(e.repeat.x*n,e.repeat.y*s,e.offset.x,-e.repeat.x*s,e.repeat.y*n,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},bf=class{constructor(){this.name=tt.KHR_MESH_QUANTIZATION}},$h=class extends Ui{constructor(e,t,n,s){super(e,t,n,s)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let o=0;o!==s;o++)t[o]=n[r+o];return t}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=a*2,c=a*3,h=s-t,u=(n-t)/h,d=u*u,f=d*u,m=e*c,y=m-c,g=-2*f+3*d,x=f-d,E=1-g,b=x-d+u;for(let M=0;M!==a;M++){let _=o[y+M+a],v=o[y+M+l]*h,p=o[m+M+a],S=o[m+M]*h;r[M]=E*_+b*v+g*p+x*S}return r}},vb=new $t,Ef=class extends $h{interpolate_(e,t,n,s){let r=super.interpolate_(e,t,n,s);return vb.fromArray(r).normalize().toArray(r),r}},ui={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},Bo={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},tg={9728:Rt,9729:Kt,9984:Po,9985:Zc,9986:il,9987:zi},ng={33071:zn,33648:lo,10497:Mi},jd={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Tf={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Vs={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},Mb={CUBICSPLINE:void 0,LINEAR:cr,STEP:lr},Qd={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function Sb(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new cs({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Bi})),i.DefaultMaterial}function wr(i,e,t){for(let n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Wi(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function bb(i,e,t){let n=!1,s=!1,r=!1;for(let c=0,h=e.length;c<h;c++){let u=e[c];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(s=!0),u.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);let o=[],a=[],l=[];for(let c=0,h=e.length;c<h;c++){let u=e[c];if(n){let d=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):i.attributes.position;o.push(d)}if(s){let d=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):i.attributes.normal;a.push(d)}if(r){let d=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):i.attributes.color;l.push(d)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l)]).then(function(c){let h=c[0],u=c[1],d=c[2];return n&&(i.morphAttributes.position=h),s&&(i.morphAttributes.normal=u),r&&(i.morphAttributes.color=d),i.morphTargetsRelative=!0,i})}function Eb(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,s=t.length;n<s;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function Tb(i){let e,t=i.extensions&&i.extensions[tt.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+ef(t.attributes):e=i.indices+":"+ef(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)e+=":"+ef(i.targets[n]);return e}function ef(i){let e="",t=Object.keys(i).sort();for(let n=0,s=t.length;n<s;n++)e+=t[n]+":"+i[t[n]]+";";return e}function wf(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function wb(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var Ab=new Ce,Af=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new yb,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed=new Map;let n=!1,s=-1,r=!1,o=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){let a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;let l=a.match(/Version\/(\d+)/);s=n&&l?parseInt(l[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&s<17||r&&o<98?(this.textureLoader=new _r(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new Xa(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new To(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),(this.options.withCredentials||this.options.crossOrigin==="use-credentials")&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){let a={scene:o[0][s.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:s.asset,parser:n,userData:{}};return wr(r,a,s),Wi(a,s),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(a)})).then(function(){for(let l of a.scenes)l.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){let o=t[s].joints;for(let a=0,l=o.length;a<l;a++)e[o[a]].isBone=!0}for(let s=0,r=e.length;s<r;s++){let o=e[s];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let s=n.clone(),r=(o,a)=>{let l=this.associations.get(o);l!=null&&this.associations.set(a,l);for(let[c,h]of o.children.entries())r(h,a.children[c])};return r(n,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let s=e(t[n]);if(s)return s}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let s=0;s<t.length;s++){let r=e(t[s]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,s=this.cache.get(n);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(n,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[tt.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,o){n.load(ms.resolveURL(t.uri,s.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let s=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(e){let t=this,n=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){let o=jd[s.type],a=Bo[s.componentType],l=s.normalized===!0,c=new a(s.count*o);return Promise.resolve(new hn(c,o,l))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(o){let a=o[0],l=jd[s.type],c=Bo[s.componentType],h=c.BYTES_PER_ELEMENT,u=h*l,d=s.byteOffset||0,f=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,m=s.normalized===!0,y,g;if(f&&f!==u){let x=Math.floor(d/f),E="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+x+":"+s.count,b=t.cache.get(E);b||(y=new c(a,x*f,s.count*f/h),b=new dr(y,f/h),t.cache.add(E,b)),g=new Fs(b,l,d%f/h,m)}else a===null?y=new c(s.count*l):y=new c(a,d,s.count*l),g=new hn(y,l,m);if(s.sparse!==void 0){let x=jd.SCALAR,E=Bo[s.sparse.indices.componentType],b=s.sparse.indices.byteOffset||0,M=s.sparse.values.byteOffset||0,_=new E(o[1],b,s.sparse.count*x),v=new c(o[2],M,s.sparse.count*l);a!==null&&(g=new hn(g.array.slice(),g.itemSize,g.normalized)),g.normalized=!1;for(let p=0,S=_.length;p<S;p++){let w=_[p];if(g.setX(w,v[p*l]),l>=2&&g.setY(w,v[p*l+1]),l>=3&&g.setZ(w,v[p*l+2]),l>=4&&g.setW(w,v[p*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}g.normalized=m}return g})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,o=t.images[r],a=this.textureLoader;if(o.uri){let l=n.manager.getHandler(o.uri);l!==null&&(a=l)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){let s=this,r=this.json,o=r.textures[e],a=r.images[t],l=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=o.name||a.name||"",h.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(h.name=a.uri);let d=(r.samplers||{})[o.sampler]||{};return h.magFilter=tg[d.magFilter]||Kt,h.minFilter=tg[d.minFilter]||zi,h.wrapS=ng[d.wrapS]||Mi,h.wrapT=ng[d.wrapT]||Mi,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==Rt&&h.minFilter!==Kt,s.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){let n=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(d=>d.clone());let o=s.images[e],a=self.URL||self.webkitURL,l=o.uri||"",c=!1,h;if(t.isKTX2Loader===!0&&o.bufferView!==void 0)h=n.getDependency("bufferView",o.bufferView).then(function(d){return new Promise(function(f,m){t.parse(d,f,m)})});else{if(o.bufferView!==void 0)l=n.getDependency("bufferView",o.bufferView).then(function(d){c=!0;let f=new Blob([d],{type:o.mimeType});return l=a.createObjectURL(f),l});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");h=Promise.resolve(l).then(function(d){return new Promise(function(f,m){let y=f;t.isImageBitmapLoader===!0&&(y=function(g){let x=new sn(g);x.needsUpdate=!0,f(x)}),t.load(ms.resolveURL(d,r.path),y,void 0,m)})})}let u=h.then(function(d){return c===!0&&a.revokeObjectURL(l),Wi(d,o),d.userData.mimeType=o.mimeType||wb(o.uri),d}).catch(function(d){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),d});return this.sourceCache[e]=u,u}assignTexture(e,t,n,s){let r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[tt.KHR_TEXTURE_TRANSFORM]){let a=n.extensions!==void 0?n.extensions[tt.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let l=r.associations.get(o);o=r.extensions[tt.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,l)}}return s!==void 0&&(o.colorSpace=s),e[t]=o,o})}assignFinalMaterial(e){let t=e.geometry,n=e.material,s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){let a="PointsMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new So,Nn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(a,l)),n=l}else if(e.isLine){let a="LineBasicMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new as,Nn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(a,l)),n=l}if(s||r||o){let a="ClonedMaterial:"+n.uuid+":";s&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let l=this.cache.get(a);l||(l=n.clone(),r&&(l.vertexColors=!0),o&&(l.flatShading=!0),s&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(a,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return cs}loadMaterial(e){let t=this,n=this.json,s=this.extensions,r=n.materials[e],o,a={},l=r.extensions||{},c=[];if(l[tt.KHR_MATERIALS_UNLIT]){let u=s[tt.KHR_MATERIALS_UNLIT];o=u.getMaterialType(),c.push(u.extendParams(a,r,t))}else{let u=r.pbrMetallicRoughness||{};if(a.color=new me(1,1,1),a.opacity=1,Array.isArray(u.baseColorFactor)){let d=u.baseColorFactor;a.color.setRGB(d[0],d[1],d[2],Dn),a.opacity=d[3]}u.baseColorTexture!==void 0&&c.push(t.assignTexture(a,"map",u.baseColorTexture,Mt)),a.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,a.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(a,"metalnessMap",u.metallicRoughnessTexture)),c.push(t.assignTexture(a,"roughnessMap",u.metallicRoughnessTexture))),o=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(e,a)})))}r.doubleSided===!0&&(a.side=It);let h=r.alphaMode||Qd.OPAQUE;if(h===Qd.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,h===Qd.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==Tt&&(c.push(t.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new ue(1,1),r.normalTexture.scale!==void 0)){let u=r.normalTexture.scale;a.normalScale.set(u,u)}if(r.occlusionTexture!==void 0&&o!==Tt&&(c.push(t.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==Tt){let u=r.emissiveFactor;a.emissive=new me().setRGB(u[0],u[1],u[2],Dn)}return r.emissiveTexture!==void 0&&o!==Tt&&c.push(t.assignTexture(a,"emissiveMap",r.emissiveTexture,Mt)),Promise.all(c).then(function(){let u=new o(a);return r.name&&(u.name=r.name),Wi(u,r),t.associations.set(u,{materials:e}),r.extensions&&wr(s,u,r),u})}createUniqueName(e){let t=vt.sanitizeNodeName(e||"");if(this.nodeNamesUsed.has(t)){let n=this.nodeNamesUsed.get(t)+1;return this.nodeNamesUsed.set(t,n),t+"_"+n}else return this.nodeNamesUsed.set(t,0),t}loadGeometries(e){let t=this,n=this.extensions,s=this.primitiveCache;function r(a){return n[tt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(l){return ig(l,a,t)})}let o=[];for(let a=0,l=e.length;a<l;a++){let c=e[a],h=Tb(c),u=s[h];if(u)o.push(u.promise);else{let d;c.extensions&&c.extensions[tt.KHR_DRACO_MESH_COMPRESSION]?d=r(c):d=ig(new Et,c,t),c.mode===ui.TRIANGLE_STRIP?d=d.then(f=>Jd(f,ul)):c.mode===ui.TRIANGLE_FAN&&(d=d.then(f=>Jd(f,Do))),s[h]={primitive:c,promise:d},o.push(d)}}return Promise.all(o)}loadMesh(e){let t=this,n=this.json,s=this.extensions,r=n.meshes[e],o=r.primitives,a=[];for(let l=0,c=o.length;l<c;l++){let h=o[l].material===void 0?Sb(this.cache):this.getDependency("material",o[l].material);a.push(h)}return a.push(t.loadGeometries(o)),Promise.all(a).then(async function(l){let c=l.slice(0,l.length-1),h=l[l.length-1],u=[];for(let f=0,m=h.length;f<m;f++){let y=h[f],g=o[f],x,E=c[f];if(g.mode===ui.TRIANGLES||g.mode===ui.TRIANGLE_STRIP||g.mode===ui.TRIANGLE_FAN||g.mode===void 0){let b=r.isSkinnedMesh===!0,M=y.hasAttribute("skinIndex")&&y.hasAttribute("skinWeight");b&&M===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),x=b&&M?new Ra(y,E):new te(y,E),x.isSkinnedMesh===!0&&x.normalizeSkinWeights()}else if(g.mode===ui.LINES)x=new Bs(y,E);else if(g.mode===ui.LINE_STRIP)x=new mr(y,E);else if(g.mode===ui.LINE_LOOP)x=new Ia(y,E);else if(g.mode===ui.POINTS)x=new Pa(y,E);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+g.mode);Object.keys(x.geometry.morphAttributes).length>0&&Eb(x,r),x.name=t.createUniqueName(r.name||"mesh_"+e),Wi(x,r),g.extensions&&wr(s,x,g),t.assignFinalMaterial(x),u.push(x)}for(let f=0,m=u.length;f<m;f++)t.associations.set(u[f],{meshes:e,primitives:f});if(u.length===1)return r.extensions&&wr(s,u[0],r),u[0];let d=new qe;r.extensions&&wr(s,d,r),t.associations.set(d,{meshes:e});for(let f=0,m=u.length;f<m;f++)d.add(u[f]);return d})}loadCamera(e){let t,n=this.json.cameras[e],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new nn(Bh.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(t=new bi(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Wi(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let s=0,r=t.joints.length;s<r;s++)n.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){let r=s.pop(),o=s,a=[],l=[];for(let c=0,h=o.length;c<h;c++){let u=o[c];if(u){a.push(u);let d=new Ce;r!==null&&d.fromArray(r.array,c*16),l.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new Ca(a,l)})}loadAnimation(e){let t=this.json,n=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,o=[],a=[],l=[],c=[],h=[];for(let u=0,d=s.channels.length;u<d;u++){let f=s.channels[u],m=s.samplers[f.sampler],y=f.target,g=y.node,x=s.parameters!==void 0?s.parameters[m.input]:m.input,E=s.parameters!==void 0?s.parameters[m.output]:m.output;y.node!==void 0&&(o.push(this.getDependency("node",g)),a.push(this.getDependency("accessor",x)),l.push(this.getDependency("accessor",E)),c.push(m),h.push(y))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l),Promise.all(c),Promise.all(h)]).then(function(u){let d=u[0],f=u[1],m=u[2],y=u[3],g=u[4],x=[];for(let b=0,M=d.length;b<M;b++){let _=d[b],v=f[b],p=m[b],S=y[b],w=g[b];if(_===void 0)continue;_.updateMatrix&&_.updateMatrix();let R=n._createAnimationTracks(_,v,p,S,w);if(R)for(let I=0;I<R.length;I++)x.push(R[I])}let E=new ps(r,void 0,x);return Wi(E,s),E})}createNodeMesh(e){let t=this.json,n=this,s=t.nodes[e];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){let o=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let l=0,c=s.weights.length;l<c;l++)a.morphTargetInfluences[l]=s.weights[l]}),o})}loadNode(e){let t=this.json,n=this,s=t.nodes[e],r=n._loadNodeShallow(e),o=[],a=s.children||[];for(let c=0,h=a.length;c<h;c++)o.push(n.getDependency("node",a[c]));let l=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(o),l]).then(function(c){let h=c[0],u=c[1],d=c[2];d!==null&&h.traverse(function(f){f.isSkinnedMesh&&f.bind(d,Ab)});for(let f=0,m=u.length;f<m;f++)h.add(u[f]);if(h.userData.pivot!==void 0&&u.length>0){let f=h.userData.pivot,m=u[0];h.pivot=new D().fromArray(f),h.position.x-=f[0],h.position.y-=f[1],h.position.z-=f[2],m.position.set(0,0,0),delete h.userData.pivot}return h})}_loadNodeShallow(e){let t=this.json,n=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],o=r.name?s.createUniqueName(r.name):"",a=[],l=s._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&a.push(l),r.camera!==void 0&&a.push(s.getDependency("camera",r.camera).then(function(c){return s._getNodeRef(s.cameraCache,r.camera,c)})),s._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){a.push(c)}),this.nodeCache[e]=Promise.all(a).then(function(c){let h;if(r.isBone===!0?h=new vo:c.length>1?h=new qe:c.length===1?h=c[0]:h=new qt,h!==c[0])for(let u=0,d=c.length;u<d;u++)h.add(c[u]);if(r.name&&(h.userData.name=r.name,h.name=o),Wi(h,r),r.extensions&&wr(n,h,r),r.matrix!==void 0){let u=new Ce;u.fromArray(r.matrix),h.applyMatrix4(u)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);if(!s.associations.has(h))s.associations.set(h,{});else if(r.mesh!==void 0&&s.meshCache.refs[r.mesh]>1){let u=s.associations.get(h);s.associations.set(h,{...u})}return s.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],s=this,r=new qe;n.name&&(r.name=s.createUniqueName(n.name)),Wi(r,n),n.extensions&&wr(t,r,n);let o=n.nodes||[],a=[];for(let l=0,c=o.length;l<c;l++)a.push(s.getDependency("node",o[l]));return Promise.all(a).then(function(l){for(let h=0,u=l.length;h<u;h++){let d=l[h];d.parent!==null?r.add(j0(d)):r.add(d)}let c=h=>{let u=new Map;for(let[d,f]of s.associations)(d instanceof Nn||d instanceof sn)&&u.set(d,f);return h.traverse(d=>{let f=s.associations.get(d);f!=null&&u.set(d,f)}),u};return s.associations=c(r),r})}_createAnimationTracks(e,t,n,s,r){let o=[],a=e.name?e.name:e.uuid,l=[];function c(f){f.morphTargetInfluences&&l.push(f.name?f.name:f.uuid)}Vs[r.path]===Vs.weights?(c(e),e.isGroup&&e.children.forEach(c)):l.push(a);let h;switch(Vs[r.path]){case Vs.weights:h=us;break;case Vs.rotation:h=ds;break;case Vs.translation:case Vs.scale:h=zs;break;default:n.itemSize===1?h=us:h=zs;break}let u=s.interpolation!==void 0?Mb[s.interpolation]:cr,d=this._getArrayFromAccessor(n);for(let f=0,m=l.length;f<m;f++){let y=new h(l[f]+"."+Vs[r.path],t.array,d,u);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(y),o.push(y)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=wf(t.constructor),s=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)s[r]=t[r]*n;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let s=this instanceof ds?Ef:$h;return new s(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function Rb(i,e,t){let n=e.attributes,s=new un;if(n.POSITION!==void 0){let a=t.json.accessors[n.POSITION],l=a.min,c=a.max;if(l!==void 0&&c!==void 0){if(s.set(new D(l[0],l[1],l[2]),new D(c[0],c[1],c[2])),a.normalized){let h=wf(Bo[a.componentType]);s.min.multiplyScalar(h),s.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let a=new D,l=new D;for(let c=0,h=r.length;c<h;c++){let u=r[c];if(u.POSITION!==void 0){let d=t.json.accessors[u.POSITION],f=d.min,m=d.max;if(f!==void 0&&m!==void 0){if(l.setX(Math.max(Math.abs(f[0]),Math.abs(m[0]))),l.setY(Math.max(Math.abs(f[1]),Math.abs(m[1]))),l.setZ(Math.max(Math.abs(f[2]),Math.abs(m[2]))),d.normalized){let y=wf(Bo[d.componentType]);l.multiplyScalar(y)}a.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(a)}i.boundingBox=s;let o=new kn;s.getCenter(o.center),o.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=o}function ig(i,e,t){let n=e.attributes,s=[];function r(o,a){return t.getDependency("accessor",o).then(function(l){i.setAttribute(a,l)})}for(let o in n){let a=Tf[o]||o.toLowerCase();a in i.attributes||s.push(r(n[o],a))}if(e.indices!==void 0&&!i.index){let o=t.getDependency("accessor",e.indices).then(function(a){i.setIndex(a)});s.push(o)}return Ze.workingColorSpace!==Dn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${Ze.workingColorSpace}" not supported.`),Wi(i,e),Rb(i,e,t),Promise.all(s).then(function(){return e.targets!==void 0?bb(i,e.targets,t):i})}var zo={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var jn=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},Cb=new bi(-1,1,1,-1,0,1),Rf=class extends Et{constructor(){super(),this.setAttribute("position",new lt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new lt([0,2,0,0,2,0],2))}},Ib=new Rf,Ws=class{constructor(e){this._mesh=new te(Ib,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,Cb)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var ko=class extends jn{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof Qt?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=ys.clone(e.uniforms),this.material=new Qt({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new Ws(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var xl=class extends jn{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let s=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},Kh=class extends jn{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}};var Zh=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new ue);this._width=n.width,this._height=n.height,t=new Xt(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:rn}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new ko(zo),this.copyPass.material.blending=gs,this.timer=new qa}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let s=0,r=this.passes.length;s<r;s++){let o=this.passes[s];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),o.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),o.needsSwap){if(n){let a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}xl!==void 0&&(o instanceof xl?n=!0:o instanceof Kh&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new ue);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var Jh=class extends jn{constructor(e,t,n=null,s=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new me}render(e,t,n){let s=e.autoClear;e.autoClear=!1;let r,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),e.autoClear=s}};var rg={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new me(0)},defaultOpacity:{value:0}},vertexShader:`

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

			vec4 texel = clamp( texture2D( tDiffuse, vUv ), 0.0, 65504.0 ); // clamp to the half float range to prevent NaN, negative and infinite values from propagating

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};var Ho=class i extends jn{constructor(e,t=1,n,s){super(),this.strength=t,this.radius=n,this.threshold=s,this.resolution=e!==void 0?new ue(e.x,e.y):new ue(256,256),this.clearColor=new me(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new Xt(r,o,{type:rn,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){let u=new Xt(r,o,{type:rn,depthBuffer:!1});u.texture.name="UnrealBloomPass.h"+h,u.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(u);let d=new Xt(r,o,{type:rn,depthBuffer:!1});d.texture.name="UnrealBloomPass.v"+h,d.texture.generateMipmaps=!1,this.renderTargetsVertical.push(d),r=Math.round(r/2),o=Math.round(o/2)}let a=rg;this.highPassUniforms=ys.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Qt({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];let l=[6,10,14,18,22];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new ue(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new D(1,1,1),new D(1,1,1),new D(1,1,1),new D(1,1,1),new D(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=ys.clone(zo.uniforms),this.blendMaterial=new Qt({uniforms:this.copyUniforms,vertexShader:zo.vertexShader,fragmentShader:zo.fragmentShader,premultipliedAlpha:!0,blending:$a,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new me,this._oldClearAlpha=1,this._basic=new Tt,this._fsQuad=new Ws(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.materialHighPassFilter.dispose(),this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new ue(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(e,t,n,s,r){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();let o=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this._fsQuad.render(e),a=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(n),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=o}_getSeparableBlurMaterial(e){let t=[],n=e/3;for(let o=0;o<e;o++)t.push(.39894*Math.exp(-.5*o*o/(n*n))/n);let s=[],r=[];for(let o=1;o<e;o+=2){let a=t[o],l=o+1<e?t[o+1]:0,c=a+l;s.push((o*a+(o+1)*l)/c),r.push(c)}return new Qt({defines:{KERNEL_PAIRS:s.length},uniforms:{colorTexture:{value:null},invSize:{value:new ue(.5,.5)},direction:{value:new ue(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:s},gaussianWeights:{value:r}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				#include <common>

				varying vec2 vUv;

				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float centerWeight;
				uniform float gaussianOffsets[KERNEL_PAIRS];
				uniform float gaussianWeights[KERNEL_PAIRS];

				void main() {

					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * centerWeight;

					for ( int i = 0; i < KERNEL_PAIRS; i ++ ) {

						vec2 uvOffset = direction * invSize * gaussianOffsets[ i ];
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += ( sample1 + sample2 ) * gaussianWeights[ i ];

					}

					gl_FragColor = vec4( diffuseSum, 1.0 );

				}`})}_getCompositeMaterial(e){return new Qt({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				varying vec2 vUv;

				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor( const in float factor ) {

					float mirrorFactor = 1.2 - factor;
					return mix( factor, mirrorFactor, bloomRadius );

				}

				void main() {

					// 3.0 for backwards compatibility with previous alpha-based intensity
					vec3 bloom = 3.0 * bloomStrength * (
						lerpBloomFactor( bloomFactors[ 0 ] ) * bloomTintColors[ 0 ] * texture2D( blurTexture1, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 1 ] ) * bloomTintColors[ 1 ] * texture2D( blurTexture2, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 2 ] ) * bloomTintColors[ 2 ] * texture2D( blurTexture3, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 3 ] ) * bloomTintColors[ 3 ] * texture2D( blurTexture4, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 4 ] ) * bloomTintColors[ 4 ] * texture2D( blurTexture5, vUv ).rgb
					);

					float bloomAlpha = max( bloom.r, max( bloom.g, bloom.b ) );
					gl_FragColor = vec4( bloom, bloomAlpha );

				}`})}};Ho.BlurDirectionX=new ue(1,0);Ho.BlurDirectionY=new ue(0,1);var _l={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

			#elif defined( CUSTOM_TONE_MAPPING )

				gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};var jh=class extends jn{constructor(){super(),this.isOutputPass=!0,this.uniforms=ys.clone(_l.uniforms),this.material=new Eo({name:_l.name,uniforms:this.uniforms,vertexShader:_l.vertexShader,fragmentShader:_l.fragmentShader}),this._fsQuad=new Ws(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},Ze.getTransfer(this._outputColorSpace)===dt&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Ka?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Za?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Ja?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===br?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Qa?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===el?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===ja&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var di=[-3.2,0,3.2],Un={v0:12,vMax:25,accel:.25,laneSpeed:20,hopT:.66,hopH:1.3,duckT:.8,ahead:170,taxiT:5,carV:2},Pb=[["sedan",4.3],["hatch",4],["sedan",4.3],["bus",5.3]];function Xi(i){let e=i.seed;return e^=e<<13,e>>>=0,e^=e>>>17,e^=e<<5,e>>>=0,i.seed=e||1,e/4294967296}var og=(i,e)=>Math.floor(Xi(i)*e),Vo=(i,e)=>e[og(i,e.length)];function ag(i,e){let t=Lb(i);return e=e||{},t.goal=e.goal||0,t.tierBase=e.tier||0,e.v0&&(t.v=e.v0),t.pots=0,t.won=!1,t.chaseStart=-1,t.chaseEnd=-1,t.nextChase=e.chaseAt||600,t.chasing=!1,t.goal&&dn(t,{t:"finish",z:t.goal}),t}function Lb(i){return{seed:i>>>0||1,t:0,z:0,v:Un.v0,lane:1,x:0,y:0,hop:0,duck:0,taxi:0,items:[],nextZ:70,id:0,honey:0,hops:0,ducks:0,rides:0,passed:0,grace:0,dead:!1,cause:null,lastHard:!1,sinceTaxi:0,chunks:[],magnet:0,x2:0,shield:0,sincePow:0,pows:0}}var dn=(i,e)=>(e.id=++i.id,i.items.push(e),e),Go=(i,e,t)=>{let[n,s]=Vo(i,Pb.slice(0,Xi(i)<.15?4:3));return dn(i,{t:"car",lane:e,z:t,len:s,name:n,v:Un.carV})},Tn=(i,e,t,n,s)=>{i.pots=(i.pots||0)+n;for(let r=0;r<n;r++)dn(i,{t:"pot",lane:e,z:t+r*2.6,y:s?.9+Math.sin((r+.5)/n*Math.PI)*1:.9})},Db=[["bar",250],["scaff",400],["cart",550],["tuk",700],["scoot",900],["cat",1100]];function Nb(i){let e=Math.min(4,Math.floor(i.z/260)+(i.tierBase||0)),t=i.nextZ,n,s=Math.max(21,i.v*Math.max(.95,1.6-.17*e));if(t>i.chaseEnd&&t>=i.nextChase&&e>=1&&(!i.goal||t+i.v*11<i.goal-40)){i.chaseStart=t+10,i.chaseEnd=i.chaseStart+i.v*9,i.nextChase=i.chaseEnd+800,i.nextZ=t+16,i.lastHard=!1,i.chunks.push("chaseGap");return}let r=t<i.chaseEnd;r&&(s=i.v*2),r?n=["car1","car1","honey"]:i.lastHard?n=["honey","honey","car1"]:i.z<130?n=["honey","honey","car1"]:e===0?n=["honey","car1","pull","hole1","car2"]:e===1?n=["car1","pull","car2","hole1","holeAll","lineAll","weave","honey"]:e===2?n=["car2","pull","car2","holeAll","lineAll","weave","bus","combo","honey"]:n=["car2","pull","weave","weave","holeAll","lineAll","combo","combo","bus","honey"];let o=t+(i.tierBase||0)*300,a=!r&&!i.lastHard&&i.z>=130;if(a){let d=null;for(let[f,m]of Db)o>=m&&(n.push(f),d=f);d&&n.push(d)}let l=Vo(i,n);i.sinceTaxi+=1,i.sincePow+=1,a&&i.z>180&&i.sincePow>11&&Xi(i)<.3&&(l="power"),!r&&e>=1&&i.sinceTaxi>14&&Xi(i)<.35&&(l="taxi");let c=s,h=og(i,3),u=[0,1,2].filter(d=>d!==h);if(l==="honey")Tn(i,h,t,6),c=22;else if(l==="car1")Go(i,h,t+6),Tn(i,Vo(i,u),t,4);else if(l==="pull"){let d=Go(i,Xi(i)<.5?0:2,t+6);d.pull=!0,Tn(i,1,t,4)}else if(l==="car2")Go(i,u[0],t+6),Go(i,u[1],t+6),Tn(i,h,t,4);else if(l==="bus")dn(i,{t:"car",lane:u[0],z:t+7,len:5.3,name:"bus",v:Un.carV}),Go(i,u[1],t+7),Tn(i,h,t+2,5),c=s+4;else if(l==="hole1")dn(i,{t:"hole",lane:h,z:t+6}),Tn(i,h,t+2,4,!0);else if(l==="holeAll"){for(let d of[0,1,2])dn(i,{t:"hole",lane:d,z:t+6});Tn(i,h,t+2,4,!0)}else if(l==="lineAll")dn(i,{t:"line",z:t+6}),Tn(i,h,t+10,3);else if(l==="weave"){let d=h;for(let f=0;f<3;f++){for(let m of[0,1,2])m!==d&&Go(i,m,t+6+f*s);Tn(i,d,t+f*s,3),d=Math.max(0,Math.min(2,d+(Xi(i)<.5?-1:1)))}c=s*3}else if(l==="combo"){for(let d of[0,1,2])dn(i,{t:"hole",lane:d,z:t+6});dn(i,{t:"line",z:t+6+s*1.2}),Tn(i,h,t+2,4,!0),c=s*2.2}else if(l==="taxi")dn(i,{t:"taxi",lane:h,z:t+6,y:1}),i.sinceTaxi=0;else if(l==="power")dn(i,{t:"pow",kind:Vo(i,["magnet","shield","x2"]),lane:h,z:t+6,y:1}),i.sincePow=0,c=22;else if(l==="bar"){if(o>=600&&Xi(i)<.4){for(let d of[0,1,2])dn(i,{t:"hole",skin:"bar",lane:d,z:t+6});l="barAll"}else dn(i,{t:"hole",skin:"bar",lane:h,z:t+6});Tn(i,h,t+2,4,!0)}else if(l==="cat")dn(i,{t:"hole",skin:"cat",lane:h,z:t+6}),Tn(i,h,t+2,4,!0);else if(l==="scaff")dn(i,{t:"line",skin:"scaff",z:t+6}),Tn(i,h,t+10,3);else if(l==="cart"){let d=Xi(i)<.5?-1:1;dn(i,{t:"cross",L:h,z:t+10,x0:d*7.4,x:d*7.4}),Tn(i,Vo(i,u),t+4,4),c=s+4}else if(l==="tuk")dn(i,{t:"car",lane:h,z:t+17,len:2.8,name:"tuk",v:0,onc:!0}),Tn(i,Vo(i,u),t+4,4),c=s+11;else if(l==="scoot"){let d=Xi(i)<.5?0:2;dn(i,{t:"car",name:"scoot",len:2,v:Un.carV,z:t+8,wx:[di[1],di[2-d]],ph:Xi(i)*6.28,x:0}),Tn(i,d,t,5)}i.lastHard=["weave","combo","bus","holeAll","lineAll","barAll","scaff","cart","scoot"].includes(l)&&!i.lastHard,i.nextZ=t+c+(i.lastHard?s*.5:0),i.chunks.push(l)}function lg(i,e,t){let n=[];if(i.dead)return n;if(t=t||{},t.dx){let l=i.lane+t.dx;l>=0&&l<=2&&(i.lane=l,n.push({t:"lane"}))}t.hop&&i.hop<=0&&(i.hop=Un.hopT,i.duck=0,n.push({t:"hop"})),t.duck&&i.hop<=0&&i.duck<=0&&(i.duck=Un.duckT,n.push({t:"duck"}));let s=di[i.lane],r=Math.max(-Un.laneSpeed*e,Math.min(Un.laneSpeed*e,s-i.x));for(i.x+=r,i.hop>0?(i.hop=Math.max(0,i.hop-e),i.y=Un.hopH*Math.sin(Math.PI*(1-i.hop/Un.hopT))):i.y=0,i.duck>0&&(i.duck=Math.max(0,i.duck-e)),i.v=Math.min(Un.vMax,i.v+Un.accel*e),i.taxi>0&&(i.taxi=Math.max(0,i.taxi-e),i.taxi===0&&(i.grace=1.4,n.push({t:"taxiEnd"}))),i.grace>0&&(i.grace-=e),i.magnet>0&&(i.magnet=Math.max(0,i.magnet-e),i.magnet===0&&n.push({t:"powEnd",kind:"magnet"})),i.x2>0&&(i.x2=Math.max(0,i.x2-e),i.x2===0&&n.push({t:"powEnd",kind:"x2"})),i.z+=i.v*(i.taxi>0?1.45:1)*e,i.t+=e;i.nextZ<i.z+Un.ahead&&(!i.goal||i.nextZ<i.goal-34);)Nb(i);let o=i.z>=i.chaseStart&&i.z<i.chaseEnd;o!==i.chasing&&(i.chasing=o,n.push({t:o?"chaseOn":"chaseOff"}));for(let l of i.items)if(!(l.gone||l.t!=="taxi")){for(let c of i.items)c.t==="car"&&!c.gone&&!c.bumped&&c.lane===l.lane&&Math.abs(c.z-l.z)<13&&(c.bumped=!0);Math.abs(i.x-di[l.lane])<1.4&&Math.abs(l.z-i.z)<1.7&&(l.gone=!0,i.taxi=Un.taxiT,i.rides++,i.hop=0,i.duck=0,n.push({t:"taxi",id:l.id}))}if(i.goal&&i.z>=i.goal)return i.won=!0,i.dead=!0,i.cause="finish",n.push({t:"finish"}),n;let a=null;for(let l of i.items){if(l.t==="finish"||l.gone)continue;if(l.t==="car")l.onc&&!l.go&&l.z-i.z<32&&(l.go=!0,l.v=-7,n.push({t:"tuk"})),l.z+=l.v*e,l.wx&&(l.x=(l.wx[0]+l.wx[1])/2+(l.wx[1]-l.wx[0])/2*Math.sin(i.t*1.8+l.ph));else if(l.t==="cross"){let d=l.z-i.z,f=Math.max(0,Math.min(1,(i.v*2.2-d)/(i.v*1.2)));l.x=l.x0+(di[l.L]-l.x0)*f*f*(3-2*f),f>0&&!l.on&&(l.on=!0,n.push({t:"cart"}))}let c=l.z-i.z,h=l.x!==void 0?l.x:l.lane===void 0?i.x:di[l.lane],u=Math.abs(i.x-h)<1.3;l.t==="pot"?(i.magnet>0&&c<9&&c>-2||Math.abs(i.x-h)<1.25&&Math.abs(c)<1.2&&(i.taxi>0||Math.abs(i.y+.9-l.y)<1.25))&&(l.gone=!0,i.honey+=i.x2>0?2:1,n.push({t:"pot",id:l.id})):l.t==="pow"?u&&Math.abs(c)<1.5&&(l.gone=!0,i.pows++,l.kind==="magnet"?i.magnet=8:l.kind==="x2"?i.x2=10:i.shield=1,n.push({t:"pow",kind:l.kind,id:l.id})):l.t==="taxi"?u&&Math.abs(c)<1.4&&(l.gone=!0,i.taxi=Un.taxiT,i.rides++,i.hop=0,i.duck=0,n.push({t:"taxi",id:l.id})):i.taxi>0||i.grace>0?l.t==="car"&&u&&Math.abs(c)<l.len/2+1.6&&!l.bumped&&(l.bumped=!0,n.push({t:"bump",id:l.id})):l.t==="car"?!l.bumped&&Math.abs(i.x-h)<1.25&&Math.abs(c)<l.len/2+.85&&(i.dead=!0,i.cause=l.name==="tuk"||l.name==="scoot"?l.name:"car",a=l):l.t==="cross"?Math.abs(i.x-h)<1.4&&Math.abs(c)<1&&(i.dead=!0,i.cause="cart",a=l):l.t==="hole"?u&&Math.abs(c)<.85&&i.y<.38?(i.dead=!0,i.cause=l.skin||"hole",a=l):!l.done&&c<-.85&&(l.done=!0,u&&(i.hops++,n.push({t:"cleared"}))):l.t==="line"&&(Math.abs(c)<.45&&i.duck<=0?(i.dead=!0,i.cause=l.skin||"line",a=l):!l.done&&c<-.45&&(l.done=!0,i.ducks++,n.push({t:"cleared"}))),c<-46&&(l.gone=!0)}return i.dead&&i.shield>0&&(i.dead=!1,i.cause=null,i.shield=0,i.grace=1.6,a&&(a.bumped=!0,a.spent=!0),n.push({t:"shield"})),i.dead&&n.push({t:"crash",cause:i.cause}),i.items.length>220&&(i.items=i.items.filter(l=>!l.gone)),n}var tu={};px(tu,{CAR:()=>qi,EDGE:()=>If,EDGES:()=>Pf,LINES:()=>$i,NODES:()=>Qn,PLACES:()=>yl,PLAZA:()=>Ht,PV:()=>Fb,RW:()=>Cr,S:()=>Rr,TOWER:()=>Xs,botInput:()=>Ff,groundAt:()=>eu,inside:()=>Ti,legTime:()=>Qh,nbrs:()=>Wo,nearestInside:()=>qo,newRound:()=>Lf,onRoad:()=>Ar,route:()=>Xo,starsFor:()=>Nf,stepRound:()=>Df,whereAt:()=>fg});var Rr=56,Cr=5,Fb=8.2,If=64.2,$i=[-56,0,56],Ht={x0:-15,x1:15,z0:-64.2-46,z1:-64.2+.5},Xs={x:0,z:-64.2-78};function Ti(i,e,t){t=t||0;let n=64.2-t;if(i>Ht.x0+t&&i<Ht.x1-t&&e>Ht.z0+t&&e<Ht.z1+1)return!0;if(Math.abs(i)>n||Math.abs(e)>n)return!1;for(let s of $i)if(Math.abs(i-s)<=8.2-t||Math.abs(e-s)<=8.2-t)return!0;return!1}function Ar(i,e,t){t=t||0;let n=61-t;if(Math.abs(i)>n||Math.abs(e)>n)return!1;for(let s of $i)if(Math.abs(i-s)<=5-t||Math.abs(e-s)<=5-t)return!0;return!1}function qo(i,e,t){if(t=t||0,Ti(i,e,t))return{x:i,z:e};let n=64.2-t,s=8.2-t,r=(c,h,u)=>Math.max(h,Math.min(u,c)),o=[];for(let c of $i)o.push({x:r(i,c-s,c+s),z:r(e,-n,n)}),o.push({x:r(i,-n,n),z:r(e,c-s,c+s)});o.push({x:r(i,Ht.x0+t+.01,Ht.x1-t-.01),z:r(e,Ht.z0+t+.01,Ht.z1+.99)});let a=o[0],l=1e9;for(let c of o){let h=Math.hypot(c.x-i,c.z-e);h<l&&(l=h,a=c)}return a}var eu=(i,e)=>Ar(i,e)?0:.17,Qn=[];for(let i of $i)for(let e of $i)Qn.push({x:e,z:i});var Wo=i=>{let e=i%3,t=(i-e)/3,n=[];return e>0&&n.push(i-1),e<2&&n.push(i+1),t>0&&n.push(i-3),t<2&&n.push(i+3),n},Pf=[];for(let i=0;i<9;i++)for(let e of Wo(i))e>i&&Pf.push([i,e]);var Ub=["the koshary shop","Ezz El Menoufy","the Tower gate","Tante's balcony","the bakery","the juice stand","the flower stall","the tailor","the bookshop","the Dokki corner","Amin's garage","the fruit seller"],yl=Pf.map(([i,e],t)=>{let n=Qn[i],s=Qn[e],r=.5+(t*7%5-2)*.07;return{id:t,name:Ub[t],a:i,b:e,x:n.x+(s.x-n.x)*r,z:n.z+(s.z-n.z)*r}}),cg=[["Koshary",0],["Kebda sandwiches",0],["A birthday cake",1],["Fresh juice",0],["Flowers",0],["The dry cleaning",0],["Poohah's honey order",0],["A tray of basbousa",1],["A parcel",0],["Hot bread",0],["A crate of mangoes",0],["A wedding gift",1]];function Yi(i){return i.seed=i.seed*16807%2147483647,(i.seed-1)/2147483646}function hg(i){return i.a!==void 0?[i.a,i.b]:[Qn.map((e,t)=>[Math.hypot(e.x-i.x,e.z-i.z),t]).sort((e,t)=>e[0]-t[0])[0][1]]}function Xo(i,e){let t=null;if(i.a!==void 0&&e.a!==void 0&&i.a===e.a&&i.b===e.b)return{len:Math.hypot(i.x-e.x,i.z-e.z),nodes:[]};for(let n of hg(i))for(let s of hg(e)){let r={[n]:-1},o=[n];for(;o.length;){let c=o.shift();if(c===s)break;for(let h of Wo(c))r[h]===void 0&&(r[h]=c,o.push(h))}let a=[];for(let c=s;c!==-1;c=r[c])a.unshift(c);let l=Math.hypot(i.x-Qn[n].x,i.z-Qn[n].z)+(a.length-1)*56+Math.hypot(e.x-Qn[s].x,e.z-Qn[s].z);(!t||l<t.len)&&(t={len:l,nodes:a})}return t}var qi={vMax:15.5,acc:7,brake:16,turn:1.75,r:1.25,pick:5.2};function ug(i){let e,t;do e=yl[Math.floor(Yi(i)*yl.length)];while(i.errand&&e.id===i.errand.to.id&&Yi(i)<.8);do t=yl[Math.floor(Yi(i)*yl.length)];while(t.id===e.id||Xo(e,t).len<50);let n=cg[Math.floor(Yi(i)*cg.length)];return{item:n[0],fragile:!!n[1],from:e,to:t,got:!1,clean:!0}}var Qh=(i,e)=>i/Math.min(11.6,6.6+e*.42)+3.5;function Lf(i){let e={seed:i%2147483646+1,t:0,time:0,x:3.2,z:34,yaw:0,v:0,done:0,honey:0,bumps:0,over:!1,cool:0,cars:[],errand:null,best:0};for(let t=0;t<9;t++){let n=Math.floor(Yi(e)*9),s=Wo(n),r=s[Math.floor(Yi(e)*s.length)];e.cars.push({id:t,from:n,to:r,s:8+Yi(e)*40,v:5+Yi(e)*2.5,wait:0,kind:t%4,x:0,z:0,yaw:0})}return e.cars.forEach(t=>dg(t)),e.errand=ug(e),e.time=16+Qh(Xo(e,e.errand.from).len,0),e}function Cf(i,e,t){let n=Qn[i],s=Qn[e],r=Math.sign(s.x-n.x),o=Math.sign(s.z-n.z);return{x:n.x+r*t-o*2.4,z:n.z+o*t+r*2.4,yaw:Math.atan2(r,-o)}}function dg(i){if(i.s<=48){let t=Cf(i.from,i.to,Math.max(8,i.s));i.x=t.x,i.z=t.z,i.yaw=t.yaw}else{let t=Cf(i.from,i.to,48),n=Cf(i.to,i.next,8),s=(i.s-48)/16;i.x=t.x+(n.x-t.x)*s,i.z=t.z+(n.z-t.z)*s;let r=n.yaw-t.yaw;for(;r>Math.PI;)r-=2*Math.PI;for(;r<-Math.PI;)r+=2*Math.PI;i.yaw=t.yaw+r*s}}function Df(i,e,t){let n=[];if(i.over)return n;t=t||{},i.t+=e,i.time-=e,i.cool>0&&(i.cool-=e);let s=t.brake?i.v<.6?-4:0:qi.vMax,r=t.brake?qi.brake:i.v<s?qi.acc:qi.brake;i.v+=Math.max(-r*e,Math.min(r*e,s-i.v));let o=Math.min(1,Math.abs(i.v)/4.5);i.yaw+=(t.steer||0)*qi.turn*o*Math.sign(i.v||1)*e;let a=i.x+Math.sin(i.yaw)*i.v*e,l=i.z-Math.cos(i.yaw)*i.v*e;if(Ar(a,l,qi.r))i.x=a,i.z=l;else{let d=!1;Ar(a,i.z,qi.r)?(i.x=a,d=!0):Ar(i.x,l,qi.r)&&(i.z=l,d=!0),i.v*=Math.pow(d?.25:.002,e),i.scrape||n.push({t:"kerb"}),i.scrape=.4}i.scrape>0&&(i.scrape=Math.max(0,i.scrape-e));for(let d of i.cars){if(d.wait>0)d.wait-=e;else{if(d.next===void 0){let f=Wo(d.to).filter(m=>m!==d.from);d.next=f[Math.floor(Yi(i)*f.length)]}if(d.s+=d.v*e,d.s>=64){d.s-=56,d.from=d.to,d.to=d.next,d.next=void 0;let f=Wo(d.to).filter(m=>m!==d.from);d.next=f[Math.floor(Yi(i)*f.length)]}dg(d)}i.cool<=0&&Math.hypot(d.x-i.x,d.z-i.z)<2.6&&(i.cool=1.3,i.bumps++,i.time-=2,i.v=-Math.sign(i.v||1)*Math.min(5,Math.abs(i.v)*.5),d.wait=1.6,i.errand.got&&(i.errand.clean=!1),n.push({t:"bump",fragile:i.errand.got&&i.errand.fragile}))}let c=i.errand,h=c.got?c.to:c.from,u=Math.hypot(h.x-i.x,h.z-i.z)<qi.pick&&Math.abs(i.v)<9;if(u&&!c.got)c.got=!0,i.time+=Qh(Xo(c.from,c.to).len,i.done),n.push({t:"pick",errand:c});else if(u&&c.got){i.done++;let d=4+(c.clean?2:0)+(c.fragile&&c.clean?3:0)+Math.min(4,Math.floor(i.done/3));i.honey+=d;let f=c;i.errand=ug(i),i.time+=Qh(Xo(f.to,i.errand.from).len,i.done)-3.5,n.push({t:"drop",errand:f,gain:d,next:i.errand})}return i.time<=0&&(i.time=0,i.over=!0,n.push({t:"over"})),n}var Nf=i=>i>=9?3:i>=6?2:i>=3?1:0;function fg(i){let e=$i.findIndex(s=>Math.abs(i.x-s)<=5.5),t=$i.findIndex(s=>Math.abs(i.z-s)<=5+.5);if(e>=0&&t>=0)return{x:i.x,z:i.z};let n=s=>s<0?0:1;if(e>=0){let s=n(i.z);return{x:i.x,z:i.z,a:s*3+e,b:(s+1)*3+e}}if(t>=0){let s=n(i.x);return{x:i.x,z:i.z,a:t*3+s,b:t*3+s+1}}return{x:i.x,z:i.z}}function Ff(i,e){let t=i.errand,n=t.got?t.to:t.from,s=fg(i),r=Xo(s,n),o=n;if(r.nodes.length){let d=Qn[r.nodes[0]];o=Math.hypot(d.x-i.x,d.z-i.z)>4?d:r.nodes.length>1?Qn[r.nodes[1]]:n}let l=Math.atan2(o.x-i.x,-(o.z-i.z))-i.yaw;for(;l>Math.PI;)l-=2*Math.PI;for(;l<-Math.PI;)l+=2*Math.PI;let c=Math.hypot(n.x-i.x,n.z-i.z),h=i.cars.some(d=>{let f=d.x-i.x,m=d.z-i.z,y=f*Math.sin(i.yaw)-m*Math.cos(i.yaw),g=f*Math.cos(i.yaw)+m*Math.sin(i.yaw);return y>0&&y<9&&Math.abs(g)<2.4}),u=Math.abs(l)>.7&&i.v>5.5||c<18&&i.v>7.5||h&&e>.3&&i.v>3||i.scrape>0&&i.v>4;return{steer:Math.max(-1,Math.min(1,l*(1.6+e))),brake:u&&i.v>1.5}}var mt=window.ASSETS,In=document.getElementById("c"),Bn=document.getElementById("app"),ei=window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches,Uf=7,Ae=()=>(Uf=Uf*16807%2147483647,(Uf-1)/2147483646),Bt=new Vh({canvas:In,antialias:!1,powerPreference:"high-performance"});Bt.outputColorSpace=Mt;Bt.toneMapping=br;Bt.toneMappingExposure=.92;Bt.info.autoReset=!1;Bt.shadowMap.enabled=!0;Bt.shadowMap.type=Mr;var $e=new ur,Ye=new nn(50,1,.25,1600),Ob=new URLSearchParams(location.search).get("aa")==="0",Js=[{n:"High",pr:2,fx:!0,sh:4096,aa:4},{n:"Medium",pr:1.5,fx:!0,sh:2048,aa:4},{n:"Low",pr:1.25,fx:!1,sh:2048,aa:2}],Zi=Math.max(0,Math.min(2,+(new URLSearchParams(location.search).get("q")||1))),On=null,pg=null,Bb={uniforms:{tDiffuse:{value:null}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`uniform sampler2D tDiffuse; varying vec2 vUv;
  void main(){ vec3 c = texture2D(tDiffuse, vUv).rgb;
    float l = dot(c, vec3(0.299, 0.587, 0.114));
    c = mix(vec3(l), c, 1.12);                                  /* a little more colour */
    c = mix(c, c * c * (3.0 - 2.0 * c), 0.28);                    /* gentle contrast curve */
    c *= mix(vec3(1.0, 0.985, 0.95), vec3(1.03, 1.0, 0.94), l);   /* warm the highlights */
    vec2 d = vUv - 0.5; c *= 1.0 - dot(d, d) * 0.42;              /* soft vignette */
    gl_FragColor = vec4(c, 1.0); }`};function zb(){On&&(On.dispose(),On=null);try{let i=new Xt(4,4,{type:rn,samples:Ob?0:Js[Zi].aa});On=new Zh(Bt,i),On.addPass(new Jh($e,Ye)),Js[Zi].fx&&(pg=new Ho(new ue(256,256),.16,.6,1),On.addPass(pg)),On.addPass(new jh),On.addPass(new ko(Bb))}catch(i){console.warn("post-processing unavailable",i),On=null}}function Tg(){let i=In.clientWidth,e=In.clientHeight,t=Math.min(window.devicePixelRatio||1,Js[Zi].pr);Bt.setPixelRatio(t),Bt.setSize(i,e,!1),On&&(On.setPixelRatio(t),On.setSize(i,e)),Ye.aspect=i/e,Ye.fov=Ye.aspect<.7?56:50,Ye.updateProjectionMatrix()}window.addEventListener("resize",Tg);var Dl=new _r,Nl=Bt.capabilities.getMaxAnisotropy();function Of(i,e,t){let n=Dl.load(i);return n.flipY=!1,e&&(n.colorSpace=Mt),n.anisotropy=Math.min(8,Nl),t&&(n.wrapS=n.wrapT=Mi),n}function Zt(i,e,t,n){let s=document.createElement("canvas");s.width=i,s.height=e,t(s.getContext("2d"),i,e);let r=new Da(s);return r.wrapS=r.wrapT=Mi,n!==!1&&(r.colorSpace=Mt),r.anisotropy=Math.min(8,Nl),r}var Oe=i=>new cs(Object.assign({roughness:.9,metalness:0},i));function kb(i){let e=atob(i),t=new Uint8Array(e.length);for(let n=0;n<e.length;n++)t[n]=e.charCodeAt(n);return t.buffer}var Hb=new qh,Bf=0,qf=[];function Br(i,e){Bf++,Hb.parse(kb(i),"",t=>{e(t),--Bf===0&&(qf.forEach(n=>n()),qf=[])},t=>{console.error("model failed",t),Bf--})}function gu(i,e){e=e||{};let t=Oe({roughness:e.rough!==void 0?e.rough:.88});return i.map&&(t.map=Of(i.map,!0)),i.normalMap&&(t.normalMap=Of(i.normalMap,!1),t.normalScale.set(e.ns||1,e.ns||1)),i.mrMap&&e.mr&&(t.roughnessMap=Of(i.mrMap,!1),t.roughness=1),t.envMapIntensity=e.env!==void 0?e.env:1,t}var $s=new D(-.32,.46,-.83).normalize(),Gb=new D(-.2,.09,-.97).normalize(),Vb=new me("#F4C7A2"),wg=new Qt({side:gn,depthWrite:!1,fog:!1,uniforms:{sun:{value:Gb},cH:{value:new me("#FFD3A1")},cM:{value:new me("#F6A98F")},cZ:{value:new me("#8FA9D6")},cS:{value:new me("#FFE9C2")}},vertexShader:"varying vec3 vD; void main(){ vD = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`uniform vec3 sun, cH, cM, cZ, cS; varying vec3 vD;
  float h21(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
  float ns(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); return mix(mix(h21(i), h21(i + vec2(1, 0)), f.x), mix(h21(i + vec2(0, 1)), h21(i + vec2(1, 1)), f.x), f.y); }
  float fbm(vec2 p){ float a = 0.5, s = 0.0; for (int i = 0; i < 5; i++){ s += a * ns(p); p = p * 2.03 + 7.1; a *= 0.5; } return s; }
  void main(){ vec3 d = normalize(vD); float h = max(d.y, 0.0);
    vec3 c = mix(cH, cM, smoothstep(0.0, 0.22, h)); c = mix(c, cZ, smoothstep(0.16, 0.75, h));
    float sd = max(dot(d, sun), 0.0); c += cS * (pow(sd, 6.0) * 0.22 + pow(sd, 60.0) * 0.45 + pow(sd, 1400.0) * 5.0);
    vec2 uv = d.xz / (d.y + 0.22); float cl = smoothstep(0.5, 0.82, fbm(uv * vec2(0.9, 2.4) + 3.0)) * smoothstep(0.02, 0.2, d.y) * (1.0 - smoothstep(0.55, 0.9, d.y));
    c = mix(c, mix(vec3(1.0, 0.78, 0.66), vec3(1.0, 0.93, 0.8), sd), cl * 0.75);
    if (d.y < 0.0) c = mix(c, cH * 0.92, smoothstep(0.0, -0.08, d.y));
    gl_FragColor = vec4(c, 1.0);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }`}),kr=new te(new Sn(1200,32,16),wg);kr.frustumCulled=!1;$e.add(kr);{let i=new Fo(Bt),e=new ur;e.add(new te(kr.geometry,wg)),$e.environment=i.fromScene(e,0,1,2e3).texture,$e.environmentIntensity=1.15,i.dispose()}$e.fog=new Aa(Vb,.0021);var pn=new yr("#FFD3A6",3.1);pn.castShadow=!0;pn.shadow.mapSize.set(4096,4096);{let i=pn.shadow.camera;i.left=-100,i.right=100,i.top=100,i.bottom=-100,i.near=20,i.far=460,pn.shadow.bias=-4e-4,pn.shadow.normalBias=.07,pn.shadow.radius=2.2}$e.add(pn,pn.target);var Yo=new D().crossVectors(new D(0,1,0),$s).normalize(),vl=new D().crossVectors($s,Yo).normalize();function lp(i,e){let t=pn.shadow.camera,n=pn.shadow.mapSize,s=(t.right-t.left)/n.x,r=(t.top-t.bottom)/n.y,o=Math.round((i*Yo.x+e*Yo.z)/s)*s,a=Math.round((i*vl.x+e*vl.z)/r)*r,l=i*$s.x+e*$s.z;pn.target.position.set(Yo.x*o+vl.x*a+$s.x*l,Yo.y*o+vl.y*a+$s.y*l,Yo.z*o+vl.z*a+$s.z*l),pn.position.copy(pn.target.position).addScaledVector($s,220)}lp(0,-20);var Gt=5,gt=8.6,Rn=18,pt=-188,Ai=-246,xn={x0:-36,x1:36,z0:-286,z1:pt},ou=null,Zo=(i,e)=>ou?ou(i,e):Math.abs(i)>Gt+.05||e<pt-.3?.17:0,bs=12,au=150,Fr=.6,Hr=(i,e,t,n,s)=>{for(let r=0;r<n;r++)i.fillStyle=s(),i.fillRect(Ae()*e,Ae()*t,1+Ae()*2,1+Ae()*2)},Wb=Zt(512,512,(i,e,t)=>{i.fillStyle="#77726C",i.fillRect(0,0,e,t),Hr(i,e,t,9e3,()=>`rgba(${Ae()>.5?"25,24,23":"150,146,140"},${.05+Ae()*.14})`);for(let n=0;n<7;n++)i.fillStyle=`rgba(40,38,36,${.08+Ae()*.1})`,i.beginPath(),i.ellipse(Ae()*e,Ae()*t,30+Ae()*70,16+Ae()*40,Ae()*3,0,7),i.fill();i.strokeStyle="rgba(28,26,25,.5)",i.lineWidth=1.2;for(let n=0;n<5;n++){let s=Ae()*e,r=Ae()*t;i.beginPath(),i.moveTo(s,r);for(let o=0;o<9;o++)s+=(Ae()-.5)*60,r+=(Ae()-.3)*40,i.lineTo(s,r);i.stroke()}}),cp=Zt(256,256,(i,e,t)=>{i.fillStyle="#808080",i.fillRect(0,0,e,t),Hr(i,e,t,7e3,()=>Ae()>.5?"rgba(255,255,255,.22)":"rgba(0,0,0,.25)")},!1),xu=Zt(512,512,(i,e,t)=>{let s=e/4;for(let r=0;r<4;r++)for(let o=0;o<4;o++){let a=172+Math.floor(Ae()*24);i.fillStyle=`rgb(${a},${a-22},${a-52})`,i.fillRect(r*s,o*s,s,s)}Hr(i,e,t,6e3,()=>`rgba(${Ae()>.5?"90,70,50":"255,245,225"},${.04+Ae()*.08})`);for(let r=0;r<5;r++)i.fillStyle=`rgba(80,62,44,${.06+Ae()*.07})`,i.beginPath(),i.ellipse(Ae()*e,Ae()*t,20+Ae()*50,12+Ae()*30,Ae()*3,0,7),i.fill();i.strokeStyle="rgba(92,74,54,.75)",i.lineWidth=3;for(let r=0;r<=4;r++)i.beginPath(),i.moveTo(r*s,0),i.lineTo(r*s,t),i.moveTo(0,r*s),i.lineTo(e,r*s),i.stroke()}),_u=Zt(256,256,(i,e,t)=>{i.fillStyle="#a0a0a0",i.fillRect(0,0,e,t),i.strokeStyle="#303030",i.lineWidth=3;let n=e/4;for(let s=0;s<=4;s++)i.beginPath(),i.moveTo(s*n,0),i.lineTo(s*n,t),i.moveTo(0,s*n),i.lineTo(e,s*n),i.stroke();Hr(i,e,t,3e3,()=>Ae()>.5?"rgba(255,255,255,.12)":"rgba(0,0,0,.14)")},!1),Fl=Zt(256,32,(i,e,t)=>{for(let n=0;n<2;n++)i.fillStyle=n?"#E6DFD0":"#33302C",i.fillRect(n*e/2,0,e/2,t);Hr(i,e,t,500,()=>`rgba(120,110,95,${.05+Ae()*.1})`)});Fl.minFilter=Kt;Fl.generateMipmaps=!1;function yu(i,e,t,n,s,r,o,a){let l=new te(new Ct(i,e),r);return l.rotation.x=-Math.PI/2,l.position.set(t,n,s),l.receiveShadow=!0,$e.add(l),l}function zr(i,e,t,n,s){let r=i.clone();r.needsUpdate=!0,r.repeat.set(t,n);let o=e.clone();return o.needsUpdate=!0,o.repeat.set(t*2,n*2),Oe(Object.assign({map:r,bumpMap:o,bumpScale:.6},s))}var Jo=560,Tl=-130;yu(1800,1800,0,-.06,Tl,Oe({color:"#C9AE8A",roughness:1}));yu(Gt*2,Jo,0,0,Tl,zr(Wb,cp,2,Jo/5,{roughness:.86}));for(let i of[-1,1]){let e=new te(new St(gt-Gt+14,.17,Jo),zr(xu,_u,(gt-Gt+14)/2.4,Jo/2.4,{roughness:.82}));e.position.set(i*(Gt+(gt-Gt+14)/2),.085,Tl),e.receiveShadow=!0,$e.add(e);let t=new St(.3,.2,Jo),n=t.attributes.uv,s=t.attributes.position;for(let o=0;o<n.count;o++)n.setXY(o,s.getZ(o)/2.4,.5);let r=new te(t,Oe({map:Fl,roughness:.8}));r.position.set(i*(Gt+.1),.1,Tl),r.receiveShadow=!0,r.castShadow=!0,$e.add(r)}{let i=[];for(let t=Rn+60;t>pt+4;t-=9){let n=new Ct(.16,3.4);n.rotateX(-Math.PI/2),n.translate(0,.012,t),i.push(n)}let e=new te(Gs(i),Oe({color:"#D9D2C2",roughness:.7,transparent:!0,opacity:.8}));e.receiveShadow=!0,$e.add(e)}{let i=Zt(64,64,e=>{e.fillStyle="#3B3835",e.beginPath(),e.arc(32,32,30,0,7),e.fill(),e.strokeStyle="#55504A",e.lineWidth=2;for(let t=0;t<6;t++)e.beginPath(),e.moveTo(8,12+t*8),e.lineTo(56,12+t*8),e.stroke()});for(let[e,t]of[[1.8,-8],[-2.2,-47],[2.6,-83],[-1.5,-131],[2,-166]]){let n=yu(.9,.9,e,.015,t,Oe({map:i,transparent:!0,roughness:.75,metalness:.1,color:"#9A938A"}));n.material.alphaTest=.3}}{let i=zr(xu,_u,40,46.66666666666667,{roughness:.82,color:"#F2E6D6"}),e=yu(96,112,0,.172,pt-56,i);e.receiveShadow=!0}var hp=[],up=new Tt({colorWrite:!1,depthWrite:!1}),Lr={b1:{h:23.5,yaw:0},b2:{h:28.5,yaw:0},b3:{h:15.5,yaw:0}},ta=["#FFFFFF","#FFF4E6","#F6ECE2","#FFEFDD","#F2E8DC","#FFF7EE"],Cn={};function vu(i,e,t){Br(e.glb,n=>{let s=null;n.scene.updateMatrixWorld(!0),n.scene.traverse(o=>{o.isMesh&&!s&&(s=o)});let r=new un().setFromObject(n.scene);Cn[i]={geo:s.geometry,base:s.matrixWorld.clone(),box:r,size:r.getSize(new D),mid:r.getCenter(new D),mat:gu(e.maps.m0,t)}})}for(let i of["b1","b2","b3"])vu(i,mt.m[i],{ns:.8,env:.7});vu("tower",mt.m.tower,{ns:.8,env:.8});function wl(i,e,t,n,s,r,o){let a=n/i.size.y,l=new Ce,c=new Ce;return l.makeTranslation(-i.mid.x,-i.box.min.y,-i.mid.z),c.makeScale(r?-a:a,a,a),l.premultiply(c),c.makeRotationY(s),l.premultiply(c),c.makeTranslation(e,-(o||0)*a,t),l.premultiply(c),l.multiply(i.base)}var Ag=[],Ks={};function Xb(i,e){let t=Cn[i],n=new te(t.geo,new Tt({map:t.mat.map,color:16777215}));n.matrixAutoUpdate=!1,n.matrix.copy(t.base);let s=new ur;s.add(n);let r=t.size,o=e/r.y,a=[["pz",r.x,r.y,[0,0,1]],["px",r.z,r.y,[1,0,0]],["nz",r.x,r.y,[0,0,-1]],["nx",r.z,r.y,[-1,0,0]],["top",r.x,r.z,[0,1,0]]],l=Math.ceil(a.reduce((m,y)=>m+y[1]*o,0))+10,c=document.createElement("canvas");c.width=l,c.height=e;let h=c.getContext("2d"),u={},d=0,f=Bt.toneMapping;Bt.toneMapping=ci;for(let[m,y,g,x]of a){let E=Math.round(y*o),b=Math.round(g*o),M=new Xt(E,b);M.texture.colorSpace=Mt;let _=new bi(-y/2,y/2,g/2,-g/2,.01,20);_.position.copy(t.mid).add(new D(x[0],x[1],x[2]).multiplyScalar(6)),m==="top"&&_.up.set(0,0,-1),_.lookAt(t.mid),Bt.setRenderTarget(M),Bt.setClearColor(0,0),Bt.clear(),Bt.render(s,_);let v=new Uint8Array(E*b*4);Bt.readRenderTargetPixels(M,0,0,E,b,v),Bt.setRenderTarget(null),M.dispose();let p=h.createImageData(E,b);for(let S=0;S<b;S++)p.data.set(v.subarray((b-1-S)*E*4,(b-S)*E*4),S*E*4);h.putImageData(p,d,0),u[m]=[d/l,(d+E)/l,1-b/e,1],d+=E+2}return Bt.toneMapping=f,{img:c.toDataURL("image/webp",.86),rects:u,size:[r.x,r.y,r.z]}}function qb(i){let[e,t,n]=i.size,s=[],r=(o,a,l,c)=>{let h=new Ct(o,a),u=h.attributes.uv;for(let d=0;d<u.count;d++)u.setXY(d,l[0]+u.getX(d)*(l[1]-l[0]),l[2]+u.getY(d)*(l[3]-l[2]));c(h),s.push(h)};return r(e,t,i.rects.pz,o=>o.translate(0,t/2,n/2)),r(n,t,i.rects.px,o=>{o.rotateY(Math.PI/2),o.translate(e/2,t/2,0)}),r(e,t,i.rects.nz,o=>{o.rotateY(Math.PI),o.translate(0,t/2,-n/2)}),r(n,t,i.rects.nx,o=>{o.rotateY(-Math.PI/2),o.translate(-e/2,t/2,0)}),r(e,n,i.rects.top,o=>{o.rotateX(-Math.PI/2),o.translate(0,t*.985,0)}),Gs(s)}var Dr={};for(let i of["b1","b2","b3"])if(mt.imp&&mt.imp[i]){let e=Dl.load(mt.imp[i].img);e.colorSpace=Mt,e.anisotropy=Math.min(8,Nl),Dr[i]={geo:qb(mt.imp[i]),mat:Oe({map:e,alphaTest:.5,side:It,roughness:.9,envMapIntensity:.7}),size:mt.imp[i].size}}function $o(i,e,t,n,s,r,o){let a=n/i.size[1],l=new Ce,c=new Ce;return l.makeScale(r?-a:a,a,a),c.makeRotationY(s),l.premultiply(c),c.makeTranslation(e,-(o||0)*a,t),l.premultiply(c),l}function dp(){if(!ip)for(let i of Ag){let e=Math.hypot(i.x-Ye.position.x,i.z-Ye.position.z),t=i.hi.visible?e<52:e<46;i.hi.visible=t,i.lo.visible=!t}}function Yb(){let i=["b1","b3","b2","b3","b1","b2"];for(let t of[-1,1]){let n=Rn+58,s=t<0?0:2;for(;n>pt+6;){let r=i[s++%i.length],o=Cn[r],a=Lr[r],l=a.h/o.size.y,c=Math.abs(Math.sin(a.yaw))>.5,h=(c?o.size.z:o.size.x)*l*.86,u=(c?o.size.x:o.size.z)*l*.86,d=n-h/2,f=t*(gt+u/2-.2),m=d<Rn+30,y=a.yaw+(t<0?Math.PI/2:-Math.PI/2),g=Ae()<.5,x=ta[Math.floor(Ae()*ta.length)],E=.012*o.size.y,b=Dr[r],M=(S,w)=>Ks[w+x]||(Ks[w+x]=Object.assign(S.mat.clone(),{color:new me(x)})),_=(S,w,R)=>{let I=new te(S,w);return I.matrixAutoUpdate=!1,I.matrix.copy(R),I.frustumCulled=!1,I.receiveShadow=!0,$e.add(I),I},v=b?_(b.geo,M(b,"i"+r),$o(b,f,d,a.h,y,g,E)):null;if(m||!b){let S=_(o.geo,M(o,r),wl(o,f,d,a.h,y,g,E));v&&Ag.push({x:f,z:d,hi:S,lo:v})}hp.push({x0:f-u/2,x1:f+u/2,z0:d-h/2,z1:d+h/2,name:r,zc:d});let p=new te(new St(u-.9,a.h*.94,h-.9),up);p.position.set(f,a.h*.47,d),p.castShadow=!0,$e.add(p),n-=h+.25}}{let t=Dr.b2,n=Cn.b2,s=Lr.b2,r=t?new te(t.geo,t.mat):new te(n.geo,n.mat);r.matrixAutoUpdate=!1,r.matrix.copy(t?$o(t,0,Rn+86,s.h,s.yaw+Math.PI,!1,0):wl(n,0,Rn+86,s.h,s.yaw+Math.PI,!1,0)),r.frustumCulled=!1,$e.add(r)}let e=Zt(8,64,t=>{let n=t.createLinearGradient(0,0,0,64);n.addColorStop(0,"rgba(30,20,10,.5)"),n.addColorStop(1,"rgba(30,20,10,0)"),t.fillStyle=n,t.fillRect(0,0,8,64)});for(let t of[-1,1]){let n=new te(new Ct(Jo,2.6),new Tt({map:e,transparent:!0,depthWrite:!1}));n.material.map.flipY=!1,n.rotation.x=-Math.PI/2,n.rotation.z=t*Math.PI/2,n.position.set(t*(gt-1.3-.2),.18,Tl),$e.add(n)}{let t=Cn.tower,n=(()=>{let c=au/t.size.y,h=new Ce().makeTranslation(-t.mid.x,-t.box.min.y,-t.mid.z),u=new Ce().makeScale(c*Fr,c,c*Fr);return new Ce().makeTranslation(0,0,Ai).multiply(u).multiply(h).multiply(t.base)})(),s=new te(t.geo,Object.assign(t.mat.clone(),{color:new me("#E9E2D6"),roughness:.95}));s.matrixAutoUpdate=!1,s.matrix.copy(n),s.frustumCulled=!1,s.castShadow=!0,s.receiveShadow=!0,$e.add(s),bs=Math.max(t.size.x,t.size.z)/2*(au/t.size.y)*Fr*.92,Ci.push({x:0,z:Ai,r:bs,solid:!0});let r=[];for(let c=pt-8;c>xn.z0-14;c-=19)r.push([-(xn.x1+12),c,Math.PI/2],[xn.x1+12,c,-Math.PI/2]);for(let c=-42;c<=42;c+=21)r.push([c,xn.z0-16,0]);let o=["b1","b2","b3"];r.forEach(([c,h,u],d)=>{let f=o[d%3],m=Dr[f];if(!m)return;let y=new te(m.geo,m.mat);y.matrixAutoUpdate=!1,y.matrix.copy($o(m,c,h,Lr[f].h,u,d%2===0,0)),y.frustumCulled=!1,y.receiveShadow=!0,$e.add(y)});for(let c=0;c<12;c++){let h=c/12*Math.PI*2,u=bs+9;Math.sin(h)>.35||Cg(Math.cos(h)*u,Ai+Math.sin(h)*u*.95)}for(let c of[-1,1])for(let h=pt-10;h>xn.z0+6;h-=22)Su(c*(xn.x1-3),h),Mu(c*(xn.x1-9),h-11,(h|0)%2===0);let a=Oe({color:"#8A5A34",roughness:.7}),l=Oe({color:"#CDBBA4",roughness:.9});for(let[c,h,u]of[[-9,pt-16,0],[9,pt-16,0],[-22,pt-34,Math.PI/2],[22,pt-34,Math.PI/2]]){let d=new qe,f=new te(new St(2.1,.1,.55),a),m=new te(new St(2.1,.5,.08),a);f.position.y=.48,m.position.set(0,.8,-.26);for(let y of[-.9,.9]){let g=new te(new St(.14,.48,.5),l);g.position.set(y,.24,0),g.castShadow=!0,d.add(g)}f.castShadow=m.castShadow=!0,d.add(f,m),d.position.set(c,.17,h),d.rotation.y=u,$e.add(d),Ci.push({x:c,z:h,r:1.15,solid:!0})}}{let t=["b2","b1","b3","b2","b1"],n=0;for(let s of[-1,1])for(let r=Rn+70;r>pt+10;r-=21){let o=t[n++%t.length],a=Dr[o];if(!a)continue;let l=new te(a.geo,Ks["back"+o]||(Ks["back"+o]=Object.assign(a.mat.clone(),{color:new me("#EADCCB")})));l.matrixAutoUpdate=!1,l.matrix.copy($o(a,s*(gt+31+Ae()*5),r-(s>0?10:0),Lr[o].h*(1.12+Ae()*.25),s<0?Math.PI/2:-Math.PI/2,Ae()<.5,0)),l.frustumCulled=!1,$e.add(l)}}{let t=Ig();t.position.set(gt-2.4,.17,9.2),t.rotation.y=Math.PI/2-.2,t.rotation.z=.07,$e.add(t),Nr=t,t.visible=!wt.rode,Ci.push({x:gt-2.4,z:9.2,r:.95,solid:!0})}}var Ci=[],Rg=mt.leaf.map(i=>{let e=Dl.load(i.src);return e.colorSpace=Mt,{m:Oe({map:e,alphaTest:.5,side:It,roughness:.75,envMapIntensity:.5}),d:new xr({depthPacking:Fh,map:e,alphaTest:.5}),asp:i.w/i.h}}),mg=Oe({map:Zt(64,128,(i,e,t)=>{i.fillStyle="#7E6B57",i.fillRect(0,0,e,t);for(let n=0;n<60;n++){i.strokeStyle=Ae()>.5?`rgba(58,44,32,${.12+Ae()*.16})`:`rgba(190,170,145,${.1+Ae()*.12})`,i.lineWidth=1+Ae()*2;let s=Ae()*e;i.beginPath(),i.moveTo(s,0),i.bezierCurveTo(s+6,t*.3,s-6,t*.6,s+3,t),i.stroke()}}),roughness:1}),$b=(()=>{let i=Zt(64,64,(e,t,n)=>{e.fillStyle="#93795A",e.fillRect(0,0,t,n);for(let s=0;s<n;s+=8){e.fillStyle="rgba(70,50,30,.45)",e.fillRect(0,s,t,2);for(let r=s/8%2*8;r<t;r+=16)e.fillStyle="rgba(60,42,25,.35)",e.beginPath(),e.moveTo(r,s+2),e.lineTo(r+8,s+8),e.lineTo(r+16,s+2),e.fill()}});return i.repeat.set(3,9),Oe({map:i,roughness:1})})();function lu(i,e,t,n,s){let r=new gr(i.map(f=>new D(f[0],f[1],f[2]))),o=8,a=7,l=new bo(r,o,1,a,!1),c=l.attributes.position,h=new D,u=new D;for(let f=0;f<=o;f++){r.getPointAt(f/o,h);let m=e+(t-e)*(f/o);for(let y=0;y<=a;y++){let g=f*(a+1)+y;u.fromBufferAttribute(c,g).sub(h).multiplyScalar(m).add(h),c.setXYZ(g,u.x,u.y,u.z)}}l.computeVertexNormals();let d=new te(l,n);return d.castShadow=!0,d.receiveShadow=!0,s.add(d),d}function Kb(i,e,t,n,s,r){let o=[];for(let a=0;a<2;a++){let l=new Ct(i*e,i);l.rotateX(r),l.rotateY(s+a*Math.PI/2),l.translate(t.x,t.y,t.z);let c=l.attributes.normal,h=l.attributes.position,u=new D;for(let d=0;d<c.count;d++)u.fromBufferAttribute(h,d).sub(n).normalize(),u.y+=.55,u.normalize(),c.setXYZ(d,u.x,u.y,u.z);o.push(l)}return o}function Mu(i,e,t){let n=.95+Ae()*.25,s=new qe;s.position.set(i,.17,e),s.rotation.y=Ae()*6,s.scale.setScalar(n),$e.add(s);let r=t?3:3.4;lu([[0,0,0],[.08,1.3,.05],[-.05,r,0]],.3,.2,mg,s);let o=new D(0,t?4.6:5.3,0),a=t?[3.5,1.25,3.5]:[2.7,2.1,2.7],l=[],c=Rg[t?1:0],h=t?6:5;for(let f=0;f<h;f++){let m=f/h*Math.PI*2+Ae(),y=t?2.3:1.5;lu([[0,r-.5,0],[Math.cos(m)*y*.45,r+.7,Math.sin(m)*y*.45],[Math.cos(m)*y,o.y+(t?0:.3),Math.sin(m)*y]],.15,.05,mg,s)}let u=t?60:72;for(let f=0;f<u;f++){let m=Ae()*Math.PI*2,y=Math.acos(1-2*Ae()),g=.55+Ae()*.45,x=new D(Math.sin(y)*Math.cos(m)*a[0]*g,Math.cos(y)*a[1]*g,Math.sin(y)*Math.sin(m)*a[2]*g).add(o);x.y<o.y-a[1]*.75&&(x.y=o.y-a[1]*.75),l.push(...Kb(t?1.6+Ae()*.5:1.25+Ae()*.5,c.asp,x,o,Ae()*3,(Ae()-.5)*.9))}let d=new te(Gs(l),c.m);return d.customDepthMaterial=c.d,d.castShadow=!0,d.receiveShadow=!0,s.add(d),Ci.push({x:i,z:e,r:.55}),s}function Cg(i,e){let t=8.5+Ae()*3,n=(Ae()-.5)*1.6,s=new qe;s.position.set(i,.17,e),s.rotation.y=Ae()*6,$e.add(s),lu([[0,0,0],[n*.25,t*.45,0],[n,t,0]],.36,.22,$b,s);let r=[],o=Rg[2],a=new D(n,t,0),l=30;for(let h=0;h<l;h++){let u=h%4,d=4.4+Ae()*1.2,f=d/o.asp*1.15,m=[.95,.5,.05,-.5][u]+(Ae()-.5)*.22,y=h/l*Math.PI*2*3.3+Ae()*.3,g=1.1+u*.45;for(let x of[-1,1]){let E=new Ct(d,f,7,1);E.rotateX(-Math.PI/2+x*.38),E.translate(d/2,0,0);let b=E.attributes.position;for(let _=0;_<b.count;_++){let v=b.getX(_)/d;b.setY(_,b.getY(_)-g*v*v)}E.rotateZ(m),E.rotateY(y),E.translate(a.x,a.y,a.z);let M=E.attributes.normal;for(let _=0;_<M.count;_++)M.setXYZ(_,0,1,0);r.push(E)}}let c=new te(Gs(r),o.m);c.customDepthMaterial=o.d,c.castShadow=!0,s.add(c),Ci.push({x:i,z:e,r:.7})}var zf=Oe({color:"#35322E",roughness:.5,metalness:.6});function Su(i,e){let t=new qe;t.position.set(i,.18,e);let n=i<0?1:-1;$e.add(t);let s=new te(new _t(.12,.19,.6,10),zf);s.position.y=.3,s.castShadow=!0,t.add(s),lu([[0,.6,0],[0,3.4,0],[0,5.5,0],[n*.35,6.25,0],[n*1.25,6.4,0]],.07,.04,zf,t);let r=new te(new _t(.12,.34,.26,12),zf);r.position.set(n*1.3,6.32,0),r.castShadow=!0,t.add(r);let o=new te(new Sn(.17,10,8),new Tt({color:new me(4,3.2,2)}));return o.scale.y=.6,o.position.set(n*1.3,6.17,0),t.add(o),Ci.push({x:i,z:e,r:.35}),t}{let i=0;for(let e=Rn+30;e>pt+6;e-=17)for(let t of[-1,1]){let n=e+(t>0?8.5:0),s=t*(Gt+1.15),r=i++%5;r===4?Cg(s,n):Mu(s,n,r===1)}for(let e=Rn+20;e>pt+6;e-=26)for(let t of[-1,1])Su(t*(Gt+.75),e-4+(t>0?13:0))}{let i=new as({color:"#2A2622",transparent:!0,opacity:.85}),e=[];for(let t=Rn+6;t>pt+8;t-=13+Ae()*9){let n=9+Ae()*7,s=9+Ae()*7,r=(Ae()-.5)*8,o=14;for(let a=0;a<o;a++){let l=a/o,c=(a+1)/o,h=u=>new D(-gt+u*gt*2,n+(s-n)*u-Math.sin(u*Math.PI)*(1.1+Ae()*.05),t+r*u);e.push(h(l),h(c))}}$e.add(new Bs(new Et().setFromPoints(e),i))}function Ig(){let i=new qe,e=Oe({color:"#B4472E",roughness:.35,metalness:.15}),t=Oe({color:"#C9CCD0",roughness:.25,metalness:.9}),n=Oe({color:"#2A2927",roughness:.9}),s=Oe({color:"#E9DFC8",roughness:.8}),r=Oe({color:"#7A4A2A",roughness:.6}),o=(M,_,v,p,S)=>{let w=S?[M,S,_]:[M,_],R=new gr(w.map(L=>new D(L[0],L[1],L[2]||0))),I=new te(new bo(R,S?10:1,v,8,!1),p);return I.castShadow=!0,i.add(I),I},a=.33,l=.54,c=-.52;i.userData.wheels=[],i.userData.paint=e;for(let M of[l,c]){let _=new qe;_.position.set(M,a,0);let v=new te(new Jn(a-.028,.028,10,36),n),p=new te(new Jn(a-.05,.012,6,36),s),S=new te(new Jn(a-.065,.011,6,36),t);v.castShadow=!0,_.add(v,p,S);let w=[];for(let L=0;L<20;L++){let P=L/20*Math.PI*2,F=L%2?.03:-.03;w.push(new D(Math.cos(P+.5)*.03,Math.sin(P+.5)*.03,F),new D(Math.cos(P)*(a-.07),Math.sin(P)*(a-.07),0))}_.add(new Bs(new Et().setFromPoints(w),new as({color:"#BFC3C7"})));let R=new te(new _t(.03,.03,.1,10),t);R.rotation.x=Math.PI/2,_.add(R),i.add(_),i.userData.wheels.push(_);let I=new te(new Jn(a+.03,.022,6,20,Math.PI*.85),e);I.scale.z=1.25,I.position.set(M,a,0),I.rotation.z=M>0?.25:.55,I.castShadow=!0,i.add(I)}let h=[.02,.3],u=[-.17,.83],d=[.4,.7],f=[.45,1];o(h,u,.02,e),o(d,h,.022,e,[.3,.36]),o([.41,.62],[-.13,.5],.017,e,[.18,.42]),o(d,f,.022,e);for(let M of[-.055,.055])o([d[0],d[1],M],[l,a,M],.014,e,[.47,.5,M]),o([h[0],h[1],M],[c,a,M],.013,e),o([u[0]+.02,.74,M],[c,a,M],.012,e),o([c,a,M],[c-.05,.72,M],.008,t);o(u,[-.2,.9],.014,t);let m=new te(new Sn(.11,12,8),r);m.scale.set(1.35,.35,.85),m.position.set(-.21,.93,0),m.castShadow=!0,i.add(m),o(f,[.4,1.08],.014,t),o([.33,1.08,-.27],[.33,1.08,.27],.012,t,[.44,1.08,0]);for(let M of[-.27,.27]){let _=new te(new _t(.018,.018,.1,8),r);_.rotation.z=Math.PI/2,_.position.set(.3,1.08,M),i.add(_)}let y=Zt(64,64,(M,_,v)=>{M.fillStyle="#C79A5B",M.fillRect(0,0,_,v);for(let p=0;p<v;p+=8)for(let S=p/8%2*8;S<_;S+=16)M.fillStyle="rgba(110,74,36,.55)",M.fillRect(S,p,8,7);M.fillStyle="rgba(255,235,190,.2)";for(let p=0;p<_;p+=8)M.fillRect(p,0,1,v)});y.repeat.set(5,2);let g=Oe({map:y,side:It,roughness:.9}),x=new te(new _t(.2,.15,.24,14,1,!0),g);x.scale.x=.8,x.position.set(.66,.92,0),x.castShadow=!0,i.add(x);let E=new te(new Ua(.15,14),g);E.rotation.x=-Math.PI/2,E.scale.x=.8,E.position.set(.66,.8,0),i.add(E),i.userData.basket=x,o([c-.22,.72,-.07],[c+.2,.72,-.07],.008,t),o([c-.22,.72,.07],[c+.2,.72,.07],.008,t),o([c-.22,.72,-.07],[c-.22,.72,.07],.008,t);let b=new te(new _t(.08,.08,.012,16),t);return b.rotation.x=Math.PI/2,b.position.set(h[0],h[1],.07),i.add(b),i.userData.parkOnly=[b,o([h[0],h[1],.08],[h[0]+.02,h[1]-.16,.1],.009,t),o([h[0],h[1],-.08],[h[0]-.02,h[1]+.16,-.1],.009,t),o([-.1,.3,.06],[-.26,.02,.2],.009,t)],i}var gg=[["\u0643\u0628\u062F\u0629","Ezz El Menoufy","#B23A2E"],["\u0643\u0634\u0631\u064A","Koshary","#B0562F"],["\u0639\u0635\u064A\u0631","Fresh Juice","#C77E3F"],["\u0635\u064A\u062F\u0644\u064A\u0629","Pharmacy","#3E7C6B"],["\u0645\u062E\u0628\u0632","Bakery","#8A5A2B"],["\u0642\u0647\u0648\u0629","Coffee","#5B3A29"],["\u0628\u0642\u0627\u0644\u0629","Grocery","#2F5D8A"],["\u062E\u064A\u0627\u0637","Tailor","#6B4E7A"]];function Zb(){let i=0,e=Oe({color:"#2B2826",roughness:.5,metalness:.7});for(let t=Rn+8;t>pt+8;t-=15.5)for(let n of[-1,1]){let[s,r,o]=gg[i++%gg.length],a=t-(n>0?7:0)+(Ae()-.5)*3,l=Zt(256,128,(y,g,x)=>{y.fillStyle=o,y.fillRect(0,0,g,x),y.strokeStyle="rgba(255,248,230,.9)",y.lineWidth=5,y.strokeRect(7,7,g-14,x-14),y.fillStyle="#FFF6E2",y.textAlign="center",y.textBaseline="middle",y.font='700 54px "Noto Naskh Arabic","Geeza Pro","Noto Sans Arabic",Tahoma,sans-serif',y.fillText(s,g/2,48),y.font="700 24px Karla,system-ui,sans-serif",y.fillText(r,g/2,98,g-30)});l.wrapS=l.wrapT=zn;let c=Oe({map:l,roughness:.6}),h=Oe({color:o,roughness:.6}),u=new te(new St(.07,.62,1.24),[h,h,h,h,c,c]),d=new qe,f=new te(new St(1.24,.62,.07),[h,h,h,h,c,c]);f.castShadow=!0,d.add(f);let m=new te(new St(1.5,.04,.04),e);m.position.set(.1,.36,0),d.add(m),d.position.set(n*(gt-1.05),3.55+Ae()*.5,a),$e.add(d)}}function fp(i,e,t,n){let s=Dl.load(e);s.flipY=!1,s.colorSpace=Mt,s.anisotropy=Math.min(8,Nl),Br(i,r=>{let o=r.scene;o.updateMatrixWorld(!0),o.traverse(h=>{h.isMesh&&(h.castShadow=!0,h.receiveShadow=!0,h.material=Oe(Object.assign({map:s,side:It},n)))});let a=new un().setFromObject(o),l=a.getSize(new D),c=a.getCenter(new D);o.position.set(-c.x,-a.min.y,-c.z),t(o,l)})}var pp={},Pg={roughness:.38,envMapIntensity:1.1};fp(mt.taxi.glb,mt.taxi.tex,(i,e)=>{pp.taxi={src:i,k:4.45/Math.max(e.x,e.z),longX:e.x>e.z}},Pg);for(let i in mt.cars)fp(mt.cars[i].glb,mt.cars[i].tex,(e,t)=>{pp[i]={src:e,k:mt.cars[i].len/Math.max(t.x,t.z),longX:t.x>t.z}},Pg);var Yf=null;fp(mt.cart.glb,mt.cart.tex,(i,e)=>{Yf={src:i,k:2.9/e.y}},{roughness:.7});var cu=[];function na(i){let e=pp[i],t=new qe;t.add(e.src.clone(!0)),t.scale.setScalar(e.k),t.rotation.y=e.longX?Math.PI/2:0;let n=new qe;return n.add(t),n}function Jb(i,e,t,n){let s=na(i);s.position.set(e,.01,t),s.rotation.y=n,$e.add(s),Ci.push({x:e,z:t,r:i==="bus"?2.3:1.9}),cu.push({g:s,name:i,x:e,z:t})}function jb(){let i=Oe({color:"#E4DCCB",roughness:.9}),e=Oe({color:"#2B2620",roughness:.25,metalness:.4}),t=Oe({color:"#7A4A2A",roughness:.6}),n=Ai+bs;[[2.6,.14],[1.7,.28],[.9,.42]].forEach(([r,o])=>{let a=new te(new _t(bs+r,bs+r,o,64),i);a.position.set(0,Zo(0,Ai)+o/2,Ai),a.receiveShadow=!0,$e.add(a)});let s=(r,o,a,l,c,h,u)=>{let d=new te(new St(r,o,a),l);return d.position.set(c,Zo(0,n)+h,u),d.castShadow=!0,d.receiveShadow=!0,$e.add(d),d};s(5.2,5,1.6,i,0,2.9,n-.2),s(3.6,3.9,.3,e,0,2.35,n+.55),s(1.7,3.5,.12,t,-.88,2.15,n+.72),s(1.7,3.5,.12,t,.88,2.15,n+.72),s(6.4,.3,3,i,0,5.55,n+.5);for(let r of[-2.9,2.9]){let o=new te(new _t(.22,.26,5,16),i);o.position.set(r,Zo(0,n)+2.9,n+1.6),o.castShadow=!0,$e.add(o)}Ci.push({x:0,z:Ai,r:bs+2.4,solid:!0})}function Qb(){jb();let i=Gt-1.15;[["taxi",-i,6,0],["sedan",i,-6,Math.PI],["bus",-i,-22,0],["hatch",i,-38,Math.PI],["taxi",i,-57,Math.PI],["sedan",-i,-70,0],["taxi",-i,-96,0],["hatch",i,-90,Math.PI],["bus",i,-128,Math.PI],["taxi",-i,-140,0],["hatch",-i,-118,0],["sedan",i,-150,Math.PI],["taxi",i,-172,Math.PI],["bus",-i,-166,0],["sedan",i,34,Math.PI],["hatch",-i,40,0]].forEach(e=>Jb(...e));for(let[e,t,n]of[[-(gt-1.7),-12,Math.PI/2],[gt-1.7,-44,-Math.PI/2]]){let s=new qe,r=Yf.src.clone(!0);s.add(r),s.scale.setScalar(Yf.k),s.position.set(e,.17,t),s.rotation.y=n,$e.add(s),Ci.push({x:e,z:t,r:1.5})}}function Al(i,e,t){let n=[],s=e==="run"?new $t().setFromAxisAngle(new D(1,0,0),-.4):null,r=new $t;for(let o of i.tracks)if(o.name.endsWith(".quaternion")){if(s&&o.name==="Hips.quaternion"){let a=o.values;for(let l=0;l<a.length;l+=4)r.set(a[l],a[l+1],a[l+2],a[l+3]).premultiply(s),a[l]=r.x,a[l+1]=r.y,a[l+2]=r.z,a[l+3]=r.w}n.push(o)}else if(o.name==="Hips.position"){let a=o.values,l=a[0],c=a[2];for(let h=0;h<a.length;h+=3)a[h]=l,a[h+2]=c,t&&(a[h+1]*=t);n.push(o)}return new ps(e,i.duration,n)}function Lg(i,e,t){let n={extra:e,g:new qe,x:t.x,z:t.z,vx:0,vz:0,yaw:Math.PI,act:{},w:{idle:1,walk:0,run:0},ready:!1,cheerT:0,cheerW:0,gy:0,o:t};return $e.add(n.g),Br(i.glb,s=>{let r=s.scene,o=gu(i.maps.m0,{rough:t.rough,ns:.9,env:.75});r.traverse(a=>{a.isMesh&&(a.material=o,a.castShadow=!0,a.receiveShadow=!0,a.frustumCulled=!1)}),n.g.add(r),n.root=r,n.mixer=new vr(r),n.baseWalk=Al(s.animations[0],"walk");{r.updateMatrixWorld(!0);let a=new un().setFromObject(r);n.baseH=a.max.y-a.min.y}n.act.walk=n.mixer.clipAction(n.baseWalk),n.act.walk.play(),n.act.walk.setEffectiveWeight(0),n.ready=!0;for(let a in e)Br(e[a].glb,l=>{let c=n.mixer.clipAction(Al(l.animations[0],a));n.act[a]=c,a==="cheer"?(c.setLoop(hl,1),c.clampWhenFinished=!1):(c.play(),c.setEffectiveWeight(a==="idle"?1:0))})}),n}var U=Lg(mt.m.nada,{idle:mt.m.nada_idle,run:mt.m.nada_run,cheer:mt.m.nada_cheer},{x:0,z:12,rough:.92,walkV:1.45,runV:4.4}),Dg={};for(let i of["idle","cheer"])mt.m["bear_"+i]&&(Dg[i]=mt.m["bear_"+i]);var Q=Lg(mt.m.bear,Dg,{x:1.1,z:13,rough:1,walkV:.85,runV:3.4}),Ng=[];function eE(i,e,t,n,s){let r=mt.m[i];if(!r)return;let o={g:new qe,x:e,z:t,dir:n,v:1.05+Ae()*.35,ready:!1,pause:0};$e.add(o.g),Ng.push(o),Br(r.glb,a=>{let l=a.scene,c=gu(r.maps.m0,{rough:.9,ns:.9,env:.75});s&&c.color.set(s),l.traverse(h=>{h.isMesh&&(h.material=c,h.castShadow=!0,h.receiveShadow=!0,h.frustumCulled=!1)}),o.g.add(l),o.mixer=new vr(l),o.act=o.mixer.clipAction(Al(a.animations[0],"walk")),o.act.play(),o.act.time=Ae()*3,o.ready=!0})}function Fg(i){for(let e of Ng){if(!e.ready)continue;e.pause>0?(e.pause-=i,e.act.timeScale=0):(e.z+=e.dir*e.v*i,e.act.timeScale=e.v/1.3,(e.z<pt+4||e.z>Rn+30)&&(e.dir*=-1,e.pause=.6+Ae()*2));let t=U.x-e.x,n=U.z-e.z,s=Math.hypot(t,n);s<.8&&s>.001&&(U.x+=t/s*(.8-s),U.z+=n/s*(.8-s)),e.g.position.set(e.x,.17,e.z);let o=(e.dir>0?0:Math.PI)-e.g.rotation.y;for(;o>Math.PI;)o-=Math.PI*2;for(;o<-Math.PI;)o+=Math.PI*2;e.g.rotation.y+=o*Math.min(1,i*4),e.mixer.update(i)}}[["ped1",-(gt-1.9),-10,-1],["ped2",gt-1.9,-30,1],["ped1",gt-2.6,-78,-1,"#E9D9C8"],["ped2",-(gt-2.5),-60,1,"#F0E0E6"],["ped3",-(gt-1.7),-95,1],["ped3",gt-1.6,2,-1,"#E6EAD8"],["ped2",gt-2.2,-128,-1,"#E4ECF2"],["ped1",-(gt-2.1),-150,1],["ped3",-(gt-2.4),-120,-1,"#F2E2D2"]].forEach(i=>eE(...i));function ia(i,e){if(!i.ready)return;let t=Math.hypot(i.vx,i.vz),n=i.o,s=!!i.act.run,r=!!i.act.idle,o=(n.walkV+n.runV)/2,a=i.riding?{idle:1,walk:0,run:0}:{idle:t<.15?1:0,walk:t>=.15&&(t<o||!s)?1:0,run:t>=o&&s?1:0},l=Math.min(1,e*9);for(let u of["idle","walk","run"])i.w[u]+=(a[u]-i.w[u])*l;i.cheerT>0&&(i.cheerT-=e,(t>.4||i.cheerT<=0)&&(i.cheerT=0,i.act.cheer.fadeOut(.25))),i.cheerW+=((i.cheerT>0?1:0)-i.cheerW)*Math.min(1,e*8);let c=1-i.cheerW;if(r&&i.act.idle.setEffectiveWeight(i.w.idle*c),i.act.walk.setEffectiveWeight((i.w.walk+(r?0:i.w.idle*1e-4))*c),s&&i.act.run.setEffectiveWeight(i.w.run*c),i.act.walk.timeScale=!r&&t<.15?0:Math.max(.55,Math.min(s?1.7:2.8,t/n.walkV)),s&&(i.act.run.timeScale=Math.max(.7,Math.min(1.35,t/n.runV))),t>.2){let d=Math.atan2(i.vx,i.vz)-i.yaw;for(;d>Math.PI;)d-=Math.PI*2;for(;d<-Math.PI;)d+=Math.PI*2;i.yaw+=d*Math.min(1,e*11)}let h=Zo(i.x,i.z)+(i.lift||0);i.gy+=(h-i.gy)*Math.min(1,e*14),i.g.position.set(i.x,i.gy,i.z),i.g.rotation.y=i.yaw,i.mixer.update(ei?Math.min(e,.016):e),i.root&&(i.riding?iE(i,e):(i.root.position.y||i.root.position.z)&&i.root.position.set(0,0,0)),i.pal&&(i.pal.position.y=t>.3&&!ei?Math.abs(Math.sin(Yt*10))*.17:0)}var Vn={seatY:1,seatZ:-.03,bb:[.3,.23],crank:.16,pedX:.12,gripX:.25,gripY:1.1,gripZ:.5,lean:.3},hu=new D,xg=new D,tE=new D,nE=new D,uu=new $t,kf=new $t;function $f(i,e){i.parent.updateWorldMatrix(!0,!1),i.parent.getWorldQuaternion(kf),i.quaternion.premultiply(kf.clone().invert().multiply(e).multiply(kf))}function Kf(i,e,t){e.updateWorldMatrix(!0,!1),hu.setFromMatrixPosition(i.matrixWorld),xg.setFromMatrixPosition(e.matrixWorld).sub(hu).normalize(),uu.setFromUnitVectors(xg,t),$f(i,uu)}function _g(i,e,t,n,s){t.updateWorldMatrix(!0,!1);let r=new D().setFromMatrixPosition(i.matrixWorld),o=tE.setFromMatrixPosition(e.matrixWorld),a=nE.setFromMatrixPosition(t.matrixWorld),l=r.distanceTo(o),c=o.distanceTo(a),h=n.clone().sub(r),u=Math.max(.05,Math.min(l+c-.004,h.length()));h.normalize();let d=(l*l-c*c+u*u)/(2*u),f=Math.sqrt(Math.max(0,l*l-d*d)),m=s.clone().addScaledVector(h,-s.dot(h)).normalize(),y=r.clone().addScaledVector(h,d).addScaledVector(m,f);Kf(i,e,y.clone().sub(r).normalize()),e.updateWorldMatrix(!0,!1);let g=new D().setFromMatrixPosition(e.matrixWorld);Kf(e,t,r.clone().addScaledVector(h,u).sub(g).normalize())}function iE(i,e){let t=i.root,n=i.g,s=i.bn||(i.bn=Object.fromEntries(["Hips","neck","LeftUpLeg","LeftLeg","LeftFoot","LeftToeBase","RightUpLeg","RightLeg","RightFoot","RightToeBase","LeftArm","LeftForeArm","LeftHand","RightArm","RightForeArm","RightHand"].map(l=>[l,t.getObjectByName(l)])));i.crank=(i.crank||0)+Math.min(9,Math.hypot(i.vx,i.vz)*1.15)*e,n.updateMatrixWorld(!0);let r=n.worldToLocal(hu.setFromMatrixPosition(s.Hips.matrixWorld));t.position.y+=Vn.seatY-r.y,t.position.z+=Vn.seatZ-r.z,n.updateMatrixWorld(!0);let o=(l,c,h)=>n.localToWorld(new D(l,c,h)),a=(l,c,h)=>new D(l,c,h).applyQuaternion(n.quaternion).normalize();$f(s.Hips,uu.setFromAxisAngle(a(1,0,0),Vn.lean)),s.neck&&$f(s.neck,uu.setFromAxisAngle(a(1,0,0),-Vn.lean*.8));for(let l of["Left","Right"]){let c=s[l+"UpLeg"],h=Math.sign(n.worldToLocal(hu.setFromMatrixPosition(c.matrixWorld)).x)||1,u=i.crank+(h>0?Math.PI:0);_g(c,s[l+"Leg"],s[l+"Foot"],o(h*Vn.pedX,Vn.bb[0]+Math.cos(u)*Vn.crank+.1,Vn.bb[1]+Math.sin(u)*Vn.crank-.06),a(0,.25,1)),s[l+"ToeBase"]&&Kf(s[l+"Foot"],s[l+"ToeBase"],a(0,-.35,1)),_g(s[l+"Arm"],s[l+"ForeArm"],s[l+"Hand"],o(h*Vn.gripX,Vn.gripY,Vn.gripZ),a(h*.6,-1,-.3))}i.bikeCrank&&(i.bikeCrank.rotation.z=-i.crank)}function Es(i){i.act.cheer&&(i.act.cheer.reset().setEffectiveWeight(1).fadeIn(.2).play(),i.cheerT=Math.min(3.2,i.act.cheer.getClip().duration-.3))}var Sl={x0:-(gt-1.5),x1:gt-1.5,z0:pt-2,z1:Rn},ru=(i,e)=>i>Sl.x0&&i<Sl.x1&&e>Sl.z0&&e<Sl.z1||i>xn.x0&&i<xn.x1&&e>xn.z0&&e<=xn.z1+.5;function sE(i,e){for(let t of Ci){let n=i.x-t.x,s=i.z-t.z,r=Math.hypot(n,s),o=t.r+e;r<o&&r>1e-4&&(i.x+=n/r*(o-r),i.z+=s/r*(o-r))}}function yg(i,e,t,n){ru(i.x+e,i.z+t)?(i.x+=e,i.z+=t):ru(i.x+e,i.z)?i.x+=e:ru(i.x,i.z+t)&&(i.z+=t),sE(i,n)}var Zf=(i,e)=>hp.some(t=>i>t.x0-.6&&i<t.x1+.6&&e>t.z0-.6&&e<t.z1+.6),rE=(i,e)=>Zf(i,e)||Ci.some(t=>t.r>=1.5&&Math.hypot(i-t.x,e-t.z)<t.r+.2||t.r>=.5&&t.r<.8&&Math.hypot(i-t.x,e-t.z)<.42),An=null,rt={},Ts=document.getElementById("stick"),Ug=document.getElementById("knob"),Jf=i=>{let e=In.getBoundingClientRect();return{x:i.clientX-e.left,y:i.clientY-e.top}};In.addEventListener("pointerdown",i=>{try{In.setPointerCapture(i.pointerId)}catch{}let e=Jf(i);if(ct){ct.held=!0,!ct.paused&&!Ji&&ct.down&&ct.down(e);return}An={id:i.pointerId,sx:e.x,sy:e.y,x:e.x,y:e.y}});In.addEventListener("pointermove",i=>{if(ct){ct.held&&ct.move&&!ct.paused&&!Ji&&ct.move(Jf(i));return}if(An&&An.id===i.pointerId){let e=Jf(i);An.x=e.x,An.y=e.y}});var Og=i=>{ct&&(ct.held=!1),An&&An.id===i.pointerId&&(An=null)};In.addEventListener("pointerup",Og);In.addEventListener("pointercancel",Og);window.addEventListener("keydown",i=>{rt[i.key]=1});window.addEventListener("keyup",i=>{rt[i.key]=0});var jf={},wi=0,bl=0,Ys=5.2,jo=!1,Hf=0,Qo=new D;function Bg(i){if(ct){uE(i);return}let e=0,t=0;if(An){let B=An.x-An.sx,k=An.y-An.sy,H=Math.hypot(B,k),K=38;if(H>5){let G=Math.min(1,H/K);e=B/H*G,t=k/H*G}Ts.style.display="block",Ts.style.left=An.sx+"px",Ts.style.top=An.sy+"px",Ug.style.transform=`translate(${e*26}px,${t*26}px)`}else Ts.style.display="none";(rt.ArrowUp||rt.w)&&(t-=1),(rt.ArrowDown||rt.s)&&(t+=1),(rt.ArrowLeft||rt.a)&&(e-=1),(rt.ArrowRight||rt.d)&&(e+=1);let n=sa()?0:Math.min(1,Math.hypot(e,t)),s=n<.05?0:fi?3.2+n*6.3:n<.6?U.o.walkV*(.6+n):U.o.walkV*1.2+(U.o.runV-U.o.walkV*1.2)*((n-.6)/.4),r=Math.cos(wi),o=Math.sin(wi),a=0,l=0;if(n>.05){let B=e/n,k=t/n;a=(B*r-k*o)*s,l=(B*o+k*r)*s}let c=Math.min(1,i*9);U.vx+=(a-U.vx)*c,U.vz+=(l-U.vz)*c;let h=U.x,u=U.z;if(yg(U,U.vx*i,U.vz*i,.4),i>0&&(U.vx=(U.x-h)/i*.5+U.vx*.5,U.vz=(U.z-u)/i*.5+U.vz*.5),fi){let B=Math.sin(U.yaw),k=Math.cos(U.yaw);Q.x=U.x+B*.9,Q.z=U.z+k*.9,Q.vx=Q.vz=0,Q.yaw=U.yaw,Q.lift=.7,Q.g.scale.setScalar(Q.g.scale.x+(.5-Q.g.scale.x)*Math.min(1,i*10));let H=Math.hypot(U.vx,U.vz);qn.userData.wheels.forEach(K=>{K.rotation.z-=H*i/.33})}else{let B=U.yaw,k=U.x-Math.cos(B)*.9+Math.sin(B)*.45,H=U.z+Math.sin(B)*.9+Math.cos(B)*.45,K=k-Q.x,G=H-Q.z,$=Math.hypot(K,G),re=$<.2?0:Math.min(3.5,$*3.5),ge=Math.min(1,i*8),ae=$>0?K/$:0,q=$>0?G/$:0;Q.vx+=(U.vx*.95+ae*re-Q.vx)*ge,Q.vz+=(U.vz*.95+q*re-Q.vz)*ge,yg(Q,Q.vx*i,Q.vz*i,.35),$>9&&(Q.x=k,Q.z=H);let oe=Q.x-U.x,fe=Q.z-U.z,Re=Math.hypot(oe,fe);Re<.75&&Re>.001&&(Q.x+=oe/Re*(.75-Re),Q.z+=fe/Re*(.75-Re))}if(fi||(Q.lift=0,Q.g.scale.setScalar(Q.g.scale.x+(1-Q.g.scale.x)*Math.min(1,i*10))),ia(U,i),ia(Q,i),Fg(i),gE(i),Math.hypot(U.vx,U.vz)>.6){let k=Math.atan2(U.vx,-U.vz)-wi;for(;k>Math.PI;)k-=Math.PI*2;for(;k<-Math.PI;)k+=Math.PI*2;Math.abs(k)<2.7&&(wi+=k*Math.min(1,i*3))}let f=Ye.aspect>.7?6.1:5.4,m=B=>{let k=Math.sin(B),H=Math.cos(B),K=G=>rE(U.x-k*G,U.z+H*G);for(let G=1;G<=14;G++)if(K(f*G/14)){let $=f*(G-1)/14,re=f*G/14;for(let ge=0;ge<5;ge++){let ae=($+re)/2;K(ae)?re=ae:$=ae}return Math.max(.6,$-.25)}return f},y=Math.sin(wi),g=Math.cos(wi),x=Zf(U.x-y*3.4,U.z+g*3.4)||Zf(U.x-y*1.7,U.z+g*1.7),E=0,b=m(wi);if(x)for(let B of[.5,-.5,1,-1,1.5,-1.5]){let k=m(wi+B);if(k>b+.4&&(b=k,E=B,k>=f))break}bl+=(E-bl)*Math.min(1,i*3);let M=wi+bl,_=m(M);!jo||_<Ys?Ys=_:Ys+=(_-Ys)*Math.min(1,i*2.4);let v=Math.sin(M),p=Math.cos(M),S=Math.max(0,(3-Ys)/3);Ye.position.set(U.x-v*Ys,2.55+S*.5,U.z+p*Ys);let w=U.x+v*3.5*(1-S),R=U.z-p*3.5*(1-S),I=Math.hypot(U.x,U.z-Ai),L=Math.max(0,Math.cos(Math.atan2(-U.x,-(Ai-U.z))-M)),P=Math.max(0,Math.min(1,(95-I)/60))*L;Hf+=(P-Hf)*Math.min(1,i*2);let F=1.75-S*.3+Hf*2.6;if(jo?Qo.lerp(new D(w,F,R),Math.min(1,i*8)):(Qo.set(w,F,R),jo=!0),Ye.lookAt(Qo),jf.cam){let[B,k,H]=jf.cam;Ye.position.set(U.x+Math.sin(U.yaw+B)*k,H,U.z+Math.cos(U.yaw+B)*k),Ye.lookAt(U.x,1,U.z)}kr.position.copy(Ye.position),dp(),lp(0,Math.round(U.z/30)*30-18)}var ce=i=>document.getElementById(i),mp="nadoudah-cairo-v1",wt={honey:0,seen:{},jars:{},stars:{}};try{let i=JSON.parse(localStorage.getItem(mp));i&&(wt=Object.assign(wt,i)),wt.stars||(wt.stars={})}catch{}var gp=()=>{try{localStorage.setItem(mp,JSON.stringify(wt))}catch{}},Ii=[{id:"kebda",short:"Kebda",name:"Ezz El Menoufy kebda",x:-4.9,z:-12,game:"kebda",lines:[["Poohah","Kebda! Ezz El Menoufy, all the way from Dokki."],["Nadoudah","Nadoudah ga3ana."],["Poohah","The cook says: you grill it, you eat it."],["Nadoudah","Fine. But photo first, then we eat."]],post:[["Poohah","I put honey on mine."],["Nadoudah","Eih el thankh da!?"],["Poohah","The cook saw a scrap of paper blow down the street, toward the koshary cart."]]},{id:"koshary",short:"Koshary",name:"Koshary cart",x:4.9,z:-44,game:"koshary",lines:[["Poohah","Koshary! You build your own tub here."],["Nadoudah","Rice, lentils, pasta, chickpeas, sauce, onions. In that order."],["Poohah","And honey?"],["Nadoudah","No honey."]],post:[["Poohah","He saw the paper too. It flew on toward the Tower."],["Poohah","The Tower is far. There is a taxi a little further down."]]},{id:"taxi",short:"Taxi",name:"Taxi stand",x:2.2,z:-57,game:"drive",lines:[["Poohah","It is a long way to the Tower. Taxi?"],["Nadoudah","Ana to3ebt. Yalla."],["Poohah","You drive. I will hold the honey."]]},{id:"tower",short:"Tower",name:"Cairo Tower",x:0,z:pt-22,game:"finale",lines:[["Nadoudah","Ahmadoudah? I am at the Tower!"],["Ahmadoudah (on the phone)","One minute... I am in the bathroom."],["Nadoudah","kehkehkehkehkeh. Of course you are."],["Poohah","Look! Under the bench. The first piece of the recipe!"]]}],zg=i=>Ii[Ii.indexOf(i)-1],Rl=i=>{let e=zg(i);return!!e&&!wt.seen[e.id]},Gf=(i,e)=>Zt(128,160,t=>{t.clearRect(0,0,128,160),t.fillStyle=i,t.beginPath(),t.arc(64,62,50,Math.PI*.85,Math.PI*.15),t.lineTo(64,152),t.closePath(),t.fill(),t.fillStyle="#FFFDF8",t.beginPath(),t.arc(64,62,34,0,7),t.fill(),t.fillStyle=i,t.font="700 50px Georgia,serif",t.textAlign="center",t.textBaseline="middle",t.fillText(e,64,64)}),kg={todo:Gf("#B0562F","!"),done:Gf("#5E8C7A","\u2713"),lock:Gf("#8A7A63","\u2022")},bu=i=>wt.seen[i.id]?"done":Rl(i)?"lock":"todo";for(let i of Ii)i.pin=new yo(new fr({map:kg[bu(i)],depthTest:!0,fog:!1})),i.pin.position.set(i.x,3.4,i.z),$e.add(i.pin);var oE=()=>Ii.forEach(i=>{i.pin.material.map=kg[bu(i)]}),aE=Oe({color:"#E8A22C",roughness:.15,metalness:0,transparent:!0,opacity:.92,emissive:new me("#7A4A00"),emissiveIntensity:.6}),lE=Oe({color:"#B0562F",roughness:.5});function xp(){let i=new qe,e=new te(new _t(.17,.15,.3,14),aE),t=new te(new _t(.18,.18,.07,14),lE);return t.position.y=.185,e.castShadow=!0,i.add(e,t),i}var _p=[];[[3,4],[-3,-4],[6.4,-20],[-6.5,-30],[0,-36],[3,-52],[-6.4,-66],[2,-84],[-2,-98],[6.5,-110],[-6.5,-124],[0,-138],[3,-152],[-3,-166],[0,-180],[-14,pt-12],[14,pt-12],[-24,pt-40],[24,pt-40]].forEach(([i,e],t)=>{let n=xp();n.position.set(i,Zo(i,e)+1,e),n.visible=!wt.jars[t],$e.add(n),_p.push({g:n,x:i,z:e,i:t})});var fi=!1,qn=Ig();qn.userData.parkOnly.forEach(i=>{i.visible=!1});qn.rotation.y=-Math.PI/2;qn.position.set(0,0,.21);qn.visible=!1;U.g.add(qn);var Nr=null;{let i=new qe,e=Oe({color:"#C9CCD0",roughness:.3,metalness:.9}),t=Oe({color:"#2A2927",roughness:.9});i.position.set(.02,.3,0);for(let s of[1,-1]){let r=new te(new St(.03,.16,.014),e);r.position.set(0,s*.08,s*.075);let o=new te(new St(.1,.022,.09),t);o.position.set(0,s*.16,s*.12),o.castShadow=!0,i.add(r,o)}let n=new te(new _t(.085,.085,.012,20),e);n.rotation.x=Math.PI/2,n.position.z=.06,i.add(n),qn.add(i),U.bikeCrank=i}function As(i){fi=i,U.riding=i,qn.visible=i,Nr&&(Nr.visible=!i&&!wt.rode),i&&(wt.rode=1,gp()),ce("bike").textContent=i?"Walk":"Bike",ce("bike").classList.toggle("on",i)}ce("bike").addEventListener("click",()=>{sa()||As(!fi)});var Ss=null,Ur=0,Ms=null,Ji=!1,Cl=!1,Qf=0,ct=null,cE=0,sa=()=>!!Ss||Ji||Cl||!!ct,Or=()=>cE++%2?"Yaaay yaaay yay \u{1F483}\u{1F3FD}":"Heeeeeh heeeeeh heeeeeh";function zt(i,e){let t=ce("toast");t.textContent=i,t.classList.add("on"),Ur=e||2.2}function Hg(){let[i,e]=Ss.lines[Ss.i];ce("dname").textContent=i,ce("dtext").textContent=e,ce("dlg").dataset.who=i.split(" ")[0]}function yp(i,e){fi&&As(!1),Ss={lines:i,i:0,then:e},Bn.classList.add("talking"),ce("dlg").classList.add("on"),Hg()}function Gg(){if(!Ss)return;if(++Ss.i<Ss.lines.length){Hg();return}let i=Ss.then;Ss=null,ce("dlg").classList.remove("on"),Bn.classList.remove("talking"),Qf=.5,i&&i()}ce("dlg").addEventListener("click",Gg);function ep(i){Cl=!0,ce("fade").classList.add("on"),setTimeout(()=>{i(),ce("fade").classList.remove("on"),Cl=!1},620)}function du(i,e,t){U.x=i,U.z=e,U.vx=U.vz=0,U.yaw=t+Math.PI,wi=t,bl=0,jo=!1,Q.x=i+.9,Q.z=e+.3,Q.vx=Q.vz=0}function Vg(i,e,t,n){ep(()=>{du(i,e,t),n&&zt(n)})}function Rs(i,e){ce("cardbody").innerHTML=i,ce("cardclose").style.display=e?"none":"",ce("card").classList.add("on"),Ji=!0}function fn(){ce("card").classList.remove("on"),Ji=!1}ce("cardclose").addEventListener("click",fn);function vp(i){Rs(`<div class="stars">${"\u2605".repeat(i.stars)}<span>${"\u2605".repeat(3-i.stars)}</span></div><h2>${i.title}</h2><p>${i.text}</p><p class="gain">+${i.honey} honey</p><div class="two"><button id="r_again">Again</button><button id="r_done" class="pri">Continue</button></div>`,!0),ce("r_again").onclick=()=>{fn(),i.again()},ce("r_done").onclick=()=>{fn(),i.done()}}function Wg(i){if(!sa()){if(Rl(i)){zt(`${zg(i).short} first. Poohah insists.`);return}wt.seen[i.id]?np[i.game](i):yp(i.lines,()=>np[i.game](i))}}function Eu(i,e,t){let n=!wt.seen[i.id],s=(n?5+e*2:e)+(t||0);return wt.seen[i.id]=1,wt.stars[i.id]=Math.max(wt.stars[i.id]||0,e),wt.honey+=s,gp(),oE(),{first:n,gain:s}}ce("talk").addEventListener("click",()=>{Ms&&Wg(Ms)});function hE(i){let e=Eu(i,3);return Es(U),Es(Q),Cl=!0,setTimeout(()=>{Cl=!1,Rs('<div class="stamp">Recipe piece 1 of 12</div><h2>Cairo</h2><p class="recipe">"...start with a jar of honey, and someone to share it with."</p><div class="post"><p>Nadoudah,</p><p>This is where it started. First date, Cairo Tower. I was nervous, you had the big smile, and I have been following it around the world ever since.</p><p>Ten more pieces to go. I will be out of the bathroom by then.</p><p class="sig">Ahmadoudah</p></div>')},1500),e}function Ul(i,e){fi&&As(!1),ct=i,Bn.classList.add("mg"),ce("mgt").textContent=e,ce("mgs").textContent="",An=null,U.g.visible=!1,Q.g.visible=!1}function Ri(){ct&&(ct.cleanup(),ct=null,Bn.classList.remove("mg"),Ye.fov=50,Ye.updateProjectionMatrix(),jo=!1,U.g.visible=!0,Q.g.visible=!0,ce("snap").classList.remove("on"),Xn.visible=!1)}ce("mgp").addEventListener("click",()=>{!ct||Ji||(ct.paused=!0,Rs(ct.city?'<h2>Paused</h2><div class="two"><button id="p_leave">\u2039 Home</button><button id="p_go" class="pri">Resume</button></div>':'<h2>Paused</h2><div class="two"><button id="p_leave">Leave game</button><button id="p_go" class="pri">Resume</button></div>',!0),ce("p_go").onclick=()=>{fn(),ct.paused=!1},ce("p_leave").onclick=()=>{if(ct.city){Pr(),location.href=ex();return}fn(),Ri()})});function uE(i){Ts.style.display="none",!ct.paused&&!Ji&&ct.tick(i),Ur>0&&(Ur-=i,Ur<=0&&ce("toast").classList.remove("on")),Fg(i),kr.position.copy(Ye.position),dp(),lp(0,Math.round(U.z/30)*30-18)}var Xn=new qe,ws=new qe;Xn.visible=!1;$e.add(Xn);Xn.add(ws);{let i=Oe({map:Zt(128,128,s=>{s.fillStyle="#9A6A3C",s.fillRect(0,0,128,128);for(let r=0;r<26;r++)s.fillStyle=`rgba(${60+Math.random()*40},${35+Math.random()*25},15,${.12+Math.random()*.14})`,s.fillRect(0,Math.random()*128,128,1+Math.random()*3)}),roughness:.75}),e=Oe({map:Zt(64,64,s=>{s.fillStyle="#F3EADD",s.fillRect(0,0,64,64),s.fillStyle="#B0562F",s.fillRect(0,4,64,3),s.fillRect(0,10,64,1)}),roughness:.95}),t=new te(new St(2.2,.05,2.4),i);t.position.set(0,-.025,.65),t.receiveShadow=!0,t.castShadow=!0;let n=new te(new St(2.16,.95,2.36),e);n.position.set(0,-.53,.65),Xn.add(t,n)}function Xg(i,e){let t=i*5.75;Xn.position.set(t,Zo(t,e)+1.02,e),Xn.rotation.y=-i*Math.PI/2,Xn.visible=!0,ws.clear(),Xn.updateMatrixWorld(!0)}function qg(){let i=Math.max(1.55,Math.min(2.7,.5/(Math.tan(Ye.fov*Math.PI/360)*Ye.aspect)));Ye.position.copy(Xn.localToWorld(new D(0,i*.66,i*.82))),Ye.lookAt(Xn.localToWorld(new D(0,.1,-.04)))}var vg=new Ya,Mg=new Zn;function dE(i,e){vg.setFromCamera(new ue(i.x/In.clientWidth*2-1,-(i.y/In.clientHeight*2-1)),Ye),Mg.set(new D(0,1,0),-(Xn.position.y+e));let t=vg.ray.intersectPlane(Mg,new D);return t?Xn.worldToLocal(t):null}var Wn=(i,e,t,n,s)=>{let r=new te(i,e);return r.position.set(t||0,n||0,s||0),r.castShadow=!0,r.receiveShadow=!0,ws.add(r),r},tp=[["rice","#E9DFC6","#FFFFFF"],["lentils","#7A4E2E","#4E2F18"],["pasta","#E3BE62","#F6E2A0"],["chickpeas","#D9B06A","#F2D9A4"],["sauce","#B8321F","#D9523A"],["onions","#8A4A1C","#C98A3A"]],qs=tp.map(([i,e,t],n)=>Oe({roughness:n===4?.35:.9,map:Zt(64,64,s=>{s.fillStyle=e,s.fillRect(0,0,64,64);for(let r=0;r<90;r++){s.fillStyle=r%3?t:"rgba(0,0,0,.18)";let o=Math.random()*64,a=Math.random()*64;n===2||n===5?s.fillRect(o,a,6,2):n===4?(s.globalAlpha=.25,s.fillRect(o,a,9,3),s.globalAlpha=1):(s.beginPath(),s.arc(o,a,n===3?3:1.6,0,7),s.fill())}})})),Sg=Oe({color:"#E8A22C",roughness:.2,emissive:new me("#7A4A00"),emissiveIntensity:.5}),bg=Oe({color:"#C9CCD0",roughness:.28,metalness:.9,side:It});function Yg(i){let s=.041400000000000006,r=.36,o=.5,a={i:0,n:0,miss:0,honey:0,pts:0,piece:null,wait:.5,honeyAt:[2,4],grow:[],done:!1};Xg(1,i.z);let l=Wn(new _t(.17,.135,.27,40,1,!0),Oe({color:"#EAF4F2",transparent:!0,opacity:.2,roughness:.05,side:It,depthWrite:!1}),0,.27/2+.004,0);l.castShadow=!1,l.renderOrder=3;let c=Wn(new Jn(.17,.006,8,40),Oe({color:"#F4FAF9",roughness:.1}),0,.27+.004,0);c.rotation.x=Math.PI/2,Wn(new _t(.135,.135,.006,32),Oe({color:"#DCE8E6",roughness:.2}),0,.003,0);let h=new qe;ws.add(h);let u=new te(new Sn(.092,22,10,0,Math.PI*2,Math.PI/2,Math.PI/2),bg),d=new te(new _t(.008,.008,.46,8),bg),f=new te(new Sn(.078,18,12),qs[0]);d.position.set(0,.2,-.07),d.rotation.x=-.32,f.scale.y=.55,f.position.y=-.02,u.castShadow=!0,h.add(u,d,f);let m=xp();m.scale.setScalar(.5),h.add(m),h.visible=!1;let y=Wn(new Sn(.078,18,12),qs[0]);y.scale.y=.6,y.visible=!1;let g=tp.map((v,p)=>{let S=new qe;S.position.set(-.3+p*.12,0,.42);let w=new te(new Sn(.05,16,8,0,Math.PI*2,Math.PI/2,Math.PI/2),Oe({color:"#F3EADD",roughness:.4,side:It}));w.position.y=.05,w.castShadow=!0;let R=new te(new Sn(.043,14,8),qs[p]);return R.scale.y=.45,R.position.y=.042,S.add(w,R),ws.add(S),S}),x=v=>.135+(.17-.135)*(v/.27);function E(){let v=a.honeyAt[0]===a.i;v&&a.honeyAt.shift();let p=(Math.random()<.5?1:-1)*Math.PI/2;a.piece={honey:v,ph:p,life:0,speed:2+a.i*.32,state:"swing",x:Math.sin(p)*r,y:o,vy:0},u.visible=d.visible=f.visible=!v,m.visible=v,v||(f.material=qs[a.i]),h.position.set(a.piece.x,o,0),h.visible=!0,ce("mgs").textContent=v?"Poohah wants to add honey. Do not tap!":`Next: ${tp[a.i][0]} \xB7 ${a.i}/6`}function b(){let v=a.piece,p=Math.abs(v.x)/.17;if(a.piece=null,y.visible=!1,a.wait=.55,v.honey){if(p<1.1){a.honey++,zt("Eih el thankh da!? Honey in the koshary.");let I=Wn(new _t(x(a.i*s)*.9,x(a.i*s)*.9,.004,28),Sg,0,a.i*s+.012,0);I.castShadow=!1}else M(v.x,Sg),zt("Honey on the counter. Close one.");return}if(p>=1.1){a.miss++,M(v.x,qs[a.i]),zt("Missed the tub");return}let S=p<.3?"Perfect":p<.75?"Good":"Messy";a.pts+=S==="Perfect"?1:S==="Good"?.7:.4,zt(S,.9);let w=a.i*s+.008,R=Wn(new _t(x(w+s)*.965,x(w)*.965,s,36),qs[a.i],0,w,0);if(R.geometry.translate(0,s/2,0),R.scale.y=.05,R.castShadow=!1,a.grow.push(R),S==="Messy")for(let I=0;I<6;I++){let L=Wn(new Sn(.014+Math.random()*.01,8,6),qs[a.i],Math.sign(v.x)*(.21000000000000002+Math.random()*.1),.012,(Math.random()-.5)*.2);L.scale.y=.6}++a.i===6&&(a.done=!0,a.wait=1,ce("mgs").textContent="Done \xB7 6/6",h.visible=!1)}function M(v,p){let S=Wn(new _t(.07,.08,.008,18),p,v,.005,.02);S.scale.z=.7,S.castShadow=!1}function _(){let v=a.pts/6,p=v>=.85&&!a.miss&&!a.honey?3:v>=.6?2:1,S=Eu(i,p);vp({stars:p,title:p===3?Or():p===2?"A proper koshary.":"Edible. Just.",text:`Aim ${Math.round(v*100)}% \xB7 ${a.miss} missed \xB7 ${a.honey?"honey got in":"no honey"}`,honey:S.gain,again:()=>{Ri(),Yg(i)},done:()=>{Ri(),S.first&&i.post&&yp(i.post)}})}Ul({tick(v){qg();for(let S of a.grow)S.scale.y+=(1-S.scale.y)*Math.min(1,v*9);g.forEach((S,w)=>{let R=w===a.i&&!a.done?1.3:w<a.i?.72:1;S.scale.setScalar(S.scale.x+(R-S.scale.x)*Math.min(1,v*8))});let p=a.piece;if(!p){a.wait-=v,a.wait<=0&&(a.done?(a.wait=99,_()):E());return}if(p.state==="swing")p.ph+=v*p.speed,p.life+=v,p.x=Math.sin(p.ph)*r,h.position.set(p.x,o,0),m.rotation.y+=v*2,p.honey&&p.life>2.6&&(a.piece=null,a.wait=.4,h.visible=!1,zt("No honey. Good.",1.2));else{p.vy-=7*v,p.y+=p.vy*v,(p.honey?h:y).position.set(p.x,p.y,0),p.honey||(h.position.y+=v*.9);let S=Math.abs(p.x)<.17*1.1?a.i*s+.05:.04;p.y<=S&&(p.honey&&(h.visible=!1),b())}},down(){let v=a.piece;!v||v.state!=="swing"||v.life<.2||(v.state="drop",v.honey||(f.visible=!1,y.material=qs[a.i],y.visible=!0,y.position.set(v.x,v.y-.02,0)))},hint(){let v=a.piece;return v&&v.state==="swing"&&!v.honey&&v.life>.25&&Math.abs(v.x)<.07?{tap:1}:null},cleanup(){ws.clear()}},"Koshary")}function $g(i){let t=[0,.03,.08],n={got:0,waste:0,photos:0,pieces:[],fly:[],spawnT:.6,photo:null,done:!1,wait:0,told:!1};Xg(-1,i.z),Wn(new _t(.34,.34,.03,44),Oe({color:"#2B2B2E",roughness:.32,metalness:.85}),t[0],.015,t[2]);let s=Wn(new _t(.3,.3,.002,44),Oe({color:"#3A332C",roughness:.12,metalness:.6}),t[0],.032,t[2]);s.castShadow=!1;let r=Oe({color:"#D9A55B",roughness:.7}),o=[-.24,0,.24].map(b=>{Wn(new Sn(.1,18,12),r,b,.03,.52).scale.set(.6,.3,1.25);let _=Wn(new Sn(.1,18,12),r,b+.07,.06,.52);return _.scale.set(.6,.34,1.25),_.rotation.z=-.9,{x:b,n:0,top:_}}),a=new me("#7A2E3A"),l=new me("#8B5A2B"),c=new me("#1B1714"),h=new me("#FFF4DC"),u=new me("#5ED08A"),d=new me("#D2452F"),f=[0,1,2,3,4].map(b=>{let M=b/5*Math.PI*2+.3;return{x:t[0]+Math.cos(M)*.2,z:t[2]+Math.sin(M)*.2,p:null}});function m(){let b=f.filter(p=>!p.p);if(!b.length)return;let M=b[Math.floor(Math.random()*b.length)],_=Wn(new Sn(.05,12,8),Oe({color:a.clone(),roughness:.45}),M.x,.05,M.z);_.scale.set(1.25,.45,.95),_.rotation.y=Math.random()*3;let v=Wn(new za(.066,.08,28),new Tt({color:h.clone(),transparent:!0,opacity:.95,side:It,depthWrite:!1,fog:!1}),M.x,.036,M.z);v.rotation.x=-Math.PI/2,v.castShadow=!1,v.receiveShadow=!1,M.p={s:M,m:_,ring:v,t:0,dur:3-n.got*.07},n.pieces.push(M.p)}function y(b){b.s.p=null,n.pieces.splice(n.pieces.indexOf(b),1),ws.remove(b.ring)}function g(b,M){n.waste++,y(b),ws.remove(b.m),zt(M,1.1)}function x(){let b=n.waste<=2&&n.photos===3?3:n.waste<=6?2:1,M=Eu(i,b,n.photos);vp({stars:b,title:b===3?Or():b===2?"Good kebda.":"The cook is worried.",text:`12 grilled \xB7 ${n.waste} wasted \xB7 ${n.photos}/3 photos`,honey:M.gain,again:()=>{Ri(),$g(i)},done:()=>{Ri(),M.first&&i.post&&yp(i.post)}})}function E(b){n.photo&&(n.photo=null,ce("snap").classList.remove("on"),b?(n.photos++,ce("flash").classList.add("on"),setTimeout(()=>ce("flash").classList.remove("on"),140),zt("Got the photo. Now eat.",1.2)):zt("Poohah ate it first. kehkehkehkehkeh",1.6),n.got>=12&&(n.done=!0,n.wait=1.1))}ce("snap").onclick=()=>E(!0),Ul({tick(b){qg(),ce("mgs").textContent=n.photo?"Photo first!":`Tap when the ring turns green \xB7 ${n.got}/12`;for(let _ of n.fly.slice()){_.t+=b/.38;let v=Math.min(1,_.t);if(_.m.position.set(_.x0+(_.x1-_.x0)*v,.05+Math.sin(v*Math.PI)*.22+.02*v,_.z0+(_.z1-_.z0)*v),v>=1&&(n.fly.splice(n.fly.indexOf(_),1),_.m.scale.multiplyScalar(.8),_.roll.n===4&&(_.roll.top.rotation.z=-.1,_.roll.top.position.set(_.roll.x,.1,.52),!n.photo))){n.photo={t:2};let p=ce("snap");p.classList.remove("on"),p.offsetWidth,p.classList.add("on")}}if(n.done){n.wait-=b,n.wait<=0&&(n.wait=99,x());return}if(n.photo){n.photo.t-=b,n.photo.t<=0&&E(!1);return}n.spawnT-=b;let M=n.got<4?2:n.got<8?3:4;n.spawnT<=0&&n.pieces.length<M&&n.got+n.pieces.length<13&&(m(),n.spawnT=.5+Math.random()*.45);for(let _ of n.pieces.slice()){_.t+=b/_.dur;let v=_.t;_.m.material.color.copy(v<.62?a.clone().lerp(l,v/.62):v<.92?l:l.clone().lerp(c,Math.min(1,(v-.92)/.2))),_.ring.scale.setScalar(Math.max(1,2.1-1.1*Math.min(1,v/.62))),_.ring.material.color.copy(v<.6?h:v<.93?u:d),_.m.position.y=.05+(ei?0:Math.sin(Yt*30+_.s.x*40)*.0025),v>1.15&&g(_,"Burnt!")}},down(b){if(n.photo||n.done)return;let M=dE(b,.04);if(!M)return;let _=null,v=.12;for(let p of n.pieces){let S=Math.hypot(p.s.x-M.x,p.s.z-M.z);S<v&&(v=S,_=p)}if(_)if(_.t<.58)g(_,n.told?"Still raw!":"Eih el thankh da!? Still raw."),n.told=!0;else if(_.t>.95)g(_,"Burnt!");else{let p=o[Math.min(2,Math.floor(n.got/4))];y(_),n.got++,p.n++,n.fly.push({m:_.m,t:0,roll:p,x0:_.s.x,z0:_.s.z,x1:p.x,z1:.4+p.n*.05})}},hint(){let b=n.pieces.find(_=>_.t>.66&&_.t<.88);if(!b)return null;let M=Xn.localToWorld(new D(b.s.x,.05,b.s.z)).project(Ye);return{x:(M.x+1)/2*In.clientWidth,y:(1-M.y)/2*In.clientHeight}},cleanup(){ws.clear(),ce("snap").onclick=null}},"Kebda grill")}function Kg(i){ep(()=>{let e=[-3.1,0,3.1],t=Gt-1.15,n=cu.find(u=>u.name==="taxi"&&u.z===-57),s=n.g,r=cu.filter(u=>u.z<-62&&u!==n);r.forEach(u=>{u.g.visible=!1});let o={x:t,tx:t,z:-57,v:0,bumps:0,honey:0,imm:0,shake:0,done:!1,ended:!1,held:!1},a=[],l=[];for(let u=-76;u>-154;u-=9.8){let d=Math.random()<.32,f=Math.floor(Math.random()*3),m=(f+1+Math.floor(Math.random()*2))%3,y=d?[f,m]:[f];for(let b of y){let M=Math.random()<.14?"bus":Math.random()<.5?"sedan":"hatch",_=na(M);_.rotation.y=Math.PI;let v={g:_,x:e[b],z:u+(Math.random()-.5)*2,len:M==="bus"?5.2:4.2,v:1.6+Math.random()*.8};_.position.set(v.x,.01,v.z),$e.add(_),a.push(v)}let g=[0,1,2].filter(b=>!y.includes(b)),x=g[Math.floor(Math.random()*g.length)],E=xp();E.scale.setScalar(1.5),E.position.set(e[x],1,u-4.9),$e.add(E),l.push(E)}let c=u=>{o.tx=Math.max(-3.5,Math.min(3.5,(u.x/In.clientWidth-.5)*2*4.6))};function h(){let u=o.bumps===0?3:o.bumps<=2?2:1,d=Eu(i,u,o.honey);vp({stars:u,title:u===3?Or():u===2?"Arrived. Mostly intact.":"The taxi needs a rest.",text:`${o.bumps} bump${o.bumps===1?"":"s"} \xB7 ${o.honey} honey on the road`,honey:d.gain,again:()=>{Ri(),Kg(i)},done:()=>ep(()=>{o.arrived=!0,Ri(),du(0,pt-9,0),zt("The Tower plaza.")})})}Ye.fov=58,Ye.updateProjectionMatrix(),Ul({tick(u){o.done?(o.v+=(0-o.v)*Math.min(1,u*1.6),o.tx=0,o.v<.35&&!o.ended&&(o.ended=!0,h())):(o.v+=(10.5-o.v)*Math.min(1,u*1.5),(rt.ArrowLeft||rt.a)&&(o.tx-=8*u),(rt.ArrowRight||rt.d)&&(o.tx+=8*u),o.tx=Math.max(-3.5,Math.min(3.5,o.tx)),o.z<pt+6&&(o.done=!0));let d=Math.max(-6.5*u,Math.min(6.5*u,o.tx-o.x));o.x+=d,o.z-=o.v*u,o.imm-=u,o.shake=Math.max(0,o.shake-u),s.position.set(o.x,.01+(ei?0:Math.sin(Yt*9)*.012),o.z),s.rotation.y=Math.PI-(u>0?d/u:0)*.028;for(let m of a)m.z-=m.v*u,m.g.position.z=m.z,o.imm<=0&&!o.done&&Math.abs(m.z-o.z)<(m.len+4.45)/2*.86&&Math.abs(m.x-o.x)<1.6&&(o.bumps++,o.v=4.5,o.imm=1.6,o.shake=.35,zt(o.bumps===1?"Ya kulpa, gathma, haywana, yabeteeth":"Beeeeep!",1.4));for(let m of l)m.visible&&(m.rotation.y+=u*2,Math.hypot(m.position.x-o.x,m.position.z-o.z)<1.7&&(m.visible=!1,o.honey++));for(let m of _p)m.g.visible&&Math.hypot(m.x-o.x,m.z-o.z)<1.7&&(m.g.visible=!1,wt.jars[m.i]=1,o.honey++);U.x=o.x,U.z=o.z;let f=o.shake>0&&!ei?Math.sin(Yt*60)*o.shake*.25:0;Ye.position.set(o.x*.72+f,3.2,o.z+7.6),Ye.lookAt(o.x*.82,1.3,o.z-10),ce("mgs").textContent=`Drag to steer \xB7 ${o.bumps} bump${o.bumps===1?"":"s"} \xB7 ${o.honey} honey`},down(u){c(u)},move(u){c(u)},hint(){let u=e.map(m=>a.some(y=>Math.abs(y.x-m)<1&&y.z<o.z+3&&y.z>o.z-24)),d=e.reduce((m,y,g)=>Math.abs(y-o.x)<Math.abs(e[m]-o.x)?g:m,0),f=u[d]?[0,1,2].filter(m=>!u[m]).sort((m,y)=>Math.abs(m-d)-Math.abs(y-d))[0]:d;return f==null?null:(e[f]/9.2+.5)*In.clientWidth},cleanup(){a.forEach(u=>$e.remove(u.g)),l.forEach(u=>$e.remove(u)),r.forEach(u=>{u.g.visible=!0}),s.position.set(t,.01,-57),s.rotation.y=Math.PI,o.arrived||du(i.x,i.z+1.6,0)}},"Taxi to the Tower")})}var np={kebda:$g,koshary:Yg,drive:Kg,finale:hE},Ir=ce("mini"),fE=Ir.getContext("2d"),pE=0;function mE(){let i=Ir.clientWidth,e=Ir.clientHeight,t=2;if(!i)return;Ir.width!==i*t&&(Ir.width=i*t,Ir.height=e*t);let n=fE,s=.9,r=l=>i/2+l*s,o=l=>e*.62+(l-U.z)*s;n.setTransform(t,0,0,t,0,0),n.fillStyle="#CDBD9F",n.fillRect(0,0,i,e),n.fillStyle="#F6E3C8",n.fillRect(r(xn.x0),o(xn.z0),(xn.x1-xn.x0)*s,(xn.z1-xn.z0)*s),n.fillStyle="#F3EADD",n.fillRect(r(-gt),o(pt),gt*2*s,(Rn-pt)*s),n.fillStyle="#8F8780",n.fillRect(r(-Gt),o(pt),Gt*2*s,(Rn-pt)*s),n.strokeStyle="#F3EADD",n.lineWidth=1,n.setLineDash([3,4]),n.beginPath(),n.moveTo(r(0),o(pt)),n.lineTo(r(0),o(Rn)),n.stroke(),n.setLineDash([]),n.fillStyle="#B0562F",n.beginPath(),n.arc(r(0),o(Ai),Math.max(4,bs*s),0,7),n.fill(),n.fillStyle="#FFFDF8",n.beginPath(),n.arc(r(0),o(Ai),Math.max(1.5,bs*s*.45),0,7),n.fill();let a=Ii.find(l=>!wt.seen[l.id]);for(let l of Ii){let c=bu(l),h=o(l.z),u=Math.max(7,Math.min(e-7,h)),d=Math.max(7,Math.min(i-7,r(l.x*1.5))),f=u!==h;l===a&&!ei&&(n.strokeStyle="rgba(176,86,47,.5)",n.lineWidth=1.5,n.beginPath(),n.arc(d,u,6+Yt*1.6%1*5,0,7),n.stroke()),n.fillStyle=c==="done"?"#5E8C7A":c==="lock"?"#8A7A63":"#B0562F",n.beginPath(),n.arc(d,u,f?3.5:5,0,7),n.fill(),n.strokeStyle="#FFFDF8",n.lineWidth=1.5,n.stroke()}n.save(),n.translate(r(U.x),o(U.z)),n.rotate(Math.atan2(Math.sin(U.yaw),-Math.cos(U.yaw))),n.fillStyle="#2B2620",n.strokeStyle="#FFFDF8",n.lineWidth=1.5,n.beginPath(),n.moveTo(0,-7),n.lineTo(5,5),n.lineTo(0,2.5),n.lineTo(-5,5),n.closePath(),n.fill(),n.stroke(),n.restore(),n.fillStyle="rgba(43,38,32,.82)",n.fillRect(0,e-15,i,15),n.fillStyle="#FFFDF8",n.font="700 9.5px Karla,sans-serif",n.textAlign="center",n.textBaseline="middle",n.fillText("MAP",i/2,e-7)}var Ml=[[Rn-6,318],[-12,268],[-44,204],[-57,146],[pt-22,70]];function Zg(){if(sa())return;Rs('<h2>Cairo</h2><canvas id="bigmap" width="560" height="700"></canvas><p class="sub">Tap a stop you have finished to jump back to it.</p><button id="again" class="link">Start Cairo again</button>'),ce("again").onclick=()=>{if(ce("again").dataset.sure){try{localStorage.removeItem(mp)}catch{}location.reload()}else ce("again").dataset.sure=1,ce("again").textContent="Tap again to erase Cairo progress"};let i=ce("bigmap"),e=i.getContext("2d");e.setTransform(2,0,0,2,0,0),e.fillStyle="#EFE3CD",e.fillRect(0,0,280,350),e.strokeStyle="#D9CBB0",e.lineWidth=30,e.lineCap="round",e.beginPath(),e.moveTo(140,326),e.lineTo(140,96),e.stroke(),e.strokeStyle="#9C948C",e.lineWidth=18,e.stroke(),e.strokeStyle="#F3EADD",e.lineWidth=1.5,e.setLineDash([6,7]),e.stroke(),e.setLineDash([]),e.fillStyle="#F6E3C8",e.beginPath(),e.ellipse(140,72,62,30,0,0,7),e.fill(),e.fillStyle="#D9D2C8",e.strokeStyle="#B0562F",e.lineWidth=2,e.beginPath(),e.moveTo(131,70),e.lineTo(134,14),e.lineTo(146,14),e.lineTo(149,70),e.closePath(),e.fill(),e.stroke(),e.fillStyle="#B0562F",e.fillRect(129,22,22,7),e.fillRect(138,4,4,10);let t=Ii.map((s,r)=>({sp:s,x:r===3?140:s.x<0?112:168,y:Ml[r+1][1],left:s.x<0}));for(let{sp:s,x:r,y:o,left:a}of t){let l=bu(s),c=l==="done"?"#5E8C7A":l==="lock"?"#8A7A63":"#B0562F",h=Ii.indexOf(s);e.fillStyle=c,e.beginPath(),e.arc(r,o,11,0,7),e.fill(),e.strokeStyle="#FFFDF8",e.lineWidth=2,e.stroke(),e.fillStyle="#FFFDF8",e.font="700 12px Karla,sans-serif",e.textAlign="center",e.textBaseline="middle",e.fillText(l==="done"?"\u2713":String(h+1),r,o+.5);let u=h===3?214:a?92:188;e.textAlign=h===3?"left":a?"right":"left",e.fillStyle="#2B2620",e.font="700 13px Karla,sans-serif",e.fillText(s.short,u,o-7),e.font="12px Karla,sans-serif",e.fillStyle=l==="done"?"#C77E3F":"#8A7A63",e.fillText(l==="done"?"\u2605".repeat(wt.stars[s.id]||1)+" \xB7 Go":l==="lock"?"locked":"next",u,o+9)}let n=Ml[0][1];for(let s=0;s<Ml.length-1;s++){let[r,o]=Ml[s],[a,l]=Ml[s+1];U.z<=r&&(n=U.z<=a?l:o+(l-o)*((r-U.z)/(r-a)))}e.fillStyle="#2B2620",e.strokeStyle="#FFFDF8",e.lineWidth=2,e.beginPath(),e.moveTo(140,n-9),e.lineTo(147,n+6),e.lineTo(140,n+2),e.lineTo(133,n+6),e.closePath(),e.fill(),e.stroke(),i.onclick=s=>{let r=i.getBoundingClientRect(),o=(s.clientY-r.top)/r.height*350,a=t.find(c=>Math.abs(c.y-o)<26);if(!a)return;if(!wt.seen[a.sp.id]){zt(Rl(a.sp)?"Locked. Finish the stop before it.":"Not visited yet.");return}fn(),fi&&As(!1);let l=a.sp;Vg(l.x+(l.x<0?1.6:l.x>0?-1.6:0),l.z+2.6,0)}}Ir.addEventListener("click",Zg);function gE(i){Ur>0&&(Ur-=i,Ur<=0&&ce("toast").classList.remove("on")),Qf-=i;let e=null,t=3.8;for(let r of Ii){let o=Math.hypot(U.x-r.x,U.z-r.z);o<t&&(t=o,e=r);let a=Math.hypot(r.x-Ye.position.x,r.z-Ye.position.z),l=Math.max(.35,Math.min(2.2,a/15));r.pin.scale.set(1.3*l,1.62*l,1),r.pin.position.y=3.3+l*.5+(ei?0:Math.sin(Yt*2.5+r.z)*.12)}Ms=e;let n=ce("talk");Ms&&!sa()&&Qf<=0?(n.textContent=Rl(Ms)?`${Ms.name} \xB7 locked`:(wt.seen[Ms.id]?"Again: ":"")+Ms.name,n.classList.toggle("lock",Rl(Ms)),n.classList.add("on")):n.classList.remove("on");for(let r of _p)r.g.visible&&(r.g.rotation.y+=i*1.6,Math.hypot(U.x-r.x,U.z-r.z)<1.15&&(r.g.visible=!1,wt.jars[r.i]=1,wt.honey+=1,gp()));ce("honey").textContent=wt.honey;let s=Ii.find(r=>!wt.seen[r.id]);ce("next").textContent=s?`${s.short} \xB7 ${Math.round(Math.hypot(U.x-s.x,U.z-s.z))} m`:"Cairo complete",++pE%3===0&&mE()}vu("pot",mt.m.pot,{ns:.6,env:1.1,rough:.35});var Il={tuk:[1.95,Math.PI/2],bar:[.85,0],scaff:[2.6,Math.PI/2],cart:[1.4,0],scoot:[1.3,-Math.PI/2],cat:[.7,0],magnet:[1,0],shield:[1,0],x2:[1,0],rhino:[1.75,0]};for(let i in Il)vu(i,mt.m[i],{ns:.6,env:i==="magnet"||i==="shield"||i==="x2"?1.1:.8});function xE(){let i=Cn.scaff;if(i.opened)return;i.opened=!0;let e=i.geo.clone(),t=e.attributes.position,n=e.index.array;e.computeBoundingBox();let s=e.boundingBox,r=(s.min.x+s.max.x)/2,o=(s.min.z+s.max.z)/2,a=(s.max.x-s.min.x)/2,l=(s.max.z-s.min.z)/2,c=s.min.y+(s.max.y-s.min.y)*.62,h=[];for(let u=0;u<n.length;u+=3){let d=0,f=0,m=0;for(let y=0;y<3;y++){let g=n[u+y];f+=t.getX(g),d+=t.getY(g),m+=t.getZ(g)}f/=3,d/=3,m/=3,(d>c||Math.abs(f-r)>a*.72&&Math.abs(m-o)>l*.72)&&h.push(n[u],n[u+1],n[u+2])}e.setIndex(h),i.geo=e}function fu(i,e){i==="scaff"&&xE();let t=Cn[i],[n,s]=Il[i],r=new te(t.geo,t.mat);return r.matrixAutoUpdate=!1,r.matrix.copy(wl(t,e||0,0,n,s)),r.castShadow=!0,r.frustumCulled=!1,r}var Ki=4e3,wn=new qe;wn.visible=!1;$e.add(wn);var Jg="nadoudah-run-v1",st={best:0,honey:0,day:"",done:{},runs:0};try{let i=JSON.parse(localStorage.getItem(Jg));i&&(st=Object.assign(st,i))}catch{}var ea=()=>{try{localStorage.setItem(Jg,JSON.stringify(st))}catch{}},vs=null,nu=null;function Pt(i,e,t){if(st.mute)return;try{vs||(vs=new(window.AudioContext||window.webkitAudioContext),nu=vs.createGain(),nu.gain.value=.5,nu.connect(vs.destination)),vs.state==="suspended"&&vs.resume()}catch{return}t=t||{};let n=vs.currentTime+(t.at||0),s=vs.createOscillator(),r=vs.createGain();s.type=t.type||"sine",s.frequency.setValueAtTime(i,n),t.to&&s.frequency.exponentialRampToValueAtTime(t.to,n+e),r.gain.setValueAtTime(1e-4,n),r.gain.exponentialRampToValueAtTime(t.vol||.15,n+.012),r.gain.exponentialRampToValueAtTime(1e-4,n+e),s.connect(r),r.connect(nu),s.start(n),s.stop(n+e+.03)}var _E=[523.25,587.33,659.25,783.99,880,1046.5,1174.66,1318.5],yE=[["honey","Grab {n} honey in one run",[25,40,60]],["dist","Ride {n} m in one run",[400,700,1e3]],["hops","Hop {n} open manholes in one run",[4,7,10]],["ducks","Duck {n} laundry lines in one run",[3,5,8]],["rides","Catch the taxi",[1,1,2]],["total","Ride {n} m today, all runs added up",[1500,2500,4e3]]];function jg(){let i=new Date,e=`${i.getFullYear()}-${i.getMonth()+1}-${i.getDate()}`;st.day!==e&&(st.day=e,st.done={},st.today=0,ea());let t=0;for(let s of e)t=t*31+s.charCodeAt(0)>>>0;let n=[0,1,2,3,4,5];for(let s=5;s>0;s--){t=t*1103515245+12345>>>0;let r=t%(s+1);[n[s],n[r]]=[n[r],n[s]]}return n.slice(0,3).map((s,r)=>{let[o,a,l]=yE[s],c=l[(t>>r*3)%3];return{id:o,need:c,text:a.replace("{n}",c)}})}var Qg=!1,we=null,ip=!1,Vf=[];function pu(i){if(i!==ip){if(ip=i,i){Vf.length=0;for(let e of $e.children)e.isLight||e===kr||e===pn.target||e===U.g||e===Q.g||e===wn||e===ln||(Vf.push([e,e.visible]),e.visible=!1)}else{for(let[e,t]of Vf)e.visible=t;dp()}wn.visible=i}}function vE(){Qg=!0,we={slots:[],props:[],cars:{},live:new Map,loop:{"-1":0,1:0}};let i=new qe;wn.add(i),we.ground=i;let e=720,t=Zt(512,512,(h,u,d)=>{h.fillStyle="#77726C",h.fillRect(0,0,u,d),Hr(h,u,d,9e3,()=>`rgba(${Ae()>.5?"25,24,23":"150,146,140"},${.05+Ae()*.12})`)}),n=(h,u,d,f)=>(h.position.set(u,d,f),h.receiveShadow=!0,i.add(h),h);{let h=new te(new Ct(1800,e+600),Oe({color:"#C9AE8A",roughness:1}));h.rotation.x=-Math.PI/2,n(h,0,-.06,0);let u=new te(new Ct(Gt*2,e),zr(t,cp,2,e/5,{roughness:.88}));u.rotation.x=-Math.PI/2,n(u,0,0,0);for(let f of[-1,1]){n(new te(new St(gt-Gt+14,.17,e),zr(xu,_u,(gt-Gt+14)/2.4,e/2.4,{roughness:.82})),f*(Gt+(gt-Gt+14)/2),.085,0);let m=new St(.3,.2,e),y=m.attributes.uv,g=m.attributes.position;for(let E=0;E<y.count;E++)y.setXY(E,g.getZ(E)/2.4,.5);let x=n(new te(m,Oe({map:Fl,roughness:.8})),f*(Gt+.1),.1,0);x.castShadow=!0}let d=[];for(let f of[-1.6,1.6])for(let m=-e/2+3;m<e/2;m+=6){let y=new Ct(.14,2.6);y.rotateX(-Math.PI/2),y.translate(f,.012,m),d.push(y)}n(new te(Gs(d),Oe({color:"#E4DCCB",roughness:.7,transparent:!0,opacity:.85})),0,0,0)}let s=["b1","b3","b2","b3","b1","b2","b3","b2","b1"];for(let h of[-1,1]){let u=0,d=h<0?0:4;for(;u<540;){let f=s[d++%s.length],m=Cn[f],y=Lr[f],g=y.h/m.size.y,x=m.size.x*g*.86,E=m.size.z*g*.86,b=h*(gt+E/2-.2),M=y.yaw+(h<0?Math.PI/2:-Math.PI/2),_=Ae()<.5,v=ta[Math.floor(Ae()*ta.length)],p=.012*m.size.y,S=Dr[f],w=(L,P)=>Ks[P+v]||(Ks[P+v]=Object.assign(L.mat.clone(),{color:new me(v)})),R=(L,P)=>{let F=new te(L,P);return F.matrixAutoUpdate=!1,F.frustumCulled=!1,F.receiveShadow=!0,wn.add(F),F},I={s:h,off:u+x/2,hi:R(m.geo,w(m,f)),lo:R(S.geo,w(S,"i"+f)),px:new te(new St(E-.9,y.h*.94,x-.9),up),z:0,place(L){this.z=L,this.hi.matrix.copy(wl(m,b,L,y.h,M,_,p)),this.lo.matrix.copy($o(S,b,L,y.h,M,_,p)),this.px.position.set(b,y.h*.47,L),this.x=b}};I.px.castShadow=!0,wn.add(I.px),we.slots.push(I),u+=x+.25}we.loop[h]=u}for(let h of[-1,1]){for(let u=0;u<10;u++){let d=Mu(h*(Gt+1.5),0,u%5===2);wn.add(d),we.props.push({g:d,off:u*48+(h<0?0:24)})}for(let u=0;u<8;u++){let d=Su(h*(Gt+.9),0);wn.add(d),we.props.push({g:d,off:u*60+(h<0?30:0)+9})}}{let h=Cn.tower,u=au/h.size.y,d=new Ce().makeScale(u*Fr,u,u*Fr).multiply(new Ce().makeTranslation(-h.mid.x,-h.box.min.y,-h.mid.z)).multiply(h.base),f=new te(h.geo,Object.assign(h.mat.clone(),{color:new me("#E9E2D6"),roughness:.95}));f.matrixAutoUpdate=!1,f.matrix.copy(d),f.frustumCulled=!1,we.tower=new qe,we.tower.add(f),wn.add(we.tower)}{let h=Cn.pot,u=.95/h.size.y;h.mat.emissive=new me("#FFFFFF"),h.mat.emissiveMap=h.mat.map,h.mat.emissiveIntensity=.08,we.potBase=new Ce().makeScale(u,u,u).multiply(new Ce().makeTranslation(-h.mid.x,-h.mid.y,-h.mid.z)).multiply(h.base),we.pots=new pr(h.geo,h.mat,96),we.pots.frustumCulled=!1,we.pots.castShadow=!0,we.pots.count=0,wn.add(we.pots)}let r=h=>{let u=Dl.load(h.src);return u.colorSpace=Mt,u.anisotropy=Math.min(8,Nl),u},o=r(mt.run.hole),a=r(mt.run.line);we.holeGeo=new Ct(3.1,3.1),we.holeGeo.rotateX(-Math.PI/2),we.holeMat=Oe({map:o,transparent:!0,alphaTest:.35,roughness:.9,polygonOffset:!0,polygonOffsetFactor:-2});let l=Gt+.6,c=l*mt.run.line.h/mt.run.line.w;we.lineGeo=Gs([new Ct(l,c).translate(-l/2,3.05-c/2,0),new Ct(l,c).rotateY(Math.PI).translate(l/2,3.05-c/2,0)]),we.lineMat=Oe({map:a,alphaTest:.5,side:It,roughness:.9}),we.lineDepth=new xr({depthPacking:Fh,map:a,alphaTest:.5}),we.poleMat=Oe({color:"#5B4A3A",roughness:.8}),we.pool={hole:[],line:[],taxi:[],sedan:[],hatch:[],bus:[]},we.rideTaxi=na("taxi"),we.rideTaxi.visible=!1,we.rideTaxi.rotation.y=Math.PI,wn.add(we.rideTaxi)}function ME(i){let e=i.t==="car"?i.name:i.t==="pow"?i.kind:i.t==="cross"?"cart":i.skin||i.t;we.pool[e]=we.pool[e]||[];let t=we.pool[e],n=t&&t.pop();if(!n&&Il[e]){if(n=new qe,e==="scaff"){let s=Cn.scaff,r=s.size.z*Il.scaff[0]/s.size.y;for(let o of di){let a=new qe;a.add(fu("scaff")),a.scale.x=3.2/r,a.position.x=o,n.add(a)}}else if(n.add(fu(e)),i.t==="pow"){for(let r of n.children)r.material=r.material.clone(),r.material.emissive=new me("#FFFFFF"),r.material.emissiveMap=r.material.map,r.material.emissiveIntensity=.25;let s=new te(new Jn(.95,.06,8,36),new Tt({color:"#FFD36B",transparent:!0,opacity:.9,fog:!1}));s.position.y=.5,n.add(s)}wn.add(n)}if(!n){if(i.t==="car")n=na(i.name);else if(i.t==="hole")n=new te(we.holeGeo,we.holeMat),n.receiveShadow=!0;else if(i.t==="line"){n=new qe;let s=new te(we.lineGeo,we.lineMat);s.customDepthMaterial=we.lineDepth,s.castShadow=!0,n.add(s);for(let r of[-1,1]){let o=new te(new _t(.06,.08,3.2,8),we.poleMat);o.position.set(r*(Gt+.55),1.6,0),o.castShadow=!0,n.add(o)}}else if(i.t==="finish"){n=new qe;let s=Oe({color:"#7A4A2A",roughness:.7});for(let a of[-5.6,5.6]){let l=new te(new _t(.13,.16,6.4,12),s);l.position.set(a,3.2,0),l.castShadow=!0,n.add(l)}let r=new te(new Ct(11.2,1.7),new Tt({side:It,fog:!1,map:Zt(1024,156,a=>{a.fillStyle="#B0562F",a.fillRect(0,0,1024,156),a.fillStyle="#F3EADD",a.fillRect(0,10,1024,6),a.fillRect(0,140,1024,6),a.font="700 92px Georgia,serif",a.textAlign="center",a.textBaseline="middle",a.fillText("\u0648\u0635\u0644\u0646\u0627!   ARRIVED",512,82)})}));r.position.set(0,5.5,0),n.add(r);let o=new te(new Ct(10.2,1.6),Oe({roughness:.8,map:Zt(256,40,a=>{for(let l=0;l<2;l++)for(let c=0;c<13;c++)a.fillStyle=(c+l)%2?"#2B2620":"#FFFDF8",a.fillRect(c*20,l*20,20,20)})}));o.rotation.x=-Math.PI/2,o.position.y=.03,o.receiveShadow=!0,n.add(o)}else if(i.t==="taxi"){n=new qe;let s=na("taxi");s.scale.setScalar(.6),n.add(s);let r=new Tt({color:"#FFD36B",transparent:!0,opacity:.85,fog:!1}),o=new te(new Jn(1.75,.07,8,40),r);o.rotation.x=Math.PI/2,o.position.y=.45;let a=new te(new _t(1.2,1.5,7,24,1,!0),new Tt({color:"#FFE9A8",transparent:!0,opacity:.16,side:It,depthWrite:!1,fog:!1}));a.position.y=3.2,n.add(o,a)}wn.add(n)}return n.visible=!0,n.userData.kind=e,n}var sp=null,mu=[{id:1,name:"To the kebda cart",goal:500,tier:0},{id:2,name:"To the koshary cart",goal:800,tier:1},{id:3,name:"To the taxi stand",goal:1100,tier:1,v0:14},{id:4,name:"To the Tower",goal:1500,tier:2,v0:15}],Wf=i=>i.id===1||!!(st.stages||{})[i.id-1];function Pl(i,e){Qg||vE(),fn(),pu(!0);let t=ag(i||(Date.now()^Math.random()*1e9)>>>0,e?{goal:e.goal,tier:e.tier,v0:e.v0}:{}),n=jg(),s={},r=null,o=0,a=0,l=0,c=0,h=.3,u=0,d=0;U.g.rotation.x=U.g.rotation.z=0,Q.g.rotation.x=Q.g.rotation.z=0;for(let[,y]of we.live)y.visible=!1,we.pool[y.userData.kind].push(y);we.live.clear();for(let y of we.slots)y.z=1e9;we.rideTaxi.visible=!1,Ye.fov=58,Ye.updateProjectionMatrix();{let y=null;try{y=((JSON.parse(localStorage.getItem("nadoudah-home-v1"))||{}).wear||{}).bike}catch{}let g={red:"#B4472E",teal:"#2FA6A0",mustard:"#D2A52A",pink:"#E79AB0",cream:"#EDE3CC",black:"#2A2927"}[y];g&&qn.userData.paint&&qn.userData.paint.color.set(g)}let f=y=>{let g=t.chasing?-1:1;y==="l"?s.dx=-g:y==="r"?s.dx=g:y==="u"?s.hop=!0:s.duck=!0},m=()=>{let y=Math.round(t.z),g=!e&&y>st.best;st.runs++,st.today=(st.today||0)+y,g&&(st.best=y);let x=0,E=n.map(M=>{let _=M.id==="dist"?y:M.id==="total"?st.today:t[M.id],v=!!st.done[M.id],p=_>=M.need;return p&&!v&&(st.done[M.id]=1,x+=15),`<div class="mrow ${p?"ok":""}"><span>${p?"\u2713":"\u25CB"}</span>${M.text}<em>${p?v?"done":"+15":Math.min(_,M.need)+"/"+M.need}</em></div>`}).join("");st.honey+=t.honey+x,ea();let b={car:"Ya kulpa, gathma, haywana, yabeteeth",tuk:"Ya kulpa, gathma, haywana, yabeteeth",scoot:"Ya kulpa, gathma, haywana, yabeteeth",hole:"Ana to3ebt. Who left that open?",bar:"Ana to3ebt. Who digs up a road at this hour?",cat:"Eih el thankh da!? Tomatoes everywhere.",cart:"Eih el thankh da!? Oranges in my hair.",scaff:"Ana to3ebt. That was my forehead."}[t.cause]||"Eih el thankh da!? Laundry in my face.";if(t.won){let M=t.pots?t.honey/t.pots:1,_=1+(M>=.5?1:0)+(M>=.8?1:0),v=!(st.stages||{})[e.id];st.stages=st.stages||{},st.stages[e.id]=Math.max(st.stages[e.id]||0,_);let p=v?30:5;st.honey+=p,ea();let S=mu[e.id];Rs(`<div class="kick">Stage ${e.id} \xB7 ${e.name}</div><div class="stars">${"\u2605".repeat(_)}<span>${"\u2605".repeat(3-_)}</span></div><h2>${Or()}</h2><p>Arrived with ${t.honey} of ${t.pots} honey pots.${_<3?" Grab more pots for more stars.":""}</p><p class="gain">+${t.honey+x+p} honey</p>${E}<div class="two"><button id="r_done">Stages</button><button id="r_again" class="pri">${S?"Next stage":"Ride again"}</button></div>`,!0),ce("r_again").onclick=()=>{fn(),Ri(),Pl(0,S||e)},ce("r_done").onclick=()=>{fn(),Ri(),Bn.classList.contains("runonly")&&Ll()};return}Rs(`<div class="kick">${e?"Stage "+e.id+" \xB7 "+y+" of "+e.goal+" m":g?"New best!":"Best "+st.best+" m"}</div><h2 class="big">${y} m</h2><p>${b}</p><p class="gain">+${t.honey+x} honey</p>${E}<div class="two"><button id="r_done">Done</button><button id="r_again" class="pri">Ride again</button></div>`,!0),ce("r_again").onclick=()=>{fn(),Ri(),Pl(0,e)},ce("r_done").onclick=()=>{fn(),Ri(),Bn.classList.contains("runonly")&&Ll()}};Ul({tick(y){if(rt.ArrowLeft&&(rt.ArrowLeft=0,f("l")),rt.ArrowRight&&(rt.ArrowRight=0,f("r")),rt.ArrowUp&&(rt.ArrowUp=0,f("u")),rt.ArrowDown&&(rt.ArrowDown=0,f("d")),t.dead)l===0&&!t.won&&Pt(700,.5,{to:120,type:"triangle",vol:.12}),l===0&&t.won&&Es(Q),l+=y,l>(t.won?1.3:1.7)&&l<50&&(l=99,m());else{let w=t.x,R=lg(t,y,s);s.dx=0,s.hop=!1,s.duck=!1,c=y>0?(t.x-w)/y:0;for(let I of R)I.t==="pot"?(o=Math.min(7,o+1),Pt(_E[o],.12,{vol:.13})):I.t==="hop"?Pt(330,.16,{to:660,vol:.1}):I.t==="duck"?Pt(420,.14,{to:220,vol:.1}):I.t==="lane"?Pt(520,.05,{vol:.05}):I.t==="cleared"?Pt(880,.1,{vol:.08}):I.t==="chaseOn"?(zt("The big honey pot! RIDE!",1.8),[196,185,196,185,196].forEach((L,P)=>Pt(L,.16,{at:P*.17,type:"square",vol:.07}))):I.t==="chaseOff"?zt("Phew.",1.2):I.t==="finish"?[523,659,784,1047].forEach((L,P)=>Pt(L,.2,{at:P*.1,vol:.14})):I.t==="taxi"?(zt("Taxi! Hold on!",1.4),[440,554,440,554].forEach((L,P)=>Pt(L,.12,{at:P*.13,type:"square",vol:.06}))):I.t==="bump"?Pt(160,.12,{type:"triangle",vol:.12}):I.t==="pow"?(zt(I.kind==="magnet"?"Honey magnet!":I.kind==="x2"?"Double honey!":"Poohah has your back!",1.5),[523,784,1047].forEach((L,P)=>Pt(L,.14,{at:P*.08,vol:.1}))):I.t==="shield"?(a=.3,zt("Saved by Poohah! Heeeeeh.",1.5),Pt(300,.25,{to:600,vol:.14})):I.t==="tuk"?(Pt(494,.1,{type:"square",vol:.06}),Pt(494,.1,{at:.16,type:"square",vol:.06})):I.t==="cart"?Pt(196,.3,{to:150,type:"triangle",vol:.08}):I.t==="crash"&&(a=.5,Pt(140,.4,{to:60,type:"triangle",vol:.22}),zt("Crash!",.9));!R.some(I=>I.t==="pot")&&t.t%.5<y&&(o=Math.max(0,o-1))}let g=Ki-t.z,x=t.taxi>0;U.x=t.x,U.z=g,U.vx=c*.35,U.vz=t.dead?0:-t.v,U.lift=t.y,h+=((t.duck>0?1.05:.3)-h)*Math.min(1,y*14),Vn.lean=h,U.g.visible=!x,Q.g.visible=!x;let E=Math.sin(U.yaw),b=Math.cos(U.yaw);if(Q.x=U.x-E*.62,Q.z=U.z-b*.62,Q.vx=Q.vz=0,Q.yaw=U.yaw+Math.PI,Q.lift=.72+t.y,Q.g.scale.setScalar(.5),qn.userData.wheels.forEach(w=>{w.rotation.z-=(t.dead?0:t.v)*y/.33}),ia(U,y),ia(Q,y),t.dead&&!t.won&&l<50){let w=l,R=t.cause,I=Math.min(1,w/.5),L=F=>Math.sin(Math.min(1,w/F)*Math.PI),P=F=>Math.min(1,w/F);R==="car"||R==="tuk"||R==="scoot"||R==="cart"?(U.g.rotation.x=1.25*I,U.g.position.y+=L(.7)*1.1,U.g.position.z+=P(.7)*2.2,Q.g.position.y+=L(1.3)*3.4,Q.g.position.z-=P(1.3)*5,Q.g.rotation.x=-w*11):R==="bar"||R==="cat"?(U.g.rotation.x=-1.3*I,U.g.position.y+=L(.7)*.9,U.g.position.z-=P(.7)*2.4,Q.g.position.y+=L(1.2)*3,Q.g.position.z-=P(1.2)*6,Q.g.rotation.x=-w*10):R==="hole"?(U.g.position.y-=Math.min(1.9,w*5),U.g.rotation.z=Math.sin(w*22)*.2*(1-I),Q.g.position.y+=L(.9)*1.8,Q.g.position.x+=P(.9)*1.5,Q.g.rotation.z=-P(.9)*6.283):(U.g.rotation.z=1.4*I,U.g.position.y+=L(.6)*.4,U.g.position.z+=P(.6)*.8,Q.g.position.z-=P(1.1)*7,Q.g.position.y+=L(1.1)*2.4,Q.g.rotation.x=-w*9)}else U.g.rotation.x=U.g.rotation.z=0,Q.g.rotation.x=Q.g.rotation.z=0;we.rideTaxi.visible=x,x&&(we.rideTaxi.position.set(t.x,.01,g),we.rideTaxi.rotation.y=Math.PI-c*.02),we.ground.position.z=Ki-Math.round(t.z/60)*60-200,we.tower.position.set(0,0,g-360);for(let w of we.slots){let R=we.loop[w.s],I=Ki+60-w.off-Math.ceil((t.z+20-(t.chasing?150:0)-w.off)/R)*R;Math.abs(I-w.z)>.01&&w.place(I);let L=Math.abs(w.z-(g+6)),P=w.hi.visible?L<56:L<48;w.hi.visible=P,w.lo.visible=!P}for(let w of we.props){let I=Ki+40-w.off-Math.ceil((t.z+10-(t.chasing?150:0)-w.off)/480)*480;w.g.position.z=I}let M=0,_=new Ce,v=new Ce;for(let w of t.items){let R=w.z-t.z,I=!w.gone&&R<165&&R>(u>.01?-44:-12);if(w.t==="pot"){I&&M<96&&(v.makeRotationY(Yt*2+w.id),_.makeTranslation(di[w.lane],w.y+(ei?0:Math.sin(Yt*3+w.id)*.06),Ki-w.z).multiply(v).multiply(we.potBase),we.pots.setMatrixAt(M++,_));continue}let L=we.live.get(w.id);if(!I){L&&(L.visible=!1,we.pool[L.userData.kind].push(L),we.live.delete(w.id));continue}if(L||(L=ME(w),we.live.set(w.id,L)),w.t==="car"){let P=w.x!==void 0?w.x:di[w.lane];w.bumped&&(w.push=(w.push||0)+y);let F=w.pull?Math.max(0,Math.min(1,(w.z-t.z-t.v*1.15)/(t.v*.55))):0;w.pull&&F<1&&!w.honked&&(w.honked=!0,Pt(392,.16,{type:"square",vol:.05}),Pt(392,.2,{at:.22,type:"square",vol:.05})),L.position.set(P+Math.sign(P)*3.1*F+(w.bumped?Math.sign(P-t.x||1)*Math.min(3.4,w.push*9):0),.01,Ki-w.z),L.rotation.y=(Il[w.name]?0:Math.PI)+(w.wx?Math.cos(t.t*1.8+w.ph)*.3:0)+(w.pull&&F>0&&F<1?Math.sign(P)*.35*Math.sin(F*Math.PI):0)+(w.bumped?Math.min(.7,w.push*2)*Math.sign(P-t.x||1)*-1:0)}else w.t==="cross"?(L.position.set(w.x,.01,Ki-w.z),L.rotation.y=w.x0<0?0:Math.PI):w.t==="hole"?L.position.set(di[w.lane],w.skin?.01:.02,Ki-w.z):w.t==="line"||w.t==="finish"?L.position.set(0,0,Ki-w.z):(L.position.set(di[w.lane],w.t==="pow"?.55+(ei?0:Math.sin(Yt*3)*.1):1,Ki-w.z),L.rotation.y=w.t==="pow"?Math.sin(Yt*2.5)*.55:Yt*2.5)}we.pots.count=M,we.pots.instanceMatrix.needsUpdate=!0,a=Math.max(0,a-y),t.fx=a;let p=a>0&&!ei?Math.sin(Yt*70)*a*.3:0;u+=((t.chasing&&!t.dead?1:0)-u)*Math.min(1,y*3.2);let S=u*u*(3-2*u);Ye.position.set(t.x*.6+p,4.1+(x?1.3:0)-1.3*S+Math.sin(S*Math.PI)*5.5,g+7.2+(x?3:0)-18.6*S),Ye.lookAt(t.x*.5,1.2+.6*S,g-14+24*S),we.giant||(we.giant=new te(we.pots.geometry,we.pots.material),we.giant.matrixAutoUpdate=!1,we.giant.frustumCulled=!1,we.giant.castShadow=!0,wn.add(we.giant)),we.giant.visible=u>.02,we.giant.visible&&(d+=t.v*y/3.2,we.giant.matrix.makeTranslation(Math.sin(Yt*.9)*1.6,3.3+Math.abs(Math.sin(Yt*5))*.35,g+13+(1-S)*26).multiply(new Ce().makeRotationX(-d)).multiply(new Ce().makeScale(12,12,12)).multiply(we.potBase));for(let w=0;w<3;w++){let R=u>.5&&t.items.some(L=>L.t==="car"&&!L.gone&&!L.bumped&&L.lane===w&&L.z-t.z>0&&L.z-t.z<t.v*1.7),I=u<.5&&t.taxi<=0&&t.items.some(L=>!L.gone&&!L.bumped&&L.z-t.z>0&&(L.t==="cross"&&L.on&&L.L===w||L.onc&&L.go&&L.lane===w));ce("warn").children[u>.5?2-w:w].classList.toggle("on",u>.5?R:I)}ce("mgt").textContent=e?`${Math.round(t.z)} / ${e.goal} m`:`${Math.round(t.z)} m`;{let w=(t.magnet>0?" \xB7 magnet "+Math.ceil(t.magnet):"")+(t.x2>0?" \xB7 x2 "+Math.ceil(t.x2):"")+(t.shield?" \xB7 shield":"");ce("mgs").textContent=w?`${t.honey} honey${w}`:e?`${t.honey} honey \xB7 stage ${e.id}`:`${t.honey} honey \xB7 best ${Math.max(st.best,Math.round(t.z))} m`}},down(y){r={x:y.x,y:y.y,done:!1}},move(y){if(!r||r.done)return;let g=y.x-r.x,x=y.y-r.y;Math.max(Math.abs(g),Math.abs(x))<22||(r.done=!0,f(Math.abs(g)>Math.abs(x)?g>0?"r":"l":x>0?"d":"u"))},cleanup(){Bn.classList.remove("running"),pu(!1),As(!1),U.lift=0,Q.lift=0,Vn.lean=.3,we.rideTaxi.visible=!1,we.giant&&(we.giant.visible=!1);for(let y of ce("warn").children)y.classList.remove("on");U.g.rotation.x=U.g.rotation.z=0,Q.g.rotation.x=Q.g.rotation.z=0,du(0,12,0),sp=null},st:t},"0 m"),Bn.classList.add("running"),As(!0),U.g.visible=!0,Q.g.visible=!0,sp=t,ct.tick(0)}var ex=()=>{try{if(sessionStorage.getItem("nd-from")==="city")return"../city/"}catch{}return"../"};function Ll(){if(ct)return;(window.RUN||new URLSearchParams(location.search).get("run"))&&Bn.classList.add("runonly");let i=jg();Rs(`<div class="kick">Cairo</div><h2>Bike run</h2><p>The wind took the recipe down the street. Chase it!</p><div class="how"><span>\u2190 \u2192 swipe to change lane</span><span>\u2191 swipe up to hop a manhole</span><span>\u2193 swipe down to duck the laundry</span></div>${i.map(e=>`<div class="mrow ${st.done[e.id]?"ok":""}"><span>${st.done[e.id]?"\u2713":"\u25CB"}</span>${e.text}<em>${st.done[e.id]?"done":"+15"}</em></div>`).join("")}<div class="stg">${mu.map(e=>`<button data-s="${e.id}" class="${Wf(e)?"":"lock"}"><b>${e.id}</b><span>${e.name}<small>${e.goal} m</small></span><em>${Wf(e)?"\u2605".repeat((st.stages||{})[e.id]||0)||"new":"locked"}</em></button>`).join("")}</div><p class="sub">Endless best ${st.best} m \xB7 ${st.honey+((()=>{try{return JSON.parse(localStorage.getItem("nadoudah-m3-v1"))||{}}catch{return{}}})().honey||0)} honey</p><div class="two">${Bn.classList.contains("runonly")?'<button id="o_home">\u2039 Home</button>':'<button id="o_x">Not now</button>'}<button id="o_go" class="pri">Endless ride</button></div>`,!0),ce("o_go").onclick=()=>Pl(+new URLSearchParams(location.search).get("seed")||0),ce("cardbody").querySelectorAll(".stg button").forEach(e=>{e.onclick=()=>{let t=mu[+e.dataset.s-1];Wf(t)?Pl(+new URLSearchParams(location.search).get("seed")||0,t):zt("Finish the stage before it first.",1.4)}}),ce("o_x")&&(ce("o_x").onclick=fn),ce("o_home")&&(ce("o_home").onclick=()=>{location.href=ex()})}ce("runbtn").addEventListener("click",()=>{sa()||Ll()});var SE=document.getElementById("fps"),bE=document.getElementById("q"),Xf=0,iu=0,rp=0;function Mp(i){Zi=i,zb(),document.getElementById("qn").textContent=Js[Zi].n,pn.shadow.mapSize.set(Js[Zi].sh,Js[Zi].sh),pn.shadow.map&&(pn.shadow.map.dispose(),pn.shadow.map=null),Tg()}bE.addEventListener("click",()=>Mp((Zi+1)%Js.length));var EE=(()=>{let i=[...document.scripts].find(e=>/game\.js/.test(e.src||""));return i?i.src.replace(/game\.js.*$/,""):""})(),Ko={},op={};window.NDSKIN=(i,e)=>{op[i]=e,(Ko[i]||[]).forEach(t=>t(e)),Ko[i]=[]};function Eg(i,e){if(op[i]){e(op[i]);return}if(Ko[i]){Ko[i].push(e);return}Ko[i]=[e];let t=document.createElement("script");t.src=EE+"skins/"+i+".js?v=2",t.onerror=()=>{Ko[i]=null},document.head.appendChild(t)}function tx(i,e,t){Br(e.glb,n=>{let s=n.scene,r=gu(e.maps.m0,{rough:i.o.rough,ns:.9,env:.75});s.traverse(o=>{o.isMesh&&(o.material=r,o.castShadow=!0,o.receiveShadow=!0,o.frustumCulled=!1)});{s.updateMatrixWorld(!0);let o=new un().setFromObject(s),a=o.max.y-o.min.y;a>.1&&i.baseH&&s.scale.multiplyScalar(i.baseH/a)}i.root&&i.g.remove(i.root),i.g.add(s),i.root=s,i.bn=null,i.skin=t,i.mixer=new vr(s),i.act={},i.w={idle:1,walk:0,run:0},i.cheerT=0,i.cheerW=0,i.act.walk=i.mixer.clipAction(n.animations[0]?Al(n.animations[0],"walk"):i.baseWalk),i.act.walk.play(),i.act.walk.setEffectiveWeight(0);for(let o in i.extra)Br(i.extra[o].glb,a=>{let l=i.mixer.clipAction(Al(a.animations[0],o));i.act[o]=l,o==="cheer"?(l.setLoop(hl,1),l.clampWhenFinished=!1):(l.play(),l.setEffectiveWeight(o==="idle"?1:0))})})}var nx={doudah:.95,maysa:.9,oreo:1,shatta:.97,filfil:1.06};function TE(i,e){let t=()=>{if(!Q.ready){setTimeout(t,80);return}Q.baseH0=Q.baseH0||Q.baseH,Q.baseH=Q.baseH0*nx[i],Q.palName=i,tx(Q,e,i)};t()}function wE(){let i={red:"#B4472E",teal:"#2FA6A0",mustard:"#D2A52A",pink:"#E79AB0",cream:"#EDE3CC",black:"#2A2927"}[(Zs("nadoudah-home-v1").wear||{}).bike];i&&qn.userData.paint&&qn.userData.paint.color.set(i)}function ix(){let i=Zs("nadoudah-home-v1").wear||{};i.look&&i.look!=="everyday"&&U.skin!==i.look&&Eg("look_"+i.look,e=>tx(U,e,i.look)),i.pal&&i.pal!=="poohah"&&nx[i.pal]&&Q.palName!==i.pal&&Eg("pal_"+i.pal,e=>TE(i.pal,e))}var ln=new qe;ln.visible=!1;$e.add(ln);var sx="nadoudah-city-v1",yt={best:0,stars:0,rounds:0,day:"",pots:{},kebda:"",x:null,z:null};try{let i=JSON.parse(localStorage.getItem(sx));i&&(yt=Object.assign(yt,i))}catch{}var Pr=()=>{try{localStorage.setItem(sx,JSON.stringify(yt))}catch{}},Zs=i=>{try{return JSON.parse(localStorage.getItem(i))||{}}catch{return{}}},AE=()=>(Zs("nadoudah-m3-v1").honey||0)+(st.honey||0)+(Zs("nadoudah-cq-v1").honey||0)+(Zs("nadoudah-fl-v1").honey||0)-(Zs("nadoudah-home-v1").spent||0),El=()=>{let i=new Date;return`${i.getFullYear()}-${i.getMonth()+1}-${i.getDate()}`},rx=!1,et=null,ap=null;{let i=document.createElement("style");i.textContent=`#c_ui{position:absolute;inset:0;pointer-events:none;display:none}#app.city #c_ui{display:block}
#c_act{position:absolute;left:50%;bottom:calc(200px + env(safe-area-inset-bottom));transform:translateX(-50%);pointer-events:auto;background:#B0562F;color:#FFFDF8;border:2px solid #2B2620;border-radius:18px;padding:13px 22px;font:700 18px Fraunces,Georgia,serif;box-shadow:0 4px 0 rgba(43,38,32,.35);display:none;max-width:86%}
#c_act.on{display:block}#c_bike,#c_home{position:absolute;pointer-events:auto;background:rgba(255,253,248,.95);color:#2B2620;border:2px solid #2B2620;border-radius:14px;padding:10px 14px;font:700 14px Karla,system-ui,sans-serif;box-shadow:0 3px 0 rgba(43,38,32,.3)}
#c_bike{right:12px;bottom:calc(20px + env(safe-area-inset-bottom))}#c_home{left:12px;bottom:calc(20px + env(safe-area-inset-bottom))}#c_bike.on{background:#5E8C7A;color:#FFFDF8}
#c_mini{position:absolute;left:12px;bottom:calc(74px + env(safe-area-inset-bottom));width:96px;height:114px;border-radius:14px;border:2px solid #2B2620;background:rgba(255,253,248,.92);pointer-events:auto;box-shadow:0 3px 0 rgba(43,38,32,.3)}#c_big{display:block;width:100%;max-width:300px;margin:0 auto 8px;border-radius:14px;border:1px solid #E2D6C2;background:#F3EADD}
#c_brake{position:absolute;right:16px;bottom:calc(26px + env(safe-area-inset-bottom));width:96px;height:96px;border-radius:50%;pointer-events:auto;background:rgba(178,58,46,.88);color:#FFFDF8;border:3px solid #FFFDF8;font:700 17px Karla,system-ui,sans-serif;box-shadow:0 4px 0 rgba(43,38,32,.35);display:none;touch-action:none}
#c_brake.dn{transform:translateY(3px);background:#8E2B21}#c_arrow{position:absolute;left:50%;top:calc(206px + env(safe-area-inset-top));width:0;height:0;margin-left:-22px;border-left:22px solid transparent;border-right:22px solid transparent;border-bottom:46px solid #F2B63C;filter:drop-shadow(0 3px 0 rgba(43,38,32,.45));display:none;transform-origin:50% 60%}
#c_dist{position:absolute;left:0;right:0;top:calc(262px + env(safe-area-inset-top));text-align:center;font:700 15px Karla,system-ui,sans-serif;color:#FFFDF8;text-shadow:0 1px 3px #2B2620,0 0 8px rgba(43,38,32,.7);display:none}
#c_hint{position:absolute;left:0;right:0;bottom:calc(140px + env(safe-area-inset-bottom));text-align:center;font:700 14px Karla,system-ui,sans-serif;color:#FFFDF8;text-shadow:0 1px 3px #2B2620,0 0 8px rgba(43,38,32,.7);display:none}
#app.drive #c_brake,#app.drive #c_arrow,#app.drive #c_dist{display:block}#app.drive #c_bike,#app.drive #c_home,#app.drive #c_act{display:none}#app.drive #c_hint.on{display:block}#app.drive #c_mini{top:auto;right:auto;left:12px;bottom:calc(22px + env(safe-area-inset-bottom))}`,document.head.appendChild(i);let e=document.createElement("div");e.id="c_ui",e.innerHTML='<canvas id="c_mini" width="208" height="248"></canvas><div id="c_arrow"></div><div id="c_dist"></div><div id="c_hint">Drag left or right to steer</div><button id="c_act"></button><button id="c_home">\u2039 Home</button><button id="c_bike">Bike</button><button id="c_brake">BRAKE</button>',Bn.appendChild(e)}var RE=(i,e)=>{let t=Zt(512,128,s=>{s.clearRect(0,0,512,128),s.font="700 46px Georgia,serif";let r=Math.min(492,s.measureText(i).width+56);s.fillStyle=e||"#FFFDF8",s.strokeStyle="#2B2620",s.lineWidth=6,s.beginPath(),s.roundRect(256-r/2,22,r,84,30),s.fill(),s.stroke(),s.fillStyle=e?"#FFFDF8":"#B0562F",s.textAlign="center",s.textBaseline="middle",s.fillText(i,256,66,470)},!0),n=new yo(new fr({map:t,depthTest:!1,fog:!1,transparent:!0}));return n.scale.set(3.4,.85,1),n.renderOrder=20,n};function CE(){rx=!0;let{S:i,RW:e,PV:t,EDGE:n,LINES:s}=tu;et={lods:[],stops:[],obst:[],pots:[],cars:[]};let r=(b,M,_,v)=>(b.position.set(M,_,v),b.receiveShadow=!0,ln.add(b),b),o=Zt(512,512,(b,M,_)=>{b.fillStyle="#77726C",b.fillRect(0,0,M,_),Hr(b,M,_,9e3,()=>`rgba(${Ae()>.5?"25,24,23":"150,146,140"},${.05+Ae()*.12})`)});{let b=new te(new Ct(1600,1600),Oe({color:"#C9AE8A",roughness:1}));b.rotation.x=-Math.PI/2,r(b,0,-.06,0);let M=(i+e)*2,_=new te(new Ct(M,M),zr(o,cp,M/5,M/5,{roughness:.88}));_.rotation.x=-Math.PI/2,r(_,0,0,0)}let a=(b,M,_,v)=>r(new te(new St(_-b,.17,v-M),zr(xu,_u,(_-b)/2.4,(v-M)/2.4,{roughness:.82})),(b+_)/2,.085,(M+v)/2),l=(b,M,_,v)=>{let p=Math.abs(v-M)>Math.abs(_-b),S=p?v-M:_-b,w=new St(p?.3:S,.2,p?S:.3),R=w.attributes.uv,I=w.attributes.position;for(let P=0;P<R.count;P++)R.setXY(P,(p?I.getZ(P):I.getX(P))/2.4,.5);let L=r(new te(w,Oe({map:Fl,roughness:.8})),(b+_)/2,.1,(M+v)/2);L.castShadow=!0},c=i/2-e,h=i+e,u=h+26;for(let b of[-i/2,i/2])for(let M of[-i/2,i/2])a(b-c,M-c,b+c,M+c),l(b-c,M-c,b+c,M-c),l(b-c,M+c,b+c,M+c),l(b-c,M-c,b-c,M+c),l(b+c,M-c,b+c,M+c);a(-u,-u,u,-h),a(-u,h,u,u),a(-u,-h,-h,h),a(h,-h,u,h),a(Ht.x0-4,Ht.z0-30,Ht.x1+4,-u),l(-h,-h,h,-h),l(-h,h,h,h),l(-h,-h,-h,h),l(h,-h,h,h);{let b=[];for(let M of s)for(let _=-h+3;_<h;_+=6){if(s.some(S=>Math.abs(_-S)<e+2))continue;let v=new Ct(.14,2.6);v.rotateX(-Math.PI/2),v.translate(M,.012,_),b.push(v);let p=new Ct(2.6,.14);p.rotateX(-Math.PI/2),p.translate(_,.012,M),b.push(p)}for(let M of s)for(let _ of s)for(let[v,p]of[[1,0],[-1,0],[0,1],[0,-1]])if(!(Math.abs(M+v*i)>i+1||Math.abs(_+p*i)>i+1))for(let S=-3;S<=3;S++){let w=new Ct(v?1.6:.55,v?.55:1.6);w.rotateX(-Math.PI/2),w.translate(M+v*(e+2)+(v?0:S*1.25),.013,_+p*(e+2)+(p?0:S*1.25)),b.push(w)}r(new te(Gs(b),Oe({color:"#E4DCCB",roughness:.7,transparent:!0,opacity:.85})),0,0,0)}let d=["b1","b3","b2","b3","b1","b2","b3","b2","b1"],f=0,m=(b,M,_,v,p,S)=>{let w=Math.hypot(_-b,v-M),R=(_-b)/w,I=(v-M)/w,L=[],P=0;for(;;){let k=d[f%d.length],H=Cn[k],K=Lr[k],G=K.h/H.size.y,$=H.size.x*G*.86;if(P+$>w+.5)break;f++,L.push({name:k,along:$,deep:H.size.z*G*.86}),P+=$}let F=L.length>1?(w-P)/(L.length-1):0,B=L.length>1?0:(w-P)/2;for(let k of L){let H=Cn[k.name],K=Lr[k.name],G=Dr[k.name],$=B+k.along/2,re=b+R*$-p*(k.deep/2-.2),ge=M+I*$-S*(k.deep/2-.2),ae=K.yaw+Math.atan2(p,S),q=Ae()<.5,oe=ta[Math.floor(Ae()*ta.length)],fe=.012*H.size.y,Re=(ot,xt)=>Ks[xt+oe]||(Ks[xt+oe]=Object.assign(ot.mat.clone(),{color:new me(oe)})),he=(ot,xt,nt)=>{let Nt=new te(ot,xt);return Nt.matrixAutoUpdate=!1,Nt.frustumCulled=!1,Nt.receiveShadow=!0,Nt.matrix.copy(nt),ln.add(Nt),Nt},ke=he(H.geo,Re(H,k.name),wl(H,re,ge,K.h,ae,q,fe)),Lt=G?he(G.geo,Re(G,"i"+k.name),$o(G,re,ge,K.h,ae,q,fe)):null;ke.visible=!1;let Ue=new te(new St(Math.abs(p)?k.deep-.9:k.along-.9,K.h*.94,Math.abs(p)?k.along-.9:k.deep-.9),up);Ue.position.set(re,K.h*.47,ge),Ue.castShadow=!0,ln.add(Ue),et.lods.push({x:re,z:ge,hi:ke,lo:Lt}),B+=k.along+F}},y=i/2-t,g=11;for(let b of[-i/2,i/2])for(let M of[-i/2,i/2]){m(b-y,M-y,b+y,M-y,0,-1),m(b+y,M+y,b-y,M+y,0,1),m(b-y,M+y-g,b-y,M-y+g,-1,0),m(b+y,M-y+g,b+y,M+y-g,1,0);let _=new te(new St(y*2-6,13,y*2-6),Oe({color:"#CDB695",roughness:1}));_.position.set(b,6.5,M),ln.add(_)}m(-n-12,-n,Ht.x0-1,-n,0,1),m(Ht.x1+1,-n,n+12,-n,0,1),m(n+12,n,-n-12,n,0,-1),m(-n,n,-n,-n,1,0),m(n,-n,n,n,-1,0),m(Ht.x0,-n-14,Ht.x0,Ht.z0,1,0),m(Ht.x1,Ht.z0,Ht.x1,-n-14,-1,0);{let b=0;for(let M of s)for(let _ of[-i/2,i/2])for(let v of[-1,1]){let p=v*(e+1.5);for(let[S,w]of[[M+p,_],[_,M+p]]){let R=b++%4===1;ln.add(Mu(S+(S===_?7:0),w+(w===_?7:0),R)),ln.add(Su(S-(S===_?9:0)+(S===_?0:-v*.6),w-(w===_?9:0)+(w===_?0:-v*.6))),et.obst.push({x:S+(S===_?7:0),z:w+(w===_?7:0),r:.45})}}}{let b=Cn.tower,M=au/b.size.y,_=new Ce().makeTranslation(Xs.x,0,Xs.z).multiply(new Ce().makeScale(M*Fr,M,M*Fr)).multiply(new Ce().makeTranslation(-b.mid.x,-b.box.min.y,-b.mid.z)).multiply(b.base),v=new te(b.geo,Object.assign(b.mat.clone(),{color:new me("#E9E2D6"),roughness:.95}));v.matrixAutoUpdate=!1,v.matrix.copy(_),v.frustumCulled=!1,ln.add(v)}let x=(b,M,_,v,p)=>{let S=new qe,w=new te(new Jn(1.5,.09,8,40),new Tt({color:p||"#F2B63C",fog:!1}));w.rotation.x=Math.PI/2,w.position.y=.12,S.add(w);let R=new te(new _t(1.45,1.45,3.2,28,1,!0),new Tt({color:p||"#F2B63C",transparent:!0,opacity:.16,side:It,depthWrite:!1,fog:!1}));R.position.y=1.6,S.add(R);let I=RE(v);I.position.y=3.75,S.add(I),S.position.set(M,eu(M,_),_),ln.add(S);let L={id:b,x:M,z:_,label:v,g:S,ring:w};return et.stops.push(L),L},E=e+1.9;x("kitchen",-E,20,"Koshary shop"),x("run",i-E,22,"Bike run"),x("kebda",-i+E,-13.5,"Ezz El Menoufy"),x("tower",0,Ht.z0+9,"Cairo Tower","#B23A2E"),x("rhino",6.9,16,"Rhino","#5E8C7A");{let b=new qe;b.add(fu("cart")),b.position.set(-i+t+.5,.17,-11.6),b.rotation.y=0,ln.add(b)}{let b=Oe({color:"#B0562F",roughness:.6}),M=new qe;for(let p of[-e-.2,e+.2]){let S=new te(new _t(.14,.14,4.6,10),b);S.position.set(p,2.3,0),S.castShadow=!0,M.add(S)}let _=new te(new Ct(e*2+.4,1.1),new Tt({map:Zt(512,64,p=>{p.fillStyle="#FFFDF8",p.fillRect(0,0,512,64);for(let S=0;S<16;S++)p.fillStyle=S%2?"#2B2620":"#FFFDF8",p.fillRect(S*32,0,32,12),p.fillStyle=S%2?"#FFFDF8":"#2B2620",p.fillRect(S*32,52,32,12);p.fillStyle="#B0562F",p.font="700 30px Georgia,serif",p.textAlign="center",p.fillText("BIKE RUN  \u2022  START",256,42)},!0),fog:!1}));_.position.y=4.3,M.add(_);let v=_.clone();v.rotation.y=Math.PI,M.add(v),M.position.set(i,0,22),ln.add(M)}{let b=Cn.rhino;b.mat.color=new me("#B4C0D2"),b.mat.metalness=.6,b.mat.roughness=.36,b.mat.envMapIntensity=1.2;let M=new qe,_=new qe;_.add(fu("rhino")),_.rotation.y=IE,M.add(_),ln.add(M),et.rhino=M,et.rhinoBody=_,et.park={x:3.3,z:16,yaw:0}}{let b=Object.keys(mt.cars);for(let M=0;M<9;M++){let _=na(b[M%b.length]);_.visible=!1,ln.add(_),et.cars.push(_)}}{let b=new qe,M=new te(new Jn(4.6,.16,8,48),new Tt({color:"#F2B63C",fog:!1}));M.rotation.x=Math.PI/2,M.position.y=.15,b.add(M);let _=new te(new _t(4.5,4.5,9,36,1,!0),new Tt({color:"#F2B63C",transparent:!0,opacity:.2,side:It,depthWrite:!1,fog:!1}));_.position.y=4.5,b.add(_),b.visible=!1,ln.add(b),et.goal=b,et.goalLab=null}{yt.day!==El()&&(yt.day=El(),yt.pots={},Pr());let b=[...El()].reduce((S,w)=>(S*31+w.charCodeAt(0))%2147483646,7)+1,M=()=>(b=b*16807%2147483647,(b-1)/2147483646),_=Cn.pot,v=.8/_.size.y,p=new Ce().makeScale(v,v,v).multiply(new Ce().makeTranslation(-_.mid.x,-_.box.min.y,-_.mid.z)).multiply(_.base);for(let S=0;S<16;S++){let w=s[Math.floor(M()*3)],R=(M()*2-1)*(i+2),I=(M()<.5?-1:1)*(e+1.4+M()*1.2),L=M()<.5,P=L?w+I:R,F=L?R:w+I;if(!Ti(P,F,.6)||Ar(P,F,-.4))continue;let B=new te(_.geo,_.mat);B.matrixAutoUpdate=!1,B.frustumCulled=!1,B.castShadow=!0,B.userData.base=p,B.matrix.copy(new Ce().makeTranslation(P,.3,F).multiply(p)),B.visible=!yt.pots[S],ln.add(B),et.pots.push({i:S,x:P,z:F,m:B})}}}var IE=Math.PI/2;new MutationObserver(()=>{ce("c_ui").style.visibility=ce("card").classList.contains("on")?"hidden":""}).observe(ce("card"),{attributes:!0,attributeFilter:["class"]});function su(i){Rs(i,!0)}function ox(){if(ct)return;rx||CE(),fn(),pu(!0),wn.visible=!1,ln.visible=!0,ou=eu,Bn.classList.add("city");try{sessionStorage.removeItem("nd-from")}catch{}let i=ap={sub:"walk",joy:null,px:0,brake:!1,round:null,camH:0,camInit:!1,near:null,shake:0,tick:0,said:{},hintT:0},e=()=>In.clientWidth,t=(_,v,p)=>{U.x=_,U.z=v,U.vx=U.vz=0,U.yaw=Math.PI-p,Q.x=_+.9,Q.z=v+.6,Q.vx=Q.vz=0,i.camH=p,i.camInit=!1};Ul({city:!0,tick(_){i.tick++,!ct.held&&!i.testHold&&(i.joy=null),i.sub==="drive"?m(_):c(_),i.shake>0&&(i.shake=Math.max(0,i.shake-_)),i.tick%3===0&&y();for(let p of et.lods){let S=Math.hypot(p.x-Ye.position.x,p.z-Ye.position.z),w=p.hi.visible?S<62:S<56;p.hi.visible=w||!p.lo,p.lo&&(p.lo.visible=!w)}let v=Yt*1.6;for(let p of et.stops)p.ring.rotation.z=v},down(_){i.joy={sx:_.x,sy:_.y,x:_.x,y:_.y},i.px=_.x},move(_){i.joy&&(i.joy.x=_.x,i.joy.y=_.y),i.px=_.x},cleanup(){Bn.classList.remove("city","drive"),ln.visible=!1,ou=null,pu(!1),As(!1),U.g.visible=!0,Q.g.visible=!0,Q.lift=0,Q.g.scale.setScalar(1),ap=null}},"Cairo"),U.g.visible=!0,Q.g.visible=!0,yt.x!==null&&Ti(yt.x,yt.z,.5)?t(yt.x,yt.z,yt.h||0):t(-2.6,44,0),a(),l(),s(),Nr&&(Nr.visible=!1),wE();function n(_){As(_),Nr&&(Nr.visible=!1),ce("c_bike").classList.toggle("on",_),ce("c_bike").textContent=_?"Walk":"Bike"}function s(){ce("mgt").textContent=i.sub==="drive"?o():"Cairo",ce("mgs").textContent=i.sub==="drive"?`${r(i.round.time)}  \xB7  ${i.round.done} done  \xB7  +${i.round.honey} honey`:`${AE()} honey  \xB7  errands best ${yt.best}`}function r(_){let v=Math.max(0,Math.ceil(_));return Math.floor(v/60)+":"+String(v%60).padStart(2,"0")}function o(){let _=i.round.errand;return _.got?`${_.item} \u2192 ${_.to.name}`:`Collect: ${_.item.toLowerCase()} at ${_.from.name}`}function a(){let _=et.park;et.rhino.position.set(_.x,.01,_.z),et.rhino.rotation.set(0,Math.PI-_.yaw,0),et.goal.visible=!1;for(let v of et.cars)v.visible=!1}function l(){for(let _ of et.stops)_.g.visible=i.sub!=="drive"}function c(_){let v=0,p=0;if(i.joy){let ae=i.joy.x-i.joy.sx,q=i.joy.y-i.joy.sy,oe=Math.hypot(ae,q),fe=38;if(oe>5){let Re=Math.min(1,oe/fe);v=ae/oe*Re,p=q/oe*Re}Ts.style.display="block",Ts.style.left=i.joy.sx+"px",Ts.style.top=i.joy.sy+"px",Ug.style.transform=`translate(${v*26}px,${p*26}px)`}(rt.ArrowUp||rt.w)&&(p-=1),(rt.ArrowDown||rt.s)&&(p+=1),(rt.ArrowLeft||rt.a)&&(v-=1),(rt.ArrowRight||rt.d)&&(v+=1);let S=Math.min(1,Math.hypot(v,p)),w=S<.05?0:fi?3.4+S*6.4:S<.6?U.o.walkV*(.6+S):U.o.walkV*1.2+(U.o.runV-U.o.walkV*1.2)*((S-.6)/.4),R=Math.sin(i.camH),I=-Math.cos(i.camH),L=Math.cos(i.camH),P=Math.sin(i.camH),F=0,B=0;if(S>.05){let ae=v/S,q=-p/S;F=(L*ae+R*q)*w,B=(P*ae+I*q)*w}if(!Ti(U.x,U.z,.45)){let ae=qo(U.x,U.z,.47);U.x=ae.x,U.z=ae.z,i.rescued=(i.rescued||0)+1}let k=Math.min(1,_*9);U.vx+=(F-U.vx)*k,U.vz+=(B-U.vz)*k;let H=U.x,K=U.z,G=U.x+U.vx*_,$=U.z+U.vz*_;Ti(G,$,.45)?(U.x=G,U.z=$):Ti(G,U.z,.45)?U.x=G:Ti(U.x,$,.45)&&(U.z=$);for(let ae of et.obst.concat([{x:et.park.x,z:et.park.z,r:1.9}])){let q=U.x-ae.x,oe=U.z-ae.z,fe=Math.hypot(q,oe),Re=ae.r+.4;fe<Re&&fe>.001&&(U.x+=q/fe*(Re-fe),U.z+=oe/fe*(Re-fe))}if(!Ti(U.x,U.z,.45)){let ae=qo(U.x,U.z,.47);U.x=ae.x,U.z=ae.z}if(_>0&&(U.vx=(U.x-H)/_*.5+U.vx*.5,U.vz=(U.z-K)/_*.5+U.vz*.5),fi){let ae=Math.sin(U.yaw),q=Math.cos(U.yaw);Q.x=U.x+ae*.9,Q.z=U.z+q*.9,Q.vx=Q.vz=0,Q.yaw=U.yaw,Q.lift=.7,Q.g.scale.setScalar(Q.g.scale.x+(.5-Q.g.scale.x)*Math.min(1,_*10));let oe=Math.hypot(U.vx,U.vz);qn.userData.wheels.forEach(fe=>{fe.rotation.z-=oe*_/.33})}else{let ae=U.yaw,q=U.x-Math.cos(ae)*.9-Math.sin(ae)*.5,oe=U.z+Math.sin(ae)*.9-Math.cos(ae)*.5,fe=q-Q.x,Re=oe-Q.z,he=Math.hypot(fe,Re),ke=he<.2?0:Math.min(3.6,he*3.5),Lt=Math.min(1,_*8);Q.vx+=((he>0?fe/he:0)*ke-Q.vx)*Lt,Q.vz+=((he>0?Re/he:0)*ke-Q.vz)*Lt;let Ue=Q.x+Q.vx*_,ot=Q.z+Q.vz*_;Ti(Ue,ot,.35)&&(Q.x=Ue,Q.z=ot),he>9&&(Q.x=q,Q.z=oe),Q.lift=0,Q.g.scale.setScalar(Q.g.scale.x+(1-Q.g.scale.x)*Math.min(1,_*10))}ia(U,_),ia(Q,_);for(let ae of et.pots)ae.m.visible&&(ae.m.matrix.copy(new Ce().makeTranslation(ae.x,.32+(ei?0:Math.sin(Yt*3+ae.i)*.07),ae.z).multiply(new Ce().makeRotationY(Yt*1.5+ae.i)).multiply(ae.m.userData.base)),Math.hypot(ae.x-U.x,ae.z-U.z)<1.25&&(ae.m.visible=!1,yt.pots[ae.i]=1,Pr(),st.honey++,ea(),Pt(880,.09,{vol:.09}),Pt(1320,.12,{at:.07,vol:.08}),s()));let re=null;for(let ae of et.stops)Math.hypot(ae.x-U.x,ae.z-U.z)<2.9&&(re=ae);if(re!==i.near){i.near=re;let ae=ce("c_act");ae.classList.toggle("on",!!re),re&&(ae.textContent={kitchen:"Go in: Koshary shop",run:"Start the Bike run",kebda:"Say hello to Ezz",tower:"Go up the Tower",rhino:"Drive Rhino: Amin's errands"}[re.id])}if(Math.hypot(U.vx,U.vz)>.6){let q=Math.atan2(U.vx,-U.vz)-i.camH;for(;q>Math.PI;)q-=Math.PI*2;for(;q<-Math.PI;)q+=Math.PI*2;Math.abs(q)<2.6&&(i.camH+=q*Math.min(1,_*2.6))}h(U.x,U.z,i.camH,fi?6.6:5.6,2.6,3.4,1.7,_),yt.x=U.x,yt.z=U.z,yt.h=i.camH}function h(_,v,p,S,w,R,I,L){let P=Math.sin(p),F=-Math.cos(p),B=qo(_-P*S,v-F*S,.3),k=Math.max(1.6,Math.hypot(B.x-_,B.z-v));if(!i.camInit)i.cx=B.x,i.cz=B.z;else{let ae=Math.min(1,L*7);i.cx+=(B.x-i.cx)*ae,i.cz+=(B.z-i.cz)*ae}let H=qo(i.cx,i.cz,.3);i.arm=k;let K=Math.max(0,1-k/S),G=i.shake>0&&!ei?Math.sin(Yt*70)*i.shake*.35:0;Ye.position.set(H.x+G,w+K*w*.45,H.z);let $=Math.hypot(_-Xs.x,v-Xs.z),re=Math.max(0,Math.min(1,(120-$)/70))*Math.max(0,Math.cos(Math.atan2(Xs.x-_,-(Xs.z-v))-p)),ge=new D(_+P*R,I+re*3.2-K*.4,v+F*R);i.camInit?Qo.lerp(ge,Math.min(1,L*8)):(Qo.copy(ge),i.camInit=!0),Ye.lookAt(Qo),kr.position.copy(Ye.position)}function u(){n(!1);let _=i.round=Lf((Date.now()^Math.random()*1e9)>>>0||7);_.x=et.park.x,_.z=et.park.z,_.yaw=et.park.yaw,i.sub="drive",i.camH=_.yaw,i.camInit=!1,i.joy=null,i.bumpSaid=!1,i.hintT=5,U.g.visible=!1,Q.g.visible=!1,Bn.classList.add("drive"),Ts.style.display="none",ce("c_act").classList.remove("on"),i.near=null,l(),et.cars.forEach((v,p)=>{v.visible=p<_.cars.length}),zt("Amin's day off. His errands are yours.",2.4),s()}function d(){let _=i.round,v=Nf(_.done),p=_.done>yt.best;yt.rounds++,p&&(yt.best=_.done),yt.stars=Math.max(yt.stars,v),Pr(),st.honey+=_.honey,ea(),su(`<div class="stars">${"\u2605".repeat(v)}<span>${"\u2605".repeat(3-v)}</span></div><div class="kick">Amin's day off</div><h2>${_.done} errand${_.done===1?"":"s"} done</h2><p>${_.done===0?"Ana to3ebt. Amin makes this look easy.":v===3?"Amin can take tomorrow off too. "+Or():Or()}</p><p class="sub">+${_.honey} honey${p?" \xB7 new best":" \xB7 best "+yt.best}${v<3?" \xB7 next star at "+[3,6,9][v]:""}</p><div class="two"><button id="e_out">Park Rhino</button><button id="e_go" class="pri">Again</button></div>`),ce("e_go").onclick=()=>{fn(),u()},ce("e_out").onclick=()=>{fn(),f()}}function f(){i.sub="walk",i.round=null,Bn.classList.remove("drive"),a(),U.g.visible=!0,Q.g.visible=!0,t(et.park.x+3.6,et.park.z,0),l(),s()}function m(_){let v=i.round;if(v.over)return;let p=0;if(ct.held&&i.joy&&(p=Math.max(-1,Math.min(1,(i.px-i.joy.sx)/(e()*.2)))),(rt.ArrowLeft||rt.a)&&(p=-1),(rt.ArrowRight||rt.d)&&(p=1),i.auto){let P=Ff(v,1);p=P.steer,i.brake=P.brake}i.steer=(i.steer||0)+(p-(i.steer||0))*Math.min(1,_*12),i.hintT>0&&(i.hintT-=_,ce("c_hint").classList.toggle("on",i.hintT>0&&!ct.held));for(let P of Df(v,_,{steer:i.steer,brake:i.brake||rt[" "]||rt.ArrowDown}))P.t==="pick"?(zt(`${P.errand.item}${P.errand.fragile?" \u2014 keep it steady!":""} \u2192 ${P.errand.to.name}`,2.2),[660,880].forEach((F,B)=>Pt(F,.12,{at:B*.09,vol:.1}))):P.t==="drop"?(zt(`${Or()}  +${P.gain} honey`,1.8),[523,659,784,1047].forEach((F,B)=>Pt(F,.13,{at:B*.07,vol:.1}))):P.t==="bump"?(i.shake=.35,zt(i.bumpSaid?P.fragile?"Eih el thankh da!? The cake!":"Bump! \u22122 seconds":"Ya kulpa, gathma, haywana, yabeteeth",1.5),i.bumpSaid=!0,Pt(150,.22,{to:70,type:"triangle",vol:.2})):P.t==="kerb"?Pt(110,.1,{type:"triangle",vol:.1}):P.t==="over"&&(Pt(392,.3,{to:196,vol:.14}),setTimeout(d,600));et.rhino.position.set(v.x,.01,v.z),et.rhino.rotation.y=Math.PI-v.yaw,et.rhinoBody.rotation.z=-i.steer*.05*Math.min(1,Math.abs(v.v)/8),et.rhinoBody.rotation.x=i.brake&&v.v>2?.035:0,v.cars.forEach((P,F)=>{let B=et.cars[F];B.position.set(P.x,.01,P.z),B.rotation.y=Math.PI-P.yaw});let S=v.errand,w=S.got?S.to:S.from;et.goal.visible=!0,et.goal.position.set(w.x,0,w.z),et.goal.rotation.y=Yt;let R=Math.atan2(w.x-v.x,-(w.z-v.z)),I=Math.hypot(w.x-v.x,w.z-v.z);ce("c_arrow").style.transform=`rotate(${R-i.camH}rad)`,ce("c_dist").textContent=`${S.got?S.to.name:S.from.name} \xB7 ${Math.round(I)} m`;let L=v.yaw-i.camH;for(;L>Math.PI;)L-=Math.PI*2;for(;L<-Math.PI;)L+=Math.PI*2;i.camH+=L*Math.min(1,_*3.4),h(v.x,v.z,i.camH,9.5,5.4,6,1,_),U.x=v.x,U.z=v.z,s()}function y(_){let v=_||ce("c_mini"),p=v.getContext("2d"),S=v.width,w=v.height,R=S/(64.2*2+8),I=F=>S/2+F*R,L=F=>w-S/2-4+F*R;p.clearRect(0,0,S,w),p.strokeStyle="#8A7A63",p.lineCap="round",p.lineWidth=10*R;for(let F of $i)p.beginPath(),p.moveTo(I(F),L(-61)),p.lineTo(I(F),L(61)),p.stroke(),p.beginPath(),p.moveTo(I(-61),L(F)),p.lineTo(I(61),L(F)),p.stroke();p.beginPath(),p.moveTo(I(0),L(-56)),p.lineTo(I(0),L(Ht.z0+12)),p.stroke();let P=(F,B,k,H)=>{p.fillStyle=k,p.strokeStyle="#FFFDF8",p.lineWidth=3,p.beginPath(),p.arc(I(F),L(B),H,0,7),p.fill(),p.stroke()};if(i.sub==="drive"){let F=i.round,B=F.errand,k=B.got?B.to:B.from;for(let H of F.cars)p.fillStyle="#2B2620",p.fillRect(I(H.x)-3,L(H.z)-3,6,6);P(k.x,k.z,"#F2B63C",9+(ei?0:Math.sin(Yt*6)*2)),P(F.x,F.z,"#C3C8CE",8),p.strokeStyle="#2B2620",p.lineWidth=3,p.beginPath(),p.moveTo(I(F.x),L(F.z)),p.lineTo(I(F.x)+Math.sin(F.yaw)*14,L(F.z)-Math.cos(F.yaw)*14),p.stroke()}else{for(let F of et.stops)P(F.x,F.z,F.id==="tower"?"#B23A2E":F.id==="rhino"?"#5E8C7A":"#F2B63C",_?11:7);if(P(U.x,U.z,"#B0562F",_?12:8),_){p.font="700 21px Karla,sans-serif",p.textBaseline="middle";let F=(B,k,H,K)=>{let G=I(B),$=L(k),re=p.measureText(H).width+16,ge=G+18+re>S-4;p.fillStyle="rgba(255,253,248,.95)",p.strokeStyle="#2B2620",p.lineWidth=2,p.beginPath(),p.roundRect(ge?G-18-re:G+18,$-15,re,30,10),p.fill(),p.stroke(),p.fillStyle=K||"#2B2620",p.textAlign="left",p.fillText(H,(ge?G-18-re:G+18)+8,$+1)};et.stops.forEach((B,k)=>F(B.x,B.z+(k%3-1)*7,B.label||B.id)),F(U.x,U.z+13,"You","#B0562F")}else p.fillStyle="rgba(43,38,32,.82)",p.fillRect(0,w-30,S,30),p.fillStyle="#FFFDF8",p.font="700 19px Karla,sans-serif",p.textAlign="center",p.textBaseline="middle",p.fillText("MAP",S/2,w-14)}}function g(){i.sub!=="walk"||Ji||(Rs('<h2>Cairo</h2><canvas id="c_big" width="600" height="700"></canvas><p class="sub">The gold rings are the stops. Green is Rhino, red is the Tower.</p>'),y(ce("c_big")))}ce("c_mini").addEventListener("click",g);let x=_=>{Pr();try{sessionStorage.setItem("nd-from","city")}catch{}location.href=_};function E(){let _=i.near;if(!(!_||Ji)){if(n(!1),_.id==="kitchen")x("../kitchen/");else if(_.id==="run")x("../run/");else if(_.id==="rhino")u();else if(_.id==="kebda"){let v=yt.kebda!==El();v&&(yt.kebda=El(),Pr(),st.honey+=15,ea(),Es(U),Es(Q)),su(`<div class="kick">Dokki \xB7 Ezz El Menoufy</div><h2>Kebda, the usual</h2><p><b>Nadoudah:</b> Nadoudah ga3ana.<br><b>Ezz:</b> Two sandwiches, extra tahina. And one for the bear.<br><b>Nadoudah:</b> Wait wait wait. Photo first.</p><p>${v?"<b>Heeeeeh heeeeeh heeeeeh.</b> +15 honey":"She has already eaten here today. Ezz says come back tomorrow."}</p><div class="two"><button id="k_ok" class="pri">Shokran, Ezz</button></div>`),ce("k_ok").onclick=()=>{fn(),s()}}else if(_.id==="tower"){let v=Zs("nadoudah-m3-v1").stars||{},p=st.stages||{},S=Zs("nadoudah-home-v1"),w=[[!!v[10],"Kitchen: finish level 10"],[!!p[2],"Bike run: finish stage 2"],[yt.best>=3,"Rhino: 3 errands in one round (best "+yt.best+")"]],R=!!(S.pieces||{}).cairo;if(R||w.every(I=>I[0])){if(!R){S.pieces=S.pieces||{},S.pieces.cairo=1;try{localStorage.setItem("nadoudah-home-v1",JSON.stringify(S))}catch{}Es(U),Es(Q),[523,659,784,1047,1319].forEach((I,L)=>Pt(I,.18,{at:L*.1,vol:.11}))}su(`<div class="kick">Cairo Tower</div><h2>${R?"The first piece is safe":"She found it!"}</h2><p><b>Nadoudah:</b> Ahmadoudah? I am at the Tower! Where it all started!<br><b>Ahmadoudah:</b> One minute\u2026 I am in the bathroom.<br><b>Nadoudah:</b> kehkehkehkehkeh. Of course you are.</p><div class="stamp">Recipe piece 1 of 12</div><p class="sub">The wind carried the next piece east. Next stop: Chongqing, coming soon.</p><div class="two"><button id="t_ok" class="pri">Yaaay yaaay yay</button></div>`),ce("t_ok").onclick=fn}else su(`<div class="kick">Cairo Tower</div><h2>Not yet, habibti</h2><p>The guard wants proof she really knows Cairo.</p>${w.map(I=>`<div class="mrow ${I[0]?"ok":""}"><span>${I[0]?"\u2713":"\u25CB"}</span>${I[1]}<em>${I[0]?"done":""}</em></div>`).join("")}<div class="two"><button id="t_ok" class="pri">On it</button></div>`),ce("t_ok").onclick=fn}}}ce("c_act").onclick=E,ce("c_bike").onclick=()=>{i.sub!=="walk"||Ji||n(!fi)},ce("c_home").onclick=()=>{Pr();try{sessionStorage.removeItem("nd-from")}catch{}location.href="../"};let b=ce("c_brake"),M=_=>v=>{v.preventDefault(),i.brake=_,b.classList.toggle("dn",_)};b.onpointerdown=M(!0),b.onpointerup=M(!1),b.onpointercancel=M(!1),b.onpointerleave=M(!1),i.api={startDrive:u,endDrive:d,leaveDrive:f,act:E,place:t},ct.tick(0)}var Yt=0,Sp=!1;function ax(i){let e=i/1e3,t=Math.max(.001,Math.min(.05,e-Yt||.016));Yt=e,Sp&&Bg(t),Bt.info.reset(),On?On.render(t):Bt.render($e,Ye),Xf++,iu+=t,iu>=.5&&(rp=Math.round(Xf/iu),SE.textContent=rp,Xf=0,iu=0),requestAnimationFrame(ax)}qf.push(()=>{Yb(),Qb(),Zb(),Sp=!0,Bg(0),document.getElementById("load").classList.add("off"),ix(),window.CITY?ox():(new URLSearchParams(location.search).get("run")||window.RUN)&&Ll()});Mp(Zi);requestAnimationFrame(ax);window.__nd={STAGES:mu,run:()=>sp,startRun:Pl,openRun:Ll,runSave:()=>st,hint:()=>ct&&ct.hint?ct.hint():null,dbg:jf,visit:Wg,advance:Gg,setRide:As,openMap:Zg,SPOTS:Ii,GAMES:np,mode:()=>ct,save:()=>wt,travel:Vg,VLIST:cu,bake:(i,e)=>Xb(i,e||768),hero:U,bear:Q,ready:()=>Sp&&U.ready&&Q.ready,place(i,e,t){U.x=i,U.z=e,U.vx=U.vz=0,U.yaw=t+Math.PI,wi=t,bl=0,jo=!1,Q.x=i+1,Q.z=e+.6},key(i,e){rt[i]=e},cheer:()=>{Es(U),Es(Q)},state:()=>({calls:Bt.info.render.calls,tris:Bt.info.render.triangles,fps:rp,q:Js[Zi].n,fx:!!On,hero:[U.x,U.z],anims:Object.keys(U.act),bearAnims:Object.keys(Q.act)}),FOOT:hp,inside:ru,WALK:Sl,setQuality:Mp,cam:()=>({x:Ye.position.x,y:Ye.position.y,z:Ye.position.z,arm:Ys})};window.__nd.hero=U;window.__nd.bear=Q;window.__nd.wearSkins=ix;window.__nd.skins=()=>({hero:U.skin||"everyday",pal:Q.palName||"poohah",ready:U.ready});window.__nd.city=()=>ap;window.__nd.cam=()=>Ye.position.toArray();window.__nd.startCity=ox;window.__nd.ER=tu;window.__nd.csave=()=>yt;window.__nd.heroAt=()=>({x:U.x,z:U.z,cam:Ye.position.toArray()});})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/

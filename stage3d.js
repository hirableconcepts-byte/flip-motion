(()=>{var cd=0,ih=1,hd=2;var ms=1,ud=2,cr=3,Zi=0,$e=1,De=2,gs=0,hr=1,Ao=2,sh=3,rh=4,dd=5;var As=100,fd=101,pd=102,md=103,gd=104,Ad=200,vd=201,xd=202,wd=203,oh=204,ah=205,Md=206,yd=207,_d=208,Bd=209,Ed=210,bd=211,Sd=212,Td=213,Cd=214,Ma=0,ya=1,_a=2,Vs=3,Ba=4,Ea=5,ba=6,Sa=7,lh=0,Pd=1,Rd=2,fi=0,ch=1,hh=2,uh=3,vo=4,dh=5,fh=6,ph=7,Wc="attached",Dd="detached",mh=300,Si=301,ji=302,xo=303,wo=304,Ei=1e3,ai=1001,Ta=1002,Le=1003,el=1004;var gh=1005;var fn=1006,Id=1007;var vs=1008;var yn=1009,Ah=1010,vh=1011,ur=1012,nl=1013,Dn=1014,_n=1015,In=1016,il=1017,sl=1018,xs=1020,xh=35902,wh=35899,Mh=1021,yh=1022,On=1023,ci=1026,pi=1027,rl=1028,ol=1029,Ki=1030,al=1031;var ll=1033,Mo=33776,yo=33777,_o=33778,Bo=33779,cl=35840,hl=35841,ul=35842,dl=35843,fl=36196,pl=37492,ml=37496,gl=37488,Al=37489,Eo=37490,vl=37491,xl=37808,wl=37809,Ml=37810,yl=37811,_l=37812,Bl=37813,El=37814,bl=37815,Sl=37816,Tl=37817,Cl=37818,Pl=37819,Rl=37820,Dl=37821,Il=36492,Fl=36494,Ul=36495,Ll=36283,kl=36284,bo=36285,Nl=36286;var Gr=2300,Ca=2301,va=2302,Yc=2303,Xc=2400,qc=2401,Jc=2402;var Fd=3200,_h=3201;var Gl=0,Ud=1,Ti="",Re="srgb",Or="srgb-linear",zr="linear",we="srgb";var xa=7680;var Ld=519,kd=512,Nd=513,Gd=514,Bh=515,Od=516,zd=517,Eh=518,bh=519,Sh=35044;var Th="300 es",Nn=2e3,Ws=2001;function pp(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var mp={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(mp.Float16Array=Float16Array);function gp(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Ys(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Qd(){let i=Ys("canvas");return i.style.display="block",i}var wu={},Xs=null;function Qr(...i){let t="THREE."+i.shift();Xs?Xs("log",t,...i):console.log(t,...i)}function Hd(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Jt(...i){i=Hd(i);let t="THREE."+i.shift();if(Xs)Xs("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Kt(...i){i=Hd(i);let t="THREE."+i.shift();if(Xs)Xs("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Gn(...i){let t=i.join(" ");t in wu||(wu[t]=!0,Jt(...i))}function Vd(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Wd={[Ma]:Ma,[_a]:ba,[Ba]:Ba,[Vs]:Ea,[ya]:ya,[ba]:_a,[Sa]:Sa,[Ea]:Vs},hi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},rn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var mc=Math.PI/180,Pa=180/Math.PI;function Ci(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(rn[i&255]+rn[i>>8&255]+rn[i>>16&255]+rn[i>>24&255]+"-"+rn[t&255]+rn[t>>8&255]+"-"+rn[t>>16&15|64]+rn[t>>24&255]+"-"+rn[e&63|128]+rn[e>>8&255]+"-"+rn[e>>16&255]+rn[e>>24&255]+rn[n&255]+rn[n>>8&255]+rn[n>>16&255]+rn[n>>24&255]).toLowerCase()}function ce(i,t,e){return Math.max(t,Math.min(e,i))}function Ap(i,t){return(i%t+t)%t}function gc(i,t,e){return(1-e)*i+e*t}function Ol(i){return Math.pow(2,Math.floor(Math.log2(i)))}function zl(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Yd(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=zl(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function Xd(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=zl(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var at=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ce(this.x,t.x,e.x),this.y=ce(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ce(this.x,t,e),this.y=ce(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ce(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ce(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Be=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let c=n[s+0],l=n[s+1],h=n[s+2],d=n[s+3],u=r[o+0],p=r[o+1],g=r[o+2],x=r[o+3];if(d!==x||c!==u||l!==p||h!==g){let m=c*u+l*p+h*g+d*x;m<0&&(u=-u,p=-p,g=-g,x=-x,m=-m);let f=1-a;if(m<.9995){let v=Math.acos(m),M=Math.sin(v);f=Math.sin(f*v)/M,a=Math.sin(a*v)/M,c=c*f+u*a,l=l*f+p*a,h=h*f+g*a,d=d*f+x*a}else{c=c*f+u*a,l=l*f+p*a,h=h*f+g*a,d=d*f+x*a;let v=1/Math.sqrt(c*c+l*l+h*h+d*d);c*=v,l*=v,h*=v,d*=v}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],c=n[s+1],l=n[s+2],h=n[s+3],d=r[o],u=r[o+1],p=r[o+2],g=r[o+3];return t[e]=a*g+h*d+c*p-l*u,t[e+1]=c*g+h*u+l*d-a*p,t[e+2]=l*g+h*p+a*u-c*d,t[e+3]=h*g-a*d-c*u-l*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(s/2),d=a(r/2),u=c(n/2),p=c(s/2),g=c(r/2);switch(o){case"XYZ":this._x=u*h*d+l*p*g,this._y=l*p*d-u*h*g,this._z=l*h*g+u*p*d,this._w=l*h*d-u*p*g;break;case"YXZ":this._x=u*h*d+l*p*g,this._y=l*p*d-u*h*g,this._z=l*h*g-u*p*d,this._w=l*h*d+u*p*g;break;case"ZXY":this._x=u*h*d-l*p*g,this._y=l*p*d+u*h*g,this._z=l*h*g+u*p*d,this._w=l*h*d-u*p*g;break;case"ZYX":this._x=u*h*d-l*p*g,this._y=l*p*d+u*h*g,this._z=l*h*g-u*p*d,this._w=l*h*d+u*p*g;break;case"YZX":this._x=u*h*d+l*p*g,this._y=l*p*d+u*h*g,this._z=l*h*g-u*p*d,this._w=l*h*d-u*p*g;break;case"XZY":this._x=u*h*d-l*p*g,this._y=l*p*d-u*h*g,this._z=l*h*g+u*p*d,this._w=l*h*d+u*p*g;break;default:Jt("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],h=e[6],d=e[10],u=n+a+d;if(u>0){let p=.5/Math.sqrt(u+1);this._w=.25/p,this._x=(h-c)*p,this._y=(r-l)*p,this._z=(o-s)*p}else if(n>a&&n>d){let p=2*Math.sqrt(1+n-a-d);this._w=(h-c)/p,this._x=.25*p,this._y=(s+o)/p,this._z=(r+l)/p}else if(a>d){let p=2*Math.sqrt(1+a-n-d);this._w=(r-l)/p,this._x=(s+o)/p,this._y=.25*p,this._z=(c+h)/p}else{let p=2*Math.sqrt(1+d-n-a);this._w=(o-s)/p,this._x=(r+l)/p,this._y=(c+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ce(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-n*l,this._z=r*h+o*l+n*c-s*a,this._w=o*h-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let c=1-e;if(a<.9995){let l=Math.acos(a),h=Math.sin(l);c=Math.sin(c*l)/h,e=Math.sin(e*l)/h,this._x=this._x*c+n*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+o*e,this._onChangeCallback()}else this._x=this._x*c+n*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},N=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Mu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Mu.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*s-a*n),h=2*(a*e-r*s),d=2*(r*n-o*e);return this.x=e+c*l+o*d-a*h,this.y=n+c*h+a*l-r*d,this.z=s+c*d+r*h-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ce(this.x,t.x,e.x),this.y=ce(this.y,t.y,e.y),this.z=ce(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ce(this.x,t,e),this.y=ce(this.y,t,e),this.z=ce(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ce(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Ac.copy(this).projectOnVector(t),this.sub(Ac)}reflect(t){return this.sub(Ac.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ce(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Ac=new N,Mu=new Be,re=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,s,r,o,a,c,l){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l)}set(t,e,n,s,r,o,a,c,l){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],d=n[7],u=n[2],p=n[5],g=n[8],x=s[0],m=s[3],f=s[6],v=s[1],M=s[4],w=s[7],B=s[2],_=s[5],A=s[8];return r[0]=o*x+a*v+c*B,r[3]=o*m+a*M+c*_,r[6]=o*f+a*w+c*A,r[1]=l*x+h*v+d*B,r[4]=l*m+h*M+d*_,r[7]=l*f+h*w+d*A,r[2]=u*x+p*v+g*B,r[5]=u*m+p*M+g*_,r[8]=u*f+p*w+g*A,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return e*o*h-e*a*l-n*r*h+n*a*c+s*r*l-s*o*c}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],d=h*o-a*l,u=a*c-h*r,p=l*r-o*c,g=e*d+n*u+s*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return t[0]=d*x,t[1]=(s*l-h*n)*x,t[2]=(a*n-s*o)*x,t[3]=u*x,t[4]=(h*e-s*c)*x,t[5]=(s*r-a*e)*x,t[6]=p*x,t[7]=(n*c-l*e)*x,t[8]=(o*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+t,-s*l,s*c,-s*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return Gn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(vc.makeScale(t,e)),this}rotate(t){return Gn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(vc.makeRotation(-t)),this}translate(t,e){return Gn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(vc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},vc=new re,yu=new re().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),_u=new re().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function vp(){let i={enabled:!0,workingColorSpace:Or,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===we&&(s.r=Bi(s.r),s.g=Bi(s.g),s.b=Bi(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===we&&(s.r=Hs(s.r),s.g=Hs(s.g),s.b=Hs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ti?zr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Or]:{primaries:t,whitePoint:n,transfer:zr,toXYZ:yu,fromXYZ:_u,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Re},outputColorSpaceConfig:{drawingBufferColorSpace:Re}},[Re]:{primaries:t,whitePoint:n,transfer:we,toXYZ:yu,fromXYZ:_u,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Re}}}),i}var fe=vp();function Bi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Hs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Bs,Ra=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Bs===void 0&&(Bs=Ys("canvas")),Bs.width=t.width,Bs.height=t.height;let s=Bs.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Bs}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Ys("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Bi(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Bi(e[n]/255)*255):e[n]=Bi(e[n]);return{data:e,width:t.width,height:t.height}}else return Jt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},xp=0,qs=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:xp++}),this.uuid=Ci(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(xc(s[o].image)):r.push(xc(s[o]))}else r=xc(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function xc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Ra.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Jt("Texture: Unable to serialize Texture."),{})}var wp=0,wc=new N,ln=class i extends hi{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=ai,s=ai,r=fn,o=vs,a=On,c=yn,l=i.DEFAULT_ANISOTROPY,h=Ti){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:wp++}),this.uuid=Ci(),this.name="",this.source=new qs(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new at(0,0),this.repeat=new at(1,1),this.center=new at(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new re,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(wc).x}get height(){return this.source.getSize(wc).y}get depth(){return this.source.getSize(wc).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Jt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Jt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==mh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ei:t.x=t.x-Math.floor(t.x);break;case ai:t.x=t.x<0?0:1;break;case Ta:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ei:t.y=t.y-Math.floor(t.y);break;case ai:t.y=t.y<0?0:1;break;case Ta:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};ln.DEFAULT_IMAGE=null;ln.DEFAULT_MAPPING=mh;ln.DEFAULT_ANISOTROPY=1;var ve=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=ce(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,c=t.elements,l=c[0],h=c[4],d=c[8],u=c[1],p=c[5],g=c[9],x=c[2],m=c[6],f=c[10];if(Math.abs(h-u)<.01&&Math.abs(d-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+x)<.1&&Math.abs(g+m)<.1&&Math.abs(l+p+f-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let M=(l+1)/2,w=(p+1)/2,B=(f+1)/2,_=(h+u)/4,A=(d+x)/4,y=(g+m)/4;return M>w&&M>B?M<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(M),s=_/n,r=A/n):w>B?w<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(w),n=_/s,r=y/s):B<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(B),n=A/r,s=y/r),this.set(n,s,r,e),this}let v=Math.sqrt((m-g)*(m-g)+(d-x)*(d-x)+(u-h)*(u-h));return Math.abs(v)<.001&&(v=1),this.x=(m-g)/v,this.y=(d-x)/v,this.z=(u-h)/v,this.w=Math.acos((l+p+f-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ce(this.x,t.x,e.x),this.y=ce(this.y,t.y,e.y),this.z=ce(this.z,t.z,e.z),this.w=ce(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ce(this.x,t,e),this.y=ce(this.y,t,e),this.z=ce(this.z,t,e),this.w=ce(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ce(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Da=class extends hi{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:fn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new ve(0,0,t,e),this.scissorTest=!1,this.viewport=new ve(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new ln({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:fn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,o=this.textures.length;r<o;r++){let a=this.textures[r],c=a.images?a.images[0]:a.image;c.width=t,c.height=e,c.depth=n,a.isData3DTexture!==!0&&(a.isArrayTexture=c.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new qs(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},pn=class extends Da{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Hr=class extends ln{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Le,this.minFilter=Le,this.wrapR=ai,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ia=class extends ln{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Le,this.minFilter=Le,this.wrapR=ai,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var ie=class i{static{this.prototype.isMatrix4=!0}constructor(t,e,n,s,r,o,a,c,l,h,d,u,p,g,x,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l,h,d,u,p,g,x,m)}set(t,e,n,s,r,o,a,c,l,h,d,u,p,g,x,m){let f=this.elements;return f[0]=t,f[4]=e,f[8]=n,f[12]=s,f[1]=r,f[5]=o,f[9]=a,f[13]=c,f[2]=l,f[6]=h,f[10]=d,f[14]=u,f[3]=p,f[7]=g,f[11]=x,f[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/Es.setFromMatrixColumn(t,0).length(),r=1/Es.setFromMatrixColumn(t,1).length(),o=1/Es.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let u=o*h,p=o*d,g=a*h,x=a*d;e[0]=c*h,e[4]=-c*d,e[8]=l,e[1]=p+g*l,e[5]=u-x*l,e[9]=-a*c,e[2]=x-u*l,e[6]=g+p*l,e[10]=o*c}else if(t.order==="YXZ"){let u=c*h,p=c*d,g=l*h,x=l*d;e[0]=u+x*a,e[4]=g*a-p,e[8]=o*l,e[1]=o*d,e[5]=o*h,e[9]=-a,e[2]=p*a-g,e[6]=x+u*a,e[10]=o*c}else if(t.order==="ZXY"){let u=c*h,p=c*d,g=l*h,x=l*d;e[0]=u-x*a,e[4]=-o*d,e[8]=g+p*a,e[1]=p+g*a,e[5]=o*h,e[9]=x-u*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let u=o*h,p=o*d,g=a*h,x=a*d;e[0]=c*h,e[4]=g*l-p,e[8]=u*l+x,e[1]=c*d,e[5]=x*l+u,e[9]=p*l-g,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let u=o*c,p=o*l,g=a*c,x=a*l;e[0]=c*h,e[4]=x-u*d,e[8]=g*d+p,e[1]=d,e[5]=o*h,e[9]=-a*h,e[2]=-l*h,e[6]=p*d+g,e[10]=u-x*d}else if(t.order==="XZY"){let u=o*c,p=o*l,g=a*c,x=a*l;e[0]=c*h,e[4]=-d,e[8]=l*h,e[1]=u*d+x,e[5]=o*h,e[9]=p*d-g,e[2]=g*d-p,e[6]=a*h,e[10]=x*d+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Mp,t,yp)}lookAt(t,e,n){let s=this.elements;return bn.subVectors(t,e),bn.lengthSq()===0&&(bn.z=1),bn.normalize(),Ui.crossVectors(n,bn),Ui.lengthSq()===0&&(Math.abs(n.z)===1?bn.x+=1e-4:bn.z+=1e-4,bn.normalize(),Ui.crossVectors(n,bn)),Ui.normalize(),Oo.crossVectors(bn,Ui),s[0]=Ui.x,s[4]=Oo.x,s[8]=bn.x,s[1]=Ui.y,s[5]=Oo.y,s[9]=bn.y,s[2]=Ui.z,s[6]=Oo.z,s[10]=bn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],d=n[5],u=n[9],p=n[13],g=n[2],x=n[6],m=n[10],f=n[14],v=n[3],M=n[7],w=n[11],B=n[15],_=s[0],A=s[4],y=s[8],b=s[12],E=s[1],R=s[5],I=s[9],C=s[13],D=s[2],L=s[6],V=s[10],U=s[14],q=s[3],G=s[7],Q=s[11],j=s[15];return r[0]=o*_+a*E+c*D+l*q,r[4]=o*A+a*R+c*L+l*G,r[8]=o*y+a*I+c*V+l*Q,r[12]=o*b+a*C+c*U+l*j,r[1]=h*_+d*E+u*D+p*q,r[5]=h*A+d*R+u*L+p*G,r[9]=h*y+d*I+u*V+p*Q,r[13]=h*b+d*C+u*U+p*j,r[2]=g*_+x*E+m*D+f*q,r[6]=g*A+x*R+m*L+f*G,r[10]=g*y+x*I+m*V+f*Q,r[14]=g*b+x*C+m*U+f*j,r[3]=v*_+M*E+w*D+B*q,r[7]=v*A+M*R+w*L+B*G,r[11]=v*y+M*I+w*V+B*Q,r[15]=v*b+M*C+w*U+B*j,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],h=t[2],d=t[6],u=t[10],p=t[14],g=t[3],x=t[7],m=t[11],f=t[15],v=c*p-l*u,M=a*p-l*d,w=a*u-c*d,B=o*p-l*h,_=o*u-c*h,A=o*d-a*h;return e*(x*v-m*M+f*w)-n*(g*v-m*B+f*_)+s*(g*M-x*B+f*A)-r*(g*w-x*_+m*A)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],o=t[5],a=t[9],c=t[2],l=t[6],h=t[10];return e*(o*h-a*l)-n*(r*h-a*c)+s*(r*l-o*c)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],d=t[9],u=t[10],p=t[11],g=t[12],x=t[13],m=t[14],f=t[15],v=e*a-n*o,M=e*c-s*o,w=e*l-r*o,B=n*c-s*a,_=n*l-r*a,A=s*l-r*c,y=h*x-d*g,b=h*m-u*g,E=h*f-p*g,R=d*m-u*x,I=d*f-p*x,C=u*f-p*m,D=v*C-M*I+w*R+B*E-_*b+A*y;if(D===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let L=1/D;return t[0]=(a*C-c*I+l*R)*L,t[1]=(s*I-n*C-r*R)*L,t[2]=(x*A-m*_+f*B)*L,t[3]=(u*_-d*A-p*B)*L,t[4]=(c*E-o*C-l*b)*L,t[5]=(e*C-s*E+r*b)*L,t[6]=(m*w-g*A-f*M)*L,t[7]=(h*A-u*w+p*M)*L,t[8]=(o*I-a*E+l*y)*L,t[9]=(n*E-e*I-r*y)*L,t[10]=(g*_-x*w+f*v)*L,t[11]=(d*w-h*_-p*v)*L,t[12]=(a*b-o*R-c*y)*L,t[13]=(e*R-n*b+s*y)*L,t[14]=(x*M-g*B-m*v)*L,t[15]=(h*B-d*M+u*v)*L,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,c=t.z,l=r*o,h=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+n,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,h=o+o,d=a+a,u=r*l,p=r*h,g=r*d,x=o*h,m=o*d,f=a*d,v=c*l,M=c*h,w=c*d,B=n.x,_=n.y,A=n.z;return s[0]=(1-(x+f))*B,s[1]=(p+w)*B,s[2]=(g-M)*B,s[3]=0,s[4]=(p-w)*_,s[5]=(1-(u+f))*_,s[6]=(m+v)*_,s[7]=0,s[8]=(g+M)*A,s[9]=(m-v)*A,s[10]=(1-(u+x))*A,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let o=Es.set(s[0],s[1],s[2]).length(),a=Es.set(s[4],s[5],s[6]).length(),c=Es.set(s[8],s[9],s[10]).length();r<0&&(o=-o),Yn.copy(this);let l=1/o,h=1/a,d=1/c;return Yn.elements[0]*=l,Yn.elements[1]*=l,Yn.elements[2]*=l,Yn.elements[4]*=h,Yn.elements[5]*=h,Yn.elements[6]*=h,Yn.elements[8]*=d,Yn.elements[9]*=d,Yn.elements[10]*=d,e.setFromRotationMatrix(Yn),n.x=o,n.y=a,n.z=c,this}makePerspective(t,e,n,s,r,o,a=Nn,c=!1){let l=this.elements,h=2*r/(e-t),d=2*r/(n-s),u=(e+t)/(e-t),p=(n+s)/(n-s),g,x;if(c)g=r/(o-r),x=o*r/(o-r);else if(a===Nn)g=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===Ws)g=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=d,l[9]=p,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=Nn,c=!1){let l=this.elements,h=2/(e-t),d=2/(n-s),u=-(e+t)/(e-t),p=-(n+s)/(n-s),g,x;if(c)g=1/(o-r),x=o/(o-r);else if(a===Nn)g=-2/(o-r),x=-(o+r)/(o-r);else if(a===Ws)g=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=0,l[12]=u,l[1]=0,l[5]=d,l[9]=0,l[13]=p,l[2]=0,l[6]=0,l[10]=g,l[14]=x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Es=new N,Yn=new ie,Mp=new N(0,0,0),yp=new N(1,1,1),Ui=new N,Oo=new N,bn=new N,Bu=new ie,Eu=new Be,jn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],d=s[2],u=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(ce(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,l),this._z=0);break;case"YXZ":this._x=Math.asin(-ce(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(ce(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,p),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-ce(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,p),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(ce(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-ce(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:Jt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Bu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Bu,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Eu.setFromEuler(this),this.setFromQuaternion(Eu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};jn.DEFAULT_ORDER="XYZ";var Vr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},_p=0,bu=new N,bs=new Be,xi=new ie,zo=new N,Er=new N,Bp=new N,Ep=new Be,Su=new N(1,0,0),Tu=new N(0,1,0),Cu=new N(0,0,1),Pu={type:"added"},bp={type:"removed"},Ss={type:"childadded",child:null},Mc={type:"childremoved",child:null},yc=!0,_c=!0,Ee=class i extends hi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:_p++}),this.uuid=Ci(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new N,e=new jn,n=new Be,s=new N(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ie},normalMatrix:{value:new re}}),this.matrix=new ie,this.matrixWorld=new ie,this.matrixAutoUpdate=yc,this.matrixWorldAutoUpdate=_c,this.matrixWorldNeedsUpdate=!1,this.layers=new Vr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return bs.setFromAxisAngle(t,e),this.quaternion.multiply(bs),this}rotateOnWorldAxis(t,e){return bs.setFromAxisAngle(t,e),this.quaternion.premultiply(bs),this}rotateX(t){return this.rotateOnAxis(Su,t)}rotateY(t){return this.rotateOnAxis(Tu,t)}rotateZ(t){return this.rotateOnAxis(Cu,t)}translateOnAxis(t,e){return bu.copy(t).applyQuaternion(this.quaternion),this.position.add(bu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Su,t)}translateY(t){return this.translateOnAxis(Tu,t)}translateZ(t){return this.translateOnAxis(Cu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(xi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?zo.copy(t):zo.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Er.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?xi.lookAt(Er,zo,this.up):xi.lookAt(zo,Er,this.up),this.quaternion.setFromRotationMatrix(xi),s&&(xi.extractRotation(s.matrixWorld),bs.setFromRotationMatrix(xi),this.quaternion.premultiply(bs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Kt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Pu),Ss.child=t,this.dispatchEvent(Ss),Ss.child=null):Kt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(bp),Mc.child=t,this.dispatchEvent(Mc),Mc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),xi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),xi.multiply(t.parent.matrixWorld)),t.applyMatrix4(xi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Pu),Ss.child=t,this.dispatchEvent(Ss),Ss.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Er,t,Bp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Er,Ep,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let d=c[l];r(t.shapes,d)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),l=o(t.textures),h=o(t.images),d=o(t.shapes),u=o(t.skeletons),p=o(t.animations),g=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),u.length>0&&(n.skeletons=u),p.length>0&&(n.animations=p),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Gn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),yc}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Gn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),yc=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Gn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),_c}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Gn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),_c=t}};Ee.DEFAULT_UP=new N(0,1,0);var Fe=class extends Ee{constructor(){super(),this.isGroup=!0,this.type="Group"}},Sp={type:"move"},Js=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Fe,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Fe,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new N,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new N),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Fe,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new N,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new N,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(let x of t.hand.values()){let m=e.getJointPose(x,n),f=this._getHandJoint(l,x);m!==null&&(f.matrix.fromArray(m.transform.matrix),f.matrix.decompose(f.position,f.quaternion,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=m.radius),f.visible=m!==null}let h=l.joints["index-finger-tip"],d=l.joints["thumb-tip"],u=h.position.distanceTo(d.position),p=.02,g=.005;l.inputState.pinching&&u>p+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&u<=p-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Sp)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Fe;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},qd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Xn={h:0,s:0,l:0},rs={h:0,s:0,l:0};function Bc(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Lt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Re){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,fe.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=fe.workingColorSpace){return this.r=t,this.g=e,this.b=n,fe.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=fe.workingColorSpace){if(t=Ap(t,1),e=ce(e,0,1),n=ce(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Bc(o,r,t+1/3),this.g=Bc(o,r,t),this.b=Bc(o,r,t-1/3)}return fe.colorSpaceToWorking(this,s),this}setStyle(t,e=Re){function n(r){r!==void 0&&parseFloat(r)<1&&Jt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Jt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);Jt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Re){let n=qd[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Jt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Bi(t.r),this.g=Bi(t.g),this.b=Bi(t.b),this}copyLinearToSRGB(t){return this.r=Hs(t.r),this.g=Hs(t.g),this.b=Hs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Re){return fe.workingToColorSpace(on.copy(this),t),Math.round(ce(on.r*255,0,255))*65536+Math.round(ce(on.g*255,0,255))*256+Math.round(ce(on.b*255,0,255))}getHexString(t=Re){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=fe.workingColorSpace){fe.workingToColorSpace(on.copy(this),e);let n=on.r,s=on.g,r=on.b,o=Math.max(n,s,r),a=Math.min(n,s,r),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let d=o-a;switch(l=h<=.5?d/(o+a):d/(2-o-a),o){case n:c=(s-r)/d+(s<r?6:0);break;case s:c=(r-n)/d+2;break;case r:c=(n-s)/d+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=fe.workingColorSpace){return fe.workingToColorSpace(on.copy(this),e),t.r=on.r,t.g=on.g,t.b=on.b,t}getStyle(t=Re){fe.workingToColorSpace(on.copy(this),t);let e=on.r,n=on.g,s=on.b;return t!==Re?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Xn),this.setHSL(Xn.h+t,Xn.s+e,Xn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Xn),t.getHSL(rs),Xn.s===0&&(Xn.h=rs.h),rs.s===0&&(rs.h=Xn.h);let n=gc(Xn.h,rs.h,e),s=gc(Xn.s,rs.s,e),r=gc(Xn.l,rs.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},on=new Lt;Lt.NAMES=qd;var Wr=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Lt(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Gi=class extends Ee{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new jn,this.environmentIntensity=1,this.environmentRotation=new jn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},qn=new N,wi=new N,Ec=new N,Mi=new N,Ts=new N,Cs=new N,Ru=new N,bc=new N,Sc=new N,Tc=new N,Cc=new ve,Pc=new ve,Rc=new ve,Zs=class i{constructor(t=new N,e=new N,n=new N){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),qn.subVectors(t,e),s.cross(qn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){qn.subVectors(s,e),wi.subVectors(n,e),Ec.subVectors(t,e);let o=qn.dot(qn),a=qn.dot(wi),c=qn.dot(Ec),l=wi.dot(wi),h=wi.dot(Ec),d=o*l-a*a;if(d===0)return r.set(0,0,0),null;let u=1/d,p=(l*c-a*h)*u,g=(o*h-a*c)*u;return r.set(1-p-g,g,p)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Mi)===null?!1:Mi.x>=0&&Mi.y>=0&&Mi.x+Mi.y<=1}static getInterpolation(t,e,n,s,r,o,a,c){return this.getBarycoord(t,e,n,s,Mi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Mi.x),c.addScaledVector(o,Mi.y),c.addScaledVector(a,Mi.z),c)}static getInterpolatedAttribute(t,e,n,s,r,o){return Cc.setScalar(0),Pc.setScalar(0),Rc.setScalar(0),Cc.fromBufferAttribute(t,e),Pc.fromBufferAttribute(t,n),Rc.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Cc,r.x),o.addScaledVector(Pc,r.y),o.addScaledVector(Rc,r.z),o}static isFrontFacing(t,e,n,s){return qn.subVectors(n,e),wi.subVectors(t,e),qn.cross(wi).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return qn.subVectors(this.c,this.b),wi.subVectors(this.a,this.b),qn.cross(wi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;Ts.subVectors(s,n),Cs.subVectors(r,n),bc.subVectors(t,n);let c=Ts.dot(bc),l=Cs.dot(bc);if(c<=0&&l<=0)return e.copy(n);Sc.subVectors(t,s);let h=Ts.dot(Sc),d=Cs.dot(Sc);if(h>=0&&d<=h)return e.copy(s);let u=c*d-h*l;if(u<=0&&c>=0&&h<=0&&c-h>0)return o=c/(c-h),e.copy(n).addScaledVector(Ts,o);Tc.subVectors(t,r);let p=Ts.dot(Tc),g=Cs.dot(Tc);if(g>=0&&p<=g)return e.copy(r);let x=p*l-c*g;if(x<=0&&l>=0&&g<=0)return a=l/(l-g),e.copy(n).addScaledVector(Cs,a);let m=h*g-p*d;if(m<=0&&d-h>=0&&p-g>=0)return Ru.subVectors(r,s),a=(d-h)/(d-h+(p-g)),e.copy(s).addScaledVector(Ru,a);let f=1/(m+x+u);return o=x*f,a=u*f,e.copy(n).addScaledVector(Ts,o).addScaledVector(Cs,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Tn=class{constructor(t=new N(1/0,1/0,1/0),e=new N(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Jn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Jn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Jn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Jn):Jn.fromBufferAttribute(r,o),Jn.applyMatrix4(t.matrixWorld),this.expandByPoint(Jn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Qo.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Qo.copy(n.boundingBox)),Qo.applyMatrix4(t.matrixWorld),this.union(Qo)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,Jn),Jn.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(br),Ho.subVectors(this.max,br),Ps.subVectors(t.a,br),Rs.subVectors(t.b,br),Ds.subVectors(t.c,br),!Dc(Tp,Ps,Rs,Ds,Ho)))return!1;Li.subVectors(Rs,Ps),ki.subVectors(Ds,Rs),os.subVectors(Ps,Ds);let e=[0,-Li.z,Li.y,0,-ki.z,ki.y,0,-os.z,os.y,Li.z,0,-Li.x,ki.z,0,-ki.x,os.z,0,-os.x,-Li.y,Li.x,0,-ki.y,ki.x,0,-os.y,os.x,0];return Dc(e,Ps,Rs,Ds,Ho)?(Vo.crossVectors(Li,ki),e=[Vo.x,Vo.y,Vo.z],Dc(e,Ps,Rs,Ds,Ho)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Jn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Jn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(yi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),yi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),yi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),yi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),yi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),yi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),yi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),yi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(yi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},yi=[new N,new N,new N,new N,new N,new N,new N,new N],Jn=new N,Qo=new Tn,Ps=new N,Rs=new N,Ds=new N,Li=new N,ki=new N,os=new N,br=new N,Ho=new N,Vo=new N,as=new N,Tp=[1,0,0,0,1,0,0,0,1];function Dc(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){as.fromArray(i,r);let a=s.x*Math.abs(as.x)+s.y*Math.abs(as.y)+s.z*Math.abs(as.z),c=t.dot(as),l=e.dot(as),h=n.dot(as);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var We=new N,Wo=new at,Cp=0,Ae=class extends hi{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Cp++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Sh,this.updateRanges=[],this.gpuType=_n,this.version=0,this._normalizationScale=t!==void 0?zl(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Wo.fromBufferAttribute(this,e),Wo.applyMatrix3(t),this.setXY(e,Wo.x,Wo.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)We.fromBufferAttribute(this,e),We.applyMatrix3(t),this.setXYZ(e,We.x,We.y,We.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)We.fromBufferAttribute(this,e),We.applyMatrix4(t),this.setXYZ(e,We.x,We.y,We.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)We.fromBufferAttribute(this,e),We.applyNormalMatrix(t),this.setXYZ(e,We.x,We.y,We.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)We.fromBufferAttribute(this,e),We.transformDirection(t),this.setXYZ(e,We.x,We.y,We.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Yd(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Xd(t,this.array)}};var Yr=class extends Ae{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Xr=class extends Ae{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var se=class extends Ae{constructor(t,e,n){super(new Float32Array(t),e,n)}},Pp=new Tn,Sr=new N,Ic=new N,ui=class{constructor(t=new N,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Pp.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Sr.subVectors(t,this.center);let e=Sr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Sr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Ic.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Sr.copy(t.center).add(Ic)),this.expandByPoint(Sr.copy(t.center).sub(Ic))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Rp=0,kn=new ie,Fc=new Ee,Is=new N,Sn=new Tn,Tr=new Tn,ri=new N,Yo=new N,Xo=new N,ye=class i extends hi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Rp++}),this.uuid=Ci(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(pp(t)?Xr:Yr)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new re().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return kn.makeRotationFromQuaternion(t),this.applyMatrix4(kn),this}rotateX(t){return kn.makeRotationX(t),this.applyMatrix4(kn),this}rotateY(t){return kn.makeRotationY(t),this.applyMatrix4(kn),this}rotateZ(t){return kn.makeRotationZ(t),this.applyMatrix4(kn),this}translate(t,e,n){return kn.makeTranslation(t,e,n),this.applyMatrix4(kn),this}scale(t,e,n){return kn.makeScale(t,e,n),this.applyMatrix4(kn),this}lookAt(t){return Fc.lookAt(t),Fc.updateMatrix(),this.applyMatrix4(Fc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Is).negate(),this.translate(Is.x,Is.y,Is.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new se(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Jt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Tn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Kt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new N(-1/0,-1/0,-1/0),new N(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Sn.setFromBufferAttribute(r),this.morphTargetsRelative?(Yo.addVectors(this.boundingBox.min,Sn.min),Xo.addVectors(this.boundingBox.max,Sn.max),this.boundingBox.expandByPoint(Yo),this.boundingBox.expandByPoint(Xo)):(this.boundingBox.expandByPoint(Sn.min),this.boundingBox.expandByPoint(Sn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Kt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ui);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Kt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new N,1/0);return}if(t){let n=this.boundingSphere.center;if(Sn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Tr.setFromBufferAttribute(a),this.morphTargetsRelative?(Yo.addVectors(Sn.min,Tr.min),Xo.addVectors(Sn.max,Tr.max),Sn.expandByPoint(Yo),Sn.expandByPoint(Xo)):(Sn.expandByPoint(Tr.min),Sn.expandByPoint(Tr.max))}Sn.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)ri.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(ri));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)ri.fromBufferAttribute(a,l),c&&(Is.fromBufferAttribute(t,l),ri.add(Is)),s=Math.max(s,n.distanceToSquared(ri))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Kt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Kt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new Ae(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],c=[],l=new Uint8Array(n.count);for(let b=0;b<n.count;b++)a[b]=new N,c[b]=new N;let h=new N,d=new N,u=new N,p=new at,g=new at,x=new at,m=new N,f=new N;function v(b,E,R){l[b]=l[E]=l[R]=1,h.fromBufferAttribute(n,b),d.fromBufferAttribute(n,E),u.fromBufferAttribute(n,R),p.fromBufferAttribute(r,b),g.fromBufferAttribute(r,E),x.fromBufferAttribute(r,R),d.sub(h),u.sub(h),g.sub(p),x.sub(p);let I=1/(g.x*x.y-x.x*g.y);isFinite(I)&&(m.copy(d).multiplyScalar(x.y).addScaledVector(u,-g.y).multiplyScalar(I),f.copy(u).multiplyScalar(g.x).addScaledVector(d,-x.x).multiplyScalar(I),a[b].add(m),a[E].add(m),a[R].add(m),c[b].add(f),c[E].add(f),c[R].add(f))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let b=0,E=M.length;b<E;++b){let R=M[b],I=R.start,C=R.count;for(let D=I,L=Math.min(t.count,I+C);D<L;D+=3)v(t.getX(D+0),t.getX(D+1),t.getX(D+2))}let w=new N,B=new N,_=new N,A=new N;function y(b){_.fromBufferAttribute(s,b),A.copy(_);let E=a[b];w.copy(E),w.sub(_.multiplyScalar(_.dot(E))).normalize(),w.lengthSq()===0&&(Math.abs(A.x)<.9?w.set(1,0,0):w.set(0,1,0),w.crossVectors(A,w).normalize()),B.crossVectors(A,E);let I=B.dot(c[b])<0?-1:1;o.setXYZW(b,w.x,w.y,w.z,I)}for(let b=0,E=n.count;b<E;++b)l[b]&&y(b);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Ae(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,p=n.count;u<p;u++)n.setXYZ(u,0,0,0);let s=new N,r=new N,o=new N,a=new N,c=new N,l=new N,h=new N,d=new N;if(t)for(let u=0,p=t.count;u<p;u+=3){let g=t.getX(u+0),x=t.getX(u+1),m=t.getX(u+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,m),h.subVectors(o,r),d.subVectors(s,r),h.cross(d),a.fromBufferAttribute(n,g),c.fromBufferAttribute(n,x),l.fromBufferAttribute(n,m),a.add(h),c.add(h),l.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(x,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let u=0,p=e.count;u<p;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),o.fromBufferAttribute(e,u+2),h.subVectors(o,r),d.subVectors(s,r),h.cross(d),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)ri.fromBufferAttribute(t,e),ri.normalize(),t.setXYZ(e,ri.x,ri.y,ri.z)}toNonIndexed(){function t(a,c){let l=a.array,h=a.itemSize,d=a.normalized,u=new l.constructor(c.length*h),p=0,g=0;for(let x=0,m=c.length;x<m;x++){a.isInterleavedBufferAttribute?p=c[x]*a.data.stride+a.offset:p=c[x]*h;for(let f=0;f<h;f++)u[g++]=l[p++]}return new Ae(u,h,d)}if(this.index===null)return Jt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=t(c,n);e.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,d=l.length;h<d;h++){let u=l[h],p=t(u,n);c.push(p)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let l=n[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let d=0,u=l.length;d<u;d++){let p=l[d];h.push(p.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(e))}let r=t.morphAttributes;for(let l in r){let h=[],d=r[l];for(let u=0,p=d.length;u<p;u++)h.push(d[u].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let l=0,h=o.length;l<h;l++){let d=o[l];this.addGroup(d.start,d.count,d.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Fa=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Sh,this.updateRanges=[],this.version=0,this.uuid=Ci()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Du(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let n=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Du(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Du(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=Ci()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var dn=new N,qr=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s,this._normalizationScale=t!==void 0?zl(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)dn.fromBufferAttribute(this,e),dn.applyMatrix4(t),this.setXYZ(e,dn.x,dn.y,dn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)dn.fromBufferAttribute(this,e),dn.applyNormalMatrix(t),this.setXYZ(e,dn.x,dn.y,dn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)dn.fromBufferAttribute(this,e),dn.transformDirection(t),this.setXYZ(e,dn.x,dn.y,dn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){Qr("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Ae(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){Qr("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Yd(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Xd(t,this.data.array)}},Uc=new N,Dp=new N,Ip=new re,Zn=class{constructor(t=new N(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Uc.subVectors(n,e).cross(Dp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(Uc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Ip.getNormalMatrix(t),s=this.coplanarPoint(Uc).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Fp=0,bi=class extends hi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Fp++}),this.uuid=Ci(),this.name="",this.type="Material",this.blending=hr,this.side=Zi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=oh,this.blendDst=ah,this.blendEquation=As,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Lt(0,0,0),this.blendAlpha=0,this.depthFunc=Vs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ld,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=xa,this.stencilZFail=xa,this.stencilZPass=xa,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Jt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Jt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Lt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Zn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new at().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new at().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Oi=class extends bi{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Lt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Fs,Cr=new N,Us=new N,Ls=new N,ks=new at,Pr=new at,Jd=new ie,qo=new N,Rr=new N,Jo=new N,Iu=new at,Lc=new at,Fu=new at,hs=class extends Ee{constructor(t=new Oi){if(super(),this.isSprite=!0,this.type="Sprite",Fs===void 0){Fs=new ye;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Fa(e,5);Fs.setIndex([0,1,2,0,2,3]),Fs.setAttribute("position",new qr(n,3,0,!1)),Fs.setAttribute("uv",new qr(n,2,3,!1))}this.geometry=Fs,this.material=t,this.center=new at(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&Kt('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Us.setFromMatrixScale(this.matrixWorld),Jd.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Ls.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Us.multiplyScalar(-Ls.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;Zo(qo.set(-.5,-.5,0),Ls,o,Us,s,r),Zo(Rr.set(.5,-.5,0),Ls,o,Us,s,r),Zo(Jo.set(.5,.5,0),Ls,o,Us,s,r),Iu.set(0,0),Lc.set(1,0),Fu.set(1,1);let a=t.ray.intersectTriangle(qo,Rr,Jo,!1,Cr);if(a===null&&(Zo(Rr.set(-.5,.5,0),Ls,o,Us,s,r),Lc.set(0,1),a=t.ray.intersectTriangle(qo,Jo,Rr,!1,Cr),a===null))return;let c=t.ray.origin.distanceTo(Cr);c<t.near||c>t.far||e.push({distance:c,point:Cr.clone(),uv:Zs.getInterpolation(Cr,qo,Rr,Jo,Iu,Lc,Fu,new at),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this.count=t.count,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e.object.count=this.count,e}};function Zo(i,t,e,n,s,r){ks.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(Pr.x=r*ks.x-s*ks.y,Pr.y=s*ks.x+r*ks.y):Pr.copy(ks),i.copy(t),i.x+=Pr.x,i.y+=Pr.y,i.applyMatrix4(Jd)}var _i=new N,kc=new N,jo=new N,Ko=new N,Jr=class{constructor(t=new N,e=new N(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,_i)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=_i.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(_i.copy(this.origin).addScaledVector(this.direction,e),_i.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){kc.copy(t).add(e).multiplyScalar(.5),jo.copy(e).sub(t).normalize(),Ko.copy(this.origin).sub(kc);let r=t.distanceTo(e)*.5,o=-this.direction.dot(jo),a=Ko.dot(this.direction),c=-Ko.dot(jo),l=Ko.lengthSq(),h=Math.abs(1-o*o),d,u,p,g;if(h>0)if(d=o*c-a,u=o*a-c,g=r*h,d>=0)if(u>=-g)if(u<=g){let x=1/h;d*=x,u*=x,p=d*(d+o*u+2*a)+u*(o*d+u+2*c)+l}else u=r,d=Math.max(0,-(o*u+a)),p=-d*d+u*(u+2*c)+l;else u=-r,d=Math.max(0,-(o*u+a)),p=-d*d+u*(u+2*c)+l;else u<=-g?(d=Math.max(0,-(-o*r+a)),u=d>0?-r:Math.min(Math.max(-r,-c),r),p=-d*d+u*(u+2*c)+l):u<=g?(d=0,u=Math.min(Math.max(-r,-c),r),p=u*(u+2*c)+l):(d=Math.max(0,-(o*r+a)),u=d>0?r:Math.min(Math.max(-r,-c),r),p=-d*d+u*(u+2*c)+l);else u=o>0?-r:r,d=Math.max(0,-(o*u+a)),p=-d*d+u*(u+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(kc).addScaledVector(jo,u),p}intersectSphere(t,e){if(t.radius<0)return null;_i.subVectors(t.center,this.origin);let n=_i.dot(this.direction),s=_i.dot(_i)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,c,l=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return l>=0?(n=(t.min.x-u.x)*l,s=(t.max.x-u.x)*l):(n=(t.max.x-u.x)*l,s=(t.min.x-u.x)*l),h>=0?(r=(t.min.y-u.y)*h,o=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,o=(t.min.y-u.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),d>=0?(a=(t.min.z-u.z)*d,c=(t.max.z-u.z)*d):(a=(t.max.z-u.z)*d,c=(t.min.z-u.z)*d),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,_i)!==null}intersectTriangle(t,e,n,s,r){let o=this.origin,a=this.direction,c=a.x,l=a.y,h=a.z,d=t.x-o.x,u=t.y-o.y,p=t.z-o.z,g=e.x-o.x,x=e.y-o.y,m=e.z-o.z,f=n.x-o.x,v=n.y-o.y,M=n.z-o.z,w=Math.abs(c),B=Math.abs(l),_=Math.abs(h),A,y,b,E,R,I,C,D,L,V,U,q;if(w>=B&&w>=_?(b=c,I=d,L=g,q=f,c>=0?(A=l,y=h,E=u,R=p,C=x,D=m,V=v,U=M):(A=h,y=l,E=p,R=u,C=m,D=x,V=M,U=v)):B>=_?(b=l,I=u,L=x,q=v,l>=0?(A=h,y=c,E=p,R=d,C=m,D=g,V=M,U=f):(A=c,y=h,E=d,R=p,C=g,D=m,V=f,U=M)):(b=h,I=p,L=m,q=M,h>=0?(A=c,y=l,E=d,R=u,C=g,D=x,V=f,U=v):(A=l,y=c,E=u,R=d,C=x,D=g,V=v,U=f)),b===0)return null;let G=A/b,Q=y/b,j=1/b,H=E-G*I,K=R-Q*I,O=C-G*L,rt=D-Q*L,ct=V-G*q,ht=U-Q*q,ot=ct*rt-ht*O,At=H*ht-K*ct,Tt=O*K-rt*H;if(s){if(ot<0||At<0||Tt<0)return null}else if((ot<0||At<0||Tt<0)&&(ot>0||At>0||Tt>0))return null;let xt=ot+At+Tt;if(xt===0)return null;let bt=j*(ot*I+At*L+Tt*q);return(xt>0?bt<0:bt>0)?null:this.at(bt/xt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},zi=class extends bi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Lt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new jn,this.combine=lh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Uu=new ie,ls=new Jr,$o=new ui,Lu=new N,ta=new N,ea=new N,na=new N,ku=new N,Nu=new N,Gu=new N,ia=new at,sa=new at,ra=new at,Nc=new ve,oa=new ve,Ou=new N,aa=new N,Vt=class extends Ee{constructor(t=new ye,e=new zi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],o=s.morphAttributes[t],a=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let c=this.morphTargetInfluences;if(o&&c){oa.setScalar(0);for(let l=0,h=o.length;l<h;l++){let d=c[l];d!==0&&(Nc.fromBufferAttribute(o[l],e),a?oa.addScaledVector(Nc,d):oa.addScaledVector(Nc.sub(n),d))}n.add(oa)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),$o.copy(n.boundingSphere),$o.applyMatrix4(r),ls.copy(t.ray).recast(t.near),!($o.containsPoint(ls.origin)===!1&&(ls.intersectSphere($o,Lu)===null||ls.origin.distanceToSquared(Lu)>(t.far-t.near)**2))&&(Uu.copy(r).invert(),ls.copy(t.ray).applyMatrix4(Uu),!(n.boundingBox!==null&&ls.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,ls)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,u=r.groups,p=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=u.length;g<x;g++){let m=u[g],f=o[m.materialIndex],v=Math.max(m.start,p.start),M=Math.min(a.count,Math.min(m.start+m.count,p.start+p.count));for(let w=v,B=M;w<B;w+=3){let _=a.getX(w),A=a.getX(w+1),y=a.getX(w+2);s=la(this,f,t,n,l,h,d,_,A,y),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,p.start),x=Math.min(a.count,p.start+p.count);for(let m=g,f=x;m<f;m+=3){let v=a.getX(m),M=a.getX(m+1),w=a.getX(m+2);s=la(this,o,t,n,l,h,d,v,M,w),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,x=u.length;g<x;g++){let m=u[g],f=o[m.materialIndex],v=Math.max(m.start,p.start),M=Math.min(c.count,Math.min(m.start+m.count,p.start+p.count));for(let w=v,B=M;w<B;w+=3){let _=w,A=w+1,y=w+2;s=la(this,f,t,n,l,h,d,_,A,y),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,p.start),x=Math.min(c.count,p.start+p.count);for(let m=g,f=x;m<f;m+=3){let v=m,M=m+1,w=m+2;s=la(this,o,t,n,l,h,d,v,M,w),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function Up(i,t,e,n,s,r,o,a){let c;if(t.side===$e?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,t.side===Zi,a),c===null)return null;aa.copy(a),aa.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(aa);return l<e.near||l>e.far?null:{distance:l,point:aa.clone(),object:i}}function la(i,t,e,n,s,r,o,a,c,l){i.getVertexAttribute("position",a,ta),i.getVertexAttribute("position",c,ea),i.getVertexAttribute("position",l,na);let h=Up(i,t,e,n,ta,ea,na,Ou);if(h){let d=new N;Zs.getBarycoord(Ou,ta,ea,na,d),s&&(i.getVertexAttribute("uv",a,ia),i.getVertexAttribute("uv",c,sa),i.getVertexAttribute("uv",l,ra),h.uv=new at().addScaledVector(ia,d.x).addScaledVector(sa,d.y).addScaledVector(ra,d.z)),r&&(i.getVertexAttribute("uv1",a,ia),i.getVertexAttribute("uv1",c,sa),i.getVertexAttribute("uv1",l,ra),h.uv1=new at().addScaledVector(ia,d.x).addScaledVector(sa,d.y).addScaledVector(ra,d.z)),o&&(i.getVertexAttribute("normal",a,ku),i.getVertexAttribute("normal",c,Nu),i.getVertexAttribute("normal",l,Gu),h.normal=new N().addScaledVector(ku,d.x).addScaledVector(Nu,d.y).addScaledVector(Gu,d.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a,b:c,c:l,normal:new N,materialIndex:0};Zs.getNormal(ta,ea,na,u.normal),h.face=u,h.barycoord=d}return h}var Dr=new ve,zu=new ve,Qu=new ve,Hu=new ve,Ir=new ve,ca=new N,Gc=new ui,Vu=new ie,Oc=new Jr,js=class extends Vt{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Wc,this.bindMatrix=new ie,this.bindMatrixInverse=new ie,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new Tn),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,ca),this.boundingBox.expandByPoint(ca)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new ui),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,ca),this.boundingSphere.expandByPoint(ca)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}raycast(t,e){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Gc.copy(this.boundingSphere),Gc.applyMatrix4(s),t.ray.intersectsSphere(Gc)!==!1&&(Vu.copy(s).invert(),Oc.copy(t.ray).applyMatrix4(Vu),!(this.boundingBox!==null&&Oc.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,Oc)))}getVertexAttribute(t,e,n){return super.getVertexAttribute(t,e,n),t==="position"?this.applyBoneTransform(e,n):(t==="normal"||t==="tangent")&&(Ir.set(n.x,n.y,n.z,0),this.applyBoneTransform(e,Ir),n.x=Ir.x,n.y=Ir.y,n.z=Ir.z),n}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new ve,e=this.geometry.attributes.skinWeight;for(let n=0,s=e.count;n<s;n++){t.fromBufferAttribute(e,n);let r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===Wc?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Dd?this.bindMatrixInverse.copy(this.bindMatrix).invert():Jt("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let n=this.skeleton,s=this.geometry;zu.fromBufferAttribute(s.attributes.skinIndex,t),Qu.fromBufferAttribute(s.attributes.skinWeight,t),e.isVector4?(Dr.copy(e),e.set(0,0,0,0)):(Dr.set(e.x,e.y,e.z,1),e.set(0,0,0)),Dr.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let o=Qu.getComponent(r);if(o!==0){let a=zu.getComponent(r);Hu.copy(Dr).applyMatrix4(n.boneInverses[a]).applyMatrix4(n.bones[a].matrixWorld),e.addScaledVector(Hu,o)}}return e.isVector4&&(e.w=Dr.w),e.applyMatrix4(this.bindMatrixInverse)}},us=class extends Ee{constructor(){super(),this.isBone=!0,this.type="Bone"}},Ks=class extends ln{constructor(t=null,e=1,n=1,s,r,o,a,c,l=Le,h=Le,d,u){super(null,o,a,c,l,h,s,r,d,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Wu=new ie,Lp=new ie,$s=class i{constructor(t=[],e=[]){this.uuid=Ci(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){Jt("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new ie)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let n=new ie;this.bones[t]&&n.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&n.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let t=this.bones,e=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,o=t.length;r<o;r++){let a=t[r]?t[r].matrixWorld:Lp;Wu.multiplyMatrices(a,e[r]),Wu.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let n=new Ks(e,t,t,On,_n);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){let s=this.bones[e];if(s.name===t)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,s=t.bones.length;n<s;n++){let r=t.bones[n],o=e[r];o===void 0&&(Jt("Skeleton: No bone found with UUID:",r),o=new us),this.bones.push(o),this.boneInverses.push(new ie().fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){let t={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,n=this.boneInverses;for(let s=0,r=e.length;s<r;s++){let o=e[s];t.bones.push(o.uuid);let a=n[s];t.boneInverses.push(a.toArray())}return t}},Zr=class extends Ae{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Ns=new ie,Yu=new ie,ha=[],Xu=new Tn,kp=new ie,Fr=new Vt,Ur=new ui,mn=class extends Vt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Zr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,kp)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Tn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ns),Xu.copy(t.boundingBox).applyMatrix4(Ns),this.boundingBox.union(Xu)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ui),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ns),Ur.copy(t.boundingSphere).applyMatrix4(Ns),this.boundingSphere.union(Ur)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Fr.geometry=this.geometry,Fr.material=this.material,Fr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ur.copy(this.boundingSphere),Ur.applyMatrix4(n),t.ray.intersectsSphere(Ur)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Ns),Yu.multiplyMatrices(n,Ns),Fr.matrixWorld=Yu,Fr.raycast(t,ha);for(let o=0,a=ha.length;o<a;o++){let c=ha[o];c.instanceId=r,c.object=this,e.push(c)}ha.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Zr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ks(new Float32Array(s*this.count),s,this.count,rl,_n));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*t;return r[c]=a,r.set(n,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},cs=new ui,Np=new at(.5,.5),ua=new N,Qi=class{constructor(t=new Zn,e=new Zn,n=new Zn,s=new Zn,r=new Zn,o=new Zn){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Nn,n=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],c=r[2],l=r[3],h=r[4],d=r[5],u=r[6],p=r[7],g=r[8],x=r[9],m=r[10],f=r[11],v=r[12],M=r[13],w=r[14],B=r[15];if(s[0].setComponents(l-o,p-h,f-g,B-v).normalize(),s[1].setComponents(l+o,p+h,f+g,B+v).normalize(),s[2].setComponents(l+a,p+d,f+x,B+M).normalize(),s[3].setComponents(l-a,p-d,f-x,B-M).normalize(),n)s[4].setComponents(c,u,m,w).normalize(),s[5].setComponents(l-c,p-u,f-m,B-w).normalize();else if(s[4].setComponents(l-c,p-u,f-m,B-w).normalize(),e===Nn)s[5].setComponents(l+c,p+u,f+m,B+w).normalize();else if(e===Ws)s[5].setComponents(c,u,m,w).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),cs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),cs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(cs)}intersectsSprite(t){cs.center.set(0,0,0);let e=Np.distanceTo(t.center);return cs.radius=.7071067811865476+e,cs.applyMatrix4(t.matrixWorld),this.intersectsSphere(cs)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(ua.x=s.normal.x>0?t.max.x:t.min.x,ua.y=s.normal.y>0?t.max.y:t.min.y,ua.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(ua)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},qu=new ie,Ua=class i{constructor(){this.coordinateSystem=Nn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];qu.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Qi),n[s].setFromProjectionMatrix(qu,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Qi),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var jr=class extends ln{constructor(t=[],e=Si,n,s,r,o,a,c,l,h){super(t,e,n,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Kn=class extends ln{constructor(t,e,n,s,r,o,a,c,l){super(t,e,n,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var $n=class extends ln{constructor(t,e,n=Dn,s,r,o,a=Le,c=Le,l,h=ci,d=1){if(h!==ci&&h!==pi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:d};super(u,s,r,o,a,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new qs(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Kr=class extends $n{constructor(t,e=Dn,n=Si,s,r,o=Le,a=Le,c,l=ci){let h={width:t,height:t,depth:1},d=[h,h,h,h,h,h];super(t,t,e,n,s,r,o,a,c,l),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},$r=class extends ln{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Hi=class i extends ye{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],h=[],d=[],u=0,p=0;g("z","y","x",-1,-1,n,e,t,o,r,0),g("z","y","x",1,-1,n,e,-t,o,r,1),g("x","z","y",1,1,t,n,e,s,o,2),g("x","z","y",1,-1,t,n,-e,s,o,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new se(l,3)),this.setAttribute("normal",new se(h,3)),this.setAttribute("uv",new se(d,2));function g(x,m,f,v,M,w,B,_,A,y,b){let E=w/A,R=B/y,I=w/2,C=B/2,D=_/2,L=A+1,V=y+1,U=0,q=0,G=new N;for(let Q=0;Q<V;Q++){let j=Q*R-C;for(let H=0;H<L;H++){let K=H*E-I;G[x]=K*v,G[m]=j*M,G[f]=D,l.push(G.x,G.y,G.z),G[x]=0,G[m]=0,G[f]=_>0?1:-1,h.push(G.x,G.y,G.z),d.push(H/A),d.push(1-Q/y),U+=1}}for(let Q=0;Q<y;Q++)for(let j=0;j<A;j++){let H=u+j+L*Q,K=u+j+L*(Q+1),O=u+(j+1)+L*(Q+1),rt=u+(j+1)+L*Q;c.push(H,K,rt),c.push(K,O,rt),q+=6}a.addGroup(p,q,b),p+=q,u+=U}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var tr=class i extends ye{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],c=[],l=new N,h=new at;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let d=0,u=3;d<=e;d++,u+=3){let p=n+d/e*s;l.x=t*Math.cos(p),l.y=t*Math.sin(p),o.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(o[u]/t+1)/2,h.y=(o[u+1]/t+1)/2,c.push(h.x,h.y)}for(let d=1;d<=e;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new se(o,3)),this.setAttribute("normal",new se(a,3)),this.setAttribute("uv",new se(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},ti=class i extends ye{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],d=[],u=[],p=[],g=0,x=[],m=n/2,f=0;v(),o===!1&&(t>0&&M(!0),e>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new se(d,3)),this.setAttribute("normal",new se(u,3)),this.setAttribute("uv",new se(p,2));function v(){let w=new N,B=new N,_=0,A=(e-t)/n;for(let y=0;y<=r;y++){let b=[],E=y/r,R=E*(e-t)+t;for(let I=0;I<=s;I++){let C=I/s,D=C*c+a,L=Math.sin(D),V=Math.cos(D);B.x=R*L,B.y=-E*n+m,B.z=R*V,d.push(B.x,B.y,B.z),w.set(L,A,V).normalize(),u.push(w.x,w.y,w.z),p.push(C,1-E),b.push(g++)}x.push(b)}for(let y=0;y<s;y++)for(let b=0;b<r;b++){let E=x[b][y],R=x[b+1][y],I=x[b+1][y+1],C=x[b][y+1];(t>0||b!==0)&&(h.push(E,R,C),_+=3),(e>0||b!==r-1)&&(h.push(R,I,C),_+=3)}l.addGroup(f,_,0),f+=_}function M(w){let B=g,_=new at,A=new N,y=0,b=w===!0?t:e,E=w===!0?1:-1;for(let I=1;I<=s;I++)d.push(0,m*E,0),u.push(0,E,0),p.push(.5,.5),g++;let R=g;for(let I=0;I<=s;I++){let D=I/s*c+a,L=Math.cos(D),V=Math.sin(D);A.x=b*V,A.y=m*E,A.z=b*L,d.push(A.x,A.y,A.z),u.push(0,E,0),_.x=L*.5+.5,_.y=V*.5*E+.5,p.push(_.x,_.y),g++}for(let I=0;I<s;I++){let C=B+I,D=R+I;w===!0?h.push(D,D+1,C):h.push(D+1,D,C),y+=3}l.addGroup(f,y,w===!0?1:2),f+=y}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},er=class i extends ti{constructor(t=1,e=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},La=class i extends ye{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],o=[];a(s),l(n),h(),this.setAttribute("position",new se(r,3)),this.setAttribute("normal",new se(r.slice(),3)),this.setAttribute("uv",new se(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(v){let M=new N,w=new N,B=new N;for(let _=0;_<e.length;_+=3)p(e[_+0],M),p(e[_+1],w),p(e[_+2],B),c(M,w,B,v)}function c(v,M,w,B){let _=B+1,A=[];for(let y=0;y<=_;y++){A[y]=[];let b=v.clone().lerp(w,y/_),E=M.clone().lerp(w,y/_),R=_-y;for(let I=0;I<=R;I++)I===0&&y===_?A[y][I]=b:A[y][I]=b.clone().lerp(E,I/R)}for(let y=0;y<_;y++)for(let b=0;b<2*(_-y)-1;b++){let E=Math.floor(b/2);b%2===0?(u(A[y][E+1]),u(A[y+1][E]),u(A[y][E])):(u(A[y][E+1]),u(A[y+1][E+1]),u(A[y+1][E]))}}function l(v){let M=new N;for(let w=0;w<r.length;w+=3)M.x=r[w+0],M.y=r[w+1],M.z=r[w+2],M.normalize().multiplyScalar(v),r[w+0]=M.x,r[w+1]=M.y,r[w+2]=M.z}function h(){let v=new N;for(let M=0;M<r.length;M+=3){v.x=r[M+0],v.y=r[M+1],v.z=r[M+2];let w=m(v)/2/Math.PI+.5,B=f(v)/Math.PI+.5;o.push(w,1-B)}g(),d()}function d(){for(let v=0;v<o.length;v+=6){let M=o[v+0],w=o[v+2],B=o[v+4],_=Math.max(M,w,B),A=Math.min(M,w,B);_>.9&&A<.1&&(M<.2&&(o[v+0]+=1),w<.2&&(o[v+2]+=1),B<.2&&(o[v+4]+=1))}}function u(v){r.push(v.x,v.y,v.z)}function p(v,M){let w=v*3;M.x=t[w+0],M.y=t[w+1],M.z=t[w+2]}function g(){let v=new N,M=new N,w=new N,B=new N,_=new at,A=new at,y=new at;for(let b=0,E=0;b<r.length;b+=9,E+=6){v.set(r[b+0],r[b+1],r[b+2]),M.set(r[b+3],r[b+4],r[b+5]),w.set(r[b+6],r[b+7],r[b+8]),_.set(o[E+0],o[E+1]),A.set(o[E+2],o[E+3]),y.set(o[E+4],o[E+5]),B.copy(v).add(M).add(w).divideScalar(3);let R=m(B);x(_,E+0,v,R),x(A,E+2,M,R),x(y,E+4,w,R)}}function x(v,M,w,B){B<0&&v.x===1&&(o[M]=v.x-1),w.x===0&&w.z===0&&(o[M]=B/2/Math.PI+.5)}function m(v){return Math.atan2(v.z,-v.x)}function f(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.detail)}};var Cn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Jt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===o)return s/(r-1);let h=n[s],u=n[s+1]-h,p=(o-h)/u;return(s+p)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=e||(o.isVector2?new at:new N);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new N,s=[],r=[],o=[],a=new N,c=new ie;for(let p=0;p<=t;p++){let g=p/t;s[p]=this.getTangentAt(g,new N)}r[0]=new N,o[0]=new N;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),d=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),d<=l&&(l=d,n.set(0,1,0)),u<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let p=1;p<=t;p++){if(r[p]=r[p-1].clone(),o[p]=o[p-1].clone(),a.crossVectors(s[p-1],s[p]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(ce(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(c.makeRotationAxis(a,g))}o[p].crossVectors(s[p],r[p])}if(e===!0){let p=Math.acos(ce(r[0].dot(r[t]),-1,1));p/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(p=-p);for(let g=1;g<=t;g++)r[g].applyMatrix4(c.makeRotationAxis(s[g],p*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},nr=class extends Cn{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new at){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),u=c-this.aX,p=l-this.aY;c=u*h-p*d+this.aX,l=u*d+p*h+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},ka=class extends nr{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Ch(){let i=0,t=0,e=0,n=0;function s(r,o,a,c){i=r,t=a,e=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,h,d){let u=(o-r)/l-(a-r)/(l+h)+(a-o)/h,p=(a-o)/h-(c-o)/(h+d)+(c-a)/d;u*=h,p*=h,s(o,a,u,p)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var Ju=new N,Zu=new N,zc=new Ch,Qc=new Ch,Hc=new Ch,Pn=class extends Cn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new N){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,h;this.closed||a>0?l=s[(a-1)%r]:(Zu.subVectors(s[0],s[1]).add(s[0]),l=Zu);let d=s[a%r],u=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Ju.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Ju),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,g=Math.pow(l.distanceToSquared(d),p),x=Math.pow(d.distanceToSquared(u),p),m=Math.pow(u.distanceToSquared(h),p);x<1e-4&&(x=1),g<1e-4&&(g=x),m<1e-4&&(m=x),zc.initNonuniformCatmullRom(l.x,d.x,u.x,h.x,g,x,m),Qc.initNonuniformCatmullRom(l.y,d.y,u.y,h.y,g,x,m),Hc.initNonuniformCatmullRom(l.z,d.z,u.z,h.z,g,x,m)}else this.curveType==="catmullrom"&&(zc.initCatmullRom(l.x,d.x,u.x,h.x,this.tension),Qc.initCatmullRom(l.y,d.y,u.y,h.y,this.tension),Hc.initCatmullRom(l.z,d.z,u.z,h.z,this.tension));return n.set(zc.calc(c),Qc.calc(c),Hc.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new N().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function ju(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,c=i*a;return(2*e-2*n+r+o)*c+(-3*e+3*n-2*r-o)*a+r*i+e}function Gp(i,t){let e=1-i;return e*e*t}function Op(i,t){return 2*(1-i)*i*t}function zp(i,t){return i*i*t}function kr(i,t,e,n){return Gp(i,t)+Op(i,e)+zp(i,n)}function Qp(i,t){let e=1-i;return e*e*e*t}function Hp(i,t){let e=1-i;return 3*e*e*i*t}function Vp(i,t){return 3*(1-i)*i*i*t}function Wp(i,t){return i*i*i*t}function Nr(i,t,e,n,s){return Qp(i,t)+Hp(i,e)+Vp(i,n)+Wp(i,s)}var to=class extends Cn{constructor(t=new at,e=new at,n=new at,s=new at){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new at){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Nr(t,s.x,r.x,o.x,a.x),Nr(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Na=class extends Cn{constructor(t=new N,e=new N,n=new N,s=new N){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new N){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Nr(t,s.x,r.x,o.x,a.x),Nr(t,s.y,r.y,o.y,a.y),Nr(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},eo=class extends Cn{constructor(t=new at,e=new at){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new at){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new at){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ga=class extends Cn{constructor(t=new N,e=new N){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new N){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new N){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},no=class extends Cn{constructor(t=new at,e=new at,n=new at){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new at){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(kr(t,s.x,r.x,o.x),kr(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},io=class extends Cn{constructor(t=new N,e=new N,n=new N){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new N){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(kr(t,s.x,r.x,o.x),kr(t,s.y,r.y,o.y),kr(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},so=class extends Cn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new at){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],h=s[o>s.length-2?s.length-1:o+1],d=s[o>s.length-3?s.length-1:o+2];return n.set(ju(a,c.x,l.x,h.x,d.x),ju(a,c.y,l.y,h.y,d.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new at().fromArray(s))}return this}},Oa=Object.freeze({__proto__:null,ArcCurve:ka,CatmullRomCurve3:Pn,CubicBezierCurve:to,CubicBezierCurve3:Na,EllipseCurve:nr,LineCurve:eo,LineCurve3:Ga,QuadraticBezierCurve:no,QuadraticBezierCurve3:io,SplineCurve:so}),za=class extends Cn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Oa[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,c=o.getPoints(a);for(let l=0;l<c.length;l++){let h=c[l];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new Oa[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},ro=class extends za{constructor(t){super(),this.type="Path",this.currentPoint=new at,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new eo(this.currentPoint.clone(),new at(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new no(this.currentPoint.clone(),new at(t,e),new at(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){let a=new to(this.currentPoint.clone(),new at(t,e),new at(n,s),new at(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new so(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+a,e+c,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+l,e+h,n,s,r,o,a,c),this}absellipse(t,e,n,s,r,o,a,c){let l=new nr(t,e,n,s,r,o,a,c);if(this.curves.length>0){let d=l.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},di=class extends ro{constructor(t){super(t),this.uuid=Ci(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new ro().fromJSON(s))}return this}};function Yp(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=Zd(i,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,c,l;if(n&&(r=jp(i,t,r,e)),i.length>80*e){a=i[0],c=i[1];let h=a,d=c;for(let u=e;u<s;u+=e){let p=i[u],g=i[u+1];p<a&&(a=p),g<c&&(c=g),p>h&&(h=p),g>d&&(d=g)}l=Math.max(h-a,d-c),l=l!==0?32767/l:0}return oo(r,o,e,a,c,l,0),o}function Zd(i,t,e,n,s){let r;if(s===lm(i,t,e,n)>0)for(let o=t;o<e;o+=n)r=Ku(o/n|0,i[o],i[o+1],r);else for(let o=e-n;o>=t;o-=n)r=Ku(o/n|0,i[o],i[o+1],r);return r&&ir(r,r.next)&&(lo(r),r=r.next),r}function ds(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(ir(e,e.next)||Ue(e.prev,e,e.next)===0)){if(lo(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function oo(i,t,e,n,s,r,o){if(!i)return;!o&&r&&nm(i,n,s,r);let a=i;for(;i.prev!==i.next;){let c=i.prev,l=i.next;if(r?qp(i,n,s,r):Xp(i)){t.push(c.i,i.i,l.i),lo(i),i=l.next,a=l.next;continue}if(i=l,i===a){o?o===1?(i=Jp(ds(i),t),oo(i,t,e,n,s,r,2)):o===2&&Zp(i,t,e,n,s,r):oo(ds(i),t,e,n,s,r,1);break}}}function Xp(i){let t=i.prev,e=i,n=i.next;if(Ue(t,e,n)>=0)return!1;let s=t.x,r=e.x,o=n.x,a=t.y,c=e.y,l=n.y,h=Math.min(s,r,o),d=Math.min(a,c,l),u=Math.max(s,r,o),p=Math.max(a,c,l),g=n.next;for(;g!==t;){if(g.x>=h&&g.x<=u&&g.y>=d&&g.y<=p&&Lr(s,a,r,c,o,l,g.x,g.y)&&Ue(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function qp(i,t,e,n){let s=i.prev,r=i,o=i.next;if(Ue(s,r,o)>=0)return!1;let a=s.x,c=r.x,l=o.x,h=s.y,d=r.y,u=o.y,p=Math.min(a,c,l),g=Math.min(h,d,u),x=Math.max(a,c,l),m=Math.max(h,d,u),f=Zc(p,g,t,e,n),v=Zc(x,m,t,e,n),M=i.prevZ,w=i.nextZ;for(;M&&M.z>=f&&w&&w.z<=v;){if(M.x>=p&&M.x<=x&&M.y>=g&&M.y<=m&&M!==s&&M!==o&&Lr(a,h,c,d,l,u,M.x,M.y)&&Ue(M.prev,M,M.next)>=0||(M=M.prevZ,w.x>=p&&w.x<=x&&w.y>=g&&w.y<=m&&w!==s&&w!==o&&Lr(a,h,c,d,l,u,w.x,w.y)&&Ue(w.prev,w,w.next)>=0))return!1;w=w.nextZ}for(;M&&M.z>=f;){if(M.x>=p&&M.x<=x&&M.y>=g&&M.y<=m&&M!==s&&M!==o&&Lr(a,h,c,d,l,u,M.x,M.y)&&Ue(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;w&&w.z<=v;){if(w.x>=p&&w.x<=x&&w.y>=g&&w.y<=m&&w!==s&&w!==o&&Lr(a,h,c,d,l,u,w.x,w.y)&&Ue(w.prev,w,w.next)>=0)return!1;w=w.nextZ}return!0}function Jp(i,t){let e=i;do{let n=e.prev,s=e.next.next;!ir(n,s)&&Kd(n,e,e.next,s)&&ao(n,s)&&ao(s,n)&&(t.push(n.i,e.i,s.i),lo(e),lo(e.next),e=i=s),e=e.next}while(e!==i);return ds(e)}function Zp(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&rm(o,a)){let c=$d(o,a);o=ds(o,o.next),c=ds(c,c.next),oo(o,t,e,n,s,r,0),oo(c,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function jp(i,t,e,n){let s=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*n,c=r<o-1?t[r+1]*n:i.length,l=Zd(i,a,c,n,!1);l===l.next&&(l.steiner=!0),s.push(sm(l))}s.sort(Kp);for(let r=0;r<s.length;r++)e=$p(s[r],e);return e}function Kp(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function $p(i,t){let e=tm(i,t);if(!e)return t;let n=$d(e,i);return ds(n,n.next),ds(e,e.next)}function tm(i,t){let e=t,n=i.x,s=i.y,r=-1/0,o;if(ir(i,e))return e;do{if(ir(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let d=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=n&&d>r&&(r=d,o=e.x<e.next.x?e:e.next,d===n))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,c=o.x,l=o.y,h=1/0;e=o;do{if(n>=e.x&&e.x>=c&&n!==e.x&&jd(s<l?n:r,s,c,l,s<l?r:n,s,e.x,e.y)){let d=Math.abs(s-e.y)/(n-e.x);ao(e,i)&&(d<h||d===h&&(e.x>o.x||e.x===o.x&&em(o,e)))&&(o=e,h=d)}e=e.next}while(e!==a);return o}function em(i,t){return Ue(i.prev,i,t.prev)<0&&Ue(t.next,i,i.next)<0}function nm(i,t,e,n){let s=i;do s.z===0&&(s.z=Zc(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,im(s)}function im(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let o=n,a=0;for(let l=0;l<e&&(a++,o=o.nextZ,!!o);l++);let c=e;for(;a>0||c>0&&o;)a!==0&&(c===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,e*=2}while(t>1);return i}function Zc(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function sm(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function jd(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function Lr(i,t,e,n,s,r,o,a){return!(i===o&&t===a)&&jd(i,t,e,n,s,r,o,a)}function rm(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!om(i,t)&&(ao(i,t)&&ao(t,i)&&am(i,t)&&(Ue(i.prev,i,t.prev)||Ue(i,t.prev,t))||ir(i,t)&&Ue(i.prev,i,i.next)>0&&Ue(t.prev,t,t.next)>0)}function Ue(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function ir(i,t){return i.x===t.x&&i.y===t.y}function Kd(i,t,e,n){let s=fa(Ue(i,t,e)),r=fa(Ue(i,t,n)),o=fa(Ue(e,n,i)),a=fa(Ue(e,n,t));return!!(s!==r&&o!==a||s===0&&da(i,e,t)||r===0&&da(i,n,t)||o===0&&da(e,i,n)||a===0&&da(e,t,n))}function da(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function fa(i){return i>0?1:i<0?-1:0}function om(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Kd(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function ao(i,t){return Ue(i.prev,i,i.next)<0?Ue(i,t,i.next)>=0&&Ue(i,i.prev,t)>=0:Ue(i,t,i.prev)<0||Ue(i,i.next,t)<0}function am(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function $d(i,t){let e=jc(i.i,i.x,i.y),n=jc(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Ku(i,t,e,n){let s=jc(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function lo(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function jc(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function lm(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var Kc=class{static triangulate(t,e,n=2){return Yp(t,e,n)}},li=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];$u(t),td(n,t);let o=t.length;e.forEach($u);for(let c=0;c<e.length;c++)s.push(o),o+=e[c].length,td(n,e[c]);let a=Kc.triangulate(n,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}};function $u(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function td(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var fs=class i extends ye{constructor(t=new di([new at(.5,.5),new at(-.5,.5),new at(-.5,-.5),new at(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let a=0,c=t.length;a<c;a++){let l=t[a];o(l)}this.setAttribute("position",new se(s,3)),this.setAttribute("uv",new se(r,2)),this.computeVertexNormals();function o(a){let c=[],l=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,d=e.depth!==void 0?e.depth:1,u=e.bevelEnabled!==void 0?e.bevelEnabled:!0,p=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:p-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,f=e.extrudePath,v=e.UVGenerator!==void 0?e.UVGenerator:cm,M,w=!1,B,_,A,y;if(f){M=f.getSpacedPoints(h),w=!0,u=!1;let Z=f.isCatmullRomCurve3?f.closed:!1;B=f.computeFrenetFrames(h,Z),_=new N,A=new N,y=new N}u||(m=0,p=0,g=0,x=0);let b=a.extractPoints(l),E=b.shape,R=b.holes;!li.isClockWise(E)&&(E=E.reverse());for(let Z=0,nt=R.length;Z<nt;Z++){let lt=R[Z];li.isClockWise(lt)&&(R[Z]=lt.reverse())}function C(Z){let lt=10000000000000001e-36,Mt=Z[0];for(let pt=1;pt<=Z.length;pt++){let Wt=pt%Z.length,It=Z[Wt],Zt=It.x-Mt.x,Nt=It.y-Mt.y,Ut=Zt*Zt+Nt*Nt,k=Math.max(Math.abs(It.x),Math.abs(It.y),Math.abs(Mt.x),Math.abs(Mt.y)),me=lt*k*k;if(Ut<=me){Z.splice(Wt,1),pt--;continue}Mt=It}}C(E),R.forEach(C);let D=R.length,L=E;for(let Z=0;Z<D;Z++){let nt=R[Z];E=E.concat(nt)}function V(Z,nt,lt){return nt||Kt("ExtrudeGeometry: vec does not exist"),Z.clone().addScaledVector(nt,lt)}let U=E.length;function q(Z,nt,lt){let Mt,pt,Wt,It=Z.x-nt.x,Zt=Z.y-nt.y,Nt=lt.x-Z.x,Ut=lt.y-Z.y,k=It*It+Zt*Zt,me=It*Ut-Zt*Nt;if(Math.abs(me)>Number.EPSILON){let te=Math.sqrt(k),pe=Math.sqrt(Nt*Nt+Ut*Ut),gt=nt.x-Zt/te,Te=nt.y+It/te,jt=lt.x-Ut/pe,ne=lt.y+Nt/pe,P=((jt-gt)*Ut-(ne-Te)*Nt)/(It*Ut-Zt*Nt);Mt=gt+It*P-Z.x,pt=Te+Zt*P-Z.y;let S=Mt*Mt+pt*pt;if(S<=2)return new at(Mt,pt);Wt=Math.sqrt(S/2)}else{let te=!1;It>Number.EPSILON?Nt>Number.EPSILON&&(te=!0):It<-Number.EPSILON?Nt<-Number.EPSILON&&(te=!0):Math.sign(Zt)===Math.sign(Ut)&&(te=!0),te?(Mt=-Zt,pt=It,Wt=Math.sqrt(k)):(Mt=It,pt=Zt,Wt=Math.sqrt(k/2))}return new at(Mt/Wt,pt/Wt)}let G=[];for(let Z=0,nt=L.length,lt=nt-1,Mt=Z+1;Z<nt;Z++,lt++,Mt++)lt===nt&&(lt=0),Mt===nt&&(Mt=0),G[Z]=q(L[Z],L[lt],L[Mt]);let Q=[],j,H=G.concat();for(let Z=0,nt=D;Z<nt;Z++){let lt=R[Z];j=[];for(let Mt=0,pt=lt.length,Wt=pt-1,It=Mt+1;Mt<pt;Mt++,Wt++,It++)Wt===pt&&(Wt=0),It===pt&&(It=0),j[Mt]=q(lt[Mt],lt[Wt],lt[It]);Q.push(j),H=H.concat(j)}let K;if(m===0)K=li.triangulateShape(L,R);else{let Z=[],nt=[];for(let lt=0;lt<m;lt++){let Mt=lt/m,pt=p*Math.cos(Mt*Math.PI/2),Wt=g*Math.sin(Mt*Math.PI/2)+x;for(let It=0,Zt=L.length;It<Zt;It++){let Nt=V(L[It],G[It],Wt);At(Nt.x,Nt.y,-pt),Mt===0&&Z.push(Nt)}for(let It=0,Zt=D;It<Zt;It++){let Nt=R[It];j=Q[It];let Ut=[];for(let k=0,me=Nt.length;k<me;k++){let te=V(Nt[k],j[k],Wt);At(te.x,te.y,-pt),Mt===0&&Ut.push(te)}Mt===0&&nt.push(Ut)}}K=li.triangulateShape(Z,nt)}let O=K.length,rt=g+x;for(let Z=0;Z<U;Z++){let nt=u?V(E[Z],H[Z],rt):E[Z];w?(A.copy(B.normals[0]).multiplyScalar(nt.x),_.copy(B.binormals[0]).multiplyScalar(nt.y),y.copy(M[0]).add(A).add(_),At(y.x,y.y,y.z)):At(nt.x,nt.y,0)}for(let Z=1;Z<=h;Z++)for(let nt=0;nt<U;nt++){let lt=u?V(E[nt],H[nt],rt):E[nt];w?(A.copy(B.normals[Z]).multiplyScalar(lt.x),_.copy(B.binormals[Z]).multiplyScalar(lt.y),y.copy(M[Z]).add(A).add(_),At(y.x,y.y,y.z)):At(lt.x,lt.y,d/h*Z)}for(let Z=m-1;Z>=0;Z--){let nt=Z/m,lt=p*Math.cos(nt*Math.PI/2),Mt=g*Math.sin(nt*Math.PI/2)+x;for(let pt=0,Wt=L.length;pt<Wt;pt++){let It=V(L[pt],G[pt],Mt);At(It.x,It.y,d+lt)}for(let pt=0,Wt=R.length;pt<Wt;pt++){let It=R[pt];j=Q[pt];for(let Zt=0,Nt=It.length;Zt<Nt;Zt++){let Ut=V(It[Zt],j[Zt],Mt);w?At(Ut.x,Ut.y+M[h-1].y,M[h-1].x+lt):At(Ut.x,Ut.y,d+lt)}}}ct(),ht();function ct(){let Z=s.length/3;if(u){let nt=0,lt=U*nt;for(let Mt=0;Mt<O;Mt++){let pt=K[Mt];Tt(pt[2]+lt,pt[1]+lt,pt[0]+lt)}nt=h+m*2,lt=U*nt;for(let Mt=0;Mt<O;Mt++){let pt=K[Mt];Tt(pt[0]+lt,pt[1]+lt,pt[2]+lt)}}else{for(let nt=0;nt<O;nt++){let lt=K[nt];Tt(lt[2],lt[1],lt[0])}for(let nt=0;nt<O;nt++){let lt=K[nt];Tt(lt[0]+U*h,lt[1]+U*h,lt[2]+U*h)}}n.addGroup(Z,s.length/3-Z,0)}function ht(){let Z=s.length/3,nt=0;ot(L,nt),nt+=L.length;for(let lt=0,Mt=R.length;lt<Mt;lt++){let pt=R[lt];ot(pt,nt),nt+=pt.length}n.addGroup(Z,s.length/3-Z,1)}function ot(Z,nt){let lt=Z.length;for(;--lt>=0;){let Mt=lt,pt=lt-1;pt<0&&(pt=Z.length-1);for(let Wt=0,It=h+m*2;Wt<It;Wt++){let Zt=U*Wt,Nt=U*(Wt+1),Ut=nt+Mt+Zt,k=nt+pt+Zt,me=nt+pt+Nt,te=nt+Mt+Nt;xt(Ut,k,me,te)}}}function At(Z,nt,lt){c.push(Z),c.push(nt),c.push(lt)}function Tt(Z,nt,lt){bt(Z),bt(nt),bt(lt);let Mt=s.length/3,pt=v.generateTopUV(n,s,Mt-3,Mt-2,Mt-1);kt(pt[0]),kt(pt[1]),kt(pt[2])}function xt(Z,nt,lt,Mt){bt(Z),bt(nt),bt(Mt),bt(nt),bt(lt),bt(Mt);let pt=s.length/3,Wt=v.generateSideWallUV(n,s,pt-6,pt-3,pt-2,pt-1);kt(Wt[0]),kt(Wt[1]),kt(Wt[3]),kt(Wt[1]),kt(Wt[2]),kt(Wt[3])}function bt(Z){s.push(c[Z*3+0]),s.push(c[Z*3+1]),s.push(c[Z*3+2])}function kt(Z){r.push(Z.x),r.push(Z.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return hm(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];n.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Oa[s.type]().fromJSON(s)),new i(n,t.options)}},cm={generateTopUV:function(i,t,e,n,s){let r=t[e*3],o=t[e*3+1],a=t[n*3],c=t[n*3+1],l=t[s*3],h=t[s*3+1];return[new at(r,o),new at(a,c),new at(l,h)]},generateSideWallUV:function(i,t,e,n,s,r){let o=t[e*3],a=t[e*3+1],c=t[e*3+2],l=t[n*3],h=t[n*3+1],d=t[n*3+2],u=t[s*3],p=t[s*3+1],g=t[s*3+2],x=t[r*3],m=t[r*3+1],f=t[r*3+2];return Math.abs(a-h)<Math.abs(o-l)?[new at(o,1-c),new at(l,1-d),new at(u,1-g),new at(x,1-f)]:[new at(a,1-c),new at(h,1-d),new at(p,1-g),new at(m,1-f)]}};function hm(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var co=class i extends La{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},Vi=class i extends ye{constructor(t=[new at(0,-.5),new at(.5,0),new at(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=ce(s,0,Math.PI*2);let r=[],o=[],a=[],c=[],l=[],h=1/e,d=new N,u=new at,p=new N,g=new N,x=new N,m=0,f=0;for(let v=0;v<=t.length-1;v++)switch(v){case 0:m=t[v+1].x-t[v].x,f=t[v+1].y-t[v].y,p.x=f*1,p.y=-m,p.z=f*0,x.copy(p),p.normalize(),c.push(p.x,p.y,p.z);break;case t.length-1:x.normalize(),c.push(x.x,x.y,x.z);break;default:m=t[v+1].x-t[v].x,f=t[v+1].y-t[v].y,p.x=f*1,p.y=-m,p.z=f*0,g.copy(p),p.x+=x.x,p.y+=x.y,p.z+=x.z,p.normalize(),c.push(p.x,p.y,p.z),x.copy(g)}for(let v=0;v<=e;v++){let M=n+v*h*s,w=Math.sin(M),B=Math.cos(M);for(let _=0;_<=t.length-1;_++){d.x=t[_].x*w,d.y=t[_].y,d.z=t[_].x*B,o.push(d.x,d.y,d.z),u.x=v/e,u.y=_/(t.length-1),a.push(u.x,u.y);let A=c[3*_+0]*w,y=c[3*_+1],b=c[3*_+0]*B;l.push(A,y,b)}}for(let v=0;v<e;v++)for(let M=0;M<t.length-1;M++){let w=M+v*t.length,B=w,_=w+t.length,A=w+t.length+1,y=w+1;r.push(B,_,y),r.push(A,y,_)}this.setIndex(r),this.setAttribute("position",new se(o,3)),this.setAttribute("uv",new se(a,2)),this.setAttribute("normal",new se(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}};var gn=class i extends ye{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),c=Math.floor(s),l=a+1,h=c+1,d=t/a,u=e/c,p=[],g=[],x=[],m=[];for(let f=0;f<h;f++){let v=f*u-o;for(let M=0;M<l;M++){let w=M*d-r;g.push(w,-v,0),x.push(0,0,1),m.push(M/a),m.push(1-f/c)}}for(let f=0;f<c;f++)for(let v=0;v<a;v++){let M=v+l*f,w=v+l*(f+1),B=v+1+l*(f+1),_=v+1+l*f;p.push(M,w,_),p.push(w,B,_)}this.setIndex(p),this.setAttribute("position",new se(g,3)),this.setAttribute("normal",new se(x,3)),this.setAttribute("uv",new se(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var ho=class i extends ye{constructor(t=new di([new at(0,.5),new at(-.5,-.5),new at(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],s=[],r=[],o=[],a=0,c=0;if(Array.isArray(t)===!1)l(t);else for(let h=0;h<t.length;h++)l(t[h]),this.addGroup(a,c,h),a+=c,c=0;this.setIndex(n),this.setAttribute("position",new se(s,3)),this.setAttribute("normal",new se(r,3)),this.setAttribute("uv",new se(o,2));function l(h){let d=s.length/3,u=h.extractPoints(e),p=u.shape,g=u.holes;li.isClockWise(p)===!1&&(p=p.reverse());for(let m=0,f=g.length;m<f;m++){let v=g[m];li.isClockWise(v)===!0&&(g[m]=v.reverse())}let x=li.triangulateShape(p,g);for(let m=0,f=g.length;m<f;m++){let v=g[m];p=p.concat(v)}for(let m=0,f=p.length;m<f;m++){let v=p[m];s.push(v.x,v.y,0),r.push(0,0,1),o.push(v.x,v.y)}for(let m=0,f=x.length;m<f;m++){let v=x[m],M=v[0]+d,w=v[1]+d,B=v[2]+d;n.push(M,w,B),c+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return um(e,t)}static fromJSON(t,e){let n=[];for(let s=0,r=t.shapes.length;s<r;s++){let o=e[t.shapes[s]];n.push(o)}return new i(n,t.curveSegments)}};function um(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){let s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}var Mn=class i extends ye{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,h=[],d=new N,u=new N,p=[],g=[],x=[],m=[];for(let f=0;f<=n;f++){let v=[],M=f/n,w=o+M*a,B=t*Math.cos(w),_=Math.sqrt(t*t-B*B),A=0;f===0&&o===0?A=.5/e:f===n&&c===Math.PI&&(A=-.5/e);for(let y=0;y<=e;y++){let b=y/e,E=s+b*r;d.x=-_*Math.cos(E),d.y=B,d.z=_*Math.sin(E),g.push(d.x,d.y,d.z),u.copy(d).normalize(),x.push(u.x,u.y,u.z),m.push(b+A,1-M),v.push(l++)}h.push(v)}for(let f=0;f<n;f++)for(let v=0;v<e;v++){let M=h[f][v+1],w=h[f][v],B=h[f+1][v],_=h[f+1][v+1];(f!==0||o>0)&&p.push(M,w,_),(f!==n-1||c<Math.PI)&&p.push(w,B,_)}this.setIndex(p),this.setAttribute("position",new se(g,3)),this.setAttribute("normal",new se(x,3)),this.setAttribute("uv",new se(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Wi=class i extends ye{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},n=Math.floor(n),s=Math.floor(s);let c=[],l=[],h=[],d=[],u=new N,p=new N,g=new N;for(let x=0;x<=n;x++){let m=o+x/n*a;for(let f=0;f<=s;f++){let v=f/s*r;p.x=(t+e*Math.cos(m))*Math.cos(v),p.y=(t+e*Math.cos(m))*Math.sin(v),p.z=e*Math.sin(m),l.push(p.x,p.y,p.z),u.x=t*Math.cos(v),u.y=t*Math.sin(v),g.subVectors(p,u).normalize(),h.push(g.x,g.y,g.z),d.push(f/s),d.push(x/n)}}for(let x=1;x<=n;x++)for(let m=1;m<=s;m++){let f=(s+1)*x+m-1,v=(s+1)*(x-1)+m-1,M=(s+1)*(x-1)+m,w=(s+1)*x+m;c.push(f,v,w),c.push(v,M,w)}this.setIndex(c),this.setAttribute("position",new se(l,3)),this.setAttribute("normal",new se(h,3)),this.setAttribute("uv",new se(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};var ei=class i extends ye{constructor(t=new io(new N(-1,-1,0),new N(-1,1,0),new N(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new N,c=new N,l=new at,h=new N,d=[],u=[],p=[],g=[];x(),this.setIndex(g),this.setAttribute("position",new se(d,3)),this.setAttribute("normal",new se(u,3)),this.setAttribute("uv",new se(p,2));function x(){for(let M=0;M<e;M++)m(M);m(r===!1?e:0),v(),f()}function m(M){h=t.getPointAt(M/e,h);let w=o.normals[M],B=o.binormals[M];for(let _=0;_<=s;_++){let A=_/s*Math.PI*2,y=Math.sin(A),b=-Math.cos(A);c.x=b*w.x+y*B.x,c.y=b*w.y+y*B.y,c.z=b*w.z+y*B.z,c.normalize(),u.push(c.x,c.y,c.z),a.x=h.x+n*c.x,a.y=h.y+n*c.y,a.z=h.z+n*c.z,d.push(a.x,a.y,a.z)}}function f(){for(let M=1;M<=e;M++)for(let w=1;w<=s;w++){let B=(s+1)*(M-1)+(w-1),_=(s+1)*M+(w-1),A=(s+1)*M+w,y=(s+1)*(M-1)+w;g.push(B,_,y),g.push(_,A,y)}}function v(){for(let M=0;M<=e;M++)for(let w=0;w<=s;w++)l.x=M/e,l.y=w/s,p.push(l.x,l.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this.tangents=t.tangents,this.normals=t.normals,this.binormals=t.binormals,this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new Oa[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function ws(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(ed(s))s.isRenderTargetTexture?(Jt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(ed(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function cn(i){let t={};for(let e=0;e<i.length;e++){let n=ws(i[e]);for(let s in n)t[s]=n[s]}return t}function ed(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function dm(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Ph(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:fe.workingColorSpace}var tf={clone:ws,merge:cn},fm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,pm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,An=class extends bi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=fm,this.fragmentShader=pm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ws(t.uniforms),this.uniformsGroups=dm(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new Lt().setHex(s.value);break;case"v2":this.uniforms[n].value=new at().fromArray(s.value);break;case"v3":this.uniforms[n].value=new N().fromArray(s.value);break;case"v4":this.uniforms[n].value=new ve().fromArray(s.value);break;case"m3":this.uniforms[n].value=new re().fromArray(s.value);break;case"m4":this.uniforms[n].value=new ie().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Qa=class extends An{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},vn=class extends bi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Lt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Lt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Gl,this.normalScale=new at(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new jn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},qe=class extends vn{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new at(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Lt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Lt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Lt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(t){this._diffuseRoughness>0!=t>0&&this.version++,this._diffuseRoughness=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get reflectivity(){return ce(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(t){this.ior=(1+.4*t)/(1-.4*t)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}get iridescenceThicknessRange(){return Gn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(t){Gn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=t[0],this.iridescenceThicknessMaximum=t[1]}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.diffuseRoughness=t.diffuseRoughness,this.diffuseRoughnessMap=t.diffuseRoughnessMap,this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum,this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};var sr=class extends bi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Fd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Ha=class extends bi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Gs(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function pa(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Yi=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Va=class extends Yi{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Xc,endingEnd:Xc}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case qc:r=t,a=2*e-n;break;case Jc:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case qc:o=t,c=2*n-e;break;case Jc:o=1,c=n+s[1]-s[0];break;default:o=t-1,c=e}let l=(n-e)*.5,h=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,p=this._weightNext,g=(n-e)/(s-e),x=g*g,m=x*g,f=-u*m+2*u*x-u*g,v=(1+u)*m+(-1.5-2*u)*x+(-.5+u)*g+1,M=(-1-p)*m+(1.5+p)*x+.5*g,w=p*m-p*x;for(let B=0;B!==a;++B)r[B]=f*o[h+B]+v*o[l+B]+M*o[c+B]+w*o[d+B];return r}},Wa=class extends Yi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=(n-e)/(s-e),d=1-h;for(let u=0;u!==a;++u)r[u]=o[l+u]*d+o[c+u]*h;return r}},Ya=class extends Yi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Xa=class extends Yi{interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=this.inTangents,d=this.outTangents;if(!h||!d){let g=(n-e)/(s-e),x=1-g;for(let m=0;m!==a;++m)r[m]=o[l+m]*x+o[c+m]*g;return r}let u=a*2,p=t-1;for(let g=0;g!==a;++g){let x=o[l+g],m=o[c+g],f=p*u+g*2,v=d[f],M=d[f+1],w=t*u+g*2,B=h[w],_=h[w+1],A=gm(n,e,v,B,s);r[g]=ef(A,x,M,_,m)}return r}};function ef(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function mm(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function gm(i,t,e,n,s){let r=(i-t)/(s-t);for(let o=0;o<8;o++){let a=ef(r,t,e,n,s)-i;if(Math.abs(a)<1e-10)break;let c=mm(r,t,e,n,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-a/c))}return r}var Rn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Gs(e,this.TimeBufferType),this.values=Gs(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Gs(t.times,Array),values:Gs(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),pa(t.settings)&&(n.settings={inTangents:Gs(t.settings.inTangents,Array),outTangents:Gs(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Ya(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Wa(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Va(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Xa(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Gr:e=this.InterpolantFactoryMethodDiscrete;break;case Ca:e=this.InterpolantFactoryMethodLinear;break;case va:e=this.InterpolantFactoryMethodSmooth;break;case Yc:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Jt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Gr;case this.InterpolantFactoryMethodLinear:return Ca;case this.InterpolantFactoryMethodSmooth:return va;case this.InterpolantFactoryMethodBezier:return Yc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;pa(this.settings)&&(nd(this.settings.inTangents,t),nd(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;pa(this.settings)&&(id(this.settings.inTangents,t),id(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Kt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Kt("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){Kt("KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){Kt("KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(s!==void 0&&gp(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){Kt("KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===va,r=t.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=t[a],h=t[a+1];if(l!==h&&(a!==1||l!==t[0]))if(s)c=!0;else{let d=a*n,u=d-n,p=d+n;for(let g=0;g!==n;++g){let x=e[d+g];if(x!==e[u+g]||x!==e[p+g]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let d=a*n,u=o*n;for(let p=0;p!==n;++p)e[u+p]=e[d+p]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)e[c+l]=e[a+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,pa(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function nd(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function id(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}Rn.prototype.ValueTypeName="";Rn.prototype.TimeBufferType=Float32Array;Rn.prototype.ValueBufferType=Float32Array;Rn.prototype.DefaultInterpolation=Ca;var Xi=class extends Rn{constructor(t,e,n){super(t,e,n)}};Xi.prototype.ValueTypeName="bool";Xi.prototype.ValueBufferType=Array;Xi.prototype.DefaultInterpolation=Gr;Xi.prototype.InterpolantFactoryMethodLinear=void 0;Xi.prototype.InterpolantFactoryMethodSmooth=void 0;var qa=class extends Rn{constructor(t,e,n,s){super(t,e,n,s)}};qa.prototype.ValueTypeName="color";var Ja=class extends Rn{constructor(t,e,n,s){super(t,e,n,s)}};Ja.prototype.ValueTypeName="number";var Za=class extends Yi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-e)/(s-e),l=t*a;for(let h=l+a;l!==h;l+=4)Be.slerpFlat(r,0,o,l-a,o,l,c);return r}},uo=class extends Rn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Za(this.times,this.values,this.getValueSize(),t)}};uo.prototype.ValueTypeName="quaternion";uo.prototype.InterpolantFactoryMethodSmooth=void 0;var qi=class extends Rn{constructor(t,e,n){super(t,e,n)}};qi.prototype.ValueTypeName="string";qi.prototype.ValueBufferType=Array;qi.prototype.DefaultInterpolation=Gr;qi.prototype.InterpolantFactoryMethodLinear=void 0;qi.prototype.InterpolantFactoryMethodSmooth=void 0;var ja=class extends Rn{constructor(t,e,n,s){super(t,e,n,s)}};ja.prototype.ValueTypeName="vector";var wa={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(sd(i)||(this.files[i]=t))},get:function(i){if(this.enabled!==!1&&!sd(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function sd(i){try{let t=i.slice(i.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}var Ka=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,d){return l.push(h,d),this},this.removeHandler=function(h){let d=l.indexOf(h);return d!==-1&&l.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=l.length;d<u;d+=2){let p=l[d],g=l[d+1];if(p.global&&(p.lastIndex=0),p.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},nf=new Ka,rr=class{constructor(t){this.manager=t!==void 0?t:nf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};rr.DEFAULT_MATERIAL_NAME="__DEFAULT";var Os=new WeakMap,$a=class extends rr{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,o=wa.get(`image:${t}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0);else{let d=Os.get(o);d===void 0&&(d=[],Os.set(o,d)),d.push({onLoad:e,onError:s})}return o}let a=Ys("img");function c(){h(),e&&e(this);let d=Os.get(this)||[];for(let u=0;u<d.length;u++){let p=d[u];p.onLoad&&p.onLoad(this)}Os.delete(this),r.manager.itemEnd(t)}function l(d){h(),s&&s(d),wa.remove(`image:${t}`);let u=Os.get(this)||[];for(let p=0;p<u.length;p++){let g=u[p];g.onError&&g.onError(d)}Os.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),wa.add(`image:${t}`,a),r.manager.itemStart(t),a.fetchPriority=this.priority,a.src=t,a}};var or=class extends rr{constructor(t){super(t)}load(t,e,n,s){let r=new ln,o=new $a(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){r.image=a,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}},ar=class extends Ee{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Lt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},fo=class extends ar{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ee.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Lt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Vc=new ie,rd=new N,od=new N,po=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new at(512,512),this.mapType=yn,this.map=null,this.mapPass=null,this.matrix=new ie,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Qi,this._frameExtents=new at(1,1),this._viewportCount=1,this._viewports=[new ve(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;rd.setFromMatrixPosition(t.matrixWorld),e.position.copy(rd),od.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(od),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){Vc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Vc,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,c=s?s.x/r.x:0,l=s?s.y/r.y:0;t.coordinateSystem===Ws||t.reversedDepth?e.set(.5*o,0,0,.5*o+c,0,.5*a,0,.5*a+l,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+c,0,.5*a,0,.5*a+l,0,0,.5,.5,0,0,0,1),e.multiply(Vc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},ma=new N,ga=new Be,oi=new N,mo=class extends Ee{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ie,this.projectionMatrix=new ie,this.projectionMatrixInverse=new ie,this.coordinateSystem=Nn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(ma,ga,oi),oi.x===1&&oi.y===1&&oi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ma,ga,oi.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(ma,ga,oi),oi.x===1&&oi.y===1&&oi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ma,ga,oi.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Ni=new N,ad=new at,ld=new at,an=class extends mo{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Pa*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(mc*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Pa*2*Math.atan(Math.tan(mc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Ni.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ni.x,Ni.y).multiplyScalar(-t/Ni.z),Ni.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ni.x,Ni.y).multiplyScalar(-t/Ni.z)}getViewSize(t,e){return this.getViewBounds(t,ad,ld),e.subVectors(ld,ad)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(mc*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var $c=class extends po{constructor(){super(new an(90,1,.5,500)),this.isPointLightShadow=!0}},go=class extends ar{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new $c}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},ps=class extends mo{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},th=class extends po{constructor(){super(new ps(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ji=class extends ar{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ee.DEFAULT_UP),this.updateMatrix(),this.target=new Ee,this.shadow=new th}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var zs=-90,Qs=1,lr=class extends Ee{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new an(zs,Qs,t,e);s.layers=this.layers,this.add(s);let r=new an(zs,Qs,t,e);r.layers=this.layers,this.add(r);let o=new an(zs,Qs,t,e);o.layers=this.layers,this.add(o);let a=new an(zs,Qs,t,e);a.layers=this.layers,this.add(a);let c=new an(zs,Qs,t,e);c.layers=this.layers,this.add(c);let l=new an(zs,Qs,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,c]=e;for(let l of e)this.remove(l);if(t===Nn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Ws)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,h]=this.children,d=t.getRenderTarget(),u=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,3,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(n,4,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),n.texture.mipmapsAutoUpdate=x,t.setRenderTarget(n,5,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(d,u,p),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},tl=class extends an{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Rh="\\[\\]\\.:\\/",Am=new RegExp("["+Rh+"]","g"),Dh="[^"+Rh+"]",vm="[^"+Rh.replace("\\.","")+"]",xm=/((?:WC+[\/:])*)/.source.replace("WC",Dh),wm=/(WCOD+)?/.source.replace("WCOD",vm),Mm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Dh),ym=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Dh),_m=new RegExp("^"+xm+wm+Mm+ym+"$"),Bm=["material","materials","bones","map"],Aa=["__proto__","constructor","prototype"],eh=class{constructor(t,e,n){let s=n||Pe.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Pe=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Am,"")}static parseTrackName(t){let e=_m.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Bm.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let c=n(a.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Jt("PropertyBinding: No target node found for track: "+this.path+".");return}if(Aa.includes(n)||Aa.includes(e.objectIndex)||Aa.includes(s)||Aa.includes(r)){Kt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){Kt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Kt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Kt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Kt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Kt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Kt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){Kt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let o=t[s];if(o===void 0){let l=e.nodeName;Kt("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Kt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Kt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(o[r]===void 0){Kt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Pe.Composite=eh;Pe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Pe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Pe.prototype.GetterByBindingType=[Pe.prototype._getValue_direct,Pe.prototype._getValue_array,Pe.prototype._getValue_arrayElement,Pe.prototype._getValue_toArray];Pe.prototype.SetterByBindingTypeAndVersioning=[[Pe.prototype._setValue_direct,Pe.prototype._setValue_direct_setNeedsUpdate,Pe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Pe.prototype._setValue_array,Pe.prototype._setValue_array_setNeedsUpdate,Pe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Pe.prototype._setValue_arrayElement,Pe.prototype._setValue_arrayElement_setNeedsUpdate,Pe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Pe.prototype._setValue_fromArray,Pe.prototype._setValue_fromArray_setNeedsUpdate,Pe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Kx=new Float32Array(1);var nh=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};function Ih(i,t,e,n){let s=Em(n);switch(e){case Mh:return i*t;case rl:return i*t/s.components*s.byteLength;case ol:return i*t/s.components*s.byteLength;case Ki:return i*t*2/s.components*s.byteLength;case al:return i*t*2/s.components*s.byteLength;case yh:return i*t*3/s.components*s.byteLength;case On:return i*t*4/s.components*s.byteLength;case ll:return i*t*4/s.components*s.byteLength;case Mo:case yo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case _o:case Bo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case hl:case dl:return Math.max(i,16)*Math.max(t,8)/4;case cl:case ul:return Math.max(i,8)*Math.max(t,8)/2;case fl:case pl:case gl:case Al:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ml:case Eo:case vl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case xl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case wl:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Ml:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case yl:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case _l:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Bl:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case El:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case bl:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Sl:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Tl:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Cl:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Pl:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Rl:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Dl:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Il:case Fl:case Ul:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Ll:case kl:return Math.ceil(i/4)*Math.ceil(t/4)*8;case bo:case Nl:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Em(i){switch(i){case yn:case Ah:return{byteLength:1,components:1};case ur:case vh:case In:return{byteLength:2,components:1};case il:case sl:return{byteLength:2,components:4};case Dn:case nl:case _n:return{byteLength:4,components:1};case xh:case wh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Jt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Ef(){let i=null,t=!1,e=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Sm(i){let t=new WeakMap;function e(c,l){let h=c.array,d=c.usage,u=h.byteLength,p=i.createBuffer();i.bindBuffer(l,p),i.bufferData(l,h,d),c.onUploadCallback();let g;if(h instanceof Float32Array)g=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)g=i.HALF_FLOAT;else if(h instanceof Uint16Array)g=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)g=i.SHORT;else if(h instanceof Uint32Array)g=i.UNSIGNED_INT;else if(h instanceof Int32Array)g=i.INT;else if(h instanceof Int8Array)g=i.BYTE;else if(h instanceof Uint8Array)g=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)g=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:p,type:g,bytesPerElement:h.BYTES_PER_ELEMENT,version:c.version,size:u}}function n(c,l,h){let d=l.array,u=l.updateRanges;if(i.bindBuffer(h,c),u.length===0)i.bufferSubData(h,0,d);else{u.sort(s);let p=0;for(let g=1;g<u.length;g++){let x=u[p],m=u[g];m.start<=x.start+x.count+1?x.count=Math.max(x.count,m.start+m.count-x.start):(++p,u[p]=m)}u.length=p+1;for(let g=0,x=u.length;g<x;g++){let m=u[g];i.bufferSubData(h,m.start*d.BYTES_PER_ELEMENT,d,m.start,m.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(c,l){return c.start-l.start}function r(c){return c.isInterleavedBufferAttribute&&(c=c.data),t.get(c)}function o(c){c.isInterleavedBufferAttribute&&(c=c.data);let l=t.get(c);l&&(i.deleteBuffer(l.buffer),t.delete(c))}function a(c,l){if(c.isInterleavedBufferAttribute&&(c=c.data),c.isGLBufferAttribute){let d=t.get(c);(!d||d.version<c.version)&&t.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}let h=t.get(c);if(h===void 0)t.set(c,e(c,l));else if(h.version<c.version){if(h.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,c,l),h.version=c.version}}return{get:r,remove:o,update:a}}var Tm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Cm=`#ifdef USE_ALPHAHASH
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
#endif`,Pm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Rm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Dm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Im=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Fm=`#ifdef USE_AOMAP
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
#endif`,Um=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Lm=`#ifdef USE_BATCHING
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
#endif`,km=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Nm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Gm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Om=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,zm=`#ifdef USE_IRIDESCENCE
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
#endif`,Qm=`#ifdef USE_BUMPMAP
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
#endif`,Hm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Vm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Wm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Ym=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Xm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,qm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Jm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Zm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,jm=`#define PI 3.141592653589793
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
} // validated`,Km=`vec3 transformedNormal = objectNormal;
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
#endif`,$m=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,tg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,eg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,ng=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,ig="gl_FragColor = linearToOutputTexel( gl_FragColor );",sg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,rg=`#ifdef USE_ENVMAP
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
#endif`,og=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,ag=`#ifdef USE_ENVMAP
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
#endif`,lg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,cg=`#ifdef USE_ENVMAP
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
#endif`,hg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,ug=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,dg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,pg=`#ifdef USE_GRADIENTMAP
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
}`,mg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,gg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Ag=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,vg=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,xg=`#ifdef USE_ANISOTROPY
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
#endif`,wg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Mg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,yg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,_g=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Bg=`PhysicalMaterial material;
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
#endif`,Eg=`uniform sampler2D dfgLUT;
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
}`,bg=`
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
#endif`,Sg=`#if defined( RE_IndirectDiffuse )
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
#endif`,Tg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Cg=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Pg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Rg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Dg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ig=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Fg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Ug=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Lg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,kg=`#if defined( USE_POINTS_UV )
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
#endif`,Ng=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Gg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Og=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,zg=`#if defined( USE_MORPHCOLORS )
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
#endif`,Qg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Hg=`#ifdef USE_MORPHTARGETS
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
#endif`,Vg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Wg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Yg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Xg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,qg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Jg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Zg=`#ifdef USE_NORMALMAP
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
#endif`,jg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Kg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,$g=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,t0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,e0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,n0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,i0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,s0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,r0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,o0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,a0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,l0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,c0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,h0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,u0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,d0=`float getShadowMask() {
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
}`,f0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,p0=`#ifdef USE_SKINNING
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
#endif`,m0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,g0=`#ifdef USE_SKINNING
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
#endif`,A0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,v0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,x0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,w0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,M0=`#ifdef USE_TRANSMISSION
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
#endif`,y0=`#ifdef USE_TRANSMISSION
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
#endif`,_0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,B0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,E0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,b0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,S0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,T0=`uniform sampler2D t2D;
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
}`,C0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,P0=`uniform float backgroundBlurriness;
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
}`,R0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,D0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,I0=`#include <common>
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
}`,F0=`#if DEPTH_PACKING == 3200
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
}`,U0=`#define DISTANCE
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
}`,L0=`#define DISTANCE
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
}`,k0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,N0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,G0=`uniform float scale;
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
}`,O0=`uniform vec3 diffuse;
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
}`,z0=`#include <common>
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
}`,Q0=`uniform vec3 diffuse;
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
}`,H0=`#define LAMBERT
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
}`,V0=`#define LAMBERT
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
}`,W0=`#define MATCAP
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
}`,Y0=`#define MATCAP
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
}`,X0=`#define NORMAL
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
}`,q0=`#define NORMAL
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
}`,J0=`#define PHONG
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
}`,Z0=`#define PHONG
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
}`,j0=`#define STANDARD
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
}`,K0=`#define STANDARD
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
}`,$0=`#define TOON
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
}`,tA=`#define TOON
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
}`,eA=`uniform float size;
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
}`,nA=`uniform vec3 diffuse;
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
}`,iA=`#include <common>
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
}`,sA=`uniform vec3 color;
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
}`,rA=`uniform float rotation;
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
}`,oA=`uniform vec3 diffuse;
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
}`,oe={alphahash_fragment:Tm,alphahash_pars_fragment:Cm,alphamap_fragment:Pm,alphamap_pars_fragment:Rm,alphatest_fragment:Dm,alphatest_pars_fragment:Im,aomap_fragment:Fm,aomap_pars_fragment:Um,batching_pars_vertex:Lm,batching_vertex:km,begin_vertex:Nm,beginnormal_vertex:Gm,bsdfs:Om,iridescence_fragment:zm,bumpmap_pars_fragment:Qm,clipping_planes_fragment:Hm,clipping_planes_pars_fragment:Vm,clipping_planes_pars_vertex:Wm,clipping_planes_vertex:Ym,color_fragment:Xm,color_pars_fragment:qm,color_pars_vertex:Jm,color_vertex:Zm,common:jm,defaultnormal_vertex:Km,displacementmap_pars_vertex:$m,displacementmap_vertex:tg,emissivemap_fragment:eg,emissivemap_pars_fragment:ng,colorspace_fragment:ig,colorspace_pars_fragment:sg,envmap_fragment:rg,envmap_common_pars_fragment:og,envmap_pars_fragment:ag,envmap_pars_vertex:lg,envmap_physical_pars_fragment:xg,envmap_vertex:cg,fog_vertex:hg,fog_pars_vertex:ug,fog_fragment:dg,fog_pars_fragment:fg,gradientmap_pars_fragment:pg,lightmap_pars_fragment:mg,lights_lambert_fragment:gg,lights_lambert_pars_fragment:Ag,lights_pars_begin:vg,lights_toon_fragment:wg,lights_toon_pars_fragment:Mg,lights_phong_fragment:yg,lights_phong_pars_fragment:_g,lights_physical_fragment:Bg,lights_physical_pars_fragment:Eg,lights_fragment_begin:bg,lights_fragment_maps:Sg,lights_fragment_end:Tg,lightprobes_pars_fragment:Cg,logdepthbuf_fragment:Pg,logdepthbuf_pars_fragment:Rg,logdepthbuf_pars_vertex:Dg,logdepthbuf_vertex:Ig,map_fragment:Fg,map_pars_fragment:Ug,map_particle_fragment:Lg,map_particle_pars_fragment:kg,metalnessmap_fragment:Ng,metalnessmap_pars_fragment:Gg,morphinstance_vertex:Og,morphcolor_vertex:zg,morphnormal_vertex:Qg,morphtarget_pars_vertex:Hg,morphtarget_vertex:Vg,normal_fragment_begin:Wg,normal_fragment_maps:Yg,normal_pars_fragment:Xg,normal_pars_vertex:qg,normal_vertex:Jg,normalmap_pars_fragment:Zg,clearcoat_normal_fragment_begin:jg,clearcoat_normal_fragment_maps:Kg,clearcoat_pars_fragment:$g,iridescence_pars_fragment:t0,opaque_fragment:e0,packing:n0,premultiplied_alpha_fragment:i0,project_vertex:s0,dithering_fragment:r0,dithering_pars_fragment:o0,roughnessmap_fragment:a0,roughnessmap_pars_fragment:l0,shadowmap_pars_fragment:c0,shadowmap_pars_vertex:h0,shadowmap_vertex:u0,shadowmask_pars_fragment:d0,skinbase_vertex:f0,skinning_pars_vertex:p0,skinning_vertex:m0,skinnormal_vertex:g0,specularmap_fragment:A0,specularmap_pars_fragment:v0,tonemapping_fragment:x0,tonemapping_pars_fragment:w0,transmission_fragment:M0,transmission_pars_fragment:y0,uv_pars_fragment:_0,uv_pars_vertex:B0,uv_vertex:E0,worldpos_vertex:b0,background_vert:S0,background_frag:T0,backgroundCube_vert:C0,backgroundCube_frag:P0,cube_vert:R0,cube_frag:D0,depth_vert:I0,depth_frag:F0,distance_vert:U0,distance_frag:L0,equirect_vert:k0,equirect_frag:N0,linedashed_vert:G0,linedashed_frag:O0,meshbasic_vert:z0,meshbasic_frag:Q0,meshlambert_vert:H0,meshlambert_frag:V0,meshmatcap_vert:W0,meshmatcap_frag:Y0,meshnormal_vert:X0,meshnormal_frag:q0,meshphong_vert:J0,meshphong_frag:Z0,meshphysical_vert:j0,meshphysical_frag:K0,meshtoon_vert:$0,meshtoon_frag:tA,points_vert:eA,points_frag:nA,shadow_vert:iA,shadow_frag:sA,sprite_vert:rA,sprite_frag:oA},Co=class extends pn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new jr(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Hi(5,5,5),r=new An({name:"CubemapFromEquirect",uniforms:ws(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:$e,blending:gs});r.uniforms.tEquirect.value=e;let o=new Vt(s,r),a=e.minFilter;return e.minFilter===vs&&(e.minFilter=fn),new lr(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},Vl=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new lr(1,10,null),this._boxMesh=new Vt(new Hi(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===Si||t.mapping===ji?(this._cubemapMaterial===null&&(this._cubemapMaterial=rf(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=sf(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=rf(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=sf(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Wl(i,t,e){return new Co(i,{minFilter:vs,generateMipmaps:t,type:In,colorSpace:Or,depthBuffer:e})}function pr(i,t,e){return new An({name:i,uniforms:t,vertexShader:oe.cube_vert,fragmentShader:e,side:$e,blending:gs,depthTest:!1,depthWrite:!1})}function sf(i){return pr(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function rf(i){return pr(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var aA=256,of=256,lA=512,Lh=class{constructor(t){this._cubeMapGenerator=new Vl(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,o=Math.min(Math.max(Ol(6/r),16),aA),a=Math.min(2*o,of),c=2/a,l=2/o,h=Math.max(Math.sqrt(Math.max(r*r-l*l/3-c*c/6,0)),.25*l);n!==null&&n.width!==o&&(n.dispose(),n=null),n===null&&(n=Wl(o,!1,!1),n.texture.minFilter=fn);let d=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=cA());let u=this._blurMaterial.uniforms;return u.envMap.value=d.texture,u.falloff.value=-.5/(h*h),u.level.value=Math.log2(d.width/a),u.sourceSize.value=a,u.radius.value=o>16?Math.ceil(4*h/c):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===Si||t.mapping===ji?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(Ol(s),of),lA);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Wl(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function cA(){return pr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Rt={common:{diffuse:{value:new Lt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new re},alphaMap:{value:null},alphaMapTransform:{value:new re},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new re}},envmap:{envMap:{value:null},envMapRotation:{value:new re},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new re}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new re}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new re},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new re},normalScale:{value:new at(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new re},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new re}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new re}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new re}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Lt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Lt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new re},alphaTest:{value:0},uvTransform:{value:new re}},sprite:{diffuse:{value:new Lt(16777215)},opacity:{value:1},center:{value:new at(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new re},alphaMap:{value:null},alphaMapTransform:{value:new re},alphaTest:{value:0}}},gi={basic:{uniforms:cn([Rt.common,Rt.specularmap,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.fog]),vertexShader:oe.meshbasic_vert,fragmentShader:oe.meshbasic_frag},lambert:{uniforms:cn([Rt.common,Rt.specularmap,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.fog,Rt.lights,{emissive:{value:new Lt(0)},envMapIntensity:{value:1}}]),vertexShader:oe.meshlambert_vert,fragmentShader:oe.meshlambert_frag},phong:{uniforms:cn([Rt.common,Rt.specularmap,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.fog,Rt.lights,{emissive:{value:new Lt(0)},specular:{value:new Lt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:oe.meshphong_vert,fragmentShader:oe.meshphong_frag},standard:{uniforms:cn([Rt.common,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.roughnessmap,Rt.metalnessmap,Rt.fog,Rt.lights,{emissive:{value:new Lt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:oe.meshphysical_vert,fragmentShader:oe.meshphysical_frag},toon:{uniforms:cn([Rt.common,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.gradientmap,Rt.fog,Rt.lights,{emissive:{value:new Lt(0)}}]),vertexShader:oe.meshtoon_vert,fragmentShader:oe.meshtoon_frag},matcap:{uniforms:cn([Rt.common,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.fog,{matcap:{value:null}}]),vertexShader:oe.meshmatcap_vert,fragmentShader:oe.meshmatcap_frag},points:{uniforms:cn([Rt.points,Rt.fog]),vertexShader:oe.points_vert,fragmentShader:oe.points_frag},dashed:{uniforms:cn([Rt.common,Rt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:oe.linedashed_vert,fragmentShader:oe.linedashed_frag},depth:{uniforms:cn([Rt.common,Rt.displacementmap]),vertexShader:oe.depth_vert,fragmentShader:oe.depth_frag},normal:{uniforms:cn([Rt.common,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,{opacity:{value:1}}]),vertexShader:oe.meshnormal_vert,fragmentShader:oe.meshnormal_frag},sprite:{uniforms:cn([Rt.sprite,Rt.fog]),vertexShader:oe.sprite_vert,fragmentShader:oe.sprite_frag},background:{uniforms:{uvTransform:{value:new re},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:oe.background_vert,fragmentShader:oe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new re}},vertexShader:oe.backgroundCube_vert,fragmentShader:oe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:oe.cube_vert,fragmentShader:oe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:oe.equirect_vert,fragmentShader:oe.equirect_frag},distance:{uniforms:cn([Rt.common,Rt.displacementmap,{referencePosition:{value:new N},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:oe.distance_vert,fragmentShader:oe.distance_frag},shadow:{uniforms:cn([Rt.lights,Rt.fog,{color:{value:new Lt(0)},opacity:{value:1}}]),vertexShader:oe.shadow_vert,fragmentShader:oe.shadow_frag}};gi.physical={uniforms:cn([gi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new re},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new re},clearcoatNormalScale:{value:new at(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new re},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new re},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new re},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new re},sheen:{value:0},sheenColor:{value:new Lt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new re},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new re},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new re},transmissionSamplerSize:{value:new at},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new re},attenuationDistance:{value:0},attenuationColor:{value:new Lt(0)},specularColor:{value:new Lt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new re},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new re},anisotropyVector:{value:new at},anisotropyMap:{value:null},anisotropyMapTransform:{value:new re}}]),vertexShader:oe.meshphysical_vert,fragmentShader:oe.meshphysical_frag};var Ql={r:0,b:0,g:0},hA=new ie,bf=new re;bf.set(-1,0,0,0,1,0,0,0,1);function uA(i,t,e,n,s,r){let o=new Lt(0),a=s===!0?0:1,c,l,h=null,d=0,u=null,p=new WeakMap,g=null;function x(B){let _=B.isScene===!0?B.background:null;if(_&&_.isTexture){let A=_.mapping;(A===Si||A===ji||A===xo||A===wo)&&B.backgroundBlurriness>0&&_.isPMREMTexture===!1?_=m(B):_=t.get(_)}return _}function m(B){let _=B.background,A=p.get(B);A===void 0&&(A={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){A.texture.removeEventListener("dispose",A.onTextureDispose),A.texture=null,A.renderTarget.dispose(),A.renderTarget=null}},p.set(B,A));let y=B.backgroundBlurriness;if(A.texture!==_||A.version!==_.pmremVersion||A.blurriness!==y){let b=_.image;if(!(b&&(_.isCubeTexture===!0?b.length===6&&b.includes(void 0)===!1:b.height>0)))return null;g===null&&(g=new Lh(i)),A.renderTarget=g.fromTexture(_,y,A.renderTarget),A.texture!==_&&(A.texture!==null&&A.texture.removeEventListener("dispose",A.onTextureDispose),_.addEventListener("dispose",A.onTextureDispose),A.texture=_),A.version=_.pmremVersion,A.blurriness=y}return A.renderTarget.texture}function f(B){let _=!1,A=x(B);A===null?M(o,a):A&&A.isColor&&(M(A,1),_=!0);let y=i.xr.getEnvironmentBlendMode();y==="additive"?e.buffers.color.setClear(0,0,0,1,r):y==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||_)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function v(B,_){let A=x(_);A&&A.isCubeTexture?(l===void 0&&(l=new Vt(new Hi(1,1,1),new An({name:"BackgroundCubeMaterial",uniforms:ws(gi.backgroundCube.uniforms),vertexShader:gi.backgroundCube.vertexShader,fragmentShader:gi.backgroundCube.fragmentShader,side:$e,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(y,b,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=A,l.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(hA.makeRotationFromEuler(_.backgroundRotation)).transpose(),A.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(bf),l.material.toneMapped=fe.getTransfer(A.colorSpace)!==we,(h!==A||d!==A.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,h=A,d=A.version,u=i.toneMapping),l.layers.enableAll(),B.unshift(l,l.geometry,l.material,0,0,null)):A&&A.isTexture&&(c===void 0&&(c=new Vt(new gn(2,2),new An({name:"BackgroundMaterial",uniforms:ws(gi.background.uniforms),vertexShader:gi.background.vertexShader,fragmentShader:gi.background.fragmentShader,side:Zi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=A,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.toneMapped=fe.getTransfer(A.colorSpace)!==we,A.matrixAutoUpdate===!0&&A.updateMatrix(),c.material.uniforms.uvTransform.value.copy(A.matrix),(h!==A||d!==A.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,h=A,d=A.version,u=i.toneMapping),c.layers.enableAll(),B.unshift(c,c.geometry,c.material,0,0,null))}function M(B,_){B.getRGB(Ql,Ph(i)),e.buffers.color.setClear(Ql.r,Ql.g,Ql.b,_,r)}function w(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),p=new WeakMap,g!==null&&(g.dispose(),g=null)}return{getClearColor:function(){return o},setClearColor:function(B,_=1){o.set(B),a=_,M(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(B){a=B,M(o,a)},render:f,addToRenderList:v,dispose:w}}function dA(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,o=!1;function a(R,I,C,D,L){let V=!1,U=d(R,D,C,I);r!==U&&(r=U,l(r.object)),V=p(R,D,C,L),V&&g(R,D,C,L),L!==null&&t.update(L,i.ELEMENT_ARRAY_BUFFER),(V||o)&&(o=!1,w(R,I,C,D),L!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(L).buffer))}function c(){return i.createVertexArray()}function l(R){return i.bindVertexArray(R)}function h(R){return i.deleteVertexArray(R)}function d(R,I,C,D){let L=D.wireframe===!0,V=n[I.id];V===void 0&&(V={},n[I.id]=V);let U=R.isInstancedMesh===!0?R.id:0,q=V[U];q===void 0&&(q={},V[U]=q);let G=q[C.id];G===void 0&&(G={},q[C.id]=G);let Q=G[L];return Q===void 0&&(Q=u(c()),G[L]=Q),Q}function u(R){let I=[],C=[],D=[];for(let L=0;L<e;L++)I[L]=0,C[L]=0,D[L]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:C,attributeDivisors:D,object:R,attributes:{},index:null}}function p(R,I,C,D){let L=r.attributes,V=I.attributes,U=0,q=C.getAttributes();for(let G in q)if(q[G].location>=0){let j=L[G],H=V[G];if(H===void 0&&(G==="instanceMatrix"&&R.instanceMatrix&&(H=R.instanceMatrix),G==="instanceColor"&&R.instanceColor&&(H=R.instanceColor)),j===void 0||j.attribute!==H||H&&j.data!==H.data)return!0;U++}return r.attributesNum!==U||r.index!==D}function g(R,I,C,D){let L={},V=I.attributes,U=0,q=C.getAttributes();for(let G in q)if(q[G].location>=0){let j=V[G];j===void 0&&(G==="instanceMatrix"&&R.instanceMatrix&&(j=R.instanceMatrix),G==="instanceColor"&&R.instanceColor&&(j=R.instanceColor));let H={};H.attribute=j,j&&j.data&&(H.data=j.data),L[G]=H,U++}r.attributes=L,r.attributesNum=U,r.index=D}function x(){let R=r.newAttributes;for(let I=0,C=R.length;I<C;I++)R[I]=0}function m(R){f(R,0)}function f(R,I){let C=r.newAttributes,D=r.enabledAttributes,L=r.attributeDivisors;C[R]=1,D[R]===0&&(i.enableVertexAttribArray(R),D[R]=1),L[R]!==I&&(i.vertexAttribDivisor(R,I),L[R]=I)}function v(){let R=r.newAttributes,I=r.enabledAttributes;for(let C=0,D=I.length;C<D;C++)I[C]!==R[C]&&(i.disableVertexAttribArray(C),I[C]=0)}function M(R,I,C,D,L,V,U){U===!0?i.vertexAttribIPointer(R,I,C,L,V):i.vertexAttribPointer(R,I,C,D,L,V)}function w(R,I,C,D){x();let L=D.attributes,V=C.getAttributes(),U=I.defaultAttributeValues;for(let q in V){let G=V[q];if(G.location>=0){let Q=L[q];if(Q===void 0&&(q==="instanceMatrix"&&R.instanceMatrix&&(Q=R.instanceMatrix),q==="instanceColor"&&R.instanceColor&&(Q=R.instanceColor)),Q!==void 0){let j=Q.normalized,H=Q.itemSize,K=t.get(Q);if(K===void 0)continue;let O=K.buffer,rt=K.type,ct=K.bytesPerElement,ht=rt===i.INT||rt===i.UNSIGNED_INT||Q.gpuType===nl;if(Q.isInterleavedBufferAttribute){let ot=Q.data,At=ot.isInterleavedBuffer===!0?ot.stride:ot.itemSize,Tt=Q.offset;if(ot.isInstancedInterleavedBuffer||ot.isInstancedBufferAttribute){for(let xt=0;xt<G.locationSize;xt++)f(G.location+xt,ot.meshPerAttribute);R.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=ot.meshPerAttribute*ot.count)}else for(let xt=0;xt<G.locationSize;xt++)m(G.location+xt);i.bindBuffer(i.ARRAY_BUFFER,O);for(let xt=0;xt<G.locationSize;xt++)M(G.location+xt,H/G.locationSize,rt,j,At*ct,(Tt+H/G.locationSize*xt)*ct,ht)}else{if(Q.isInstancedBufferAttribute){for(let ot=0;ot<G.locationSize;ot++)f(G.location+ot,Q.meshPerAttribute);R.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let ot=0;ot<G.locationSize;ot++)m(G.location+ot);i.bindBuffer(i.ARRAY_BUFFER,O);for(let ot=0;ot<G.locationSize;ot++)M(G.location+ot,H/G.locationSize,rt,j,H*ct,H/G.locationSize*ot*ct,ht)}}else if(U!==void 0){let j=U[q];if(j!==void 0)switch(j.length){case 2:i.vertexAttrib2fv(G.location,j);break;case 3:i.vertexAttrib3fv(G.location,j);break;case 4:i.vertexAttrib4fv(G.location,j);break;default:i.vertexAttrib1fv(G.location,j)}}}}v()}function B(){b();for(let R in n){let I=n[R];for(let C in I){let D=I[C];for(let L in D){let V=D[L];for(let U in V)h(V[U].object),delete V[U];delete D[L]}}delete n[R]}}function _(R){if(n[R.id]===void 0)return;let I=n[R.id];for(let C in I){let D=I[C];for(let L in D){let V=D[L];for(let U in V)h(V[U].object),delete V[U];delete D[L]}}delete n[R.id]}function A(R){for(let I in n){let C=n[I];for(let D in C){let L=C[D];if(L[R.id]===void 0)continue;let V=L[R.id];for(let U in V)h(V[U].object),delete V[U];delete L[R.id]}}}function y(R){for(let I in n){let C=n[I],D=R.isInstancedMesh===!0?R.id:0,L=C[D];if(L!==void 0){for(let V in L){let U=L[V];for(let q in U)h(U[q].object),delete U[q];delete L[V]}delete C[D],Object.keys(C).length===0&&delete n[I]}}}function b(){E(),o=!0,r!==s&&(r=s,l(r.object))}function E(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:b,resetDefaultState:E,dispose:B,releaseStatesOfGeometry:_,releaseStatesOfObject:y,releaseStatesOfProgram:A,initAttributes:x,enableAttribute:m,disableUnusedAttributes:v}}function fA(i,t,e){let n;function s(c){n=c}function r(c,l){i.drawArrays(n,c,l),e.update(l,n,1)}function o(c,l,h){h!==0&&(i.drawArraysInstanced(n,c,l,h),e.update(l,n,h))}function a(c,l,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,l,0,h);let u=0;for(let p=0;p<h;p++)u+=l[p];e.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function pA(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let A=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(A){return!(A!==On&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(A){let y=A===In&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(A!==yn&&A!==_n&&!y&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function c(A){if(A==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",h=c(l);h!==l&&(Jt("WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&d===!1;e.reversedDepthBuffer===!0&&d===!1&&Jt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&d===!0&&Jt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),f=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),M=i.getParameter(i.MAX_VARYING_VECTORS),w=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),B=i.getParameter(i.MAX_SAMPLES),_=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:f,maxVertexUniforms:v,maxVaryings:M,maxFragmentUniforms:w,maxSamples:B,samples:_}}function mA(i){let t=this,e=null,n=0,s=!1,r=!1,o=new Zn,a=new re,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let p=d.length!==0||u||n!==0||s;return s=u,n=d.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){e=h(d,u,0)},this.setState=function(d,u,p){let g=d.clippingPlanes,x=d.clipIntersection,m=d.clipShadows,f=i.get(d);if(!s||g===null||g.length===0||r&&!m)r?h(null):l();else{let v=r?0:n,M=v*4,w=f.clippingState||null;c.value=w,w=h(g,u,M,p);for(let B=0;B!==M;++B)w[B]=e[B];f.clippingState=w,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(d,u,p,g){let x=d!==null?d.length:0,m=null;if(x!==0){if(m=c.value,g!==!0||m===null){let f=p+x*4,v=u.matrixWorldInverse;a.getNormalMatrix(v),(m===null||m.length<f)&&(m=new Float32Array(f));for(let M=0,w=p;M!==x;++M,w+=4)o.copy(d[M]).applyMatrix4(v,a),o.normal.toArray(m,w),m[w+3]=o.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}var af=256,gA=3,AA=20,Sf=256,Tf=16,vA=3,xA=new N,wA=new Lt,fr=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Vl(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:a=xA}=r,c=this._renderer;this._setSize(o);let l=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let d=c.autoClear,u=c.autoClearColor,p=c.autoClearDepth,g=c.autoClearStencil,x=t.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,x===null&&(t.background=c.getClearColor(wA));let m=new lr(n,s,h);return m.position.copy(a),m.update(c,t),c.autoClear=d,c.autoClearColor=u,c.autoClearDepth=p,c.autoClearStencil=g,t.background=x,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(l,e)),this._applyPMREM(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(af,Ol(t))}_fromTexture(t,e){t.mapping===Si||t.mapping===ji?this._setSize(t.image.length===0?af:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Wl(t,!1,!1),n=Math.log2(t)-gA;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Wl(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=MA(),this._integrationMaterial=yA());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Tf);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-vA)r.roughness.value=a,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let c=a>0?Math.log2(e)+.5*Math.log2(6/(Sf*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=c,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=_A());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function MA(){return pr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Sf}u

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
	`)}function yA(){return pr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Tf}},`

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
	`)}function _A(){return pr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${AA}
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
	`)}function BA(i){let t=new WeakMap,e=new WeakMap,n=null;function s(u,p=!1){return u==null?null:p?o(u):r(u)}function r(u){if(u&&u.isTexture){let p=u.mapping;if(p===xo||p===wo)if(t.has(u)){let g=t.get(u).texture;return a(g,u.mapping)}else{let g=u.image;if(g&&g.height>0){let x=new Co(g.height);return x.fromEquirectangularTexture(i,u),t.set(u,x),u.addEventListener("dispose",l),a(x.texture,u.mapping)}else return null}}return u}function o(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let p=u.mapping,g=p===xo||p===wo,x=p===Si||p===ji;if(g||x){let m=e.get(u),f=m!==void 0?m.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==f)return n===null&&(n=new fr(i)),m=g?n.fromEquirectangular(u,m):n.fromCubemap(u,m),m.texture.pmremVersion=u.pmremVersion,e.set(u,m),m.texture;if(m!==void 0)return m.texture;{let v=u.image;return g&&v&&v.height>0||x&&v&&c(v)?(n===null&&(n=new fr(i)),m=g?n.fromEquirectangular(u):n.fromCubemap(u),m.texture.pmremVersion=u.pmremVersion,e.set(u,m),u.addEventListener("dispose",h),m.texture):null}}}return u}function a(u,p){return p===xo?u.mapping=Si:p===wo&&(u.mapping=ji),u}function c(u){let p=0,g=6;for(let x=0;x<g;x++)u[x]!==void 0&&p++;return p===g}function l(u){let p=u.target;p.removeEventListener("dispose",l);let g=t.get(p);g!==void 0&&(t.delete(p),g.dispose())}function h(u){let p=u.target;p.removeEventListener("dispose",h);let g=e.get(p);g!==void 0&&(e.delete(p),g.dispose())}function d(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:d}}function EA(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Gn("WebGLRenderer: "+n+" extension not supported."),s}}}function bA(i,t,e,n){let s={},r=new WeakMap,o=new FinalizationRegistry(g=>delete s[g]);function a(g){c(g.target)}function c(g){g.index!==null&&t.remove(g.index);for(let m in g.attributes)t.remove(g.attributes[m]);g.removeEventListener("dispose",a),delete s[g.id],o.unregister(g);let x=r.get(g);x&&(t.remove(x),r.delete(g)),n.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,e.memory.geometries--}function l(g,x){return s[x.id]!==void 0||(x.addEventListener("dispose",a),s[x.id]=new WeakRef(x),o.register(x,x.id,x),e.memory.geometries++),x}function h(g){let x=g.attributes;for(let m in x)t.update(x[m],i.ARRAY_BUFFER)}function d(g){let x=g.index,m=g.attributes.position,f=0;if(m===void 0)return;let v=x!==null?x.count:m.count-1,M=m.count>=65535?Xr:Yr,w=new M(Math.ceil(v/3)*6,1),B=w.array;if(x!==null){let A=x.array;f=x.version;for(let y=0,b=0;y<v;y+=3){let E=A[y+0],R=A[y+1],I=A[y+2];B[b++]=E,B[b++]=R,B[b++]=R,B[b++]=I,B[b++]=I,B[b++]=E}}else{f=m.version;for(let A=0,y=0;A<v;A+=3){let b=A+0,E=A+1,R=A+2;B[y++]=b,B[y++]=E,B[y++]=E,B[y++]=R,B[y++]=R,B[y++]=b}}w.version=f;let _=r.get(g);_&&t.remove(_),r.set(g,w)}function u(g){let x=r.get(g);if(x){let m=g.index;m!==null&&x.version<m.version&&d(g)}else d(g);return r.get(g)}function p(){for(let g in s){let x=s[g].deref();x!==void 0&&c(x)}}return{get:l,update:h,getWireframeAttribute:u,dispose:p}}function SA(i,t,e){let n;function s(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function c(d,u){i.drawElements(n,u,r,d*o),e.update(u,n,1)}function l(d,u,p){p!==0&&(i.drawElementsInstanced(n,u,r,d*o,p),e.update(u,n,p))}function h(d,u,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,d,0,p);let x=0;for(let m=0;m<p;m++)x+=u[m];e.update(x,n,1)}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h}function TA(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:Kt("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function CA(i,t,e){let n=new WeakMap,s=new ve;function r(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=h!==void 0?h.length:0,u=n.get(a);if(u===void 0||u.count!==d){let b=function(){A.dispose(),n.delete(a),a.removeEventListener("dispose",b)};u!==void 0&&u.texture.dispose();let p=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],f=a.morphAttributes.normal||[],v=a.morphAttributes.color||[],M=0;p===!0&&(M=1),g===!0&&(M=2),x===!0&&(M=3);let w=a.attributes.position.count*M,B=1;w>t.maxTextureSize&&(B=Math.ceil(w/t.maxTextureSize),w=t.maxTextureSize);let _=new Float32Array(w*B*4*d),A=new Hr(_,w,B,d);A.type=_n,A.needsUpdate=!0;let y=M*4;for(let E=0;E<d;E++){let R=m[E],I=f[E],C=v[E],D=w*B*4*E;for(let L=0;L<R.count;L++){let V=L*y;p===!0&&(s.fromBufferAttribute(R,L),_[D+V+0]=s.x,_[D+V+1]=s.y,_[D+V+2]=s.z,_[D+V+3]=0),g===!0&&(s.fromBufferAttribute(I,L),_[D+V+4]=s.x,_[D+V+5]=s.y,_[D+V+6]=s.z,_[D+V+7]=0),x===!0&&(s.fromBufferAttribute(C,L),_[D+V+8]=s.x,_[D+V+9]=s.y,_[D+V+10]=s.z,_[D+V+11]=C.itemSize===4?s.w:1)}}u={count:d,texture:A,size:new at(w,B)},n.set(a,u),a.addEventListener("dispose",b)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let p=0;for(let x=0;x<l.length;x++)p+=l[x];let g=a.morphTargetsRelative?1:1-p;c.getUniforms().setValue(i,"morphTargetBaseInfluence",g),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function PA(i,t,e,n,s){let r=new WeakMap;function o(l){let h=s.render.frame,d=l.geometry,u=t.get(l,d);if(r.get(u)!==h&&(t.update(u),r.set(u,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==h&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,h))),l.isSkinnedMesh){let p=l.skeleton;r.get(p)!==h&&(p.update(),r.set(p,h))}return u}function a(){r=new WeakMap}function c(l){let h=l.target;h.removeEventListener("dispose",c),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:o,dispose:a}}var RA={[ch]:"LINEAR_TONE_MAPPING",[hh]:"REINHARD_TONE_MAPPING",[uh]:"CINEON_TONE_MAPPING",[vo]:"ACES_FILMIC_TONE_MAPPING",[fh]:"AGX_TONE_MAPPING",[ph]:"NEUTRAL_TONE_MAPPING",[dh]:"CUSTOM_TONE_MAPPING"};function DA(i,t,e,n,s,r){let o=new pn(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,c=null,l=null,h=new ye;h.setAttribute("position",new se([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new se([0,2,0,0,2,0],2));let d=new Qa({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new Vt(h,d),p=new ps(-1,1,1,-1,0,1),g=null,x=null,m=!1,f,v=null,M=[],w=!1,B=performance.now();this.setSize=function(_,A){o.setSize(_,A),a!==null&&a.setSize(_,A),c!==null&&c.setSize(_,A);for(let y=0;y<M.length;y++){let b=M[y];b.setSize&&b.setSize(_,A)}},this.setEffects=function(_){M=_,w=M.length>0&&M[0].isRenderPass===!0;let A=o.width,y=o.height;M.length>0&&a===null&&(a=new pn(A,y,{type:In,depthBuffer:!1,stencilBuffer:!1}),c=new pn(A,y,{type:In,depthBuffer:!1,stencilBuffer:!1}));let b=s===!0&&M.some(E=>E.needsDepthTexture===!0);b!==(o.depthTexture!==null)&&(b===!0&&l===null&&(l=new $n(A,y),r===!0&&(l.format=pi,l.type=xs)),o.dispose(),o.depthTexture=b?l:null,o.resolveDepthBuffer=b,o.storeMultisampledDepthBuffer=b);for(let E=0;E<M.length;E++){let R=M[E];R.setSize&&R.setSize(A,y),b&&R.needsDepthTexture===!0&&R.setDepthTexture&&R.setDepthTexture(l)}},this.begin=function(_,A){if(m||_.toneMapping===fi&&M.length===0)return!1;if(v=A,A!==null){let y=A.width,b=A.height;(o.width!==y||o.height!==b)&&this.setSize(y,b)}return w===!1&&_.setRenderTarget(o),f=_.toneMapping,_.toneMapping=fi,!0},this.hasRenderPass=function(){return w},this.end=function(_){_.toneMapping=f,m=!0;let A=performance.now(),y=(A-B)/1e3;B=A;let b=o,E=a;for(let R=0;R<M.length;R++){let I=M[R];I.enabled!==!1&&(I.render(_,E,b,y),I.needsSwap!==!1&&(b=E,E=E===a?c:a))}if(g!==_.outputColorSpace||x!==_.toneMapping){g=_.outputColorSpace,x=_.toneMapping,d.defines={},fe.getTransfer(g)===we&&(d.defines.SRGB_TRANSFER="");let R=RA[x];R&&(d.defines[R]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=b.texture,_.setRenderTarget(v),_.render(u,p),v=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),h.dispose(),d.dispose()}}var Cf=new ln,Pf=new $n(1,1),Rf=new Kr(1),Df=new Hr,If=new Ia,Ff=new jr,lf=[],cf=[],hf=new Float32Array(16),uf=new Float32Array(9),df=new Float32Array(4);function mr(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=lf[s];if(r===void 0&&(r=new Float32Array(s),lf[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function Je(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Ze(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Xl(i,t){let e=cf[t];e===void 0&&(e=new Int32Array(t),cf[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function IA(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function FA(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Je(e,t))return;i.uniform2fv(this.addr,t),Ze(e,t)}}function UA(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Je(e,t))return;i.uniform3fv(this.addr,t),Ze(e,t)}}function LA(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Je(e,t))return;i.uniform4fv(this.addr,t),Ze(e,t)}}function kA(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Je(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Ze(e,t)}else{if(Je(e,n))return;df.set(n),i.uniformMatrix2fv(this.addr,!1,df),Ze(e,n)}}function NA(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Je(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Ze(e,t)}else{if(Je(e,n))return;uf.set(n),i.uniformMatrix3fv(this.addr,!1,uf),Ze(e,n)}}function GA(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Je(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Ze(e,t)}else{if(Je(e,n))return;hf.set(n),i.uniformMatrix4fv(this.addr,!1,hf),Ze(e,n)}}function OA(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function zA(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Je(e,t))return;i.uniform2iv(this.addr,t),Ze(e,t)}}function QA(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Je(e,t))return;i.uniform3iv(this.addr,t),Ze(e,t)}}function HA(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Je(e,t))return;i.uniform4iv(this.addr,t),Ze(e,t)}}function VA(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function WA(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Je(e,t))return;i.uniform2uiv(this.addr,t),Ze(e,t)}}function YA(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Je(e,t))return;i.uniform3uiv(this.addr,t),Ze(e,t)}}function XA(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Je(e,t))return;i.uniform4uiv(this.addr,t),Ze(e,t)}}function ql(i){return i.version===0&&(i.compareFunction=bh,i.needsUpdate=!0),i}function qA(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=ql(Pf):r=Cf,e.setTexture2D(t||r,s)}function JA(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||If,s)}function ZA(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=ql(Rf):r=Ff,e.setTextureCube(t||r,s)}function jA(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Df,s)}function KA(i){switch(i){case 5126:return IA;case 35664:return FA;case 35665:return UA;case 35666:return LA;case 35674:return kA;case 35675:return NA;case 35676:return GA;case 5124:case 35670:return OA;case 35667:case 35671:return zA;case 35668:case 35672:return QA;case 35669:case 35673:return HA;case 5125:return VA;case 36294:return WA;case 36295:return YA;case 36296:return XA;case 35678:case 36198:case 36298:case 36306:case 35682:return qA;case 35679:case 36299:case 36307:return JA;case 35680:case 36300:case 36308:case 36293:return ZA;case 36289:case 36303:case 36311:case 36292:return jA}}function $A(i,t){i.uniform1fv(this.addr,t)}function tv(i,t){let e=mr(t,this.size,2);i.uniform2fv(this.addr,e)}function ev(i,t){let e=mr(t,this.size,3);i.uniform3fv(this.addr,e)}function nv(i,t){let e=mr(t,this.size,4);i.uniform4fv(this.addr,e)}function iv(i,t){let e=mr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function sv(i,t){let e=mr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function rv(i,t){let e=mr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function ov(i,t){i.uniform1iv(this.addr,t)}function av(i,t){i.uniform2iv(this.addr,t)}function lv(i,t){i.uniform3iv(this.addr,t)}function cv(i,t){i.uniform4iv(this.addr,t)}function hv(i,t){i.uniform1uiv(this.addr,t)}function uv(i,t){i.uniform2uiv(this.addr,t)}function dv(i,t){i.uniform3uiv(this.addr,t)}function fv(i,t){i.uniform4uiv(this.addr,t)}function pv(i,t,e){let n=this.cache,s=t.length,r=Xl(e,s);Je(n,r)||(i.uniform1iv(this.addr,r),Ze(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=ql(Pf):o=Cf;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function mv(i,t,e){let n=this.cache,s=t.length,r=Xl(e,s);Je(n,r)||(i.uniform1iv(this.addr,r),Ze(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||If,r[o])}function gv(i,t,e){let n=this.cache,s=t.length,r=Xl(e,s);Je(n,r)||(i.uniform1iv(this.addr,r),Ze(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=ql(Rf):o=Ff;for(let a=0;a!==s;++a)e.setTextureCube(t[a]||o,r[a])}function Av(i,t,e){let n=this.cache,s=t.length,r=Xl(e,s);Je(n,r)||(i.uniform1iv(this.addr,r),Ze(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Df,r[o])}function vv(i){switch(i){case 5126:return $A;case 35664:return tv;case 35665:return ev;case 35666:return nv;case 35674:return iv;case 35675:return sv;case 35676:return rv;case 5124:case 35670:return ov;case 35667:case 35671:return av;case 35668:case 35672:return lv;case 35669:case 35673:return cv;case 5125:return hv;case 36294:return uv;case 36295:return dv;case 36296:return fv;case 35678:case 36198:case 36298:case 36306:case 35682:return pv;case 35679:case 36299:case 36307:return mv;case 35680:case 36300:case 36308:case 36293:return gv;case 36289:case 36303:case 36311:case 36292:return Av}}var kh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=KA(e.type)}},Nh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=vv(e.type)}},Gh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},Fh=/(\w+)(\])?(\[|\.)?/g;function ff(i,t){i.seq.push(t),i.map[t.id]=t}function xv(i,t,e){let n=i.name,s=n.length;for(Fh.lastIndex=0;;){let r=Fh.exec(n),o=Fh.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){ff(e,l===void 0?new kh(a,i,t):new Nh(a,i,t));break}else{let d=e.map[a];d===void 0&&(d=new Gh(a),ff(e,d)),e=d}}}var dr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=t.getActiveUniform(e,o),c=t.getUniformLocation(e,a.name);xv(a,c,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function pf(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var wv=37297,Mv=0;function yv(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var mf=new re;function _v(i){fe._getMatrix(mf,fe.workingColorSpace,i);let t=`mat3( ${mf.elements.map(e=>e.toFixed(4))} )`;switch(fe.getTransfer(i)){case zr:return[t,"LinearTransferOETF"];case we:return[t,"sRGBTransferOETF"];default:return Jt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function gf(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+yv(i.getShaderSource(t),a)}else return r}function Bv(i,t){let e=_v(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Ev={[ch]:"Linear",[hh]:"Reinhard",[uh]:"Cineon",[vo]:"ACESFilmic",[fh]:"AgX",[ph]:"Neutral",[dh]:"Custom"};function bv(i,t){let e=Ev[t];return e===void 0?(Jt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Hl=new N;function Sv(){fe.getLuminanceCoefficients(Hl);let i=Hl.x.toFixed(4),t=Hl.y.toFixed(4),e=Hl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Tv(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(To).join(`
`)}function Cv(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Pv(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function To(i){return i!==""}function Af(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function vf(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Rv=/^[ \t]*#include +<([\w\d./]+)>/gm;function Oh(i){return i.replace(Rv,Dv)}function Dv(i,t){let e=oe[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Oh(e)}var Iv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function xf(i){return i.replace(Iv,Fv)}function Fv(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function wf(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var Uv={[ms]:"SHADOWMAP_TYPE_PCF",[cr]:"SHADOWMAP_TYPE_VSM"};function Lv(i){return Uv[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var kv={[ji]:"ENVMAP_MODE_REFRACTION"};function Nv(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":kv[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Gv={[lh]:"ENVMAP_BLENDING_MULTIPLY",[Pd]:"ENVMAP_BLENDING_MIX",[Rd]:"ENVMAP_BLENDING_ADD"};function Ov(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Gv[i.combine]||"ENVMAP_BLENDING_NONE"}function zv(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,c=Lv(e),l=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Nv(e),d=Ov(e),u=Tv(e),p=Cv(r),g=s.createProgram(),x,m,f=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(To).join(`
`),x.length>0&&(x+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(To).join(`
`),m.length>0&&(m+=`
`)):(x=[wf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(To).join(`
`),m=[wf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==fi?"#define TONE_MAPPING":"",e.toneMapping!==fi?oe.tonemapping_pars_fragment:"",e.toneMapping!==fi?bv("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",oe.colorspace_pars_fragment,Bv("linearToOutputTexel",e.outputColorSpace),Sv(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(To).join(`
`)),o=Oh(o),o=Af(o,e),o=vf(o,e),a=Oh(a),a=Af(a,e),a=vf(a,e),o=xf(o),a=xf(a),e.isRawShaderMaterial!==!0&&(f=`#version 300 es
`,x=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,m=["#define varying in",e.glslVersion===Th?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Th?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let v=f+x+o,M=f+m+a,w=pf(s,s.VERTEX_SHADER,v),B=pf(s,s.FRAGMENT_SHADER,M);s.attachShader(g,w),s.attachShader(g,B),e.index0AttributeName!==void 0?s.bindAttribLocation(g,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function _(E){if(i.debug.checkShaderErrors){let R=s.getProgramInfoLog(g)||"",I=s.getShaderInfoLog(w)||"",C=s.getShaderInfoLog(B)||"",D=R.trim(),L=I.trim(),V=C.trim(),U=!0,q=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(U=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,g,w,B);else{let G=gf(s,w,"vertex"),Q=gf(s,B,"fragment");Kt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+D+`
`+G+`
`+Q)}else D!==""?Jt("WebGLProgram: Program Info Log:",D):(L===""||V==="")&&(q=!1);q&&(E.diagnostics={runnable:U,programLog:D,vertexShader:{log:L,prefix:x},fragmentShader:{log:V,prefix:m}})}s.deleteShader(w),s.deleteShader(B),A=new dr(s,g),y=Pv(s,g)}let A;this.getUniforms=function(){return A===void 0&&_(this),A};let y;this.getAttributes=function(){return y===void 0&&_(this),y};let b=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=s.getProgramParameter(g,wv)),b},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Mv++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=w,this.fragmentShader=B,this}var Qv=0,zh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Qh(t),e.set(t,n)),n}},Qh=class{constructor(t){this.id=Qv++,this.code=t,this.usedTimes=0}};function Hv(i){return i===Ki||i===Eo||i===bo}function Vv(i,t,e,n,s,r){let o=new Vr,a=new zh,c=new Set,l=[],h=new Map,d=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(A){return c.add(A),A===0?"uv":`uv${A}`}function g(A,y,b,E,R,I){let C=E.fog,D=R.geometry,L=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?E.environment:null,V=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap,U=t.get(A.envMap||L,V),q=u[A.type],G=n.precision;A.precision!==null&&(G=n.getMaxPrecision(A.precision),G!==A.precision&&Jt("WebGLProgram.getParameters:",A.precision,"not supported, using",G,"instead."));let Q=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,j=Q!==void 0?Q.length:0,H=0;D.morphAttributes.position!==void 0&&(H=1),D.morphAttributes.normal!==void 0&&(H=2),D.morphAttributes.color!==void 0&&(H=3);let K,O,rt,ct;if(q){let Pt=gi[q];K=Pt.vertexShader,O=Pt.fragmentShader}else{K=A.vertexShader,O=A.fragmentShader;let Pt=a.getVertexShaderStage(A),le=a.getFragmentShaderStage(A);a.update(A,Pt,le),rt=Pt.id,ct=le.id}let ht=i.getRenderTarget(),ot=i.state.buffers.depth.getReversed(),At=R.isInstancedMesh===!0,Tt=R.isBatchedMesh===!0,xt=!!A.map,bt=!!A.matcap,kt=!!U,Z=kt&&U.isPMREMTexture===!0,nt=!!A.aoMap,lt=!!A.lightMap,Mt=!!A.bumpMap&&A.wireframe===!1,pt=!!A.normalMap,Wt=!!A.displacementMap,It=!!A.emissiveMap,Zt=!!A.metalnessMap,Nt=!!A.roughnessMap,Ut=A.anisotropy>0,k=A.clearcoat>0,me=A.diffuseRoughness>0,te=A.dispersion>0,pe=A.retroreflectivity>0,gt=A.iridescence>0,Te=A.sheen>0,jt=A.transmission>0,ne=Ut&&!!A.anisotropyMap,P=k&&!!A.clearcoatMap,S=k&&!!A.clearcoatNormalMap,W=k&&!!A.clearcoatRoughnessMap,ut=me&&!!A.diffuseRoughnessMap,st=gt&&!!A.iridescenceMap,wt=gt&&!!A.iridescenceThicknessMap,_t=Te&&!!A.sheenColorMap,tt=Te&&!!A.sheenRoughnessMap,et=!!A.specularMap,yt=!!A.specularColorMap,Gt=!!A.specularIntensityMap,F=jt&&!!A.transmissionMap,$=jt&&!!A.thicknessMap,dt=!!A.gradientMap,vt=!!A.alphaMap,St=A.alphaTest>0,Ct=!!A.alphaHash,$t=!!A.extensions,ft=fi;A.toneMapped&&(ht===null||ht.isXRRenderTarget===!0)&&(ft=i.toneMapping);let ae=Z?U.isCompressedCubeTexture?U.image[0].mipmaps:U.mipmaps:null,Ht={shaderID:q,shaderType:A.type,shaderName:A.name,vertexShader:K,fragmentShader:O,defines:A.defines,customVertexShaderID:rt,customFragmentShaderID:ct,isRawShaderMaterial:A.isRawShaderMaterial===!0,glslVersion:A.glslVersion,precision:G,batching:Tt,batchingColor:Tt&&R._colorsTexture!==null,instancing:At,instancingColor:At&&R.instanceColor!==null,instancingMorph:At&&R.morphTexture!==null,outputColorSpace:ht===null?i.outputColorSpace:ht.isXRRenderTarget===!0?ht.texture.colorSpace:fe.workingColorSpace,alphaToCoverage:!!A.alphaToCoverage,map:xt,matcap:bt,envMap:kt,envMapMode:kt&&U.mapping,envMapPMREM:Z,envMapMaxLod:Z?ae.length-1:null,envMapSize:Z?ae[0].width:null,aoMap:nt,lightMap:lt,bumpMap:Mt,normalMap:pt,displacementMap:Wt,emissiveMap:It,normalMapObjectSpace:pt&&A.normalMapType===Ud,normalMapTangentSpace:pt&&A.normalMapType===Gl,packedNormalMap:pt&&A.normalMapType===Gl&&Hv(A.normalMap.format),metalnessMap:Zt,roughnessMap:Nt,anisotropy:Ut,anisotropyMap:ne,clearcoat:k,clearcoatMap:P,clearcoatNormalMap:S,clearcoatRoughnessMap:W,diffuseRoughness:me,diffuseRoughnessMap:ut,dispersion:te,retroreflection:pe,iridescence:gt,iridescenceMap:st,iridescenceThicknessMap:wt,sheen:Te,sheenColorMap:_t,sheenRoughnessMap:tt,specularMap:et,specularColorMap:yt,specularIntensityMap:Gt,transmission:jt,transmissionMap:F,thicknessMap:$,gradientMap:dt,opaque:A.transparent===!1&&A.blending===hr&&A.alphaToCoverage===!1,alphaMap:vt,alphaTest:St,alphaHash:Ct,combine:A.combine,mapUv:xt&&p(A.map.channel),aoMapUv:nt&&p(A.aoMap.channel),lightMapUv:lt&&p(A.lightMap.channel),bumpMapUv:Mt&&p(A.bumpMap.channel),normalMapUv:pt&&p(A.normalMap.channel),displacementMapUv:Wt&&p(A.displacementMap.channel),emissiveMapUv:It&&p(A.emissiveMap.channel),metalnessMapUv:Zt&&p(A.metalnessMap.channel),roughnessMapUv:Nt&&p(A.roughnessMap.channel),anisotropyMapUv:ne&&p(A.anisotropyMap.channel),clearcoatMapUv:P&&p(A.clearcoatMap.channel),clearcoatNormalMapUv:S&&p(A.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:W&&p(A.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ut&&p(A.diffuseRoughnessMap.channel),iridescenceMapUv:st&&p(A.iridescenceMap.channel),iridescenceThicknessMapUv:wt&&p(A.iridescenceThicknessMap.channel),sheenColorMapUv:_t&&p(A.sheenColorMap.channel),sheenRoughnessMapUv:tt&&p(A.sheenRoughnessMap.channel),specularMapUv:et&&p(A.specularMap.channel),specularColorMapUv:yt&&p(A.specularColorMap.channel),specularIntensityMapUv:Gt&&p(A.specularIntensityMap.channel),transmissionMapUv:F&&p(A.transmissionMap.channel),thicknessMapUv:$&&p(A.thicknessMap.channel),alphaMapUv:vt&&p(A.alphaMap.channel),vertexTangents:!!D.attributes.tangent&&(pt||Ut),vertexNormals:!!D.attributes.normal,vertexColors:A.vertexColors,vertexAlphas:A.vertexColors===!0&&!!D.attributes.color&&D.attributes.color.itemSize===4,pointsUvs:R.isPoints===!0&&!!D.attributes.uv&&(xt||vt),fog:!!C,useFog:A.fog===!0,fogExp2:!!C&&C.isFogExp2,flatShading:A.wireframe===!1&&(A.flatShading===!0||D.attributes.normal===void 0&&pt===!1&&(A.isMeshLambertMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isMeshPhysicalMaterial)),sizeAttenuation:A.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:ot,skinning:R.isSkinnedMesh===!0,hasPositionAttribute:D.attributes.position!==void 0,morphTargets:D.morphAttributes.position!==void 0,morphNormals:D.morphAttributes.normal!==void 0,morphColors:D.morphAttributes.color!==void 0,morphTargetsCount:j,morphTextureStride:H,numSunLights:y.sun.length,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numSunLightShadows:y.sunShadowMap.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbeGrids:I.filter(Pt=>Pt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:A.dithering,shadowMapEnabled:i.shadowMap.enabled&&b.length>0,shadowMapType:i.shadowMap.type,toneMapping:ft,decodeVideoTexture:xt&&A.map.isVideoTexture===!0&&fe.getTransfer(A.map.colorSpace)===we,decodeVideoTextureEmissive:It&&A.emissiveMap.isVideoTexture===!0&&fe.getTransfer(A.emissiveMap.colorSpace)===we,premultipliedAlpha:A.premultipliedAlpha,doubleSided:A.side===De,flipSided:A.side===$e,useDepthPacking:A.depthPacking>=0,depthPacking:A.depthPacking||0,index0AttributeName:A.index0AttributeName,extensionClipCullDistance:$t&&A.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:($t&&A.extensions.multiDraw===!0||Tt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:A.customProgramCacheKey()};return Ht.vertexUv1s=c.has(1),Ht.vertexUv2s=c.has(2),Ht.vertexUv3s=c.has(3),c.clear(),Ht}function x(A){let y=[];if(A.shaderID?y.push(A.shaderID):(y.push(A.customVertexShaderID),y.push(A.customFragmentShaderID)),A.defines!==void 0)for(let b in A.defines)y.push(b),y.push(A.defines[b]);return A.isRawShaderMaterial===!1&&(m(y,A),f(y,A)),y.push(A.customProgramCacheKey),y.join()}function m(A,y){A.push(y.precision),A.push(y.outputColorSpace),A.push(y.envMapMode),A.push(y.envMapPMREM),A.push(y.envMapMaxLod),A.push(y.envMapSize),A.push(y.mapUv),A.push(y.alphaMapUv),A.push(y.lightMapUv),A.push(y.aoMapUv),A.push(y.bumpMapUv),A.push(y.normalMapUv),A.push(y.displacementMapUv),A.push(y.emissiveMapUv),A.push(y.metalnessMapUv),A.push(y.roughnessMapUv),A.push(y.anisotropyMapUv),A.push(y.clearcoatMapUv),A.push(y.clearcoatNormalMapUv),A.push(y.clearcoatRoughnessMapUv),A.push(y.diffuseRoughnessMapUv),A.push(y.iridescenceMapUv),A.push(y.iridescenceThicknessMapUv),A.push(y.sheenColorMapUv),A.push(y.sheenRoughnessMapUv),A.push(y.specularMapUv),A.push(y.specularColorMapUv),A.push(y.specularIntensityMapUv),A.push(y.transmissionMapUv),A.push(y.thicknessMapUv),A.push(y.combine),A.push(y.fogExp2),A.push(y.sizeAttenuation),A.push(y.morphTargetsCount),A.push(y.numSunLights),A.push(y.numDirLights),A.push(y.numPointLights),A.push(y.numSpotLights),A.push(y.numSpotLightMaps),A.push(y.numHemiLights),A.push(y.numRectAreaLights),A.push(y.numSunLightShadows),A.push(y.numDirLightShadows),A.push(y.numPointLightShadows),A.push(y.numSpotLightShadows),A.push(y.numSpotLightShadowsWithMaps),A.push(y.numLightProbeGrids),A.push(y.shadowMapType),A.push(y.toneMapping),A.push(y.numClippingPlanes),A.push(y.numClipIntersection),A.push(y.depthPacking)}function f(A,y){o.disableAll(),y.instancing&&o.enable(0),y.instancingColor&&o.enable(1),y.instancingMorph&&o.enable(2),y.matcap&&o.enable(3),y.envMap&&o.enable(4),y.normalMapObjectSpace&&o.enable(5),y.normalMapTangentSpace&&o.enable(6),y.clearcoat&&o.enable(7),y.iridescence&&o.enable(8),y.alphaTest&&o.enable(9),y.vertexColors&&o.enable(10),y.vertexAlphas&&o.enable(11),y.vertexUv1s&&o.enable(12),y.vertexUv2s&&o.enable(13),y.vertexUv3s&&o.enable(14),y.vertexTangents&&o.enable(15),y.anisotropy&&o.enable(16),y.alphaHash&&o.enable(17),y.batching&&o.enable(18),y.dispersion&&o.enable(19),y.retroreflection&&o.enable(24),y.diffuseRoughness&&o.enable(25),y.batchingColor&&o.enable(20),y.gradientMap&&o.enable(21),y.packedNormalMap&&o.enable(22),y.vertexNormals&&o.enable(23),A.push(o.mask),o.disableAll(),y.fog&&o.enable(0),y.useFog&&o.enable(1),y.flatShading&&o.enable(2),y.logarithmicDepthBuffer&&o.enable(3),y.reversedDepthBuffer&&o.enable(4),y.skinning&&o.enable(5),y.morphTargets&&o.enable(6),y.morphNormals&&o.enable(7),y.morphColors&&o.enable(8),y.premultipliedAlpha&&o.enable(9),y.shadowMapEnabled&&o.enable(10),y.doubleSided&&o.enable(11),y.flipSided&&o.enable(12),y.useDepthPacking&&o.enable(13),y.dithering&&o.enable(14),y.transmission&&o.enable(15),y.sheen&&o.enable(16),y.opaque&&o.enable(17),y.pointsUvs&&o.enable(18),y.decodeVideoTexture&&o.enable(19),y.decodeVideoTextureEmissive&&o.enable(20),y.alphaToCoverage&&o.enable(21),y.numLightProbeGrids>0&&o.enable(22),y.hasPositionAttribute&&o.enable(23),A.push(o.mask)}function v(A){let y=u[A.type],b;if(y){let E=gi[y];b=tf.clone(E.uniforms)}else b=A.uniforms;return b}function M(A,y){let b=h.get(y);return b!==void 0?++b.usedTimes:(b=new zv(i,y,A,s),l.push(b),h.set(y,b)),b}function w(A){if(--A.usedTimes===0){let y=l.indexOf(A);l[y]=l[l.length-1],l.pop(),h.delete(A.cacheKey),A.destroy()}}function B(A){a.remove(A)}function _(){a.dispose()}return{getParameters:g,getProgramCacheKey:x,getUniforms:v,acquireProgram:M,releaseProgram:w,releaseShaderCache:B,programs:l,dispose:_}}function Wv(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Yv(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Mf(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function yf(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(u){let p=0;return u.isInstancedMesh&&(p+=2),u.isSkinnedMesh&&(p+=1),p}function a(u,p,g,x,m,f){let v=i[t];return v===void 0?(v={id:u.id,object:u,geometry:p,material:g,materialVariant:o(u),groupOrder:x,renderOrder:u.renderOrder,z:m,group:f},i[t]=v):(v.id=u.id,v.object=u,v.geometry=p,v.material=g,v.materialVariant=o(u),v.groupOrder=x,v.renderOrder=u.renderOrder,v.z=m,v.group=f),t++,v}function c(u,p,g,x,m,f,v){v.reversedDepth===!0&&(m=-m);let M=a(u,p,g,x,m,f);g.transmission>0?n.push(M):g.transparent===!0?s.push(M):e.push(M)}function l(u,p,g,x,m,f){let v=a(u,p,g,x,m,f);g.transmission>0?n.unshift(v):g.transparent===!0?s.unshift(v):e.unshift(v)}function h(u,p){e.length>1&&e.sort(u||Yv),n.length>1&&n.sort(p||Mf),s.length>1&&s.sort(p||Mf)}function d(){for(let u=t,p=i.length;u<p;u++){let g=i[u];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:c,unshift:l,finish:d,sort:h}}function Xv(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new yf,i.set(n,[o])):s>=r.length?(o=new yf,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function qv(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new N,color:new Lt};break;case"SpotLight":e={position:new N,direction:new N,color:new Lt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new N,color:new Lt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new N,skyColor:new Lt,groundColor:new Lt};break;case"RectAreaLight":e={color:new Lt,position:new N,halfWidth:new N,halfHeight:new N};break}return i[t.id]=e,e}}}function Jv(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new at};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new at};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new at,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var Zv=0;function jv(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Kv(i){let t=new qv,e=Jv(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new N,r=new ie,o=new ie;function a(l){let h=0,d=0,u=0,p=0,g=0,x=0,m=0,f=0,v=0,M=0,w=0,B=0,_=0,A=0,y=0,b=0;l.sort(jv);for(let R=0,I=l.length;R<I;R++){let C=l[R],D=C.color,L=C.intensity,V=C.distance,U=null;if(C.shadow&&C.shadow.map&&(C.shadow.map.texture.format===Ki?U=C.shadow.map.texture:U=C.shadow.map.depthTexture||C.shadow.map.texture),C.isAmbientLight)h+=D.r*L,d+=D.g*L,u+=D.b*L;else if(C.isSunLight){let q=t.get(C);if(q.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let G=C.shadow,Q=e.get(C);Q.shadowIntensity=G.intensity,Q.shadowBias=G.bias,Q.shadowNormalBias=G.normalBias,Q.shadowRadius=G.radius,Q.shadowMapSize.copy(G.mapSize).multiply(G.getFrameExtents()),n.sunShadow[g]=Q,n.sunShadowMap[g]=U;let j=G.getViewportCount();for(let H=0;H<j;H++)n.sunShadowMatrix[x+H]=G.getMatrix(H),n.sunShadowCascade[x+H]=G._cascadeData[H];x+=j,g++}n.sun[p]=q,p++}else if(C.isDirectionalLight){let q=t.get(C);if(q.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let G=C.shadow,Q=e.get(C);Q.shadowIntensity=G.intensity,Q.shadowBias=G.bias,Q.shadowNormalBias=G.normalBias,Q.shadowRadius=G.radius,Q.shadowMapSize=G.mapSize,n.directionalShadow[m]=Q,n.directionalShadowMap[m]=U,n.directionalShadowMatrix[m]=C.shadow.matrix,B++}n.directional[m]=q,m++}else if(C.isSpotLight){let q=t.get(C);q.position.setFromMatrixPosition(C.matrixWorld),q.color.copy(D).multiplyScalar(L),q.distance=V,q.coneCos=Math.cos(C.angle),q.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),q.decay=C.decay,n.spot[v]=q;let G=C.shadow;if(C.map&&(n.spotLightMap[y]=C.map,y++,G.updateMatrices(C),C.castShadow&&b++),n.spotLightMatrix[v]=G.matrix,C.castShadow){let Q=e.get(C);Q.shadowIntensity=G.intensity,Q.shadowBias=G.bias,Q.shadowNormalBias=G.normalBias,Q.shadowRadius=G.radius,Q.shadowMapSize=G.mapSize,n.spotShadow[v]=Q,n.spotShadowMap[v]=U,A++}v++}else if(C.isRectAreaLight){let q=t.get(C);q.color.copy(D).multiplyScalar(L),q.halfWidth.set(C.width*.5,0,0),q.halfHeight.set(0,C.height*.5,0),n.rectArea[M]=q,M++}else if(C.isPointLight){let q=t.get(C);if(q.color.copy(C.color).multiplyScalar(C.intensity),q.distance=C.distance,q.decay=C.decay,C.castShadow){let G=C.shadow,Q=e.get(C);Q.shadowIntensity=G.intensity,Q.shadowBias=G.bias,Q.shadowNormalBias=G.normalBias,Q.shadowRadius=G.radius,Q.shadowMapSize=G.mapSize,Q.shadowCameraNear=G.camera.near,Q.shadowCameraFar=G.camera.far,n.pointShadow[f]=Q,n.pointShadowMap[f]=U,n.pointShadowMatrix[f]=C.shadow.matrix,_++}n.point[f]=q,f++}else if(C.isHemisphereLight){let q=t.get(C);q.skyColor.copy(C.color).multiplyScalar(L),q.groundColor.copy(C.groundColor).multiplyScalar(L),n.hemi[w]=q,w++}}M>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Rt.LTC_FLOAT_1,n.rectAreaLTC2=Rt.LTC_FLOAT_2):(n.rectAreaLTC1=Rt.LTC_HALF_1,n.rectAreaLTC2=Rt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=u;let E=n.hash;(E.sunLength!==p||E.directionalLength!==m||E.pointLength!==f||E.spotLength!==v||E.rectAreaLength!==M||E.hemiLength!==w||E.numSunShadows!==g||E.numDirectionalShadows!==B||E.numPointShadows!==_||E.numSpotShadows!==A||E.numSpotMaps!==y)&&(n.sun.length=p,n.directional.length=m,n.spot.length=v,n.rectArea.length=M,n.point.length=f,n.hemi.length=w,n.sunShadow.length=g,n.sunShadowMap.length=g,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=B,n.directionalShadowMap.length=B,n.directionalShadowMatrix.length=B,n.pointShadow.length=_,n.pointShadowMap.length=_,n.pointShadowMatrix.length=_,n.spotShadow.length=A,n.spotShadowMap.length=A,n.spotLightMatrix.length=A+y-b,n.spotLightMap.length=y,n.numSpotLightShadowsWithMaps=b,E.sunLength=p,E.directionalLength=m,E.pointLength=f,E.spotLength=v,E.rectAreaLength=M,E.hemiLength=w,E.numSunShadows=g,E.numDirectionalShadows=B,E.numPointShadows=_,E.numSpotShadows=A,E.numSpotMaps=y,n.version=Zv++)}function c(l,h){let d=0,u=0,p=0,g=0,x=0,m=0,f=h.matrixWorldInverse;for(let v=0,M=l.length;v<M;v++){let w=l[v];if(w.isSunLight){let B=n.sun[d];B.direction.setFromMatrixPosition(w.matrixWorld),B.direction.transformDirection(f),d++}else if(w.isDirectionalLight){let B=n.directional[u];B.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),B.direction.sub(s),B.direction.transformDirection(f),u++}else if(w.isSpotLight){let B=n.spot[g];B.position.setFromMatrixPosition(w.matrixWorld),B.position.applyMatrix4(f),B.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),B.direction.sub(s),B.direction.transformDirection(f),g++}else if(w.isRectAreaLight){let B=n.rectArea[x];B.position.setFromMatrixPosition(w.matrixWorld),B.position.applyMatrix4(f),o.identity(),r.copy(w.matrixWorld),r.premultiply(f),o.extractRotation(r),B.halfWidth.set(w.width*.5,0,0),B.halfHeight.set(0,w.height*.5,0),B.halfWidth.applyMatrix4(o),B.halfHeight.applyMatrix4(o),x++}else if(w.isPointLight){let B=n.point[p];B.position.setFromMatrixPosition(w.matrixWorld),B.position.applyMatrix4(f),p++}else if(w.isHemisphereLight){let B=n.hemi[m];B.direction.setFromMatrixPosition(w.matrixWorld),B.direction.transformDirection(f),m++}}}return{setup:a,setupView:c,state:n}}function _f(i){let t=new Kv(i),e=[],n=[],s=[];function r(d){h.camera=d,e.length=0,n.length=0,s.length=0}function o(d){d.isLightProbeGrid?s.push(d):e.push(d)}function a(d){n.push(d)}function c(){t.setup(e),s.sort((d,u)=>d.priority-u.priority||d.id-u.id)}function l(d){t.setupView(e,d)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:c,setupLightsView:l,pushLight:o,pushShadow:a}}function $v(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new _f(i),t.set(s,[a])):r>=o.length?(a=new _f(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var tx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,ex=`uniform sampler2D shadow_pass;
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
}`,nx=[new N(1,0,0),new N(-1,0,0),new N(0,1,0),new N(0,-1,0),new N(0,0,1),new N(0,0,-1)],ix=[new N(0,-1,0),new N(0,-1,0),new N(0,0,1),new N(0,0,-1),new N(0,-1,0),new N(0,-1,0)],Bf=new ie,So=new N,Uh=new N;function sx(i,t,e){let n=new Qi,s=new at,r=new at,o=new ve,a=new sr,c=new Ha,l={},h=e.maxTextureSize,d={[Zi]:$e,[$e]:Zi,[De]:De},u=new An({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new at},radius:{value:4}},vertexShader:tx,fragmentShader:ex}),p=u.clone();p.defines.HORIZONTAL_PASS=1;let g=new ye;g.setAttribute("position",new Ae(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Vt(g,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ms;let f=this.type;this.render=function(_,A,y){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||_.length===0)return;this.type===ud&&(Jt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ms);let b=i.getRenderTarget(),E=i.getActiveCubeFace(),R=i.getActiveMipmapLevel(),I=i.state;I.setBlending(gs),I.buffers.depth.getReversed()===!0?I.buffers.color.setClear(0,0,0,0):I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);let C=f!==this.type;C&&A.traverse(function(D){D.material&&(Array.isArray(D.material)?D.material.forEach(L=>L.needsUpdate=!0):D.material.needsUpdate=!0)});for(let D=0,L=_.length;D<L;D++){let V=_[D],U=V.shadow;if(U===void 0){Jt("WebGLShadowMap:",V,"has no shadow.");continue}if(U.autoUpdate===!1&&U.needsUpdate===!1)continue;s.copy(U.mapSize);let q=U.getFrameExtents();s.multiply(q),r.copy(U.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/q.x),s.x=r.x*q.x,U.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/q.y),s.y=r.y*q.y,U.mapSize.y=r.y));let G=i.state.buffers.depth.getReversed();if(U.camera._reversedDepth=G,U.map===null||C===!0){if(U.map!==null&&(U.map.depthTexture!==null&&(U.map.depthTexture.dispose(),U.map.depthTexture=null),U.map.dispose()),this.type===cr){if(V.isPointLight){Jt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}U.map=new pn(s.x,s.y,{format:Ki,type:In,minFilter:fn,magFilter:fn,generateMipmaps:!1}),U.map.texture.name=V.name+".shadowMap",U.map.depthTexture=new $n(s.x,s.y,_n),U.map.depthTexture.name=V.name+".shadowMapDepth",U.map.depthTexture.format=ci,U.map.depthTexture.compareFunction=null,U.map.depthTexture.minFilter=Le,U.map.depthTexture.magFilter=Le}else V.isPointLight?(U.map=new Co(s.x),U.map.depthTexture=new Kr(s.x,Dn)):(U.map=new pn(s.x,s.y),U.map.depthTexture=new $n(s.x,s.y,Dn)),U.map.depthTexture.name=V.name+".shadowMap",U.map.depthTexture.format=ci,this.type===ms?(U.map.depthTexture.compareFunction=G?Eh:Bh,U.map.depthTexture.minFilter=fn,U.map.depthTexture.magFilter=fn):(U.map.depthTexture.compareFunction=null,U.map.depthTexture.minFilter=Le,U.map.depthTexture.magFilter=Le);U.camera.updateProjectionMatrix()}U.map.isWebGLCubeRenderTarget!==!0&&(U.map.width!==s.x||U.map.height!==s.y)&&U.map.setSize(s.x,s.y);let Q=U.map.isWebGLCubeRenderTarget?6:U.getViewportCount();V.isPointLight!==!0&&U.updateMatrices(V,y);let j=(U.camera.layers.mask&4294967294)!==0?U.camera.layers:y.layers;for(let H=0;H<Q;H++){let K=U.getCamera(H);if(V.isPointLight){let O=U.camera,rt=U.matrix,ct=V.distance||O.far;ct!==O.far&&(O.far=ct,O.updateProjectionMatrix()),So.setFromMatrixPosition(V.matrixWorld),O.position.copy(So),Uh.copy(O.position),Uh.add(nx[H]),O.up.copy(ix[H]),O.lookAt(Uh),O.updateMatrixWorld(),rt.makeTranslation(-So.x,-So.y,-So.z),Bf.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),U._frustum.setFromProjectionMatrix(Bf,O.coordinateSystem,O.reversedDepth)}if(U.map.isWebGLCubeRenderTarget)i.setRenderTarget(U.map,H),i.clear();else{H===0&&(i.setRenderTarget(U.map),i.clear());let O=U.getViewport(H);o.set(r.x*O.x,r.y*O.y,r.x*O.z,r.y*O.w),I.viewport(o)}n=U.getFrustum(H),w(A,y,K,V,j,this.type)}U.isPointLightShadow!==!0&&this.type===cr&&v(U,y),U.needsUpdate=!1}f=this.type,m.needsUpdate=!1,i.setRenderTarget(b,E,R)};function v(_,A){let y=t.update(x);u.defines.VSM_SAMPLES!==_.blurSamples&&(u.defines.VSM_SAMPLES=_.blurSamples,p.defines.VSM_SAMPLES=_.blurSamples,u.needsUpdate=!0,p.needsUpdate=!0),_.mapPass===null?_.mapPass=new pn(s.x,s.y,{format:Ki,type:In}):(_.mapPass.width!==_.map.width||_.mapPass.height!==_.map.height)&&_.mapPass.setSize(_.map.width,_.map.height),u.uniforms.shadow_pass.value=_.map.depthTexture,u.uniforms.resolution.value.set(_.map.width,_.map.height),u.uniforms.radius.value=_.radius,i.setRenderTarget(_.mapPass),i.clear(),i.renderBufferDirect(A,null,y,u,x,null),p.uniforms.shadow_pass.value=_.mapPass.texture,p.uniforms.resolution.value.set(_.map.width,_.map.height),p.uniforms.radius.value=_.radius,i.setRenderTarget(_.map),i.clear(),i.renderBufferDirect(A,null,y,p,x,null)}function M(_,A,y,b){let E=null,R=y.isPointLight===!0?_.customDistanceMaterial:_.customDepthMaterial;if(R!==void 0)E=R;else if(E=y.isPointLight===!0?c:a,i.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0||A.alphaToCoverage===!0){let I=E.uuid,C=A.uuid,D=l[I];D===void 0&&(D={},l[I]=D);let L=D[C];L===void 0&&(L=E.clone(),D[C]=L,A.addEventListener("dispose",B)),E=L}if(E.visible=A.visible,E.wireframe=A.wireframe,b===cr?E.side=A.shadowSide!==null?A.shadowSide:A.side:E.side=A.shadowSide!==null?A.shadowSide:d[A.side],E.alphaMap=A.alphaMap,E.alphaTest=A.alphaToCoverage===!0?.5:A.alphaTest,E.map=A.map,E.clipShadows=A.clipShadows,E.clippingPlanes=A.clippingPlanes,E.clipIntersection=A.clipIntersection,E.displacementMap=A.displacementMap,E.displacementScale=A.displacementScale,E.displacementBias=A.displacementBias,E.wireframeLinewidth=A.wireframeLinewidth,E.linewidth=A.linewidth,y.isPointLight===!0&&E.isMeshDistanceMaterial===!0){let I=i.properties.get(E);I.light=y}return E}function w(_,A,y,b,E,R){if(_.visible===!1)return;if(_.layers.test(E)&&(_.isMesh||_.isLine||_.isPoints)&&(_.castShadow||_.receiveShadow&&R===cr)&&(!_.frustumCulled||_.intersectsFrustum(n))){_.modelViewMatrix.multiplyMatrices(y.matrixWorldInverse,_.matrixWorld);let D=t.update(_),L=_.material;if(Array.isArray(L)){let V=D.groups;for(let U=0,q=V.length;U<q;U++){let G=V[U],Q=L[G.materialIndex];if(Q&&Q.visible){let j=M(_,Q,b,R);_.onBeforeShadow(i,_,A,y,D,j,G),i.renderBufferDirect(y,null,D,j,_,G),_.onAfterShadow(i,_,A,y,D,j,G)}}}else if(L.visible){let V=M(_,L,b,R);_.onBeforeShadow(i,_,A,y,D,V,null),i.renderBufferDirect(y,null,D,V,_,null),_.onAfterShadow(i,_,A,y,D,V,null)}}let C=_.children;for(let D=0,L=C.length;D<L;D++)w(C[D],A,y,b,E,R)}function B(_){_.target.removeEventListener("dispose",B);for(let y in l){let b=l[y],E=_.target.uuid;E in b&&(b[E].dispose(),delete b[E])}}}function rx(i,t){function e(){let F=!1,$=new ve,dt=null,vt=new ve(0,0,0,0);return{setMask:function(St){dt!==St&&!F&&(i.colorMask(St,St,St,St),dt=St)},setLocked:function(St){F=St},setClear:function(St,Ct,$t,ft,ae){ae===!0&&(St*=ft,Ct*=ft,$t*=ft),$.set(St,Ct,$t,ft),vt.equals($)===!1&&(i.clearColor(St,Ct,$t,ft),vt.copy($))},reset:function(){F=!1,dt=null,vt.set(-1,0,0,0)}}}function n(){let F=!1,$=!1,dt=null,vt=null,St=null;return{setReversed:function(Ct){if($!==Ct){let $t=t.get("EXT_clip_control");Ct?$t.clipControlEXT($t.LOWER_LEFT_EXT,$t.ZERO_TO_ONE_EXT):$t.clipControlEXT($t.LOWER_LEFT_EXT,$t.NEGATIVE_ONE_TO_ONE_EXT),$=Ct;let ft=St;St=null,this.setClear(ft)}},getReversed:function(){return $},setTest:function(Ct){Ct?ot(i.DEPTH_TEST):At(i.DEPTH_TEST)},setMask:function(Ct){dt!==Ct&&!F&&(i.depthMask(Ct),dt=Ct)},setFunc:function(Ct){if($&&(Ct=Wd[Ct]),vt!==Ct){switch(Ct){case Ma:i.depthFunc(i.NEVER);break;case ya:i.depthFunc(i.ALWAYS);break;case _a:i.depthFunc(i.LESS);break;case Vs:i.depthFunc(i.LEQUAL);break;case Ba:i.depthFunc(i.EQUAL);break;case Ea:i.depthFunc(i.GEQUAL);break;case ba:i.depthFunc(i.GREATER);break;case Sa:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}vt=Ct}},setLocked:function(Ct){F=Ct},setClear:function(Ct){St!==Ct&&(St=Ct,$&&(Ct=1-Ct),i.clearDepth(Ct))},reset:function(){F=!1,dt=null,vt=null,St=null,$=!1}}}function s(){let F=!1,$=null,dt=null,vt=null,St=null,Ct=null,$t=null,ft=null,ae=null;return{setTest:function(Ht){F||(Ht?ot(i.STENCIL_TEST):At(i.STENCIL_TEST))},setMask:function(Ht){$!==Ht&&!F&&(i.stencilMask(Ht),$=Ht)},setFunc:function(Ht,Pt,le){(dt!==Ht||vt!==Pt||St!==le)&&(i.stencilFunc(Ht,Pt,le),dt=Ht,vt=Pt,St=le)},setOp:function(Ht,Pt,le){(Ct!==Ht||$t!==Pt||ft!==le)&&(i.stencilOp(Ht,Pt,le),Ct=Ht,$t=Pt,ft=le)},setLocked:function(Ht){F=Ht},setClear:function(Ht){ae!==Ht&&(i.clearStencil(Ht),ae=Ht)},reset:function(){F=!1,$=null,dt=null,vt=null,St=null,Ct=null,$t=null,ft=null,ae=null}}}let r=new e,o=new n,a=new s,c={},l=new WeakMap,h={},d={},u={},p=new WeakMap,g=[],x=null,m=!1,f=null,v=null,M=null,w=null,B=null,_=null,A=null,y=new Lt(0,0,0),b=0,E=!1,R=null,I=null,C=null,D=null,L=null,V=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),U=!1,q=0,G=i.getParameter(i.VERSION);G.indexOf("WebGL")!==-1?(q=parseFloat(/^WebGL (\d)/.exec(G)[1]),U=q>=1):G.indexOf("OpenGL ES")!==-1&&(q=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),U=q>=2);let Q=null,j={},H=i.getParameter(i.SCISSOR_BOX),K=i.getParameter(i.VIEWPORT),O=new ve().fromArray(H),rt=new ve().fromArray(K);function ct(F,$,dt,vt){let St=new Uint8Array(4),Ct=i.createTexture();i.bindTexture(F,Ct),i.texParameteri(F,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(F,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let $t=0;$t<dt;$t++)F===i.TEXTURE_3D||F===i.TEXTURE_2D_ARRAY?i.texImage3D($,0,i.RGBA,1,1,vt,0,i.RGBA,i.UNSIGNED_BYTE,St):i.texImage2D($+$t,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,St);return Ct}let ht={};ht[i.TEXTURE_2D]=ct(i.TEXTURE_2D,i.TEXTURE_2D,1),ht[i.TEXTURE_CUBE_MAP]=ct(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ht[i.TEXTURE_2D_ARRAY]=ct(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ht[i.TEXTURE_3D]=ct(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ot(i.DEPTH_TEST),o.setFunc(Vs),pt(!1),Wt(ih),ot(i.CULL_FACE),lt(gs);function ot(F){h[F]!==!0&&(i.enable(F),h[F]=!0)}function At(F){h[F]!==!1&&(i.disable(F),h[F]=!1)}function Tt(F,$){return F===i.FRAMEBUFFER?u[i.DRAW_FRAMEBUFFER]===$&&u[i.READ_FRAMEBUFFER]===$?!1:(i.bindFramebuffer(i.FRAMEBUFFER,$),u[i.DRAW_FRAMEBUFFER]=$,u[i.READ_FRAMEBUFFER]=$,!0):u[F]===$?!1:(i.bindFramebuffer(F,$),u[F]=$,!0)}function xt(F){return F===i.FRAMEBUFFER&&(F=i.DRAW_FRAMEBUFFER),u[F]||null}function bt(F,$){let dt=g,vt=!1;if(F){dt=p.get($),dt===void 0&&(dt=[],p.set($,dt));let St=F.textures;if(dt.length!==St.length||dt[0]!==i.COLOR_ATTACHMENT0){for(let Ct=0,$t=St.length;Ct<$t;Ct++)dt[Ct]=i.COLOR_ATTACHMENT0+Ct;dt.length=St.length,vt=!0}}else dt[0]!==i.BACK&&(dt[0]=i.BACK,vt=!0);vt&&i.drawBuffers(dt)}function kt(F){return x!==F?(i.useProgram(F),x=F,!0):!1}let Z={[As]:i.FUNC_ADD,[fd]:i.FUNC_SUBTRACT,[pd]:i.FUNC_REVERSE_SUBTRACT};Z[md]=i.MIN,Z[gd]=i.MAX;let nt={[Ad]:i.ZERO,[vd]:i.ONE,[xd]:i.SRC_COLOR,[oh]:i.SRC_ALPHA,[Ed]:i.SRC_ALPHA_SATURATE,[_d]:i.DST_COLOR,[Md]:i.DST_ALPHA,[wd]:i.ONE_MINUS_SRC_COLOR,[ah]:i.ONE_MINUS_SRC_ALPHA,[Bd]:i.ONE_MINUS_DST_COLOR,[yd]:i.ONE_MINUS_DST_ALPHA,[bd]:i.CONSTANT_COLOR,[Sd]:i.ONE_MINUS_CONSTANT_COLOR,[Td]:i.CONSTANT_ALPHA,[Cd]:i.ONE_MINUS_CONSTANT_ALPHA};function lt(F,$,dt,vt,St,Ct,$t,ft,ae,Ht){if(F===gs){m===!0&&(At(i.BLEND),m=!1);return}if(m===!1&&(ot(i.BLEND),m=!0),F!==dd){if(F!==f||Ht!==E){if((v!==As||B!==As)&&(i.blendEquation(i.FUNC_ADD),v=As,B=As),Ht)switch(F){case hr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ao:i.blendFunc(i.ONE,i.ONE);break;case sh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case rh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Kt("WebGLState: Invalid blending: ",F);break}else switch(F){case hr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ao:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case sh:Kt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case rh:Kt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Kt("WebGLState: Invalid blending: ",F);break}M=null,w=null,_=null,A=null,y.set(0,0,0),b=0,f=F,E=Ht}return}St=St||$,Ct=Ct||dt,$t=$t||vt,($!==v||St!==B)&&(i.blendEquationSeparate(Z[$],Z[St]),v=$,B=St),(dt!==M||vt!==w||Ct!==_||$t!==A)&&(i.blendFuncSeparate(nt[dt],nt[vt],nt[Ct],nt[$t]),M=dt,w=vt,_=Ct,A=$t),(ft.equals(y)===!1||ae!==b)&&(i.blendColor(ft.r,ft.g,ft.b,ae),y.copy(ft),b=ae),f=F,E=!1}function Mt(F,$){F.side===De?At(i.CULL_FACE):ot(i.CULL_FACE);let dt=F.side===$e;$&&(dt=!dt),pt(dt),F.blending===hr&&F.transparent===!1?lt(gs):lt(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),o.setFunc(F.depthFunc),o.setTest(F.depthTest),o.setMask(F.depthWrite),r.setMask(F.colorWrite);let vt=F.stencilWrite;a.setTest(vt),vt&&(a.setMask(F.stencilWriteMask),a.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),a.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),Zt(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?ot(i.SAMPLE_ALPHA_TO_COVERAGE):At(i.SAMPLE_ALPHA_TO_COVERAGE)}function pt(F){R!==F&&(F?i.frontFace(i.CW):i.frontFace(i.CCW),R=F)}function Wt(F){F!==cd?(ot(i.CULL_FACE),F!==I&&(F===ih?i.cullFace(i.BACK):F===hd?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):At(i.CULL_FACE),I=F}function It(F){F!==C&&(U&&i.lineWidth(F),C=F)}function Zt(F,$,dt){F?(ot(i.POLYGON_OFFSET_FILL),(D!==$||L!==dt)&&(D=$,L=dt,o.getReversed()&&($=-$,dt=-dt),i.polygonOffset($,dt))):At(i.POLYGON_OFFSET_FILL)}function Nt(F){F?ot(i.SCISSOR_TEST):At(i.SCISSOR_TEST)}function Ut(F){F===void 0&&(F=i.TEXTURE0+V-1),Q!==F&&(i.activeTexture(F),Q=F)}function k(F,$,dt){dt===void 0&&(Q===null?dt=i.TEXTURE0+V-1:dt=Q);let vt=j[dt];vt===void 0&&(vt={type:void 0,texture:void 0},j[dt]=vt),(vt.type!==F||vt.texture!==$)&&(Q!==dt&&(i.activeTexture(dt),Q=dt),i.bindTexture(F,$||ht[F]),vt.type=F,vt.texture=$)}function me(){let F=j[Q];F!==void 0&&F.type!==void 0&&(i.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function te(){try{i.compressedTexImage2D(...arguments)}catch(F){Kt("WebGLState:",F)}}function pe(){try{i.compressedTexImage3D(...arguments)}catch(F){Kt("WebGLState:",F)}}function gt(){try{i.texSubImage2D(...arguments)}catch(F){Kt("WebGLState:",F)}}function Te(){try{i.texSubImage3D(...arguments)}catch(F){Kt("WebGLState:",F)}}function jt(){try{i.compressedTexSubImage2D(...arguments)}catch(F){Kt("WebGLState:",F)}}function ne(){try{i.compressedTexSubImage3D(...arguments)}catch(F){Kt("WebGLState:",F)}}function P(){try{i.texStorage2D(...arguments)}catch(F){Kt("WebGLState:",F)}}function S(){try{i.texStorage3D(...arguments)}catch(F){Kt("WebGLState:",F)}}function W(){try{i.texImage2D(...arguments)}catch(F){Kt("WebGLState:",F)}}function ut(){try{i.texImage3D(...arguments)}catch(F){Kt("WebGLState:",F)}}function st(F){return d[F]!==void 0?d[F]:i.getParameter(F)}function wt(F,$){d[F]!==$&&(i.pixelStorei(F,$),d[F]=$)}function _t(F){O.equals(F)===!1&&(i.scissor(F.x,F.y,F.z,F.w),O.copy(F))}function tt(F){rt.equals(F)===!1&&(i.viewport(F.x,F.y,F.z,F.w),rt.copy(F))}function et(F,$){let dt=l.get($);dt===void 0&&(dt=new WeakMap,l.set($,dt));let vt=dt.get(F);vt===void 0&&(vt=i.getUniformBlockIndex($,F.name),i.uniformBlockBinding($,vt,vt),dt.set(F,vt))}function yt(F,$,dt){let St=l.get($).get(F);c[St]!==dt&&(i.bindBufferBase(i.UNIFORM_BUFFER,St,dt),c[St]=dt)}function Gt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},d={},Q=null,j={},u={},c={},p=new WeakMap,g=[],x=null,m=!1,f=null,v=null,M=null,w=null,B=null,_=null,A=null,y=new Lt(0,0,0),b=0,E=!1,R=null,I=null,C=null,D=null,L=null,O.set(0,0,i.canvas.width,i.canvas.height),rt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ot,disable:At,bindFramebuffer:Tt,getBoundFramebuffer:xt,drawBuffers:bt,useProgram:kt,setBlending:lt,setMaterial:Mt,setFlipSided:pt,setCullFace:Wt,setLineWidth:It,setPolygonOffset:Zt,setScissorTest:Nt,activeTexture:Ut,bindTexture:k,unbindTexture:me,compressedTexImage2D:te,compressedTexImage3D:pe,texImage2D:W,texImage3D:ut,pixelStorei:wt,getParameter:st,updateUBOMapping:et,uniformBlockBinding:yt,texStorage2D:P,texStorage3D:S,texSubImage2D:gt,texSubImage3D:Te,compressedTexSubImage2D:jt,compressedTexSubImage3D:ne,scissor:_t,viewport:tt,reset:Gt}}function ox(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new at,h=new WeakMap,d=new Set,u,p=new WeakMap,g=new Set,x=new FinalizationRegistry(P=>g.delete(P)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function f(P,S){return m?new OffscreenCanvas(P,S):Ys("canvas")}function v(P,S,W){let ut=1,st=ne(P);if((st.width>W||st.height>W)&&(ut=W/Math.max(st.width,st.height)),ut<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let wt=Math.floor(ut*st.width),_t=Math.floor(ut*st.height);u===void 0&&(u=f(wt,_t));let tt=S?f(wt,_t):u;return tt.width=wt,tt.height=_t,tt.getContext("2d").drawImage(P,0,0,wt,_t),Jt("WebGLRenderer: Texture has been resized from ("+st.width+"x"+st.height+") to ("+wt+"x"+_t+")."),tt}else return"data"in P&&Jt("WebGLRenderer: Image in DataTexture is too big ("+st.width+"x"+st.height+")."),P;return P}function M(P){return P.type===_n&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:P.generateMipmaps}function w(P){i.generateMipmap(P)}function B(P){return P.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?i.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function _(P,S,W,ut,st,wt=!1){if(P!==null){if(i[P]!==void 0)return i[P];Jt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let _t;ut&&(_t=t.get("EXT_texture_norm16"),_t||Jt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let tt=S;if(S===i.RED&&(W===i.FLOAT&&(tt=i.R32F),W===i.HALF_FLOAT&&(tt=i.R16F),W===i.UNSIGNED_BYTE&&(tt=i.R8),W===i.UNSIGNED_SHORT&&_t&&(tt=_t.R16_EXT),W===i.SHORT&&_t&&(tt=_t.R16_SNORM_EXT)),S===i.RED_INTEGER&&(W===i.UNSIGNED_BYTE&&(tt=i.R8UI),W===i.UNSIGNED_SHORT&&(tt=i.R16UI),W===i.UNSIGNED_INT&&(tt=i.R32UI),W===i.BYTE&&(tt=i.R8I),W===i.SHORT&&(tt=i.R16I),W===i.INT&&(tt=i.R32I)),S===i.RG&&(W===i.FLOAT&&(tt=i.RG32F),W===i.HALF_FLOAT&&(tt=i.RG16F),W===i.UNSIGNED_BYTE&&(tt=i.RG8),W===i.UNSIGNED_SHORT&&_t&&(tt=_t.RG16_EXT),W===i.SHORT&&_t&&(tt=_t.RG16_SNORM_EXT)),S===i.RG_INTEGER&&(W===i.UNSIGNED_BYTE&&(tt=i.RG8UI),W===i.UNSIGNED_SHORT&&(tt=i.RG16UI),W===i.UNSIGNED_INT&&(tt=i.RG32UI),W===i.BYTE&&(tt=i.RG8I),W===i.SHORT&&(tt=i.RG16I),W===i.INT&&(tt=i.RG32I)),S===i.RGB_INTEGER&&(W===i.UNSIGNED_BYTE&&(tt=i.RGB8UI),W===i.UNSIGNED_SHORT&&(tt=i.RGB16UI),W===i.UNSIGNED_INT&&(tt=i.RGB32UI),W===i.BYTE&&(tt=i.RGB8I),W===i.SHORT&&(tt=i.RGB16I),W===i.INT&&(tt=i.RGB32I)),S===i.RGBA_INTEGER&&(W===i.UNSIGNED_BYTE&&(tt=i.RGBA8UI),W===i.UNSIGNED_SHORT&&(tt=i.RGBA16UI),W===i.UNSIGNED_INT&&(tt=i.RGBA32UI),W===i.BYTE&&(tt=i.RGBA8I),W===i.SHORT&&(tt=i.RGBA16I),W===i.INT&&(tt=i.RGBA32I)),S===i.RGB&&(W===i.UNSIGNED_SHORT&&_t&&(tt=_t.RGB16_EXT),W===i.SHORT&&_t&&(tt=_t.RGB16_SNORM_EXT),W===i.UNSIGNED_INT_5_9_9_9_REV&&(tt=i.RGB9_E5),W===i.UNSIGNED_INT_10F_11F_11F_REV&&(tt=i.R11F_G11F_B10F)),S===i.RGBA){let et=wt?zr:fe.getTransfer(st);W===i.FLOAT&&(tt=i.RGBA32F),W===i.HALF_FLOAT&&(tt=i.RGBA16F),W===i.UNSIGNED_BYTE&&(tt=et===we?i.SRGB8_ALPHA8:i.RGBA8),W===i.UNSIGNED_SHORT&&_t&&(tt=_t.RGBA16_EXT),W===i.SHORT&&_t&&(tt=_t.RGBA16_SNORM_EXT),W===i.UNSIGNED_SHORT_4_4_4_4&&(tt=i.RGBA4),W===i.UNSIGNED_SHORT_5_5_5_1&&(tt=i.RGB5_A1)}return(tt===i.R16F||tt===i.R32F||tt===i.RG16F||tt===i.RG32F||tt===i.RGBA16F||tt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),tt}function A(P,S){let W;return P?S===null||S===Dn||S===xs?W=i.DEPTH24_STENCIL8:S===_n?W=i.DEPTH32F_STENCIL8:S===ur&&(W=i.DEPTH24_STENCIL8,Jt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===Dn||S===xs?W=i.DEPTH_COMPONENT24:S===_n?W=i.DEPTH_COMPONENT32F:S===ur&&(W=i.DEPTH_COMPONENT16),W}function y(P,S){return M(P)===!0||P.isFramebufferTexture&&P.minFilter!==Le&&P.minFilter!==fn?Math.log2(Math.max(S.width,S.height))+1:P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?S.mipmaps.length:1}function b(P){let S=new WeakRef(P);n.get(P).__ref=S,g.add(S),x.register(P,S,S)}function E(P){let S=n.get(P).__ref;S!==void 0&&(g.delete(S),x.unregister(S))}function R(P){C(P.target)}function I(P){D(P.target)}function C(P){P.removeEventListener("dispose",R),E(P),V(P),P.isVideoTexture&&h.delete(P),P.isHTMLTexture&&d.delete(P)}function D(P){P.removeEventListener("dispose",I),E(P),q(P)}function L(){for(let P of g){let S=P.deref();S!==void 0&&(S.isRenderTarget===!0?D(S):C(S))}g.clear(),d.clear()}function V(P){let S=n.get(P);if(S.__webglInit===void 0)return;let W=P.source,ut=p.get(W);if(ut){let st=ut[S.__cacheKey];st.usedTimes--,st.usedTimes===0&&U(P),Object.keys(ut).length===0&&p.delete(W)}n.remove(P)}function U(P){let S=n.get(P);i.deleteTexture(S.__webglTexture);let W=P.source,ut=p.get(W);delete ut[S.__cacheKey],o.memory.textures--}function q(P){let S=n.get(P);S.__depthDisposeCallback&&S.__depthDisposeCallback();let W=P.depthTexture;if(W&&W.renderTarget===P&&C(W),P.isWebGLCubeRenderTarget)for(let st=0;st<6;st++){if(Array.isArray(S.__webglFramebuffer[st]))for(let wt=0;wt<S.__webglFramebuffer[st].length;wt++)i.deleteFramebuffer(S.__webglFramebuffer[st][wt]);else i.deleteFramebuffer(S.__webglFramebuffer[st]);S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer[st])}else{if(Array.isArray(S.__webglFramebuffer))for(let st=0;st<S.__webglFramebuffer.length;st++)i.deleteFramebuffer(S.__webglFramebuffer[st]);else i.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&i.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let st=0;st<S.__webglColorRenderbuffer.length;st++)S.__webglColorRenderbuffer[st]&&i.deleteRenderbuffer(S.__webglColorRenderbuffer[st]);S.__webglDepthRenderbuffer&&i.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let ut=P.textures;for(let st=0,wt=ut.length;st<wt;st++){let _t=n.get(ut[st]);_t.__webglTexture&&(i.deleteTexture(_t.__webglTexture),o.memory.textures--),n.remove(ut[st])}n.remove(P)}let G=0;function Q(){G=0}function j(){return G}function H(P){G=P}function K(){let P=G;return P>=s.maxTextures&&Jt("WebGLTextures: Trying to use "+(P+1)+" texture units while this GPU supports only "+s.maxTextures),G+=1,P}function O(P){let S=[];return S.push(P.wrapS),S.push(P.wrapT),S.push(P.wrapR||0),S.push(P.magFilter),S.push(P.minFilter),S.push(P.anisotropy),S.push(P.internalFormat),S.push(P.format),S.push(P.type),S.push(P.generateMipmaps),S.push(P.mipmapsAutoUpdate),S.push(P.premultiplyAlpha),S.push(P.flipY),S.push(P.unpackAlignment),S.push(P.colorSpace),S.join()}function rt(P,S){let W=n.get(P);if(P.isVideoTexture&&Te(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&W.__version!==P.version){let ut=P.image;if(ut===null)Jt("WebGLRenderer: Texture marked for update but no image data found.");else if(ut.complete===!1)Jt("WebGLRenderer: Texture marked for update but image is incomplete");else{lt(W,P,S);return}}else P.isExternalTexture&&(W.__webglTexture=P.sourceTexture?P.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,W.__webglTexture,i.TEXTURE0+S)}function ct(P,S){let W=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&W.__version!==P.version){lt(W,P,S);return}else P.isExternalTexture&&(W.__webglTexture=P.sourceTexture?P.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,W.__webglTexture,i.TEXTURE0+S)}function ht(P,S){let W=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&W.__version!==P.version){lt(W,P,S);return}e.bindTexture(i.TEXTURE_3D,W.__webglTexture,i.TEXTURE0+S)}function ot(P,S){let W=n.get(P);if(P.version>0&&W.__version!==P.version){Mt(W,P,S);return}e.bindTexture(i.TEXTURE_CUBE_MAP,W.__webglTexture,i.TEXTURE0+S)}let At={[Ei]:i.REPEAT,[ai]:i.CLAMP_TO_EDGE,[Ta]:i.MIRRORED_REPEAT},Tt={[Le]:i.NEAREST,[el]:i.NEAREST_MIPMAP_NEAREST,[gh]:i.NEAREST_MIPMAP_LINEAR,[fn]:i.LINEAR,[Id]:i.LINEAR_MIPMAP_NEAREST,[vs]:i.LINEAR_MIPMAP_LINEAR},xt={[kd]:i.NEVER,[bh]:i.ALWAYS,[Nd]:i.LESS,[Bh]:i.LEQUAL,[Gd]:i.EQUAL,[Eh]:i.GEQUAL,[Od]:i.GREATER,[zd]:i.NOTEQUAL};function bt(P,S){let W=S.magFilter,ut=S.minFilter;if(S.type===_n&&S.format!==ci&&S.format!==pi&&t.has("OES_texture_float_linear")===!1&&((W!==Le||ut!==Le&&ut!==el)&&Gn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),W=Le,ut=ut!==Le&&ut!==fn&&S.mipmaps.length>0?el:Le),i.texParameteri(P,i.TEXTURE_WRAP_S,At[S.wrapS]),i.texParameteri(P,i.TEXTURE_WRAP_T,At[S.wrapT]),(P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY)&&i.texParameteri(P,i.TEXTURE_WRAP_R,At[S.wrapR]),i.texParameteri(P,i.TEXTURE_MAG_FILTER,Tt[W]),i.texParameteri(P,i.TEXTURE_MIN_FILTER,Tt[ut]),S.compareFunction&&(i.texParameteri(P,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(P,i.TEXTURE_COMPARE_FUNC,xt[S.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===Le||S.minFilter!==gh&&S.minFilter!==vs||S.type===_n&&t.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){let st=t.get("EXT_texture_filter_anisotropic");i.texParameterf(P,st.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function kt(P,S){let W=!1;P.__webglInit===void 0&&(P.__webglInit=!0,S.addEventListener("dispose",R),b(S));let ut=S.source,st=p.get(ut);st===void 0&&(st={},p.set(ut,st));let wt=O(S);if(wt!==P.__cacheKey){st[wt]===void 0&&(st[wt]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,W=!0),st[wt].usedTimes++;let _t=st[P.__cacheKey];_t!==void 0&&(st[P.__cacheKey].usedTimes--,_t.usedTimes===0&&U(S)),P.__cacheKey=wt,P.__webglTexture=st[wt].texture}return W}function Z(P,S,W){return Math.floor(Math.floor(P/W)/S)}function nt(P,S,W,ut){let wt=P.updateRanges;if(wt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,S.width,S.height,W,ut,S.data);else{wt.sort((Gt,F)=>Gt.start-F.start);let _t=0;for(let Gt=1;Gt<wt.length;Gt++){let F=wt[_t],$=wt[Gt],dt=F.start+F.count,vt=Z($.start,S.width,4),St=Z(F.start,S.width,4);$.start<=dt+1&&vt===St&&Z($.start+$.count-1,S.width,4)===vt?F.count=Math.max(F.count,$.start+$.count-F.start):(++_t,wt[_t]=$)}wt.length=_t+1;let tt=e.getParameter(i.UNPACK_ROW_LENGTH),et=e.getParameter(i.UNPACK_SKIP_PIXELS),yt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,S.width);for(let Gt=0,F=wt.length;Gt<F;Gt++){let $=wt[Gt],dt=Math.floor($.start/4),vt=Math.ceil($.count/4),St=dt%S.width,Ct=Math.floor(dt/S.width),$t=vt,ft=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,St),e.pixelStorei(i.UNPACK_SKIP_ROWS,Ct),e.texSubImage2D(i.TEXTURE_2D,0,St,Ct,$t,ft,W,ut,S.data)}P.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,tt),e.pixelStorei(i.UNPACK_SKIP_PIXELS,et),e.pixelStorei(i.UNPACK_SKIP_ROWS,yt)}}function lt(P,S,W){let ut=i.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(ut=i.TEXTURE_2D_ARRAY),S.isData3DTexture&&(ut=i.TEXTURE_3D);let st=kt(P,S),wt=S.source;e.bindTexture(ut,P.__webglTexture,i.TEXTURE0+W);let _t=n.get(wt);if(wt.version!==_t.__version||st===!0){if(e.activeTexture(i.TEXTURE0+W),(typeof ImageBitmap<"u"&&S.image instanceof ImageBitmap)===!1){let ft=fe.getPrimaries(fe.workingColorSpace),ae=S.colorSpace===Ti?null:fe.getPrimaries(S.colorSpace),Ht=S.colorSpace===Ti||ft===ae?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ht)}e.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment);let et=v(S.image,!1,s.maxTextureSize);et=jt(S,et);let yt=r.convert(S.format,S.colorSpace),Gt=r.convert(S.type),F=_(S.internalFormat,yt,Gt,S.normalized,S.colorSpace,S.isVideoTexture);bt(ut,S);let $,dt=S.mipmaps,vt=S.isVideoTexture!==!0,St=_t.__version===void 0||st===!0,Ct=wt.dataReady,$t=y(S,et);if(S.isDepthTexture)F=A(S.format===pi,S.type),St&&(vt?e.texStorage2D(i.TEXTURE_2D,1,F,et.width,et.height):e.texImage2D(i.TEXTURE_2D,0,F,et.width,et.height,0,yt,Gt,null));else if(S.isDataTexture)if(dt.length>0){vt&&St&&e.texStorage2D(i.TEXTURE_2D,$t,F,dt[0].width,dt[0].height);for(let ft=0,ae=dt.length;ft<ae;ft++)$=dt[ft],vt?Ct&&e.texSubImage2D(i.TEXTURE_2D,ft,0,0,$.width,$.height,yt,Gt,$.data):e.texImage2D(i.TEXTURE_2D,ft,F,$.width,$.height,0,yt,Gt,$.data);S.generateMipmaps=!1}else vt?(St&&e.texStorage2D(i.TEXTURE_2D,$t,F,et.width,et.height),Ct&&nt(S,et,yt,Gt)):e.texImage2D(i.TEXTURE_2D,0,F,et.width,et.height,0,yt,Gt,et.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){vt&&St&&e.texStorage3D(i.TEXTURE_2D_ARRAY,$t,F,dt[0].width,dt[0].height,et.depth);for(let ft=0,ae=dt.length;ft<ae;ft++)if($=dt[ft],S.format!==On)if(yt!==null)if(vt){if(Ct)if(S.layerUpdates.size>0){let Ht=Ih($.width,$.height,S.format,S.type);for(let Pt of S.layerUpdates){let le=$.data.subarray(Pt*Ht/$.data.BYTES_PER_ELEMENT,(Pt+1)*Ht/$.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ft,0,0,Pt,$.width,$.height,1,yt,le)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ft,0,0,0,$.width,$.height,et.depth,yt,$.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ft,F,$.width,$.height,et.depth,0,$.data,0,0);else Jt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else vt?Ct&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,ft,0,0,0,$.width,$.height,et.depth,yt,Gt,$.data):e.texImage3D(i.TEXTURE_2D_ARRAY,ft,F,$.width,$.height,et.depth,0,yt,Gt,$.data);S.layerUpdates.size>0&&S.clearLayerUpdates()}else{vt&&St&&e.texStorage2D(i.TEXTURE_2D,$t,F,dt[0].width,dt[0].height);for(let ft=0,ae=dt.length;ft<ae;ft++)$=dt[ft],S.format!==On?yt!==null?vt?Ct&&e.compressedTexSubImage2D(i.TEXTURE_2D,ft,0,0,$.width,$.height,yt,$.data):e.compressedTexImage2D(i.TEXTURE_2D,ft,F,$.width,$.height,0,$.data):Jt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):vt?Ct&&e.texSubImage2D(i.TEXTURE_2D,ft,0,0,$.width,$.height,yt,Gt,$.data):e.texImage2D(i.TEXTURE_2D,ft,F,$.width,$.height,0,yt,Gt,$.data)}else if(S.isDataArrayTexture)if(vt){if(St&&e.texStorage3D(i.TEXTURE_2D_ARRAY,$t,F,et.width,et.height,et.depth),Ct)if(S.layerUpdates.size>0){let ft=Ih(et.width,et.height,S.format,S.type);for(let ae of S.layerUpdates){let Ht=et.data.subarray(ae*ft/et.data.BYTES_PER_ELEMENT,(ae+1)*ft/et.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ae,et.width,et.height,1,yt,Gt,Ht)}S.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,et.width,et.height,et.depth,yt,Gt,et.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,F,et.width,et.height,et.depth,0,yt,Gt,et.data);else if(S.isData3DTexture)vt?(St&&e.texStorage3D(i.TEXTURE_3D,$t,F,et.width,et.height,et.depth),Ct&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,et.width,et.height,et.depth,yt,Gt,et.data)):e.texImage3D(i.TEXTURE_3D,0,F,et.width,et.height,et.depth,0,yt,Gt,et.data);else if(S.isFramebufferTexture){if(St)if(vt)e.texStorage2D(i.TEXTURE_2D,$t,F,et.width,et.height);else{let ft=et.width,ae=et.height;for(let Ht=0;Ht<$t;Ht++)e.texImage2D(i.TEXTURE_2D,Ht,F,ft,ae,0,yt,Gt,null),ft>>=1,ae>>=1}}else if(S.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let ft=i.canvas;if(ft.getAttribute("content")!=="drawable"&&ft.setAttribute("content","drawable"),et.hasAttribute("drawable")||et.setAttribute("drawable",""),et.parentNode!==ft){ft.appendChild(et),d.add(S),ft.onpaint=le=>{let Ve=le.changedElements;for(let Vn of d)Ve.includes(Vn.image)&&(Vn.needsUpdate=!0)},ft.requestPaint();return}let ae;try{ae=ft.getElementImageDefaultSize(et)}catch(le){if(le.name!=="InvalidStateError")throw le;ft.requestPaint();return}let Ht=Math.ceil(ae.width),Pt=Math.ceil(ae.height);if(Ht===0||Pt===0)return;(St||P.__width!==Ht||P.__height!==Pt)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Ht,Pt,0,i.RGBA,i.UNSIGNED_BYTE,null),P.__width=Ht,P.__height=Pt),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,et,{width:Ht,height:Pt}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(dt.length>0){if(vt&&St){let ft=ne(dt[0]);e.texStorage2D(i.TEXTURE_2D,$t,F,ft.width,ft.height)}for(let ft=0,ae=dt.length;ft<ae;ft++)$=dt[ft],vt?Ct&&e.texSubImage2D(i.TEXTURE_2D,ft,0,0,yt,Gt,$):e.texImage2D(i.TEXTURE_2D,ft,F,yt,Gt,$);S.generateMipmaps=!1}else if(vt){if(St){let ft=ne(et);e.texStorage2D(i.TEXTURE_2D,$t,F,ft.width,ft.height)}Ct&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,yt,Gt,et)}else e.texImage2D(i.TEXTURE_2D,0,F,yt,Gt,et);M(S)&&S.mipmapsAutoUpdate===!0&&w(ut),_t.__version=wt.version,S.onUpdate&&S.onUpdate(S)}P.__version=S.version}function Mt(P,S,W){if(S.image.length!==6)return;let ut=kt(P,S),st=S.source;e.bindTexture(i.TEXTURE_CUBE_MAP,P.__webglTexture,i.TEXTURE0+W);let wt=n.get(st);if(st.version!==wt.__version||ut===!0){e.activeTexture(i.TEXTURE0+W);let _t=fe.getPrimaries(fe.workingColorSpace),tt=S.colorSpace===Ti?null:fe.getPrimaries(S.colorSpace),et=S.colorSpace===Ti||_t===tt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,et);let yt=S.isCompressedTexture||S.image[0].isCompressedTexture,Gt=S.image[0]&&S.image[0].isDataTexture,F=[];for(let Pt=0;Pt<6;Pt++)!yt&&!Gt?F[Pt]=v(S.image[Pt],!0,s.maxCubemapSize):F[Pt]=Gt?S.image[Pt].image:S.image[Pt],F[Pt]=jt(S,F[Pt]);let $=F[0],dt=r.convert(S.format,S.colorSpace),vt=r.convert(S.type),St=_(S.internalFormat,dt,vt,S.normalized,S.colorSpace),Ct=S.isVideoTexture!==!0,$t=wt.__version===void 0||ut===!0,ft=st.dataReady,ae=y(S,$);bt(i.TEXTURE_CUBE_MAP,S);let Ht;if(S.isDepthTexture){if(St=A(S.format===pi,S.type),$t)if(Ct)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,St,$.width,$.height);else for(let Pt=0;Pt<6;Pt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,0,St,$.width,$.height,0,dt,vt,null)}else if(yt){Ct&&$t&&e.texStorage2D(i.TEXTURE_CUBE_MAP,ae,St,$.width,$.height);for(let Pt=0;Pt<6;Pt++){Ht=F[Pt].mipmaps;for(let le=0;le<Ht.length;le++){let Ve=Ht[le];S.format!==On?dt!==null?Ct?ft&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,le,0,0,Ve.width,Ve.height,dt,Ve.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,le,St,Ve.width,Ve.height,0,Ve.data):Jt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ct?ft&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,le,0,0,Ve.width,Ve.height,dt,vt,Ve.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,le,St,Ve.width,Ve.height,0,dt,vt,Ve.data)}}}else{if(Ht=S.mipmaps,Ct&&$t){Ht.length>0&&ae++;let Pt=ne(F[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,ae,St,Pt.width,Pt.height)}for(let Pt=0;Pt<6;Pt++)if(Gt){Ct?ft&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,0,0,0,F[Pt].width,F[Pt].height,dt,vt,F[Pt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,0,St,F[Pt].width,F[Pt].height,0,dt,vt,F[Pt].data);for(let le=0;le<Ht.length;le++){let Vn=Ht[le].image[Pt].image;Ct?ft&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,le+1,0,0,Vn.width,Vn.height,dt,vt,Vn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,le+1,St,Vn.width,Vn.height,0,dt,vt,Vn.data)}}else{Ct?ft&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,0,0,0,dt,vt,F[Pt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,0,St,dt,vt,F[Pt]);for(let le=0;le<Ht.length;le++){let Ve=Ht[le];Ct?ft&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,le+1,0,0,dt,vt,Ve.image[Pt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,le+1,St,dt,vt,Ve.image[Pt])}}}M(S)&&S.mipmapsAutoUpdate===!0&&w(i.TEXTURE_CUBE_MAP),wt.__version=st.version,S.onUpdate&&S.onUpdate(S)}P.__version=S.version}function pt(P,S,W,ut,st,wt){let _t=r.convert(W.format,W.colorSpace),tt=r.convert(W.type),et=_(W.internalFormat,_t,tt,W.normalized,W.colorSpace),yt=n.get(S),Gt=n.get(W);if(Gt.__renderTarget=S,!yt.__hasExternalTextures){let F=Math.max(1,S.width>>wt),$=Math.max(1,S.height>>wt);st===i.TEXTURE_3D||st===i.TEXTURE_2D_ARRAY?e.texImage3D(st,wt,et,F,$,S.depth,0,_t,tt,null):e.texImage2D(st,wt,et,F,$,0,_t,tt,null)}e.bindFramebuffer(i.FRAMEBUFFER,P),gt(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ut,st,Gt.__webglTexture,0,pe(S)):(st===i.TEXTURE_2D||st>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&st<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ut,st,Gt.__webglTexture,wt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Wt(P,S,W){if(i.bindRenderbuffer(i.RENDERBUFFER,P),S.depthBuffer){let ut=S.depthTexture,st=ut&&ut.isDepthTexture?ut.type:null,wt=A(S.stencilBuffer,st),_t=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;gt(S)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,pe(S),wt,S.width,S.height):W?i.renderbufferStorageMultisample(i.RENDERBUFFER,pe(S),wt,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,wt,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,_t,i.RENDERBUFFER,P)}else{let ut=S.textures;for(let st=0;st<ut.length;st++){let wt=ut[st],_t=r.convert(wt.format,wt.colorSpace),tt=r.convert(wt.type),et=_(wt.internalFormat,_t,tt,wt.normalized,wt.colorSpace);gt(S)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,pe(S),et,S.width,S.height):W?i.renderbufferStorageMultisample(i.RENDERBUFFER,pe(S),et,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,et,S.width,S.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function It(P,S,W){let ut=S.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,P),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let st=n.get(S.depthTexture);st.__renderTarget=S;let wt=ut?S.depthTexture.image[0]:S.depthTexture.image;(!st.__webglTexture||wt.width!==S.width||wt.height!==S.height)&&(wt.width=S.width,wt.height=S.height,S.depthTexture.needsUpdate=!0),ut?ot(S.depthTexture,0):rt(S.depthTexture,0);let _t=st.__webglTexture,tt=pe(S),et=ut?i.TEXTURE_CUBE_MAP_POSITIVE_X+W:i.TEXTURE_2D,yt=S.depthTexture.format===pi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(S.depthTexture.format===ci)gt(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,yt,et,_t,0,tt):i.framebufferTexture2D(i.FRAMEBUFFER,yt,et,_t,0);else if(S.depthTexture.format===pi)gt(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,yt,et,_t,0,tt):i.framebufferTexture2D(i.FRAMEBUFFER,yt,et,_t,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Zt(P){let S=n.get(P),W=P.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==P.depthTexture){let ut=P.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),ut){let st=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,ut.removeEventListener("dispose",st)};ut.addEventListener("dispose",st),S.__depthDisposeCallback=st}S.__boundDepthTexture=ut}if(P.depthTexture&&!S.__autoAllocateDepthBuffer)if(W)for(let ut=0;ut<6;ut++)It(S.__webglFramebuffer[ut],P,ut);else P.texture.mipmaps.length>0?It(S.__webglFramebuffer[0],P,0):It(S.__webglFramebuffer,P,0);else if(W){S.__webglDepthbuffer=[];for(let ut=0;ut<6;ut++)if(e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[ut]),S.__webglDepthbuffer[ut]===void 0)S.__webglDepthbuffer[ut]=i.createRenderbuffer(),Wt(S.__webglDepthbuffer[ut],P,!1);else{let st=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,wt=S.__webglDepthbuffer[ut];i.bindRenderbuffer(i.RENDERBUFFER,wt),i.framebufferRenderbuffer(i.FRAMEBUFFER,st,i.RENDERBUFFER,wt)}}else if(P.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=i.createRenderbuffer(),Wt(S.__webglDepthbuffer,P,!1);else{let st=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,wt=S.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,wt),i.framebufferRenderbuffer(i.FRAMEBUFFER,st,i.RENDERBUFFER,wt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Nt(P,S,W){let ut=n.get(P);S!==void 0&&pt(ut.__webglFramebuffer,P,P.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),W!==void 0&&Zt(P)}function Ut(P){let S=P.texture,W=n.get(P),ut=n.get(S);P.addEventListener("dispose",I),b(P);let st=P.textures,wt=P.isWebGLCubeRenderTarget===!0,_t=st.length>1;if(_t||(ut.__webglTexture===void 0&&(ut.__webglTexture=i.createTexture()),ut.__version=S.version,o.memory.textures++),wt){W.__webglFramebuffer=[];for(let tt=0;tt<6;tt++)if(S.mipmaps.length>0){W.__webglFramebuffer[tt]=[];for(let et=0;et<S.mipmaps.length;et++)W.__webglFramebuffer[tt][et]=i.createFramebuffer()}else W.__webglFramebuffer[tt]=i.createFramebuffer()}else{if(S.mipmaps.length>0){W.__webglFramebuffer=[];for(let tt=0;tt<S.mipmaps.length;tt++)W.__webglFramebuffer[tt]=i.createFramebuffer()}else W.__webglFramebuffer=i.createFramebuffer();if(_t)for(let tt=0,et=st.length;tt<et;tt++){let yt=n.get(st[tt]);yt.__webglTexture===void 0&&(yt.__webglTexture=i.createTexture(),o.memory.textures++)}if(P.samples>0&&gt(P)===!1){W.__webglMultisampledFramebuffer=i.createFramebuffer(),W.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let tt=0;tt<st.length;tt++){let et=st[tt];W.__webglColorRenderbuffer[tt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,W.__webglColorRenderbuffer[tt]);let yt=r.convert(et.format,et.colorSpace),Gt=r.convert(et.type),F=_(et.internalFormat,yt,Gt,et.normalized,et.colorSpace,P.isXRRenderTarget===!0),$=pe(P);i.renderbufferStorageMultisample(i.RENDERBUFFER,$,F,P.width,P.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+tt,i.RENDERBUFFER,W.__webglColorRenderbuffer[tt])}i.bindRenderbuffer(i.RENDERBUFFER,null),P.depthBuffer&&(W.__webglDepthRenderbuffer=i.createRenderbuffer(),Wt(W.__webglDepthRenderbuffer,P,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(wt){e.bindTexture(i.TEXTURE_CUBE_MAP,ut.__webglTexture),bt(i.TEXTURE_CUBE_MAP,S);for(let tt=0;tt<6;tt++)if(S.mipmaps.length>0)for(let et=0;et<S.mipmaps.length;et++)pt(W.__webglFramebuffer[tt][et],P,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,et);else pt(W.__webglFramebuffer[tt],P,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0);M(S)?w(i.TEXTURE_CUBE_MAP):S.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),e.unbindTexture()}else if(_t){for(let tt=0,et=st.length;tt<et;tt++){let yt=st[tt],Gt=n.get(yt),F=i.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(F=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(F,Gt.__webglTexture),bt(F,yt),pt(W.__webglFramebuffer,P,yt,i.COLOR_ATTACHMENT0+tt,F,0),M(yt)&&w(F)}e.unbindTexture()}else{let tt=i.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(tt=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(tt,ut.__webglTexture),bt(tt,S),S.mipmaps.length>0)for(let et=0;et<S.mipmaps.length;et++)pt(W.__webglFramebuffer[et],P,S,i.COLOR_ATTACHMENT0,tt,et);else pt(W.__webglFramebuffer,P,S,i.COLOR_ATTACHMENT0,tt,0);M(S)?w(tt):S.mipmaps.length>0&&i.texParameteri(tt,i.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),e.unbindTexture()}P.depthBuffer&&Zt(P)}function k(P){let S=P.textures;for(let W=0,ut=S.length;W<ut;W++){let st=S[W];if(M(st)&&st.mipmapsAutoUpdate===!0){let wt=B(P),_t=n.get(st).__webglTexture;e.bindTexture(wt,_t),w(wt),e.unbindTexture()}}}let me=[];function te(P){if(P.samples>0){if(gt(P)===!1){let S=P.textures,W=P.width,ut=P.height,st=i.COLOR_BUFFER_BIT,wt=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,_t=n.get(P),tt=S.length>1;if(tt)for(let yt=0;yt<S.length;yt++)e.bindFramebuffer(i.FRAMEBUFFER,_t.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+yt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,_t.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+yt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,_t.__webglMultisampledFramebuffer),P.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,_t.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,_t.__webglFramebuffer);for(let yt=0;yt<S.length;yt++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(st|=i.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(st|=i.STENCIL_BUFFER_BIT)),tt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,_t.__webglColorRenderbuffer[yt]);let Gt=n.get(S[yt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Gt,0)}i.blitFramebuffer(0,0,W,ut,0,0,W,ut,st,i.NEAREST),c===!0&&(me.length=0,me.push(i.COLOR_ATTACHMENT0+yt),P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&me.push(wt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,me))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),tt)for(let yt=0;yt<S.length;yt++){e.bindFramebuffer(i.FRAMEBUFFER,_t.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+yt,i.RENDERBUFFER,_t.__webglColorRenderbuffer[yt]);let Gt=n.get(S[yt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,_t.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+yt,i.TEXTURE_2D,Gt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,_t.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&c){let S=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[S])}}}function pe(P){return Math.min(s.maxSamples,P.samples)}function gt(P){let S=n.get(P);return P.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function Te(P){let S=o.render.frame;h.get(P)!==S&&(h.set(P,S),P.update())}function jt(P,S){let W=P.colorSpace,ut=P.format,st=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||W!==Or&&W!==Ti&&(fe.getTransfer(W)===we?(ut!==On||st!==yn)&&Jt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Kt("WebGLTextures: Unsupported texture color space:",W)),S}function ne(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(l.width=P.naturalWidth||P.width,l.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(l.width=P.displayWidth,l.height=P.displayHeight):(l.width=P.width,l.height=P.height),l}this.allocateTextureUnit=K,this.resetTextureUnits=Q,this.getTextureUnits=j,this.setTextureUnits=H,this.setTexture2D=rt,this.setTexture2DArray=ct,this.setTexture3D=ht,this.setTextureCube=ot,this.rebindTextures=Nt,this.setupRenderTarget=Ut,this.updateRenderTargetMipmap=k,this.updateMultisampleRenderTarget=te,this.setupDepthRenderbuffer=Zt,this.setupFrameBufferTexture=pt,this.useMultisampledRTT=gt,this.dispose=L}function ax(i,t){function e(n,s=Ti){let r,o=fe.getTransfer(s);if(n===yn)return i.UNSIGNED_BYTE;if(n===il)return i.UNSIGNED_SHORT_4_4_4_4;if(n===sl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===xh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===wh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Ah)return i.BYTE;if(n===vh)return i.SHORT;if(n===ur)return i.UNSIGNED_SHORT;if(n===nl)return i.INT;if(n===Dn)return i.UNSIGNED_INT;if(n===_n)return i.FLOAT;if(n===In)return i.HALF_FLOAT;if(n===Mh)return i.ALPHA;if(n===yh)return i.RGB;if(n===On)return i.RGBA;if(n===ci)return i.DEPTH_COMPONENT;if(n===pi)return i.DEPTH_STENCIL;if(n===rl)return i.RED;if(n===ol)return i.RED_INTEGER;if(n===Ki)return i.RG;if(n===al)return i.RG_INTEGER;if(n===ll)return i.RGBA_INTEGER;if(n===Mo||n===yo||n===_o||n===Bo)if(o===we)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Mo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===yo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===_o)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Bo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Mo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===yo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===_o)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Bo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===cl||n===hl||n===ul||n===dl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===cl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===hl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ul)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===dl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===fl||n===pl||n===ml||n===gl||n===Al||n===Eo||n===vl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===fl||n===pl)return o===we?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===ml)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===gl)return r.COMPRESSED_R11_EAC;if(n===Al)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Eo)return r.COMPRESSED_RG11_EAC;if(n===vl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===xl||n===wl||n===Ml||n===yl||n===_l||n===Bl||n===El||n===bl||n===Sl||n===Tl||n===Cl||n===Pl||n===Rl||n===Dl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===xl)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===wl)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ml)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===yl)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===_l)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Bl)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===El)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===bl)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Sl)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Tl)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Cl)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Pl)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Rl)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Dl)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Il||n===Fl||n===Ul)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Il)return o===we?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Fl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ul)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Ll||n===kl||n===bo||n===Nl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Ll)return r.COMPRESSED_RED_RGTC1_EXT;if(n===kl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===bo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Nl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===xs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var lx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,cx=`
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

}`,Hh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new $r(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new An({vertexShader:lx,fragmentShader:cx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Vt(new gn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Vh=class extends hi{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,d=null,u=null,p=null,g=null,x=typeof XRWebGLBinding<"u",m=new Hh,f={},v=e.getContextAttributes(),M=null,w=null,B=[],_=[],A=new at,y=null,b=null,E=new an;E.viewport=new ve;let R=new an;R.viewport=new ve;let I=[E,R],C=new tl,D=null,L=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(O){let rt=B[O];return rt===void 0&&(rt=new Js,B[O]=rt),rt.getTargetRaySpace()},this.getControllerGrip=function(O){let rt=B[O];return rt===void 0&&(rt=new Js,B[O]=rt),rt.getGripSpace()},this.getHand=function(O){let rt=B[O];return rt===void 0&&(rt=new Js,B[O]=rt),rt.getHandSpace()};function V(O){let rt=_.indexOf(O.inputSource);if(rt===-1)return;let ct=B[rt];ct!==void 0&&(ct.update(O.inputSource,O.frame,l||o),ct.dispatchEvent({type:O.type,data:O.inputSource}))}function U(){s.removeEventListener("select",V),s.removeEventListener("selectstart",V),s.removeEventListener("selectend",V),s.removeEventListener("squeeze",V),s.removeEventListener("squeezestart",V),s.removeEventListener("squeezeend",V),s.removeEventListener("end",U),s.removeEventListener("inputsourceschange",q);for(let O=0;O<B.length;O++){let rt=_[O];rt!==null&&(_[O]=null,B[O].disconnect(rt))}D=null,L=null,m.reset();for(let O in f)delete f[O];if(t.setRenderTarget(M),p=null,u=null,d=null,s=null,w=null,K.stop(),n.isPresenting=!1,t.setPixelRatio(y),t.setSize(A.width,A.height,!1),b!==null){let O=b.camera;O.fov=b.fov,O.zoom=b.zoom,O.updateProjectionMatrix(),b=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(O){r=O,n.isPresenting===!0&&Jt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(O){a=O,n.isPresenting===!0&&Jt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(O){l=O},this.getBaseLayer=function(){return u!==null?u:p},this.getBinding=function(){return d===null&&x&&(d=new XRWebGLBinding(s,e)),d},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(O){if(s=O,s!==null){if(M=t.getRenderTarget(),s.addEventListener("select",V),s.addEventListener("selectstart",V),s.addEventListener("selectend",V),s.addEventListener("squeeze",V),s.addEventListener("squeezestart",V),s.addEventListener("squeezeend",V),s.addEventListener("end",U),s.addEventListener("inputsourceschange",q),v.xrCompatible!==!0&&await e.makeXRCompatible(),y=t.getPixelRatio(),t.getSize(A),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let ct=null,ht=null,ot=null;v.depth&&(ot=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ct=v.stencil?pi:ci,ht=v.stencil?xs:Dn);let At={colorFormat:e.RGBA8,depthFormat:ot,scaleFactor:r};d=this.getBinding(),u=d.createProjectionLayer(At),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),w=new pn(u.textureWidth,u.textureHeight,{format:On,type:yn,depthTexture:new $n(u.textureWidth,u.textureHeight,ht,void 0,void 0,void 0,void 0,void 0,void 0,ct),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let ct={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,e,ct),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),w=new pn(p.framebufferWidth,p.framebufferHeight,{format:On,type:yn,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}w.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),K.setContext(s),K.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function q(O){for(let rt=0;rt<O.removed.length;rt++){let ct=O.removed[rt],ht=_.indexOf(ct);ht>=0&&(_[ht]=null,B[ht].disconnect(ct))}for(let rt=0;rt<O.added.length;rt++){let ct=O.added[rt],ht=_.indexOf(ct);if(ht===-1){for(let At=0;At<B.length;At++)if(At>=_.length){_.push(ct),ht=At;break}else if(_[At]===null){_[At]=ct,ht=At;break}if(ht===-1)break}let ot=B[ht];ot&&ot.connect(ct)}}function G(O,rt){rt===null?O.matrixWorld.copy(O.matrix):O.matrixWorld.multiplyMatrices(rt.matrixWorld,O.matrix),O.matrixWorldInverse.copy(O.matrixWorld).invert()}this.updateCamera=function(O){if(s===null)return;let rt=O.near,ct=O.far;m.texture!==null&&(m.depthNear>0&&(rt=m.depthNear),m.depthFar>0&&(ct=m.depthFar)),C.near=R.near=E.near=rt,C.far=R.far=E.far=ct,(D!==C.near||L!==C.far)&&(s.updateRenderState({depthNear:C.near,depthFar:C.far}),D=C.near,L=C.far),C.layers.mask=O.layers.mask|6,E.layers.mask=C.layers.mask&-5,R.layers.mask=C.layers.mask&-3;let ht=O.parent,ot=C.cameras;G(C,ht);for(let At=0;At<ot.length;At++)G(ot[At],ht);C.projectionMatrix.copy(E.projectionMatrix),C.projectionMatrixInverse.copy(E.projectionMatrixInverse),b===null&&O.isPerspectiveCamera&&(b={camera:O,fov:O.fov,zoom:O.zoom}),Q(O,C,ht)};function Q(O,rt,ct){ct===null?O.matrix.copy(rt.matrixWorld):(O.matrix.copy(ct.matrixWorld),O.matrix.invert(),O.matrix.multiply(rt.matrixWorld)),O.matrix.decompose(O.position,O.quaternion,O.scale),O.updateMatrixWorld(!0),O.projectionMatrix.copy(rt.projectionMatrix),O.projectionMatrixInverse.copy(rt.projectionMatrixInverse),O.isPerspectiveCamera&&(O.fov=Pa*2*Math.atan(1/O.projectionMatrix.elements[5]),O.zoom=1)}this.getCamera=function(){return C},this.getFoveation=function(){if(!(u===null&&p===null))return c},this.setFoveation=function(O){c=O,u!==null&&(u.fixedFoveation=O),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=O)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(C)},this.getCameraTexture=function(O){return f[O]};let j=null;function H(O,rt){if(h=rt.getViewerPose(l||o),g=rt,h!==null){let ct=h.views;p!==null&&(t.setRenderTargetFramebuffer(w,p.framebuffer),t.setRenderTarget(w));let ht=!1;ct.length!==C.cameras.length&&(C.cameras.length=0,ht=!0);for(let xt=0;xt<ct.length;xt++){let bt=ct[xt],kt=null;if(p!==null)kt=p.getViewport(bt);else{let nt=d.getViewSubImage(u,bt);kt=nt.viewport,xt===0&&(t.setRenderTargetTextures(w,nt.colorTexture,nt.depthStencilTexture),t.setRenderTarget(w))}let Z=I[xt];Z===void 0&&(Z=new an,Z.layers.enable(xt),Z.viewport=new ve,I[xt]=Z),Z.matrix.fromArray(bt.transform.matrix),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.projectionMatrix.fromArray(bt.projectionMatrix),Z.projectionMatrixInverse.copy(Z.projectionMatrix).invert(),Z.viewport.set(kt.x,kt.y,kt.width,kt.height),xt===0&&(C.matrix.copy(Z.matrix),C.matrix.decompose(C.position,C.quaternion,C.scale)),ht===!0&&C.cameras.push(Z)}let ot=s.enabledFeatures;if(ot&&ot.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){d=n.getBinding();let xt=d.getDepthInformation(ct[0]);xt&&xt.isValid&&xt.texture&&m.init(xt,s.renderState)}if(ot&&ot.includes("camera-access")&&x){t.state.unbindTexture(),d=n.getBinding();for(let xt=0;xt<ct.length;xt++){let bt=ct[xt].camera;if(bt){let kt=f[bt];kt||(kt=new $r,f[bt]=kt);let Z=d.getCameraImage(bt);kt.sourceTexture=Z}}}}for(let ct=0;ct<B.length;ct++){let ht=_[ct],ot=B[ct];ht!==null&&ot!==void 0&&ot.update(ht,rt,l||o)}j&&j(O,rt),rt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:rt}),g=null}let K=new Ef;K.setAnimationLoop(H),this.setAnimationLoop=function(O){j=O},this.dispose=function(){}}},hx=new ie,Uf=new re;Uf.set(-1,0,0,0,1,0,0,0,1);function ux(i,t){function e(m,f){m.matrixAutoUpdate===!0&&m.updateMatrix(),f.value.copy(m.matrix)}function n(m,f){f.color.getRGB(m.fogColor.value,Ph(i)),f.isFog?(m.fogNear.value=f.near,m.fogFar.value=f.far):f.isFogExp2&&(m.fogDensity.value=f.density)}function s(m,f,v,M,w){f.isNodeMaterial?f.uniformsNeedUpdate=!1:f.isMeshBasicMaterial?r(m,f):f.isMeshLambertMaterial?(r(m,f),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)):f.isMeshToonMaterial?(r(m,f),d(m,f)):f.isMeshPhongMaterial?(r(m,f),h(m,f),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)):f.isMeshStandardMaterial?(r(m,f),u(m,f),f.isMeshPhysicalMaterial&&p(m,f,w)):f.isMeshMatcapMaterial?(r(m,f),g(m,f)):f.isMeshDepthMaterial?r(m,f):f.isMeshDistanceMaterial?(r(m,f),x(m,f)):f.isMeshNormalMaterial?r(m,f):f.isLineBasicMaterial?(o(m,f),f.isLineDashedMaterial&&a(m,f)):f.isPointsMaterial?c(m,f,v,M):f.isSpriteMaterial?l(m,f):f.isShadowMaterial?(m.color.value.copy(f.color),m.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(m,f){m.opacity.value=f.opacity,f.color&&m.diffuse.value.copy(f.color),f.emissive&&m.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(m.map.value=f.map,e(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.bumpMap&&(m.bumpMap.value=f.bumpMap,e(f.bumpMap,m.bumpMapTransform),m.bumpScale.value=f.bumpScale,f.side===$e&&(m.bumpScale.value*=-1)),f.normalMap&&(m.normalMap.value=f.normalMap,e(f.normalMap,m.normalMapTransform),m.normalScale.value.copy(f.normalScale),f.side===$e&&m.normalScale.value.negate()),f.displacementMap&&(m.displacementMap.value=f.displacementMap,e(f.displacementMap,m.displacementMapTransform),m.displacementScale.value=f.displacementScale,m.displacementBias.value=f.displacementBias),f.emissiveMap&&(m.emissiveMap.value=f.emissiveMap,e(f.emissiveMap,m.emissiveMapTransform)),f.specularMap&&(m.specularMap.value=f.specularMap,e(f.specularMap,m.specularMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest);let v=t.get(f),M=v.envMap,w=v.envMapRotation;M&&(m.envMap.value=M,m.envMapRotation.value.setFromMatrix4(hx.makeRotationFromEuler(w)).transpose(),M.isCubeTexture&&M.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Uf),m.reflectivity.value=f.reflectivity,m.ior.value=f.ior,m.refractionRatio.value=f.refractionRatio),f.lightMap&&(m.lightMap.value=f.lightMap,m.lightMapIntensity.value=f.lightMapIntensity,e(f.lightMap,m.lightMapTransform)),f.aoMap&&(m.aoMap.value=f.aoMap,m.aoMapIntensity.value=f.aoMapIntensity,e(f.aoMap,m.aoMapTransform))}function o(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,f.map&&(m.map.value=f.map,e(f.map,m.mapTransform))}function a(m,f){m.dashSize.value=f.dashSize,m.totalSize.value=f.dashSize+f.gapSize,m.scale.value=f.scale}function c(m,f,v,M){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.size.value=f.size*v,m.scale.value=M*.5,f.map&&(m.map.value=f.map,e(f.map,m.uvTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function l(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.rotation.value=f.rotation,f.map&&(m.map.value=f.map,e(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function h(m,f){m.specular.value.copy(f.specular),m.shininess.value=Math.max(f.shininess,1e-4)}function d(m,f){f.gradientMap&&(m.gradientMap.value=f.gradientMap)}function u(m,f){m.metalness.value=f.metalness,f.metalnessMap&&(m.metalnessMap.value=f.metalnessMap,e(f.metalnessMap,m.metalnessMapTransform)),m.roughness.value=f.roughness,f.roughnessMap&&(m.roughnessMap.value=f.roughnessMap,e(f.roughnessMap,m.roughnessMapTransform)),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)}function p(m,f,v){m.ior.value=f.ior,f.diffuseRoughness>0&&(m.diffuseRoughness.value=f.diffuseRoughness,f.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=f.diffuseRoughnessMap,e(f.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),f.sheen>0&&(m.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),m.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(m.sheenColorMap.value=f.sheenColorMap,e(f.sheenColorMap,m.sheenColorMapTransform)),f.sheenRoughnessMap&&(m.sheenRoughnessMap.value=f.sheenRoughnessMap,e(f.sheenRoughnessMap,m.sheenRoughnessMapTransform))),f.clearcoat>0&&(m.clearcoat.value=f.clearcoat,m.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(m.clearcoatMap.value=f.clearcoatMap,e(f.clearcoatMap,m.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,e(f.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(m.clearcoatNormalMap.value=f.clearcoatNormalMap,e(f.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===$e&&m.clearcoatNormalScale.value.negate())),f.dispersion>0&&(m.dispersion.value=f.dispersion),f.retroreflectivity>0&&(m.retroreflectivity.value=f.retroreflectivity),f.iridescence>0&&(m.iridescence.value=f.iridescence,m.iridescenceIOR.value=f.iridescenceIOR,m.iridescenceThicknessMinimum.value=f.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=f.iridescenceThicknessMaximum,f.iridescenceMap&&(m.iridescenceMap.value=f.iridescenceMap,e(f.iridescenceMap,m.iridescenceMapTransform)),f.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=f.iridescenceThicknessMap,e(f.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),f.transmission>0&&(m.transmission.value=f.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),f.transmissionMap&&(m.transmissionMap.value=f.transmissionMap,e(f.transmissionMap,m.transmissionMapTransform)),m.thickness.value=f.thickness,f.thicknessMap&&(m.thicknessMap.value=f.thicknessMap,e(f.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=f.attenuationDistance,m.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(m.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(m.anisotropyMap.value=f.anisotropyMap,e(f.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=f.specularIntensity,m.specularColor.value.copy(f.specularColor),f.specularColorMap&&(m.specularColorMap.value=f.specularColorMap,e(f.specularColorMap,m.specularColorMapTransform)),f.specularIntensityMap&&(m.specularIntensityMap.value=f.specularIntensityMap,e(f.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,f){f.matcap&&(m.matcap.value=f.matcap)}function x(m,f){let v=t.get(f).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function dx(i,t,e,n){let s={},r={};function o(v,M){let w=M.program;n.uniformBlockBinding(v,w,s[v.id])}function a(v,M){let w=s[v.id];w===void 0&&(g(v),w=c(v),s[v.id]=w,v.addEventListener("dispose",m));let B=M.program;n.updateUBOMapping(v,B);let _=t.render.frame;r[v.id]!==_&&(l(v),r[v.id]=_)}function c(v){let M=i.createBuffer(),w=v.__size,B=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,M),i.bufferData(i.UNIFORM_BUFFER,w,B),i.bindBuffer(i.UNIFORM_BUFFER,null),M}function l(v){let M=s[v.id],w=v.uniforms,B=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,M);for(let _=0,A=w.length;_<A;_++){let y=w[_];if(Array.isArray(y))for(let b=0,E=y.length;b<E;b++)h(y[b],_,b,B);else h(y,_,0,B)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(v,M,w,B){if(u(v,M,w,B)===!0){let _=v.__offset,A=v.value;if(Array.isArray(A)){let y=0;for(let b=0;b<A.length;b++){let E=A[b],R=x(E,!0);d(E,v.__data,y),y+=R.storage/Float32Array.BYTES_PER_ELEMENT}}else d(A,v.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,_,v.__data)}}function d(v,M,w){typeof v=="number"||typeof v=="boolean"?M[w]=v:v.isMatrix3?(M[w]=v.elements[0],M[w+1]=v.elements[1],M[w+2]=v.elements[2],M[w+3]=0,M[w+4]=v.elements[3],M[w+5]=v.elements[4],M[w+6]=v.elements[5],M[w+7]=0,M[w+8]=v.elements[6],M[w+9]=v.elements[7],M[w+10]=v.elements[8],M[w+11]=0):ArrayBuffer.isView(v)?M.set(v.subarray(0,M.length-w),w):v.toArray(M,w)}function u(v,M,w,B){let _=v.value,A=M+"_"+w;if(Array.isArray(_)){B[A]===void 0&&(B[A]=[]);let y=B[A],b=!1;for(let E=0;E<_.length;E++)p(_[E],y,E)===!0&&(b=!0);return b}return p(_,B,A)}function p(v,M,w){if(M[w]===void 0)return typeof v=="number"||typeof v=="boolean"?M[w]=v:ArrayBuffer.isView(v)?M[w]=v.slice():M[w]=v.clone(),!0;{let B=M[w];if(typeof v=="number"||typeof v=="boolean"){if(B!==v)return M[w]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(B.equals(v)===!1)return B.copy(v),!0}}return!1}function g(v){let M=v.uniforms,w=0,B=16;for(let A=0,y=M.length;A<y;A++){let b=Array.isArray(M[A])?M[A]:[M[A]];for(let E=0,R=b.length;E<R;E++){let I=b[E],C=Array.isArray(I.value)?I.value:[I.value],D=Array.isArray(M[A])||Array.isArray(I.value),L=w;for(let U=0,q=C.length;U<q;U++){let G=C[U],Q=x(G,D),j=w%B,H=j%Q.boundary,K=j+H;w+=H,K!==0&&B-K<Q.storage&&(w+=B-K),U===0&&(L=w),w+=Q.storage}let V=I.type==="int"?Int32Array:I.type==="uint"?Uint32Array:Float32Array;I.__data=new V((w-L)/Float32Array.BYTES_PER_ELEMENT),I.__offset=L}}let _=w%B;return _>0&&(w+=B-_),v.__size=w,v.__cache={},this}function x(v,M){let w={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(w.boundary=4,w.storage=4):v.isVector2?(w.boundary=8,w.storage=8):v.isVector3||v.isColor?(w.boundary=16,w.storage=12):v.isVector4?(w.boundary=16,w.storage=16):v.isMatrix3?(w.boundary=16,w.storage=48):v.isMatrix4?(w.boundary=16,w.storage=64):v.isTexture?Jt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(w.boundary=16,w.storage=v.byteLength):Jt("WebGLRenderer: Unsupported uniform value type.",v),M===!0&&(w.boundary=16,w.storage=Math.ceil(w.storage/16)*16),w}function m(v){let M=v.target;M.removeEventListener("dispose",m),i.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function f(){for(let v in s)i.deleteBuffer(s[v]);s={},r={}}return{bind:o,update:a,dispose:f}}var fx=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),mi=null;function px(){return mi===null&&(mi=new Ks(fx,16,16,Ki,In),mi.name="DFG_LUT",mi.minFilter=fn,mi.magFilter=fn,mi.wrapS=ai,mi.wrapT=ai,mi.generateMipmaps=!1,mi.needsUpdate=!0),mi}var Yl=class{constructor(t={}){let{canvas:e=Qd(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1,outputBufferType:p=yn}=t;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=o;let x=p,m=new Set([ll,al,ol]),f=new Set([yn,Dn,ur,xs,il,sl]),v=new Uint32Array(4),M=new Int32Array(4),w={textures:[],min:[],max:[],resolution:[],intensity:[]},B=null,_=null,A=[],y=[],b=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=fi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let E=this,R=!1,I=null,C=null,D=null,L=null;this._outputColorSpace=Re;let V=0,U=0,q=null,G=-1,Q=null,j=new ve,H=new ve,K=null,O=new Lt(0),rt=0,ct=e.width,ht=e.height,ot=1,At=null,Tt=null,xt=new ve(0,0,ct,ht),bt=new ve(0,0,ct,ht),kt=!1,Z=new Qi,nt=new Ua,lt=!1,Mt=!1,pt=new ie,Wt=new N,It=new ve,Zt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Nt=!1;function Ut(){return q===null?ot:1}let k=n;function me(T,z){return e.getContext(T,z)}let te,pe,gt,Te,jt,ne,P,S,W,ut,st,wt,_t,tt,et,yt,Gt,F,$,dt,vt,St,Ct;try{let T={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",ae,!1),e.addEventListener("webglcontextrestored",Ht,!1),e.addEventListener("webglcontextcreationerror",Pt,!1),k===null){let z="webgl2";if(k=me(z,T),k===null)throw me(z)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}$t()}catch(T){throw e.removeEventListener("webglcontextlost",ae,!1),e.removeEventListener("webglcontextrestored",Ht,!1),e.removeEventListener("webglcontextcreationerror",Pt,!1),Kt("WebGLRenderer: "+T.message),T}function $t(){te=new EA(k),te.init(),vt=new ax(k,te),pe=new pA(k,te,t,vt),gt=new rx(k,te),pe.reversedDepthBuffer&&u&&gt.buffers.depth.setReversed(!0),C=k.createFramebuffer(),D=k.createFramebuffer(),L=k.createFramebuffer(),Te=new TA(k),jt=new Wv,ne=new ox(k,te,gt,jt,pe,vt,Te),P=new BA(E),S=new Sm(k),St=new dA(k,S),W=new bA(k,S,Te,St),ut=new PA(k,W,S,St,Te),F=new CA(k,pe,ne),et=new mA(jt),st=new Vv(E,P,te,pe,St,et),wt=new ux(E,jt),_t=new Xv,tt=new $v(te),Gt=new uA(E,P,gt,ut,g,c),yt=new sx(E,ut,pe),Ct=new dx(k,Te,pe,gt),$=new fA(k,te,Te),dt=new SA(k,te,Te),Te.programs=st.programs,E.capabilities=pe,E.extensions=te,E.properties=jt,E.renderLists=_t,E.shadowMap=yt,E.state=gt,E.info=Te}x!==yn&&(b=new DA(x,e.width,e.height,a,s,r));let ft=new Vh(E,k);this.xr=ft,this.getContext=function(){return k},this.getContextAttributes=function(){return k.getContextAttributes()},this.forceContextLoss=function(){let T=te.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=te.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return ot},this.setPixelRatio=function(T){T===void 0||T===ot||(ot=T,this.setSize(ct,ht,!1))},this.getSize=function(T){return T.set(ct,ht)},this.setSize=function(T,z,J=!0){if(ft.isPresenting){Jt("WebGLRenderer: Can't change size while VR device is presenting.");return}ct=T,ht=z,e.width=Math.floor(T*ot),e.height=Math.floor(z*ot),J===!0&&(e.style.width=T+"px",e.style.height=z+"px"),b!==null&&b.setSize(e.width,e.height),this.setViewport(0,0,T,z)},this.getDrawingBufferSize=function(T){return T.set(ct*ot,ht*ot).floor()},this.setDrawingBufferSize=function(T,z,J){ct=T,ht=z,ot=J,e.width=Math.floor(T*J),e.height=Math.floor(z*J),b!==null&&b.setSize(e.width,e.height),this.setViewport(0,0,T,z)},this.setEffects=function(T){if(x===yn){Kt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(T){for(let z=0;z<T.length;z++)if(T[z].isOutputPass===!0){Jt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}b.setEffects(T||[])},this.getCurrentViewport=function(T){return T.copy(j)},this.getViewport=function(T){return T.copy(xt)},this.setViewport=function(T,z,J,Y){T.isVector4?xt.set(T.x,T.y,T.z,T.w):xt.set(T,z,J,Y),gt.viewport(j.copy(xt).multiplyScalar(Ut()).round())},this.getScissor=function(T){return T.copy(bt)},this.setScissor=function(T,z,J,Y){T.isVector4?bt.set(T.x,T.y,T.z,T.w):bt.set(T,z,J,Y),gt.scissor(H.copy(bt).multiplyScalar(Ut()).round())},this.getScissorTest=function(){return kt},this.setScissorTest=function(T){gt.setScissorTest(kt=T)},this.setOpaqueSort=function(T){At=T},this.setTransparentSort=function(T){Tt=T},this.getClearColor=function(T){return T.copy(Gt.getClearColor())},this.setClearColor=function(){Gt.setClearColor(...arguments)},this.getClearAlpha=function(){return Gt.getClearAlpha()},this.setClearAlpha=function(){Gt.setClearAlpha(...arguments)},this.clear=function(T=!0,z=!0,J=!0){let Y=0;if(T){let X=!1;if(q!==null){let Bt=q.texture.format;X=m.has(Bt)}if(X){let Bt=q.texture.type,Ot=f.has(Bt),Et=Gt.getClearColor(),Dt=Gt.getClearAlpha(),Yt=Et.r,ee=Et.g,de=Et.b;Ot?(v[0]=Yt,v[1]=ee,v[2]=de,v[3]=Dt,k.clearBufferuiv(k.COLOR,0,v)):(M[0]=Yt,M[1]=ee,M[2]=de,M[3]=Dt,k.clearBufferiv(k.COLOR,0,M))}else Y|=k.COLOR_BUFFER_BIT}z&&(Y|=k.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),J&&(Y|=k.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Y!==0&&k.clear(Y)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(T){T.setRenderer(this),I=T},this.dispose=function(){e.removeEventListener("webglcontextlost",ae,!1),e.removeEventListener("webglcontextrestored",Ht,!1),e.removeEventListener("webglcontextcreationerror",Pt,!1),b!==null&&b.dispose(),Gt.dispose(),_t.dispose(),tt.dispose(),ne.dispose(),jt.dispose(),P.dispose(),ut.dispose(),W.dispose(),St.dispose(),Ct.dispose(),st.dispose(),ft.dispose(),ft.removeEventListener("sessionstart",hu),ft.removeEventListener("sessionend",uu),ns.stop()};function ae(T){T.preventDefault(),Qr("WebGLRenderer: Context Lost."),R=!0}function Ht(){Qr("WebGLRenderer: Context Restored."),R=!1;let T=Te.autoReset,z=yt.enabled,J=yt.autoUpdate,Y=yt.needsUpdate,X=yt.type;$t(),Te.autoReset=T,yt.enabled=z,yt.autoUpdate=J,yt.needsUpdate=Y,yt.type=X}function Pt(T){Kt("WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function le(T){let z=T.target;z.removeEventListener("dispose",le),Ve(z)}function Ve(T){Vn(T),jt.remove(T)}function Vn(T){let z=jt.get(T).programs;z!==void 0&&(z.forEach(function(J){st.releaseProgram(J)}),(T.isShaderMaterial||T.isNodeMaterial)&&st.releaseShaderCache(T))}this.renderBufferDirect=function(T,z,J,Y,X,Bt){z===null&&(z=Zt);let Ot=X.isMesh&&X.matrixWorld.determinantAffine()<0,Et=up(T,z,J,Y,X);gt.setMaterial(Y,Ot);let Dt=J.index,Yt=1;if(Y.wireframe===!0){if(Dt=W.getWireframeAttribute(J),Dt===void 0)return;Yt=2}let ee=J.drawRange,de=J.attributes.position,Qt=ee.start*Yt,ue=(ee.start+ee.count)*Yt;Bt!==null&&(Qt=Math.max(Qt,Bt.start*Yt),ue=Math.min(ue,(Bt.start+Bt.count)*Yt)),Dt!==null?(Qt=Math.max(Qt,0),ue=Math.min(ue,Dt.count)):de!=null&&(Qt=Math.max(Qt,0),ue=Math.min(ue,de.count));let Ne=ue-Qt;if(Ne<0||Ne===1/0)return;St.setup(X,Y,Et,J,Dt);let Se,_e=$;if(Dt!==null&&(Se=S.get(Dt),_e=dt,_e.setIndex(Se)),X.isMesh)Y.wireframe===!0?(gt.setLineWidth(Y.wireframeLinewidth*Ut()),_e.setMode(k.LINES)):_e.setMode(k.TRIANGLES);else if(X.isLine){let nn=Y.linewidth;nn===void 0&&(nn=1),gt.setLineWidth(nn*Ut()),X.isLineSegments?_e.setMode(k.LINES):X.isLineLoop?_e.setMode(k.LINE_LOOP):_e.setMode(k.LINE_STRIP)}else X.isPoints?_e.setMode(k.POINTS):X.isSprite&&_e.setMode(k.TRIANGLES);if(X.isBatchedMesh)if(te.get("WEBGL_multi_draw"))_e.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{let nn=X._multiDrawStarts,zt=X._multiDrawCounts,un=X._multiDrawCount,xe=Dt?S.get(Dt).bytesPerElement:1,is=jt.get(Y).currentProgram.getUniforms();for(let sn=0;sn<un;sn++)is.setValue(k,"_gl_DrawID",sn),_e.render(nn[sn]/xe,zt[sn])}else if(X.isInstancedMesh)_e.renderInstances(Qt,Ne,X.count);else if(J.isInstancedBufferGeometry){let nn=J._maxInstanceCount!==void 0?J._maxInstanceCount:1/0,zt=Math.min(J.instanceCount,nn);_e.renderInstances(Qt,Ne,zt)}else _e.render(Qt,Ne)};function cu(T,z,J,Y){I!==null&&T.isNodeMaterial&&I.setObject(Y,T),lt===!0&&et.setState(T,J,!1),T.transparent===!0&&T.side===De&&T.forceSinglePass===!1?(T.side=$e,T.needsUpdate=!0,Br(T,z,Y),T.side=Zi,T.needsUpdate=!0,Br(T,z,Y),T.side=De):Br(T,z,Y)}this.compile=function(T,z,J=null){J===null&&(J=T),I!==null&&I.renderStart(T,z,J),_=tt.get(J),_.init(z),y.push(_),J.traverseVisible(function(X){X.isLight&&X.layers.test(z.layers)&&(_.pushLight(X),X.castShadow&&_.pushShadow(X))}),T!==J&&T.traverseVisible(function(X){X.isLight&&X.layers.test(z.layers)&&(_.pushLight(X),X.castShadow&&_.pushShadow(X))}),_.setupLights(),I!==null&&I.updateLights(_.state.lightsArray),Mt=this.localClippingEnabled,lt=et.init(this.clippingPlanes,Mt),lt===!0&&et.setGlobalState(this.clippingPlanes,z),I!==null&&yt.render(_.state.shadowsArray,J,z);let Y=new Set;return T.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;let Bt=X.material;if(Bt)if(Array.isArray(Bt))for(let Ot=0;Ot<Bt.length;Ot++){let Et=Bt[Ot];cu(Et,J,z,X),Y.add(Et)}else cu(Bt,J,z,X),Y.add(Bt)}),_=y.pop(),I!==null&&I.renderEnd(),Y},this.compileAsync=function(T,z,J=null){let Y=this.compile(T,z,J);return new Promise(X=>{function Bt(){if(Y.forEach(function(Ot){let Dt=jt.get(Ot).currentProgram;(Dt===void 0||Dt.isReady())&&Y.delete(Ot)}),Y.size===0){X(T);return}setTimeout(Bt,10)}te.get("KHR_parallel_shader_compile")!==null?Bt():setTimeout(Bt,10)})};let fc=null;function cp(T){fc&&fc(T)}function hu(){ns.stop()}function uu(){ns.start()}let ns=new Ef;ns.setAnimationLoop(cp),typeof self<"u"&&ns.setContext(self),this.setAnimationLoop=function(T){fc=T,ft.setAnimationLoop(T),T===null?ns.stop():ns.start()},ft.addEventListener("sessionstart",hu),ft.addEventListener("sessionend",uu),this.render=function(T,z){if(z!==void 0&&z.isCamera!==!0){Kt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;I!==null&&I.renderStart(T,z);let J=ft.enabled===!0&&ft.isPresenting===!0,Y=b!==null&&(q===null||J)&&b.begin(E,q);if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),z.parent===null&&z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),ft.enabled===!0&&ft.isPresenting===!0&&(b===null||b.isCompositing()===!1)&&(ft.cameraAutoUpdate===!0&&ft.updateCamera(z),z=ft.getCamera()),T.isScene===!0&&T.onBeforeRender(E,T,z,q),_=tt.get(T,y.length),_.init(z),_.state.textureUnits=ne.getTextureUnits(),y.push(_),pt.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),z.isArrayCamera?nt.setFromArrayCamera(z):Z.setFromProjectionMatrix(pt,Nn,z.reversedDepth),Mt=this.localClippingEnabled,lt=et.init(this.clippingPlanes,Mt),B=_t.get(T,A.length),B.init(),A.push(B),this.info.render.frame++,ft.enabled===!0&&ft.isPresenting===!0){let Ot=E.xr.getDepthSensingMesh();Ot!==null&&pc(Ot,z,-1/0,E.sortObjects)}pc(T,z,0,E.sortObjects),B.finish(),I!==null&&I.updateLights(_.state.lightsArray),E.sortObjects===!0&&B.sort(At,Tt),Nt=ft.enabled===!1||ft.isPresenting===!1||ft.hasDepthSensing()===!1,Nt&&Gt.addToRenderList(B,T),this.info.autoReset===!0&&this.info.reset(),lt===!0&&et.beginShadows();let X=_.state.shadowsArray;if(yt.render(X,T,z),lt===!0&&et.endShadows(),(Y&&b.hasRenderPass())===!1){let Ot=B.opaque,Et=B.transmissive;if(_.setupLights(),z.isArrayCamera){let Dt=z.cameras;if(Et.length>0)for(let Yt=0,ee=Dt.length;Yt<ee;Yt++){let de=Dt[Yt];fu(Ot,Et,T,de)}Nt&&Gt.render(T);for(let Yt=0,ee=Dt.length;Yt<ee;Yt++){let de=Dt[Yt];du(B,T,de,de.viewport)}}else Et.length>0&&fu(Ot,Et,T,z),Nt&&Gt.render(T),du(B,T,z)}q!==null&&U===0&&(ne.updateMultisampleRenderTarget(q),ne.updateRenderTargetMipmap(q)),Y&&b.end(E),T.isScene===!0&&T.onAfterRender(E,T,z),St.resetDefaultState(),G=-1,Q=null,y.pop(),y.length>0?(_=y[y.length-1],ne.setTextureUnits(_.state.textureUnits),lt===!0&&et.setGlobalState(E.clippingPlanes,_.state.camera)):_=null,A.pop(),A.length>0?B=A[A.length-1]:B=null,I!==null&&I.renderEnd()};function pc(T,z,J,Y){if(T.visible===!1)return;if(T.layers.test(z.layers)){if(T.isGroup)J=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(z);else if(T.isLight)_.pushLight(T),T.castShadow&&_.pushShadow(T);else if(T.isSprite){let Ot=z.isArrayCamera?nt:Z;if(!T.frustumCulled||T.intersectsFrustum(Ot)){Y&&It.setFromMatrixPosition(T.matrixWorld).applyMatrix4(pt);let Et=ut.update(T),Dt=T.material;Dt.visible&&B.push(T,Et,Dt,J,It.z,null,z)}}else if(T.isMesh||T.isLine||T.isPoints){let Ot=z.isArrayCamera?nt:Z;if(!T.frustumCulled||T.intersectsFrustum(Ot)){let Et=ut.update(T),Dt=T.material;if(Y&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),It.copy(T.boundingSphere.center)):(Et.boundingSphere===null&&Et.computeBoundingSphere(),It.copy(Et.boundingSphere.center)),It.applyMatrix4(T.matrixWorld).applyMatrix4(pt)),Array.isArray(Dt)){let Yt=Et.groups;for(let ee=0,de=Yt.length;ee<de;ee++){let Qt=Yt[ee],ue=Dt[Qt.materialIndex];ue&&ue.visible&&B.push(T,Et,ue,J,It.z,Qt,z)}}else Dt.visible&&B.push(T,Et,Dt,J,It.z,null,z)}}}let Bt=T.children;for(let Ot=0,Et=Bt.length;Ot<Et;Ot++)pc(Bt[Ot],z,J,Y)}function du(T,z,J,Y){let{opaque:X,transmissive:Bt,transparent:Ot}=T;_.setupLightsView(J),lt===!0&&et.setGlobalState(E.clippingPlanes,J),Y&&gt.viewport(j.copy(Y)),X.length>0&&No(X,z,J),Bt.length>0&&No(Bt,z,J),Ot.length>0&&No(Ot,z,J),gt.buffers.depth.setTest(!0),gt.buffers.depth.setMask(!0),gt.buffers.color.setMask(!0),gt.setPolygonOffset(!1)}function fu(T,z,J,Y){if((J.isScene===!0?J.overrideMaterial:null)!==null)return;if(_.state.transmissionRenderTarget[Y.id]===void 0){let Qt=te.has("EXT_color_buffer_half_float")||te.has("EXT_color_buffer_float");_.state.transmissionRenderTarget[Y.id]=new pn(1,1,{generateMipmaps:!0,type:Qt?In:yn,minFilter:vs,samples:Math.max(4,pe.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:fe.workingColorSpace})}let Bt=_.state.transmissionRenderTarget[Y.id],Ot=Y.viewport||j;Bt.setSize(Ot.z*E.transmissionResolutionScale,Ot.w*E.transmissionResolutionScale);let Et=E.getRenderTarget(),Dt=E.getActiveCubeFace(),Yt=E.getActiveMipmapLevel();E.setRenderTarget(Bt),E.getClearColor(O),rt=E.getClearAlpha(),rt<1&&E.setClearColor(16777215,.5),E.clear(),Nt&&Gt.render(J);let ee=E.toneMapping;E.toneMapping=fi;let de=Y.viewport;if(Y.viewport!==void 0&&(Y.viewport=void 0),_.setupLightsView(Y),lt===!0&&et.setGlobalState(E.clippingPlanes,Y),No(T,J,Y),ne.updateMultisampleRenderTarget(Bt),ne.updateRenderTargetMipmap(Bt),te.has("WEBGL_multisampled_render_to_texture")===!1){let Qt=!1;for(let ue=0,Ne=z.length;ue<Ne;ue++){let Se=z[ue],{object:_e,geometry:nn,material:zt,group:un}=Se;if(zt.side===De&&_e.layers.test(Y.layers)){let xe=zt.side;zt.side=$e,zt.needsUpdate=!0,pu(_e,J,Y,nn,zt,un),zt.side=xe,zt.needsUpdate=!0,Qt=!0}}Qt===!0&&(ne.updateMultisampleRenderTarget(Bt),ne.updateRenderTargetMipmap(Bt))}E.setRenderTarget(Et,Dt,Yt),E.setClearColor(O,rt),de!==void 0&&(Y.viewport=de),E.toneMapping=ee}function No(T,z,J){let Y=z.isScene===!0?z.overrideMaterial:null;for(let X=0,Bt=T.length;X<Bt;X++){let Ot=T[X],{object:Et,geometry:Dt,group:Yt}=Ot,ee=Ot.material;ee.allowOverride===!0&&Y!==null&&(ee=Y),Et.layers.test(J.layers)&&pu(Et,z,J,Dt,ee,Yt)}}function pu(T,z,J,Y,X,Bt){I!==null&&X.isNodeMaterial&&I.setObject(T,X),T.onBeforeRender(E,z,J,Y,X,Bt),T.modelViewMatrix.multiplyMatrices(J.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),X.onBeforeRender(E,z,J,Y,T,Bt),X.transparent===!0&&X.side===De&&X.forceSinglePass===!1?(X.side=$e,X.needsUpdate=!0,E.renderBufferDirect(J,z,Y,X,T,Bt),X.side=Zi,X.needsUpdate=!0,E.renderBufferDirect(J,z,Y,X,T,Bt),X.side=De):E.renderBufferDirect(J,z,Y,X,T,Bt),T.onAfterRender(E,z,J,Y,X,Bt)}function mu(T){let z=0;for(let J of T)J.texture!==null&&z++;return z}function Br(T,z,J){z.isScene!==!0&&(z=Zt);let Y=jt.get(T),X=_.state.lights,Bt=_.state.shadowsArray,Ot=X.state.version,Et=st.getParameters(T,X.state,Bt,z,J,_.state.lightProbeGridArray),Dt=st.getProgramCacheKey(Et),Yt=Y.programs;Y.environment=T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial?z.environment:null,Y.fog=z.fog;let ee=T.isMeshStandardMaterial||T.isMeshLambertMaterial&&!T.envMap||T.isMeshPhongMaterial&&!T.envMap;Y.envMap=P.get(T.envMap||Y.environment,ee),Y.envMapRotation=Y.environment!==null&&T.envMap===null?z.environmentRotation:T.envMapRotation,Yt===void 0&&(T.addEventListener("dispose",le),Yt=new Map,Y.programs=Yt,Y.programVariants=new Map);let de=Yt.get(Dt);if(de!==void 0){if(Y.currentProgram===de&&Y.lightsStateVersion===Ot)return Au(T,Et),de}else Et.uniforms=st.getUniforms(T),I!==null&&T.isNodeMaterial&&I.build(T,J,Et),T.onBeforeCompile(Et,E),de=st.acquireProgram(Et,Dt),Yt.set(Dt,de),Y.uniforms=Et.uniforms;let Qt=Y.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Qt.clippingPlanes=et.uniform),Au(T,Et),Y.needsLights=fp(T),Y.lightsStateVersion=Ot,Y.needsLights&&(Qt.ambientLightColor.value=X.state.ambient,Qt.sunLights.value=X.state.sun,Qt.sunLightShadows.value=X.state.sunShadow,Qt.directionalLights.value=X.state.directional,Qt.directionalLightShadows.value=X.state.directionalShadow,Qt.spotLights.value=X.state.spot,Qt.spotLightShadows.value=X.state.spotShadow,Qt.rectAreaLights.value=X.state.rectArea,Qt.ltc_1.value=X.state.rectAreaLTC1,Qt.ltc_2.value=X.state.rectAreaLTC2,Qt.pointLights.value=X.state.point,Qt.pointLightShadows.value=X.state.pointShadow,Qt.hemisphereLights.value=X.state.hemi,Qt.sunShadowMatrix.value=X.state.sunShadowMatrix,Qt.sunShadowCascade.value=X.state.sunShadowCascade,Qt.directionalShadowMatrix.value=X.state.directionalShadowMatrix,Qt.spotLightMatrix.value=X.state.spotLightMatrix,Qt.spotLightMap.value=X.state.spotLightMap,Qt.pointShadowMatrix.value=X.state.pointShadowMatrix),Y.numLightProbeGrids=mu(_.state.lightProbeGridArray),Y.currentProgram=de,Y.uniformsList=null,de}function hp(T,z,J,Y,X){let Bt=jt.get(T),Ot=Bt.currentProgram.id+","+Y+","+X,Et=Bt.programVariants.get(Ot);return Et===void 0?(Et=Br(T,z,J),Bt.programVariants.set(Ot,Et)):(Bt.currentProgram=Et,Bt.uniformsList=null,Bt.outputColorSpace=Y,Bt.toneMapping=X),Et}function gu(T){if(T.uniformsList===null){let z=T.currentProgram.getUniforms();T.uniformsList=dr.seqWithValue(z.seq,T.uniforms)}return T.uniformsList}function Au(T,z){let J=jt.get(T);J.outputColorSpace=z.outputColorSpace,J.batching=z.batching,J.batchingColor=z.batchingColor,J.instancing=z.instancing,J.instancingColor=z.instancingColor,J.instancingMorph=z.instancingMorph,J.skinning=z.skinning,J.morphTargets=z.morphTargets,J.morphNormals=z.morphNormals,J.morphColors=z.morphColors,J.morphTargetsCount=z.morphTargetsCount,J.numClippingPlanes=z.numClippingPlanes,J.numIntersection=z.numClipIntersection,J.vertexAlphas=z.vertexAlphas,J.vertexTangents=z.vertexTangents,J.toneMapping=z.toneMapping}function up(T,z,J,Y,X){z.isScene!==!0&&(z=Zt),ne.resetTextureUnits();let Bt=z.fog,Ot=Y.isMeshStandardMaterial||Y.isMeshLambertMaterial||Y.isMeshPhongMaterial?z.environment:null,Et=q===null?E.outputColorSpace:q.isXRRenderTarget===!0?q.texture.colorSpace:fe.workingColorSpace,Dt=Y.isMeshStandardMaterial||Y.isMeshLambertMaterial&&!Y.envMap||Y.isMeshPhongMaterial&&!Y.envMap,Yt=P.get(Y.envMap||Ot,Dt),ee=Y.vertexColors===!0&&!!J.attributes.color&&J.attributes.color.itemSize===4,de=!!J.attributes.tangent&&(!!Y.normalMap||Y.anisotropy>0),Qt=!!J.morphAttributes.position,ue=!!J.morphAttributes.normal,Ne=!!J.morphAttributes.color,Se=fi;Y.toneMapped&&(q===null||q.isXRRenderTarget===!0)&&(Se=E.toneMapping);let _e=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,nn=_e!==void 0?_e.length:0,zt=jt.get(Y),un=_.state.lights;if(lt===!0&&(Mt===!0||T!==Q)){let Ce=T===Q&&Y.id===G;et.setState(Y,T,Ce)}let xe=!1,is=!1;Y.version===zt.__version?zt.needsLights&&zt.lightsStateVersion!==un.state.version||X.isBatchedMesh&&zt.batching===!1||!X.isBatchedMesh&&zt.batching===!0||X.isBatchedMesh&&zt.batchingColor===!0&&X._colorsTexture===null||X.isBatchedMesh&&zt.batchingColor===!1&&X._colorsTexture!==null||X.isInstancedMesh&&zt.instancing===!1||!X.isInstancedMesh&&zt.instancing===!0||X.isSkinnedMesh&&zt.skinning===!1||!X.isSkinnedMesh&&zt.skinning===!0||X.isInstancedMesh&&zt.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&zt.instancingColor===!1&&X.instanceColor!==null||X.isInstancedMesh&&zt.instancingMorph===!0&&X.morphTexture===null||X.isInstancedMesh&&zt.instancingMorph===!1&&X.morphTexture!==null||zt.envMap!==Yt||Y.fog===!0&&zt.fog!==Bt||zt.numClippingPlanes!==void 0&&(zt.numClippingPlanes!==et.numPlanes||zt.numIntersection!==et.numIntersection)||zt.vertexAlphas!==ee||zt.vertexTangents!==de||zt.morphTargets!==Qt||zt.morphNormals!==ue||zt.morphColors!==Ne||zt.morphTargetsCount!==nn||zt.numLightProbeGrids!==mu(_.state.lightProbeGridArray)?xe=!0:(zt.outputColorSpace!==Et||zt.toneMapping!==Se)&&(is=!0):(xe=!0,zt.__version=Y.version);let sn=zt.currentProgram;(xe===!0||is===!0)&&(sn=is===!0?hp(Y,z,X,Et,Se):Br(Y,z,X),I&&Y.isNodeMaterial&&I.onUpdateProgram(Y,sn,zt));let Go=!1,Fi=!1,ss=!1,ge=sn.getUniforms(),je=zt.uniforms;if(gt.useProgram(sn.program)&&(Go=!0,Fi=!0,ss=!0),Y.id!==G&&(G=Y.id,Fi=!0),Go||Q!==T){gt.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),ge.setValue(k,"projectionMatrix",T.projectionMatrix),ge.setValue(k,"viewMatrix",T.matrixWorldInverse);let Xe=ge.map.cameraPosition;Xe!==void 0&&Xe.setValue(k,Wt.setFromMatrixPosition(T.matrixWorld)),pe.logarithmicDepthBuffer&&ge.setValue(k,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(Y.isMeshPhongMaterial||Y.isMeshToonMaterial||Y.isMeshLambertMaterial||Y.isMeshBasicMaterial||Y.isMeshStandardMaterial||Y.isShaderMaterial)&&ge.setValue(k,"isOrthographic",T.isOrthographicCamera===!0),Q!==T&&(Q=T,Fi=!0,ss=!0)}if(zt.needsLights&&(un.state.sunShadowMap.length>0&&ge.setValue(k,"sunShadowMap",un.state.sunShadowMap,ne),un.state.directionalShadowMap.length>0&&ge.setValue(k,"directionalShadowMap",un.state.directionalShadowMap,ne),un.state.spotShadowMap.length>0&&ge.setValue(k,"spotShadowMap",un.state.spotShadowMap,ne),un.state.pointShadowMap.length>0&&ge.setValue(k,"pointShadowMap",un.state.pointShadowMap,ne)),X.isSkinnedMesh){ge.setOptional(k,X,"bindMatrix"),ge.setOptional(k,X,"bindMatrixInverse");let Ce=X.skeleton;Ce&&(Ce.boneTexture===null&&Ce.computeBoneTexture(),ge.setValue(k,"boneTexture",Ce.boneTexture,ne))}X.isBatchedMesh&&(ge.setOptional(k,X,"batchingTexture"),ge.setValue(k,"batchingTexture",X._matricesTexture,ne),ge.setOptional(k,X,"batchingIdTexture"),ge.setValue(k,"batchingIdTexture",X._indirectTexture,ne),ge.setOptional(k,X,"batchingColorTexture"),X._colorsTexture!==null&&ge.setValue(k,"batchingColorTexture",X._colorsTexture,ne));let Wn=J.morphAttributes;if((Wn.position!==void 0||Wn.normal!==void 0||Wn.color!==void 0)&&F.update(X,J,sn),(Fi||zt.receiveShadow!==X.receiveShadow)&&(zt.receiveShadow=X.receiveShadow,ge.setValue(k,"receiveShadow",X.receiveShadow)),(Y.isMeshStandardMaterial||Y.isMeshLambertMaterial||Y.isMeshPhongMaterial)&&Y.envMap===null&&z.environment!==null&&(je.envMapIntensity.value=z.environmentIntensity),je.dfgLUT!==void 0&&(je.dfgLUT.value=px()),Fi){if(ge.setValue(k,"toneMappingExposure",E.toneMappingExposure),zt.needsLights&&dp(je,ss),Bt&&Y.fog===!0&&wt.refreshFogUniforms(je,Bt),wt.refreshMaterialUniforms(je,Y,ot,ht,_.state.transmissionRenderTarget[T.id]),zt.needsLights&&zt.numLightProbeGrids>0){let Ce=w,Xe=0;for(let si of _.state.lightProbeGridArray)si.texture!==null&&(Ce.textures[Xe]=si.texture,Ce.min[Xe]=si.boundingBox.min,Ce.max[Xe]=si.boundingBox.max,Ce.resolution[Xe]=si.resolution,Ce.intensity[Xe]=si.intensity,Xe++);for(let si in Ce)Ce[si].length=Xe;je.probesSH.value=Ce.textures,je.probesMin.value=Ce.min,je.probesMax.value=Ce.max,je.probesResolution.value=Ce.resolution,je.probesIntensity.value=Ce.intensity}dr.upload(k,gu(zt),je,ne)}if(Y.isShaderMaterial&&Y.uniformsNeedUpdate===!0&&(dr.upload(k,gu(zt),je,ne),Y.uniformsNeedUpdate=!1),Y.isSpriteMaterial&&ge.setValue(k,"center",X.center),ge.setValue(k,"modelViewMatrix",X.modelViewMatrix),ge.setValue(k,"normalMatrix",X.normalMatrix),ge.setValue(k,"modelMatrix",X.matrixWorld),Y.uniformsGroups!==void 0){let Ce=Y.uniformsGroups;for(let Xe=0,si=Ce.length;Xe<si;Xe++){let xu=Ce[Xe];Ct.update(xu,sn),Ct.bind(xu,sn)}}return sn}function dp(T,z){T.ambientLightColor.needsUpdate=z,T.sunLights.needsUpdate=z,T.sunLightShadows.needsUpdate=z,T.directionalLights.needsUpdate=z,T.directionalLightShadows.needsUpdate=z,T.pointLights.needsUpdate=z,T.pointLightShadows.needsUpdate=z,T.spotLights.needsUpdate=z,T.spotLightShadows.needsUpdate=z,T.rectAreaLights.needsUpdate=z,T.hemisphereLights.needsUpdate=z}function fp(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return V},this.getActiveMipmapLevel=function(){return U},this.getRenderTarget=function(){return q},this.setRenderTargetTextures=function(T,z,J){let Y=jt.get(T);Y.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,Y.__autoAllocateDepthBuffer===!1&&(Y.__useRenderToTexture=!1),jt.get(T.texture).__webglTexture=z,jt.get(T.depthTexture).__webglTexture=Y.__autoAllocateDepthBuffer?void 0:J,Y.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,z){let J=jt.get(T);J.__webglFramebuffer=z,J.__useDefaultFramebuffer=z===void 0},this.setRenderTarget=function(T,z=0,J=0){q=T,V=z,U=J;let Y=null,X=!1,Bt=!1;if(T){let Et=jt.get(T);if(Et.__useDefaultFramebuffer!==void 0){gt.bindFramebuffer(k.FRAMEBUFFER,Et.__webglFramebuffer),j.copy(T.viewport),H.copy(T.scissor),K=T.scissorTest,gt.viewport(j),gt.scissor(H),gt.setScissorTest(K),G=-1;return}else if(Et.__webglFramebuffer===void 0)ne.setupRenderTarget(T);else if(Et.__hasExternalTextures)ne.rebindTextures(T,jt.get(T.texture).__webglTexture,jt.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let ee=T.depthTexture;if(Et.__boundDepthTexture!==ee){if(ee!==null&&jt.has(ee)&&(T.width!==ee.image.width||T.height!==ee.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ne.setupDepthRenderbuffer(T)}}let Dt=T.texture;(Dt.isData3DTexture||Dt.isDataArrayTexture||Dt.isCompressedArrayTexture)&&(Bt=!0);let Yt=jt.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Yt[z])?Y=Yt[z][J]:Y=Yt[z],X=!0):T.samples>0&&ne.useMultisampledRTT(T)===!1?Y=jt.get(T).__webglMultisampledFramebuffer:Array.isArray(Yt)?Y=Yt[J]:Y=Yt,j.copy(T.viewport),H.copy(T.scissor),K=T.scissorTest}else j.copy(xt).multiplyScalar(ot).round(),H.copy(bt).multiplyScalar(ot).round(),K=kt;if(J!==0&&(Y=C),gt.bindFramebuffer(k.FRAMEBUFFER,Y)&&gt.drawBuffers(T,Y),gt.viewport(j),gt.scissor(H),gt.setScissorTest(K),X){let Et=jt.get(T.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_CUBE_MAP_POSITIVE_X+z,Et.__webglTexture,J)}else if(Bt){let Et=z;for(let Dt=0;Dt<T.textures.length;Dt++){let Yt=jt.get(T.textures[Dt]);k.framebufferTextureLayer(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0+Dt,Yt.__webglTexture,J,Et)}}else if(T!==null&&J!==0){let Et=jt.get(T.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,Et.__webglTexture,J)}G=-1};function vu(T){let z=jt.get(T);return(z.__readFormat!==T.format||z.__readType!==T.type)&&(z.__readFormat=T.format,z.__readType=T.type,z.__formatReadable=pe.textureFormatReadable(T.format),z.__typeReadable=pe.textureTypeReadable(T.type)),z}this.readRenderTargetPixels=function(T,z,J,Y,X,Bt,Ot,Et=0){if(!(T&&T.isWebGLRenderTarget)){Kt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Dt=jt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Ot!==void 0&&(Dt=Dt[Ot]),Array.isArray(Dt)&&(Dt=Dt[0]),Dt){let Yt=gt.getBoundFramebuffer(k.READ_FRAMEBUFFER);gt.bindFramebuffer(k.READ_FRAMEBUFFER,Dt);try{let ee=T.textures[Et],de=ee.format,Qt=ee.type;T.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+Et);let ue=vu(ee);if(ue.__formatReadable===!1){Kt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ue.__typeReadable===!1){Kt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}z>=0&&z<=T.width-Y&&J>=0&&J<=T.height-X&&k.readPixels(z,J,Y,X,vt.convert(de),vt.convert(Qt),Bt)}finally{gt.bindFramebuffer(k.READ_FRAMEBUFFER,Yt)}}},this.readRenderTargetPixelsAsync=async function(T,z,J,Y,X,Bt,Ot,Et=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Dt=jt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Ot!==void 0&&(Dt=Dt[Ot]),Array.isArray(Dt)&&(Dt=Dt[0]),Dt)if(z>=0&&z<=T.width-Y&&J>=0&&J<=T.height-X){let Yt=gt.getBoundFramebuffer(k.READ_FRAMEBUFFER);gt.bindFramebuffer(k.READ_FRAMEBUFFER,Dt);let ee=T.textures[Et],de=ee.format,Qt=ee.type;T.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+Et);let ue=vu(ee);if(ue.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ue.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ne=k.createBuffer();k.bindBuffer(k.PIXEL_PACK_BUFFER,Ne),k.bufferData(k.PIXEL_PACK_BUFFER,Bt.byteLength,k.STREAM_READ),k.readPixels(z,J,Y,X,vt.convert(de),vt.convert(Qt),0),k.bindBuffer(k.PIXEL_PACK_BUFFER,null),gt.bindFramebuffer(k.READ_FRAMEBUFFER,Yt);let Se=k.fenceSync(k.SYNC_GPU_COMMANDS_COMPLETE,0);return k.flush(),await Vd(k,Se,4),k.bindBuffer(k.PIXEL_PACK_BUFFER,Ne),k.getBufferSubData(k.PIXEL_PACK_BUFFER,0,Bt),k.bindBuffer(k.PIXEL_PACK_BUFFER,null),k.deleteBuffer(Ne),k.deleteSync(Se),Bt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,z=null,J=0){let Y=Math.pow(2,-J),X=Math.floor(T.image.width*Y),Bt=Math.floor(T.image.height*Y),Ot=z!==null?z.x:0,Et=z!==null?z.y:0;ne.setTexture2D(T,0),gt.activeTexture(k.TEXTURE0),k.copyTexSubImage2D(k.TEXTURE_2D,J,0,0,Ot,Et,X,Bt),gt.unbindTexture()},this.copyTextureToTexture=function(T,z,J=null,Y=null,X=0,Bt=0){let Ot,Et,Dt,Yt,ee,de,Qt,ue,Ne,Se=T.isCompressedTexture?T.mipmaps[Bt]:T.image;if(J!==null)Ot=J.max.x-J.min.x,Et=J.max.y-J.min.y,Dt=J.isBox3?J.max.z-J.min.z:1,Yt=J.min.x,ee=J.min.y,de=J.isBox3?J.min.z:0;else{let ge=Math.pow(2,-X);Ot=Math.floor(T.width*ge),Et=Math.floor(T.height*ge),T.isDataArrayTexture?Dt=Se.depth:T.isData3DTexture?Dt=Math.floor(Se.depth*ge):Dt=1,Yt=0,ee=0,de=0}Y!==null?(Qt=Y.x,ue=Y.y,Ne=Y.z):(Qt=0,ue=0,Ne=0);let _e=vt.convert(z.format),nn=vt.convert(z.type),zt;z.isData3DTexture?(ne.setTexture3D(z,0),zt=k.TEXTURE_3D):z.isDataArrayTexture||z.isCompressedArrayTexture?(ne.setTexture2DArray(z,0),zt=k.TEXTURE_2D_ARRAY):(ne.setTexture2D(z,0),zt=k.TEXTURE_2D),gt.activeTexture(k.TEXTURE0),gt.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,z.flipY),gt.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),gt.pixelStorei(k.UNPACK_ALIGNMENT,z.unpackAlignment);let un=gt.getParameter(k.UNPACK_ROW_LENGTH),xe=gt.getParameter(k.UNPACK_IMAGE_HEIGHT),is=gt.getParameter(k.UNPACK_SKIP_PIXELS),sn=gt.getParameter(k.UNPACK_SKIP_ROWS),Go=gt.getParameter(k.UNPACK_SKIP_IMAGES);gt.pixelStorei(k.UNPACK_ROW_LENGTH,Se.width),gt.pixelStorei(k.UNPACK_IMAGE_HEIGHT,Se.height),gt.pixelStorei(k.UNPACK_SKIP_PIXELS,Yt),gt.pixelStorei(k.UNPACK_SKIP_ROWS,ee),gt.pixelStorei(k.UNPACK_SKIP_IMAGES,de);let Fi=T.isDataArrayTexture||T.isData3DTexture,ss=z.isDataArrayTexture||z.isData3DTexture;if(T.isDepthTexture){let ge=jt.get(T),je=jt.get(z),Wn=jt.get(ge.__renderTarget),Ce=jt.get(je.__renderTarget);gt.bindFramebuffer(k.READ_FRAMEBUFFER,Wn.__webglFramebuffer),gt.bindFramebuffer(k.DRAW_FRAMEBUFFER,Ce.__webglFramebuffer);for(let Xe=0;Xe<Dt;Xe++)Fi&&(k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,jt.get(T).__webglTexture,X,de+Xe),k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,jt.get(z).__webglTexture,Bt,Ne+Xe)),k.blitFramebuffer(Yt,ee,Yt+Ot,ee+Et,Qt,ue,Qt+Ot,ue+Et,k.DEPTH_BUFFER_BIT,k.NEAREST);gt.bindFramebuffer(k.READ_FRAMEBUFFER,null),gt.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else if(X!==0||T.isRenderTargetTexture||jt.has(T)){let ge=jt.get(T),je=jt.get(z);gt.bindFramebuffer(k.READ_FRAMEBUFFER,D),gt.bindFramebuffer(k.DRAW_FRAMEBUFFER,L);for(let Wn=0;Wn<Dt;Wn++)Fi?k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,ge.__webglTexture,X,de+Wn):k.framebufferTexture2D(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,ge.__webglTexture,X),ss?k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,je.__webglTexture,Bt,Ne+Wn):k.framebufferTexture2D(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,je.__webglTexture,Bt),X!==0?k.blitFramebuffer(Yt,ee,Yt+Ot,ee+Et,Qt,ue,Qt+Ot,ue+Et,k.COLOR_BUFFER_BIT,k.NEAREST):ss?k.copyTexSubImage3D(zt,Bt,Qt,ue,Ne+Wn,Yt,ee,Ot,Et):k.copyTexSubImage2D(zt,Bt,Qt,ue,Yt,ee,Ot,Et);gt.bindFramebuffer(k.READ_FRAMEBUFFER,null),gt.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else ss?T.isDataTexture||T.isData3DTexture?k.texSubImage3D(zt,Bt,Qt,ue,Ne,Ot,Et,Dt,_e,nn,Se.data):z.isCompressedArrayTexture?k.compressedTexSubImage3D(zt,Bt,Qt,ue,Ne,Se.width,Se.height,Dt,_e,Se.data):k.texSubImage3D(zt,Bt,Qt,ue,Ne,Ot,Et,Dt,_e,nn,Se):T.isDataTexture?k.texSubImage2D(k.TEXTURE_2D,Bt,Qt,ue,Ot,Et,_e,nn,Se.data):T.isCompressedTexture?k.compressedTexSubImage2D(k.TEXTURE_2D,Bt,Qt,ue,Se.width,Se.height,_e,Se.data):k.texSubImage2D(k.TEXTURE_2D,Bt,Qt,ue,Ot,Et,_e,nn,Se);gt.pixelStorei(k.UNPACK_ROW_LENGTH,un),gt.pixelStorei(k.UNPACK_IMAGE_HEIGHT,xe),gt.pixelStorei(k.UNPACK_SKIP_PIXELS,is),gt.pixelStorei(k.UNPACK_SKIP_ROWS,sn),gt.pixelStorei(k.UNPACK_SKIP_IMAGES,Go),Bt===0&&z.generateMipmaps===!0&&z.mipmapsAutoUpdate===!0&&k.generateMipmap(zt),gt.unbindTexture()},this.initRenderTarget=function(T){jt.get(T).__webglFramebuffer===void 0&&ne.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?ne.setTextureCube(T,0):T.isData3DTexture?ne.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?ne.setTexture2DArray(T,0):ne.setTexture2D(T,0),gt.unbindTexture()},this.resetState=function(){V=0,U=0,q=null,gt.reset(),St.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Nn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=fe._getDrawingBufferColorSpace(t),e.unpackColorSpace=fe._getUnpackColorSpace()}};var Me=(i=0,t=0,e=0)=>new N(i,t,e),ni=i=>{let t=atob(i),e=new Uint8Array(t.length);for(let n=0;n<t.length;n++)e[n]=t.charCodeAt(n);return e.buffer},qt=(i,t=0,e=1)=>Math.max(t,Math.min(e,i)),Ft=(i,t,e)=>i+(t-i)*e,mt=(i,t,e)=>(e=qt((e-i)/(t-i)),e*e*(3-2*e));function ii(i){return()=>{i|=0,i=i+1831565813|0;let t=Math.imul(i^i>>>15,1|i);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}var Lf=(i,t)=>{let e=i.onBeforeCompile;i.onBeforeCompile=(n,s)=>{e&&e(n,s),n.fragmentShader=n.fragmentShader.replace("#include <lights_physical_pars_fragment>",oe.lights_physical_pars_fragment.replace("vec3 irradiance = dotNL * directLight.color;",`vec3 wr=vec3(${t});float dn=dot(geometryNormal,directLight.direction);vec3 irradiance=clamp((dn+wr)/(1.+wr),0.,1.)*directLight.color;`))}};function Jl(i,t){let e=new ye,n=i.n,s=new Int16Array(ni(i.p)),r=new Float32Array(n*3);for(let h=0;h<n*3;h++)r[h]=s[h]/32767*200;let o=new Int8Array(ni(i.nn)),a=new Float32Array(n*3);for(let h=0;h<n*3;h++)a[h]=o[h]/127;e.setAttribute("position",new Ae(r,3)),e.setAttribute("normal",new Ae(a,3)),e.setAttribute("bind",new Ae(r.slice(),3)),e.setIndex(new Ae(n<65536?new Uint16Array(ni(i.f)):new Uint32Array(ni(i.f)),1)),e.setAttribute("skinIndex",new Ae(new Uint8Array(ni(i.si)),4)),e.setAttribute("skinWeight",new Ae(new Uint8Array(ni(i.sw)),4,!0));let c=new Uint8Array(ni(i.ao)),l=new Float32Array(n);for(let h=0;h<n;h++)l[h]=c[h]/255;if(e.setAttribute("occ",new Ae(l,1)),i.c){let h=new Uint8Array(ni(i.c)),d=new Float32Array(n*3),u=new Lt;for(let p=0;p<n;p++)u.setRGB(h[p*3]/255,h[p*3+1]/255,h[p*3+2]/255,Re),d.set([u.r,u.g,u.b],p*3);e.setAttribute("color",new Ae(d,3))}if(t){e.morphTargetsRelative=!0,e.morphAttributes.position=[],e.morphAttributes.normal=[];for(let h in t){let d=t[h],u=new Uint16Array(ni(d.i)),p=new Int16Array(ni(d.d)),g=new Int8Array(ni(d.n)),x=new Float32Array(n*3),m=new Float32Array(n*3);for(let M=0;M<u.length;M++)for(let w=0;w<3;w++)x[u[M]*3+w]=p[M*3+w]/32767*10,m[u[M]*3+w]=g[M*3+w]/127;let f=new Ae(x,3),v=new Ae(m,3);f.name=h,e.morphAttributes.position.push(f),e.morphAttributes.normal.push(v)}}return e}var Zl=(i,t="",e="")=>{let n=i.onBeforeCompile;i.onBeforeCompile=(s,r)=>{n&&n(s,r),s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
attribute float occ;attribute vec3 bind;varying float vO;varying vec3 vB;varying vec3 vRN;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vO=occ;vB=bind;vRN=normal;`),s.fragmentShader=s.fragmentShader.replace("#include <common>",`#include <common>
varying float vO;varying vec3 vB;varying vec3 vRN;`+t).replace("#include <color_fragment>",`#include <color_fragment>
`+e+`
diffuseColor.rgb*=mix(vec3(.42,.26,.24),vec3(1.),vO);`).replace("#include <aomap_fragment>","reflectedLight.indirectDiffuse*=vO;reflectedLight.indirectSpecular*=vO*vO;"),Object.assign(s.uniforms,i.userData.u||{})}},kf=(i,t,e=24,n=8,s=!1)=>new ei(new Pn(i,s),e,t,n,s);var Xh=class{constructor(t,e,n,s){this.m=t,this.o=s;let r=this.g=t.geometry||e,o=this.n=n.n,a=atob(n.bs),c=atob(n.md);this.bs=new Float32Array(o),this.md=new Float32Array(o);for(let b=0;b<o;b++)this.bs[b]=a.charCodeAt(b)/20,this.md[b]=c.charCodeAt(b)/20;this.r=e.attributes.bind.array,this.rn=e.attributes.normal.array.slice(),this.si=e.attributes.skinIndex.array,this.sw=e.attributes.skinWeight.array,this.p=new Float32Array(o*3),this.q=new Float32Array(o*3),this.s=new Float32Array(o*3),this.k=new Float32Array(o*3),this.ps=new Float32Array(o*3);let l=e.index.array,h=new Map,d=this.r,u=(b,E)=>Math.hypot(d[b*3]-d[E*3],d[b*3+1]-d[E*3+1],d[b*3+2]-d[E*3+2]);for(let b=0;b<l.length;b+=3)for(let E=0;E<3;E++){let R=l[b+E],I=l[b+(E+1)%3],C=l[b+(E+2)%3],D=R<I?R*65536+I:I*65536+R;h.has(D)?h.get(D).push(C):h.set(D,[C])}let p=[],g=[],x=[],m=[],f=[];for(let[b,E]of h){let R=Math.floor(b/65536),I=b%65536;p.push(R,I),g.push(u(R,I)*(s.ease||1)),E.length===2?(x.push(E[0],E[1]),m.push(u(E[0],E[1])*(s.ease||1))):f.push([R,I])}this.e=new Uint16Array(p),this.l=new Float32Array(g),this.be=new Uint16Array(x),this.bl=new Float32Array(m);let v=new Map;for(let b=0;b<l.length;b+=3)for(let E=0;E<3;E++){let R=l[b+E],I=l[b+(E+1)%3],C=R<I?R*65536+I:I*65536+R;h.get(C).length===1&&v.set(R,I)}let M=[],w=new Set;for(let b of v.keys()){if(w.has(b))continue;let E=[],R=b;for(;R!==void 0&&!w.has(R);)w.add(R),E.push(R),R=v.get(R);E.length>8&&!(s.open&&d[E[0]*3+1]>s.open)&&M.push(E)}this.loops=M;let B=0,_=[];for(let b of M){b.o=B;for(let E=0;E<b.length;E++){let R=(E+1)%b.length;for(let I=0;I<3;I++){let C=B+E*4+I,D=B+R*4+I;_.push(C,C+1,D,D,C+1,D+1)}}B+=b.length*4}let A=this.hg=new ye;A.setAttribute("position",new Ae(new Float32Array(B*3),3)),A.setAttribute("normal",new Ae(new Float32Array(B*3),3));let y=new Float32Array(B*3);for(let b of M)b.forEach((E,R)=>{for(let I=0;I<4;I++)y.set([d[E*3],d[E*3+1],d[E*3+2]],(b.o+R*4+I)*3)});A.setAttribute("bind",new Ae(y,3)),A.setAttribute("occ",new Ae(new Float32Array(B).fill(1),1)),A.setIndex(_)}skin(t){let{r:e,rn:n,si:s,sw:r,s:o,k:a,n:c}=this;for(let l=0;l<c;l++){let h=l*3,d=e[h],u=e[h+1],p=e[h+2],g=n[h],x=n[h+1],m=n[h+2],f=0,v=0,M=0,w=0,B=0,_=0;for(let y=0;y<4;y++){let b=r[l*4+y]/255;if(!b)continue;let E=s[l*4+y]*12;f+=b*(t[E]*d+t[E+1]*u+t[E+2]*p+t[E+3]),v+=b*(t[E+4]*d+t[E+5]*u+t[E+6]*p+t[E+7]),M+=b*(t[E+8]*d+t[E+9]*u+t[E+10]*p+t[E+11]),w+=b*(t[E]*g+t[E+1]*x+t[E+2]*m),B+=b*(t[E+4]*g+t[E+5]*x+t[E+6]*m),_+=b*(t[E+8]*g+t[E+9]*x+t[E+10]*m)}let A=1/(Math.hypot(w,B,_)+1e-6);o[h]=f,o[h+1]=v,o[h+2]=M,a[h]=w*A,a[h+1]=B*A,a[h+2]=_*A}}reset(){this.o0=null,this.p.set(this.s),this.q.set(this.s),this.ps.set(this.s)}step(t,e,n,s,r){let{p:o,q:a,s:c,k:l,ps:h,n:d,md:u,bs:p,e:g,l:x,be:m,bl:f,o:v}=this,M=-980*t*t,w=v.drag||.985;for(let y=0;y<d;y++){let b=y*3,E=Math.min(1,u[y]/4),R=c[b]*.021+c[b+1]*.03,I=e.x*(.6+.5*Math.sin(n*2.3+R*3)),C=e.z*(.6+.5*Math.sin(n*1.9+R*2+1));for(let D=0;D<3;D++){let L=o[b+D],V=c[b+D]-h[b+D],U=(L-a[b+D])*w;U+=(V-U)*(v.stick||.1)*(1.3-E),U=qt(U,-9,9),a[b+D]=L,o[b+D]=L+U+(D===1?M:(D?C:I)*t*t)*E}}h.set(c);let B=x.length,_=f.length,A=v.bend||.1;for(let y=0;y<r;y++){for(let b=0;b<B;b++){let E=g[b*2]*3,R=g[b*2+1]*3,I=o[R]-o[E],C=o[R+1]-o[E+1],D=o[R+2]-o[E+2],L=Math.sqrt(I*I+C*C+D*D)+1e-6,V=(L-x[b])/L*(L>x[b]?.5:.36);o[E]+=I*V,o[E+1]+=C*V,o[E+2]+=D*V,o[R]-=I*V,o[R+1]-=C*V,o[R+2]-=D*V}for(let b=0;b<_;b++){let E=m[b*2]*3,R=m[b*2+1]*3,I=o[R]-o[E],C=o[R+1]-o[E+1],D=o[R+2]-o[E+2],L=Math.sqrt(I*I+C*C+D*D)+1e-6;if(L<f[b]){let V=(L-f[b])/L*A;o[E]+=I*V,o[E+1]+=C*V,o[E+2]+=D*V,o[R]-=I*V,o[R+1]-=C*V,o[R+2]-=D*V}}if(y%2===0||y===r-1){if(s)for(let b of s)for(let E=0;E<d*3;E+=3){if(this.r[E+1]>b[9])continue;let I=o[E]-b[0],C=o[E+1]-b[1],D=o[E+2]-b[2],L=qt((I*b[3]+C*b[4]+D*b[5])*b[6]),V=I-b[3]*L,U=C-b[4]*L,q=D-b[5]*L,G=b[7]+b[8]*L,Q=V*V+U*U+q*q;if(Q<G*G&&(b[10]===0||(b[12]?this.r[E]*b[10]>b[11]:this.r[E]*b[10]<b[11]))){let j=(G/Math.sqrt(Q+1e-6)-1)*.7;o[E]+=V*j,o[E+1]+=U*j,o[E+2]+=q*j}}for(let b=0;b<d;b++){let E=b*3,R=o[E]-c[E],I=o[E+1]-c[E+1],C=o[E+2]-c[E+2],D=R*l[E]+I*l[E+1]+C*l[E+2],L=-p[b];if(D<L){let U=L-D;R+=l[E]*U,I+=l[E+1]*U,C+=l[E+2]*U}let V=Math.sqrt(R*R+I*I+C*C);if(V>u[b]){let U=u[b]/V;R*=U,I*=U,C*=U}o[E]=c[E]+R,o[E+1]=c[E+1]+I,o[E+2]=c[E+2]+C}}}}draw(t=0){let e=this.m.geometry.attributes;{let{e:a,n:c}=this,l=this.q,h=this._i??=new Float32Array(this.n*3),d=this.p;for(let x=0;x<h.length;x++)h[x]=d[x]+(l[x]-d[x])*t;let u=this.k,p=this._c??=new Float32Array(c),g=e.position.array;g.fill(0),p.fill(0);for(let x=0;x<a.length;x+=2){let m=a[x]*3,f=a[x+1]*3;for(let v=0;v<3;v++)g[m+v]+=h[f+v],g[f+v]+=h[m+v];p[a[x]]++,p[a[x+1]]++}for(let x=0;x<c;x++)for(let m=0;m<3;m++)g[x*3+m]=h[x*3+m]*.55+g[x*3+m]/p[x]*.45}e.position.needsUpdate=!0,this.m.geometry.computeVertexNormals(),e.normal.needsUpdate=!0;let n=e.position.array,s=e.normal.array,r=this.hg.attributes.position.array,o=this.hg.attributes.normal.array;for(let a of this.loops){let c=a.length;for(let l=0;l<c;l++){let h=a[l]*3,d=a[(l+1)%c]*3,u=a[(l+c-1)%c]*3,p=n[d]-n[u],g=n[d+1]-n[u+1],x=n[d+2]-n[u+2],m=s[h],f=s[h+1],v=s[h+2],M=g*v-x*f,w=x*m-p*v,B=p*f-g*m,_=1/(Math.hypot(M,w,B)+1e-6);M*=_,w*=_,B*=_;let A=(a.o+l*4)*3,y=[[.02,0,1,0],[0,.1,.3,1],[-.24,.1,-.5,.9],[-.34,-1.3,-1,0]];for(let b=0;b<4;b++){let[E,R,I,C]=y[b];r[A+b*3]=n[h]+m*E+M*R,r[A+b*3+1]=n[h+1]+f*E+w*R,r[A+b*3+2]=n[h+2]+v*E+B*R,o[A+b*3]=m*I+M*C,o[A+b*3+1]=f*I+w*C,o[A+b*3+2]=v*I+B*C}}}this.hg.attributes.position.needsUpdate=!0,this.hg.attributes.normal.needsUpdate=!0}},Wh="float h1(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}float h3(vec3 p){return fract(sin(dot(p,vec3(127.1,311.7,74.7)))*43758.5453);}float ns(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(mix(h3(i),h3(i+vec3(1,0,0)),f.x),mix(h3(i+vec3(0,1,0)),h3(i+vec3(1,1,0)),f.x),f.y),mix(mix(h3(i+vec3(0,0,1)),h3(i+vec3(1,0,1)),f.x),mix(h3(i+vec3(0,1,1)),h3(i+vec3(1,1,1)),f.x),f.y),f.z);}",Yh="vec3 bump(vec3 n,vec3 vp,float h,float s){vec3 a=dFdx(vp),b=dFdy(vp);vec3 r1=cross(b,n),r2=cross(n,a);float d=dot(a,r1);vec3 g=sign(d)*(dFdx(h)*r1+dFdy(h)*r2);vec3 q=abs(d)*n-s*g;float l=length(q);return l>1e-9&&l<1e9?q/l:n;}",jl={shirt:"#d01525",collar:"#a6a5bc",placket:"#46525c",logo:"#f6a63c",trousers:"#242427",hair:"#2b2320",tint:"#ffffff",sweat:1},Kl=class{constructor(t,e){this.G=t,this.look={...jl,...e},this.root=new Fe;let n=this.I={};t.B.forEach((C,D)=>n[C]=D),this.rest=t.J.map(C=>Me(...C)),this.par=t.par,this.bones=t.B.map(C=>{let D=new us;return D.name=C,D}),t.par.forEach((C,D)=>{let L=this.bones[D];L.position.copy(this.rest[D]),C>=0?(L.position.sub(this.rest[C]),this.bones[C].add(L)):this.root.add(L)}),this.root.updateMatrixWorld(!0);let s=new $s(this.bones);this.WQ=this.bones.map(()=>new Be),this.WP=this.rest.map(C=>C.clone()),this.BM=new Float32Array(this.bones.length*12);let r=new or,o=3,a=()=>{--o||this.onload?.()},c=r.load(t.plate,a);c.colorSpace=Re,c.anisotropy=8;let l=r.load(t.skin,a);l.colorSpace=Re,l.anisotropy=8;let h=r.load(t.logo,a);h.anisotropy=8,this.u={time:{value:0},sweat:{value:0},plate:{value:c},face:{value:l},logo:{value:h},tint:{value:new Lt},cS:{value:new Lt},cP:{value:new Lt},cL:{value:new Lt},cC:{value:new Lt},cT:{value:new Lt},wet:{value:0}};let d=t.CH,u=C=>C.toFixed(3),p=this.rest[n.armL],g=this.skin=new qe({vertexColors:!0,roughness:.52,clearcoat:0,clearcoatRoughness:.18,sheen:.25,sheenRoughness:.55,sheenColor:new Lt("#b9684a"),specularIntensity:.8});g.clearcoat=.001,g.userData.u=this.u,Zl(g,`uniform sampler2D plate,face;uniform vec3 tint;float gDark;uniform float time,sweat;float gWet,gDrop;${Wh}${Yh}
  float drops(vec3 b,vec3 n){float H=0.;vec2 q=abs(n.z)>.55?b.xy:abs(n.x)>.6?b.zy:b.xz;for(int k=0;k<2;k++){float S=k==0?1.25:2.3;vec2 g=q*S+float(k)*7.3,i=floor(g),f_=fract(g);for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){vec2 c=i+vec2(x,y);float r=h1(c+float(k)*13.);if(r<1.-.40*sweat)continue;vec2 d=f_-vec2(x,y)-vec2(h1(c+3.),h1(c+9.));d.y*=.8;float R=.11+.16*h1(c+5.)*h1(c+8.);float l=length(d)/R;H=max(H,sqrt(max(0.,1.-l*l))*R/S*.85);}}return H*smoothstep(.075,.03,length(fwidth(b)));}
  float runs(vec3 b){float H=0.;for(int k=0;k<2;k++){float S=k==0?.62:1.05;float gx=b.x*S+(b.z*.35)+float(k)*3.7+.10*sin(b.y*.9+b.x),i=floor(gx),x=fract(gx);float r=h1(vec2(i,float(k)*5.+2.));if(r<1.-.62*sweat)continue;float cx=.3+.4*h1(vec2(i,7.)),p=fract(time*(.07+.09*r)+r*7.);float top=${u(d+20)}-9.*h1(vec2(i,3.)),yh=top-p*p*26.,w=(x-cx)/S+.05*sin(b.y*2.1+i);float tr=smoothstep(.10,.03,abs(w))*step(yh,b.y)*smoothstep(yh+7.,yh,b.y);float hd=length(vec2(w,(b.y-yh)*.7))/.17;H=max(H,max(tr*.045,sqrt(max(0.,1.-hd*hd))*.15)*smoothstep(0.,.05,p)*smoothstep(1.,.92,p));}return H;}`,`gDark=0.;if(vB.y>${u(d-7.9)}&&vB.y<${u(d+21.9)}&&length(vB.xz)<14.){vec2 q=vec2((degrees(atan(vB.x,vB.z+1.))+150.)/300.,(vB.y-${u(d-8)})/30.);vec4 tx=textureGrad(face,q,clamp(dFdx(q),-.02,.02),clamp(dFdy(q),-.02,.02));tx.a*=1.-smoothstep(7.35,7.95,abs(vB.x))*step(vB.z,1.)*step(vB.y,${u(d+16)});diffuseColor.rgb=mix(diffuseColor.rgb,tx.rgb,tx.a);gDark=tx.a*smoothstep(.095,.050,dot(tx.rgb,vec3(.3,.6,.1)))*max(smoothstep(${u(d+12.9)},${u(d+13.4)},vB.y)*smoothstep(1.35,1.75,abs(vB.x))*step(1.,vB.z),smoothstep(${u(d+16.5)},${u(d+18)},vB.y));diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.0085,.0075,.0072),gDark*.8*step(vB.y,170.));if(vB.y<${u(d+15.2)}&&abs(vB.x)<8.&&vB.z>5.){vec4 pl=texture2D(plate,vec2((vB.x+10.)/20.,(vB.y-${u(d-1)})/22.));diffuseColor.rgb=mix(diffuseColor.rgb,pl.rgb,pl.a*smoothstep(.02,.34,vRN.z));}}diffuseColor.rgb*=tint;float mo=ns(vB*.55)*.5+ns(vB*1.7)*.3+ns(vB*5.)*.2;diffuseColor.rgb*=.86+.28*mo;
  if(vB.z<${u(t.MZ-1.6)}&&vB.z>${u(t.MZ-9)}&&abs(vB.y-${u(t.MY)})<2.6&&abs(vB.x)<3.7&&vO<.62&&vRN.z<.9)diffuseColor.rgb=vec3(.10,.018,.02);
  {vec3 nb=vec3(abs(vB.x),vB.yz);${t.NL.map(C=>{let D=L=>`vec3(${C.slice(L,L+3).map(u)})`;return`{vec3 e=nb-${D(0)};if(dot(e,e)<3.){float a=dot(e,${D(3)})/${u(C[12]*.98)},c=dot(e,${D(6)})/${u(C[12]*.72)},h=dot(e,${D(9)}),w=pow(a*a*a*a+c*c*c*c,.25);if(h>-.45){float k=1.-smoothstep(.90,1.,w);vec3 nc=mix(vec3(.50,.27,.19),vec3(.66,.47,.36),max(smoothstep(.62,.74,a),.8*smoothstep(-.62,-.72,a-.18*c*c)));diffuseColor.rgb=mix(diffuseColor.rgb,nc,k*.85);diffuseColor.rgb*=1.-.45*smoothstep(.10,.0,abs(w-1.));}}}`}).join("")}}
  gWet=sweat*smoothstep(.25,.75,ns(vB*.33+2.)*.6+ns(vB*1.1)*.4+.12);{float zone=vB.y>${u(d-12)}?1.:.75;gDrop=vColor.r<.03?0.:max(drops(vB,vRN),vB.y>${u(d-12)}?runs(vB)*smoothstep(-.42,-.08,vRN.y):0.)*zone;}`);{let C=g.onBeforeCompile;g.onBeforeCompile=(D,L)=>{C(D,L),D.fragmentShader=D.fragmentShader.replace("#include <opaque_fragment>",`{vec3 gn=normalize(cross(dFdx(vViewPosition),dFdy(vViewPosition)));float ag=abs(dot(gn,normalize(vNormal)));float lm=mix(.10,1.,smoothstep(.0,.25,ag));outgoingLight=min(outgoingLight,vec3(1.25,.80,.62)*lm);}outgoingLight=clamp(outgoingLight,vec3(0.),vec3(mix(.25,1.25,smoothstep(.10,.45,abs(dot(normalize(vNormal),normalize(vViewPosition)))))));
#include <opaque_fragment>`).replace("#include <roughnessmap_fragment>","float roughnessFactor=roughness;float hair_=max(gDark,step(vColor.r,.012));roughnessFactor=mix(mix(.50+.12*(ns(vB*9.)-.5),.30,gWet),.8,hair_);roughnessFactor=mix(roughnessFactor,.16,smoothstep(.004,.03,gDrop));").replace("#include <normal_fragment_maps>","{float fc=smoothstep(.30,.55,abs(dot(normalize(normal),normalize(vViewPosition))));gDrop*=fc;gWet*=fc;bool ch_=abs(vB.x)<8.&&vB.y<147.5;if(ch_){gDrop=0.;fc*=.25;}float ph=fc*(ns(vB*11.)*.005+ns(vB*24.)*.004)*(1.-hair_)+hair_*.010*ns(vB*14.);vec3 vp=-vViewPosition;normal=bump(normal,vp,ph,1.);if(gDrop>.004&&fc>.05)normal=bump(normal,vp,gDrop,1.);}").replace("#include <clearcoat_normal_fragment_begin>","vec3 clearcoatNormal=normal;").replace("material.clearcoat = clearcoat;","material.clearcoat=clearcoat;").replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
{float nv=dot(normalize(vNormal),normalize(vViewPosition)),kd=smoothstep(.0,.30,nv),ki=smoothstep(.05,.62,nv);reflectedLight.directSpecular*=kd;reflectedLight.indirectSpecular*=ki;clearcoatSpecularDirect*=kd;clearcoatSpecularIndirect*=ki;sheenSpecularDirect*=ki;sheenSpecularIndirect*=ki;}`).replace("#include <lights_physical_fragment>",`#include <lights_physical_fragment>
material.roughness=max(material.roughness,.12);material.clearcoat=max(gWet*.27,smoothstep(.004,.05,gDrop)*.75);material.clearcoatRoughness=mix(.30,.06,smoothstep(.002,.02,gDrop));`)}}Lf(g,".10,.045,.03");let x=(C,D,L)=>{let V=Jl(C,L),U=new js(V,D);return U.bind(s,new ie),U.frustumCulled=!1,U.castShadow=U.receiveShadow=!0,this.root.add(U),U};this.body=x(t.body,g,t.morph),this.mi={},Object.keys(t.morph).forEach((C,D)=>this.mi[C]=D);let m=(C,D,L,V,U)=>{let q=new qe({roughness:.86,sheen:.35,sheenRoughness:.6,side:De,...C});q.userData.u=this.u,Zl(q,`uniform sampler2D logo;uniform vec3 cS,cP,cL,cC,cT;uniform float wet,time;float wt,gB;${Wh}${Yh}`+D,L);let G=q.onBeforeCompile;return q.onBeforeCompile=(Q,j)=>{G(Q,j),Q.fragmentShader=Q.fragmentShader.replace("#include <roughnessmap_fragment>","float roughnessFactor=mix(roughness,.62,wt);").replace("#include <normal_fragment_maps>","{float fd=clamp(1.5-length(fwidth(vB))*26.,0.,1.);normal=bump(normal,-vViewPosition,gB*fd,1.);}")},q.customProgramCacheKey=()=>"f"+L.length,q},f=`vec3(${u(.7431)},${u(-.6691)},0.)`,v=`wt=0.;vec3 b=vB;float ax_=abs(b.x);float arm=dot(vec3(ax_,b.y,b.z)-vec3(${u(p.x)},${u(p.y)},${u(p.z)}),${f});bool sl=ax_>21.;float front=step(0.,vRN.z);
   if(b.z>0.){float vw=(b.y-142.6)*.60;if(ax_<vw&&b.y>142.6)discard;}if(b.z<0.&&b.y>153.4)discard;
   vec3 c=cS;gB=.008*(sin(b.x*27.)*sin(b.y*27.))+.0;if(sl)gB=.008*sin(arm*27.)*sin(b.z*27.);
   float line=1.;float hm=b.y-89.4;line=min(line,smoothstep(.03,.07,abs(hm)));line=min(line,smoothstep(.03,.07,abs(hm-.45)));if(sl){line=min(line,smoothstep(.03,.07,abs(arm-19.7)));line=min(line,smoothstep(.03,.07,abs(arm-20.1)));}
   {vec3 sq=vec3(ax_,b.y,b.z)-vec3(${u(p.x)},${u(p.y)},${u(p.z)});float sm=dot(sq,normalize(vec3(.96,-.28,0.)))+1.2;if(b.y>122.)line=min(line,smoothstep(.04,.10,abs(sm)));}
   if(front>.5&&b.z>0.&&b.y>126.2&&ax_<1.95&&b.y<150.){c=cP;line=min(1.,smoothstep(.03,.07,abs(ax_-1.62)));if(b.y<127.2)line=min(line,smoothstep(.03,.07,abs(b.y-126.9)));if(ax_>1.88||b.y<126.3)line=.4;}
   if(!sl){vec2 q=front>.5?vec2((b.x-4.9)/9.6,(b.y-130.2)/8.53):vec2((-b.x+9.)/18.,(b.y-121.)/16.);if(q.x>0.&&q.x<1.&&q.y>0.&&q.y<1.&&(front>.5?b.z>0.:b.z<0.)&&abs(vRN.z)>.35&&gl_FrontFacing){float l=texture2D(logo,q).r;c=mix(c,cL,l);gB+=l*.02;}}
   c*=mix(.62,1.,line);gB-=(1.-line)*.03;
   {float w=wet,n=ns(b*.16)*.6+ns(b*.5)*.3+ns(b*1.7)*.1;float ch=front>.5?exp(-pow(b.x/(4.+5.*w),2.)-pow((b.y-136.)/(6.+13.*w),2.)):exp(-pow(b.x/(4.5+5.*w),2.)-pow((b.y-128.)/(9.+15.*w),2.));float pit=exp(-pow((ax_-19.)/(3.+4.*w),2.)-pow((b.y-129.)/(4.+7.*w),2.));float col=exp(-pow((b.y-151.)/(2.+4.*w),2.));float m=max(max(ch,pit*1.1),col)*w*1.5;wt=smoothstep(.36,.80,m+(n-.5)*.55);wt=c==cP?wt*.6:wt;c*=mix(1.,.46,wt);}
   c*=.93+.14*ns(b*.8);if(!gl_FrontFacing)c*=.42;diffuseColor.rgb=c;`,M="gl_FragDepth=gl_FragCoord.z+5.5e-4*smoothstep(76.,84.,vB.y);wt=0.;vec3 b=vB;vec3 c=cT;float s=sign(b.x);gB=.007*sin((b.x+b.y+b.z)*21.);float line=smoothstep(.04,.10,abs(b.y-14.2));float sd=abs(b.z+.6);if(abs(b.x)>10.5)line=min(line,smoothstep(.03,.10,sd));if(b.z>0.&&b.y>82.)line=min(line,smoothstep(.03,.09,abs(b.x)));c*=mix(.5,1.,line);gB-=(1.-line)*.04;float du=smoothstep(34.,8.,b.y)*(.35+.65*ns(b*.45))+.30*smoothstep(.55,.8,ns(b*.21+4.))*smoothstep(75.,40.,b.y);c=mix(c,vec3(.23,.135,.082),du*.42);c*=.85+.3*ns(b*1.1);if(!gl_FrontFacing)c*=.4;diffuseColor.rgb=c;",w=this.shirtM=m({sheenColor:new Lt("#ff6a60")},"",v),B=this.pantM=m({sheenColor:new Lt("#777a86"),sheen:.3},"",M),_=(C,D,L)=>{let V=Jl(C),U=new Vt(V,D);U.frustumCulled=!1,U.castShadow=U.receiveShadow=!0,this.root.add(U);let q=new Xh(U,V,C,L),G=new Vt(q.hg,D);if(G.frustumCulled=!1,G.castShadow=D!==w,G.receiveShadow=!0,this.root.add(G),D===w){let Q=new sr({depthPacking:_h,side:De});Q.onBeforeCompile=j=>{j.vertexShader=`attribute vec3 bind;varying vec3 vB;
`+j.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vB=bind;`),j.fragmentShader=`varying vec3 vB;
`+j.fragmentShader.replace("void main() {","void main() {if(vB.z>0.&&vB.y>142.6&&abs(vB.x)<(vB.y-142.6)*.60)discard;")},U.customDepthMaterial=Q}return q};this.shirt=_(t.shirt,w,{ease:1.025,bend:.06,open:145,stick:.07}),this.pants=_(t.pants,B,{ease:1.055,bend:.11,open:97,stick:.12}),this.collar=x(t.collar,m({sheenColor:new Lt("#fff"),roughness:.8},"","wt=0.;gB=.006*sin(vB.x*27.)*sin(vB.y*27.);diffuseColor.rgb=cC*(.95+.1*ns(vB));{float w=0.;wt=w*.8;diffuseColor.rgb*=1.-.28*w;}")),this.shoes=x(t.shoes,new qe({color:"#1b1d20",roughness:.62,clearcoat:.12,clearcoatRoughness:.5}));let A=this.btn=new Fe,y=new qe({color:"#f7f5f0",roughness:.45,side:De}),b=new vn({color:"#4a4a48"}),E=[[0,.14],[.42,.14],[.5,.22],[.62,.22],[.68,.13],[.62,0]].map(C=>new at(...C)),R=new Vt(new Vi(E,24),y);A.add(R);for(let[C,D]of[[1,1],[1,-1],[-1,1],[-1,-1]]){let L=new Vt(new ti(.075,.075,.02,8),b);L.position.set(C*.15,.145,D*.15),A.add(L)}A.traverse(C=>{C.castShadow=C.receiveShadow=!0}),this.root.add(A);let I=1e9;for(let C=0;C<this.shirt.n;C++){let D=this.shirt.r,L=Math.hypot(D[C*3],D[C*3+1]-138.6)+(D[C*3+2]<0?99:0);L<I&&(I=L,this.bi=C)}this.head=new Fe,this.bones[n.head].add(this.head),this.head.position.copy(this.rest[n.head]).negate(),this.eyes(),this.teeth(),this.hair(),this.dress(this.look),this.reset()}eyes(){let t=this.G,e=new qe({roughness:.22,clearcoat:.6,clearcoatRoughness:.04,envMapIntensity:.35,color:"#fff"});e.onBeforeCompile=n=>{n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vE;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vE=normalize(position);`),n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vE;`).replace("#include <color_fragment>","float a=acos(clamp(vE.z,-1.,1.))*.85,an=atan(vE.y,vE.x);float fib=.5+.5*sin(an*46.+sin(an*17.)*2.);vec3 wh=mix(vec3(.60,.57,.54),vec3(.42,.25,.21),smoothstep(.65,1.4,a)*.75);float ve=smoothstep(.93,1.,sin(an*13.+a*9.+sin(a*21.)))*smoothstep(.62,1.,a);wh=mix(wh,vec3(.55,.16,.12),ve*.35);vec3 ir=mix(vec3(.016,.007,.004),vec3(.060,.021,.009),smoothstep(.22,.44,a))*(.72+.5*fib*smoothstep(.2,.3,a));ir*=1.+1.2*smoothstep(.1,-.4,vE.y)*smoothstep(.22,.4,a);ir*=1.-.75*smoothstep(.40,.48,a);vec3 c=mix(ir,wh,smoothstep(.470,.505,a));c=mix(vec3(.003),c,smoothstep(.205,.235,a));c*=1.-.55*smoothstep(.10,.40,vE.y);diffuseColor.rgb=c;")},this.eye=t.EY.map(n=>{let s=new Vt(new Mn(t.E,40,28),e);return s.position.set(...n),s.receiveShadow=!0,this.head.add(s),s})}teeth(){let t=this.G,e=new qe({color:"#e6dccb",roughness:.24,clearcoat:.7}),n=new qe({color:"#7d3438",roughness:.35,clearcoat:.6}),s=new qe({color:"#9c4245",roughness:.38,clearcoat:.5}),r=a=>{let c=new Fe,l=a?[.52,.43,.47,.44,.44,.44]:[.36,.39,.43,.42,.44,.44];for(let d of[1,-1]){let u=0;l.forEach((p,g)=>{let x=(u+p/2)/2.35;u+=p*1;let m=Math.sin(x)*2.62*d,f=Math.cos(x)*3-3,v=a?[.62,.54,.6,.5,.45,.42][g]:[.48,.5,.55,.48,.43,.4][g],M=new di,w=p*.5,B=v*.62;M.moveTo(-w*.86,-B*.8),M.quadraticCurveTo(-w*.8,-B,-w*.5,-B),M.lineTo(w*.5,-B),M.quadraticCurveTo(w*.8,-B,w*.86,-B*.8),M.lineTo(w*.98,B*.6),M.quadraticCurveTo(0,B*1.25,-w*.98,B*.6),M.closePath();let _=new fs(M,{depth:.12,bevelEnabled:!0,bevelThickness:.09,bevelSize:.035,bevelSegments:3,curveSegments:6});_.translate(0,0,-.1);let A=new Vt(_,e);a||(A.rotation.x=Math.PI);let y=new Fe;y.add(A),y.position.set(m,(a?-1:1)*v*.18,f),y.rotation.y=x*d,c.add(y)})}let h=new Vt(new Wi(2.6,.4,10,30,Math.PI),n);return a?h.rotation.x=-Math.PI/2:h.rotation.x=Math.PI/2,h.scale.set(1,1.14,1),a&&h.rotation.set(-Math.PI/2,0,0,"XYZ"),h.position.set(0,a?.5:-.46,-2.98),h.rotation.set(Math.PI/2,0,0),c.add(h),c};this.tU=r(!0),this.tU.position.set(0,t.MY+.2,t.MZ-1.42),this.head.add(this.tU),this.jawG=new Fe,this.hinge=Me(...t.hinge),this.jawG.position.copy(this.hinge),this.head.add(this.jawG),this.tL=r(!1),this.tL.position.set(0,t.MY-.34,t.MZ-1.72).sub(this.hinge),this.jawG.add(this.tL);let o=this.tongue=new Vt(new Mn(1,24,16),s);o.scale.set(1.6,.46,2.3),o.position.set(0,t.MY-.85,t.MZ-3.9).sub(this.hinge),this.jawG.add(o),this.ty=o.position.y}hair(){let t=this.G,e=this.I,n=Jl(t.hair),s=this.hairM=new qe({color:"#15110f",roughness:1,specularIntensity:.35,sheen:.3,sheenRoughness:.7,sheenColor:new Lt("#4a3d36")});Zl(s,Wh+Yh,"");let r=s.onBeforeCompile;s.onBeforeCompile=(_,A)=>{r(_,A),_.fragmentShader=_.fragmentShader.replace("#include <normal_fragment_maps>","{vec3 q=vB*vec3(1.,1.,1.);float h=.09*sin(q.x*9.+3.*ns(q*1.7))*sin(q.z*8.+3.*ns(q*1.3+5.)+q.y*5.)+.05*ns(q*9.);normal=bump(normal,-vViewPosition,h,1.);}")};let o=new Vt(n,s);o.castShadow=o.receiveShadow=!0,this.head.add(o);let a=n.attributes.position,c=n.attributes.normal,l=n.index.array,h=ii(4),d=5200,u=[];for(let _=0;_<=10;_++){let A=_/10*4.2;u.push(Me(Math.cos(A)*.34,Math.sin(A)*.24,(_/10-.5)*.55))}let p=kf(u,.085,10,4),g=new mn(p,s.clone(),d),x=new Ee,m=new Lt,f=Me(),v=Me(),M=Me();g.material.onBeforeCompile=()=>{};let w=0,B=0;for(;w<d&&B++<6e4;){let _=(h()*l.length/3|0)*3,A=l[_+(h()*3|0)];if(f.fromBufferAttribute(a,A),v.fromBufferAttribute(c,A),f.y<t.CH+17.2-(f.z<-5?3.5:0)||v.y<-.35||h()>.25+.75*mt(17,20,f.y-t.CH))continue;let y=Me(Math.sin(f.z*.8+f.x*.5),.2,Math.cos(f.x*.7-f.z*.4));M.crossVectors(v,y).normalize(),x.position.copy(f).addScaledVector(v,.02),x.up.copy(v),x.lookAt(x.position.clone().add(M)),x.rotateZ((h()-.5)*1.4),x.rotateX((h()-.5)*.5);let b=.75+h()*.5;x.scale.set(b*.8,b*.55,b*1.15),x.updateMatrix(),g.setMatrixAt(w,x.matrix),m.setHSL(.05,.15,.55+h()*.75),g.setColorAt(w,m),w++}g.count=w,g.castShadow=g.receiveShadow=!0,this.head.add(g),this.curl=g.material}dress(t){this.look=t={...jl,...t};let e=this.u;e.tint.value.set(t.tint),e.cS.value.set(t.shirt),e.cP.value.set(t.placket),e.cL.value.set(t.logo),e.cC.value.set(t.collar),e.cT.value.set(t.trousers),this.hairM.color.set(t.hair),this.curl.color.set(t.hair)}reset(){this.fresh=!0}xf(t,e,n=Me()){return n.copy(e).sub(this.rest[this.I[t]]).applyQuaternion(this.WQ[this.I[t]]).add(this.WP[this.I[t]])}mats(){let t=this.BM,e=new ie,n=Me();this.WQ.forEach((s,r)=>{e.makeRotationFromQuaternion(s);let o=e.elements,a=this.rest[r],c=this.WP[r],l=r*12;for(let h=0;h<3;h++)t[l+h*4]=o[h],t[l+h*4+1]=o[4+h],t[l+h*4+2]=o[8+h];for(let h=0;h<3;h++)t[l+h*4+3]=c.getComponent(h)-(t[l+h*4]*a.x+t[l+h*4+1]*a.y+t[l+h*4+2]*a.z)})}sim(t,e,n){this.mats();let s=this.shirt,r=this.pants;s.skin(this.BM),r.skin(this.BM),this.fresh&&(s.reset(),r.reset(),this.fresh=!1);let o=this.WP,a=this.I,c=(u,p,g,x,m,f=0,v=0,M=0)=>[u.x,u.y,u.z,p.x-u.x,p.y-u.y,p.z-u.z,1/(u.distanceToSquared(p)+1e-6),g,x-g,m,f,v,M],l=[];for(let[u,p]of[["L",1],["R",-1]])l.push(c(o[a["thigh"+u]],o[a["shin"+u]],10.9,8.8,122)),l.push(c(o[a["arm"+u]],o[a["fore"+u]],5.9,5.4,999,p,20.5,1)),l.push(c(o[a["fore"+u]],o[a["hand"+u]],4.9,3.6,146,p,20));l.push(c(this.xf("hips",Me(-7,93,-1)),this.xf("hips",Me(7,93,-1)),13.3,13.3,108));let h=this.lite?5:9;s.step(t,e,n,l,h);let d=[];for(let u of"LR"){let p=this.rest[a["foot"+u]],g=u==="L"?1:-1;d.push(c(this.xf("foot"+u,p.clone().add(Me(0,8,-1.2))),this.xf("foot"+u,p.clone().add(Me(0,-2.5,-3.4))),4.9,4.7,26,g,0,1))}r.step(t,{x:e.x*.4,z:e.z*.4},n,d,h-1),this.dirty=!0}draw(t=0){this.shirt.draw(t),this.pants.draw(t);let e=this.bi*3,n=this.shirt.p,s=this.shirt.m.geometry.attributes.normal.array,r=Me(s[e],s[e+1],s[e+2]);this.btn.position.set(n[e],n[e+1],n[e+2]).addScaledVector(r,.02),this.btn.quaternion.setFromUnitVectors(Me(0,1,0),r)}face(t){let e=this.body.morphTargetInfluences,n=this.mi,s=t.jaw||0;for(let o of["wide","round","smile","grit","squint","brow","furrow","sad"])e[n[o]]=t[o]||0;e[n.jaw]=s,e[n.press]=t.press??qt(1-s*9-(t.grit||0)*4),e[n.blink]=qt(Math.max(t.blink||0,.19+.05*(t.furrow||0))),e[n.squint]+=(t.smile||0)*.3,this.jawG.rotation.x=s*19*Math.PI/180,this.tU.position.y=this.G.MY+.2+(t.grit||0)*.1,this.tL.position.y=this.G.MY-.34-this.hinge.y+(t.grit||0)*.1*(1-s),this.tongue.position.y=this.ty+(t.tongue||0)*.6;let r=t.look||[0,0];this.eye.forEach((o,a)=>o.rotation.set(-r[1]*.42,r[0]*.52-(a?-1:1)*.035,0))}};var mx=["th","in","mi","ri","pi"],Ar=(i,t,e,n,s)=>mt(t,e,i)*(1-mt(n,s,i));function Nf(i){let t=Bn(i),e=mt(0,.7,i)*(1-mt(13.2,14,i)),n=(l={})=>({p:[-5,-2,29],e:[.55,-1,-.25],tw:-88,c:.1,bend:-14,side:0,f:[1,1,1,1,1],sp:.55,...l}),s=mt(8,8.7,i),r=Ar(i,9.6,10.4,10.9,11.6)+Ar(i,12.3,12.9,13.6,14),o=Ar(i,6.4,6.9,7,7.5)*92+Ar(i,7.5,7.9,8,8.4)*-18,a=l=>{let h=Xt(i*.8,l)*.8,d=n(),u=s;return d.p=[Ft(-5,3.5,u)+h*.3,Ft(-2,Ft(-8,-46,r),u)+h*.3,Ft(29,Ft(26,10,r),u)],d.tw=Ft(-88+o,Ft(-100,-80,r),u),d.bend=Ft(-14,2,u)+Xt(i*1.1,l+4)*2,d.side=Xt(i*.9,l+2)*2,d};t.aL=qh(t.aL,a(1),e),t.aR=qh(t.aR,a(7),e),t.fg={};for(let l of"LR"){let h=l==="R"?.06:0;mx.forEach((d,u)=>{let p=Xt(i*1.1,u*3+(l==="L"?0:20))*2.2,g=(5-u)%5,x=[4,3,2,1,0][u],m=.9+x*.42+h,f=mt(m,m+.34,i)*(1-mt(3.15+u*.07+h,3.5+u*.07+h,i)),v=u>1&&u<4?.16*mt(m-.42,m-.1,i)*(1-mt(m,m+.3,i)):0;f=Math.max(f,v),f=Math.max(f,Ar(i,3.75+u*.03+h,4.05+u*.04+h,4.5+h,4.85+h)),f=Math.max(f,mt(12.2,12.7,i)*(1-mt(13.1,13.5,i)));let M=[4+f*82+p,8+f*96+p,5+f*62],w=[0,-6,-.5,4.5,10][u]*(1-f),B=8,_=-6;u||(M=[f*18,8+f*48,8+f*62],B=12+f*40,_=-6+f*24);let A=5;for(let y=1;y<5;y++){let b=Ar(i,A+(y-1)*.36+h,A+.17+(y-1)*.36+h,A+.22+(y-1)*.36+h,A+.42+(y-1)*.36+h);u===y&&(M=[Ft(M[0],[0,44,48,52,55][y],b),Ft(M[1],[0,46,50,54,52][y],b),Ft(M[2],[0,28,28,28,28][y],b)],w*=1-b),u||(M=[Ft(M[0],[0,16,20,24,28][y],b),Ft(M[1],[0,22,28,34,40][y],b),Ft(M[2],[0,20,26,34,42][y],b)],B=Ft(B,[0,42,50,57,64][y],b),_=Ft(_,[0,8,14,20,26][y],b))}t.fg[l+d]={a:M,s:w,op:B,ad:_}})}let c=mt(.2,.9,i)*(1-mt(6.2,6.8,i));return t.headR[0]+=7*c,t.neckR[0]+=4*c,t.face={look:[Xt(i*1.2,3)*.15,-.55*c-.1],smile:.2,furrow:0},t}var he=(i=0,t=0,e=0)=>new N(i,t,e),En=Math.PI/180,vr=i=>new Be().setFromEuler(new jn(i[0]*En,i[1]*En,i[2]*En,"YXZ")),Oe=(i,t)=>new Be().setFromAxisAngle(i,t*En),Xt=(i,t)=>Math.sin(i*1.27+t*2.1)*.5+Math.sin(i*2.03+t*4.7)*.3+Math.sin(i*3.31+t*1.3)*.2,$l=(i,t)=>{let e=new ie().makeBasis(i,t,he().crossVectors(i,t));return new Be().setFromRotationMatrix(e)},tc=class{constructor(t){this.g=t;let e=this.d=t.dim||{ank:7.6,toe:[0,-5.6,10.6],heel:[0,-7,-3.4],k:1};e.V=[he(...e.toe),he(...e.heel)];let n=this.I=t.I,s=t.rest,r=this.c={};for(let o of"LR")for(let[a,c,l,h]of[["arm","arm","fore","hand"],["leg","thigh","shin","foot"]]){let d=s[n[c+o]],u=s[n[l+o]],p=s[n[h+o]],g=u.clone().sub(d),x=p.clone().sub(u),m=g.length(),f=x.length();g.normalize(),x.normalize();let v=he().crossVectors(g,x).normalize();r[a+o]={l1:m,l2:f,u:g,v:x,h:v,iu:$l(g,v).invert(),iv:$l(x,v).invert()}}this.par=t.par,this.loc=t.rest.map((o,a)=>t.par[a]<0?o.clone():o.clone().sub(t.rest[t.par[a]]))}place(t){let e=this.I[t],n=this.par[e],s=this.g;return s.WP[e].copy(this.loc[e]).applyQuaternion(s.WQ[n]).add(s.WP[n]),e}bone(t,e){let n=this.place(t),s=this.g;return s.WQ[n].copy(s.WQ[this.par[n]]).multiply(e),n}ik(t,e,n,s){let r=this.c[t],o=n.clone().sub(e),a=o.length(),c=(r.l1+r.l2)*.9985;a=qt(a,Math.abs(r.l1-r.l2)+1,c),o.normalize();let l=(r.l1*r.l1-r.l2*r.l2+a*a)/(2*a),h=Math.sqrt(Math.max(0,r.l1*r.l1-l*l)),d=s.clone().addScaledVector(o,-s.dot(o)).normalize(),u=e.clone().addScaledVector(o,l).addScaledVector(d,h),p=e.clone().addScaledVector(o,a),g=u.clone().sub(e).normalize(),x=p.clone().sub(u).normalize(),m=he().crossVectors(d,o).negate(),f=he().crossVectors(g,x);return f.length()>1e-4&&m.copy(f),m.normalize(),[$l(g,m).multiply(r.iu),$l(x,m).multiply(r.iv),x]}hands(){let t=this.g,e=t.rest,n=this.I,s=this.H={};for(let r of"LR"){let o=r==="L"?1:-1,a=he(o*Math.cos(.733),-Math.sin(.733),0),c=he(o*Math.sin(.733),Math.cos(.733),0),l=he(0,0,1),h=s[r]={f:o,u:a,n:c,z:l,F:{}};for(let d of["th","in","mi","ri","pi"]){let u=[1,2,3].map(f=>n[d+f+r]),p=u.map((f,v)=>e[f].clone().sub(v?e[u[v-1]]:e[n["hand"+r]])),g=e[u[2]].clone().sub(e[u[1]]).normalize(),x=[e[u[1]].distanceTo(e[u[0]]),e[u[2]].distanceTo(e[u[1]]),d==="th"?2.7:{in:2.3,mi:2.4,ri:2.3,pi:2}[d]],m=d==="th"?c.clone().multiplyScalar(.75).addScaledVector(l,.42).addScaledVector(a,-.5):c.clone();m.addScaledVector(g,-m.dot(g)).normalize(),h.F[d]={q:u,o:p,d:g,L:x,ax:he().crossVectors(m,g).normalize(),r:d==="th"?1.12:d==="pi"?.82:.97,out:he().crossVectors(c,g).dot(l)<0?1:-1}}}}finger(t,e,n,s,r=0,o=0){let a=this.H[t],c=a.F[e],l=a.f;if(e==="th")return[Oe(a.u,-l*r*-1).multiply(Oe(a.n,l*o)).multiply(Oe(c.ax,n[0])),Oe(c.ax,n[1]),Oe(c.ax,n[2])];let h=qt(n[0]/80),d={in:-4,mi:1,ri:-6,pi:-13}[e]*h*h;return[Oe(a.n,c.out*(s*(1-h)+d)).multiply(Oe(c.ax,qt(n[0],-14,90))),Oe(c.ax,qt(n[1],0,108)),Oe(c.ax,qt(n[2],0,76))]}wrap(t,e,n,s,r){let o=this.H[t],a=o.F[e],c=e==="th"?[42,58,72]:[88,106,72],l=e==="th"?[0,8,8]:[2,6,4],h=e==="th"?46:0,d=e==="th"?16:0,u=r+a.r*.9,p=(g,x)=>{let m=1e9;for(let f=1;f<=4;f++){let v=g.clone().lerp(x,f/4).sub(n);m=Math.min(m,Math.sqrt(Math.max(0,v.lengthSq()-v.dot(s)**2)))}return m};for(let g=0;g<3;g++){let x=l[g],m=1e9;for(let f=l[g];f<=c[g];f+=2){l[g]=f;let v=this.finger(t,e,l,3,h,d),M=new Be,w=he();for(let A=0;A<=g;A++)w.add(a.o[A].clone().applyQuaternion(M)),M.multiply(v[A]);let B=w.clone().addScaledVector(a.d.clone().applyQuaternion(M),a.L[g]),_=p(w,B);if(_<m-.001&&(m=_,x=f),_<u)break}l[g]=x}return{a:l,op:h,ad:d}}arm(t,e,n,s,r,o,a){let c=this.H[t].f,l=this.c["arm"+t],h=this.H[t],d=n.clone().sub(e),u=Math.sqrt(l.l1*l.l1+l.l2*l.l2-2*l.l1*l.l2*Math.cos(32*En));d.length()<u&&d.setLength(u);let p=e.clone().add(d),g=d.clone().normalize(),x=o.clone().invert(),m=I=>{let C=s.clone().applyAxisAngle(g,I*En),[D,L]=this.ik("arm"+t,e,p,C);return{q1:D,q2:L}},f=(I,C)=>{let D=I.clone().invert().multiply(C);D.w<0&&D.set(-D.x,-D.y,-D.z,-D.w);let L=l.v,V=D.x*L.x+D.y*L.y+D.z*L.z,U=2*Math.atan2(V,D.w)/En;U=((U+180)%360+360)%360-180;let q=Oe(L,U).invert().multiply(D);q.w<0&&q.set(-q.x,-q.y,-q.z,-q.w);let G=2*Math.acos(qt(q.w,-1,1))/En,Q=G>.001?G/Math.max(1e-6,Math.hypot(q.x,q.y,q.z)):0,j=he(q.x,q.y,q.z).multiplyScalar(Q);return{tw:U*c,fl:j.dot(he().crossVectors(h.n,l.v).normalize()),dv:j.dot(h.n)*h.F.mi.out}},v=0;if(a){let I=0,C=0;for(let D=-84;D<=84;D+=12){let L=m(D),V=f(L.q2,r(L.q2)),U=e.clone().add(he().copy(l.u).applyQuaternion(L.q1).multiplyScalar(l.l1)).sub(e).applyQuaternion(x),q=((V.fl-5)/42)**4+((V.dv-6)/19)**4+((V.tw+45)/72)**4+(D/75)**2*.8+Math.max(0,(-U.x*c+2)/9)**2,G=Math.exp(-Math.min(60,q*2.2));I+=D*G,C+=G}v=(C>1e-12?I/C:0)*+a}let{q1:M,q2:w}=m(v),B=f(w,r(w)),_=qt(B.tw,-132,46)*c,A=B.fl>0?72*Math.tanh(B.fl/72):-62*Math.tanh(-B.fl/62),y=B.dv>0?34*Math.tanh(B.dv/34):-19*Math.tanh(-B.dv/19),b=he().crossVectors(h.n,l.v).normalize().multiplyScalar(A).addScaledVector(h.n,y*h.F.mi.out),E=b.length(),R=w.clone().multiply(Oe(l.v,_)).multiply(E>1e-4?Oe(b.clone().normalize(),E):new Be);return{q1:M,q2:w,qh:R,tw:_}}hold(t,e){let n=this.g.WQ,s=this.I["arm"+t];n[s].copy(e.q1),n[this.place("fore"+t)].copy(e.q2);let r=this.c["arm"+t].v;n[this.place("foreA"+t)].copy(e.q2).multiply(Oe(r,e.tw*.5)),n[this.place("foreB"+t)].copy(e.q2).multiply(Oe(r,e.tw)),n[this.place("hand"+t)].copy(e.qh)}half(t,e,n){let s=this.g.WQ,r=this.I[t],o=s[this.I[n]].clone();o.dot(s[this.I[e]])<0&&o.set(-o.x,-o.y,-o.z,-o.w),s[r].copy(s[this.I[e]]).slerp(o,.5),this.g.WP[r].copy(this.g.WP[this.I[n]])}solve(t){let e=this.g,n=this.I,s=e.WQ,r=e.WP,o=Oe(he(0,1,0),t.ry),a=he(t.x,0,t.z);this.H||this.hands();let c=n.hips;r[c].copy(this.loc[c]).add(he(...t.hip)).applyQuaternion(o).add(a),s[c].copy(o).multiply(vr(t.hipR)),this.bone("spine",vr(t.spineR)),this.bone("chest",vr(t.chestR)),this.bone("neck",vr(t.neckR)),this.bone("head",vr(t.headR));for(let l of"LR"){let h=this.H[l],d=h.f,u=t["a"+l],p=s[n.chest],g=this.d.k,x=t.tool?t["g"+l]:0,m=this.loc[n["arm"+l]],f=this.loc[n["clav"+l]].clone().applyQuaternion(p).add(r[n.chest]),v=null;if(x>0){let ht=t.tool,ot=ht.th*En,At=he(0,Math.sin(ot),Math.cos(ot)).applyQuaternion(o);v={ax:At,B:he(...ht.b).applyQuaternion(o).add(a).addScaledVector(At,ht["s"+l])}}let M=he(u.p[0]*d*g,u.p[1]*g,u.p[2]*g);v&&M.lerp(v.B.clone().sub(f).sub(m.clone().applyQuaternion(p)).applyQuaternion(p.clone().invert()),mt(0,1,x));let w=Math.atan2(M.y,Math.hypot(M.x,M.z))/En,B=20*mt(-25,80,w),_=13*mt(12,58,M.z)-7*mt(2,-24,M.z)+7*mt(4,-22,M.x*d);this.bone("clav"+l,vr([0,-d*((u.fw||0)+_),d*Math.max(t["sh"+l]*.55+B,t["sh"+l])]));let A=this.place("arm"+l),y=r[A],b=he(u.p[0]*d*g,u.p[1]*g,u.p[2]*g).applyQuaternion(p).add(f).add(m.clone().applyQuaternion(p));u.hk>0&&b.lerp(e.xf("head",he(...u.hd)),mt(0,1,u.hk));let E=this.c["arm"+l].v,R=ht=>ht.clone().multiply(Oe(E,d*u.tw)).multiply(Oe(he(0,0,1),-d*u.bend)).multiply(Oe(h.n,d*u.side)),I=this.arm(l,y,b,he(u.e[0]*d,u.e[1],u.e[2]).applyQuaternion(p),R,p,!1),C=null;if(v){let ht=v.ax,ot=v.B,At=()=>{let Ut=ot.clone().sub(y),k=qt(Ut.clone().normalize().dot(ht),-.95,.95);Ut.addScaledVector(ht,-Ut.dot(ht)).normalize();let me=qt((ot.y-y.y)/40),te=Ft(t.rl??-.3,-.12,me),pe=d>0?he().crossVectors(ht,Ut):he().crossVectors(Ut,ht);Ut.multiplyScalar(Math.cos(te)).addScaledVector(pe,-Math.sin(te)).normalize();let gt=d>0?he().crossVectors(ht,Ut):he().crossVectors(Ut,ht),Te=qt(Math.asin(k)*.6,-.5,.5);return Ut.multiplyScalar(Math.cos(Te)).addScaledVector(ht,Math.sin(Te)).normalize(),{u:Ut,n:gt}},{u:Tt,n:xt}=At(),bt=new ie().makeBasis(Tt,xt,he().crossVectors(Tt,xt)),kt=new ie().makeBasis(h.u,h.n,he().crossVectors(h.u,h.n)),Z=new Be().setFromRotationMatrix(bt).multiply(new Be().setFromRotationMatrix(kt).invert()),nt=qt((ot.y-y.y)/40),lt=he(d*.85,Ft(-.55,.05,nt),Ft(-.05,.55,nt)).applyQuaternion(p),Mt=8.15,pt=2.95,Wt=ot.clone().addScaledVector(Tt,-Mt).addScaledVector(xt,pt),It=this.arm(l,y,Wt,lt,()=>Z,p,!0);for(let Ut=0;Ut<2;Ut++){let k=h.u.clone().applyQuaternion(It.qh),me=h.n.clone().applyQuaternion(It.qh);Wt=ot.clone().addScaledVector(k,-Mt).addScaledVector(me,pt),It=this.arm(l,y,Wt,lt,()=>Z,p,!0)}let Zt=mt(0,1,x);if(Zt<1){let Ut=(te,pe)=>{let gt=pe.clone();return gt.dot(te)<0&&gt.set(-gt.x,-gt.y,-gt.z,-gt.w),te.clone().slerp(gt,Zt)},k=b.clone().lerp(Wt,Zt),me=Ut(I.qh,It.qh);I=this.arm(l,y,k,he(u.e[0]*d,u.e[1],u.e[2]).applyQuaternion(p).lerp(lt,Zt),()=>me,p,mt(0,.6,Zt))}else I=It;this.hold(l,I);let Nt=s[n["hand"+l]].clone().invert();C={P:ot.clone().sub(r[n["hand"+l]]).applyQuaternion(Nt),A:ht.clone().applyQuaternion(Nt).normalize()}}else this.hold(l,I);let D=x>0?mt(.72,1,x):0,L=u.f||[1,1,1,1,1],V=(u.sp??.4)*7;["th","in","mi","ri","pi"].forEach((ht,ot)=>{let At=qt((x>0?Ft(u.c,.2,Math.min(1,x*3)):u.c)*L[ot]*(ot>1?1+.05*ot:1),0,1.05),Tt,xt=0,bt=0,kt=[0,1.3,.2,-0,-1][ot]*0;if(ot){let nt=[0,-1.2,-.1,.9,2][ot]*V;Tt=[At<.5?4+At*62:35+(At-.5)*104,6+At*98,4+At*66],kt=nt}else Tt=[At*26,6+At*46,6+At*58],xt=10+At*42,bt=At*24-4;if(C&&D>0){let nt=(()=>{let lt=[-.7,0,.7].map(pt=>this.wrap(l,ht,C.P.clone().addScaledVector(h.n,pt*.45),C.A,t.tool.r||1.42)),Mt=lt[1];return Mt.a=Mt.a.map((pt,Wt)=>(lt[0].a[Wt]+2*pt+lt[2].a[Wt])/4),Mt})();Tt=Tt.map((lt,Mt)=>Ft(lt,nt.a[Mt],D)),xt=Ft(xt,nt.op,D),bt=Ft(bt,nt.ad,D),kt=Ft(kt,3*(ot?1:0),D)}t.fg?.[l+ht]&&(Tt=t.fg[l+ht].a||Tt,kt=t.fg[l+ht].s??kt,xt=t.fg[l+ht].op??xt,bt=t.fg[l+ht].ad??bt);let Z=this.finger(l,ht,Tt,kt,xt,bt);for(let nt=0;nt<3;nt++)this.bone(ht+(nt+1)+l,Z[nt]);for(let nt=0;nt<3;nt++)this.half(ht+(nt+1)+"h"+l,nt?ht+nt+l:"hand"+l,ht+(nt+1)+l)}),this.half("elbM"+l,"arm"+l,"fore"+l),this.half("wriM"+l,"foreB"+l,"hand"+l);let U=t["f"+l],q=this.place("thigh"+l),G=Oe(he(0,1,0),t.ry+d*(U.yaw??8)),Q=U.pitch||0,j=G.clone().multiply(Oe(he(1,0,0),Q)),H=this.d.V[Q>0?0:1],K=he(U.x*d,this.d.ank+(U.y||0),U.z).applyQuaternion(o).add(a).add(H.clone().applyQuaternion(G)).sub(H.clone().applyQuaternion(j)),O=he(d*(U.k??.16),0,1).applyQuaternion(o),[rt,ct]=this.ik("leg"+l,r[q],K,O);s[q].copy(rt),s[this.place("shin"+l)].copy(ct),s[this.place("foot"+l)].copy(j),this.half("kneM"+l,"thigh"+l,"shin"+l),this.bone("toe"+l,Oe(he(1,0,0),Q>0?-Q*.92:U.toe||0))}e.bones.forEach((l,h)=>{let d=this.par[h];d<0?(l.position.copy(r[h]),l.quaternion.copy(s[h])):l.quaternion.copy(s[d]).invert().multiply(s[h])})}},xn=(i,t,e=0,n=.22,s={})=>({p:i,e:t,tw:e,c:n,bend:0,side:0,f:[.8,.8,1,1.15,1.3],...s});function Bn(i){let t=Math.sin(i*1.75),e=Xt(i*.42,1),n=(s,r=1,o=1)=>Xt(i*o,s)*r;return{x:0,z:0,ry:0,hip:[e*2.4,-1.1+t*.18,n(2,.5)],hipR:[1+n(3,.8),n(4,3),e*2.6],spineR:[1.4+t*.7,n(5,2),-e*2],chestR:[-1.2-t*1.3,n(6,2.4),-e*1.5],neckR:[3+n(7,1.6),n(8,2.5),e*.8],headR:[-3+n(9,2.4,.8),n(10,5,.7),n(11,3,.6)],shL:t*.9+n(12,1),shR:t*.9+n(13,1),aL:xn([5.5+n(14,1.1)+e,-45.2+t*.3,4.5+n(15,1.8)],[.55,0,-1],12+n(16,8),.24+.06*n(17,1),{bend:-4+n(18,6),sp:.4}),aR:xn([5.5+n(19,1.1)-e,-45.2+t*.3,4.5+n(20,1.8)],[.55,0,-1],12+n(21,8),.24+.06*n(22,1),{bend:-4+n(23,6),sp:.4}),fL:{x:9.6,z:1.5,yaw:12},fR:{x:9.2,z:-1.2,yaw:9},face:{}}}var hn=(i,t,e=1)=>i.map((n,s)=>n+t[s]*e),Fn=(i,t,e)=>{let n={};for(let s in i){let r=i[s],o=t[s]??r;n[s]=Array.isArray(r)?r.map((a,c)=>Ft(a,o[c],e)):typeof r=="number"?Ft(r,o,e):typeof r=="object"?Fn({...o,...r},{...r,...o},e):r}return n},qh=Fn,Hf=(i,t)=>{let e=i[0][1];for(let n=1;n<i.length;n++){let[s,r,o=.2,a=.1]=i[n],c=(t-(s-o))/o;if(c<=0)break;let l;if(c<1)l=-a*Math.sin(Math.PI*qt(c/.35))*(c<.35)+mt(.15,1,c)**1.35;else{let h=t-s;l=1+a*1.1*Math.exp(-h*8)*Math.sin(h*24)}e=Fn(e,r,l)}return e};function Vf(i,t){let{T:e,v:n,lift:s=9,duty:r=.6,knee:o=0}=t,a=n*e,c=l=>{if(l=(l%1+1)%1,l<r){let u=l/r;return{z:a*r*(.5-u),y:0,pitch:u<.16?Ft(-22,0,mt(0,.16,u)):u>.6?Ft(0,t.toe??46,mt(.6,1,u)):0}}let h=(l-r)/(1-r),d=mt(0,1,h);return{z:a*r*(-.5+d),y:s*Math.sin(Math.PI*h)**1.2*(1-.35*h),pitch:Ft(t.toe??46,-24,mt(.05,.85,h))}};return[c(i/e),c(i/e+.5)]}var Wf=(i,t={})=>{let e=Bn(i),n=t.P||1.06,s=t.v||122,[r,o]=Vf(i,{T:n,v:s}),a=i/n*Math.PI*2,c=Math.sin(a+.5),l=Math.cos(a),h=Math.cos(a*2+.9);e.fL={x:6.2,yaw:5,...r},e.fR={x:6.2,yaw:5,...o},e.hip=[Math.sin(a+.35)*2.9,-3.6+h*1.7,0],e.hipR=[3,l*8,Math.sin(a+.1)*4.6],e.spineR=[2,-l*6,-Math.sin(a+.1)*3.2],e.chestR=[-1+h*1.2,-l*10,-Math.sin(a)*2.6],e.neckR=[2,l*4,Math.sin(a)*.8],e.headR=[-3+Math.cos(a*2+.2)*1.6+Xt(i,3)*1.5,l*4+Xt(i*.7,2)*5,Math.sin(a+.6)*1.6+Xt(i*.6,8)*2];let d=(u,p)=>{let g=Math.max(0,u);return xn([6+g*-2.2+Xt(i,p)*.6,-43+g*7.5-Math.abs(u)*.8,u*24+2],[.5,0,-1],16+u*18,.27+.07*Xt(i,p+3),{bend:-6-14*Math.sin(a+p+.9*0+(u>0?.5:0)),sp:.35})};return e.aL=d(-Math.cos(a-.15),4),e.aR=d(Math.cos(a-.15),9),e.shL=l*-2,e.shR=l*2,e},gx=i=>{let n=Wf(i,{P:.66,v:1}),[s,r]=Vf(i,{T:.66,v:330,duty:.36,lift:30,toe:62}),o=i/.66*Math.PI*2,a=Math.cos(o);n.fL={x:5,yaw:3,...s},n.fR={x:5,yaw:3,...r},n.hip=[Math.sin(o)*1.6,-7+Math.cos(o*2+2.2)*4.6,2],n.hipR=[9,a*11,Math.sin(o)*3],n.spineR=[7,-a*8,0],n.chestR=[5,-a*13,0],n.neckR=[-6,a*5,0],n.headR=[-9+Math.cos(o*2)*2,a*4,0];let c=l=>xn([4-Math.max(0,l)*7,-24+Math.max(0,l)*12-Math.max(0,-l)*4,l*25+9],[.45,-.25,-1],38,.72,{bend:0});return n.aL=c(-a),n.aR=c(a),n},Ax=60/112,Gf=[[6,5,9,-14,[14,-14,22],[10,-6,24],[15,6,0],[10,-2,0],8],[-6,9,-10,16,[6,-3,25],[18,-18,18],[13,2,0],[16,8,0],-9],[7,4,11,-8,[25,10,14],[9,-26,20],[17,-4,0],[9,3,9],10],[-5,10,-8,12,[12,-22,24],[26,12,12],[10,4,9],[16,-5,0],-7],[3,12,5,-20,[20,20,16],[20,20,16],[16,4,0],[16,4,0],3],[-8,5,-12,20,[10,-12,27],[24,-20,-8],[11,8,0],[18,-6,0],-11],[8,7,12,-18,[25,-20,-8],[8,-10,27],[18,-6,0],[11,9,0],11],[0,2,0,0,[17,30,12],[17,31,12],[12,0,5],[12,0,5],0]],vx=i=>{let t=i/Ax,e=Math.floor(t),n=t-e,s=mt(0,.62,n),r=Gf[(e*5+(e/8|0)*3)%8],o=Gf[((e+1)*5+((e+1)/8|0)*3)%8],a=g=>Array.isArray(r[g])?r[g].map((x,m)=>Ft(x,o[g][m],s)):Ft(r[g],o[g],s),c=Bn(i),l=Math.sin(Math.PI*n),h=.86+.18*Xt(i*.6,4),d=Xt(i*1.3,6);c.hip=[a(0)*h,-3-a(1)*.75*h-l*2.6,Xt(i,2)*1.5],c.hipR=[4+l*5,a(3)*-.45,a(2)*h],c.spineR=[4-l*7,a(3)*.4,-a(2)*.65],c.chestR=[-3+l*9,a(3)*.75,-a(2)*.5+d*3],c.neckR=[2-l*5,a(3)*-.35,a(8)*.4],c.headR=[-4+l*8,a(3)*-.6+d*6,a(8)*h],c.shL=l*7+d*3,c.shR=l*7-d*3;let u=(g,x)=>xn([g[0]+Xt(i*1.4,x)*2,g[1]+l*3,g[2]+Xt(i*1.2,x+2)*2],[1,-.55,-.35],40+30*Xt(i*.9,x),.42+.25*Math.sin(t*Math.PI+x),{bend:18*Math.sin(t*Math.PI*2+x-.9),side:10*Xt(i*2,x),sp:.7});c.aL=u(a(4),5),c.aR=u(a(5),9);let p=g=>{let x=a(g);return{x:x[0],z:x[1],y:Math.max(x[2]*l*.9,Math.abs(r[g][0]-o[g][0])+Math.abs(r[g][1]-o[g][1])>3?l*5*(n<.62?1:.3):0),yaw:16,pitch:x[2]>2?18*l:0,k:.35}};return c.fL=p(6),c.fR=p(7),c.face={smile:.75+.2*d,brow:.35+.25*l},c},Ms={hip:[0,-13,0],hipR:[4,-28,0],spineR:[5,-6,0],chestR:[4,-8,0],neckR:[2,16,0],headR:[-6,24,0],shL:3,shR:3,aL:xn([-4,1,33],[.7,-1,-.1],70,1,{f:[1,1,1,1,1]}),aR:xn([-9,-5,22],[.8,-1,-.2],70,1,{f:[1,1,1,1,1]}),fL:{x:9,z:21,yaw:6,k:.1},fR:{x:15,z:-20,yaw:42,k:.55}},Po=i=>({...Ms,...i}),$i=(i,t,e=70,n={})=>xn(i,t,e,1,{f:[1,1,1,1,1],...n}),Of=Po({hip:[1,-15,5],hipR:[5,-40,0],spineR:[7,-16,0],chestR:[6,-22,0],headR:[-6,40,0],neckR:[2,26,0],aL:$i([-9,1,46],[.9,-.6,0],150),shL:9}),zf=Po({hip:[2,-16,8],hipR:[6,24,0],spineR:[8,18,0],chestR:[6,26,0],neckR:[2,-26,0],headR:[-6,-32,0],aR:$i([-10,2,46.5],[.9,-.6,0],150),aL:$i([-8,-2,20],[.7,-1,-.1]),shR:9,fR:{x:12,z:-18,yaw:20,pitch:28,k:.1}}),xx=Po({hip:[-3,-17,2],hipR:[4,-54,6],spineR:[4,-26,6],chestR:[2,-34,4],neckR:[2,44,0],headR:[-4,56,0],aL:$i([4,4,30],[1,.35,-.1],60),shL:12,fL:{x:9,z:20,yaw:-26,pitch:24}}),Qf=Po({hip:[7,-5,2],hipR:[-8,10,-6],spineR:[2,6,4],chestR:[6,8,4],headR:[0,-10,0],neckR:[4,-8,0],fR:{x:6,z:22,y:60,yaw:8,pitch:18,k:.05},fL:{x:3,z:2,yaw:20},aL:$i([2,-6,26],[1,-.6,0]),aR:$i([6,-20,16],[1,-.4,-.3])}),wx=Po({hip:[9,-2,6],hipR:[-24,16,-9],spineR:[-6,8,6],chestR:[2,10,4],neckR:[14,-10,0],headR:[8,-12,0],fR:{x:3,z:72,y:88,yaw:4,pitch:-38,k:.02},fL:{x:2,z:-1,yaw:30,pitch:0},aL:$i([13,-14,18],[1,-.3,0]),aR:$i([20,-30,-18],[1,0,-.4])}),Mx=[[0,Ms],[.62,Of,.17,.16],[.95,Ms,.24],[1.18,zf,.18,.16],[1.55,Ms,.3],[1.84,xx,.2,.16],[2.24,Ms,.3],[2.62,Qf,.26,.1],[2.8,wx,.17,.1],[3.12,Qf,.26],[3.5,Ms,.36],[3.95,Of,.17,.16],[4.13,zf,.17,.14],[4.6,Ms,.36]],yx=[.62,1.18,1.84,2.8,3.95,4.13],_x=i=>{let e=i%4.9,n=Fn(Bn(i),Hf(Mx,e),1),s=Math.abs(Math.sin(i*5.6)),r=Xt(i*1.6,3);n.hip=hn(n.hip,[r*1.2,s*1.9-1,Xt(i,5)]),n.aL={...n.aL,p:hn(n.aL.p,[Xt(i*2,2),s*1.4+Xt(i*1.5,1),Xt(i*1.8,4)])},n.aR={...n.aR,p:hn(n.aR.p,[Xt(i*2,7),s*1.2,Xt(i*1.8,8)])};let o=0;for(let a of yx){let c=e-a;c>-.1&&c<.34&&(o=Math.max(o,c<0?mt(-.1,0,c):1-mt(.12,.34,c)))}return n.face={furrow:.8,squint:.25,shout:o},n.x=0,n.z=0,n.ry=0,n},Bx=(i,t)=>{let e=Bn(i),n=t?.say??.6,s=mt(0,.6,i),r=a=>Xt(i*1.25,a),o=Math.sin(i*3.9+Math.sin(i*1.3)*2)*n;return e.aL=Fn(e.aL,xn([1+r(3)*5,-20+r(5)*7+o*3.5,24+r(7)*5],[1,-.7,-.5],-35+r(9)*40,.2+.16*r(11),{bend:-10+o*16+r(13)*10,sp:.8,f:[.6,.7,1,1.2,1.35]}),s*(.6+.4*mt(-.3,.5,Xt(i*.55,2)))),e.aR=Fn(e.aR,xn([2+r(4)*5,-19+r(6)*8-o*3,24+r(8)*5],[1,-.7,-.5],-30+r(10)*42,.2+.16*r(12),{bend:-8-o*15+r(14)*10,sp:.8,f:[.6,.7,1,1.2,1.35]}),s*(.45+.55*mt(-.35,.45,Xt(i*.6,9)))),e.headR=hn(e.headR,[o*4.5,r(15)*8,r(16)*5]),e.chestR=hn(e.chestR,[o*1.6,r(17)*6,r(18)*2]),e.shL+=o*2+r(1)*2,e.shR+=o*2-r(1)*2,e},Ex=(i,t)=>{let e=Bn(i),n=mt(0,.45,i)*(1-mt((t?.d||3)-.5,(t?.d||3)-.05,i)),s=Math.sin(i*9.2),r=Math.sin(i*9.2-.8);return e.aR=Fn(e.aR,xn([16+s*4.5,24+Math.abs(s)*1.2,13],[1,-.8,-.25],-88+s*8,.06,{side:r*22,bend:-6,sp:1.1,f:[.4,1,1,1,1.4]}),n),e.shR+=9*n,e.chestR=hn(e.chestR,[-2*n,0,5*n]),e.hip=hn(e.hip,[2.5*n,0,0]),e.headR=hn(e.headR,[0,-5*n,7*n+s*1.2*n]),e.face={smile:.85*n+.15,brow:.45*n},e},Yf=(i,t)=>{let e=Bn(i),n=mt(0,.9,i),s=Math.sin(i*1.3);return e.aL=Fn(e.aL,xn([-12.4,-14+s*.6,23.5],[1,-.9,-.2],-8,.02,{bend:-40,sp:.05,f:[.2,1,1,1,1]}),n),e.aR=Fn(e.aR,xn([-12.4,-14+s*.6,23.5],[1,-.9,-.2],-8,.02,{bend:-40,sp:.05,f:[.2,1,1,1,1]}),n),e.neckR=hn(e.neckR,[13*n,0,0]),e.headR=hn(e.headR,[15*n+s*2,0,s*1.5]),e.spineR=hn(e.spineR,[4*n,0,0]),e.chestR=hn(e.chestR,[3*n,Xt(i*.6,4)*3,s*1.5]),e.face={blinkHold:n,sad:.35*n,brow:.3*n},e},bx=(i,t)=>{let e=Bn(i),n=i%1.5,s=mt(0,.36,n)*(1-mt(.4,.52,n)),r=qt((n-.5)/.52),o=n>.5&&n<1.02?4*r*(1-r)*34:0,a=mt(1,1.08,n)*(1-mt(1.1,1.45,n)),c=s+a*.8,l=o/34;e.hip=[0,-20*c+o,-5*c],e.hipR=[18*c,0,0],e.spineR=[12*c-8*l,0,0],e.chestR=[8*c-8*l,0,0],e.headR=[-20*c+4*l,0,Xt(i,4)*3];for(let h of"LR")e["a"+h]=Fn(Fn(e["a"+h],xn([9,-38,-22],[.5,0,-1],10,.3),s),xn([15,30,8],[1,-.3,-.4],-70,.05,{sp:1}),l**.6),e["f"+h]={x:10,z:0,y:Math.max(0,o-6*(1-l))*.98,yaw:11,pitch:n>.4&&n<1.02?38*(1-.4*l):0,k:.35};return e.face={smile:.6+.4*l,brow:l},e},Sx=(i,t)=>{let e=Bn(i),n=Hf([[0,{a:0,p:0,e:0}],[.55,{a:-46,p:2,e:-1},.34,.08],[1.75,{a:44,p:-2,e:1},.46,.08],[2.7,{a:4,p:0,e:0},.4,.06]],i);return e.headR=hn(e.headR,[n.p,n.a*.62,n.a*-.06]),e.neckR=hn(e.neckR,[0,n.a*.3,0]),e.chestR=hn(e.chestR,[0,n.a*.26,0]),e.spineR=hn(e.spineR,[0,n.a*.12,0]),e.face={look:[qt(n.a/46+n.e*.2,-1,1)*.8,0],brow:.35},e},Tx=(i,t)=>{let e=mt(0,1,i),n=Fn(Bn(i),Yf(Math.max(0,i-.5),t),1);return n.hip=[Xt(i,2)*.6*1,-41*e,-4*e],n.hipR=[2*e,0,0],n.fL={x:9,z:Ft(1.5,-40,e),yaw:4,y:10*Math.sin(Math.PI*e)+1.5*e,pitch:Ft(0,74,e),k:.12},n.fR={x:9,z:Ft(-1.2,-40,mt(.15,1,e)),yaw:4,y:1.5*e,pitch:Ft(0,74,e),k:.12},n},Ai={test:{n:"Hand test",f:i=>Nf(i),d:14},chop:{n:"Cut firewood",f:i=>qf(i),d:14.5},stand:{n:"Stand",f:Bn,d:2.5},walk:{n:"Walk",f:Wf,d:3,v:122},run:{n:"Run",f:gx,d:2.5,v:330},talk:{n:"Talk",f:Bx,d:3.5},wave:{n:"Wave",f:Ex,d:2.8},dance:{n:"Dance",f:vx,d:4.3},fight:{n:"Fight",f:_x,d:4.9},jump:{n:"Jump",f:bx,d:1.5},look:{n:"Look round",f:Sx,d:3},pray:{n:"Pray",f:Yf,d:4},kneel:{n:"Kneel and pray",f:Tx,d:4}};function nc(i,t){let e=0,n=i.start?.[0]||0,s=i.start?.[1]||0,r=null,o=null,a=0,c=n,l=s,h=i.acts.length?i.acts:[{do:"stand",d:3}];for(let d=0;d<h.length;d++){let u=h[d],p=Ai[u.do]||Ai.stand,g=u.ry||0,x=p.v||0,m=d===h.length-1;if(t<e+u.d||m){let v=Math.max(0,t-e),M=Math.min(v,m?1e9:u.d),w=(_,A,y,b,E)=>{let R=A.f(y,_);R.ry=(R.ry||0)+(_.ry||0);let I=(A.v||0)*Math.min(y,_.d+9);return R.x=b+Math.sin((_.ry||0)*En)*I,R.z=E+Math.cos((_.ry||0)*En)*I,R},B=w(u,p,M,n,s);if(r&&v<.5){let _=mt(0,.5,v),A=w(r.a,r.A,r.a.d+v*0+Math.min(v,.5)*(r.A.v?0:1),c,l);A.x=n,A.z=s;let y=Fn(A,B,_);for(let b of["fL","fR"]){let E=Math.hypot(A[b].x-B[b].x,A[b].z-B[b].z,(A[b].y||0)-(B[b].y||0));y[b].y=(y[b].y||0)+Math.min(9,E*.4)*Math.sin(Math.PI*_)*(b==="fL"?1:.8)}y.x=B.x,y.z=B.z,B=y}return B.act=u,B}c=n,l=s;let f=x*u.d;n+=Math.sin(g*En)*f,s+=Math.cos(g*En)*f,e+=u.d,r={a:u,A:p}}}var zn=i=>i.acts.reduce((t,e)=>t+e.d,0)||3,Cx={A:[.82,.12,0,0],E:[.48,.5,0,.2],I:[.22,.85,0,.3],O:[.55,0,.8,0],U:[.2,0,1,0],M:[0,0,0,0,1],F:[.07,.25,0,0],L:[.3,.15,0,1],S:[.09,.55,0,.4],H:[.15,0,.55,.2],R:[.2,0,.42,.5],K:[.3,.15,0,.1],T:[.17,.25,0,.9]},ec={whisper:[.4,.24,.55,1.05],talk:[.74,.5,.9,1],shout:[1.55,1,1,1.28]},Px=[["tion","HAT"],["igh","AI"],["ough","O"],["oo","U"],["ee","I"],["ea","I"],["ai","EI"],["ay","EI"],["ey","EI"],["oa","OU"],["ow","AU"],["ou","AU"],["oi","OI"],["oy","OI"],["au","O"],["aw","O"],["er","ER"],["ir","ER"],["ur","ER"],["sh","H"],["ch","H"],["th","L"],["ph","F"],["wh","U"],["ck","K"],["ng","K"],["qu","KU"],["a","A"],["e","E"],["i","I"],["o","O"],["u","A"],["y","I"],["b","M"],["p","M"],["m","M"],["f","F"],["v","F"],["l","L"],["r","R"],["w","U"],["j","H"],["s","S"],["z","S"],["x","KS"],["c","K"],["k","K"],["g","K"],["h","K"],["t","T"],["d","T"],["n","T"]];function Jh(i,t){let e=[],n=0,s="AEIOU",r=(ec[t]||ec.talk)[3];for(let o of i.toLowerCase().split(/(\s+|[,.!?;:]+)/))if(o){if(/^\s+$/.test(o)){n+=.025;continue}if(/^[,.!?;:]/.test(o)){n+=/[,;:]/.test(o)?.2:.34;continue}o=o.replace(/[^a-z\u00c0-\u024f\u1e00-\u1eff]/g,"").normalize("NFD").replace(/[\u0300-\u036f]/g,""),o=o.length>3?o.replace(/([^aeiou])e$/,"$1"):o;for(let a=0;a<o.length;){let c=Px.find(([l])=>o.startsWith(l,a))||[o[a],""];for(let l of c[1]){let h=s.includes(l),d=h?.115*r*(t==="shout"?1.25:1):.066,u=e[e.length-1];u&&u.v===l&&n-u.b<.01?(u.b+=d*.4,n+=d*.4):(e.push({v:l,a:n,b:n+d}),n+=d)}a+=c[0].length}}return{list:e,d:n}}function Rx(i){let t=i._s?.k===i.text+i.mode?i._s:i._s={k:i.text+i.mode,...Jh(i.text,i.mode)};return i.voice?i.voice.d:t.d}function Xf(i,t){let e={jaw:0,wide:0,round:0,tongue:0,press:0,on:0,mode:null,loud:0};for(let n of i){let s=Rx(n),r=t-n.t;if(r<-.12||r>s+.15)continue;let o=n._s,[a,c,l]=ec[n.mode]||ec.talk,h=r,d=1;if(n.voice){let m=n.voice,f=qt(Math.floor(r*100),0,m.env.length-1);d=qt(m.env[f]*1.25),h=m.cum[f]*o.d}h+=.035;let u=0,p=[0,0,0,0],g=0;for(let m of o.list){let f=(m.a+m.b)/2,v=(m.b-m.a)/2,M=Math.max(0,Math.abs(h-f)-v*.45);if(M>.16)continue;let w=Math.exp(-((M/.042)**2))*(m.v==="M"?1.5:"AEIOU".includes(m.v)?1:.75),B=Cx[m.v];u+=w;for(let _=0;_<4;_++)p[_]+=B[_]*w;B[4]&&(g=Math.max(g,Math.exp(-((Math.max(0,Math.abs(h-f)-v*.5)/.026)**2))))}let x=mt(-.1,.02,r)*(1-mt(s-.02,s+.14,r))*mt(0,.55,u);u>1e-4&&(e.jaw=Math.min(c,p[0]/u*a)*x*(n.voice?.25+.85*d:1)*(1-g),e.wide=p[1]/u*l*x*(1-g),e.round=p[2]/u*x*(1-g*.8),e.tongue=p[3]/u*x,e.press=g*x,e.on=x,e.mode=n.mode,e.loud=x*(n.voice?d:.55+.45*p[0]/u))}return e}var ts=i=>{let t=i.length,e=i.map(r=>r[0]),n=i[0].length-1,s=[];for(let r=1;r<=n;r++){let o=i.map(l=>l[r]),a=[],c=[];for(let l=0;l<t-1;l++)a.push((o[l+1]-o[l])/(e[l+1]-e[l]));c[0]=0,c[t-1]=0;for(let l=1;l<t-1;l++)if(a[l-1]*a[l]<=0)c[l]=0;else{let h=2*(e[l+1]-e[l])+e[l]-e[l-1],d=e[l+1]-e[l]+2*(e[l]-e[l-1]);c[l]=(h+d)/(h/a[l-1]+d/a[l])}s.push([o,c])}return r=>{let o=0;if(r<=e[0])return s.map(([d])=>d[0]);if(r>=e[t-1])return s.map(([d])=>d[t-1]);for(;r>e[o+1];)o++;let a=e[o+1]-e[o],c=(r-e[o])/a,l=c*c,h=l*c;return s.map(([d,u])=>d[o]*(2*h-3*l+1)+u[o]*a*(h-2*l+c)+d[o+1]*(3*l-2*h)+u[o+1]*a*(h-l))}},Qn=[2.35,5.25,8.05],Hn=14.5,ze={x:0,z:114,top:38,r:25},Ro={r:13.5,h:43},Zh=(i,t)=>[[i-1.3,2,96,34,-3,8,21],[i-1.02,2,108,31,34,8,29],[i-.74,1,140,34,90,8,26],[i-.6,0,160,28,118,8,26],[i-.47,0,178+t,13,148,8,23],[i-.29,0,188+t,-5,177,8,21],[i-.2,0,189+t,-3,187,8,21],[i-.115,0,177,34,142,8,21],[i-.05,0,141,57+Math.max(0,t)*4,62,8,21]],Dx=ts([[0,2,95,36,-6.5,8,20],[.75,2,95,36,-6.5,8,20],...Zh(2.35,-13),[2.35,0,95,37,-9,8,21],[2.41,0,96,36.6,-8.2,8,21],[2.47,0,95,37,-9,8,21],[2.85,0,95.5,37,-8.6,8,21],[3.05,0,100,36.5,-12.7,8,24],[3.22,0,89,37,-4.5,8,25],[3.42,0,102,36,-14,8,25],[3.62,0,104,30,-3,8,25],[3.8,1,101,31,3,8,23],...Zh(5.25,-2),[5.25,0,92,37,-12,8,21],[5.31,0,93,36.6,-11.2,8,21],[5.37,0,92,37,-12,8,21],[5.72,0,92.5,37,-11.6,8,21],[5.9,0,94,36.5,-13.5,8,24],[6.08,0,84,37,-6,8,25],[6.26,0,97,36,-16,8,25],[6.46,2,98,31,2,8,23],...Zh(8.05,9),[8.05,0,71.5,37,-17.5,8,21],[8.12,0,72.6,36.8,-16.7,8,21],[8.19,0,71.5,37,-17.5,8,21],[9,0,71.8,37,-17.3,8,21],[9.6,0,71.5,37,-17.5,8,21]]),ic=[-7,-2,11,9,7,8,2,2,2,0],jh=(i,t=1,e=0)=>[[i-1.3,...ic],[i-.8,-4,1,4,2,0,8,9,9,-5,0],[i-.46,-1,5,-5,-5,-6,9,13,17,-3,5],[i-.27,1.5,8,-9*t,-8*t,-9*t,10,17,21,0,13],[i-.18,1.2,8,-8,-7,-8,10,16,20,1,14],[i-.1,-5,5,5,3,1,8,8,13,2,5],[i,-15-e,-9,23+e*.5,11+e*.3,8+e*.2,2,-3,1,2,0],[i+.12,-18-e,-10,26+e*.5,13+e*.3,10+e*.2,1,-1,-1,2,0],[i+.5,-15-e,-8,23+e*.5,12,9,3,1,2,1,0]],Ix=ts([[0,...ic],...jh(2.35,.6),[3.05,-12,-7,16,9,7,5,4,5,-6,0],[3.22,-15,-10,22,11,8,3,2,3,5,0],[3.42,-10,-12,9,6,4,6,6,7,-4,0],[3.75,...ic],...jh(5.25,1.05),[5.9,-12,-7,16,9,7,5,4,5,-6,0],[6.08,-15,-10,22,11,8,3,2,3,5,0],[6.26,-9,-13,8,6,4,6,6,7,-4,0],[6.55,...ic],...jh(8.05,1.35,11),[9,-20,-9,27,13,10,4,6,4,2,0],[9.75,-7,-3,9,7,5,5,2,3,0,0],[10.4,-3,0,1,1,-3,1,-2,4,-3,0],[11.6,-3,0,1,1,-4,0,-4,4,4,0],[12.6,-3.2,0,2,3,0,3,1,3,0,0],[Hn,-3,0,2,2,0,2,-2,3,0,0]]),Fx=ts([[0,.1,0,0,.75,.25,0,-.55,0],[1.1,.03,.15,0,.85,.3,0,-.5,0],[2,0,.95,.35,1,.5,0,-.55,0],[2.24,.15,.9,.5,1,.6,.1,-.6,0],[2.33,.62,.35,.7,1,.9,.85,-.6,0],[2.5,.42,.2,.35,1,.7,.35,-.6,0],[2.8,.14,.1,0,.9,.4,0,-.6,0],[3.05,.02,1,.3,1,.6,.1,-.6,0],[3.42,.04,1,.4,1,.7,.2,-.55,0],[3.6,.3,.1,.1,.8,.3,0,-.5,0],[4.1,.05,.3,0,.9,.3,0,-.5,0],[4.9,0,1,.4,1,.55,0,-.55,0],[5.14,.2,.9,.5,1,.7,.1,-.6,0],[5.23,.75,.4,.8,1,1,.9,-.6,0],[5.4,.5,.25,.4,1,.8,.4,-.6,0],[5.75,.15,.1,0,.9,.4,0,-.6,0],[5.92,.02,1,.35,1,.7,.15,-.6,0],[6.26,.03,1,.45,1,.75,.25,-.5,0],[6.45,.36,.1,.1,.85,.3,0,-.5,0],[6.95,.06,.4,0,.95,.35,0,-.5,0],[7.7,0,1,.45,1,.6,0,-.55,0],[7.93,.25,.9,.6,1,.8,.1,-.6,0],[8.03,.98,.3,1,1,1,.92,-.6,0],[8.28,.72,.2,.6,1,.8,.3,-.65,0],[8.7,.32,0,.1,.75,.4,0,-.6,.3],[9.3,.26,0,0,.55,.3,0,-.5,-.2],[10,.24,0,0,.45,.3,.1,-.2,0],[10.6,.2,.2,.2,.5,.75,.9,0,0],[11.5,.18,.2,.2,.5,.7,.9,0,0],[11.85,.26,0,0,.4,.3,.05,-.1,0],[12.2,.15,0,0,.6,.35,0,-.55,.35],[12.75,.08,0,0,.6,.35,.1,-.5,.3],[13.05,.1,0,0,.55,.2,0,0,0],[13.7,.02,0,0,.8,.38,0,0,0],[Hn,.02,0,0,.9,.42,0,0,0]]),Ux=ts([[0,1,1],[8.95,1,1],[9.45,0,1],[9.95,0,0],[Hn,0,0]]),Lx=ts([[9.6,0,6,-50,6,.4,-.9,-.4,0,9,166,20],[10.15,.8,-4,4,30,1,0,.5,.35,9,167,20],[10.5,1,-16,18,24,1,.2,.45,1,9.5,172.2,14.4],[10.95,1,-14,20,22,1,.25,.45,1,3,173,15.6],[11.45,1,-3,20,18.5,1,.25,.3,1,-6.5,172.4,13.6],[11.68,.95,4,14,20,1,.1,.2,.55,-13,170,13],[12.45,0,7,-46,8,.5,-.8,-.5,0,-20,150,10],[Hn,0,7,-50,5,.5,-.8,-.5,0,-20,150,10]]);function qf(i){i=Math.min(i,Hn);let t=Bn(i),e=[.035,.035,.03,.012,0,-.04,-.06,.01,.03,.04],n=e.map((v,M)=>Ix(i+v)[M]),s=Qn.reduce((v,M,w)=>{let B=i-M,_=1+.16*w;return v-_*4.2*Math.exp(-(((B+.52)/.34)**2))+_*4.6*Math.exp(-(((B-.1)/.2)**2))*(B>-.4?1:0)},0),r=[[2.35,3.05,3.22,3.42],[5.25,5.9,6.08,6.26]].reduce((v,M)=>v+[1,2,3].reduce((w,B)=>w+(B%2?1:-1)*Math.exp(-(((i-M[B])/.1)**2)),0),0),o=Dx(i),a=Fx(i),c=Ux(i),l=mt(1.5,9,i),h=Math.sin(i*6.6+1.2*Math.sin(i*.9))*(.35+.65*l),d=Qn.reduce((v,M)=>v*(1-mt(.75,.3,Math.abs(i-M+.15))),1),u=h*d,p=Qn.reduce((v,M)=>{let w=i-M;return v+(w>=0?Math.exp(-w*11)*Math.sin(w*58):0)},0);t.hip=[s+r*1.6+Xt(i*.6,2)*1+(i>9.4?Xt(i*.5,7)*1.6:0),n[0]+u*.35+p*.5,n[1]],t.hipR=[n[2]+u*.6,n[8]*.35+s*-.9+Xt(i*.6,4)*1.3,s*-.75+Xt(i*.5,1)*1],t.spineR=[n[3]-u*1.3,n[8]*.4+s*.5+r*2,s*.55-Xt(i*.5,1)*.9],t.chestR=[n[4]-u*2.6+p*1.2,n[8]*.6+s*.8+r*3+Xt(i*.7,3)*1.3,s*.45+Xt(i*.6,9)*1],t.neckR=[n[5]+u*1.1+p*1.5,Xt(i*.6,5)*2,0],t.headR=[n[6]+u*1.4+p*2.5+Xt(i*.9,8)*1.4,Xt(i*.55,6)*(2+2*mt(9,10,i))+15*mt(12.1,13.3,i),-s*.35+Xt(i*.6,12)*1.6],t.shL=n[7]+u*2.4,t.shR=n[7]+u*2.4;let g=n[9],x=(v,M,w,B)=>({x:v,z:M,yaw:w,pitch:Math.max(0,g),y:0,k:.42,...B});t.fL=x(16.5,10,17),t.fR=x(17.5,-8,22);for(let[v,M]of[[3.72,3],[6.42,-3]]){let w=qt((i-v)/.34);w>0&&w<1&&(t.fR.y+=4.5*Math.sin(Math.PI*w),t.fR.pitch+=10*Math.sin(Math.PI*w)),t.fR.z+=M*mt(0,1,w)}{let v=qt((i-9.7)/.42);t.fL.z-=5*mt(0,1,v),t.fL.y+=4*Math.sin(Math.PI*v),t.fL.x-=3*mt(0,1,v)}let m=Lx(i);if(m[0]>0){let v=mt(0,1,m[0]),M=t.aR;t.aR={...M,p:M.p.map((w,B)=>Ft(w,m[1+B],v)),e:M.e.map((w,B)=>Ft(w,m[4+B],v)),hk:m[7],hd:[m[8],m[9],m[10]],tw:Ft(M.tw,38,v),c:Ft(M.c,.55,v),bend:Ft(M.bend,12,v)},t.shR+=8*v,t.headR[1]+=Ft(8,-9,mt(10.6,11.5,i))*v,t.headR[0]+=5*v,t.neckR[2]+=4*v}for(let v of"LR"){let M=t["a"+v];M.c=Ft(M.c,.34,.5)}t.tool={b:[o[0],o[1],o[2]],th:o[3],sL:o[4],sR:o[5]};{let v=mt(12,12.3,i)*(1-mt(12.75,13.15,i));t.headR[0]+=9*v,t.headR[1]-=10*v;let M=mt(13.2,13.5,i)*(1-mt(13.5,13.95,i));t.headR[0]+=5*M}{let v=mt(9,9.3,i)*(1-mt(9.9,10.5,i));t.aL.p[0]+=9*v,t.aL.p[2]+=5*v}t.gL=c[0],t.gR=c[1],t.sq=.86;let f=.5+.5*Math.sin(i*6.6+1.2*Math.sin(i*.9)-.6);return t.face={jaw:qt(a[0]+f*.1*l*d*(1-a[1])*(1-mt(11.8,13.2,i))),grit:a[1],wide:a[2],furrow:a[3],squint:a[4],blinkHold:a[5],sad:.25*mt(8.6,10,i)*(1-mt(12,13,i)),look:i>12.95?null:[a[7]+Xt(i*1.4,3)*.1,a[6]],round:.35*f*mt(9,10,i)*(1-a[1])*(1-mt(11.8,13.2,i))},t.sweat=Ft(.66,1,mt(0,9,i))-.28*mt(10.6,11.5,i),t.wet=Ft(.4,1,mt(0,10,i)),t}var Kh=i=>t=>i(t)[0],Jf=Kh(ts([[0,232],[1.6,322],[2.7,306],[3.5,262],[4.5,318],[5.6,300],[6.4,250],[7.3,306],[8.6,292],[9.8,226],[11.2,132],[13,92],[Hn,80]])),Zf=Kh(ts([[0,92],[1.6,117],[2.7,108],[3.5,96],[4.5,116],[5.6,108],[6.4,96],[7.3,118],[8.6,96],[9.8,104],[11.2,146],[13,153],[Hn,155]])),jf=Kh(ts([[0,46],[1.45,26],[2.08,12],[2.5,40],[3.4,42],[4.35,26],[4.98,12],[5.4,36],[6.3,38],[7.2,26],[7.8,14],[8.2,40],[8.9,46],[10,22],[11.2,4],[Hn,0]])),sc=(i,t,e,n)=>{let s=document.createElement("canvas");s.width=i,s.height=t,e(s.getContext("2d"),i,t);let r=new Kn(s);return r.colorSpace=Re,r.wrapS=r.wrapT=Ei,r.anisotropy=8,n&&r.repeat.set(...n),r};function kx(){let i=ii(21),t=sc(512,512,(r,o,a)=>{r.fillStyle="#4c382b",r.fillRect(0,0,o,a);for(let c=0;c<900;c++){let l=i()*o,h=i()*a,d=30+i()*110,u=2+i()*7;r.globalAlpha=.25+i()*.5,r.strokeStyle=["#2b1d15","#6d5342","#7f6651","#3a281d"][i()*4|0],r.lineWidth=u;for(let p of[-o,0,o])for(let g of[-a,0,a])r.beginPath(),r.moveTo(l+p,h+g),r.bezierCurveTo(l+p+(i()-.5)*14,h+g+d*.3,l+p+8*Math.sin(c),h+g+d*.6,l+p+5*Math.cos(c),h+g+d),r.stroke()}r.globalAlpha=1}),e=sc(512,512,(r,o,a)=>{r.fillStyle="#c79a63",r.fillRect(0,0,o,a);let c=o/2;for(let l=62;l>0;l--){r.beginPath();for(let h=0;h<=90;h++){let d=h/90*6.283,u=c*l/62*(1+.035*Math.sin(d*3+1)+.02*Math.sin(d*7+l*.1));r[h?"lineTo":"moveTo"](c+Math.cos(d)*u+6,c+Math.sin(d)*u-4)}r.fillStyle=l%2?`hsl(${29+i()*5},${46+i()*8}%,${(l>55?40:58)+i()*7}%)`:`hsl(26,48%,${(l>55?32:46)+i()*6}%)`,r.fill()}r.strokeStyle="#6a4526";for(let l=0;l<46;l++){let h=i()*6.283,d=i()*c*.4,u=d+c*(.2+i()*.6);r.globalAlpha=.35+i()*.4,r.lineWidth=.8+i()*2.2,r.beginPath(),r.moveTo(c+Math.cos(h)*d,c+Math.sin(h)*d),r.lineTo(c+Math.cos(h+.03)*u,c+Math.sin(h+.03)*u),r.stroke()}r.globalAlpha=1}),n=sc(512,512,(r,o,a)=>{r.fillStyle="#d8ac74",r.fillRect(0,0,o,a);for(let c=0;c<1500;c++){let l=i()*o,h=i()*a,d=60+i()*340;r.globalAlpha=.12+i()*.3,r.strokeStyle=["#a97642","#edc995","#8d5c31","#c89255","#f3d8ab"][i()*5|0],r.lineWidth=.8+i()*3;for(let u of[-a,0])r.beginPath(),r.moveTo(l,h+u),r.bezierCurveTo(l+4*Math.sin(c),h+u+d*.3,l+(i()-.5)*8,h+u+d*.7,l+(i()-.5)*8,h+u+d),r.stroke()}r.globalAlpha=1}),s=(r,o)=>new vn({map:r,bumpMap:r,bumpScale:3,roughness:.9,...o});return{bark:s(t,{bumpScale:7}),end:s(e),split:s(n,{bumpScale:4}),r:i}}function Do(i,t,e,n,s,r=16){let o=ii(s),a=n-e>6.2,c=a?48:Math.max(8,Math.round((n-e)*8)),l=[],h=[],d=[],u=[],p=(f,v)=>i*(1+.045*Math.sin(f*3+s)+.03*Math.sin(f*7+v*.12+s*2)+.02*Math.sin(f*13+v*.3)),g=(f,v,M)=>.55*Math.sin(f*1.9+M)*Math.sin(v*.11+M)+.35*Math.sin(f*4.7+v*.05)+.2*Math.sin(f*9+M*3),x=(f,v,M,w,B)=>{let _=l.length/3,A=d.length;for(let y=0;y<=f;y++)for(let b=0;b<=v;b++)l.push(...M(y/f,b/v)),h.push(...B(y/f,b/v));for(let y=0;y<f;y++)for(let b=0;b<v;b++){let E=_+y*(v+1)+b,R=E+v+1;d.push(E,R,E+1,E+1,R,R+1)}u.push([A,d.length-A,w])};x(c,r,(f,v)=>{let M=Ft(e,n,f),w=v*t,B=p(M,w);return[Math.sin(M)*B,w,Math.cos(M)*B]},0,(f,v)=>[f*(n-e)*i/26,v*t/40]);for(let f of[1,0])x(c,8,(v,M)=>{let w=Ft(f?e:n,f?n:e,v),B=p(w,f*t)*(1-M);return[Math.sin(w)*B,f*t+(f?1:-1)*(.12*Math.sin(B*2.1+w*5)),Math.cos(w)*B]},1,(v,M)=>{let w=Ft(f?e:n,f?n:e,v);return[.5+.49*Math.sin(w)*(1-M),.5+.49*Math.cos(w)*(1-M)]});if(!a)for(let[f,v]of[[e,1],[n,-1]])x(10,r*2,(M,w)=>{let B=v>0?M:1-M,_=w*t,A=p(f,_)*B,y=g(A,_,s)*Math.min(1,B*(1-B)*8+0)*Math.min(1,(1-w)*10+.2);return[Math.sin(f)*A+Math.cos(f)*y*v,_,Math.cos(f)*A-Math.sin(f)*y*v]},2,(M,w)=>[(v>0?M:1-M)*i/30+f,w*t/60]);let m=new ye;return m.setAttribute("position",new se(l,3)),m.setAttribute("uv",new se(h,2)),m.setIndex(d),u.forEach(f=>m.addGroup(...f)),m.computeVertexNormals(),m}var rc=class{constructor(t){let e=this.W=kx(),n=e.r,s=[e.bark,e.end,e.split],r=this.g=new Fe;t.add(r);let o=(H,K=r)=>(H.traverse(O=>{O.isMesh&&(O.castShadow=O.receiveShadow=!0)}),K.add(H),H),a=o(new Vt(Do(ze.r,ze.top,0,Math.PI*2,5,14),s));a.position.set(ze.x,0,ze.z);{let H=a.geometry.attributes.position;for(let K=0;K<H.count;K++){let O=H.getY(K),rt=1+.22*Math.pow(1-qt(O/ze.top),3);H.setX(K,H.getX(K)*rt),H.setZ(K,H.getZ(K)*rt)}a.geometry.computeVertexNormals()}this.half=[1,-1].map(H=>o(new Vt(Do(Ro.r,Ro.h,H>0?0:Math.PI,H>0?Math.PI:Math.PI*2,9,18),s)));let c=this.axe=new Fe;r.add(c);let l=[],h=40;for(let H=0;H<=h;H++){let K=H/h*83;l.push(Me(0,K,-1.1*Math.sin(qt((K-2)/46)*Math.PI)*.9+(K<7?-(1-K/7)*1.6:0)))}let d=new ei(new Pn(l),60,1,14),u=d.attributes.position,p=new Pn(l);for(let H=0;H<u.count;H++){let K=Math.floor(H/15)/60,O=p.getPointAt(K),rt=O.clone(),ct=O.y,ht=1.28+.45*Math.exp(-(((ct-2)/3.5)**2))+.25*mt(55,80,ct),ot=Me().fromBufferAttribute(u,H).sub(O);ot.x*=ht*.8,ot.z*=ht*1.28,rt.copy(O).add(ot),u.setXYZ(H,rt.x,rt.y,rt.z)}d.computeVertexNormals();let g=sc(256,1024,(H,K,O)=>{H.fillStyle="#a8733f",H.fillRect(0,0,K,O);for(let ct=0;ct<500;ct++){H.globalAlpha=.1+n()*.25,H.strokeStyle=["#6d431f","#c99055","#8a5a2d"][n()*3|0],H.lineWidth=1+n()*4;let ht=n()*K;H.beginPath(),H.moveTo(ht,0),H.bezierCurveTo(ht+9*Math.sin(ct),O*.3,ht-9,O*.6,ht+6,O),H.stroke()}H.globalAlpha=.35;let rt=H.createLinearGradient(0,0,0,O);rt.addColorStop(0,"#3a2413"),rt.addColorStop(.4,"#3a241300"),H.fillStyle=rt,H.fillRect(0,0,K,O),H.globalAlpha=1});g.rotation=Math.PI/2;let x=new qe({map:g,roughness:.55,clearcoat:.2,clearcoatRoughness:.5});c.add(new Vt(d,x));let m=new Vt(new Mn(1.5,16,10),x);m.scale.set(.9,.5,1.5),m.position.set(0,.2,-1.6),c.add(m);{let O=[],rt=[],ct=[],ht=Tt=>{let xt=(Tt+4.6)/14.6,bt=Ft(2.05,.03,Math.pow(qt((xt-.3)/.7),.85))*(xt<.3?.97:1),kt=Ft(3.6,3.7,qt(xt*2))+3*Math.pow(qt((xt-.42)/.58),2.1),Z=.9*Math.pow(qt((xt-.4)/.6),2);return[bt,kt,Z]};for(let Tt=0;Tt<=26;Tt++){let xt=-4.6+14.6*Tt/26,[bt,kt,Z]=ht(xt);for(let nt=0;nt<20;nt++){let lt=nt/20*6.283,Mt=Math.cos(lt),pt=Math.sin(lt),Wt=.32,It=Math.sign(Mt)*Math.pow(Math.abs(Mt),Wt)*bt,Zt=Math.sign(pt)*Math.pow(Math.abs(pt),Wt)*kt-Z,Nt=(1-Math.pow(Math.abs(Zt+Z)/kt,2))*(Tt===26?1:Tt/26)*0+-.9*Math.pow((Zt+Z)/kt,2)*Math.pow(Tt/26,3)*1.4;O.push(It,Zt,xt+Nt);let Ut=mt(.8,.93,Tt/26);rt.push(Ft(.1,.62,Ut),Ft(.1,.63,Ut),Ft(.115,.66,Ut))}}for(let Tt=0;Tt<26;Tt++)for(let xt=0;xt<20;xt++){let bt=Tt*20+xt,kt=Tt*20+(xt+1)%20,Z=bt+20,nt=kt+20;ct.push(bt,kt,Z,kt,nt,Z)}for(let[Tt,xt]of[[0,1],[520,-1]])for(let bt=1;bt<19;bt++)xt>0?ct.push(Tt,Tt+bt+1,Tt+bt):ct.push(Tt,Tt+bt,Tt+bt+1);let ot=new ye;ot.setAttribute("position",new se(O,3)),ot.setAttribute("color",new se(rt,3)),ot.setIndex(ct),ot.computeVertexNormals();let At=new Vt(ot,new vn({vertexColors:!0,metalness:.85,roughness:.36,side:De}));At.position.y=78.5,c.add(At)}c.traverse(H=>{H.isMesh&&(H.castShadow=H.receiveShadow=!0)});let f=[Do(12,58,0,Math.PI,31,10),Do(13,58,0,Math.PI*.6,32,10),Do(10,58,0,6.2832,33,10)],v=-560,M=-60,w=0,B=0;for(let H of[8,7,6,5,3]){for(let K=0;K<H;K++){let O=o(new Vt(f[n()*2.6|0],s));O.position.set(v+(K-(H-1)/2)*0+(n()-.5)*7-29,B+9,M+(K-(H-1)/2)*21.5+(n()-.5)*3),O.rotation.set(0,0,-Math.PI/2),O.rotateY(n()*6),O.scale.set(1+n()*.15,.92+n()*.16,1+n()*.15)}B+=13.5,w++}for(let[H,K,O,rt]of[[150,70,.6,0],[178,28,1.9,1],[-120,185,2.4,0],[92,232,.2,1],[205,118,2.6,2]]){let ct=o(new Vt(f[rt],s));ct.position.set(H,rt===2?10:7,K),ct.rotation.set(0,O,-Math.PI/2,"YXZ"),ct.scale.setScalar(.8);{let ht=ct.quaternion.clone(),ot=ct.geometry.attributes.position,At=Me(),Tt=1e9,xt=ht;for(let bt=0;bt<48;bt++){ct.quaternion.copy(ht),ct.rotateY(bt*Math.PI/24);let kt=1e9,Z=0,nt=0;for(let lt=0;lt<ot.count;lt+=3)At.fromBufferAttribute(ot,lt).applyQuaternion(ct.quaternion),kt=Math.min(kt,At.y),Z+=At.y,nt++;Z/nt-kt<Tt&&(Tt=Z/nt-kt,xt=ct.quaternion.clone())}ct.quaternion.copy(xt)}n(),ct.updateMatrixWorld(!0),ct.position.y-=new Tn().setFromObject(ct,!0).min.y+.3}let _=new Hi(3.6,.5,1.7,2,1,1);{let H=_.attributes.position;for(let K=0;K<H.count;K++)H.setY(K,H.getY(K)+.35*Math.sin(H.getX(K)*.9)),H.setZ(K,H.getZ(K)*(1-.3*Math.abs(H.getX(K))/1.8));_.computeVertexNormals()}let A=new vn({color:"#fff",roughness:.9}),y=new mn(_,A,330),b=new Ee,E=new Lt;for(let H=0;H<330;H++){let K=n()*6.283,O=30+Math.pow(n(),.8)*105;b.position.set(Math.cos(K)*O,.35,ze.z+Math.sin(K)*O*.9),b.rotation.set((n()-.5)*.5,n()*6,(n()-.5)*.5),b.scale.set(.5+n()*1.2,1,.5+n()*1.1),b.updateMatrix(),y.setMatrixAt(H,b.matrix),y.setColorAt(H,E.setHSL(.08+n()*.02,.42+n()*.12,.34+n()*.28))}y.receiveShadow=y.castShadow=!0,r.add(y),this.N=[44,56,90];let R=this.N.reduce((H,K)=>H+K);this.ch=new mn(_,A,R),this.ch.frustumCulled=!1,this.cd=[],Qn.forEach((H,K)=>{for(let O=0;O<this.N[K];O++){let rt=n()*6.283,ct=60+n()*190*(1+K*.2);this.cd.push({h:H,p:[(n()-.5)*8,Ro.h+ze.top-4-n()*6,ze.z+(n()-.5)*18],v:[Math.cos(rt)*ct,90+n()*230,Math.sin(rt)*ct*.8-20],w:[(n()-.5)*30,(n()-.5)*30,(n()-.5)*30],s:[.35+n()*1.2,.8+n(),.35+n()*.9],y:n()*6}),this.ch.setColorAt(this.cd.length-1,E.setHSL(.085+n()*.02,.46+n()*.12,.5+n()*.2))}}),this.ch.castShadow=!0,r.add(this.ch),this.sw=new mn(new Mn(.27,8,6),new qe({color:"#b9a08e",roughness:.04,transparent:!0,opacity:.42,clearcoat:1}),90),this.sw.frustumCulled=!1,this.sd=[],Qn.forEach((H,K)=>{for(let O=0;O<30;O++){let rt=(n()-.5)*2.6;this.sd.push({h:H-.02+n()*.05,p:[(n()-.5)*14,134+n()*16,30+(n()-.5)*10],v:[Math.sin(rt)*(40+n()*130),20+n()*120,50+Math.cos(rt)*n()*170],s:.3+n()*.55})}}),r.add(this.sw);let I=document.createElement("canvas");I.width=I.height=64;let C=I.getContext("2d"),D=C.createRadialGradient(32,32,2,32,32,31);D.addColorStop(0,"rgba(255,240,215,.5)"),D.addColorStop(1,"rgba(255,240,215,0)"),C.fillStyle=D,C.fillRect(0,0,64,64);let L=new Kn(I);this.du=[];let V=Qn[2]+.41;for(let[H,K,O,rt,ct,ht]of[[Qn[0],0,80,ze.z,5,26],[Qn[1],0,80,ze.z,6,30],[Qn[2],0,44,ze.z,8,48],[V,76,4,ze.z+8,7,46],[V,-76,4,ze.z-14,7,46]])for(let ot=0;ot<ct;ot++){let At=new hs(new Oi({map:L,transparent:!0,depthWrite:!1})),Tt=n()*6.28;this.du.push({m:At,h:H,x:K,y:O,z:rt,s:ht,a:Tt,k:.6+n()*.7}),r.add(At)}let U=document.createElement("canvas");U.width=U.height=128;let q=U.getContext("2d"),G=q.createRadialGradient(64,64,8,64,64,63);G.addColorStop(0,"rgba(20,8,4,.72)"),G.addColorStop(.45,"rgba(20,8,4,.36)"),G.addColorStop(1,"rgba(20,8,4,0)"),q.fillStyle=G,q.fillRect(0,0,128,128);let Q=new Kn(U),j=(H,K)=>{let O=new Vt(new gn(H,K),new zi({map:Q,transparent:!0,depthWrite:!1}));return O.rotation.x=-Math.PI/2,O.position.y=.12,O.renderOrder=1,r.add(O),O};j(92,92).position.set(0,.12,ze.z),j(110,235).position.set(-589,.12,-60),this.fb=[j(24,44),j(24,44)]}update(t,e,n){let s=Math.PI/180,r=new Ee,o=!!n.tool;this.g.visible=!0;let a=n.tool||{b:[-34,0,ze.z],th:62,sL:0,sR:0},c=a.th*s,l=Me(0,Math.sin(c),Math.cos(c)),h=Me(0,-Math.cos(c),Math.sin(c)),d=Me().crossVectors(l,h),u=new Be().setFromAxisAngle(Me(0,1,0),(n.ry||0)*s);this.axe.quaternion.copy(u).multiply(new Be().setFromRotationMatrix(new ie().makeBasis(d,l,h))),this.axe.position.set(...a.b).applyQuaternion(u).add(Me(n.x||0,0,n.z||0)),this.axe.visible=o;let p=o?1.5*mt(0,.05,t-Qn[0])+2.6*mt(0,.05,t-Qn[1]):0,g=o?t-Qn[2]+.05:-1;this.half.forEach((x,m)=>{let f=m?-1:1;if(g<=0){x.position.set(ze.x+f*p*.05,ze.top,ze.z),x.rotation.set(0,0,-f*p*s),p&&(x.position.x+=f*.25);return}let v=.41,M=.6,w=.7,B=m?168:150,_=Ro.h/2,A,y,b,E=ze.top+_;if(g<v)A=E+95*g-490*g*g,y=B*g,b=mt(0,1,g/v*.96)*94;else if(g<M){let U=g-v;A=13+100*U-526*U*U,y=B*v+74*U,b=94-9*Math.sin(Math.PI*U/(M-v))}else{let U=g-M;A=13+(g<w?38*U-380*U*U:0),y=B*v+74*(M-v)+42*(1-Math.exp(-U*4))/4*1.6,b=90+4*Math.exp(-U*5)*Math.cos(U*22)}let R=mt(0,v,g),I=f*(y+Ro.r*0),C=-f*b*s,D=.34*Math.exp(-Math.max(0,g-M)*2.6)*Math.sin(Math.max(0,g-M)*9+m)*(g>M?1:0),L=new Be().setFromAxisAngle(Me(0,1,0),f*R*(m?.42:.25)).multiply(new Be().setFromAxisAngle(Me(1,0,0),D)).multiply(new Be().setFromAxisAngle(Me(0,0,1),C));x.quaternion.copy(L);let V=Me(0,_,0).applyQuaternion(L);x.position.set(ze.x+I,Math.max(A,0),ze.z+(m?-16:10)*mt(0,M,g)).sub(V)}),this.cd.forEach((x,m)=>{let f=o?t-x.h:-1;if(f<=0)r.scale.setScalar(0);else{let v=(x.v[1]+Math.sqrt(x.v[1]**2+1960*(x.p[1]-.5)))/980,M=Math.min(f,v),w=1-Math.exp(-M*1.1);r.position.set(x.p[0]+x.v[0]*w/1.1+(f>v?x.v[0]*.06*(1-Math.exp(-(f-v)*9)):0),Math.max(.5,x.p[1]+x.v[1]*M-490*M*M),x.p[2]+x.v[2]*w/1.1);let B=f<v?1:0;r.rotation.set(x.w[0]*M*B,x.y+x.w[1]*M,x.w[2]*M*B),r.scale.set(...x.s)}r.updateMatrix(),this.ch.setMatrixAt(m,r.matrix)}),this.ch.instanceMatrix.needsUpdate=!0,this.sd.forEach((x,m)=>{let f=o?t-x.h:-1;if(f<=0||f>.8)r.scale.setScalar(0);else{let v=x.p[1]-22+x.v[1]*f-490*f*f;r.position.set(x.p[0]+x.v[0]*f,v,x.p[2]+x.v[2]*f),r.rotation.set(0,0,0),r.scale.set(x.s,x.s*(1+f*1.2),x.s),v<0&&r.scale.setScalar(0)}r.updateMatrix(),this.sw.setMatrixAt(m,r.matrix)}),this.sw.instanceMatrix.needsUpdate=!0;for(let x of this.du){let m=o?t-x.h:-1;if(x.m.visible=m>0&&m<1.6,!x.m.visible)continue;let f=1-Math.exp(-m*3);x.m.position.set(x.x+Math.cos(x.a)*x.s*f*x.k,x.y+(6+10*x.k)*f,x.z+Math.sin(x.a)*x.s*f*x.k*.8),x.m.scale.setScalar((.5+f*1.2)*x.s*x.k),x.m.material.opacity=.3*mt(0,.05,m)*(1-mt(.2,1.6,m))}["L","R"].forEach((x,m)=>{let f=e.WP[e.I["foot"+x]],v=e.WP[e.I["toe"+x]];this.fb[m].position.set((f.x+v.x)/2,.13,(f.z+v.z)/2),this.fb[m].rotation.z=Math.atan2(v.x-f.x,v.z-f.z),this.fb[m].material.opacity=1-qt((Math.min(f.y-10,v.y-4)-1)/14)*.8})}};var Io={p:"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",n:"HOt8vz4iHr4KjRS8yCZ6v5DOLb73+QK+6sh/v/Q5Fz2s6JE8xlN/v1mL+TwWoIa9EwZ5v55PbT5g8+u7Zn59vy2A5T2Bcqo9HiNtvxAHur7BBcy9HNV5v9i6Pb4D9Os9wbp5v9J+673mBkA+qlh6v1x6Iz0MFFK+GwBtv/quuD7Y1ee9tttsv1JJjT6HUoW+4U9Uv+XzBT9fpkg+/jljv2LU676Lv+a6fNJgvwzsTb3JhPM+La91v2ZkIT5SPG4+B4Byv72HmT4UbOc9MTE4v1upKz+2Gzk+2zNev64o/j4oO2U8nlYZv1uHTL8bVF29ZAxOv5l9Br8iUI0+PqNUv0VF4L5uCLC+p2Vev7n2o779b8E+BfJav2Sogr6a6+a+4HoMv/zcYz6uSk6/OWlPv368vT7Qheg+4sycvsCOcj9Ngby9w8Ajv1dVQz9bTL69U+wQv21lUj++p4I9OQkjv9AGPb+7IGO+q1tMvyAaF7+zh/U9jPhGv4/uGr/5TTA+7IVfv/Z1gL5G/dU+TfGCvlEUHb9ZPz+/USnVvj1Ws700rWe/gkVlv2akdz3kqeE+3RDrvna0Iz+I3h2/y23nvm5UUT/Lgba+R2i1voCBZj8APoG+LzyOvVSefD+B3hU+KPZEv2yFI7+6W9y7toIXvpLdZL/+iNi+bQhQvw5JAL+2VJg+ib78PqCOzb2PJV2/FS/yPi65Xj6mkVq/k2Rev12MjT7FadI+dpQOv7ImMz+GA+U++5LzvqMCUD/Jdaw+ffBBvm4wbD+XC6w+Gut9PnHbdj+vo769B6IlvwbhP7+kVw++Ap/lvjsOV7/pRpy+A8WIvbN8Vr9otAq/zHHkPhmaHL9KOie/z4PhPoxo5b72KEe/UsxIvxTTBz+NiKQ+aH5AvovzcT8F0Yg+8Y0tvkUsfL/rdvy8cOE+v47DFz9+zJu+4wNRPjYdJz/1wTo/vrNIv8RyFL/A5mI+XBwVv33uLr+LZeG+SGHbPkGhKL82VB6/W7Nkvxdqij7Zw7c+9HnePrufFj/JkS6/vQPVPnfoSD+sL+u+wyoEP2MnWT+4mvG9DrQZv4jjSD+Tux0+EonJPZmTfT/5AcQ9je2kvirHa78fTWC+3T/hPrl/Lb+S1BY/jBM7vyFo/z7glO6+0yVGv8cDaz5aERe/6yezvh7Abz9YmLO8L/ABP6Xz3j5DVD4/YqJOvyBCA78iy5U+dNU9v3wAFb8E2qq+jblev/F6zb7ynZI+Bo4dv+DDBL/D8Be/wF1lvwhcM77m9tA+XzWpPJI9rL5/BXG/o85hv2LMUz3+w+8+DqhCPoqMKj0dG3u/8VFwv1XCYj11JK4+yi3jPh6zBT89bzq/jqS0PtPGWT9Zg8e+X9HNPtgDXj+PZpa+uVZZv7TS/T71VDs+4XmsPUv9dz9dFG++J94Uv8WhTz8u1YE93npGv3LQID82+4U90h8OvuFdfL/BbMG987DFPrK9Sr+iK/I+El5Fv6LDyz3NCSG/vlnlvpGyT79uU8C+oyc+v3Ltxj7hlQu/IzOMvlc0dj+MVBS8v9KxPqcvNj9fVBw/dE12v2LnfL66cew9S01sv8ZMl76HLHy+tqprv6Mhx77SexI95p9GvwysFb9fvHK+sPM+v5b5JL/aWiy+l/dMv1SnQb4eiRE/vwNVv2/81D5m1Lu+5UINv7GKQD/LfLi+0QfEvsdbbD+jVP+8JDhqv3E8yL45isy9oMh9v9vq971bS1C9i8d3v2PD9by6kn8+IA14vxr1Q73FZ3i+Z/t2v3vgGD4D0V2+V2p7v/5SIj44idC9twx6v5s5OD47qe49t5hwv5fJnD6sHBu+sUVev8Ds+z63HYK9sxdlv3TM0D4enjk+q5S7PgK2TL9wlPM+h/gSPxTRVj6PnEo/JmmCvkmLdz/CYB+8YkqIPsFETT/Q9Ag/AjBRvqpMej/ovkQ9+FpSvw+Zr76XDOk+QcUgv08rF7+hwQG/nnoVvxb6Q78/WYq+Ns4rvzvENL9iQGe+rpIzvxOcHr9rXLQ+y01OvzQWEL5LOxO/th82v5Pz2T1R1TG/ZbN4v8mzLb3N3W6+jJf0vkpLWT/p9me+mQlYv23HCD8hZEc9DLZ/v6SPQb0vBZs7QItsvxNcdj7xLZg+89xKv7xs9r672L++j/V3v07iFD7MkE4++j99v2UpA74zSJC9ZYtQv7kPhz7nOgQ/Nf9OvzXH9b6eM66+jSpyv0CXib4a2Tm+Jcx3v6ye2r2ivmi+8+Ncv2Nghz5xj9w+URAyv3+Ptj6xrR8/PF1+v40v/jzePt69Y1E5vyhb/D6yKfc+sORzv8Gfgb5FHSy+r1F+v+gPgr2l5MK9bc9mvxDRv77ua12+ITB8v4yfLj6zRrO8XQFfv2hR+z6SNXM89Gxfv1wE9z7aWJi9kzUtv7hwPD91V588MuMwvxHMJT9oaqQ+yvhpv5O3R74lNra+SOR+vxz/CT2farG9pddyv69IoT561/g80eZgv3az8T4cwZU9BuRXv2h4Bz/n1L89vMzwvuQQSb9QCM6+KpruvoW8Sr9+AMq+A+1Fv+Va17zoOCK/CvkGP78Znz3lnVg/RYQGv1mISz9bH5u+p30bv6T6MT98y8S+Yh9zvr2qeD/WsiI8NsZ0v1XTNr4svW2+MTB6v0iYS7546pU9EAh7vxWGSL75qB28kHNuv7o6Z77VFZI+tOdYv3Rle74RJvE+DTd1v0KdW75UmUM+cZVGv8rGgb7m8xM/TtNmv4bebL5RErs+sS1Sv/RJI75ZVgy/V8oKv5/ugL6jOU2/RPkav35mLr97v9I+yaA+v+QT6L6e2vo+F3gsv+Sjk77KLy6/MpM7v3ixp72Z8yw/pfBDv+AfsL4lPgu/v29zvyrcnT4w/NU8++97v/ZzEL7ac9y9lZIEv5wbTz8VXY6+ZBpWvxgwwr4lq8q+irROv440275Fz8++4loTv/9AMb8Xvt6+BA4Av39L8j4yozk/TfMCvxdiRL9eNca+GL9Ov9SbBL8RUZC+BywNv8myPr+PQcC+7nbevrDZCj90Ezg/xCsPvzL5Gb+ADBK/X+UFv/LQID8gdxM/QNMFv8HvxL3E11i/TP06vwDSLj+iAz68ruQfv7NqRD+JKRU+k+D0vqWaST/VAMc+e5b3vhPPvj7ywEq/sVVgv3lXyz4InYu+w0UNvxlMVT/tNBE9WgfYvsjsZz883A49oen5vl2RWT/Maks+M4D8vqKyXj9nJsw7U/gTv9mfTT8bfBM+QTXDPa6Nc7/S9pU+LyNFPivLWr8l3/Y+CpNbv66VJb4m4Pm+ciSZPqT5FbzhRHQ/4KNfvwFloT761L2+O8MOPqLlYj+9GOI+gmw0v3slKT/OQIS+0y6dPLu7ZD+VuOU+CO1lv6/8X770ScM+2fJ2v3acM76KcEm+Fc08v3j0g76rzR8/aadev/7/J77eTe6+ZHQov3yBGL5v9Ty/JPoiv6tzi75Hsjg/aM78vmMOVr8fkHS+sxstv+xiOz8j0Kq9TlsfvyFVA78ZThe/o2hovxCClT6qEJo+JVBUv72c8T7LKpk+FvYnv2AyQT/TCwA6i2fnvvrYI7+vER+/O9Y8vtzuQL99gSG/oikqvnftXr+k5Oy+OURIvcXBWb8FBQa/K+JevK47EL//eFO/Uhi+vlvzMj/hdBw/gIsKvcMPKz1LoX+/+aSBveZTDz/3flO/q8j+vv1kTj/rz6O+3niHvnr9cz+FjRY+v6e4vpSKbj89iyc9LPzCvYs3az+KHMS+diExvhMEfD/CBv48ygdyvr29eL9AEdG7VoUyvfkwa7+d9sg+Yblyv8USoj5sQ+u8AXwgvwaBMT++6bU+dJWtvu8Waz+mOlE+7KFtv6ZP5j3ahrW+R2Bxv7UMBD4aRp0+Fi17vyp7HL3v8UG+OkV/v0wfobr1fJo9c2l0v1BaoTw+95c+nehrv4p2KL6oGrS+Jl9fvyI9H75LHu0+Qic4v746/76Ksfe+/092vy2wdL7HHAa+SDEPv2YnD78cphy/UnVov4AXt76/X1++nI9vvwIfrb7Fjsw9bkJZv+cZkL47SeU+0u0Gv5wggr4PmU8/pl1Ov2XOlb4nrQO/MvzvvoL3lL6nhFW/JnTZvvCJkr6d4Fs/BSHSvrj6Er5ziWa/IdzDvmNhlb4ZbWA/rToBv10Hy77RSkQ/o1AVv09aNL8kBM++w0cfvz+oCr/YtBC/KLoav4isQ74G/0W/kMk8v6CeqT0GmSs/jCNUv+NyIz4TWAk/JduivsFfFr/ugT6/ufwTvxvvTz+02J+97k80v3uP+z7aKAM/U0Udv0Mz8T6sCiI/7cuMPbKQWL9oXwe/9aJEPk4rV7+9sgG/5QKPPYrvDr9qoFO/e/LRPnPKDb8kgTm/J22fPvndSb88wwe/jrfUPsRoqL43Glm/OE7MPqt99L3XvGi/vgGVvkIFcD+i80I+MEyUvmGBYD+rUcQ+LYvsvGsUfz8lG6M9oYKMPm55Xz81fc6+piq5vufnZ787tWG+VMIav8CGP7/7C4y+BNVevi6DeL/uuM+9hGvPPD+ofr/E98o9wK6Hvpa+db+SdLo9SUztvpqDYr/40UM9Ll9gv1IrpD4b6Le+Bmd9v3LjMjzWEhG+eGwlvydOQb9X2eK9qANyv8joBb6W5Zi+GeZEv/SBJzy4lSM/HSl4v7CaRz5/9Bg++CdEv6zTCD/LnbY+364rv7V+PL+5Rbg9/RLrvuhVXD/SU2G+89kyv92EGz/jg8G+jKdjvy79JD64Kdu+4jU9vj0uWj+akPo+tUuhvoM3bj9SMT8+RiMQv2zDTT8v2EQ+DBHavjAsRD/oSPa+JLvMvpbAuD6ysVe/sZjovUyRUj8LqQ4/f1WavgYSiT4URmo/ZzbCvi95FLxB22y/JWWTvpgE1z1Pr3M/1jtQvzR4ur2EExO/dq1Zv09AZj3a9QU/5qtiv9pamb1+2eq+mkKTvoTVBr7F2nK/oWUav7+KtT1b70o/VD6Jvs5TCb7tOnS/skWQvrNmiT16BnU/Y0gcv3AAhr7LXj+/PLCGvo2Ilb4QZWu/KRmEvsPfmr3wknY/zNtHvl/mF7816ke/Pi4hvnpwCL951FS/JbFgvsMZWL4a2XM/jp8mvpDgkL5q+nG/Vz8fvjSYh769oHM/7hwjvkLJEb7tFnq/dI4fvrAjm76UrnA/LBU8vmSmVL4O93W/lKO1vVMxp74L5nA/SDTvvuLNKL9ByRY/euUgv1Viz745/Sk/trP5vhuQSD9BNcU+v0oUv01ZFD86whI/HguLvnQYKj/7PTI/Cv+Gvo8HFz8lX0M/FlJSvlWPJz8VRDo/qfMRP+g3H7/lagm/xJs4P+Ag6b5TrAW/AOADPxCbC75JoFi/iVpBvippTj+KgQ8/cAe+Pq95sD49u1y/rm3SvQrvaz9Fnr8+ruVGP6H+kj7Fbw+/yNELP1ZkSD8ctJi+UWVyPnjMdT8wJRi+YSxfvV4wfz+dWG29xmR6vlySdz/BX5A9wE9vvuWVeD8vj0s9yIlJvszrej9aAMA8UkZEPrh9eb+Cpu29kBgkvWVgfr/UKtc9hYcrP96eO7+MnvG95C+8PtVlZ7+QDWC+vKIuP/OOOb/yAsU9nvc1Pw2XFT+Dd8g+KXVdP7gpsT5F97m+QEXpPuXmXD/N8l++gJQSP/vvSz/LYkY+QfnXPaz0Tz+w1hI/1hhjPt95cz/xQVw+WBiNPq+phj53smw/EEuXPrx7Br4IP3K/Qy6SPhwjDL561HK/eG+UPlgM1z3HhnM/GBuDPl1YpL5jbGm/LpJEPlvPGL+mbEe/3ZchPmdOCb+LQFS/mF2APmE7Cb78b3U/Y7wSPsKCkr5ViXK/O14JPsOHir4MDHQ/+23GPVVVGr5523u/cpigPQJjn74xc3I/YGeGvn55Vb+Flfi+au0Tvx43Rb/T+ok+/bjwvun9+74+jDu/QPlnv57Bkj0rbdU+EwK2vqJSMD8rwSE/DChwv8Worz6G40G9INpzv7TfiT4eUhG+2u9xvzNmDT0jbaY+1ecGPqydKb+iwTy/9rfQPtUfPr/BAQi/k3dFP1qHjL4a/RK/cJhRP4oAML6qPwy/LMATP22udD7o6Ee/kybqvg0sYj9n7s89mHABvqazeD/tYE0+OSwrv8oEND9IhXe+jo0ev661SD/oxSk9Qe5WPiozer9boN88oQMvPcUnar/Yys0+CweHPl8Vdb94l/E9/a7+PpzTXb/jGio9Wpl7Pynrtj2EdiW+OjJ9P9gvSb1Ghg6+OLtwP6kTC76rsZ++1LkxPxEfkr2rWDc/fCN1P3j/bD2zjJA+TXhyP5Fijj74wCM+RBwMP+sTND9zLui+PcVjP1ETKT4P5tm+a0inPnAXYT9QeLE+T+ywPjXWaz+H7zY+qIvGPq/evD5aP1i/GgtcPmPPYT+nqNY+H8AoPoBgUj9iogs/WL9MP02hXz6lIw8/jRgQP0aWOD+34c4+qWK4PvQW5jqf0m6/FGdWP1gtcD18Ews/jd5PP+r5ur2tlBO/TQouP3Gwpj1PlDo/6vITPxOSiL68cUW/Ab9vPzPLgTvjhLM+PZufPnmMRD3n7nI/KjBPP04rCL54dRI/7QkEP0rUjL7RtU8/FMzmPumpm74a2la/dbXGPgSYmr6N6V4/wfu5Pr14K74WoWq/70iWPpPzob478GY/coWdvozkTL/XuQM/LQS2vv0xWL8oEc2+LXmFvsN3bL8IvY8+qeTBviPgKr96ISS/nrIpviqDAL+oTVm/9tQxv3JbKj9N3Iu+J/W+vZl4LT/yvjo/PtmsPrv5KL/4yyu/N/WsvVmtKD/MWj8/YQbQvRPT/r5Pg1y/Vky3vuVwJz9Mliq/Im2Evozadj/hpWo9LfFxvxNtzD00Vp++nDQrv0vmrL7Bjym/DoZbv757Az82oPK86l4/v8PkJj8tNwI+zMrnvuzhXz9oBTI+xx9mv4Kz3j6onlY9pMRvv3VyWT6gt46+6DcVvly1ab+CMMM+OnwMP4rBSL9TSJS+zfCXvqvLUr3RHHQ/pOJnvQJsYD/hoPQ+C0BmP9XZkT7ovKm+yTc7PyijGj8fJaK+3PwiP4U6Mj9wxak+lx50PyLOTbv/J5q+fTl4P0EnBz6H3FI+zgNsPzeBMT3kE8U+RIJ7P3WJGr3vBDu+D0VoP1dqir0BfNS+vVp+PxA5gDvDsuc9oMx0P8SzGL7v3oC+uFxmP1BcLL61CM4+9343P6JSAL9uLvi+hZtsP7Nqwb6SfGI9XnkOP8k2D79yPx2/xLlWP4f1or6CL+I+XytaP/uV874I4F6+iB1MPy2yob4PqwO/KuIcP53IQr7vWES/Xg4SP8a4or6v3UE/Iw5iPvc3i77myG+/fjILv7r1Or4QtFG/vfVwvuFKmb47tmy/r8bVvoL6Sb4tEmM/iEcKv54dtDwPXlc/EN80v4NFwDs3KTU/p76pvtvRbz/09+S9ugEyvjSnSj8q9RU/u8zfvmjkYT8UTzK+c2H4vvVgXz/0cGq9zEbxvpiQYT/NUCK9QyaQvaSzQT/yZyY/d5MZv3RFAj/JDB6/QOViv3TSC70tdew+dcp7v7NCMT4KxVI9NBJsvyb6PDuoDMY+EkMHPrsIK7/MdDu/CnfJPswHGL+HpzO/yQaMPXFAM78J7jW/dah+vZMbQD+ldCg/tctxv/xWkD6Yniy+Ill5v/jMYj5ht0G9woB5v+XmwT0guU8+e5oHvVzpWT+0FQY/fMV7v2C4Dz7EFeo9E9FCv1RAlL6rnhS/3x+Fvb/ceT+ZtlQ+VW7Jvs1TA78LT0O/7pwYvw5lRz/Oekc+rziDvjWycz+ivSs+l8X8va+PfD97KNs9XAYIv6IkgjxW1Vi/J9w9vxB/JD+tL0U+otrxvsjBUz9q15s+ffy7viLeZD9yd4M+eVwIv0c+4D54ZDm/NsRKv2hVAj+xc6y+gY9Nv8PsFj/HVrM9M1oFv0ylSj8Qj6M+zkkZvzhrOz+YSaa+LC0Uv53OTj/Dw+M9nuT9PvCnQr+OwNa+9ZBaP2Z/Eb6mOQC/5LtFP+cCZLxxjiK/dMsOvjPhYj9GKeI+Z+CmPh6icT99Cls9fXttPwllo76bika+LuJxP356nr5pBNs9agdJPzwQjr5Esg0/y492P+0Wh74UR1c9I2VmPwGik74RZac+JdBxP1/reL6n6mG+4YI1P1p+nL7pryI/WdZRP78Vm7737fg+2VIsP+f7hr514DC/8cQDP9kTpL4Ek0s/TPzgvNkFaL9849c+DsTcvgR1Ur+vXL4+4hPUvomMg73MbGg/SVBTvtTlcD8HT4m+OipEvyf88r0KqCE/KX3LvvdoVj9r9r++dv/4PTL5KL/cxj2/+UdWv+vClr3lywo/jAZWv/LExz5qgcW+5W0oPodpN79Cjy2/ZW5uuhAUOr+N0C+/6eVDv4iO3z7kM/K+/MD/vObFPb9eoiu/Q8Jiv7iCsz6Cspu+sANxv30b/jw636s+V7savbzrdD+iu5M+yP1fv5luRL3orvY+5VyMvatB9L4kTmC/9rFkvkpjbj+mfZM+wQRUv8MTyz7KuMq+Imdrv4oYoT5kHXG+kPR7v23l/j1G9AA+BlbLvcFm9rxjnn6/5K2Bvo85Zj/9hLY+GVpkvxmcpj4XpaC+1j16vxSbNT7VxOm9c7t7v4O2vTzprjg+4nAYvu039j41Ml2/hVtBvm5ZbT+rtKW+GVZjvsztdz9BeOc9Gb9/vwbEGr0iecA82099v+NkNL079ww+vhV4v4P7gj2zBnS+QDh/v5JEl71i0c08wq99vy2koDzu4Ae+Frl3v3mlJL64/0Y+ROx+v5ROwLpWpbs9drZzvwSqET76w4q+R4R7vzymIz5SNcS9BmN+v7VS5T2wJaS7clt2v4IMXz5PmSY+xK5pv1hAWj4bV7I+T+Vrv2tCrT4uU0O+6apEPuSber9htY29MhRFPzZ/BbtTYyO/TwINvzkddz39GlU/LGY8P7xnuD5DxBK/IDMQPwDoQT/EB6m+7Z1PPq5Zej/TkE49fEqIvrdETT/b9Ag/Hk53PvpreD8Ac7m6rv9uP4WXj74Ua2Q+J2E4PzDlnr6I1R4/W4FZP8DvYL7/evW+dhQ+vQlLa7/rUci+8QyMvjSvcL8A+0++jSrBvqrd4b61dFC/o2A0vgoysb6k6Gs/2MKhvkjVT77WQ22/rlF/vnKxcb1FdHc/BRLIvlouMb75cWc/QcM1v8Og7T4flAe/u1Y5vzg6EL7A3yw/mMshv3Vj/j7dPxi/xQ1Fv7qkHL5ZqB4/bjmIPro+NL9QjCi/A84xvx658D5waAu/PJxWvyJKK75P1QQ/tagLvu9reD+iGkw+1MbNvdCndz+XB24+np2ZPuDL8b75LVS/eqjIPsiumr3RuWq/BLQFvlIpbj+Nea8+AeZtv8+Sv7398LY+raeCPiQ52T4zbF6/ycp1PKT/cj+06KA+5F1Ov+QLpT6BE/6+4uxxvyYUKz7a7Y++YANcvz4wjb53bNw+Z3Bxv8lYW764K4I+6SxSv4WiwL6p3ds+f8ZpvyAvj77myJc+oaZZv9JjEj7KtQG/ZjtRv7vVur7fTuQ+JpRrvyXcD74SCLs+lqVWv6w+Jr6hLAU/hCRfv8F4/D2w4PK+yXFzvzEa5rvzVZ4+xkFZv9UivT0XVAU/qSdxv0S8qz4d2ym8dPhnv0OxxD5YRTU+cuhSv4Si8T7ntaA+EUpWv4K21j555bO+NftSv0IcCz96hSO+qJ5OvziNFj+swFW9Kj5Uv7EtCD+5YTA+NmrlPg/hTr8/v8O+wvTFvjQzT78sV+I+xxgUv1pdZT5qyUg/3DKMPmE0dj94UBS83SF3P/Nxhb6kwUe8Zv1eP2Chnb7E9MM+V9VfP3gt877HFcy9BFgvPwxl1r4YpBg/pbqzvNSSb7+FGbS+I4a6vuIU577/iVA/azqIviVDdj9IrH29WDYFv+YKXb66glM/RnthPhMEIL8ktj+/gcSQPmRZJ79OsjO/eywXvx4hSb6VYkg/mU7CPgfQJb8VICm/6EILP96hD7+SuR+/axuKvXFEdT8zk44+UeYpP9Mx277FBx2/g6lUvjMmbj+92Jo+yQpHvuFUbj/lNp4+9jU0vyMKyL6o1xc/Jwo6Ps9FcD+HOZa+C460PvlLbz+vezG9nD6DveRNdj+QqYc+/UAmv7Ayzj77HyW/TD0zv+wF/75E9QI/Qswxv/L9WD6wAzC/6ZE4vyTa0r4CrA4/4O4lv9Mezb4myCU/wnw6v2JNIr5pnyo/lL86vxvuRj05qS4/XBg5v1OjcD6DTSY/KH1WvxnvhD773fW+dxlQv0kKtD7Ltu0+3/0+v+u13T4LfwG/ZbQ4vx163z54mgk/caoxv9eKCz9q0vA+G6cevwGpOj9Ao5S+FWEhv+Y0LT8c28I+JyKNvghEYr/rfsE+jhBFPzpsWT6+GRq/pbIBvxArDL/SfSo/C73dvnM1Aj+ffz4/5FwwP/TzG7/qGsm+oCaPPc2Wer/Jz0S+0N5VOwXpc7+HeZs+CNChvj8FSr9M0wY/Pg67vQvKHr/5b0e/WOh3vt1rdT83Ahm+QD9mvq03Oz8R1yS/Tt/zvnJseb4HSVg/e54SvD46Kz9TSz4/fdHevkWcDT9a2jW/3dOfPjn2Eb+qiUK/y2s3ui9mQT9ouic/qJmKvCPdKz8irz0/jm3UvoPcDj+C+De/Y7IUvz7llr7iP0I/CC19vyEM+73nTqq9pvVkv60dFL53udi+7Yd0vwMYCL5cZYc+Yx60vJr9aD+X2NM+ZsKiu7pXWT/EQwc/KEd+v+vI5D3Dpfm8o9l0v+NGnT1jMZA+xJMIvzpjBz/V+Si/Y8Asv9OwiL5RITA/iBpAPyZCn76RTRW/Qx80vp/rbz//OZo+USUjvxjd277wzyM/MjVNP6z0C751ABW/NQ41Pyeqrz7WPR6/fuMiP75S1T5nNia/UVLWvpblWD+Dbqc+TPoFv5azBz+hyyq/fkpMv3uF3L4G0Nc+hse7vt8hbD+dKfi9i4EYv0xKRz/8b0o+Z78Cv+Cr4T769zy/BDElv4SB876LDBk/cFUIv4SRhT7pIE6/W9ULv3cWHT4Kz1K/3Hc1vysqCD7jVDG/jYMSv5vyWj6Gqkq/oPEEvzlChj5UOFA/QrY1v1H1ij7BZia/VXcNv5Zipj6KeUS/JoAMvxHl+j6+Xy2/h7EjvzffEz+75gG/AhYvv4FRNT/BFjM+vhgavxMETD+8Nk+9rMcJvyCGTj9L0Xk+CpCePsO6bb/DMVG+hZEiPjybfL8J2gm9/GhEP2xYuT4Aige/nis/Pxns5D52Gfy+TkJvvuK0JD+6oDo/8ai5PhQ1bj+iLVS9BUM9PlHqer+tPpM9awUwvd9qer9KFFC+8i9jPshXbL+QpqA+ytpdvfKJWL8T2Qe/NfZ4vWu1Yr+Jxes+QHmKvWPbmb1nsH4/kzERvlNTdT+/DH4+qgtVvjp2eT/rEa29oFEbu+O9L794JTq/dXaUPbEGRj+0LCE/ztG1vghcGT/Ltze/tQcePlyoC7+Z4VK/kFZVPtfKD7/f+Uy/z5fCvuOpmr5ezl8/v1UhvxojQ78bLxe+BPILv7HH7754szG/Cydzv6DXl76Fx8u9Lwcev4bQH7/XIfU+9sSMvrWwFD9XJUS/n+3Tvsg6jb5sFV4/L0w6v8NeCLzNkS8/BEofPyxM7L5C4CG/VD6sPqZ5Db+2M0O/xaCdvpiUEz+Bw0G/JWJBv6kfHb4bFSO/aIzEvtiQ+jyGQWw/sL2WPjEw+76q9FG//FPIvDljbz9kALU+2cgjv3qJ9L5pJRo/539zv8hqhD31h5q+JDV1v+jrkr4HoGS8gqRQP8zEx72vOBK/nCitPfma1L6t4Ge/OClIvnqDZj+r88Y+DbhRv6yPsD45nOo+stGjvi+zpr5exWO/BP4Jv6VOTD854Yk+3n1Gv0xZlr79IA8/S6Z+v9voqD2R03k9vgXcvuUbjT5XIFw/pr1Hv9fj2DqHHyC/U21rv9rsyD5DX4W89gItv9iULD9hj5g+4KkWv+I2OT8jvbg+2kCTvjtWAD/P6VC/0W2RvjSayz6MWV+/aCv+vvLwyb4090U/QagZv+Pm2T3270o/SBG+vuceqj6K912/GY0jv9jk+b75Oxg/qo3Lvpa5Sz6aT2W/WvA+v3g5LL0ELyo/ahEcv+HYLj2OoUo/6l3Ovvw2JD7RqGa/f+/evuAZuD61RlO/jLkEv+uV1z4dhz4/uCoNv+YvHD8JphE/JrArv2G82D5C7xs/vGUMvwfhKj8N8AC/i08Cv3NVQz+K9cs+XMQNvy4JVD9lEq+99uYHvy4SVz/B1OM9RYcyvzlOLD/7K3w+nzE3Pxb7Hj9+uKO+1pdSPK+Ebr7M73i/PbOlvD5dBL6qzH0/pwuwvJ09fz/MWpe9Eyb/vQOqjr6nyHM/0fr3vDdNaj+ktM2+sokePmj8rr4mTG0/06ASv5v9T77BTUu/e78IPrx8tb547Gy/5lHnvSaeSr+/xRm/uYX0PaLzJL4WzXo/rUKAPf4sGb9vfUy/3gXEvg8yIr+IHCw/xOUIv4FQEr9cVR8/8pHwPT+uMD3d/H0/FBiQvOOPG7+IQ0u/xTZPvBYIaD8sNtg+Uk4hPq6CkD4OQnI/gpzSvVXtGb9j2kq/raTNPS30zD6FLmk/BB67vrGHTz/VNuo+/guUvrl2WT9S+eE+YJzWvnaV8b5ykka/W8XOve2iCT3ti34/efNav/P3oT3wGAO/UBsNv0s7Gr3bYVW/eR9Rv4zzCj842Ec+OD50v4l/iD6J6Au+sRJOv04eCz/f1XM+wPcBv3+/PD+lMuQ+VYrivnanRD8G7Ow+E6icvvx8Dr9Ku0U/+IA6v4GAFz8nobC+0FY9vw2dKj9FSsA9lwZGv5+nDL9it6E+/QxqvnwaVD5ahHO/F4Fkv13DsbyckuY+EwMjv6wdsj6KKDA/8jJsv7A5BD7aC7o+Zh+Mvni0nD5jbWm/kTOIvlSzoz5yzmg/OOEFv128xD6FxUI/I1PovuZGvD5wzE+/PPEzvwz/Hj8dgbG+aIA/vx5gED+oGLM++eVav0FoAD8dhwa+ddElv2RPOT+jU3O+8IJqv2PhzD636tm8t65xv5pIoT6kmMc9NWVfv4bx8j6Wqew9PyRyvyvKlj74qAu+sCprv5iayT54Wwe9O1ETPZXLfr/QR7i97F6lvCIVe79Wq0Y+TTqXPdwORb8jUSI/WNB5voQSLb87/jE/33yWvG/IML7BHHy/5dOxvbIhJL/7MkO/vHw1PSX4Hr8FV0i/XPF+u8w+Hj/UOkm/gYwePlWZH79NMkS/PRxoPlDhc7+mgk++RjFOPnNnTL8sQBE/KRQbvjR4qb5DcG4/uEoYP0XlR7/xV0O+K1jyPtchE79d5So/j/W+vZSnGD9bHUy/LozoPuFSAb9t3Du/vy/8PvTSwr4+Xki/9YgXP0zpTb9K3FI9SToqP8Cz8r4VwhO/cvOcPv+Ywr1DdXI/KpMAvltEGD9mREu/6MJWvXf1ZT+GYd8+njamPi8mRD4JHm0/qv3qvcM2Vz8gfAc/xkwFvmpJEj8bbU+/5mrmPq5Xsj14hWM/JyqJPSCd5b5xK2Q/u2syvsJ/y74Ro2a/eRFLvnjMDz02wXq/oyYqviZXUj9JlQs/dwNIPF8UMr+14jc/p037vqtNO7/3MvI+oslbvhlsZ78YUr0+fCJqvo7LAz+ZhFO/xkcdv5EoMT+TDMI+lQRav1mW6b7RHIQ+QcOXvr7ocL835CY+WXo/v9Ko2L5p6AI/Sm5lvlx9bT/g5pi+KAxdvtcmdz9EkRU+cXZQvgRQWz8Jq/I+BD09v4ja3T41/AM/AJkDvw1cHz9KEhc/YKklvlzlJD7VPXm/YHuXvqI8UD+vNAA/4bdPvtHYND80ly0/cDGmvQ+Slz4kpHO/GNAovmDOZD7D7nW/F39rvvknDj3P+ng/cD23vssANrvcCm+/itKxvvXBCr5ri20/dVzvvn+mlDwVQWK/qilgv80dOD7TgeW+95tfv9rIyD0MLPQ+uAxuv5//Gj4Mqau+OWbXvgzGiT6Vyl2/Okd7v2qvOj62tmu9HTZkvyrQ4T400dQ9v1xtv5cXJz7loKw+5gftvoTUCz8FtjI/4bS7vu9m/Dx8C24/RS7PvoBr9D6TrEe/JhlQv6hi0j7CVdO+v7Vuv4BHtj63hXu9qmFvv5SKpD4GDRm+pnNvv0gEtT4Oayo8Lc9bv0I3Az/XAsG7kcV3v46Ofz4DqP48/WVtv8H/tz56x9U99r/ZvspeQj+7Nfy+YNoCv1JuWj/W39O9jwsAvw+nXT+5KlC89yMmvzCWLD8AhrS+hr1ov5B1sz6GW2a++G8gv2p4Rz9FWy487bhhv3oH6D6kOQa++mRev8My8z7Rrw8+xi0Hv87dTD+Qf5E+uE7hvsTvXz9cwE8+fIHnviX/TT8IAcW+efH8vi4RXj+JIXE9oVvmvg8aZD96jHc99ezovnY8RD8oEeg+SGmsOwSJWb4zJ3o/4M3Pu16ieT/c12K+gJn7vCeqfD9vuiG+0/wvPRCbC79DTVa/s0nWPVieGD+Nx0u/HWoSv2+gTL+nwDy+9DHovqw89b5CaUC/bq7+vunjHb8dLRw/YsTqPdBlGD+Xl0u/8Sy6PDMxqr5tX3E/NQ6nvrQiVb79DGw/lz01vQ8zAL8qTF0/4U0Ov03uyL6LmDu/UxH4PVBRGD/SZ0u/NIt1vsspPL9qXSI/P0L7vhG7VL/DJYY+CJWbvvhGfz1DX3M/JGU4PWNEHr+C4ki/LJnPPa9hXT/b0Ps+v2Hnvkn/vj2pHWM/+CoBPoLREL/WnVC/70WFPdrzEz9HQFC/wDWHvaa15r5U6WM/NXBOPuebkr29Enq/9RxYuOty2j6dh2e/pnNqPutwaL9Ur7M+N3whPvMOUz9eJAs/GJ72PoPYVb8UqYc++tY/PxUuzL6VUQc/P4FsPks4Az/ytVO/TG5lPl99bT/P5pi+KAxdPtcmdz9EkRU+SGNRPqaYWz+JcPE+GEUJu5x7VD5sbXq/56eXPv01UD9OMgA/IRM5PiC+NT9IQS4/AKO7PeyphD5lJHa/TsXJu7El2D5VEGg/fya7vLaZfj5c5Hc/LD9tPsZWjz6of26/F39rPvknDj3P+ng/o4i1PjJZxDsjXW+/itKxPvXBCr5ri20/FyrPPuc3uD4XOle/hlTZPiaxQT+4pf6+YWUEP5YOTz9JUI8+uE7hPsTvXz9cwE8+sinRPrFADD/d4zo/jz7jPqrLYz/g6di9G5gRP1mBUj+WzaI8jHDnPnUDYD+bNzE+GhboPhbrTT/zpcS+I1QCP/QGXD8YSTw9x+pAPomUjb3Pyno/xGQ+vYaDDr+YVFS/wxaePcnDhb4/UXY/HdNRPm4ydj+JZDq+z07dvbcOBr/fVFi/xocevptDFL/H5Uy/2qcZO7mTLT+kKjw/Pzg+vpPOKL+XfTq/DBwzvpjSeL9h6SC+YIZHvrmnSr+VQBQ/DBfhu300LD9waj0/dcZUPqUPpr4RP2w/geQOvoA+wr7pJmo/ekIUvgXiwb6tBGq/7ikAvviSKr6rYXo/6++SvQmVGL+7vEy/cn+rPps6Kb++4is/A24/PaEPcT+hrKo+WgfvvfK8Bj1kHH4/0QrFPeslbD+Tc78+0ce0vhE6hj6C6mU/NkUNvhW0lT5wQHI/y2UVPWTNE79k0FC/Kjt7PlHFCr9/wE2/cCUEvupWzT7YK2g/gN7ZPumF774XT0a/p62zPnndTT9Bo/U+POvuPrkRQT9pjuw+DAbFPZakAT0Kr34/pd5UPujPBj82BVO/CK+bPiNfDb8EuUY/LN4LP1XXNL1xHVa/f+sTP9iqMz95T9U+GCB0Ph6xTT4MPnO/4k/8Pv8+Or/bZvQ+nmdGP6RbDL8146A+ugBaP9vC575IY4c+3tc6Py7TFD96I7i+JhA2P1wiLz+WvyU+fk5mP5/GQD7/tsk+jzsVP5uxEj+WdxM/5QktP3wXCj//iwA/21KMPnqRkD7lWGu/ebb0PiC05D6jnkE/sPmVPrfjqj6GX2U/nTRSPz59Tj43sQg/5aT/Pi24uT5tbkk/m93wPqgAAj2fwWG/M5tmP8/PMz4HVcu+weS7PsZTojyoFW4/C4VeP8cmpj6//b6+V51xP4Iwoj5EAME9d8h5PzmaGz7pjCE+RDlxP84Dqj5R5i+9XAZzP2zMmD5AFcq9alJwPwmtoD7HuBG+3TlsPwH1xD5d+b28X89eP8sd/D59nYG7hlJeP84U9T4fNwQ+lttjP/+n3D5aBxg+38ZXP5QBaT4lqvk+dVwiP8ZiRD98LMW9MEIAP2CHXT9Ft1G8i48MP/04PT8WvMe+9lhiPzpHyj49TX++WJhsP38Rwz4os9g8HB9pP6/Xzj594bG9WX5nP3oUzz6zEQw+LFojvtyYfL/C6f28nzE3vxb7Hj9+uKO+M7lfPoOUJj8zKzo/0aoFvqrbeL8Hj0e+tNrxvh2CYL/LbbQ9B7O4va9Web+K6VQ+069/PulFPL9bQSG/r4PuPJwfB790Tlk/cKbZPYbKdj9penm+bsQAvPbVOj+F/y4/54oJP5d1VL+m1Rm+iROJPmX5FD94lUS/sf3BPn5enL72o18/IVr1Pil9GL/FBiW/96LVPsKttr41+FU/QvyUPvQpFD8cBkO/ITD+Phd4v75Wi0i/JrEPvJM+Lj9GiTs/ni7FPrF6J76Qg2g/3V8mP77T+L67lhU/rhygvsSbEL/XfEO/E5qpvhCx976fYU+/O5LEPiZ0MT3fHmw/opdhPrRzZT94DMU+C4StveHv0r4LQWi/bqm2PqRYWT9ajcc+ZDHdPoN9VD+ClLQ+2bBGP9UmzDx2TCG/XgKkPkobm75/xmW/QAEcP8W16z0A00g/0NQIP3EHwr70ZEE/XJdeP0FIjj3cYfq+ELVxP7tvKj5Wk5G+vKtrP+Hzxz69q2G4VetmPz+A2z531049yVClPpZlpj5TjmO/TwL9PptFBL/3/DI/oUDxPrXORT5LUVy/i1YzP+h86r5UGQw/WRsvPybGxL6SuR4/PdJkPzA0pr0ayuE+ttpuP/lrmD1nPbQ+ja1CP1AKhT58Whg/Ccj9PqOBmT7Yq1C/DmPoPrS3AT+aozu/4RUqP8AEqT5ypyu/xsgHP4ejJD9CZQ2/BxsiP85r/T6fUhg/9DI3P17XGj/C3bK+ObNFP1m2Cz/NgaY+MBBsP3pevD5SM/W9KN46P61cJj8T5Fi+ed4YP3z6SD+Cgii+BwAJP3kgVj8wNvI9ZR8yP6EpLT+jUnc+KwxiP2Pk6T6L2tw91/wEP3y1Wj+Su4K86ZqkvsrUa7/IWmC+JVvhPuF6Lb/zzxY/qtc6v3LE/z6f7e6+AyBGvxsOaz75Fxe/OY2yvmndbz8hO7G8OfEBPxLz3j65Uz4/LcAPPU1GcL/+w68+4qWCPrV6Wb8DZ+w+fuywPTfYfT/fjsW9dvCbPkaucz8i3wu9l/FNP9REFL8HBwe+0RULP96vL79vl/c+8txiP/m0pL5+uqo+rBROPwwtkb52aAW/l+F3P9zBbr6B17e9VDzAvkX8IL84TS6/nPOHuwapQT9gbCc/zdEiPxxRKL4TBEE/c2j+vsJaEr+fIye/i8c2PyjIa760RSm/Ld82P9FXDD3R7jI/yQc0vwtZt76dOh2/J5EKPU1wdD+HI5c+TcS+PrXnED+sQTy/0XluP0pu37yCprm+bqx2P2SHgL7/BL29OX11P1OSqD1K9Io+sBBRv9Ggxr0XpBG/R2h+Py/3BzsyDeS9NgB7PyvUGD7KIgM+xdRRPxdbsD4LXeo+asLePg8Ojz4xH1s/c8Umv+iPzz5TLCS/FXwGP83fTD92AZQ+iUIQP/VWPD8+Y8A+nmK+Pko+Yz/nEIu+UZIaP1jJSz+VWSs9kwodP2FrRD8Mjz8+pJUyP0MnJz9gCpc+Ia1RPxln0r60+8w+0KZWP22UBD9fli0+ctuzPjWxAT/akEm/ygAHP2CssD5gw0a/ipc9P7bukr7+ihs/stsnP0mW8L6bShc/RvruPtCeGz4VCV+/6KgwPwSY+zwEHDk/Ry0tP5Ebt7zzcjw/iooJP5NP9j3etFU/UdQPP4gD9j7rYyy/IbQCP6xu9D64Ejc/20sePwaENz9k7aS+Nb8IPxRcMj9OJfU+mvAfPwvgOz9fgIg+3B8OvuFdfL/PbMG9ALHFPrW9Sr+PK/I+Dl5FvzDEyz3SCSG/5VnlvoGyT7+IU8C+nyc+v3Dtxj7mlQu/GzOMvlg0dj/vVhS8zNKxPqwvNj9VVBw/hzdsv4OjmL6zNnq+XaM2PtxhdL8CP3S+cLsrPrsDa79j97c+Vm+wPmacWr8Joce+SsIIPtxjBr9sMFe/ULRyPvAgqb4o42m/UTibPsVJeL1KdXM/Twq6Pb8CeD9MKmw++KC8PbWbUj+DnA8/D2nnPQt7Rj8VEx+/19/vPk9sDT/KfjC/bw/KPuDLDz8xJjq/rNjtPrJ+er4y4Vk/Sa8KP9CeBj9k3ie/f2kTP3K5Tb5s4Uo/sMV0P3TxA75urYY+1aQpv+CA277vMh2/RTISPlZPdT8Tt30+fnd/P+SAiDxsRH+9IS5Nv7+cCr5GHhW/Re42vyt9pT5z0x6/Jg0VPkWjcj8AQJE+vgYQP+kQBT/pkyS/tnjyPgLHBD8VOza/VDgjP/eT6D5DSR+/YXgnP03Gwr4mWSc/FHQSv7HsIj8ucwS/A1A+vHLjeT+RGF4+q60sP5WRlT4ikS2/QQ5CPwGKnL6MfBM/5DY9P82hWb5qoCM/L1g5P0pdJT5Rris/8hc0P05SjD5M3ie/yPv/PoLRlD4G2VA/LlE2P+EwwT5wixc/ShAvP+3qED/3sOs+QvEzPwNmAD9RHQG/7SgZP7YvSz80VeG9m6MZP7LgSz8H0pg9sJS7PhC2TL89lPM+hvgSPw/RVj6PnEo/AGmCvk2Ldz+VXR+8U0qIPslETT/J9Ag/KTBRvqhMej9rvkQ9/phvv2C3k75T104+TJJIvyVRnL7fjgo/DnM+v4AM5b6mKP4+AGb4PjFomL7ye1K/ISJiPkzZ077qGGI/XwORPnvdYb6W724/a+EBP33EOr61m1c/vB+APpoWl77OD2y/BGHMPgc4Mr6/c2Y/F4IfP5HlBj8Z+RO/XRoePQwILz/MjTo/ru1DvsNoJr+IRDy/97cEP8RiCD+cOyu/SNcxP1z3Hb652zM/UdVBvjZSNr8qDS2/VnoYP6yIir6knkE/zBPhu70YXj8Hm/4+PmKHvlBLNL8wqii/+FSKPrXHaD8zDqI+c0U0P6sL7z6l8Ai/PfLKvrlSsL2X/mm/rSJOP6gNg76l7gg/o9iMvvWp0D5u6l6/Ib/FPZ6fbj9YtLI+MeUlvpXDaj8Zkbq+9nwZvMbScj8+E6I+c5ZIvpp8ej9rT4W91JpLPzc3vT4DA/a+lsNGPwqh1r507/A+464vP8lPKT7tUzW/4ihAP5/+6r2kkyY/H2w4P7VoIz6UySy/iW5VP2rAYz4GYwE/sERSP/3luT5jPuG+x9BWP2+l9D6ZE4W+pFtSP7Z78j7mTqI+TuROP+d7FD8ERdG94tJPPzQdFD+ifqE9zMzwvtoQSb9gCM6+Kpruvoe8Sr93AMq+BO1FvxZb17zmOCK/CPkGP7YZnz3mnVg/O4QGv2SISz9AH5u+pn0bv6T6MT96y8S+Wx9zvr+qeD9KsyI87B1mv21ExL5GVFm+QapxvzWQeL7f0mS+VI92v74Xh773rlc9XbdmvyGhkb5RYac+t3Z1v1H9kL6rh6m83U1Tv49amr4LYfQ+texWv+/bX77Fpf6+APoqv1Qxo75rLSy/lkdGPlWSZ78UdcI+5ijYPYNTBr8DP1i/4rukPoP/VT88p+M+eNwNP4Jx/r1utlI/oQmFPlY/Oj9PjSI/SajVPqisTz+5ttG+Q0YJO+teIb/lu0a/8LJEPzPa7r1PGiE/ciQQvh+KLr+Axje/5UopP08D+D6YnxK/jqWmuzyBPL+tNC2/uyQpP3CV+D7GjRK/qjjhPEekOb+eIjC/X2NUP9Upyz7SFMm+40dFP4QmGL4Uph4/gl+Zvq5M8b5kXVS/aiY5PhIRdD86Ync+idplPew/ez/rwDs+N+TLPRoz9bzonH6/pftPPkVMbD/wR6c+DA8dPkt9+D6WW1y/0ip9PlEraT+fQqk+vBVmPjTzdj90Bg0+9TRpP1+KSr4HVLk+odScPpiEZj9aGJ6+VLdQP2BfhT5DYwS/XVVZPwiSDz71bwK/QLJrP3C4jr733os+hClWP9DguL6s9NI+hBVwP3jetT3czKu+D5VrP2LXD75mBLs+7g9aP7Us87xn5AU/L1VbP6+hNz6dj/e+q/RuP6FoAT3B+7Y+L6hpP5uIXD6sxbE+/rBvP111fT5rJ3++pCdxP1O8qz4n/im8ISZyP+Vzjj6a9So+RjXDPa2Nc7/S9pU+KiNFPinLWr8r3/Y+F5Nbv9CVJb7z3/m+hiSZPsv5FbzdRHQ/36NfvwNloT4A1b2+N8MOPqTlYj+6GOI+hGw0v3clKT/WQIS+1i6dPLu7ZD+TuOU+ZXtMv7pJpr5ypwG/sQc1v2ipl77YWyQ/IiwOv6w0or6e1kQ/lTLhvjfXvr7CK1E/Thl8vqTUHr82nz4/aHWCvjzuJr9uzDa/c29ePlAgYb9v59i+KH3+Pk94N7/1d/q+nx3APqloFL+ZKDm/VPwLP7AkGL+7+Ba/CM/xPuyK87yohWE/jPziPplpZD9Z0q+9RdSWPF/bJD+3y0M/Xj9TP9EwzD72z8y+qMhPP1k0vL1DrRM/TBtGP7O43D7Gku2+YJwOPsAcML8RWDa/uhFnPz7eh7wYOtw+NMh1P6bXST3+94w+aH6qPpxDKL8YFC2/UkocPXFZdj+t4Ik+zsNnPxDsqT6Wr4e+IQl8Pw6GIj5bdJg92syNPYJ79b7P9F+/DiHrPoQl077Jakm/Bz+sPm5LJr++ii6/qLl7Pi20dT9g3go+Uo0FPgCFfD+aw8w9fJNmP1Hfzr3uWdg+EJAIPzGwjTznfFi//ifjPqzbVz+Zc5s+R2N4P5xOZz4kF7K9l7h9P4AAhz3r5Ow9ugQAP/xITj9VZ6I+8J1uP1AEhz4MQ36+TI1qPySdWT5b6q2+4fR5P08dGD5vkyC+oF97P0szQr0Wnjs+tVB9P9kXEj0ZVQ++IM1/PwJeH73JP8o7zfV3P2uCKb5v/D0+jZZ0P3vLkT1StJK+79d6P+zuyT280zG+x3B/P6ZbHb0fM1y9Lyd8P/6T4b1WOAg+IsF5P6wgkrwjEWA+Cst+P5GSvj0l+t881Adyvru9eL9RFdG7Y4Uyvfswa7+O9sg+Yblyv8ISoj6qQuu8BnwgvweBMT+q6bU+dZWtvvIWaz99OlE+7aFtv7VP5j3YhrW+PWBxv+kMBD5MRp0+Fi17vzl7HL3W8UG+OUV/v6MboboCfZo9Z2l0vwFaoTyE95c+iuhrv392KL4QG7S+0V5fv69DH756Hu0+BCM4vz5M/74hrPe+oU92v8O3dL7aGQa+2BsPvyZOD79Flhy/Mh1uvyRptr5hTbY9PKVWv+WZn75Y3uQ+MskIvz3ujr4pQEw/VL7tvlcknb6urVS/gpnLvuqhlb65p14/Boodv8nlQ76PwEO/X9OZvkdTor7+SWY/ls62vvLMLb5LJWu/qhnzPu0lRb/vHto+m6DLPvrhJb+lSiY/vM4NP8dfab6I/ky/VbhXP1WCQr12Tgk/1B3MPnuJZz+7eBu+XptGP3pHGT+Y1Uu+CZTQvVsaI7/elUO/Q3hkPyDtrz62qpW+BAB0P+9ziT7C6w6+6Hd6P77J4j0ryzI+f4JuPxCwhzzGzrk+9DEZPi15/r6o0Fq/WZ0xPRzvZD9wDeQ+25d2P3mAfj4CjtC90HAqP9AnrL7EhCq/mo1AP40rkL6zhRi/2z1kP5dR1L1euOG+kKzePvUIXj9n43c+ZulnP4ER/D1kds++oncuP4YpNT+U4z4+iL0tPwEAMz/pGmY+DfQsP1zoDT9i4fi+BYpTP0XxDz+NtAM9BUtfP5pD9j6Lf7U9nlAfP1HoRT+mYfs9miq5vuznZ78ItWG+X8Iav7SGP78KDIy+yNRevjODeL/MuM+91mvPPD+ofr/R98o9s66Hvpe+db95dLo9oEztvoODYr8R0kM9Kl9gv2MrpD4k6Le+Bmd9v0fhMjy+EhG+emwlvyROQb+i2eK9nwNyv/joBb625Zi+FuZEv4mCJzy7lSM/Lil4v3SZRz5m9Bg+6CdEv77TCD/bnbY+w64rv89+PL/QRbg9FhPrvuFVXD++U2G+59kyv+qEGz/og8G+k6djvw39JD6lKdu+3TU9vjkuWj+ikPo+6kuhvno3bj8vMT8+LCMQv3zDTT9A2EQ+1hDavjwsRD/wSPa+ObvMvpDAuD6tsVe/d5jovUmRUj8RqQ4/cVWavhcSiT4SRmo/kzbCvs54FLw622y//mSTvqAE1z1Wr3M/5jtQvyF4ur1tExO/ea1Zv0pAZj3W9QU/36tiv+Namb2X2eq+dkKTvoTVBr7L2nK/fmUav9eKtT1170o/KT6JvtNTCb7zOnS/qkWQvt9miT16BnU/g0gcv4YAhr6uXj+/C7CGvoOIlb4XZWu/+xiEvhQRm717knY/otpHvq7nF79K6Ue/jWEtvkjHwb5h9Wi/2SdDvipuYb416HQ/9GQAvmj0i740JnQ/axe4vn19LL6U9Gq/3rqZvRFIn75qiXI/ZpzUveNBGr7orXu/W4zQPacdFL5/9nu/qOEBP2hUUb/ZQIs+DZ0GP0vyQb9c/cU+lxAnP7mPUb50wzq//fGlPnq7cD8xldO90MEgP2AMGz+sOfo+jQ4IP5TFWD9YBby8trq9PVATML/sTzi/L7FfP+kDxD7ohZm+Pxx4Px06cD6t+Zm9QWp2P49KiD2/ioY+NgB7P3tgST7QwV26DtbPvh8eIL/blSq/8rDDvvWFFr8cfza/nS5EvzDWj74S6BO/bLo/PVvsPz+g/Sg/yYkav6//Tj5UbEW//4VsPs0HJz9oxTi/MgNiPzY7Kj5J4uC+AqcsPxsANz/sOj2+B1qiPhopcj98qIs92mQ1PqTxez81wPg7rylYP44lCT/mLCU7uUkOP8nmUz/bjp09W6B0P6R4gT4VFhu+LEZEPrp9eb+Dpu29PhgkvWVgfr/pKtc9docrP+yeO7+fnvG9ny+8Pt5lZ7/XDWC+sqIuP/uOOb/4AsU9jvc1PxqXFT+Ud8g+HHVdP9kpsT5i97m+G0XpPu7mXD/Q8l++ZJQSPw/wSz/HYkY+GvnXPa30Tz+w1hI/wRhjPuF5cz/xQVw+PhiNPqmphj57smw/9UqXPsB7Br4NP3K/Li6SPhUjDL591HK/XG+UPl0M1z3LhnM/AhuDPlNYpL5obGm/MZNEPt3NGL+6bUe/DIQaPq9Hzr7mGGe/jfJ2PmUtUb7X4HI/z4AbPqKEBr5FyXq/A3UePqtSjr7ssnI/xhUkPkAh0r530GU/5zscP91HHz2kjUo/56vSPv/uD7+9oze/cRYrP6LwPT9LR1u9INB4P3gvTz5D9fU9OwuLPsbbP7/ckhq/TPGZvveCQL8+Kxa/tb40v+Kd8L4Tnwe/rj3rPQbmJz9JAD8/6nBRvxd0Hr5dxw2/3ytIv5rPjz62dw6/PGnivgRuXj+c4GO+MnZuPkCUeD9gy1w9N5g/PuvFbT+4xqM+Re5WPikzer/UoN88rwMvPcgnar/Oys0+3waHPmIVdb9JmPE94K7+PqTTXb/yGio9Wpl7P3jrtj2DdiW+OjJ9P8svSb0+hg6+PrtwP3UTC76OsZ++4rkxPyIfkr2eWDc/eCN1P/f+bD3WjJA+WnhyP0Vijj7awCM+NRwMP/MTND9/Lui+QcVjP0UTKT4F5tm+cEinPmwXYT9geLE+b+ywPi3Waz+J7zY+1IvGPrLevD5PP1i/CwtcPmPPYT+sqNY+J8AoPn9gUj9jogs/O79MP1uhXz7MIw8/hhgQP0aWOD/K4c4+pWK4PlhB5jqg0m6/8mZWP70tcD2xEws/aN5PPx76ur3flBO/KgouP5Swpj1vlDo/gWE2P7wri76TnyW/Ab9vP5TPgTvkhLM+JJufPkqNRD3r7nI/G35pP6GGEr0MINE+QXKHPs6wob0MDXY/e5ZEP+xbP76D2Bw/RvXwPmfelL7bQlW/iOXVPnD1kb4Q2Fw/GSvCPiU+Eb7NE2q/RnL8PpNikb6ghVI/pEUPPnZhmb4vmnG/owsjPxLe5L4rzSA/bWcDP3siT79Ge5K+HYwaPyhEur7BmDW/TBywPiuCFL9nBD2/MD0KPwcMVz8SH1e9jA4RP1S0HL/wMw2/Xn1APqckKD+z8To/wYcNPtQXVL837Qq/aMkfvtoIWL+waQO/YfcJv3k3J79GKQi/ogukvu1kSL8KkQi/Ih/JvrNVB79pokC/fEXpvhEFCb4DTGG/IkNDPooCSD/xJRg/F4jCvhdDrD44lVy/w6+OvsEVXz9Ars6+bJyEPYhrfz84fpW8WIYrPqEcez/gZMo9Q99rPo8BeT+9vew8xe8+PiRgej+L67493ZMzvrljez899I+9yjcVvl+1ab97MMM+PXwMP4fBSL9QSJS+8vCXvp/LUr3KHHQ/NeJnvQpsYD/GoPQ+A0BmP9jZkT4Lvam+xDc7PzijGj/6JKK+4/wiP4Y6Mj9Uxak+nB50P9/KTbvVJ5q+fTl4PzwnBz6U3FI+2wNsP1mBMT2kE8U+TIJ7Pw6JGr06BDu+C0VoP11qir0SfNS+vVp+P9E4gDuvsuc9U3F5P9sMCb40Dzm+coM3P0NJAL+LNPi+rbJbPwVJfb4cTOY+BJIOP2sMD7+sTx2/j6VsP/INwb6KmGs92NIFPxY3gL6/m1A/kgc9P4v0gL4mJSA/1g5NP07xlr5VYgW/vJAoP0HiGL5E1zy//2gjP9vpir48ajg/1kAzP/dTF7+n+sy+bdgFPyeA9r7fFTQ/9p0wP2KabL6cny8/lOstPyja876i5w6/Jj1nPwdNjz7BgKY+40QbPpp1Xr8pLPG+RSJvPOLXD7/Ru1O/yT5DPf5BW79PlAO/EaW5PIE0wr3Hx36/xM6YPnvjHz8OwTg/Q8mvPqKOXD+5eL8+SBWQPQjXYD9DJfK+p3xKPltFeD9lJhI+YdiTPsq4cj99Fwg+SK2yPt21bz9wxBo9C1gAPob6fT9D+5S7ieT9PvunQr97wNa+BJFaP09/Eb6OOQC/5btFPwwFZLxvjiK/eMsOvjHhYj9KKeI+Z+CmPh6icT9OCls9q01pPzkRsb5epGS+1FtzP4tvkb53CgA+26xZP/LDi77nY+Y+mm56P9V4TL4RDmY95DJ1P8trN77yKGa+eQZaP7q0er6bQe0+zRtIP8whgb7SBhI/h8IsP3MuG7/bfNc+hfkxP4xayb6gBxq/q15ZP9SNArvlOQc/r4c6P08xKj04Ay8/Zr5TP5diBT6W9Qs/ehZjPxIcnj69sq8+FqRhP1fJ7j47WJk953JGPxfJ275rTO2+sjHgPlDfDD/hADY/jCYJPzQqO7+JSdi+wZwBP5s2RL8kW8q+hN3vPuDtBT8MQDY/0Gr1PkbjP79ru+m+opLqPiYaCL/QXDa/3asGPwwks71Xj1i/SlawPmEVQz+jXww/rPf8PlvaRz/W7MM+Da35PgBDLT8jLg0/vfWiPnkvyD6zFV2/JQYJPwvVVz9MzFQ9yGoCPw5GXD+aHCi8nx7cPgiLYz8VVSI+dR2zPoMbbz8XLZQ92Ov8Pmz/Tj9jp6O+pPz6PpIgXz8ihaM76KpEPuSber9ctY29NBRFPxxgBbtSYyO/VwINv+Ecdz33GlU/NGY8P55nuD5ExBK/CDMQPxjoQT+eB6m+xp1PPrBZej9hkU49jkqIvrFETT/f9Ag/+E13PvxreD+5Y7m6nV9uP+TUZ77tWpI+2UZeP+YwJ76R2e++iud3P7SpV75Q9wg+gnIqP37iF77iMTu/jRZlP7hRpL4ZzZ6+0IwqP/Hx076nzR6/WfwLP96DMr//QO2+ybdFPyG+Fr/e+XM+2edtPzJa6b1a2LO+gvZTP7xMDj/ZeJc97J3+Pu3ARz+iL8K+REhtP7W4ir7P/4S+hgB9PyowHD6JCpI72mskPyOcQT96Gv+9FlMDP3W7WD9IKRG+NHELP9KjUD9kb0q+keYqP/05BT+oTgg/k91UPwD8gz5j8vs+j8Y0Pxd80T6/7xM/O2taP51N3r7j+pO+jGdVP1Ae0L4Me7+++yZSPzJkAL/f0ou+w+QDP2/SIT/6KhQ/VhtzP4LkK70i/p6+SIBLP08qGz9mfds81aY4P/bHMD81f1u92WUXP3lNSD/kvUc+QNNaPzInyD5Yxa6+AQh2PzQojT6FcZo8n0lnPyxI2z7/VZK8Zc5APxaXJT9uffU9trMTP8ZWTj84UAc+VrIpP96nPz9O6So8HmrlPhrhTr8tv8O+wfTFvjEzT782V+I+yhgUv1VdZT5qyUg/5zKMPmA0dj+qTRS8U+FsPwvfL77CGK2+LrhqP7TIpb4MDm8+6PpCP6wAGr/Co3a+Xr4zP6c+Lb8yyWK+GZk/PxmKGb9g8JA+30QZPzuzL76sSUi/FK9JP1QFCb435xm/L7FUPxZa5D4Jb6q+x+F1P2aOPb4b4VS+udheP2GAij5IhdI+ppTQPvQIXD8tCp6+SBhBP0bQJz/G7BY9mCpSP2MyDz+Xteo9cI59P9Q5iT0jsvY90dJ/PwDRzbzZ7d889SBwP/nVXD7q8Io+h8N6Pz+yKr490ea9KAhyP9ZEor4Hq5q9XGR6P+DEsDwMA1Q+Km9YP2tIy74x4ba+w/B2P3WQGL4txV6+dn54PzuGuD1jM2S+LupxP+ooi77daTq+LBt+P2VkBbzvF/i9GGh4P/C8ST7beA++mMs7P3PcDD/gOcw+A115P3MiNr6mJA++IOh+P58MmT1vBl697A14P624ez4jK9a8ja5lP0t13z6zTIq90VprP7lUwT51Q+K9+2hPP7ZtFT8Ue1s9KLxHP2AaFz/PB1Q+bHliP6bS7D6XiG89mAqNvhNHYr/ZgcE+jxVFP2BkWT4HFBq/zakBv0guDL/ngSo/MYvdvlA8Aj9tiT4/3HprP4NExL7ao6o9oZ5ZP3eq0r42Uag+N6y7Pb62/L5YZ12/OahSPwDGqb6qQOw+Os1HP6BqAD57yxy/QvfkvmDc3j5FCEi/9vP9vm6WOj8GpfG+imJeP5Y65D4jOl0+V/7JPtcoaz8FE7+89ROuPqanbz9Cb7c9yupcP7MUxb5wlqe+lFF9PwZV973A86E9q/pnP4ZSPD7s/MI+oxV7P+ks3rwJw0W+/Ox3P54yTz7K5RQ+VY94P+mlZD63c7C9HkVoP5Cx0D6patM9g+OePoOtbb9LJVG+0bQsPuQvfL8DIgm9GpdEPwobuT4XXAe/C4hAP/Db4j6hz/m+mUdivqs2JT/NMDs/de+7Ph7DbT9Gy1O9FhUKP4C3SL9vQJ2+hYblvkWiwb0tjWO/F24pv2hUGj96I+S+1UBtP3B1Uz7ApqA+byjfvg9lUj/g1Lu+5LN2vOt+ej8po1K+ab0RP1rQTj8wJhw+ageUvsIQdT8+cmK7W+E+P73DFz8uzJu+U0BeP744/L5kBHa9zivQPhtSPr8k8Qe/G5ZnvmLiSr9O/RC/q05Hv2Nip76iJAm/hx8Qv75bh70O5lK/ly5Bv1U/nj4VLRS/EGduvsLKMz96Nyy/FbdGP0kdBz+KjLA+7V0rP+6dLj+PtZY+R8gXv/aYST8UWiy+UiSKvkmBdj/jEzI7DOoBP67wWb/tQQi+5s1AP9j+Jr/bW6694h1CP5f3Ib9BECE+gYFZP3wDpr6K89Q+p3ePvtXMAr/VClC/HWCmvIyRij4rZHa/xaljP5oPhD4JWME+60G7PkYuSj+5Ifw+cdfAvgyOXj8rz6O+HxxoPp+2bD/7qJw+PIcrvsNJez8e27u9y040vnH2dT/yUls+r+yPPvu/X7+y6cq+gDBIP722D7+BqIo+VYBuPwHT6r0MirA+sJdiPwHIXL26p+w+gClSPyMvbj7qfwU/tEc4vCPdaj9Iosu+XXdTP86K7L6GSaU+AEZiP/SLBj5C0+W+NuvAPgUrJT92Jiq/tYFCP97iBT+Pw8W+UwxKPzoWBj/vHKQ+NbHBPjbHVT+mgcy+hoMVP0hlSj8bXjw+TgNJPmRHeT/yDey970dYPls1eT8wPLQ9trrxPuMQW7+Wzli+MgY4P//oMb+gv4s8SCVTP84+Cr+PqSs+JO28PufGNb9Vhhm/wW5kP57pyL4zfmS+To8UP0IRt74ZUTu/exX9PpAe1z5m0UK/e6JFP7fz3D5t7e4+7QsmPzvPPz/kCAm++sFbPwYVAL8Khee9KAZzP4mEer6BGko+fmVrP/fLXr6UmKe+sSpzP/+MBL3dNp8+l8h2PwhAKj5wgFQ+MIZrPxcmsD7bIkC+n6QzP9c6Nj+82/A8iA52P8oeiL4axJe9/FZyP389or4qC3E92mt7P+KZ+r14iRK+HYB8P2BpKj1VRSO+Ux59P08hJrwj2xg+zCFkPzLo2T7FCiE+pAp8P+n6LD7g7T29BRtuP3cvuT77DIM9iw5lP1/q4T46v4y9U6B+PycFuL1iDlI9lJR/P6y7ZDuV/Gm9Icd9PyOn6j0rDYQ9",f:"AQAGAAAAAwABAAAAAgADAAAAAgAAAAcACQABAAMABQACAAcACgADAAQABAADAAIABAACAAUABgANAAAAAAANAAcABQAHAAgADwAFAAgACwAJAAMACwADAAoAEAAFAA8AEAAEAAUAEgAKAAQAEgAEABAADQAeAAcAAQAdAAYABwAeABQAAQAVAB0ABwAUAAgACAAUABYAAQAXABUAFwABAAkADgAIABYADwAIAA4AFwAJABgAGAAJAAsAGQAPAA4ADwAuAAwAEAAPAAwALgAPABkACwAKACUADAARABAAEgAQABEAGwAKABIAHgANABMADQAGAB0ADQAdABMAFwAYACIADgAjABkAJAAYAAsACwAlACQACgAmACUAGwAmAAoAJgAbABoAEgAcABsAHAASABEAHgATACgAKAAfAB4AFAAeAB8AKgAUAB8AFQApAB0AIQApABUAFAAqABYAFwAhABUAIQAXACIAIAAOABYADgAgACMAIwAtABkALgAZADcAMAAMAC4AMAARAAwAMAAnABEAHAARACcAGgAbABwAJwAaABwAMgAoABMAKQAzAB0AHQAzADIAHQAyABMAPgApACEAKgAgABYANgA+ACEAIgA2ACEAIgArADYAIgAsACsAGAAsACIAGABAACwAGAAkAEAANwAZAC0AQQBAACQAQQAkACUALwAuADcALwAwAC4AVgBBACUAVgAlACYAMQAmABoAMQBWACYAJwAxABoAKABkAB8AKgAfADwAKQA0ADMAKQA+ADUAIAAqAE0AIABPAFMAIwAgAFMALQAjAFMAOAAwAC8AJwA4AEQAOAAnADAARAAxACcAOQA6AEcAOQA7ADoASQBHADoASQA6ADsAHwBkAEsASwA8AB8AZgAzAEwAMwBmADIATAAzAD0AMwA0AD0AKgA8AE0ANQA0ACkAIABNAE8APgA2AFAANgArAFAALQBTAD8ANwAtAD8AWgAvADcAOAAvAEMAQwAvAFoAQgBVAFYAQgBWADEARABCADEARwBIAEUAOQBHAEYARQBGAEcASgA5AEYAOwA5AEoASABHAEkASQA7AEoAMgBmAGUAMgBlACgAPAB+AE0ANABOAD0ANQBOADQATQCwAE8AUABOADUAPgBQADUAKwBSAFAAUwBPAFEALABSACsAUgAsAFQALABAAFQAUQA/AFMAQQBUAEAAQQBVAFQANwA/AFcAQQBWAFUAVQBCAFgAOABZAEQAOABDAFkAagBYAEIAagBCAEQAWQBqAEQAcABsAHEAbABtAHEAWwBFAF4AXABFAFsARgBFAFwASABdAF4ASABeAEUARgB2AEoARgBcAHYAXwBdAEgAYABfAEgAYQBIAEkAYQBgAEgAYQBKAHYASQBKAGEAYgCsAHoAZABjAGIAZABiAEsAZQB7AGMAZQBjAGQASwBiAHoAKABlAGQATAB9AGYAfgCwAE0AUQBPAGcAgABSAFQAgABUAGgAaABVAGkAaABUAFUAWABpAFUAggBpAFgAVwBaADcAagCCAFgA3wBZAEMA3wBDAFoAbAC4AGsAbABrAG0AbgC4AGwAbgCMALgAbABwAG4AcQBtAI0AbwCMAG4AbwBuAHAAdABxAI0AcgCMAG8AcwBvAHAAcgBvAHMAdABwAHEAcwBwAHQAdACNAJAAngBbAF4AzAB1AFwAWwDMAFwAoACeAF0AXQCeAF4AXAB1AHYAogCgAF0AdwCiAF8AogBdAF8AdwBfAHkAXwB4AHkAXwBgAHgAeABhAHYAYABhAHgAYgCnAKoAYgCqAKwAYwClAKcArQClAGMAYwCnAGIArACrAHoAewCtAGMASwB6AK8AZgB9AHwAZgB8AGUAZQB8AHsArwA8AEsATAA9AAYBBwFOALEATgBQALEAsABnAE8AUABSALEAUQBnALIAgQB/AIAAUQCyAAkBaACBAIAAUQAJAT8AtACBAGgAaQC0AGgAtABpANsAtAC1AIEAhQC1ALQAtgDbAGkAtgBpAIIAtwC1AIQAhQCEALUAVwCDAFoA3wBqAFkAhwCIAIQAhwCEAIUAhgC3AIgAawCGAIgAawC4AIYAbQBrAIgAbQCIAIkAiACHAIkAiQCNAG0AiQCOAI0AjACKALgAjACLAIoAvACLAJMAjwCLAIwAjwCMAHIAjQCOAJAAkwCSAJEAlACTAIsAkgCTAJQAlACLAI8AlACPAJUAlgCPAHIAlQCPAJYAcgBzAJYAdACXAHMAdACYAJcAkACYAHQAmACQAMAAmgCZAJEAmwCRAJIAmgCRAJsAnACSAJQAmwCSAJwAnACUAJUAlQCWAMIAwgCWAHMAwgBzAJcAwwCXAJgAxgCZAJoAxgCaAJ0AnQCaAJsAnwBbAJ4AzADNAHUAoACfAJ4AdQDNAKEAoQB2AHUAogCjAKAAoQB5AHgAoQDRAHkAoQB4AHYAowCiAKQApACiAHcAeQCkAHcA0QCkAHkApgClANUApwClAKYApwCmAKgAqgCnAKgAqgCoAKkArQDXAKUArACqAKkAqQCrAKwAqwAFAXoArQB7AK4ABQGvAHoATAAGAX0APACvAHMBfgA8AHMBPQAHAQYBTgAHAT0ASAFnALAAsQBSAH8AgAB/AFIACgE/AAkBtQCzAIEAtQC3ALMAtADbAN4A3QA/AAoBhQC0AN4APwDdAFcAggDVAbYAagDWAYIAggDWAdUBVwDdAIMAiAC3AIQA1gFqAN8ADAHfAFoADAFaAIMAhwCFAA0BhwANAQ4BhwAOAYkAugCOAIkADgG6AIkAvAC5AIsAvAC7ALkAiwC5AIoAkwC9ALsAkwC7ALwAvgCQAI4AugC+AI4AmQC/AL0AmQC9AJEAkQC9AJMAvgDAAJAAmQDBAL8AmADEAMMAwwDEAMkAxACYAMAAwQDGAMUAmQDGAMEAmwDLAJ0AnADLAJsAywCcAJUAywCVAMcAxwCVAMIAxwDCAJcAxwCXAMgAyACXAMMAyADDAMkA6ADFAMYA6ADGAMoAygDGAJ0AygCdAMsA7QBbAJ8AzABbAO0AzgCfAKAAoQDNAM8AzgCgANAAowDQAKAAzwDTANEAoQDPANEA0gDQAKMA8QDSAKMA0wCjAKQA0wDxAKMApADRANMA1QAAAfwApgD8AP0A1QD8AKYA1AD9AP4ApgD9ANQA1AD+ANYAqACmANQAqADUANYAAAHXANgApQDXANUA1wAAAdUAqADWAKkA1gDZAKkA1wCtANgA2QCrAKkArgDYAK0AqwDZAAQBBAEFAasA2gB9AAYBSAGyAGcAgQCzAH8AtwDcALMA4ADcALcAhQDeAEoBSgENAYUAhgDgALcAhgC4AOAA4QDgALgAuACKAOEAuQDhAIoA4QC5AOIAuQC7AOIAvQDiALsA4wDiAL0A4wC/AOQAvQC/AOMAvgDlAMAA5AC/AMEA5gDkAMEAwADlAMQA5gDBAMUAxwDIAOoAyQAWAcgAFwHJAMQAFwEWAckAxADlABcB5wDmAMUA6wDnAOgA5wDFAOgAygDLAOwA6QDsAMsA6QDLAMcA6QDHAOoA6wDoAMoA6wDKAOwA7QCfABsBzADtAO4A7gDNAMwAIwEbAc4AzgAbAZ8A7gDPAM0A7gAkAc8AIwHOACoBKgHOANAAJAErAc8AzwArAdMA7wAqAdAA8gAqAe8A0gDwANAA8ADvANAA0gDxAPAAKwHxANMA8wDyAO8A7wDwAPMA8gDzAPQA9ADzADUBNAH0APUANAH1ADYB9AA1AfUA9QA1AfYA9gA2AfUA9wA2AfYA+gD3APYA+AD6APYA+QA7AfcA+gD5APcA/AD7APkA/QD5APoA/AD5AP0A/gD6APgA/QD6AP4A+AD/AP4A+wAAAQEBAAH7APwA/wDWAP4A/wACAdYAAwEBAdgAAAHYAAEBAgHZANYABAHZAAIB2ACuAAMBowGvAAUBfQDaAHwABgJ+AHMBRwGwAH4AsQB/AAgBCAF/ALMA4AALAdwA3QB3AYMASgHeAEkB3wDXAdYB1wHfAAwBdgENAUoBSwENAXYBSwEOAQ0BSwG6AA4BTAG6AEsBEAEPAeIATAG+ALoA4wAQAeIAEwEQAeMATAFNAb4A5AARARIBEwHkABIB4wDkABMBTQHlAL4AFQEUAREB5AAVAREB5gAVAeQAEQEUARIB5QBNAVEB5gBSARUBFwHlAFEBUgHmAOcA5wDrAFIBUgHrABkB6QAYAewAWQHpAOoAWgFZAeoAWgHqAMgAFgFaAcgAVgHrAOwAVgEZAesAGAFWAewAHAEbARoBGwFcAe0AHAFcARsB7QAdAe4AXAEdAe0AHgHuAB0BIgEhASABGgEjASEBGgEhASIBIwEaARsBJAHuAB4BHgEfASQBJAEfASUBJgEfAScBJQEfASYBIAEhASgBIwEoASEBKAEjASkBKQEjASoBJAEsASsBLAEkASUBLAElAS0BLQElASYBKAEpAS4BKQEvAS4BKgEvASkB8gAvASoB8QAwAfAAMAHxACsBMAErASwB8gAyAS8BMQHzAPAAMAExAfAA9AAyAfIAMwE1AfMAMQEzAfMANwEyATQB9AA0ATIBNwE0ATYBOAH2ADUBNQEzATgBNgE5ATcBOAEzAToBOQE2AfcAOQE7ATwB9wA7ATkBOgH4ADgBOAH4APYA+QA8ATsBPgE8AfkAPQH4ADoBPwE+AfsA+QD7AD4BQAH/AD0BPQH/APgAQQE/AQEBPwH7AAEBQgH/AEABAwFBAQEBAwFDAUEBAgH/AEIBRAECAUIBRAEEAQIBRQFDAQMBRgEEAUQBrgBFAQMBBAFGAQUBcgFFAa4AowEFAUYBcgGuAHsAewB8AHIBRwFIAbAA0AGyAEgBCAHOAbEAdAEIAbMA3AB0AbMACQHSAQoBCwF0AdwA2wBJAd4A0wHbALYACgF1Ad0A3QB1AXcBDAGDAKgBqAGDAHcB4ABAAwsBdwF1AXgB4QBAA+AADwHhAOIAEAF7AQ8BEAETAU4BewEQAU4BEgFPARMBTwFOARMBFQFQARQBUAF9ARQBFAF9ARIBfQFPARIBUgFQARUBfQFQAVQBVAFQAVIBUwEWARcBFwFRAVMBGQFUAVIBVgFVARkBGQFVAVQBVgFXAVUBWAEYAekAWAFXARgBWQFYAekAgAFaARYBgAEWAVMBVgEYAVcBGgFbARwBXgFbARoBWwFcARwBHQGFAR4BhQGGAR4BHgGGAR8BJwEfAYYBJwGGAV8BIAFdASIBYQFdASABIgFeARoBXQFeASIBJwFgASYBXwFgAScBYgEgASgBYgFhASABYwEsAS0BYwGQASwBYwEtASYBYAFjASYBjQEoAS4BjQFiASgBLgEvAY0BjQEvAZEBZQEwASwBZQFkATABkAFlASwBMgGRAS8BMgGWAZEBZAExATABZgExAWQBMgFnAZYBNwFnATIBZgEzATEBaQEzAWYBOQFnATcBOQFoAWcBaQE6ATMBPAFoATkBnAE6AWkBPAFqAWgBPgFqATwBPgFrAWoBnAE9AToBbQE9AZwBbAFrAT4BbAE+AT8BbQFAAT0BbgFsAT8BbgE/AUEBbQFCAUABbwFCAW0BQwFuAUEBQwFwAW4BbwFEAUIBcQFEAW8BRQFwAUMBcQFGAUQBfADaAHIBrwCjAXMB2gAGAaQBpAEGAaYBBgJHAX4ABgEHAaYBRwFuAkgBsgDQAQcCBwIJAbIA0QEJAQcCeAF1AXkB2wF4AXkB4QAPAXoBewGqAQ8BqQFMAUsBqQGrAUwBTAGrAU0BfAFOAU8BfAFPAX0BTQHgAVEBTQGrAeABfQF+AXwBfQFUAX4B5AFTAVEBUQHgAeQBVAFVAX4BVQGtAX4BVwGtAVUBgQGtAVcBWQF/AVgBWQGuAX8BrgFZAVoBgAHrAVoBgQFXAYIBggFXAVgBggFYAX8BtwFbAV4BWwGDAVwBtwGDAVsBHQGDAYQBXAGDAR0BhQEdAYQBhwFdAWEBiAFdAYcBiAFeAV0BiQFeAYgBtwFeAYkBhQGEAYoBiwGFAYoBhQGLAYYBhgGLAYwBhgGMAV8BYAFfAYwBhwFhAWIBhwFiAYgBiAGNAYkBiAFiAY0BiQGNAY4BigGTAY8BjwGLAYoBjwGQAYsBiwGQAWMBiwFjAYwBjAFjAWABjgGNAZEBkgGVAWQBkwGSAWQBZQGPAZMBZAFlAZMBjwFlAZABjgGRAb0BvQGRAZYBZgGVAZQBZAGVAWYBvQGWAcABlAG/AWYBZwGYAZYBwAGWAZgBaQG/AZcBZgG/AWkBZwHBAZgBaAHBAWcBmQFpAZcBwQFoAZoBnAGZAZsBnAFpAZkBagGaAWgBwQGaAcMBnAGbAZ0BxQHDAZoBagHFAZoBawHFAWoBnAGdAW0BxwFrAWwBxQFrAccBbQGdAZ4BbgGfAWwBnwHHAWwBbwFtAZ4BoAFvAZ4BcAGfAW4BcAGhAZ8BoAFxAW8BcQGgAaIBcAHNAaEBRgFxAaIBRQHNAXABcgHNAUUBpQFzAaMBpQEGAnMBlAJHAQYCPQKmAQcBsQA9AgcBzgE9ArEAbgLQAUgBPwIIAXQB0QHSAQkBCwGnAXQB2wDTAUkB0gF1AQoB1AFKAUkBSgHUAXYBeQF1AQkCdwHZAagB2AFLAXYB2QF3AXgB2QF4AQ0C4wHbAXkBDwGqAXoB4QF4AdsBTgHeAXsBewHeAaoBfAHeAU4BrAHeAXwBfgGsAXwB5AGjAlMBsAF+Aa0BrAF+AbAB6gGuAesBWgHrAa4B5wHrAYABFALnAYABUwEUAoAB5gGwAa8BrQGvAbABsQGtAYEBsQGvAa0BggGyAYEBgQGyAbEBggHpAbIBggF/AekBswHpAX8BswF/Aa4BswGuAeoB5gGvAbUBtQGvAbQBsQHtAbQBrwGxAbQB7QGxAbIBMAKDAbcBgwG2AYQBMAK2AYMBiQH3AbcBtgG4AYQBuAGKAYQBjgH3AYkB9wGOAboBigG5AZMBigG4AbkBugG8AbsBlQGSAbwBkgG7AbwBkgH6AbsBuQGSAZMBuQH6AZIBjgG+AboBjgG9Ab4BvgGUAZUBvAG+AZUBugG+AbwBvQG/Ab4BvwGUAb4BvQHAAb8BvwHAAZcBmAHCAcABwgGXAcABwgGYAcEBwgGZAZcBwQGbAcIBwQHDAZsBmwGZAcIBwwHEAZsBxAGdAZsBxgHDAcUBwwHGAcQByQHFAccBxQHJAcYBxgHIAcQByAGeAZ0ByAGdAcQBnwHKAccByQHHAcoBngHIAf0B/QGgAZ4BoQHLAZ8BygGfAcsBoAH9AQECoAEBAswBogGgAcwBzAEEAqIBBAJGAaIBRgEFAqMBcgHaADwCpAE8AtoAlAI+A0cBPQLOAc8BPwLOAQgBpwE/AnQBzwLVAdYBCQJ1AdIBCgIMAagB4QDQAkADQgLZAQ0C2gF5AQkC3QF6AaoB4QENAngB3AF5AdoB4wF5AdwB3gHfAaoB3wHdAaoBqwGpAZ0C4QESAg0C3AETAuMBDwLfAd4BrAEPAt4B4AGrAZ0C4gHhAdsB5QHbAeMBEQIPAqwB4gHbAeUB4wETAuUB6AERAuYBEQKwAeYBEQKsAbABowIUAlMBswHvAekB6gHvAbMB5gHsAegBtQHsAeYBsgHuAe0BsgHpAe4B7gHpAe8B8QHwAewBtQHxAewB8gHxAbUBtAHyAbUB8wHyAbQB7QHzAbQB8wHtAe4B9AHwAfEB9AHxAfIB9AHyAfUB9QHyAfMBtwH2ATAC9wH4AbcB+AH2AbcBMgK4AbYBugG7AfcB+AH3ATQCNAL3AbsBuAH5AbkBMgL5AbgB+gE0ArsB+gG5AfkBygH7AckB/AHGAckB/AHJAfsByAHGAfwB/AH9AcgBygEAAvsBygE6AgAC+wH+AfwB+wEAAv4B/AH/Af0B/AH+Af8BywE6AsoB/wEBAv0BAgIBAv8BAgLMAQECAgI5AswBOgLLAQMCoQEDAssBzAE5AgQCzQEDAqEBcgEDAs0BBAJsAkYBzgE/As8BxAOnAQsBQAPEAwsB1AFJAc4CCALTAbYA1QEIArYAdgHUAdgBbwLPAtYBbwLWAdcBegHQAuEA2QEKAqgB2gEJAkMCDALaAUMC3AHaAQwCDgLdAd8BnQKpAZkCDwIOAt8BEAJCAg0CEwLcAQwC4AGdApwCEAINAhICDAIVAhMC5AHgAZwC6wHnAUkCEgIYAhACGQISAuEBGAISAhkC4QHiARkC5QEaAuIBEwIaAuUBGgITAh8CHwITAhUCFgIRAugB7wHqARcCSQIXAuoBSQLqAesBGAIZAh0CTgIfAhUCGwIWAuwB7AEWAugBFwLuAe8BFwIcAu4BHgIZAuIBHQIZAh4CHgLiARoCHgIaAh8CIALsAfABGwLsASAC8wHuARwCJAIeAh8CJAIfAk4CIQIgAvQBIALwAfQB9QEiAvQB9AEiAiECHAL1AfMBIgL1ARwCHQIeAlICIwIeAiQCUgIeAiMCJQJSAiMCIwIkAlQCJwIlAiMCJwIjAiYCKAIjAlQCJgIjAigCKAJUAlYCWQIoAlYCKQImAigCKQIoAlwCXAIoAlkCKgIlAicCLAInAiYCLAImAikCKwIqAicCKwInAiwCLAIpAi0CLQIpAlwCLQJcAi4CLwIqAisCLwIrAl4CXgIrAiwCXgIsAi0C9gFlAjACMAJmArYB+AExAvYBMQJlAvYBZgIyArYBZgJnAjIC+AE0AjMCNAI3AjMCNgI1AjICNQL5ATICNgIyAmcC+gE3AjQC+QE3AvoB+QE1AjcC/gE4Av8BOAICAv8BAAJpAv4B/gFpAjgCOAJqAgICagI5AgICagJsAjkCOQJsAgQCOgIDApECOwKRAgMCcgE7AgMCRgFsAgUCPAI7AnIBBQKlAaMBpAGmAcsCBgLMApQCbgI+AtAB0QEHAkACQQLSAdEBzgJJAdMBCQLSAUEClgJvAtcBlgLXAQwBlgIMAQoC2QHSAgoCCQJwAkMCqQFLAdgBqQHYAZkCDgILAt0B2QFCAkQCEAJEAkICRgIOAg8CFQIMAkMCDwIRAkYCRwJEAhACFQJDAkUCGAJHAhACSAIVAkUCSwIRAhYCSwJGAhECFwJJAngCSQLnAUoCSAJOAhUCFgJMAksCGwJMAhYCHAIXAk0CeAJNAhcCIAJMAhsCIAJPAkwCRwIYAlECHQJRAhgCSAJTAk4CIAIhAk8CTwIhAnsCUAIiAhwCTQJQAhwCUQIdAlICTgJTAiQCewIhAiICIgJQAnsCUwJUAiQCVAJTAlUCVwJRAlICJQJXAlICVgJUAlUCVgJVAlgCWQJWAlgCWQJYAloCWwJXAiUCKgJbAiUCXQJZAloCXAJZAl0CKgKGAlsCLgJcAl0CYQKGAioCLwJhAioCLgJdAocChgJhAogCLQJfAl4CLgJfAi0CLgJgAl8CYAIuAocCLwJiAmECYgIvAl4CYgJeAmMCZAJeAl8CYwJeAmQCXwJgAmQCwgIwAmUCZgIwAsICMQL4ATMCNQI2AjcCNgIzAjcCNgJoAjMCkAI2AmcCaAI2ApACOgJrAgACAAJrAmkCaQJrAjgCawI6ApECagI4AmsCbALKAgUCOwI8ApICbQI8AqQBpQHMAgYC0QFAAkECcAIJAkECegHdAQsCmgLSAtkBcwJDAnACcgILAg4CcQILAnIC2QFEApoCdAJyAg4CmgJEAqcCdAIOAkYCdQJ0AkYCRwKnAkQCcwJFAkMCcwKoAkUCFAJ2AucBSwJ3AkYCRgJ3AnUCSgLnAXYCsAKnAkcCSAJFAqgCTAJ3AksCSAJ6AlMCSAKoAnoCrQJMAk8CeQJ9Ak0CeAJ5Ak0CRwJ+ArACUQJ+AkcCewKtAk8CfQJ8AlACfQJQAk0CUwJ6AlUCVQJ6An8CfAJ7AlACfgJRAoACVwKAAlECVQJ/AlgCWAJ/AoECgAJXArgCgQJaAlgCggKDAloCgQKCAloCWwK4AlcChAJdAoMCgwJdAloChgK7AlsCWwK7ArgChQJdAoQChQKHAl0CuwKGAogChwKFAokCYQK+AogChwKKAmAChwKJAooCvgJhAosCiwJhAmICYgJjAosCZAK/AmMCYAK/AmQCYAKMAr8CYAKKAowCiwJjAsACwAJjAr8CZgLCAo0CMQKOAmUCjgLCAmUCkAJnAo8CZwKNAo8CZwJmAo0CMwKOAjECaAKOAjMCxwJoApACxwKOAmgCxwKQAsYCawLKAmoCbAJqAsoCkQI7ApICyQKSAjwCPAJtAskClQKmAT0CbgJHAT4DzQIHAtABPwKnAQgDjwPOAtMBzwIIAtUB1AHRAtgBCgPPAm8ClwIKAtIC5ATQAnoBegELAuQE0wLkBAsCCwJxAtMCmQLYARAEcwJwApgCdAKbAnICngKaAqcCnwJzApgCdQLdAnQCpAKjAuQB5AGcAqQCqAJzAp8CoQKgAqUCoQKlAuUCpgKgAqICpQKgAqYCqQJ1AncC3QJ1AqkCeAJJAqoCSgKqAkkCngKnArACnwKrAqgCTAKsAncCqQKsAucCqQJ3AqwCqwJ6AqgCqwKxAnoCrQKsAkwC5wKsAq4CrAKtAq4CswJ9AnkCswJ5AuwCrwJ5AngCrwLsAnkCrQJ7AnwCrQJ8Aq4CfAKyAq4CsgJ8An0CswKyAn0CtAKwAn4CsQJ/AnoCsQLtAn8C7QK1An8CtAJ+ArYCgAK2An4CtQKBAn8CtQKCAoECtwKAArgCtgKAArcCtwK4ArkCgwL8AoQCuwK5ArgCugKFAoQChAL8AroCvAK5ArsCvAK7Ar0CiAK9ArsC/wKJAoUCugL/AoUCvgK9AogCAAOKAokC/wIAA4kCvgKLAgIDAAOMAooCvwKMAsECwAK/AsECxALCAo4CjwLFAsMCxQKPAsQCjQLEAo8CxAKNAsICkAKPAsMCxgKQAsMCjgLHAsQCxwLFAsQCkgLIApECkQLIAmsCawLIAsoCygI8AwUCPAOlAQUCkwLMAqUBlALMAj0DlQLLAqYBlAI9Az4DzwGVAj0CDgQ+Am4CPwPPAT8CjgPQAT4CjgPNAtABzQJAAgcCCQNBAkACCwNwAkECCAKPA9MBDwQIAs8CDAOWAgoC2AHRAhAElwIMAwoCmAJwAgsD1QKYAgsD1ALTAnEC0gKaAtoCcgLUAnECnQKZAs0D2ALXAtYC2ALWAtkC1AJyApsCnwKYAtUCoQLYAqACoQLXAtgCoALYAqIC2ALZAqICogLZAtsCdALeApsCzQOcAp0C3wLaAp4C2gKaAp4C1wKhAg4DogLbAtwC3QLeAnQCpAIXA6MCoQLgAg4D5QLgAqEC3AKmAqIC3ALbAuEC3QLiAt4CdgIXA+MCdgIUAhcDFwMUAqMCnwLVAuQCqQLiAt0CdgKqAkoC5AKrAp8C5ALmAqsC5ALgAuYC5gLgAuUC3ALvAqYC3ALhAu8C5wLoAqkC6ALiAqkCrwJ4AhwD6QJ4AqoC6QIcA3gC3wKeArAC5gKxAqsC7gLmAuUCsQLmAu4CpQLuAuUCpgLqAqUC6gKmAu8CrgLoAucCrgLrAugCrwLzAuwC8wKvAhsDGwOvAhwDsQLuAu0C7gKlAuoC8QLwArIC8ALrArIC6wKuArICsgIhA/ECswIhA7ICswLyAiED8gKzAuwC8wLyAuwC9ALfArACsAK0AvQC7QLqAvcC7gLqAu0C9wLqAu8CIgPwAvEC9AK0AvUC9wL2ArUC7QL3ArUC9QK0AvgCtAK2AvgC9gKCArUC+QKCAvYC+AK2AvoCtwL6ArYC+wKDAoIC+QL7AoICtwL9AvoC+wL8AoMCtwK5Av0CuQL+Av0C/gK5ArwCvAK9Av4CMAMAA/8CAgO9Ar4CAQMzAwADAQMAAzADMgMCA4sCjAIDA8ECAwOMAgADMwMDAwADNQMyA4sCBAOLAsACBAM1A4sCBAPAAgUDwALBAgUDBgMFA8ECBgPBAgMDxQIHA8MCBwPGAsMCxwIHA8UCBwPHAsYCyQI7A5ICPAOTAqUBpAHLAm0CbgI+Aw4ECAM/Az8CCQMLA0ECDwSPAwgCSAQPBM8CCgNIBM8C0AJBA0ADkAMKA28CkANvApYC0wKRA+QERgPVAgsD1AKRA9MCSQPSAtoC1gLXAkMDRAPWAkMD1gJFA9kCRANFA9YCSQPaAk8D2wJFAw0D2wLZAkUDEgPUApsCEgORA9QCEwPVAkYD1wIPA0MDEQPbAg0D3gISA5sC2gLfAk8DEAMPAw4DDwPXAg4DFAPVAhMDFAMTAxADFAMQAw4D4AIUAw4DEQPhAtsCFQPhAhED3gLiAhIDEgPiAhYDFAPkAtUC5AIUA+AC4wKqAnYC4wLpAqoCFQPvAuECGAPvAhUDGQMWA+ICGQPiAugCGgPvAhgDGQPoAusCUwNPA98CHQMZA+sC8AIdA+sCJQPzAhsDUwPfAvQC7wIeA/cCGgMeA+8CHQMfAyADIgMfA/AC8AIfAx0D8gIlAyED8wIlA/IC9gL3Ah4DJgP2Ah4D8QIjAyIDIQMjA/ECJAMjAyEDJAMhAyUD+QL2AiYDIAMfAycDKAMfAyIDJwMfAygDKAMjA10DIgMjAygDXQMjAyQD9QL4AioD+AL6AioDJgNaA/kCKQP5AloD+wL5AisD+QIpAysDKwMpA14DLQMrA14D/QIqA/oC/QJmAyoDLAP7AisDKwMtAywDLAP8AvsCZgP9Ai4D/gIuA/0C/AIvA7oCLAMvA/wCLwP/AroCMQMuA/4C/gK9AjEDLwMwA/8CMQO9AgIDbwMxAwIDMgNvAwIDAQNwAzMDbwMyA3MDbwNzA3EDcwMyAzQDNQM0AzIDAwM4AwYDMwM4AwMDMwN1AzgDdQMzA3ADNAM5A3sDNQM5AzQDNgM1AwQDOQM1AzYDNgMEA30DfQMEAwUDOgN9AwUDNwMFAwYDOgMFAzcDNwMGAzgDOQM2A3wDOgM3A34DyAI8A8oCzwGBBJUCCQNAAs0CCwMJA8UDhATUAc4ChASFBNQB0QLUAYUEDAOQA5YCDAOXAoYElwLSAoYEhgTSAkID0gJJA0IDmQIQBMkDRwNEA0oDRANDA0oDRANHA0UDRQNHA0gDRQNIAw0DEgPIA5EDlwMTA0YDQwNLA0oDDwNLA0MD0gPIAxIDmQMTA5cDEANNAw8DTQNLAw8DDQNIA04DTgMRAw0DEwOZAxADmQNMAxADTANNAxADFQMRA04DEgMWA9IDUQMVA04D4wJQA+kCFQNRAxgDUANSAxwDHAPpAlADUQNUAxgDVAMaAxgDVgMZAx0DJQMbA1IDGwMcA1IDVQMaA1QDHgMaA1UDVgMdAyADWAMlA1IDUwP0AqYDVQMmAx4DWQMmA1UDVgMgA1cDJAMlA1gD9QKmA/QCWwNaAyYDWQNbAyYDVwMgA1wDJwNcAyADXQMkA1gDYwNdA1gDrwOmA/UCrwP1AioDWwMpA1oDKQNfA14DWwNfAykDYANeA18DYQNcAycDYgMnAygDYgNhAycDYwMoA10DYgMoA2MDZANeA2ADLQNeA2QDZANgA2UDZgOvAyoDZwMsAy0DZwMtA2QDZwNkA2UDZwNoAywDLgNpA2YDswMsA2gDswMvAywDtAMvA7MDLgMxA2oDaQMuA2oDtAMwAy8DawMwA7QDMQNsA2oDbQNwAwEDMANtAwEDawNtAzADbwNsAzEDbwNuA2wDcANtA3cDcQNuA28DdQNwA3cDcgNuA3EDNAN7A3MDOAN0AzcDdQN/AzgDOAN/A3QDdQN3A3YDeQN4A3IDcQN5A3IDegNxA3MDeQNxA3oDegNzA3sDhAN7AzkDhAODA3sDOQN8A4QDfQN8AzYDOgN+A30DNwN0A34DdgN/A3UDgAN4A3kDeQOBA4ADegOBA3kDggN6A3sDgQN6A4IDggN7A4MDhQN8A30DhgN9A34DhQN9A4YDhgN+A4cDhwN+A3QDhwN0A4gDiAN0A38DiAN/A4kDiQN/A3YDhAOKA4MDiwOEA3wDigOEA4sDiwN8A4UDhQOGA4wDhwOMA4YDhwONA4wDjQOHA4gDkgI7A8gCfwTMApMCPgM9Aw4EjgM+Ag4EwwPNAo4DjwOEBM4CkAPGAwoDlwNGAwsDSQOSA0IDzQOZAskDlAOTA0cDlANHA0oDRwOVA0gDkwOVA0cDkgNJA5YDlANKA0sDmANIA5UDzQNQBJwClgNJA08DSwOaA5QDmANOA0gDUASkApwCTwObA5YDTAOZA5wDTQOaA0sDTQOdA5oDTgOYA54D0gMWA58DnAOdA0wDTQNMA50DngNRA04D1gNQA+MC1APWA+MCngPXA1ED1gOgA1ADowObA08DowNPA1MDnwMWAxkDoANSA1ADVANRA9cDVAPXA6EDogMZA1YDnwMZA6IDoAOoA1IDVQNUA6EDVQOhA6QDpQOiA1YDqANYA1IDpgOjA1MDpANZA1UDVwOlA1YDWQOnA1sDXAOlA1cDXAOrA6UDqANjA1gDqAOuA2MDWwOnA18DXwOpA2ADpwOpA18DqQOqA2ADrANcA2EDrAOrA1wDrQNhA2IDrQOsA2EDrgNiA2MDrgOtA2IDqgPrA2UDZQNgA6oDZgOyA68D6wNnA2UD6wOwA2cDaANnA7ADaAOwA7EDaQOyA2YDsQOzA2gDagOyA2kDagO1A7IDtgNrA7QDbAO1A2oDbAO3A7UDtgNtA2sDuANtA7YDbgO3A2wDbgPyA7cDuAP0A20DbQP0A3cDcgPyA24DcgO5A/ID9AO9A3cDdwO9A3YDcgN4A7kDugO5A3gDugN4A4ADvAOIA4kDvAO7A4gDvQOJA3YDvQO8A4kDvgO6A4ADvgOAA4EDAQSBA4IDAQS+A4EDAgSCA4MDAgQBBIIDgwOKAwIEAgSKA8EDvwOLA4UDvwPCA4sDvwOFA4wDjQPAA4wDjQOIA7sDjQO7A8ADwgOKA4sDwgPBA4oDwAO/A4wDfgQ7A8kCCgQLBDsDOwMLBMgCCwQMBMgCyAIMBDwDDQTLApUCggSBBM8BzwE/A4IECAOwBD8DpwHfBAgDxAPfBKcBwwMJA80CQAPfBMQDzgMLA8UDxgOQAwwDzgOXAwsDyAPHA5EDywOTA8oDzAOTA8sDlAPKA5MDlQOTA8wDzAPPA5UD0APKA5QDzwOYA5UDzwPRA5gDzgOZA5cD0wOZA84D0wPQA5oD0AOUA5oDmgOdA5wD0wOaA5wDmQPTA5wD0QOeA5gD1QOeA9ED0gOfA9kDFwPUA+MC2APXA54D1QPYA54DnwPaA9kD1gMeBKAD4AObA6MDHgTdA6AD2wOhA9cD2APbA9cDnwOiA9oD2gOiA9wDqAOgA90D2wOkA6ED3wOkA9sDpQPiA6ID4gPcA6IDqAPdA94D4AOjA6YD3wNZA6QD4QNZA98DqAPeA+MDpgMqBOADpwPhA+UDWQPhA6cDqwPiA6UD6APiA6sDrgPjA+kDrgOoA+MD5AMqBKYD5AOmA68D5QPmA6cDpwPmA+cD5wOpA6cDqgOpA+cDrAPoA6sD6QOsA60D6QPoA6wDrQOuA+kD5wPqA+sD5wPrA6oDsgPkA68DMATsA+oD7AOwA+oD6gOwA+sDsgPtA+QD7gOxA+wD7AOxA7AD7gOzA7ED7gPvA7MD7wO0A7MDsgO1A+0D7wO2A7QD8QO2A+8DNAS1A7cDuAPxA/ADtgPxA7gDNAS3A/MDtwPyA/MD8AP0A7gD/wP0A/AD/wPwA/cD8gP1A/MD8gO5A/UD8wP1AzkE/wO9A/QD9QP4AzkEOQT4A/kDBAT7A/oD/AP7AwQEBgT2AwUE9gP9Az4E9gMGBP0DPgT+A/cDPgT9A/4D9wP+A/8DugP1A7kDAAT1A7oD+AP1AwAE+AMABAEE+AMCBPkD+AMBBAIE+QMDBPoD+QMCBAME+gMDBAQE/AMEBL8D/AO/AwUE/QMGBLsD/QO7A7wD/QO8A/4D/gO8A70D/gO9A/8DvgMABLoDAAS+AwEEAwQCBMEDAwTCAwQEAwTBA8IDBATCA78DwAMFBL8DBgQFBMADBgTAA7sDBwQIBEIEBwQJBAgERARCBAgERAQIBAkEDARGBDwDRgSTAjwDbQJ+BMkCgARtAssCfwRHBMwClQKBBA0EjgMOBK0ErQSuBI4DgwQJA8MDxQMJA4MEiQTOA8UDSQQKA8YDzgOJBBMEnQVBA9AC5ASdBdAC4wTGAwwDDAOGBOMEEgSGBEIDkQPHA+QEQgOSAxIEEQTKAxQEywPKAxEEywNLBMwDEQRLBMsDzQPJAxgEFwQUBMoD0AMXBMoDzwPMAxUEzANLBBUEkgOWAxIElgMWBBIEGQTPAxUE0QPPAxkE0gMbBMgDUATNAxgEEwTTA84DGgTTAxME0wNTBNADUwQXBNADFgSWA5sDGgRTBNMDGQTVA9EDHQTVAxkEHAQbBNkD0gPZAxsEuQTUAxcDFwOkArkE1gOOBB4E1AOOBNYDmwNXBBYEHQTYA9UDXwTYAx0EHwQcBNkDHwTZA9oDVwSbA+ADVwTgA2kEIwQfBNoD3QMgBCEE3QMeBCAE2ANfBNsD3AMiBNoDIgQjBNoD3gPdA2IE3QMhBGIE3wNfBCQE2wNfBN8D4gMmBNwDIgTcAycEJwTcAyYEZgTeA2IE3wMkBCUE4QPfAyUEJgQpBCcEKQQoBCcE4wNoBCkEKQRoBCgEaATjA2YEZgTjA94D4AMqBGkE4QMlBCsEKwTlA+ED6AMmBOIDJgTpAykEJgToA+kDKQTpA+MD5AMsBCoEKwQuBC0EKwQtBOUD5gPlAy0EmwQvBC4ELwQtBC4ELwTmAy0E5gMwBOcDLwQwBOYDMATqA+cD5ANtBCwELwSbBDEEMQSbBG4EMQTsAzAELwQxBDAE5APtA20EMQRuBO4DbgRwBO4DMQTuA+wDMgRtBO0D7wNwBJ4E7gNwBO8DMgTtAzMEngRyBO8DtQMzBO0DcgQ2BPED7wNyBPEDtQM0BDMENAQ1BDMENgTwA/EDNwQ1BPMDNQQ0BPMDdAQ4BDYEOATwAzYE8wM5BDcENwQ5BDoEPgR0BD0EPgQ4BHQEOAT3A/ADOAQ+BPcDOQT5AzoEOgT5A/oDOwQ6BPoDOwT6A/sDOwT7Az8E/AM/BPsDPAQ/BPwDPAT2Az0EPAT8A/YDPQT2Az4E/AMFBPYDQgRDBEAEBwRCBEEEQARBBEIERQQHBEEECQQHBEUEQwRCBEQERAQJBEUECwQQBQwERwQ9A8wCPQNTBQ4EDgRTBa0EPwOwBIIEwwOOA64EsQTFA4MEmgWEBI8DsQSJBMUDDwSaBY8DSQRIBAoDhwSGBBIEhwQSBIgEFARKBBEESwQRBEoEyAO0BMcDFwRNBBQETQRKBBQETgRKBE0ESgRMBEsESgROBEwETAQVBEsEEgQWBIgEjARMBE4ETARRBBUEjARRBEwEUQQZBBUEEwSJBLgEuAQaBBMEUwRYBE0EUwRNBBcETgRNBFgEUgRPBBsEpAJQBLkEUQSMBFQEVASMBFoEVAQdBBkEVAQZBFEEHARVBFIEGwQcBFIEuQRWBNQDiAQWBFcEWQRTBBoEUwRZBFgEVgSOBNQDuASWBBoEWQQaBJYEWQRcBFgEWgRfBFQEXwQdBFQEHwRbBFUEHAQfBFUEjgQgBB4EjgS7BCAEaQSUBFcEWQSWBGcEZwSWBMUEWQRnBFwEXQReBFoEWgReBF8EWwQfBGAEHwQjBGAEIQRhBGIEIAS7BCEEXARnBF0EYAQjBGMEIwQiBGMEZgRhBGUEZgRiBGEEawRdBGcEXgRrBCQEXQRrBF4EXgQkBF8EIgQoBGMEIgQnBCgEYwRoBGQEYwQoBGgEZQRoBGYEZARoBGUEaQRqBJQEJARrBCUEKgRqBGkEJQRrBGwEKwQlBGwEKgQsBGoEKwRsBC4EbgSbBG8EbgRvBHAEMwRxBDIENQRxBDMEcgR0BDYENwRzBDUEOgRzBDcEogQ6BDsEogRzBDoEPwSiBDsEPwSjBKIEPASjBD8EdQQ8BD0EdQSjBDwEdQQ9BHQEdgRABHkEdwRABHYEQQRABHcEQwR4BHkEQwR5BEAEQQSlBEUEQQR3BKUEegR4BEMEewR6BEMEfARDBEQEfAR7BEMEfARFBKUERARFBHwECwTdBH0ECwR9BNoECwTaBKkEqwQLBKkECgTdBAsEqwQQBQsEfgQSBTsDEAVGBAwERgTeBJMC3gR/BJMCbQKABH4EgATLAg0EFAUNBIEECAPfBLAEQQPfBEAD4QSJBLEE0QKFBOIEhwTjBIYExwNYBeQEEATRArMEyQMQBLMEtATIA08EGATJAxgFigSHBIgEyAMbBE8EiAS1BIoEuASJBIsEWASPBE4EjwSMBE4EjwRaBIwEVwSTBIgEkwS1BIgEVQSNBFIElASTBFcEXASPBFgEjQSQBL0EkARVBFsEkASNBFUEIQS7BPEEXQSPBFwEjwRdBFoEvQSQBJEEYASQBFsEYASRBJAEYQTxBJIEYQQhBPEElASVBJMElwSRBGAElwRgBMMEYwTDBGAEmATDBGMEmARjBGQEkgRkBGUEkgSYBGQEZQRhBJIExQRrBGcEmQSVBGoEagSVBJQExQRsBGsELASZBGoELATGBJkEmgQuBGwEmgTHBJsEmgSbBC4EbQTGBCwExwRvBJsEbQTIBMYEMgTIBG0EnQTIBDIEnARwBG8EngScBJ8EngRwBJwEcQSdBDIEoQSdBHEEnwRyBJ4EoARyBJ8ENQShBHEEcwShBDUEoAR0BHIEdASgBHUEzwR2BHkEBAWkBHcEdgQEBXcE0QTPBHgEeATPBHkEdwSkBKUE0wTRBHgEpgTTBHoE0wR4BHoEpgR6BKgEegSnBKgEegR7BKcEpwR8BKUEewR8BKcEqQSqBKsE3QTcBH0E3QQKBBEFrAQUBYEEggSsBIEErQRTBSEGggSwBKwEwwOuBK8EFgXDA68EgwTDAxYFVgUPBEgE5QSJBOEE4wSHBLIE5QSLBIkEWAXHA7QEigSyBIcEiwTlBLYEGAXJA7MEtwS0BE8EigS1BOcEtQTpBOcEiwTsBLgEiwS2BOwEugS3BFIETwRSBLcEkwTpBLUE7wSOBFYEIAXvBFYEXgVWBLkEXgUgBVYE7QS6BI0EjQS6BFIEjgTuBLsEvATpBJME7ASWBLgEvgSWBOwE7QSNBL0EkQS/BL0EwASSBPEEvASTBJUExAS8BJUEwQS/BJcEvwSRBJcElwTDBMEEwwSYBMIEwASYBJIEwATCBJgExQSWBL4E9wTEBJkEmQTEBJUE+gRsBMUE+AT3BJkEmQTGBPgEmgRsBPoExgTIBPgExwSaBP0E+ATIBP4E/gTIBJ0ExwT9BJwEnAT9BMkEnARvBMcEygT+BJ0EyQSfBJwEoQTKBJ0EzASfBMkEygShBMsEzASgBJ8EoQRzBMsEcwTNBMsEdQTMBM4EzAR1BKAEcwSiBM0EzQSiBKMEzQSjBM4EzgSjBHUE0AR2BM8EBAUFBaQE0QTQBM8EpAQFBdIE0gSlBKQE0wTUBNEE0gSoBKcE0gQJBagE0gSnBKUE1ATTBNUE1QTTBKYEqATVBKYECQXVBKgE1gTXBAwF1wTWBNgE1wTcBAwFfQTcBNcE2gTXBNgEfQTXBNoEqQTYBNkE2gTYBKkEqQTZBNsEqQTbBKoEqgQPBasEEAWrBA8FOwMSBREFOwMRBQoElwV/BN4EfwSYBUcERwRTBT0DrwStBCEGrQSvBK4ExQWDBBYF4QSDBMUFsQSDBOEEhASaBeAEhQSEBOAExgMXBUkEFwXGA+ME5wSyBIoEGgW2BOUE5gRYBbQE5gS0BLcE6ATmBLcEGwXnBOkEGgXsBLYEGgUdBewE6AS3BLoE6QTrBBsFugTqBOgEvATrBOkE7AQdBSgFIwXqBO0E6gS6BO0EJwXuBI4E7wQnBY4EKAW+BOwEvQQjBe0E8AQjBb0E8QS7BO4E8QTuBPMExATrBLwEvwTwBL0EvwTyBPAE8wT0BMAEwATxBPMExAQuBesEKAUxBfUEKAX1BL4EvwTBBPIE8gTBBPYE9ATCBMAExAQvBS4F9QTFBL4E9ATBBMME9AT2BMEEwwTCBPQELwXEBPcE9QQ0BfkE+QTFBPUE9wT4BC8FMAUvBfsE+wQvBfgE+QT6BMUE/AT6BPkE/ASaBPoE/AT9BJoE+AT+BPsENQX7BP4E/AT/BP0ENQX+BAEF/wTJBP0E/wQABckE/gTKBAEFAQXKBMsEywQCBQEFAwXMBAAFAAXMBMkEywTNBAIFAgXNBM4EAgXOBAMFAwXOBMwEOwV2BNAEBAV2BDsFBgXQBNEE0gQFBQcFBgXRBAgF1AQIBdEEBwULBQkF0gQHBQkFCgUIBdQEPwUKBdQECwXUBNUECwU/BdQE1QQJBQsF2QRKBUsFSwUNBdkE2ATWBEoF2ARKBdkE2QQNBdsE3ARPBQwFDQUOBdsE3ATdBE8FDgWqBNsETwXdBFEFDgUPBaoEEQVRBd0EEAXeBEYEfgT1BRIFlwWYBX8EgAQNBBMFRwSYBVMF3wTGBbAEVgWaBQ8EVgVIBEkEyQWdBeQEVQXlBOEEsgSeBeMEswTRAvoFGQWyBOcE5QRcBRoFGwUZBecEGwVZBRkFHAXmBOgEzAUYBBgFXAUdBRoFzAWlBRgEGASlBVAEWQUbBSEFpQW5BFAEGwXrBCEFHQVbBR4FJQUfBeoE6gQfBegEHwUcBegEIgUsBR4FHQUeBSgFIwUkBeoEJAUlBeoE7gRjBfME7gQmBWMFJgXuBCcFXwUhBSsFXwUrBSIFIgUrBSwF8AQpBSMFIwUpBSQFKgUtBfMEYwUqBfMEHgUxBSgFHgUsBTEF8gRnBSkF8ATyBCkF9ATzBC0F6wQuBSEFKwUhBS4FKwUuBTAFKwUwBSwF9gRnBfIE9ARqBfYEagX0BC0FLgUvBTAFMAUzBSwFLAUzBTEFMAUyBTMFMQUzBTQFNAX1BDEFMAX7BDIFMwU4BTQF+wQ1BTIFMgU1BTYFMgU3BTMFMgU2BTcFMwU3BTgFNAU4BfkEOAX8BPkEOQX8BDgFNwU2BToFNwU6BTgFOAU6BTkFOQX/BPwENgU1BQEFOgUDBTkFOQUABf8EOQUDBQAFNgUCBToFNgUBBQIFOgUCBQMFOwXQBGwFBAU7BTwFPAUFBQQFdAVsBQYFBgVsBdAEPAUHBQUFPAV1BQcFdAUGBXsFewUGBQgFdQV8BQcFBwV8BQsFPQV7BQgFQAV7BT0FCgU+BQgFPgU9BQgFCgU/BT4FfAU/BQsFQQVABT0FPQU+BUEFQAVBBUIFQgVBBYYFhQVCBUMFhQVDBYcFQgWGBUMFQwWGBUQFRAWHBUMFRQWHBUQFSAVFBUQFRgVIBUQFRwWMBUUFSAVHBUUF1gRJBUcFSgVHBUgF1gRHBUoFSwVIBUYFSgVIBUsFRgVMBUsFSQUMBU0FDAVJBdYETAUNBUsFTAVOBQ0FTQVPBZMFDAVPBU0FTgUOBQ0FTgVQBQ4FkwVPBVEFUAUPBQ4FEQXzBVEFEAUPBcQFEgXzBREFUgXeBBAF9QV+BIAEUgWXBd4EEwUNBBQFEwUUBRUFFAWsBBUFsARUBawE9gVUBbAE9gWwBMYF9wXGBd8E4QTFBVUF3wRBA/cFmgVqBuAE4ATiBIUESQQXBZwF4wSeBVcFWAXJBeQEGQWeBbIEoAXlBFUFoAVcBeUEWAXmBKIFngUZBVkFWQVaBZ4FoQVbBaAFoAVbBVwF5gSjBaIFHAWjBeYEWgVZBSEFWwUdBVwFXQWjBRwFWgVfBaEFWgUhBV8FoQVfBVsFuQSlBV4FXwUiBVsFIgUeBVsFHwVgBRwFYAVdBRwFJAVhBSUFYQViBSUFJQViBR8FYgVgBR8FYwVlBSoFJgWqBWMFYQUkBSkFZAVhBSkFYgVhBa4FrgVhBWQFLQUqBWYFKgVlBWYFZAUpBWcFrgVkBWgFZAVnBWgFagVpBWgFagUtBWkFaQUtBWYFZwX2BGoFZwVqBWgFbQVsBWsFbAWwBTsFbQWwBWwFOwVuBTwFsAVuBTsFbwU8BW4FcwVyBXEFawV0BXIFawVyBXMFdAVrBWwFdQU8BW8FbwVwBXUFdQVwBXYFdwVwBXgFdgVwBXcFcQVyBXkFdAV5BXIFeQV0BXoFegV0BXsFdQV9BXwFfQV1BXYFfQV2BX4FfgV2BXcFeQV6BX8FegWABX8FewWABXoFQAWABXsFPwWBBT4FgQU/BXwFgQV8BX0FQAWDBYAFggVBBT4FgQWCBT4FQgWDBUAFhAWGBUEFggWEBUEFiAWDBYUFQgWFBYMFiAWFBYcFiQVEBYYFhgWEBYkFhwWKBYgFiQWEBYsFigWHBUUFigWMBY0FRQWMBYoFiwVGBYkFiQVGBUQFRwWNBYwFjwWNBUcFjgVGBYsFkAWPBUkFRwVJBY8FjgVMBUYFjgWRBUwFkAVJBU0FkQVOBUwFkgVOBZEFkwWQBU0FkwWVBZAFkgVQBU4FlAVQBZIFlQWTBVEFUQWWBZUFDwVQBZQF8wWWBVEFxAUPBZQFUgUQBcQFEgX1BWMGIQYiBq8EVAWZBawExQVABlUF4ARqBpsFVgVsBpoFQQOdBfcFSQT4BVYFFwVXBccFFwXjBFcFngWfBVcFyAWgBVUF0QLiBPoFnwWgBcgFygVYBaIFnwWeBVoFnwVaBaEFnwWhBaAFGAWzBPoFGAX6BcwFpAX9BaMFpAWjBV0FpgWkBV0FYAWoBacFpgVgBacFXQVgBaYFqAWpBacFJwWrBSYFJgWrBaoFBwYnBe8EIAUHBu8EYgWoBWAFqAWsBakFqAVpBawFZQWtBawFrAWtBakFYwWtBWUFqgWtBWMFrgWoBWIFqAWuBWkFrAVpBWYFrAVmBWUFrgVoBWkFawWvBW0FsgWvBWsFrwWwBW0FbgXUBW8F1AXVBW8FbwXVBXAFeAVwBdUFeAXVBbMFcQWxBXMFtQWxBXEFcwWyBWsFsQWyBXMFeAW0BXcFswW0BXgFtgVxBXkFtgW1BXEFtwV9BX4FtwXfBX0FtwV+BXcFtAW3BXcF3AV5BX8F3AW2BXkFfwWABdwF3AWABeAFuQWBBX0FuQW4BYEF3wW5BX0FgwXgBYAFgwXlBeAFuAWCBYEFugWCBbgFgwW7BeUFiAW7BYMFugWEBYIFvQWEBboFigW7BYgFigW8BbsFvQWLBYQFjQW8BYoF6wWLBb0FjQW+BbwFjwW+BY0FjwW/Bb4F6wWOBYsF7QWOBesFwAW/BY8FwAWPBZAF7QWRBY4FwQWRBe0FkAXCBcAFwQWSBZEFwwWSBcEFlQXCBZAFwwWUBZIFlQWWBcIFwwXEBZQF8wUSBWMGPQYVBawEPQasBJkFrwQ/BhYFFgU/BsUFbAZqBpoF4gTgBJsFyAVABiQGyAVVBUAG+AVJBJwFxwWcBRcFVwWfBcgF+wXJBVgF+wVYBcoFygWiBf0FowX9BaIFpAXLBf0FzQXLBaQFpQXMBQEGpgXOBaQFpAXOBc0FAQbRBV4FXgWlBQEGzwXOBaYFpwXPBaYFBAanBakFBAbPBacFBwarBScF0QUHBiAF0QUgBV4FrQXQBQQGqQWtBQQG0AWtBaoFCgavBbIFrwXSBbAFCgbSBa8FbgXSBdMFsAXSBW4F1AVuBdMF1gWxBbUF1wWxBdYF1wWyBbEF2AWyBdcFCgayBdgF1AXTBdkF2gXUBdkF1AXaBdUF1QXaBdsF1QXbBbMFtAWzBdsF1gW1BbYF1gW2BdcF1wXcBdgF1wW2BdwF2AXcBd0F2QXiBd4F3gXaBdkF3gXfBdoF2gXfBbcF2gW3BdsF2wW3BbQF3QXcBeAF4QXkBbgF4gXhBbgFuQXeBeIFuAW5BeIF3gW5Bd8F3QXgBRAGEAbgBeUFugXkBeMFuAXkBboFEAblBRMG4wUSBroFuwXnBeUFEwblBecFvQUSBuYFugUSBr0FuwUUBucFvAUUBrsF6AW9BeYFFAa8BekF6wXoBeoF6wW9BegFvgXpBbwF6wXqBewFvgUXBukFvwUXBr4F6wXsBe0F7QXsBe4FGQa/BcAFFwa/BRkG7QXuBcEF7wUZBsAF7gUbBsEFwgXvBcAFGwbDBcEF8AXDBRsGlgXxBcIF7wXCBfEF8gXDBfAF8wXxBZYF8gXEBcMFxAX0BVIF9QWABBMFmAU8BlMFPAYhBlMFxgUjBvYFQAbFBT8G+QX3BZ0FbQbiBJsFQgbHBVcFbQb6BeIEyAVCBlcF+QWdBckF+wXKBfwFygX9BfwFRAbMBfoFRAYpBswF/AX9Bf4F/wX+BcsFywX+Bf0FAAb/BcsFzQUABssFAQbMBSkGzgUCBs0FzQUCBgAGAwYCBs4FzgXPBQMG0AUsBgQG0AUFBiwGBgbQBaoFBgYFBtAFBgaqBasFBwYGBqsFAwbPBQgGCAbPBQQGVQbSBQoG0gUJBtMFVQYJBtIF2AUxBgoGCQYLBtMFCwbZBdMF3QUxBtgFMQbdBQ0G2QUMBuIF2QULBgwGDQYPBg4G5AXhBQ8G4QUOBg8G4QU0Bg4GDAbhBeIFDAY0BuEF3QURBg0G3QUQBhEGEQbjBeQFDwYRBuQFDQYRBg8GEAYSBhEGEgbjBREGEAYTBhIGEgYTBuYF5wUVBhMGFQbmBRMGFQbnBRQGFQboBeYFFAbqBRUGFAYWBuoF6gXoBRUG6QUWBhQGFgbsBeoFFwYWBukFGgYWBhcGFgYYBuwFFgYaBhgGGAbuBewFNQYXBhkGFwY1BhoG7wUdBhkGNQYZBh0GGAYaBjcGGAY3BhsG7gUYBhsGGwY3BhwGHAbwBRsGHQbvBR4G8AUcBh8G8QUeBu8FHgbxBWAG8gXwBR8G8wVgBvEF8wViBmAGxAXyBfQF8wVjBmIGEwUgBvUFFQUgBhMFVAWIBpkFrwQiBj8GiAZUBfYFxgVDBiMG9wVDBsYFZgabBWoGbAZWBfgFJAZCBsgF+QVDBvcFjgbHBUIG+gVtBkQG+wX8BSUGRAZHBikG/gUlBvwFJwYlBv4F/gX/BSYGJwb+BSYGAAYmBv8FKAYmBgAGKQZLBgEGAgYoBgAGAgZOBigG0QUqBlEGSwbRBQEGSwYqBtEFKwZOBgIGAgYDBisGLQYsBgUGLgYFBgYGLgYtBgUGUgYGBgcGUgYuBgYGUgbRBVEGBwbRBVIGLwYDBggGLwYrBgMGLAYIBgQGLAYvBggGCgYwBlUGMQYyBgoGMgYwBgoGVwYLBgkGDQYOBjEGMgYxBlkGWQYxBg4GCwYzBgwGVwYzBgsGNAZZBg4GNAYMBjMGNgYaBjUGNwYaBjYGNQY4BjYGNgY4BjcGOAZdBjcGXQYcBjcGHQY5BjUGNQY5BjgGOgYcBl0GOgYfBhwGXgYdBh4GOQYdBl4GOwYfBjoGXgYeBmAGHwY7BvIFUgX0BYYG9QWFBmMGUgWGBpcFIAYVBT0GqwYiBiEGiAb2BWUGZQb2BYoGigb2BSMGigYjBmgGaAYjBkMGZgZBBpsFrwZCBiQGsAb4BZwFsAacBbEGsQacBY0GjQacBccFjQbHBY4GmwVBBm0GRQbJBfsFJQZFBvsFbwZHBkQGRgZFBiUGJwZGBiUGSAZGBicGSAYmBkkGJwYmBkgGRwZzBikGSgZJBiYGKAZKBiYGTQZMBksGTQZLBnMGcwZLBikGKAZOBkoGLgZQBk8GUgZQBi4GUgZRBlAGTAZRBioGTAZ3BlEGKgZLBkwGUwZOBisGLQZUBiwGLQZ8BlQGfAYtBk8GTwYtBi4GUwYrBi8GUwYvBlQGVAYvBiwGMAZ+BlUGVQZ/BgkGMgZWBjAGVgZ+BjAGfwZXBgkGfwaABlcGMgZZBlgGWQZcBlgGWwZaBlcGWgYzBlcGWwZXBoAGNAZcBlkGMwZcBjQGMwZaBlwGXgaCBjkGOQZfBjgGOQaCBl8GOAZfBl0GYAaCBl4GXQZfBjoGXwY7BjoGggZgBmEGYgZhBmAGOwb0BfIFhAZiBmMGhgZkBpcFmAWXBWQGPAaYBWQGqwYhBjwGIgY+Bj8GPgaLBj8GQAY/BosGZwZmBmoGiwYkBkAGaQZBBmYGrwYkBosGjwZBBmkGrwaOBkIGQQaRBm0G+QWSBkMGkQaUBm0Gsgb5BckFbQZuBkQGyQWVBrIGRQaVBskFbwZEBm4GcAaVBkUGcgZFBkYGcAZFBnIGcgZGBkgGcgaYBnAGSQZxBkgGcgZxBpwGcgZIBnEGmwZzBm8GbwZzBkcGSgZxBkkGdAZxBkoGTAabBncGmwZMBnMGTAZNBnMGeAZKBk4GdAZKBngGdAZ4BnoGewZ5BnoGfAajBnsGewajBnkGowZ8BnUGfAZPBnUGdQZPBnYGdgZPBlAGUAZ9BnYGfQZQBlEGfQZRBncGUwZ4Bk4GeAZTBlQGeAZUBnoGegZUBnsGewZUBnwGuQZVBn4GfwZVBrkGVgYyBlgGWgZbBlwGWwZYBlwGWwaBBlgGpwZbBoAGgQZbBqcGggZhBl8GYQaDBl8GgwY7Bl8Ggwb0BTsGYQZiBoQGgwaGBvQFhAZjBoUG9QUgBoUGqQY8BmQGIAY9BskGqwY8BqkGqgbJBj0GhwaqBj0GmQWHBj0GPgYiBqsGiAaHBpkFhwaIBqwGrAaIBmUGZQaJBqwGZQZpBokGZQaKBmkGiQZpBmYGZgZnBokGjAZnBmoGaAaPBooGigaPBmkGagZsBowGawaMBmwGawZsBvgFawb4BbAGkAZoBkMGaAaQBo8GQwaSBpAGjwaQBpEGjwaRBkEGkgaRBpAG+QWTBpIGkgaUBpEGkwb5BbIGkgaTBpQGlAZuBm0GtAZuBpQGtAZvBm4GcAaWBpUGlQaWBpcGtQaVBpcGmQZwBpgGcAaZBpYGlgaZBpoGlgaaBpcGnAaYBnIGnQaYBpwGmAaeBpkGmAadBp4GmQafBpoGmQaeBp8GdgagBp8GnwagBpoGdgahBqAGdAacBnEGeQacBnQGnAZ5Bp0GnQZ5BqMGnQajBp4GngajBnUGngZ1Bp8GnwZ1BnYGdgZ9BqEGoQZ9BncGoQZ3BqIGogZ3BpsGdAZ6BnkGfwa5BqQGVgalBn4GpQa5Bn4GpwaABqYGgAakBqYGgAZ/BqQGWAalBlYGgQalBlgGvgaBBqcGvgalBoEGvganBr0GYQaoBoMGgwaoBoYGhQYgBr8GIAbJBr8GqgaHBsAGrAbABocGwAasBq0GrAaJBq0GwgaLBj4GrgatBokGZwauBokGrwaLBsIGrgZnBsMGwwZnBowGxAbDBowGjQbQBsUGxAaMBmsGsAbEBmsGxQaxBo0GsgazBpMGkwazBpQGswa0BpQGsga1BrMGsgaVBrUGtga0BrMGtQaXBrcGtwa2BrUGlwaaBqAGlwagBrcGtwagBrgGtwa4BrYGtgabBrQGtga4BpsGmwZvBrQGoAahBrgGuAahBqIGuAaiBpsGuwa5BqUGpga8BroGvAamBrsGpAa7BqYGuwakBrkGpwamBroGvQanBroGpQa+BrsGvga8BrsGYQaEBsgGyAaoBmEG1AaEBoUGvwbUBoUGhgaoBtUG1QbgBoYGZAaGBuAGqgbABssG4QY+BqsGywbABswGzAbABs0GrQbNBsAGwQbNBq0GwQatBq4GrwbCBs8GzwaOBq8GwwbEBtEG0AaNBs8GzwaNBo4G0QbEBsYGxgbEBrAGxgawBrEGtQa2BrMGvAbHBroGxwa9BroGvgbHBrwGxwa+Br0G1AbIBoQGvwbTBtQGqQZkBuAGygbJBqoG1wbKBqoG4QarBqkGywbXBqoG4QbiBsIGwgY+BuEGzQbBBs4GrgbDBsEGwQbDBtsG0QbbBsMG3gaxBsUG0QbGBtIG3gbSBsYGsQbeBsYGyAbUBtUGyAbVBqgGyQbuBr8GygbfBskG4AbWBqkGqQbWBuEGzAbXBssG4gbZBsIG2AbMBs0GzgbYBs0G2QbPBsIG5AbOBsEGwQbbBuQGxQbQBtoGxQbcBt4G3QbbBtEG3QbRBtIG0wbvBtQG1AbvBtUGvwbuBtMG3wbuBskG8QbfBsoG8QbKBtcG8wbxBtcG4gbhBtYGzAbzBtcGzAbYBvMG2AbOBvQG9AbOBucG2gbPBtkG0AbPBtoG6gbOBuQG6gbnBs4GxQbaBtwG7AbbBt0G7AbkBtsG7QbsBt0G7QbdBtIG7QbSBt4G3gbcBu0G7gbvBtMG8AbVBu8G1QbwBuUG1QblBuAG5QbWBuAG2AbmBvMG4wbZBuIG5gbYBvQG9QbZBuMG9QbpBtoG9QbaBtkG6gboBucG3AbaBukG3AbpBusG5Ab2BuoG7Ab2BuQG3AbrBu0G7Ab9BvYG/QbsBu0G/QbtBusG7gb3Bu8G9wbuBt8G9wbfBvIG8gbfBvEG8gbxBvkG8wb5BvEG5Qb6BtYG+gbiBtYG8wbmBvkG+gbjBuIG5gb0BucG5gbnBugG6Qb1BvsG/AboBuoGAwfrBukG/AbqBvYG/Ab2BgYH6wYDB/0G/QYGB/YG7wb3Bv8G/wbwBu8G9wbyBv4G8Ab/BvgG5QbwBvgG8gb5BgAH+AYCB/oG+Ab6BuUG+gYCB/sGAQfmBvwG+gb7BvUG+gb1BuMG5gboBvwG6Qb7BgMH/QYFBwYHBQf9BgMH9wb+Bv8G/wb+BgcH8gYAB/4G/wYHB/gG+AYHBwIH+QYBBwAH+QbmBgEHAgcJB/sGAQf8BgQHBQcJBwQHCQcDB/sGBAf8BgYHCQcFBwMHBAcGBwUH/gYABwgHCAcHB/4GAAcBBwgHCAcJBwcHBwcJBwIHAQcEBwgHCAcEBwkH",c:"iUkhbDgbiUkhiUkhiUkhiUkhiEkhiUkhiEkhiEkhazcbh0ghhkchh0ghg0Ygh0ghiEkhhEcgh0ghg0YghEcghUcghEcghEcgeEEeg0YghUcghEYgg0YghEcghkchgkUggEQfZzUZcz8efkMfgUUfg0YgaDYaiUkhgUUfajcaZjQZdD8ecz4dfkMfikwiiEwihUcghUcgZjUZgUUfYzMYcj0cfkMfgUYgf0QfxZU7058/0J0+h0ghYzMYYzMZjEwjcTwcXjEXeEAdYzMYYzMYyJc8xJQ61aE/16NA1KA/yJc7hkchZzUahkcheUEdhkchcz0cbDgbbzsbhEYgYjQYdD4cgUUgmFgne0IefUMekVMlxJQ6xJQ716JAzZs91qFA0J0+zps9iEkhh0ghhkchaTYaajcaiUkhaTgZWi4WfUMeHBkWHBoXHBkWHBkWHBkWHBoXQSUXQSUWHBkWHBoXw5M6uo03zpw90J0+zpw9iEkhhkchhUcgiUkhiUkhcz4cUysUcTwbe0IepGIrVzMcYTMZHBkWQSoaJx4XRScXQSUWHBkWQCUWQSUXHBkWHBkWQSUWQSUWHBoXHBoXHBkWHBkWQCUWHBoXHBkWHBkWHBkWHBoXHBkWHBkWz5w+zpw916JAq4Ezz50+0J0+yJc8ikoiikoiikoibTgbikoiikoibTgbbTgbiUkhhUcghkchiUkhhEcgbTgbZzkccDwbXDAYazcaOiYZQSUXHBkWKB8YHBkWHBkWQSUWHxoXQSUWQSUWHBkWHBkWHBoXHBkWHBkWHBkWHBkWQSUWHBoXHBkWQSUWwpM6v5A51qFApHwx06A/0J0+zZs9zZs92KNAikoibTgbikoiikoiikoibTgbf0QfNyUZdUAeYjIYhkghHBkWHBkWHBkWQSUWHBkWHBkWHBkWHBkWHBkWPyQWHBkWGxgVGxgWxJQ6wJE5z5w+yZg8w5M61aE/x5c716JA2KNA16JA1aE/1KA/058/1KA/1aE/2KNA2KNA16NA1qJA2KNA2KNAbTgbikoiikoihkghiUkhiUkhajsdiUkhmVgnHBkWrGguXjEZSSgXHBkWHBkWHBkWHBkWQSUWHBkWHBkWQSUWHBkWGhcVGRYUyJc70J0+xJQ6wpI6w5M6w5M606A/1qFAzps91KA/qH8yuIs30J0+xpU7xZU7zZs91qFAzJo9zZs90Z4+xZQ7xpU7yJc7xZU7wpM60p8/16JA0Z4+2KNA0J0+1aFA1aE/16JA058/0Z4+1aFAzZs91KA/1aE/2KNA2KNAiUkhikoigkUgh0ghikoiiUkhZzUZiUkhPSgaLyIYQiUWGxgWPiMVGxgWHBkWGxgVHBkWFxUSFhMRGRYTGRYUPSMVGxgWQCQWxJQ6wpI6zpw9yJc8xZU70Z4+z5w+xZU70Z4+yJc7yZg8xZQ7z5w+1aE/0p8/0Z4+zZs91KA/1aE/2KNA2KNAazcaiUkhZDQZiUkhVTIbqGUsfkQge0YgwHo1wHo1GxkWHBkWGRYUGhcUFxQSGxgVQCQWGRYUPCIVw5M6wJE5wpM6xJQ6zJo9y5o9zJo9q4Ezo3swvY84yZc8zps9zZs9z5w+xpU7x5Y7zJo9v5E5yJc8wpI60J0+058/1KA/0p8/zpw91qJA0J0+1aA/2KNAbTgbiEkhiUkhgkUgbTgbiUkhiUkhSCwbrGouOCUZGxgVIxwXGBYTGBUTGxgWFxUSFhQSOyEUPSMVGxgWGhcVGRcUwpI6zpw9pXwxzpw9ypk8ypk8yJc8zZs9xJQ6yJc8zZs90J0+zJo9y5k9zZs90Z4+yZg81aE/0J0+zpw9058/iEkhiUkhfkMfajseWzAZiUkhkFAkcj4dg0YghkchiUkhbDgbiEkhSS0bv3k0wHo1gksjwHo1GxgVGxgVGxgVHBkWwHo1wHo1wHo1HBkWwHo1FxUSQCQWGhcUGxgVGxkWPyQWGxgVPiMWHBkWHBkWHBkWGxgVGxgWHBkWHBkWHBkWz5w+zJo9zJo90J0+w5Q6zJo9ypg8058/ZDQZZzUZf0QfazcaaTYaf0QfajcagEQfiUkhiUkhiUkhvHczekUgGxkWwHo1wHo1HBkWGxgVwHo1GxgVwHo1wHo1QCQWgksiHBkWHBkWv3k0v3k0gksiHBkWHBkWv3k0vnk0gksiHBkWPyQWHBkWvHc0vng0vHc0vnk0gksivnk0v3k0gksigksiv3k0v3k0v3k0v3k0xJQ6yJc8q4EzyZg8zZo9zpw90J0+zpw9fkMfajcag0YgfUMeiEghbj0fikoiWC8YkE8knlwpwHo1vng0wHo1vXg0HBkWgksivng0GxkWPyQWHBkWHBkWGxgVvng0GxgVGhgVgEoivng0gEoigEoiu3czvng0vHczvnk0v3k0gksivng0v3k0gksiwHo1gksiv3k0v3k0v3k0gksjgksizJo9xJQ6vI440J0+e0IeZDQZdD4cgUUfikoiikoiiEkhuHUyGxkWGxkWtnQyGxkWGxgVPyQWGhgVGxgVGxgVt3QyGhcUFxUSGhcUgEoiuR0agEoivXg0vXg0gksigksiv3k0v3k0v3k0v3k0v3k0v3k0vx4bvXg0xZU7w5M6xJQ6y5k8e0IefEIeiUkhiUkhdkEgr2wvt3QydkQfNCMYgksjGxgVHBkWIxwXwHo1qmwvwB4btBwawR4bHBkWHBkWvB4bwR4bwHo1t3QyGBYTPyQWrG0vGRYTGBUTFhQRGxgVv3k0sBwZGRYTGhcVgEoitHIxf0oiu3czvXg0vng0vnk0v3k0vnk0gUoivnk0wR4bvx4bux4bxpY7xZQ7vI44u4040J0+z5w+YjMYiUkhfkQfikoiiUkhiUkhZzUaikoiHBkWcT8fvXg0PiMVGxgVaz4ctBwZnhkWvh4buR0agksivx4bwB4bGhcUGhgVgksimRgWvh4bGhcUQCQWo2ctshwZrxwZFxUSGRYUHBkWuB0aGBUTGxgVtBwatBwauR0aFxQSGRYTGxgVPiMVgEoif0oisXExsxwZf0oiuHUzu3cz1aE/1KA/vXg0vXg0vXg0u3czt3QyuB0atBwatR0atBwath0avY44Uy0YlFMliUkhs3Ixe0YgvR4bjxYUhxUTiBUTvh4bGxgVj1snll8puh0aGhgVHBkWrBsYGhcVohkXHBkWHBkWOSAUphoYOSAUPSMVGhgVGRYTGxgVHBkWQCQWrm4wHBkWHBkW0Z4+u3cz1aE/06A/16JAvng0058/tnQye0chtx0atx0atx0atR0auR0auR0atx0auB0auB0agEUfbDgbikoiikoiVy8ZHBkWHBkWvng0lBcVrBsYtR0aZzwboBkXrBsYgksikRcUihYTkRcUiBUTtR0awHo1HBkWrhsZQCQWvng0pBoXqhsYPiMVQCQWHBkWdUQfxpY7vY84HBkWHBkW1aFAxpU7058/HBkWHBkWHBkW16JA1aE/gUsi0p4+zps9v3k0fUghe0chfUkhzps9vB4buh0aux0bvh4bux4buh0auB0avx4buR0a058/uR0avB4bvh4buR0avh4btx0avR4bvh4btR0asxwZrxwZshwZvB4bsRwZuh0aux4brhsZsxwZsxwZtRwatRwasRwZiUkhg0YgsG0vGxgVgksioRkXjxYUqhsYwHo1aT0ctR0akFsnhxUTwHo1jxYUjRYUshwZGhgVHBkWpBoXPSMVvng0qhsYPyQWf0oivY84HBkW0J0+0p8/HBkWHBkWHBkWHBkWu3cz0p4+zps9v3k00p4+0J0+fUghe0chfkkhzps9ux0btR0arhsZsxwZuR0ashwZsBwZtRwasxwZtRwaiUkhSikXpWIrr2wvGxgVGxgVNSQYlhgVrhsZtR0aIxwXZzwbvR4bihYTvh4bGxgVjlonQCQWuh0aPyQWqhsYrBsYGhcUGRYUoBkXGRYUQCQWHBkWphoYgEoirW4wPSMVHBkWu3czx5Y70Z4+1qFAHBkWHBkW2KNA1qFA1KA/vnk00Z4+0p8/uh0atXMyvB4buh0a058/vh4buR0avR4bvR4buR0auR0auR0auB0auB0avR4bvh4btBwarxwZrxwZux0bvR4bvB4bvR4bxJQ6vY440J0+fEIeYDEYgEQfbTgbikoiikoiPigZsRwZgksiaz4cohkXvR4bwHo1lRcVIhwXvx4bo2ctGxgVGhcUvh4bGxkWGRYUGxgWGxgVFxQSGBUTsxwZsnExOCATFxUTGRYUGhcVf0oitXMyvHcz0p4/058/1aE/1qJA1KA/vnk0fkkhtnQyuB0atnMytx0auB0auR0atR0atR0atBwath0atx0atBwaxpY7xJQ6vo84w5M60Z4+yJc7gEQfiUkhbTgbiUkhuB0atx0avh4brhsZvx4bGxgWHBkWvh4bGxgVlRcVvx4bGRYUPyQWgksitR0arRsZwR4bFxUSsBwZtRwauB0auR0aFhQRGxgVPiMWGBYTGRcUGhcVGxgVsRwZGhcVgEoigEoisnExunYzvXg006A/gksi1aE/gUoivHczvx4buR0avx4bxJQ6xJQ7yJc8y5k8x5c70J0+zps9eEAdiUkhbTgbikoiazweXzcdkVAkZzUahUcgtnMyv3k0gksjdkQfgksifEghwR4bGhgVPiMWvx4bGRYTGBUTGhgVgksigUoigUois3IxFxUTGRcUgEoiv3k01KA/gksiv3k0vng0v3k0v3k0v3k0vh4bvx4bw5M6uo03zpw90J0+zpw9e0IehUcgfkMfajweikoiiUkhiUkhVS0Ynlwpvng0OCUZGxkWwHo1vXg0HBkWsXAwHBkWHBkWGxgVv3k0HBkWvHc0GxgVGxgVGhcUGhgVGRYUgUsiu3Yzu3czgksivng0v3k0v3k0v3k0v3k0gksigksizps9zpw9zJo9q4EzzZs9zZs9yJc8zZs9f0QfZDQZZzUZeUAdhEcggkYgfUMegkYgQioaZzUanlwphkghe0YgHBkWv3k0GxgVwHo1GxgVgksjGxgVv3k0vng0HBkWHBkWPyQWHBkWGxgVHBkWHBkWHBkWgEoiHBkWvXg0vHczgEoivnk0vHczv3k0gksiv3k0v3k0v3k0v3k0wHo1wHo1wpM6v5A5zZs9pHwxy5k80J0+yZc8zZs90p8/1aFAiUkhhEYgg0Ygf0QfYzMZiUkhgUYgiUkhiUkhrGkuLiEYwHo1v3k0wHo1GhcUwHo1gksiGRcUHBkWwHo1v3k0HBkWGhcUGRcUGxkWPyQWvnk0GxgVHBkWv3k0gksiHBkWvnk0vXg0vng0vng0vHczvHczgEoigUsigksigUsiv3k0v3k0v3k0xJQ6wJE5xpU7yJc8w5M6zJo9wpM6zZs9zJo9zps9zZs9zpw90Z4+yZg81aA/ypk80J0+1KA/2KNA2KNAiEkhiUkhaTYahEcgikoiZTgdrGkuiUkhrWouGxgWwHo1gksjwHo1wHo1GBYTHBkWwHo1FhQSGBUTFxUSGxkWGRcUPiMVPyMWHBkWGxgVGxgVHBkWyJc7z50+xJQ6wpI6w5M6w5M6z5w+y5o9zZs9y5k9p34ytYg20J0+xpU7xZU7zJo9zps9zJo9zZs90Z4+xZQ7xpU7yJc7xZU7wpM60p8/058/z5w+0p4+0J0+1aFA1aE/1qJA0p8/0Z4+1aFAzZs92KNA1aE/2KNAiUkhiUkhiUkhazcbiUkhiUkhekIfg0Ygg0YgiEkhHBkWu3UzgksiwHo1gksjGxgVGhgVGRYUHBkWFxQSGBUTFxUSGRcUGxgVHBkWOyEUPSMVGRcUxJQ6wpI6zpw9yJc8xZU70Z4+06A/xZU70Z4+yJc7yZg8xZQ7z5w+1aE/0p8/0Z4+zZs916NA1aE/iUkh2KNAhUcgk1IlTisYqGUssGwvHBkWHBkWPiMVIhwXGhcUFxUSFhQSPSIVHBkWw5M6wJE5wpM6xJQ61qFA1aFA1aE/rIIzp34yv5A5yZc81aFAzZs9z5w+xpU7x5Y7zJo9wZI5yJc8wpI60p4+16JA1KA/058/16JA16JA1qJA1aFA058/2KNAbTgbbDgbbTgbgkUgazcaikoiZDgdHBkWbDgbHBkWOiYZHBkWHBkWHBkWQCUWHBkWHBkWHBkWGxgVGRYUGRcUPiMVHBkWQCUWGRYUwpI6zpw9pXwxzpw906A/0J0+yZg81qJAypg8zJo916NA16NA2KNA1aE/058/06A/1aE/1KA/16JAbTgb2KNAikoiikoih0ghbTgbiUkhTy8bnlwpHBkWHBkWQSUWHBkWQiUWHBkWGxgVGxkWQCQWHBkWGxgV0J0+1aFA16JA0J0+w5Q62KNA2KNA2KNAbTgbikoiikoibTgbiUkhhEcgiUkhbTgbmlkngkUgpGIrQyYXNSQZHBkWHBkWHxsXQSUWHBkWHBkWHBkWHBkWHBkWHBkWHBkWHBkWQSUWQSUWHBkWHBkWxJQ616JAq4Ez1qJA0J0+zpw90J0+zpw9bTgbikoiikoiikoihkghhEYggkYgiEkhcDwbdj8dWi8WUywYcj0cgEQfYjIYh0ghYDIaRicXQSUWHBkWQSUWHBkWQSUWHBkWHBkWHBkWHBoXHBkWHBkWHBkWHBkWQSUWHBkWzZs9xJQ6vI440J0+ikoih0ghaTYaiEkhh0ghcTwbdD4cajgabDsdj08kekEenlwpmlknZjkdQioaTzAbJR0XHBkWIhwXHBkWQSUWHBkWHBkWHBkWQSUWQSUWHBkWHBkWHBkWQCUWHBkWHBoXHBoXHBkWxZU716NAxJQ6y5k8hEcgajcadT4cbDgbUioUYjQYTykTlVQmfUMefEIeQSUXHBoXQSUXHBoXQSUXHBoXHBoXx5c7xZU71qFA1aE/0J0+1KA/gEQfbzsbajkahUcgcj0cfEIeYzMYe0Ie058/aDYaYzMYgUUgazkadD8eajkad0AdgEUfhUohekEehEYgg0Ygg0YggkUgZTQZgUUfe0MgfkQfiUwigUUfhkchh0ghgUUgaDYagUUfaDYaf0QfZzUZhkghhUcghUcggEUfg0YghEcgg0Ygg0Ygh0ghhkghg0YghUcgajcaZjUZhkchZDQZf0QfgkUghEYghkghazcahkghajcah0ghazcahEcgiEkhiEkhbDgbiEkhiUkhhkghiUkhh0ghh0ghiUkhiUkhiUkh"};var be=(i=0,t=0,e=0)=>new N(i,t,e),ys={morning:{n:"Morning",top:"#5a8fbd",mid:"#bcd3d2",low:"#f7e2b8",sun:"#ffe0ad",pow:3.3,az:-48,el:34,sky:.85,ex:1,fog:"#d8dcc4",rim:"#dff0ff",rp:.75},noon:{n:"Bright day",top:"#3f83c4",mid:"#9cc9e0",low:"#e8eed8",sun:"#fff1d8",pow:3.9,az:-32,el:58,sky:1,ex:.94,fog:"#d5e2dc",rim:"#ffffff",rp:1.2},sunset:{n:"Sunset",top:"#4b4778",mid:"#d9795a",low:"#ffc56e",sun:"#ff9a4a",pow:4,az:-66,el:15,sky:.62,ex:1.06,fog:"#dd9468",rim:"#ffb070",rp:2.4},night:{n:"Night, fire",top:"#0a1030",mid:"#1c2a58",low:"#34406e",sun:"#9db8ff",pow:1,az:58,el:42,sky:.3,ex:1.22,fog:"#1b2547",rim:"#8fb0ff",rp:2.6,fire:1}},Kf=(i,t,e,n=512,s=3)=>{let r=document.createElement("canvas");r.width=r.height=n;let o=r.getContext("2d"),a=ii(s);o.fillStyle=i,o.fillRect(0,0,n,n);for(let l=0;l<e;l++){o.globalAlpha=.04+a()*.12,o.fillStyle=a()<.5?t:"#fff3dc";let h=a()*n,d=a()*n,u=2+a()*26;for(let p of[-n,0,n])for(let g of[-n,0,n])o.beginPath(),o.ellipse(h+p,d+g,u,u*(.2+a()*.3),a()*3,0,7),o.fill()}let c=new Kn(r);return c.colorSpace=Re,c.wrapS=c.wrapT=Ei,c.anisotropy=8,c},oc=class{constructor(t,e){this.S=t,this.R=e,this.pm=new fr(e),t.fog=new Wr("#ccc",1200,5200),this.skyM=new An({side:$e,depthWrite:!1,fog:!1,uniforms:{a:{value:new Lt},b:{value:new Lt},c:{value:new Lt},sd:{value:be(0,1,0)},sc:{value:new Lt},ni:{value:0},k:{value:1}},vertexShader:"varying vec3 d;void main(){d=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 d;uniform vec3 a,b,c,sd,sc;uniform float ni,k;float h(vec3 p){return fract(sin(dot(p,vec3(12.98,78.2,37.7)))*43758.5);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(vec3(i,1.)),h(vec3(i+vec2(1,0),1.)),f.x),mix(h(vec3(i+vec2(0,1),1.)),h(vec3(i+vec2(1,1),1.)),f.x),f.y);}
  void main(){vec3 q=normalize(d);float y=max(q.y,0.);vec3 s=mix(c,b,smoothstep(0.,.26,y));s=mix(s,a,smoothstep(.16,.75,y));float u=max(dot(q,sd),0.);s+=sc*(pow(u,ni>.5?90.:14.)*.28+pow(u,220.)*.5);s=mix(s,ni>.5?vec3(1.15,1.15,1.02):sc*3.,smoothstep(ni>.5?.9986:.9990,ni>.5?.9989:.9994,u));vec2 cp=q.xz/(q.y+.12)*1.5;float f=n(cp)*.5+n(cp*2.1+3.)*.28+n(cp*4.3)*.15+n(cp*9.)*.07;float cl=smoothstep(.52,.78,f)*smoothstep(.02,.2,q.y);s=mix(s,mix(c*1.12,vec3(1.),.35)*(ni>.5?.32:1.),cl*(ni>.5?.35:.72));if(ni>.5){vec3 g=floor(q*190.);float r=h(g);s+=step(.9975,r)*vec3(.9,.95,1.)*fract(r*913.)*smoothstep(.05,.3,q.y)*(1.-cl);}gl_FragColor=vec4(s*k,1.);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
  }`}),this.sky=new Vt(new Mn(6e3,40,24),this.skyM),t.add(this.sky),this.envS=new Gi;let n=this.skyM.clone();n.uniforms=this.skyM.uniforms,this.envSky=new Vt(new Mn(50,24,16),n),this.envS.add(this.envSky),this.envG=new Vt(new tr(50,24),new zi({color:"#6b4a36"})),this.envG.rotation.x=-Math.PI/2,this.envG.position.y=-1,this.envS.add(this.envG);let s=this.key=new Ji("#fff",1);s.castShadow=!0,s.shadow.mapSize.set(2048,2048),Object.assign(s.shadow.camera,{left:-330,right:330,top:330,bottom:-330,near:100,far:2200}),s.shadow.bias=-.0016,s.shadow.normalBias=.9,s.shadow.radius=4,t.add(s,s.target);let r=this.fill=new fo("#fff","#7a5238",.5);t.add(r),this.rim=new Ji("#fff",1),t.add(this.rim,this.rim.target),this.fireL=new go("#ff8a35",0,900,1.4),this.fireL.castShadow=!0,this.fireL.shadow.mapSize.set(1024,1024),this.fireL.shadow.bias=-.002,this.fireL.shadow.normalBias=.6,this.fireL.shadow.radius=4,t.add(this.fireL),this.set=new Fe,t.add(this.set),this.village()}cast(t,e=!0){return t.traverse(n=>{n.isMesh&&(n.castShadow=e,n.receiveShadow=!0)}),t}village(){let t=this.set,e=ii(8),n=(G,Q={})=>new vn({color:G,roughness:.92,...Q});Kf("#a87d5c","#6f4a35",900).repeat.set(26,26);let r=new gn(9e3,9e3,160,160);r.rotateX(-Math.PI/2);let o=r.attributes.position;for(let G=0;G<o.count;G++){let Q=o.getX(G),j=o.getZ(G),H=Math.hypot(Q,j);o.setY(G,H<700?-.05:Math.sin(Q*.004+1)*Math.cos(j*.0035)*Math.min(46,(H-700)*.05)+(j<-1700?Math.max(0,-j-1700)*.09*(1+.5*Math.sin(Q*.0016+2)):0))}r.computeVertexNormals();let a=n("#ffffff");a.onBeforeCompile=G=>{G.vertexShader=G.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vW;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vW=(modelMatrix*vec4(position,1.)).xyz;`),G.fragmentShader=G.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vW;float gh;float h_(vec2 p){p=fract(p*vec2(.1031,.1030));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x);}float n_(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h_(i),h_(i+vec2(1,0)),f.x),mix(h_(i+vec2(0,1)),h_(i+vec2(1,1)),f.x),f.y);}float fb(vec2 p){float s=0.,a=.5;for(int i=0;i<5;i++){s+=a*n_(p);p=mat2(1.6,1.2,-1.2,1.6)*p;a*=.5;}return s;}
float peb(vec2 p,out float id){vec2 i=floor(p),f=fract(p);float m=0.;id=0.;for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){vec2 c=i+vec2(x,y);float r=h_(c*1.7+3.);if(r<.74)continue;vec2 d=f-vec2(x,y)-vec2(h_(c+1.3),h_(c+7.1));float an=h_(c+5.)*6.;d=mat2(cos(an),sin(an),-sin(an),cos(an))*d;d.y*=1.5;float R=.10+.22*h_(c+9.);float q=max(0.,1.-dot(d,d)/(R*R));if(q>m){m=q;id=r;}}return sqrt(m);}`).replace("#include <color_fragment>","vec2 p=vW.xz;float fade=1.-smoothstep(300.,1500.,length(vViewPosition));float a=fb(p*.006),b=fb(p*.035+9.),c=fb(p*.30);vec3 k=mix(vec3(.36,.205,.118),vec3(.56,.375,.235),smoothstep(.25,.75,a*.55+b*.45));k*=.72+.56*mix(.5,c,fade);k=mix(k,vec3(.30,.27,.12),.45*smoothstep(.56,.78,fb(p*.012+40.))*smoothstep(330.,620.,length(p)));float id;float s1=peb(p*.16,id);k=mix(k,mix(vec3(.42,.33,.27),vec3(.60,.50,.42),fract(id*37.)),smoothstep(.15,.4,s1)*fade);float id2;float s2=peb(p*.42+3.,id2);k=mix(k,mix(vec3(.30,.19,.13),vec3(.62,.46,.33),fract(id2*71.)),smoothstep(.2,.5,s2)*fade*.8);gh=(c*1.1+b*1.4+s1*1.3+s2*.45)*fade;diffuseColor.rgb=k;").replace("#include <normal_fragment_maps>","{vec3 vp=-vViewPosition,A=dFdx(vp),B=dFdy(vp);vec3 r1=cross(B,normal),r2=cross(normal,A);float d=dot(A,r1);vec3 g=sign(d)*(dFdx(gh)*r1+dFdy(gh)*r2);normal=normalize(abs(d)*normal-g*.75);}")};let c=new Vt(r,a);c.receiveShadow=!0,t.add(c);let l=Kf("#b57a55","#7d4a33",500,512,5);l.repeat.set(3,1.2);let h=n("#fff",{map:l,bumpMap:l,bumpScale:2}),d=n("#fff"),u=n("#1d1210");this.straw=new gn(1.5,46,1,3),this.straw.translate(0,-23,0);let p=(G,Q,j,H,K)=>{let O=new Fe,rt=ii(K),ct=[];for(let Nt=0;Nt<=14;Nt++){let Ut=Nt/14;ct.push(new at(168+6*Math.sin(Ut*7)*.4+(Ut<.08?7*(1-Ut/.08):0),Ut*205))}let ht=new Vt(new Vi(ct,56),h);O.add(ht);let ot=[];for(let Nt=0;Nt<40;Nt++){let Ut=Nt/40*6.283,k=new di;k.moveTo(-10,0),k.lineTo(10,0),k.lineTo(0,17);let me=new Vt(new ho(k),n(Nt%2?"#ecdcb2":"#6b2f26",{side:De}));me.position.set(Math.sin(Ut)*170.4,Nt%2?44:61,Math.cos(Ut)*170.4),me.rotation.set(0,Ut,Nt%2?0:Math.PI),O.add(me)}for(let Nt of[38,67]){let Ut=new Vt(new Wi(170,2,8,72),n("#4f231c"));Ut.rotation.x=Math.PI/2,Ut.position.y=Nt,O.add(Ut)}let At=new di;At.moveTo(-34,0),At.lineTo(-34,120),At.quadraticCurveTo(-32,152,0,154),At.quadraticCurveTo(32,152,34,120),At.lineTo(34,0);let Tt=new Vt(new fs(At,{depth:4,bevelEnabled:!1,curveSegments:14}),u);Tt.position.z=165.5,O.add(Tt);let xt=[be(-36,0,0),be(-36,60,0),be(-36,122,0),be(-24,150,0),be(0,158,0),be(24,150,0),be(36,122,0),be(36,60,0),be(36,0,0)],bt=new Vt(new ei(new Pn(xt),40,5.2,8),n("#7a4a32"));bt.position.z=170,O.add(bt);let kt=new Vt(new gn(40,140,12,12),n("#7d9270",{side:De})),Z=kt.geometry.attributes.position;for(let Nt=0;Nt<Z.count;Nt++)Z.setZ(Nt,Math.sin(Z.getX(Nt)*.55)*3);kt.geometry.computeVertexNormals(),kt.position.set(-15,78,172),O.add(kt);let nt=new Vt(new er(238,190,48,1,!0),n("#6d5128",{side:De}));nt.position.y=287,O.add(nt);let lt=6800,Mt=new mn(this.straw,n("#ffffff",{side:De}),lt),pt=new Ee,Wt=new Lt,It=0;for(let Nt=0;Nt<13;Nt++){let Ut=16+Nt*18.6,k=374-Nt*14.6,me=Math.min(800,Math.round(Ut*4));for(let te=0;te<me&&It<lt;te++){let pe=(te+rt()*.9)/me*6.283;pt.position.set(Math.sin(pe)*Ut,k+rt()*4,Math.cos(pe)*Ut),pt.rotation.set(0,pe,0),pt.rotateX(-.9+(rt()-.5)*.16),pt.rotateZ((rt()-.5)*.22),pt.scale.set(1.2+rt(),.72+rt()*.42,1),pt.updateMatrix(),Mt.setMatrixAt(It,pt.matrix),Wt.setHSL(.1+rt()*.025,.34+rt()*.16,.22+rt()*.26),Mt.setColorAt(It,Wt),It++}}Mt.count=It,O.add(Mt);let Zt=new Vt(new er(22,34,16),n("#7a5a30"));return Zt.position.y=392,O.add(Zt),O.position.set(G,0,Q),O.rotation.y=H,O.scale.setScalar(j),this.cast(O),t.add(O),O};p(-330,-840,1,.36,3),p(620,-820,.95,-.62,6),p(-1010,-380,1,1.22,9),p(1040,330,1.05,-1.9,12),p(-700,860,1,2.45,15),p(330,1050,.95,3.45,18);let g=new ye;g.setAttribute("position",new se([0,0,0,-3.6,6,1.2,0,6.5,-.6,3.6,6,1.2,-3.1,13,.8,0,13.5,-1,3.1,13,.8,0,20,-1.6],3)),g.setIndex([0,2,1,0,3,2,1,2,4,2,5,4,2,3,5,3,6,5,4,5,7,5,6,7]),g.computeVertexNormals();let x=(G,Q,j,H)=>{let K=ii(H),O=new Fe,rt=n("#5f4433"),ct=[be(0,0,0),be(8,110,4),be(-4,220,0),be(10,300,6)];O.add(new Vt(new ei(new Pn(ct),20,17,10),rt));let ht=[];for(let bt=0;bt<9;bt++){let kt=bt*2.4,Z=130+K()*70,nt=be(Math.cos(kt)*Z,300+K()*150,Math.sin(kt)*Z);O.add(new Vt(new ei(new Pn([ct[2].clone(),ct[3].clone().lerp(nt,.4).add(be(0,20,0)),nt]),12,6.5,7),rt)),ht.push(nt)}ht.push(be(0,470,0),be(40,420,40),be(-50,430,-20));let ot=7800,At=new mn(g,n("#fff",{side:De,roughness:.7}),ot),Tt=new Ee,xt=new Lt;for(let bt=0;bt<ot;bt++){let kt=ht[bt%ht.length],Z=be(K()-.5,K()-.5,K()-.5).normalize(),nt=(70+K()*45)*Math.pow(K(),.28);Tt.position.copy(kt).addScaledVector(Z,nt),Tt.position.y-=nt*.12,Tt.lookAt(Tt.position.clone().add(Z).add(be(K()-.5,K()-.9,K()-.5))),Tt.rotateX(1.2),Tt.rotateZ(K()*6),Tt.scale.setScalar(.8+K()*.8),Tt.updateMatrix(),At.setMatrixAt(bt,Tt.matrix),xt.setHSL(.24+K()*.07,.34+K()*.16,.2+K()*.16+.06*Z.y),At.setColorAt(bt,xt)}O.add(At),O.position.set(G,0,Q),O.scale.setScalar(j),this.cast(O),t.add(O)};x(190,-860,1.15,4),x(-900,-900,1.35,7),x(1120,-420,1.3,11),x(-60,900,1.05,27),x(-1150,300,1.4,31),x(850,950,1.35,35),x(-420,1300,1.5,39),x(-120,-1300,1.3,15),x(1500,-1700,1.6,19),x(-1700,-1800,1.7,23);let m=new gn(1.5,20,1,3);m.translate(0,10,0);{let Q=new mn(m,n("#fff",{side:De}),2600),j=new Ee,H=new Lt,K=0;for(;K<2600;){let O=K%26===0||!this.gx?this.gx=be((e()-.5)*2900,0,(e()-.5)*2900):this.gx;if(Math.hypot(O.x,O.z-40)<440){this.gx=null;continue}j.position.set(O.x+(e()-.5)*46,0,O.z+(e()-.5)*40),j.rotation.set((e()-.5)*.7,e()*6,(e()-.5)*.7),j.scale.set(1,.6+e()*1.1,1),j.updateMatrix(),Q.setMatrixAt(K,j.matrix),H.setHSL(.2+e()*.06,.38,.24+e()*.16),Q.setColorAt(K,H),K++}Q.castShadow=!1,Q.receiveShadow=!0,t.add(Q)}let f=this.fire=new Fe;f.position.set(-410,0,-430);let v=n("#8d857b");for(let G=0;G<9;G++){let Q=G/9*6.283,j=new Vt(new co(9+e()*3,2),v),H=j.geometry.attributes.position;for(let K=0;K<H.count;K++){let O=1+.16*Math.sin(H.getX(K)*.6+G)*Math.cos(H.getY(K)*.5+G*2);H.setXYZ(K,H.getX(K)*O,H.getY(K)*O*.78,H.getZ(K)*O)}j.geometry.computeVertexNormals(),j.position.set(Math.cos(Q)*31,5,Math.sin(Q)*31),f.add(j)}for(let G=0;G<5;G++){let Q=G*1.3,j=new Vt(new ti(3.4,4,46,9),n("#4d3225"));j.position.set(Math.cos(Q)*10,7,Math.sin(Q)*10),j.rotation.set(1.25,Q,0,"YXZ"),f.add(j)}let M=(G,Q,j=40)=>new Vt(new Vi(G.map(H=>new at(...H)),j),Q),w=M([[0,26],[14,27],[24,33],[28,43],[25,54],[19,60],[21,63],[19,63.5],[17,60],[23,53]],new vn({color:"#231d1b",roughness:.55,metalness:.35}));w.position.y=-9,f.add(w);let B=new Vt(new tr(18.5,30),new qe({color:"#b4481d",roughness:.2,clearcoat:.8}));B.rotation.x=-Math.PI/2,B.position.y=49.5,f.add(B);for(let G=0;G<9;G++){let Q=new Vt(new Mn(2+e()*1.3,10,8),n(["#7f9a4c","#e8d3a0","#c23c2a"][G%3]));Q.position.set((e()-.5)*24,49.6,(e()-.5)*24),Q.scale.y=.5,f.add(Q)}let _=new Vt(new ti(.9,1.1,48,8),n("#9b6d43"));_.position.set(14,65,-4),_.rotation.z=-.62,f.add(_),this.cast(f),t.add(f),this.flameM=new An({transparent:!0,depthWrite:!1,side:De,blending:Ao,uniforms:{t:{value:0},k:{value:1}},vertexShader:"varying vec2 u;varying float s;attribute float sd;uniform float t;void main(){u=uv;s=sd;vec3 p=position;float y=uv.y;p.x+=sin(t*7.+sd*9.+y*5.)*4.5*y*y;p.z+=cos(t*6.+sd*5.+y*4.)*4.*y*y;p.y*=.82+.22*sin(t*9.+sd*13.);gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}",fragmentShader:`varying vec2 u;varying float s;uniform float t,k;void main(){float x=abs(u.x-.5)*2.;float w=(1.-u.y)*(.95)+.02;w*=smoothstep(0.,.14,u.y)*.55+.45;float n=.12*sin(u.y*17.-t*13.+s*20.)+.08*sin(u.y*31.-t*19.+s*7.);float f=1.-smoothstep(w*.55,w,x+n*(u.y));vec3 c=mix(vec3(1.,.86,.42),vec3(1.,.30,.05),smoothstep(.05,.85,u.y+x*.35));gl_FragColor=vec4(c*1.5*k,f*(1.-smoothstep(.72,1.,u.y)));
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`});for(let G=0;G<9;G++){let Q=34+e()*26,j=new gn(24+e()*10,Q,8,12);j.translate(0,Q/2,0),j.setAttribute("sd",new se(new Float32Array(j.attributes.position.count).fill(e()),1));let H=new Vt(j,this.flameM),K=G/9*6.283;H.position.set(Math.cos(K)*15,3,Math.sin(K)*15),H.rotation.y=K*1.7,H.renderOrder=5,f.add(H)}let A=n("#9a5434",{roughness:.7}),y=(G,Q,j)=>{let H=M([[0,0],[13,0],[24,14],[27,28],[22,44],[13,52],[12,58],[17,63],[15,64],[10,58]],A);H.position.set(G,0,Q),H.scale.setScalar(j),this.cast(H),t.add(H)};y(-190,-560,1),y(-140,-585,.75),y(-560,-330,1.05),y(420,-520,.9),y(520,520,1),y(570,490,.7);let b=new Fe;b.add(M([[0,34],[20,34],[21,37],[20,40],[0,38]],n("#7b4f31")));for(let G=0;G<4;G++){let Q=G*1.571+.4,j=new Vt(new ti(2.6,2,36,8),n("#6b4329"));j.position.set(Math.cos(Q)*13,17,Math.sin(Q)*13),j.rotation.set(Math.sin(Q)*.14,0,-Math.cos(Q)*.14),b.add(j)}b.position.set(-500,0,-380),this.cast(b),t.add(b);let E=new ti(2.6,3,96,7);E.translate(0,46,0);let R=64,I=new mn(E,n("#6d4d37"),R),C=new Ee;for(let G=0;G<R;G++){{let Q=1.02+G*.0205;C.position.set(Math.sin(Q)*760,0,Math.cos(Q)*760)}C.rotation.set((e()-.5)*.12,0,(e()-.5)*.14),C.scale.y=.82+e()*.3,C.updateMatrix(),I.setMatrixAt(G,C.matrix)}this.cast(I),t.add(I);let D=[];this.smoke=D;let L=document.createElement("canvas");L.width=L.height=64;let V=L.getContext("2d"),U=V.createRadialGradient(32,32,2,32,32,31);U.addColorStop(0,"rgba(255,255,255,.55)"),U.addColorStop(1,"rgba(255,255,255,0)"),V.fillStyle=U,V.fillRect(0,0,64,64);let q=new Kn(L);for(let G=0;G<14;G++){let Q=new hs(new Oi({map:q,transparent:!0,depthWrite:!1,opacity:.2}));D.push(Q),f.add(Q)}}hens(t){if(!this.hn){let e=c=>{let l=atob(c),h=new Uint8Array(l.length);for(let d=0;d<l.length;d++)h[d]=l.charCodeAt(d);return h.buffer},n=new ye,s=new Uint8Array(e(Io.c)),r=new Float32Array(s.length),o=new Lt;for(let c=0;c<s.length;c+=3)o.setRGB(s[c]/255,s[c+1]/255,s[c+2]/255,Re),r.set([o.r,o.g,o.b],c);n.setAttribute("position",new Ae(new Float32Array(e(Io.p)),3)),n.setAttribute("normal",new Ae(new Float32Array(e(Io.n)),3)),n.setAttribute("color",new Ae(r,3)),n.setIndex(new Ae(new Uint16Array(e(Io.f)),1));let a=ii(14);this.hn=[[-300,-560],[-250,-610],[330,-560],[-620,60],[-650,120],[640,180],[600,240],[-420,590],[300,640],[350,600],[90,-690]].map(([c,l],h)=>{let d=new Vt(n,new vn({vertexColors:!0,roughness:.85,color:["#ffffff","#e9d9c8","#8c7c74"][h%3]}));return d.castShadow=d.receiveShadow=!0,this.set.add(d),{m:d,x:c,z:l,a:a()*6.28,p:a()*9,s:.95+a()*.3}})}for(let e of this.hn){let n=0,s=0,r=t+e.p,o=Math.floor(r/3.1);for(let h=0;h<=o;h++){let d=qt((r-h*3.1)/1.3);n+=mt(0,1,d)*26}let a=r-o*3.1;a>1.4&&(s=Math.pow(Math.max(0,Math.sin((a-1.4)/1.7*Math.PI*3)),.7));let c=a<1.3?1:0,l=e.a+.5*Math.sin(n*.02+e.p);e.m.position.set(e.x+Math.sin(l)*(n%180-90),Math.abs(Math.sin(a*13))*.9*c,e.z+Math.cos(l)*(n%180-90)),e.m.rotation.set(s*.62,l,Math.sin(a*13)*.06*c),e.m.scale.setScalar(e.s)}}time(t,e){let n=ys[t]||ys.morning,s=this.skyM.uniforms;this.p=n,s.a.value.set(n.top),s.b.value.set(n.mid),s.c.value.set(n.low),s.sc.value.set(n.sun),s.ni.value=n.fire?1:0,s.k.value=1,this.S.fog.color.set(n.fog),this.R.toneMappingExposure=n.ex,this.fill.color.set(n.mid),this.lamp(e),this.envG.material.color.set(n.fire?"#2a1d1c":"#7d5840"),this.env?.dispose(),s.k.value=n.sky,this.env=this.pm.fromScene(this.envS,.04),s.k.value=1,this.S.environment=this.env.texture,this.S.environmentIntensity=1,this.fill.intensity=.3*n.sky+.06,this.rim.color.set(n.rim)}lamp(t){this.L=t;let e=this.p,n=(t.az??e.az)*Math.PI/180,s=(t.el??e.el)*Math.PI/180;this.dir=be(Math.sin(n)*Math.cos(s),Math.sin(s),Math.cos(n)*Math.cos(s)),this.skyM.uniforms.sd.value.copy(this.dir.z>.2&&!e.fire?be(this.dir.x,Math.max(.12,this.dir.y*.6),-.8).normalize():e.fire?be(.3,.44,-.84).normalize():this.dir);let r=new Lt(t.col||e.sun),o=e.pow*(t.pow??1);this.key.color.copy(r),this.key.intensity=o,this.rim.intensity=e.rp*(t.rim??1),this.on=t.fire??e.fire?1:0,this.fire.visible=!0}update(t,e){this.hens(t);let n=this.dir;this.key.position.copy(e).addScaledVector(n,900),this.key.target.position.copy(e),this.rim.position.copy(e).add(be(-n.x*500+140,420,-620)),this.rim.target.position.copy(e);let s=.86+.1*Math.sin(t*11)+.07*Math.sin(t*17.3+1)+.05*Math.sin(t*29);this.fireL.position.copy(this.fire.position).add(be(3*Math.sin(t*9),50+4*Math.sin(t*13),14+3*Math.cos(t*8))),this.fireL.intensity=this.on*s*(this.p.fire?2600:900),this.flameM.uniforms.t.value=t,this.flameM.uniforms.k.value=this.on,this.smoke.forEach((r,o)=>{let a=(t*.16+o/14)%1;r.position.set(Math.sin(a*5+o)*10*a+a*a*40,64+a*150,Math.cos(a*4+o)*8*a),r.scale.setScalar(14+a*62),r.material.opacity=this.on*.26*Math.sin(Math.PI*Math.pow(a,.6))*(this.p.fire?.35:1)})}};var Ye=window.FM,ke=i=>document.getElementById(i),Nx=Ye.esc,tp=(i=0,t=0,e=0)=>new N(i,t,e),$h=Math.PI/180,hc={...jl},iu={close:{n:"Close-up",y:165,h:50},medium:{n:"Waist up",y:138,h:112},full:{n:"Full body",y:93,h:232},wide:{n:"Wide",y:120,h:430}},Gx={still:"Still",push:"Push in",pull:"Pull out",ring:"Full 360",orbit:"Go round him",drone:"Drone",low:"Low angle",side:"Slide past"},ep={calm:{n:"Calm",f:{}},happy:{n:"Happy",f:{smile:.75,brow:.2}},angry:{n:"Angry",f:{furrow:.95,squint:.3}},sad:{n:"Sad",f:{sad:.9,brow:.55,lid:.18}},afraid:{n:"Afraid",f:{brow:1,sad:.5,wide:.1}}},su=()=>({acts:[{do:"chop",d:Hn}],lines:[],time:"morning",lamp:{},cam:{shot:"full",move:"ring",az:24},mood:"calm",look:{...hc},w:576,h:1024}),uc=matchMedia("(pointer:coarse)").matches,it,en,Di,Qe,Ie,au,Ii,He=0,tn=-1,vi=!1,tu=0,eu=0,Ge=null,Pi,wn,es="act",wr={},_s=null,ru=[],Mr=!1,ko=!1,Fo=i=>{let t=Math.sin(i*127.1+3.7)*43758.5453;return t-Math.floor(t)};function Ox(i,t){let e=Math.floor(i/2.6),n=e*2.6+.5+Fo(e)*1.7,s=i-n,r=s>-0&&s<.24?s<.07?mt(0,.07,s):1-mt(.1,.24,s):0;if(Fo(e+50)>.72){let l=s-.3;l>0&&l<.22&&(r=Math.max(r,l<.07?mt(0,.07,l):1-mt(.09,.22,l)))}let o=Math.floor(i/.9+Fo(3)),a=Fo(o+9)-.5,c=Fo(o+31)-.5;return{bl:r,dx:a*.16,dy:c*.1}}function zx(i){let t=0,e=0,n=0,s=9;for(let r=0;r<s;r++){let o=nc(it,Math.max(0,i+(r-(s-1)/2)*.09));t+=o.x/s,e+=o.z/s}return tp(t,0,e)}var np=null;function ou(i){let t=np=nc(it,i);au.solve(t);let e=Xf(it.lines,i),n=ep[it.mood]?.f||{},s=t.face||{},r=Ox(i),o={jaw:Math.max(e.jaw,(s.shout||0)*.92,s.jaw||0),wide:Math.max(e.wide,(s.shout||0)*.35,s.wide||0),round:Math.max(e.round,s.round||0),grit:(s.grit||0)*(1-e.on),tongue:e.tongue},a=e.mode==="shout"?e.loud:s.shout||0,c=e.mode==="whisper"?e.on:0;o.smile=qt(Math.max(n.smile||0,s.smile||0)*(1-.55*e.on)*(1-a)),o.brow=qt((n.brow||0)+(s.brow||0)+Xt(i*.8,3)*.12+e.on*.22*Math.max(0,Xt(i*3,6))+a*.15+c*.25),o.furrow=qt(Math.max(n.furrow||0,s.furrow||0)+a*.45-(s.smile||0)*.5),o.sad=qt((n.sad||0)+(s.sad||0)+c*.2),o.squint=qt((n.squint||0)+(s.squint||0)+a*.25),o.press=qt(Math.max(1-o.jaw*9,e.press)),o.blink=Math.max(r.bl,n.lid||0,s.blinkHold||0);let l=Ie.I,h=Ie.WQ[l.head].clone().invert(),d=Qe.position.clone().sub(Ie.xf("head",tp(0,167.5,8))).applyQuaternion(h).normalize(),u=qt(Math.atan2(d.x,d.z)/.62,-1,1),p=qt(Math.asin(d.y)/.55,-.7,.7),g=Math.abs(Math.atan2(d.x,d.z))>1.2?0:1;return o.look=s.look||[u*g+r.dx,p*g*.9+r.dy],Ie.face(o),Ie.u.time.value=i,Ie.u.sweat.value=it.look.sweat*(t.sweat??.25),Ie.u.wet.value=it.look.sweat*(t.wet??.1),t}function ac(i){let t=it.cam,e=it.w/it.h,n=iu[t.shot]||iu.full,s=zn(it),r=qt(i/s),o=mt(0,1,r)*.6+r*.4,a=t.az??14,c=3,l=n.h,h=n.y;if(e>1&&(l*=1.02),t.a&&t.b)a=Ft(t.a.az,t.b.az,o),c=Ft(t.a.el,t.b.el,o),l=Math.exp(Ft(Math.log(t.a.h),Math.log(t.b.h),o)),h=Ft(t.a.y,t.b.y,o);else if(t.move==="push")l*=Ft(1.45,.86,o),h=Ft(h*.97,Math.min(150,h+(n.h>150?26:3)),o);else if(t.move==="pull")l*=Ft(.8,1.6,o),h=Ft(Math.min(150,h+(n.h>150?28:3)),h,o);else if(t.move==="ring"){let d=mt(0,1,r)*.35+r*.65;if(a+=360*d,c=5+5*Math.sin(r*5.2+.6),it.acts[0]?.do==="chop"){let u=Math.min(i,Hn);l=Jf(u)*(t.shot==="wide"?1.25:1),h=Zf(u),e>1&&(l*=.92)}}else t.move==="orbit"?a+=Ft(-62,78,o):t.move==="drone"?(c=Ft(56,5,mt(0,.9,r)),l*=Ft(3.4,1,mt(0,.92,r)),a+=Ft(46,0,mt(0,1,r))):t.move==="low"?(c=-1.5,h=n.h>150?98:h+4,a+=Ft(-10,12,o),l*=Ft(1.08,.95,o)):t.move==="side"&&(a+=Ft(-30,30,o));return{az:a+Xt(i*.5,41)*.5,el:c+Xt(i*.6,43)*.35,h:l,y:h+Xt(i*.55,47)*.6}}function ip(i){let t=Ge||ac(i),e=zx(i);it.acts[0]?.do==="chop"&&(e.z+=jf(Math.min(i,Hn)));let s=(Qe.fov=15+21*mt(45,250,t.h),t.h/2/Math.tan(Qe.fov*$h/2)),r=t.az*$h,o=t.el*$h;return Qe.position.set(e.x+Math.sin(r)*Math.cos(o)*s,Math.max(7,t.y+Math.sin(o)*s),e.z+Math.cos(r)*Math.cos(o)*s),Qe.lookAt(e.x,t.y,e.z),Qe.near=Math.max(4,s*.05),Qe.far=9e3,Qe.updateProjectionMatrix(),e}var cc=1/60;function $f(i){Ie.lite=uc&&!Mr,ou(i),Ie.sim(cc,{x:260*Xt(i*.5,60)+120,z:180*Xt(i*.4,66)},i)}function Qx(i){if(ip(i),tn<0||i<tn-cc-1e-4||i-tn>.6){Ie.reset(),tn=Math.max(0,i-.9),ou(tn),Ie.fresh=!0;for(let t=0;t<20;t++)$f(tn)}for(;tn<i-1e-6;)tn+=cc,$f(tn);ou(i)}var sp,Lo;function yr(i,t=en){Qx(i);let e=ip(i);Ii.update(i,e.clone().setY(80)),sp.update(i,Ie,np),Lo.position.copy(Qe.position),Lo.target.position.copy(e).setY(120),Ie.draw(qt((tn-i)/cc)),Di.updateMatrixWorld(!0),uc&&vi&&!Mr?t.render(Di,Qe):Hx(t,e)}var Un=null;function Hx(i,t){let e=i.getDrawingBufferSize(new at);if(!Un){let s=new An({depthTest:!1,depthWrite:!1,uniforms:{m:{value:null},d:{value:null},px:{value:new at},n:{value:1},f:{value:1},fd:{value:300},ap:{value:1}},vertexShader:"varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`varying vec2 u;uniform sampler2D m,d;uniform vec2 px;uniform float n,f,fd,ap;float dz(vec2 p){float z=texture2D(d,p).r;return n*f/(f-z*(f-n));}float coc(float z){float k=(z-fd)/z;return clamp((abs(k)-.10)*ap*(k<0.?.22:1.),0.,1.);}void main(){float z0=dz(u),c0=coc(z0);vec3 s=min(texture2D(m,u).rgb,vec3(6.));float w=1.;vec3 gl=vec3(0.);float R=px.y>0.?.0085/px.y:8.;for(int i=1;i<44;i++){float r=sqrt(float(i)/44.),a=float(i)*2.39996;vec2 o=vec2(cos(a),sin(a))*r*R;vec2 p=u+o*px;float z=dz(p),c=coc(z);vec3 t=texture2D(m,p).rgb;t=min(t,vec3(6.));float k=z>z0+2.?min(c,c0):c;float g=smoothstep(r-.12,r+.02,k);s+=t*g;w+=g;gl+=clamp(texture2D(m,u+o*px*3.2).rgb-1.05,0.,1.2);}vec3 q=s/w+gl/44.*.16;vec2 v=u-.5;q*=1.-.34*dot(v,v)*1.6;float lu=dot(q,vec3(.3,.6,.1));q=mix(vec3(lu),q,1.05);gl_FragColor=vec4(max(q,0.),1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`}),r=new Gi;r.add(new Vt(new gn(2,2),s)),Un={q:s,sc:r,cam:new ps(-1,1,1,-1,0,1)}}(!Un.rt||Un.rt.width!==e.x||Un.rt.height!==e.y)&&(Un.rt?.dispose(),Un.rt=new pn(e.x,e.y,{type:In,samples:4,depthTexture:new $n(e.x,e.y,Dn)})),i.setRenderTarget(Un.rt),i.render(Di,Qe),i.setRenderTarget(null);let n=Un.q.uniforms;n.m.value=Un.rt.texture,n.d.value=Un.rt.depthTexture,n.px.value.set(1/e.x,1/e.y),n.n.value=Qe.near,n.f.value=Qe.far,n.fd.value=Ie.WP[Ie.I.head].clone().setY(Qe.position.y).distanceTo(Qe.position),n.ap.value=1.25,i.render(Un.sc,Un.cam)}async function Vx(){en=new Yl({canvas:wn,antialias:!0,preserveDrawingBuffer:!0,powerPreference:"high-performance"}),en.outputColorSpace=Re,en.toneMapping=vo,en.shadowMap.enabled=!0,en.shadowMap.type=ms,Di=new Gi,Qe=new an(36,it.w/it.h,5,9e3),Ii=new oc(Di,en),await new Promise((i,t)=>{if(window.MAN3D)return i();let e=document.createElement("script");e.src="man3d.js",e.onload=i,e.onerror=()=>t(new Error("His 3D body could not be loaded. Check your connection and open 3D again.")),document.head.append(e)}),await new Promise(i=>setTimeout(i,20)),Ie=new Kl(window.MAN3D,it.look),Ie.dim={ank:10.4,toe:[0,-10.2,13],heel:[0,-10.2,-6.5],k:1.156},Ie.onload=()=>Ln(),au=new tc(Ie),Di.add(Ie.root),Lo=new Ji("#ffe6cc",.55),Di.add(Lo,Lo.target),sp=new rc(Di),Ii.time(it.time,it.lamp),ko=!0}function _r(){let i=ke("s3v").getBoundingClientRect(),t=Math.min((i.width-12)/it.w,(i.height-12)/it.h),e=it.w*t,n=it.h*t,s=Math.min(devicePixelRatio||1,uc&&vi?1:1.6);Qe.aspect=it.w/it.h,en.setPixelRatio(s),en.setSize(e,n,!0)}var nu=0;function Ln(){!ko||nu||Mr||vi||(nu=requestAnimationFrame(()=>{nu=0,yr(He),lu()}))}function lu(){let i=zn(it);ke("s3s").max=i,ke("s3s").value=He,ke("s3c").textContent=He.toFixed(1)+" of "+i.toFixed(1)+" s"}function rp(){ru.forEach(i=>{try{i.stop()}catch{}}),ru=[]}function Ri(i){if(vi=i,uc&&_r(),ke("s3p").setAttribute("aria-label",i?"Stop":"Play"),ke("s3p").innerHTML=Ye.ic(i?"stop-i":"play-i"),cancelAnimationFrame(tu),rp(),!i){Ln();return}Ge=null,He>=zn(it)-.05&&(He=0,tn=-1),eu=performance.now();for(let e of it.lines){let n=wr[e.voice?.id];if(!n)continue;_s??=new(window.AudioContext||webkitAudioContext),_s.resume();let s=_s.createBufferSource();s.buffer=n,s.connect(_s.destination);let r=e.t-He;r>=0?s.start(_s.currentTime+r):-r<n.duration&&s.start(0,-r),ru.push(s)}let t=e=>{if(vi){if(He+=Math.min(.12,(e-eu)/1e3),eu=e,He>=zn(it)){He=0,tn=-1,Ri(!0);return}yr(He),lu(),tu=requestAnimationFrame(t)}};tu=requestAnimationFrame(t)}var lc=()=>{let i=Ye.P;i.s3=JSON.parse(JSON.stringify(it,(t,e)=>t==="_s"?void 0:e)),Ye.save()},Ke=(i=!0)=>{tn=-1,He=Math.min(He,zn(it)),i&&dc(),Ln(),lc()},Wx=[["chop",/chop|firewood|axe|cut(s|ting)?\b.*wood|split/],["kneel",/kneel/],["pray",/pray/],["dance",/danc/],["fight",/fight|kung|punch|kick|train/],["jump",/jump|leap/],["run",/\brun/],["walk",/walk|come[s]?\b|enter|approach/],["wave",/wave|greet/],["look",/look(s|ing)? (round|around|left|right|about)|search/],["talk",/talk|say|tell|speak|shout|whisper|ask/],["stand",/stand|wait|stop|still/]];function op(i){let t=i.toLowerCase(),e=[],n=[],s=i.split(/(?:[.;\n]+(?![^“"]*["”])|,?\s+then\s+|,\s+(?:and\s+)?(?=(?:she|he|they|it)?\s*(?:cut|chop|walk|run|danc|fight|jump|wave|pray|kneel|look|talk|say|stand|shout|whisper|stop))|\s+and\s+(?=(?:cut|chop|walk|run|danc|fight|jump|wave|pray|kneel|look|talk|say|stand|shout|whisper|stop)))/i).filter(c=>c&&c.trim());for(let c of s){let l=(c.match(/[“"]([^”"]+)[”"]/)||[])[1],h=c.replace(/[“"][^”"]*[”"]/g," ").toLowerCase(),d=Wx.filter(([f,v])=>v.test(h)).map(([f,v])=>[f,h.search(v)]).sort((f,v)=>f[1]-v[1]).map(f=>f[0]).filter((f,v,M)=>!(f==="pray"&&M.includes("kneel"))),u=+(h.match(/(\d+(?:\.\d+)?)\s*(?:s\b|sec)/)||[])[1]||0,p=e.reduce((f,v)=>f+v.d,0),g=/shout|yell|scream/.test(h)?"shout":/whisper|quiet|softly/.test(h)?"whisper":"talk",x=l?Jh(l,g).d+.7:0,m=d.length?d:l?["talk"]:[];if(m.forEach((f,v)=>{let M=m.length===1,w={do:f,d:u&&(M||v===m.length-1)?u:Math.max(Ai[f].d,f==="talk"||M?x:0)};/\bleft\b/.test(h)&&(f==="walk"||f==="run")&&(w.ry=/from (the )?left/.test(h)?70:-70),/\bright\b/.test(h)&&(f==="walk"||f==="run")&&(w.ry=/from (the )?right/.test(h)?-70:70),/away/.test(h)&&(f==="walk"||f==="run")&&(w.ry=180),e.push(w)}),l){let f=m.indexOf("talk"),v=f>0?e.slice(e.length-m.length,e.length-m.length+f).reduce((M,w)=>M+w.d,0):0;n.push({t:+(p+v+.35).toFixed(2),text:l,mode:g})}}let r=[];e.length&&(it.acts=e,it.lines=n,r.push(e.length+(e.length>1?" actions":" action")));for(let[c,l]of[["night",/night|dark|moon|fire/],["sunset",/sunset|evening|dusk/],["noon",/noon|bright|sunny|afternoon/],["morning",/morning|dawn|sunrise/]])if(l.test(t.replace(/[“"][^”"]*[”"]/g,""))){it.time=c,it.lamp={},Ii.time(c,it.lamp),r.push(ys[c].n.toLowerCase());break}let o=it.cam,a=0;for(let[c,l]of[["drone",/drone|from above|aerial/],["ring",/360|orbit|circle|around him|round him/],["pull",/zoom out|pull out|pull back/],["push",/zoom|push in|move in/],["low",/low angle|from below/],["side",/slide|pan\b/],["still",/still camera|no camera/]])if(l.test(t)){o.move=c,delete o.a,delete o.b,a=1;break}for(let[c,l]of[["close",/close[- ]?up|his face/],["medium",/waist|medium/],["wide",/wide/],["full",/full body|whole body/]])if(l.test(t)){o.shot=c,a=1;break}a&&r.push("camera");for(let[c,l]of[["happy",/happy|smil|joy/],["angry",/angry|fierce|serious/],["sad",/\bsad|cry/],["afraid",/afraid|scared|fear/],["calm",/calm/]])if(l.test(t)){it.mood=c;break}return r}var xr=(i,t,e)=>`<div class="tabs">${Object.entries(i).map(([n,s])=>`<button data-${e}="${n}" aria-pressed="${n===t}">${s.n||s}</button>`).join("")}</div>`,Uo=(i,t,e,n,s,r=1)=>`<label class="row"><span>${i}</span><input type="range" id="${t}" min="${n}" max="${s}" step="${r}" value="${e}"></label>`;function dc(){document.querySelectorAll("#s3t button").forEach(e=>e.setAttribute("aria-pressed",e.dataset.t===es));let i=ke("s3b"),t=i.scrollTop;if(es==="act")i.innerHTML=`<label for="s3w">Write what he does</label><textarea class="say" id="s3w" placeholder="He cuts firewood. 360 camera. Sunset."></textarea><button class="go" data-do="write">Make the scene</button><h3>In this scene</h3><div class="s3l">${it.acts.map((e,n)=>`<div class="s3a"><b>${Ai[e.do].n}</b><button data-less="${n}" aria-label="Shorter">${Ye.ic("minus")}</button><span>${e.d.toFixed(1)} s</span><button data-more="${n}" aria-label="Longer">${Ye.ic("plus")}</button><button data-del="${n}" aria-label="Remove ${Ai[e.do].n}">${Ye.ic("bin")}</button></div>`).join("")}</div><h3>Add an action</h3><div class="tabs">${Object.entries(Ai).map(([e,n])=>`<button data-add="${e}">${n.n}</button>`).join("")}</div><h3>Mood</h3>${xr(ep,it.mood,"mood")}`;else if(es==="talk")i.innerHTML=it.lines.map((e,n)=>`<div class="s3k"><textarea class="say" data-text="${n}" aria-label="What he says">${Nx(e.text)}</textarea>${xr({whisper:"Whisper",talk:"Talk",shout:"Shout"},e.mode,"mode-"+n)}<label class="row"><span>Starts at <output>${e.t.toFixed(1)}</output> s</span><input type="range" data-at="${n}" min="0" max="${zn(it)}" step=".1" value="${e.t}"></label><div class="two"><button class="big" data-rec="${n}"><span>${e.voice?"Voice added":"Add a voice"}<small>${e.voice?wr[e.voice.id]?"Lips follow "+e.voice.d.toFixed(1)+" s of sound":"Add the recording again on this phone":"Pick your recording"}</small></span></button><button class="big" data-lx="${n}"><span>Remove<small>Takes out this line</small></span></button></div></div>`).join("")+'<button class="big" data-do="line"><span>Add a line<small>Type the words, pick whisper, talk or shout</small></span></button>';else if(es==="light"){let e=ys[it.time];i.innerHTML=`${xr(ys,it.time,"time")}${Uo("Lamp round him","lz",it.lamp.az??e.az,-180,180)}${Uo("Lamp height","le",it.lamp.el??e.el,4,85)}${Uo("Lamp strength","lp",it.lamp.pow??1,0,2.5,.05)}${Uo("Edge light","lr",it.lamp.rim??1,0,3,.05)}<div class="row"><span>Lamp colour</span><input type="color" id="lc" value="${it.lamp.col||e.sun}" aria-label="Lamp colour"></div><label class="ck"><input type="checkbox" id="lf" ${it.lamp.fire??e.fire?"checked":""}>Cooking fire gives light</label>`}else es==="cam"?i.innerHTML=`<h3>How close</h3>${xr(iu,it.cam.shot,"shot")}<h3>Camera move</h3>${xr(Gx,it.cam.a&&it.cam.b?"":it.cam.move,"move")}<h3>Your own move</h3><p>Turn and pinch the picture with your fingers, then keep the first view and the last view.</p><div class="two"><button class="big" data-do="va"><span>First view<small>${it.cam.a?"Kept":"Not kept yet"}</small></span></button><button class="big" data-do="vb"><span>Last view<small>${it.cam.b?"Kept":"Not kept yet"}</small></span></button></div><h3>Picture shape</h3>${xr({"576x1024":"Upright 9:16","1024x576":"Wide 16:9","1024x1024":"Square"},it.w+"x"+it.h,"shape")}`:i.innerHTML=`<div class="s3c">${[["shirt","Shirt"],["collar","Collar"],["placket","Button strip"],["logo","Logo"],["trousers","Trousers"],["hair","Hair"],["tint","Skin tone"]].map(([e,n])=>`<label class="row"><span>${n}</span><input type="color" data-col="${e}" value="${it.look[e]}"></label>`).join("")}</div>${Uo("Sweat","lw",it.look.sweat,0,1,.05)}<button class="big" data-do="own"><span>His own colours<small>Back to your picture</small></span></button><p>To bring in another character, send Claude a clear front, side and back picture. Claude sculpts the body and adds it here.</p>`;i.scrollTop=es===i._t?t:0,i._t=es}var Yx=()=>new Promise(i=>{let t=document.createElement("input");t.type="file",t.accept="audio/*,video/*",t.onchange=()=>i(t.files[0]),t.click()});async function Xx(i){let t=await Yx();if(!t)return;let e=it.lines[i];try{_s??=new(window.AudioContext||webkitAudioContext);let n=await _s.decodeAudioData(await t.arrayBuffer()),s=n.getChannelData(0),r=Math.floor(n.duration*100),o=new Float32Array(r),a=Math.floor(n.sampleRate/100),c=0;for(let p=0;p<r;p++){let g=0;for(let x=0;x<a;x++){let m=s[p*a+x]||0;g+=m*m}o[p]=Math.sqrt(g/a),c=Math.max(c,o[p])}for(let p=0;p<r;p++)o[p]=qt(o[p]/(c*.75));let l=new Float32Array(r),h=0;for(let p=0;p<r;p++)h+=o[p]>.07?1:0,l[p]=h;for(let p=0;p<r;p++)l[p]/=h||1;let d=Ye.uid();wr[d]=n,e.voice={id:d,d:+n.duration.toFixed(2),env:[...o].map(p=>+p.toFixed(2)),cum:[...l].map(p=>+p.toFixed(4))};let u=e.t+n.duration+.4-zn(it);u>0&&(it.acts[it.acts.length-1].d+=u),Ke()}catch{Ye.note("That recording could not be opened. Try an MP3, M4A or WAV file.")}}function qx(){let i=ke("s3b");i.oninput=n=>{let s=n.target,r=it.lamp;if(s.id==="lz")r.az=+s.value;else if(s.id==="le")r.el=+s.value;else if(s.id==="lp")r.pow=+s.value;else if(s.id==="lr")r.rim=+s.value;else if(s.id==="lw"){it.look.sweat=+s.value,Ln(),lc();return}else if(s.id==="lc")r.col=s.value;else if(s.id==="lf")r.fire=s.checked;else if(s.dataset.text!=null){it.lines[s.dataset.text].text=s.value,Ke(!1);return}else if(s.dataset.at!=null){it.lines[s.dataset.at].t=+s.value,s.parentNode.querySelector("output").textContent=(+s.value).toFixed(1),Ke(!1);return}else return;Ii.lamp(r),Ln(),lc()},i.onchange=n=>{let s=n.target.dataset.col;s&&(it.look[s]=n.target.value,Ie.dress(it.look),Ln(),lc())},i.onclick=async n=>{let s=n.target.closest("button");if(!s)return;let r=s.dataset;if(r.do==="write"){let o=op(ke("s3w").value);if(!o.length){Ye.note("Use words such as walk, run, wave, dance, fight, jump, pray or say.");return}He=0,Ge=null,Ke(),Ye.note("Made: "+o.join(", ")),Ri(!0)}else if(r.add)it.acts.push({do:r.add,d:Ai[r.add].d}),He=zn(it)-Ai[r.add].d+.01,Ke();else if(r.less!=null){let o=it.acts[r.less];o.d=Math.max(.8,+(o.d-.5).toFixed(1)),Ke()}else if(r.more!=null){let o=it.acts[r.more];o.d=Math.min(20,+(o.d+.5).toFixed(1)),Ke()}else if(r.del!=null){if(it.acts.length<2){Ye.note("A scene needs at least one action.");return}it.acts.splice(r.del,1),Ke()}else if(r.mood)it.mood=r.mood,Ke();else if(r.time)it.time=r.time,it.lamp={},Ii.time(it.time,it.lamp),Ke();else if(r.shot)it.cam.shot=r.shot,delete it.cam.a,delete it.cam.b,Ge=null,Ke();else if(r.move)it.cam.move=r.move,delete it.cam.a,delete it.cam.b,Ge=null,Ke(),Ri(!0);else if(r.shape)[it.w,it.h]=r.shape.split("x").map(Number),_r(),Ke();else if(r.do==="va"||r.do==="vb")it.cam[r.do[1]]={...Ge||ac(He)},Ke(),it.cam.a&&it.cam.b&&(Ge=null,He=0,Ri(!0));else if(r.do==="line")it.lines.push({t:it.lines.length?Math.min(zn(it)-1,it.lines[it.lines.length-1].t+2):.4,text:"This wood is strong!",mode:"talk"}),Ke();else if(r.lx!=null)it.lines.splice(r.lx,1),Ke();else if(r.rec!=null)Xx(+r.rec);else if(r.do==="own")it.look={...hc},Ie.dress(it.look),Ke();else for(let o in r)o.startsWith("mode")&&(it.lines[+o.replace(/\D/g,"")].mode=r[o],Ke())},ke("s3t").onclick=n=>{let s=n.target.closest("[data-t]");s&&(es=s.dataset.t,dc())},ke("s3p").onclick=()=>Ri(!vi),ke("s3s").oninput=n=>{vi&&Ri(!1),He=+n.target.value,Ln()},ke("s3x").onclick=lp,ke("s3e").onclick=()=>Jx();let t=new Map,e=null;wn.onpointerdown=n=>{vi&&Ri(!1),wn.setPointerCapture(n.pointerId),t.set(n.pointerId,n),Ge??={...ac(He)};let s=[...t.values()];e={f:{...Ge},x:s.reduce((r,o)=>r+o.clientX,0)/s.length,y:s.reduce((r,o)=>r+o.clientY,0)/s.length,d:s[1]?Math.hypot(s[0].clientX-s[1].clientX,s[0].clientY-s[1].clientY):0}},wn.onpointermove=n=>{if(!t.has(n.pointerId)||!e)return;t.set(n.pointerId,n);let s=[...t.values()],r=s.reduce((a,c)=>a+c.clientX,0)/s.length-e.x,o=s.reduce((a,c)=>a+c.clientY,0)/s.length-e.y;if(s[1]){let a=Math.hypot(s[0].clientX-s[1].clientX,s[0].clientY-s[1].clientY);Ge.h=qt(e.f.h*e.d/Math.max(20,a),22,1400),Ge.y=qt(e.f.y+o*Ge.h/wn.clientHeight,8,240)}else Ge.az=e.f.az-r*.45,Ge.el=qt(e.f.el+o*.3,-6,84);Ln()},wn.onpointerup=wn.onpointercancel=n=>{t.delete(n.pointerId),e=null},wn.onwheel=n=>{n.preventDefault(),Ge??={...ac(He)},Ge.h=qt(Ge.h*Math.exp(n.deltaY*.001),22,1400),Ln()}}async function ap(i,t,e={}){if(!window.VideoEncoder)throw new Error("This browser cannot make MP4 files. Update it and try again.");let n=Math.round(it.w*i/2)*2,s=Math.round(it.h*i/2)*2,r=24,o=Math.round(zn(it)*r),a,c="avc",l=i>1?14e6:8e6;for(let f of["avc1.640028","avc1.4d0028","avc1.42001f"])if((await VideoEncoder.isConfigSupported({codec:f,width:n,height:s,bitrate:l,framerate:r})).supported){a=f;break}a||(c="vp9",a="vp09.00.40.08");let h=null,d=it.lines.filter(f=>wr[f.voice?.id]);if(d.length&&window.AudioEncoder){let f={codec:"mp4a.40.2",sampleRate:48e3,numberOfChannels:2,bitrate:16e4};(await AudioEncoder.isConfigSupported(f).catch(()=>({}))).supported&&(h=f)}let u=window.Mp4Muxer,p=new u.Muxer({target:new u.ArrayBufferTarget,fastStart:"in-memory",video:{codec:c,width:n,height:s,frameRate:r},...h?{audio:{codec:"aac",sampleRate:48e3,numberOfChannels:2}}:{}}),g,x=new VideoEncoder({output:(f,v)=>p.addVideoChunk(f,v),error:f=>g=f});x.configure({codec:a,width:n,height:s,bitrate:l,framerate:r}),Mr=!0;let m=wn.style.cssText;try{en.setPixelRatio(1),en.setSize(n,s,!1),Qe.aspect=n/s,tn=-1,Ge=null;for(let f=0;f<o;f++){let v=it.acts[0]?.do==="chop"&&[2.35,5.25,8.05].some(_=>f/r-_>-.22&&f/r-_<.02),M=v?f/r-Math.max(...[2.35,5.25,8.05].filter(_=>f/r-_>-.22&&f/r-_<.02))>-.12?20:8:1,w=wn;if(M>1){let _=window._fc??=document.createElement("canvas");(_.width!==n||_.height!==s)&&(_.width=n,_.height=s);let A=_.getContext("2d");for(let y=0;y<M;y++)yr(f/r+y/M/60),A.globalAlpha=1/(y+1),A.drawImage(wn,0,0);A.globalAlpha=1,w=_}else yr(f/r);let B=new VideoFrame(w,{timestamp:Math.round(f*1e6/r),duration:Math.round(1e6/r)});for(x.encode(B,{keyFrame:f%48===0}),B.close();x.encodeQueueSize>6&&!g;)await new Promise(_=>setTimeout(_,4));if(g)throw g;await t(f/o)}if(await x.flush(),h){let f=Math.floor(o/r*48e3),v=new OfflineAudioContext(2,f,48e3);for(let B of d){let _=v.createBufferSource();_.buffer=wr[B.voice.id],_.connect(v.destination),_.start(B.t)}let M=await v.startRendering(),w=new AudioEncoder({output:(B,_)=>p.addAudioChunk(B,_),error:B=>g=B});w.configure(h);for(let B=0;B<f;B+=4800){let _=Math.min(4800,f-B),A=new Float32Array(_*2);A.set(M.getChannelData(0).subarray(B,B+_)),A.set(M.getChannelData(1).subarray(B,B+_),_);let y=new AudioData({format:"f32-planar",sampleRate:48e3,numberOfFrames:_,numberOfChannels:2,timestamp:Math.round(B/48e3*1e6),data:A});w.encode(y),y.close()}await w.flush()}return p.finalize(),new Blob([p.target.buffer],{type:"video/mp4"})}finally{Mr=!1,wn.style.cssText=m,_r(),tn=-1,Ln()}}function Jx(){vi&&Ri(!1);let i=Ye.sheetUI("Export 3D video",`<select id="r3" aria-label="Size"><option value="1">1K, ${it.w} \xD7 ${it.h}</option><option value="1.875">Full HD, ${it.w*1.875} \xD7 ${it.h*1.875}</option></select><button class="go" id="m3">Make MP4 video</button><p>${zn(it).toFixed(1)} seconds, 24 fps${it.lines.some(t=>wr[t.voice?.id])?", with his voice":""}. Keep this page open while it works.</p><progress id="p3" max="1" value="0" hidden></progress><div id="err" role="alert"></div>`);ke("m3").onclick=async()=>{let t=ke("m3"),e=ke("p3");t.disabled=!0,e.hidden=!1;try{let n=await ap(+ke("r3").value,o=>(e.value=o,new Promise(a=>setTimeout(a)))),s="flip-motion-3d.mp4";e.hidden=!0,t.hidden=!0;let r=document.createElement("button");r.className="go",r.textContent="Save "+s,r.onclick=async()=>{try{await Ye.give(s,n),Ye.D.close(),Ye.note("Saved.")}catch(o){o?.code!=="declined"&&(ke("err").textContent="It could not be saved here. Open Flip Motion in a browser and try again.")}},i.append(r),r.scrollIntoView()}catch(n){e.hidden=!0,ke("err").textContent=n.message||"The export stopped.",t.disabled=!1}}}var Zx="#s3{position:fixed;inset:0;z-index:5;background:var(--desk);display:grid;grid-template:auto minmax(0,1fr) auto auto minmax(150px,31vh)/minmax(0,1fr)}#s3 .s3h{background:#120d0c;color:#fff;display:flex;align-items:center;gap:6px;padding:4px 6px 4px 2px}#s3 .s3h b{flex:1;font-size:19px;font-weight:850;font-stretch:115%}#s3e{background:var(--red);font-weight:700;height:38px;padding:0 14px}#s3v{position:relative;display:grid;place-items:center;overflow:hidden}#s3v canvas{display:block;touch-action:none;border-radius:4px;box-shadow:0 2px 16px #0005}#s3w8{position:absolute;inset:0;display:grid;place-items:center;font-weight:650;text-align:center;padding:24px}.s3r{display:flex;align-items:center;gap:8px;background:var(--panel);padding:4px 12px 4px 8px;border-top:1px solid var(--line)}.s3r input{flex:1;accent-color:var(--red);height:32px}#s3p{background:var(--red);color:#fff;border-radius:50%;width:44px;padding:0}#s3p svg{fill:currentColor}#s3c{font-size:13px;color:var(--soft);font-variant-numeric:tabular-nums;white-space:nowrap}#s3t{display:flex;background:var(--panel);padding:0 6px 4px;gap:4px}#s3t button{flex:1;padding:0;height:40px;font-weight:650;font-size:15px}#s3t [aria-pressed=true]{background:var(--sel);color:var(--redtext)}#s3b{background:var(--panel);overflow:auto;padding:8px 14px calc(18px + env(safe-area-inset-bottom,0px));display:grid;gap:10px;align-content:start;overscroll-behavior:contain}#s3b h3{margin:4px 0 -4px;font-size:16px;font-weight:750}#s3b p{margin:0;color:var(--soft);font-size:15px}#s3b label{font-weight:600;font-size:15px}#s3b textarea.say{font:16px/1.4 Archivo,Arial,sans-serif;height:auto;min-height:70px;white-space:pre-wrap;resize:vertical}.s3l{display:grid;gap:6px}.s3a{display:flex;align-items:center;border:1.5px solid var(--line);border-radius:9px;padding-left:12px}.s3a b{flex:1;font-weight:650}.s3a span{font-size:14px;color:var(--soft);min-width:44px;text-align:center;font-variant-numeric:tabular-nums}.s3a button{padding:0;min-width:40px}.s3k{display:grid;gap:8px;border-bottom:1px solid var(--line);padding-bottom:12px}.s3c{display:grid;gap:4px}@media(min-width:820px){#s3{grid-template:auto minmax(0,1fr) auto/minmax(0,1fr) 380px}#s3 .s3h{grid-column:1/-1}#s3v{grid-row:2;grid-column:1}.s3r{grid-row:3;grid-column:1}#s3t{grid-row:2;grid-column:2;align-self:start;z-index:1;padding-top:6px}#s3b{grid-row:2/4;grid-column:2;padding-top:60px;border-left:1px solid var(--line)}}";async function jx(i){if(Pi)Pi.hidden=!1;else{let e=document.createElement("style");e.textContent=Zx,document.head.append(e),Pi=document.createElement("section"),Pi.id="s3",Pi.setAttribute("aria-label","3D stage"),Pi.innerHTML=`<div class="s3h"><button id="s3x" aria-label="Back to 2D drawing">${Ye.ic("prev-i")}2D</button><b>3D stage</b><button id="s3e">Export</button></div><div id="s3v"><canvas aria-label="3D scene. Drag to turn, pinch to move closer."></canvas><div id="s3w8" role="status">Building him in 3D</div></div><div class="s3r"><button id="s3p" aria-label="Play">${Ye.ic("play-i")}</button><input type="range" id="s3s" min="0" max="9" step=".01" value="0" aria-label="Time"><span id="s3c"></span></div><div id="s3t">${[["act","Act"],["talk","Talk"],["light","Light"],["cam","Camera"],["look","Look"]].map(([n,s])=>`<button data-t="${n}">${s}</button>`).join("")}</div><div id="s3b"></div>`,document.body.append(Pi),wn=Pi.querySelector("canvas"),new ResizeObserver(()=>{ko&&!Mr&&(_r(),Ln())}).observe(ke("s3v"))}let t=i||Ye.P.s3;if(it=t?{...su(),...JSON.parse(JSON.stringify(t)),look:{...hc,...t.look||{}}}:su(),He=0,tn=-1,Ge=null,dc(),ko)Ie.dress(it.look),Ii.time(it.time,it.lamp);else{await new Promise(e=>setTimeout(e,40));try{await Vx()}catch(e){ke("s3w8").textContent=e.message?.includes("WebGL")?"This phone or browser cannot show 3D here. Try Chrome or Safari.":e.message;return}qx()}ke("s3w8").hidden=!0,_r(),lu(),Ln()}function lp(){vi&&Ri(!1),rp(),Pi.hidden=!0,Ye.render()}Object.assign(window,{FM3:{perform:i=>nc(it,i),open:jx,close:lp,film:ap,script:op,ACTS:Ai,TIMES:ys,get S(){return it},set S(i){it={...su(),...i,look:{...hc,...i.look||{}}},ko&&(Ie.dress(it.look),Ii.time(it.time,it.lamp),tn=-1,He=0,_r(),dc(),Ln())},shot(i,t,e,n){Ge=n||null,en.setPixelRatio(1),en.setSize(t,e,!1),Qe.aspect=t/e,yr(i);let s=wn.toDataURL("image/png");return Ge=null,s},frame(i,t,e,n,s=.96,r=null){Ge=r,en.setPixelRatio(1);let o=en.getSize(new at);(o.x!==e||o.y!==n)&&en.setSize(e,n,!1),Qe.aspect=e/n;let a=window._fc??=document.createElement("canvas");(a.width!==e||a.height!==n)&&(a.width=e,a.height=n);let c=a.getContext("2d");for(let l=0;l<t;l++)yr(i+l/t/60),c.globalAlpha=1/(l+1),c.drawImage(wn,0,0);return c.globalAlpha=1,a.toDataURL("image/jpeg",s)},parts:()=>({girl:Ie,world:Ii,cam:Qe,scene:Di,rig:au,R:en})}});})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/

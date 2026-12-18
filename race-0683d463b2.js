window.paintFiles=["./dragon-hd-5eaf57ae52.glb","./dragon-lite-d50d65cac0.glb","./rexy-livery-7020c6aa07.webp"];(()=>{var Hh=document.querySelector('meta[name="gt-vehicles"]')?.content.split(","),ec=new Map;function Vh(n){if(!Hh||window.assets[n])return Promise.resolve();if(!ec.has(n)){let e=document.createElement("script");e.src=Hh[n];let t=new Promise((i,s)=>{e.onload=()=>window.assets[n]?i():s(new Error("Missing car data")),e.onerror=()=>s(new Error("Network error loading car "+n)),document.head.append(e)}).finally(()=>{ec.delete(n),e.remove()});ec.set(n,t)}return ec.get(n)}var Wh=n=>[[0,1,5,6,7,8,19,20,9,10,11,12,13,14,21,22][n],[3,4,15,16,17,18,23,24][n%8]],qh=n=>Promise.all(Wh(n).map(Vh)),Gh;function Xh(){if(!Hh||Gh)return;Gh=!0;let n=Array.from({length:8},(t,i)=>i+8),e=async()=>{for(;n.length;)await qh(n.shift()).catch(()=>{})};Promise.all([e(),e()]).finally(()=>{Gh=!1})}var ei=[["straight","\u76F4\u9053","\u589E\u538B\u5957\u4EF6",8,4.5],["slow","\u4F4E\u901F\u5F2F","\u9650\u6ED1\u5DEE\u901F\u5668",7,3.6],["fast","\u9AD8\u901F\u5F2F","\u7A7A\u6C14\u52A8\u529B\u5957\u4EF6",7,3.8],["brake","\u5236\u52A8","\u78B3\u9676\u5239\u8F66",8,3.2],["safe","\u7A33\u5B9A","\u53EF\u8C03\u907F\u9707",9,2.8]],Oi=(n,e=n.car)=>ei.map((t,i)=>n.parts?.[e]?.[i]||0);function tc(n,e){if(!e)return n;let t={...n};return ei.forEach(([i,,,s],r)=>{e[r]===1&&(t[i]=Math.min(110,n[i]+s))}),t}function ep(n,e,t){if(n.race||n.report||n.link||!n.owned.includes(e)||!Number.isInteger(t)||!ei[t])return!1;let i=Oi(n,e),s=ei[t][4];return i[t]===1||n.bank<s?!1:(n.bank=Math.round((n.bank-s)*100)/100,i[t]=1,n.parts??={},n.parts[e]=i,!0)}function jh(n){if(!n.parts||!(n.damageTotal>0))return;let e=Math.min(5,1+Math.floor(n.damageTotal/15));for(;(n.impairments||0)<e;){let t=ei.map((r,a)=>a).filter(r=>n.parts[r]===1);if(!t.length)return;let i=(Math.round(n.damageTotal*100)+n.car*11+n.incidents*7)%t.length,s=t[i];n.parts[s]=-1,n.impairments=(n.impairments||0)+1,(n.losses??=[]).push(s)}}function tp(n,e){return e.parts?(jh(e),n.parts??={},n.parts[n.car]=e.parts.slice(),e.losses?.slice()||[]):[]}var kn=[[["\u7ADE\u901F\u84DD","CHU GT","#397bff"],["\u6781\u5730\u98CE\u66B4","POLAR","#f6faff","#0b2251","#2183ff","#fe2341"],["\u8367\u5149\u8109\u51B2","PULSE","#181b22","#b7ff00","#343d50","#effffa"],["\u529B\u9B5496","TURNER 96","#f5f8ff","#092d88","#ec1321","#009849"]],[["\u539F\u5382\u6A59","CHU GT","#ff5921"],["\u7C89\u9F99","ROXY","#ff52a3"],["\u7EFF\u9F99","REXY","#2ddd58"]],[["\u8D5B\u9053\u7EA2","CHU GT","#ed1d32"],["\u610F\u5F0F\u4E09\u8272","TRICOLORE","#cd0921","#faf9ef","#17875b","#ededed"],["\u66DC\u77F3\u91D1","AUREO","#101122","#ebac39","#f6df96","#343b4b"]],[["\u7FE1\u7FE0\u7EFF","CHU GT","#22d6bd"],["\u6C34\u94F6\u7BAD","SILVER","#c7d4df","#12222e","#00fcce","#edffff"],["\u66AE\u8272\u9713\u8679","NEON","#361168","#ff437f","#fa97ee","#45c7fa"]],[["\u51B0\u5DDD\u767D","CHU GT","#e4ebf5"],["\u8D64\u65E5","SUNRISE","#f5f6f1","#e80822","#252d39","#ec142b"],["\u6E7E\u5CB8\u4E4B\u591C","MIDNIGHT","#251166","#23e7ff","#fa2a85","#823eff"]],[["\u6728\u74DC\u6A59","CHU GT","#ffab12"],["\u6D77\u6E7E\u84DD","LAGOON","#60d5ff","#ff5006","#1a2335","#ffffff"],["\u7194\u5CA9","MAGMA","#101821","#ff8110","#ff3409","#f9fffb"]],[["\u7ECF\u5178\u7EA2","CHU GT","#ff3621"],["\u590D\u53E4\u8010\u529B","ENDURO","#f6d410","#191c21","#e5101c","#ffffff"],["\u51B0\u5DDD\u7ADE\u901F","GLACIER","#faffff","#004aba","#35afff","#ef2034"]],[["\u9752\u67E0\u7EFF","CHU GT","#a4ec09"],["\u6BD2\u6DB2","VENOM","#1f2433","#91fe06","#06442d","#ecffca"],["\u7D2B\u7535","VOLT","#6a1fde","#ffad23","#ffa41a","#e8e7ff"]]].map(n=>n.map(([e,t,i,s,r,a])=>({name:e,code:t,color:i,b:s,c:r,d:a}))),on=(n,e)=>Number.isInteger(e)&&kn[n]?.[e]?e:0,Vs=n=>[0,6,10,10][n],mi=(n,e,t)=>!!kn[e]?.[t]&&(t===0||n.unlockedPaint?.[e]?.includes(t)===!0),Vn=(n,e=n.car)=>mi(n,e,n.paints?.[e])?n.paints[e]:0;function $h(n,e,t){return!n.owned.includes(e)||!mi(n,e,t)||n.race||n.report||n.link?!1:(n.paints??={},n.car=e,n.skin=n.paints[e]=t,!0)}var nc=(n,e)=>n+kn.length*on(n,e),Kt=n=>n.no??(n.car===0&&n.skin===3?96:n.car===1&&on(n.car,n.skin)?80:n.id?12+n.id*8:61),ic=n=>kn[n.car][on(n.car,n.skin)];function Kh(n,e,t,i){if(e===0)return on(n,t);let s=Math.imul(i^i>>>16^Math.imul(n+e*13,73244475),2654435761)>>>0;return n===1?1+(s>>>31):s%kn[n].length}var Cr="https://chu-gt-grid-61.royalpatch512.chatgpt.site",np="https://chubohan31-netizen.github.io",Ws=typeof location<"u"&&location.origin===np,us=Ws?np+"/chu-gt/":Cr+"/",Aa=Ws?Cr+"/api/":"/api/";function Yh(n){return!n.shareClaimed||n.shareBonusPaid?!1:(n.bank=Math.round((n.bank+100)*100)/100,n.shareBonusPaid=!0,!0)}function ip(n){if(n.shareClaimed)return null;let e=n.owned.includes(1),t=n.people[7].contract>0,i=(Number(e)+Number(t))*50;return e||n.owned.push(1),t||(n.people[7].contract=5),n.bank=Math.round((n.bank+i)*100)/100,n.shareClaimed=!0,Yh(n),{car:!e,driver:!t,cash:i+100,duplicate:i}}async function sp(){try{if(navigator.clipboard?.writeText)return await navigator.clipboard.writeText(us),!0}catch{}let n=document.createElement("textarea");n.value=us,n.readOnly=!0,n.setAttribute("aria-label","\u6E38\u620F\u5730\u5740"),n.style.cssText="position:fixed;top:0;left:0;opacity:0;font-size:16px;pointer-events:none",document.body.append(n);try{return n.focus({preventScroll:!0}),n.select(),n.setSelectionRange(0,us.length),document.execCommand("copy")===!0}catch{return!1}finally{n.remove()}}var Jh=[25,18,15,12,10,8,0],sc=n=>typeof n=="string"?n.trim().replace(/ +/g," "):"",gi=n=>typeof n=="string"&&/^[\p{L}\p{N} _·-]{1,12}$/u.test(n)&&n===sc(n)&&!!n;function Pr(n=12){return Array.from(crypto.getRandomValues(new Uint8Array(n)),e=>e.toString(16).padStart(2,"0")).join("")}function ds(n){return n.friends??={name:"",token:Pr(24),pending:[],mine:null}}function rp(n,e,t=Pr()){let i=ds(n);i.pending.some(s=>s.id===t)||i.pending.push({id:t,pos:e})}var $p=0,Vu=1,Kp=2;var Wu=1,Yp=2,wi=3,ai=0,Sn=1,kt=2,ss=0,Js=1,Mo=2,qu=3,Xu=4,Jp=5,_s=100,Zp=101,Qp=102,em=103,tm=104,nm=200,im=201,sm=202,rm=203,Dc=204,Fc=205,am=206,om=207,cm=208,lm=209,hm=210,um=211,dm=212,fm=213,pm=214,il=0,sl=1,rl=2,Zs=3,al=4,ol=5,cl=6,ll=7,ju=0,mm=1,gm=2,rs=0,bm=1,xm=2,vm=3,hl=4,_m=5,ym=6,Mm=7,Ru="attached",Sm="detached",$u=300,cr=301,lr=302,ca=303,ul=304,So=306,jn=1e3,qn=1001,Xr=1002,an=1003,dl=1004;var hr=1005;var Wt=1006,la=1007;var Yn=1008;var li=1009,Ku=1010,Yu=1011,ha=1012,fl=1013,Rs=1014,fn=1015,hi=1016,pl=1017,ml=1018,ua=1020,Ju=35902,Zu=35899,Qu=1021,ed=1022,wn=1023,jr=1026,da=1027,gl=1028,bl=1029,td=1030,xl=1031;var vl=1033,wo=33776,To=33777,Eo=33778,Ao=33779,_l=35840,yl=35841,Ml=35842,Sl=35843,wl=36196,Tl=37492,El=37496,Al=37808,Rl=37809,Cl=37810,Pl=37811,Il=37812,Ll=37813,Dl=37814,Fl=37815,kl=37816,Nl=37817,Ul=37818,Ol=37819,Bl=37820,zl=37821,Gl=36492,Hl=36494,Vl=36495,Wl=36283,ql=36284,Xl=36285,jl=36286;var Qs=2300,er=2301,Lc=2302,Cu=2400,Pu=2401,Iu=2402,wm=2500;var nd=0,Ro=1,fa=2,Tm=3200,Em=3201;var id=0,Am=1,as="",Tt="srgb",qt="srgb-linear",Ga="linear",_t="srgb";var Ks=7680;var Lu=519,Rm=512,Cm=513,Pm=514,sd=515,Im=516,Lm=517,Dm=518,Fm=519,kc=35044,pa=35048;var rd="300 es",ri=2e3,Ha=2001;var ji=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},cn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],ap=1234567,Ua=Math.PI/180,tr=180/Math.PI;function Xn(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(cn[n&255]+cn[n>>8&255]+cn[n>>16&255]+cn[n>>24&255]+"-"+cn[e&255]+cn[e>>8&255]+"-"+cn[e>>16&15|64]+cn[e>>24&255]+"-"+cn[t&63|128]+cn[t>>8&255]+"-"+cn[t>>16&255]+cn[t>>24&255]+cn[i&255]+cn[i>>8&255]+cn[i>>16&255]+cn[i>>24&255]).toLowerCase()}function Je(n,e,t){return Math.max(e,Math.min(t,n))}function ad(n,e){return(n%e+e)%e}function ub(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function db(n,e,t){return n!==e?(t-n)/(e-n):0}function Oa(n,e,t){return(1-t)*n+t*e}function fb(n,e,t,i){return Oa(n,e,1-Math.exp(-t*i))}function pb(n,e=1){return e-Math.abs(ad(n,e*2)-e)}function mb(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function gb(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function bb(n,e){return n+Math.floor(Math.random()*(e-n+1))}function xb(n,e){return n+Math.random()*(e-n)}function vb(n){return n*(.5-Math.random())}function _b(n){n!==void 0&&(ap=n);let e=ap+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function yb(n){return n*Ua}function Mb(n){return n*tr}function Sb(n){return(n&n-1)===0&&n!==0}function wb(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function Tb(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Eb(n,e,t,i,s){let r=Math.cos,a=Math.sin,o=r(t/2),c=a(t/2),l=r((e+i)/2),h=a((e+i)/2),u=r((e-i)/2),d=a((e-i)/2),f=r((i-e)/2),g=a((i-e)/2);switch(s){case"XYX":n.set(o*h,c*u,c*d,o*l);break;case"YZY":n.set(c*d,o*h,c*u,o*l);break;case"ZXZ":n.set(c*u,c*d,o*h,o*l);break;case"XZX":n.set(o*h,c*g,c*f,o*l);break;case"YXY":n.set(c*f,o*h,c*g,o*l);break;case"ZYZ":n.set(c*g,c*f,o*h,o*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function si(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function vt(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var od={DEG2RAD:Ua,RAD2DEG:tr,generateUUID:Xn,clamp:Je,euclideanModulo:ad,mapLinear:ub,inverseLerp:db,lerp:Oa,damp:fb,pingpong:pb,smoothstep:mb,smootherstep:gb,randInt:bb,randFloat:xb,randFloatSpread:vb,seededRandom:_b,degToRad:yb,radToDeg:Mb,isPowerOfTwo:Sb,ceilPowerOfTwo:wb,floorPowerOfTwo:Tb,setQuaternionFromProperEuler:Eb,normalize:vt,denormalize:si},de=class n{constructor(e=0,t=0){n.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Je(this.x,e.x,t.x),this.y=Je(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Je(this.x,e,t),this.y=Je(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Je(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Je(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*i-a*s+e.x,this.y=r*s+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},$n=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,a,o){let c=i[s+0],l=i[s+1],h=i[s+2],u=i[s+3],d=r[a+0],f=r[a+1],g=r[a+2],v=r[a+3];if(o===0){e[t+0]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u;return}if(o===1){e[t+0]=d,e[t+1]=f,e[t+2]=g,e[t+3]=v;return}if(u!==v||c!==d||l!==f||h!==g){let m=1-o,p=c*d+l*f+h*g+u*v,S=p>=0?1:-1,b=1-p*p;if(b>Number.EPSILON){let M=Math.sqrt(b),w=Math.atan2(M,p*S);m=Math.sin(m*w)/M,o=Math.sin(o*w)/M}let x=o*S;if(c=c*m+d*x,l=l*m+f*x,h=h*m+g*x,u=u*m+v*x,m===1-o){let M=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=M,l*=M,h*=M,u*=M}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,i,s,r,a){let o=i[s],c=i[s+1],l=i[s+2],h=i[s+3],u=r[a],d=r[a+1],f=r[a+2],g=r[a+3];return e[t]=o*g+h*u+c*f-l*d,e[t+1]=c*g+h*d+l*u-o*f,e[t+2]=l*g+h*f+o*d-c*u,e[t+3]=h*g-o*u-c*d-l*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,c=Math.sin,l=o(i/2),h=o(s/2),u=o(r/2),d=c(i/2),f=c(s/2),g=c(r/2);switch(a){case"XYZ":this._x=d*h*u+l*f*g,this._y=l*f*u-d*h*g,this._z=l*h*g+d*f*u,this._w=l*h*u-d*f*g;break;case"YXZ":this._x=d*h*u+l*f*g,this._y=l*f*u-d*h*g,this._z=l*h*g-d*f*u,this._w=l*h*u+d*f*g;break;case"ZXY":this._x=d*h*u-l*f*g,this._y=l*f*u+d*h*g,this._z=l*h*g+d*f*u,this._w=l*h*u-d*f*g;break;case"ZYX":this._x=d*h*u-l*f*g,this._y=l*f*u+d*h*g,this._z=l*h*g-d*f*u,this._w=l*h*u+d*f*g;break;case"YZX":this._x=d*h*u+l*f*g,this._y=l*f*u+d*h*g,this._z=l*h*g-d*f*u,this._w=l*h*u-d*f*g;break;case"XZY":this._x=d*h*u-l*f*g,this._y=l*f*u-d*h*g,this._z=l*h*g+d*f*u,this._w=l*h*u+d*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],a=t[1],o=t[5],c=t[9],l=t[2],h=t[6],u=t[10],d=i+o+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-c)*f,this._y=(r-l)*f,this._z=(a-s)*f}else if(i>o&&i>u){let f=2*Math.sqrt(1+i-o-u);this._w=(h-c)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+l)/f}else if(o>u){let f=2*Math.sqrt(1+o-i-u);this._w=(r-l)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(c+h)/f}else{let f=2*Math.sqrt(1+u-i-o);this._w=(a-s)/f,this._x=(r+l)/f,this._y=(c+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Je(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=t._x,c=t._y,l=t._z,h=t._w;return this._x=i*h+a*o+s*l-r*c,this._y=s*h+a*c+r*o-i*l,this._z=r*h+a*l+i*c-s*o,this._w=a*h-i*o-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,s=this._y,r=this._z,a=this._w,o=a*e._w+i*e._x+s*e._y+r*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=i,this._y=s,this._z=r,this;let c=1-o*o;if(c<=Number.EPSILON){let f=1-t;return this._w=f*a+t*this._w,this._x=f*i+t*this._x,this._y=f*s+t*this._y,this._z=f*r+t*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,o),u=Math.sin((1-t)*h)/l,d=Math.sin(t*h)/l;return this._w=a*u+this._w*d,this._x=i*u+this._x*d,this._y=s*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},N=class n{constructor(e=0,t=0,i=0){n.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(op.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(op.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,a=e.y,o=e.z,c=e.w,l=2*(a*s-o*i),h=2*(o*t-r*s),u=2*(r*i-a*t);return this.x=t+c*l+a*u-o*h,this.y=i+c*h+o*l-r*u,this.z=s+c*u+r*h-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Je(this.x,e.x,t.x),this.y=Je(this.y,e.y,t.y),this.z=Je(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Je(this.x,e,t),this.y=Je(this.y,e,t),this.z=Je(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Je(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,a=t.x,o=t.y,c=t.z;return this.x=s*c-r*o,this.y=r*a-i*c,this.z=i*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Zh.copy(this).projectOnVector(e),this.sub(Zh)}reflect(e){return this.sub(Zh.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Je(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Zh=new N,op=new $n,Ke=class n{constructor(e,t,i,s,r,a,o,c,l){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,c,l)}set(e,t,i,s,r,a,o,c,l){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=c,h[6]=i,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[3],c=i[6],l=i[1],h=i[4],u=i[7],d=i[2],f=i[5],g=i[8],v=s[0],m=s[3],p=s[6],S=s[1],b=s[4],x=s[7],M=s[2],w=s[5],T=s[8];return r[0]=a*v+o*S+c*M,r[3]=a*m+o*b+c*w,r[6]=a*p+o*x+c*T,r[1]=l*v+h*S+u*M,r[4]=l*m+h*b+u*w,r[7]=l*p+h*x+u*T,r[2]=d*v+f*S+g*M,r[5]=d*m+f*b+g*w,r[8]=d*p+f*x+g*T,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8];return t*a*h-t*o*l-i*r*h+i*o*c+s*r*l-s*a*c}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],u=h*a-o*l,d=o*c-h*r,f=l*r-a*c,g=t*u+i*d+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/g;return e[0]=u*v,e[1]=(s*l-h*i)*v,e[2]=(o*i-s*a)*v,e[3]=d*v,e[4]=(h*t-s*c)*v,e[5]=(s*r-o*t)*v,e[6]=f*v,e[7]=(i*c-l*t)*v,e[8]=(a*t-i*r)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(i*c,i*l,-i*(c*a+l*o)+a+e,-s*l,s*c,-s*(-l*a+c*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(Qh.makeScale(e,t)),this}rotate(e){return this.premultiply(Qh.makeRotation(-e)),this}translate(e,t){return this.premultiply(Qh.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Qh=new Ke;function cd(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function $r(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function km(){let n=$r("canvas");return n.style.display="block",n}var cp={};function Kr(n){n in cp||(cp[n]=!0,console.warn(n))}function Nm(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}var lp=new Ke().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),hp=new Ke().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Ab(){let n={enabled:!0,workingColorSpace:qt,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===_t&&(s.r=Xi(s.r),s.g=Xi(s.g),s.b=Xi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===_t&&(s.r=qr(s.r),s.g=qr(s.g),s.b=qr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===as?Ga:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Kr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Kr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[qt]:{primaries:e,whitePoint:i,transfer:Ga,toXYZ:lp,fromXYZ:hp,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Tt},outputColorSpaceConfig:{drawingBufferColorSpace:Tt}},[Tt]:{primaries:e,whitePoint:i,transfer:_t,toXYZ:lp,fromXYZ:hp,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Tt}}}),n}var st=Ab();function Xi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function qr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Ir,Nc=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Ir===void 0&&(Ir=$r("canvas")),Ir.width=e.width,Ir.height=e.height;let s=Ir.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=Ir}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=$r("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Xi(r[a]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Xi(t[i]/255)*255):t[i]=Xi(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Rb=0,Yr=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Rb++}),this.uuid=Xn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(eu(s[a].image)):r.push(eu(s[a]))}else r=eu(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function eu(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Nc.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Cb=0,tu=new N,Yt=class n extends ji{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=qn,s=qn,r=Wt,a=Yn,o=wn,c=li,l=n.DEFAULT_ANISOTROPY,h=as){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Cb++}),this.uuid=Xn(),this.name="",this.source=new Yr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new de(0,0),this.repeat=new de(1,1),this.center=new de(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ke,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(tu).x}get height(){return this.source.getSize(tu).y}get depth(){return this.source.getSize(tu).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==$u)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case jn:e.x=e.x-Math.floor(e.x);break;case qn:e.x=e.x<0?0:1;break;case Xr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case jn:e.y=e.y-Math.floor(e.y);break;case qn:e.y=e.y<0?0:1;break;case Xr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Yt.DEFAULT_IMAGE=null;Yt.DEFAULT_MAPPING=$u;Yt.DEFAULT_ANISOTROPY=1;var rt=class n{constructor(e=0,t=0,i=0,s=1){n.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*i+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,c=e.elements,l=c[0],h=c[4],u=c[8],d=c[1],f=c[5],g=c[9],v=c[2],m=c[6],p=c[10];if(Math.abs(h-d)<.01&&Math.abs(u-v)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+v)<.1&&Math.abs(g+m)<.1&&Math.abs(l+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let b=(l+1)/2,x=(f+1)/2,M=(p+1)/2,w=(h+d)/4,T=(u+v)/4,E=(g+m)/4;return b>x&&b>M?b<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(b),s=w/i,r=T/i):x>M?x<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(x),i=w/s,r=E/s):M<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(M),i=T/r,s=E/r),this.set(i,s,r,t),this}let S=Math.sqrt((m-g)*(m-g)+(u-v)*(u-v)+(d-h)*(d-h));return Math.abs(S)<.001&&(S=1),this.x=(m-g)/S,this.y=(u-v)/S,this.z=(d-h)/S,this.w=Math.acos((l+f+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Je(this.x,e.x,t.x),this.y=Je(this.y,e.y,t.y),this.z=Je(this.z,e.z,t.z),this.w=Je(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Je(this.x,e,t),this.y=Je(this.y,e,t),this.z=Je(this.z,e,t),this.w=Je(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Je(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Uc=class extends ji{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Wt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new rt(0,0,e,t),this.scissorTest=!1,this.viewport=new rt(0,0,e,t);let s={width:e,height:t,depth:i.depth},r=new Yt(s);this.textures=[];let a=i.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(e={}){let t={minFilter:Wt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Yr(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},vi=class extends Uc{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Va=class extends Yt{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=an,this.minFilter=an,this.wrapR=qn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Oc=class extends Yt{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=an,this.minFilter=an,this.wrapR=qn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var hn=class{constructor(e=new N(1/0,1/0,1/0),t=new N(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(ti.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(ti.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=ti.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,ti):ti.fromBufferAttribute(r,a),ti.applyMatrix4(e.matrixWorld),this.expandByPoint(ti);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),rc.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),rc.copy(i.boundingBox)),rc.applyMatrix4(e.matrixWorld),this.union(rc)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,ti),ti.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ra),ac.subVectors(this.max,Ra),Lr.subVectors(e.a,Ra),Dr.subVectors(e.b,Ra),Fr.subVectors(e.c,Ra),fs.subVectors(Dr,Lr),ps.subVectors(Fr,Dr),qs.subVectors(Lr,Fr);let t=[0,-fs.z,fs.y,0,-ps.z,ps.y,0,-qs.z,qs.y,fs.z,0,-fs.x,ps.z,0,-ps.x,qs.z,0,-qs.x,-fs.y,fs.x,0,-ps.y,ps.x,0,-qs.y,qs.x,0];return!nu(t,Lr,Dr,Fr,ac)||(t=[1,0,0,0,1,0,0,0,1],!nu(t,Lr,Dr,Fr,ac))?!1:(oc.crossVectors(fs,ps),t=[oc.x,oc.y,oc.z],nu(t,Lr,Dr,Fr,ac))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ti).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ti).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Bi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Bi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Bi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Bi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Bi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Bi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Bi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Bi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Bi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Bi=[new N,new N,new N,new N,new N,new N,new N,new N],ti=new N,rc=new hn,Lr=new N,Dr=new N,Fr=new N,fs=new N,ps=new N,qs=new N,Ra=new N,ac=new N,oc=new N,Xs=new N;function nu(n,e,t,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){Xs.fromArray(n,r);let o=s.x*Math.abs(Xs.x)+s.y*Math.abs(Xs.y)+s.z*Math.abs(Xs.z),c=e.dot(Xs),l=t.dot(Xs),h=i.dot(Xs);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}var Pb=new hn,Ca=new N,iu=new N,Rn=class{constructor(e=new N,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):Pb.setFromPoints(e).getCenter(i);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ca.subVectors(e,this.center);let t=Ca.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(Ca,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(iu.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ca.copy(e.center).add(iu)),this.expandByPoint(Ca.copy(e.center).sub(iu))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},zi=new N,su=new N,cc=new N,ms=new N,ru=new N,lc=new N,au=new N,ys=class{constructor(e=new N,t=new N(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,zi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=zi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(zi.copy(this.origin).addScaledVector(this.direction,t),zi.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){su.copy(e).add(t).multiplyScalar(.5),cc.copy(t).sub(e).normalize(),ms.copy(this.origin).sub(su);let r=e.distanceTo(t)*.5,a=-this.direction.dot(cc),o=ms.dot(this.direction),c=-ms.dot(cc),l=ms.lengthSq(),h=Math.abs(1-a*a),u,d,f,g;if(h>0)if(u=a*c-o,d=a*o-c,g=r*h,u>=0)if(d>=-g)if(d<=g){let v=1/h;u*=v,d*=v,f=u*(u+a*d+2*o)+d*(a*u+d+2*c)+l}else d=r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*c)+l;else d=-r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*c)+l;else d<=-g?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+l):d<=g?(u=0,d=Math.min(Math.max(-r,-c),r),f=d*(d+2*c)+l):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+l);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(su).addScaledVector(cc,d),f}intersectSphere(e,t){zi.subVectors(e.center,this.origin);let i=zi.dot(this.direction),s=zi.dot(zi)-i*i,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,c=i+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,a,o,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return l>=0?(i=(e.min.x-d.x)*l,s=(e.max.x-d.x)*l):(i=(e.max.x-d.x)*l,s=(e.min.x-d.x)*l),h>=0?(r=(e.min.y-d.y)*h,a=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,a=(e.min.y-d.y)*h),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(e.min.z-d.z)*u,c=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,c=(e.min.z-d.z)*u),i>c||o>s)||((o>i||i!==i)&&(i=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,zi)!==null}intersectTriangle(e,t,i,s,r){ru.subVectors(t,e),lc.subVectors(i,e),au.crossVectors(ru,lc);let a=this.direction.dot(au),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;ms.subVectors(this.origin,e);let c=o*this.direction.dot(lc.crossVectors(ms,lc));if(c<0)return null;let l=o*this.direction.dot(ru.cross(ms));if(l<0||c+l>a)return null;let h=-o*ms.dot(au);return h<0?null:this.at(h/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},je=class n{constructor(e,t,i,s,r,a,o,c,l,h,u,d,f,g,v,m){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,c,l,h,u,d,f,g,v,m)}set(e,t,i,s,r,a,o,c,l,h,u,d,f,g,v,m){let p=this.elements;return p[0]=e,p[4]=t,p[8]=i,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=c,p[2]=l,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=g,p[11]=v,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,s=1/kr.setFromMatrixColumn(e,0).length(),r=1/kr.setFromMatrixColumn(e,1).length(),a=1/kr.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,a=Math.cos(i),o=Math.sin(i),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let d=a*h,f=a*u,g=o*h,v=o*u;t[0]=c*h,t[4]=-c*u,t[8]=l,t[1]=f+g*l,t[5]=d-v*l,t[9]=-o*c,t[2]=v-d*l,t[6]=g+f*l,t[10]=a*c}else if(e.order==="YXZ"){let d=c*h,f=c*u,g=l*h,v=l*u;t[0]=d+v*o,t[4]=g*o-f,t[8]=a*l,t[1]=a*u,t[5]=a*h,t[9]=-o,t[2]=f*o-g,t[6]=v+d*o,t[10]=a*c}else if(e.order==="ZXY"){let d=c*h,f=c*u,g=l*h,v=l*u;t[0]=d-v*o,t[4]=-a*u,t[8]=g+f*o,t[1]=f+g*o,t[5]=a*h,t[9]=v-d*o,t[2]=-a*l,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){let d=a*h,f=a*u,g=o*h,v=o*u;t[0]=c*h,t[4]=g*l-f,t[8]=d*l+v,t[1]=c*u,t[5]=v*l+d,t[9]=f*l-g,t[2]=-l,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){let d=a*c,f=a*l,g=o*c,v=o*l;t[0]=c*h,t[4]=v-d*u,t[8]=g*u+f,t[1]=u,t[5]=a*h,t[9]=-o*h,t[2]=-l*h,t[6]=f*u+g,t[10]=d-v*u}else if(e.order==="XZY"){let d=a*c,f=a*l,g=o*c,v=o*l;t[0]=c*h,t[4]=-u,t[8]=l*h,t[1]=d*u+v,t[5]=a*h,t[9]=f*u-g,t[2]=g*u-f,t[6]=o*h,t[10]=v*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Ib,e,Lb)}lookAt(e,t,i){let s=this.elements;return Nn.subVectors(e,t),Nn.lengthSq()===0&&(Nn.z=1),Nn.normalize(),gs.crossVectors(i,Nn),gs.lengthSq()===0&&(Math.abs(i.z)===1?Nn.x+=1e-4:Nn.z+=1e-4,Nn.normalize(),gs.crossVectors(i,Nn)),gs.normalize(),hc.crossVectors(Nn,gs),s[0]=gs.x,s[4]=hc.x,s[8]=Nn.x,s[1]=gs.y,s[5]=hc.y,s[9]=Nn.y,s[2]=gs.z,s[6]=hc.z,s[10]=Nn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[4],c=i[8],l=i[12],h=i[1],u=i[5],d=i[9],f=i[13],g=i[2],v=i[6],m=i[10],p=i[14],S=i[3],b=i[7],x=i[11],M=i[15],w=s[0],T=s[4],E=s[8],y=s[12],_=s[1],R=s[5],L=s[9],D=s[13],k=s[2],O=s[6],z=s[10],K=s[14],V=s[3],ee=s[7],se=s[11],fe=s[15];return r[0]=a*w+o*_+c*k+l*V,r[4]=a*T+o*R+c*O+l*ee,r[8]=a*E+o*L+c*z+l*se,r[12]=a*y+o*D+c*K+l*fe,r[1]=h*w+u*_+d*k+f*V,r[5]=h*T+u*R+d*O+f*ee,r[9]=h*E+u*L+d*z+f*se,r[13]=h*y+u*D+d*K+f*fe,r[2]=g*w+v*_+m*k+p*V,r[6]=g*T+v*R+m*O+p*ee,r[10]=g*E+v*L+m*z+p*se,r[14]=g*y+v*D+m*K+p*fe,r[3]=S*w+b*_+x*k+M*V,r[7]=S*T+b*R+x*O+M*ee,r[11]=S*E+b*L+x*z+M*se,r[15]=S*y+b*D+x*K+M*fe,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],a=e[1],o=e[5],c=e[9],l=e[13],h=e[2],u=e[6],d=e[10],f=e[14],g=e[3],v=e[7],m=e[11],p=e[15];return g*(+r*c*u-s*l*u-r*o*d+i*l*d+s*o*f-i*c*f)+v*(+t*c*f-t*l*d+r*a*d-s*a*f+s*l*h-r*c*h)+m*(+t*l*u-t*o*f-r*a*u+i*a*f+r*o*h-i*l*h)+p*(-s*o*h-t*c*u+t*o*d+s*a*u-i*a*d+i*c*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],u=e[9],d=e[10],f=e[11],g=e[12],v=e[13],m=e[14],p=e[15],S=u*m*l-v*d*l+v*c*f-o*m*f-u*c*p+o*d*p,b=g*d*l-h*m*l-g*c*f+a*m*f+h*c*p-a*d*p,x=h*v*l-g*u*l+g*o*f-a*v*f-h*o*p+a*u*p,M=g*u*c-h*v*c-g*o*d+a*v*d+h*o*m-a*u*m,w=t*S+i*b+s*x+r*M;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let T=1/w;return e[0]=S*T,e[1]=(v*d*r-u*m*r-v*s*f+i*m*f+u*s*p-i*d*p)*T,e[2]=(o*m*r-v*c*r+v*s*l-i*m*l-o*s*p+i*c*p)*T,e[3]=(u*c*r-o*d*r-u*s*l+i*d*l+o*s*f-i*c*f)*T,e[4]=b*T,e[5]=(h*m*r-g*d*r+g*s*f-t*m*f-h*s*p+t*d*p)*T,e[6]=(g*c*r-a*m*r-g*s*l+t*m*l+a*s*p-t*c*p)*T,e[7]=(a*d*r-h*c*r+h*s*l-t*d*l-a*s*f+t*c*f)*T,e[8]=x*T,e[9]=(g*u*r-h*v*r-g*i*f+t*v*f+h*i*p-t*u*p)*T,e[10]=(a*v*r-g*o*r+g*i*l-t*v*l-a*i*p+t*o*p)*T,e[11]=(h*o*r-a*u*r-h*i*l+t*u*l+a*i*f-t*o*f)*T,e[12]=M*T,e[13]=(h*v*s-g*u*s+g*i*d-t*v*d-h*i*m+t*u*m)*T,e[14]=(g*o*s-a*v*s-g*i*c+t*v*c+a*i*m-t*o*m)*T,e[15]=(a*u*s-h*o*s+h*i*c-t*u*c-a*i*d+t*o*d)*T,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,a=e.x,o=e.y,c=e.z,l=r*a,h=r*o;return this.set(l*a+i,l*o-s*c,l*c+s*o,0,l*o+s*c,h*o+i,h*c-s*a,0,l*c-s*o,h*c+s*a,r*c*c+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,a){return this.set(1,i,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,a=t._y,o=t._z,c=t._w,l=r+r,h=a+a,u=o+o,d=r*l,f=r*h,g=r*u,v=a*h,m=a*u,p=o*u,S=c*l,b=c*h,x=c*u,M=i.x,w=i.y,T=i.z;return s[0]=(1-(v+p))*M,s[1]=(f+x)*M,s[2]=(g-b)*M,s[3]=0,s[4]=(f-x)*w,s[5]=(1-(d+p))*w,s[6]=(m+S)*w,s[7]=0,s[8]=(g+b)*T,s[9]=(m-S)*T,s[10]=(1-(d+v))*T,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements,r=kr.set(s[0],s[1],s[2]).length(),a=kr.set(s[4],s[5],s[6]).length(),o=kr.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],ni.copy(this);let l=1/r,h=1/a,u=1/o;return ni.elements[0]*=l,ni.elements[1]*=l,ni.elements[2]*=l,ni.elements[4]*=h,ni.elements[5]*=h,ni.elements[6]*=h,ni.elements[8]*=u,ni.elements[9]*=u,ni.elements[10]*=u,t.setFromRotationMatrix(ni),i.x=r,i.y=a,i.z=o,this}makePerspective(e,t,i,s,r,a,o=ri,c=!1){let l=this.elements,h=2*r/(t-e),u=2*r/(i-s),d=(t+e)/(t-e),f=(i+s)/(i-s),g,v;if(c)g=r/(a-r),v=a*r/(a-r);else if(o===ri)g=-(a+r)/(a-r),v=-2*a*r/(a-r);else if(o===Ha)g=-a/(a-r),v=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=u,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=v,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,s,r,a,o=ri,c=!1){let l=this.elements,h=2/(t-e),u=2/(i-s),d=-(t+e)/(t-e),f=-(i+s)/(i-s),g,v;if(c)g=1/(a-r),v=a/(a-r);else if(o===ri)g=-2/(a-r),v=-(a+r)/(a-r);else if(o===Ha)g=-1/(a-r),v=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=u,l[9]=0,l[13]=f,l[2]=0,l[6]=0,l[10]=g,l[14]=v,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},kr=new N,ni=new je,Ib=new N(0,0,0),Lb=new N(1,1,1),gs=new N,hc=new N,Nn=new N,up=new je,dp=new $n,oi=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(Je(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Je(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Je(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Je(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(Je(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-Je(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return up.makeRotationFromQuaternion(e),this.setFromRotationMatrix(up,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return dp.setFromEuler(this),this.setFromQuaternion(dp,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};oi.DEFAULT_ORDER="XYZ";var Jr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Db=0,fp=new N,Nr=new $n,Gi=new je,uc=new N,Pa=new N,Fb=new N,kb=new $n,pp=new N(1,0,0),mp=new N(0,1,0),gp=new N(0,0,1),bp={type:"added"},Nb={type:"removed"},Ur={type:"childadded",child:null},ou={type:"childremoved",child:null},Ft=class n extends ji{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Db++}),this.uuid=Xn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new N,t=new oi,i=new $n,s=new N(1,1,1);function r(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new je},normalMatrix:{value:new Ke}}),this.matrix=new je,this.matrixWorld=new je,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Jr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Nr.setFromAxisAngle(e,t),this.quaternion.multiply(Nr),this}rotateOnWorldAxis(e,t){return Nr.setFromAxisAngle(e,t),this.quaternion.premultiply(Nr),this}rotateX(e){return this.rotateOnAxis(pp,e)}rotateY(e){return this.rotateOnAxis(mp,e)}rotateZ(e){return this.rotateOnAxis(gp,e)}translateOnAxis(e,t){return fp.copy(e).applyQuaternion(this.quaternion),this.position.add(fp.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(pp,e)}translateY(e){return this.translateOnAxis(mp,e)}translateZ(e){return this.translateOnAxis(gp,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Gi.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?uc.copy(e):uc.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Pa.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Gi.lookAt(Pa,uc,this.up):Gi.lookAt(uc,Pa,this.up),this.quaternion.setFromRotationMatrix(Gi),s&&(Gi.extractRotation(s.matrixWorld),Nr.setFromRotationMatrix(Gi),this.quaternion.premultiply(Nr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(bp),Ur.child=e,this.dispatchEvent(Ur),Ur.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Nb),ou.child=e,this.dispatchEvent(ou),ou.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Gi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Gi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Gi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(bp),Ur.child=e,this.dispatchEvent(Ur),Ur.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Pa,e,Fb),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Pa,kb,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(e.shapes,u)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(e.materials,this.material[c]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(e.animations,c))}}if(t){let o=a(e.geometries),c=a(e.materials),l=a(e.textures),h=a(e.images),u=a(e.shapes),d=a(e.skeletons),f=a(e.animations),g=a(e.nodes);o.length>0&&(i.geometries=o),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),f.length>0&&(i.animations=f),g.length>0&&(i.nodes=g)}return i.object=s,i;function a(o){let c=[];for(let l in o){let h=o[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}};Ft.DEFAULT_UP=new N(0,1,0);Ft.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ft.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ii=new N,Hi=new N,cu=new N,Vi=new N,Or=new N,Br=new N,xp=new N,lu=new N,hu=new N,uu=new N,du=new rt,fu=new rt,pu=new rt,vs=class n{constructor(e=new N,t=new N,i=new N){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),ii.subVectors(e,t),s.cross(ii);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){ii.subVectors(s,t),Hi.subVectors(i,t),cu.subVectors(e,t);let a=ii.dot(ii),o=ii.dot(Hi),c=ii.dot(cu),l=Hi.dot(Hi),h=Hi.dot(cu),u=a*l-o*o;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(l*c-o*h)*d,g=(a*h-o*c)*d;return r.set(1-f-g,g,f)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,Vi)===null?!1:Vi.x>=0&&Vi.y>=0&&Vi.x+Vi.y<=1}static getInterpolation(e,t,i,s,r,a,o,c){return this.getBarycoord(e,t,i,s,Vi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Vi.x),c.addScaledVector(a,Vi.y),c.addScaledVector(o,Vi.z),c)}static getInterpolatedAttribute(e,t,i,s,r,a){return du.setScalar(0),fu.setScalar(0),pu.setScalar(0),du.fromBufferAttribute(e,t),fu.fromBufferAttribute(e,i),pu.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(du,r.x),a.addScaledVector(fu,r.y),a.addScaledVector(pu,r.z),a}static isFrontFacing(e,t,i,s){return ii.subVectors(i,t),Hi.subVectors(e,t),ii.cross(Hi).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ii.subVectors(this.c,this.b),Hi.subVectors(this.a,this.b),ii.cross(Hi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,a,o;Or.subVectors(s,i),Br.subVectors(r,i),lu.subVectors(e,i);let c=Or.dot(lu),l=Br.dot(lu);if(c<=0&&l<=0)return t.copy(i);hu.subVectors(e,s);let h=Or.dot(hu),u=Br.dot(hu);if(h>=0&&u<=h)return t.copy(s);let d=c*u-h*l;if(d<=0&&c>=0&&h<=0)return a=c/(c-h),t.copy(i).addScaledVector(Or,a);uu.subVectors(e,r);let f=Or.dot(uu),g=Br.dot(uu);if(g>=0&&f<=g)return t.copy(r);let v=f*l-c*g;if(v<=0&&l>=0&&g<=0)return o=l/(l-g),t.copy(i).addScaledVector(Br,o);let m=h*g-f*u;if(m<=0&&u-h>=0&&f-g>=0)return xp.subVectors(r,s),o=(u-h)/(u-h+(f-g)),t.copy(s).addScaledVector(xp,o);let p=1/(m+v+d);return a=v*p,o=d*p,t.copy(i).addScaledVector(Or,a).addScaledVector(Br,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Um={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},bs={h:0,s:0,l:0},dc={h:0,s:0,l:0};function mu(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var De=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Tt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,st.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=st.workingColorSpace){return this.r=e,this.g=t,this.b=i,st.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=st.workingColorSpace){if(e=ad(e,1),t=Je(t,0,1),i=Je(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,a=2*i-r;this.r=mu(a,r,e+1/3),this.g=mu(a,r,e),this.b=mu(a,r,e-1/3)}return st.colorSpaceToWorking(this,s),this}setStyle(e,t=Tt){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Tt){let i=Um[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Xi(e.r),this.g=Xi(e.g),this.b=Xi(e.b),this}copyLinearToSRGB(e){return this.r=qr(e.r),this.g=qr(e.g),this.b=qr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Tt){return st.workingToColorSpace(ln.copy(this),e),Math.round(Je(ln.r*255,0,255))*65536+Math.round(Je(ln.g*255,0,255))*256+Math.round(Je(ln.b*255,0,255))}getHexString(e=Tt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=st.workingColorSpace){st.workingToColorSpace(ln.copy(this),t);let i=ln.r,s=ln.g,r=ln.b,a=Math.max(i,s,r),o=Math.min(i,s,r),c,l,h=(o+a)/2;if(o===a)c=0,l=0;else{let u=a-o;switch(l=h<=.5?u/(a+o):u/(2-a-o),a){case i:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-i)/u+2;break;case r:c=(i-s)/u+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=st.workingColorSpace){return st.workingToColorSpace(ln.copy(this),t),e.r=ln.r,e.g=ln.g,e.b=ln.b,e}getStyle(e=Tt){st.workingToColorSpace(ln.copy(this),e);let t=ln.r,i=ln.g,s=ln.b;return e!==Tt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(bs),this.setHSL(bs.h+e,bs.s+t,bs.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(bs),e.getHSL(dc);let i=Oa(bs.h,dc.h,t),s=Oa(bs.s,dc.s,t),r=Oa(bs.l,dc.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ln=new De;De.NAMES=Um;var Ub=0,Cn=class extends ji{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Ub++}),this.uuid=Xn(),this.name="",this.type="Material",this.blending=Js,this.side=ai,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Dc,this.blendDst=Fc,this.blendEquation=_s,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new De(0,0,0),this.blendAlpha=0,this.depthFunc=Zs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Lu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ks,this.stencilZFail=Ks,this.stencilZPass=Ks,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Js&&(i.blending=this.blending),this.side!==ai&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Dc&&(i.blendSrc=this.blendSrc),this.blendDst!==Fc&&(i.blendDst=this.blendDst),this.blendEquation!==_s&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Zs&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Lu&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ks&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Ks&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Ks&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Rt=class extends Cn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new De(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new oi,this.combine=ju,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},qi=Ob();function Ob(){let n=new ArrayBuffer(4),e=new Float32Array(n),t=new Uint32Array(n),i=new Uint32Array(512),s=new Uint32Array(512);for(let c=0;c<256;++c){let l=c-127;l<-27?(i[c]=0,i[c|256]=32768,s[c]=24,s[c|256]=24):l<-14?(i[c]=1024>>-l-14,i[c|256]=1024>>-l-14|32768,s[c]=-l-1,s[c|256]=-l-1):l<=15?(i[c]=l+15<<10,i[c|256]=l+15<<10|32768,s[c]=13,s[c|256]=13):l<128?(i[c]=31744,i[c|256]=64512,s[c]=24,s[c|256]=24):(i[c]=31744,i[c|256]=64512,s[c]=13,s[c|256]=13)}let r=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let c=1;c<1024;++c){let l=c<<13,h=0;for(;(l&8388608)===0;)l<<=1,h-=8388608;l&=-8388609,h+=947912704,r[c]=l|h}for(let c=1024;c<2048;++c)r[c]=939524096+(c-1024<<13);for(let c=1;c<31;++c)a[c]=c<<23;a[31]=1199570944,a[32]=2147483648;for(let c=33;c<63;++c)a[c]=2147483648+(c-32<<23);a[63]=3347054592;for(let c=1;c<64;++c)c!==32&&(o[c]=1024);return{floatView:e,uint32View:t,baseTable:i,shiftTable:s,mantissaTable:r,exponentTable:a,offsetTable:o}}function Bb(n){Math.abs(n)>65504&&console.warn("THREE.DataUtils.toHalfFloat(): Value out of range."),n=Je(n,-65504,65504),qi.floatView[0]=n;let e=qi.uint32View[0],t=e>>23&511;return qi.baseTable[t]+((e&8388607)>>qi.shiftTable[t])}function zb(n){let e=n>>10;return qi.uint32View[0]=qi.mantissaTable[qi.offsetTable[e]+(n&1023)]+qi.exponentTable[e],qi.floatView[0]}var Ms=class{static toHalfFloat(e){return Bb(e)}static fromHalfFloat(e){return zb(e)}},Xt=new N,fc=new de,Gb=0,Pt=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Gb++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=kc,this.updateRanges=[],this.gpuType=fn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)fc.fromBufferAttribute(this,t),fc.applyMatrix3(e),this.setXY(t,fc.x,fc.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Xt.fromBufferAttribute(this,t),Xt.applyMatrix3(e),this.setXYZ(t,Xt.x,Xt.y,Xt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Xt.fromBufferAttribute(this,t),Xt.applyMatrix4(e),this.setXYZ(t,Xt.x,Xt.y,Xt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Xt.fromBufferAttribute(this,t),Xt.applyNormalMatrix(e),this.setXYZ(t,Xt.x,Xt.y,Xt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Xt.fromBufferAttribute(this,t),Xt.transformDirection(e),this.setXYZ(t,Xt.x,Xt.y,Xt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=si(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=vt(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=si(t,this.array)),t}setX(e,t){return this.normalized&&(t=vt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=si(t,this.array)),t}setY(e,t){return this.normalized&&(t=vt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=si(t,this.array)),t}setZ(e,t){return this.normalized&&(t=vt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=si(t,this.array)),t}setW(e,t){return this.normalized&&(t=vt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=vt(t,this.array),i=vt(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=vt(t,this.array),i=vt(i,this.array),s=vt(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=vt(t,this.array),i=vt(i,this.array),s=vt(s,this.array),r=vt(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==kc&&(e.usage=this.usage),e}};var Wa=class extends Pt{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var qa=class extends Pt{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var Qe=class extends Pt{constructor(e,t,i){super(new Float32Array(e),t,i)}},Hb=0,Wn=new je,gu=new Ft,zr=new N,Un=new hn,Ia=new hn,nn=new N,gt=class n extends ji{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Hb++}),this.uuid=Xn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(cd(e)?qa:Wa)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Ke().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Wn.makeRotationFromQuaternion(e),this.applyMatrix4(Wn),this}rotateX(e){return Wn.makeRotationX(e),this.applyMatrix4(Wn),this}rotateY(e){return Wn.makeRotationY(e),this.applyMatrix4(Wn),this}rotateZ(e){return Wn.makeRotationZ(e),this.applyMatrix4(Wn),this}translate(e,t,i){return Wn.makeTranslation(e,t,i),this.applyMatrix4(Wn),this}scale(e,t,i){return Wn.makeScale(e,t,i),this.applyMatrix4(Wn),this}lookAt(e){return gu.lookAt(e),gu.updateMatrix(),this.applyMatrix4(gu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(zr).negate(),this.translate(zr.x,zr.y,zr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Qe(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new hn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new N(-1/0,-1/0,-1/0),new N(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];Un.setFromBufferAttribute(r),this.morphTargetsRelative?(nn.addVectors(this.boundingBox.min,Un.min),this.boundingBox.expandByPoint(nn),nn.addVectors(this.boundingBox.max,Un.max),this.boundingBox.expandByPoint(nn)):(this.boundingBox.expandByPoint(Un.min),this.boundingBox.expandByPoint(Un.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Rn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new N,1/0);return}if(e){let i=this.boundingSphere.center;if(Un.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Ia.setFromBufferAttribute(o),this.morphTargetsRelative?(nn.addVectors(Un.min,Ia.min),Un.expandByPoint(nn),nn.addVectors(Un.max,Ia.max),Un.expandByPoint(nn)):(Un.expandByPoint(Ia.min),Un.expandByPoint(Ia.max))}Un.getCenter(i);let s=0;for(let r=0,a=e.count;r<a;r++)nn.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(nn));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)nn.fromBufferAttribute(o,l),c&&(zr.fromBufferAttribute(e,l),nn.add(zr)),s=Math.max(s,i.distanceToSquared(nn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Pt(new Float32Array(4*i.count),4));let a=this.getAttribute("tangent"),o=[],c=[];for(let E=0;E<i.count;E++)o[E]=new N,c[E]=new N;let l=new N,h=new N,u=new N,d=new de,f=new de,g=new de,v=new N,m=new N;function p(E,y,_){l.fromBufferAttribute(i,E),h.fromBufferAttribute(i,y),u.fromBufferAttribute(i,_),d.fromBufferAttribute(r,E),f.fromBufferAttribute(r,y),g.fromBufferAttribute(r,_),h.sub(l),u.sub(l),f.sub(d),g.sub(d);let R=1/(f.x*g.y-g.x*f.y);isFinite(R)&&(v.copy(h).multiplyScalar(g.y).addScaledVector(u,-f.y).multiplyScalar(R),m.copy(u).multiplyScalar(f.x).addScaledVector(h,-g.x).multiplyScalar(R),o[E].add(v),o[y].add(v),o[_].add(v),c[E].add(m),c[y].add(m),c[_].add(m))}let S=this.groups;S.length===0&&(S=[{start:0,count:e.count}]);for(let E=0,y=S.length;E<y;++E){let _=S[E],R=_.start,L=_.count;for(let D=R,k=R+L;D<k;D+=3)p(e.getX(D+0),e.getX(D+1),e.getX(D+2))}let b=new N,x=new N,M=new N,w=new N;function T(E){M.fromBufferAttribute(s,E),w.copy(M);let y=o[E];b.copy(y),b.sub(M.multiplyScalar(M.dot(y))).normalize(),x.crossVectors(w,y);let R=x.dot(c[E])<0?-1:1;a.setXYZW(E,b.x,b.y,b.z,R)}for(let E=0,y=S.length;E<y;++E){let _=S[E],R=_.start,L=_.count;for(let D=R,k=R+L;D<k;D+=3)T(e.getX(D+0)),T(e.getX(D+1)),T(e.getX(D+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Pt(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let d=0,f=i.count;d<f;d++)i.setXYZ(d,0,0,0);let s=new N,r=new N,a=new N,o=new N,c=new N,l=new N,h=new N,u=new N;if(e)for(let d=0,f=e.count;d<f;d+=3){let g=e.getX(d+0),v=e.getX(d+1),m=e.getX(d+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,v),a.fromBufferAttribute(t,m),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(i,g),c.fromBufferAttribute(i,v),l.fromBufferAttribute(i,m),o.add(h),c.add(h),l.add(h),i.setXYZ(g,o.x,o.y,o.z),i.setXYZ(v,c.x,c.y,c.z),i.setXYZ(m,l.x,l.y,l.z)}else for(let d=0,f=t.count;d<f;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)nn.fromBufferAttribute(e,t),nn.normalize(),e.setXYZ(t,nn.x,nn.y,nn.z)}toNonIndexed(){function e(o,c){let l=o.array,h=o.itemSize,u=o.normalized,d=new l.constructor(c.length*h),f=0,g=0;for(let v=0,m=c.length;v<m;v++){o.isInterleavedBufferAttribute?f=c[v]*o.data.stride+o.offset:f=c[v]*h;for(let p=0;p<h;p++)d[g++]=l[f++]}return new Pt(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let o in s){let c=s[o],l=e(c,i);t.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let h=0,u=l.length;h<u;h++){let d=l[h],f=e(d,i);c.push(f)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let c in i){let l=i[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,d=l.length;u<d;u++){let f=l[u];h.push(f.toJSON(e.data))}h.length>0&&(s[c]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let s=e.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(t))}let r=e.morphAttributes;for(let l in r){let h=[],u=r[l];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let l=0,h=a.length;l<h;l++){let u=a[l];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},vp=new je,js=new ys,pc=new Rn,_p=new N,mc=new N,gc=new N,bc=new N,bu=new N,xc=new N,yp=new N,vc=new N,ht=class extends Ft{constructor(e=new gt,t=new Rt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){xc.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=o[c],u=r[c];h!==0&&(bu.fromBufferAttribute(u,e),a?xc.addScaledVector(bu,h):xc.addScaledVector(bu.sub(t),h))}t.add(xc)}return t}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),pc.copy(i.boundingSphere),pc.applyMatrix4(r),js.copy(e.ray).recast(e.near),!(pc.containsPoint(js.origin)===!1&&(js.intersectSphere(pc,_p)===null||js.origin.distanceToSquared(_p)>(e.far-e.near)**2))&&(vp.copy(r).invert(),js.copy(e.ray).applyMatrix4(vp),!(i.boundingBox!==null&&js.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,js)))}_computeIntersections(e,t,i){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,v=d.length;g<v;g++){let m=d[g],p=a[m.materialIndex],S=Math.max(m.start,f.start),b=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let x=S,M=b;x<M;x+=3){let w=o.getX(x),T=o.getX(x+1),E=o.getX(x+2);s=_c(this,p,e,i,l,h,u,w,T,E),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,f.start),v=Math.min(o.count,f.start+f.count);for(let m=g,p=v;m<p;m+=3){let S=o.getX(m),b=o.getX(m+1),x=o.getX(m+2);s=_c(this,a,e,i,l,h,u,S,b,x),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let g=0,v=d.length;g<v;g++){let m=d[g],p=a[m.materialIndex],S=Math.max(m.start,f.start),b=Math.min(c.count,Math.min(m.start+m.count,f.start+f.count));for(let x=S,M=b;x<M;x+=3){let w=x,T=x+1,E=x+2;s=_c(this,p,e,i,l,h,u,w,T,E),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,f.start),v=Math.min(c.count,f.start+f.count);for(let m=g,p=v;m<p;m+=3){let S=m,b=m+1,x=m+2;s=_c(this,a,e,i,l,h,u,S,b,x),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function Vb(n,e,t,i,s,r,a,o){let c;if(e.side===Sn?c=i.intersectTriangle(a,r,s,!0,o):c=i.intersectTriangle(s,r,a,e.side===ai,o),c===null)return null;vc.copy(o),vc.applyMatrix4(n.matrixWorld);let l=t.ray.origin.distanceTo(vc);return l<t.near||l>t.far?null:{distance:l,point:vc.clone(),object:n}}function _c(n,e,t,i,s,r,a,o,c,l){n.getVertexPosition(o,mc),n.getVertexPosition(c,gc),n.getVertexPosition(l,bc);let h=Vb(n,e,t,i,mc,gc,bc,yp);if(h){let u=new N;vs.getBarycoord(yp,mc,gc,bc,u),s&&(h.uv=vs.getInterpolatedAttribute(s,o,c,l,u,new de)),r&&(h.uv1=vs.getInterpolatedAttribute(r,o,c,l,u,new de)),a&&(h.normal=vs.getInterpolatedAttribute(a,o,c,l,u,new N),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:c,c:l,normal:new N,materialIndex:0};vs.getNormal(mc,gc,bc,d.normal),h.face=d,h.barycoord=u}return h}var Kn=class n extends gt{constructor(e=1,t=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],h=[],u=[],d=0,f=0;g("z","y","x",-1,-1,i,t,e,a,r,0),g("z","y","x",1,-1,i,t,-e,a,r,1),g("x","z","y",1,1,e,i,t,s,a,2),g("x","z","y",1,-1,e,i,-t,s,a,3),g("x","y","z",1,-1,e,t,i,s,r,4),g("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(c),this.setAttribute("position",new Qe(l,3)),this.setAttribute("normal",new Qe(h,3)),this.setAttribute("uv",new Qe(u,2));function g(v,m,p,S,b,x,M,w,T,E,y){let _=x/T,R=M/E,L=x/2,D=M/2,k=w/2,O=T+1,z=E+1,K=0,V=0,ee=new N;for(let se=0;se<z;se++){let fe=se*R-D;for(let Fe=0;Fe<O;Fe++){let ze=Fe*_-L;ee[v]=ze*S,ee[m]=fe*b,ee[p]=k,l.push(ee.x,ee.y,ee.z),ee[v]=0,ee[m]=0,ee[p]=w>0?1:-1,h.push(ee.x,ee.y,ee.z),u.push(Fe/T),u.push(1-se/E),K+=1}}for(let se=0;se<E;se++)for(let fe=0;fe<T;fe++){let Fe=d+fe+O*se,ze=d+fe+O*(se+1),$e=d+(fe+1)+O*(se+1),Ne=d+(fe+1)+O*se;c.push(Fe,ze,Ne),c.push(ze,$e,Ne),V+=6}o.addGroup(f,V,y),f+=V,d+=K}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function ur(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone():Array.isArray(s)?e[t][i]=s.slice():e[t][i]=s}}return e}function pn(n){let e={};for(let t=0;t<n.length;t++){let i=ur(n[t]);for(let s in i)e[s]=i[s]}return e}function Wb(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function ld(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:st.workingColorSpace}var Om={clone:ur,merge:pn},qb=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Xb=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,yn=class extends Cn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=qb,this.fragmentShader=Xb,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ur(e.uniforms),this.uniformsGroups=Wb(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},Xa=class extends Ft{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new je,this.projectionMatrix=new je,this.projectionMatrixInverse=new je,this.coordinateSystem=ri,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},xs=new N,Mp=new de,Sp=new de,Vt=class extends Xa{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=tr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Ua*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return tr*2*Math.atan(Math.tan(Ua*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){xs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(xs.x,xs.y).multiplyScalar(-e/xs.z),xs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(xs.x,xs.y).multiplyScalar(-e/xs.z)}getViewSize(e,t){return this.getViewBounds(e,Mp,Sp),t.subVectors(Sp,Mp)}setViewOffset(e,t,i,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Ua*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,t-=a.offsetY*i/l,s*=a.width/c,i*=a.height/l}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Gr=-90,Hr=1,Bc=class extends Ft{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Vt(Gr,Hr,e,t);s.layers=this.layers,this.add(s);let r=new Vt(Gr,Hr,e,t);r.layers=this.layers,this.add(r);let a=new Vt(Gr,Hr,e,t);a.layers=this.layers,this.add(a);let o=new Vt(Gr,Hr,e,t);o.layers=this.layers,this.add(o);let c=new Vt(Gr,Hr,e,t);c.layers=this.layers,this.add(c);let l=new Vt(Gr,Hr,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,a,o,c]=t;for(let l of t)this.remove(l);if(e===ri)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Ha)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let v=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,s),e.render(t,r),e.setRenderTarget(i,1,s),e.render(t,a),e.setRenderTarget(i,2,s),e.render(t,o),e.setRenderTarget(i,3,s),e.render(t,c),e.setRenderTarget(i,4,s),e.render(t,l),i.texture.generateMipmaps=v,e.setRenderTarget(i,5,s),e.render(t,h),e.setRenderTarget(u,d,f),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},ja=class extends Yt{constructor(e=[],t=cr,i,s,r,a,o,c,l,h){super(e,t,i,s,r,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},zc=class extends vi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new ja(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Kn(5,5,5),r=new yn({name:"CubemapFromEquirect",uniforms:ur(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Sn,blending:ss});r.uniforms.tEquirect.value=t;let a=new ht(s,r),o=t.minFilter;return t.minFilter===Yn&&(t.minFilter=Wt),new Bc(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,s);e.setRenderTarget(r)}},ft=class extends Ft{constructor(){super(),this.isGroup=!0,this.type="Group"}},jb={type:"move"},Zr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ft,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ft,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new N,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new N),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ft,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new N,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new N),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(let v of e.hand.values()){let m=t.getJointPose(v,i),p=this._getHandJoint(l,v);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,g=.005;l.inputState.pinching&&d>f+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&d<=f-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(jb)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new ft;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}};var $a=class n{constructor(e,t=1,i=1e3){this.isFog=!0,this.name="",this.color=new De(e),this.near=t,this.far=i}clone(){return new n(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Ss=class extends Ft{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new oi,this.environmentIntensity=1,this.environmentRotation=new oi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},Qr=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=kc,this.updateRanges=[],this.version=0,this.uuid=Xn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[i+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Xn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(t,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Xn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},_n=new N,ea=class n{constructor(e,t,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)_n.fromBufferAttribute(this,t),_n.applyMatrix4(e),this.setXYZ(t,_n.x,_n.y,_n.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)_n.fromBufferAttribute(this,t),_n.applyNormalMatrix(e),this.setXYZ(t,_n.x,_n.y,_n.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)_n.fromBufferAttribute(this,t),_n.transformDirection(e),this.setXYZ(t,_n.x,_n.y,_n.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=si(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=vt(i,this.array)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=vt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=vt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=vt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=vt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=si(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=si(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=si(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=si(t,this.array)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=vt(t,this.array),i=vt(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=vt(t,this.array),i=vt(i,this.array),s=vt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=vt(t,this.array),i=vt(i,this.array),s=vt(s,this.array),r=vt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Pt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new n(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}};var wp=new N,Tp=new rt,Ep=new rt,$b=new N,Ap=new je,yc=new N,xu=new Rn,Rp=new je,vu=new ys,Ka=class extends ht{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Ru,this.bindMatrix=new je,this.bindMatrixInverse=new je,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new hn),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,yc),this.boundingBox.expandByPoint(yc)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Rn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,yc),this.boundingSphere.expandByPoint(yc)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let i=this.material,s=this.matrixWorld;i!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),xu.copy(this.boundingSphere),xu.applyMatrix4(s),e.ray.intersectsSphere(xu)!==!1&&(Rp.copy(s).invert(),vu.copy(e.ray).applyMatrix4(Rp),!(this.boundingBox!==null&&vu.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,vu)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new rt,t=this.geometry.attributes.skinWeight;for(let i=0,s=t.count;i<s;i++){e.fromBufferAttribute(t,i);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(i,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Ru?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Sm?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let i=this.skeleton,s=this.geometry;Tp.fromBufferAttribute(s.attributes.skinIndex,e),Ep.fromBufferAttribute(s.attributes.skinWeight,e),wp.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){let a=Ep.getComponent(r);if(a!==0){let o=Tp.getComponent(r);Ap.multiplyMatrices(i.bones[o].matrixWorld,i.boneInverses[o]),t.addScaledVector($b.copy(wp).applyMatrix4(Ap),a)}}return t.applyMatrix4(this.bindMatrixInverse)}},ta=class extends Ft{constructor(){super(),this.isBone=!0,this.type="Bone"}},ws=class extends Yt{constructor(e=null,t=1,i=1,s,r,a,o,c,l=an,h=an,u,d){super(null,a,o,c,l,h,s,r,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Cp=new je,Kb=new je,Ya=class n{constructor(e=[],t=[]){this.uuid=Xn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let i=0,s=this.bones.length;i<s;i++)this.boneInverses.push(new je)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let i=new je;this.bones[e]&&i.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(i)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&i.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&(i.parent&&i.parent.isBone?(i.matrix.copy(i.parent.matrixWorld).invert(),i.matrix.multiply(i.matrixWorld)):i.matrix.copy(i.matrixWorld),i.matrix.decompose(i.position,i.quaternion,i.scale))}}update(){let e=this.bones,t=this.boneInverses,i=this.boneMatrices,s=this.boneTexture;for(let r=0,a=e.length;r<a;r++){let o=e[r]?e[r].matrixWorld:Kb;Cp.multiplyMatrices(o,t[r]),Cp.toArray(i,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new n(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let i=new ws(t,e,e,wn,fn);return i.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=i,this}getBoneByName(e){for(let t=0,i=this.bones.length;t<i;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let i=0,s=e.bones.length;i<s;i++){let r=e.bones[i],a=t[r];a===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),a=new ta),this.bones.push(a),this.boneInverses.push(new je().fromArray(e.boneInverses[i]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,i=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let a=t[s];e.bones.push(a.uuid);let o=i[s];e.boneInverses.push(o.toArray())}return e}},Ts=class extends Pt{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Vr=new je,Pp=new je,Mc=[],Ip=new hn,Yb=new je,La=new ht,Da=new Rn,Ja=class extends ht{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Ts(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,Yb)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new hn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Vr),Ip.copy(e.boundingBox).applyMatrix4(Vr),this.boundingBox.union(Ip)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Rn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Vr),Da.copy(e.boundingSphere).applyMatrix4(Vr),this.boundingSphere.union(Da)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,a=e*r+1;for(let o=0;o<i.length;o++)i[o]=s[a+o]}raycast(e,t){let i=this.matrixWorld,s=this.count;if(La.geometry=this.geometry,La.material=this.material,La.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Da.copy(this.boundingSphere),Da.applyMatrix4(i),e.ray.intersectsSphere(Da)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Vr),Pp.multiplyMatrices(i,Vr),La.matrixWorld=Pp,La.raycast(e,Mc);for(let a=0,o=Mc.length;a<o;a++){let c=Mc[a];c.instanceId=r,c.object=this,t.push(c)}Mc.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Ts(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new ws(new Float32Array(s*this.count),s,this.count,gl,fn));let r=this.morphTexture.source.data.data,a=0;for(let l=0;l<i.length;l++)a+=i[l];let o=this.geometry.morphTargetsRelative?1:1-a,c=s*e;r[c]=o,r.set(i,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},_u=new N,Jb=new N,Zb=new Ke,bi=class{constructor(e=new N(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=_u.subVectors(i,t).cross(Jb.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(_u),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(i,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||Zb.getNormalMatrix(e),s=this.coplanarPoint(_u).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},$s=new Rn,Qb=new de(.5,.5),Sc=new N,na=class{constructor(e=new bi,t=new bi,i=new bi,s=new bi,r=new bi,a=new bi){this.planes=[e,t,i,s,r,a]}set(e,t,i,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=ri,i=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],c=r[2],l=r[3],h=r[4],u=r[5],d=r[6],f=r[7],g=r[8],v=r[9],m=r[10],p=r[11],S=r[12],b=r[13],x=r[14],M=r[15];if(s[0].setComponents(l-a,f-h,p-g,M-S).normalize(),s[1].setComponents(l+a,f+h,p+g,M+S).normalize(),s[2].setComponents(l+o,f+u,p+v,M+b).normalize(),s[3].setComponents(l-o,f-u,p-v,M-b).normalize(),i)s[4].setComponents(c,d,m,x).normalize(),s[5].setComponents(l-c,f-d,p-m,M-x).normalize();else if(s[4].setComponents(l-c,f-d,p-m,M-x).normalize(),t===ri)s[5].setComponents(l+c,f+d,p+m,M+x).normalize();else if(t===Ha)s[5].setComponents(c,d,m,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),$s.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),$s.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere($s)}intersectsSprite(e){$s.center.set(0,0,0);let t=Qb.distanceTo(e.center);return $s.radius=.7071067811865476+t,$s.applyMatrix4(e.matrixWorld),this.intersectsSphere($s)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(Sc.x=s.normal.x>0?e.max.x:e.min.x,Sc.y=s.normal.y>0?e.max.y:e.min.y,Sc.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Sc)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var _i=class extends Cn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new De(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Gc=new N,Hc=new N,Lp=new je,Fa=new ys,wc=new Rn,yu=new N,Dp=new N,nr=class extends Ft{constructor(e=new gt,t=new _i){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[0];for(let s=1,r=t.count;s<r;s++)Gc.fromBufferAttribute(t,s-1),Hc.fromBufferAttribute(t,s),i[s]=i[s-1],i[s]+=Gc.distanceTo(Hc);e.setAttribute("lineDistance",new Qe(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),wc.copy(i.boundingSphere),wc.applyMatrix4(s),wc.radius+=r,e.ray.intersectsSphere(wc)===!1)return;Lp.copy(s).invert(),Fa.copy(e.ray).applyMatrix4(Lp);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=this.isLineSegments?2:1,h=i.index,d=i.attributes.position;if(h!==null){let f=Math.max(0,a.start),g=Math.min(h.count,a.start+a.count);for(let v=f,m=g-1;v<m;v+=l){let p=h.getX(v),S=h.getX(v+1),b=Tc(this,e,Fa,c,p,S,v);b&&t.push(b)}if(this.isLineLoop){let v=h.getX(g-1),m=h.getX(f),p=Tc(this,e,Fa,c,v,m,g-1);p&&t.push(p)}}else{let f=Math.max(0,a.start),g=Math.min(d.count,a.start+a.count);for(let v=f,m=g-1;v<m;v+=l){let p=Tc(this,e,Fa,c,v,v+1,v);p&&t.push(p)}if(this.isLineLoop){let v=Tc(this,e,Fa,c,g-1,f,g-1);v&&t.push(v)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Tc(n,e,t,i,s,r,a){let o=n.geometry.attributes.position;if(Gc.fromBufferAttribute(o,s),Hc.fromBufferAttribute(o,r),t.distanceSqToSegment(Gc,Hc,yu,Dp)>i)return;yu.applyMatrix4(n.matrixWorld);let l=e.ray.origin.distanceTo(yu);if(!(l<e.near||l>e.far))return{distance:l,point:Dp.clone().applyMatrix4(n.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:n}}var Fp=new N,kp=new N,$i=class extends nr{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[];for(let s=0,r=t.count;s<r;s+=2)Fp.fromBufferAttribute(t,s),kp.fromBufferAttribute(t,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+Fp.distanceTo(kp);e.setAttribute("lineDistance",new Qe(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Za=class extends nr{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},ia=class extends Cn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new De(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Np=new je,Du=new ys,Ec=new Rn,Ac=new N,Ki=class extends Ft{constructor(e=new gt,t=new ia){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Ec.copy(i.boundingSphere),Ec.applyMatrix4(s),Ec.radius+=r,e.ray.intersectsSphere(Ec)===!1)return;Np.copy(s).invert(),Du.copy(e.ray).applyMatrix4(Np);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=i.index,u=i.attributes.position;if(l!==null){let d=Math.max(0,a.start),f=Math.min(l.count,a.start+a.count);for(let g=d,v=f;g<v;g++){let m=l.getX(g);Ac.fromBufferAttribute(u,m),Up(Ac,m,c,s,e,t,this)}}else{let d=Math.max(0,a.start),f=Math.min(u.count,a.start+a.count);for(let g=d,v=f;g<v;g++)Ac.fromBufferAttribute(u,g),Up(Ac,g,c,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Up(n,e,t,i,s,r,a){let o=Du.distanceSqToPoint(n);if(o<t){let c=new N;Du.closestPointToPoint(n,c),c.applyMatrix4(i);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var Yi=class extends Yt{constructor(e,t,i,s,r,a,o,c,l){super(e,t,i,s,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},Qa=class extends Yt{constructor(e,t,i=Rs,s,r,a,o=an,c=an,l,h=jr,u=1){if(h!==jr&&h!==da)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:u};super(d,s,r,a,o,c,h,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Yr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},eo=class extends Yt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var sa=class n extends gt{constructor(e=1,t=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:s},t=Math.max(3,t);let r=[],a=[],o=[],c=[],l=new N,h=new de;a.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let u=0,d=3;u<=t;u++,d+=3){let f=i+u/t*s;l.x=e*Math.cos(f),l.y=e*Math.sin(f),a.push(l.x,l.y,l.z),o.push(0,0,1),h.x=(a[d]/e+1)/2,h.y=(a[d+1]/e+1)/2,c.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Qe(a,3)),this.setAttribute("normal",new Qe(o,3)),this.setAttribute("uv",new Qe(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Es=class n extends gt{constructor(e=1,t=1,i=1,s=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],f=[],g=0,v=[],m=i/2,p=0;S(),a===!1&&(e>0&&b(!0),t>0&&b(!1)),this.setIndex(h),this.setAttribute("position",new Qe(u,3)),this.setAttribute("normal",new Qe(d,3)),this.setAttribute("uv",new Qe(f,2));function S(){let x=new N,M=new N,w=0,T=(t-e)/i;for(let E=0;E<=r;E++){let y=[],_=E/r,R=_*(t-e)+e;for(let L=0;L<=s;L++){let D=L/s,k=D*c+o,O=Math.sin(k),z=Math.cos(k);M.x=R*O,M.y=-_*i+m,M.z=R*z,u.push(M.x,M.y,M.z),x.set(O,T,z).normalize(),d.push(x.x,x.y,x.z),f.push(D,1-_),y.push(g++)}v.push(y)}for(let E=0;E<s;E++)for(let y=0;y<r;y++){let _=v[y][E],R=v[y+1][E],L=v[y+1][E+1],D=v[y][E+1];(e>0||y!==0)&&(h.push(_,R,D),w+=3),(t>0||y!==r-1)&&(h.push(R,L,D),w+=3)}l.addGroup(p,w,0),p+=w}function b(x){let M=g,w=new de,T=new N,E=0,y=x===!0?e:t,_=x===!0?1:-1;for(let L=1;L<=s;L++)u.push(0,m*_,0),d.push(0,_,0),f.push(.5,.5),g++;let R=g;for(let L=0;L<=s;L++){let k=L/s*c+o,O=Math.cos(k),z=Math.sin(k);T.x=y*z,T.y=m*_,T.z=y*O,u.push(T.x,T.y,T.z),d.push(0,_,0),w.x=O*.5+.5,w.y=z*.5*_+.5,f.push(w.x,w.y),g++}for(let L=0;L<s;L++){let D=M+L,k=R+L;x===!0?h.push(k,k+1,D):h.push(k+1,k,D),E+=3}l.addGroup(p,E,x===!0?1:2),p+=E}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var On=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)i=this.getPoint(a/e),r+=i.distanceTo(s),t.push(r),s=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let i=this.getLengths(),s=0,r=i.length,a;t?a=t:a=e*i[r-1];let o=0,c=r-1,l;for(;o<=c;)if(s=Math.floor(o+(c-o)/2),l=i[s]-a,l<0)o=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,i[s]===a)return s/(r-1);let h=i[s],d=i[s+1]-h,f=(a-h)/d;return(s+f)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),c=t||(a.isVector2?new de:new N);return c.copy(o).sub(a).normalize(),c}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){let i=new N,s=[],r=[],a=[],o=new N,c=new je;for(let f=0;f<=e;f++){let g=f/e;s[f]=this.getTangentAt(g,new N)}r[0]=new N,a[0]=new N;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=l&&(l=h,i.set(1,0,0)),u<=l&&(l=u,i.set(0,1,0)),d<=l&&i.set(0,0,1),o.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos(Je(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(c.makeRotationAxis(o,g))}a[f].crossVectors(s[f],r[f])}if(t===!0){let f=Math.acos(Je(r[0].dot(r[e]),-1,1));f/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(f=-f);for(let g=1;g<=e;g++)r[g].applyMatrix4(c.makeRotationAxis(s[g],f*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},ra=class extends On{constructor(e=0,t=0,i=1,s=1,r=0,a=Math.PI*2,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=c}getPoint(e,t=new de){let i=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,c=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=c-this.aX,f=l-this.aY;c=d*h-f*u+this.aX,l=d*u+f*h+this.aY}return i.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Vc=class extends ra{constructor(e,t,i,s,r,a){super(e,t,i,i,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function hd(){let n=0,e=0,t=0,i=0;function s(r,a,o,c){n=r,e=o,t=-3*r+3*a-2*o-c,i=2*r-2*a+o+c}return{initCatmullRom:function(r,a,o,c,l){s(a,o,l*(o-r),l*(c-a))},initNonuniformCatmullRom:function(r,a,o,c,l,h,u){let d=(a-r)/l-(o-r)/(l+h)+(o-a)/h,f=(o-a)/h-(c-a)/(h+u)+(c-o)/u;d*=h,f*=h,s(a,o,d,f)},calc:function(r){let a=r*r,o=a*r;return n+e*r+t*a+i*o}}}var Rc=new N,Mu=new hd,Su=new hd,wu=new hd,Ji=class extends On{constructor(e=[],t=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=s}getPoint(e,t=new N){let i=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:c===0&&o===r-1&&(o=r-2,c=1);let l,h;this.closed||o>0?l=s[(o-1)%r]:(Rc.subVectors(s[0],s[1]).add(s[0]),l=Rc);let u=s[o%r],d=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(Rc.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Rc),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,g=Math.pow(l.distanceToSquared(u),f),v=Math.pow(u.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(h),f);v<1e-4&&(v=1),g<1e-4&&(g=v),m<1e-4&&(m=v),Mu.initNonuniformCatmullRom(l.x,u.x,d.x,h.x,g,v,m),Su.initNonuniformCatmullRom(l.y,u.y,d.y,h.y,g,v,m),wu.initNonuniformCatmullRom(l.z,u.z,d.z,h.z,g,v,m)}else this.curveType==="catmullrom"&&(Mu.initCatmullRom(l.x,u.x,d.x,h.x,this.tension),Su.initCatmullRom(l.y,u.y,d.y,h.y,this.tension),wu.initCatmullRom(l.z,u.z,d.z,h.z,this.tension));return i.set(Mu.calc(c),Su.calc(c),wu.calc(c)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new N().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Op(n,e,t,i,s){let r=(i-e)*.5,a=(s-t)*.5,o=n*n,c=n*o;return(2*t-2*i+r+a)*c+(-3*t+3*i-2*r-a)*o+r*n+t}function ex(n,e){let t=1-n;return t*t*e}function tx(n,e){return 2*(1-n)*n*e}function nx(n,e){return n*n*e}function Ba(n,e,t,i){return ex(n,e)+tx(n,t)+nx(n,i)}function ix(n,e){let t=1-n;return t*t*t*e}function sx(n,e){let t=1-n;return 3*t*t*n*e}function rx(n,e){return 3*(1-n)*n*n*e}function ax(n,e){return n*n*n*e}function za(n,e,t,i,s){return ix(n,e)+sx(n,t)+rx(n,i)+ax(n,s)}var to=class extends On{constructor(e=new de,t=new de,i=new de,s=new de){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new de){let i=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(za(e,s.x,r.x,a.x,o.x),za(e,s.y,r.y,a.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Wc=class extends On{constructor(e=new N,t=new N,i=new N,s=new N){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new N){let i=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(za(e,s.x,r.x,a.x,o.x),za(e,s.y,r.y,a.y,o.y),za(e,s.z,r.z,a.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},no=class extends On{constructor(e=new de,t=new de){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new de){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new de){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},qc=class extends On{constructor(e=new N,t=new N){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new N){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new N){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},io=class extends On{constructor(e=new de,t=new de,i=new de){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new de){let i=t,s=this.v0,r=this.v1,a=this.v2;return i.set(Ba(e,s.x,r.x,a.x),Ba(e,s.y,r.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},so=class extends On{constructor(e=new N,t=new N,i=new N){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new N){let i=t,s=this.v0,r=this.v1,a=this.v2;return i.set(Ba(e,s.x,r.x,a.x),Ba(e,s.y,r.y,a.y),Ba(e,s.z,r.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ro=class extends On{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new de){let i=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,c=s[a===0?a:a-1],l=s[a],h=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return i.set(Op(o,c.x,l.x,h.x,u.x),Op(o,c.y,l.y,h.y,u.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new de().fromArray(s))}return this}},Xc=Object.freeze({__proto__:null,ArcCurve:Vc,CatmullRomCurve3:Ji,CubicBezierCurve:to,CubicBezierCurve3:Wc,EllipseCurve:ra,LineCurve:no,LineCurve3:qc,QuadraticBezierCurve:io,QuadraticBezierCurve3:so,SplineCurve:ro}),jc=class extends On{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Xc[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let a=s[r]-i,o=this.curves[r],c=o.getLength(),l=c===0?0:1-a/c;return o.getPointAt(l,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,s=this.curves.length;i<s;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,c=a.getPoints(o);for(let l=0;l<c.length;l++){let h=c[l];i&&i.equals(h)||(t.push(h),i=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(new Xc[s.type]().fromJSON(s))}return this}},ao=class extends jc{constructor(e){super(),this.type="Path",this.currentPoint=new de,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new no(this.currentPoint.clone(),new de(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,s){let r=new io(this.currentPoint.clone(),new de(e,t),new de(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(e,t,i,s,r,a){let o=new to(this.currentPoint.clone(),new de(e,t),new de(i,s),new de(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new ro(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,s,r,a){let o=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+o,t+c,i,s,r,a),this}absarc(e,t,i,s,r,a){return this.absellipse(e,t,i,i,s,r,a),this}ellipse(e,t,i,s,r,a,o,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+l,t+h,i,s,r,a,o,c),this}absellipse(e,t,i,s,r,a,o,c){let l=new ra(e,t,i,s,r,a,o,c);if(this.curves.length>0){let u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},aa=class extends ao{constructor(e){super(e),this.uuid=Xn(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,s=this.holes.length;i<s;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(new ao().fromJSON(s))}return this}};function ox(n,e,t=2){let i=e&&e.length,s=i?e[0]*t:n.length,r=Bm(n,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,c,l;if(i&&(r=dx(n,e,r,t)),n.length>80*t){o=1/0,c=1/0;let h=-1/0,u=-1/0;for(let d=t;d<s;d+=t){let f=n[d],g=n[d+1];f<o&&(o=f),g<c&&(c=g),f>h&&(h=f),g>u&&(u=g)}l=Math.max(h-o,u-c),l=l!==0?32767/l:0}return oo(r,a,t,o,c,l,0),a}function Bm(n,e,t,i,s){let r;if(s===Sx(n,e,t,i)>0)for(let a=e;a<t;a+=i)r=Bp(a/i|0,n[a],n[a+1],r);else for(let a=t-i;a>=e;a-=i)r=Bp(a/i|0,n[a],n[a+1],r);return r&&oa(r,r.next)&&(lo(r),r=r.next),r}function ir(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(oa(t,t.next)||zt(t.prev,t,t.next)===0)){if(lo(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function oo(n,e,t,i,s,r,a){if(!n)return;!a&&r&&bx(n,i,s,r);let o=n;for(;n.prev!==n.next;){let c=n.prev,l=n.next;if(r?lx(n,i,s,r):cx(n)){e.push(c.i,n.i,l.i),lo(n),n=l.next,o=l.next;continue}if(n=l,n===o){a?a===1?(n=hx(ir(n),e),oo(n,e,t,i,s,r,2)):a===2&&ux(n,e,t,i,s,r):oo(ir(n),e,t,i,s,r,1);break}}}function cx(n){let e=n.prev,t=n,i=n.next;if(zt(e,t,i)>=0)return!1;let s=e.x,r=t.x,a=i.x,o=e.y,c=t.y,l=i.y,h=Math.min(s,r,a),u=Math.min(o,c,l),d=Math.max(s,r,a),f=Math.max(o,c,l),g=i.next;for(;g!==e;){if(g.x>=h&&g.x<=d&&g.y>=u&&g.y<=f&&Na(s,o,r,c,a,l,g.x,g.y)&&zt(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function lx(n,e,t,i){let s=n.prev,r=n,a=n.next;if(zt(s,r,a)>=0)return!1;let o=s.x,c=r.x,l=a.x,h=s.y,u=r.y,d=a.y,f=Math.min(o,c,l),g=Math.min(h,u,d),v=Math.max(o,c,l),m=Math.max(h,u,d),p=Fu(f,g,e,t,i),S=Fu(v,m,e,t,i),b=n.prevZ,x=n.nextZ;for(;b&&b.z>=p&&x&&x.z<=S;){if(b.x>=f&&b.x<=v&&b.y>=g&&b.y<=m&&b!==s&&b!==a&&Na(o,h,c,u,l,d,b.x,b.y)&&zt(b.prev,b,b.next)>=0||(b=b.prevZ,x.x>=f&&x.x<=v&&x.y>=g&&x.y<=m&&x!==s&&x!==a&&Na(o,h,c,u,l,d,x.x,x.y)&&zt(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;b&&b.z>=p;){if(b.x>=f&&b.x<=v&&b.y>=g&&b.y<=m&&b!==s&&b!==a&&Na(o,h,c,u,l,d,b.x,b.y)&&zt(b.prev,b,b.next)>=0)return!1;b=b.prevZ}for(;x&&x.z<=S;){if(x.x>=f&&x.x<=v&&x.y>=g&&x.y<=m&&x!==s&&x!==a&&Na(o,h,c,u,l,d,x.x,x.y)&&zt(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function hx(n,e){let t=n;do{let i=t.prev,s=t.next.next;!oa(i,s)&&Gm(i,t,t.next,s)&&co(i,s)&&co(s,i)&&(e.push(i.i,t.i,s.i),lo(t),lo(t.next),t=n=s),t=t.next}while(t!==n);return ir(t)}function ux(n,e,t,i,s,r){let a=n;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&_x(a,o)){let c=Hm(a,o);a=ir(a,a.next),c=ir(c,c.next),oo(a,e,t,i,s,r,0),oo(c,e,t,i,s,r,0);return}o=o.next}a=a.next}while(a!==n)}function dx(n,e,t,i){let s=[];for(let r=0,a=e.length;r<a;r++){let o=e[r]*i,c=r<a-1?e[r+1]*i:n.length,l=Bm(n,o,c,i,!1);l===l.next&&(l.steiner=!0),s.push(vx(l))}s.sort(fx);for(let r=0;r<s.length;r++)t=px(s[r],t);return t}function fx(n,e){let t=n.x-e.x;if(t===0&&(t=n.y-e.y,t===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=i-s}return t}function px(n,e){let t=mx(n,e);if(!t)return e;let i=Hm(t,n);return ir(i,i.next),ir(t,t.next)}function mx(n,e){let t=e,i=n.x,s=n.y,r=-1/0,a;if(oa(n,t))return t;do{if(oa(n,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let u=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=i&&u>r&&(r=u,a=t.x<t.next.x?t:t.next,u===i))return a}t=t.next}while(t!==e);if(!a)return null;let o=a,c=a.x,l=a.y,h=1/0;t=a;do{if(i>=t.x&&t.x>=c&&i!==t.x&&zm(s<l?i:r,s,c,l,s<l?r:i,s,t.x,t.y)){let u=Math.abs(s-t.y)/(i-t.x);co(t,n)&&(u<h||u===h&&(t.x>a.x||t.x===a.x&&gx(a,t)))&&(a=t,h=u)}t=t.next}while(t!==o);return a}function gx(n,e){return zt(n.prev,n,e.prev)<0&&zt(e.next,n,n.next)<0}function bx(n,e,t,i){let s=n;do s.z===0&&(s.z=Fu(s.x,s.y,e,t,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,xx(s)}function xx(n){let e,t=1;do{let i=n,s;n=null;let r=null;for(e=0;i;){e++;let a=i,o=0;for(let l=0;l<t&&(o++,a=a.nextZ,!!a);l++);let c=t;for(;o>0||c>0&&a;)o!==0&&(c===0||!a||i.z<=a.z)?(s=i,i=i.nextZ,o--):(s=a,a=a.nextZ,c--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=a}r.nextZ=null,t*=2}while(e>1);return n}function Fu(n,e,t,i,s){return n=(n-t)*s|0,e=(e-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function vx(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function zm(n,e,t,i,s,r,a,o){return(s-a)*(e-o)>=(n-a)*(r-o)&&(n-a)*(i-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(i-o)}function Na(n,e,t,i,s,r,a,o){return!(n===a&&e===o)&&zm(n,e,t,i,s,r,a,o)}function _x(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!yx(n,e)&&(co(n,e)&&co(e,n)&&Mx(n,e)&&(zt(n.prev,n,e.prev)||zt(n,e.prev,e))||oa(n,e)&&zt(n.prev,n,n.next)>0&&zt(e.prev,e,e.next)>0)}function zt(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function oa(n,e){return n.x===e.x&&n.y===e.y}function Gm(n,e,t,i){let s=Pc(zt(n,e,t)),r=Pc(zt(n,e,i)),a=Pc(zt(t,i,n)),o=Pc(zt(t,i,e));return!!(s!==r&&a!==o||s===0&&Cc(n,t,e)||r===0&&Cc(n,i,e)||a===0&&Cc(t,n,i)||o===0&&Cc(t,e,i))}function Cc(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function Pc(n){return n>0?1:n<0?-1:0}function yx(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&Gm(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function co(n,e){return zt(n.prev,n,n.next)<0?zt(n,e,n.next)>=0&&zt(n,n.prev,e)>=0:zt(n,e,n.prev)<0||zt(n,n.next,e)<0}function Mx(n,e){let t=n,i=!1,s=(n.x+e.x)/2,r=(n.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function Hm(n,e){let t=ku(n.i,n.x,n.y),i=ku(e.i,e.x,e.y),s=n.next,r=e.prev;return n.next=e,e.prev=n,t.next=s,s.prev=t,i.next=t,t.prev=i,r.next=i,i.prev=r,i}function Bp(n,e,t,i){let s=ku(n,e,t);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function lo(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function ku(n,e,t){return{i:n,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Sx(n,e,t,i){let s=0;for(let r=e,a=t-i;r<t;r+=i)s+=(n[a]-n[r])*(n[r+1]+n[a+1]),a=r;return s}var Nu=class{static triangulate(e,t,i=2){return ox(e,t,i)}},Ys=class n{static area(e){let t=e.length,i=0;for(let s=t-1,r=0;r<t;s=r++)i+=e[s].x*e[r].y-e[r].x*e[s].y;return i*.5}static isClockWise(e){return n.area(e)<0}static triangulateShape(e,t){let i=[],s=[],r=[];zp(e),Gp(i,e);let a=e.length;t.forEach(zp);for(let c=0;c<t.length;c++)s.push(a),a+=t[c].length,Gp(i,t[c]);let o=Nu.triangulate(i,s);for(let c=0;c<o.length;c+=3)r.push(o.slice(c,c+3));return r}};function zp(n){let e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function Gp(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}var ho=class n extends gt{constructor(e=new aa([new de(.5,.5),new de(-.5,.5),new de(-.5,-.5),new de(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let i=this,s=[],r=[];for(let o=0,c=e.length;o<c;o++){let l=e[o];a(l)}this.setAttribute("position",new Qe(s,3)),this.setAttribute("uv",new Qe(r,2)),this.computeVertexNormals();function a(o){let c=[],l=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:f-.1,v=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,p=t.extrudePath,S=t.UVGenerator!==void 0?t.UVGenerator:wx,b,x=!1,M,w,T,E;p&&(b=p.getSpacedPoints(h),x=!0,d=!1,M=p.computeFrenetFrames(h,!1),w=new N,T=new N,E=new N),d||(m=0,f=0,g=0,v=0);let y=o.extractPoints(l),_=y.shape,R=y.holes;if(!Ys.isClockWise(_)){_=_.reverse();for(let ie=0,Z=R.length;ie<Z;ie++){let J=R[ie];Ys.isClockWise(J)&&(R[ie]=J.reverse())}}function D(ie){let J=10000000000000001e-36,Y=ie[0];for(let pe=1;pe<=ie.length;pe++){let re=pe%ie.length,me=ie[re],qe=me.x-Y.x,We=me.y-Y.y,I=qe*qe+We*We,A=Math.max(Math.abs(me.x),Math.abs(me.y),Math.abs(Y.x),Math.abs(Y.y)),H=J*A*A;if(I<=H){ie.splice(re,1),pe--;continue}Y=me}}D(_),R.forEach(D);let k=R.length,O=_;for(let ie=0;ie<k;ie++){let Z=R[ie];_=_.concat(Z)}function z(ie,Z,J){return Z||console.error("THREE.ExtrudeGeometry: vec does not exist"),ie.clone().addScaledVector(Z,J)}let K=_.length;function V(ie,Z,J){let Y,pe,re,me=ie.x-Z.x,qe=ie.y-Z.y,We=J.x-ie.x,I=J.y-ie.y,A=me*me+qe*qe,H=me*I-qe*We;if(Math.abs(H)>Number.EPSILON){let X=Math.sqrt(A),ne=Math.sqrt(We*We+I*I),$=Z.x-qe/X,Le=Z.y+me/X,ue=J.x-I/ne,Ce=J.y+We/ne,Pe=((ue-$)*I-(Ce-Le)*We)/(me*I-qe*We);Y=$+me*Pe-ie.x,pe=Le+qe*Pe-ie.y;let ae=Y*Y+pe*pe;if(ae<=2)return new de(Y,pe);re=Math.sqrt(ae/2)}else{let X=!1;me>Number.EPSILON?We>Number.EPSILON&&(X=!0):me<-Number.EPSILON?We<-Number.EPSILON&&(X=!0):Math.sign(qe)===Math.sign(I)&&(X=!0),X?(Y=-qe,pe=me,re=Math.sqrt(A)):(Y=me,pe=qe,re=Math.sqrt(A/2))}return new de(Y/re,pe/re)}let ee=[];for(let ie=0,Z=O.length,J=Z-1,Y=ie+1;ie<Z;ie++,J++,Y++)J===Z&&(J=0),Y===Z&&(Y=0),ee[ie]=V(O[ie],O[J],O[Y]);let se=[],fe,Fe=ee.concat();for(let ie=0,Z=k;ie<Z;ie++){let J=R[ie];fe=[];for(let Y=0,pe=J.length,re=pe-1,me=Y+1;Y<pe;Y++,re++,me++)re===pe&&(re=0),me===pe&&(me=0),fe[Y]=V(J[Y],J[re],J[me]);se.push(fe),Fe=Fe.concat(fe)}let ze;if(m===0)ze=Ys.triangulateShape(O,R);else{let ie=[],Z=[];for(let J=0;J<m;J++){let Y=J/m,pe=f*Math.cos(Y*Math.PI/2),re=g*Math.sin(Y*Math.PI/2)+v;for(let me=0,qe=O.length;me<qe;me++){let We=z(O[me],ee[me],re);Ue(We.x,We.y,-pe),Y===0&&ie.push(We)}for(let me=0,qe=k;me<qe;me++){let We=R[me];fe=se[me];let I=[];for(let A=0,H=We.length;A<H;A++){let X=z(We[A],fe[A],re);Ue(X.x,X.y,-pe),Y===0&&I.push(X)}Y===0&&Z.push(I)}}ze=Ys.triangulateShape(ie,Z)}let $e=ze.length,Ne=g+v;for(let ie=0;ie<K;ie++){let Z=d?z(_[ie],Fe[ie],Ne):_[ie];x?(T.copy(M.normals[0]).multiplyScalar(Z.x),w.copy(M.binormals[0]).multiplyScalar(Z.y),E.copy(b[0]).add(T).add(w),Ue(E.x,E.y,E.z)):Ue(Z.x,Z.y,0)}for(let ie=1;ie<=h;ie++)for(let Z=0;Z<K;Z++){let J=d?z(_[Z],Fe[Z],Ne):_[Z];x?(T.copy(M.normals[ie]).multiplyScalar(J.x),w.copy(M.binormals[ie]).multiplyScalar(J.y),E.copy(b[ie]).add(T).add(w),Ue(E.x,E.y,E.z)):Ue(J.x,J.y,u/h*ie)}for(let ie=m-1;ie>=0;ie--){let Z=ie/m,J=f*Math.cos(Z*Math.PI/2),Y=g*Math.sin(Z*Math.PI/2)+v;for(let pe=0,re=O.length;pe<re;pe++){let me=z(O[pe],ee[pe],Y);Ue(me.x,me.y,u+J)}for(let pe=0,re=R.length;pe<re;pe++){let me=R[pe];fe=se[pe];for(let qe=0,We=me.length;qe<We;qe++){let I=z(me[qe],fe[qe],Y);x?Ue(I.x,I.y+b[h-1].y,b[h-1].x+J):Ue(I.x,I.y,u+J)}}}j(),te();function j(){let ie=s.length/3;if(d){let Z=0,J=K*Z;for(let Y=0;Y<$e;Y++){let pe=ze[Y];Re(pe[2]+J,pe[1]+J,pe[0]+J)}Z=h+m*2,J=K*Z;for(let Y=0;Y<$e;Y++){let pe=ze[Y];Re(pe[0]+J,pe[1]+J,pe[2]+J)}}else{for(let Z=0;Z<$e;Z++){let J=ze[Z];Re(J[2],J[1],J[0])}for(let Z=0;Z<$e;Z++){let J=ze[Z];Re(J[0]+K*h,J[1]+K*h,J[2]+K*h)}}i.addGroup(ie,s.length/3-ie,0)}function te(){let ie=s.length/3,Z=0;Se(O,Z),Z+=O.length;for(let J=0,Y=R.length;J<Y;J++){let pe=R[J];Se(pe,Z),Z+=pe.length}i.addGroup(ie,s.length/3-ie,1)}function Se(ie,Z){let J=ie.length;for(;--J>=0;){let Y=J,pe=J-1;pe<0&&(pe=ie.length-1);for(let re=0,me=h+m*2;re<me;re++){let qe=K*re,We=K*(re+1),I=Z+Y+qe,A=Z+pe+qe,H=Z+pe+We,X=Z+Y+We;nt(I,A,H,X)}}}function Ue(ie,Z,J){c.push(ie),c.push(Z),c.push(J)}function Re(ie,Z,J){Et(ie),Et(Z),Et(J);let Y=s.length/3,pe=S.generateTopUV(i,s,Y-3,Y-2,Y-1);F(pe[0]),F(pe[1]),F(pe[2])}function nt(ie,Z,J,Y){Et(ie),Et(Z),Et(Y),Et(Z),Et(J),Et(Y);let pe=s.length/3,re=S.generateSideWallUV(i,s,pe-6,pe-3,pe-2,pe-1);F(re[0]),F(re[1]),F(re[3]),F(re[1]),F(re[2]),F(re[3])}function Et(ie){s.push(c[ie*3+0]),s.push(c[ie*3+1]),s.push(c[ie*3+2])}function F(ie){r.push(ie.x),r.push(ie.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,i=this.parameters.options;return Tx(t,i,e)}static fromJSON(e,t){let i=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];i.push(o)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Xc[s.type]().fromJSON(s)),new n(i,e.options)}},wx={generateTopUV:function(n,e,t,i,s){let r=e[t*3],a=e[t*3+1],o=e[i*3],c=e[i*3+1],l=e[s*3],h=e[s*3+1];return[new de(r,a),new de(o,c),new de(l,h)]},generateSideWallUV:function(n,e,t,i,s,r){let a=e[t*3],o=e[t*3+1],c=e[t*3+2],l=e[i*3],h=e[i*3+1],u=e[i*3+2],d=e[s*3],f=e[s*3+1],g=e[s*3+2],v=e[r*3],m=e[r*3+1],p=e[r*3+2];return Math.abs(o-h)<Math.abs(a-l)?[new de(a,1-c),new de(l,1-u),new de(d,1-g),new de(v,1-p)]:[new de(o,1-c),new de(h,1-u),new de(f,1-g),new de(m,1-p)]}};function Tx(n,e,t){if(t.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];t.shapes.push(r.uuid)}else t.shapes.push(n.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var un=class n extends gt{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(i),c=Math.floor(s),l=o+1,h=c+1,u=e/o,d=t/c,f=[],g=[],v=[],m=[];for(let p=0;p<h;p++){let S=p*d-a;for(let b=0;b<l;b++){let x=b*u-r;g.push(x,-S,0),v.push(0,0,1),m.push(b/o),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let S=0;S<o;S++){let b=S+l*p,x=S+l*(p+1),M=S+1+l*(p+1),w=S+1+l*p;f.push(b,x,w),f.push(x,M,w)}this.setIndex(f),this.setAttribute("position",new Qe(g,3)),this.setAttribute("normal",new Qe(v,3)),this.setAttribute("uv",new Qe(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},sr=class n extends gt{constructor(e=.5,t=1,i=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:a},i=Math.max(3,i),s=Math.max(1,s);let o=[],c=[],l=[],h=[],u=e,d=(t-e)/s,f=new N,g=new de;for(let v=0;v<=s;v++){for(let m=0;m<=i;m++){let p=r+m/i*a;f.x=u*Math.cos(p),f.y=u*Math.sin(p),c.push(f.x,f.y,f.z),l.push(0,0,1),g.x=(f.x/t+1)/2,g.y=(f.y/t+1)/2,h.push(g.x,g.y)}u+=d}for(let v=0;v<s;v++){let m=v*(i+1);for(let p=0;p<i;p++){let S=p+m,b=S,x=S+i+1,M=S+i+2,w=S+1;o.push(b,x,w),o.push(x,M,w)}}this.setIndex(o),this.setAttribute("position",new Qe(c,3)),this.setAttribute("normal",new Qe(l,3)),this.setAttribute("uv",new Qe(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var Zi=class n extends gt{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let c=Math.min(a+o,Math.PI),l=0,h=[],u=new N,d=new N,f=[],g=[],v=[],m=[];for(let p=0;p<=i;p++){let S=[],b=p/i,x=0;p===0&&a===0?x=.5/t:p===i&&c===Math.PI&&(x=-.5/t);for(let M=0;M<=t;M++){let w=M/t;u.x=-e*Math.cos(s+w*r)*Math.sin(a+b*o),u.y=e*Math.cos(a+b*o),u.z=e*Math.sin(s+w*r)*Math.sin(a+b*o),g.push(u.x,u.y,u.z),d.copy(u).normalize(),v.push(d.x,d.y,d.z),m.push(w+x,1-b),S.push(l++)}h.push(S)}for(let p=0;p<i;p++)for(let S=0;S<t;S++){let b=h[p][S+1],x=h[p][S],M=h[p+1][S],w=h[p+1][S+1];(p!==0||a>0)&&f.push(b,x,w),(p!==i-1||c<Math.PI)&&f.push(x,M,w)}this.setIndex(f),this.setAttribute("position",new Qe(g,3)),this.setAttribute("normal",new Qe(v,3)),this.setAttribute("uv",new Qe(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var uo=class n extends gt{constructor(e=new so(new N(-1,-1,0),new N(-1,1,0),new N(1,1,0)),t=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:s,closed:r};let a=e.computeFrenetFrames(t,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new N,c=new N,l=new de,h=new N,u=[],d=[],f=[],g=[];v(),this.setIndex(g),this.setAttribute("position",new Qe(u,3)),this.setAttribute("normal",new Qe(d,3)),this.setAttribute("uv",new Qe(f,2));function v(){for(let b=0;b<t;b++)m(b);m(r===!1?t:0),S(),p()}function m(b){h=e.getPointAt(b/t,h);let x=a.normals[b],M=a.binormals[b];for(let w=0;w<=s;w++){let T=w/s*Math.PI*2,E=Math.sin(T),y=-Math.cos(T);c.x=y*x.x+E*M.x,c.y=y*x.y+E*M.y,c.z=y*x.z+E*M.z,c.normalize(),d.push(c.x,c.y,c.z),o.x=h.x+i*c.x,o.y=h.y+i*c.y,o.z=h.z+i*c.z,u.push(o.x,o.y,o.z)}}function p(){for(let b=1;b<=t;b++)for(let x=1;x<=s;x++){let M=(s+1)*(b-1)+(x-1),w=(s+1)*b+(x-1),T=(s+1)*b+x,E=(s+1)*(b-1)+x;g.push(M,w,E),g.push(w,T,E)}}function S(){for(let b=0;b<=t;b++)for(let x=0;x<=s;x++)l.x=b/t,l.y=x/s,f.push(l.x,l.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new n(new Xc[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var Mn=class extends Cn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new De(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new De(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=id,this.normalScale=new de(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new oi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},dn=class extends Mn{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new de(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Je(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new De(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new De(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new De(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var $c=class extends Cn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Tm,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Kc=class extends Cn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Ic(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function Ex(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function Ax(n){function e(s,r){return n[s]-n[r]}let t=n.length,i=new Array(t);for(let s=0;s!==t;++s)i[s]=s;return i.sort(e),i}function Hp(n,e,t){let i=n.length,s=new n.constructor(i);for(let r=0,a=0;a!==i;++r){let o=t[r]*e;for(let c=0;c!==e;++c)s[a++]=n[o+c]}return s}function Vm(n,e,t,i){let s=1,r=n[0];for(;r!==void 0&&r[i]===void 0;)r=n[s++];if(r===void 0)return;let a=r[i];if(a!==void 0)if(Array.isArray(a))do a=r[i],a!==void 0&&(e.push(r.time),t.push(...a)),r=n[s++];while(r!==void 0);else if(a.toArray!==void 0)do a=r[i],a!==void 0&&(e.push(r.time),a.toArray(t,t.length)),r=n[s++];while(r!==void 0);else do a=r[i],a!==void 0&&(e.push(r.time),t.push(a)),r=n[s++];while(r!==void 0)}var Qi=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=t[++i],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(i=2,r=o);for(let c=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(s=r,r=t[--i-1],e>=r)break e}a=i,i=0;break t}break n}for(;i<a;){let o=i+a>>>1;e<t[o]?a=o:i=o+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=i[r+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Yc=class extends Qi{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Cu,endingEnd:Cu}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Pu:r=e,o=2*t-i;break;case Iu:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=i}if(c===void 0)switch(this.getSettings_().endingEnd){case Pu:a=e,c=2*i-t;break;case Iu:a=1,c=i+s[1]-s[0];break;default:a=e-1,c=t}let l=(i-t)*.5,h=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(c-i),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,g=(i-t)/(s-t),v=g*g,m=v*g,p=-d*m+2*d*v-d*g,S=(1+d)*m+(-1.5-2*d)*v+(-.5+d)*g+1,b=(-1-f)*m+(1.5+f)*v+.5*g,x=f*m-f*v;for(let M=0;M!==o;++M)r[M]=p*a[h+M]+S*a[l+M]+b*a[c+M]+x*a[u+M];return r}},Jc=class extends Qi{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=(i-t)/(s-t),u=1-h;for(let d=0;d!==o;++d)r[d]=a[l+d]*u+a[c+d]*h;return r}},Zc=class extends Qi{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Pn=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ic(t,this.TimeBufferType),this.values=Ic(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:Ic(e.times,Array),values:Ic(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Zc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Jc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Yc(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Qs:t=this.InterpolantFactoryMethodDiscrete;break;case er:t=this.InterpolantFactoryMethodLinear;break;case Lc:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Qs;case this.InterpolantFactoryMethodLinear:return er;case this.InterpolantFactoryMethodSmooth:return Lc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e}return this}trim(e,t){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<e;)++r;for(;a!==-1&&i[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let c=i[o];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(a!==null&&a>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,c,a),e=!1;break}a=c}if(s!==void 0&&Ex(s))for(let o=0,c=s.length;o!==c;++o){let l=s[o];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Lc,r=e.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=e[o],h=e[o+1];if(l!==h&&(o!==1||l!==e[0]))if(s)c=!0;else{let u=o*i,d=u-i,f=u+i;for(let g=0;g!==i;++g){let v=t[u+g];if(v!==t[d+g]||v!==t[f+g]){c=!0;break}}}if(c){if(o!==a){e[a]=e[o];let u=o*i,d=a*i;for(let f=0;f!==i;++f)t[d+f]=t[u+f]}++a}}if(r>0){e[a]=e[r];for(let o=r*i,c=a*i,l=0;l!==i;++l)t[c+l]=t[o+l];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};Pn.prototype.ValueTypeName="";Pn.prototype.TimeBufferType=Float32Array;Pn.prototype.ValueBufferType=Float32Array;Pn.prototype.DefaultInterpolation=er;var es=class extends Pn{constructor(e,t,i){super(e,t,i)}};es.prototype.ValueTypeName="bool";es.prototype.ValueBufferType=Array;es.prototype.DefaultInterpolation=Qs;es.prototype.InterpolantFactoryMethodLinear=void 0;es.prototype.InterpolantFactoryMethodSmooth=void 0;var fo=class extends Pn{constructor(e,t,i,s){super(e,t,i,s)}};fo.prototype.ValueTypeName="color";var yi=class extends Pn{constructor(e,t,i,s){super(e,t,i,s)}};yi.prototype.ValueTypeName="number";var Qc=class extends Qi{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(i-t)/(s-t),l=e*o;for(let h=l+o;l!==h;l+=4)$n.slerpFlat(r,0,a,l-o,a,l,c);return r}},Mi=class extends Pn{constructor(e,t,i,s){super(e,t,i,s)}InterpolantFactoryMethodLinear(e){return new Qc(this.times,this.values,this.getValueSize(),e)}};Mi.prototype.ValueTypeName="quaternion";Mi.prototype.InterpolantFactoryMethodSmooth=void 0;var ts=class extends Pn{constructor(e,t,i){super(e,t,i)}};ts.prototype.ValueTypeName="string";ts.prototype.ValueBufferType=Array;ts.prototype.DefaultInterpolation=Qs;ts.prototype.InterpolantFactoryMethodLinear=void 0;ts.prototype.InterpolantFactoryMethodSmooth=void 0;var Si=class extends Pn{constructor(e,t,i,s){super(e,t,i,s)}};Si.prototype.ValueTypeName="vector";var po=class{constructor(e="",t=-1,i=[],s=wm){this.name=e,this.tracks=i,this.duration=t,this.blendMode=s,this.uuid=Xn(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],i=e.tracks,s=1/(e.fps||1);for(let a=0,o=i.length;a!==o;++a)t.push(Cx(i[a]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],i=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,a=i.length;r!==a;++r)t.push(Pn.toJSON(i[r]));return s}static CreateFromMorphTargetSequence(e,t,i,s){let r=t.length,a=[];for(let o=0;o<r;o++){let c=[],l=[];c.push((o+r-1)%r,o,(o+1)%r),l.push(0,1,0);let h=Ax(c);c=Hp(c,1,h),l=Hp(l,1,h),!s&&c[0]===0&&(c.push(r),l.push(l[0])),a.push(new yi(".morphTargetInfluences["+t[o].name+"]",c,l).scale(1/i))}return new this(e,-1,a)}static findByName(e,t){let i=e;if(!Array.isArray(e)){let s=e;i=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<i.length;s++)if(i[s].name===t)return i[s];return null}static CreateClipsFromMorphTargetSequences(e,t,i){let s={},r=/^([\w-]*?)([\d]+)$/;for(let o=0,c=e.length;o<c;o++){let l=e[o],h=l.name.match(r);if(h&&h.length>1){let u=h[1],d=s[u];d||(s[u]=d=[]),d.push(l)}}let a=[];for(let o in s)a.push(this.CreateFromMorphTargetSequence(o,s[o],t,i));return a}static parseAnimation(e,t){if(console.warn("THREE.AnimationClip: parseAnimation() is deprecated and will be removed with r185"),!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let i=function(u,d,f,g,v){if(f.length!==0){let m=[],p=[];Vm(f,m,p,g),m.length!==0&&v.push(new u(d,m,p))}},s=[],r=e.name||"default",a=e.fps||30,o=e.blendMode,c=e.length||-1,l=e.hierarchy||[];for(let u=0;u<l.length;u++){let d=l[u].keys;if(!(!d||d.length===0))if(d[0].morphTargets){let f={},g;for(g=0;g<d.length;g++)if(d[g].morphTargets)for(let v=0;v<d[g].morphTargets.length;v++)f[d[g].morphTargets[v]]=-1;for(let v in f){let m=[],p=[];for(let S=0;S!==d[g].morphTargets.length;++S){let b=d[g];m.push(b.time),p.push(b.morphTarget===v?1:0)}s.push(new yi(".morphTargetInfluence["+v+"]",m,p))}c=f.length*a}else{let f=".bones["+t[u].name+"]";i(Si,f+".position",d,"pos",s),i(Mi,f+".quaternion",d,"rot",s),i(Si,f+".scale",d,"scl",s)}}return s.length===0?null:new this(r,c,s,o)}resetDuration(){let e=this.tracks,t=0;for(let i=0,s=e.length;i!==s;++i){let r=this.tracks[i];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let i=0;i<this.tracks.length;i++)e.push(this.tracks[i].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function Rx(n){switch(n.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return yi;case"vector":case"vector2":case"vector3":case"vector4":return Si;case"color":return fo;case"quaternion":return Mi;case"bool":case"boolean":return es;case"string":return ts}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+n)}function Cx(n){if(n.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=Rx(n.type);if(n.times===void 0){let t=[],i=[];Vm(n.keys,t,i,"value"),n.times=t,n.values=i}return e.parse!==void 0?e.parse(n):new e(n.name,n.times,n.values,n.interpolation)}var xi={enabled:!1,files:{},add:function(n,e){this.enabled!==!1&&(this.files[n]=e)},get:function(n){if(this.enabled!==!1)return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}},el=class{constructor(e,t,i){let s=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.abortController=new AbortController,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=l.length;u<d;u+=2){let f=l[u],g=l[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Wm=new el,ci=class{constructor(e){this.manager=e!==void 0?e:Wm,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};ci.DEFAULT_MATERIAL_NAME="__DEFAULT";var Wi={},Uu=class extends Error{constructor(e,t){super(e),this.response=t}},rr=class extends ci{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,i,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=xi.get(`file:${e}`);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(Wi[e]!==void 0){Wi[e].push({onLoad:t,onProgress:i,onError:s});return}Wi[e]=[],Wi[e].push({onLoad:t,onProgress:i,onError:s});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,c=this.responseType;fetch(a).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;let h=Wi[e],u=l.body.getReader(),d=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),f=d?parseInt(d):0,g=f!==0,v=0,m=new ReadableStream({start(p){S();function S(){u.read().then(({done:b,value:x})=>{if(b)p.close();else{v+=x.byteLength;let M=new ProgressEvent("progress",{lengthComputable:g,loaded:v,total:f});for(let w=0,T=h.length;w<T;w++){let E=h[w];E.onProgress&&E.onProgress(M)}p.enqueue(x),S()}},b=>{p.error(b)})}}});return new Response(m)}else throw new Uu(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(h=>new DOMParser().parseFromString(h,o));case"json":return l.json();default:if(o==="")return l.text();{let u=/charset="?([^;"\s]*)"?/i.exec(o),d=u&&u[1]?u[1].toLowerCase():void 0,f=new TextDecoder(d);return l.arrayBuffer().then(g=>f.decode(g))}}}).then(l=>{xi.add(`file:${e}`,l);let h=Wi[e];delete Wi[e];for(let u=0,d=h.length;u<d;u++){let f=h[u];f.onLoad&&f.onLoad(l)}}).catch(l=>{let h=Wi[e];if(h===void 0)throw this.manager.itemError(e),l;delete Wi[e];for(let u=0,d=h.length;u<d;u++){let f=h[u];f.onError&&f.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Wr=new WeakMap,tl=class extends ci{constructor(e){super(e)}load(e,t,i,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=xi.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let u=Wr.get(a);u===void 0&&(u=[],Wr.set(a,u)),u.push({onLoad:t,onError:s})}return a}let o=$r("img");function c(){h(),t&&t(this);let u=Wr.get(this)||[];for(let d=0;d<u.length;d++){let f=u[d];f.onLoad&&f.onLoad(this)}Wr.delete(this),r.manager.itemEnd(e)}function l(u){h(),s&&s(u),xi.remove(`image:${e}`);let d=Wr.get(this)||[];for(let f=0;f<d.length;f++){let g=d[f];g.onError&&g.onError(u)}Wr.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){o.removeEventListener("load",c,!1),o.removeEventListener("error",l,!1)}return o.addEventListener("load",c,!1),o.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),xi.add(`image:${e}`,o),r.manager.itemStart(e),o.src=e,o}};var mo=class extends ci{constructor(e){super(e)}load(e,t,i,s){let r=this,a=new ws,o=new rr(this.manager);return o.setResponseType("arraybuffer"),o.setRequestHeader(this.requestHeader),o.setPath(this.path),o.setWithCredentials(r.withCredentials),o.load(e,function(c){let l;try{l=r.parse(c)}catch(h){if(s!==void 0)s(h);else{console.error(h);return}}l.image!==void 0?a.image=l.image:l.data!==void 0&&(a.image.width=l.width,a.image.height=l.height,a.image.data=l.data),a.wrapS=l.wrapS!==void 0?l.wrapS:qn,a.wrapT=l.wrapT!==void 0?l.wrapT:qn,a.magFilter=l.magFilter!==void 0?l.magFilter:Wt,a.minFilter=l.minFilter!==void 0?l.minFilter:Wt,a.anisotropy=l.anisotropy!==void 0?l.anisotropy:1,l.colorSpace!==void 0&&(a.colorSpace=l.colorSpace),l.flipY!==void 0&&(a.flipY=l.flipY),l.format!==void 0&&(a.format=l.format),l.type!==void 0&&(a.type=l.type),l.mipmaps!==void 0&&(a.mipmaps=l.mipmaps,a.minFilter=Yn),l.mipmapCount===1&&(a.minFilter=Wt),l.generateMipmaps!==void 0&&(a.generateMipmaps=l.generateMipmaps),a.needsUpdate=!0,t&&t(a,l)},i,s),a}},ns=class extends ci{constructor(e){super(e)}load(e,t,i,s){let r=new Yt,a=new tl(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},i,s),r}},ar=class extends Ft{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new De(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},go=class extends ar{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ft.DEFAULT_UP),this.updateMatrix(),this.groundColor=new De(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Tu=new je,Vp=new N,Wp=new N,bo=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new de(512,512),this.mapType=li,this.map=null,this.mapPass=null,this.matrix=new je,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new na,this._frameExtents=new de(1,1),this._viewportCount=1,this._viewports=[new rt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,i=this.matrix;Vp.setFromMatrixPosition(e.matrixWorld),t.position.copy(Vp),Wp.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Wp),t.updateMatrixWorld(),Tu.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Tu,t.coordinateSystem,t.reversedDepth),t.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Tu)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Ou=class extends bo{constructor(){super(new Vt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,i=tr*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(i!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=i,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},xo=class extends ar{constructor(e,t,i=0,s=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Ft.DEFAULT_UP),this.updateMatrix(),this.target=new Ft,this.distance=i,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new Ou}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},qp=new je,ka=new N,Eu=new N,Bu=class extends bo{constructor(){super(new Vt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new de(4,2),this._viewportCount=6,this._viewports=[new rt(2,1,1,1),new rt(0,1,1,1),new rt(3,1,1,1),new rt(1,1,1,1),new rt(3,0,1,1),new rt(1,0,1,1)],this._cubeDirections=[new N(1,0,0),new N(-1,0,0),new N(0,0,1),new N(0,0,-1),new N(0,1,0),new N(0,-1,0)],this._cubeUps=[new N(0,1,0),new N(0,1,0),new N(0,1,0),new N(0,1,0),new N(0,0,1),new N(0,0,-1)]}updateMatrices(e,t=0){let i=this.camera,s=this.matrix,r=e.distance||i.far;r!==i.far&&(i.far=r,i.updateProjectionMatrix()),ka.setFromMatrixPosition(e.matrixWorld),i.position.copy(ka),Eu.copy(i.position),Eu.add(this._cubeDirections[t]),i.up.copy(this._cubeUps[t]),i.lookAt(Eu),i.updateMatrixWorld(),s.makeTranslation(-ka.x,-ka.y,-ka.z),qp.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(qp,i.coordinateSystem,i.reversedDepth)}},vo=class extends ar{constructor(e,t,i=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new Bu}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},or=class extends Xa{constructor(e=-1,t=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,a=i+e,o=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},zu=class extends bo{constructor(){super(new or(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},As=class extends ar{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ft.DEFAULT_UP),this.updateMatrix(),this.target=new Ft,this.shadow=new zu}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var is=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var Au=new WeakMap,_o=class extends ci{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,i,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=xi.get(`image-bitmap:${e}`);if(a!==void 0){if(r.manager.itemStart(e),a.then){a.then(l=>{if(Au.has(a)===!0)s&&s(Au.get(a)),r.manager.itemError(e),r.manager.itemEnd(e);else return t&&t(l),r.manager.itemEnd(e),l});return}return setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0),a}let o={};o.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",o.headers=this.requestHeader,o.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let c=fetch(e,o).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(l){return xi.add(`image-bitmap:${e}`,l),t&&t(l),r.manager.itemEnd(e),l}).catch(function(l){s&&s(l),Au.set(c,l),xi.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});xi.add(`image-bitmap:${e}`,c),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var nl=class extends Vt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var ud="\\[\\]\\.:\\/",Px=new RegExp("["+ud+"]","g"),dd="[^"+ud+"]",Ix="[^"+ud.replace("\\.","")+"]",Lx=/((?:WC+[\/:])*)/.source.replace("WC",dd),Dx=/(WCOD+)?/.source.replace("WCOD",Ix),Fx=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",dd),kx=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",dd),Nx=new RegExp("^"+Lx+Dx+Fx+kx+"$"),Ux=["material","materials","bones","map"],Gu=class{constructor(e,t,i){let s=i||wt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},wt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Px,"")}static parseTrackName(e){let t=Nx.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);Ux.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let c=i(o.children);if(c)return c}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let l=t.objectIndex;switch(i){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let a=e[s];if(a===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};wt.Composite=Gu;wt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};wt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};wt.prototype.GetterByBindingType=[wt.prototype._getValue_direct,wt.prototype._getValue_array,wt.prototype._getValue_arrayElement,wt.prototype._getValue_toArray];wt.prototype.SetterByBindingTypeAndVersioning=[[wt.prototype._setValue_direct,wt.prototype._setValue_direct_setNeedsUpdate,wt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[wt.prototype._setValue_array,wt.prototype._setValue_array_setNeedsUpdate,wt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[wt.prototype._setValue_arrayElement,wt.prototype._setValue_arrayElement_setNeedsUpdate,wt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[wt.prototype._setValue_fromArray,wt.prototype._setValue_fromArray_setNeedsUpdate,wt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var IS=new Float32Array(1);var Xp=new je,yo=class{constructor(e,t,i=0,s=1/0){this.ray=new ys(e,t),this.near=i,this.far=s,this.camera=null,this.layers=new Jr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Xp.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Xp),this}intersectObject(e,t=!0,i=[]){return Hu(e,this,i,t),i.sort(jp),i}intersectObjects(e,t=!0,i=[]){for(let s=0,r=e.length;s<r;s++)Hu(e[s],this,i,t);return i.sort(jp),i}};function jp(n,e){return n.distance-e.distance}function Hu(n,e,t,i){let s=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let a=0,o=r.length;a<o;a++)Hu(r[a],e,t,!0)}}function fd(n,e,t,i){let s=Ox(i);switch(t){case Qu:return n*e;case gl:return n*e/s.components*s.byteLength;case bl:return n*e/s.components*s.byteLength;case td:return n*e*2/s.components*s.byteLength;case xl:return n*e*2/s.components*s.byteLength;case ed:return n*e*3/s.components*s.byteLength;case wn:return n*e*4/s.components*s.byteLength;case vl:return n*e*4/s.components*s.byteLength;case wo:case To:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Eo:case Ao:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case yl:case Sl:return Math.max(n,16)*Math.max(e,8)/4;case _l:case Ml:return Math.max(n,8)*Math.max(e,8)/2;case wl:case Tl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case El:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Al:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Rl:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Cl:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Pl:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Il:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Ll:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Dl:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Fl:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case kl:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Nl:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Ul:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Ol:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Bl:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case zl:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Gl:case Hl:case Vl:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Wl:case ql:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Xl:case jl:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Ox(n){switch(n){case li:case Ku:return{byteLength:1,components:1};case ha:case Yu:case hi:return{byteLength:2,components:1};case pl:case ml:return{byteLength:2,components:4};case Rs:case fl:case fn:return{byteLength:4,components:1};case Ju:case Zu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function pg(){let n=null,e=!1,t=null,i=null;function s(r,a){t(r,a),i=n.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function zx(n){let e=new WeakMap;function t(o,c){let l=o.array,h=o.usage,u=l.byteLength,d=n.createBuffer();n.bindBuffer(c,d),n.bufferData(c,l,h),o.onUploadCallback();let f;if(l instanceof Float32Array)f=n.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)f=n.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?f=n.HALF_FLOAT:f=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=n.SHORT;else if(l instanceof Uint32Array)f=n.UNSIGNED_INT;else if(l instanceof Int32Array)f=n.INT;else if(l instanceof Int8Array)f=n.BYTE;else if(l instanceof Uint8Array)f=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:u}}function i(o,c,l){let h=c.array,u=c.updateRanges;if(n.bindBuffer(l,o),u.length===0)n.bufferSubData(l,0,h);else{u.sort((f,g)=>f.start-g.start);let d=0;for(let f=1;f<u.length;f++){let g=u[d],v=u[f];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++d,u[d]=v)}u.length=d+1;for(let f=0,g=u.length;f<g;f++){let v=u[f];n.bufferSubData(l,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=e.get(o);c&&(n.deleteBuffer(c.buffer),e.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let l=e.get(o);if(l===void 0)e.set(o,t(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,o,c),l.version=o.version}}return{get:s,remove:r,update:a}}var Gx=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Hx=`#ifdef USE_ALPHAHASH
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
#endif`,Vx=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Wx=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,qx=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Xx=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,jx=`#ifdef USE_AOMAP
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
#endif`,$x=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Kx=`#ifdef USE_BATCHING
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
#endif`,Yx=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Jx=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Zx=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Qx=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,ev=`#ifdef USE_IRIDESCENCE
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
#endif`,tv=`#ifdef USE_BUMPMAP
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
#endif`,nv=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,iv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,sv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,rv=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,av=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,ov=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,cv=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,lv=`#if defined( USE_COLOR_ALPHA )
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
#endif`,hv=`#define PI 3.141592653589793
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
} // validated`,uv=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,dv=`vec3 transformedNormal = objectNormal;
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
#endif`,fv=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,pv=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,mv=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,gv=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,bv="gl_FragColor = linearToOutputTexel( gl_FragColor );",xv=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,vv=`#ifdef USE_ENVMAP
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
#endif`,_v=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,yv=`#ifdef USE_ENVMAP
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
#endif`,Mv=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Sv=`#ifdef USE_ENVMAP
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
#endif`,wv=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Tv=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Ev=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Av=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Rv=`#ifdef USE_GRADIENTMAP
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
}`,Cv=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Pv=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Iv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Lv=`uniform bool receiveShadow;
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
#endif`,Dv=`#ifdef USE_ENVMAP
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
#endif`,Fv=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,kv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Nv=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Uv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Ov=`PhysicalMaterial material;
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
#endif`,Bv=`struct PhysicalMaterial {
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
}`,zv=`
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
#endif`,Gv=`#if defined( RE_IndirectDiffuse )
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
#endif`,Hv=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Vv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Wv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,qv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Xv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,jv=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,$v=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Kv=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Yv=`#if defined( USE_POINTS_UV )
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
#endif`,Jv=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Zv=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Qv=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,e_=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,t_=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,n_=`#ifdef USE_MORPHTARGETS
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
#endif`,i_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,s_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,r_=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,a_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,o_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,c_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,l_=`#ifdef USE_NORMALMAP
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
#endif`,h_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,u_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,d_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,f_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,p_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,m_=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,g_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,b_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,x_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,v_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,__=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,y_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,M_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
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
#endif`,S_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,w_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,T_=`float getShadowMask() {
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
}`,E_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,A_=`#ifdef USE_SKINNING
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
#endif`,R_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,C_=`#ifdef USE_SKINNING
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
#endif`,P_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,I_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,L_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,D_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,F_=`#ifdef USE_TRANSMISSION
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
#endif`,k_=`#ifdef USE_TRANSMISSION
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
#endif`,N_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,U_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,O_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,B_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,z_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,G_=`uniform sampler2D t2D;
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
}`,H_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,V_=`#ifdef ENVMAP_TYPE_CUBE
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
}`,W_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,q_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,X_=`#include <common>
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
}`,j_=`#if DEPTH_PACKING == 3200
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
}`,$_=`#define DISTANCE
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
}`,K_=`#define DISTANCE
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
}`,Y_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,J_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Z_=`uniform float scale;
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
}`,Q_=`uniform vec3 diffuse;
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
}`,e1=`#include <common>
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
}`,t1=`uniform vec3 diffuse;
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
}`,n1=`#define LAMBERT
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
}`,i1=`#define LAMBERT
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
}`,s1=`#define MATCAP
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
}`,r1=`#define MATCAP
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
}`,a1=`#define NORMAL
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
}`,o1=`#define NORMAL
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
}`,c1=`#define PHONG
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
}`,l1=`#define PHONG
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
}`,h1=`#define STANDARD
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
}`,u1=`#define STANDARD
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
}`,d1=`#define TOON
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
}`,f1=`#define TOON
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
}`,p1=`uniform float size;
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
}`,m1=`uniform vec3 diffuse;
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
}`,g1=`#include <common>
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
}`,b1=`uniform vec3 color;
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
}`,x1=`uniform float rotation;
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
}`,v1=`uniform vec3 diffuse;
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
}`,Ze={alphahash_fragment:Gx,alphahash_pars_fragment:Hx,alphamap_fragment:Vx,alphamap_pars_fragment:Wx,alphatest_fragment:qx,alphatest_pars_fragment:Xx,aomap_fragment:jx,aomap_pars_fragment:$x,batching_pars_vertex:Kx,batching_vertex:Yx,begin_vertex:Jx,beginnormal_vertex:Zx,bsdfs:Qx,iridescence_fragment:ev,bumpmap_pars_fragment:tv,clipping_planes_fragment:nv,clipping_planes_pars_fragment:iv,clipping_planes_pars_vertex:sv,clipping_planes_vertex:rv,color_fragment:av,color_pars_fragment:ov,color_pars_vertex:cv,color_vertex:lv,common:hv,cube_uv_reflection_fragment:uv,defaultnormal_vertex:dv,displacementmap_pars_vertex:fv,displacementmap_vertex:pv,emissivemap_fragment:mv,emissivemap_pars_fragment:gv,colorspace_fragment:bv,colorspace_pars_fragment:xv,envmap_fragment:vv,envmap_common_pars_fragment:_v,envmap_pars_fragment:yv,envmap_pars_vertex:Mv,envmap_physical_pars_fragment:Dv,envmap_vertex:Sv,fog_vertex:wv,fog_pars_vertex:Tv,fog_fragment:Ev,fog_pars_fragment:Av,gradientmap_pars_fragment:Rv,lightmap_pars_fragment:Cv,lights_lambert_fragment:Pv,lights_lambert_pars_fragment:Iv,lights_pars_begin:Lv,lights_toon_fragment:Fv,lights_toon_pars_fragment:kv,lights_phong_fragment:Nv,lights_phong_pars_fragment:Uv,lights_physical_fragment:Ov,lights_physical_pars_fragment:Bv,lights_fragment_begin:zv,lights_fragment_maps:Gv,lights_fragment_end:Hv,logdepthbuf_fragment:Vv,logdepthbuf_pars_fragment:Wv,logdepthbuf_pars_vertex:qv,logdepthbuf_vertex:Xv,map_fragment:jv,map_pars_fragment:$v,map_particle_fragment:Kv,map_particle_pars_fragment:Yv,metalnessmap_fragment:Jv,metalnessmap_pars_fragment:Zv,morphinstance_vertex:Qv,morphcolor_vertex:e_,morphnormal_vertex:t_,morphtarget_pars_vertex:n_,morphtarget_vertex:i_,normal_fragment_begin:s_,normal_fragment_maps:r_,normal_pars_fragment:a_,normal_pars_vertex:o_,normal_vertex:c_,normalmap_pars_fragment:l_,clearcoat_normal_fragment_begin:h_,clearcoat_normal_fragment_maps:u_,clearcoat_pars_fragment:d_,iridescence_pars_fragment:f_,opaque_fragment:p_,packing:m_,premultiplied_alpha_fragment:g_,project_vertex:b_,dithering_fragment:x_,dithering_pars_fragment:v_,roughnessmap_fragment:__,roughnessmap_pars_fragment:y_,shadowmap_pars_fragment:M_,shadowmap_pars_vertex:S_,shadowmap_vertex:w_,shadowmask_pars_fragment:T_,skinbase_vertex:E_,skinning_pars_vertex:A_,skinning_vertex:R_,skinnormal_vertex:C_,specularmap_fragment:P_,specularmap_pars_fragment:I_,tonemapping_fragment:L_,tonemapping_pars_fragment:D_,transmission_fragment:F_,transmission_pars_fragment:k_,uv_pars_fragment:N_,uv_pars_vertex:U_,uv_vertex:O_,worldpos_vertex:B_,background_vert:z_,background_frag:G_,backgroundCube_vert:H_,backgroundCube_frag:V_,cube_vert:W_,cube_frag:q_,depth_vert:X_,depth_frag:j_,distanceRGBA_vert:$_,distanceRGBA_frag:K_,equirect_vert:Y_,equirect_frag:J_,linedashed_vert:Z_,linedashed_frag:Q_,meshbasic_vert:e1,meshbasic_frag:t1,meshlambert_vert:n1,meshlambert_frag:i1,meshmatcap_vert:s1,meshmatcap_frag:r1,meshnormal_vert:a1,meshnormal_frag:o1,meshphong_vert:c1,meshphong_frag:l1,meshphysical_vert:h1,meshphysical_frag:u1,meshtoon_vert:d1,meshtoon_frag:f1,points_vert:p1,points_frag:m1,shadow_vert:g1,shadow_frag:b1,sprite_vert:x1,sprite_frag:v1},xe={common:{diffuse:{value:new De(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ke},alphaMap:{value:null},alphaMapTransform:{value:new Ke},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ke}},envmap:{envMap:{value:null},envMapRotation:{value:new Ke},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ke}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ke}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ke},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ke},normalScale:{value:new de(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ke},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ke}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ke}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ke}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new De(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new De(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ke},alphaTest:{value:0},uvTransform:{value:new Ke}},sprite:{diffuse:{value:new De(16777215)},opacity:{value:1},center:{value:new de(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ke},alphaMap:{value:null},alphaMapTransform:{value:new Ke},alphaTest:{value:0}}},Ti={basic:{uniforms:pn([xe.common,xe.specularmap,xe.envmap,xe.aomap,xe.lightmap,xe.fog]),vertexShader:Ze.meshbasic_vert,fragmentShader:Ze.meshbasic_frag},lambert:{uniforms:pn([xe.common,xe.specularmap,xe.envmap,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.fog,xe.lights,{emissive:{value:new De(0)}}]),vertexShader:Ze.meshlambert_vert,fragmentShader:Ze.meshlambert_frag},phong:{uniforms:pn([xe.common,xe.specularmap,xe.envmap,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.fog,xe.lights,{emissive:{value:new De(0)},specular:{value:new De(1118481)},shininess:{value:30}}]),vertexShader:Ze.meshphong_vert,fragmentShader:Ze.meshphong_frag},standard:{uniforms:pn([xe.common,xe.envmap,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.roughnessmap,xe.metalnessmap,xe.fog,xe.lights,{emissive:{value:new De(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ze.meshphysical_vert,fragmentShader:Ze.meshphysical_frag},toon:{uniforms:pn([xe.common,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.gradientmap,xe.fog,xe.lights,{emissive:{value:new De(0)}}]),vertexShader:Ze.meshtoon_vert,fragmentShader:Ze.meshtoon_frag},matcap:{uniforms:pn([xe.common,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.fog,{matcap:{value:null}}]),vertexShader:Ze.meshmatcap_vert,fragmentShader:Ze.meshmatcap_frag},points:{uniforms:pn([xe.points,xe.fog]),vertexShader:Ze.points_vert,fragmentShader:Ze.points_frag},dashed:{uniforms:pn([xe.common,xe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ze.linedashed_vert,fragmentShader:Ze.linedashed_frag},depth:{uniforms:pn([xe.common,xe.displacementmap]),vertexShader:Ze.depth_vert,fragmentShader:Ze.depth_frag},normal:{uniforms:pn([xe.common,xe.bumpmap,xe.normalmap,xe.displacementmap,{opacity:{value:1}}]),vertexShader:Ze.meshnormal_vert,fragmentShader:Ze.meshnormal_frag},sprite:{uniforms:pn([xe.sprite,xe.fog]),vertexShader:Ze.sprite_vert,fragmentShader:Ze.sprite_frag},background:{uniforms:{uvTransform:{value:new Ke},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ze.background_vert,fragmentShader:Ze.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ke}},vertexShader:Ze.backgroundCube_vert,fragmentShader:Ze.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ze.cube_vert,fragmentShader:Ze.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ze.equirect_vert,fragmentShader:Ze.equirect_frag},distanceRGBA:{uniforms:pn([xe.common,xe.displacementmap,{referencePosition:{value:new N},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ze.distanceRGBA_vert,fragmentShader:Ze.distanceRGBA_frag},shadow:{uniforms:pn([xe.lights,xe.fog,{color:{value:new De(0)},opacity:{value:1}}]),vertexShader:Ze.shadow_vert,fragmentShader:Ze.shadow_frag}};Ti.physical={uniforms:pn([Ti.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ke},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ke},clearcoatNormalScale:{value:new de(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ke},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ke},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ke},sheen:{value:0},sheenColor:{value:new De(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ke},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ke},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ke},transmissionSamplerSize:{value:new de},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ke},attenuationDistance:{value:0},attenuationColor:{value:new De(0)},specularColor:{value:new De(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ke},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ke},anisotropyVector:{value:new de},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ke}}]),vertexShader:Ze.meshphysical_vert,fragmentShader:Ze.meshphysical_frag};var $l={r:0,b:0,g:0},dr=new oi,_1=new je;function y1(n,e,t,i,s,r,a){let o=new De(0),c=r===!0?0:1,l,h,u=null,d=0,f=null;function g(b){let x=b.isScene===!0?b.background:null;return x&&x.isTexture&&(x=(b.backgroundBlurriness>0?t:e).get(x)),x}function v(b){let x=!1,M=g(b);M===null?p(o,c):M&&M.isColor&&(p(M,1),x=!0);let w=n.xr.getEnvironmentBlendMode();w==="additive"?i.buffers.color.setClear(0,0,0,1,a):w==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(n.autoClear||x)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(b,x){let M=g(x);M&&(M.isCubeTexture||M.mapping===So)?(h===void 0&&(h=new ht(new Kn(1,1,1),new yn({name:"BackgroundCubeMaterial",uniforms:ur(Ti.backgroundCube.uniforms),vertexShader:Ti.backgroundCube.vertexShader,fragmentShader:Ti.backgroundCube.fragmentShader,side:Sn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(w,T,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),dr.copy(x.backgroundRotation),dr.x*=-1,dr.y*=-1,dr.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(dr.y*=-1,dr.z*=-1),h.material.uniforms.envMap.value=M,h.material.uniforms.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(_1.makeRotationFromEuler(dr)),h.material.toneMapped=st.getTransfer(M.colorSpace)!==_t,(u!==M||d!==M.version||f!==n.toneMapping)&&(h.material.needsUpdate=!0,u=M,d=M.version,f=n.toneMapping),h.layers.enableAll(),b.unshift(h,h.geometry,h.material,0,0,null)):M&&M.isTexture&&(l===void 0&&(l=new ht(new un(2,2),new yn({name:"BackgroundMaterial",uniforms:ur(Ti.background.uniforms),vertexShader:Ti.background.vertexShader,fragmentShader:Ti.background.fragmentShader,side:ai,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=M,l.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,l.material.toneMapped=st.getTransfer(M.colorSpace)!==_t,M.matrixAutoUpdate===!0&&M.updateMatrix(),l.material.uniforms.uvTransform.value.copy(M.matrix),(u!==M||d!==M.version||f!==n.toneMapping)&&(l.material.needsUpdate=!0,u=M,d=M.version,f=n.toneMapping),l.layers.enableAll(),b.unshift(l,l.geometry,l.material,0,0,null))}function p(b,x){b.getRGB($l,ld(n)),i.buffers.color.setClear($l.r,$l.g,$l.b,x,a)}function S(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(b,x=1){o.set(b),c=x,p(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(b){c=b,p(o,c)},render:v,addToRenderList:m,dispose:S}}function M1(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=d(null),r=s,a=!1;function o(_,R,L,D,k){let O=!1,z=u(D,L,R);r!==z&&(r=z,l(r.object)),O=f(_,D,L,k),O&&g(_,D,L,k),k!==null&&e.update(k,n.ELEMENT_ARRAY_BUFFER),(O||a)&&(a=!1,x(_,R,L,D),k!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(k).buffer))}function c(){return n.createVertexArray()}function l(_){return n.bindVertexArray(_)}function h(_){return n.deleteVertexArray(_)}function u(_,R,L){let D=L.wireframe===!0,k=i[_.id];k===void 0&&(k={},i[_.id]=k);let O=k[R.id];O===void 0&&(O={},k[R.id]=O);let z=O[D];return z===void 0&&(z=d(c()),O[D]=z),z}function d(_){let R=[],L=[],D=[];for(let k=0;k<t;k++)R[k]=0,L[k]=0,D[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:L,attributeDivisors:D,object:_,attributes:{},index:null}}function f(_,R,L,D){let k=r.attributes,O=R.attributes,z=0,K=L.getAttributes();for(let V in K)if(K[V].location>=0){let se=k[V],fe=O[V];if(fe===void 0&&(V==="instanceMatrix"&&_.instanceMatrix&&(fe=_.instanceMatrix),V==="instanceColor"&&_.instanceColor&&(fe=_.instanceColor)),se===void 0||se.attribute!==fe||fe&&se.data!==fe.data)return!0;z++}return r.attributesNum!==z||r.index!==D}function g(_,R,L,D){let k={},O=R.attributes,z=0,K=L.getAttributes();for(let V in K)if(K[V].location>=0){let se=O[V];se===void 0&&(V==="instanceMatrix"&&_.instanceMatrix&&(se=_.instanceMatrix),V==="instanceColor"&&_.instanceColor&&(se=_.instanceColor));let fe={};fe.attribute=se,se&&se.data&&(fe.data=se.data),k[V]=fe,z++}r.attributes=k,r.attributesNum=z,r.index=D}function v(){let _=r.newAttributes;for(let R=0,L=_.length;R<L;R++)_[R]=0}function m(_){p(_,0)}function p(_,R){let L=r.newAttributes,D=r.enabledAttributes,k=r.attributeDivisors;L[_]=1,D[_]===0&&(n.enableVertexAttribArray(_),D[_]=1),k[_]!==R&&(n.vertexAttribDivisor(_,R),k[_]=R)}function S(){let _=r.newAttributes,R=r.enabledAttributes;for(let L=0,D=R.length;L<D;L++)R[L]!==_[L]&&(n.disableVertexAttribArray(L),R[L]=0)}function b(_,R,L,D,k,O,z){z===!0?n.vertexAttribIPointer(_,R,L,k,O):n.vertexAttribPointer(_,R,L,D,k,O)}function x(_,R,L,D){v();let k=D.attributes,O=L.getAttributes(),z=R.defaultAttributeValues;for(let K in O){let V=O[K];if(V.location>=0){let ee=k[K];if(ee===void 0&&(K==="instanceMatrix"&&_.instanceMatrix&&(ee=_.instanceMatrix),K==="instanceColor"&&_.instanceColor&&(ee=_.instanceColor)),ee!==void 0){let se=ee.normalized,fe=ee.itemSize,Fe=e.get(ee);if(Fe===void 0)continue;let ze=Fe.buffer,$e=Fe.type,Ne=Fe.bytesPerElement,j=$e===n.INT||$e===n.UNSIGNED_INT||ee.gpuType===fl;if(ee.isInterleavedBufferAttribute){let te=ee.data,Se=te.stride,Ue=ee.offset;if(te.isInstancedInterleavedBuffer){for(let Re=0;Re<V.locationSize;Re++)p(V.location+Re,te.meshPerAttribute);_.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=te.meshPerAttribute*te.count)}else for(let Re=0;Re<V.locationSize;Re++)m(V.location+Re);n.bindBuffer(n.ARRAY_BUFFER,ze);for(let Re=0;Re<V.locationSize;Re++)b(V.location+Re,fe/V.locationSize,$e,se,Se*Ne,(Ue+fe/V.locationSize*Re)*Ne,j)}else{if(ee.isInstancedBufferAttribute){for(let te=0;te<V.locationSize;te++)p(V.location+te,ee.meshPerAttribute);_.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=ee.meshPerAttribute*ee.count)}else for(let te=0;te<V.locationSize;te++)m(V.location+te);n.bindBuffer(n.ARRAY_BUFFER,ze);for(let te=0;te<V.locationSize;te++)b(V.location+te,fe/V.locationSize,$e,se,fe*Ne,fe/V.locationSize*te*Ne,j)}}else if(z!==void 0){let se=z[K];if(se!==void 0)switch(se.length){case 2:n.vertexAttrib2fv(V.location,se);break;case 3:n.vertexAttrib3fv(V.location,se);break;case 4:n.vertexAttrib4fv(V.location,se);break;default:n.vertexAttrib1fv(V.location,se)}}}}S()}function M(){E();for(let _ in i){let R=i[_];for(let L in R){let D=R[L];for(let k in D)h(D[k].object),delete D[k];delete R[L]}delete i[_]}}function w(_){if(i[_.id]===void 0)return;let R=i[_.id];for(let L in R){let D=R[L];for(let k in D)h(D[k].object),delete D[k];delete R[L]}delete i[_.id]}function T(_){for(let R in i){let L=i[R];if(L[_.id]===void 0)continue;let D=L[_.id];for(let k in D)h(D[k].object),delete D[k];delete L[_.id]}}function E(){y(),a=!0,r!==s&&(r=s,l(r.object))}function y(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:E,resetDefaultState:y,dispose:M,releaseStatesOfGeometry:w,releaseStatesOfProgram:T,initAttributes:v,enableAttribute:m,disableUnusedAttributes:S}}function S1(n,e,t){let i;function s(l){i=l}function r(l,h){n.drawArrays(i,l,h),t.update(h,i,1)}function a(l,h,u){u!==0&&(n.drawArraysInstanced(i,l,h,u),t.update(h,i,u))}function o(l,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,h,0,u);let f=0;for(let g=0;g<u;g++)f+=h[g];t.update(f,i,1)}function c(l,h,u,d){if(u===0)return;let f=e.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<l.length;g++)a(l[g],h[g],d[g]);else{f.multiDrawArraysInstancedWEBGL(i,l,0,h,0,d,0,u);let g=0;for(let v=0;v<u;v++)g+=h[v]*d[v];t.update(g,i,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=c}function w1(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let T=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(T){return!(T!==wn&&i.convert(T)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(T){let E=T===hi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(T!==li&&i.convert(T)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&T!==fn&&!E)}function c(T){if(T==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=t.logarithmicDepthBuffer===!0,d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),S=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),b=n.getParameter(n.MAX_VARYING_VECTORS),x=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),M=g>0,w=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:S,maxVaryings:b,maxFragmentUniforms:x,vertexTextures:M,maxSamples:w}}function T1(n){let e=this,t=null,i=0,s=!1,r=!1,a=new bi,o=new Ke,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||i!==0||s;return s=d,i=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,f){let g=u.clippingPlanes,v=u.clipIntersection,m=u.clipShadows,p=n.get(u);if(!s||g===null||g.length===0||r&&!m)r?h(null):l();else{let S=r?0:i,b=S*4,x=p.clippingState||null;c.value=x,x=h(g,d,b,f);for(let M=0;M!==b;++M)x[M]=t[M];p.clippingState=x,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=S}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(u,d,f,g){let v=u!==null?u.length:0,m=null;if(v!==0){if(m=c.value,g!==!0||m===null){let p=f+v*4,S=d.matrixWorldInverse;o.getNormalMatrix(S),(m===null||m.length<p)&&(m=new Float32Array(p));for(let b=0,x=f;b!==v;++b,x+=4)a.copy(u[b]).applyMatrix4(S,o),a.normal.toArray(m,x),m[x+3]=a.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,m}}function E1(n){let e=new WeakMap;function t(a,o){return o===ca?a.mapping=cr:o===ul&&(a.mapping=lr),a}function i(a){if(a&&a.isTexture){let o=a.mapping;if(o===ca||o===ul)if(e.has(a)){let c=e.get(a).texture;return t(c,a.mapping)}else{let c=a.image;if(c&&c.height>0){let l=new zc(c.height);return l.fromEquirectangularTexture(n,a),e.set(a,l),a.addEventListener("dispose",s),t(l.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let c=e.get(o);c!==void 0&&(e.delete(o),c.dispose())}function r(){e=new WeakMap}return{get:i,dispose:r}}var ga=4,qm=[.125,.215,.35,.446,.526,.582],mr=20,pd=new or,Xm=new De,md=null,gd=0,bd=0,xd=!1,pr=(1+Math.sqrt(5))/2,ma=1/pr,jm=[new N(-pr,ma,0),new N(pr,ma,0),new N(-ma,0,pr),new N(ma,0,pr),new N(0,pr,-ma),new N(0,pr,ma),new N(-1,1,-1),new N(1,1,-1),new N(-1,1,1),new N(1,1,1)],A1=new N,Jl=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,s=100,r={}){let{size:a=256,position:o=A1}=r;md=this._renderer.getRenderTarget(),gd=this._renderer.getActiveCubeFace(),bd=this._renderer.getActiveMipmapLevel(),xd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,i,s,c,o),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ym(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Km(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(md,gd,bd),this._renderer.xr.enabled=xd,e.scissorTest=!1,Kl(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===cr||e.mapping===lr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),md=this._renderer.getRenderTarget(),gd=this._renderer.getActiveCubeFace(),bd=this._renderer.getActiveMipmapLevel(),xd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:Wt,minFilter:Wt,generateMipmaps:!1,type:hi,format:wn,colorSpace:qt,depthBuffer:!1},s=$m(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=$m(e,t,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=R1(r)),this._blurMaterial=C1(r,e,t)}return s}_compileMaterial(e){let t=new ht(this._lodPlanes[0],e);this._renderer.compile(t,pd)}_sceneToCubeUV(e,t,i,s,r){let c=new Vt(90,1,t,i),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,f=u.toneMapping;u.getClearColor(Xm),u.toneMapping=rs,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(s),u.clearDepth(),u.setRenderTarget(null));let v=new Rt({name:"PMREM.Background",side:Sn,depthWrite:!1,depthTest:!1}),m=new ht(new Kn,v),p=!1,S=e.background;S?S.isColor&&(v.color.copy(S),e.background=null,p=!0):(v.color.copy(Xm),p=!0);for(let b=0;b<6;b++){let x=b%3;x===0?(c.up.set(0,l[b],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+h[b],r.y,r.z)):x===1?(c.up.set(0,0,l[b]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+h[b],r.z)):(c.up.set(0,l[b],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+h[b]));let M=this._cubeSize;Kl(s,x*M,b>2?M:0,M,M),u.setRenderTarget(s),p&&u.render(m,c),u.render(e,c)}m.geometry.dispose(),m.material.dispose(),u.toneMapping=f,u.autoClear=d,e.background=S}_textureToCubeUV(e,t){let i=this._renderer,s=e.mapping===cr||e.mapping===lr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ym()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Km());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new ht(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=e;let c=this._cubeSize;Kl(t,0,0,3*c,2*c),i.setRenderTarget(t),i.render(a,pd)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=jm[(s-r-1)%jm.length];this._blur(e,r-1,r,a,o)}t.autoClear=i}_blur(e,t,i,s,r){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,i,s,"latitudinal",r),this._halfBlur(a,e,i,i,s,"longitudinal",r)}_halfBlur(e,t,i,s,r,a,o){let c=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new ht(this._lodPlanes[s],l),d=l.uniforms,f=this._sizeLods[i]-1,g=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*mr-1),v=r/g,m=isFinite(r)?1+Math.floor(h*v):mr;m>mr&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${mr}`);let p=[],S=0;for(let T=0;T<mr;++T){let E=T/v,y=Math.exp(-E*E/2);p.push(y),T===0?S+=y:T<m&&(S+=2*y)}for(let T=0;T<p.length;T++)p[T]=p[T]/S;d.envMap.value=e.texture,d.samples.value=m,d.weights.value=p,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);let{_lodMax:b}=this;d.dTheta.value=g,d.mipInt.value=b-i;let x=this._sizeLods[s],M=3*x*(s>b-ga?s-b+ga:0),w=4*(this._cubeSize-x);Kl(t,M,w,3*x,2*x),c.setRenderTarget(t),c.render(u,pd)}};function R1(n){let e=[],t=[],i=[],s=n,r=n-ga+1+qm.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);t.push(o);let c=1/o;a>n-ga?c=qm[a-n+ga-1]:a===0&&(c=0),i.push(c);let l=1/(o-2),h=-l,u=1+l,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,g=6,v=3,m=2,p=1,S=new Float32Array(v*g*f),b=new Float32Array(m*g*f),x=new Float32Array(p*g*f);for(let w=0;w<f;w++){let T=w%3*2/3-1,E=w>2?0:-1,y=[T,E,0,T+2/3,E,0,T+2/3,E+1,0,T,E,0,T+2/3,E+1,0,T,E+1,0];S.set(y,v*g*w),b.set(d,m*g*w);let _=[w,w,w,w,w,w];x.set(_,p*g*w)}let M=new gt;M.setAttribute("position",new Pt(S,v)),M.setAttribute("uv",new Pt(b,m)),M.setAttribute("faceIndex",new Pt(x,p)),e.push(M),s>ga&&s--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function $m(n,e,t){let i=new vi(n,e,t);return i.texture.mapping=So,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Kl(n,e,t,i,s){n.viewport.set(e,t,i,s),n.scissor.set(e,t,i,s)}function C1(n,e,t){let i=new Float32Array(mr),s=new N(0,1,0);return new yn({name:"SphericalGaussianBlur",defines:{n:mr,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Rd(),fragmentShader:`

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
		`,blending:ss,depthTest:!1,depthWrite:!1})}function Km(){return new yn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Rd(),fragmentShader:`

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
		`,blending:ss,depthTest:!1,depthWrite:!1})}function Ym(){return new yn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Rd(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ss,depthTest:!1,depthWrite:!1})}function Rd(){return`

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
	`}function P1(n){let e=new WeakMap,t=null;function i(o){if(o&&o.isTexture){let c=o.mapping,l=c===ca||c===ul,h=c===cr||c===lr;if(l||h){let u=e.get(o),d=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==d)return t===null&&(t=new Jl(n)),u=l?t.fromEquirectangular(o,u):t.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),u.texture;if(u!==void 0)return u.texture;{let f=o.image;return l&&f&&f.height>0||h&&f&&s(f)?(t===null&&(t=new Jl(n)),u=l?t.fromEquirectangular(o):t.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),o.addEventListener("dispose",r),u.texture):null}}}return o}function s(o){let c=0,l=6;for(let h=0;h<l;h++)o[h]!==void 0&&c++;return c===l}function r(o){let c=o.target;c.removeEventListener("dispose",r);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:a}}function I1(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&Kr("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function L1(n,e,t,i){let s={},r=new WeakMap;function a(u){let d=u.target;d.index!==null&&e.remove(d.index);for(let g in d.attributes)e.remove(d.attributes[g]);d.removeEventListener("dispose",a),delete s[d.id];let f=r.get(d);f&&(e.remove(f),r.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function o(u,d){return s[d.id]===!0||(d.addEventListener("dispose",a),s[d.id]=!0,t.memory.geometries++),d}function c(u){let d=u.attributes;for(let f in d)e.update(d[f],n.ARRAY_BUFFER)}function l(u){let d=[],f=u.index,g=u.attributes.position,v=0;if(f!==null){let S=f.array;v=f.version;for(let b=0,x=S.length;b<x;b+=3){let M=S[b+0],w=S[b+1],T=S[b+2];d.push(M,w,w,T,T,M)}}else if(g!==void 0){let S=g.array;v=g.version;for(let b=0,x=S.length/3-1;b<x;b+=3){let M=b+0,w=b+1,T=b+2;d.push(M,w,w,T,T,M)}}else return;let m=new(cd(d)?qa:Wa)(d,1);m.version=v;let p=r.get(u);p&&e.remove(p),r.set(u,m)}function h(u){let d=r.get(u);if(d){let f=u.index;f!==null&&d.version<f.version&&l(u)}else l(u);return r.get(u)}return{get:o,update:c,getWireframeAttribute:h}}function D1(n,e,t){let i;function s(d){i=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function c(d,f){n.drawElements(i,f,r,d*a),t.update(f,i,1)}function l(d,f,g){g!==0&&(n.drawElementsInstanced(i,f,r,d*a,g),t.update(f,i,g))}function h(d,f,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,r,d,0,g);let m=0;for(let p=0;p<g;p++)m+=f[p];t.update(m,i,1)}function u(d,f,g,v){if(g===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<d.length;p++)l(d[p]/a,f[p],v[p]);else{m.multiDrawElementsInstancedWEBGL(i,f,0,r,d,0,v,0,g);let p=0;for(let S=0;S<g;S++)p+=f[S]*v[S];t.update(p,i,1)}}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function F1(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(r/3);break;case n.LINES:t.lines+=o*(r/2);break;case n.LINE_STRIP:t.lines+=o*(r-1);break;case n.LINE_LOOP:t.lines+=o*r;break;case n.POINTS:t.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function k1(n,e,t){let i=new WeakMap,s=new rt;function r(a,o,c){let l=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,d=i.get(o);if(d===void 0||d.count!==u){let y=function(){T.dispose(),i.delete(o),o.removeEventListener("dispose",y)};d!==void 0&&d.texture.dispose();let f=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],S=o.morphAttributes.color||[],b=0;f===!0&&(b=1),g===!0&&(b=2),v===!0&&(b=3);let x=o.attributes.position.count*b,M=1;x>e.maxTextureSize&&(M=Math.ceil(x/e.maxTextureSize),x=e.maxTextureSize);let w=new Float32Array(x*M*4*u),T=new Va(w,x,M,u);T.type=fn,T.needsUpdate=!0;let E=b*4;for(let _=0;_<u;_++){let R=m[_],L=p[_],D=S[_],k=x*M*4*_;for(let O=0;O<R.count;O++){let z=O*E;f===!0&&(s.fromBufferAttribute(R,O),w[k+z+0]=s.x,w[k+z+1]=s.y,w[k+z+2]=s.z,w[k+z+3]=0),g===!0&&(s.fromBufferAttribute(L,O),w[k+z+4]=s.x,w[k+z+5]=s.y,w[k+z+6]=s.z,w[k+z+7]=0),v===!0&&(s.fromBufferAttribute(D,O),w[k+z+8]=s.x,w[k+z+9]=s.y,w[k+z+10]=s.z,w[k+z+11]=D.itemSize===4?s.w:1)}}d={count:u,texture:T,size:new de(x,M)},i.set(o,d),o.addEventListener("dispose",y)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let f=0;for(let v=0;v<l.length;v++)f+=l[v];let g=o.morphTargetsRelative?1:1-f;c.getUniforms().setValue(n,"morphTargetBaseInfluence",g),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",d.texture,t),c.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:r}}function N1(n,e,t,i){let s=new WeakMap;function r(c){let l=i.render.frame,h=c.geometry,u=e.get(c,h);if(s.get(u)!==l&&(e.update(u),s.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),s.get(c)!==l&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let d=c.skeleton;s.get(d)!==l&&(d.update(),s.set(d,l))}return u}function a(){s=new WeakMap}function o(c){let l=c.target;l.removeEventListener("dispose",o),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:a}}var mg=new Yt,Jm=new Qa(1,1),gg=new Va,bg=new Oc,xg=new ja,Zm=[],Qm=[],eg=new Float32Array(16),tg=new Float32Array(9),ng=new Float32Array(4);function xa(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=Zm[s];if(r===void 0&&(r=new Float32Array(s),Zm[s]=r),e!==0){i.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(r,o)}return r}function Jt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Zt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Ql(n,e){let t=Qm[e];t===void 0&&(t=new Int32Array(e),Qm[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function U1(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function O1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Jt(t,e))return;n.uniform2fv(this.addr,e),Zt(t,e)}}function B1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Jt(t,e))return;n.uniform3fv(this.addr,e),Zt(t,e)}}function z1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Jt(t,e))return;n.uniform4fv(this.addr,e),Zt(t,e)}}function G1(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Jt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Zt(t,e)}else{if(Jt(t,i))return;ng.set(i),n.uniformMatrix2fv(this.addr,!1,ng),Zt(t,i)}}function H1(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Jt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Zt(t,e)}else{if(Jt(t,i))return;tg.set(i),n.uniformMatrix3fv(this.addr,!1,tg),Zt(t,i)}}function V1(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Jt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Zt(t,e)}else{if(Jt(t,i))return;eg.set(i),n.uniformMatrix4fv(this.addr,!1,eg),Zt(t,i)}}function W1(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function q1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Jt(t,e))return;n.uniform2iv(this.addr,e),Zt(t,e)}}function X1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Jt(t,e))return;n.uniform3iv(this.addr,e),Zt(t,e)}}function j1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Jt(t,e))return;n.uniform4iv(this.addr,e),Zt(t,e)}}function $1(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function K1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Jt(t,e))return;n.uniform2uiv(this.addr,e),Zt(t,e)}}function Y1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Jt(t,e))return;n.uniform3uiv(this.addr,e),Zt(t,e)}}function J1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Jt(t,e))return;n.uniform4uiv(this.addr,e),Zt(t,e)}}function Z1(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(Jm.compareFunction=sd,r=Jm):r=mg,t.setTexture2D(e||r,s)}function Q1(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||bg,s)}function ey(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTextureCube(e||xg,s)}function ty(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||gg,s)}function ny(n){switch(n){case 5126:return U1;case 35664:return O1;case 35665:return B1;case 35666:return z1;case 35674:return G1;case 35675:return H1;case 35676:return V1;case 5124:case 35670:return W1;case 35667:case 35671:return q1;case 35668:case 35672:return X1;case 35669:case 35673:return j1;case 5125:return $1;case 36294:return K1;case 36295:return Y1;case 36296:return J1;case 35678:case 36198:case 36298:case 36306:case 35682:return Z1;case 35679:case 36299:case 36307:return Q1;case 35680:case 36300:case 36308:case 36293:return ey;case 36289:case 36303:case 36311:case 36292:return ty}}function iy(n,e){n.uniform1fv(this.addr,e)}function sy(n,e){let t=xa(e,this.size,2);n.uniform2fv(this.addr,t)}function ry(n,e){let t=xa(e,this.size,3);n.uniform3fv(this.addr,t)}function ay(n,e){let t=xa(e,this.size,4);n.uniform4fv(this.addr,t)}function oy(n,e){let t=xa(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function cy(n,e){let t=xa(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function ly(n,e){let t=xa(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function hy(n,e){n.uniform1iv(this.addr,e)}function uy(n,e){n.uniform2iv(this.addr,e)}function dy(n,e){n.uniform3iv(this.addr,e)}function fy(n,e){n.uniform4iv(this.addr,e)}function py(n,e){n.uniform1uiv(this.addr,e)}function my(n,e){n.uniform2uiv(this.addr,e)}function gy(n,e){n.uniform3uiv(this.addr,e)}function by(n,e){n.uniform4uiv(this.addr,e)}function xy(n,e,t){let i=this.cache,s=e.length,r=Ql(t,s);Jt(i,r)||(n.uniform1iv(this.addr,r),Zt(i,r));for(let a=0;a!==s;++a)t.setTexture2D(e[a]||mg,r[a])}function vy(n,e,t){let i=this.cache,s=e.length,r=Ql(t,s);Jt(i,r)||(n.uniform1iv(this.addr,r),Zt(i,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||bg,r[a])}function _y(n,e,t){let i=this.cache,s=e.length,r=Ql(t,s);Jt(i,r)||(n.uniform1iv(this.addr,r),Zt(i,r));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||xg,r[a])}function yy(n,e,t){let i=this.cache,s=e.length,r=Ql(t,s);Jt(i,r)||(n.uniform1iv(this.addr,r),Zt(i,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||gg,r[a])}function My(n){switch(n){case 5126:return iy;case 35664:return sy;case 35665:return ry;case 35666:return ay;case 35674:return oy;case 35675:return cy;case 35676:return ly;case 5124:case 35670:return hy;case 35667:case 35671:return uy;case 35668:case 35672:return dy;case 35669:case 35673:return fy;case 5125:return py;case 36294:return my;case 36295:return gy;case 36296:return by;case 35678:case 36198:case 36298:case 36306:case 35682:return xy;case 35679:case 36299:case 36307:return vy;case 35680:case 36300:case 36308:case 36293:return _y;case 36289:case 36303:case 36311:case 36292:return yy}}var _d=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=ny(t.type)}},yd=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=My(t.type)}},Md=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],i)}}},vd=/(\w+)(\])?(\[|\.)?/g;function ig(n,e){n.seq.push(e),n.map[e.id]=e}function Sy(n,e,t){let i=n.name,s=i.length;for(vd.lastIndex=0;;){let r=vd.exec(i),a=vd.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){ig(t,l===void 0?new _d(o,n,e):new yd(o,n,e));break}else{let u=t.map[o];u===void 0&&(u=new Md(o),ig(t,u)),t=u}}}var ba=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=e.getActiveUniform(t,s),a=e.getUniformLocation(t,r.name);Sy(r,a,this)}}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],c=i[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&i.push(a)}return i}};function sg(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var wy=37297,Ty=0;function Ey(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}var rg=new Ke;function Ay(n){st._getMatrix(rg,st.workingColorSpace,n);let e=`mat3( ${rg.elements.map(t=>t.toFixed(4))} )`;switch(st.getTransfer(n)){case Ga:return[e,"LinearTransferOETF"];case _t:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function ag(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+Ey(n.getShaderSource(e),o)}else return r}function Ry(n,e){let t=Ay(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Cy(n,e){let t;switch(e){case bm:t="Linear";break;case xm:t="Reinhard";break;case vm:t="Cineon";break;case hl:t="ACESFilmic";break;case ym:t="AgX";break;case Mm:t="Neutral";break;case _m:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Yl=new N;function Py(){st.getLuminanceCoefficients(Yl);let n=Yl.x.toFixed(4),e=Yl.y.toFixed(4),t=Yl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Iy(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Co).join(`
`)}function Ly(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function Dy(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function Co(n){return n!==""}function og(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function cg(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Fy=/^[ \t]*#include +<([\w\d./]+)>/gm;function Sd(n){return n.replace(Fy,Ny)}var ky=new Map;function Ny(n,e){let t=Ze[e];if(t===void 0){let i=ky.get(e);if(i!==void 0)t=Ze[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return Sd(t)}var Uy=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function lg(n){return n.replace(Uy,Oy)}function Oy(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function hg(n){let e=`precision ${n.precision} float;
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
	`;return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function By(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Wu?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===Yp?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===wi&&(e="SHADOWMAP_TYPE_VSM"),e}function zy(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case cr:case lr:e="ENVMAP_TYPE_CUBE";break;case So:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Gy(n){let e="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case lr:e="ENVMAP_MODE_REFRACTION";break}return e}function Hy(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case ju:e="ENVMAP_BLENDING_MULTIPLY";break;case mm:e="ENVMAP_BLENDING_MIX";break;case gm:e="ENVMAP_BLENDING_ADD";break}return e}function Vy(n){let e=n.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function Wy(n,e,t,i){let s=n.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,c=By(t),l=zy(t),h=Gy(t),u=Hy(t),d=Vy(t),f=Iy(t),g=Ly(r),v=s.createProgram(),m,p,S=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Co).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Co).join(`
`),p.length>0&&(p+=`
`)):(m=[hg(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Co).join(`
`),p=[hg(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==rs?"#define TONE_MAPPING":"",t.toneMapping!==rs?Ze.tonemapping_pars_fragment:"",t.toneMapping!==rs?Cy("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ze.colorspace_pars_fragment,Ry("linearToOutputTexel",t.outputColorSpace),Py(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Co).join(`
`)),a=Sd(a),a=og(a,t),a=cg(a,t),o=Sd(o),o=og(o,t),o=cg(o,t),a=lg(a),o=lg(o),t.isRawShaderMaterial!==!0&&(S=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===rd?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===rd?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let b=S+m+a,x=S+p+o,M=sg(s,s.VERTEX_SHADER,b),w=sg(s,s.FRAGMENT_SHADER,x);s.attachShader(v,M),s.attachShader(v,w),t.index0AttributeName!==void 0?s.bindAttribLocation(v,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function T(R){if(n.debug.checkShaderErrors){let L=s.getProgramInfoLog(v)||"",D=s.getShaderInfoLog(M)||"",k=s.getShaderInfoLog(w)||"",O=L.trim(),z=D.trim(),K=k.trim(),V=!0,ee=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(V=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,v,M,w);else{let se=ag(s,M,"vertex"),fe=ag(s,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+O+`
`+se+`
`+fe)}else O!==""?console.warn("THREE.WebGLProgram: Program Info Log:",O):(z===""||K==="")&&(ee=!1);ee&&(R.diagnostics={runnable:V,programLog:O,vertexShader:{log:z,prefix:m},fragmentShader:{log:K,prefix:p}})}s.deleteShader(M),s.deleteShader(w),E=new ba(s,v),y=Dy(s,v)}let E;this.getUniforms=function(){return E===void 0&&T(this),E};let y;this.getAttributes=function(){return y===void 0&&T(this),y};let _=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return _===!1&&(_=s.getProgramParameter(v,wy)),_},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Ty++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=M,this.fragmentShader=w,this}var qy=0,wd=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(i),a=this._getShaderCacheForMaterial(e);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new Td(e),t.set(e,i)),i}},Td=class{constructor(e){this.id=qy++,this.code=e,this.usedTimes=0}};function Xy(n,e,t,i,s,r,a){let o=new Jr,c=new wd,l=new Set,h=[],u=s.logarithmicDepthBuffer,d=s.vertexTextures,f=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(y){return l.add(y),y===0?"uv":`uv${y}`}function m(y,_,R,L,D){let k=L.fog,O=D.geometry,z=y.isMeshStandardMaterial?L.environment:null,K=(y.isMeshStandardMaterial?t:e).get(y.envMap||z),V=K&&K.mapping===So?K.image.height:null,ee=g[y.type];y.precision!==null&&(f=s.getMaxPrecision(y.precision),f!==y.precision&&console.warn("THREE.WebGLProgram.getParameters:",y.precision,"not supported, using",f,"instead."));let se=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,fe=se!==void 0?se.length:0,Fe=0;O.morphAttributes.position!==void 0&&(Fe=1),O.morphAttributes.normal!==void 0&&(Fe=2),O.morphAttributes.color!==void 0&&(Fe=3);let ze,$e,Ne,j;if(ee){let bt=Ti[ee];ze=bt.vertexShader,$e=bt.fragmentShader}else ze=y.vertexShader,$e=y.fragmentShader,c.update(y),Ne=c.getVertexShaderID(y),j=c.getFragmentShaderID(y);let te=n.getRenderTarget(),Se=n.state.buffers.depth.getReversed(),Ue=D.isInstancedMesh===!0,Re=D.isBatchedMesh===!0,nt=!!y.map,Et=!!y.matcap,F=!!K,ie=!!y.aoMap,Z=!!y.lightMap,J=!!y.bumpMap,Y=!!y.normalMap,pe=!!y.displacementMap,re=!!y.emissiveMap,me=!!y.metalnessMap,qe=!!y.roughnessMap,We=y.anisotropy>0,I=y.clearcoat>0,A=y.dispersion>0,H=y.iridescence>0,X=y.sheen>0,ne=y.transmission>0,$=We&&!!y.anisotropyMap,Le=I&&!!y.clearcoatMap,ue=I&&!!y.clearcoatNormalMap,Ce=I&&!!y.clearcoatRoughnessMap,Pe=H&&!!y.iridescenceMap,ae=H&&!!y.iridescenceThicknessMap,Me=X&&!!y.sheenColorMap,He=X&&!!y.sheenRoughnessMap,ke=!!y.specularMap,ve=!!y.specularColorMap,Ye=!!y.specularIntensityMap,U=ne&&!!y.transmissionMap,le=ne&&!!y.thicknessMap,ge=!!y.gradientMap,Te=!!y.alphaMap,oe=y.alphaTest>0,Q=!!y.alphaHash,Ie=!!y.extensions,Xe=rs;y.toneMapped&&(te===null||te.isXRRenderTarget===!0)&&(Xe=n.toneMapping);let At={shaderID:ee,shaderType:y.type,shaderName:y.name,vertexShader:ze,fragmentShader:$e,defines:y.defines,customVertexShaderID:Ne,customFragmentShaderID:j,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:f,batching:Re,batchingColor:Re&&D._colorsTexture!==null,instancing:Ue,instancingColor:Ue&&D.instanceColor!==null,instancingMorph:Ue&&D.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:te===null?n.outputColorSpace:te.isXRRenderTarget===!0?te.texture.colorSpace:qt,alphaToCoverage:!!y.alphaToCoverage,map:nt,matcap:Et,envMap:F,envMapMode:F&&K.mapping,envMapCubeUVHeight:V,aoMap:ie,lightMap:Z,bumpMap:J,normalMap:Y,displacementMap:d&&pe,emissiveMap:re,normalMapObjectSpace:Y&&y.normalMapType===Am,normalMapTangentSpace:Y&&y.normalMapType===id,metalnessMap:me,roughnessMap:qe,anisotropy:We,anisotropyMap:$,clearcoat:I,clearcoatMap:Le,clearcoatNormalMap:ue,clearcoatRoughnessMap:Ce,dispersion:A,iridescence:H,iridescenceMap:Pe,iridescenceThicknessMap:ae,sheen:X,sheenColorMap:Me,sheenRoughnessMap:He,specularMap:ke,specularColorMap:ve,specularIntensityMap:Ye,transmission:ne,transmissionMap:U,thicknessMap:le,gradientMap:ge,opaque:y.transparent===!1&&y.blending===Js&&y.alphaToCoverage===!1,alphaMap:Te,alphaTest:oe,alphaHash:Q,combine:y.combine,mapUv:nt&&v(y.map.channel),aoMapUv:ie&&v(y.aoMap.channel),lightMapUv:Z&&v(y.lightMap.channel),bumpMapUv:J&&v(y.bumpMap.channel),normalMapUv:Y&&v(y.normalMap.channel),displacementMapUv:pe&&v(y.displacementMap.channel),emissiveMapUv:re&&v(y.emissiveMap.channel),metalnessMapUv:me&&v(y.metalnessMap.channel),roughnessMapUv:qe&&v(y.roughnessMap.channel),anisotropyMapUv:$&&v(y.anisotropyMap.channel),clearcoatMapUv:Le&&v(y.clearcoatMap.channel),clearcoatNormalMapUv:ue&&v(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ce&&v(y.clearcoatRoughnessMap.channel),iridescenceMapUv:Pe&&v(y.iridescenceMap.channel),iridescenceThicknessMapUv:ae&&v(y.iridescenceThicknessMap.channel),sheenColorMapUv:Me&&v(y.sheenColorMap.channel),sheenRoughnessMapUv:He&&v(y.sheenRoughnessMap.channel),specularMapUv:ke&&v(y.specularMap.channel),specularColorMapUv:ve&&v(y.specularColorMap.channel),specularIntensityMapUv:Ye&&v(y.specularIntensityMap.channel),transmissionMapUv:U&&v(y.transmissionMap.channel),thicknessMapUv:le&&v(y.thicknessMap.channel),alphaMapUv:Te&&v(y.alphaMap.channel),vertexTangents:!!O.attributes.tangent&&(Y||We),vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!O.attributes.uv&&(nt||Te),fog:!!k,useFog:y.fog===!0,fogExp2:!!k&&k.isFogExp2,flatShading:y.flatShading===!0&&y.wireframe===!1,sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:Se,skinning:D.isSkinnedMesh===!0,morphTargets:O.morphAttributes.position!==void 0,morphNormals:O.morphAttributes.normal!==void 0,morphColors:O.morphAttributes.color!==void 0,morphTargetsCount:fe,morphTextureStride:Fe,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbes:_.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:y.dithering,shadowMapEnabled:n.shadowMap.enabled&&R.length>0,shadowMapType:n.shadowMap.type,toneMapping:Xe,decodeVideoTexture:nt&&y.map.isVideoTexture===!0&&st.getTransfer(y.map.colorSpace)===_t,decodeVideoTextureEmissive:re&&y.emissiveMap.isVideoTexture===!0&&st.getTransfer(y.emissiveMap.colorSpace)===_t,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===kt,flipSided:y.side===Sn,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:Ie&&y.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ie&&y.extensions.multiDraw===!0||Re)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return At.vertexUv1s=l.has(1),At.vertexUv2s=l.has(2),At.vertexUv3s=l.has(3),l.clear(),At}function p(y){let _=[];if(y.shaderID?_.push(y.shaderID):(_.push(y.customVertexShaderID),_.push(y.customFragmentShaderID)),y.defines!==void 0)for(let R in y.defines)_.push(R),_.push(y.defines[R]);return y.isRawShaderMaterial===!1&&(S(_,y),b(_,y),_.push(n.outputColorSpace)),_.push(y.customProgramCacheKey),_.join()}function S(y,_){y.push(_.precision),y.push(_.outputColorSpace),y.push(_.envMapMode),y.push(_.envMapCubeUVHeight),y.push(_.mapUv),y.push(_.alphaMapUv),y.push(_.lightMapUv),y.push(_.aoMapUv),y.push(_.bumpMapUv),y.push(_.normalMapUv),y.push(_.displacementMapUv),y.push(_.emissiveMapUv),y.push(_.metalnessMapUv),y.push(_.roughnessMapUv),y.push(_.anisotropyMapUv),y.push(_.clearcoatMapUv),y.push(_.clearcoatNormalMapUv),y.push(_.clearcoatRoughnessMapUv),y.push(_.iridescenceMapUv),y.push(_.iridescenceThicknessMapUv),y.push(_.sheenColorMapUv),y.push(_.sheenRoughnessMapUv),y.push(_.specularMapUv),y.push(_.specularColorMapUv),y.push(_.specularIntensityMapUv),y.push(_.transmissionMapUv),y.push(_.thicknessMapUv),y.push(_.combine),y.push(_.fogExp2),y.push(_.sizeAttenuation),y.push(_.morphTargetsCount),y.push(_.morphAttributeCount),y.push(_.numDirLights),y.push(_.numPointLights),y.push(_.numSpotLights),y.push(_.numSpotLightMaps),y.push(_.numHemiLights),y.push(_.numRectAreaLights),y.push(_.numDirLightShadows),y.push(_.numPointLightShadows),y.push(_.numSpotLightShadows),y.push(_.numSpotLightShadowsWithMaps),y.push(_.numLightProbes),y.push(_.shadowMapType),y.push(_.toneMapping),y.push(_.numClippingPlanes),y.push(_.numClipIntersection),y.push(_.depthPacking)}function b(y,_){o.disableAll(),_.supportsVertexTextures&&o.enable(0),_.instancing&&o.enable(1),_.instancingColor&&o.enable(2),_.instancingMorph&&o.enable(3),_.matcap&&o.enable(4),_.envMap&&o.enable(5),_.normalMapObjectSpace&&o.enable(6),_.normalMapTangentSpace&&o.enable(7),_.clearcoat&&o.enable(8),_.iridescence&&o.enable(9),_.alphaTest&&o.enable(10),_.vertexColors&&o.enable(11),_.vertexAlphas&&o.enable(12),_.vertexUv1s&&o.enable(13),_.vertexUv2s&&o.enable(14),_.vertexUv3s&&o.enable(15),_.vertexTangents&&o.enable(16),_.anisotropy&&o.enable(17),_.alphaHash&&o.enable(18),_.batching&&o.enable(19),_.dispersion&&o.enable(20),_.batchingColor&&o.enable(21),_.gradientMap&&o.enable(22),y.push(o.mask),o.disableAll(),_.fog&&o.enable(0),_.useFog&&o.enable(1),_.flatShading&&o.enable(2),_.logarithmicDepthBuffer&&o.enable(3),_.reversedDepthBuffer&&o.enable(4),_.skinning&&o.enable(5),_.morphTargets&&o.enable(6),_.morphNormals&&o.enable(7),_.morphColors&&o.enable(8),_.premultipliedAlpha&&o.enable(9),_.shadowMapEnabled&&o.enable(10),_.doubleSided&&o.enable(11),_.flipSided&&o.enable(12),_.useDepthPacking&&o.enable(13),_.dithering&&o.enable(14),_.transmission&&o.enable(15),_.sheen&&o.enable(16),_.opaque&&o.enable(17),_.pointsUvs&&o.enable(18),_.decodeVideoTexture&&o.enable(19),_.decodeVideoTextureEmissive&&o.enable(20),_.alphaToCoverage&&o.enable(21),y.push(o.mask)}function x(y){let _=g[y.type],R;if(_){let L=Ti[_];R=Om.clone(L.uniforms)}else R=y.uniforms;return R}function M(y,_){let R;for(let L=0,D=h.length;L<D;L++){let k=h[L];if(k.cacheKey===_){R=k,++R.usedTimes;break}}return R===void 0&&(R=new Wy(n,_,y,r),h.push(R)),R}function w(y){if(--y.usedTimes===0){let _=h.indexOf(y);h[_]=h[h.length-1],h.pop(),y.destroy()}}function T(y){c.remove(y)}function E(){c.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:x,acquireProgram:M,releaseProgram:w,releaseShaderCache:T,programs:h,dispose:E}}function jy(){let n=new WeakMap;function e(a){return n.has(a)}function t(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,c){n.get(a)[o]=c}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function $y(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function ug(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function dg(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function a(u,d,f,g,v,m){let p=n[e];return p===void 0?(p={id:u.id,object:u,geometry:d,material:f,groupOrder:g,renderOrder:u.renderOrder,z:v,group:m},n[e]=p):(p.id=u.id,p.object=u,p.geometry=d,p.material=f,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=v,p.group=m),e++,p}function o(u,d,f,g,v,m){let p=a(u,d,f,g,v,m);f.transmission>0?i.push(p):f.transparent===!0?s.push(p):t.push(p)}function c(u,d,f,g,v,m){let p=a(u,d,f,g,v,m);f.transmission>0?i.unshift(p):f.transparent===!0?s.unshift(p):t.unshift(p)}function l(u,d){t.length>1&&t.sort(u||$y),i.length>1&&i.sort(d||ug),s.length>1&&s.sort(d||ug)}function h(){for(let u=e,d=n.length;u<d;u++){let f=n[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:o,unshift:c,finish:h,sort:l}}function Ky(){let n=new WeakMap;function e(i,s){let r=n.get(i),a;return r===void 0?(a=new dg,n.set(i,[a])):s>=r.length?(a=new dg,r.push(a)):a=r[s],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function Yy(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new N,color:new De};break;case"SpotLight":t={position:new N,direction:new N,color:new De,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new N,color:new De,distance:0,decay:0};break;case"HemisphereLight":t={direction:new N,skyColor:new De,groundColor:new De};break;case"RectAreaLight":t={color:new De,position:new N,halfWidth:new N,halfHeight:new N};break}return n[e.id]=t,t}}}function Jy(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new de};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new de};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new de,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var Zy=0;function Qy(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function eM(n){let e=new Yy,t=Jy(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new N);let s=new N,r=new je,a=new je;function o(l){let h=0,u=0,d=0;for(let y=0;y<9;y++)i.probe[y].set(0,0,0);let f=0,g=0,v=0,m=0,p=0,S=0,b=0,x=0,M=0,w=0,T=0;l.sort(Qy);for(let y=0,_=l.length;y<_;y++){let R=l[y],L=R.color,D=R.intensity,k=R.distance,O=R.shadow&&R.shadow.map?R.shadow.map.texture:null;if(R.isAmbientLight)h+=L.r*D,u+=L.g*D,d+=L.b*D;else if(R.isLightProbe){for(let z=0;z<9;z++)i.probe[z].addScaledVector(R.sh.coefficients[z],D);T++}else if(R.isDirectionalLight){let z=e.get(R);if(z.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let K=R.shadow,V=t.get(R);V.shadowIntensity=K.intensity,V.shadowBias=K.bias,V.shadowNormalBias=K.normalBias,V.shadowRadius=K.radius,V.shadowMapSize=K.mapSize,i.directionalShadow[f]=V,i.directionalShadowMap[f]=O,i.directionalShadowMatrix[f]=R.shadow.matrix,S++}i.directional[f]=z,f++}else if(R.isSpotLight){let z=e.get(R);z.position.setFromMatrixPosition(R.matrixWorld),z.color.copy(L).multiplyScalar(D),z.distance=k,z.coneCos=Math.cos(R.angle),z.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),z.decay=R.decay,i.spot[v]=z;let K=R.shadow;if(R.map&&(i.spotLightMap[M]=R.map,M++,K.updateMatrices(R),R.castShadow&&w++),i.spotLightMatrix[v]=K.matrix,R.castShadow){let V=t.get(R);V.shadowIntensity=K.intensity,V.shadowBias=K.bias,V.shadowNormalBias=K.normalBias,V.shadowRadius=K.radius,V.shadowMapSize=K.mapSize,i.spotShadow[v]=V,i.spotShadowMap[v]=O,x++}v++}else if(R.isRectAreaLight){let z=e.get(R);z.color.copy(L).multiplyScalar(D),z.halfWidth.set(R.width*.5,0,0),z.halfHeight.set(0,R.height*.5,0),i.rectArea[m]=z,m++}else if(R.isPointLight){let z=e.get(R);if(z.color.copy(R.color).multiplyScalar(R.intensity),z.distance=R.distance,z.decay=R.decay,R.castShadow){let K=R.shadow,V=t.get(R);V.shadowIntensity=K.intensity,V.shadowBias=K.bias,V.shadowNormalBias=K.normalBias,V.shadowRadius=K.radius,V.shadowMapSize=K.mapSize,V.shadowCameraNear=K.camera.near,V.shadowCameraFar=K.camera.far,i.pointShadow[g]=V,i.pointShadowMap[g]=O,i.pointShadowMatrix[g]=R.shadow.matrix,b++}i.point[g]=z,g++}else if(R.isHemisphereLight){let z=e.get(R);z.skyColor.copy(R.color).multiplyScalar(D),z.groundColor.copy(R.groundColor).multiplyScalar(D),i.hemi[p]=z,p++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=xe.LTC_FLOAT_1,i.rectAreaLTC2=xe.LTC_FLOAT_2):(i.rectAreaLTC1=xe.LTC_HALF_1,i.rectAreaLTC2=xe.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=d;let E=i.hash;(E.directionalLength!==f||E.pointLength!==g||E.spotLength!==v||E.rectAreaLength!==m||E.hemiLength!==p||E.numDirectionalShadows!==S||E.numPointShadows!==b||E.numSpotShadows!==x||E.numSpotMaps!==M||E.numLightProbes!==T)&&(i.directional.length=f,i.spot.length=v,i.rectArea.length=m,i.point.length=g,i.hemi.length=p,i.directionalShadow.length=S,i.directionalShadowMap.length=S,i.pointShadow.length=b,i.pointShadowMap.length=b,i.spotShadow.length=x,i.spotShadowMap.length=x,i.directionalShadowMatrix.length=S,i.pointShadowMatrix.length=b,i.spotLightMatrix.length=x+M-w,i.spotLightMap.length=M,i.numSpotLightShadowsWithMaps=w,i.numLightProbes=T,E.directionalLength=f,E.pointLength=g,E.spotLength=v,E.rectAreaLength=m,E.hemiLength=p,E.numDirectionalShadows=S,E.numPointShadows=b,E.numSpotShadows=x,E.numSpotMaps=M,E.numLightProbes=T,i.version=Zy++)}function c(l,h){let u=0,d=0,f=0,g=0,v=0,m=h.matrixWorldInverse;for(let p=0,S=l.length;p<S;p++){let b=l[p];if(b.isDirectionalLight){let x=i.directional[u];x.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(m),u++}else if(b.isSpotLight){let x=i.spot[f];x.position.setFromMatrixPosition(b.matrixWorld),x.position.applyMatrix4(m),x.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(m),f++}else if(b.isRectAreaLight){let x=i.rectArea[g];x.position.setFromMatrixPosition(b.matrixWorld),x.position.applyMatrix4(m),a.identity(),r.copy(b.matrixWorld),r.premultiply(m),a.extractRotation(r),x.halfWidth.set(b.width*.5,0,0),x.halfHeight.set(0,b.height*.5,0),x.halfWidth.applyMatrix4(a),x.halfHeight.applyMatrix4(a),g++}else if(b.isPointLight){let x=i.point[d];x.position.setFromMatrixPosition(b.matrixWorld),x.position.applyMatrix4(m),d++}else if(b.isHemisphereLight){let x=i.hemi[v];x.direction.setFromMatrixPosition(b.matrixWorld),x.direction.transformDirection(m),v++}}}return{setup:o,setupView:c,state:i}}function fg(n){let e=new eM(n),t=[],i=[];function s(h){l.camera=h,t.length=0,i.length=0}function r(h){t.push(h)}function a(h){i.push(h)}function o(){e.setup(t)}function c(h){e.setupView(t,h)}let l={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:o,setupLightsView:c,pushLight:r,pushShadow:a}}function tM(n){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new fg(n),e.set(s,[o])):r>=a.length?(o=new fg(n),a.push(o)):o=a[r],o}function i(){e=new WeakMap}return{get:t,dispose:i}}var nM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,iM=`uniform sampler2D shadow_pass;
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
}`;function sM(n,e,t){let i=new na,s=new de,r=new de,a=new rt,o=new $c({depthPacking:Em}),c=new Kc,l={},h=t.maxTextureSize,u={[ai]:Sn,[Sn]:ai,[kt]:kt},d=new yn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new de},radius:{value:4}},vertexShader:nM,fragmentShader:iM}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let g=new gt;g.setAttribute("position",new Pt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new ht(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Wu;let p=this.type;this.render=function(w,T,E){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||w.length===0)return;let y=n.getRenderTarget(),_=n.getActiveCubeFace(),R=n.getActiveMipmapLevel(),L=n.state;L.setBlending(ss),L.buffers.depth.getReversed()===!0?L.buffers.color.setClear(0,0,0,0):L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);let D=p!==wi&&this.type===wi,k=p===wi&&this.type!==wi;for(let O=0,z=w.length;O<z;O++){let K=w[O],V=K.shadow;if(V===void 0){console.warn("THREE.WebGLShadowMap:",K,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;s.copy(V.mapSize);let ee=V.getFrameExtents();if(s.multiply(ee),r.copy(V.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/ee.x),s.x=r.x*ee.x,V.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/ee.y),s.y=r.y*ee.y,V.mapSize.y=r.y)),V.map===null||D===!0||k===!0){let fe=this.type!==wi?{minFilter:an,magFilter:an}:{};V.map!==null&&V.map.dispose(),V.map=new vi(s.x,s.y,fe),V.map.texture.name=K.name+".shadowMap",V.camera.updateProjectionMatrix()}n.setRenderTarget(V.map),n.clear();let se=V.getViewportCount();for(let fe=0;fe<se;fe++){let Fe=V.getViewport(fe);a.set(r.x*Fe.x,r.y*Fe.y,r.x*Fe.z,r.y*Fe.w),L.viewport(a),V.updateMatrices(K,fe),i=V.getFrustum(),x(T,E,V.camera,K,this.type)}V.isPointLightShadow!==!0&&this.type===wi&&S(V,E),V.needsUpdate=!1}p=this.type,m.needsUpdate=!1,n.setRenderTarget(y,_,R)};function S(w,T){let E=e.update(v);d.defines.VSM_SAMPLES!==w.blurSamples&&(d.defines.VSM_SAMPLES=w.blurSamples,f.defines.VSM_SAMPLES=w.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new vi(s.x,s.y)),d.uniforms.shadow_pass.value=w.map.texture,d.uniforms.resolution.value=w.mapSize,d.uniforms.radius.value=w.radius,n.setRenderTarget(w.mapPass),n.clear(),n.renderBufferDirect(T,null,E,d,v,null),f.uniforms.shadow_pass.value=w.mapPass.texture,f.uniforms.resolution.value=w.mapSize,f.uniforms.radius.value=w.radius,n.setRenderTarget(w.map),n.clear(),n.renderBufferDirect(T,null,E,f,v,null)}function b(w,T,E,y){let _=null,R=E.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(R!==void 0)_=R;else if(_=E.isPointLight===!0?c:o,n.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0||T.alphaToCoverage===!0){let L=_.uuid,D=T.uuid,k=l[L];k===void 0&&(k={},l[L]=k);let O=k[D];O===void 0&&(O=_.clone(),k[D]=O,T.addEventListener("dispose",M)),_=O}if(_.visible=T.visible,_.wireframe=T.wireframe,y===wi?_.side=T.shadowSide!==null?T.shadowSide:T.side:_.side=T.shadowSide!==null?T.shadowSide:u[T.side],_.alphaMap=T.alphaMap,_.alphaTest=T.alphaToCoverage===!0?.5:T.alphaTest,_.map=T.map,_.clipShadows=T.clipShadows,_.clippingPlanes=T.clippingPlanes,_.clipIntersection=T.clipIntersection,_.displacementMap=T.displacementMap,_.displacementScale=T.displacementScale,_.displacementBias=T.displacementBias,_.wireframeLinewidth=T.wireframeLinewidth,_.linewidth=T.linewidth,E.isPointLight===!0&&_.isMeshDistanceMaterial===!0){let L=n.properties.get(_);L.light=E}return _}function x(w,T,E,y,_){if(w.visible===!1)return;if(w.layers.test(T.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&_===wi)&&(!w.frustumCulled||i.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,w.matrixWorld);let D=e.update(w),k=w.material;if(Array.isArray(k)){let O=D.groups;for(let z=0,K=O.length;z<K;z++){let V=O[z],ee=k[V.materialIndex];if(ee&&ee.visible){let se=b(w,ee,y,_);w.onBeforeShadow(n,w,T,E,D,se,V),n.renderBufferDirect(E,null,D,se,w,V),w.onAfterShadow(n,w,T,E,D,se,V)}}}else if(k.visible){let O=b(w,k,y,_);w.onBeforeShadow(n,w,T,E,D,O,null),n.renderBufferDirect(E,null,D,O,w,null),w.onAfterShadow(n,w,T,E,D,O,null)}}let L=w.children;for(let D=0,k=L.length;D<k;D++)x(L[D],T,E,y,_)}function M(w){w.target.removeEventListener("dispose",M);for(let E in l){let y=l[E],_=w.target.uuid;_ in y&&(y[_].dispose(),delete y[_])}}}var rM={[il]:sl,[rl]:cl,[al]:ll,[Zs]:ol,[sl]:il,[cl]:rl,[ll]:al,[ol]:Zs};function aM(n,e){function t(){let U=!1,le=new rt,ge=null,Te=new rt(0,0,0,0);return{setMask:function(oe){ge!==oe&&!U&&(n.colorMask(oe,oe,oe,oe),ge=oe)},setLocked:function(oe){U=oe},setClear:function(oe,Q,Ie,Xe,At){At===!0&&(oe*=Xe,Q*=Xe,Ie*=Xe),le.set(oe,Q,Ie,Xe),Te.equals(le)===!1&&(n.clearColor(oe,Q,Ie,Xe),Te.copy(le))},reset:function(){U=!1,ge=null,Te.set(-1,0,0,0)}}}function i(){let U=!1,le=!1,ge=null,Te=null,oe=null;return{setReversed:function(Q){if(le!==Q){let Ie=e.get("EXT_clip_control");Q?Ie.clipControlEXT(Ie.LOWER_LEFT_EXT,Ie.ZERO_TO_ONE_EXT):Ie.clipControlEXT(Ie.LOWER_LEFT_EXT,Ie.NEGATIVE_ONE_TO_ONE_EXT),le=Q;let Xe=oe;oe=null,this.setClear(Xe)}},getReversed:function(){return le},setTest:function(Q){Q?te(n.DEPTH_TEST):Se(n.DEPTH_TEST)},setMask:function(Q){ge!==Q&&!U&&(n.depthMask(Q),ge=Q)},setFunc:function(Q){if(le&&(Q=rM[Q]),Te!==Q){switch(Q){case il:n.depthFunc(n.NEVER);break;case sl:n.depthFunc(n.ALWAYS);break;case rl:n.depthFunc(n.LESS);break;case Zs:n.depthFunc(n.LEQUAL);break;case al:n.depthFunc(n.EQUAL);break;case ol:n.depthFunc(n.GEQUAL);break;case cl:n.depthFunc(n.GREATER);break;case ll:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Te=Q}},setLocked:function(Q){U=Q},setClear:function(Q){oe!==Q&&(le&&(Q=1-Q),n.clearDepth(Q),oe=Q)},reset:function(){U=!1,ge=null,Te=null,oe=null,le=!1}}}function s(){let U=!1,le=null,ge=null,Te=null,oe=null,Q=null,Ie=null,Xe=null,At=null;return{setTest:function(bt){U||(bt?te(n.STENCIL_TEST):Se(n.STENCIL_TEST))},setMask:function(bt){le!==bt&&!U&&(n.stencilMask(bt),le=bt)},setFunc:function(bt,Ui,pi){(ge!==bt||Te!==Ui||oe!==pi)&&(n.stencilFunc(bt,Ui,pi),ge=bt,Te=Ui,oe=pi)},setOp:function(bt,Ui,pi){(Q!==bt||Ie!==Ui||Xe!==pi)&&(n.stencilOp(bt,Ui,pi),Q=bt,Ie=Ui,Xe=pi)},setLocked:function(bt){U=bt},setClear:function(bt){At!==bt&&(n.clearStencil(bt),At=bt)},reset:function(){U=!1,le=null,ge=null,Te=null,oe=null,Q=null,Ie=null,Xe=null,At=null}}}let r=new t,a=new i,o=new s,c=new WeakMap,l=new WeakMap,h={},u={},d=new WeakMap,f=[],g=null,v=!1,m=null,p=null,S=null,b=null,x=null,M=null,w=null,T=new De(0,0,0),E=0,y=!1,_=null,R=null,L=null,D=null,k=null,O=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),z=!1,K=0,V=n.getParameter(n.VERSION);V.indexOf("WebGL")!==-1?(K=parseFloat(/^WebGL (\d)/.exec(V)[1]),z=K>=1):V.indexOf("OpenGL ES")!==-1&&(K=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),z=K>=2);let ee=null,se={},fe=n.getParameter(n.SCISSOR_BOX),Fe=n.getParameter(n.VIEWPORT),ze=new rt().fromArray(fe),$e=new rt().fromArray(Fe);function Ne(U,le,ge,Te){let oe=new Uint8Array(4),Q=n.createTexture();n.bindTexture(U,Q),n.texParameteri(U,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(U,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Ie=0;Ie<ge;Ie++)U===n.TEXTURE_3D||U===n.TEXTURE_2D_ARRAY?n.texImage3D(le,0,n.RGBA,1,1,Te,0,n.RGBA,n.UNSIGNED_BYTE,oe):n.texImage2D(le+Ie,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,oe);return Q}let j={};j[n.TEXTURE_2D]=Ne(n.TEXTURE_2D,n.TEXTURE_2D,1),j[n.TEXTURE_CUBE_MAP]=Ne(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),j[n.TEXTURE_2D_ARRAY]=Ne(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),j[n.TEXTURE_3D]=Ne(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),te(n.DEPTH_TEST),a.setFunc(Zs),J(!1),Y(Vu),te(n.CULL_FACE),ie(ss);function te(U){h[U]!==!0&&(n.enable(U),h[U]=!0)}function Se(U){h[U]!==!1&&(n.disable(U),h[U]=!1)}function Ue(U,le){return u[U]!==le?(n.bindFramebuffer(U,le),u[U]=le,U===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=le),U===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=le),!0):!1}function Re(U,le){let ge=f,Te=!1;if(U){ge=d.get(le),ge===void 0&&(ge=[],d.set(le,ge));let oe=U.textures;if(ge.length!==oe.length||ge[0]!==n.COLOR_ATTACHMENT0){for(let Q=0,Ie=oe.length;Q<Ie;Q++)ge[Q]=n.COLOR_ATTACHMENT0+Q;ge.length=oe.length,Te=!0}}else ge[0]!==n.BACK&&(ge[0]=n.BACK,Te=!0);Te&&n.drawBuffers(ge)}function nt(U){return g!==U?(n.useProgram(U),g=U,!0):!1}let Et={[_s]:n.FUNC_ADD,[Zp]:n.FUNC_SUBTRACT,[Qp]:n.FUNC_REVERSE_SUBTRACT};Et[em]=n.MIN,Et[tm]=n.MAX;let F={[nm]:n.ZERO,[im]:n.ONE,[sm]:n.SRC_COLOR,[Dc]:n.SRC_ALPHA,[hm]:n.SRC_ALPHA_SATURATE,[cm]:n.DST_COLOR,[am]:n.DST_ALPHA,[rm]:n.ONE_MINUS_SRC_COLOR,[Fc]:n.ONE_MINUS_SRC_ALPHA,[lm]:n.ONE_MINUS_DST_COLOR,[om]:n.ONE_MINUS_DST_ALPHA,[um]:n.CONSTANT_COLOR,[dm]:n.ONE_MINUS_CONSTANT_COLOR,[fm]:n.CONSTANT_ALPHA,[pm]:n.ONE_MINUS_CONSTANT_ALPHA};function ie(U,le,ge,Te,oe,Q,Ie,Xe,At,bt){if(U===ss){v===!0&&(Se(n.BLEND),v=!1);return}if(v===!1&&(te(n.BLEND),v=!0),U!==Jp){if(U!==m||bt!==y){if((p!==_s||x!==_s)&&(n.blendEquation(n.FUNC_ADD),p=_s,x=_s),bt)switch(U){case Js:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Mo:n.blendFunc(n.ONE,n.ONE);break;case qu:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Xu:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}else switch(U){case Js:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Mo:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case qu:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Xu:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}S=null,b=null,M=null,w=null,T.set(0,0,0),E=0,m=U,y=bt}return}oe=oe||le,Q=Q||ge,Ie=Ie||Te,(le!==p||oe!==x)&&(n.blendEquationSeparate(Et[le],Et[oe]),p=le,x=oe),(ge!==S||Te!==b||Q!==M||Ie!==w)&&(n.blendFuncSeparate(F[ge],F[Te],F[Q],F[Ie]),S=ge,b=Te,M=Q,w=Ie),(Xe.equals(T)===!1||At!==E)&&(n.blendColor(Xe.r,Xe.g,Xe.b,At),T.copy(Xe),E=At),m=U,y=!1}function Z(U,le){U.side===kt?Se(n.CULL_FACE):te(n.CULL_FACE);let ge=U.side===Sn;le&&(ge=!ge),J(ge),U.blending===Js&&U.transparent===!1?ie(ss):ie(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),a.setFunc(U.depthFunc),a.setTest(U.depthTest),a.setMask(U.depthWrite),r.setMask(U.colorWrite);let Te=U.stencilWrite;o.setTest(Te),Te&&(o.setMask(U.stencilWriteMask),o.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),o.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),re(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?te(n.SAMPLE_ALPHA_TO_COVERAGE):Se(n.SAMPLE_ALPHA_TO_COVERAGE)}function J(U){_!==U&&(U?n.frontFace(n.CW):n.frontFace(n.CCW),_=U)}function Y(U){U!==$p?(te(n.CULL_FACE),U!==R&&(U===Vu?n.cullFace(n.BACK):U===Kp?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Se(n.CULL_FACE),R=U}function pe(U){U!==L&&(z&&n.lineWidth(U),L=U)}function re(U,le,ge){U?(te(n.POLYGON_OFFSET_FILL),(D!==le||k!==ge)&&(n.polygonOffset(le,ge),D=le,k=ge)):Se(n.POLYGON_OFFSET_FILL)}function me(U){U?te(n.SCISSOR_TEST):Se(n.SCISSOR_TEST)}function qe(U){U===void 0&&(U=n.TEXTURE0+O-1),ee!==U&&(n.activeTexture(U),ee=U)}function We(U,le,ge){ge===void 0&&(ee===null?ge=n.TEXTURE0+O-1:ge=ee);let Te=se[ge];Te===void 0&&(Te={type:void 0,texture:void 0},se[ge]=Te),(Te.type!==U||Te.texture!==le)&&(ee!==ge&&(n.activeTexture(ge),ee=ge),n.bindTexture(U,le||j[U]),Te.type=U,Te.texture=le)}function I(){let U=se[ee];U!==void 0&&U.type!==void 0&&(n.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function A(){try{n.compressedTexImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function H(){try{n.compressedTexImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function X(){try{n.texSubImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ne(){try{n.texSubImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function $(){try{n.compressedTexSubImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Le(){try{n.compressedTexSubImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ue(){try{n.texStorage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Ce(){try{n.texStorage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Pe(){try{n.texImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ae(){try{n.texImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Me(U){ze.equals(U)===!1&&(n.scissor(U.x,U.y,U.z,U.w),ze.copy(U))}function He(U){$e.equals(U)===!1&&(n.viewport(U.x,U.y,U.z,U.w),$e.copy(U))}function ke(U,le){let ge=l.get(le);ge===void 0&&(ge=new WeakMap,l.set(le,ge));let Te=ge.get(U);Te===void 0&&(Te=n.getUniformBlockIndex(le,U.name),ge.set(U,Te))}function ve(U,le){let Te=l.get(le).get(U);c.get(le)!==Te&&(n.uniformBlockBinding(le,Te,U.__bindingPointIndex),c.set(le,Te))}function Ye(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},ee=null,se={},u={},d=new WeakMap,f=[],g=null,v=!1,m=null,p=null,S=null,b=null,x=null,M=null,w=null,T=new De(0,0,0),E=0,y=!1,_=null,R=null,L=null,D=null,k=null,ze.set(0,0,n.canvas.width,n.canvas.height),$e.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:te,disable:Se,bindFramebuffer:Ue,drawBuffers:Re,useProgram:nt,setBlending:ie,setMaterial:Z,setFlipSided:J,setCullFace:Y,setLineWidth:pe,setPolygonOffset:re,setScissorTest:me,activeTexture:qe,bindTexture:We,unbindTexture:I,compressedTexImage2D:A,compressedTexImage3D:H,texImage2D:Pe,texImage3D:ae,updateUBOMapping:ke,uniformBlockBinding:ve,texStorage2D:ue,texStorage3D:Ce,texSubImage2D:X,texSubImage3D:ne,compressedTexSubImage2D:$,compressedTexSubImage3D:Le,scissor:Me,viewport:He,reset:Ye}}function oM(n,e,t,i,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new de,h=new WeakMap,u,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(I,A){return f?new OffscreenCanvas(I,A):$r("canvas")}function v(I,A,H){let X=1,ne=We(I);if((ne.width>H||ne.height>H)&&(X=H/Math.max(ne.width,ne.height)),X<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let $=Math.floor(X*ne.width),Le=Math.floor(X*ne.height);u===void 0&&(u=g($,Le));let ue=A?g($,Le):u;return ue.width=$,ue.height=Le,ue.getContext("2d").drawImage(I,0,0,$,Le),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ne.width+"x"+ne.height+") to ("+$+"x"+Le+")."),ue}else return"data"in I&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ne.width+"x"+ne.height+")."),I;return I}function m(I){return I.generateMipmaps}function p(I){n.generateMipmap(I)}function S(I){return I.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?n.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function b(I,A,H,X,ne=!1){if(I!==null){if(n[I]!==void 0)return n[I];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let $=A;if(A===n.RED&&(H===n.FLOAT&&($=n.R32F),H===n.HALF_FLOAT&&($=n.R16F),H===n.UNSIGNED_BYTE&&($=n.R8)),A===n.RED_INTEGER&&(H===n.UNSIGNED_BYTE&&($=n.R8UI),H===n.UNSIGNED_SHORT&&($=n.R16UI),H===n.UNSIGNED_INT&&($=n.R32UI),H===n.BYTE&&($=n.R8I),H===n.SHORT&&($=n.R16I),H===n.INT&&($=n.R32I)),A===n.RG&&(H===n.FLOAT&&($=n.RG32F),H===n.HALF_FLOAT&&($=n.RG16F),H===n.UNSIGNED_BYTE&&($=n.RG8)),A===n.RG_INTEGER&&(H===n.UNSIGNED_BYTE&&($=n.RG8UI),H===n.UNSIGNED_SHORT&&($=n.RG16UI),H===n.UNSIGNED_INT&&($=n.RG32UI),H===n.BYTE&&($=n.RG8I),H===n.SHORT&&($=n.RG16I),H===n.INT&&($=n.RG32I)),A===n.RGB_INTEGER&&(H===n.UNSIGNED_BYTE&&($=n.RGB8UI),H===n.UNSIGNED_SHORT&&($=n.RGB16UI),H===n.UNSIGNED_INT&&($=n.RGB32UI),H===n.BYTE&&($=n.RGB8I),H===n.SHORT&&($=n.RGB16I),H===n.INT&&($=n.RGB32I)),A===n.RGBA_INTEGER&&(H===n.UNSIGNED_BYTE&&($=n.RGBA8UI),H===n.UNSIGNED_SHORT&&($=n.RGBA16UI),H===n.UNSIGNED_INT&&($=n.RGBA32UI),H===n.BYTE&&($=n.RGBA8I),H===n.SHORT&&($=n.RGBA16I),H===n.INT&&($=n.RGBA32I)),A===n.RGB&&(H===n.UNSIGNED_INT_5_9_9_9_REV&&($=n.RGB9_E5),H===n.UNSIGNED_INT_10F_11F_11F_REV&&($=n.R11F_G11F_B10F)),A===n.RGBA){let Le=ne?Ga:st.getTransfer(X);H===n.FLOAT&&($=n.RGBA32F),H===n.HALF_FLOAT&&($=n.RGBA16F),H===n.UNSIGNED_BYTE&&($=Le===_t?n.SRGB8_ALPHA8:n.RGBA8),H===n.UNSIGNED_SHORT_4_4_4_4&&($=n.RGBA4),H===n.UNSIGNED_SHORT_5_5_5_1&&($=n.RGB5_A1)}return($===n.R16F||$===n.R32F||$===n.RG16F||$===n.RG32F||$===n.RGBA16F||$===n.RGBA32F)&&e.get("EXT_color_buffer_float"),$}function x(I,A){let H;return I?A===null||A===Rs||A===ua?H=n.DEPTH24_STENCIL8:A===fn?H=n.DEPTH32F_STENCIL8:A===ha&&(H=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===Rs||A===ua?H=n.DEPTH_COMPONENT24:A===fn?H=n.DEPTH_COMPONENT32F:A===ha&&(H=n.DEPTH_COMPONENT16),H}function M(I,A){return m(I)===!0||I.isFramebufferTexture&&I.minFilter!==an&&I.minFilter!==Wt?Math.log2(Math.max(A.width,A.height))+1:I.mipmaps!==void 0&&I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?A.mipmaps.length:1}function w(I){let A=I.target;A.removeEventListener("dispose",w),E(A),A.isVideoTexture&&h.delete(A)}function T(I){let A=I.target;A.removeEventListener("dispose",T),_(A)}function E(I){let A=i.get(I);if(A.__webglInit===void 0)return;let H=I.source,X=d.get(H);if(X){let ne=X[A.__cacheKey];ne.usedTimes--,ne.usedTimes===0&&y(I),Object.keys(X).length===0&&d.delete(H)}i.remove(I)}function y(I){let A=i.get(I);n.deleteTexture(A.__webglTexture);let H=I.source,X=d.get(H);delete X[A.__cacheKey],a.memory.textures--}function _(I){let A=i.get(I);if(I.depthTexture&&(I.depthTexture.dispose(),i.remove(I.depthTexture)),I.isWebGLCubeRenderTarget)for(let X=0;X<6;X++){if(Array.isArray(A.__webglFramebuffer[X]))for(let ne=0;ne<A.__webglFramebuffer[X].length;ne++)n.deleteFramebuffer(A.__webglFramebuffer[X][ne]);else n.deleteFramebuffer(A.__webglFramebuffer[X]);A.__webglDepthbuffer&&n.deleteRenderbuffer(A.__webglDepthbuffer[X])}else{if(Array.isArray(A.__webglFramebuffer))for(let X=0;X<A.__webglFramebuffer.length;X++)n.deleteFramebuffer(A.__webglFramebuffer[X]);else n.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&n.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&n.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let X=0;X<A.__webglColorRenderbuffer.length;X++)A.__webglColorRenderbuffer[X]&&n.deleteRenderbuffer(A.__webglColorRenderbuffer[X]);A.__webglDepthRenderbuffer&&n.deleteRenderbuffer(A.__webglDepthRenderbuffer)}let H=I.textures;for(let X=0,ne=H.length;X<ne;X++){let $=i.get(H[X]);$.__webglTexture&&(n.deleteTexture($.__webglTexture),a.memory.textures--),i.remove(H[X])}i.remove(I)}let R=0;function L(){R=0}function D(){let I=R;return I>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+I+" texture units while this GPU supports only "+s.maxTextures),R+=1,I}function k(I){let A=[];return A.push(I.wrapS),A.push(I.wrapT),A.push(I.wrapR||0),A.push(I.magFilter),A.push(I.minFilter),A.push(I.anisotropy),A.push(I.internalFormat),A.push(I.format),A.push(I.type),A.push(I.generateMipmaps),A.push(I.premultiplyAlpha),A.push(I.flipY),A.push(I.unpackAlignment),A.push(I.colorSpace),A.join()}function O(I,A){let H=i.get(I);if(I.isVideoTexture&&me(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&H.__version!==I.version){let X=I.image;if(X===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(X.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{j(H,I,A);return}}else I.isExternalTexture&&(H.__webglTexture=I.sourceTexture?I.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,H.__webglTexture,n.TEXTURE0+A)}function z(I,A){let H=i.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&H.__version!==I.version){j(H,I,A);return}t.bindTexture(n.TEXTURE_2D_ARRAY,H.__webglTexture,n.TEXTURE0+A)}function K(I,A){let H=i.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&H.__version!==I.version){j(H,I,A);return}t.bindTexture(n.TEXTURE_3D,H.__webglTexture,n.TEXTURE0+A)}function V(I,A){let H=i.get(I);if(I.version>0&&H.__version!==I.version){te(H,I,A);return}t.bindTexture(n.TEXTURE_CUBE_MAP,H.__webglTexture,n.TEXTURE0+A)}let ee={[jn]:n.REPEAT,[qn]:n.CLAMP_TO_EDGE,[Xr]:n.MIRRORED_REPEAT},se={[an]:n.NEAREST,[dl]:n.NEAREST_MIPMAP_NEAREST,[hr]:n.NEAREST_MIPMAP_LINEAR,[Wt]:n.LINEAR,[la]:n.LINEAR_MIPMAP_NEAREST,[Yn]:n.LINEAR_MIPMAP_LINEAR},fe={[Rm]:n.NEVER,[Fm]:n.ALWAYS,[Cm]:n.LESS,[sd]:n.LEQUAL,[Pm]:n.EQUAL,[Dm]:n.GEQUAL,[Im]:n.GREATER,[Lm]:n.NOTEQUAL};function Fe(I,A){if(A.type===fn&&e.has("OES_texture_float_linear")===!1&&(A.magFilter===Wt||A.magFilter===la||A.magFilter===hr||A.magFilter===Yn||A.minFilter===Wt||A.minFilter===la||A.minFilter===hr||A.minFilter===Yn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(I,n.TEXTURE_WRAP_S,ee[A.wrapS]),n.texParameteri(I,n.TEXTURE_WRAP_T,ee[A.wrapT]),(I===n.TEXTURE_3D||I===n.TEXTURE_2D_ARRAY)&&n.texParameteri(I,n.TEXTURE_WRAP_R,ee[A.wrapR]),n.texParameteri(I,n.TEXTURE_MAG_FILTER,se[A.magFilter]),n.texParameteri(I,n.TEXTURE_MIN_FILTER,se[A.minFilter]),A.compareFunction&&(n.texParameteri(I,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(I,n.TEXTURE_COMPARE_FUNC,fe[A.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===an||A.minFilter!==hr&&A.minFilter!==Yn||A.type===fn&&e.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||i.get(A).__currentAnisotropy){let H=e.get("EXT_texture_filter_anisotropic");n.texParameterf(I,H.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,s.getMaxAnisotropy())),i.get(A).__currentAnisotropy=A.anisotropy}}}function ze(I,A){let H=!1;I.__webglInit===void 0&&(I.__webglInit=!0,A.addEventListener("dispose",w));let X=A.source,ne=d.get(X);ne===void 0&&(ne={},d.set(X,ne));let $=k(A);if($!==I.__cacheKey){ne[$]===void 0&&(ne[$]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,H=!0),ne[$].usedTimes++;let Le=ne[I.__cacheKey];Le!==void 0&&(ne[I.__cacheKey].usedTimes--,Le.usedTimes===0&&y(A)),I.__cacheKey=$,I.__webglTexture=ne[$].texture}return H}function $e(I,A,H){return Math.floor(Math.floor(I/H)/A)}function Ne(I,A,H,X){let $=I.updateRanges;if($.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,A.width,A.height,H,X,A.data);else{$.sort((ae,Me)=>ae.start-Me.start);let Le=0;for(let ae=1;ae<$.length;ae++){let Me=$[Le],He=$[ae],ke=Me.start+Me.count,ve=$e(He.start,A.width,4),Ye=$e(Me.start,A.width,4);He.start<=ke+1&&ve===Ye&&$e(He.start+He.count-1,A.width,4)===ve?Me.count=Math.max(Me.count,He.start+He.count-Me.start):(++Le,$[Le]=He)}$.length=Le+1;let ue=n.getParameter(n.UNPACK_ROW_LENGTH),Ce=n.getParameter(n.UNPACK_SKIP_PIXELS),Pe=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,A.width);for(let ae=0,Me=$.length;ae<Me;ae++){let He=$[ae],ke=Math.floor(He.start/4),ve=Math.ceil(He.count/4),Ye=ke%A.width,U=Math.floor(ke/A.width),le=ve,ge=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,Ye),n.pixelStorei(n.UNPACK_SKIP_ROWS,U),t.texSubImage2D(n.TEXTURE_2D,0,Ye,U,le,ge,H,X,A.data)}I.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,ue),n.pixelStorei(n.UNPACK_SKIP_PIXELS,Ce),n.pixelStorei(n.UNPACK_SKIP_ROWS,Pe)}}function j(I,A,H){let X=n.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(X=n.TEXTURE_2D_ARRAY),A.isData3DTexture&&(X=n.TEXTURE_3D);let ne=ze(I,A),$=A.source;t.bindTexture(X,I.__webglTexture,n.TEXTURE0+H);let Le=i.get($);if($.version!==Le.__version||ne===!0){t.activeTexture(n.TEXTURE0+H);let ue=st.getPrimaries(st.workingColorSpace),Ce=A.colorSpace===as?null:st.getPrimaries(A.colorSpace),Pe=A.colorSpace===as||ue===Ce?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,A.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,A.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Pe);let ae=v(A.image,!1,s.maxTextureSize);ae=qe(A,ae);let Me=r.convert(A.format,A.colorSpace),He=r.convert(A.type),ke=b(A.internalFormat,Me,He,A.colorSpace,A.isVideoTexture);Fe(X,A);let ve,Ye=A.mipmaps,U=A.isVideoTexture!==!0,le=Le.__version===void 0||ne===!0,ge=$.dataReady,Te=M(A,ae);if(A.isDepthTexture)ke=x(A.format===da,A.type),le&&(U?t.texStorage2D(n.TEXTURE_2D,1,ke,ae.width,ae.height):t.texImage2D(n.TEXTURE_2D,0,ke,ae.width,ae.height,0,Me,He,null));else if(A.isDataTexture)if(Ye.length>0){U&&le&&t.texStorage2D(n.TEXTURE_2D,Te,ke,Ye[0].width,Ye[0].height);for(let oe=0,Q=Ye.length;oe<Q;oe++)ve=Ye[oe],U?ge&&t.texSubImage2D(n.TEXTURE_2D,oe,0,0,ve.width,ve.height,Me,He,ve.data):t.texImage2D(n.TEXTURE_2D,oe,ke,ve.width,ve.height,0,Me,He,ve.data);A.generateMipmaps=!1}else U?(le&&t.texStorage2D(n.TEXTURE_2D,Te,ke,ae.width,ae.height),ge&&Ne(A,ae,Me,He)):t.texImage2D(n.TEXTURE_2D,0,ke,ae.width,ae.height,0,Me,He,ae.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){U&&le&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Te,ke,Ye[0].width,Ye[0].height,ae.depth);for(let oe=0,Q=Ye.length;oe<Q;oe++)if(ve=Ye[oe],A.format!==wn)if(Me!==null)if(U){if(ge)if(A.layerUpdates.size>0){let Ie=fd(ve.width,ve.height,A.format,A.type);for(let Xe of A.layerUpdates){let At=ve.data.subarray(Xe*Ie/ve.data.BYTES_PER_ELEMENT,(Xe+1)*Ie/ve.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,oe,0,0,Xe,ve.width,ve.height,1,Me,At)}A.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,oe,0,0,0,ve.width,ve.height,ae.depth,Me,ve.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,oe,ke,ve.width,ve.height,ae.depth,0,ve.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else U?ge&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,oe,0,0,0,ve.width,ve.height,ae.depth,Me,He,ve.data):t.texImage3D(n.TEXTURE_2D_ARRAY,oe,ke,ve.width,ve.height,ae.depth,0,Me,He,ve.data)}else{U&&le&&t.texStorage2D(n.TEXTURE_2D,Te,ke,Ye[0].width,Ye[0].height);for(let oe=0,Q=Ye.length;oe<Q;oe++)ve=Ye[oe],A.format!==wn?Me!==null?U?ge&&t.compressedTexSubImage2D(n.TEXTURE_2D,oe,0,0,ve.width,ve.height,Me,ve.data):t.compressedTexImage2D(n.TEXTURE_2D,oe,ke,ve.width,ve.height,0,ve.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):U?ge&&t.texSubImage2D(n.TEXTURE_2D,oe,0,0,ve.width,ve.height,Me,He,ve.data):t.texImage2D(n.TEXTURE_2D,oe,ke,ve.width,ve.height,0,Me,He,ve.data)}else if(A.isDataArrayTexture)if(U){if(le&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Te,ke,ae.width,ae.height,ae.depth),ge)if(A.layerUpdates.size>0){let oe=fd(ae.width,ae.height,A.format,A.type);for(let Q of A.layerUpdates){let Ie=ae.data.subarray(Q*oe/ae.data.BYTES_PER_ELEMENT,(Q+1)*oe/ae.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Q,ae.width,ae.height,1,Me,He,Ie)}A.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ae.width,ae.height,ae.depth,Me,He,ae.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,ke,ae.width,ae.height,ae.depth,0,Me,He,ae.data);else if(A.isData3DTexture)U?(le&&t.texStorage3D(n.TEXTURE_3D,Te,ke,ae.width,ae.height,ae.depth),ge&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ae.width,ae.height,ae.depth,Me,He,ae.data)):t.texImage3D(n.TEXTURE_3D,0,ke,ae.width,ae.height,ae.depth,0,Me,He,ae.data);else if(A.isFramebufferTexture){if(le)if(U)t.texStorage2D(n.TEXTURE_2D,Te,ke,ae.width,ae.height);else{let oe=ae.width,Q=ae.height;for(let Ie=0;Ie<Te;Ie++)t.texImage2D(n.TEXTURE_2D,Ie,ke,oe,Q,0,Me,He,null),oe>>=1,Q>>=1}}else if(Ye.length>0){if(U&&le){let oe=We(Ye[0]);t.texStorage2D(n.TEXTURE_2D,Te,ke,oe.width,oe.height)}for(let oe=0,Q=Ye.length;oe<Q;oe++)ve=Ye[oe],U?ge&&t.texSubImage2D(n.TEXTURE_2D,oe,0,0,Me,He,ve):t.texImage2D(n.TEXTURE_2D,oe,ke,Me,He,ve);A.generateMipmaps=!1}else if(U){if(le){let oe=We(ae);t.texStorage2D(n.TEXTURE_2D,Te,ke,oe.width,oe.height)}ge&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,Me,He,ae)}else t.texImage2D(n.TEXTURE_2D,0,ke,Me,He,ae);m(A)&&p(X),Le.__version=$.version,A.onUpdate&&A.onUpdate(A)}I.__version=A.version}function te(I,A,H){if(A.image.length!==6)return;let X=ze(I,A),ne=A.source;t.bindTexture(n.TEXTURE_CUBE_MAP,I.__webglTexture,n.TEXTURE0+H);let $=i.get(ne);if(ne.version!==$.__version||X===!0){t.activeTexture(n.TEXTURE0+H);let Le=st.getPrimaries(st.workingColorSpace),ue=A.colorSpace===as?null:st.getPrimaries(A.colorSpace),Ce=A.colorSpace===as||Le===ue?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,A.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,A.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ce);let Pe=A.isCompressedTexture||A.image[0].isCompressedTexture,ae=A.image[0]&&A.image[0].isDataTexture,Me=[];for(let Q=0;Q<6;Q++)!Pe&&!ae?Me[Q]=v(A.image[Q],!0,s.maxCubemapSize):Me[Q]=ae?A.image[Q].image:A.image[Q],Me[Q]=qe(A,Me[Q]);let He=Me[0],ke=r.convert(A.format,A.colorSpace),ve=r.convert(A.type),Ye=b(A.internalFormat,ke,ve,A.colorSpace),U=A.isVideoTexture!==!0,le=$.__version===void 0||X===!0,ge=ne.dataReady,Te=M(A,He);Fe(n.TEXTURE_CUBE_MAP,A);let oe;if(Pe){U&&le&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Te,Ye,He.width,He.height);for(let Q=0;Q<6;Q++){oe=Me[Q].mipmaps;for(let Ie=0;Ie<oe.length;Ie++){let Xe=oe[Ie];A.format!==wn?ke!==null?U?ge&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Ie,0,0,Xe.width,Xe.height,ke,Xe.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Ie,Ye,Xe.width,Xe.height,0,Xe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):U?ge&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Ie,0,0,Xe.width,Xe.height,ke,ve,Xe.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Ie,Ye,Xe.width,Xe.height,0,ke,ve,Xe.data)}}}else{if(oe=A.mipmaps,U&&le){oe.length>0&&Te++;let Q=We(Me[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Te,Ye,Q.width,Q.height)}for(let Q=0;Q<6;Q++)if(ae){U?ge&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,Me[Q].width,Me[Q].height,ke,ve,Me[Q].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,Ye,Me[Q].width,Me[Q].height,0,ke,ve,Me[Q].data);for(let Ie=0;Ie<oe.length;Ie++){let At=oe[Ie].image[Q].image;U?ge&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Ie+1,0,0,At.width,At.height,ke,ve,At.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Ie+1,Ye,At.width,At.height,0,ke,ve,At.data)}}else{U?ge&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,ke,ve,Me[Q]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,Ye,ke,ve,Me[Q]);for(let Ie=0;Ie<oe.length;Ie++){let Xe=oe[Ie];U?ge&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Ie+1,0,0,ke,ve,Xe.image[Q]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Ie+1,Ye,ke,ve,Xe.image[Q])}}}m(A)&&p(n.TEXTURE_CUBE_MAP),$.__version=ne.version,A.onUpdate&&A.onUpdate(A)}I.__version=A.version}function Se(I,A,H,X,ne,$){let Le=r.convert(H.format,H.colorSpace),ue=r.convert(H.type),Ce=b(H.internalFormat,Le,ue,H.colorSpace),Pe=i.get(A),ae=i.get(H);if(ae.__renderTarget=A,!Pe.__hasExternalTextures){let Me=Math.max(1,A.width>>$),He=Math.max(1,A.height>>$);ne===n.TEXTURE_3D||ne===n.TEXTURE_2D_ARRAY?t.texImage3D(ne,$,Ce,Me,He,A.depth,0,Le,ue,null):t.texImage2D(ne,$,Ce,Me,He,0,Le,ue,null)}t.bindFramebuffer(n.FRAMEBUFFER,I),re(A)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,X,ne,ae.__webglTexture,0,pe(A)):(ne===n.TEXTURE_2D||ne>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ne<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,X,ne,ae.__webglTexture,$),t.bindFramebuffer(n.FRAMEBUFFER,null)}function Ue(I,A,H){if(n.bindRenderbuffer(n.RENDERBUFFER,I),A.depthBuffer){let X=A.depthTexture,ne=X&&X.isDepthTexture?X.type:null,$=x(A.stencilBuffer,ne),Le=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ue=pe(A);re(A)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ue,$,A.width,A.height):H?n.renderbufferStorageMultisample(n.RENDERBUFFER,ue,$,A.width,A.height):n.renderbufferStorage(n.RENDERBUFFER,$,A.width,A.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Le,n.RENDERBUFFER,I)}else{let X=A.textures;for(let ne=0;ne<X.length;ne++){let $=X[ne],Le=r.convert($.format,$.colorSpace),ue=r.convert($.type),Ce=b($.internalFormat,Le,ue,$.colorSpace),Pe=pe(A);H&&re(A)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Pe,Ce,A.width,A.height):re(A)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Pe,Ce,A.width,A.height):n.renderbufferStorage(n.RENDERBUFFER,Ce,A.width,A.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Re(I,A){if(A&&A.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,I),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let X=i.get(A.depthTexture);X.__renderTarget=A,(!X.__webglTexture||A.depthTexture.image.width!==A.width||A.depthTexture.image.height!==A.height)&&(A.depthTexture.image.width=A.width,A.depthTexture.image.height=A.height,A.depthTexture.needsUpdate=!0),O(A.depthTexture,0);let ne=X.__webglTexture,$=pe(A);if(A.depthTexture.format===jr)re(A)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ne,0,$):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ne,0);else if(A.depthTexture.format===da)re(A)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ne,0,$):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ne,0);else throw new Error("Unknown depthTexture format")}function nt(I){let A=i.get(I),H=I.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==I.depthTexture){let X=I.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),X){let ne=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,X.removeEventListener("dispose",ne)};X.addEventListener("dispose",ne),A.__depthDisposeCallback=ne}A.__boundDepthTexture=X}if(I.depthTexture&&!A.__autoAllocateDepthBuffer){if(H)throw new Error("target.depthTexture not supported in Cube render targets");let X=I.texture.mipmaps;X&&X.length>0?Re(A.__webglFramebuffer[0],I):Re(A.__webglFramebuffer,I)}else if(H){A.__webglDepthbuffer=[];for(let X=0;X<6;X++)if(t.bindFramebuffer(n.FRAMEBUFFER,A.__webglFramebuffer[X]),A.__webglDepthbuffer[X]===void 0)A.__webglDepthbuffer[X]=n.createRenderbuffer(),Ue(A.__webglDepthbuffer[X],I,!1);else{let ne=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,$=A.__webglDepthbuffer[X];n.bindRenderbuffer(n.RENDERBUFFER,$),n.framebufferRenderbuffer(n.FRAMEBUFFER,ne,n.RENDERBUFFER,$)}}else{let X=I.texture.mipmaps;if(X&&X.length>0?t.bindFramebuffer(n.FRAMEBUFFER,A.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=n.createRenderbuffer(),Ue(A.__webglDepthbuffer,I,!1);else{let ne=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,$=A.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,$),n.framebufferRenderbuffer(n.FRAMEBUFFER,ne,n.RENDERBUFFER,$)}}t.bindFramebuffer(n.FRAMEBUFFER,null)}function Et(I,A,H){let X=i.get(I);A!==void 0&&Se(X.__webglFramebuffer,I,I.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),H!==void 0&&nt(I)}function F(I){let A=I.texture,H=i.get(I),X=i.get(A);I.addEventListener("dispose",T);let ne=I.textures,$=I.isWebGLCubeRenderTarget===!0,Le=ne.length>1;if(Le||(X.__webglTexture===void 0&&(X.__webglTexture=n.createTexture()),X.__version=A.version,a.memory.textures++),$){H.__webglFramebuffer=[];for(let ue=0;ue<6;ue++)if(A.mipmaps&&A.mipmaps.length>0){H.__webglFramebuffer[ue]=[];for(let Ce=0;Ce<A.mipmaps.length;Ce++)H.__webglFramebuffer[ue][Ce]=n.createFramebuffer()}else H.__webglFramebuffer[ue]=n.createFramebuffer()}else{if(A.mipmaps&&A.mipmaps.length>0){H.__webglFramebuffer=[];for(let ue=0;ue<A.mipmaps.length;ue++)H.__webglFramebuffer[ue]=n.createFramebuffer()}else H.__webglFramebuffer=n.createFramebuffer();if(Le)for(let ue=0,Ce=ne.length;ue<Ce;ue++){let Pe=i.get(ne[ue]);Pe.__webglTexture===void 0&&(Pe.__webglTexture=n.createTexture(),a.memory.textures++)}if(I.samples>0&&re(I)===!1){H.__webglMultisampledFramebuffer=n.createFramebuffer(),H.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let ue=0;ue<ne.length;ue++){let Ce=ne[ue];H.__webglColorRenderbuffer[ue]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,H.__webglColorRenderbuffer[ue]);let Pe=r.convert(Ce.format,Ce.colorSpace),ae=r.convert(Ce.type),Me=b(Ce.internalFormat,Pe,ae,Ce.colorSpace,I.isXRRenderTarget===!0),He=pe(I);n.renderbufferStorageMultisample(n.RENDERBUFFER,He,Me,I.width,I.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ue,n.RENDERBUFFER,H.__webglColorRenderbuffer[ue])}n.bindRenderbuffer(n.RENDERBUFFER,null),I.depthBuffer&&(H.__webglDepthRenderbuffer=n.createRenderbuffer(),Ue(H.__webglDepthRenderbuffer,I,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if($){t.bindTexture(n.TEXTURE_CUBE_MAP,X.__webglTexture),Fe(n.TEXTURE_CUBE_MAP,A);for(let ue=0;ue<6;ue++)if(A.mipmaps&&A.mipmaps.length>0)for(let Ce=0;Ce<A.mipmaps.length;Ce++)Se(H.__webglFramebuffer[ue][Ce],I,A,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Ce);else Se(H.__webglFramebuffer[ue],I,A,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0);m(A)&&p(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Le){for(let ue=0,Ce=ne.length;ue<Ce;ue++){let Pe=ne[ue],ae=i.get(Pe),Me=n.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(Me=I.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(Me,ae.__webglTexture),Fe(Me,Pe),Se(H.__webglFramebuffer,I,Pe,n.COLOR_ATTACHMENT0+ue,Me,0),m(Pe)&&p(Me)}t.unbindTexture()}else{let ue=n.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(ue=I.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(ue,X.__webglTexture),Fe(ue,A),A.mipmaps&&A.mipmaps.length>0)for(let Ce=0;Ce<A.mipmaps.length;Ce++)Se(H.__webglFramebuffer[Ce],I,A,n.COLOR_ATTACHMENT0,ue,Ce);else Se(H.__webglFramebuffer,I,A,n.COLOR_ATTACHMENT0,ue,0);m(A)&&p(ue),t.unbindTexture()}I.depthBuffer&&nt(I)}function ie(I){let A=I.textures;for(let H=0,X=A.length;H<X;H++){let ne=A[H];if(m(ne)){let $=S(I),Le=i.get(ne).__webglTexture;t.bindTexture($,Le),p($),t.unbindTexture()}}}let Z=[],J=[];function Y(I){if(I.samples>0){if(re(I)===!1){let A=I.textures,H=I.width,X=I.height,ne=n.COLOR_BUFFER_BIT,$=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Le=i.get(I),ue=A.length>1;if(ue)for(let Pe=0;Pe<A.length;Pe++)t.bindFramebuffer(n.FRAMEBUFFER,Le.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Pe,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Le.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Pe,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Le.__webglMultisampledFramebuffer);let Ce=I.texture.mipmaps;Ce&&Ce.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Le.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Le.__webglFramebuffer);for(let Pe=0;Pe<A.length;Pe++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(ne|=n.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(ne|=n.STENCIL_BUFFER_BIT)),ue){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Le.__webglColorRenderbuffer[Pe]);let ae=i.get(A[Pe]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,ae,0)}n.blitFramebuffer(0,0,H,X,0,0,H,X,ne,n.NEAREST),c===!0&&(Z.length=0,J.length=0,Z.push(n.COLOR_ATTACHMENT0+Pe),I.depthBuffer&&I.resolveDepthBuffer===!1&&(Z.push($),J.push($),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,J)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Z))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),ue)for(let Pe=0;Pe<A.length;Pe++){t.bindFramebuffer(n.FRAMEBUFFER,Le.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Pe,n.RENDERBUFFER,Le.__webglColorRenderbuffer[Pe]);let ae=i.get(A[Pe]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Le.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Pe,n.TEXTURE_2D,ae,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Le.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.resolveDepthBuffer===!1&&c){let A=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[A])}}}function pe(I){return Math.min(s.maxSamples,I.samples)}function re(I){let A=i.get(I);return I.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function me(I){let A=a.render.frame;h.get(I)!==A&&(h.set(I,A),I.update())}function qe(I,A){let H=I.colorSpace,X=I.format,ne=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||H!==qt&&H!==as&&(st.getTransfer(H)===_t?(X!==wn||ne!==li)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",H)),A}function We(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(l.width=I.naturalWidth||I.width,l.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(l.width=I.displayWidth,l.height=I.displayHeight):(l.width=I.width,l.height=I.height),l}this.allocateTextureUnit=D,this.resetTextureUnits=L,this.setTexture2D=O,this.setTexture2DArray=z,this.setTexture3D=K,this.setTextureCube=V,this.rebindTextures=Et,this.setupRenderTarget=F,this.updateRenderTargetMipmap=ie,this.updateMultisampleRenderTarget=Y,this.setupDepthRenderbuffer=nt,this.setupFrameBufferTexture=Se,this.useMultisampledRTT=re}function cM(n,e){function t(i,s=as){let r,a=st.getTransfer(s);if(i===li)return n.UNSIGNED_BYTE;if(i===pl)return n.UNSIGNED_SHORT_4_4_4_4;if(i===ml)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Ju)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Zu)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Ku)return n.BYTE;if(i===Yu)return n.SHORT;if(i===ha)return n.UNSIGNED_SHORT;if(i===fl)return n.INT;if(i===Rs)return n.UNSIGNED_INT;if(i===fn)return n.FLOAT;if(i===hi)return n.HALF_FLOAT;if(i===Qu)return n.ALPHA;if(i===ed)return n.RGB;if(i===wn)return n.RGBA;if(i===jr)return n.DEPTH_COMPONENT;if(i===da)return n.DEPTH_STENCIL;if(i===gl)return n.RED;if(i===bl)return n.RED_INTEGER;if(i===td)return n.RG;if(i===xl)return n.RG_INTEGER;if(i===vl)return n.RGBA_INTEGER;if(i===wo||i===To||i===Eo||i===Ao)if(a===_t)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===wo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===To)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Eo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Ao)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===wo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===To)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Eo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Ao)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===_l||i===yl||i===Ml||i===Sl)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===_l)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===yl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Ml)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Sl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===wl||i===Tl||i===El)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===wl||i===Tl)return a===_t?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===El)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Al||i===Rl||i===Cl||i===Pl||i===Il||i===Ll||i===Dl||i===Fl||i===kl||i===Nl||i===Ul||i===Ol||i===Bl||i===zl)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Al)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Rl)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Cl)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Pl)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Il)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Ll)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Dl)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Fl)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===kl)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Nl)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Ul)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Ol)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Bl)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===zl)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Gl||i===Hl||i===Vl)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===Gl)return a===_t?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Hl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Vl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Wl||i===ql||i===Xl||i===jl)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===Wl)return r.COMPRESSED_RED_RGTC1_EXT;if(i===ql)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Xl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===jl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===ua?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var lM=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,hM=`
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

}`,Ed=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new eo(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new yn({vertexShader:lM,fragmentShader:hM,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ht(new un(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ad=class extends ji{constructor(e,t){super();let i=this,s=null,r=1,a=null,o="local-floor",c=1,l=null,h=null,u=null,d=null,f=null,g=null,v=typeof XRWebGLBinding<"u",m=new Ed,p={},S=t.getContextAttributes(),b=null,x=null,M=[],w=[],T=new de,E=null,y=new Vt;y.viewport=new rt;let _=new Vt;_.viewport=new rt;let R=[y,_],L=new nl,D=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(j){let te=M[j];return te===void 0&&(te=new Zr,M[j]=te),te.getTargetRaySpace()},this.getControllerGrip=function(j){let te=M[j];return te===void 0&&(te=new Zr,M[j]=te),te.getGripSpace()},this.getHand=function(j){let te=M[j];return te===void 0&&(te=new Zr,M[j]=te),te.getHandSpace()};function O(j){let te=w.indexOf(j.inputSource);if(te===-1)return;let Se=M[te];Se!==void 0&&(Se.update(j.inputSource,j.frame,l||a),Se.dispatchEvent({type:j.type,data:j.inputSource}))}function z(){s.removeEventListener("select",O),s.removeEventListener("selectstart",O),s.removeEventListener("selectend",O),s.removeEventListener("squeeze",O),s.removeEventListener("squeezestart",O),s.removeEventListener("squeezeend",O),s.removeEventListener("end",z),s.removeEventListener("inputsourceschange",K);for(let j=0;j<M.length;j++){let te=w[j];te!==null&&(w[j]=null,M[j].disconnect(te))}D=null,k=null,m.reset();for(let j in p)delete p[j];e.setRenderTarget(b),f=null,d=null,u=null,s=null,x=null,Ne.stop(),i.isPresenting=!1,e.setPixelRatio(E),e.setSize(T.width,T.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(j){r=j,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(j){o=j,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(j){l=j},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&v&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(j){if(s=j,s!==null){if(b=e.getRenderTarget(),s.addEventListener("select",O),s.addEventListener("selectstart",O),s.addEventListener("selectend",O),s.addEventListener("squeeze",O),s.addEventListener("squeezestart",O),s.addEventListener("squeezeend",O),s.addEventListener("end",z),s.addEventListener("inputsourceschange",K),S.xrCompatible!==!0&&await t.makeXRCompatible(),E=e.getPixelRatio(),e.getSize(T),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let Se=null,Ue=null,Re=null;S.depth&&(Re=S.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Se=S.stencil?da:jr,Ue=S.stencil?ua:Rs);let nt={colorFormat:t.RGBA8,depthFormat:Re,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(nt),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),x=new vi(d.textureWidth,d.textureHeight,{format:wn,type:li,depthTexture:new Qa(d.textureWidth,d.textureHeight,Ue,void 0,void 0,void 0,void 0,void 0,void 0,Se),stencilBuffer:S.stencil,colorSpace:e.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let Se={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,Se),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),x=new vi(f.framebufferWidth,f.framebufferHeight,{format:wn,type:li,colorSpace:e.outputColorSpace,stencilBuffer:S.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),Ne.setContext(s),Ne.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function K(j){for(let te=0;te<j.removed.length;te++){let Se=j.removed[te],Ue=w.indexOf(Se);Ue>=0&&(w[Ue]=null,M[Ue].disconnect(Se))}for(let te=0;te<j.added.length;te++){let Se=j.added[te],Ue=w.indexOf(Se);if(Ue===-1){for(let nt=0;nt<M.length;nt++)if(nt>=w.length){w.push(Se),Ue=nt;break}else if(w[nt]===null){w[nt]=Se,Ue=nt;break}if(Ue===-1)break}let Re=M[Ue];Re&&Re.connect(Se)}}let V=new N,ee=new N;function se(j,te,Se){V.setFromMatrixPosition(te.matrixWorld),ee.setFromMatrixPosition(Se.matrixWorld);let Ue=V.distanceTo(ee),Re=te.projectionMatrix.elements,nt=Se.projectionMatrix.elements,Et=Re[14]/(Re[10]-1),F=Re[14]/(Re[10]+1),ie=(Re[9]+1)/Re[5],Z=(Re[9]-1)/Re[5],J=(Re[8]-1)/Re[0],Y=(nt[8]+1)/nt[0],pe=Et*J,re=Et*Y,me=Ue/(-J+Y),qe=me*-J;if(te.matrixWorld.decompose(j.position,j.quaternion,j.scale),j.translateX(qe),j.translateZ(me),j.matrixWorld.compose(j.position,j.quaternion,j.scale),j.matrixWorldInverse.copy(j.matrixWorld).invert(),Re[10]===-1)j.projectionMatrix.copy(te.projectionMatrix),j.projectionMatrixInverse.copy(te.projectionMatrixInverse);else{let We=Et+me,I=F+me,A=pe-qe,H=re+(Ue-qe),X=ie*F/I*We,ne=Z*F/I*We;j.projectionMatrix.makePerspective(A,H,X,ne,We,I),j.projectionMatrixInverse.copy(j.projectionMatrix).invert()}}function fe(j,te){te===null?j.matrixWorld.copy(j.matrix):j.matrixWorld.multiplyMatrices(te.matrixWorld,j.matrix),j.matrixWorldInverse.copy(j.matrixWorld).invert()}this.updateCamera=function(j){if(s===null)return;let te=j.near,Se=j.far;m.texture!==null&&(m.depthNear>0&&(te=m.depthNear),m.depthFar>0&&(Se=m.depthFar)),L.near=_.near=y.near=te,L.far=_.far=y.far=Se,(D!==L.near||k!==L.far)&&(s.updateRenderState({depthNear:L.near,depthFar:L.far}),D=L.near,k=L.far),L.layers.mask=j.layers.mask|6,y.layers.mask=L.layers.mask&3,_.layers.mask=L.layers.mask&5;let Ue=j.parent,Re=L.cameras;fe(L,Ue);for(let nt=0;nt<Re.length;nt++)fe(Re[nt],Ue);Re.length===2?se(L,y,_):L.projectionMatrix.copy(y.projectionMatrix),Fe(j,L,Ue)};function Fe(j,te,Se){Se===null?j.matrix.copy(te.matrixWorld):(j.matrix.copy(Se.matrixWorld),j.matrix.invert(),j.matrix.multiply(te.matrixWorld)),j.matrix.decompose(j.position,j.quaternion,j.scale),j.updateMatrixWorld(!0),j.projectionMatrix.copy(te.projectionMatrix),j.projectionMatrixInverse.copy(te.projectionMatrixInverse),j.isPerspectiveCamera&&(j.fov=tr*2*Math.atan(1/j.projectionMatrix.elements[5]),j.zoom=1)}this.getCamera=function(){return L},this.getFoveation=function(){if(!(d===null&&f===null))return c},this.setFoveation=function(j){c=j,d!==null&&(d.fixedFoveation=j),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=j)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(L)},this.getCameraTexture=function(j){return p[j]};let ze=null;function $e(j,te){if(h=te.getViewerPose(l||a),g=te,h!==null){let Se=h.views;f!==null&&(e.setRenderTargetFramebuffer(x,f.framebuffer),e.setRenderTarget(x));let Ue=!1;Se.length!==L.cameras.length&&(L.cameras.length=0,Ue=!0);for(let F=0;F<Se.length;F++){let ie=Se[F],Z=null;if(f!==null)Z=f.getViewport(ie);else{let Y=u.getViewSubImage(d,ie);Z=Y.viewport,F===0&&(e.setRenderTargetTextures(x,Y.colorTexture,Y.depthStencilTexture),e.setRenderTarget(x))}let J=R[F];J===void 0&&(J=new Vt,J.layers.enable(F),J.viewport=new rt,R[F]=J),J.matrix.fromArray(ie.transform.matrix),J.matrix.decompose(J.position,J.quaternion,J.scale),J.projectionMatrix.fromArray(ie.projectionMatrix),J.projectionMatrixInverse.copy(J.projectionMatrix).invert(),J.viewport.set(Z.x,Z.y,Z.width,Z.height),F===0&&(L.matrix.copy(J.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale)),Ue===!0&&L.cameras.push(J)}let Re=s.enabledFeatures;if(Re&&Re.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){u=i.getBinding();let F=u.getDepthInformation(Se[0]);F&&F.isValid&&F.texture&&m.init(F,s.renderState)}if(Re&&Re.includes("camera-access")&&v){e.state.unbindTexture(),u=i.getBinding();for(let F=0;F<Se.length;F++){let ie=Se[F].camera;if(ie){let Z=p[ie];Z||(Z=new eo,p[ie]=Z);let J=u.getCameraImage(ie);Z.sourceTexture=J}}}}for(let Se=0;Se<M.length;Se++){let Ue=w[Se],Re=M[Se];Ue!==null&&Re!==void 0&&Re.update(Ue,te,l||a)}ze&&ze(j,te),te.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:te}),g=null}let Ne=new pg;Ne.setAnimationLoop($e),this.setAnimationLoop=function(j){ze=j},this.dispose=function(){}}},fr=new oi,uM=new je;function dM(n,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function i(m,p){p.color.getRGB(m.fogColor.value,ld(n)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,S,b,x){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),d(m,p),p.isMeshPhysicalMaterial&&f(m,p,x)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),v(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?c(m,p,S,b):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Sn&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Sn&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let S=e.get(p),b=S.envMap,x=S.envMapRotation;b&&(m.envMap.value=b,fr.copy(x),fr.x*=-1,fr.y*=-1,fr.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(fr.y*=-1,fr.z*=-1),m.envMapRotation.value.setFromMatrix4(uM.makeRotationFromEuler(fr)),m.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,S,b){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*S,m.scale.value=b*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,S){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Sn&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=S.texture,m.transmissionSamplerSize.value.set(S.width,S.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function v(m,p){let S=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(S.matrixWorld),m.nearDistance.value=S.shadow.camera.near,m.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function fM(n,e,t,i){let s={},r={},a=[],o=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function c(S,b){let x=b.program;i.uniformBlockBinding(S,x)}function l(S,b){let x=s[S.id];x===void 0&&(g(S),x=h(S),s[S.id]=x,S.addEventListener("dispose",m));let M=b.program;i.updateUBOMapping(S,M);let w=e.render.frame;r[S.id]!==w&&(d(S),r[S.id]=w)}function h(S){let b=u();S.__bindingPointIndex=b;let x=n.createBuffer(),M=S.__size,w=S.usage;return n.bindBuffer(n.UNIFORM_BUFFER,x),n.bufferData(n.UNIFORM_BUFFER,M,w),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,b,x),x}function u(){for(let S=0;S<o;S++)if(a.indexOf(S)===-1)return a.push(S),S;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(S){let b=s[S.id],x=S.uniforms,M=S.__cache;n.bindBuffer(n.UNIFORM_BUFFER,b);for(let w=0,T=x.length;w<T;w++){let E=Array.isArray(x[w])?x[w]:[x[w]];for(let y=0,_=E.length;y<_;y++){let R=E[y];if(f(R,w,y,M)===!0){let L=R.__offset,D=Array.isArray(R.value)?R.value:[R.value],k=0;for(let O=0;O<D.length;O++){let z=D[O],K=v(z);typeof z=="number"||typeof z=="boolean"?(R.__data[0]=z,n.bufferSubData(n.UNIFORM_BUFFER,L+k,R.__data)):z.isMatrix3?(R.__data[0]=z.elements[0],R.__data[1]=z.elements[1],R.__data[2]=z.elements[2],R.__data[3]=0,R.__data[4]=z.elements[3],R.__data[5]=z.elements[4],R.__data[6]=z.elements[5],R.__data[7]=0,R.__data[8]=z.elements[6],R.__data[9]=z.elements[7],R.__data[10]=z.elements[8],R.__data[11]=0):(z.toArray(R.__data,k),k+=K.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,L,R.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function f(S,b,x,M){let w=S.value,T=b+"_"+x;if(M[T]===void 0)return typeof w=="number"||typeof w=="boolean"?M[T]=w:M[T]=w.clone(),!0;{let E=M[T];if(typeof w=="number"||typeof w=="boolean"){if(E!==w)return M[T]=w,!0}else if(E.equals(w)===!1)return E.copy(w),!0}return!1}function g(S){let b=S.uniforms,x=0,M=16;for(let T=0,E=b.length;T<E;T++){let y=Array.isArray(b[T])?b[T]:[b[T]];for(let _=0,R=y.length;_<R;_++){let L=y[_],D=Array.isArray(L.value)?L.value:[L.value];for(let k=0,O=D.length;k<O;k++){let z=D[k],K=v(z),V=x%M,ee=V%K.boundary,se=V+ee;x+=ee,se!==0&&M-se<K.storage&&(x+=M-se),L.__data=new Float32Array(K.storage/Float32Array.BYTES_PER_ELEMENT),L.__offset=x,x+=K.storage}}}let w=x%M;return w>0&&(x+=M-w),S.__size=x,S.__cache={},this}function v(S){let b={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(b.boundary=4,b.storage=4):S.isVector2?(b.boundary=8,b.storage=8):S.isVector3||S.isColor?(b.boundary=16,b.storage=12):S.isVector4?(b.boundary=16,b.storage=16):S.isMatrix3?(b.boundary=48,b.storage=48):S.isMatrix4?(b.boundary=64,b.storage=64):S.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",S),b}function m(S){let b=S.target;b.removeEventListener("dispose",m);let x=a.indexOf(b.__bindingPointIndex);a.splice(x,1),n.deleteBuffer(s[b.id]),delete s[b.id],delete r[b.id]}function p(){for(let S in s)n.deleteBuffer(s[S]);a=[],s={},r={}}return{bind:c,update:l,dispose:p}}var Zl=class{constructor(e={}){let{canvas:t=km(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let f;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=i.getContextAttributes().alpha}else f=a;let g=new Uint32Array(4),v=new Int32Array(4),m=null,p=null,S=[],b=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=rs,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let x=this,M=!1;this._outputColorSpace=Tt;let w=0,T=0,E=null,y=-1,_=null,R=new rt,L=new rt,D=null,k=new De(0),O=0,z=t.width,K=t.height,V=1,ee=null,se=null,fe=new rt(0,0,z,K),Fe=new rt(0,0,z,K),ze=!1,$e=new na,Ne=!1,j=!1,te=new je,Se=new N,Ue=new rt,Re={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},nt=!1;function Et(){return E===null?V:1}let F=i;function ie(C,B){return t.getContext(C,B)}try{let C={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",ge,!1),t.addEventListener("webglcontextrestored",Te,!1),t.addEventListener("webglcontextcreationerror",oe,!1),F===null){let B="webgl2";if(F=ie(B,C),F===null)throw ie(B)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(C){throw console.error("THREE.WebGLRenderer: "+C.message),C}let Z,J,Y,pe,re,me,qe,We,I,A,H,X,ne,$,Le,ue,Ce,Pe,ae,Me,He,ke,ve,Ye;function U(){Z=new I1(F),Z.init(),ke=new cM(F,Z),J=new w1(F,Z,e,ke),Y=new aM(F,Z),J.reversedDepthBuffer&&d&&Y.buffers.depth.setReversed(!0),pe=new F1(F),re=new jy,me=new oM(F,Z,Y,re,J,ke,pe),qe=new E1(x),We=new P1(x),I=new zx(F),ve=new M1(F,I),A=new L1(F,I,pe,ve),H=new N1(F,A,I,pe),ae=new k1(F,J,me),ue=new T1(re),X=new Xy(x,qe,We,Z,J,ve,ue),ne=new dM(x,re),$=new Ky,Le=new tM(Z),Pe=new y1(x,qe,We,Y,H,f,c),Ce=new sM(x,H,J),Ye=new fM(F,pe,J,Y),Me=new S1(F,Z,pe),He=new D1(F,Z,pe),pe.programs=X.programs,x.capabilities=J,x.extensions=Z,x.properties=re,x.renderLists=$,x.shadowMap=Ce,x.state=Y,x.info=pe}U();let le=new Ad(x,F);this.xr=le,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let C=Z.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){let C=Z.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return V},this.setPixelRatio=function(C){C!==void 0&&(V=C,this.setSize(z,K,!1))},this.getSize=function(C){return C.set(z,K)},this.setSize=function(C,B,W=!0){if(le.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}z=C,K=B,t.width=Math.floor(C*V),t.height=Math.floor(B*V),W===!0&&(t.style.width=C+"px",t.style.height=B+"px"),this.setViewport(0,0,C,B)},this.getDrawingBufferSize=function(C){return C.set(z*V,K*V).floor()},this.setDrawingBufferSize=function(C,B,W){z=C,K=B,V=W,t.width=Math.floor(C*W),t.height=Math.floor(B*W),this.setViewport(0,0,C,B)},this.getCurrentViewport=function(C){return C.copy(R)},this.getViewport=function(C){return C.copy(fe)},this.setViewport=function(C,B,W,q){C.isVector4?fe.set(C.x,C.y,C.z,C.w):fe.set(C,B,W,q),Y.viewport(R.copy(fe).multiplyScalar(V).round())},this.getScissor=function(C){return C.copy(Fe)},this.setScissor=function(C,B,W,q){C.isVector4?Fe.set(C.x,C.y,C.z,C.w):Fe.set(C,B,W,q),Y.scissor(L.copy(Fe).multiplyScalar(V).round())},this.getScissorTest=function(){return ze},this.setScissorTest=function(C){Y.setScissorTest(ze=C)},this.setOpaqueSort=function(C){ee=C},this.setTransparentSort=function(C){se=C},this.getClearColor=function(C){return C.copy(Pe.getClearColor())},this.setClearColor=function(){Pe.setClearColor(...arguments)},this.getClearAlpha=function(){return Pe.getClearAlpha()},this.setClearAlpha=function(){Pe.setClearAlpha(...arguments)},this.clear=function(C=!0,B=!0,W=!0){let q=0;if(C){let G=!1;if(E!==null){let ce=E.texture.format;G=ce===vl||ce===xl||ce===bl}if(G){let ce=E.texture.type,ye=ce===li||ce===Rs||ce===ha||ce===ua||ce===pl||ce===ml,Ee=Pe.getClearColor(),we=Pe.getClearAlpha(),Ge=Ee.r,Ve=Ee.g,Oe=Ee.b;ye?(g[0]=Ge,g[1]=Ve,g[2]=Oe,g[3]=we,F.clearBufferuiv(F.COLOR,0,g)):(v[0]=Ge,v[1]=Ve,v[2]=Oe,v[3]=we,F.clearBufferiv(F.COLOR,0,v))}else q|=F.COLOR_BUFFER_BIT}B&&(q|=F.DEPTH_BUFFER_BIT),W&&(q|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),F.clear(q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ge,!1),t.removeEventListener("webglcontextrestored",Te,!1),t.removeEventListener("webglcontextcreationerror",oe,!1),Pe.dispose(),$.dispose(),Le.dispose(),re.dispose(),qe.dispose(),We.dispose(),H.dispose(),ve.dispose(),Ye.dispose(),X.dispose(),le.dispose(),le.removeEventListener("sessionstart",pi),le.removeEventListener("sessionend",$f),Gs.stop()};function ge(C){C.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),M=!0}function Te(){console.log("THREE.WebGLRenderer: Context Restored."),M=!1;let C=pe.autoReset,B=Ce.enabled,W=Ce.autoUpdate,q=Ce.needsUpdate,G=Ce.type;U(),pe.autoReset=C,Ce.enabled=B,Ce.autoUpdate=W,Ce.needsUpdate=q,Ce.type=G}function oe(C){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function Q(C){let B=C.target;B.removeEventListener("dispose",Q),Ie(B)}function Ie(C){Xe(C),re.remove(C)}function Xe(C){let B=re.get(C).programs;B!==void 0&&(B.forEach(function(W){X.releaseProgram(W)}),C.isShaderMaterial&&X.releaseShaderCache(C))}this.renderBufferDirect=function(C,B,W,q,G,ce){B===null&&(B=Re);let ye=G.isMesh&&G.matrixWorld.determinant()<0,Ee=rb(C,B,W,q,G);Y.setMaterial(q,ye);let we=W.index,Ge=1;if(q.wireframe===!0){if(we=A.getWireframeAttribute(W),we===void 0)return;Ge=2}let Ve=W.drawRange,Oe=W.attributes.position,it=Ve.start*Ge,Mt=(Ve.start+Ve.count)*Ge;ce!==null&&(it=Math.max(it,ce.start*Ge),Mt=Math.min(Mt,(ce.start+ce.count)*Ge)),we!==null?(it=Math.max(it,0),Mt=Math.min(Mt,we.count)):Oe!=null&&(it=Math.max(it,0),Mt=Math.min(Mt,Oe.count));let Ht=Mt-it;if(Ht<0||Ht===1/0)return;ve.setup(G,q,Ee,W,we);let Ct,St=Me;if(we!==null&&(Ct=I.get(we),St=He,St.setIndex(Ct)),G.isMesh)q.wireframe===!0?(Y.setLineWidth(q.wireframeLinewidth*Et()),St.setMode(F.LINES)):St.setMode(F.TRIANGLES);else if(G.isLine){let Be=q.linewidth;Be===void 0&&(Be=1),Y.setLineWidth(Be*Et()),G.isLineSegments?St.setMode(F.LINES):G.isLineLoop?St.setMode(F.LINE_LOOP):St.setMode(F.LINE_STRIP)}else G.isPoints?St.setMode(F.POINTS):G.isSprite&&St.setMode(F.TRIANGLES);if(G.isBatchedMesh)if(G._multiDrawInstances!==null)Kr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),St.renderMultiDrawInstances(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount,G._multiDrawInstances);else if(Z.get("WEBGL_multi_draw"))St.renderMultiDraw(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount);else{let Be=G._multiDrawStarts,Ot=G._multiDrawCounts,dt=G._multiDrawCount,Dn=we?I.get(we).bytesPerElement:1,Rr=re.get(q).currentProgram.getUniforms();for(let Fn=0;Fn<dt;Fn++)Rr.setValue(F,"_gl_DrawID",Fn),St.render(Be[Fn]/Dn,Ot[Fn])}else if(G.isInstancedMesh)St.renderInstances(it,Ht,G.count);else if(W.isInstancedBufferGeometry){let Be=W._maxInstanceCount!==void 0?W._maxInstanceCount:1/0,Ot=Math.min(W.instanceCount,Be);St.renderInstances(it,Ht,Ot)}else St.render(it,Ht)};function At(C,B,W){C.transparent===!0&&C.side===kt&&C.forceSinglePass===!1?(C.side=Sn,C.needsUpdate=!0,Qo(C,B,W),C.side=ai,C.needsUpdate=!0,Qo(C,B,W),C.side=kt):Qo(C,B,W)}this.compile=function(C,B,W=null){W===null&&(W=C),p=Le.get(W),p.init(B),b.push(p),W.traverseVisible(function(G){G.isLight&&G.layers.test(B.layers)&&(p.pushLight(G),G.castShadow&&p.pushShadow(G))}),C!==W&&C.traverseVisible(function(G){G.isLight&&G.layers.test(B.layers)&&(p.pushLight(G),G.castShadow&&p.pushShadow(G))}),p.setupLights();let q=new Set;return C.traverse(function(G){if(!(G.isMesh||G.isPoints||G.isLine||G.isSprite))return;let ce=G.material;if(ce)if(Array.isArray(ce))for(let ye=0;ye<ce.length;ye++){let Ee=ce[ye];At(Ee,W,G),q.add(Ee)}else At(ce,W,G),q.add(ce)}),p=b.pop(),q},this.compileAsync=function(C,B,W=null){let q=this.compile(C,B,W);return new Promise(G=>{function ce(){if(q.forEach(function(ye){re.get(ye).currentProgram.isReady()&&q.delete(ye)}),q.size===0){G(C);return}setTimeout(ce,10)}Z.get("KHR_parallel_shader_compile")!==null?ce():setTimeout(ce,10)})};let bt=null;function Ui(C){bt&&bt(C)}function pi(){Gs.stop()}function $f(){Gs.start()}let Gs=new pg;Gs.setAnimationLoop(Ui),typeof self<"u"&&Gs.setContext(self),this.setAnimationLoop=function(C){bt=C,le.setAnimationLoop(C),C===null?Gs.stop():Gs.start()},le.addEventListener("sessionstart",pi),le.addEventListener("sessionend",$f),this.render=function(C,B){if(B!==void 0&&B.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(M===!0)return;if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),le.enabled===!0&&le.isPresenting===!0&&(le.cameraAutoUpdate===!0&&le.updateCamera(B),B=le.getCamera()),C.isScene===!0&&C.onBeforeRender(x,C,B,E),p=Le.get(C,b.length),p.init(B),b.push(p),te.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),$e.setFromProjectionMatrix(te,ri,B.reversedDepth),j=this.localClippingEnabled,Ne=ue.init(this.clippingPlanes,j),m=$.get(C,S.length),m.init(),S.push(m),le.enabled===!0&&le.isPresenting===!0){let ce=x.xr.getDepthSensingMesh();ce!==null&&Bh(ce,B,-1/0,x.sortObjects)}Bh(C,B,0,x.sortObjects),m.finish(),x.sortObjects===!0&&m.sort(ee,se),nt=le.enabled===!1||le.isPresenting===!1||le.hasDepthSensing()===!1,nt&&Pe.addToRenderList(m,C),this.info.render.frame++,Ne===!0&&ue.beginShadows();let W=p.state.shadowsArray;Ce.render(W,C,B),Ne===!0&&ue.endShadows(),this.info.autoReset===!0&&this.info.reset();let q=m.opaque,G=m.transmissive;if(p.setupLights(),B.isArrayCamera){let ce=B.cameras;if(G.length>0)for(let ye=0,Ee=ce.length;ye<Ee;ye++){let we=ce[ye];Yf(q,G,C,we)}nt&&Pe.render(C);for(let ye=0,Ee=ce.length;ye<Ee;ye++){let we=ce[ye];Kf(m,C,we,we.viewport)}}else G.length>0&&Yf(q,G,C,B),nt&&Pe.render(C),Kf(m,C,B);E!==null&&T===0&&(me.updateMultisampleRenderTarget(E),me.updateRenderTargetMipmap(E)),C.isScene===!0&&C.onAfterRender(x,C,B),ve.resetDefaultState(),y=-1,_=null,b.pop(),b.length>0?(p=b[b.length-1],Ne===!0&&ue.setGlobalState(x.clippingPlanes,p.state.camera)):p=null,S.pop(),S.length>0?m=S[S.length-1]:m=null};function Bh(C,B,W,q){if(C.visible===!1)return;if(C.layers.test(B.layers)){if(C.isGroup)W=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(B);else if(C.isLight)p.pushLight(C),C.castShadow&&p.pushShadow(C);else if(C.isSprite){if(!C.frustumCulled||$e.intersectsSprite(C)){q&&Ue.setFromMatrixPosition(C.matrixWorld).applyMatrix4(te);let ye=H.update(C),Ee=C.material;Ee.visible&&m.push(C,ye,Ee,W,Ue.z,null)}}else if((C.isMesh||C.isLine||C.isPoints)&&(!C.frustumCulled||$e.intersectsObject(C))){let ye=H.update(C),Ee=C.material;if(q&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),Ue.copy(C.boundingSphere.center)):(ye.boundingSphere===null&&ye.computeBoundingSphere(),Ue.copy(ye.boundingSphere.center)),Ue.applyMatrix4(C.matrixWorld).applyMatrix4(te)),Array.isArray(Ee)){let we=ye.groups;for(let Ge=0,Ve=we.length;Ge<Ve;Ge++){let Oe=we[Ge],it=Ee[Oe.materialIndex];it&&it.visible&&m.push(C,ye,it,W,Ue.z,Oe)}}else Ee.visible&&m.push(C,ye,Ee,W,Ue.z,null)}}let ce=C.children;for(let ye=0,Ee=ce.length;ye<Ee;ye++)Bh(ce[ye],B,W,q)}function Kf(C,B,W,q){let G=C.opaque,ce=C.transmissive,ye=C.transparent;p.setupLightsView(W),Ne===!0&&ue.setGlobalState(x.clippingPlanes,W),q&&Y.viewport(R.copy(q)),G.length>0&&Zo(G,B,W),ce.length>0&&Zo(ce,B,W),ye.length>0&&Zo(ye,B,W),Y.buffers.depth.setTest(!0),Y.buffers.depth.setMask(!0),Y.buffers.color.setMask(!0),Y.setPolygonOffset(!1)}function Yf(C,B,W,q){if((W.isScene===!0?W.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[q.id]===void 0&&(p.state.transmissionRenderTarget[q.id]=new vi(1,1,{generateMipmaps:!0,type:Z.has("EXT_color_buffer_half_float")||Z.has("EXT_color_buffer_float")?hi:li,minFilter:Yn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:st.workingColorSpace}));let ce=p.state.transmissionRenderTarget[q.id],ye=q.viewport||R;ce.setSize(ye.z*x.transmissionResolutionScale,ye.w*x.transmissionResolutionScale);let Ee=x.getRenderTarget(),we=x.getActiveCubeFace(),Ge=x.getActiveMipmapLevel();x.setRenderTarget(ce),x.getClearColor(k),O=x.getClearAlpha(),O<1&&x.setClearColor(16777215,.5),x.clear(),nt&&Pe.render(W);let Ve=x.toneMapping;x.toneMapping=rs;let Oe=q.viewport;if(q.viewport!==void 0&&(q.viewport=void 0),p.setupLightsView(q),Ne===!0&&ue.setGlobalState(x.clippingPlanes,q),Zo(C,W,q),me.updateMultisampleRenderTarget(ce),me.updateRenderTargetMipmap(ce),Z.has("WEBGL_multisampled_render_to_texture")===!1){let it=!1;for(let Mt=0,Ht=B.length;Mt<Ht;Mt++){let Ct=B[Mt],St=Ct.object,Be=Ct.geometry,Ot=Ct.material,dt=Ct.group;if(Ot.side===kt&&St.layers.test(q.layers)){let Dn=Ot.side;Ot.side=Sn,Ot.needsUpdate=!0,Jf(St,W,q,Be,Ot,dt),Ot.side=Dn,Ot.needsUpdate=!0,it=!0}}it===!0&&(me.updateMultisampleRenderTarget(ce),me.updateRenderTargetMipmap(ce))}x.setRenderTarget(Ee,we,Ge),x.setClearColor(k,O),Oe!==void 0&&(q.viewport=Oe),x.toneMapping=Ve}function Zo(C,B,W){let q=B.isScene===!0?B.overrideMaterial:null;for(let G=0,ce=C.length;G<ce;G++){let ye=C[G],Ee=ye.object,we=ye.geometry,Ge=ye.group,Ve=ye.material;Ve.allowOverride===!0&&q!==null&&(Ve=q),Ee.layers.test(W.layers)&&Jf(Ee,B,W,we,Ve,Ge)}}function Jf(C,B,W,q,G,ce){C.onBeforeRender(x,B,W,q,G,ce),C.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),G.onBeforeRender(x,B,W,q,C,ce),G.transparent===!0&&G.side===kt&&G.forceSinglePass===!1?(G.side=Sn,G.needsUpdate=!0,x.renderBufferDirect(W,B,q,G,C,ce),G.side=ai,G.needsUpdate=!0,x.renderBufferDirect(W,B,q,G,C,ce),G.side=kt):x.renderBufferDirect(W,B,q,G,C,ce),C.onAfterRender(x,B,W,q,G,ce)}function Qo(C,B,W){B.isScene!==!0&&(B=Re);let q=re.get(C),G=p.state.lights,ce=p.state.shadowsArray,ye=G.state.version,Ee=X.getParameters(C,G.state,ce,B,W),we=X.getProgramCacheKey(Ee),Ge=q.programs;q.environment=C.isMeshStandardMaterial?B.environment:null,q.fog=B.fog,q.envMap=(C.isMeshStandardMaterial?We:qe).get(C.envMap||q.environment),q.envMapRotation=q.environment!==null&&C.envMap===null?B.environmentRotation:C.envMapRotation,Ge===void 0&&(C.addEventListener("dispose",Q),Ge=new Map,q.programs=Ge);let Ve=Ge.get(we);if(Ve!==void 0){if(q.currentProgram===Ve&&q.lightsStateVersion===ye)return Qf(C,Ee),Ve}else Ee.uniforms=X.getUniforms(C),C.onBeforeCompile(Ee,x),Ve=X.acquireProgram(Ee,we),Ge.set(we,Ve),q.uniforms=Ee.uniforms;let Oe=q.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(Oe.clippingPlanes=ue.uniform),Qf(C,Ee),q.needsLights=ob(C),q.lightsStateVersion=ye,q.needsLights&&(Oe.ambientLightColor.value=G.state.ambient,Oe.lightProbe.value=G.state.probe,Oe.directionalLights.value=G.state.directional,Oe.directionalLightShadows.value=G.state.directionalShadow,Oe.spotLights.value=G.state.spot,Oe.spotLightShadows.value=G.state.spotShadow,Oe.rectAreaLights.value=G.state.rectArea,Oe.ltc_1.value=G.state.rectAreaLTC1,Oe.ltc_2.value=G.state.rectAreaLTC2,Oe.pointLights.value=G.state.point,Oe.pointLightShadows.value=G.state.pointShadow,Oe.hemisphereLights.value=G.state.hemi,Oe.directionalShadowMap.value=G.state.directionalShadowMap,Oe.directionalShadowMatrix.value=G.state.directionalShadowMatrix,Oe.spotShadowMap.value=G.state.spotShadowMap,Oe.spotLightMatrix.value=G.state.spotLightMatrix,Oe.spotLightMap.value=G.state.spotLightMap,Oe.pointShadowMap.value=G.state.pointShadowMap,Oe.pointShadowMatrix.value=G.state.pointShadowMatrix),q.currentProgram=Ve,q.uniformsList=null,Ve}function Zf(C){if(C.uniformsList===null){let B=C.currentProgram.getUniforms();C.uniformsList=ba.seqWithValue(B.seq,C.uniforms)}return C.uniformsList}function Qf(C,B){let W=re.get(C);W.outputColorSpace=B.outputColorSpace,W.batching=B.batching,W.batchingColor=B.batchingColor,W.instancing=B.instancing,W.instancingColor=B.instancingColor,W.instancingMorph=B.instancingMorph,W.skinning=B.skinning,W.morphTargets=B.morphTargets,W.morphNormals=B.morphNormals,W.morphColors=B.morphColors,W.morphTargetsCount=B.morphTargetsCount,W.numClippingPlanes=B.numClippingPlanes,W.numIntersection=B.numClipIntersection,W.vertexAlphas=B.vertexAlphas,W.vertexTangents=B.vertexTangents,W.toneMapping=B.toneMapping}function rb(C,B,W,q,G){B.isScene!==!0&&(B=Re),me.resetTextureUnits();let ce=B.fog,ye=q.isMeshStandardMaterial?B.environment:null,Ee=E===null?x.outputColorSpace:E.isXRRenderTarget===!0?E.texture.colorSpace:qt,we=(q.isMeshStandardMaterial?We:qe).get(q.envMap||ye),Ge=q.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,Ve=!!W.attributes.tangent&&(!!q.normalMap||q.anisotropy>0),Oe=!!W.morphAttributes.position,it=!!W.morphAttributes.normal,Mt=!!W.morphAttributes.color,Ht=rs;q.toneMapped&&(E===null||E.isXRRenderTarget===!0)&&(Ht=x.toneMapping);let Ct=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,St=Ct!==void 0?Ct.length:0,Be=re.get(q),Ot=p.state.lights;if(Ne===!0&&(j===!0||C!==_)){let vn=C===_&&q.id===y;ue.setState(q,C,vn)}let dt=!1;q.version===Be.__version?(Be.needsLights&&Be.lightsStateVersion!==Ot.state.version||Be.outputColorSpace!==Ee||G.isBatchedMesh&&Be.batching===!1||!G.isBatchedMesh&&Be.batching===!0||G.isBatchedMesh&&Be.batchingColor===!0&&G.colorTexture===null||G.isBatchedMesh&&Be.batchingColor===!1&&G.colorTexture!==null||G.isInstancedMesh&&Be.instancing===!1||!G.isInstancedMesh&&Be.instancing===!0||G.isSkinnedMesh&&Be.skinning===!1||!G.isSkinnedMesh&&Be.skinning===!0||G.isInstancedMesh&&Be.instancingColor===!0&&G.instanceColor===null||G.isInstancedMesh&&Be.instancingColor===!1&&G.instanceColor!==null||G.isInstancedMesh&&Be.instancingMorph===!0&&G.morphTexture===null||G.isInstancedMesh&&Be.instancingMorph===!1&&G.morphTexture!==null||Be.envMap!==we||q.fog===!0&&Be.fog!==ce||Be.numClippingPlanes!==void 0&&(Be.numClippingPlanes!==ue.numPlanes||Be.numIntersection!==ue.numIntersection)||Be.vertexAlphas!==Ge||Be.vertexTangents!==Ve||Be.morphTargets!==Oe||Be.morphNormals!==it||Be.morphColors!==Mt||Be.toneMapping!==Ht||Be.morphTargetsCount!==St)&&(dt=!0):(dt=!0,Be.__version=q.version);let Dn=Be.currentProgram;dt===!0&&(Dn=Qo(q,B,G));let Rr=!1,Fn=!1,Ea=!1,Bt=Dn.getUniforms(),Gn=Be.uniforms;if(Y.useProgram(Dn.program)&&(Rr=!0,Fn=!0,Ea=!0),q.id!==y&&(y=q.id,Fn=!0),Rr||_!==C){Y.buffers.depth.getReversed()&&C.reversedDepth!==!0&&(C._reversedDepth=!0,C.updateProjectionMatrix()),Bt.setValue(F,"projectionMatrix",C.projectionMatrix),Bt.setValue(F,"viewMatrix",C.matrixWorldInverse);let An=Bt.map.cameraPosition;An!==void 0&&An.setValue(F,Se.setFromMatrixPosition(C.matrixWorld)),J.logarithmicDepthBuffer&&Bt.setValue(F,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(q.isMeshPhongMaterial||q.isMeshToonMaterial||q.isMeshLambertMaterial||q.isMeshBasicMaterial||q.isMeshStandardMaterial||q.isShaderMaterial)&&Bt.setValue(F,"isOrthographic",C.isOrthographicCamera===!0),_!==C&&(_=C,Fn=!0,Ea=!0)}if(G.isSkinnedMesh){Bt.setOptional(F,G,"bindMatrix"),Bt.setOptional(F,G,"bindMatrixInverse");let vn=G.skeleton;vn&&(vn.boneTexture===null&&vn.computeBoneTexture(),Bt.setValue(F,"boneTexture",vn.boneTexture,me))}G.isBatchedMesh&&(Bt.setOptional(F,G,"batchingTexture"),Bt.setValue(F,"batchingTexture",G._matricesTexture,me),Bt.setOptional(F,G,"batchingIdTexture"),Bt.setValue(F,"batchingIdTexture",G._indirectTexture,me),Bt.setOptional(F,G,"batchingColorTexture"),G._colorsTexture!==null&&Bt.setValue(F,"batchingColorTexture",G._colorsTexture,me));let Hn=W.morphAttributes;if((Hn.position!==void 0||Hn.normal!==void 0||Hn.color!==void 0)&&ae.update(G,W,Dn),(Fn||Be.receiveShadow!==G.receiveShadow)&&(Be.receiveShadow=G.receiveShadow,Bt.setValue(F,"receiveShadow",G.receiveShadow)),q.isMeshGouraudMaterial&&q.envMap!==null&&(Gn.envMap.value=we,Gn.flipEnvMap.value=we.isCubeTexture&&we.isRenderTargetTexture===!1?-1:1),q.isMeshStandardMaterial&&q.envMap===null&&B.environment!==null&&(Gn.envMapIntensity.value=B.environmentIntensity),Fn&&(Bt.setValue(F,"toneMappingExposure",x.toneMappingExposure),Be.needsLights&&ab(Gn,Ea),ce&&q.fog===!0&&ne.refreshFogUniforms(Gn,ce),ne.refreshMaterialUniforms(Gn,q,V,K,p.state.transmissionRenderTarget[C.id]),ba.upload(F,Zf(Be),Gn,me)),q.isShaderMaterial&&q.uniformsNeedUpdate===!0&&(ba.upload(F,Zf(Be),Gn,me),q.uniformsNeedUpdate=!1),q.isSpriteMaterial&&Bt.setValue(F,"center",G.center),Bt.setValue(F,"modelViewMatrix",G.modelViewMatrix),Bt.setValue(F,"normalMatrix",G.normalMatrix),Bt.setValue(F,"modelMatrix",G.matrixWorld),q.isShaderMaterial||q.isRawShaderMaterial){let vn=q.uniformsGroups;for(let An=0,zh=vn.length;An<zh;An++){let Hs=vn[An];Ye.update(Hs,Dn),Ye.bind(Hs,Dn)}}return Dn}function ab(C,B){C.ambientLightColor.needsUpdate=B,C.lightProbe.needsUpdate=B,C.directionalLights.needsUpdate=B,C.directionalLightShadows.needsUpdate=B,C.pointLights.needsUpdate=B,C.pointLightShadows.needsUpdate=B,C.spotLights.needsUpdate=B,C.spotLightShadows.needsUpdate=B,C.rectAreaLights.needsUpdate=B,C.hemisphereLights.needsUpdate=B}function ob(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return E},this.setRenderTargetTextures=function(C,B,W){let q=re.get(C);q.__autoAllocateDepthBuffer=C.resolveDepthBuffer===!1,q.__autoAllocateDepthBuffer===!1&&(q.__useRenderToTexture=!1),re.get(C.texture).__webglTexture=B,re.get(C.depthTexture).__webglTexture=q.__autoAllocateDepthBuffer?void 0:W,q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(C,B){let W=re.get(C);W.__webglFramebuffer=B,W.__useDefaultFramebuffer=B===void 0};let cb=F.createFramebuffer();this.setRenderTarget=function(C,B=0,W=0){E=C,w=B,T=W;let q=!0,G=null,ce=!1,ye=!1;if(C){let we=re.get(C);if(we.__useDefaultFramebuffer!==void 0)Y.bindFramebuffer(F.FRAMEBUFFER,null),q=!1;else if(we.__webglFramebuffer===void 0)me.setupRenderTarget(C);else if(we.__hasExternalTextures)me.rebindTextures(C,re.get(C.texture).__webglTexture,re.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){let Oe=C.depthTexture;if(we.__boundDepthTexture!==Oe){if(Oe!==null&&re.has(Oe)&&(C.width!==Oe.image.width||C.height!==Oe.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");me.setupDepthRenderbuffer(C)}}let Ge=C.texture;(Ge.isData3DTexture||Ge.isDataArrayTexture||Ge.isCompressedArrayTexture)&&(ye=!0);let Ve=re.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(Ve[B])?G=Ve[B][W]:G=Ve[B],ce=!0):C.samples>0&&me.useMultisampledRTT(C)===!1?G=re.get(C).__webglMultisampledFramebuffer:Array.isArray(Ve)?G=Ve[W]:G=Ve,R.copy(C.viewport),L.copy(C.scissor),D=C.scissorTest}else R.copy(fe).multiplyScalar(V).floor(),L.copy(Fe).multiplyScalar(V).floor(),D=ze;if(W!==0&&(G=cb),Y.bindFramebuffer(F.FRAMEBUFFER,G)&&q&&Y.drawBuffers(C,G),Y.viewport(R),Y.scissor(L),Y.setScissorTest(D),ce){let we=re.get(C.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+B,we.__webglTexture,W)}else if(ye){let we=B;for(let Ge=0;Ge<C.textures.length;Ge++){let Ve=re.get(C.textures[Ge]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+Ge,Ve.__webglTexture,W,we)}}else if(C!==null&&W!==0){let we=re.get(C.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,we.__webglTexture,W)}y=-1},this.readRenderTargetPixels=function(C,B,W,q,G,ce,ye,Ee=0){if(!(C&&C.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let we=re.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&ye!==void 0&&(we=we[ye]),we){Y.bindFramebuffer(F.FRAMEBUFFER,we);try{let Ge=C.textures[Ee],Ve=Ge.format,Oe=Ge.type;if(!J.textureFormatReadable(Ve)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!J.textureTypeReadable(Oe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=C.width-q&&W>=0&&W<=C.height-G&&(C.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+Ee),F.readPixels(B,W,q,G,ke.convert(Ve),ke.convert(Oe),ce))}finally{let Ge=E!==null?re.get(E).__webglFramebuffer:null;Y.bindFramebuffer(F.FRAMEBUFFER,Ge)}}},this.readRenderTargetPixelsAsync=async function(C,B,W,q,G,ce,ye,Ee=0){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let we=re.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&ye!==void 0&&(we=we[ye]),we)if(B>=0&&B<=C.width-q&&W>=0&&W<=C.height-G){Y.bindFramebuffer(F.FRAMEBUFFER,we);let Ge=C.textures[Ee],Ve=Ge.format,Oe=Ge.type;if(!J.textureFormatReadable(Ve))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!J.textureTypeReadable(Oe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let it=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,it),F.bufferData(F.PIXEL_PACK_BUFFER,ce.byteLength,F.STREAM_READ),C.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+Ee),F.readPixels(B,W,q,G,ke.convert(Ve),ke.convert(Oe),0);let Mt=E!==null?re.get(E).__webglFramebuffer:null;Y.bindFramebuffer(F.FRAMEBUFFER,Mt);let Ht=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await Nm(F,Ht,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,it),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,ce),F.deleteBuffer(it),F.deleteSync(Ht),ce}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(C,B=null,W=0){let q=Math.pow(2,-W),G=Math.floor(C.image.width*q),ce=Math.floor(C.image.height*q),ye=B!==null?B.x:0,Ee=B!==null?B.y:0;me.setTexture2D(C,0),F.copyTexSubImage2D(F.TEXTURE_2D,W,0,0,ye,Ee,G,ce),Y.unbindTexture()};let lb=F.createFramebuffer(),hb=F.createFramebuffer();this.copyTextureToTexture=function(C,B,W=null,q=null,G=0,ce=null){ce===null&&(G!==0?(Kr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ce=G,G=0):ce=0);let ye,Ee,we,Ge,Ve,Oe,it,Mt,Ht,Ct=C.isCompressedTexture?C.mipmaps[ce]:C.image;if(W!==null)ye=W.max.x-W.min.x,Ee=W.max.y-W.min.y,we=W.isBox3?W.max.z-W.min.z:1,Ge=W.min.x,Ve=W.min.y,Oe=W.isBox3?W.min.z:0;else{let Hn=Math.pow(2,-G);ye=Math.floor(Ct.width*Hn),Ee=Math.floor(Ct.height*Hn),C.isDataArrayTexture?we=Ct.depth:C.isData3DTexture?we=Math.floor(Ct.depth*Hn):we=1,Ge=0,Ve=0,Oe=0}q!==null?(it=q.x,Mt=q.y,Ht=q.z):(it=0,Mt=0,Ht=0);let St=ke.convert(B.format),Be=ke.convert(B.type),Ot;B.isData3DTexture?(me.setTexture3D(B,0),Ot=F.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(me.setTexture2DArray(B,0),Ot=F.TEXTURE_2D_ARRAY):(me.setTexture2D(B,0),Ot=F.TEXTURE_2D),F.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,B.flipY),F.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),F.pixelStorei(F.UNPACK_ALIGNMENT,B.unpackAlignment);let dt=F.getParameter(F.UNPACK_ROW_LENGTH),Dn=F.getParameter(F.UNPACK_IMAGE_HEIGHT),Rr=F.getParameter(F.UNPACK_SKIP_PIXELS),Fn=F.getParameter(F.UNPACK_SKIP_ROWS),Ea=F.getParameter(F.UNPACK_SKIP_IMAGES);F.pixelStorei(F.UNPACK_ROW_LENGTH,Ct.width),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,Ct.height),F.pixelStorei(F.UNPACK_SKIP_PIXELS,Ge),F.pixelStorei(F.UNPACK_SKIP_ROWS,Ve),F.pixelStorei(F.UNPACK_SKIP_IMAGES,Oe);let Bt=C.isDataArrayTexture||C.isData3DTexture,Gn=B.isDataArrayTexture||B.isData3DTexture;if(C.isDepthTexture){let Hn=re.get(C),vn=re.get(B),An=re.get(Hn.__renderTarget),zh=re.get(vn.__renderTarget);Y.bindFramebuffer(F.READ_FRAMEBUFFER,An.__webglFramebuffer),Y.bindFramebuffer(F.DRAW_FRAMEBUFFER,zh.__webglFramebuffer);for(let Hs=0;Hs<we;Hs++)Bt&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,re.get(C).__webglTexture,G,Oe+Hs),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,re.get(B).__webglTexture,ce,Ht+Hs)),F.blitFramebuffer(Ge,Ve,ye,Ee,it,Mt,ye,Ee,F.DEPTH_BUFFER_BIT,F.NEAREST);Y.bindFramebuffer(F.READ_FRAMEBUFFER,null),Y.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(G!==0||C.isRenderTargetTexture||re.has(C)){let Hn=re.get(C),vn=re.get(B);Y.bindFramebuffer(F.READ_FRAMEBUFFER,lb),Y.bindFramebuffer(F.DRAW_FRAMEBUFFER,hb);for(let An=0;An<we;An++)Bt?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Hn.__webglTexture,G,Oe+An):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Hn.__webglTexture,G),Gn?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,vn.__webglTexture,ce,Ht+An):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,vn.__webglTexture,ce),G!==0?F.blitFramebuffer(Ge,Ve,ye,Ee,it,Mt,ye,Ee,F.COLOR_BUFFER_BIT,F.NEAREST):Gn?F.copyTexSubImage3D(Ot,ce,it,Mt,Ht+An,Ge,Ve,ye,Ee):F.copyTexSubImage2D(Ot,ce,it,Mt,Ge,Ve,ye,Ee);Y.bindFramebuffer(F.READ_FRAMEBUFFER,null),Y.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else Gn?C.isDataTexture||C.isData3DTexture?F.texSubImage3D(Ot,ce,it,Mt,Ht,ye,Ee,we,St,Be,Ct.data):B.isCompressedArrayTexture?F.compressedTexSubImage3D(Ot,ce,it,Mt,Ht,ye,Ee,we,St,Ct.data):F.texSubImage3D(Ot,ce,it,Mt,Ht,ye,Ee,we,St,Be,Ct):C.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,ce,it,Mt,ye,Ee,St,Be,Ct.data):C.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,ce,it,Mt,Ct.width,Ct.height,St,Ct.data):F.texSubImage2D(F.TEXTURE_2D,ce,it,Mt,ye,Ee,St,Be,Ct);F.pixelStorei(F.UNPACK_ROW_LENGTH,dt),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,Dn),F.pixelStorei(F.UNPACK_SKIP_PIXELS,Rr),F.pixelStorei(F.UNPACK_SKIP_ROWS,Fn),F.pixelStorei(F.UNPACK_SKIP_IMAGES,Ea),ce===0&&B.generateMipmaps&&F.generateMipmap(Ot),Y.unbindTexture()},this.initRenderTarget=function(C){re.get(C).__webglFramebuffer===void 0&&me.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?me.setTextureCube(C,0):C.isData3DTexture?me.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?me.setTexture2DArray(C,0):me.setTexture2D(C,0),Y.unbindTexture()},this.resetState=function(){w=0,T=0,E=null,Y.reset(),ve.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ri}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=st._getDrawingBufferColorSpace(e),t.unpackColorSpace=st._getUnpackColorSpace()}};var be=(n,e=0,t=1)=>Math.max(e,Math.min(n,t)),at=(n,e,t)=>n+(e-n)*t,jt=(n,e)=>(n%e+e)%e,pM=[[[401,317],[382,302],[365,289],[358,286],[344,286],[248,286],[206,286],[193,286],[187,284],[173,274],[101,224],[62,196],[54,190],[53,187],[56,182],[70,161],[74,156],[79,155],[101,155],[121,161],[140,162],[168,162],[174,164],[183,172],[191,171],[199,166],[204,165],[208,169],[217,201],[224,214],[233,217],[242,212],[251,202],[256,200],[264,205],[273,213],[294,215],[316,221],[326,222],[334,218],[341,207],[354,202],[362,196],[377,170],[382,165],[402,161],[406,162],[411,173],[421,192],[430,200],[439,202],[446,199],[449,191],[448,185],[443,180],[429,171],[425,164],[425,159],[428,157],[432,159],[443,173],[500,239],[510,251],[511,255],[506,264],[459,333],[450,346],[447,348],[443,347],[430,338]],[[88,379],[93,401],[95,406],[99,408],[116,405],[207,385],[304,364],[321,361],[328,363],[333,371],[334,384],[331,395],[328,423],[328,438],[333,446],[341,452],[347,450],[355,435],[368,428],[390,424],[402,426],[420,435],[437,442],[450,444],[462,443],[476,433],[490,409],[499,391],[496,375],[481,345],[480,336],[484,321],[476,309],[477,301],[483,293],[482,283],[488,268],[486,253],[490,242],[500,237],[502,231],[497,224],[481,218],[464,216],[440,220],[309,251],[235,270],[224,272],[194,269],[177,271],[162,286],[153,290],[95,306],[79,310],[75,314],[76,324]],[[422,184],[560,184],[644,184],[667,184],[675,186],[679,191],[678,197],[669,206],[649,225],[637,231],[613,237],[565,247],[519,257],[504,261],[497,267],[492,280],[486,312],[481,331],[474,343],[463,353],[449,359],[433,360],[417,357],[403,349],[394,338],[390,326],[390,307],[392,271],[391,261],[388,257],[381,256],[371,258],[356,266],[346,277],[330,302],[320,320],[310,329],[287,340],[247,358],[232,362],[207,362],[146,359],[132,357],[127,353],[127,349],[136,341],[138,334],[135,328],[122,320],[114,311],[108,291],[104,274],[105,266],[110,260],[117,257],[128,257],[149,260],[159,258],[168,253],[175,242],[179,227],[177,220],[172,216],[161,216],[137,220],[117,219],[102,214],[94,206],[92,196],[95,189],[102,185],[111,184],[143,184],[290,184]]],vg=[{name:"\u6FB3\u95E8\u4E1C\u671B\u6D0B",en:"GUIA CIRCUIT",town:"\u6FB3\u95E8",label:"\u8857\u9053\u8D5B",len:6200,info:"\u7A84\u5F2F\u5BC6\u96C6 \xB7 \u51FA\u5F2F\u548C\u5239\u8F66",sections:[[0,"\u5927\u770B\u53F0"],[.055,"\u6587\u534E\u4E1C\u65B9\u5F2F"],[.18,"\u8461\u4EAC\u5F2F"],[.26,"\u65E7\u6CD5\u9662"],[.34,"\u533B\u9662\u5F2F"],[.47,"\u6E14\u7FC1\u5F2F"],[.56,"\u6C34\u5858\u5317\u89D2"],[.65,"\u53D1\u5939\u5F2F"],[.75,"\u6C34\u5858\u5F2F"],[.86,"\u6E14\u5858\u76F4\u8DEF"],[.93,"\u6D77\u89D2\u5F2F"]]},{name:"\u5DF4\u745F\u65AF\u7279 \xB7 \u5168\u666F\u5C71",en:"MOUNT PANORAMA",town:"\u6FB3\u5927\u5229\u4E9A",label:"\u5C71\u5730\u8D5B",len:6213,info:"\u957F\u76F4\u9053 \xB7 \u9AD8\u901F\u5F2F\u4E0E\u6781\u901F",sections:[[0,"\u4E3B\u76F4\u9053"],[.022,"\u5730\u72F1\u5F2F"],[.06,"\u5C71\u8DEF\u76F4\u9053"],[.21,"\u91C7\u77F3\u573A\u5F2F"],[.27,"\u5207\u5272\u5F2F"],[.35,"\u5C71\u9876\u516C\u56ED"],[.43,"\u5929\u9645\u7EBF"],[.5,"\u8FDE\u7EED S \u5F2F"],[.56,"\u68EE\u6797\u8098\u5F2F"],[.63,"\u5EB7\u7F57\u5FB7\u76F4\u9053"],[.84,"\u8FFD\u9010\u5F2F"],[.94,"\u9ED8\u91CC\u5F2F"]]},{name:"\u5BCC\u58EB\u56FD\u9645\u8D5B\u8F66\u573A",en:"FUJI SPEEDWAY",town:"\u65E5\u672C",label:"\u5C71\u9E93\u8D5B",len:4563,info:"\u957F\u76F4\u9053\u91CD\u5239 \xB7 \u672B\u6BB5\u8FDE\u7EED\u5F2F",sections:[[0,"\u4E3B\u76F4\u9053"],[.126,"\u4E00\u53F7\u5F2F\u5236\u52A8\u533A"],[.15,"\u7B2C\u4E00\u5F2F"],[.186,"\u4E0B\u5761\u5F2F"],[.252,"\u53EF\u53E3\u53EF\u4E50\u5F2F"],[.29,"100R \u9AD8\u901F\u5F2F"],[.408,"\u53D1\u5939\u5F2F"],[.445,"300R"],[.595,"\u9093\u7984\u666E\u51CF\u901F\u5F2F"],[.64,"\u4E0A\u5761\u7EC4\u5408\u5F2F"],[.703,"GR Supra \u5F2F"],[.777,"\u677E\u4E0B\u5F2F"],[.818,"\u4E3B\u76F4\u9053"]]}];function mM(n,e){let t=1;for(;t<n.length-1&&e>n[t][0];)t++;let[i,s]=n[t-1],[r,a]=n[t],o=be((e-i)/(r-i));return at(s,a,o*o*(3-2*o))}function gM(n){let e=vg[n],t=pM[n],i=e.len,s=new Ji(t.map(([M,w])=>new N(M,0,w)),!0,"centripetal");s.arcLengthDivisions=6400;let r=i/s.getLength(),a=3100,o=i/a,c=n===2?[[0,37],[.14,35],[.24,15],[.29,18],[.36,6],[.44,19],[.51,14],[.6,0],[.634,4],[.704,21],[.772,29],[.827,38],[1,37]]:n?[[0,3],[.025,0],[.205,42],[.285,100],[.37,150],[.42,143],[.45,151],[.59,89],[.72,36],[.84,13],[.915,16],[.968,4],[1,3]]:[[0,0],[.22,0],[.27,7],[.39,31],[.44,22],[.55,25],[.63,19],[.75,5],[.84,0],[1,0]],l=Array.from({length:a},(M,w)=>{let T=w/a,E=s.getPointAt(T);return{x:(E.x-285)*r,z:(E.z-266)*r,h:mM(c,T),w:n===2?6.3+1.25*be((Math.min(T,1-T)-.049)/.035):n?6.25:6.4-1.75*be(Math.min((T-.22)/.018,(.76-T)/.02))}}),h=M=>l[jt(M,a)];for(let M=0;M<a;M++){let w=h(M-1),T=h(M+1),E=h(M);E.dir=Math.atan2(T.x-w.x,T.z-w.z),E.slope=(T.h-w.h)/(2*o)}for(let M=0;M<a;M++){let w=h(M),T=h(M+5).dir-h(M-5).dir;w.k=Math.atan2(Math.sin(T),Math.cos(T))/(10*o),w.v=be(Math.sqrt(16.3/Math.max(25e-5,Math.abs(w.k))),n?16:11,n?79:74),w.corner=w.v}for(let M=0;M<2;M++){for(let w=a-1;w>=0;w--){let T=h(w);T.v=Math.min(T.v,Math.sqrt(h(w+1).v**2+2*12.5*o))}for(let w=0;w<a;w++){let T=h(w);T.v=Math.min(T.v,Math.sqrt(h(w-1).v**2+2*(6.3-9*T.slope)*o))}}for(let M=0;M<a;M++){let w=h(M),T=0;for(let E=-12;E<=12;E++){let y=h(M+E);T+=be(y.k*57,-1,1)-.56*be(h(M+E+30).k*64,-1,1)}w.line=be(T/24,-1,1)*(w.w-2.25)}function u(M){let w=jt(M,i)/o,T=Math.floor(w),E=h(T),y=h(T+1),_=w-T,R=E.dir+_*Math.atan2(Math.sin(y.dir-E.dir),Math.cos(y.dir-E.dir));return{x:at(E.x,y.x,_),z:at(E.z,y.z,_),h:at(E.h,y.h,_),w:at(E.w,y.w,_),dir:R,k:E.k,slope:E.slope,v:at(E.v,y.v,_),corner:E.corner,line:at(E.line,y.line,_)}}function d(M,w=0){let T=u(M);return{...T,x:T.x+Math.cos(T.dir)*w,z:T.z-Math.sin(T.dir)*w}}let f=l.reduce((M,w)=>M+o/w.v,0),g=l.filter((M,w)=>w%6===0).map(M=>[M.x,M.z]),v=g.map(M=>M[0]),m=g.map(M=>M[1]),p=Math.min(...v),S=Math.min(...m),b=Math.max(...v)-p,x=Math.max(...m)-S;return{...e,L:i,id:n,at:u,point:d,nominal:f,poly:g.map(([M,w])=>[(M-p)/b,(w-S)/x]),aspect:b/x,xy:M=>{let w=u(M);return[(w.x-p)/b,(w.z-S)/x]},section:M=>e.sections.filter(w=>w[0]<=jt(M,i)/i).at(-1)[1]}}var ot=vg.map((n,e)=>gM(e));var va=4,It=[["BMW","M4 GT3","#397bff","\u5747\u8861\u7A33\u5B9A","\u8FDE\u7EED\u5F2F\u7075\u6D3B\u6027\u8F83\u4F4E",88,84,86,91,94,1,1,2.6],["Porsche","911 GT3 R","#ff5921","\u51FA\u5F2F\u7275\u5F15\u529B\u5F3A","\u6781\u9650\u4E0B\u8F83\u96BE\u9A7E\u9A6D",85,93,88,87,75,.98,1.16,3.1],["Ferrari","599 GTO","#ef233c","\u5F2F\u9053\u901F\u5EA6\u5FEB","\u7EF4\u4FEE\u8D39\u7528\u9AD8",88,94,92,86,83,1,1.8,4.1],["Mercedes","SL63 AMG","#22d6bd","\u8010\u4E45\u4E0E\u5239\u8F66\u5F3A","\u8F6E\u80CE\u6D88\u8017\u8F83\u9AD8",87,87,87,97,93,1.15,.65,3],["Nissan","GT-R R35","#e4ebf5","\u76F4\u9053\u6781\u901F\u9AD8","\u4F4E\u901F\u5F2F\u8F6C\u5411\u504F\u6162",99,75,85,83,86,1.02,1,2.2],["McLaren","Senna","#ffba1f","\u9AD8\u901F\u5F2F\u6293\u5730\u5F3A","\u5931\u8BEF\u4EE3\u4EF7\u8F83\u9AD8",90,86,98,84,70,1.03,1.25,3.6],["Ferrari","F40","#ff3621","\u8F7B\u91CF\u8F66\u8EAB\uFF0C\u76F4\u9053\u51B2\u523A\u5F3A","\u5236\u52A8\u548C\u7A33\u5B9A\u6027\u504F\u5F31",96,87,93,78,72,.92,1.34,3.3],["Lamborghini","Gallardo LP560","#bafa19","\u4F4E\u901F\u5F2F\u7075\u6D3B\u7A33\u5B9A","\u6781\u901F\u504F\u4F4E\uFF0C\u8F6E\u80CE\u6D88\u8017\u8F83\u9AD8",83,96,85,90,91,1.09,1.1,3.2]].map(([n,e,t,i,s,r,a,o,c,l,h,u,d],f)=>({make:n,name:e,color:t,good:i,bad:s,straight:r,slow:a,fast:o,brake:c,safe:l,wear:h,repair:u,price:[0,58,88,46,32,72,65,54][f],i:f})),_g=["\u901F\u5EA6","\u7A33\u5B9A","\u96E8\u6218","\u653B\u9632","\u4FDD\u80CE"],$t=[["\u7F57\u884D\u6770",3,"GT \u4E13\u5BB6","\u5BF9\u653B\u65F6\u8282\u594F\u66F4\u5FEB\uFF0C\u64C5\u957F\u62A2\u4F4D\u3002",[92,76,85,95,80],3.5,1.6],["\u674E\u808C\u8089\u68D2",2,"\u9632\u5B88\u5927\u5E08","\u9632\u5B88\u6307\u4EE4\u4E0B\u66F4\u96BE\u88AB\u8D85\u8D8A\u3002",[86,90,72,88,82],2.8,1.3],["\u78F7\u8102\u542B",4,"\u96E8\u6218\u4E4B\u738B","\u6E7F\u5730\u52A0\u901F\u66F4\u7A33\uFF0C\u64C5\u957F\u611F\u77E5\u79EF\u6C34\u3002",[79,88,96,76,84],2.7,1.5],["\u65B9\u854A\u598D",0,"\u8F6E\u80CE\u7BA1\u7406","\u540C\u6837\u8282\u594F\u4E0B\u8F6E\u80CE\u78E8\u635F\u964D\u4F4E 12%\u3002",[82,94,84,78,90],3,1.4],["\u5B97\u51E1\u742A",1,"\u8010\u529B\u4E13\u5BB6","\u6BD4\u5176\u4ED6\u8F66\u624B\u8282\u7701 6% \u71C3\u6CB9\uFF0C\u4F53\u80FD\u6D88\u8017\u66F4\u5C11\u3002",[85,91,86,80,85],3.2,1.4],["\u5976\u9F99\u9F99\u54E5",5,"\u6781\u9650\u8FDB\u653B","\u8FDB\u653B\u63D0\u901F\u660E\u663E\uFF0C\u5931\u8BEF\u98CE\u9669\u4E5F\u9AD8\u3002",[96,48,62,99,65],2.6,1.8],["61\u5403\u7FD4",6,"\u6F5C\u529B\u65B0\u4EBA","\u8D5B\u540E\u53CC\u500D\u7ECF\u9A8C\uFF0C\u7B7E\u7EA6\u8D39\u7528\u6700\u4F4E\u3002",[68,72,71,75,74],.8,0],["\u695A\u535A\u6DB5",7,"\u7A33\u91CD\u5168\u80FD","\u53D1\u6325\u5747\u8861\uFF0C\u5708\u901F\u6CE2\u52A8\u51CF\u534A\uFF0C\u5931\u8BEF\u6982\u7387\u964D\u4F4E 20%\u3002",[86,90,86,86,86],3.1,1.4]].map(([n,e,t,i,s,r,a],o)=>({name:n,face:e,talent:t,bio:i,stats:s,salary:r,fee:[40,39,40,41,42,40,38,41][o],i:o})),gr=[["\u529B\u9B54","\u5B8C\u8D5B",6,4.6,0,"\u5373\u4F7F\u540D\u6B21\u9760\u540E\uFF0C\u5B8C\u8D5B\u4E5F\u80FD\u62FF\u5230\u8D5E\u52A9\u3002"],["\u7C73\u5176\u6797\u8F6E\u80CE","\u524D\u4E09",3,9,0,"\u767B\u4E0A\u9886\u5956\u53F0\u5373\u53EF\u5151\u73B0\u5956\u91D1\u3002"],["\u52B3\u529B\u58EB","\u593A\u51A0",1,16,2,"\u4EC5\u51A0\u519B\u83B7\u5F97\u8D5E\u52A9\uFF0C\u672A\u8FBE\u6807\u6263 2 \u4E07\u3002"]];function bM(n,e,t,i,s=0){return s>0?null:n===1?t>1&&i>=.55?null:t%2?{name:"\u4FDD\u65F6\u6377\u8BBE\u8BA1",goal:2,reward:26,reason:"\u5206\u7AD9\u593A\u51A0"}:{name:"\u963F\u8054\u914B\u822A\u7A7A",goal:1,reward:32,reason:"\u5206\u7AD9\u593A\u51A0"}:e>=3&&e%3===0&&i<.3?{name:e%6===0?"\u500D\u8010\u529B":"\u6CF0\u683C\u8C6A\u96C5",goal:3,reward:e>=6?21:18,reason:"\u8FDE\u7EED "+e+" \u573A\u8FDB\u5165\u524D\u4E94"}:null}function Cd(n,e){return!n.offer||n.offer.accepted||n.race?!1:(e?n.offer.accepted=!0:n.offer=null,!0)}var Pd=[["\u52A8\u529B\u5B9E\u9A8C\u5BA4","\u6BCF\u7EA7\u63D0\u5347\u76F4\u9053\u8868\u73B0\uFF0C\u51CF\u5C11 1.5% \u6CB9\u8017\u3002",6],["\u5E95\u76D8\u7814\u53D1","\u6BCF\u7EA7\u6539\u5584\u5F2F\u9053\u901F\u5EA6\uFF0C\u80CE\u8017\u964D\u4F4E 3%\u3002",6],["\u7EF4\u4FEE\u73ED\u7EC4","\u6BCF\u7EA7\u5C11\u505C 0.4 \u79D2\uFF0C\u7EF4\u4FEE\u6210\u672C\u964D\u4F4E 8%\u3002",4],["\u6A21\u62DF\u4E2D\u5FC3","\u6BCF\u7EA7\u591A 15 \u70B9\u8D5B\u540E\u7ECF\u9A8C\uFF0C\u8BAD\u7EC3\u8D39\u964D\u4F4E 15%\u3002",4]];var xM=[18,14,11,9,7.5,6,0],Ai=[["S","\u8F6F\u80CE","#fa5263","\u5E72\u5730\u5FEB \xB7 \u6015\u79EF\u6C34"],["H","\u786C\u80CE","#e8eefa","\u8010\u78E8 \xB7 \u7EA6 5 \u5708"],["W","\u96E8\u80CE","#62b5ff","\u6E7F\u5730 \xB7 \u4F4E\u6E29"]];var th=["\u5C0F\u5C3E\u7FFC","\u5747\u8861","\u5927\u5C3E\u7FFC"],pt=n=>Number(n.toFixed(2))+" \u4E07",Qt=n=>Math.round(100*n)/100,Cs=n=>String(n).padStart(2,"0"),br=n=>Math.floor(n/60)+":"+Cs(Math.floor(n)%60),Po=n=>n?br(n)+"."+String(Math.floor(n*1e3)%1e3).padStart(3,"0"):"\u2014";function nh(){return{season:1,round:0,bank:100,owned:[0],skin:0,paints:{},unlockedPaint:{},track:0,car:0,driver:0,upgrade:[0,0,0,0],standings:[0,0,0,0,0,0],history:[],wins:0,cups:0,advance:0,plan:{sponsor:0,wing:1,tire:0,fuel:78},people:$t.map((n,e)=>({points:0,lv:1,xp:0,trust:70,stats:n.stats.slice(),contract:e===0?5:0,energy:100,runs:0,coached:!1})),race:null,report:null}}function os(n){let e=$t[n.driver];return{entry:2,salary:e.salary,total:Qt(2+e.salary)}}function Id(n,e){return[1,1.6,2.4,3.6][n.upgrade[e]]*Pd[e][2]}function xr(n,e){return e>n.bank+.001?!1:(n.bank=Qt(n.bank-e),!0)}var _a=(n,e)=>n.people[e].runs?Qt($t[e].fee*.3):$t[e].fee;function yg(n,e,t){return n.race||n.report||n.link||!It[e]||!n.owned.includes(e)||!on(e,t)||mi(n,e,t)||!xr(n,Vs(t))?!1:(n.unlockedPaint??={},(n.unlockedPaint[e]??=[]).push(t),!0)}function Mg(n,e){return!It[e]||n.owned.includes(e)||n.race||n.report||!xr(n,It[e].price)?!1:(n.owned.push(e),n.car=e,n.skin=Vn(n,e),!0)}function Sg(n,e){let t=$t[e],i=n.people[e];if(!i.contract){if(!xr(n,_a(n,e)))return!1;i.contract=5}return n.driver=e,!0}function wg(n,e,t){let i=n.people[e];if(i.stats[t]>=99)return!1;if(i.points>0)i.points--;else if(!i.coached&&i.contract&&xr(n,Qt(2.4*(1-.15*n.upgrade[3]))))i.coached=!0;else return!1;return i.stats[t]=Math.min(99,i.stats[t]+2),!0}function Tg(n,e){return n.upgrade[e]<4&&xr(n,Id(n,e))?(n.upgrade[e]++,!0):!1}var eh=n=>Qt(os(n).total+(n.people[n.driver].contract?0:_a(n,n.driver)));function Eg(n){if(n.bank>=eh(n))return;let e=Qt(eh(n)-n.bank+1);n.bank=Qt(n.bank+e),n.advance=Qt(n.advance+e*1.1)}function Ld(n,e){if(!n.race||!e.done||n.report)return;let t=e.field[0],i=t.dnf?7:e.order.indexOf(0)+1,s=n.people[n.driver],r=It[n.car],a=e.sponsor||gr[n.plan.sponsor],o=i<=a[2]?a[3]:-a[4]||0,c=Qt((t.damageTotal*.22+(t.dnf?2.5:0))*r.repair*(1-.08*n.upgrade[2])),l=e.cost,h=xM[i-1],u=n.bank,d=Qt(Math.min(n.advance,Math.max(0,(h+o-c)*.32)));n.advance=Qt(n.advance-d),n.bank=Qt(n.bank+h+o-c-d),i===1&&n.wins++;let f=n.topFiveRun??(n.history.findIndex(M=>M.pos>5)<0?n.history.length:n.history.findIndex(M=>M.pos>5));n.topFiveRun=i<=5?f+1:0;let g=n.dealWait??(e.sponsor?.[1]==="\u9650\u5B9A"?3:0);n.offer=bM(i,n.topFiveRun,n.wins,((e.seed^3307045163)>>>0)/4294967296,g),n.dealWait=n.offer?3:Math.max(0,g-1);let v=(t.dnf?20:48+(7-i)*7)+15*n.upgrade[3];n.driver===6&&(v*=2);let m=be((i<=3?5:i<7?2:-6)+t.saved*2-t.ignored*4,-12,10);for(s.trust=be(s.trust+m,0,100),s.runs++,s.contract=Math.max(0,s.contract-1),s.xp+=v;s.xp>=100;)s.xp-=100,s.lv++,s.points+=2;for(let[M,w]of n.people.entries())w.coached=!1,w.energy=M===n.driver?be(t.stamina+18,54,100):Math.min(100,w.energy+36);let p=e.order.map((M,w)=>{let T=e.field[M],E=T.dnf?0:Jh[w];return n.standings[M]+=E,{id:M,pts:E,car:T.car,skin:T.skin||0,driver:T.name,place:w+1,dnf:T.dnf,dnfReason:T.dnfReason,struckBy:T.struckBy,stops:T.stops,best:T.best}}),S=n.round===va-1,b=0;if(S){let M=[...n.standings].sort((w,T)=>T-w).indexOf(n.standings[0]);b=[12,8,5,3,2,1][M],n.bank=Qt(n.bank+b),M||n.cups++}let x={season:n.season,round:n.round,track:n.track,driver:n.driver,car:n.car,skin:t.skin||0,night:!!e.night&&!e.online,dnfReason:t.dnfReason,struckBy:t.struckBy,pos:i,profit:Qt(n.bank-u-l),pts:Jh[i-1],best:t.best};rp(n,i,e.raceID),n.history.unshift(x),n.history.length=Math.min(20,n.history.length),n.report={...x,losses:tp(n,t),sponsorName:a[0],bonus:h,expense:l,funds:o,repair:c,repay:d,table:p,standings:n.standings.slice(),end:S,cup:b,xp:v,morale:m,logs:t.logs,dnf:t.dnf,stops:t.stops,incidents:t.incidents,grid:e.grid},n.race=null,n.round++,S||(n.track=(n.track+1)%ot.length)}function Ag(n){n.report=null,n.round>=va&&(n.season++,n.standings.fill(0),n.round=0,n.track=0)}var Ri=n=>n.mode===1?n.strength??1:0,cs=n=>n.mode===4?n.strength??1:0,Io=n=>n.saveTires||n.mode===2,Lo=n=>n.saveFuel||n.mode===3,ih=n=>Math.round((n.desired===4?-100:n.desired===1?100:0)*(n.requestedStrength??1));function sh(n,e,t=0){let i=n.field[t];!Number.isInteger(e)||Math.abs(e)>100||ih(i)===e||n.red||n.done||i.dnf||i.finish||(i.desired=e<0?4:e>0?1:0,i.requestedStrength=Math.abs(e)/100,i.reply||(i.reply=n.t+.42+(100-i.trust)*.018))}function Rg(n,e,t,i=0){let s=n.field[i];!["saveFuel","saveTires"].includes(e)||typeof t!="boolean"||n.red||n.done||s.dnf||s.finish||(s[e]=t)}var Cg=n=>19.7*(1+.075*Ri(n)+.016*cs(n))*(n.pilot===4?.94:1)*(1-.015*n.tech[0])*(Lo(n)?.82:1),Pg=n=>(1+.002*(n.fuel-50))*(1+.19*Ri(n)+.04*cs(n))*(Io(n)?.74:1),Dd=n=>({...n,mode:0,saveFuel:!1,saveTires:!1});function Ps(n,e){n.finish||n.dnf||(n.dnf=!0,n.dnfReason=e,n.v=0)}function vr(n){return n.dnfReason==="collision"?Number.isInteger(n.struckBy)?"\u88AB "+n.struckBy+" \u53F7\u8F66\u649E\u505C":"\u78B0\u649E\u5BFC\u81F4\u9000\u8D5B":{fuel:"\u71C3\u6CB9\u8017\u5C3D",damage:"\u8F66\u635F\u8FBE\u5230 100%",withdraw:"\u4E3B\u52A8\u9000\u51FA\u6BD4\u8D5B",disconnect:"\u8054\u673A\u623F\u95F4\u65AD\u5F00",timeout:"\u8D85\u51FA\u6BD4\u8D5B\u65F6\u9650"}[n.dnfReason]||"\u672A\u8BB0\u5F55\u539F\u56E0"}function Ig(n,e,t,i){let s=t?n:e;if(!(s.pilot<0||s.finish||s.dnf||s.damage>=100||s.fuel<=1e-4)&&!(i()>=.04))return s}var Bn=4.6;function Fd(n){let e=n>>>0,t=()=>(e=Math.imul(e,1664525)+1013904223>>>0,e/4294967296);return t(),t(),{at:1.12+t()*2.32,normal:t()<.03,relief:t()<.16}}function kd(n,e,t,i,s,r,a=n.field[0]){if(n.redUsed||n.red||n.done||n.t<25||n.yellow>0||n.impact||n.after>n.t)return;let o=n.field[n.order[0]],c=n.field[n.order[4]];if(a.dnf||a.box||o.s>e.L*(s-.105)||n.field.some(b=>b.finish))return;let l=n.flagPlan??=Fd(n.seed),h=a.s/e.L,u=s-h,d=t+.025<u&&(t+.01<i/e.L||!a.pit&&h>=s-2&&t<.65),f=n.online?Math.floor(a.s/16)%320:Math.floor(a.s/16),g=c.times?.[f]!=null?n.t-c.times[f]:(c.s-a.s)*e.nominal/e.L,v=h>=2&&n.order[5]===a.id&&g>12&&!c.dnf;if(!(l.normal&&h>=l.at)&&!(l.relief&&(d||v)))return;let p=n.order.map(b=>n.field[b]).filter(b=>!b.dnf);if(p.length<2||p.some(b=>b.box)||jt(o.s,e.L)<70)return;let S=n.wet>.44||n.rain>.68?"\u8D5B\u9053\u79EF\u6C34\uFF0C\u5B89\u5168\u8F66\u68C0\u67E5\u8DEF\u9762":n.field.some(b=>b.incidents)?"\u8D5B\u9053\u6563\u843D\u788E\u7247\uFF0C\u6E05\u969C\u8F66\u5165\u573A":"\u62A4\u680F\u677E\u52A8\uFF0C\u5DE5\u4F5C\u4EBA\u5458\u7D27\u6025\u68C0\u4FEE";n.redUsed=!0,n.red={reason:S,time:0},n.history=[],n.alerts={},n.bulletin=null;for(let[b,x]of p.entries()){let M=Math.max(0,Math.floor((o.s-x.s)/e.L)),w=o.s-M*e.L-b*9.6;Math.floor(w/e.L)>Math.floor(x.s/e.L)&&(x.logs.push({time:n.t-x.line,tire:x.tire,fuel:x.fuel,hp:Math.min(...x.hp),wet:n.wet,pos:b+1,neutral:!0}),x.line=n.t),n.online&&(x.alerts={},x.wait=n.t+3),x.neutral=!0,x.s=x.prevS=w,x.v=x.prevV=0,x.x=x.prevX=0,x.times=[],x.spin=0,x.pit=null,x.service=0,x.served=!1,x.kick=0,x.pass=void 0,x.load=0,x.braking=!1,x.exposure=0,x.splitStart=n.t,x.splits=[null,null,null],x.neutralSector=Math.floor(w*3/e.L)}r(n,"\u7EA2\u65D7\uFF01"+S+"\u3002\u6240\u6709\u8D5B\u8F66\u8FD4\u56DE P \u623F\u3002",2)}function Lg(n,e,t,i,s,r){if(!n.red||n.red.time<Bn||![-1,0,1,2].includes(i?.tire)||!Number.isFinite(i.fuel))return!1;for(let a of n.field){if(a.dnf||a.finish)continue;let o=t-a.s/e.L,c=n.online?a.redChoice:a.id?null:i;delete a.redChoice;let l=c?c.tire:n.wet>.24||n.rain>.52?2:o>2.55?1:0;l!==-1&&(a.tire=l,a.hp=Array(4).fill(100),a.temp=Array(4).fill(l===2?65:83),a.freshAt=a.s),a.fuel=be(c?a.fuel+Math.max(0,c.fuel):Math.max(a.fuel,o*Math.max(20.5,s(a))+2),0,110),(!c||c.fix)&&(a.damage=0),a.v=a.prevV=14,a.next=n.t+3,a.mode=a.desired=0,a.reply=0,a.strength=a.requestedStrength=1,a.saveFuel=a.saveTires=!1}return n.red=null,n.restartUntil=n.t+3,n.wait=n.t+3,r(n,"\u7EFF\u65D7\uFF0C\u6BD4\u8D5B\u6062\u590D\uFF01\u6309\u539F\u6392\u540D\u6EDA\u52A8\u91CD\u542F\u3002",2),!0}function Dg(n,e){let t=be((e-.8)/3.35),i=1-t,s=-48-(n.gridId??n.id)*14-36*i*i,r=be(1-2.5*i*i);return{...n,s,x:7.66+2.94*r*r*(3-2*r),v:21.49*i,load:-.5,braking:i>.05}}var rh=(n,e,t)=>jt(n-e+t/2,t)-t/2,vM=n=>[n.s,n.x,n.v];function Fg(n,e){for(let t of n.field)t.prevS=t.s,t.prevX=t.x,t.prevV=t.v,t.bound=Math.min(e.at(t.s).w,e.at(t.s+22).w)-1.18}function kg(n,e,t,i,s){let r=n.field.filter(c=>!c.finish&&!c.dnf),a=e.L,o=[];for(let c=0;c<r.length;c++)for(let l=c+1;l<r.length;l++){let h=r[c],u=r[l],d=rh(h.s,u.s,a);if(Math.abs(d)>16)continue;let f=rh(h.prevS,u.prevS,a),g=h.prevX-u.prevX,v=Math.max(Math.abs(e.at(h.s).k),Math.abs(e.at(u.s).k),Math.abs(e.at(u.s+d/2).k)),p=5.14/(1-Math.min(.44,v*Math.max(Math.abs(h.x),Math.abs(u.x))))+Math.min(1.52,v*19),S=2.35+Math.min(.72,v*10)+(h.spin>0||u.spin>0?.35:0),b=Math.abs(g)>=2.18&&Math.abs(f)<p+.22||Math.abs(f)<4.84&&Math.abs(g)>1.25;o.push({a:h,b:u,length:p,width:S,lateral:b,axis:b?Math.sign(g)||1:Math.sign(f)||1})}for(let c=0;c<12;c++){let l=!1;for(let{a:h,b:u,length:d,width:f,lateral:g,axis:v}of o){let m=rh(h.s,u.s,a),p=h.x-u.x;if(Math.abs(m)>=d-1e-4||Math.abs(p)>=f-1e-4)continue;l=!0;let S=g?f-v*p:d-v*m,b=g?(h.prevX-u.prevX-p)*v/t:(u.prevV-h.prevV)*v,x=g?(h.prevX-h.x)*v<=(u.x-u.prevX)*v:v>0;if(g){let T=v>0?u:h,E=T===h?u:h,y=T.box?Math.min(T.prevX,7.35):-T.bound,_=E.box?11.05:E.bound;if(_-y<f+.01)continue;let R=be(S*.5,Math.max(0,S-(_-E.x)),Math.max(0,T.x-y));T.x-=R,E.x+=S-R}else{let T=v>0?h:u,E=T===h?u:h;E.s-=S,E.v=Math.max(0,Math.min(E.v,T.v*.997))}let M=h.pilot<0&&u.pilot<0,w=M?n.rivalCooldown:n.cooldown;if(!c&&!n.impact&&!h.box&&!u.box&&n.t>(w||0)&&n.t>2.6&&n.yellow<=0&&b>(M?g?1.35:2.6:g?2.05:3.65)){let T=(1+.55*Math.max(Ri(h),Ri(u)))*(1+.18*Math.max(cs(h),cs(u))),E=(.012+Math.min(.14,(b-2)*.01))*(1+n.wet*.65)*T,y=h.id*10+u.id;if(n.checked??={},n.checked[y]>n.t)continue;n.checked[y]=n.t+3.5;let _=M?Math.min(.38,E*1.75+.045):E;if(i(n)<_){let R=Math.min(14,2.3+Math.abs(b)*.54+i(n)*2.8);for(let D of[h,u]){let k=R*(D.car===5?1.28:1);D.damage+=k,D.damageTotal+=k,D.incidents++,D.v*=g?.89:.8,D.kick=(D===h?v:-v)*.058}let L=M?null:Ig(h,u,x,()=>i(n));if(L&&(L.struckBy=Kt(L===h?u:h),L.terminalHit=n.t),n.yellow=14,M||n.online){M||(n.cooldown=n.t+35,n.impact={a:h.id,b:u.id,t:n.t,pre:0,side:g},n.hits=(n.hits||0)+1),n.rivalCooldown=n.t+48;let D=e.section(h.s),k=[h,u].map(O=>({id:O.id,no:Kt(O),car:O.car,skin:O.skin||0,x:O.x,s:O.s,kick:O.kick}));n.bulletin={t:n.t,section:D,pair:k,side:g},L?s(n,D+"\uFF0C"+Kt(L)+" \u53F7\u8F66\u906D "+L.struckBy+" \u53F7\u8F66\u649E\u51FB\uFF0C\u65E0\u6CD5\u7EE7\u7EED\u6BD4\u8D5B\u3002",2):s(n,D+"\uFF0C"+Kt(h)+" \u53F7\u548C "+Kt(u)+" \u53F7\u8F66\u53D1\u751F"+(g?"\u64E6\u78B0":"\u8FFD\u5C3E")+"\uFF0C\u51FA\u793A\u9EC4\u65D7\u3002",2);continue}n.cooldown=n.t+35,n.impact={a:h.id,b:u.id,t:n.t,pre:Math.min(.35,(n.history||[]).length*.05),side:g},n.hits=(n.hits||0)+1,L?s(n,"\u88AB "+L.struckBy+" \u53F7\u8F66\u649E\u4E86\uFF0C\u8F6C\u5411\u5931\u7075\uFF0C\u8BF7\u6C42\u9000\u8D5B\uFF01",0):s(n,"\u53D1\u751F\u78B0\u649E\uFF0C\u8F66\u635F\u73B0\u5728\u4E3A "+Math.ceil(n.field[0].damage)+"%\u3002",0),n.impact.radio=n.seq}}}if(!l)break}for(let c=0;c<r.length;c++){let l=!1;for(let{a:h,b:u,length:d,width:f}of o){let g=rh(h.s,u.s,a);if(Math.abs(g)>=d-.002||Math.abs(h.x-u.x)>=f-.012)continue;let v=g>0?h:u,m=v===h?u:h;m.s-=d-Math.abs(g),m.v=Math.min(m.v,v.v*.98),l=!0}if(!l)break}for(let c of r){c.kick=(c.kick||0)*Math.exp(-3.6*t);let l=Math.floor(c.s/16);l>=0&&l>Math.floor(c.prevS/16)&&(c.times??=[],c.times[n.online?l%320:l]=Math.round(1e3*(n.t-t*(c.s-l*16)/Math.max(.001,c.s-c.prevS))))}n.online||(n.history??=[],n.history.push(n.field.map(vM)),n.history.length>10&&n.history.shift())}function Ng(n,e){if(n.red&&n.red.time>=.8)return n.field.map(s=>Dg(s,n.red.time));let t=n.impact;if(t&&t.pre>0){let s=n.history,r=be(s.length-1-t.pre/.05,0,s.length-1),a=Math.floor(r),o=Math.min(a+1,s.length-1);return n.field.map((c,l)=>{let h=s[a][l],u=s[o][l];return{...c,s:at(h[0],u[0],r-a),x:at(h[1],u[1],r-a),v:at(h[2],u[2],r-a),kick:0}})}let i=t&&n.t===t.t?1:be(e/.05);return n.field.map(s=>({...s,s:at(s.prevS??s.s,s.s,i),x:at(s.prevX??s.x,s.x,i)}))}var ya=(n,e)=>n.yellow>0?Math.min(2,e):e;function Ug(n,e,t,i,s){if(n.red)return n.red.time=Math.min(Bn,n.red.time+e),[0,1];let r=!!n.impact,a=r||n.started===!1?1:t;if(r&&n.impact.pre>0){let c=Math.min(n.impact.pre,e*.25);n.impact.pre-=c,e-=c*4}let o=n.yellow>0;for(i+=e*(r?.25:ya(n,a));i>=.05&&!n.done;){if(s(n),i-=.05,n.red)return[0,1];if(!r&&n.impact){i=0,a=1;break}if(!o&&n.yellow>0){i=0;break}if(r&&!n.impact){i=0,a=1;break}}return[i,a]}function Og(n){return()=>{let e=n=n+1831565813|0;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}function Nd(n,e){let t=Math.imul(n.track+1,2232777461),i=(n.weatherSeed??0)^Math.imul(4*(n.season-1)+n.round+1,1057074487),s=(e??i)^t,r=Og(s),a=Og(s^1418568217),o=(p,S)=>p+(S-p)*r(),c=[],l=[];function h(p,S,b=0,x=0){c.push([p,S]);let M=p?Math.max(l.at(-1)[0]+.07,p+b):0;l.push([M,be(S*(1+x))])}function u(p,S,b,x=!1){let M=(a()-.5)*.84,w=(a()-.5)*.96,T=(a()-.5)*.68;x||h(p,0,M);let E=(y,_)=>h(p+S*y,b*_,at(M,w,y),T+(a()-.5)*.22);return E(o(.19,.32),o(.58,.94)),E(o(.37,.58),1),E(o(.65,.81),o(.44,.88)),h(p+S,0,w),p+S}let d=r(),f=d<.22,g=d>.75;h(0,f?o(.5,.84):0);let v=f?0:o(.16,4.32),m=u(v,o(.88,2.83),g?o(.025,.17):o(.51,1),f);return!g&&m<3.86&&r()<(f?.68:.42)&&u(o(m+.48,4.68),o(.75,2.15),o(.36,.95)),{keys:c,prediction:l}}var Do=(n,e)=>Nd(n,e).prediction;function Fo(n,e){let t=1;for(;t<n.length-1&&n[t][0]<e;)t++;let[i,s]=n[t-1],[r,a]=n[t];return at(s,a,be((e-i)/(r-i)))}function Bg(n,e){if(!n.prediction||n.keys.length!==n.prediction.length)return n.keys;let t=[];for(let i=0;i<n.keys.length;i++){let[s,r]=n.keys[i],[a,o]=n.prediction[i],c=be((Math.min(s,a)-e)/1.35),l=c*c*(3-2*c);t.push([Math.max(i?t[i-1][0]+.001:0,at(s,a,l)),at(r,o,l)])}return[[e,n.rain],...t.filter(([i])=>i>e+.001),[Math.max(e+3,t.at(-1)[0]+1),0]]}var Jn=5,ah=.05,Ud=185,Gg=110,ko=n=>[n,n,n,n],In=n=>(n.seed=1664525*n.seed+1013904223>>>0)/4294967296,_M=["\u8BB8\u6CFD","\u6797\u5B89","\u5468\u6960","\u79E6\u5DDD","\u5510\u6D69"],Od=n=>n<.04?"\u6674\u95F4\u591A\u4E91":n<.19?"\u96F6\u661F\u5C0F\u96E8":n<.45?"\u5C0F\u96E8":n<.75?"\u4E2D\u96E8":"\u5927\u96E8",oh=(n,e=n.field[0])=>be(1+Math.floor(e.s/ot[n.track].L),1,Jn);function mn(n,e=n.field[0]){let t=ot[n.track].L,i=(Math.floor((e.s+Ud)/t)+1)*t;return i>=Jn*t?1/0:i-Ud-e.s}function Ls(n,e=n.field[0]){let t=mn(n,e);return isFinite(t)?Math.round((e.s+t+Ud)/ot[n.track].L):null}var Is=n=>Math.min(...n.hp),Ii=Cg,Ci=(n,e=n.field[0])=>Jn-e.s/ot[n.track].L,_r=n=>n.fuel/Ii(n);function yM(n){let e=Math.imul(n^n>>>16,2146121005);return e=Math.imul(e^e>>>15,2221713035),(e^e>>>16)>>>0<4294967296*.2}function ch(n,e=Math.floor(Math.random()*4e9),t=!1){let i=n.people[n.driver],s=os(n).total,r=ot[n.track];if(n.race||n.report||!n.owned.includes(n.car)||!i.contract||!xr(n,s))return!1;let{keys:a,prediction:o}=Nd(n,t?e:void 0),c=a[0][1]>.35?.68:0,l=n.race={t:0,track:n.track,night:!t&&yM(e),keys:a,prediction:o,cost:s,seed:e,wet:c,rain:a[0][1],wind:0,field:[],order:[],grid:4,radio:[],seq:0,alerts:{},wait:0,done:!1,yellow:0};l.raceID=Pr(),l.flagPlan=Fd(e);let h=n.offer;l.sponsor=h?.accepted?[h.name,"\u9650\u5B9A",h.goal,h.reward,0]:gr[n.plan.sponsor].slice(),n.offer=null,In(l),l.lights=0,l.outAt=4.9+In(l)*1.28,l.started=!1;let u=It.map(d=>d.i).filter(d=>d!==n.car);for(let d=0;d<6;d++){let f=d?u.splice(Math.floor(In(l)*u.length),1)[0]:n.car,g=d?[87-2*d+Math.min(11,n.season*1.35)+In(l)*4,92-d*3,90-d*2,88-d,85-d]:i.stats.slice(),v=d?d>3?d:d-1:3,m=d?c?2:[0,0,1,0,1,1][d]:n.plan.tire,p={id:d,car:f,skin:Kh(f,d,Vn(n),e),name:d?_M[d-1]:$t[n.driver].name,pilot:d?-1:n.driver,skill:g,trust:d?75:i.trust,tech:d?ko(Math.min(3,Math.floor(n.season/3))):n.upgrade.slice(),stamina:d?95:i.energy,tire:m,hp:ko(100),temp:ko(m===2?69:86),fuel:d?m===1?104:65+In(l)*21:n.plan.fuel,wing:d?r.id?d%2:1+d%2:n.plan.wing,s:-v*8-2,v:0,x:v%2?1.65:-1.65,lane:v%2?1:-1,mode:0,desired:0,reply:0,pit:null,service:0,stops:0,damage:0,damageTotal:0,incidents:0,spin:0,exposure:0,dnf:!1,finish:0,last:0,best:0,line:0,logs:[],saved:0,ignored:0,off:In(l)*4,mood:0,next:3+d,braking:!1};d||(p.parts=Oi(n)),l.field.push(p)}return l.order=[1,2,3,0,4,5],!0}function Pi(n,e,t=0,i=-1){n.radio.unshift({id:++n.seq,t:br(n.t),word:e,by:t,to:i}),n.radio.length>15&&n.radio.pop()}function Hg(n,e,t=0){[0,1,4].includes(e)&&sh(n,e===0?0:e===1?100:-100,t)}function Vg(n,e,t=0){let i=n.field[t];if(!(i.box||n.done)){if(!e){i.pit=null;return}isFinite(mn(n,i))&&(i.pit={...e})}}function Bd(n,e=n.pit){return e?Math.max(2,7-n.tech[2]*.4)+Math.max(e.tire===-1?0:4,Math.min(e.fuel,Gg-n.fuel)*.15)+(e.fix?n.damage*.57:0):0}function Wg(n,e){let t=n.order.indexOf(e),i=n.field[e],s=n.field[n.order[t-1]];if(i.dnf)return"\u9000\u8D5B";if(i.finish)return"\u5B8C\u8D5B";if(!s)return"\u9886\u8DD1";let r=n.online?Math.floor(i.s/16)%320:Math.floor(i.s/16);return(!n.online||s.s-i.s<5e3)&&i.times?.[r]&&s.times?.[r]?"+"+Math.max(0,(i.times[r]-s.times[r])/1e3).toFixed(1):s.finish?"+"+(n.t-s.finish).toFixed(1):"+"+((s.s-i.s)/Math.max(20,(i.v+s.v)*.5)).toFixed(1)}function MM(n,e,t){let i=n.online?e:n,s=n.order.indexOf(e.id),r=s?n.field[n.order[s-1]]:null,a=s<5?n.field[n.order[s+1]]:null,o={fuel:[_r(e)<Math.min(1.08,Ci(n,e))-.012,e.fuel<9?4:14,"\u6CB9\u91CF\u6491\u4E0D\u5230\u9884\u5B9A\u8DDD\u79BB\u4E86\uFF01",e.pit?.fuel>0],slide:[n.wet>(e.tire===0?.16:e.pilot===2?.23:.29)&&e.tire!==2,13,"\u5F2F\u4E2D\u4E00\u76F4\u5728\u6ED1\uFF0C\u5E72\u80CE\u6293\u4E0D\u4F4F\u4E86\u3002",e.pit?.tire===2],wet:[n.wet<.18&&n.rain<.22&&e.tire===2,16,"\u8D5B\u9053\u5E72\u4E86\uFF0C\u96E8\u80CE\u5FEB\u70E7\u8D77\u6765\u4E86\u3002",e.pit&&e.pit.tire>=0&&e.pit.tire!==2],wear:[Is(e)<24&&Ci(n,e)>.28,12,"\u8F6E\u80CE\u6491\u4E0D\u4F4F\u4E86\uFF0C\u51FA\u5F2F\u5728\u7A7A\u8F6C\u3002",e.saveTires||e.pit&&e.pit.tire>=0],hot:[Math.max(...e.temp)>113&&Ri(e)>.4,14,"\u6E29\u5EA6\u592A\u9AD8\u4E86\uFF0C\u7EE7\u7EED\u63A8\u4F1A\u4F24\u80CE\u3002",e.desired!==1||e.pit||e.saveTires],dmg:[e.damage>=12,15,"\u65B9\u5411\u76D8\u6709\u70B9\u504F\uFF0C\u8F66\u5934\u53D7\u635F\u4E86\u3002",e.pit?.fix],tired:[e.stamina<40&&Ri(e)>.45,18,"\u4F53\u529B\u5FEB\u8DDF\u4E0D\u4E0A\u4E86\uFF0C\u80FD\u4E0D\u80FD\u7F13\u4E00\u7F13\uFF1F",e.desired!==1],under:[a&&a.v>e.v&&e.s-a.s<14&&e.s>600&&e.mode===0,9,"\u540E\u8F66\u8D34\u5F97\u5F88\u7D27\uFF0C\u51C6\u5907\u5C01\u7EBF\u5417\uFF1F",e.desired!==0]};for(let[c,[l,h,u,d]]of Object.entries(o)){let f=i.alerts[c];if(!l||d||e.box){f?.said&&!f.miss&&d&&e.saved++,delete i.alerts[c];continue}f||(f=i.alerts[c]={t:n.t});let g=n.t-f.t,v=h*(1.4-e.skill[1]/190+(100-e.trust)/350)*(e.pilot===2&&c==="slide"?.68:1);g>=v&&!f.said&&i.wait<=n.t&&(Pi(n,["\u8F66\u961F\uFF0C","\u5582\uFF0C","\u6CE8\u610F\uFF0C","\u8FD9\u8FB9\uFF0C","\u62A5\u544A\uFF0C","\u8001\u5927\uFF0C","\u54E5\uFF0C","\u8F66\u961F\uFF0C\u53CD\u9988\u4E00\u4E0B\uFF0C"][e.pilot]+u,0,e.id),f.said=n.t,i.wait=n.t+9),f.said&&!f.miss&&n.t-f.said>30&&((c!=="wear"||Ci(n,e)>.7)&&e.ignored++,f.miss=!0)}}function SM(n,e,t){let i=Ci(n,e),s=mn(n,e),r=Is(e),a=n.wet>.29||n.rain>.56,o=n.field.some(h=>h.s>e.s&&h.s-e.s<20&&!h.box),c=n.field.some(h=>h.s<e.s&&e.s-h.s<12&&!h.box),l=e.fuel/i;if(e.mode=l<19.85&&l>18.5?3:r<21&&i>.4?2:(o||i<.6)&&r>24&&e.stamina>48&&l>21.5&&In(n)<.46?1:c&&In(n)<.28?4:0,s<860){let h=i-s/t.L,u=a?2:h>2.65?1:0;(a&&e.tire!==2||!a&&e.tire===2&&n.wet<.32||r<(e.tire===0?28:21)||e.fuel<Math.min(i,1+s/t.L)*20.2||e.damage>17)&&(e.pit={tire:u,fix:e.damage>8,fuel:Math.ceil(Math.max(0,i*20.6+1-e.fuel))})}}function wM(n,e,t,i){if(!e.box||e.s<e.box-48-e.id*14)return!1;if(e.s>=e.box+93)return e.box=0,!1;if(e.served)return!1;if(e.v=0,e.load=0,e.braking=!1,e.service||(e.service=Bd(e)),e.service-=i,e.service<=0){let s=e.pit;s.tire!==-1&&(e.tire=s.tire,e.hp=ko(100),e.temp=ko(e.tire===2?65:83),e.freshAt=e.s),e.fuel=Math.min(Gg,e.fuel+s.fuel),s.fix&&(e.damage=0),e.pit=null,e.service=0,e.stops++,e.served=!0,e.exposure=0,e.pilot>=0&&Pi(n,"\u4F5C\u4E1A\u5B8C\u6210\uFF0C\u51C6\u5907\u51FA\u7AD9\u3002",2,e.id)}return!0}function TM(n,e,t,i){if(e.dnf||e.finish)return;let s=tc(It[e.car],e.parts),r=t.at(e.s),[a,o,c,l,h]=e.skill;if(e.next<=n.t&&!e.box&&(e.next=n.t+2+In(n)*2.5,e.pilot<0&&SM(n,e,t),e.mood=(In(n)-.5)*(103-o)*87e-5*(e.pilot===7?.5:1)),e.pilot>=0&&(e.reply&&e.reply<=n.t&&(e.reply=0,e.mode=e.desired,e.strength=e.requestedStrength??1),e.box||MM(n,e,t)),e.pit&&!e.box&&mn(n,e)<Math.max(1,e.v*i+.1)&&(e.box=(Math.floor(e.s/t.L)+1)*t.L,e.served=!1,e.pilot>=0&&Pi(n,"\u8FDB\u5165\u7EF4\u4FEE\u533A\uFF0C\u6267\u884C\u9650\u901F\u3002",2,e.id)),wM(n,e,t,i))return;let u=be((n.t-6)/29),d=u*u*(3-2*u),f=Ri(e),g=cs(e),v=Lo(e),m=Io(e),p=Is(e),S=Math.max(...e.temp),b=e.tire===2,x=e.tire===0,M=b?be((.29-n.wet)/.29):0,w=b?M*.068:x?Math.max(0,n.wet-.045)*.45+Math.min(n.wet,n.rain)*.052:Math.max(0,n.wet-.1)*.31,T=be((73-r.v)/34),E=be((45-r.v)/24),y=at(s.straight+(1-e.wing)*5+e.tech[0]*2.2,at(s.fast,s.slow,E)+(e.wing-1)*4+e.tech[1]*2.6,T);t.at(e.s+17).v<r.v-1&&(y+=(s.brake-85)*.55),e.car===1&&t.at(e.s+14).v>r.v+.6&&(y+=10);let _=1+(a-85)*.0013+(y-87)*.00165+(c-84)*n.wet*.0016+(e.pilot===2?.012*n.wet:0);_+=e.mood,_+=f*(.017+(e.pilot===5?.01:e.pilot===0?.003:0))-.006*g-.003,_-=(v?.032-.012*T:0)+(m?.014+.013*T:0),e.pilot<0&&(_-=.011+.012*(1-e.tech[0]/3)),_=1+(_-1)*(.22+.78*d),_-=(e.fuel-50)*(225e-6+9e-5*T)+e.damage*.0019+be((59-e.stamina)/60)*.064,_+=(x?.014:b?-.01:-.009)-n.wet*.056;let R=be((27-p)/27)**2,L=Math.max(0,90-p)*16e-5+R*(b?.105:.16),D=Math.max(0,S-(b?90:108))*(b?85e-5:.00136),k=w*(.56+T*.6)+L+D;_-=b?k/(1+M*k*1.85):k,_-=Math.max(0,(b?55:74)-Math.min(...e.temp))*.0016,e.freshAt!=null&&!e.box&&p>70&&(b?n.wet>=.23:n.wet<.14)&&(_+=.016*be(1-(e.s-e.freshAt)/1800));let O=r.v*Math.max(.32,_),z=be(1+(84-o)*.026+(84-s.safe)*.029,.21,4)*(e.pilot===7?.8:1)*(e.pilot<0?1:.77);if(!e.box&&e.s>450&&e.spin<=0){e.exposure+=i*(w>.07||M>.66||p<12?1:-1.5),e.exposure=be(e.exposure,0,40);let Ne=(21e-5+f*.00105+Math.max(0,48-e.stamina)*56e-6+Math.max(0,S-115)*11e-5+(e.exposure>11?p<12?at(.009,.003,M):w*.025:0))*z*(.15+T);if(In(n)<Ne*i){let j=(3+In(n)*6)*(e.car===5?1.65:1);e.damage+=j,e.damageTotal+=j,e.incidents++,e.spin=2+In(n)*2.4,e.pilot>=0&&Pi(n,`${t.section(e.s)}\u6253\u6ED1\u4E86\uFF0C\u635F\u4F24\u589E\u52A0 ${Math.round(j)}%\u3002`,0,e.id),j>7&&n.yellow<=0&&(n.yellow=12,e.pilot<0&&Pi(n,t.section(e.s)+"\uFF0C"+Kt(e)+" \u53F7\u8F66\u5931\u63A7\uFF0C\u51FA\u793A\u9EC4\u65D7\u3002",2))}}e.spin>0&&(e.spin-=i,O*=.28);let K=r.line;e.s<190&&(K=e.lane*1.65);let V=e.bound,ee,se=1e6,fe=null;for(let Ne of n.field){if(Ne===e||Ne.dnf||Ne.finish||!!Ne.box!=!!e.box)continue;let j=jt(Ne.prevS-e.prevS+t.L*.5,t.L)-t.L*.5;j>0&&j<se&&(se=j,ee=Ne),j<0&&j>-7&&(fe=Ne)}if(e.box){let Ne=e.box-48-e.id*14-e.s;K=7.66+2.94*be(1-Math.abs(Ne)/14),e.served&&(K=at(7.66,4.85,be((e.s-e.box-44)/48))),O=Math.min(16.6,O),!e.served&&Ne<18&&(O=Math.min(O,Math.max(2,Math.sqrt(Math.max(0,Ne)*21))))}else{if(n.yellow>0&&(O*=.74),e.s>190){if(g&&n.field.some(Ne=>e.s>Ne.s&&e.s-Ne.s<27)&&(K=at(K,(Math.sign(r.k)||1)*2.1,g)),se<38&&se>6&&n.yellow<=0&&(O*=1+(e.pilot<0?.013:.023)*(1-T)),se<(e.pilot<0?17:24)&&ee&&n.yellow<=0){if(e.target!==ee.id||e.pass===void 0){e.target=ee.id;let j=Math.sign(e.x-ee.x);e.pass=j&&Math.abs(e.x-ee.x)>1.3&&j*ee.x+2.85<V?j:ee.x>0?-1:1}se>7&&e.pass*ee.x+2.55>V&&(e.pass*=-1),K=be(ee.x+e.pass*3.04,-V,V);let Ne=be((p-Is(ee))/60)*.026;O*=1+(l-79)*.001+Ne+f*(e.pilot<0?.01:.019)-cs(ee)*(ee.pilot===1?.037:.015)}else e.pass=void 0;fe&&(K=fe.x<e.x?Math.max(K,fe.x+2.46):Math.min(K,fe.x-2.46))}e.pit&&mn(n,e)<125&&(K=4.5,O=Math.min(O,Math.sqrt(16.6**2+mn(n,e)*30)))}se<7&&ee&&(Math.abs(ee.x-e.x)<2.27||n.yellow>0&&!e.box)&&(O=Math.min(O,Math.max(0,ee.v+(se-5.35)*3))),e.x+=be(be(K,-V,e.box?10.65:V)-e.x,-i*4.7,i*4.7),e.terminalHit!=null&&(O=0);let Fe=e.v,ze=7.6*(1-(e.fuel-60)*86e-5-(v?.062:0)-(m?.03:0))-r.slope*9+(e.car===1?.13+.57*d:0);e.v+=be(O-e.v,-i*(e.box?25:15),i*Math.max(3,ze));let $e=(e.v-Fe)/i;e.load=at(e.load||0,be($e/($e<0?12:6.6),-1,1),1-Math.exp(-i/.136)),e.braking=e.load<-.14,e.s+=Math.max(0,e.v*i)}function EM(n,e,t,i){if(e.dnf||e.finish)return;if(e.terminalHit!=null&&(n.t-e.terminalHit>.56||e.s>=Jn*t.L)){Ps(e,"collision");return}if(e.service>0)return;let s=e.prevS,r=Math.max(0,e.s-s),a=t.at(e.s),o=It[e.car],c=e.tire===2,l=e.skill[4],h=be((73-a.v)/34);if(e.pilot>=0){let m=Math.floor(e.s*3/t.L);if(m>0&&m>Math.floor(s*3/t.L)){e.splits??=[null,null,null],e.records??=[null,null,null];let p=(m-1)%3,S=n.t-(e.splitStart||0);if(e.neutralSector===m-1)e.neutralSector=null,e.splitStart=n.t;else{let b=e.records[p];e.splits[p]={time:S,good:!b||S<b,delta:b?S-b:null},e.records[p]=Math.min(b||1/0,S),e.splitStart=n.t}}}let u=r/t.L,d=Ri(e),f=cs(e);e.stamina=be(e.stamina-u*(8+d*4.5+f*1.7-(Io(e)?1:0)-(Lo(e)?.8:0))*(e.pilot===4?.8:1),0,100),e.fuel=Math.max(0,e.fuel-u*Ii(e)*(e.box?.65:1));let g=Pg(e),v=1+16*d+4*f-(Io(e)?9:0)-(Lo(e)?2:0)+(e.fuel-50)*.045;for(let m=0;m<4;m++){let p=1+(m<2?.04:-.04)+(m%2?-1:1)*be(a.k*19,-.34,.34),S=(c?68+be((.36-n.wet)/.36)*61:90-n.wet*48)+(n.air-24)*.43+(p-1)*18+v+h*5;e.temp[m]+=(S-e.temp[m])*i/20,e.hp[m]=Math.max(0,e.hp[m]-u*p*[26.3,17.4,20+be((.32-n.wet)/.32)*33][e.tire]*(1+(84-l)*.008)*(e.pilot===3?.88:1)*o.wear*(1-.03*e.tech[1])*g*(1+Math.max(0,e.temp[m]-(c?89:108))*.02))}if(e.s>=t.L&&Math.floor(e.s/t.L)>Math.floor(s/t.L)){e.last=n.t-e.line,e.line=n.t,!e.neutral&&(!e.best||e.last<e.best)&&(e.best=e.last);let m=!!e.neutral;e.neutral=!1,e.logs.push({neutral:m,time:e.last,tire:e.tire,fuel:e.fuel,hp:Is(e),wet:n.wet,pos:n.order.indexOf(e.id)+1}),e.s>=Jn*t.L&&(e.finish=n.t)}!e.finish&&e.terminalHit==null&&(e.damage>=100?Ps(e,"damage"):e.fuel<=1e-4&&Ps(e,"fuel"))}function zg(n,e){let t=ot[n.track];n.t+=e;let i=Fo(n.keys,n.t/t.nominal-(n.delay||0));n.rain=be(i+.043*Math.sin(n.t/21)*Math.min(1,n.t/20,n.prediction?i*4:1)),n.wet=be(n.wet+e*(n.rain*.021*(1-n.wet)-(.008+.002*Math.sin(n.t/43))*(1-n.rain))),n.air=[28,23,20][t.id]+Math.sin(n.t/185)*1.7-n.rain*4.3-n.wet*2,n.yellow=Math.max(0,n.yellow-e),n.impact&&n.t-n.impact.t>.56&&(n.impact=null,n.after=n.t+3),Fg(n,t);for(let s of n.field)TM(n,s,t,e);kg(n,t,e,In,Pi);for(let s of n.field){if(s.parts&&s.damageTotal>0){let r=s.impairments||0;jh(s),s.impairments>r&&Pi(n,s.losses.slice(r).map(a=>ei[a][2]).join("\u3001")+"\u635F\u574F\uFF0C\u6027\u80FD\u52A0\u6210\u5DF2\u5931\u6548\u3002",2,s.id)}EM(n,s,t,e)}n.order.sort((s,r)=>{let a=n.field[s],o=n.field[r];return Number(a.dnf)-Number(o.dnf)||(a.finish||1/0)-(o.finish||1/0)||o.s-a.s})}function lh(n,e){return Lg(n,ot[n.track],Jn,e,Ii,Pi)}function hh(n,e=ah){if(n.done||n.red)return;if(n.started===!1){n.lights+=e,n.lights>=n.outAt&&(n.started=!0);return}if(zg(n,e),n.online){let i=n.field.filter(s=>s.pilot>=0&&!s.dnf&&!s.finish);if(n.t>1500)for(let s of n.field)Ps(s,"timeout");if(!i.length||n.t>1500){n.done=!0;return}for(let s of i)kd(n,ot[n.track],_r(s),mn(n,s),Jn,Pi,s);return}let t=n.field[0];if(!t.finish&&!t.dnf&&kd(n,ot[n.track],_r(t),mn(n),Jn,Pi),t.finish||t.dnf){let i=n.t+1800;for(;n.t<i&&n.field.some(s=>!s.finish&&!s.dnf);)zg(n,.1);n.done=!0}}var zd=ah*1e3,Gd=30,qg=(n,e)=>Do({track:n},e);function Xg(n,e){for(;!n.done&&n.step<e;)n.step++,n.red?(n.red.time+=ah,n.red.time>=Bn+Gd&&lh(n,{tire:-1,fuel:0,fix:!1})):hh(n)}function No(n,e,t){let i=o=>o===0?t:o===t?0:o,s=e.field.map((o,c)=>({...e.field[i(c)],id:c})),r=e.impact&&{...e.impact,a:i(e.impact.a),b:i(e.impact.b)},a=e.radio.filter(o=>o.to<0||o.to===t);return Object.assign(n,e,{field:s,grid:s[0].grid,order:e.order.map(i),radio:a,impact:r,red:e.red?{...e.red}:null})}function jg(n,e){let t=!0,i=Promise.resolve(),s,r=0,a,o=-1,c,l=0,h,u=!1;function d(){g(),fetch(Aa+"rooms",{method:"POST",cache:"no-store",credentials:"omit",keepalive:!0,headers:{"Content-Type":"text/plain;charset=UTF-8"},body:JSON.stringify({code:n.code,key:n.key,room:n.room,act:"leave"})}).catch(()=>{})}let f={link:n,send:v,close:g,release:d,read:p,online:()=>!!l&&performance.now()-l<4700};function g(){t=!1,clearTimeout(s)}function v(S,b={}){if(t)return clearTimeout(s),i=i.then(()=>m(S,b)).catch(x=>{console.error(x),e.warn("\u65E0\u6CD5\u540C\u6B65\uFF0C\u8BF7\u5237\u65B0\u91CD\u8FDE")}),i}async function m(S,b){if(!t)return;clearTimeout(s);let x=new AbortController,M=setTimeout(()=>x.abort(),6200),w=performance.now(),T=a?800:1250;try{let E=await fetch(Aa+"rooms",{method:"POST",cache:"no-store",credentials:"omit",headers:{"Content-Type":"text/plain;charset=UTF-8"},signal:x.signal,body:JSON.stringify({code:n.code,key:n.key,room:n.room,version:o,rev:c,act:S,...b})}),y=await E.json();if(!t)return;if(!E.ok){if(E.status===410||S==="join"){g(),e.exit(y.message);return}if(E.status>=500)throw Error("unavailable");e.warn(y.message);return}if(y.left){g(),e.exit("",y.race,y.seat);return}if(l=performance.now(),r=0,n.room=y.room,f.info=y,c=y.rev,y.notice&&e.warn(y.notice),!y.start){e.lobby(y);return}let _=l+(y.start-y.now)-(l-w)/2;h===void 0||Math.abs(_-h)>700?h=_:l-w<800&&(h+=(_-h)*.12),y.race&&(a=y.race,o=a.step,a.done&&(u=!0,clearTimeout(s)),e.racing(a,y)),T=y.catching?50:Math.max(350,900-(l-w))}catch(E){if(!t)return;if(!n.room){g(),e.exit("\u6682\u65F6\u8FDE\u4E0D\u4E0A\u623F\u95F4\uFF0C\u8BF7\u68C0\u67E5\u7F51\u7EDC\u540E\u518D\u8BD5");return}(S!=="poll"||r===1)&&e.warn(S==="poll"?"\u7F51\u7EDC\u4E0D\u7A33\u5B9A\uFF0C\u6B63\u5728\u91CD\u8FDE\u2026":"\u6307\u4EE4\u672A\u786E\u8BA4\uFF0C\u8BF7\u68C0\u67E5\u72B6\u6001\u540E\u91CD\u8BD5"),r++,T=Math.min(3200,750*r),E.name!=="AbortError"&&console.warn("\u8054\u673A\u540C\u6B65",E)}finally{clearTimeout(M),t&&!u&&(s=setTimeout(()=>v("poll"),T))}}function p(S,b){if(!a)return 0;let x=Math.max(0,Math.min(b,l+4e3)-h),M=Math.floor(x/zd);return f.info.catching||Xg(a,Math.min(M,a.step+110)),No(S,a,f.info.seat),S.done=u,S.code=n.code,x%zd/1e3}return f}function Hd(n,e){let t=n.people[n.driver];return{name:e,parts:Oi(n),car:n.car,skin:Vn(n),driver:n.driver,energy:t.energy,trust:t.trust,skill:t.stats,tech:n.upgrade,plan:{...n.plan}}}var $g=n=>({code:n,key:Pr(24)});function Vd(n,e=!1){let t=kn[n.car],i=on(n.car,n.skin);return'<div role="group" aria-label="\u8F66\u8EAB\u6D82\u88C5" class="liveryBar'+(e?" slim":"")+(t.length===4?" four":"")+'"><strong>\u8F66\u8EAB\u6D82\u88C5</strong>'+t.map((s,r)=>{let a=mi(n,n.car,r),o=r===0?"\u539F\u5382":a?"\u5DF2\u62E5\u6709":Vs(r)+" \u4E07";return'<button type="button" style="--swatch:'+(s.b&&["#181b22","#101122","#361168","#251166","#101821","#1f2433","#6a1fde","#cd0921"].includes(s.color)?s.b:s.color)+'" data-owned="'+a+'" data-act="skin-'+r+'" aria-pressed="'+(i===r)+'" aria-label="'+s.name+" "+o+(a?"":" \xB7 \u70B9\u51FB\u9884\u89C8")+'"><svg width="38" height="24" viewBox="0 0 40 24" aria-hidden="true">'+(r&&n.car===1?'<path d="M2 9 6 4 16 2h8l10 2 4 5-3 10-7 4H12l-7-4Z" fill="currentColor"/><path d="m5 8 9 2-5 1zM35 8l-9 2 5 1zM7 13Q20 11 33 13l-4 7H11Z" fill="#141526"/><path d="M8 13h5l-2 5zm6 0h4l-2 4zm8 0h4l-2 4zm5 0h5l-3 5zm-14 7 2-3 2 3zm10 0 2-3 2 3z" fill="#fff"/>':r?'<path d="M8 4H34L24 21H0Z" fill="'+s.color+'"/><path d="M15 4H23L13 21H5Z" fill="'+s.b+'"/><path d="M25 4H30L20 21H15Z" fill="'+s.c+'"/>':'<path d="M9 4h7L8 21H1zm11 0h7l-8 17h-7zm11 0h7l-8 17h-7z" fill="currentColor"/>')+"</svg><span>"+s.name+"<small>"+o+"</small></span></button>"}).join("")+"</div>"}var gn="#f7faff",Li="#e6071e",ui="#092c90",yr="#081958",Tn="#10141e",uh="#008938";function Kg(n,e,t){let i=document.createElement("canvas");i.width=n,i.height=e;let s=i.getContext("2d");function r(v,m,p,S,b,x=0){if(s.fillStyle=b,!x){s.fillRect(v-p/2,m-S/2,p,S);return}s.beginPath();let M=v-p/2,w=v+p/2,T=m-S/2,E=m+S/2;s.moveTo(M+x,T),s.arcTo(w,T,w,E,x),s.arcTo(w,E,M,E,x),s.arcTo(M,E,M,T,x),s.arcTo(M,T,w,T,x),s.fill()}function a(v,...m){s.fillStyle=v,s.beginPath();for(let p=0;p<m.length;p+=2)s.lineTo(m[p],m[p+1]);s.closePath(),s.fill()}function o(v,m,p,S){s.save(),s.translate(v,m),s.rotate(p),S(),s.restore()}function c(v,m,p,S,b,x,M="900 100px Arial",w=2.5){s.save(),s.translate(m,p),s.fillStyle=s.strokeStyle=x,s.font=M;let T=s.measureText(v);s.scale(S/T.width,b/(T.actualBoundingBoxAscent+T.actualBoundingBoxDescent||73));let E=(T.actualBoundingBoxAscent-T.actualBoundingBoxDescent)/2;s.lineWidth=w,s.lineJoin="round",s.fillText(v,-T.width/2,E),w&&s.strokeText(v,-T.width/2,E),s.restore()}function l(v,m,p,S,b=0,x=!1){o(v,m,b,()=>{r(0,0,p,S,gn,S*.053);for(let M of[-1,1]){let w=x?M*p*.245:0,T=x?0:M*S*.237;r(w,T,p*(x?.491:.964),S*(x?.91:.48),M<0?yr:Li,S*.029),c(M<0?"LIQUI":"MOLY",w,T,p*(x?.436:.856),S*(x?.72:.369),"#fff","900 100px Arial",5.5)}})}function h(v,m,p,S){o(v,m,S,()=>{s.scale(p/350,p/350),r(0,0,350,322,gn,6),r(0,-9,343,193,uh),c("WeatherTech",0,-132,303,34,Tn),c("96",0,-10,292,151,gn,"900 100px Arial",4),r(-69,125,187,54,Tn),r(96,125,124,54,ui),c("IMSA",-69,126,154,35,gn,"italic 900 100px Arial"),c("GTD",95,124,99,34,gn)})}function u(v,m,p){c("TURNER",v,m,p,.213*p,yr,"italic 900 100px Arial",4)}function d(v,m,p){c("H&R\u276F\u276F\u276F",v,m,p,p*.267,yr,"italic 900 100px Arial",3)}function f(v,m,p){r(v,m,p,p*.42,uh,6),r(v,m,p-9,p*.42-9,gn),c("GTD",v,m,p*.83,p*.285,uh)}t({ctx:s,box:r,line:a,word:c,at:o,logo:l,number:h,turner:u,hr:d,gtd:f});let g=new Yi(i);return g.colorSpace=Tt,g.anisotropy=8,g}function AM({ctx:n,box:e,line:t,word:i,at:s,logo:r,number:a,turner:o,hr:c,gtd:l}){e(1024,1024,2048,2048,gn);for(let h of[1,-1])s(1024,h===1?470:982,0,()=>{n.scale(.431,.431);let u=d=>-h*d;n.save(),n.scale(h,1),t(ui,-1110,-727,-724,-735,-788,-674,-1100,-651),t(Li,-1112,-647,1075,-915,1080,-722,-1117,-444),t(ui,-1090,-405,662,-586,623,-374,-1e3,-218),t(ui,-965,-214,520,-306,390,-238,-980,-119);for(let[d,f]of[[1102,66],[1191,34],[1280,26],[1377,13]])t(Li,d,-918,d+f,-926,d+f+8,-730,d+7,-726);for(let d=0;d<4;d++){let f=d*41;t(yr,-766+f,-737,-746+f,-737,-776+f,-679,-794+f,-679),t(Tn,370+f,-299,388+f,-299,419+f,-237,402+f,-236)}t(Tn,471,-530,612,-582,584,-346,498,-362),t("#34394a",490,-517,594,-554,565,-384,511,-393),t(ui,611,-568,676,-560,742,-354,672,-356),t(Tn,698,-561,718,-563,784,-354,762,-354),t(ui,-2225,-350,-1924,-123,-2202,-123);for(let d=0;d<5;d++)t(yr,-2034+d*39,-306,-2022+d*39,-310,-1995+d*39,-204,-2009+d*39,-202);n.restore(),r(u(-67),-519,763,466,-h*.104),a(u(548),-506,339,-h*.035),o(u(524),-720,309),e(u(-551),-720,190,126,Tn,5),i("88",u(-551),-720,123,100,"#9097a4","100 100px Arial",0),l(u(-712),-299,145),c(u(-1672),-824,217),r(u(-1882),-440,162,91),e(u(-1777),-284,234,37,Tn),i("MICHELIN",u(-1777),-283,212,24,gn,"italic 900 100px Arial"),i("TAO",u(-80),-241,132,30,gn);for(let d of[-1,1]){let f=u(1305)+d*109;e(f,-787,173,42,d===1?ui:Li)}});s(1024,1536,-Math.PI/2,()=>{n.scale(.431,.431);for(let h of[-1,1]){n.save(),n.scale(h,1),t(Li,511,2155,619,2045,711,993,659,928,592,1780),t(ui,641,2056,929,1890,934,1114,735,1005);for(let u=0;u<4;u++){let d=975-u*77,f=56-u*12;t(Li,665,d,705,d+23,711,d-f+22,671,d-f),t(ui,732,d+36,927,d+155,926,d+155-f,737,d+36-f)}t(Tn,199,1634,286,1081,568,1215,501,1567),t("#263044",229,1554,291,1131,538,1232,497,1516);for(let u=0;u<8;u++)t(Tn,253+u*4,1510-u*47,501+u*4,1460-u*34,503+u*4,1475-u*34,250+u*4,1525-u*47);t(ui,206,1632,229,1522,514,1452,501,1574),t(Li,753,-643,944,-886,925,-1126,705,-1053);for(let u=0;u<4;u++)t(Li,696,-1080-u*97,944,-1150-u*97,941,-1210-u*84,688,-1140-u*84);n.restore(),c(640*h,-1695,225),s(h*566,-268,-h*Math.PI/2,()=>{for(let u=0;u<3;u++){let d=(u-1)*236;e(d-76,0,49,33,Li),e(d-89,-8,22,17,yr),i(["Auberlen","Foley","Dinan"][u],d+23,0,123,29,Tn)}})}r(0,1858,391,261),c(0,1187,370),a(-417,982,221,-.17),t("#454857",-72,1379,72,1379,40,1490,-40,1490),t(gn,-58,1397,58,1397,32,1485,-32,1485),s(0,-310,-.13,()=>{for(let h of[318,305,237])n.lineWidth=h===318?9:4,n.strokeStyle=Tn,n.beginPath(),n.arc(0,0,h,0,Math.PI*2),n.stroke();for(let h of[1,-1]){let u=h>0?"ENGINEERING":"HEAVY DIVISION";Array.from(u).forEach((d,f)=>s(0,0,(f-(u.length-1)/2)*h*.153,()=>i(d,0,-h*271,32,46,Tn,"100 100px Georgia",0)))}e(0,0,774,228,Tn,7),e(0,0,757,212,gn),e(0,0,747,201,"#ad1120"),i("BARLETTA",0,-1,712,145,gn,"100 100px Georgia",0)})})}function RM({ctx:n,box:e,word:t,logo:i,turner:s,hr:r,gtd:a}){e(512,512,1024,1024,gn),n.save(),n.translate(512,518),n.scale(.48,.48),t("96",213,-867,166,98,yr),i(0,-663,308,162),r(-128,-412,211),a(219,-414,162);for(let o of[-1,1])s(o*525,-443,226),i(o*660,161,151,92);n.restore(),e(512,840,1024,187,Tn),i(512,842,949,142,0,!0),e(512,978,1024,90,Tn);for(let o of[1,-1])e(512+o*448,978,120,87,uh);t("Motorsport",569,976,419,49,gn,"italic 900 100px Arial");for(let o=0;o<3;o++)e(241+26*o,976,24,51,["#2cb4ff",ui,Li][o]);t("M",325,976,69,51,gn,"italic 900 100px Arial")}var Yg,Jg,CM=`
 vec3 p=vPanel*1000.;
 float x=abs(p.x),y=p.y,z=p.z;
 vec2 uv;
 vec3 ink=vec3(.935,.95,1.);
 if(z < -2070. && y<995.){
  uv=vec2(512.-p.x*.48,518.-y*.48);
  ink=texture2D(trimTex,vec2(uv.x/1024.,1.-uv.y/1024.)).rgb;
 }else if(z>2020. && y<595.){
  uv=vec2(512.+p.x*.48,840.-y*.48);
  ink=texture2D(trimTex,vec2(uv.x/1024.,1.-min(736.,uv.y)/1024.)).rgb;
 }else if((z>835.&&y>595.)||y>1100.||(z< -650.&&x<740.&&y>844.)){
  uv=vec2(1024.+z*.431,1536.-p.x*.431);
  ink=texture2D(wrapTex,vec2(uv.x/2048.,1.-uv.y/2048.)).rgb;
 }else if(y<1035.&&x>620.){
  uv=vec2(1024.-sign(p.x)*z*.431,(p.x>0.?470.:982.)-y*.431);
  ink=texture2D(wrapTex,vec2(uv.x/2048.,1.-uv.y/2048.)).rgb;
 }
 if(x>788.&&y>839.&&y<1076.&&z>267.&&z<720.)ink=vec3(.005,.64,.074);
`;function Wd(n,e,t){let i=n.material,s=n.material=i.clone();return s.customProgramCacheKey=()=>"turner-96-"+e,s.onBeforeCompile=r=>{i.onBeforeCompile(r),Object.assign(r.uniforms,{panelScale:{value:n.scale},panelOffset:{value:n.position},wrapTex:{value:Yg},trimTex:{value:Jg}}),r.vertexShader=`varying vec3 vPanel; uniform vec3 panelScale,panelOffset;
`+r.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vPanel=position*panelScale+panelOffset;`),r.fragmentShader=`varying vec3 vPanel; uniform sampler2D wrapTex,trimTex;
`+r.fragmentShader.replace("#include <color_fragment>",t+`
#include <color_fragment>`)},s}function Zg(n,e=!1){Yg??=Kg(2048,2048,AM),Jg??=Kg(1024,1024,RM);let t=n.clone(),i=t.children[0],s=i.children[0];t.userData.turner=!0;let r=t.getObjectByName("race-number");return r&&r.removeFromParent(),t.traverse(a=>{if(a.isGroup&&a.position.z<-2.15&&(a.visible=!1),!!a.isMesh){if(["body_paint","body_carbon","body_black","body_pinstripe"].includes(a.name)){let o=a.name==="body_paint",c=Wd(a,a.name,CM+(o?"diffuseColor.rgb=ink;":`
    if((y>600.&&z>820.&&x<560.)||y>1180.||(x>788.&&y>839.&&y<1076.&&z>267.&&z<720.))diffuseColor.rgb=ink;
   `));a.name==="body_pinstripe"&&c.color.set(gn),c.metalness=.22,c.roughness=.275,o&&(c.clearcoat=.65,c.clearcoatRoughness=.136)}if(a.name==="body_glass"&&Wd(a,"banner",`
    if(vPanel.z>.07 && vPanel.y>1.146&&abs(vPanel.x)<.633){
     vec2 loc=vec2(.5+vPanel.x*.77,.045+(vPanel.y-1.192)*.94);
     diffuseColor=vec4(texture2D(trimTex,vec2(loc.x,clamp(loc.y,.003,.085))).rgb,1.);
    }`),a.name==="body_lens"){let o=a.material=a.material.clone();o.color.set("#ffd515"),o.opacity=.43}if(a.name==="wheel_rim"){let o=a.material=a.material.clone();o.color.set("#282a32"),o.metalness=.63}if(e?a.position.y===1.268:a.parent===s&&a.geometry.attributes.position.count===1425){let o=Wd(a,e?"wingLite":"wing",`
    float d=${e?"vPanel.z+2.046":"vPanel.z+1.989+.093*vPanel.x*vPanel.x/.79745"};
    diffuseColor.rgb=texture2D(trimTex,vec2(.5+vPanel.x*.56,1.-(842.+clamp(d,-.15,.15)*548.)/1024.)).rgb;`);o.metalness=.17,o.side=kt}(e?a.position.y===1.252:a.parent===s&&a.geometry.type==="ExtrudeGeometry"&&Math.abs(a.position.x)>.85)&&(a.material=a.material.clone(),a.material.color.set("#08bc43"),a.material.metalness=.23)}}),t}var PM=`
varying vec3 vPanel;
uniform vec3 inkB,inkC,inkD;
uniform float design;
float gtEdge(float x,float limit){
 float aa=clamp(fwidth(x)*.6,.001,.036);
 return smoothstep(limit-aa,limit+aa,x);
}
float gtLine(float x,float middle,float halfWidth){
 return 1.-gtEdge(abs(x-middle),halfWidth);
}
vec3 panelColour(vec3 base){
 vec3 p=vPanel;
 float x=abs(p.x),y=p.y,z=p.z;
 float side=gtEdge(x,.665);
 float roof=gtEdge(y,.35)*(1.-side);
 float wave=y+.13*z+.02*z*z;
 float sweep=z+.96*y-1.18*x;
 vec3 rgb=base;
 if(design<.5){
  // Three slanted blocks wrap from the rear arches onto the bonnet.
  float cut=sweep+.49;
  rgb=mix(rgb,inkB,1.-gtEdge(cut,-.57));
  rgb=mix(rgb,inkC,gtLine(cut,-.39,.14));
  rgb=mix(rgb,inkD,gtLine(cut,-.135,.081));
  rgb=mix(rgb,inkB,gtLine(cut,.02,.021));
  rgb=mix(rgb,inkB,gtLine(p.x,.285,.11)*roof);
  rgb=mix(rgb,inkD,gtLine(p.x,.13,.026)*roof);
  rgb=mix(rgb,inkC,gtLine(p.x,.431,.024)*roof);
 }else if(design<1.5){
  // Twin longitudinal racing stripes and fine edges.
  rgb=mix(rgb,inkB,gtLine(x,.148,.124));
  rgb=mix(rgb,inkC,gtLine(x,.319,.023));
  rgb=mix(rgb,inkD,gtLine(x,.37,.012));
  rgb=mix(rgb,inkB,gtLine(wave,.405,.114)*side);
  rgb=mix(rgb,inkC,gtLine(wave,.55,.022)*side);
  rgb=mix(rgb,inkD,gtLine(wave,.59,.007)*side);
  rgb=mix(rgb,inkB,(1.-gtEdge(z,-1.66))*gtEdge(y,.89));
 }else if(design<2.5){
  // Stepped chevrons with a fading dot screen.
  float k=z+.92*x+.25*y;
  float dots=length(fract(vec2(k*12.,(y+x)*14.))-.5);
  float halftone=1.-gtEdge(dots,clamp((1.55-k)*.32,0.,.46));
  rgb=mix(rgb,inkC,.79*halftone*gtEdge(k,.23)*(1.-gtEdge(k,1.52)));
  rgb=mix(rgb,inkB,gtLine(k,.27,.19));
  rgb=mix(rgb,inkD,gtLine(k,-.003,.028));
  rgb=mix(rgb,inkC,1.-gtEdge(k,-.12));
  rgb=mix(rgb,inkB,gtLine(k,-.38,.041));
  rgb=mix(rgb,inkB,gtLine(x,.54,.07)*roof);
  rgb=mix(rgb,inkD,gtLine(x,.432,.017)*roof);
 }else if(design<3.5){
  // Low double spear over the door and asymmetrical upper panels.
  float edge=y+.19*z+.06*abs(z);
  rgb=mix(rgb,inkB,(1.-gtEdge(edge,.52))*side);
  rgb=mix(rgb,inkC,gtLine(edge,.562,.025)*side);
  rgb=mix(rgb,inkD,gtLine(edge,.633,.028)*side);
  float arc=p.x+.22*z;
  rgb=mix(rgb,inkB,gtLine(arc,.53,.205)*roof);
  rgb=mix(rgb,inkC,gtLine(arc,.26,.032)*roof);
  rgb=mix(rgb,inkD,gtLine(arc,.795,.02)*roof);
  rgb=mix(rgb,inkB,gtEdge(z,1.76)*gtEdge(x,.675));
 }else if(design<4.5){
  // Rising sun on the nose, red tail and speed bars along the sills.
  rgb=mix(rgb,inkB,1.-gtEdge(length(vec2(p.x,z-1.49)),.44));
  rgb=mix(rgb,inkB,1.-gtEdge(sweep,-1.17));
  rgb=mix(rgb,inkC,gtLine(sweep,-.99,.09));
  rgb=mix(rgb,inkD,gtLine(sweep,-.81,.026));
  rgb=mix(rgb,inkC,gtLine(wave,.33,.065)*side);
 }else{
  float k=z-.67*x-.75*y;
  rgb=mix(rgb,inkB,gtLine(k,.325,.214));
  rgb=mix(rgb,inkD,gtLine(k,.61,.03));
  rgb=mix(rgb,inkC,gtLine(k,.01,.06));
  rgb=mix(rgb,inkC,gtLine(k,-.125,.025));
  rgb=mix(rgb,inkB,gtLine(x,.085,.074)*roof);
  rgb=mix(rgb,inkC,gtLine(x,.215,.025)*roof);
  rgb=mix(rgb,inkC,(1.-gtEdge(z,-1.36))*side);
 }
 rgb=mix(rgb,inkB,(1.-gtEdge(y,.237)));
 rgb=mix(rgb,inkD,gtLine(y,.264,.012));
 return rgb;
}
`;function Qg(n,e,t){let i=kn[e][t],s=n.clone(),r=[[0,2],[],[1,3],[3,5],[4,0],[1,2],[5,0],[2,3]][e][t-1];return s.traverse(a=>{if(a.name!=="body_paint")return;let o=a.material,c=a.material=o.clone();c.color.set(i.color),c.metalness=.48,c.roughness=.235,c.customProgramCacheKey=()=>"gt-panel-v1",c.onBeforeCompile=l=>{o.onBeforeCompile(l),Object.assign(l.uniforms,{panelScale:{value:a.scale},panelOffset:{value:a.position},design:{value:r},inkB:{value:new De(i.b)},inkC:{value:new De(i.c)},inkD:{value:new De(i.d)}}),l.vertexShader=`varying vec3 vPanel; uniform vec3 panelScale, panelOffset;
`+l.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vPanel=position*panelScale+panelOffset;`),l.fragmentShader=PM+l.fragmentShader.replace("#include <color_fragment>",`diffuseColor.rgb=panelColour(diffuseColor.rgb);
#include <color_fragment>`)}}),s}function qd(n,e){if(e===nd)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),n;if(e===fa||e===Ro){let t=n.getIndex();if(t===null){let a=[],o=n.getAttribute("position");if(o!==void 0){for(let c=0;c<o.count;c++)a.push(c);n.setIndex(a),t=n.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),n}let i=t.count-2,s=[];if(e===fa)for(let a=1;a<=i;a++)s.push(t.getX(0)),s.push(t.getX(a)),s.push(t.getX(a+1));else for(let a=0;a<i;a++)a%2===0?(s.push(t.getX(a)),s.push(t.getX(a+1)),s.push(t.getX(a+2))):(s.push(t.getX(a+2)),s.push(t.getX(a+1)),s.push(t.getX(a)));s.length/3!==i&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let r=n.clone();return r.setIndex(s),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),n}var Sa=class extends ci{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Zd(t)}),this.register(function(t){return new Qd(t)}),this.register(function(t){return new lf(t)}),this.register(function(t){return new hf(t)}),this.register(function(t){return new uf(t)}),this.register(function(t){return new tf(t)}),this.register(function(t){return new nf(t)}),this.register(function(t){return new sf(t)}),this.register(function(t){return new rf(t)}),this.register(function(t){return new Jd(t)}),this.register(function(t){return new af(t)}),this.register(function(t){return new ef(t)}),this.register(function(t){return new cf(t)}),this.register(function(t){return new of(t)}),this.register(function(t){return new Kd(t)}),this.register(function(t){return new df(t)}),this.register(function(t){return new ff(t)})}load(e,t,i,s){let r=this,a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){let l=is.extractUrlBase(e);a=is.resolveURL(l,this.path)}else a=is.extractUrlBase(e);this.manager.itemStart(e);let o=function(l){s?s(l):console.error(l),r.manager.itemError(e),r.manager.itemEnd(e)},c=new rr(this.manager);c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(l){try{r.parse(l,a,function(h){t(h),r.manager.itemEnd(e)},o)}catch(h){o(h)}},i,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,i,s){let r,a={},o={},c=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(c.decode(new Uint8Array(e,0,4))===s0){try{a[et.KHR_BINARY_GLTF]=new pf(e)}catch(u){s&&s(u);return}r=JSON.parse(a[et.KHR_BINARY_GLTF].content)}else r=JSON.parse(c.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let l=new yf(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let u=this.pluginCallbacks[h](l);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[u.name]=u,a[u.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){let u=r.extensionsUsed[h],d=r.extensionsRequired||[];switch(u){case et.KHR_MATERIALS_UNLIT:a[u]=new Yd;break;case et.KHR_DRACO_MESH_COMPRESSION:a[u]=new mf(r,this.dracoLoader);break;case et.KHR_TEXTURE_TRANSFORM:a[u]=new gf;break;case et.KHR_MESH_QUANTIZATION:a[u]=new bf;break;default:d.indexOf(u)>=0&&o[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}l.setExtensions(a),l.setPlugins(o),l.parse(i,s)}parseAsync(e,t){let i=this;return new Promise(function(s,r){i.parse(e,t,s,r)})}};function IM(){let n={};return{get:function(e){return n[e]},add:function(e,t){n[e]=t},remove:function(e){delete n[e]},removeAll:function(){n={}}}}var et={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},Kd=class{constructor(e){this.parser=e,this.name=et.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let i=0,s=t.length;i<s;i++){let r=t[i];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,i="light:"+e,s=t.cache.get(i);if(s)return s;let r=t.json,c=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],l,h=new De(16777215);c.color!==void 0&&h.setRGB(c.color[0],c.color[1],c.color[2],qt);let u=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new As(h),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new vo(h),l.distance=u;break;case"spot":l=new xo(h),l.distance=u,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),Di(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=t.createUniqueName(c.name||"light_"+e),s=Promise.resolve(l),t.cache.add(i,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,i=this.parser,r=i.json.nodes[e],o=(r.extensions&&r.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(c){return i._getNodeRef(t.cache,o,c)})}},Yd=class{constructor(){this.name=et.KHR_MATERIALS_UNLIT}getMaterialType(){return Rt}extendParams(e,t,i){let s=[];e.color=new De(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let a=r.baseColorFactor;e.color.setRGB(a[0],a[1],a[2],qt),e.opacity=a[3]}r.baseColorTexture!==void 0&&s.push(i.assignTexture(e,"map",r.baseColorTexture,Tt))}return Promise.all(s)}},Jd=class{constructor(e){this.parser=e,this.name=et.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}},Zd=class{constructor(e){this.parser=e,this.name=et.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:dn}extendMaterialParams(e,t){let i=this.parser,s=i.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],a=s.extensions[this.name];if(a.clearcoatFactor!==void 0&&(t.clearcoat=a.clearcoatFactor),a.clearcoatTexture!==void 0&&r.push(i.assignTexture(t,"clearcoatMap",a.clearcoatTexture)),a.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=a.clearcoatRoughnessFactor),a.clearcoatRoughnessTexture!==void 0&&r.push(i.assignTexture(t,"clearcoatRoughnessMap",a.clearcoatRoughnessTexture)),a.clearcoatNormalTexture!==void 0&&(r.push(i.assignTexture(t,"clearcoatNormalMap",a.clearcoatNormalTexture)),a.clearcoatNormalTexture.scale!==void 0)){let o=a.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new de(o,o)}return Promise.all(r)}},Qd=class{constructor(e){this.parser=e,this.name=et.KHR_MATERIALS_DISPERSION}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:dn}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name];return t.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}},ef=class{constructor(e){this.parser=e,this.name=et.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:dn}extendMaterialParams(e,t){let i=this.parser,s=i.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],a=s.extensions[this.name];return a.iridescenceFactor!==void 0&&(t.iridescence=a.iridescenceFactor),a.iridescenceTexture!==void 0&&r.push(i.assignTexture(t,"iridescenceMap",a.iridescenceTexture)),a.iridescenceIor!==void 0&&(t.iridescenceIOR=a.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),a.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=a.iridescenceThicknessMinimum),a.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=a.iridescenceThicknessMaximum),a.iridescenceThicknessTexture!==void 0&&r.push(i.assignTexture(t,"iridescenceThicknessMap",a.iridescenceThicknessTexture)),Promise.all(r)}},tf=class{constructor(e){this.parser=e,this.name=et.KHR_MATERIALS_SHEEN}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:dn}extendMaterialParams(e,t){let i=this.parser,s=i.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[];t.sheenColor=new De(0,0,0),t.sheenRoughness=0,t.sheen=1;let a=s.extensions[this.name];if(a.sheenColorFactor!==void 0){let o=a.sheenColorFactor;t.sheenColor.setRGB(o[0],o[1],o[2],qt)}return a.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=a.sheenRoughnessFactor),a.sheenColorTexture!==void 0&&r.push(i.assignTexture(t,"sheenColorMap",a.sheenColorTexture,Tt)),a.sheenRoughnessTexture!==void 0&&r.push(i.assignTexture(t,"sheenRoughnessMap",a.sheenRoughnessTexture)),Promise.all(r)}},nf=class{constructor(e){this.parser=e,this.name=et.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:dn}extendMaterialParams(e,t){let i=this.parser,s=i.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],a=s.extensions[this.name];return a.transmissionFactor!==void 0&&(t.transmission=a.transmissionFactor),a.transmissionTexture!==void 0&&r.push(i.assignTexture(t,"transmissionMap",a.transmissionTexture)),Promise.all(r)}},sf=class{constructor(e){this.parser=e,this.name=et.KHR_MATERIALS_VOLUME}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:dn}extendMaterialParams(e,t){let i=this.parser,s=i.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],a=s.extensions[this.name];t.thickness=a.thicknessFactor!==void 0?a.thicknessFactor:0,a.thicknessTexture!==void 0&&r.push(i.assignTexture(t,"thicknessMap",a.thicknessTexture)),t.attenuationDistance=a.attenuationDistance||1/0;let o=a.attenuationColor||[1,1,1];return t.attenuationColor=new De().setRGB(o[0],o[1],o[2],qt),Promise.all(r)}},rf=class{constructor(e){this.parser=e,this.name=et.KHR_MATERIALS_IOR}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:dn}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name];return t.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}},af=class{constructor(e){this.parser=e,this.name=et.KHR_MATERIALS_SPECULAR}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:dn}extendMaterialParams(e,t){let i=this.parser,s=i.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],a=s.extensions[this.name];t.specularIntensity=a.specularFactor!==void 0?a.specularFactor:1,a.specularTexture!==void 0&&r.push(i.assignTexture(t,"specularIntensityMap",a.specularTexture));let o=a.specularColorFactor||[1,1,1];return t.specularColor=new De().setRGB(o[0],o[1],o[2],qt),a.specularColorTexture!==void 0&&r.push(i.assignTexture(t,"specularColorMap",a.specularColorTexture,Tt)),Promise.all(r)}},of=class{constructor(e){this.parser=e,this.name=et.EXT_MATERIALS_BUMP}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:dn}extendMaterialParams(e,t){let i=this.parser,s=i.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],a=s.extensions[this.name];return t.bumpScale=a.bumpFactor!==void 0?a.bumpFactor:1,a.bumpTexture!==void 0&&r.push(i.assignTexture(t,"bumpMap",a.bumpTexture)),Promise.all(r)}},cf=class{constructor(e){this.parser=e,this.name=et.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:dn}extendMaterialParams(e,t){let i=this.parser,s=i.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],a=s.extensions[this.name];return a.anisotropyStrength!==void 0&&(t.anisotropy=a.anisotropyStrength),a.anisotropyRotation!==void 0&&(t.anisotropyRotation=a.anisotropyRotation),a.anisotropyTexture!==void 0&&r.push(i.assignTexture(t,"anisotropyMap",a.anisotropyTexture)),Promise.all(r)}},lf=class{constructor(e){this.parser=e,this.name=et.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,i=t.json,s=i.textures[e];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(i.extensionsRequired&&i.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,a)}},hf=class{constructor(e){this.parser=e,this.name=et.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,i=this.parser,s=i.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=s.images[a.source],c=i.textureLoader;if(o.uri){let l=i.options.manager.getHandler(o.uri);l!==null&&(c=l)}return i.loadTextureImage(e,a.source,c)}},uf=class{constructor(e){this.parser=e,this.name=et.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,i=this.parser,s=i.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=s.images[a.source],c=i.textureLoader;if(o.uri){let l=i.options.manager.getHandler(o.uri);l!==null&&(c=l)}return i.loadTextureImage(e,a.source,c)}},df=class{constructor(e){this.name=et.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,i=t.bufferViews[e];if(i.extensions&&i.extensions[this.name]){let s=i.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(o){let c=s.byteOffset||0,l=s.byteLength||0,h=s.count,u=s.byteStride,d=new Uint8Array(o,c,l);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(h,u,d,s.mode,s.filter).then(function(f){return f.buffer}):a.ready.then(function(){let f=new ArrayBuffer(h*u);return a.decodeGltfBuffer(new Uint8Array(f),h,u,d,s.mode,s.filter),f})})}else return null}},ff=class{constructor(e){this.name=et.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,i=t.nodes[e];if(!i.extensions||!i.extensions[this.name]||i.mesh===void 0)return null;let s=t.meshes[i.mesh];for(let l of s.primitives)if(l.mode!==Zn.TRIANGLES&&l.mode!==Zn.TRIANGLE_STRIP&&l.mode!==Zn.TRIANGLE_FAN&&l.mode!==void 0)return null;let a=i.extensions[this.name].attributes,o=[],c={};for(let l in a)o.push(this.parser.getDependency("accessor",a[l]).then(h=>(c[l]=h,c[l])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(l=>{let h=l.pop(),u=h.isGroup?h.children:[h],d=l[0].count,f=[];for(let g of u){let v=new je,m=new N,p=new $n,S=new N(1,1,1),b=new Ja(g.geometry,g.material,d);for(let x=0;x<d;x++)c.TRANSLATION&&m.fromBufferAttribute(c.TRANSLATION,x),c.ROTATION&&p.fromBufferAttribute(c.ROTATION,x),c.SCALE&&S.fromBufferAttribute(c.SCALE,x),b.setMatrixAt(x,v.compose(m,p,S));for(let x in c)if(x==="_COLOR_0"){let M=c[x];b.instanceColor=new Ts(M.array,M.itemSize,M.normalized)}else x!=="TRANSLATION"&&x!=="ROTATION"&&x!=="SCALE"&&g.geometry.setAttribute(x,c[x]);Ft.prototype.copy.call(b,g),this.parser.assignFinalMaterial(b),f.push(b)}return h.isGroup?(h.clear(),h.add(...f),h):f[0]}))}},s0="glTF",Uo=12,e0={JSON:1313821514,BIN:5130562},pf=class{constructor(e){this.name=et.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,Uo),i=new TextDecoder;if(this.header={magic:i.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==s0)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-Uo,r=new DataView(e,Uo),a=0;for(;a<s;){let o=r.getUint32(a,!0);a+=4;let c=r.getUint32(a,!0);if(a+=4,c===e0.JSON){let l=new Uint8Array(e,Uo+a,o);this.content=i.decode(l)}else if(c===e0.BIN){let l=Uo+a;this.body=e.slice(l,l+o)}a+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},mf=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=et.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let i=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},c={},l={};for(let h in a){let u=vf[h]||h.toLowerCase();o[u]=a[h]}for(let h in e.attributes){let u=vf[h]||h.toLowerCase();if(a[h]!==void 0){let d=i.accessors[e.attributes[h]],f=Ma[d.componentType];l[u]=f.name,c[u]=d.normalized===!0}}return t.getDependency("bufferView",r).then(function(h){return new Promise(function(u,d){s.decodeDracoFile(h,function(f){for(let g in f.attributes){let v=f.attributes[g],m=c[g];m!==void 0&&(v.normalized=m)}u(f)},o,l,qt,d)})})}},gf=class{constructor(){this.name=et.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},bf=class{constructor(){this.name=et.KHR_MESH_QUANTIZATION}},dh=class extends Qi{constructor(e,t,i,s){super(e,t,i,s)}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let a=0;a!==s;a++)t[a]=i[r+a];return t}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=o*2,l=o*3,h=s-t,u=(i-t)/h,d=u*u,f=d*u,g=e*l,v=g-l,m=-2*f+3*d,p=f-d,S=1-m,b=p-d+u;for(let x=0;x!==o;x++){let M=a[v+x+o],w=a[v+x+c]*h,T=a[g+x+o],E=a[g+x]*h;r[x]=S*M+b*w+m*T+p*E}return r}},LM=new $n,xf=class extends dh{interpolate_(e,t,i,s){let r=super.interpolate_(e,t,i,s);return LM.fromArray(r).normalize().toArray(r),r}},Zn={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},Ma={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},t0={9728:an,9729:Wt,9984:dl,9985:la,9986:hr,9987:Yn},n0={33071:qn,33648:Xr,10497:jn},Xd={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},vf={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Ds={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},DM={CUBICSPLINE:void 0,LINEAR:er,STEP:Qs},jd={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function FM(n){return n.DefaultMaterial===void 0&&(n.DefaultMaterial=new Mn({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:ai})),n.DefaultMaterial}function Mr(n,e,t){for(let i in t.extensions)n[i]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[i]=t.extensions[i])}function Di(n,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(n.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function kM(n,e,t){let i=!1,s=!1,r=!1;for(let l=0,h=e.length;l<h;l++){let u=e[l];if(u.POSITION!==void 0&&(i=!0),u.NORMAL!==void 0&&(s=!0),u.COLOR_0!==void 0&&(r=!0),i&&s&&r)break}if(!i&&!s&&!r)return Promise.resolve(n);let a=[],o=[],c=[];for(let l=0,h=e.length;l<h;l++){let u=e[l];if(i){let d=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):n.attributes.position;a.push(d)}if(s){let d=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):n.attributes.normal;o.push(d)}if(r){let d=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):n.attributes.color;c.push(d)}}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(c)]).then(function(l){let h=l[0],u=l[1],d=l[2];return i&&(n.morphAttributes.position=h),s&&(n.morphAttributes.normal=u),r&&(n.morphAttributes.color=d),n.morphTargetsRelative=!0,n})}function NM(n,e){if(n.updateMorphTargets(),e.weights!==void 0)for(let t=0,i=e.weights.length;t<i;t++)n.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(n.morphTargetInfluences.length===t.length){n.morphTargetDictionary={};for(let i=0,s=t.length;i<s;i++)n.morphTargetDictionary[t[i]]=i}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function UM(n){let e,t=n.extensions&&n.extensions[et.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+$d(t.attributes):e=n.indices+":"+$d(n.attributes)+":"+n.mode,n.targets!==void 0)for(let i=0,s=n.targets.length;i<s;i++)e+=":"+$d(n.targets[i]);return e}function $d(n){let e="",t=Object.keys(n).sort();for(let i=0,s=t.length;i<s;i++)e+=t[i]+":"+n[t[i]]+";";return e}function _f(n){switch(n){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function OM(n){return n.search(/\.jpe?g($|\?)/i)>0||n.search(/^data\:image\/jpeg/)===0?"image/jpeg":n.search(/\.webp($|\?)/i)>0||n.search(/^data\:image\/webp/)===0?"image/webp":n.search(/\.ktx2($|\?)/i)>0||n.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var BM=new je,yf=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new IM,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let i=!1,s=-1,r=!1,a=-1;if(typeof navigator<"u"){let o=navigator.userAgent;i=/^((?!chrome|android).)*safari/i.test(o)===!0;let c=o.match(/Version\/(\d+)/);s=i&&c?parseInt(c[1],10):-1,r=o.indexOf("Firefox")>-1,a=r?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||i&&s<17||r&&a<98?this.textureLoader=new ns(this.options.manager):this.textureLoader=new _o(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new rr(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let i=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([i.getDependencies("scene"),i.getDependencies("animation"),i.getDependencies("camera")])}).then(function(a){let o={scene:a[0][s.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:s.asset,parser:i,userData:{}};return Mr(r,o,s),Di(o,s),Promise.all(i._invokeAll(function(c){return c.afterRoot&&c.afterRoot(o)})).then(function(){for(let c of o.scenes)c.updateMatrixWorld();e(o)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],i=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){let a=t[s].joints;for(let o=0,c=a.length;o<c;o++)e[a[o]].isBone=!0}for(let s=0,r=e.length;s<r;s++){let a=e[s];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(i[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,i){if(e.refs[t]<=1)return i;let s=i.clone(),r=(a,o)=>{let c=this.associations.get(a);c!=null&&this.associations.set(o,c);for(let[l,h]of a.children.entries())r(h,o.children[l])};return r(i,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let i=0;i<t.length;i++){let s=e(t[i]);if(s)return s}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let i=[];for(let s=0;s<t.length;s++){let r=e(t[s]);r&&i.push(r)}return i}getDependency(e,t){let i=e+":"+t,s=this.cache.get(i);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(i,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){let i=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,a){return i.getDependency(e,a)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],i=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[et.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,a){i.load(is.resolveURL(t.uri,s.path),r,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(i){let s=t.byteLength||0,r=t.byteOffset||0;return i.slice(r,r+s)})}loadAccessor(e){let t=this,i=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){let a=Xd[s.type],o=Ma[s.componentType],c=s.normalized===!0,l=new o(s.count*a);return Promise.resolve(new Pt(l,a,c))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(a){let o=a[0],c=Xd[s.type],l=Ma[s.componentType],h=l.BYTES_PER_ELEMENT,u=h*c,d=s.byteOffset||0,f=s.bufferView!==void 0?i.bufferViews[s.bufferView].byteStride:void 0,g=s.normalized===!0,v,m;if(f&&f!==u){let p=Math.floor(d/f),S="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+p+":"+s.count,b=t.cache.get(S);b||(v=new l(o,p*f,s.count*f/h),b=new Qr(v,f/h),t.cache.add(S,b)),m=new ea(b,c,d%f/h,g)}else o===null?v=new l(s.count*c):v=new l(o,d,s.count*c),m=new Pt(v,c,g);if(s.sparse!==void 0){let p=Xd.SCALAR,S=Ma[s.sparse.indices.componentType],b=s.sparse.indices.byteOffset||0,x=s.sparse.values.byteOffset||0,M=new S(a[1],b,s.sparse.count*p),w=new l(a[2],x,s.sparse.count*c);o!==null&&(m=new Pt(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let T=0,E=M.length;T<E;T++){let y=M[T];if(m.setX(y,w[T*c]),c>=2&&m.setY(y,w[T*c+1]),c>=3&&m.setZ(y,w[T*c+2]),c>=4&&m.setW(y,w[T*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=g}return m})}loadTexture(e){let t=this.json,i=this.options,r=t.textures[e].source,a=t.images[r],o=this.textureLoader;if(a.uri){let c=i.manager.getHandler(a.uri);c!==null&&(o=c)}return this.loadTextureImage(e,r,o)}loadTextureImage(e,t,i){let s=this,r=this.json,a=r.textures[e],o=r.images[t],c=(o.uri||o.bufferView)+":"+a.sampler;if(this.textureCache[c])return this.textureCache[c];let l=this.loadImageSource(t,i).then(function(h){h.flipY=!1,h.name=a.name||o.name||"",h.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(h.name=o.uri);let d=(r.samplers||{})[a.sampler]||{};return h.magFilter=t0[d.magFilter]||Wt,h.minFilter=t0[d.minFilter]||Yn,h.wrapS=n0[d.wrapS]||jn,h.wrapT=n0[d.wrapT]||jn,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==an&&h.minFilter!==Wt,s.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(e,t){let i=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(u=>u.clone());let a=s.images[e],o=self.URL||self.webkitURL,c=a.uri||"",l=!1;if(a.bufferView!==void 0)c=i.getDependency("bufferView",a.bufferView).then(function(u){l=!0;let d=new Blob([u],{type:a.mimeType});return c=o.createObjectURL(d),c});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let h=Promise.resolve(c).then(function(u){return new Promise(function(d,f){let g=d;t.isImageBitmapLoader===!0&&(g=function(v){let m=new Yt(v);m.needsUpdate=!0,d(m)}),t.load(is.resolveURL(u,r.path),g,void 0,f)})}).then(function(u){return l===!0&&o.revokeObjectURL(c),Di(u,a),u.userData.mimeType=a.mimeType||OM(a.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),u});return this.sourceCache[e]=h,h}assignTexture(e,t,i,s){let r=this;return this.getDependency("texture",i.index).then(function(a){if(!a)return null;if(i.texCoord!==void 0&&i.texCoord>0&&(a=a.clone(),a.channel=i.texCoord),r.extensions[et.KHR_TEXTURE_TRANSFORM]){let o=i.extensions!==void 0?i.extensions[et.KHR_TEXTURE_TRANSFORM]:void 0;if(o){let c=r.associations.get(a);a=r.extensions[et.KHR_TEXTURE_TRANSFORM].extendTexture(a,o),r.associations.set(a,c)}}return s!==void 0&&(a.colorSpace=s),e[t]=a,a})}assignFinalMaterial(e){let t=e.geometry,i=e.material,s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){let o="PointsMaterial:"+i.uuid,c=this.cache.get(o);c||(c=new ia,Cn.prototype.copy.call(c,i),c.color.copy(i.color),c.map=i.map,c.sizeAttenuation=!1,this.cache.add(o,c)),i=c}else if(e.isLine){let o="LineBasicMaterial:"+i.uuid,c=this.cache.get(o);c||(c=new _i,Cn.prototype.copy.call(c,i),c.color.copy(i.color),c.map=i.map,this.cache.add(o,c)),i=c}if(s||r||a){let o="ClonedMaterial:"+i.uuid+":";s&&(o+="derivative-tangents:"),r&&(o+="vertex-colors:"),a&&(o+="flat-shading:");let c=this.cache.get(o);c||(c=i.clone(),r&&(c.vertexColors=!0),a&&(c.flatShading=!0),s&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(o,c),this.associations.set(c,this.associations.get(i))),i=c}e.material=i}getMaterialType(){return Mn}loadMaterial(e){let t=this,i=this.json,s=this.extensions,r=i.materials[e],a,o={},c=r.extensions||{},l=[];if(c[et.KHR_MATERIALS_UNLIT]){let u=s[et.KHR_MATERIALS_UNLIT];a=u.getMaterialType(),l.push(u.extendParams(o,r,t))}else{let u=r.pbrMetallicRoughness||{};if(o.color=new De(1,1,1),o.opacity=1,Array.isArray(u.baseColorFactor)){let d=u.baseColorFactor;o.color.setRGB(d[0],d[1],d[2],qt),o.opacity=d[3]}u.baseColorTexture!==void 0&&l.push(t.assignTexture(o,"map",u.baseColorTexture,Tt)),o.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,o.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(o,"metalnessMap",u.metallicRoughnessTexture)),l.push(t.assignTexture(o,"roughnessMap",u.metallicRoughnessTexture))),a=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(e,o)})))}r.doubleSided===!0&&(o.side=kt);let h=r.alphaMode||jd.OPAQUE;if(h===jd.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,h===jd.MASK&&(o.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&a!==Rt&&(l.push(t.assignTexture(o,"normalMap",r.normalTexture)),o.normalScale=new de(1,1),r.normalTexture.scale!==void 0)){let u=r.normalTexture.scale;o.normalScale.set(u,u)}if(r.occlusionTexture!==void 0&&a!==Rt&&(l.push(t.assignTexture(o,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&a!==Rt){let u=r.emissiveFactor;o.emissive=new De().setRGB(u[0],u[1],u[2],qt)}return r.emissiveTexture!==void 0&&a!==Rt&&l.push(t.assignTexture(o,"emissiveMap",r.emissiveTexture,Tt)),Promise.all(l).then(function(){let u=new a(o);return r.name&&(u.name=r.name),Di(u,r),t.associations.set(u,{materials:e}),r.extensions&&Mr(s,u,r),u})}createUniqueName(e){let t=wt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,i=this.extensions,s=this.primitiveCache;function r(o){return i[et.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(c){return i0(c,o,t)})}let a=[];for(let o=0,c=e.length;o<c;o++){let l=e[o],h=UM(l),u=s[h];if(u)a.push(u.promise);else{let d;l.extensions&&l.extensions[et.KHR_DRACO_MESH_COMPRESSION]?d=r(l):d=i0(new gt,l,t),s[h]={primitive:l,promise:d},a.push(d)}}return Promise.all(a)}loadMesh(e){let t=this,i=this.json,s=this.extensions,r=i.meshes[e],a=r.primitives,o=[];for(let c=0,l=a.length;c<l;c++){let h=a[c].material===void 0?FM(this.cache):this.getDependency("material",a[c].material);o.push(h)}return o.push(t.loadGeometries(a)),Promise.all(o).then(function(c){let l=c.slice(0,c.length-1),h=c[c.length-1],u=[];for(let f=0,g=h.length;f<g;f++){let v=h[f],m=a[f],p,S=l[f];if(m.mode===Zn.TRIANGLES||m.mode===Zn.TRIANGLE_STRIP||m.mode===Zn.TRIANGLE_FAN||m.mode===void 0)p=r.isSkinnedMesh===!0?new Ka(v,S):new ht(v,S),p.isSkinnedMesh===!0&&p.normalizeSkinWeights(),m.mode===Zn.TRIANGLE_STRIP?p.geometry=qd(p.geometry,Ro):m.mode===Zn.TRIANGLE_FAN&&(p.geometry=qd(p.geometry,fa));else if(m.mode===Zn.LINES)p=new $i(v,S);else if(m.mode===Zn.LINE_STRIP)p=new nr(v,S);else if(m.mode===Zn.LINE_LOOP)p=new Za(v,S);else if(m.mode===Zn.POINTS)p=new Ki(v,S);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(p.geometry.morphAttributes).length>0&&NM(p,r),p.name=t.createUniqueName(r.name||"mesh_"+e),Di(p,r),m.extensions&&Mr(s,p,m),t.assignFinalMaterial(p),u.push(p)}for(let f=0,g=u.length;f<g;f++)t.associations.set(u[f],{meshes:e,primitives:f});if(u.length===1)return r.extensions&&Mr(s,u[0],r),u[0];let d=new ft;r.extensions&&Mr(s,d,r),t.associations.set(d,{meshes:e});for(let f=0,g=u.length;f<g;f++)d.add(u[f]);return d})}loadCamera(e){let t,i=this.json.cameras[e],s=i[i.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return i.type==="perspective"?t=new Vt(od.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):i.type==="orthographic"&&(t=new or(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),i.name&&(t.name=this.createUniqueName(i.name)),Di(t,i),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],i=[];for(let s=0,r=t.joints.length;s<r;s++)i.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?i.push(this.getDependency("accessor",t.inverseBindMatrices)):i.push(null),Promise.all(i).then(function(s){let r=s.pop(),a=s,o=[],c=[];for(let l=0,h=a.length;l<h;l++){let u=a[l];if(u){o.push(u);let d=new je;r!==null&&d.fromArray(r.array,l*16),c.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new Ya(o,c)})}loadAnimation(e){let t=this.json,i=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,a=[],o=[],c=[],l=[],h=[];for(let u=0,d=s.channels.length;u<d;u++){let f=s.channels[u],g=s.samplers[f.sampler],v=f.target,m=v.node,p=s.parameters!==void 0?s.parameters[g.input]:g.input,S=s.parameters!==void 0?s.parameters[g.output]:g.output;v.node!==void 0&&(a.push(this.getDependency("node",m)),o.push(this.getDependency("accessor",p)),c.push(this.getDependency("accessor",S)),l.push(g),h.push(v))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(c),Promise.all(l),Promise.all(h)]).then(function(u){let d=u[0],f=u[1],g=u[2],v=u[3],m=u[4],p=[];for(let b=0,x=d.length;b<x;b++){let M=d[b],w=f[b],T=g[b],E=v[b],y=m[b];if(M===void 0)continue;M.updateMatrix&&M.updateMatrix();let _=i._createAnimationTracks(M,w,T,E,y);if(_)for(let R=0;R<_.length;R++)p.push(_[R])}let S=new po(r,void 0,p);return Di(S,s),S})}createNodeMesh(e){let t=this.json,i=this,s=t.nodes[e];return s.mesh===void 0?null:i.getDependency("mesh",s.mesh).then(function(r){let a=i._getNodeRef(i.meshCache,s.mesh,r);return s.weights!==void 0&&a.traverse(function(o){if(o.isMesh)for(let c=0,l=s.weights.length;c<l;c++)o.morphTargetInfluences[c]=s.weights[c]}),a})}loadNode(e){let t=this.json,i=this,s=t.nodes[e],r=i._loadNodeShallow(e),a=[],o=s.children||[];for(let l=0,h=o.length;l<h;l++)a.push(i.getDependency("node",o[l]));let c=s.skin===void 0?Promise.resolve(null):i.getDependency("skin",s.skin);return Promise.all([r,Promise.all(a),c]).then(function(l){let h=l[0],u=l[1],d=l[2];d!==null&&h.traverse(function(f){f.isSkinnedMesh&&f.bind(d,BM)});for(let f=0,g=u.length;f<g;f++)h.add(u[f]);return h})}_loadNodeShallow(e){let t=this.json,i=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],a=r.name?s.createUniqueName(r.name):"",o=[],c=s._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return c&&o.push(c),r.camera!==void 0&&o.push(s.getDependency("camera",r.camera).then(function(l){return s._getNodeRef(s.cameraCache,r.camera,l)})),s._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){o.push(l)}),this.nodeCache[e]=Promise.all(o).then(function(l){let h;if(r.isBone===!0?h=new ta:l.length>1?h=new ft:l.length===1?h=l[0]:h=new Ft,h!==l[0])for(let u=0,d=l.length;u<d;u++)h.add(l[u]);if(r.name&&(h.userData.name=r.name,h.name=a),Di(h,r),r.extensions&&Mr(i,h,r),r.matrix!==void 0){let u=new je;u.fromArray(r.matrix),h.applyMatrix4(u)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);if(!s.associations.has(h))s.associations.set(h,{});else if(r.mesh!==void 0&&s.meshCache.refs[r.mesh]>1){let u=s.associations.get(h);s.associations.set(h,{...u})}return s.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){let t=this.extensions,i=this.json.scenes[e],s=this,r=new ft;i.name&&(r.name=s.createUniqueName(i.name)),Di(r,i),i.extensions&&Mr(t,r,i);let a=i.nodes||[],o=[];for(let c=0,l=a.length;c<l;c++)o.push(s.getDependency("node",a[c]));return Promise.all(o).then(function(c){for(let h=0,u=c.length;h<u;h++)r.add(c[h]);let l=h=>{let u=new Map;for(let[d,f]of s.associations)(d instanceof Cn||d instanceof Yt)&&u.set(d,f);return h.traverse(d=>{let f=s.associations.get(d);f!=null&&u.set(d,f)}),u};return s.associations=l(r),r})}_createAnimationTracks(e,t,i,s,r){let a=[],o=e.name?e.name:e.uuid,c=[];Ds[r.path]===Ds.weights?e.traverse(function(d){d.morphTargetInfluences&&c.push(d.name?d.name:d.uuid)}):c.push(o);let l;switch(Ds[r.path]){case Ds.weights:l=yi;break;case Ds.rotation:l=Mi;break;case Ds.translation:case Ds.scale:l=Si;break;default:switch(i.itemSize){case 1:l=yi;break;case 2:case 3:default:l=Si;break}break}let h=s.interpolation!==void 0?DM[s.interpolation]:er,u=this._getArrayFromAccessor(i);for(let d=0,f=c.length;d<f;d++){let g=new l(c[d]+"."+Ds[r.path],t.array,u,h);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(g),a.push(g)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let i=_f(t.constructor),s=new Float32Array(t.length);for(let r=0,a=t.length;r<a;r++)s[r]=t[r]*i;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(i){let s=this instanceof Mi?xf:dh;return new s(this.times,this.values,this.getValueSize()/3,i)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function zM(n,e,t){let i=e.attributes,s=new hn;if(i.POSITION!==void 0){let o=t.json.accessors[i.POSITION],c=o.min,l=o.max;if(c!==void 0&&l!==void 0){if(s.set(new N(c[0],c[1],c[2]),new N(l[0],l[1],l[2])),o.normalized){let h=_f(Ma[o.componentType]);s.min.multiplyScalar(h),s.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let o=new N,c=new N;for(let l=0,h=r.length;l<h;l++){let u=r[l];if(u.POSITION!==void 0){let d=t.json.accessors[u.POSITION],f=d.min,g=d.max;if(f!==void 0&&g!==void 0){if(c.setX(Math.max(Math.abs(f[0]),Math.abs(g[0]))),c.setY(Math.max(Math.abs(f[1]),Math.abs(g[1]))),c.setZ(Math.max(Math.abs(f[2]),Math.abs(g[2]))),d.normalized){let v=_f(Ma[d.componentType]);c.multiplyScalar(v)}o.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(o)}n.boundingBox=s;let a=new Rn;s.getCenter(a.center),a.radius=s.min.distanceTo(s.max)/2,n.boundingSphere=a}function i0(n,e,t){let i=e.attributes,s=[];function r(a,o){return t.getDependency("accessor",a).then(function(c){n.setAttribute(o,c)})}for(let a in i){let o=vf[a]||a.toLowerCase();o in n.attributes||s.push(r(i[a],o))}if(e.indices!==void 0&&!n.index){let a=t.getDependency("accessor",e.indices).then(function(o){n.setIndex(o)});s.push(a)}return st.workingColorSpace!==qt&&"COLOR_0"in i&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${st.workingColorSpace}" not supported.`),Di(n,e),zM(n,e,t),Promise.all(s).then(function(){return e.targets!==void 0?kM(n,e.targets,t):n})}var fh=(function(){var n="b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuixkbeeeddddillviebeoweuec:W:Odkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WboY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbrl79IV9Rbwq;BZkdbk;jYi5ud9:du8Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaicefhxcj;abad9Uc;WFbGcjdadca0EhmaialfgPar9Rgoadfhsavaoadz:jjjjbgzceVhHcbhOdndninaeaO9nmeaPax9RaD6mdamaeaO9RaOamfgoae6EgAcsfglc9WGhCabaOad2fhXaAcethQaxaDfhiaOaeaoaeao6E9RhLalcl4cifcd4hKazcj;cbfaAfhYcbh8AazcjdfhEaHh3incbhodnawTmbaxa8Acd4fRbbhokaocFeGh5cbh8Eazcj;cbfhqinaih8Fdndndndna5a8Ecet4ciGgoc9:fPdebdkaPa8F9RaA6mrazcj;cbfa8EaA2fa8FaAz:jjjjb8Aa8FaAfhixdkazcj;cbfa8EaA2fcbaAz:kjjjb8Aa8FhixekaPa8F9RaK6mva8FaKfhidnaCTmbaPai9RcK6mbaocdtc:q1jjbfcj1jjbawEhaczhrcbhlinargoc9Wfghaqfhrdndndndndndnaaa8Fahco4fRbbalcoG4ciGcdtfydbPDbedvivvvlvkar9cb83bbarcwf9cb83bbxlkarcbaiRbdai8Xbb9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbaqaofgrcGfag9c8F1:NghcKtc8F91aicdfa8J9c8N1:Nfg8KRbbG86bbarcVfcba8KahcjeGcr4fghRbbag9cjjjjjl:dg8J9qE86bbarc7fcbaha8J9c8L1:NfghRbbag9cjjjjjd:dg8J9qE86bbarctfcbaha8J9c8K1:NfghRbbag9cjjjjje:dg8J9qE86bbarc91fcbaha8J9c8J1:NfghRbbag9cjjjj;ab:dg8J9qE86bbarc4fcbaha8J9cg1:NfghRbbag9cjjjja:dg8J9qE86bbarc93fcbaha8J9ch1:NfghRbbag9cjjjjz:dgg9qE86bbarc94fcbahag9ca1:NfghRbbai8Xbe9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbarc95fag9c8F1:NgicKtc8F91aha8J9c8N1:NfghRbbG86bbarc96fcbahaicjeGcr4fgiRbbag9cjjjjjl:dg8J9qE86bbarc97fcbaia8J9c8L1:NfgiRbbag9cjjjjjd:dg8J9qE86bbarc98fcbaia8J9c8K1:NfgiRbbag9cjjjjje:dg8J9qE86bbarc99fcbaia8J9c8J1:NfgiRbbag9cjjjj;ab:dg8J9qE86bbarc9:fcbaia8J9cg1:NfgiRbbag9cjjjja:dg8J9qE86bbarcufcbaia8J9ch1:NfgiRbbag9cjjjjz:dgg9qE86bbaiag9ca1:NfhixikaraiRblaiRbbghco4g8Ka8KciSg8KE86bbaqaofgrcGfaiclfa8Kfg8KRbbahcl4ciGg8La8LciSg8LE86bbarcVfa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc7fa8Ka8Lfg8KRbbahciGghahciSghE86bbarctfa8Kahfg8KRbbaiRbeghco4g8La8LciSg8LE86bbarc91fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc4fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc93fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc94fa8Kahfg8KRbbaiRbdghco4g8La8LciSg8LE86bbarc95fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc96fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc97fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc98fa8KahfghRbbaiRbigico4g8Ka8KciSg8KE86bbarc99faha8KfghRbbaicl4ciGg8Ka8KciSg8KE86bbarc9:faha8KfghRbbaicd4ciGg8Ka8KciSg8KE86bbarcufaha8KfgrRbbaiciGgiaiciSgiE86bbaraifhixdkaraiRbwaiRbbghcl4g8Ka8KcsSg8KE86bbaqaofgrcGfaicwfa8Kfg8KRbbahcsGghahcsSghE86bbarcVfa8KahfghRbbaiRbeg8Kcl4g8La8LcsSg8LE86bbarc7faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarctfaha8KfghRbbaiRbdg8Kcl4g8La8LcsSg8LE86bbarc91faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc4faha8KfghRbbaiRbig8Kcl4g8La8LcsSg8LE86bbarc93faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc94faha8KfghRbbaiRblg8Kcl4g8La8LcsSg8LE86bbarc95faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc96faha8KfghRbbaiRbvg8Kcl4g8La8LcsSg8LE86bbarc97faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc98faha8KfghRbbaiRbog8Kcl4g8La8LcsSg8LE86bbarc99faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc9:faha8KfghRbbaiRbrgicl4g8Ka8KcsSg8KE86bbarcufaha8KfgrRbbaicsGgiaicsSgiE86bbaraifhixekarai8Pbb83bbarcwfaicwf8Pbb83bbaiczfhikdnaoaC9pmbalcdfhlaoczfhraPai9RcL0mekkaoaC6moaimexokaCmva8FTmvkaqaAfhqa8Ecefg8Ecl9hmbkdndndndnawTmbasa8Acd4fRbbgociGPlbedrbkaATmdaza8Afh8Fazcj;cbfhhcbh8EaEhaina8FRbbhraahocbhlinaoahalfRbbgqce4cbaqceG9R7arfgr86bbaoadfhoaAalcefgl9hmbkaacefhaa8Fcefh8FahaAfhha8Ecefg8Ecl9hmbxikkaATmeaza8Afhaazcj;cbfhhcbhoceh8EaYh8FinaEaofhlaa8Vbbhrcbhoinala8FaofRbbcwtahaofRbbgqVc;:FiGce4cbaqceG9R7arfgr87bbaladfhlaLaocefgofmbka8FaQfh8FcdhoaacdfhaahaQfhha8EceGhlcbh8EalmbxdkkaATmbcbaocl49Rh8Eaza8AfRbbhqcwhoa3hlinalRbbaotaqVhqalcefhlaocwfgoca9hmbkcbhhaEh8FaYhainazcj;cbfahfRbbhrcwhoaahlinalRbbaotarVhralaAfhlaocwfgoca9hmbkara8E93aq7hqcbhoa8Fhlinalaqao486bbalcefhlaocwfgoca9hmbka8Fadfh8FaacefhaahcefghaA9hmbkkaEclfhEa3clfh3a8Aclfg8Aad6mbkaXazcjdfaAad2z:jjjjb8AazazcjdfaAcufad2fadz:jjjjb8AaAaOfhOaihxaimbkc9:hoxdkcbc99aPax9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaok:XseHu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnaeci9UgrcHfal0mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgDce0mbavc;abfcFecjez:kjjjb8AavcUf9cu83ibavc8Wf9cu83ibavcyf9cu83ibavcaf9cu83ibavcKf9cu83ibavczf9cu83ibav9cu83iwav9cu83ibaialfc9WfhqaicefgwarfhldnaeTmbcmcsaDceSEhkcbhxcbhmcbhrcbhicbhoindnalaq9nmbc9:hoxikdndnawRbbgDc;Ve0mbavc;abfaoaDcu7gPcl4fcsGcitfgsydlhzasydbhHdndnaDcsGgsak9pmbavaiaPfcsGcdtfydbaxasEhDaxasTgOfhxxekdndnascsSmbcehOasc987asamffcefhDxekalcefhDal8SbbgscFeGhPdndnascu9mmbaDhlxekalcvfhlaPcFbGhPcrhsdninaD8SbbgOcFbGastaPVhPaOcu9kmeaDcefhDascrfgsc8J9hmbxdkkaDcefhlkcehOaPce4cbaPceG9R7amfhDkaDhmkavc;abfaocitfgsaDBdbasazBdlavaicdtfaDBdbavc;abfaocefcsGcitfgsaHBdbasaDBdlaocdfhoaOaifhidnadcd9hmbabarcetfgsaH87ebasclfaD87ebascdfaz87ebxdkabarcdtfgsaHBdbascwfaDBdbasclfazBdbxekdnaDcpe0mbaxcefgOavaiaqaDcsGfRbbgscl49RcsGcdtfydbascz6gPEhDavaias9RcsGcdtfydbaOaPfgzascsGgOEhsaOThOdndnadcd9hmbabarcetfgHax87ebaHclfas87ebaHcdfaD87ebxekabarcdtfgHaxBdbaHcwfasBdbaHclfaDBdbkavaicdtfaxBdbavc;abfaocitfgHaDBdbaHaxBdlavaicefgicsGcdtfaDBdbavc;abfaocefcsGcitfgHasBdbaHaDBdlavaiaPfgicsGcdtfasBdbavc;abfaocdfcsGcitfgDaxBdbaDasBdlaocifhoaiaOfhiazaOfhxxekaxcbalRbbgHEgAaDc;:eSgDfhzaHcsGhCaHcl4hXdndnaHcs0mbazcefhOxekazhOavaiaX9RcsGcdtfydbhzkdndnaCmbaOcefhxxekaOhxavaiaH9RcsGcdtfydbhOkdndnaDTmbalcefhDxekalcdfhDal8SbegPcFeGhsdnaPcu9kmbalcofhAascFbGhscrhldninaD8SbbgPcFbGaltasVhsaPcu9kmeaDcefhDalcrfglc8J9hmbkaAhDxekaDcefhDkasce4cbasceG9R7amfgmhAkdndnaXcsSmbaDhsxekaDcefhsaD8SbbglcFeGhPdnalcu9kmbaDcvfhzaPcFbGhPcrhldninas8SbbgDcFbGaltaPVhPaDcu9kmeascefhsalcrfglc8J9hmbkazhsxekascefhskaPce4cbaPceG9R7amfgmhzkdndnaCcsSmbashlxekascefhlas8SbbgDcFeGhPdnaDcu9kmbascvfhOaPcFbGhPcrhDdninal8SbbgscFbGaDtaPVhPascu9kmealcefhlaDcrfgDc8J9hmbkaOhlxekalcefhlkaPce4cbaPceG9R7amfgmhOkdndnadcd9hmbabarcetfgDaA87ebaDclfaO87ebaDcdfaz87ebxekabarcdtfgDaABdbaDcwfaOBdbaDclfazBdbkavc;abfaocitfgDazBdbaDaABdlavaicdtfaABdbavc;abfaocefcsGcitfgDaOBdbaDazBdlavaicefgicsGcdtfazBdbavc;abfaocdfcsGcitfgDaABdbaDaOBdlavaiaHcz6aXcsSVfgicsGcdtfaOBdbaiaCTaCcsSVfhiaocifhokawcefhwaocsGhoaicsGhiarcifgrae6mbkkcbc99alaqSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnaecvfal9nmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk;oiliui99iue99dnaeTmbcbhiabhlindndnJ;Zl81Zalcof8UebgvciV:Y:vgoal8Ueb:YNgrJb;:FSNJbbbZJbbb:;arJbbbb9GEMgw:lJbbb9p9DTmbaw:OhDxekcjjjj94hDkalclf8Uebhqalcdf8UebhkabaiavcefciGfcetfaD87ebdndnaoak:YNgwJb;:FSNJbbbZJbbb:;awJbbbb9GEMgx:lJbbb9p9DTmbax:OhDxekcjjjj94hDkabaiavciGfgkcd7cetfaD87ebdndnaoaq:YNgoJb;:FSNJbbbZJbbb:;aoJbbbb9GEMgx:lJbbb9p9DTmbax:OhDxekcjjjj94hDkabaiavcufciGfcetfaD87ebdndnJbbjZararN:tawawN:taoaoN:tgrJbbbbarJbbbb9GE:rJb;:FSNJbbbZMgr:lJbbb9p9DTmbar:Ohvxekcjjjj94hvkabakcetfav87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2gdTmbinababydbgecwtcw91:Yaece91cjjj98Gcjjj;8if::NUdbabclfhbadcufgdmbkkk:Tvirud99eudndnadcl9hmbaeTmeindndnabRbbgiabcefgl8Sbbgvabcdfgo8Sbbgrf9R:YJbbuJabcifgwRbbgdce4adVgDcd4aDVgDcl4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax86bbdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao86bbdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai86bbdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad86bbabclfhbaecufgembxdkkaeTmbindndnab8Vebgiabcdfgl8Uebgvabclfgo8Uebgrf9R:YJbFu9habcofgw8Vebgdce4adVgDcd4aDVgDcl4aDVgDcw4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax87ebdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao87ebdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai87ebdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad87ebabcwfhbaecufgembkkk9teiucbcbyd:K1jjbgeabcifc98GfgbBd:K1jjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;teeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiaeydlBdlaiaeydwBdwaiaeydxBdxaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk:3eedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdxaialBdwaialBdlaialBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkk81dbcjwk8Kbbbbdbbblbbbwbbbbbbbebbbdbbblbbbwbbbbc:Kwkl8WNbb",e="b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuixkbbebeeddddilve9Weeeviebeoweuec:q:6dkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WbwY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbDl79IV9Rbqq;Ctklbzik9:evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaec:q:yjjbfai86bbaecitc:q1jjbfab8Piw83ibaecefgecjd9hmbkk:183lYud97dur978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaicefhxavaialfgmar9Rgoad;8qbbcj;abad9Uc;WFbGcjdadca0EhPdndndnadTmbaoadfhscbhzinaeaz9nmdamax9RaD6miabazad2fhHaxaDfhOaPaeaz9RazaPfae6EgAcsfgocl4cifcd4hCavcj;cbfaoc9WGgXcetfhQavcj;cbfaXci2fhLavcj;cbfaXfhKcbhYaoc;ab6h8AincbhodnawTmbaxaYcd4fRbbhokaocFeGhEcbh3avcj;cbfh5indndndndnaEa3cet4ciGgoc9:fPdebdkamaO9RaX6mwavcj;cbfa3aX2faOaX;8qbbaOaAfhOxdkavcj;cbfa3aX2fcbaX;8kbxekamaO9RaC6moaoclVcbawEhraOaCfhocbhidna8Ambamao9Rc;Gb6mbcbhlina5alfhidndndndndndnaOalco4fRbbgqciGarfPDbedibledibkaipxbbbbbbbbbbbbbbbbpklbxlkaiaopbblaopbbbg8Eclp:mea8EpmbzeHdOiAlCvXoQrLg8Ecdp:mea8EpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9og8Fpxiiiiiiiiiiiiiiiip8Jg8Ep5b9cjF;8;4;W;G;ab9:9cU1:Ngacitc:q1jjbfpbibaac:q:yjjbfRbbgapsa8Ep5e9cjF;8;4;W;G;ab9:9cU1:Nghcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPa8Fa8Ep9spklbaaaoclffahc:q:yjjbfRbbfhoxikaiaopbbwaopbbbg8Eclp:mea8EpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9og8Fpxssssssssssssssssp8Jg8Ep5b9cjF;8;4;W;G;ab9:9cU1:Ngacitc:q1jjbfpbibaac:q:yjjbfRbbgapsa8Ep5e9cjF;8;4;W;G;ab9:9cU1:Nghcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPa8Fa8Ep9spklbaaaocwffahc:q:yjjbfRbbfhoxdkaiaopbbbpklbaoczfhoxekaiaopbbdaoRbbgacitc:q1jjbfpbibaac:q:yjjbfRbbgapsaoRbeghcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPpklbaaaocdffahc:q:yjjbfRbbfhokdndndndndndnaqcd4ciGarfPDbedibledibkaiczfpxbbbbbbbbbbbbbbbbpklbxlkaiczfaopbblaopbbbg8Eclp:mea8EpmbzeHdOiAlCvXoQrLg8Ecdp:mea8EpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9og8Fpxiiiiiiiiiiiiiiiip8Jg8Ep5b9cjF;8;4;W;G;ab9:9cU1:Ngacitc:q1jjbfpbibaac:q:yjjbfRbbgapsa8Ep5e9cjF;8;4;W;G;ab9:9cU1:Nghcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPa8Fa8Ep9spklbaaaoclffahc:q:yjjbfRbbfhoxikaiczfaopbbwaopbbbg8Eclp:mea8EpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9og8Fpxssssssssssssssssp8Jg8Ep5b9cjF;8;4;W;G;ab9:9cU1:Ngacitc:q1jjbfpbibaac:q:yjjbfRbbgapsa8Ep5e9cjF;8;4;W;G;ab9:9cU1:Nghcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPa8Fa8Ep9spklbaaaocwffahc:q:yjjbfRbbfhoxdkaiczfaopbbbpklbaoczfhoxekaiczfaopbbdaoRbbgacitc:q1jjbfpbibaac:q:yjjbfRbbgapsaoRbeghcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPpklbaaaocdffahc:q:yjjbfRbbfhokdndndndndndnaqcl4ciGarfPDbedibledibkaicafpxbbbbbbbbbbbbbbbbpklbxlkaicafaopbblaopbbbg8Eclp:mea8EpmbzeHdOiAlCvXoQrLg8Ecdp:mea8EpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9og8Fpxiiiiiiiiiiiiiiiip8Jg8Ep5b9cjF;8;4;W;G;ab9:9cU1:Ngacitc:q1jjbfpbibaac:q:yjjbfRbbgapsa8Ep5e9cjF;8;4;W;G;ab9:9cU1:Nghcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPa8Fa8Ep9spklbaaaoclffahc:q:yjjbfRbbfhoxikaicafaopbbwaopbbbg8Eclp:mea8EpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9og8Fpxssssssssssssssssp8Jg8Ep5b9cjF;8;4;W;G;ab9:9cU1:Ngacitc:q1jjbfpbibaac:q:yjjbfRbbgapsa8Ep5e9cjF;8;4;W;G;ab9:9cU1:Nghcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPa8Fa8Ep9spklbaaaocwffahc:q:yjjbfRbbfhoxdkaicafaopbbbpklbaoczfhoxekaicafaopbbdaoRbbgacitc:q1jjbfpbibaac:q:yjjbfRbbgapsaoRbeghcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPpklbaaaocdffahc:q:yjjbfRbbfhokdndndndndndnaqco4arfPDbedibledibkaic8Wfpxbbbbbbbbbbbbbbbbpklbxlkaic8Wfaopbblaopbbbg8Eclp:mea8EpmbzeHdOiAlCvXoQrLg8Ecdp:mea8EpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9og8Fpxiiiiiiiiiiiiiiiip8Jg8Ep5b9cjF;8;4;W;G;ab9:9cU1:Ngicitc:q1jjbfpbibaic:q:yjjbfRbbgipsa8Ep5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPa8Fa8Ep9spklbaiaoclffaqc:q:yjjbfRbbfhoxikaic8Wfaopbbwaopbbbg8Eclp:mea8EpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9og8Fpxssssssssssssssssp8Jg8Ep5b9cjF;8;4;W;G;ab9:9cU1:Ngicitc:q1jjbfpbibaic:q:yjjbfRbbgipsa8Ep5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPa8Fa8Ep9spklbaiaocwffaqc:q:yjjbfRbbfhoxdkaic8Wfaopbbbpklbaoczfhoxekaic8WfaopbbdaoRbbgicitc:q1jjbfpbibaic:q:yjjbfRbbgipsaoRbegqcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPpklbaiaocdffaqc:q:yjjbfRbbfhokalc;abfhialcjefaX0meaihlamao9Rc;Fb0mbkkdnaiaX9pmbaici4hlinamao9RcK6mwa5aifhqdndndndndndnaOaico4fRbbalcoG4ciGarfPDbedibledibkaqpxbbbbbbbbbbbbbbbbpkbbxlkaqaopbblaopbbbg8Eclp:mea8EpmbzeHdOiAlCvXoQrLg8Ecdp:mea8EpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9og8Fpxiiiiiiiiiiiiiiiip8Jg8Ep5b9cjF;8;4;W;G;ab9:9cU1:Ngacitc:q1jjbfpbibaac:q:yjjbfRbbgapsa8Ep5e9cjF;8;4;W;G;ab9:9cU1:Nghcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPa8Fa8Ep9spkbbaaaoclffahc:q:yjjbfRbbfhoxikaqaopbbwaopbbbg8Eclp:mea8EpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9og8Fpxssssssssssssssssp8Jg8Ep5b9cjF;8;4;W;G;ab9:9cU1:Ngacitc:q1jjbfpbibaac:q:yjjbfRbbgapsa8Ep5e9cjF;8;4;W;G;ab9:9cU1:Nghcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPa8Fa8Ep9spkbbaaaocwffahc:q:yjjbfRbbfhoxdkaqaopbbbpkbbaoczfhoxekaqaopbbdaoRbbgacitc:q1jjbfpbibaac:q:yjjbfRbbgapsaoRbeghcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPpkbbaaaocdffahc:q:yjjbfRbbfhokalcdfhlaiczfgiaX6mbkkaohOaoTmoka5aXfh5a3cefg3cl9hmbkdndndndnawTmbasaYcd4fRbbglciGPlbedwbkaXTmdavcjdfaYfhlavaYfpbdbhgcbhoinalavcj;cbfaofpblbg8JaKaofpblbg8KpmbzeHdOiAlCvXoQrLg8LaQaofpblbg8MaLaofpblbg8NpmbzeHdOiAlCvXoQrLgypmbezHdiOAlvCXorQLg8Ecep9Ta8Epxeeeeeeeeeeeeeeeeg8Fp9op9Hp9rg8Eagp9Uggp9Abbbaladfglaga8Ea8Epmlvorlvorlvorlvorp9Uggp9Abbbaladfglaga8Ea8EpmwDqkwDqkwDqkwDqkp9Uggp9Abbbaladfglaga8Ea8EpmxmPsxmPsxmPsxmPsp9Uggp9Abbbaladfglaga8LaypmwDKYqk8AExm35Ps8E8Fg8Ecep9Ta8Ea8Fp9op9Hp9rg8Ep9Uggp9Abbbaladfglaga8Ea8Epmlvorlvorlvorlvorp9Uggp9Abbbaladfglaga8Ea8EpmwDqkwDqkwDqkwDqkp9Uggp9Abbbaladfglaga8Ea8EpmxmPsxmPsxmPsxmPsp9Uggp9Abbbaladfglaga8Ja8KpmwKDYq8AkEx3m5P8Es8Fg8Ja8Ma8NpmwKDYq8AkEx3m5P8Es8Fg8KpmbezHdiOAlvCXorQLg8Ecep9Ta8Ea8Fp9op9Hp9rg8Ep9Uggp9Abbbaladfglaga8Ea8Epmlvorlvorlvorlvorp9Uggp9Abbbaladfglaga8Ea8EpmwDqkwDqkwDqkwDqkp9Uggp9Abbbaladfglaga8Ea8EpmxmPsxmPsxmPsxmPsp9Uggp9Abbbaladfglaga8Ja8KpmwDKYqk8AExm35Ps8E8Fg8Ecep9Ta8Ea8Fp9op9Hp9rg8Ep9Ug8Fp9Abbbaladfgla8Fa8Ea8Epmlvorlvorlvorlvorp9Ug8Fp9Abbbaladfgla8Fa8Ea8EpmwDqkwDqkwDqkwDqkp9Ug8Fp9Abbbaladfgla8Fa8Ea8EpmxmPsxmPsxmPsxmPsp9Uggp9AbbbaladfhlaoczfgoaX6mbxikkaXTmeavcjdfaYfhlavaYfpbdbhgcbhoinalavcj;cbfaofpblbg8JaKaofpblbg8KpmbzeHdOiAlCvXoQrLg8LaQaofpblbg8MaLaofpblbg8NpmbzeHdOiAlCvXoQrLgypmbezHdiOAlvCXorQLg8Ecep:nea8Epxebebebebebebebebg8Fp9op:bep9rg8Eagp:oeggp9Abbbaladfglaga8Ea8Epmlvorlvorlvorlvorp:oeggp9Abbbaladfglaga8Ea8EpmwDqkwDqkwDqkwDqkp:oeggp9Abbbaladfglaga8Ea8EpmxmPsxmPsxmPsxmPsp:oeggp9Abbbaladfglaga8LaypmwDKYqk8AExm35Ps8E8Fg8Ecep:nea8Ea8Fp9op:bep9rg8Ep:oeggp9Abbbaladfglaga8Ea8Epmlvorlvorlvorlvorp:oeggp9Abbbaladfglaga8Ea8EpmwDqkwDqkwDqkwDqkp:oeggp9Abbbaladfglaga8Ea8EpmxmPsxmPsxmPsxmPsp:oeggp9Abbbaladfglaga8Ja8KpmwKDYq8AkEx3m5P8Es8Fg8Ja8Ma8NpmwKDYq8AkEx3m5P8Es8Fg8KpmbezHdiOAlvCXorQLg8Ecep:nea8Ea8Fp9op:bep9rg8Ep:oeggp9Abbbaladfglaga8Ea8Epmlvorlvorlvorlvorp:oeggp9Abbbaladfglaga8Ea8EpmwDqkwDqkwDqkwDqkp:oeggp9Abbbaladfglaga8Ea8EpmxmPsxmPsxmPsxmPsp:oeggp9Abbbaladfglaga8Ja8KpmwDKYqk8AExm35Ps8E8Fg8Ecep:nea8Ea8Fp9op:bep9rg8Ep:oeg8Fp9Abbbaladfgla8Fa8Ea8Epmlvorlvorlvorlvorp:oeg8Fp9Abbbaladfgla8Fa8Ea8EpmwDqkwDqkwDqkwDqkp:oeg8Fp9Abbbaladfgla8Fa8Ea8EpmxmPsxmPsxmPsxmPsp:oeggp9AbbbaladfhlaoczfgoaX6mbxdkkaXTmbcbhocbalcl4gl9Rc8FGhiavcjdfaYfhravaYfpbdbh8Finaravcj;cbfaofpblbggaKaofpblbg8JpmbzeHdOiAlCvXoQrLg8KaQaofpblbg8LaLaofpblbg8MpmbzeHdOiAlCvXoQrLg8NpmbezHdiOAlvCXorQLg8Eaip:Rea8Ealp:Sep9qg8Ea8Fp9rg8Fp9Abbbaradfgra8Fa8Ea8Epmlvorlvorlvorlvorp9rg8Fp9Abbbaradfgra8Fa8Ea8EpmwDqkwDqkwDqkwDqkp9rg8Fp9Abbbaradfgra8Fa8Ea8EpmxmPsxmPsxmPsxmPsp9rg8Fp9Abbbaradfgra8Fa8Ka8NpmwDKYqk8AExm35Ps8E8Fg8Eaip:Rea8Ealp:Sep9qg8Ep9rg8Fp9Abbbaradfgra8Fa8Ea8Epmlvorlvorlvorlvorp9rg8Fp9Abbbaradfgra8Fa8Ea8EpmwDqkwDqkwDqkwDqkp9rg8Fp9Abbbaradfgra8Fa8Ea8EpmxmPsxmPsxmPsxmPsp9rg8Fp9Abbbaradfgra8Faga8JpmwKDYq8AkEx3m5P8Es8Fgga8La8MpmwKDYq8AkEx3m5P8Es8Fg8JpmbezHdiOAlvCXorQLg8Eaip:Rea8Ealp:Sep9qg8Ep9rg8Fp9Abbbaradfgra8Fa8Ea8Epmlvorlvorlvorlvorp9rg8Fp9Abbbaradfgra8Fa8Ea8EpmwDqkwDqkwDqkwDqkp9rg8Fp9Abbbaradfgra8Fa8Ea8EpmxmPsxmPsxmPsxmPsp9rg8Fp9Abbbaradfgra8Faga8JpmwDKYqk8AExm35Ps8E8Fg8Eaip:Rea8Ealp:Sep9qg8Ep9rg8Fp9Abbbaradfgra8Fa8Ea8Epmlvorlvorlvorlvorp9rg8Fp9Abbbaradfgra8Fa8Ea8EpmwDqkwDqkwDqkwDqkp9rg8Fp9Abbbaradfgra8Fa8Ea8EpmxmPsxmPsxmPsxmPsp9rg8Fp9AbbbaradfhraoczfgoaX6mbkkaYclfgYad6mbkaHavcjdfaAad2;8qbbavavcjdfaAcufad2fad;8qbbaAazfhzc9:hoaOhxaOmbxlkkaeTmbaDalfhrcbhocuhlinaralaD9RglfaD6mdaPaeao9RaoaPfae6Eaofgoae6mbkaial9Rhxkcbc99amax9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaokwbz:bjjjbk:TseHu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnaeci9UgrcHfal0mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgDce0mbavc;abfcFecje;8kbavcUf9cu83ibavc8Wf9cu83ibavcyf9cu83ibavcaf9cu83ibavcKf9cu83ibavczf9cu83ibav9cu83iwav9cu83ibaialfc9WfhqaicefgwarfhldnaeTmbcmcsaDceSEhkcbhxcbhmcbhrcbhicbhoindnalaq9nmbc9:hoxikdndnawRbbgDc;Ve0mbavc;abfaoaDcu7gPcl4fcsGcitfgsydlhzasydbhHdndnaDcsGgsak9pmbavaiaPfcsGcdtfydbaxasEhDaxasTgOfhxxekdndnascsSmbcehOasc987asamffcefhDxekalcefhDal8SbbgscFeGhPdndnascu9mmbaDhlxekalcvfhlaPcFbGhPcrhsdninaD8SbbgOcFbGastaPVhPaOcu9kmeaDcefhDascrfgsc8J9hmbxdkkaDcefhlkcehOaPce4cbaPceG9R7amfhDkaDhmkavc;abfaocitfgsaDBdbasazBdlavaicdtfaDBdbavc;abfaocefcsGcitfgsaHBdbasaDBdlaocdfhoaOaifhidnadcd9hmbabarcetfgsaH87ebasclfaD87ebascdfaz87ebxdkabarcdtfgsaHBdbascwfaDBdbasclfazBdbxekdnaDcpe0mbaxcefgOavaiaqaDcsGfRbbgscl49RcsGcdtfydbascz6gPEhDavaias9RcsGcdtfydbaOaPfgzascsGgOEhsaOThOdndnadcd9hmbabarcetfgHax87ebaHclfas87ebaHcdfaD87ebxekabarcdtfgHaxBdbaHcwfasBdbaHclfaDBdbkavaicdtfaxBdbavc;abfaocitfgHaDBdbaHaxBdlavaicefgicsGcdtfaDBdbavc;abfaocefcsGcitfgHasBdbaHaDBdlavaiaPfgicsGcdtfasBdbavc;abfaocdfcsGcitfgDaxBdbaDasBdlaocifhoaiaOfhiazaOfhxxekaxcbalRbbgHEgAaDc;:eSgDfhzaHcsGhCaHcl4hXdndnaHcs0mbazcefhOxekazhOavaiaX9RcsGcdtfydbhzkdndnaCmbaOcefhxxekaOhxavaiaH9RcsGcdtfydbhOkdndnaDTmbalcefhDxekalcdfhDal8SbegPcFeGhsdnaPcu9kmbalcofhAascFbGhscrhldninaD8SbbgPcFbGaltasVhsaPcu9kmeaDcefhDalcrfglc8J9hmbkaAhDxekaDcefhDkasce4cbasceG9R7amfgmhAkdndnaXcsSmbaDhsxekaDcefhsaD8SbbglcFeGhPdnalcu9kmbaDcvfhzaPcFbGhPcrhldninas8SbbgDcFbGaltaPVhPaDcu9kmeascefhsalcrfglc8J9hmbkazhsxekascefhskaPce4cbaPceG9R7amfgmhzkdndnaCcsSmbashlxekascefhlas8SbbgDcFeGhPdnaDcu9kmbascvfhOaPcFbGhPcrhDdninal8SbbgscFbGaDtaPVhPascu9kmealcefhlaDcrfgDc8J9hmbkaOhlxekalcefhlkaPce4cbaPceG9R7amfgmhOkdndnadcd9hmbabarcetfgDaA87ebaDclfaO87ebaDcdfaz87ebxekabarcdtfgDaABdbaDcwfaOBdbaDclfazBdbkavc;abfaocitfgDazBdbaDaABdlavaicdtfaABdbavc;abfaocefcsGcitfgDaOBdbaDazBdlavaicefgicsGcdtfazBdbavc;abfaocdfcsGcitfgDaABdbaDaOBdlavaiaHcz6aXcsSVfgicsGcdtfaOBdbaiaCTaCcsSVfhiaocifhokawcefhwaocsGhoaicsGhiarcifgrae6mbkkcbc99alaqSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnaecvfal9nmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk:2Pliur97eue978Jjjjjbc8W9Rhiaec98Ghldndnadcl9hmbdnalTmbcbhvabhdinadadpbbbgocKp:RecKp:Sep;6egraocwp:RecKp:Sep;6earp;Geaoczp:RecKp:Sep;6egwp;Gep;Kep;LegDpxbbbbbbbbbbbbbbbbp:2egqarpxbbbjbbbjbbbjbbbjgkp9op9rp;Kegrpxbb;:9cbb;:9cbb;:9cbb;:9cararp;MeaDaDp;Meawaqawakp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFbbbFbbbFbbbFbbbp9oaopxbbbFbbbFbbbFbbbFp9op9qarawp;Meaqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaDawp;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbadczfhdavclfgval6mbkkalaeSmeaipxbbbbbbbbbbbbbbbbgqpklbaiabalcdtfgdaeciGglcdtgv;8qbbdnalTmbaiaipblbgocKp:RecKp:Sep;6egraocwp:RecKp:Sep;6earp;Geaoczp:RecKp:Sep;6egwp;Gep;Kep;LegDaqp:2egqarpxbbbjbbbjbbbjbbbjgkp9op9rp;Kegrpxbb;:9cbb;:9cbb;:9cbb;:9cararp;MeaDaDp;Meawaqawakp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFbbbFbbbFbbbFbbbp9oaopxbbbFbbbFbbbFbbbFp9op9qarawp;Meaqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaDawp;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpklbkadaiav;8qbbskaipxFubbFubbFubbFubbgxpklbdnalTmbcbhvabhdinadczfgmampbbbgopxbbbbbbFFbbbbbbFFgkp9oadpbbbgDaopmbediwDqkzHOAKY8AEgwczp:Reczp:Sep;6egraipblbaDaopmlvorxmPsCXQL358E8Fp9op;6eawczp:Sep;6egwp;Gearp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egqarpxbbbjbbbjbbbjbbbjgPp9op9rp;Kegrpxb;:FSb;:FSb;:FSb;:FSararp;Meaoaop;MeawaqawaPp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFFbbFFbbFFbbFFbbp9oaoawp;Meaqp;Keczp:Rep9qgoarawp;Meaqp;KepxFFbbFFbbFFbbFFbbp9ogrpmwDKYqk8AExm35Ps8E8Fp9qpkbbadaDakp9oaoarpmbezHdiOAlvCXorQLp9qpkbbadcafhdavclfgval6mbkkalaeSmbaiczfpxbbbbbbbbbbbbbbbbgopklbaiaopklbaiabalcitfgdaeciGglcitgv;8qbbaiaxpkladnalTmbaiaipblzgopxbbbbbbFFbbbbbbFFgkp9oaipblbgDaopmbediwDqkzHOAKY8AEgwczp:Reczp:Sep;6egraipblaaDaopmlvorxmPsCXQL358E8Fp9op;6eawczp:Sep;6egwp;Gearp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egqarpxbbbjbbbjbbbjbbbjgPp9op9rp;Kegrpxb;:FSb;:FSb;:FSb;:FSararp;Meaoaop;MeawaqawaPp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFFbbFFbbFFbbFFbbp9oaoawp;Meaqp;Keczp:Rep9qgoarawp;Meaqp;KepxFFbbFFbbFFbbFFbbp9ogrpmwDKYqk8AExm35Ps8E8Fp9qpklzaiaDakp9oaoarpmbezHdiOAlvCXorQLp9qpklbkadaiav;8qbbkk;Iwllue97euo978Jjjjjbca9Rhidnaec98GglTmbcbhvabhoinaocKfpxbbjZbbjZbbjZbbjZpx;Zl81Z;Zl81Z;Zl81Z;Zl81ZaopbbbgraoczfgwpbbbgDpmlvorxmPsCXQL358E8Fgqczp:Segkpxibbbibbbibbbibbbp9qp;6ep;NegxaraDpmbediwDqkzHOAKY8AEgrczp:Reczp:Sep;6ep;MegDaDp;Meaxarczp:Sep;6ep;Megmamp;Meaxaqczp:Reczp:Sep;6ep;Megqaqp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jepxb;:FSb;:FSb;:FSb;:FSgxp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbgPp9oamaxp;Mearp;Keczp:Rep9qgmaDaxp;Mearp;KeaPp9oaqaxp;Mearp;Keczp:Rep9qgrpmwDKYqk8AExm35Ps8E8FgDp5eakclp:RegxpEi:T:j83ibawaDp5baxpEd:T:j83ibaocwfamarpmbezHdiOAlvCXorQLgrp5eaxpEe:T:j83ibaoarp5baxpEb:T:j83ibaocafhoavclfgval6mbkkdnalaeSmbaiczfpxbbbbbbbbbbbbbbbbgxpklbaiaxpklbaiabalcitfgoaeciGgvcitgw;8qbbdnavTmbaipxbbjZbbjZbbjZbbjZpx;Zl81Z;Zl81Z;Zl81Z;Zl81ZaipblbgraipblzgDpmlvorxmPsCXQL358E8Fgqczp:Segkpxibbbibbbibbbibbbp9qp;6ep;NegxaraDpmbediwDqkzHOAKY8AEgrczp:Reczp:Sep;6ep;MegDaDp;Meaxarczp:Sep;6ep;Megmamp;Meaxaqczp:Reczp:Sep;6ep;Megqaqp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jepxb;:FSb;:FSb;:FSb;:FSgxp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbgPp9oamaxp;Mearp;Keczp:Rep9qgmaDaxp;Mearp;KeaPp9oaqaxp;Mearp;Keczp:Rep9qgrpmwDKYqk8AExm35Ps8E8FgDp5eakclp:RegxpEi:T:j83iKaiaDp5baxpEd:T:j83izaiamarpmbezHdiOAlvCXorQLgrp5eaxpEe:T:j83iwaiarp5baxpEb:T:j83ibkaoaiaw;8qbbkk;uddiue978Jjjjjbc;ab9Rhidnadcd4ae2glc98GgvTmbcbheabhdinadadpbbbgocwp:Recwp:Sep;6eaocep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepkbbadczfhdaeclfgeav6mbkkdnavalSmbaic8WfpxbbbbbbbbbbbbbbbbgopklbaicafaopklbaiczfaopklbaiaopklbaiabavcdtfgdalciGgecdtgv;8qbbdnaeTmbaiaipblbgocwp:Recwp:Sep;6eaocep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepklbkadaiav;8qbbkk:CPvdue97euw97eu8Jjjjjbc8W9Rhiaec98Ghldndnadcl9hmbaipxbbbbbbbbbbbbbbbbgvpklbdnalTmbcbhoabhdinadpbbbhradpxbbuJbbuJbbuJbbuJaipblbarcKp:Tep9qgwcep:Seawp9qgDcdp:SeaDp9qgDclp:SeaDp9qgqp;6ep;NegDarcwp:RecKp:SegkarpxFbbbFbbbFbbbFbbbgxp9ogmp:Uep;6ep;Mepxbbn0bbn0bbn0bbn0gPp;Kecwp:RepxbFbbbFbbbFbbbFbbp9oaDamakp:Xearczp:RecKp:Segrp:Uep;6ep;MeaPp;Keaxp9op9qaDamakarp:Uep:Xep;6ep;MeaPp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qaDaqawcep:Rep9oawpxebbbebbbebbbebbbp9op9qp;6ep;MeaPp;KecKp:Rep9qpkbbadczfhdaoclfgoal6mbkkalaeSmeaiavpklaaicafabalcdtfgdaeciGglcdtgo;8qbbaiavpklbdnalTmbaipblahraipxbbuJbbuJbbuJbbuJaipblbarcKp:Tep9qgwcep:Seawp9qgDcdp:SeaDp9qgDclp:SeaDp9qgqp;6ep;NegDarcwp:RecKp:SegkarpxFbbbFbbbFbbbFbbbgxp9ogmp:Uep;6ep;Mepxbbn0bbn0bbn0bbn0gPp;Kecwp:RepxbFbbbFbbbFbbbFbbp9oaDamakp:Xearczp:RecKp:Segrp:Uep;6ep;MeaPp;Keaxp9op9qaDamakarp:Uep:Xep;6ep;MeaPp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qaDaqawcep:Rep9oawpxebbbebbbebbbebbbp9op9qp;6ep;MeaPp;KecKp:Rep9qpklakadaicafao;8qbbskaipxbbbbbbbbbbbbbbbbgvpklbdnalTmbcbhoabhdinadczfgspxbFu9hbFu9hbFu9hbFu9hadpbbbgDaspbbbgPpmlvorxmPsCXQL358E8Fgmczp:Teaipblbp9qgrcep:Searp9qgwcdp:Seawp9qgwclp:Seawp9qgwcwp:Seawp9qgqp;6ep;NegwaDaPpmbediwDqkzHOAKY8AEgDpxFFbbFFbbFFbbFFbbgPp9ogkaDczp:Segxp:Ueamczp:Reczp:Segmp:Xep;6ep;Mepxbbn0bbn0bbn0bbn0gDp;KeaPp9oawakaxamp:Uep:Xep;6ep;MeaDp;Keczp:Rep9qgxawaqarcep:Rep9oarpxebbbebbbebbbebbbp9op9qp;6ep;MeaDp;Keczp:Reawamakp:Uep;6ep;MeaDp;KeaPp9op9qgrpmwDKYqk8AExm35Ps8E8FpkbbadaxarpmbezHdiOAlvCXorQLpkbbadcafhdaoclfgoal6mbkkalaeSmbaiczfpxbbbbbbbbbbbbbbbbgrpklbaiarpklbaiabalcitfgdaeciGglcitgo;8qbbaiavpkladnalTmbaipxbFu9hbFu9hbFu9hbFu9haipblbgDaipblzgPpmlvorxmPsCXQL358E8Fgmczp:Teaipblap9qgrcep:Searp9qgwcdp:Seawp9qgwclp:Seawp9qgwcwp:Seawp9qgqp;6ep;NegwaDaPpmbediwDqkzHOAKY8AEgDpxFFbbFFbbFFbbFFbbgPp9ogkaDczp:Segxp:Ueamczp:Reczp:Segmp:Xep;6ep;Mepxbbn0bbn0bbn0bbn0gDp;KeaPp9oawakaxamp:Uep:Xep;6ep;MeaDp;Keczp:Rep9qgxawaqarcep:Rep9oarpxebbbebbbebbbebbbp9op9qp;6ep;MeaDp;Keczp:Reawamakp:Uep;6ep;MeaDp;KeaPp9op9qgrpmwDKYqk8AExm35Ps8E8FpklzaiaxarpmbezHdiOAlvCXorQLpklbkadaiao;8qbbkk9teiucbcbydj1jjbgeabcifc98GfgbBdj1jjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkkebcjwklz:Dbb",t=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,3,2,0,0,5,3,1,0,1,12,1,0,10,22,2,12,0,65,0,65,0,65,0,252,10,0,0,11,7,0,65,0,253,15,26,11]),i=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var s=WebAssembly.validate(t)?o(e):o(n),r,a=WebAssembly.instantiate(s,{}).then(function(p){r=p.instance,r.exports.__wasm_call_ctors()});function o(p){for(var S=new Uint8Array(p.length),b=0;b<p.length;++b){var x=p.charCodeAt(b);S[b]=x>96?x-97:x>64?x-39:x+4}for(var M=0,b=0;b<p.length;++b)S[M++]=S[b]<60?i[S[b]]:(S[b]-60)*64+S[++b];return S.buffer.slice(0,M)}function c(p,S,b,x,M,w,T){var E=p.exports.sbrk,y=x+3&-4,_=E(y*M),R=E(w.length),L=new Uint8Array(p.exports.memory.buffer);L.set(w,R);var D=S(_,x,M,R,w.length);if(D==0&&T&&T(_,y,M),b.set(L.subarray(_,_+x*M)),E(_-E(0)),D!=0)throw new Error("Malformed buffer data: "+D)}var l={NONE:"",OCTAHEDRAL:"meshopt_decodeFilterOct",QUATERNION:"meshopt_decodeFilterQuat",EXPONENTIAL:"meshopt_decodeFilterExp",COLOR:"meshopt_decodeFilterColor"},h={ATTRIBUTES:"meshopt_decodeVertexBuffer",TRIANGLES:"meshopt_decodeIndexBuffer",INDICES:"meshopt_decodeIndexSequence"},u=[],d=0;function f(p){var S={object:new Worker(p),pending:0,requests:{}};return S.object.onmessage=function(b){var x=b.data;S.pending-=x.count,S.requests[x.id][x.action](x.value),delete S.requests[x.id]},S}function g(p){for(var S="self.ready = WebAssembly.instantiate(new Uint8Array(["+new Uint8Array(s)+"]), {}).then(function(result) { result.instance.exports.__wasm_call_ctors(); return result.instance; });self.onmessage = "+m.name+";"+c.toString()+m.toString(),b=new Blob([S],{type:"text/javascript"}),x=URL.createObjectURL(b),M=u.length;M<p;++M)u[M]=f(x);for(var M=p;M<u.length;++M)u[M].object.postMessage({});u.length=p,URL.revokeObjectURL(x)}function v(p,S,b,x,M){for(var w=u[0],T=1;T<u.length;++T)u[T].pending<w.pending&&(w=u[T]);return new Promise(function(E,y){var _=new Uint8Array(b),R=++d;w.pending+=p,w.requests[R]={resolve:E,reject:y},w.object.postMessage({id:R,count:p,size:S,source:_,mode:x,filter:M},[_.buffer])})}function m(p){var S=p.data;if(!S.id)return self.close();self.ready.then(function(b){try{var x=new Uint8Array(S.count*S.size);c(b,b.exports[S.mode],x,S.count,S.size,S.source,b.exports[S.filter]),self.postMessage({id:S.id,count:S.count,action:"resolve",value:x},[x.buffer])}catch(M){self.postMessage({id:S.id,count:S.count,action:"reject",value:M})}})}return{ready:a,supported:!0,useWorkers:function(p){g(p)},decodeVertexBuffer:function(p,S,b,x,M){c(r,r.exports.meshopt_decodeVertexBuffer,p,S,b,x,r.exports[l[M]])},decodeIndexBuffer:function(p,S,b,x){c(r,r.exports.meshopt_decodeIndexBuffer,p,S,b,x)},decodeIndexSequence:function(p,S,b,x){c(r,r.exports.meshopt_decodeIndexSequence,p,S,b,x)},decodeGltfBuffer:function(p,S,b,x,M,w){c(r,r.exports[h[M]],p,S,b,x,r.exports[l[w]])},decodeGltfBufferAsync:function(p,S,b,x,M){return u.length>0?v(p,S,b,h[x],l[M]):a.then(function(){var w=new Uint8Array(p*S);return c(r,r.exports[h[x]],w,p,S,b,r.exports[l[M]]),w})}}})();var GM=new Sa().setMeshoptDecoder(fh),l0=new ns,r0=[],a0=[],o0,c0;function HM(n){let e=Number(n);return r0[e]??=GM.loadAsync(window.paintFiles[e]).then(({scene:t})=>{let i=t.getObjectByName("wheel_FL").parent,s=new ft,r=new ft;s.name="992GT3R",r.name="chassis",s.add(r);for(let c of[...i.children])if(/^wheel_[FR][LR]$/.test(c.name)){let l=c.children[0];if(!l)throw Error("Missing wheel");s.add(l),l.userData.rollingRadius=c.name[6]==="F"?.339:.356}else r.add(c);r.getObjectByName("lights_rear")?.traverse(c=>{c.isMesh&&c.material.name==="Glass_opaque"&&(c.userData.brakeLens=!0)});let o=!1;if(s.traverse(c=>{if(!c.isMesh)return;let l=c.material;/^Body(_opaque)?$/.test(l.name)?(o=!!l.map,l.metalness=.21,l.roughness=n?.34:.5,l.envMapIntensity=.81,l.isMeshPhysicalMaterial&&(l.clearcoat=.57,l.clearcoatRoughness=.14),l.map&&(l.map.anisotropy=n?2:4)):l.name==="Tire"?(l.metalness=0,l.roughness=.82):l.name==="Wheel"?(l.metalness=.53,l.roughness=.44):l.name==="Glass"?(l.metalness=.1,l.roughness=.15,l.depthWrite=!1):/^Interior/.test(l.name)?(l.metalness=0,l.roughness=.83,l.color.setRGB(.48,.48,.48)):n&&(l.metalness=.2,l.roughness=.58)}),!o||s.children.length!==5)throw Error("Incomplete livery");return s}).catch(t=>{throw r0[e]=null,t})}async function VM(){return o0??=l0.loadAsync(window.paintFiles[2]).then(n=>(n.flipY=!1,n.colorSpace=Tt,n.wrapS=n.wrapT=jn,n.anisotropy=4,n.needsUpdate=!0,n)).catch(n=>{throw o0=null,n})}function h0(n,e){let t=(n?2:0)+e;return a0[t]??=(async()=>{let[i,s,r]=await Promise.all([HM(n),e===2?VM():null,c0??=Vh(4).then(()=>l0.loadAsync("data:image/png;base64,"+window.assets[4])).catch(c=>{throw c0=null,c})]),a=i.clone();a.userData.dragon=e,s&&a.traverse(c=>{!c.isMesh||!/^Body(_opaque)?$/.test(c.material.name)||(c.material=c.material.clone(),c.material.map=s)});let o=new ht(new un(3.52,6.87),new Rt({alphaMap:r,color:263433,transparent:!0,depthWrite:!1,opacity:.94}));return o.rotation.x=-Math.PI/2,o.position.y=n?.026:.006,o.renderOrder=-1,a.add(o),a})().catch(i=>{throw a0[t]=null,i})}function u0(n){let e=n.children[0],t=n.children.filter(s=>s.userData.rollingRadius),i=[];return e.traverse(s=>{s.userData.brakeLens&&(s.material=s.material.clone(),s.material.emissive.set(16713237),s.material.emissiveMap=s.material.map,i.push(s.material))}),(s,r,a)=>{let o=s.load||0,c=a?.5:1;e.rotation.x=-o*.021*c,e.rotation.z=Math.max(-1,Math.min(1,s.v*s.v*r.k/17))*.024*c,e.position.y=-Math.abs(o)*.009;for(let l of t)l.rotation.x=s.s/l.userData.rollingRadius%(2*Math.PI);for(let l of i)l.emissiveIntensity=s.braking?3.3:.16}}var ph=class extends mo{constructor(e){super(e),this.type=hi}parse(e){let a=function(E,y){switch(E){case 1:throw new Error("THREE.HDRLoader: Read Error: "+(y||""));case 2:throw new Error("THREE.HDRLoader: Write Error: "+(y||""));case 3:throw new Error("THREE.HDRLoader: Bad File Format: "+(y||""));default:case 4:throw new Error("THREE.HDRLoader: Memory Error: "+(y||""))}},u=function(E,y,_){y=y||1024;let L=E.pos,D=-1,k=0,O="",z=String.fromCharCode.apply(null,new Uint16Array(E.subarray(L,L+128)));for(;0>(D=z.indexOf(`
`))&&k<y&&L<E.byteLength;)O+=z,k+=z.length,L+=128,z+=String.fromCharCode.apply(null,new Uint16Array(E.subarray(L,L+128)));return-1<D?(_!==!1&&(E.pos+=k+D+1),O+z.slice(0,D)):!1},d=function(E){let y=/^#\?(\S+)/,_=/^\s*GAMMA\s*=\s*(\d+(\.\d+)?)\s*$/,R=/^\s*EXPOSURE\s*=\s*(\d+(\.\d+)?)\s*$/,L=/^\s*FORMAT=(\S+)\s*$/,D=/^\s*\-Y\s+(\d+)\s+\+X\s+(\d+)\s*$/,k={valid:0,string:"",comments:"",programtype:"RGBE",format:"",gamma:1,exposure:1,width:0,height:0},O,z;for((E.pos>=E.byteLength||!(O=u(E)))&&a(1,"no header found"),(z=O.match(y))||a(3,"bad initial token"),k.valid|=1,k.programtype=z[1],k.string+=O+`
`;O=u(E),O!==!1;){if(k.string+=O+`
`,O.charAt(0)==="#"){k.comments+=O+`
`;continue}if((z=O.match(_))&&(k.gamma=parseFloat(z[1])),(z=O.match(R))&&(k.exposure=parseFloat(z[1])),(z=O.match(L))&&(k.valid|=2,k.format=z[1]),(z=O.match(D))&&(k.valid|=4,k.height=parseInt(z[1],10),k.width=parseInt(z[2],10)),k.valid&2&&k.valid&4)break}return k.valid&2||a(3,"missing format specifier"),k.valid&4||a(3,"missing image size specifier"),k},f=function(E,y,_){let R=y;if(R<8||R>32767||E[0]!==2||E[1]!==2||E[2]&128)return new Uint8Array(E);R!==(E[2]<<8|E[3])&&a(3,"wrong scanline width");let L=new Uint8Array(4*y*_);L.length||a(4,"unable to allocate buffer space");let D=0,k=0,O=4*R,z=new Uint8Array(4),K=new Uint8Array(O),V=_;for(;V>0&&k<E.byteLength;){k+4>E.byteLength&&a(1),z[0]=E[k++],z[1]=E[k++],z[2]=E[k++],z[3]=E[k++],(z[0]!=2||z[1]!=2||(z[2]<<8|z[3])!=R)&&a(3,"bad rgbe scanline format");let ee=0,se;for(;ee<O&&k<E.byteLength;){se=E[k++];let Fe=se>128;if(Fe&&(se-=128),(se===0||ee+se>O)&&a(3,"bad scanline data"),Fe){let ze=E[k++];for(let $e=0;$e<se;$e++)K[ee++]=ze}else K.set(E.subarray(k,k+se),ee),ee+=se,k+=se}let fe=R;for(let Fe=0;Fe<fe;Fe++){let ze=0;L[D]=K[Fe+ze],ze+=R,L[D+1]=K[Fe+ze],ze+=R,L[D+2]=K[Fe+ze],ze+=R,L[D+3]=K[Fe+ze],D+=4}V--}return L},g=function(E,y,_,R){let L=E[y+3],D=Math.pow(2,L-128)/255;_[R+0]=E[y+0]*D,_[R+1]=E[y+1]*D,_[R+2]=E[y+2]*D,_[R+3]=1},v=function(E,y,_,R){let L=E[y+3],D=Math.pow(2,L-128)/255;_[R+0]=Ms.toHalfFloat(Math.min(E[y+0]*D,65504)),_[R+1]=Ms.toHalfFloat(Math.min(E[y+1]*D,65504)),_[R+2]=Ms.toHalfFloat(Math.min(E[y+2]*D,65504)),_[R+3]=Ms.toHalfFloat(1)},m=new Uint8Array(e);m.pos=0;let p=d(m),S=p.width,b=p.height,x=f(m.subarray(m.pos),S,b),M,w,T;switch(this.type){case fn:T=x.length/4;let E=new Float32Array(T*4);for(let _=0;_<T;_++)g(x,_*4,E,_*4);M=E,w=fn;break;case hi:T=x.length/4;let y=new Uint16Array(T*4);for(let _=0;_<T;_++)v(x,_*4,y,_*4);M=y,w=hi;break;default:throw new Error("THREE.HDRLoader: Unsupported type: "+this.type)}return{width:S,height:b,data:M,header:p.string,gamma:p.gamma,exposure:p.exposure,type:w}}setDataType(e){return this.type=e,this}load(e,t,i,s){function r(a,o){switch(a.type){case fn:case hi:a.colorSpace=qt,a.minFilter=Wt,a.magFilter=Wt,a.generateMipmaps=!1,a.flipY=!0;break}t&&t(a,o)}return super.load(e,r,i,s)}};var Mf=n=>{let e=atob(window.assets[n]),t=new Uint8Array(e.length);for(let i=0;i<e.length;i++)t[i]=e.charCodeAt(i);return t.buffer},d0=[{color:"#1659dd",finish:0,rim:0,drop:0,lamp:!0,wing:!0},{color:"#ff530d",finish:0,rim:1,drop:0,lamp:!0,wing:!0}];var Oo=[];var x2=new ft,v2=new ft;var WM=!0;var f0=()=>({yaw:.808,pitch:.157,zoom:1,focus:[0,.635,0]}),_2=f0(),y2=f0(),qM=new Sa().setMeshoptDecoder(fh);function XM(n){let e=(s,r=.1,a=.4,o={})=>new Mn({color:s,metalness:r,roughness:a,vertexColors:!0,...o}),t=(s,r,a)=>e(s,.26,.083,{transparent:!0,depthWrite:!1,opacity:r,envMapIntensity:a}),i={paint:new dn({color:1402094,metalness:.62,roughness:.24,clearcoat:1,clearcoatRoughness:.082,vertexColors:!0}),carbon:e(2434858,.34,.29),inner:e(2237223,.12,.52),rubber:e(2236964,.01,.63),radiator:e(987155,.33,.62),black:e(1513499,.4,.22),lampcase:e(3684413,.63,.25),drl:e(16301120,.18,.23),stop:e(16647185,.27,.16),beam:e(10333631,.7,.12),redglass:t(10422034,.3,.88),lens:t(12111588,.115,1.4),glass:t(989220,.61,1.03),chrome:e(13949666,.95,.14),rim:e(11974330,.86,.245),rotor:e(8749699,.69,.43),hub:e(4802891,.72,.31),brake:e(4539203,.72,.35),caliper:e(n?16756224:15798288,.29,.27),bolt:e(7697786,.7,.33),stitch:e(11277599,.02,.57),pinstripe:e(15149078,.37,.285),exhaust:e(7632251,.9,.19),brakelens:e(11534606,.25,.15),reflector:e(8751249,.72,.25),projector:e(2372422,.51,.13)};for(let s of Object.values(i))s.onBeforeCompile=r=>{r.fragmentShader=r.fragmentShader.replace("#include <aomap_fragment>",`#include <aomap_fragment>
    #ifdef USE_COLOR
     reflectedLight.indirectSpecular *= pow(vColor.r,1.2);
     #ifdef USE_CLEARCOAT
       clearcoatSpecularIndirect *= pow(vColor.r,1.5);
     #endif
    #endif`)};return i}function jM(n){let e=Oo[n];if(!e)return;let{m:t,body:i,wing:s}=e,r=d0[n],a=t.paint;a.color.set(r.color),a.roughness=[.257,.51,.145][r.finish],a.clearcoat=[1,.18,1][r.finish],a.clearcoatRoughness=[.085,.39,.048][r.finish],a.metalness=[.58,.32,.86][r.finish],t.rim.color.set([10067366,14463094,3422271,14211288][r.rim]),t.rim.roughness=r.rim===3?.17:.29,t.rim.metalness=r.rim===2?.51:.785;for(let[o,c,l]of[["drl",16756250,3],["beam",13890559,2.9],["stop",16711955,2.4],["brakelens",15073287,.25]])t[o].emissive.set(c),t[o].emissiveIntensity=r.lamp?l:0;t.tail.emissive.set(16711708),t.tail.emissiveIntensity=r.lamp?1.7:0,t.drl.color.set(r.lamp?16301120:6447979),t.beam.color.set(r.lamp?10333631:3293526),t.day&&(t.day.color.set(r.lamp?12966637:4081233),t.day.emissive.set(13429503),t.day.emissiveIntensity=r.lamp?4:0,t.beam.emissiveIntensity=r.lamp?.58:0),i.position.y=-r.drop*.001,s.visible=r.wing,WM=!0}async function p0(n){if(Oo[n])return Oo[n];let[e,t]=Wh(n);await qh(n),n>1&&(d0[n]={color:["#1659dd","#ff530d","#d91022","#17c9ae","#e0e5f1","#ff9c06","#f11f09","#a4ec09"][n%8],finish:0,rim:n%8===3?3:0,drop:0,lamp:!0,wing:!0});let i=new ft,s=new ft,r=new ft,a=XM(n);i.add(s),s.add(r);let[o,c]=await Promise.all([qM.parseAsync(Mf(e),""),new ns().loadAsync("data:image/png;base64,"+window.assets[t])]);for(let h of[...o.scene.children]){let[u,d]=h.name.split("_");if(!a[d])throw Error(d);h.material.dispose(),h.material=a[d],(u==="wheel"?i:u==="wing"?r:s).add(h)}n<2?$M(n,i,s,r,a):a.tail=new Mn;let l=new ht(new un(3.4,6.8),new Rt({alphaMap:c,transparent:!0,color:263433,depthWrite:!1,opacity:.98}));return l.material.onBeforeCompile=h=>{h.fragmentShader=h.fragmentShader.replace("#include <alphamap_fragment>",`#include <alphamap_fragment>
vec2 f=abs(vAlphaMapUv-.5); diffuseColor.a*=(1.-smoothstep(.34,.5,max(f.x,f.y)));`)},l.rotation.x=-Math.PI/2,l.renderOrder=-1,n>=8&&(a.glass.transparent=!1,a.glass.depthWrite=!0,a.glass.opacity=1,a.glass.roughness=.22,a.paint.clearcoat=0),Oo[n]={model:i,body:s,wing:r,m:a,shadow:l},jM(n),Oo[n]}function $M(n,e,t,i,s){let r=(b,x,M)=>new Mn({color:b,metalness:x,roughness:M}),a=r(2369067,.58,.258),o=r(3488320,.81,.29),c=r(1052691,.1,.71),l=r(11645362,.84,.27);function h(b,x,M,w,T,E){let y=new ht(x,M);return y.position.set(w,T,E),b.add(y),y}function u(b,x,M){let w=h(i,new Es(.009,.009,.004,10),l,b,x,M);w.rotation.z=Math.PI/2}function d(b,x,M,w,T){let E=new aa(w.map(([_,R])=>new de(-_,R))),y=h(b,new ho(E,{depth:T,bevelSize:.002,bevelThickness:.002,bevelSegments:2}),x,M-T*.5,0,0);y.rotation.y=Math.PI/2}t.updateMatrixWorld(!0);let f=(b,x,M)=>new yo(new N(...x),new N(...M)).intersectObject(t.getObjectByName(b))[0]?.point;if(n){s.day=r(12966637,.36,.12);for(let b of[-1,1])for(let x of[-1,1])for(let M of[-1,1]){let w=b*(.697+.067*M),T=.691+x*.046,E=f("body_lens",[w,T,2.5],[0,0,-1]);if(!E)continue;h(t,new Zi(1,16,10),o,w,T,E.z-.024).scale.set(.024,.018,.017);let _=h(t,new Zi(1,16,10),s.day,w,T+.004,E.z-.012);_.scale.set(.018,.01,.01),_.rotation.y=.32*b}}else{let b=[],x=[];for(let w=0;w<=56;w++)for(let T=0;T<=24;T++){let E=w/28-1,y=T/12*Math.PI,_=E*.893;b.push(_,1.225+.029*E*E+.016*Math.sin(y)-.022*Math.cos(y)+.012*Math.cos(2*y),-1.989+.148*Math.cos(y)-.093*E*E);let R=w*25+T;w<56&&T<24&&x.push(R,R+1,R+25,R+25,R+1,R+26)}let M=new gt;M.setAttribute("position",new Qe(b,3)),M.setIndex(x),M.computeVertexNormals(),a.side=kt,h(i,M,a,0,0,0);for(let w of[-1,1]){let T=w*.414,E=f("body_paint",[T,1.49,-1.964],[0,-1,0])?.y||.889;h(i,new Zi(1,24,10),a,T,E,-1.964).scale.set(.045,.024,.093),d(i,o,T,[[-1.889,E-.045],[-1.918,E+.055],[-1.964,1.125],[-1.89,1.217],[-2.092,1.239],[-2.056,1.12],[-2.016,E+.075],[-2.042,E-.032]],.028),d(i,a,w*.897,[[-1.904,1.218],[-1.947,1.294],[-2.268,1.344],[-2.242,1.204],[-2.018,1.167],[-1.927,1.18]],.016);for(let _ of[-2.02,-2.182])u(w*.909,_<-2.1?1.266:1.245,_)}}s.tail=r(6160388,.17,.3),s.tail.toneMapped=!1;let g=(b,x)=>{let M=new Ji(b.map(([T,E])=>new N(T,E,0))),w=[];for(let T=0;T<=60;T++){let{x:E,y}=M.getPointAt(T/60),_=f("body_redglass",[E,y,-3],[0,0,1]);_&&(_.z+=.0025,w.push(_))}w.length>3&&h(t,new uo(new Ji(w),80,x,7,!1),s.tail,0,0,0)};if(n)g([[-.66,.785],[-.41,.785],[0,.785],[.41,.785],[.66,.785]],.0052);else for(let b of[-1,1])g([[.325,.795],[.433,.798],[.552,.803],[.637,.813],[.695,.834],[.718,.845]].map(([x,M])=>[x*b,M]),.0046),g([[.565,.774],[.656,.773],[.718,.778],[.739,.792],[.744,.816]].map(([x,M])=>[x*b,M]),.0055);let v=new ft;t.add(v),v.position.set(0,n?.497:.689,n?-2.247:-2.157),v.rotation.x=n?.176:.335,h(v,new Kn(.471,.113,.024),o,0,0,0);let m=document.createElement("canvas");m.width=768,m.height=176;let p=m.getContext("2d");p.fillStyle="#10131b",p.fillRect(0,0,768,176),p.fillStyle="#ff6835",p.save(),p.transform(1,0,-.37,1,0,0);for(let b=0;b<3;b++)p.fillRect(86+b*29,47,18,80);p.restore(),p.font="italic 1000 83px Arial",p.fillStyle="#ffffff",p.fillText("CHU  /  GT",162,118,557);let S=new Yi(m);S.colorSpace=Tt,S.anisotropy=4,h(v,new un(.462,.105),new Rt({map:S,toneMapped:!1}),0,0,-.0124).rotation.y=Math.PI;for(let b of[-1,1])for(let x of[!0,!1]){let M=n?x?1.241:-1.214:x?1.4456:-1.2524,w=n?x?.3507:.3677:.3485,T=n?x?.353:.369:.35,E=h(t,new Es(T+.046,T+.046,.056,64),c,.579*b,w,M);E.rotation.z=Math.PI/2;let y=E.geometry.attributes.position;for(let k=0;k<y.count;k++)y.setX(k,Math.max(.135-w,y.getX(k)));let _=n?.206:.191,R=n?.791:.76,L=new sr(.102,_,80),D=r(9079430,.63,.46);D.side=kt,D.onBeforeCompile=k=>{k.vertexShader=`varying vec2 disc;
`+k.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 disc=position.xy;`),k.fragmentShader=`varying vec2 disc;
`+k.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
      float r=length(disc);float t=atan(disc.x,disc.y);float ring=floor((r-.111)/.016);
      vec2 q=vec2((fract((t+ring*.037)*6.3662)-.5)*r*6.283/40.,mod(r-.111,.016)-.008);
      float holes=smoothstep(.002,.004,length(q));
      diffuseColor.rgb*=mix(.045,1.,holes)*(.86+.14*cos(r*1100.));
    `)},h(e,L,D,b*R,w,M).rotation.y=b*Math.PI/2}}function Fi(n,e,t){let i=document.createElement("canvas");i.width=n,i.height=e,t(i.getContext("2d"),n,e);let s=new Yi(i);return s.colorSpace=Tt,s.anisotropy=4,s}function KM(n,e=.35,t=.26){return new Mn({color:n,metalness:e,roughness:t,side:kt})}function YM(n){return new Rt({map:n,toneMapped:!1,transparent:!0,depthWrite:!1,side:kt})}function mh(n,e,t,i=0,s=0,r=0){let a=new ht(e,t);return a.position.set(i,s,r),n.add(a),a}function gh(n,e,t){let i=Fi(256,172,(r,a,o)=>{r.fillStyle="#151922",r.fillRect(0,0,a,o),r.fillStyle="#ffe542",r.fillRect(0,0,a,36),r.fillStyle="#14171d",r.font="bold italic 30px Arial",r.textAlign="center",r.fillText("CHU  /  GT",128,30),r.fillStyle="white",r.font="italic 900 143px Arial",r.fillText(t,128,155)}),s=YM(i);for(let r of[-1,1])mh(n,new un(.525,.356),s,r*[.949,.954,.965,.956,.973,.965,.973,.94][e],e===5?.48:.478,e===5?.26:e===7?.37:0).rotation.y=r*Math.PI/2}var m0=[],g0=[];function ki(n,e=!1,t=0){let i=n+(e?8:0);return on(n,t)?n===1?h0(e,t):g0[i*3+t]??=ki(n,e,0).then(s=>n===0&&t===3?Zg(s,e):Qg(s,n,t)).catch(s=>{throw delete g0[i*3+t],s}):m0[i]??=(async()=>{let{model:s,m:r,shadow:a}=await p0(i);if(!e){let o=new ft;o.name="race-number",gh(o,n,61),s.add(o)}if(s.add(a),a.position.y=e?.026:.006,n===3||n===0&&e){let o=KM(1579809,.5,.28);for(let c of[-1,1])mh(s,new Kn(.038,.49,.091),o,c*.393,1.014,-1.97).rotation.x=-.33,mh(s,new Kn(.023,.144,.365),o,c*.861,1.252,-2.057);mh(s,new Kn(1.736,.046,.32),o,0,1.268,-2.046).rotation.x=.098}return n>=2&&(r.paint.roughness=.245,r.glass.opacity=.725,r.rim.metalness=.67,r.glass.color.set("#0d1622")),s})().catch(s=>{throw delete m0[i],s})}function JM(n,e,t,i){let s=n.poly.length,r=310/n.aspect,a=1/0,o=0;for(let c=0;c<s;c++){let l=n.poly[c],h=n.poly[(c+1)%s],u=(h[0]-l[0])*310,d=(h[1]-l[1])*r,f=e-15-310*l[0],g=t-14-r*l[1],v=be((f*u+g*d)/Math.max(1e-9,u*u+d*d)),m=(c*6+v*Math.min(6,3100-c*6))/3100*n.L,p=i==null?0:Math.abs(jt(m-i+n.L/2,n.L)-n.L/2),S=(f-v*u)**2+(g-v*d)**2+Math.min(12,p*.027);S<a&&(a=S,o=m)}return jt(o,n.L)}function b0(n,e,t){let i=null,s=0;function r(o){if(!i||o?.pointerId!=null&&i.id!==o.pointerId)return;let{svg:c,id:l,badge:h,marker:u,view:d}=i;i=null,cancelAnimationFrame(s),s=0,c.hasPointerCapture(l)&&c.releasePointerCapture(l);let f=n.querySelector(".bay");f&&h.parentElement?.parentElement?.classList.contains("selectMap")&&f.appendChild(h.parentElement),h.remove(),u.remove(),c.classList.remove("dragging"),n.classList.remove("trackTour"),d.peek=null,d.live&&(d.follow.ready=!1),d.draw()}function a(){if(s=0,!i)return;let{svg:o,c,view:l,badge:h,marker:u,x:d,y:f}=i,g=o.getScreenCTM();if(!g||!o.isConnected){r();return}let v=new DOMPoint(d,f).matrixTransform(g.inverse()),m=JM(c,v.x,v.y,l.peek?.s),[p,S]=c.xy(m);u.setAttribute("transform","translate("+(15+310*p)+" "+(14+310/c.aspect*S)+")"),h.textContent=c.section(m)+"\u3000"+(m/1e3).toFixed(2)+" KM",l.peek={c,s:m},l.draw()}document.addEventListener("pointerdown",o=>{let c=o.target.closest(".route"),l=e(),h=t();if(!c||!l||i||o.button!==0||h.race?.red||!o.isPrimary)return;o.preventDefault();let u=ot[h.track],d=document.createElement("b"),f=document.createElementNS("http://www.w3.org/2000/svg","g");d.className="tourLabel",f.innerHTML='<circle r="10" fill="#0b1323" stroke="#fff" stroke-width="2"/><circle r="5.6" fill="#ff3027"/>',c.appendChild(f),c.setPointerCapture(o.pointerId),c.classList.add("dragging");let g=n.querySelector("#stage");c.closest(".selectMap")&&c.parentElement.prepend(g),g.appendChild(d),i={svg:c,view:l,c:u,marker:f,badge:d,id:o.pointerId,x:o.clientX,y:o.clientY},n.classList.add("trackTour"),a()}),document.addEventListener("pointermove",o=>{!i||i.id!==o.pointerId||(i.x=o.clientX,i.y=o.clientY,s||(s=requestAnimationFrame(a)))});for(let o of["pointerup","pointercancel","lostpointercapture","blur","pagehide"])window.addEventListener(o,r,!0);return document.addEventListener("visibilitychange",()=>{document.hidden&&r()}),document.addEventListener("wheel",o=>{let c=e();if(!c||o.ctrlKey||!(o.target.closest(".hero,.broadcast,.bay #stage")||i)||!o.deltaY)return;o.preventDefault();let l=o.deltaY*(o.deltaMode===1?16:o.deltaMode===2?240:1);c.zoomBy(Math.exp(-.00135*be(l,-200,200)))},{passive:!1}),n.addEventListener("dblclick",o=>{o.target.closest(".broadcast,.hero,.bay #stage")&&e()?.zoomBy(1,!0)}),r}var Sf={box:"M2 7l10-5 10 5v11l-10 5-10-5z M2 7l10 5 10-5M12 12v11M7 4.5l10 5",shop:"M3 10v11h18V10M2 8l2-6h16l2 6a3.3 3.3 0 0 1-6.6.2 3.4 3.4 0 0 1-6.8 0A3.3 3.3 0 0 1 2 8M9 21v-7h6v7",tool:"M14 6l4 4 4-4a6.5 6.5 0 0 1-8 8L6 22a3 3 0 0 1-4-4l8-8a6.5 6.5 0 0 1 8-8z",up:"M4 17l8-7 8 7M4 10l8-7 8 7M4 22h16",log:"M5 3H3v19h18V3h-3M8 2h8v4H8zM8 11h8m-8 5h6",day:"M3 6h18v15H3zM3 10h18M7 3v4m10-4v4M8 15h2m4 0h2",money:"M3 7h17a2 2 0 0 1 2 2v10H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h14v3M22 12h-6v4h6",sound:"M3 9h4l5-5v16l-5-5H3zM16 8q4 4 0 8M19 5q7 7 0 14",mute:"M3 9h4l5-5v16l-5-5H3zM16 9l6 6m-6 0l6-6",help:"M22 12a10 10 0 1 1 0-.01M9 9a3 3 0 1 1 4 2.8q-1 .5-1 2.2M12 17v.3",next:"M5 5l7 7-7 7m8-14 7 7-7 7",arrow:"M5 12h14m-6-6 6 6-6 6",close:"M5 5l14 14M5 19L19 5",plus:"M5 12h14M12 5v14",check:"M4 12l5 5L20 6",lock:"M5 10h14v12H5zM8 10V7a4 4 0 0 1 8 0v3M12 15v2",tune:"M3 19a10 10 0 1 1 18 0H3zM12 15l5-6M6 10l1 1m5-5v1",eye:"M1 12Q12-4 23 12 12 28 1 12M16 12a4 4 0 1 1 0-.01",compare:"M12 2v20M9 5H3v14h6M15 5h6v14h-6",star:"M12 2l3 7 7 .5-5.2 5 1.6 7-6.4-3.7-6.4 3.7 1.6-7L2 9.5 9 9z",info:"M22 12a10 10 0 1 1 0-.01M12 11v6M12 7v.4",flag:"M5 22V3q4-2 8 0t8 0v11q-4 2-8 0t-8 0",undo:"M3 11h12a6 6 0 0 1 0 12M9 5l-6 6 6 6",sell:"M3 7l9-5 9 5-9 5zM3 7v10l9 5 9-5V7M12 12v10"};function tt(n,e=20){return`<svg width="${e}" height="${e}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${Sf[n]}"/></svg>`}var x0=["\u76F4\u9053","\u4F4E\u901F\u5F2F","\u9AD8\u901F\u5F2F","\u5236\u52A8","\u7A33\u5B9A"];function v0(n){let e=[n.straight,n.slow,n.fast,n.brake,n.safe],t=(r,a)=>{let o=r*Math.PI*2/5,c=a*(Math.max(...e)>100?.65:.72);return[+(168+Math.sin(o)*c).toFixed(2),+(107-Math.cos(o)*c).toFixed(2)]},i=r=>e.map((a,o)=>t(o,r??a).join(",")).join(" "),s=[[168,20,"middle"],[246,89,"start"],[222,179,"start"],[114,179,"end"],[90,89,"end"]];return`<div class="attributes"><svg role="img" aria-label="${x0.map((r,a)=>r+" "+e[a]).join("\uFF0C")}" viewBox="0 0 336 193">
 <defs><linearGradient id="carspec" x1="0" y1="0" x2="0" y2="1"><stop stop-color="${n.color}" stop-opacity=".6"/><stop offset="1" stop-color="${n.color}" stop-opacity=".14"/></linearGradient></defs>
 <g fill="none" stroke="#485062" stroke-width="1.2">
 ${[20,40,60,80,100].map(r=>`<polygon points="${i(r)}" opacity="${r===100?1:.63}"/>`).join("")}
 ${e.map((r,a)=>`<path d="M168 107 L${t(a,100).join(" ")}"/>`).join("")}</g>
 <polygon fill="url(#carspec)" stroke="${n.color}" stroke-width="2.8" stroke-linejoin="round" points="${i()}"/>
 ${e.map((r,a)=>{let[o,c]=t(a,r),[l,h,u]=s[a];return`<circle cx="${o}" cy="${c}" r="4" stroke="${n.color}" fill="#fff" stroke-width="2"/>
  <text x="${l}" y="${h}" text-anchor="${u}" font-size="16" fill="#c5ccda">${x0[a]}<tspan dx="5" font-style="italic" font-weight="900" font-size="19" fill="${r===Math.max(...e)?n.color:"#fff"}">${r}</tspan></text>`}).join("")}</svg></div>`}var Bo=location.protocol==="file:",ZM=location.hostname==="chubohan31-netizen.github.io"?"https://chu-gt-grid-61.royalpatch512.chatgpt.site/api/standings":"/api/standings",QM=n=>String(n).replace(/[&<>"']/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[e]),eS=n=>`<div class="friendTable"><div><small>\u6392\u540D</small><small>\u73A9\u5BB6\u8F66\u961F</small><small>\u573A\u6B21</small><small>\u80DC\u573A</small><small>\u79EF\u5206</small></div>${n.map(e=>`<div class="${e.mine?"personal":""}"><i>P${e.rank}</i><b>${QM(e.name)}${e.mine?"<small>\u6211</small>":""}</b><span>${e.races}</span><span>${e.wins}</span><strong>${e.points}</strong></div>`).join("")}</div>`;function _0({game:n,mode:e,show:t,btn:i,save:s,notify:r}){let a=()=>ds(n()),o=0,c=null,l=!1,h="",u,d=!1;function f(){let m=a();return m.pending.length?"\u5F85\u540C\u6B65 "+m.pending.length+" \u573A":m.mine?"P"+m.mine.rank+" \xB7 "+m.mine.points+" \u5206":Bo?"\u6253\u5F00\u7F51\u9875\u7248":"\u5168\u670D \xB7 0 \u5206"}function g(){let m=document.querySelector("[data-act=rank] small");if(m&&(m.textContent=f()),e()!=="rank")return;let p=a().mine,S=c?.page===o?c:null,b=S?Math.ceil(S.total/S.pageSize):1;t("\u73A9\u5BB6\u79EF\u5206\u699C",`<div class="club globalBoard">
    <div class="myPlace"><div><small>\u6211\u7684\u603B\u6392\u540D</small><strong>${p?"P"+p.rank:"\u2014"}</strong></div><div><small>\u603B\u79EF\u5206</small><strong>${p?.points??0}</strong></div><div><small>\u672C\u5B63\u79EF\u5206</small><strong>${n().standings[0]}</strong></div></div>
    <div class="clubTitle"><b>\u5168\u670D\u8F66\u961F ${S?"\xB7 "+S.total:""}</b>${Bo?"":i("refreshRank",l?"\u540C\u6B65\u4E2D\u2026":"\u5237\u65B0","mini",l)}</div>
    ${Bo?`<p>\u672C\u5730\u6587\u4EF6\u65E0\u6CD5\u53C2\u52A0\u8054\u7F51\u6392\u540D\u3002<a href="${us}">\u6253\u5F00\u7F51\u9875\u7248</a></p>`:""}
    ${h?'<p class="localNote" role="status">'+h+"</p>":""}
    ${S?eS(S.players):!h&&!Bo?"<p>\u6B63\u5728\u8BFB\u53D6\u73A9\u5BB6\u6210\u7EE9\u2026</p>":""}
    ${b>1?`<div class="rankPages">${i("prevRank","\u4E0A\u4E00\u9875","mini",!o||l)}<span>${o+1} / ${b}</span>${i("nextRank","\u4E0B\u4E00\u9875","mini",o+1>=b||l)}</div>`:""}
    <p>\u6BCF\u573A\u6309\u540D\u6B21\u83B7\u5F97 25\u300118\u300115\u300112\u300110\u30018 \u5206\uFF0C\u9000\u8D5B 0 \u5206\u3002\u603B\u699C\u8DE8\u8D5B\u5B63\u7D2F\u8BA1\uFF0C\u540C\u5206\u5E76\u5217\u3002</p>
    <p>\u6BCF\u5B63 4 \u7AD9\uFF0C\u6FB3\u95E8\u3001\u6FB3\u5927\u5229\u4E9A\u3001\u65E5\u672C\u8F6E\u6D41\u4E3E\u529E\uFF0C\u7B2C\u56DB\u7AD9\u56DE\u5230\u63ED\u5E55\u8D5B\u573A\u3002\u8D5B\u5B63\u7ED3\u675F\u4FDD\u7559\u8F66\u624B\u3001\u8D5B\u8F66\u3001\u8D44\u91D1\u548C\u7814\u53D1\u7B49\u7EA7\u3002</p>
   </div>`)}async function v(){let m=a();if(Bo||!gi(m.name))return;if(l){d=!0;return}clearTimeout(u),l=!0,h="",g();let p=m.pending.slice(0,30),S=new AbortController,b=setTimeout(()=>S.abort(),12500);try{let x=await fetch(ZM,{method:"POST",credentials:"omit",referrerPolicy:"no-referrer",headers:{"Content-Type":"text/plain;charset=UTF-8"},body:JSON.stringify({name:m.name,token:m.token,entries:p,offset:o,registered:!!m.mine}),signal:S.signal});if(!x.ok)throw Error("sync");let M=await x.json();if(!gi(M.mine?.name)||!Array.isArray(M.players))throw Error("sync");if(c=M,m.name!==M.mine.name){m.name=M.mine.name;let w=document.getElementById("teamBrand");w&&(w.textContent=m.name),r("\u961F\u540D\u91CD\u590D\uFF0C\u5DF2\u81EA\u52A8\u533A\u5206\u4E3A "+m.name)}m.mine=M.mine,m.pending=m.pending.filter(w=>!p.some(T=>w.id===T.id)),s(),m.pending.length&&(d=!0)}catch{h="\u6682\u65F6\u8FDE\u4E0D\u4E0A\u603B\u699C\uFF0C"+(c?"\u5F53\u524D\u663E\u793A\u4E0A\u6B21\u540C\u6B65\u7684\u6210\u7EE9\u3002":"")+"\u8054\u7F51\u540E\u4F1A\u81EA\u52A8\u91CD\u8BD5\u3002",u=setTimeout(()=>{document.hidden||v()},3e4)}finally{clearTimeout(b),l=!1,d?(d=!1,v()):g()}}return window.addEventListener("online",v),document.addEventListener("visibilitychange",()=>{!document.hidden&&(a().pending.length||e()==="rank"||!a().mine)&&v()}),setInterval(()=>{e()==="rank"&&!document.hidden&&!l&&v()},2e4),{sync:v,label:f,open(m="rank"){m==="rank"&&(o=0),m==="nextRank"&&o++,m==="prevRank"&&(o=Math.max(0,o-1)),g(),v()}}}var Sr=[90,132,171,212,254,308];function bh(n){let e=Sr.findIndex(t=>n<t);return e<0?Sr.length-1:e}var y0=n=>-122+Math.min(320,Math.max(0,n))*244/320,vh=(n,e)=>{let t=y0(n)*Math.PI/180;return[(96+Math.sin(t)*e).toFixed(2),(96-Math.cos(t)*e).toFixed(2)]},xh=(n,e,t)=>"M"+vh(n,t)+" A"+t+" "+t+" 0 "+(e-n>236?1:0)+" 1 "+vh(e,t);function M0(){let n=Array.from({length:41},(t,i)=>{let s=i*8,r=i%5===0;return'<path d="M'+vh(s,75)+"L"+vh(s,r?64:70)+'" stroke="'+(i>=32?"#ff4a33":r?"#fdfdff":"#8391a6")+'" stroke-width="'+(r?3:1.5)+'"/>'}).join(""),e=Array.from({length:12},(t,i)=>'<rect x="'+(49+i*8)+'" y="53" width="6" height="7" rx="1" fill="'+(i<5?"#39f6ba":i<8?"#ffc049":i<10?"#ff3326":"#87eaff")+'"/>').join("");return`<svg id="kmh" class="kmh" role="img" viewBox="0 0 192 164" aria-label="\u65F6\u901F\u8868">
  <defs>
   <radialGradient id="dashFace"><stop stop-color="#242834" stop-opacity=".94"/><stop offset="1" stop-color="#070910" stop-opacity=".97"/></radialGradient>
   <mask id="dashRing"><path d="${xh(0,320,83)}" fill="none" stroke="white" stroke-width="12" stroke-dasharray="8.1 2.5"/></mask>
   <clipPath id="lampCover"><rect id="lamps" x="49" y="53" width="0" height="7"/></clipPath>
  </defs>
  <path d="M16 145 A94 94 0 1 1 176 145 L126 150 116 162H76L66 150Z" fill="url(#dashFace)" stroke="#8395b075" stroke-width="1.4"/>
  <g fill="none" stroke-width="9" mask="url(#dashRing)">
   <path d="${xh(0,320,83)}" stroke="#364053"/>
   <path d="${xh(256,320,83)}" stroke="#ba1f21"/>
   <path id="dialArc" d="${xh(0,320,83)}" stroke="currentColor" pathLength="320" stroke-dasharray="320" stroke-dashoffset="320"/>
  </g>
  ${n}
  <g id="dialNeedle" transform="rotate(-122 96 96)"><path d="M91 4H101L96 33Z" fill="#fff" stroke="#11151c" stroke-width="1.3"/></g>
  <g opacity=".17">${e}</g><g clip-path="url(#lampCover)">${e}</g>
  <text x="94" y="94" id="dialSpeed">0</text>
  <path d="M36 129h31l5 6H43zm120 0h-31l-5 6h29zM48 139h23l4 5H53zm96 0h-23l-4 5h22z" fill="currentColor"/>
  <path d="M75 125H120L113 157H68Z" fill="currentColor"/>
  <text id="dialGear" x="94" y="142">0</text>
 </svg>`}function S0(n,e,t){if(!n)return;let i=Math.max(0,Math.round(e)),s=bh(e),r=e<1?0:s+1;if(n.dataset.speed===String(i)&&n.dataset.state===t&&n.dataset.gear===String(r))return;n.dataset.speed=i,n.dataset.state=t,n.dataset.gear=r,n.setAttribute("aria-label","\u65F6\u901F "+i+" \u516C\u91CC\uFF0C"+(r?r+" \u6321":"\u7A7A\u6321")+"\uFF0C"+t),n.querySelector("#dialSpeed").textContent=i,n.querySelector("#dialGear").textContent=r;let a=s?Sr[s-1]:0,o=Math.round(12*Math.min(1,Math.max(0,(e-a)/(Sr[s]-a))));n.querySelector("#lamps").setAttribute("width",o*8),n.querySelector("#dialNeedle").style.transform="rotate("+y0(i)+"deg)",n.querySelector("#dialArc").setAttribute("stroke-dashoffset",Math.max(0,320-i))}var wr=Math.PI*2,tS=n=>Math.max(0,Math.min(1,n));function w0(){let n=971;return()=>(n=1664525*n+1013904223>>>0,n/2147483648-1)}function T0(n,e,t){let i=n.createBuffer(1,Math.round(24e3*e),24e3),s=i.getChannelData(0);for(let r=0;r<s.length;r++)s[r]=t(r/24e3);return i}function nS(n,e){let t=w0(),i=[6,6,12,8,6,8,8,10][e],s=0;return T0(n,1.5,r=>{let a=wr*r*36+.042*Math.sin(wr*r*8)+.023*Math.sin(wr*r*14/3),o=a*i;s=.71*s+.29*t();let c=.42*Math.sin(o*.5+.9)+.27*Math.sin(a*2)+.16*Math.sin(a*3+.4),l=.51*Math.sin(o)+.29*Math.sin(o*2+.3)+.14*Math.sin(o*3+.7)+.07*Math.sin(5*o);return Math.tanh((c+l)*1.28+s*(.48+.27*Math.sin(o)))*(.86+.1*Math.cos(a))})}function iS(n){let e=w0(),t=0,i=0;return T0(n,.84,s=>{let r=e();t+=.18*(r-t),i+=.68*(r-i);let a=Math.sin(wr*(47*s+5.2*(1-Math.exp(-s*19))))*Math.exp(-12*s),o=(Math.sin(wr*559*s)+.52*Math.sin(wr*1276*s)+.31*Math.sin(wr*1991*s))*Math.exp(-9*s),c=(2.8*t+.38*i)*(Math.exp(-12*s)+.68*Math.exp(-38*Math.abs(s-.087))+.35*Math.exp(-26*Math.abs(s-.184))),l=(i-t)*(.34+.14*Math.cos(59*s))*Math.exp(-4.6*s);return Math.tanh(a+c+.17*o+l)})}var zo=class{constructor(e){this.ctx=e,this.bus=e.createGain(),this.bus.gain.value=0,this.bus.connect(e.destination),this.filter=e.createBiquadFilter(),this.filter.type="lowpass",this.filter.Q.value=.5,this.volume=e.createGain(),this.volume.gain.value=0,this.filter.connect(this.volume),this.volume.connect(this.bus),this.hitSound=iS(e)}silence(e=this.ctx.currentTime){this.active&&(this.active=!1,this.bus.gain.setTargetAtTime(0,e,.009),this.hitSource&&(this.hitSource.stop(e+.05),this.hitSource=null),this.motor.stop(e+.05),this.motor=null)}play(e,t,i=this.ctx.currentTime){let s=e.field[0],r=e.impact;if(this.active||(this.car!==s.car&&(this.car=s.car,this.buffer=nS(this.ctx,s.car)),this.motor=this.ctx.createBufferSource(),this.motor.buffer=this.buffer,this.motor.loop=!0,this.motor.connect(this.filter),this.motor.start(i),this.bus.gain.setTargetAtTime(1,i,.025),this.active=!0,this.gear=0),r&&r.pre<=0&&r!==this.played){this.played=r;let f=this.ctx.createBufferSource(),g=this.ctx.createGain();f.buffer=this.hitSound,f.playbackRate.value=r.side?1.14:.95,g.gain.value=r.a&&r.b?.31:r.side?.45:.56,f.connect(g),g.connect(this.bus),f.start(i),this.hitSource=f}let a=s.v*3.6,o=bh(a);o>this.gear&&t<=3&&(this.cut=i+.085),this.gear=o;let c=s.braking?.18:s.box?.32:s.mode===1?1:.82,l=e.started===!1,h=l?2100+Math.min(1,e.lights*.25)*2250+480*Math.sin(e.lights*9):Math.max(s.service?1100:a<42?2900+a*18:1450,7660*a/Sr[o]),u=[.98,1.08,.87,.84,.96,1.04,1.12,1.06][s.car]*Math.min(1.84,h/4320)*(r?.68:1),d=(l?.087:s.service?.045:.095+.088*c)*(r?.53:1)*(this.cut>i?.5:1);this.motor.playbackRate.setTargetAtTime(u,i,t>3?.155:.045),this.filter.frequency.setTargetAtTime((l?1070:690+2100*c+tS(a/270)*620)*(r?.49:1),i,.06),this.volume.gain.setTargetAtTime(d*(this.voiceUntil>i?.31:1),i,.035)}};var sS=[[.65,.61,2.07,.66,.77,-2.1],[.69,.7,1.91,.6,.78,-2.07],[.7,.58,2.1,.66,.75,-2.07],[.7,.66,2.07,.68,.84,-2.14],[.72,.65,2.05,.68,.83,-2.12],[.76,.51,2.02,.67,.66,-2.04],[.7,.49,2,.53,.67,-2.24],[.7,.54,2.03,.62,.79,-2.05],[.7,.66,1.91,.6,.74,-2.17]];function wf(n,e){let t=n.onBeforeCompile,i=n.customProgramCacheKey();n.customProgramCacheKey=()=>i+"-floodlit",n.onBeforeCompile=s=>{t(s),s.uniforms.nightSession=e.active,s.uniforms.heads=e.heads,s.uniforms.carCount=e.count,s.uniforms.wetLane=e.wet,s.vertexShader=`varying vec3 trackWorld;
`+s.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
trackWorld=(modelMatrix*vec4(transformed,1.)).xyz;`),s.fragmentShader=`varying vec3 trackWorld; uniform float nightSession,wetLane; uniform vec4 heads[6]; uniform int carCount;
`+s.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
  if(nightSession>.5){
   float station=cos((vMapUv.y*13.-4.)*.15707963);
   float pool=pow(.5+.5*station,3.);
   vec3 baseNight=vec3(.082,.139,.256)+vec3(.34,.35,.38)*pool;
   vec3 shafts=vec3(0.);
   for(int i=0;i<6;i++){
    if(i>=carCount)break;
    vec4 lamp=heads[i];
    vec2 delta=trackWorld.xz-lamp.xy;
    float d=dot(delta,lamp.zw)-2.05;
    if(d < -7. || d > 25.) continue;
    float x=abs(dot(delta,vec2(lamp.w,-lamp.z)));
    if(d>0.){
     float width=.39+.183*d;
     float path=abs(x-.68-.026*d)/width;
     float spill=smoothstep(0.,1.75,d)*(1.-smoothstep(4.,24.,d));
     float intensity=(.78*exp(-2.*path*path)+.27*exp(-.52*path*path))*spill;
     shafts+=vec3(.64,.86,1.)*intensity*(1.68+.35*wetLane);
    }else if(d < -4.){
     float tail=abs(x-.65);
     shafts+=vec3(1.,.018,.009)*(.25+wetLane*.7)*exp(-tail*tail*3.)*(1.-smoothstep(4.,6.9,-d));
    }
   }
   diffuseColor.rgb*=baseNight+min(shafts,vec3(2.55));
   diffuseColor.rgb+=wetLane*pool*vec3(.02,.027,.044);
  }`)}}function A0(){return{active:{value:0},wet:{value:0},heads:{value:Array.from({length:6},()=>new rt)},count:{value:0}}}var E0=new WeakMap;function Tf(n,e){let t=E0.get(n);if(!t){if(!e)return;t=[],n.traverse(i=>{if(!i.isMesh||!i.material.emissive||!/_(beam|drl)$/.test(i.name))return;let s=i.material,r=s.clone();r.onBeforeCompile=s.onBeforeCompile,r.emissive.setHex(12903935),r.emissiveIntensity=i.name.endsWith("beam")?5:1.8,t.push({o:i,base:s,lit:r})}),E0.set(n,t)}for(let i of t)i.o.material=e?i.lit:i.base}function Ef(n,e,t,i){let[s,r]=e.userData.rig;e.color.setHex(t?13229823:16775401),e.intensity=t?.94-i*.24:1.97-i*1.56,s.color.setHex(t?8960255:14083583),s.intensity=t?.47:.87,r.intensity=t?.31:.75,n.environmentIntensity=t?.285-i*.04:.78-i*.18,n.background.setHex(t?330779:7963269),n.fog.color.setHex(t?1122362:8950425),n.fog.near=(t?35:72)-i*(t?8:30),n.fog.far=(t?124:166)-i*(t?47:62)}var Go=class{constructor(e){let t=new gt;for(let[s,r]of[["position",3],["lamp",3]])t.setAttribute(s,new Pt(new Float32Array(64*r),r).setUsage(pa));let i=new yn({transparent:!0,depthWrite:!1,blending:Mo,uniforms:{pixels:{value:0}},vertexShader:`attribute vec3 lamp; uniform float pixels; varying vec3 tint; varying float brightness;
   void main(){
    vec4 mv=modelViewMatrix*vec4(position,1.);
    gl_Position=projectionMatrix*mv;
    gl_PointSize=clamp(lamp.x*pixels/max(.1,-mv.z),1.,168.);
    tint=lamp.z>1.5?vec3(1.,.78,.45):lamp.z>.5?vec3(1.,.022,.008):vec3(.58,.82,1.);
    brightness=lamp.y*(1.-smoothstep(43.,102.,-mv.z));
   }`,fragmentShader:`varying vec3 tint; varying float brightness;
   void main(){
    vec2 d=gl_PointCoord-.5;
    float r2=dot(d,d);
    float bulb=1.-smoothstep(.018,.071,length(d*vec2(.74,1.34)));
    float glow=exp(-r2*18.)*.32+exp(-r2*99.)*.49;
    float flare=.31*exp(-d.y*d.y*2900.-d.x*d.x*17.);
    gl_FragColor=vec4(tint,brightness*min(1.45,glow+flare+1.3*bulb));
   }`});this.points=new Ki(t,i),this.points.frustumCulled=!1,this.points.visible=!1,this.points.renderOrder=4,e.add(this.points)}update(e,t,i,s,r,a,o,c){let l=this.points,h=l.geometry;if(l.visible=e,o.active.value=e?1:0,o.count.value=e?a.length:0,!e)return;o.wet.value=c,l.material.uniforms.pixels.value=r*.5*s.projectionMatrix.elements[5];let u=0,d=(f,g,v,m,p,S)=>{h.attributes.position.setXYZ(u,f,g,v),h.attributes.lamp.setXYZ(u++,m,p,S)};for(let f=0;f<a.length;f++){let g=a[f],v=t.point(g.s,g.x),m=v.dir+(g.kick||0)+Math.max(0,g.spin||0)*.028,p=Math.sin(m),S=Math.cos(m),b=s.position.x-v.x,x=s.position.z-v.z;o.heads.value[f].set(v.x,v.z,p,S);let M=sS[g.car===1&&g.skin?8:g.car],w=(p*b+S*x)/Math.max(1,Math.hypot(b,x));for(let T of[!0,!1]){let E=T?w:-w;if(E<-.12)continue;let y=T?0:3,_=M[y],R=M[y+2],L=M[y+1]+.045+v.slope*R,D=(.42+be(E)*.78)*(T?1:g.braking?1.18:.71);for(let k of[-1,1])d(v.x+k*_*S+R*p,v.h+L,v.z-k*_*p+R*S,T?1.56:g.braking?1.3:.97,D,T?0:1)}}for(let f=Math.floor((i-104)/40)*40+4;f<i+105;f+=40){let g=t.at(f),v=Math.cos(g.dir),m=Math.sin(g.dir);for(let p of[-1,1]){let S=p*(g.w+.6),b=g.x+v*S,x=g.z-m*S;Math.hypot(b-s.position.x,x-s.position.z)>23&&d(b,g.h+6.42,x,5.6,.88,p===1?2:0)}}h.setDrawRange(0,u),h.attributes.position.needsUpdate=h.attributes.lamp.needsUpdate=!0}};function R0(){let n=new ft,e=(u,d=.36,f=.75)=>new Mn({color:u,roughness:d,metalness:f}),t=u=>new Rt({color:u,toneMapped:!1}),i=(u,d,f)=>{let g=new ht(u,d);return g.position.y=f,n.add(g),g},s=(u,d,f,g,v)=>i(new Es(u,d,f,144,1,!0),v,g),r=(u,d,f,g)=>{let v=i(new sr(u-d,u,144),g,f);v.rotation.x=-Math.PI/2},a=t("#ffedc3"),o=e("#6b5946",.34,.78),c=e("#201f23",.31,.72);s(2.86,2.995,.167,-.088,c),s(2.874,2.894,.023,-.031,a),s(2.893,2.925,.038,-.063,o),s(2.985,3,.015,-.166,a),s(3,3,.036,-.191,c);let l=e("#afafaf",.53,.38);l.map=Fi(768,768,(u,d,f)=>{let g=u.createRadialGradient(d/2,f/2,0,d/2,f/2,d/2);g.addColorStop(0,"#575450"),g.addColorStop(.76,"#86837e"),g.addColorStop(1,"#b8ae96"),u.fillStyle=g,u.fillRect(0,0,d,f),u.lineWidth=.8;for(let v=1;v<384;v++)u.strokeStyle="rgba(0,0,0,"+(.03+.04*Math.sin(473*v))+")",u.beginPath(),u.arc(384,384,v,0,Math.PI*2),u.stroke()}),i(new sa(2.86,144),l,-.004).rotation.x=-Math.PI/2,r(2.86,.057,-.002,o),r(2.8,.015,-.002,a),r(2.728,.008,-.002,c);let h=Fi(256,256,u=>{let d=u.createRadialGradient(128,128,0,128,128,128);d.addColorStop(0,"#000"),d.addColorStop(.85,"#050301ee"),d.addColorStop(1,"#0a060300"),u.fillStyle=d,u.fillRect(0,0,256,256)});return i(new sa(3.48,96),new Rt({map:h,transparent:!0,depthWrite:!1}),-.211).rotation.x=-Math.PI/2,n}function rS(n){let e=n.geometry.attributes.position,t=[new hn,new hn],i=new N;for(let s=0;s<e.count;s++)i.fromBufferAttribute(e,s).multiply(n.scale).add(n.position),t[+(i.z>0)].expandByPoint(i);return t.map(s=>s.getCenter(new N))}function C0(n){if(n.userData.dragon)return u0(n);let e=n.children[0],t=[],i=[],s={value:0};n.traverse(a=>{(/^(body|wheel)_(rim|rubber)$/.test(a.name)||/^wheel_(chrome|hub)$/.test(a.name))&&t.push(a),/_(stop|brakelens)$/.test(a.name)&&(a.material=a.material.clone(),i.push(a.material))});let r=t.find(a=>a.name.endsWith("rubber"));if(r){let[a,o]=rS(r);for(let c of t){c.parent===e&&n.add(c);let l=v=>v.clone().sub(c.position).divide(c.scale),h=l(a),u=l(o),d=c.material.clone(),f=c.material.onBeforeCompile,g=new rt(h.y,h.z,u.y,u.z);d.customProgramCacheKey=()=>"gt-spinning-wheel",d.onBeforeCompile=v=>{f(v),v.uniforms.axle={value:g},v.uniforms.rotationAngle=s,v.vertexShader=`uniform vec4 axle; uniform float rotationAngle;
`+v.vertexShader.replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
      float cs=cos(rotationAngle), sn=sin(rotationAngle);
      mat2 rotationX=mat2(cs,sn,-sn,cs);
      objectNormal.yz=rotationX*objectNormal.yz;`).replace("#include <begin_vertex>",`#include <begin_vertex>
      vec2 axis=position.z>0.?axle.zw:axle.xy;
      transformed.yz=axis+rotationX*(transformed.yz-axis);`)},c.material=d}}return(a,o,c)=>{let l=a.load||0,h=c?.5:1;e.rotation.x=-l*.021*h,e.rotation.z=be(a.v*a.v*o.k/17,-1,1)*.024*h,e.position.y=-Math.abs(l)*.009,s.value=a.s/(r?be(r.position.y,.31,.4):.35)%(2*Math.PI);for(let u of i)u.emissive.setHex(16713490),u.emissiveIntensity=a.braking?4.1:.24}}var _h=class{constructor(e,t){let i=new gt,s=new Float32Array(420*6);i.setAttribute("position",new Pt(s,3).setUsage(pa)),this.streaks=new $i(i,new _i({transparent:!0,opacity:.22,color:13360879,depthWrite:!1,depthTest:!1,toneMapped:!1,fog:!1})),this.streaks.frustumCulled=!1,this.streaks.renderOrder=8,e.add(t),t.add(this.streaks);let r=new gt;for(let[o,c]of[["position",3],["amount",1],["radius",1]])r.setAttribute(o,new Pt(new Float32Array(360*c),c).setUsage(pa));let a=new yn({transparent:!0,depthWrite:!1,uniforms:{pixelScale:{value:1}},vertexShader:`attribute float amount,radius;
    varying float opacity;
    uniform float pixelScale;
    void main(){
     vec4 mv=modelViewMatrix*vec4(position,1.);
     gl_Position=projectionMatrix*mv;
     gl_PointSize=clamp(radius*pixelScale/max(.1,-mv.z),1.,144.);
     opacity=amount;
    }`,fragmentShader:`varying float opacity;
    void main(){
     vec2 d=gl_PointCoord-.5;
     float fog=max(0.,1.-4.*dot(d,d));
     gl_FragColor=vec4(.68,.78,.87,opacity*fog*fog);
     #include <colorspace_fragment>
    }`});this.cloud=new Ki(r,a),this.cloud.frustumCulled=!1,this.cloud.renderOrder=3,e.add(this.cloud),this.clock=0}update(e,t,i,s,r,a,o,c){let l=be((e.rain-.02)/.98),h=be((e.wet-.045)/.74),u=this.streaks,d=this.cloud;u.visible=l>.004,d.visible=h>0,this.clock+=Math.min(.075,o)*(e.impact?.25:1);let f=this.clock;if(u.visible){let b=Math.ceil((s?160:410)*(r?.5:1)*Math.pow(l,.73)),x=u.geometry,M=2*Math.tan(i.fov*Math.PI/360),w=M*i.aspect,T=x.attributes.position;for(let E=0;E<b;E++){let y=E%11/11,_=.6+y*2.1,R=f*(1.45+y*1.4)*(r?.6:1),L=((E*.75487766+1-R*.12%1)%1-.5)*1.1,D=(.5-(E*.61803399+R)%1)*1.14,k=(.014+y*.039)*(.74+l*.54);T.setXYZ(E*2,L*w*_,D*M*_,-_),T.setXYZ(E*2+1,L*w*_-k*M*_*.19,(D-k)*M*_,-_)}T.needsUpdate=!0,x.setDrawRange(0,b),u.material.opacity=.16+.19*l}if(!d.visible)return;let g=d.geometry,{position:v,amount:m,radius:p}=g.attributes;d.material.uniforms.pixelScale.value=c*.5*i.projectionMatrix.elements[5];let S=0;for(let b of a){let x=h*be((b.v-3)/43);if(x<.015)continue;let M=s?24:60;for(let w=0;w<M;w++){let T=(w*.618034+f*(1.8+w%3*.32)+b.id*.42)%1,E=w%2?1:-1,y=Math.sin(23.13*w+8.1*T),_=1.8+T*(1.6+Math.min(10,b.v*.17)),R=t.point(b.s-_,b.x+E*(.73+T*(.44+y*.87))),L=.09+T*(.49+w%7*.18)*x;v.setXYZ(S,R.x,R.h+L,R.z),p.setX(S,.3+T*(1.2+1.45*x)),m.setX(S,(s?.44:.26)*x*(1-T)*(.6+.4*(w%4)/3)),S++}}g.setDrawRange(0,S),v.needsUpdate=m.needsUpdate=p.needsUpdate=!0}};function P0(n){let e={value:0};return n.onBeforeCompile=t=>{t.uniforms.moisture=e,t.fragmentShader=`uniform float moisture;
`+t.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
   float crossRoad=vMapUv.x,run=vMapUv.y;
   float wetNoise=.5+.25*sin(run*4.8+sin(crossRoad*17.))+.25*sin(run*2.1-crossRoad*23.);
   float path=abs(crossRoad-.5);
   float glaze=smoothstep(.45,.89,wetNoise+sampledDiffuseColor.r*.25);
   float streak=smoothstep(.0,.07,abs(path-.094));
   vec3 reflected=vec3(.15,.20,.25)*(.43+.48*glaze+.16*streak);
   diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*.38+reflected*.55,moisture);
   `)},e}var{sin:Rf,cos:I0,PI:aS}=Math,L0=new Rt({vertexColors:!0,side:kt,toneMapped:!1});function D0(n){n.fragmentShader=n.fragmentShader.replace("#include <clipping_planes_fragment>",`#include <clipping_planes_fragment>
if(gl_FragCoord.w > 0.044) discard;`)}L0.onBeforeCompile=D0;var Af=new Map;function oS(n,e,t,i,s){let r=t+"-"+i;if(!Af.has(r)){let o=Fi(512,80,(l,h,u)=>{l.fillStyle="#121520",l.fillRect(0,0,h,u),l.fillStyle=i,l.fillRect(0,0,135,u),l.fillRect(492,0,20,u),l.fillStyle="#fff",l.textAlign="center",l.font="italic 900 76px Arial",l.fillText(t,66,68),l.font="italic 900 39px Arial",l.fillText(s?"CHU GT  /  BOX":"GT  /  PIT LANE",315,55)}),c=new Rt({map:o,toneMapped:!1});c.onBeforeCompile=D0,Af.set(r,c)}let a=new ht(new un(7.24,1.14),Af.get(r));a.position.set(e.x+12.51*I0(e.dir),e.h+4.06,e.z-12.51*Rf(e.dir)),a.rotation.y=e.dir-aS/2,n.add(a)}var cS=[[0,1,5,4,.8],[1,3,7,5,.52],[3,2,6,7,.61],[2,0,4,6,.92],[4,5,7,6,1],[0,2,3,1,.42]],Tr=new De,lS=["#ec2516","#2664c1","#085961","#9c2127","#405077","#a6530d"];function F0(n,e,t,i=0,s=!1){let r=[],a=[],o=[],c,l,h;function u(S){c=S,l=I0(c.dir),h=Rf(c.dir)}function d(S,b,x,M,w,T,E,y=1){let _=[];for(let R=0;R<8;R++){let L=R>=4,D=L?y:1,k=S+(R&1?.5:-.5)*M*D,O=x+(R&2?.5:-.5)*T*D;_.push([c.x+l*k+h*O,c.h+b+(L?w:0)+O*c.slope,c.z-h*k+l*O])}Tr.set(E),s&&E!==16776936&&E!==14479359&&E!==16702371&&(Tr.r*=.105,Tr.g*=.172,Tr.b*=.295);for(let[R,L,D,k,O]of cS){let z=r.length/3;for(let K of[R,L,D,k])r.push(..._[K]),a.push(Tr.r*O,Tr.g*O,Tr.b*O);o.push(z,z+1,z+2,z,z+2,z+3)}}let f=13357785,g=4344149,v=1383464;function m(S){let b=lS[S],x=i&1<<S+6?96:i&1<<S?80:S?12+8*S:61;d(14.95,.018,0,6.1,.045,14,10659501),d(18.3,0,0,2.3,4.4,14,g),d(16.2,.07,0,1,3.6,13.9,v);for(let M of[-6.74,6.74])d(14.6,0,M,3.5,3.7,.5,f),d(12.8,.12,M,.16,3.32,.34,b),d(14.1,.1,M*.81,1.8,1.31,1.15,b),d(14.1,1.41,M*.81,1.9,.09,1.24,v);d(15.8,3.45,0,6.4,1.18,13.99,b),d(15.83,4.66,0,6.9,.21,14,f),d(13.01,3.36,0,.4,.085,10,16776936);for(let M=0;M<3;M++)d(13.09,3.27-M*.107,0,.26,.094,12.8,7371400);if(S!==0)d(13.24,.08,0,.13,2.93,12.8,6845575);else{for(let M of[-3.9,3.9]){d(15.15,0,M,1.17,1.97,1.44,12394523);for(let w=0;w<3;w++)d(14.52,.4+w*.56,M,.06,.055,1.3,f)}d(15.68,1.1,0,.1,1.5,4.9,2505044),d(15.6,2.02,0,.08,.12,4.88,4381360)}d(16.9,4.86,0,4.85,2.55,13.98,3426388);for(let M=-6;M<=6;M+=3)d(14.43,4.88,M,.18,2.6,.15,g);d(16.5,7.39,0,6.04,.23,13.99,f);for(let M of[-3.7,3.7])d(10.62,.047,M,3.17,.018,.17,16767824);d(12.11,.046,0,.16,.02,7.51,16767824),d(9.11,.042,0,.14,.016,13.92,16250606),S===0&&d(12.36,.04,0,.31,.019,10,15675935),oS(n,c,x,b,S===0)}for(let S=0;S<6;S++){let b=Math.ceil((t+48+S*14)/e.L)*e.L-48-S*14;b>=t&&b<t+80&&(u(e.at(b)),m(S))}for(let S=0;S<10;S++){let b=t+4+8*S,x=jt(b+e.L/2,e.L)-e.L/2;u(e.at(b));let M=Math.floor(jt(b,e.L)/8),w=Math.abs(Rf(M*3.27)),T=(e.id?11.5:6.15)+c.w-4.6;if(s&&S%5===0)for(let y of[-1,1]){let _=y*(T+.46+(y>0&&x>-275&&x<190?6.3:0)),R=y*(c.w+.6);d(_,0,0,.15,6.77,.15,7703720),d((R+_)/2,6.58,0,Math.abs(_-R)+.2,.17,.17,9741248),d(R,6.5,0,.93,.16,1.66,4476769),d(R,6.37,0,.88,.13,1.57,y>0?16702371:14479359)}if(x>-285&&x<206&&(x>-198&&x<97&&(d(7.04,.022,0,.13,.015,7.99,16777215),(x<-130||x>-36)&&d(11.94,.024,0,.11,.02,5.9,16768102)),x<0||x>158)||Math.abs(c.k)>.029)continue;let E=T+(x>=0&&x<182?7.25:.65);if(!e.id){for(let y of[1.42,2.41,3.13])d(E,y,0,.054,.046,8,6713981);for(let y of[-3.8,0,3.8])d(E,0,y,.085,3.22,.092,5266532);M%5===0&&(d(E+.2,0,0,.15,7.2,.15,g),d(E-.62,7.05,0,1.9,.13,.2,g),d(E-1.46,6.96,0,1.1,.12,.41,16773326))}if(x>0&&x<156||M%64<7&&Math.abs(c.k)<.009){for(let y=0;y<5;y++){let _=E+1.15+y*1.05,R=1.06+y*.63;d(_,0,0,1.09,R,7.99,6910848);for(let L=0;L<8;L++){let D=(M*9+y*13+L*17)%11;D===4||D===8||(d(_,R,L-3.45,.47,.64,.49,[15133162,14958894,4414586,3487816,16757064][D%5],.75),d(_,R+.64,L-3.45,.29,.27,.25,D%2?12819065:2697778,.85))}}d(E+6,0,3.8,.2,6.79,.2,g),s&&d(E+.74,6.41,0,.132,.097,6.95,16776936),d(E+3.1,6.64,0,6.98,.26,8.05,f),d(E-.38,6.4,0,.14,.3,8.05,e.id===2?13375024:e.id?1605760:13446952)}else if(e.id===2)for(let y of[-1,1]){let _=(T+1.18)*y;for(let D of[1.25,1.61,1.97])d(_,D,0,.13,.16,8.08,12634322);for(let D of[-3.75,.15])d(_+.12*y,0,D,.16,2.15,.16,g);M%6===0&&(d(_,1.95,0,.12,3.85,.12,g),d(_,3.99,.91,.063,1.27,1.95,16052972),d(_,4.27,.91,.083,.69,.69,12978736,.77));let R=(E+5+w*5)*y;d(R+y*2,-2.1,0,14,2.9+w*2,11,6454872,.72);let L=3.4+4*w;d(R,.1,0,.37,L,.37,4798514);for(let D=0;D<3;D++)d(R,1.25+L*(.2*D),0,4.1-.88*D,L*.77,4.1-.88*D,[2315075,3368527,4486234][D],.05)}else if(!e.id&&Math.abs(c.k)<.019){let y=E+4+w*5,_=3+M%6,R=[13352872,12699591,9874351,11906215];d(y+3,-.42,0,6,3.02*_,7.85,R[M%4]);for(let L=0;L<_;L++){if(d(y-.07,.6+L*3,0,.15,1.51,7,4413287),s)for(let D of[-3,-1,1,3]){let k=Math.abs(Math.sin(M*11+D*34+L*27));k>.79&&d(y-.16,.69+L*3,D,.04,1.27,1.58,k>.91?16702371:14479359)}d(y-.31,2.18+L*3,0,.67,.15,7.45,14934223);for(let D of[-2,0,2])d(y-.19,.59+L*3,D,.09,1.54,.11,f)}}else{let y=[4546358,5599548,7243331,3624756],_=E+2.9+5*w,R=3+w*3;e.id&&d(_+3,-1.4,0,12,2.1+w*1.2,10,8292432,.54),d(_,0,0,.61,R,.61,6245696,.52),d(_,R-.95,0,5.45,2.8+w,5.43,y[M%4],.55),d(_+.4,R+.65,1.5,3.65,2.71,3.96,y[(M+1)%4],.47),d(E+1,-.28,0,2,2.03,5.9,y[(M+2)%4],.67),M%4===0&&(d(T-2.1,0,0,.14,1.15,.16,16777215),d(T-2.1,.8,0,.155,.21,.19,15021337))}}if(!o.length)return;let p=new gt;p.setAttribute("position",new Qe(r,3)),p.setAttribute("color",new Qe(a,3)),p.setIndex(o),n.add(new ht(p,L0))}var Cf=n=>Math.atan2(Math.sin(n),Math.cos(n)),yh=class{constructor(){this.ready=!1,this.rate=0}sample(e,t,i,s,r,a,o,c=0){let l=be(r,0,.075),h=e.point(t,i),u=be(Math.log2(a)/4),d=be(16+s*.32+u*22,18,58),f=e.at(t-d*.8),g=e.at(t+d*1.2),v=Math.atan2(g.x-f.x,g.z-f.z)-.965,m=be(Math.abs(Cf(g.dir-f.dir))/1.8);this.ready||(this.velocity=s,this.push=0,this.yaw=v,this.wide=u,this.bend=m,this.ready=!0,this.off=i);let p=Cf(v-this.yaw),S=at(1.18,.59,u),b=at(.24,.58,u),x=be(p/b,-S,S);this.rate+=be((x-this.rate)*(1-Math.exp(-l/.17)),-3.8*l,3.8*l),this.yaw=Cf(this.yaw+this.rate*l),this.wide=at(this.wide,u,1-Math.exp(-1.8*l)),this.bend=at(this.bend,m,1-Math.exp(-2.1*l)),this.off=at(this.off,i,1-Math.exp(-5*l)),this.velocity=at(this.velocity,s,1-Math.exp(-3.3*l)),this.push=at(this.push,c*(1-u*.84),1-Math.exp(-5.75*l));let M=be((this.velocity-s)*.16,-.66,.74)-this.push*.39,w=e.point(t+M,at(this.off,i,.66)),T=[w.x,h.h+.64,w.z],E=26.5,y=7.95+this.wide*4.2+this.bend*2.1,_=[w.x+E*Math.sin(this.yaw),T[1]+y,w.z+E*Math.cos(this.yaw)],R=Math.max(8.6,16.65/o)+this.bend*.88+this.wide*1.68+be(this.velocity/78)*1.04+this.push*.28;return{eye:_,target:T,fov:Math.atan(R/(Math.hypot(E,y)*2))*360/Math.PI}}};var{sin:Ho,cos:Vo}=Math;function Mh(n,e){n.environmentRotation.y=3.93,n.environmentIntensity=e?.78:.84;let t=new As(16775401,e?1.93:1.44),i=new As(14083583,e?.87:1.69);t.position.set(-4,7,4),i.position.set(2,4,-4);let s=new go(14412543,8816020,e?.75:.32);return n.add(t,i,s),t.userData.rig=[i,s],t}var Qn=(n,e=null)=>new Rt({color:n,map:e,toneMapped:!1,side:kt});function If(n){return n.wrapS=n.wrapT=jn,n}function hS(){return If(Fi(512,512,(n,e,t)=>{let i=n.createImageData(e,t);for(let s=0;s<e*t;s++){let r=s%e/e,a=Math.pow(Math.cos(r*16),8),o=84+Math.random()*24+Math.sin(r*16)*1.7+Math.random()*4-a*3;r>.28&&r<.72&&(o-=Math.abs(Math.cos(r*53))*5),i.data.set([o,o+2,o+6,255],s*4)}n.putImageData(i,0,0);for(let s=0;s<240;s++){let r=e*(.23+.54*Math.random());n.strokeStyle="rgba(17,15,19,.114)",n.lineWidth=.5+3*Math.random();let a=t*Math.random();n.beginPath(),n.moveTo(r,a),n.lineTo(r+(Math.random()-.5)*8,a+Math.random()*70),n.stroke()}}))}function k0(n,e){return If(Fi(32,128,(t,i,s)=>{t.fillStyle=n,t.fillRect(0,0,i,s),t.fillStyle=e,t.fillRect(0,0,i,s/2)}))}function uS(n){return If(Fi(1024,80,(e,t,i)=>{e.fillStyle=n?"#0f242c":"#182132",e.fillRect(0,0,t,i),e.fillStyle=n===2?"#ba1737":n?"#168386":"#ea482e",e.fillRect(t/2,0,t,i),e.fillStyle="#f3f5f9",e.font="italic 900 52px Arial",e.textAlign="center",e.fillText("CHU   /   GT SERIES",t*.25,60),e.fillText(n===2?"FUJI SPEEDWAY":n?"MOUNT PANORAMA":"MACAU  /  GUIA",t*.75,60,480)}))}function dS(n,e){let t=new ft,i=Qn(16777215,hS()),s=Qn(10921898,i.map),r=Qn(15461348),a=Qn(11053482),o=Qn(16777215,k0("#e5e5df",n.id?"#e34639":"#d12f25")),c=Qn(16777215,k0("#24272d",n.id?"#eeeeed":"#fed333")),l=Qn(16777215,uS(n.id)),h=P0(i);wf(i,e),wf(s,e);let u=Qn(n.id===2?5273443:n.id?7964247:6713467),d=Qn(n.id===2?8752265:n.id?10130797:4409424),f=Qn(6316906),g=new ft;t.add(g);let v=[r,a,o,c,l,u,d,f].map(x=>[x,x.color.clone()]),m=new Map,p=-1,S=!1;function b(x,M=g){let w=new ft,T=[],E=x*80;for(let _=0;_<=40;_++){let R=E+2*_,L=n.at(R),D=jt(R+n.L/2,n.L)-n.L/2;L.pit=be(Math.min((D+275)/75,(190-D)/80)),L.s=R,L.wall=(n.id?11.5:6.15)+L.w-4.6,L.p=6.3*L.pit+L.w,T.push(L)}function y(_,R,L,D,k,O=10,z=1){let K=[],V=[],ee=[];T.forEach((fe,Fe)=>{let ze=(Ne,j,te)=>{let Se=typeof Ne=="function"?Ne(fe):Ne;K.push(fe.x+Se*Vo(fe.dir),fe.h+j,fe.z-Se*Ho(fe.dir)),_===l?V.push(fe.s/O,te):V.push(te*z,fe.s/O)};ze(R,L,0),ze(D,k,1);let $e=Fe*2;Fe>0&&ee.push($e-2,$e,$e+1,$e+1,$e-1,$e-2)});let se=new gt;se.setAttribute("position",new Qe(K,3)),se.setAttribute("uv",new Qe(V,2)),se.setIndex(ee),w.add(new ht(se,_))}y(i,_=>-_.w,0,_=>_.w,0,13),y(s,_=>_.w,0,_=>_.p,0,13);for(let _ of[-1,1]){let R=k=>_<0?-k.w:k.p,L=k=>_*k.wall+(_>0?6.3*k.pit:0);y(r,k=>_*(k.w-.27),.009,k=>_*(k.w-.117),.009),y(o,R,.024,k=>R(k)+_*.58,.06,6),y(u,k=>R(k)+_*.56,0,L,0),y(d,L,-.05,55*_,-1.8),y(u,55*_,-1.8,_*160,-15),y(a,L,0,L,1.12),y(c,k=>L(k)-_*.015,.04,k=>L(k)-_*.015,.29,4);let D=k=>L(k)+_*.23;if(y(r,L,1.12,D,1.12),y(f,D,-.16,D,1.12),x%3!==0){let k=O=>L(O)-_*.028;y(l,k,.31,k,1.09,_*15)}}for(let _=Math.ceil(E/n.L);_*n.L<E+80;_++){let R=n.at(_*n.L),L=new ht(new un(2*R.w,.65),r);L.rotation.order="YXZ",L.rotation.set(-Math.PI/2,R.dir,0),L.position.set(R.x,R.h+.022,R.z),w.add(L)}return F0(w,n,E,p,S),M.add(w),w}return{root:t,still(x,M){let w=Math.floor(M/80),T=[w-1,w,w+1].map(E=>b(E,x));return()=>{for(let E of T)for(let y of E.children)y.geometry.dispose()}},update(x,M,w,T){if(w!==p||T!==S){S=T;for(let[y,_]of v)if(y.color.copy(_),S){let R=y===l||y===o||y===r||y===c?.34:y===a?.2:.095;y.color.multiply(new De(R*.73,R,R*1.55))}p=w;for(let[y,_]of m){g.remove(_);for(let R of _.children)R.geometry.dispose()}m.clear()}let E=Math.floor(x/80);for(let[y,_]of m)if(Math.abs(y-E)>2){g.remove(_);for(let R of _.children)R.geometry.dispose();m.delete(y)}for(let y=E-2;y<=E+2;y++)m.has(y)||m.set(y,b(y));h.value=be(M*1.28),i.color.setRGB(1-.6*M,1-.51*M,1-.36*M)}}}var Pf=new WeakMap;function fS(n,e,t,i){if(Pf.has(n))return Pf.get(n);let s=Math.hypot(e,t-i),r=(t-i)/s,a=e/s,o=0,c=0,l=0;n.updateMatrixWorld(!0);let h=new N;n.traverseVisible(d=>{if(!d.isMesh||d.renderOrder<0)return;let f=d.geometry.attributes.position;for(let g=0;g<f.count;g++){h.fromBufferAttribute(f,g).applyMatrix4(d.matrixWorld);let v=Math.sqrt(h.x*h.x+h.z*h.z),m=h.y-i,p=s-m*r;o=Math.max(o,(m*a+v*r)/(p+v*a)),c=Math.max(c,(v*r-m*a)/(p-v*a)),l=Math.max(l,v/Math.sqrt(p*p-v*v*a*a))}});let u={top:o,bottom:c,halfWidth:l};return Pf.set(n,u),u}var Sh=class{constructor(e){this.canvas=e,this.stage=new Ss,this.tv=new Ss,this.render=new Zl({canvas:e,antialias:!0,alpha:!0,powerPreference:"high-performance"}),this.render.toneMapping=hl,this.render.toneMappingExposure=1.055;let t=new ph().parse(Mf(2)),i=new ws(t.data,t.width,t.height,wn,t.type);i.flipY=!0,i.colorSpace=qt,i.mapping=ca,i.needsUpdate=!0,this.tv.environment=this.stage.environment=i,this.key=Mh(this.tv,!0),Mh(this.stage,!1),this.cam=new Vt(26,1,.12,400),this.tv.background=new De(7963269),this.tv.fog=new $a(8950425,64,150),this.lights=A0(),this.lightSpill=new Go(this.tv),this.weatherFX=new _h(this.tv,this.cam),this.reduced=matchMedia("(prefers-reduced-motion: reduce)").matches,this.zoom={car:1,track:1},this.wanted={...this.zoom},this.tracks=[],this.vehicles=[],this.templates=[],this.copies=new Map,this.loading=[],this.low=!1,this.featured=[],this.plinth=R0(),this.plinth.visible=!1,this.stage.add(this.plinth),this.spinOn=!0,this.holdUntil=0;let s;e.onpointerdown=r=>{this.live||(this.holdUntil=1/0,e.setPointerCapture(r.pointerId),s=[r.clientX,this.angle])},e.onpointermove=r=>{s&&(this.angle=s[1]-(r.clientX-s[0])*.009,this.draw())},e.onlostpointercapture=()=>{s=null,this.holdUntil=performance.now()+3200},new ResizeObserver(()=>this.draw()).observe(e)}turn(e){if(!this.inGallery||!this.spinOn||!this.model||this.peek||this.live||e<this.holdUntil||!this.canvas.isConnected)return;let t=e-(this.lastTurn||0);t<(this.low?48:31)||(this.angle+=195e-6*Math.min(70,t),this.lastTurn=e,this.draw())}zoomBy(e,t=!1){let i=this.live||this.peek,s=i?"track":"car";if(this.wanted[s]=t?1:be(this.wanted[s]*e,i?.72:.78,i?1.52:1.095),this.tween)return;let r=()=>{let a=!1;for(let o of["car","track"])this.zoom[o]=at(this.zoom[o],this.wanted[o],this.reduced?1:.3),Math.abs(this.wanted[o]-this.zoom[o])<.002?this.zoom[o]=this.wanted[o]:a=!0;this.draw(),this.tween=a?requestAnimationFrame(r):0};r()}async show(e,t,i,s,r=0){if(!e)return;let a=nc(t,r),o=!!e.closest(".bay");(i||this.live||this.baseCar!==t||o!==this.inGallery)&&(this.angle=.915),this.inGallery=o,this.holdUntil=performance.now()+1100,this.baseCar=t,this.peek=null,this.live=i,this.low=s,e.prepend(this.canvas);let c=this.epoch=Symbol();if(this.index=a,i&&!s&&!this.featured[a]&&ki(t,!1,r).then(l=>{let h=l.clone();for(let u of[...h.children])u.name==="race-number"&&h.remove(u);this.featured[a]=h,h.visible=!1,this.tv.add(h),this.live&&this.r&&this.race(this.r)}).catch(()=>{}),!i){this.r=null,this.model&&this.stage.remove(this.model),this.model=null;let l;try{l=await ki(t,!1,r)}catch(h){if(this.epoch!==c)return;console.error(h),e.querySelector(".loader").textContent=r?"\u6D82\u88C5\u52A0\u8F7D\u5931\u8D25\uFF0C\u70B9\u540C\u6B3E\u91CD\u8BD5":"\u52A0\u8F7D\u5931\u8D25\uFF0C\u8BF7\u91CD\u65B0\u6253\u5F00\u6E38\u620F";return}if(this.epoch!==c)return;this.model=l,this.stage.add(l),e.classList.add("ready"),this.draw()}}size(){let{clientWidth:e,clientHeight:t}=this.canvas;if(!e||!t)return!1;let i=Math.min(this.live?this.low?.85:1.42:2,devicePixelRatio*(this.live?1:1.35),(this.live?this.low?760:1410:1950)/e);return(this.w!==e||this.h!==t||this.pixel!==i)&&(this.w=e,this.h=t,this.pixel=i,this.render.setPixelRatio(i),this.render.setSize(e,t,!1),this.cam.aspect=e/t),!0}draw(){let e=this.cam;if(this.live){this.r&&this.race(this.r);return}if(this.peek){this.tour??={field:[],t:0,wet:0,rain:0},this.tour.track=this.peek.c.id,this.race(this.tour,0,1);return}if(!this.model||!this.size())return;let t=this.inGallery&&!this.forCard,i=t?10.8:8.16,s=t?2.94:2.56,r=.62;this.plinth.visible=t;let a=Math.max(2.56,5.97/e.aspect)/this.zoom.car,o=0;if(t){let{top:c,bottom:l,halfWidth:h}=fS(this.model,i,s,r),u=Math.max(l,.193),d=Math.max(c,.102),f=Math.max(d+u,2*Math.max(h,.29)/e.aspect)*1.023*1.095/this.zoom.car;a=i*f,o=(d-u)/f}e.fov=Math.atan(a/(i*2))*360/Math.PI,e.position.set(i*Ho(this.angle),s,i*Vo(this.angle)),e.lookAt(0,r,0),e.updateProjectionMatrix(),o&&(e.projectionMatrix.elements[9]=o,e.projectionMatrixInverse.copy(e.projectionMatrix).invert()),e.updateMatrixWorld(),this.render.render(this.stage,e)}async parking(e,t,i){this.parked??={};let s=nc(e,t);if(!this.parked[s]){let r=await ki(e,!0,t);if(!i.isConnected||this.live)return;let a=new Ss;Mh(a,!1),a.environment=this.stage.environment;let o=r.clone();o.visible=!0,a.add(o);let c=new Vt(12,2.12,.1,50);c.position.set(6.95,1.94,8.45),c.lookAt(0,.63,0);let l=this.canvas;if(!this.size())return;this.render.setSize(400,189,!1),this.render.render(a,c),this.parked[s]=l.toDataURL("image/png"),this.w=0,this.draw()}if(i.isConnected){let r=new Image;r.src=this.parked[s],r.alt="",i.prepend(r)}}thumbnail(){if(this.live||!this.model)return"";if(this.cards??=[],this.cards[this.index])return this.cards[this.index];let e=this.angle,t=this.zoom.car;this.forCard=!0,this.zoom.car=1,this.angle=.915,this.draw();let i=document.createElement("canvas");i.width=476,i.height=208;let s=this.canvas,r=s.width,a=s.height,o=Math.min(r/5.97,a/2.56),c=5.97*o,l=2.56*o;return i.getContext("2d").drawImage(s,(r-c)/2,(a-l)/2,c,l,0,0,i.width,i.height),this.angle=e,this.zoom.car=t,this.forCard=!1,this.draw(),this.cards[this.index]=i.toDataURL("image/png")}async snapshot(e,t,i){let[s,r]=t.pair,a=ot[e.track],o=await Promise.all(t.pair.map(v=>ki(v.car,!0,v.skin)));if(!i.isConnected||e!==this.r||!this.live||!this.size())return;let c=new Ss;c.background=this.tv.background.clone(),c.environment=this.tv.environment,c.fog=this.tv.fog.clone();let l=!!e.night&&!e.online;Ef(c,Mh(c,!0),l,e.rain);let h=l?new Go(c):null,u=s.s+(jt(r.s-s.s+a.L/2,a.L)-a.L/2)*.5,d=a.point(u,(s.x+r.x)/2),f=this.tracks[a.id].still(c,u),g=[];try{o.forEach((R,L)=>{let D=R.clone(),k=t.pair[L],O=a.point(k.s,k.x);if(R.labels&&D.remove(D.children[R.children.indexOf(R.labels)]),!D.userData.dragon&&!D.userData.turner){let z=new ft;gh(z,k.car,Kt(k)),g.push(z),D.add(z)}D.visible=!0,D.position.set(O.x,O.h+.02,O.z),D.rotation.order="YXZ",D.rotation.set(-Math.atan(O.slope),O.dir+k.kick,0),Tf(D,l),c.add(D)});let v=[];for(let R=0;R<22;R++){let L=d.dir+Math.PI+(R%7-3)*.31,D=.33+R*17%11*.12;v.push(d.x,d.h+.33,d.z,d.x+D*Ho(L),d.h+.42+R%8*.145,d.z+D*Vo(L))}let m=new gt;m.setAttribute("position",new Qe(v,3));let p=new $i(m,new _i({color:16763744,toneMapped:!1}));g.push(p),c.add(p);let S=this.canvas,b=S.width/S.height,x=i.width/i.height,M=d.dir-(t.side?.68:1.17),w=t.side?15:10,T=Math.max(1,x/b)*(t.side?5.7:6.46),E=new Vt(360/Math.PI*Math.atan(T/(2*Math.hypot(26,w))),b,.15,182);E.position.set(d.x+26*Ho(M),d.h+w+.5,d.z+26*Vo(M)),E.lookAt(d.x,d.h+.51,d.z),h?.update(!0,a,u,E,S.height,t.pair,this.lights,e.wet),this.render.render(c,E);let y=Math.min(S.width,S.height*x),_=y/x;i.getContext("2d").drawImage(S,(S.width-y)/2,(S.height-_)/2,y,_,0,0,i.width,i.height)}finally{h&&(h.points.geometry.dispose(),h.points.material.dispose(),this.lightSpill.update(!0,a,this.peek?.s??e.field[0].s,this.cam,this.canvas.height,this.litField||[],this.lights,e.wet)),this.render.render(this.tv,this.cam),f(),g.forEach(v=>v.traverse(m=>{m.geometry?.dispose(),m.material?.map?.dispose(),m.material?.dispose()}))}}contact(e,t,i,s){let r=e.impact;if(this.sparks&&(this.sparks.visible=!1),!r||r.pre>0)return;if(!this.sparks){this.sparks=new ft,this.tv.add(this.sparks);let u=new Zi(1,5,4),d=Qn(16755751),f=Qn(16776146);for(let g=0;g<28;g++){let v=new ht(u,g%3?d:f);this.sparks.add(v)}}let a=Math.max(0,e.t-r.t+s-.05),o=t[r.a],c=t[r.b],l=i.point(o.s+jt(c.s-o.s+i.L/2,i.L)-i.L/2,c.x),h=i.point(o.s,o.x);this.sparks.position.set((l.x+h.x)/2,(l.h+h.h)/2+.39,(l.z+h.z)/2),this.sparks.rotation.y=l.dir,this.sparks.visible=a<.47,this.sparks.children.forEach((u,d)=>{let f=d*2.4;u.position.set(Math.cos(f)*a*3.9,a*(1+d%8*.75)-12*a*a,-a*(d%6)*1.96),u.scale.setScalar(.044*(1-a/.47)),u.scale.z*=3.7,u.rotation.y=Math.cos(f)*.6})}race(e,t=this.sub||0,i=this.rate||4){if(!this.size())return;let s=performance.now(),r=this.r===e&&(this.lastT!==e.t||this.sub!==t||this.lastStop!==e.red?.time||this.lastLight!==e.lights||this.lastPre!==e.impact?.pre)?(s-this.frameAt)*.001:0;this.r!==e&&(this.follow=new yh,t=0),this.lastStop=e.red?.time,this.lastLight=e.lights,this.lastPre=e.impact?.pre,this.r=e,this.sub=t,this.rate=i,this.lastT=e.t,this.frameAt=s;let a=Ng(e,t),c=e.online&&(a[0].dnf||a[0].finish)&&e.order.map(b=>a[b]).find(b=>!b.finish&&!b.dnf)||a[0],l=ot[e.track],h=this.cam,u=this.peek&&!e.red,d=e.red?.time>=.8,f=[],g=u?this.peek.s:c.s,v=!!e.night&&!e.online,m=new Map;for(let b of this.copies.values())b.visible=!1;if(!this.tracks[l.id]){let b=this.tracks[l.id]=dS(l,this.lights);this.tv.add(b.root)}this.tracks.forEach((b,x)=>b.root.visible=l.id===x),this.tracks[l.id].update(g,e.wet,a.reduce((b,x)=>Kt(x)===96?b|1<<6+(x.gridId??x.id):x.car===1&&x.skin?b|1<<(x.gridId??x.id):b,0),v),this.vehicles.forEach(b=>b.visible=!1),this.featured.forEach(b=>b.visible=!1);for(let b of a){let x=jt(b.s-g+l.L/2,l.L)-l.L/2;if(Math.abs(x)>(this.low?72:118)||b.dnf||b.finish)continue;let M=nc(b.car,b.skin),w=!b.id&&!this.low&&this.featured[M]||this.vehicles[M];if(!w){this.loading[M]||(this.loading[M]=ki(b.car,!0,b.skin).catch(y=>{if(M<8)throw y;return ki(b.car,!0).then(_=>_.clone())}).then(y=>{this.templates[M]=y;let _=this.vehicles[M]=y.clone();_.visible=!1,this.tv.add(_),this.live&&this.r&&this.race(this.r)}).catch(y=>{console.warn("\u8F66\u8F86\u52A0\u8F7D\u5931\u8D25",y),setTimeout(()=>{this.loading[M]=null},5e3)}));continue}let T=m.get(w)||0;if(m.set(w,T+1),T&&w===this.vehicles[M]){let y=M+":"+T;if(!this.copies.has(y)){let _=this.templates[M].clone();this.copies.set(y,_),this.tv.add(_)}w=this.copies.get(y)}if(!w.userData.dragon&&!w.userData.turner&&w.no!==Kt(b)){if(w.labels){for(let _ of w.labels.children)_.geometry.dispose(),_.material.map.dispose(),_.material.dispose();w.remove(w.labels)}let y=w.labels=new ft;w.add(y),gh(y,b.car,Kt(b)),w.no=Kt(b)}let E=l.point(b.s,b.x);f.push(b),w.drive??=C0(w),w.drive(b,E,this.reduced),Tf(w,v),w.visible=!0,w.position.set(E.x,E.h+.019,E.z),w.rotation.order="YXZ",w.rotation.set(-Math.atan(E.slope),E.dir+Math.max(0,b.spin)*.028+(b.kick||0),0)}let p,S;if(u||d){let b=l.point(g,d?c.x:0),x=d?b.dir-1.88:b.dir-1.38,M=d?10:15.6;h.position.set(b.x+26*Ho(x),b.h+M+.6,b.z+26*Vo(x)),h.lookAt(b.x,b.h+.6,b.z),p=d?Math.max(12,31/h.aspect):Math.max(19,37/h.aspect),S=Math.hypot(26,M)}else{let b=this.follow.sample(l,c.s,c.x,c.v,r,i,h.aspect,this.reduced?0:c.load);h.position.set(...b.eye),h.lookAt(...b.target),S=1,p=2*Math.tan(b.fov*Math.PI/360)}h.fov=Math.atan(p/(2*S*(d?1:this.zoom.track)))*360/Math.PI,h.updateProjectionMatrix(),this.weatherFX.update(e,l,h,this.low,this.reduced,f,r,this.canvas.height),this.contact(e,a,l,t),Ef(this.tv,this.key,v,e.rain),this.litField=f,this.lightSpill.update(v,l,g,h,this.canvas.height,f,this.lights,e.wet),this.render.render(this.tv,h)}};function wh(n,e){if(typeof n!="string"||n.length>3e6)throw Error("\u6587\u4EF6\u8FC7\u5927\u6216\u683C\u5F0F\u9519\u8BEF");let t=JSON.parse(n,(s,r)=>{if(["__proto__","constructor","prototype"].includes(s)||/[<>&"'`]/.test(s)||typeof r=="string"&&/[<>"`]/.test(r))throw Error("\u65E0\u6548\u7684\u5B58\u6863\u5185\u5BB9");return r}),i=t?.g;if(!gi(e)||i?.friends?.name!==e)throw Error("\u8F66\u961F\u540D\u79F0\u4E0E\u5B58\u6863\u4E0D\u7B26");if(i.link||i.race?.online)throw Error("\u8BF7\u5728\u539F\u8BBE\u5907\u5B8C\u6210\u8054\u673A\u8D5B\u540E\u518D\u8FC1\u79FB");if(!/^[a-f0-9]{48}$/.test(i.friends.token)||!Array.isArray(i.friends.pending)||!Array.isArray(i.history)||!Array.isArray(i.people)||i.people.length!==8||!i.people[i.driver]?.stats||!i.plan||!Array.isArray(i.owned)||!i.owned.includes(i.car)||!i.owned.every(s=>Number.isInteger(s)&&s>=0&&s<8)||!Number.isFinite(i.bank)||!Array.isArray(i.upgrade)||!Array.isArray(i.standings)||!Number.isInteger(i.season)||![0,1,2,3].includes(i.round)||![0,1,2].includes(i.track)||!t.settings||typeof t.settings!="object")throw Error("\u5B58\u6863\u4E0D\u5B8C\u6574");return t}function N0(n,e){if(n.link||n.race?.online)throw Error("\u8054\u673A\u7ED3\u675F\u540E\u518D\u5BFC\u51FA");let t=new Blob([JSON.stringify({g:n,settings:e})],{type:"application/octet-stream"}),i=document.createElement("a");i.href=URL.createObjectURL(t),i.download="CHU-GT-"+n.friends.name+".chugt",document.body.append(i),i.click(),i.remove(),setTimeout(()=>URL.revokeObjectURL(i.href),2e4)}function U0(n,e){for(let t=0;t<localStorage.length;t++){let i=localStorage.key(t);if(i!==n&&i.startsWith("chu-gt-open-4-v1/chu-gt/")){let s=localStorage.getItem(i);try{if(JSON.parse(s)?.g?.friends?.name===e)return wh(s,e)}catch{}}}}function O0(n){return new Promise((e,t)=>{let i=window.open(Cr+"/recover","_blank","popup,width=480,height=420");if(!i){t(Error("\u5F39\u7A97\u88AB\u62E6\u622A\uFF0C\u8BF7\u5141\u8BB8\u5F39\u7A97\u6216\u5BFC\u5165\u5B58\u6863\u6587\u4EF6"));return}let s=()=>{clearTimeout(a),window.removeEventListener("message",r);try{i.close()}catch{}},r=o=>{if(!(o.source!==i||o.origin!==Cr)&&(o.data?.type==="gt-ready"&&i.postMessage({type:"gt-match",name:n},Cr),o.data?.type==="gt-result")){s();try{if(!o.data.raw)throw Error("\u6B64\u6D4F\u89C8\u5668\u4E2D\u6CA1\u6709\u540C\u540D\u65E7\u6863\uFF0C\u8BF7\u7528\u539F\u8BBE\u5907\u6216\u5BFC\u5165\u6587\u4EF6");e(wh(o.data.raw,n))}catch(c){t(c)}}},a=setTimeout(()=>{s(),t(Error("\u8FDE\u63A5\u65E7\u7AD9\u8D85\u65F6\uFF0C\u8BF7\u4ECE\u539F\u8BBE\u5907\u5BFC\u5165\u5B58\u6863\u6587\u4EF6"))},15e3);window.addEventListener("message",r)})}Object.assign(Sf,{wheel:"M22 12A10 10 0 1 1 2 12A10 10 0 1 1 22 12M18 12A6 6 0 1 1 6 12A6 6 0 1 1 18 12M12 6v6l-5 3m5-3 5 3",share:"M18 8a3 3 0 1 1 0-6 3 3 0 0 1 0 6M5 15a3 3 0 1 1 0-6 3 3 0 0 1 0 6M18 22a3 3 0 1 1 0-6 3 3 0 0 1 0 6M7.7 10.5l7.6-4M7.7 13.5l7.6 4",gift:"M3 9h18v4H3zM5 13v8h14v-8M12 9v12M12 9Q4 9 5 5C6 1 11 4 12 9Q20 9 19 5C18 1 13 4 12 9",person:"M16 7a4 4 0 1 1-8 0 4 4 0 0 1 8 0M4 21v-2q0-5 8-5t8 5v2",cup:"M7 3h10v7a5 5 0 0 1-10 0zM7 5H3v2q0 4 4 4M17 5h4v2q0 4-4 4M12 15v6M7 21h10",rain:"M6 15a4 4 0 0 1-.4-8A6.5 6.5 0 0 1 18 9a3 3 0 1 1 0 6M11 13l-2 5m6-4-3 7",soundwave:"M3 9v6m4-9v12m5-15v18m5-15v12m4-9v6",pause:"M8 5v14M16 5v14",play:"M6 4v16l13-8z",fuel:"M3 21V4h11v17M2 21h13M4 11h9M18 5l3 4v9a2 2 0 0 1-4 0v-4a2 2 0 0 0-2-2h-1",rotate:"M7 9L3 6M7 9L4 13M7 9c17-7 20 10 4 9q-9 0-9-4",down:"M5 7l7 7 7-7M5 12l7 7 7-7",chart:"M4 20v-7M10 20V8M16 20V4M22 20H2"});var Ae=n=>document.querySelector(n),fi=Ae("#app"),xn=Ae("#shade"),Ah=Ae("#toast"),Dh="chu-gt-open-4-v1"+(location.protocol==="file:"?"":Ws?"/chu-gt/":location.pathname),P=nh(),ut={sound:!0,voice:!1,low:!1},B0=!0;try{let n=JSON.parse(localStorage.getItem(Dh));n?.g&&(P=n.g,ut=n.settings)}catch{}P.weatherSeed??=Math.floor(Math.random()*4294967296);P.unlockedPaint??={};P.paints??={};P.skin=Vn(P);P.owned||(P.owned=[...new Set([0,P.car])]);P.race&&([2,3].includes(P.race.field[0].mode)||[2,3].includes(P.race.field[0].desired))&&Object.assign(P.race.field[0],{mode:0,desired:0,reply:0});function lt(){try{localStorage.setItem(Dh,JSON.stringify({g:P,settings:ut}))}catch{B0&&tn("\u5F53\u524D\u6D4F\u89C8\u5668\u65E0\u6CD5\u5B58\u6863\uFF0C\u8BF7\u4FDD\u6301\u9875\u9762\u6253\u5F00\u3002"),B0=!1}}var Df,Ln,bn,qo=0;function tn(n){Ah.textContent=n,Ah.classList.add("open"),clearTimeout(Df),Df=setTimeout(()=>Ah.classList.remove("open"),2300)}function Er(n=580){if(ut.sound)try{Ln??=new(window.AudioContext||window.webkitAudioContext),Ln.state!=="running"&&Ln.resume().catch(()=>{});let e=Ln.createOscillator(),t=Ln.createGain();e.type="sine",e.frequency.value=n,e.connect(t),t.connect(Ln.destination),t.gain.setValueAtTime(.047,Ln.currentTime),t.gain.exponentialRampToValueAtTime(1e-4,Ln.currentTime+.108),e.start(),e.stop(Ln.currentTime+.12)}catch{}}function pS(n){if(!(!n||n.id===qo)&&(qo=n.id,n.by!==1)){if(P.race?.impact&&n.id===P.race.impact.radio){qo=0;return}if(Er(1080),ut.sound&&ut.voice&&window.speechSynthesis){bn&&(bn.voiceUntil=Ln.currentTime+Math.min(6,n.word.length*.19)),speechSynthesis.cancel();let e=new SpeechSynthesisUtterance(n.word);e.lang="zh-CN",e.rate=1.16,speechSynthesis.speak(e)}}}var mS=[[248,390,414],[681,321,433],[12,32,358],[324,0,347],[820,0,348],[624,9,250],null,[1145,139,391]];function hs(n,e=""){let t=$t[n].face,[i,s,r]=mS[t]||[0,0,1],a=t===6?"":`background-size:${153600/r}% auto;background-position:${100*i/(1536-r)}% ${100*s/(1024-r)}%`;return`<i class="portrait ${e} ${t===6?"old":""}" style="${a}" aria-label="${$t[n].name}"></i>`}var he=(n,e,t="",i=!1,s="")=>`<button class="${t}" data-act="${n}" ${i?"disabled":""} ${s?'title="'+s+'" aria-label="'+s+'"':""}>${e}</button>`,Ff=(n,e,t)=>he(n,tt(e,19),"icon",!1,t),sn=n=>n?"active":"",yt=(n,e,t="")=>`<div class="row ${t}"><span>${n}</span><b>${e}</b></div>`,Rh=(n,e="var(--a)")=>`<i class="meter"><i style="width:${be(n,0,100)}%;background:${e}"></i></i>`,kf=n=>n>0?"+"+n:n,ks=n=>`<span class="${n<0?"neg":"pos"}">${kf(Qt(n))} \u4E07</span>`,_e="",Ns=P.driver,Nt=!0,En=1,ct,Dt;var Nf=null,Ta=_0({game:()=>P,mode:()=>_e,btn:he,show:Ut,save:lt,notify:tn}),Fh=()=>gi(ds(P).name)?P.friends.name:"\u6211\u7684\u8F66\u961F",gS=document.createElement("canvas"),Bs=b0(fi,()=>Dt,()=>P),Ar=n=>It[n.car].name+(on(n.car,n.skin)?" \xB7 "+ic(n).name:""),kh=n=>on(n.car,n.skin)?ic(n).color:It[n.car].color;function Vf(n){let e=Ae("#stage");if(e){try{!Dt&&!Nf&&(Dt=new Sh(gS));let t=!n&&Gt>=0?Gt:P.car;if(Dt){Dt.show(e,t,n,ut.low,on(t,n?P.race.field[0].skin:Gt>=0?zn:P.skin)).then(()=>{_e==="prepare"&&J0()});return}}catch{Nf=!0}e.classList.add("ready"),e.insertAdjacentHTML("beforeend",'<div id="lite"></div>'),n||(Ae("#lite").innerHTML=`<strong>${It[P.car].make}</strong><span>\u8BBE\u5907\u672A\u542F\u7528 WebGL\uFF0C\u4F7F\u7528\u7B80\u5316\u8F6C\u64AD</span>`)}}function Wf(n,e=!1){let t=310/n.aspect,i=([a,o])=>[15+310*a,14+t*o],s=n.poly.map(a=>i(a).map(o=>o.toFixed(1)).join(",")).join(" "),r=i(n.xy(0));return`<svg class="route" aria-label="\u6309\u4F4F\u5E76\u6CBF\u8D5B\u9053\u62D6\u52A8\u67E5\u770B\uFF0C\u677E\u5F00\u8FD4\u56DE" viewBox="0 0 340 ${t+28}"><g fill="none" stroke-linejoin="round">
 <polygon points="${s}" stroke="#040b17" stroke-width="10"/><polygon points="${s}" stroke="${e?"#748699":"#e2ecfa"}" stroke-width="4.2"/>
 ${e?"":'<polyline points="'+s.split(" ").slice(0,133).join(" ")+'" stroke="#ff5735" stroke-width="4.5"/>'}</g>
 <g transform="translate(${r.join(",")})"><rect width="9" height="9" x="-4" y="-4" fill="white" stroke="#1d2231"/><path d="M-4-4H.5V.5H5V5H.5V.5H-4Z" fill="black"/></g>
 ${e?[5,4,3,2,1,0].map(a=>`<circle id="dot${a}" r="${a?5.4:8}" stroke="${a?"#070b0f":"white"}" stroke-width="2" fill="${a?kh(P.race.field[a]):"#ff5125"}"/>`).join(""):""}</svg>`}function Nh(n,e,t=0,i=null){i&&(e=Bg(i,t/n.nominal));let s=Array.from({length:61},(r,a)=>a*5+","+(32-Fo(e,t/n.nominal+a/60*(t?1.9:5))*29).toFixed(2)).join(" ");return`<div class="radar"><svg viewBox="0 0 300 34" preserveAspectRatio="none"><polygon points="0,34 ${s} 300,34" fill="#508dff36"/><polyline points="${s}" fill="none" stroke="#679fff" stroke-width="2"/></svg></div><div class="ticks">${(t?["\u73B0\u5728","+"+Math.round(n.nominal*.95)+" \u79D2","+"+Math.round(n.nominal*1.9)+" \u79D2"]:["\u53D1\u8F66","\u7B2C 2 \u5708","\u7B2C 3 \u5708","\u7B2C 4 \u5708","\u7B2C 5 \u5708","\u51B2\u7EBF"]).map(r=>"<span>"+r+"</span>").join("")}</div>`}function Uh(n=!1){return`<header class="${n?"atBase":""}"><div class="logo"><svg viewBox="0 0 65 34" width="56" height="31" fill="currentColor"><path d="M1 30 18 9Q22 4 32 4H64L58 12H30Q26 12 23 15L10 30ZM15 30 27 16H54L48 24H32L27 30ZM36 30 40 26H48L44 30Z"/></svg><div>CHU <em>GT</em></div></div><b id="teamBrand" class="brand">${Fh()}</b>
 <div class="space"></div><span class="season">S${Cs(P.season)} <i></i> \u7B2C ${(P.report?.round??P.round)+1} / ${va} \u7AD9</span>
 <b class="funds" id="funds">${tt("money",19)} \xA5 ${pt(P.bank)}</b>${n?he("shareGame",tt("share",16)+"\u5206\u4EAB\u6E38\u620F"+(P.shareClaimed?"":"<i></i>"),"shareGame",!1,P.shareClaimed?"\u590D\u5236\u6E38\u620F\u94FE\u63A5":"\u9996\u6B21\u590D\u5236\u9001 100 \u4E07\u3001911 \u548C\u695A\u535A\u6DB5\uFF0C\u91CD\u590D\u6BCF\u9879\u53E6\u6298 50 \u4E07"):""}${Ff("sound",ut.sound?"sound":"mute","\u5207\u6362\u58F0\u97F3")+Ff("help","help","\u5E2E\u52A9\u4E0E\u8BBE\u7F6E")}</header>`}var Lf=!1;async function bS(){if(Lf||P.race||P.report)return;let n=P;Lf=!0;let e=await sp();if(Lf=!1,P!==n)return;if(!e){if(P.race||P.report||_e&&_e!=="shareCopy")return;_e="shareCopy",Ut("\u5206\u4EAB\u6E38\u620F",`<p>\u6D4F\u89C8\u5668\u672A\u80FD\u590D\u5236\u3002\u8BF7\u5141\u8BB8\u590D\u5236\u540E\u91CD\u8BD5\uFF0C\u4E5F\u53EF\u4EE5\u957F\u6309\u4E0B\u65B9\u94FE\u63A5\u81EA\u884C\u5206\u4EAB\u3002</p>
  <div class="shareField"><input id="gameAddress" readonly aria-label="\u6E38\u620F\u5730\u5740" value="${us}"></div>
  ${P.shareClaimed?"":"<p>\u9996\u6B21\u4F7F\u7528\u6309\u94AE\u6210\u529F\u590D\u5236\u540E\uFF0C\u5206\u4EAB\u5956\u52B1\u4F1A\u81EA\u52A8\u5230\u8D26\u3002</p>"}
  ${he("shareGame","\u91CD\u65B0\u590D\u5236","go full")}`);return}_e==="shareCopy"&&Lt();let t=ip(n);if(!t){tn("\u6E38\u620F\u94FE\u63A5\u5DF2\u590D\u5236\uFF0C\u53EF\u4EE5\u53D1\u7ED9\u670B\u53CB\u4E86");return}lt();let i=[t.car&&"911 GT3 R",t.driver&&"\u695A\u535A\u6DB5",t.cash&&t.cash+" \u4E07"].filter(Boolean);if(_e||P.race||P.report){tn("\u94FE\u63A5\u5DF2\u590D\u5236\uFF0C\u83B7\u5F97 "+i.join("\u3001"));return}ls(),_e="shareReward",Ut("\u9996\u6B21\u5206\u4EAB\u5956\u52B1",`<div class="giftReceipt"><small>\u6E38\u620F\u94FE\u63A5\u5DF2\u590D\u5236</small><h2>\u5956\u52B1\u5DF2\u5230\u8D26</h2>
  ${t.car?"<div>"+tt("flag",25)+"<strong>Porsche 911 GT3 R</strong><span>\u5DF2\u5165\u5E93</span></div>":""}
  ${t.driver?"<div>"+hs(7)+"<strong>\u695A\u535A\u6DB5</strong><span>5 \u7AD9\u5408\u540C</span></div>":""}
  ${t.cash?"<div>"+tt("money",25)+"<strong>+"+t.cash+" \u4E07</strong><span>"+(t.duplicate?"\u542B\u91CD\u590D\u6298\u73B0 "+t.duplicate+" \u4E07":"\u5206\u4EAB\u5956\u91D1")+"</span></div>":""}
  <p>\u628A\u94FE\u63A5\u7C98\u8D34\u7ED9\u670B\u53CB\u5C31\u80FD\u5F00\u73A9\u3002\u6BCF\u4E2A\u5B58\u6863\u9650\u9886\u4E00\u6B21\uFF0C\u540E\u7EED\u4ECD\u53EF\u7EE7\u7EED\u5206\u4EAB\u3002</p>
  ${he("close","\u8FD4\u56DE\u8F66\u961F","full go")}</div>`)}var Ch=null,mt=null,z0="",Uf=-1,Wo=!1,rn=()=>!!P.race?.online;function W0(n=""){if(location.protocol==="file:"){_e="join",Ut("\u597D\u53CB\u8054\u673A",'<p>\u8054\u673A\u9700\u8981\u8FDE\u63A5\u6BD4\u8D5B\u670D\u52A1\u5668\uFF0C\u8BF7\u7528\u7F51\u9875\u7248\u8FDB\u5165\u623F\u95F4\u3002</p><a class="roomWeb" href="'+us+'">\u6253\u5F00\u7F51\u9875\u7248</a>');return}_e="join";let e=P.owned.includes(P.car)&&P.people[P.driver].contract&&P.bank>=os(P).total,t=P.owned.includes(P.car)?P.people[P.driver].contract?"\u51FA\u8D5B\u8D44\u91D1\u4E0D\u8DB3\uFF0C\u8BF7\u5148\u524D\u5F80\u8D22\u52A1\u4E2D\u5FC3":"\u5408\u540C\u5230\u671F\uFF0C\u524D\u5F80\u8F66\u624B\u4E2D\u5FC3":"\u8BF7\u5148\u5728\u8F66\u5E93\u9009\u62E9\u5DF2\u62E5\u6709\u7684\u8D5B\u8F66",i=String(1e5+crypto.getRandomValues(new Uint32Array(1))[0]%9e5);Ut("\u597D\u53CB\u8054\u673A",`<section class="gridLobby">
 <div class="roomHero"><small>CHU GT\u3000/\u3000ONLINE</small><strong>6 \u53F0\u8D5B\u8F66\u3000\xB7\u30001\xD7 \u5B9E\u65F6</strong>
 <span>2 \u81F3 4 \u4F4D\u73A9\u5BB6\uFF0C\u5176\u4F59\u7531\u7535\u8111\u8865\u4F4D</span></div>
 <h3>\u623F\u95F4\u53F7 <span>4 \u81F3 8 \u4F4D\u6570\u5B57</span></h3>
 <div class="codeInput"><input aria-label="\u623F\u95F4\u53F7" type="text" id="joinCode" inputmode="numeric" maxlength="8" placeholder="\u8F93\u5165\u76F8\u540C\u623F\u95F4\u53F7" autocomplete="off" enterkeyhint="go">
 ${he("randomCode","\u968F\u673A\u751F\u6210","","","\u751F\u6210\u968F\u673A\u623F\u95F4\u53F7")}</div>
 <p>\u9996\u4F4D\u8FDB\u5165\u7684\u73A9\u5BB6\u662F\u623F\u4E3B\uFF0C\u8D1F\u8D23\u9009\u8D5B\u9053\u548C\u53D1\u8F66\u3002\u628A\u623F\u95F4\u53F7\u53D1\u7ED9\u670B\u53CB\uFF0C\u4ED6\u4EEC\u8F93\u5165\u540C\u4E00\u4E2A\u53F7\u7801\u5C31\u80FD\u52A0\u5165\u3002</p>
 ${yt(Ar(P),$t[P.driver].name,"line")}
 <p>\u8054\u673A\u8D5B\u7167\u5E38\u6D88\u8017\u5408\u540C\u4E0E\u62A5\u540D\u8D39\uFF0C\u8BA1\u5165\u751F\u6DAF\u548C\u73A9\u5BB6\u603B\u699C\u3002\u6253\u5F00\u7B56\u7565\u9762\u677F\u6216\u5207\u5230\u540E\u53F0\u65F6\uFF0C\u6BD4\u8D5B\u7EE7\u7EED\u3002</p>
 ${e?he("joinRoom","\u521B\u5EFA\u6216\u52A0\u5165\u623F\u95F4","go full"):he(P.owned.includes(P.car)?P.people[P.driver].contract?"ledger":"roster":"close",t,"full")}
 </section>`),Ae("#joinCode").value=n,Ae("#joinCode").dataset.suggestion=i,Ae("#joinCode").focus()}function q0(n,e=!1){if(!mt||P.race)return;let t=mt.link;P.link||(P.link=t,lt());let{seat:i,players:s,track:r,seed:a}=n,o=i===0,c=s[i],l=c.ready,h=s.length>=2&&s.every(v=>v.ready&&!v.stale),u=ot[r],d=P.plan,f=JSON.stringify([s,i,r,a]);if(!e&&_e==="room"&&f===z0)return;z0=f,_e="room";let g=Array.from({length:4},(v,m)=>{let p=s[m];return p?`<div class="netTeam ${m===i?"mySeat":""}">${hs(p.driver)}<div><b>${p.name}${m===i?" \xB7 \u6211":""}</b><small>${$t[p.driver].name} \xB7 ${Ar(p)}</small></div>
   <span class="${p.ready&&!p.stale?"pos":""}">${m===0?"\u623F\u4E3B\u3000":""}${p.stale?"\u6389\u7EBF":p.ready?"\u5DF2\u51C6\u5907":"\u90E8\u7F72\u4E2D"}</span></div>`:`<div class="emptyTeam"><span>0${m+1}</span> \u7B49\u5F85\u73A9\u5BB6\u52A0\u5165</div>`}).join("");Ut("\u8054\u673A\u623F\u95F4",`<div class="gridLobby">
 <div class="gridTop"><div><small>\u623F\u95F4\u53F7</small><strong>${t.code}</strong></div>${he("copyCode","\u590D\u5236\u623F\u95F4\u53F7")}</div>
 <div class="gridTeams">${g}</div>
 <p>\u73A9\u5BB6 ${s.length} / 4\u3000\xB7\u3000\u7535\u8111 ${6-s.length} \u53F0\u3000\xB7\u30005 \u5708\u3000\xB7\u3000\u56FA\u5B9A 1\xD7</p>
 <h3>${u.name} <span>${o?"\u6362\u8D5B\u9053\u540E\u9700\u8981\u91CD\u65B0\u51C6\u5907":"\u623F\u4E3B\u9009\u62E9\u8D5B\u9053"}</span></h3>
 ${o?'<div class="switch">'+ot.map(v=>he("netTrack-"+v.id,v.town,sn(r===v.id),r===v.id)).join("")+"</div>":""}
 <h3>\u9884\u8BA1\u964D\u96E8\u5F3A\u5EA6 <span>\u65F6\u95F4\u548C\u96E8\u91CF\u4F1A\u6709\u504F\u5DEE</span></h3>${Nh(u,qg(r,a))}
 ${l?`<div class="netPlan">${Ai[d.tire][1]}\u3000\xB7\u3000${d.fuel} L\u3000\xB7\u3000${th[d.wing]}\u3000\xB7\u3000${P.offer?.accepted?P.offer.name:gr[d.sponsor][0]}</div>`:`
 <h3>\u8D77\u6B65\u8F6E\u80CE</h3>${Ih(d.tire,!1)}
 <h3>\u8D77\u6B65\u8F7D\u6CB9 <span id="rangeInfo">${d.fuel} L\u3000\u2248 ${(d.fuel/(19.7*(1-.015*P.upgrade[0])*(P.driver===4?.94:1))).toFixed(2)} \u5708</span></h3>
 <input aria-label="\u8D77\u6B65\u8F7D\u6CB9" type="range" data-slider="fuel" min="32" max="110" value="${d.fuel}">
 <h3>\u4E0B\u538B\u529B</h3><div class="switch">${th.map((v,m)=>he("wing-"+m,v,sn(m===d.wing))).join("")}</div>
 <h3>\u8D5E\u52A9\u76EE\u6807</h3>${zf()}`}
 <div class="netActions">${he("leaveRoom","\u9000\u51FA\u623F\u95F4")}${he("netReady",l?"\u53D6\u6D88\u51C6\u5907":"\u51C6\u5907 \xB7 "+pt(os(P).total),l?"":"go")}
 ${o&&l?he("netStart",h?"\u5168\u5458\u53D1\u8F66":s.length<2?"\u7B49\u5F85\u597D\u53CB":"\u7B49\u5F85\u51C6\u5907","go",!h):""}</div>
 ${!o&&l?"<p>\u5DF2\u51C6\u5907\uFF0C\u7B49\u5F85\u623F\u4E3B\u53D1\u8F66</p>":""}</div>`,"lobbyWindow")}function X0(n,e=!1){_e="connecting",Ut("\u597D\u53CB\u8054\u673A","<p>\u6B63\u5728\u8FDE\u63A5\u623F\u95F4 "+n.code+"\u2026</p>"+he("leaveRoom","\u53D6\u6D88\u8FDE\u63A5","full")),mt=jg(n,{warn:tn,lobby:q0,racing(t,i){if(P.race)return;let s=P.track;if(P.track=i.track,!ch(P)){P.track=s,mt.send("leave");return}n.home=s,P.link=n;let r={cost:P.race.cost,sponsor:P.race.sponsor};No(P.race,t,i.seat),P.race.personal=r,P.race.code=n.code,P.race.cost=r.cost,P.race.sponsor=r.sponsor,Uf=-1,Wo=!1,Os=0,En=1,qo=0,Nt=!1,lt(),Ko("\u8054\u673A\u53D1\u8F66",ot[P.track].name+"\u3000/\u3000"+i.players.length+" \u4F4D\u73A9\u5BB6",()=>{Lt(),jf()})},exit(t,i,s){if(mt?.link===n){if(mt=null,P.race?.online){i&&No(P.race,i,s);let r=P.race.field[0];Ps(r,t?"disconnect":"withdraw"),P.race.done=!0,qf()}else mt=null,delete P.link,Lt(),lt();t&&tn(t)}}}),e&&P.race&&(Lt(),Nt=!1),mt.send(e?"poll":"join",{setup:Hd(P,Fh()),track:P.track})}function qf(){let n=P.race;if(!n||P.report)return;Lt(),Nt=!0,bn?.silence();let e=n.order.map(s=>{let r=n.field[s];return{team:r.team||"",car:r.car,skin:r.skin,name:r.name,mine:!s,dnf:r.dnf,dnfReason:r.dnfReason,struckBy:r.struckBy,finish:r.finish}});Object.assign(n,n.personal);let t=P.link?.home,i=mt;mt=null,delete P.link,i&&i.release(),Ld(P,n),t!=null&&!P.report.end&&(P.track=(t+1)%ot.length),P.report.gridTable=e,lt(),Ta.sync(),Ko("\u8054\u673A\u5B8C\u8D5B",P.report.dnf?"\u9000\u8D5B \xB7 "+vr(P.report):"P"+P.report.pos+"\u3000/\u3000+"+P.report.pts+" \u5206",wa)}function j0(n,e){if(n==="online")return W0(),!0;if(n==="randomCode")return Ae("#joinCode").value=Ae("#joinCode").dataset.suggestion,!0;if(n==="joinRoom"){let i=Ae("#joinCode").value.trim();return/^\d{4,8}$/.test(i)?X0($g(i)):tn("\u8BF7\u8F93\u5165 4 \u81F3 8 \u4F4D\u6570\u5B57\u623F\u95F4\u53F7"),!0}if(!mt)return!1;let t=mt.info;if(n==="leaveRoom"||n==="close"&&["room","connecting"].includes(_e))return _e==="connecting"&&!P.race?(mt.close(),mt=null,delete P.link,Lt(),lt()):rn()&&!mt.online()?(Ps(P.race.field[0],"withdraw"),P.race.done=!0,qf()):mt.send("leave"),!0;if(!t)return rn()&&n==="retire"?(_e="retire",Ut("\u79BB\u7EBF\u9000\u8D5B","<p>\u5F53\u524D\u65E0\u6CD5\u8FDE\u63A5\u623F\u95F4\u3002\u9000\u51FA\u5C06\u6309\u9000\u8D5B\u7ED3\u7B97\u3002</p>"+he("leaveRoom","\u786E\u8BA4\u9000\u8D5B","full go")+he("close","\u7EE7\u7EED\u7B49\u5F85","full")),!0):rn()&&["mode","confirmPit","cancelPit","restart"].includes(n);if(_e==="room")return n==="netTrack"&&mt.send("track",{track:e}),n==="netReady"&&mt.send("ready",{ready:!t.players[t.seat].ready,setup:Hd(P,Fh()),track:t.track}),n==="netStart"&&mt.send("start"),n==="copyCode"&&navigator.clipboard?.writeText(mt.link.code).then(()=>tn("\u623F\u95F4\u53F7\u5DF2\u590D\u5236"),()=>tn("\u8BF7\u624B\u52A8\u590D\u5236\u623F\u95F4\u53F7")),["tire","wing","sponsor","acceptOffer","rejectOffer"].includes(n)&&(n.endsWith("Offer")?Cd(P,n==="acceptOffer"):P.plan[n]=e,lt(),q0(t,!0)),!0;if(rn()){if(n==="retire")return _e="retire",Ut("\u9000\u51FA\u8054\u673A\u8D5B","<p>\u73B0\u5728\u9000\u51FA\u5C06\u6309\u9000\u8D5B\u7ED3\u7B97\uFF0C\u5176\u4ED6\u73A9\u5BB6\u7EE7\u7EED\u6BD4\u8D5B\u3002</p>"+he("leaveRoom","\u786E\u8BA4\u9000\u8D5B","full go")+he("close","\u7EE7\u7EED\u6BD4\u8D5B","full")),!0;if(n==="mode")return mt.send("pace",{mode:e}),!0;if(n==="confirmPit"||n==="cancelPit")return mt.send("box",{lap:Ls(P.race),order:n==="confirmPit"?{...ct}:null}),Lt(),!0;if(n==="restart")return mt.send("red",{order:{...ct}}),Lt(),!0}return!1}var Gt=-1,zn=0,Oh=!1,Xo=(n,e=1)=>n.filter(t=>t===e).length;function ls(){Bs(),Gt=-1,Oh=!1,P.owned.includes(P.car)||(P.car=P.owned[0]),P.skin=Vn(P);let n=It[P.car],e=$t[P.driver],t=P.people[P.driver],i=ot[P.track],s=P.owned.filter(h=>h!==P.car),r=Oi(P),a=Xo(r,-1),o=s.map((h,u)=>{let d=s.length,f=[[],[.66],[.5,.815],[.495,.66,.85],[.36,.497,.663,.856]][d],g=f?f[u]:.04+.92/d*(u+.5);return'<button class="park" data-act="garage-'+h+'" style="--x:'+100*g+"%;--m:"+100*(u+.5)/d+"%;--w:"+Math.min(d===4?13.3:16.1,87/d)+"%;--mw:"+Math.min(34,97/d)+'%" aria-label="'+It[h].name+'"><span>'+It[h].name+"</span></button>"}).join("");fi.innerHTML=Uh(!0)+`<main class="hub gallery">
 <section class="bay pane ${s.length?"stocked":""} ${s.length>4?"crowded":""}">
 <div class="hall" aria-hidden="true"></div>
 <div class="bayTop"><div><div class="overline"><i></i>${n.make.toUpperCase()}\u3000/\u3000${on(P.car,P.skin)?ic(P).code:"GT SERIES"}</div><strong>${n.name}</strong>
 <div class="partsTag">${tt("tool",16)} \u7EC4\u4EF6 ${Xo(r)}/5 ${a?'<span class="neg">'+a+" \u4EF6\u635F\u574F</span>":""}</div></div>
 ${he("garage-"+P.car,tt("shop",17)+"\u6211\u7684\u8F66\u5E93\u3000"+P.owned.length+"/"+It.length,"bayCount")}</div>
 ${o}
 <div id="stage" role="button" tabindex="0" aria-label="\u67E5\u770B${n.name}"><div class="loader">\u6B63\u5728\u88C5\u8F7D\u8D5B\u8F66\u2026</div></div>
 <div class="bayFoot">${he("spin",tt("rotate",16)+(ut.spin===!1?"\u81EA\u52A8\u65CB\u8F6C":"\u6682\u505C\u65CB\u8F6C"),"spinCar")}${he("garage-"+P.car,"\u67E5\u770B\u8F66\u8F86","openCar")}</div>
 </section>
 <aside class="crewRail">
 <section class="roundCard pane">
  <div class="roundTitle">${tt("flag",17)} \u4E0B\u4E00\u7AD9 <em>ROUND ${Cs(P.round+1)}</em></div>
  <div class="roundName"><strong>${i.name}</strong><span>${Jn} \u5708</span></div>
  <div class="nextMap">${Wf(i)}</div>
  <div class="roundInfo"><b>${(i.L/1e3).toFixed(3)} KM</b><span>\u6309\u4F4F\u8D5B\u9053\u67E5\u770B</span></div>
 </section></aside>
 <div class="baseTools">${[["garage-"+P.car,"shop","\u8F66\u8F86\u4E2D\u5FC3",P.owned.length+" \u53F0\u8D5B\u8F66"],["roster","person","\u8F66\u624B\u4E2D\u5FC3",t.points?t.points+" \u70B9\u53EF\u5206\u914D":"\u7B7E\u7EA6\u4E0E\u8BAD\u7EC3"],["shop","tool","\u8F66\u961F\u7814\u53D1","\u7B49\u7EA7 "+P.upgrade.reduce((h,u)=>h+u,0)],["rank","cup","\u73A9\u5BB6\u79EF\u5206\u699C",Ta.label()]].map(([h,u,d,f])=>he(h,tt(u,22)+"<div><b>"+d+"</b><small>"+f+"</small></div>","pane")).join("")}</div>
 ${he("playModes",tt("flag",24)+"<strong>\u5F00\u59CB\u6BD4\u8D5B</strong><span>\u5355\u4EBA / \u8054\u673A</span>","go goRace")}
 </main>`,Vf(!1),Dt&&(Dt.spinOn=ut.spin!==!1);let c=Ae("#stage"),l;c.addEventListener("pointerdown",h=>l=[h.clientX,h.clientY]),c.addEventListener("click",h=>{(!l||Math.hypot(h.clientX-l[0],h.clientY-l[1])<7)&&Us(P.car)}),c.addEventListener("keydown",h=>{["Enter"," "].includes(h.key)&&(h.preventDefault(),Us(P.car))});for(let h of s)Dt?.parking(h,Vn(P,h),Ae('.park[data-act="garage-'+h+'"]')).catch(()=>{});Yo()}function Us(n,e=Vn(P,n)){Bs(),Gt=n,zn=e;let t=It[n],i=Oi(P,n),s=P.owned.includes(n),r=tc(t,i),a=n===P.car,o=Xo(i,-1),c=!mi(P,n,e);fi.innerHTML=Uh()+`<main class="workshop">
 <div class="shopBar">${he("exitCar",tt("undo",17)+(Oh?"\u8FD4\u56DE\u90E8\u7F72":"\u8FD4\u56DE\u8F66\u5E93"))}<b>\u8F66\u8F86\u4E2D\u5FC3</b><span>\u5DF2\u62E5\u6709 ${P.owned.length} / ${It.length}</span></div>
 <section class="carDeck pane">
  <div class="hero" style="--hue:${t.color}">
   <div class="heroBg">GT</div><div class="floor"></div>
   <div class="deckName"><div class="overline"><i></i>${t.make.toUpperCase()}</div><strong>${t.name}</strong></div>
   <div class="deckTag">${c?"\u6D82\u88C5\u9884\u89C8":a?"\u5F53\u524D\u51FA\u8D5B":s?"\u5DF2\u5165\u5E93":"\u4EC5\u9884\u89C8"}</div>
   <div id="stage"><div class="loader">\u6B63\u5728\u88C5\u8F7D\u8D5B\u8F66\u2026</div></div>
   <div class="deckHint">${tt("rotate",14)} \u62D6\u52A8\u65CB\u8F6C \xB7 \u6EDA\u8F6E\u7F29\u653E</div>
  </div>
  ${Vd({car:n,skin:e,unlockedPaint:P.unlockedPaint},!0)}
  <div class="carSpecs">${v0(r)}
   <div><b class="pos">${tt("up",15)} ${t.good}</b><b>${tt("down",15)} ${t.bad}</b><small>${s?"\u56FE\u4E2D\u5DF2\u8BA1\u5165\u7EC4\u4EF6\u52A0\u6210":"\u8D2D\u5165\u540E\u53EF\u5B89\u88C5\u7EC4\u4EF6"}</small></div>
  </div>
 </section>
 <section class="partsRack pane">
  <div class="rackHead"><strong>${tt("tool",20)} \u8D5B\u8F66\u7EC4\u4EF6</strong><small class="${o?"neg":""}">${o?o+" \u4EF6\u635F\u574F":Xo(i)+" / 5 \u5DF2\u5B89\u88C5"}</small></div>
  <div class="rackRows">${ei.map(([l,h,u,d,f],g)=>{let v=i[g],m=v===1,p=v===-1;return'<div class="partSlot '+(m?"installed":p?"ruined":"")+'"><i>'+tt(["tune","compare","flag","star","box"][g],20)+"</i><div><b>"+u+(p?" <em>\u635F\u574F</em>":"")+"</b><small>"+h+" "+t[l]+" <span>+"+d+"</span></small></div>"+he("fitPart-"+g,m?tt("check",15)+"\u5DF2\u5B89\u88C5":s?(p?"\u91CD\u8D2D ":"\u5B89\u88C5 ")+pt(f):"\u672A\u62E5\u6709","",!s||m||P.bank<f)+"</div>"}).join("")}</div>
  <p>\u9996\u5EA6\u53D7\u635F\u4F1A\u635F\u574F 1 \u4EF6\uFF0C\u6B64\u540E\u6BCF\u7D2F\u8BA1 15% \u8F66\u635F\u518D\u574F 1 \u4EF6\u3002\u635F\u574F\u540E\u52A0\u6210\u5931\u6548\uFF0C\u9700\u91CD\u65B0\u8D2D\u4E70\u5B89\u88C5\u3002</p>
 </section>
 <div class="modelsRow">${It.map((l,h)=>he("garage-"+h,'<i style="background:'+l.color+'"></i><b>'+(h===7?"Gallardo":l.name)+"</b><small>"+(P.owned.includes(h)?h===P.car?"\u51FA\u8D5B\u4E2D":"\u5DF2\u62E5\u6709":pt(l.price))+"</small>",sn(n===h))).join("")}</div>
 ${s&&c?he("paintOrder","\u8D2D\u4E70\u6D82\u88C5\u3000"+pt(Vs(e)),"go equip"):s?he("equip",a?"\u786E\u8BA4\u51FA\u8D5B\u914D\u7F6E":"\u9009\u4E3A\u51FA\u8D5B\u8F66\u8F86","go equip"):he("purchase","\u8D2D\u4E70\u8D5B\u8F66\u3000"+pt(t.price),"go equip")}
 </main>`,Vf(!1),Yo()}function xS(){Xh(),_e="choose",Ut("\u5F00\u59CB\u6BD4\u8D5B",`<div class="playChoices">
 ${he("solo",tt("flag",30)+"<div><strong>\u5355\u4EBA\u8D5B</strong><span>\u8D5B\u5B63\u7B2C "+(P.round+1)+" \u7AD9 \xB7 \u53EF\u6682\u505C\u3001\u8C03\u901F</span></div>","soloChoice")}
 ${he("online",tt("person",30)+"<div><strong>\u597D\u53CB\u8054\u673A</strong><span>2\u20134 \u4EBA \xB7 \u76F8\u540C\u623F\u95F4\u53F7 \xB7 \u56FA\u5B9A 1\xD7</span></div>")}
 </div><div class="myCrew">${hs(P.driver)}<div><b>${Ar(P)}</b><small>${$t[P.driver].name}\u3000\xB7\u3000\u5DF2\u88C5\u7EC4\u4EF6 ${Xo(Oi(P))}/5</small></div><b>${pt(os(P).total)} / \u573A</b></div>`)}function G0(){_e="solo";let n=ot[P.track];Ut("\u5355\u4EBA\u8D5B \xB7 \u9009\u62E9\u8D5B\u9053",`<div class="switch">${ot.map(e=>he("track-"+e.id,e.town,sn(P.track===e.id),!!P.round)).join("")}</div>
 <div class="eventName"><b>${n.name}</b><span>${n.label} \xB7 5 \u5708</span></div>
 <div class="circuit selectMap">${Wf(n)}<small class="mapCue">\u6309\u4F4F\u67E5\u770B</small></div>
 <div class="eventFoot"><b>${(n.L/1e3).toFixed(3)} KM</b><span>${n.info}</span></div>
 <p>${P.round?"\u8D5B\u5B63\u8FDB\u884C\u4E2D\uFF0C\u672C\u7AD9\u8D5B\u9053\u5DF2\u786E\u5B9A\u3002":"\u9009\u62E9\u63ED\u5E55\u7AD9\uFF0C\u540E\u7EED\u6BD4\u8D5B\u6309\u8D5B\u5386\u8F6E\u6362\u3002"}</p>
 ${he("prepare","\u8D5B\u524D\u90E8\u7F72","full go")}`)}function H0(){let n=Oh;ls(),n&&en("prepare")}function vS(n,e){if(n==="spin")return ut.spin=ut.spin===!1,lt(),Dt&&(Dt.spinOn=ut.spin),Ae(".spinCar").innerHTML=tt("rotate",16)+(ut.spin?"\u6682\u505C\u65CB\u8F6C":"\u81EA\u52A8\u65CB\u8F6C"),!0;if(n==="playModes")return xS(),!0;if(n==="solo")return G0(),!0;if(n==="track"&&_e==="solo")return P.round||(P.track=e),lt(),G0(),!0;if(n==="garage")return Us(e),!0;if(n==="exitCar")return H0(),!0;if(n==="paintOrder"&&Gt>=0&&P.owned.includes(Gt)&&!mi(P,Gt,zn)){_e="paintOrder";let t=Vs(zn),i=Qt(t-P.bank);return Ut("\u8D2D\u4E70\u6D82\u88C5",'<div class="summary"><strong>'+It[Gt].name+" \xB7 "+kn[Gt][zn].name+"</strong></div>"+yt("\u6D82\u88C5\u552E\u4EF7",pt(t))+yt("\u5F53\u524D\u8D44\u91D1",pt(P.bank))+(i>0?yt("\u5C1A\u5DEE",pt(i)):yt("\u8D2D\u4E70\u540E\u4F59\u989D",pt(P.bank-t)))+"<p>\u4EC5\u6B64\u8F66\u578B\u53EF\u7528\uFF0C\u672C\u751F\u6DAF\u6C38\u4E45\u62E5\u6709\u3002\u786E\u8BA4\u540E\u4F7F\u7528\u8FD9\u5957\u6D82\u88C5\u3002</p>"+he("buyPaint",i>0?"\u8D44\u91D1\u4E0D\u8DB3":"\u786E\u8BA4\u8D2D\u4E70\u3000"+pt(t),"go full",i>0)+he("close","\u7EE7\u7EED\u9884\u89C8","full")),!0}if(n==="buyPaint")return _e==="paintOrder"&&yg(P,Gt,zn)&&(P.paints[Gt]=zn,P.car===Gt&&(P.skin=zn),lt(),Lt(),Us(Gt,zn),tn("\u5DF2\u8D2D\u4E70\u5E76\u88C5\u914D\u300C"+kn[Gt][zn].name+"\u300D")),!0;if(n==="skin"&&Gt>=0)return Us(Gt,e),!0;if(n==="equip")return $h(P,Gt,zn)&&(lt(),H0()),!0;if(n==="fitPart")return ep(P,Gt,e)&&(lt(),Us(Gt,zn),tn(ei[e][2]+"\u5DF2\u5B89\u88C5")),!0;if(n==="owned")return Lt(),!0;if(n==="buy"){let t=Gt;return Mg(P,t)&&(P.skin=Vn(P,t),Lt(),lt(),Us(t,zn),tn(It[t].name+" \u5DF2\u5165\u5E93\u5E76\u8BBE\u4E3A\u51FA\u8D5B\u8F66\u8F86")),!0}return!1}function Yo(){let n=fi.querySelector("main");if(!n)return;let e=matchMedia("(max-width:760px) and (orientation:portrait)").matches,t=n.matches(".workshop")?e?746:602:n.matches(".race")?e?664:667:n.matches(".hub")?e?555:540:0,i=Xf(),s=Math.min(1,t?i/t:1);fi.style.zoom=String(s),fi.style.height=i/s+"px",n.matches(".finish")&&_S()}function Xf(){return Math.min(document.documentElement.clientHeight||innerHeight,innerHeight)}function _S(){let n=fi.querySelector(".finish");if(!n)return;let e=n.querySelector(".finishTabs"),t=window.innerWidth<=760;n.classList.toggle("tabbed",t),t?n.querySelectorAll(".finishPanel").forEach((r,a)=>r.hidden=a!==jo):n.querySelectorAll(".finishPanel").forEach(r=>r.hidden=!1),e&&(e.hidden=!t);let i=Math.max(...Array.from(n.querySelectorAll(".finishPanel:not([hidden])")).map(r=>r.scrollHeight+6)),s=n.clientHeight-(t?e.offsetHeight+18:6);if(i>s){let r=Math.min(1,s/i);fi.style.zoom=String(r),fi.style.height=Xf()/r+"px"}}var jo=0,Ni=-1;function $o(n=!1){let e=xn.querySelector(".modal"),t=xn.querySelector(".inside");if(!t)return;let i=n?0:Number(xn.dataset.page||0),s=Xf()-2*parseFloat(getComputedStyle(xn).paddingTop);e.style.zoom="1";let r=t.querySelector(":scope > .gridLobby,:scope > .globalBoard")||t,a=e.querySelector(".pageNav");if(a&&a.remove(),[...r.querySelectorAll("[data-sheet]")].forEach(b=>{b.hidden=!1,delete b.dataset.sheet}),!e.querySelector(".fixedAction")&&["prepare","room","roster","pit","red"].includes(_e)){let b=r.lastElementChild?.matches(".go,.netActions")?r.lastElementChild:r.querySelector(":scope > .netActions");b&&(b.classList.add("fixedAction"),e.appendChild(b))}if(r.matches(".globalBoard")){let b=r.querySelector(".friendTable");b&&(b.style.maxHeight="none",b.style.overflow="visible")}let c=t.clientHeight;if(t.scrollHeight<=c+1&&e.scrollHeight<=e.clientHeight+1){xn.dataset.page="0";return}let l=t.scrollHeight+e.offsetHeight-c;if(l<s*1.15||["greet","register","partnership"].includes(_e)){e.style.zoom=String(Math.min(1,(s-5)/l)),xn.dataset.page="0";return}let h=document.createElement("div");h.className="pageNav",e.appendChild(h);let u=r.querySelector(".friendTable"),d=u?[...u.children].slice(1):[...r.children],f=[],g=[];for(let b=0;b<d.length;b++){let x=d[b];x.matches("h3")||x.matches("p")&&x.previousElementSibling?.matches("input")?g.push(x):(g.push(x),f.push(g),g=[])}g.length&&f.push(g);for(let b of d)b.hidden=!0,b.dataset.sheet="0";h.innerHTML="<button>\u4E0A\u4E00\u9875</button>1 / 2<button>\u4E0B\u4E00\u9875</button>";let v=0,m=[],p=1;for(let b of f){b.forEach(x=>x.hidden=!1),m.length&&t.scrollHeight>t.clientHeight+2&&(m.forEach(x=>x.hidden=!0),m=[],v++);for(let x of b)x.dataset.sheet=String(v),m.push(x);p=Math.min(p,(s-5)/(t.scrollHeight+e.offsetHeight-t.clientHeight))}e.style.zoom=String(p);let S=b=>{xn.dataset.page=String(b),d.forEach(x=>x.hidden=+x.dataset.sheet!==b),h.innerHTML=he("sheetPrev","\u4E0A\u4E00\u9875","",b===0)+"<b>"+(b+1)+" / "+(v+1)+"</b>"+he("sheetNext","\u4E0B\u4E00\u9875","",b===v),h.querySelector('[data-act="sheetPrev"]').onclick=x=>{x.stopPropagation(),S(b-1)},h.querySelector('[data-act="sheetNext"]').onclick=x=>{x.stopPropagation(),S(b+1)}};S(Math.min(v,i)),v||h.remove()}window.addEventListener("resize",()=>{Yo(),$o()});function Ut(n,e,t=""){let i=xn.dataset.mode!==_e;xn.innerHTML=`<div class="modal ${t}" role="dialog" aria-label="${n}"><div class="bar"><strong>${n}</strong><div class="space"></div><b class="cash">\xA5 ${pt(P.bank)}</b>${Ff("close","close","\u5173\u95ED")}</div><div class="inside">${e}</div></div>`,xn.dataset.mode=_e,xn.className="show",document.body.classList.add("over"),$o(i)}function Lt(){let n=Ch;Ch=null,Bs(),_e="",xn.innerHTML="",xn.className="",xn.dataset.mode="",document.body.classList.remove("over"),n&&!P.race&&!P.report&&(ls(),n.mode==="join"?W0(n.code):en("prepare"))}function $0(n=0){_e="greet",Ut("\u8F66\u961F\u603B\u90E8",`<button class="welcomeDriver" data-act="${n?"signUp":"hello"}">
   ${hs(0)}
   <div><small>\u9996\u5E2D\u8F66\u624B\u3000/\u3000\u7F57\u884D\u6770</small>
   <strong>${n?"\u8D5E\u52A9\u5546\u7ED9\u4E86\u6211\u4EEC <em>100 \u4E07</em>\u542F\u52A8\u8D44\u91D1\uFF0C\u8F66\u961F\u5C31\u4EA4\u7ED9\u4F60\u4E86\uFF01":"\u7ECF\u7406\uFF0C\u4F60\u53EF\u7B97\u56DE\u6765\u4E86\uFF01\u6211\u4EEC\u8F66\u961F\u592A\u9700\u8981\u4F60\u4E86\u3002"}</strong>
   <span>${n?"\u4E3A\u8F66\u961F\u547D\u540D":"\u70B9\u51FB\u7EE7\u7EED"}\u3000${n?"02":"01"} / 02</span></div>
 </button>`)}var zs=!1;function Ko(n,e,t){if(Bs(),matchMedia("(prefers-reduced-motion: reduce)").matches){t();return}zs=!0;let i=document.createElement("div");i.className="broadcastCut",i.innerHTML=`<div><small>CHU\u3000/\u3000GT SERIES</small><strong>${n}</strong><b>${e}</b></div>`,document.body.append(i),setTimeout(()=>{t(),window.scrollTo(0,0)},345),setTimeout(()=>{i.remove(),zs=!1,Gf=performance.now()},1170)}function Of(n){_e!=="register"||gi(P.friends?.name)||(localStorage.setItem(Dh,JSON.stringify(n)),P=n.g,ut=n.settings,location.reload())}async function yS(n){let e=Ae("#teamName"),t=sc(e.value);if(!gi(t)){tn("\u8BF7\u586B\u5199 1 \u81F3 12 \u4E2A\u5B57\u7684\u8F66\u961F\u540D"),e.focus();return}let i=Ae("#recoverTip"),s=Ae('[data-act="createTeam"]');if(!e.readOnly){if(n==="loadFile"){Ae("#careerFile").click();return}e.readOnly=!0,s.disabled=!0;try{if(n==="loadOld")return i.textContent="\u6B63\u5728\u539F\u7F51\u7AD9\u6838\u5BF9\u8FD9\u4E2A\u6D4F\u89C8\u5668\u7684\u5B58\u6863\u2026",Of(await O0(t));if(Ws){let r=U0(Dh,t);if(r)return Of(r);let a=new AbortController,o=setTimeout(()=>a.abort(),4e3);i.textContent="\u6B63\u5728\u6838\u5BF9\u8F66\u961F\u540D\u2026";try{let c=await fetch(Aa+"standings?team="+encodeURIComponent(t),{credentials:"omit",referrerPolicy:"no-referrer",signal:a.signal});if(!c.ok)throw Error();if((await c.json()).exists){i.textContent="\u5DF2\u627E\u5230\u540C\u540D\u8F66\u961F\u3002\u8BF7\u8BFB\u53D6\u65E7\u6863\uFF0C\u6362\u8BBE\u5907\u53EF\u5BFC\u5165\u6587\u4EF6\u3002\u65B0\u8F66\u961F\u8BF7\u6539\u7528\u5176\u4ED6\u540D\u79F0\u3002",s.hidden=!0,Ae('[data-act="loadOld"]').classList.add("go"),$o();return}}catch{if(s.dataset.offline!==t){s.dataset.offline=t,i.textContent="\u6682\u65F6\u8FDE\u4E0D\u4E0A\u79EF\u5206\u699C\u3002\u8001\u73A9\u5BB6\u8BF7\u8BFB\u53D6\u65E7\u6863\uFF0C\u65B0\u73A9\u5BB6\u53EF\u518D\u6B21\u70B9\u51FB\u65B0\u5EFA\u3002",s.textContent="\u65B0\u5EFA\u672C\u5730\u8F66\u961F";return}}finally{clearTimeout(o)}}ds(P).name=t,lt(),Lt(),Ae("#teamBrand").textContent=t,Ph()}catch(r){i.textContent=r.message,$o()}finally{e.readOnly=!1,s.disabled=!1}}}function K0(){_e="register",Ut("\u8F66\u961F\u6CE8\u518C",`<div class="club signTeam">
  <div class="clubTitle"><b>\u4E3A\u4F60\u7684\u8F66\u961F\u8D77\u4E2A\u540D\u5B57</b></div>
  <p>\u8F66\u961F\u521B\u5EFA\u540E\u81EA\u52A8\u52A0\u5165\u5168\u670D\u73A9\u5BB6\u699C\u3002\u961F\u540D\u3001\u573A\u6B21\u3001\u80DC\u573A\u548C\u79EF\u5206\u5BF9\u6240\u6709\u73A9\u5BB6\u53EF\u89C1\uFF0C\u8BF7\u4F7F\u7528\u6635\u79F0\u3002</p>
  <label for="teamName">\u8F66\u961F\u540D\u79F0</label>
  <input id="teamName" maxlength="12" autocomplete="off" enterkeyhint="done" placeholder="\u4F8B\u5982\u3000\u6781\u901F\u8F66\u961F">
  <p>1 \u81F3 12 \u4E2A\u5B57\uFF0C\u53EF\u7528\u6C49\u5B57\u3001\u5B57\u6BCD\u548C\u6570\u5B57\u3002</p>
  <p id="recoverTip">${Ws?"\u8001\u73A9\u5BB6\u8F93\u5165\u539F\u961F\u540D\uFF0C\u53EF\u8BFB\u53D6\u672C\u673A\u65E7\u7AD9\u5B58\u6863\u3002":"\u6362\u8BBE\u5907\u65F6\uFF0C\u8F93\u5165\u539F\u961F\u540D\u5E76\u5BFC\u5165\u81EA\u5DF1\u7684\u5B58\u6863\u6587\u4EF6\u3002"}</p>
  ${he("createTeam","\u8FDB\u5165\u8F66\u961F","full go")}
  <div class="switch">${Ws?he("loadOld","\u8BFB\u53D6\u65E7\u6863"):""}${he("loadFile","\u5BFC\u5165\u5B58\u6863\u6587\u4EF6")}</div>
  <input id="careerFile" hidden type="file" style="display:none" accept=".chugt,application/octet-stream"></div>`),Ae("#teamName").oninput=()=>{let n=Ae('[data-act="createTeam"]');n.hidden=!1,n.textContent="\u8FDB\u5165\u8F66\u961F",delete n.dataset.offline,Ae('[data-act="loadOld"]')?.classList.remove("go"),Ae("#recoverTip").textContent=""},Ae("#careerFile").onchange=async n=>{let e=n.target.files[0];if(e)try{if(e.size>3e6)throw Error();Of(wh(await e.text(),sc(Ae("#teamName").value)))}catch{Ae("#recoverTip").textContent="\u5BFC\u5165\u5931\u8D25\uFF0C\u8BF7\u6838\u5BF9\u8F66\u961F\u540D\u5E76\u4F7F\u7528\u81EA\u5DF1\u5BFC\u51FA\u7684\u5B8C\u6574\u5B58\u6863\u3002",n.target.value="",$o()}}}function Ph(){gi(ds(P).name)?Ta.sync():!P.introduced&&!P.history.length&&!P.race&&!P.report&&P.bank===100?$0():K0()}function Y0(){P.race?jf():P.report?wa():ls()}function en(n){_e=n,P.race&&!rn()&&(Nt=!0,bn?.silence());let e=$t[P.driver],t=P.people[P.driver],i=ot[P.track],s=P.race?.field[0];if(_e==="purchase"){let r=It[Gt],a=Qt(r.price-P.bank);Ut("\u8D2D\u4E70\u8D5B\u8F66",'<div class="summary"><strong>'+r.make+" "+r.name+"</strong><span>\u6C38\u4E45\u62E5\u6709</span></div>"+yt("\u552E\u4EF7",pt(r.price))+yt("\u5F53\u524D\u8D44\u91D1",pt(P.bank))+(a>0?yt("\u5C1A\u5DEE",pt(a)):yt("\u8D2D\u4E70\u540E\u4F59\u989D",pt(P.bank-r.price)))+"<p>\u8F66\u4EF7\u4EC5\u542B\u539F\u5382\u6D82\u88C5\uFF0C\u5176\u4ED6\u6D82\u88C5\u9700\u53E6\u8D2D\u3002\u8D2D\u5165\u540E\u53EF\u7528\u4E8E\u6240\u6709\u8D5B\u5B63\uFF0C\u8F66\u635F\u7EF4\u4FEE\u8D39\u53E6\u8BA1\u3002\u6BCF\u573A\u8FD8\u9700\u652F\u4ED8\u62A5\u540D\u8D39\u548C\u8F66\u624B\u85AA\u916C\u3002</p>"+he("buy",a>0?"\u8D44\u91D1\u4E0D\u8DB3":"\u786E\u8BA4\u8D2D\u4E70\u3000"+pt(r.price),"go full",a>0)+he("owned","\u8FD4\u56DE\u8F66\u8F86\u4E2D\u5FC3","full"))}if(_e==="roster"){let r=Ns,a=$t[r],o=P.people[r],c=Qt(2.4*(1-.15*P.upgrade[3]));Ut("\u8F66\u624B\u4E2D\u5FC3",`<div class="faces">${$t.map((l,h)=>he("select-"+h,hs(h)+`<b>${l.name}</b><small>${h===e.i&&P.people[h].contract?"\u51FA\u8D5B\u4E2D":P.people[h].contract?"\u5DF2\u7B7E\u7EA6":pt(_a(P,h))}</small>`,sn(r===h))).join("")}</div>
   <div class="profile">${hs(r)}<div><h2>${a.name} <small>LV.${o.lv}</small></h2><b class="accent">${a.talent}</b><p>${a.bio}</p></div></div>
   <div class="readings">${[["\u4F53\u80FD",Math.round(o.energy)+"%"],["\u4FE1\u4EFB",o.trust],["\u7ECF\u9A8C",o.xp+" / 100"],["\u5269\u4F59\u5408\u540C",o.contract+" \u7AD9"]].map(([l,h])=>`<div><small>${l}</small><b>${h}</b></div>`).join("")}</div>
   <h3>\u80FD\u529B\u8BAD\u7EC3 <span>\u53EF\u7528\u70B9\u6570 ${o.points}\u3000\xB7\u3000\u6BCF\u6B21 +2</span></h3>
   <div class="skills">${_g.map((l,h)=>`<div><b>${l}</b>${Rh(o.stats[h],"var(--green)")}<b>${o.stats[h]}</b>${he("train-"+h,o.stats[h]===99?"\u5DF2\u6EE1":o.points?"\u52A0\u70B9":o.coached?"\u5DF2\u8BAD\u7EC3":pt(c),"",o.stats[h]===99||!o.points&&(o.coached||!o.contract))}</div>`).join("")}</div>
   <p>\u6BCF\u5347\u4E00\u7EA7\u83B7\u5F97 2 \u70B9\u3002\u70B9\u6570\u7528\u5C3D\u540E\uFF0C\u7B7E\u7EA6\u8F66\u624B\u6BCF\u7AD9\u53EF\u4ED8\u8D39\u7279\u8BAD\u4E00\u6B21\u3002\u8F6E\u4F11\u4F1A\u6062\u590D\u4F53\u529B\uFF0C\u4FE1\u4EFB\u8D8A\u9AD8\u6267\u884C\u6307\u4EE4\u8D8A\u5FEB\u3002</p>
   ${yt("\u6BCF\u7AD9\u85AA\u916C",pt(a.salary))}${he("hire",o.contract?r===e.i?"\u5F53\u524D\u51FA\u8D5B\u8F66\u624B":"\u5B89\u6392\u51FA\u8D5B":(o.runs?"\u7EED\u7EA6":"\u7B7E\u7EA6")+" 5 \u7AD9\u5E76\u51FA\u8D5B\u3000"+pt(_a(P,r)),"go full",r===e.i&&o.contract)}`,"wide")}if(_e==="shop"&&Ut("\u8F66\u961F\u7814\u53D1",`${he("ledger",tt("chart",18)+" \u8D22\u52A1\u4E2D\u5FC3","full")}<p>\u7814\u53D1\u6210\u679C\u6C38\u4E45\u4FDD\u7559\uFF0C\u5BF9\u6240\u6709\u8D5B\u8F66\u90FD\u751F\u6548\u3002\u6BCF\u9879\u6700\u9AD8 4 \u7EA7\u3002</p>${Pd.map(([r,a],o)=>`<div class="facility"><div><b>${r} <em>Lv.${P.upgrade[o]}</em></b><p>${a}</p>${Rh(P.upgrade[o]*25)}</div>${he("build-"+o,P.upgrade[o]===4?"\u5DF2\u6EE1\u7EA7":"\u5347\u7EA7 "+pt(Id(P,o)),"",P.upgrade[o]===4)}</div>`).join("")}`),_e==="ledger"){let r=os(P);Ut("\u8D22\u52A1\u4E2D\u5FC3",`<h3>\u672C\u573A\u9884\u7B97</h3>${yt("\u62A5\u540D\u8D39",pt(r.entry))+yt("\u5DF2\u62E5\u6709\u8D5B\u8F66",P.owned.length+" / "+It.length)+yt(e.name+" \u85AA\u916C",pt(r.salary))+yt("\u51FA\u8D5B\u5408\u8BA1",pt(r.total),"line")+yt("\u5F85\u8FD8\u9884\u652F\u6B3E",pt(P.advance))}
   <p>\u8F66\u635F\u4F1A\u4EA7\u751F\u989D\u5916\u7EF4\u4FEE\u8D39\uFF0C\u6CD5\u62C9\u5229\u8D39\u7528\u6700\u9AD8\u3002\u8D44\u91D1\u4E0D\u8DB3\u51FA\u8D5B\u65F6\u53EF\u9884\u652F\u7F3A\u53E3\u52A0 1 \u4E07\uFF0C\u542B 10% \u624B\u7EED\u8D39\u3002\u7CFB\u7EDF\u6BCF\u573A\u4ECE\u51C0\u5956\u91D1\u4E2D\u62BD\u53D6\u6700\u591A 32% \u8FD8\u6B3E\u3002</p>
   ${P.bank<eh(P)?he("rescue","\u7533\u8BF7\u8D5B\u4E8B\u9884\u652F\u6B3E","full"):""}
   <h3>\u672C\u7AD9\u8D5E\u52A9</h3>${zf()}
   <h3>\u6700\u8FD1 20 \u573A\u6536\u652F</h3>${P.history.map(a=>yt("S"+Cs(a.season)+" \xB7 "+ot[a.track].town+" \xB7 "+(a.pos===7?"\u9000\u8D5B \xB7 "+vr(a):"P"+a.pos),ks(a.profit))).join("")||"<p>\u6682\u65E0\u5B8C\u8D5B\u8BB0\u5F55</p>"}`)}if(_e==="rank"){Ta.open();return}if(_e==="prepare"){(P.car!==1||ut.low)&&ki(1,!0,1).catch(()=>{});let r=P.plan,a=os(P),o=r.fuel/(19.7*(1-P.upgrade[0]*.015)*(e.i===4?.94:1));Ut("\u8D5B\u524D\u90E8\u7F72",`<div class="summary"><strong>${i.name} \xB7 5 \u5708</strong><span>${Fh()}</span></div>
   <div class="lineup" style="--team:${kh(P)}">
    <div class="carPhoto"><img id="lineupCar" alt="${Ar(P)}" hidden><b>${Ar(P)}</b></div>
    <div class="pilotPhoto">${hs(e.i)}<div><small>\u51FA\u8D5B\u8F66\u624B</small><b>${e.name}</b><small>\u4F53\u80FD ${Math.round(t.energy)}%</small></div></div>
   </div>
   ${Vd(P,!0)}
   <h3>\u9884\u8BA1\u964D\u96E8\u5F3A\u5EA6 <span>\u65F6\u95F4\u548C\u96E8\u91CF\u4F1A\u6709\u504F\u5DEE</span></h3>${Nh(i,Do(P))}
   <h3>\u8D77\u6B65\u8F6E\u80CE</h3>${Ih(r.tire,!1)}
   <h3>\u8D77\u6B65\u8F7D\u6CB9 <span id="rangeInfo">${r.fuel} L\u3000\u2248 ${o.toFixed(2)} \u5708</span></h3>
   <input aria-label="\u8D77\u6B65\u8F7D\u6CB9" data-slider="fuel" type="range" min="32" max="110" value="${r.fuel}"><p>\u6CB9\u8D8A\u591A\uFF0C\u52A0\u901F\u8D8A\u6162\u3001\u78E8\u80CE\u8D8A\u5FEB\u3002\u5747\u8861\u6CB9\u8017\u7EA6 ${(r.fuel/o).toFixed(1)} \u5347 / \u5708\uFF0C\u8017\u5C3D\u5C06\u9000\u8D5B\u3002</p>
   <h3>\u4E0B\u538B\u529B</h3><div class="switch">${th.map((c,l)=>he("wing-"+l,c,sn(l===r.wing))).join("")}</div><p>\u5C0F\u5C3E\u7FFC\u63D0\u5347\u76F4\u7EBF\u901F\u5EA6\uFF0C\u5927\u5C3E\u7FFC\u63D0\u5347\u5F2F\u9053\u6293\u5730\u3002</p>
   <h3>\u8D5E\u52A9\u76EE\u6807</h3>${zf()}
   ${yt("\u62A5\u540D "+a.entry+"\u3000\u85AA\u916C "+a.salary+" \u4E07","\u5171 "+pt(a.total),"line")}
   ${t.contract?P.bank<a.total?he("ledger","\u8D44\u91D1\u4E0D\u8DB3\uFF0C\u524D\u5F80\u8D22\u52A1\u4E2D\u5FC3","go full"):he("start","\u53D1\u8F66\u3000"+tt("next"),"go full"):he("roster","\u5408\u540C\u5230\u671F\uFF0C\u524D\u5F80\u7EED\u7EA6","go full")}`),J0()}_e==="red"&&wS(),_e==="pit"&&(Ut("\u7EF4\u4FEE\u533A\u6307\u4EE4 \xB7 \u7B2C "+Ls(P.race)+" \u5708\u8FDB\u7AD9",`<div class="summary"><strong id="boxDistance">\u8DDD\u5165\u53E3 ${Math.ceil(mn(P.race))} m</strong><span>${rn()?"\u6BD4\u8D5B\u7EE7\u7EED \xB7 1\xD7":"\u6A21\u62DF\u5DF2\u6682\u505C"}</span></div>
   <h3>\u8FDB\u7AD9\u6362\u80CE <span>\u5F53\u524D\u4E3A${Ai[s.tire][1]} \xB7 \u5269\u4F59 ${Math.round(Is(s))}%</span></h3>${Ih(ct.tire,!0)}
   <h3>\u52A0\u6CB9\u91CF <span id="fuelQty">+${ct.fuel} L</span></h3><input aria-label="\u52A0\u6CB9\u91CF" data-slider="add" type="range" min="0" max="110" value="${ct.fuel}">
   <p id="estimate"></p>
   ${he("finishFuel","\u6309\u5F53\u524D\u8282\u594F\u8865\u81F3\u5B8C\u8D5B","fuelAssist")}
   ${he("repair",(ct.fix?"\u2713 ":"")+"\u4FEE\u590D\u8F66\u635F "+Math.ceil(s.damage)+"%","full "+sn(ct.fix),!s.damage)}
   <h3>\u9884\u8BA1\u505C\u7AD9 <span id="duration"></span></h3>
   <p>\u53E6\u8BA1\u8FDB\u51FA\u7EF4\u4FEE\u533A\u7684\u9650\u901F\u65F6\u95F4\uFF0C\u6CB9\u7BB1\u5BB9\u91CF 110 L\u3002\u5165\u7AD9\u540E\u65E0\u6CD5\u53D6\u6D88\u3002</p>
   ${he("confirmPit",Z0(P.race),"full go",ct.tire===-1&&!ct.fuel&&!ct.fix)+(s.pit?he("cancelPit","\u53D6\u6D88\u8FDB\u7AD9","full"):"")}`),Jo()),_e==="help"&&Q0()}function J0(){let n=Ae("#lineupCar"),e=n&&Dt?.thumbnail();n&&e&&(n.src=e,n.hidden=!1)}function Bf(){let n=P.offer;if(!n)return"";let e=["","\u593A\u51A0","\u8FDB\u5165\u524D\u4E8C","\u767B\u4E0A\u9886\u5956\u53F0"][n.goal];return`<section class="invitation">
 <small>${n.accepted?"\u5DF2\u7B7E\u7EA6":"\u8D5E\u52A9\u9080\u7EA6"}\u3000/\u3000\u4EC5\u9650\u4E0B\u4E00\u573A</small>
 <div class="row"><b>${n.name}</b><strong>+${pt(n.reward)}</strong></div>
 <p>${n.reason}\uFF0C${n.name}\u5E0C\u671B\u51A0\u540D\u4F60\u7684\u4E0B\u4E00\u573A\u6BD4\u8D5B\u3002${e}\u5373\u53EF\u83B7\u5956\uFF0C\u672A\u8FBE\u6807\u65E0\u5956\u91D1\u3001\u4E0D\u6263\u6B3E\u3002${n.accepted?"\u672C\u6B21\u5DF2\u66FF\u4EE3\u5E38\u89C4\u8D5E\u52A9\u3002":"\u7B7E\u7EA6\u5C06\u66FF\u4EE3\u8BE5\u573A\u5E38\u89C4\u8D5E\u52A9\u3002"}</p>
 ${n.accepted?"":`<div class="switch">${he("rejectOffer","\u62D2\u7EDD")+he("acceptOffer","\u63A5\u53D7\u8D5E\u52A9","go")}</div>`}
 </section>`}function MS(){let n=P.offer,e=P.report;!n||n.accepted||n.presented||!e||setTimeout(()=>{if(P.report!==e||n!==P.offer||n.accepted||n.presented||_e)return;n.presented=!0,lt();let t=["","\u62FF\u4E0B\u51A0\u519B","\u8DD1\u8FDB\u524D\u4E8C","\u767B\u4E0A\u9886\u5956\u53F0"][n.goal],i=e.pos===1?"\u7ECF\u7406\uFF0C\u606D\u559C\u4F60\u4EEC\u593A\u51A0\uFF01":"\u7ECF\u7406\uFF0C\u4F60\u4EEC\u5DF2\u7ECF\u8FDE\u7EED "+P.topFiveRun+" \u573A\u8FDB\u5165\u524D\u4E94\u4E86\uFF0C\u8868\u73B0\u5F88\u7A33\uFF01";_e="partnership",Ut("\u8D5B\u540E\u9080\u7EA6",`<div class="pitch">
   <div class="managerArt" role="img" aria-label="\u8D5E\u52A9\u7ECF\u7406\u6797\u60A6"><span><b>\u6797\u60A6</b> \u8D5E\u52A9\u7ECF\u7406</span></div>
   <div class="terms"><small>\u4E0B\u4E00\u7AD9\u72EC\u5BB6\u8D5E\u52A9</small><h2>${n.name}</h2>
    <p>${i}${n.name}\u60F3\u8D5E\u52A9\u4F60\u4EEC\u4E0B\u4E00\u7AD9\u3002\u53EA\u8981${t}\uFF0C\u5C31\u6709 <strong>${pt(n.reward)}</strong> \u5956\u91D1\u3002\u613F\u610F\u5408\u4F5C\u5417\uFF1F</p>
    <aside>\u4EC5\u4E0B\u4E00\u573A\u751F\u6548\uFF0C\u66FF\u4EE3\u5E38\u89C4\u8D5E\u52A9\u3002\u672A\u8FBE\u6807\u4E0D\u9886\u5956\u91D1\uFF0C\u4E5F\u4E0D\u6263\u6B3E\u3002</aside>
    <div class="switch">${he("rejectOffer","\u5A49\u62D2")}${he("acceptOffer","\u63A5\u53D7\u8D5E\u52A9","go")}</div>
   </div>
  </div>`,"sponsorMeeting")},1250)}function zf(){return P.offer?.accepted?Bf():Bf()+`<div class="switch sponsors">${gr.map((n,e)=>he("sponsor-"+e,`<b>${n[0]}</b><small>${n[1]} +${n[3]} \u4E07</small>`,sn(P.plan.sponsor===e))).join("")}</div><p>${gr[P.plan.sponsor][5]}</p>`}function Ih(n,e){return`<div class="switch tires">${Ai.map(([t,i,s,r],a)=>he((e?"tyre-":"tire-")+a,`<b><em style="color:${s}">${t}</em> ${i}</b><small>${r}</small>`,sn(n===a))).join("")}${e?he("keep","\u4E0D\u6362\u80CE",sn(n===-1)):""}</div>`}function SS(){let n=P.history.filter(e=>e.season===P.season).slice().reverse();return"<h3>\u672C\u5B63\u8D5B\u7A0B <span>"+n.length+" / "+va+" \u7AD9\u3000\xB7\u3000"+P.standings[0]+' \u5206</span></h3><div class="seasonRows">'+Array.from({length:va},(e,t)=>{let i=n[t],s=ot[i?.track??(P.track+t-n.length)%ot.length];return'<div class="'+(i?"played":"")+'"><small>R'+Cs(t+1)+"</small><b>"+s.town+"</b><span>"+(i?i.pos>6?"\u9000\u8D5B":"P"+i.pos:t===n.length?"\u4E0B\u4E00\u7AD9":"\u5F85\u8D5B")+"</span><strong>"+(i?"+"+i.pts:"\u2014")+"</strong></div>"}).join("")+"</div>"}function Z0(n){return Ls(n)===oh(n)?"\u786E\u8BA4\u6B64\u8F6E\u8FDB\u7AD9 \xB7 \u7B2C "+Ls(n)+" \u5708":"\u786E\u8BA4\u4E0B\u8F6E\u8FDB\u7AD9 \xB7 \u7B2C "+Ls(n)+" \u5708"}function wS(){let n=P.race,e=n.field[0],t=ot[n.track],i=n.order.indexOf(0)+1;rn()?ct??={...e.redChoice||{tire:-1,fuel:0,fix:!1}}:ct=n.red.order??={tire:-1,fuel:0,fix:!1},Ut("\u7EA2\u65D7\u4E2D\u65AD \xB7 \u91CD\u542F\u90E8\u7F72",`<div class="redLead">
  <small>RED FLAG\u3000/\u3000PIT LANE ${rn()?'<b id="redTimer"></b>':""}</small>
  <strong>${n.red.reason}</strong>
  <p>\u5168\u5458\u5DF2\u56DE P \u623F\uFF0C\u8F66\u8DDD\u5DF2\u7F29\u77ED\u3002\u4F60\u5C06\u4ECE P${i} \u91CD\u542F\uFF0C\u5269\u4F59 ${Ci(n).toFixed(2)} \u5708\u3002\u6B64\u65F6\u4F5C\u4E1A\u4E0D\u8BA1\u505C\u7AD9\u65F6\u95F4\u3002</p>
  </div>
  <h3>${Od(n.rain)} \xB7 \u8DEF\u9762\u6E7F\u5EA6 ${Math.round(n.wet*100)}% <span>\u964D\u96E8\u9884\u62A5</span></h3>${Nh(t,n.keys,n.t,n)}
  <h3>\u91CD\u542F\u8F6E\u80CE <span>\u5F53\u524D${Ai[e.tire][1]} \xB7 \u8010\u4E45 ${Math.round(Is(e))}%</span></h3>${Ih(ct.tire,!0)}
  <h3>\u8865\u5145\u71C3\u6CB9 <span id="fuelQty"></span></h3>
  <input aria-label="\u7EA2\u65D7\u8865\u6CB9\u91CF" data-slider="add" type="range" min="0" max="${Math.max(0,Math.ceil(110-e.fuel))}" value="${ct.fuel}">
  <p id="estimate"></p>
  ${he("finishFuel","\u6309\u5747\u8861\u8282\u594F\u8865\u81F3\u5B8C\u8D5B","fuelAssist")}
  ${he("repair",(ct.fix?"\u2713 ":"")+"\u4FEE\u590D\u8F66\u635F "+Math.ceil(e.damage)+"%","full "+sn(ct.fix),!e.damage)}
  ${he("restart",rn()?"\u786E\u8BA4\u65B9\u6848 \xB7 \u7B49\u5F85\u5168\u573A\u91CD\u542F":"\u786E\u8BA4\u65B9\u6848\u3000\xB7\u30001\xD7 \u6EDA\u52A8\u91CD\u542F","full go")}`,"redPlan"),Jo()}function Jo(){if(_e==="red"){let s=P.race,r=s.field[0],a=Math.min(110,r.fuel+ct.fuel),o=a/Ii(Dd(r));Ae("#fuelQty").textContent=r.fuel.toFixed(1)+" \u2192 "+a.toFixed(1)+" L",Ae("#estimate").textContent="\u9884\u8BA1\u7EED\u822A "+o.toFixed(2)+" \u5708\u3002"+(o<Ci(s)?"\u5F53\u524D\u6CB9\u91CF\u4E0D\u591F\u5B8C\u8D5B\u3002":""),Ae("#estimate").classList.toggle("neg",o<Ci(s)),lt();return}let n=P.race.field[0],e=mn(P.race)/ot[P.track].L,t=Math.min(110,n.fuel-Ii(n)*e+ct.fuel),i=Ae('[data-act="confirmPit"]');i.disabled=ct.tire===-1&&!ct.fuel&&!ct.fix,i.textContent=Z0(P.race)+(i.disabled?" \xB7 \u8BF7\u9009\u62E9\u4F5C\u4E1A":""),Ae("#fuelQty").textContent="+"+ct.fuel+" L",Ae("#duration").textContent=Bd({...n,fuel:Math.max(0,n.fuel-Ii(n)*e)},ct).toFixed(1)+" \u79D2",Ae("#estimate").textContent=(e>_r(n)?"\u5F53\u524D\u8282\u594F\u65E0\u6CD5\u62B5\u8FBE\u7EF4\u4FEE\u533A\u3002":"\u6309\u5F53\u524D\u8282\u594F\uFF0C\u51FA\u7AD9\u7EA6\u5269 ")+(e>_r(n)?"":""+Math.max(0,t).toFixed(1)+" L\uFF0C\u7EA6\u53EF\u8DD1 "+Math.max(0,t/Ii(n)).toFixed(2)+" \u5708\u3002")}function Q0(){Ut("\u5E2E\u52A9\u4E0E\u8BBE\u7F6E",`<div class="switch">${he("sound","\u97F3\u6548 "+(ut.sound?"\u5F00":"\u5173"),sn(ut.sound))+he("voice","\u8BED\u97F3 "+(ut.voice?"\u5F00":"\u5173"),sn(ut.voice))+he("quality",ut.low?"\u7701\u7535\u753B\u8D28":"\u6807\u51C6\u753B\u8D28")}</div>
 <p>\u97F3\u6548\u5305\u542B\u8D5B\u8F66\u58F0\u6D6A\u548C\u78B0\u649E\u58F0\u3002\u8BED\u97F3\u4F7F\u7528\u8BBE\u5907\u7684\u4E2D\u6587\u6717\u8BFB\u529F\u80FD\u3002\u82E5\u6D4F\u89C8\u5668\u4E0D\u652F\u6301\uFF0C\u4ECD\u53EF\u9605\u8BFB\u65E0\u7EBF\u7535\u5B57\u5E55\u3002\u5355\u4EBA\u8D5B\u5207\u5230\u540E\u53F0\u6216\u6253\u5F00\u7B56\u7565\u9762\u677F\u4F1A\u6682\u505C\u6BD4\u8D5B\u3002\u597D\u53CB\u8054\u673A\u5168\u7A0B 1 \u500D\u901F\uFF0C\u6253\u5F00\u9762\u677F\u4E0D\u6682\u505C\u3002\u8054\u673A\u623F\u95F4\u6682\u5B58\u8F66\u961F\u540D\u3001\u9635\u5BB9\u3001\u7B56\u7565\u53CA\u6BD4\u8D5B\u8FDB\u5EA6\uFF0C\u4F9B\u540C\u573A\u73A9\u5BB6\u540C\u6B65\u3002</p>
 <h3>\u8D5B\u8F66\u7EC4\u4EF6</h3><p>\u70B9\u8F66\u5E93\u4E2D\u7684\u8D5B\u8F66\u5373\u53EF\u67E5\u770B\u548C\u5B89\u88C5\u7EC4\u4EF6\uFF0C\u6BCF\u6B3E\u8D5B\u8F66\u5355\u72EC\u914D\u7F6E\u3002\u9996\u6B21\u4EA7\u751F\u8F66\u635F\u65F6\u968F\u673A\u635F\u574F\u4E00\u4EF6\uFF0C\u6B64\u540E\u6BCF\u7D2F\u8BA1 15% \u8F66\u635F\u518D\u635F\u574F\u4E00\u4EF6\uFF0C\u5373\u523B\u5931\u53BB\u5C5E\u6027\u52A0\u6210\u3002\u8FDB\u7AD9\u4FEE\u8F66\u4E0D\u80FD\u6062\u590D\u7EC4\u4EF6\u3002\u5355\u4EBA\u8D5B\u548C\u8054\u673A\u8D5B\u5747\u751F\u6548\u3002</p>
 <h3>\u8F66\u961F\u7ECF\u8425</h3><p>\u8D5E\u52A9\u54C1\u724C\u4EC5\u7528\u4E8E\u6E38\u620F\u6A21\u62DF\uFF0C\u6240\u6709\u9080\u7EA6\u548C\u91D1\u989D\u5747\u4E3A\u865A\u6784\u3002</p><p>\u65B0\u8F66\u961F\u6709 M4\u3001100 \u4E07\u73B0\u91D1\u548C\u7F57\u884D\u6770\u7684 5 \u7AD9\u5408\u540C\u3002\u5176\u4F59\u8D5B\u8F66\u53EF\u9884\u89C8\uFF0C\u8D2D\u5165\u540E\u6C38\u4E45\u62E5\u6709\u3002\u7B7E\u7EA6\u8F66\u624B\u53EF\u8DD1 5 \u7AD9\uFF0C\u7EED\u7EA6\u6309\u9996\u6B21\u7B7E\u7EA6\u8D39\u7684 30% \u6536\u53D6\u3002\u9996\u6B21\u593A\u51A0\u53EF\u83B7\u7279\u522B\u9080\u7EA6\u3002\u4E4B\u540E\u593A\u51A0\u6216\u6BCF\u8FDE\u7EED\u4E09\u573A\u8FDB\u524D\u4E94\u6709\u673A\u4F1A\u6536\u5230\u9080\u7EA6\u3002\u6536\u5230\u540E\u51B7\u5374\u4E09\u573A\uFF0C\u8DE8\u8D5B\u5B63\u4FDD\u7559\uFF0C\u5A49\u62D2\u4E5F\u8BA1\u5165\u51B7\u5374\u3002\u53EF\u5728\u8D5B\u540E\u3001\u8D22\u52A1\u4E2D\u5FC3\u6216\u4E0B\u6B21\u53D1\u8F66\u524D\u7B7E\u7EA6\uFF0C\u5956\u91D1\u53EA\u7ED3\u7B97\u4E00\u6B21\u3002\u6BCF\u7AD9\u7ED3\u7B97\u62A5\u540D\u8D39\u3001\u85AA\u916C\u3001\u7EF4\u4FEE\u3001\u5956\u91D1\u548C\u8D5E\u52A9\u3002\u8D5B\u540E\u8FDB\u5165\u8F66\u624B\u4E2D\u5FC3\u5206\u914D\u80FD\u529B\u70B9\uFF0C\u6216\u628A\u5956\u91D1\u6295\u5165\u7814\u53D1\u3002</p>
 <h3>\u8D5B\u9053\u955C\u5934</h3><p>\u5728\u4E3B\u9875\u6216\u8F6C\u64AD\u4E2D\u6309\u4F4F\u8D5B\u9053\u5730\u56FE\uFF0C\u62D6\u52A8\u67E5\u770B\u5F2F\u9053\u548C\u9644\u8FD1\u8F66\u8F86\uFF0C\u677E\u5F00\u8FD4\u56DE\u3002\u8F6C\u52A8\u6EDA\u8F6E\u7F29\u653E\u753B\u9762\uFF0C\u53CC\u51FB\u753B\u9762\u590D\u4F4D\u3002\u6BD4\u8D5B\u65F6\u67E5\u770B\u5730\u56FE\u4E0D\u4F1A\u6682\u505C\u8BA1\u65F6\u3002</p>
 <h3>\u8BFB\u61C2\u6BD4\u8D5B</h3><p>\u6A59\u8272\u5706\u70B9\u662F\u4F60\u7684\u8F66\uFF0C\u8F6C\u64AD\u53EA\u663E\u793A\u9644\u8FD1\u5BF9\u624B\u3002\u6392\u540D\u5854\u5217\u51FA\u4E0E\u524D\u8F66\u7684\u901A\u8FC7\u65F6\u95F4\u5DEE\u548C\u5F53\u524D\u8F6E\u80CE\u3002\u4F60\u7684\u8F66\u53D1\u751F\u78B0\u649E\u65F6\u4F1A\u6162\u653E\uFF0C\u968F\u540E\u6062\u590D 1 \u500D\u901F\u3002\u62D6\u52A8\u6ED1\u6746\u8C03\u6574\u6BD4\u8D5B\u901F\u5EA6\u3002\u8F6F\u80CE\u5728\u5E72\u5730\u6700\u5FEB\uFF0C\u9047\u5230\u79EF\u6C34\u6BD4\u786C\u80CE\u66F4\u65E9\u5931\u53BB\u6293\u5730\u529B\u3002\u8D5B\u9053\u6E7F\u5EA6\u6709\u6EDE\u540E\uFF0C\u964D\u96E8\u9884\u62A5\u4F1A\u6709\u504F\u5DEE\u3002\u5E72\u80CE\u5728\u660E\u663E\u79EF\u6C34\u65F6\u5BB9\u6613\u6253\u6ED1\uFF0C\u96E8\u80CE\u5728\u5E72\u5730\u5BB9\u6613\u8FC7\u70ED\u3002</p>
 <p>\u7559\u610F\u56DB\u6761\u8F6E\u80CE\u4E2D\u78E8\u635F\u6700\u4E25\u91CD\u7684\u4E00\u6761\u3002\u8010\u4E45\u4F4E\u4E8E 25% \u540E\u6293\u5730\u9010\u6E10\u4E0B\u964D\u3002\u62D6\u52A8\u6ED1\u6746\u8C03\u6574\u653B\u9632\u529B\u5EA6\uFF0C\u4E2D\u95F4\u4E3A\u5747\u8861\u3002\u4FDD\u80CE\u51CF\u5C11 26% \u57FA\u7840\u78E8\u635F\uFF0C\u4FDD\u6CB9\u964D\u4F4E 18% \u6CB9\u8017\uFF0C\u53EF\u53E0\u52A0\u4F7F\u7528\uFF0C\u4EE3\u4EF7\u662F\u5708\u901F\u53D8\u6162\u3002\u91CD\u6CB9\u4F1A\u62D6\u6162\u52A0\u901F\u5E76\u589E\u52A0\u80CE\u8017\u3002\u9EC4\u65D7\u4F1A\u8BA9\u5168\u573A\u51CF\u901F\uFF0C\u5012\u8BA1\u65F6\u671F\u95F4\u8F6C\u64AD\u6700\u9AD8 2 \u500D\u901F\u3002\u5BF9\u624B\u78B0\u649E\u4F1A\u5728\u53F3\u4E0A\u89D2\u663E\u793A\u73B0\u573A\u5FEB\u8BAF\u3002</p>
 <p>\u5C11\u6570\u6BD4\u8D5B\u4F1A\u51FA\u793A\u7EA2\u65D7\uFF0C\u6240\u6709\u5728\u8D5B\u8F66\u8F86\u8FD4\u56DE P \u623F\u3002\u53EF\u91CD\u65B0\u9009\u80CE\u3001\u52A0\u6CB9\u548C\u4FEE\u8F66\u3002\u6B64\u65F6\u4E0D\u8BA1\u505C\u7AD9\u65F6\u95F4\uFF0C\u539F\u8FDB\u7AD9\u8BA1\u5212\u53D6\u6D88\u3002\u4FDD\u7559\u6392\u540D\u4E0E\u88AB\u5957\u5708\u6570\uFF0C\u538B\u7F29\u8F66\u8DDD\uFF0C\u6309 1 \u500D\u901F\u6EDA\u52A8\u91CD\u542F\u3002\u7EA2\u65D7\u5708\u4E0D\u8BA1\u6700\u5FEB\u5708\uFF0C\u6BCF\u573A\u6700\u591A\u4E00\u6B21\u3002</p>
 <p>\u7EF4\u4FEE\u533A\u5165\u53E3\u5728\u7EC8\u70B9\u7EBF\u524D 185 \u7C73\uFF0C\u9519\u8FC7\u5C31\u8981\u7B49\u4E0B\u4E00\u5708\uFF0C\u6700\u540E\u4E00\u5708\u4E0D\u80FD\u518D\u8FDB\u7AD9\u3002\u8F66\u624B\u53EA\u5728\u95EE\u9898\u6301\u7EED\u65F6\u63D0\u9192\uFF0C\u6570\u636E\u4F1A\u6301\u7EED\u663E\u793A\u5728\u8F6C\u64AD\u65C1\u8FB9\u3002\u5355\u673A\u6BCF\u573A\u6709 20% \u6982\u7387\u8FDB\u5165\u591C\u8D5B\uFF0C\u524D\u706F\u81EA\u52A8\u5F00\u542F\u3002\u71C3\u6CB9\u8017\u5C3D\u6216\u8F66\u635F\u8FBE\u5230 100% \u5C06\u9000\u8D5B\u3002\u88AB\u5176\u4ED6\u8D5B\u8F66\u649E\u51FB\u65F6\uFF0C\u53E6\u6709 4% \u7684\u6982\u7387\u56E0\u6545\u969C\u9000\u8D5B\u3002</p>
 <h3>\u5206\u4EAB\u6E38\u620F</h3><p>\u5728\u8F66\u961F\u4E3B\u9875\u9996\u6B21\u6210\u529F\u590D\u5236\u6E38\u620F\u94FE\u63A5\uFF0C\u83B7\u5F97 100 \u4E07\u3001911 GT3 R \u548C\u695A\u535A\u6DB5\u7684 5 \u7AD9\u5408\u540C\u3002\u5DF2\u62E5\u6709\u8D5B\u8F66\u6216\u6301\u6709\u6709\u6548\u5408\u540C\uFF0C\u6BCF\u9879\u989D\u5916\u6298\u7B97 50 \u4E07\u3002\u6BCF\u4E2A\u5B58\u6863\u9650\u9886\u4E00\u6B21\uFF0C\u5F53\u524D\u51FA\u8D5B\u9635\u5BB9\u4FDD\u6301\u4E0D\u53D8\u3002</p><h3>\u73A9\u5BB6\u79EF\u5206\u699C\u4E0E\u5B58\u6863</h3><p>\u547D\u540D\u540E\u81EA\u52A8\u4E0A\u699C\uFF0C\u6240\u6709\u73A9\u5BB6\u5171\u4EAB\u603B\u699C\u3002\u6BCF\u573A\u6210\u7EE9\u6309\u540D\u6B21\u8BA1\u5206\uFF0C\u65AD\u7F51\u65F6\u4F1A\u6682\u5B58\u5E76\u91CD\u8BD5\u3002\u603B\u699C\u8DE8\u8D5B\u5B63\u7D2F\u8BA1\uFF0C\u6BCF\u5B63 4 \u7AD9\uFF0C\u9996\u7AD9\u53EF\u9009\uFF0C\u6309\u6FB3\u95E8\u3001\u6FB3\u5927\u5229\u4E9A\u3001\u65E5\u672C\u7684\u987A\u5E8F\u5FAA\u73AF\uFF0C\u7B2C\u56DB\u7AD9\u56DE\u5230\u63ED\u5E55\u8D5B\u573A\u3002\u540C\u4E00\u4E2A\u6D4F\u89C8\u5668\u4F1A\u6CBF\u7528\u8F66\u961F\u8EAB\u4EFD\uFF0C\u6E05\u9664\u7F51\u7AD9\u6570\u636E\u6216\u66F4\u6362\u8BBE\u5907\u4F1A\u521B\u5EFA\u65B0\u8EAB\u4EFD\u3002\u4EC5\u4E0A\u4F20\u968F\u673A\u8EAB\u4EFD\u6807\u8BC6\u3001\u961F\u540D\u3001\u6BD4\u8D5B\u7F16\u53F7\u548C\u540D\u6B21\u3002\u699C\u5355\u9002\u5408\u597D\u53CB\u95F4\u6BD4\u8F83\u3002</p><h3>\u7D20\u6750\u4E0E\u5B58\u6863</h3><p>\u672C\u673A\u6D4F\u89C8\u5668\u81EA\u52A8\u5B58\u6863\uFF0C\u65E0\u9700\u8D26\u53F7\u3002\u8D5B\u8F66\u6027\u80FD\u3001\u8DEF\u51B5\u53CA\u8D5B\u5236\u5747\u4E3A\u6E38\u620F\u8BBE\u5B9A\u3002\u8DEF\u7EBF\u53C2\u8003 <a href="https://www.macau.grandprix.gov.mo/uploads/media/official_programme/72mgp_programme.pdf#page=10" target="_blank" rel="noopener">\u6FB3\u95E8\u5927\u8D5B\u8F66\u573A\u520A</a>\u3001<a href="https://cardoracing.com/resources/wp-content/uploads/2021/06/CRS-Mount-Panorama.pdf" target="_blank" rel="noopener">\u5168\u666F\u5C71\u793A\u610F\u56FE</a>\u3001<a href="https://www.fsw.tv/guide/facility/racing.html" target="_blank" rel="noopener">\u5BCC\u58EB\u8D5B\u8F66\u573A</a>\uFF0C\u5F2F\u9053\u548C\u6D77\u62D4\u7ECF\u8FC7\u7B80\u5316\u3002</p>
 <h3>\u8F66\u8EAB\u6D82\u88C5</h3><p>8 \u6B3E\u8D5B\u8F66\u5404\u6709 3 \u5957\u5916\u89C2\u3002\u539F\u5382\u6D82\u88C5\u514D\u8D39\uFF0C\u5176\u4F59\u4E24\u5957\u5206\u522B\u4E3A 6 \u4E07\u548C 10 \u4E07\u6E38\u620F\u5E01\u3002\u53EF\u5148\u9884\u89C8\uFF0C\u8D2D\u4E70\u5BF9\u5E94\u8D5B\u8F66\u540E\u518D\u5355\u72EC\u89E3\u9501\u3002\u5DF2\u8D2D\u4E70\u7684\u6D82\u88C5\u53EF\u5728\u8F66\u8F86\u4E2D\u5FC3\u6216\u8D5B\u524D\u5207\u6362\u3002\u6D82\u88C5\u6309\u8F66\u578B\u4FDD\u5B58\uFF0C\u4E0D\u6539\u53D8\u6027\u80FD\u3002\u5BF9\u624B\u4E5F\u4F1A\u968F\u673A\u4F7F\u7528\u3002911 \u7C89\u9F99\u548C\u7EFF\u9F99\u6CBF\u7528 80 \u53F7\uFF0C\u5176\u4ED6\u8F66\u578B\u7684 14 \u6B3E\u65B0\u62C9\u82B1\u4E3A\u539F\u521B\u8BBE\u8BA1\u3002</p>
 <p>\u6050\u9F99\u8D5B\u8F66\u7531 <a href="https://sketchfab.com/VTX_car" target="_blank" rel="noopener">VTX</a> \u5236\u4F5C\u3002\u4F7F\u7528 <a href="https://sketchfab.com/3d-models/porsche-992-gt3-r-roxy-7c86ab48c79d4310b5618da1f74b57d3" target="_blank" rel="noopener">Roxy</a>\uFF08\u6765\u81EA <a href="https://github.com/n1lays1ngh/Racing-Game" target="_blank" rel="noopener">n1lays1ngh</a>\uFF09\u8F66\u8EAB\u4E0E <a href="https://sketchfab.com/3d-models/porsche-992-gt3-r-rexy-2febf6b976e147b391f96ae471dfc598" target="_blank" rel="noopener">Rexy</a>\uFF08\u6765\u81EA <a href="https://github.com/4drienlkl/adrien-portfolio" target="_blank" rel="noopener">4drienlkl</a>\uFF09\u6D82\u88C5\u3002\u7F51\u683C\u7CBE\u7B80\uFF0C\u91CD\u65B0\u9002\u914D\u6750\u8D28\u3001\u8F66\u8F6E\u548C\u5239\u8F66\u706F\u3002\u539F\u6A21\u578B\u53CA\u8FD9\u4E9B\u6539\u7F16\u7D20\u6750\u6309 <a href="https://creativecommons.org/licenses/by-nc-sa/4.0/" target="_blank" rel="noopener">CC BY-NC-SA 4.0</a> \u5171\u4EAB\uFF0C\u4EC5\u4F9B\u975E\u5546\u4E1A\u4F7F\u7528\u3002</p>
 <p>\u65B0\u8F66\u53C2\u8003 Black Snow \u7684 <a href="https://sketchfab.com/3d-models/ferrari-f40-52a66c41cfcd4f999fb1b1c49bf24d70" target="_blank" rel="noopener">Ferrari F40</a> \u548C <a href="https://sketchfab.com/3d-models/lamborghini-gallardo-lp560-86691e28bae34cffa896b148c895e58d" target="_blank" rel="noopener">Lamborghini Gallardo LP560</a>\uFF08<a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener">CC BY 4.0</a>\uFF09\u3002F40 \u53D6\u81EA <a href="https://github.com/RahulBongu/ferrari" target="_blank" rel="noopener">RahulBongu</a> \u7684\u516C\u5F00\u526F\u672C\uFF0CGallardo \u53D6\u81EA <a href="https://github.com/Sunil56224972/Wretched-Lab-Nfs-Unbound-Virtual-Lab" target="_blank" rel="noopener">Sunil56224972 \u7684\u8F66\u8F86\u5C55\u793A\u9879\u76EE</a>\uFF0C\u8BE5\u526F\u672C\u672A\u9644\u539F\u4F5C\u8005\u4FE1\u606F\u3002\u4E24\u6B3E\u5747\u91CD\u65B0\u5904\u7406\u7F51\u683C\u3001\u6750\u8D28\u3001\u73AF\u5883\u906E\u853D\u3001\u8F66\u53F7\u548C\u6D82\u88C5\u3002</p>
 <p>\u9996\u6279\u516D\u6B3E\u57FA\u7840\u8F66\u578B\u7531 <a href="https://sketchfab.com/BlackSnow02" target="_blank" rel="noopener">Black Snow</a> \u521B\u4F5C\uFF0C\u539F\u578B\u4E3A <a href="https://sketchfab.com/3d-models/bmw-m4-csl-2023-26d05968e63b4fc28205cbb9abb0ea41" target="_blank" rel="noopener">M4 CSL</a>\u3001<a href="https://sketchfab.com/3d-models/porsche-gt3-rs-e738eae819c34d19a31dd066c45e0f3d" target="_blank" rel="noopener">911 GT3 RS</a>\u3001<a href="https://sketchfab.com/3d-models/ferrari-599-gto-14b4f6d9f84d4e30be52a2158685d3ff" target="_blank" rel="noopener">599 GTO</a>\u3001<a href="https://sketchfab.com/3d-models/mersedes-benz-sl63-amg-free-f7a625e6f5de425e89e84ae2e92cad65" target="_blank" rel="noopener">SL63 AMG</a>\u3001<a href="https://sketchfab.com/3d-models/nissan-skyline-gtr-r35-7b142ea3376e4811a326256c59bbc7a2" target="_blank" rel="noopener">GT-R R35</a>\u3001<a href="https://sketchfab.com/3d-models/mclaren-senna-free-ea3e43a6eb004853a87fe9c58422eb96" target="_blank" rel="noopener">Senna</a>\u3002\u4F9D\u636E <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener">CC BY 4.0</a> \u6539\u5236\uFF0C\u8C03\u6574\u4E86\u7F51\u683C\u3001\u6750\u8D28\u3001\u8F66\u53F7\u3001\u73AF\u5883\u906E\u853D\u548C\u7A7A\u529B\u90E8\u4EF6\u3002Senna \u57FA\u4E8E <a href="https://github.com/parthgu/garage" target="_blank" rel="noopener">parthgu/garage</a> \u7684\u8F7B\u91CF\u7248\u672C\u3002\u73AF\u5883\u5149\u6765\u81EA <a href="https://polyhaven.com/a/studio_small_09" target="_blank" rel="noopener">Poly Haven</a>\u3002\u8F66\u624B\u7ACB\u7ED8\u7531\u73A9\u5BB6\u63D0\u4F9B\u3002</p>
 ${!P.link&&!rn()?"<h3>\u751F\u6DAF\u5B58\u6863</h3><p>\u6362\u8BBE\u5907\u524D\u5148\u5BFC\u51FA\u3002\u5728\u65B0\u8BBE\u5907\u8D77\u540D\u65F6\u586B\u5199\u539F\u961F\u540D\u5E76\u5BFC\u5165\u3002\u6587\u4EF6\u542B\u79EF\u5206\u699C\u8EAB\u4EFD\uFF0C\u8BF7\u52FF\u5206\u4EAB\u3002</p>"+he("exportCareer","\u5BFC\u51FA\u6211\u7684\u5B58\u6863","full"):""}
 ${rn()?he("retire","\u9000\u51FA\u8054\u673A\u8D5B","full"):he("reset","\u91CD\u65B0\u5F00\u59CB\u751F\u6DAF","full")}`)}function jf(){Xh();let n=P.race,e=n.field[0],t=ot[n.track];fi.innerHTML=Uh()+`<main class="race">
 <div class="timebar pane"><div class="raceName"><b>${t.name}</b><small id="sector"></small></div><b class="lap" id="lap"></b><div class="space"></div>
 ${n.online?'<div class="netClock" id="netClock">\u8054\u673A\u30001\xD7</div>':`<div class="speedRow">${he("pause",tt("pause"),"","","\u6682\u505C\u6216\u7EE7\u7EED")}<input aria-label="\u6BD4\u8D5B\u500D\u901F" data-slider="speed" type="range" id="speed" min="1" max="16" step="1" value="${En}"><b id="rate"></b></div>`}</div>
 <section class="broadcast pane"><div id="stage"></div><div id="redNotice" role="status"></div><div id="incident"></div><aside id="stewards" role="status" aria-live="polite"></aside><div id="startlights" aria-live="polite"></div>
 <div class="timing"><div class="tv-label" id="signal"></div><div id="tower"></div></div>
 <div class="live"><i></i> CHU GT\u3000<span>LIVE</span><small id="mobileSector"></small></div>
 <div id="sectors"></div><div class="videoInfo" id="videoInfo"></div>${M0()}</section>
 <section class="pane strategy">
 <div class="sectionTitle">${tt("flag",16)} \u5168\u573A\u4F4D\u7F6E <small id="pos"></small></div>
 <div class="mapArea">${Wf(t,!0)}<small class="mapCue">\u6309\u4F4F\u67E5\u770B</small></div>
 <div class="weather" id="weather"></div>
 <div id="forecast"></div>
 </section>
 <div class="pane telemetry">
 <div class="wheelbox"><div id="tires"></div></div>
 <div class="fuelbox" id="fuel"></div>
 </div>
<div class="comms pane">
 <div class="flex">${hs(P.driver)}<div><b>${e.name}</b><small id="body"></small></div><div class="space"></div><span class="autoRadio">${tt("soundwave",16)} \u8F66\u624B\u53CD\u9988</span></div>
 <div id="word" aria-live="polite"></div></div><div class="pane controls">
 <div class="orderRow"><span class="sectionTitle">${tt("tune",19)} \u8282\u594F\u6307\u4EE4</span><div class="paceRail" id="paceRail">
  <div class="paceLabels"><span>\u9632\u5B88</span><span>\u5747\u8861</span><span>\u8FDB\u653B</span></div>
  <div class="paceLine"><i></i></div>
  <input type="range" id="pace" data-slider="pace" aria-label="\u653B\u9632\u529B\u5EA6" min="-100" max="100" step="1" value="${ih(e)}">
 </div>
 ${he("saveTires",tt("wheel",17)+"\u4FDD\u80CE","economy",!1,"\u4FDD\u80CE\uFF0C\u51CF\u5C11 26% \u57FA\u7840\u78E8\u635F\uFF0C\u5F2F\u9053\u653E\u6162")}
 ${he("saveFuel",tt("fuel",17)+"\u4FDD\u6CB9","economy",!1,"\u4FDD\u6CB9\uFF0C\u51CF\u5C11 18% \u6CB9\u8017\uFF0C\u63D0\u524D\u677E\u6CB9")}
 ${he("pit",tt("tool",18)+"\u8FDB\u7AD9\u8BA1\u5212","pit")}</div>
 <div class="modeStatus" id="modeStatus"></div>
 </div>
 </main>`,Yo(),Vf(!0),Lh=-99,di(),Dt?.race(n,0,En)}function eb(){if(!rn()){if(P.race?.red?.time>=Bn){en("red");return}Nt=!Nt,Nt||Er(),di()}}var Lh=-99,xt=(n,e)=>{let t=Ae("#"+n);t&&t.innerHTML!==e&&(t.innerHTML=e)};function TS(n){let e=n.bulletin,t=Ae("#stewards");if(!e||!t||e.shown||n.t-e.t>11||n.online&&e.t===Uf)return;Uf=e.t,e.shown=!0;let i=e.pair.map(c=>"#"+Kt(c));t.innerHTML=`<div><b>\u4E8B\u6545\u5FEB\u8BAF</b><time>${br(e.t)}</time></div><canvas width="480" height="234" aria-label="\u4E8B\u6545\u73B0\u573A"></canvas><strong>${i.join(" / ")}\u3000${e.side?"\u64E6\u78B0":"\u8FFD\u5C3E"}</strong><small>${e.section} \xB7 \u9EC4\u65D7\u51CF\u901F</small>`;let s=t.querySelector("canvas"),r=s.getContext("2d"),[a,o]=e.pair;r.fillStyle="#414754",r.fillRect(0,0,480,234);for(let c=0;c<12;c++)r.fillStyle=c%2?"#e9ecf2":"#ce392e",r.fillRect(c*40,0,40,15),r.fillRect(c*40,219,40,15);for(let c of e.pair){let l=240+Math.max(-128,Math.min(128,(c.s-(a.s+o.s)/2)*35)),h=117+(c.x-(a.x+o.x)/2)*28;r.fillStyle=kh(c),r.fillRect(l-80,h-32,160,64),r.fillStyle="#0e121a",r.fillRect(l-45,h-26,85,52),r.fillStyle="#fff",r.textAlign="center",r.font="bold italic 26px Arial",r.fillText("#"+Kt(c),l,h+9)}t.className="on",Dt?.snapshot(n,e,s).catch(()=>{}),setTimeout(()=>{s.isConnected&&(t.className="")},5450),setTimeout(()=>{s.isConnected&&t.replaceChildren()},5800)}function di(){let n=P.race;if(!n)return;let e=n.field[0],t=ot[n.track],i=n.order.indexOf(0)+1,s=Math.max(0,Math.floor(e.s*3/t.L))%3;xt("sectors",[0,1,2].map(b=>{let x=e.splits?.[b];return'<div class="'+(s===b?"now":x?.good?"best":x?"slow":"")+'"><i></i>S'+(b+1)+" <span>"+(s===b?Math.max(0,n.t-(e.splitStart||0)).toFixed(1):x?x.time.toFixed(1):"\u2014")+"</span></div>"}).join("")),xt("lap",`LAP ${oh(n)} <span>/ ${Jn}</span>`);let r=n.started===!1,a=n.red,o=a?.time>=Bn,c=Math.max(0,Math.min(5,Math.floor((n.lights-.46)/.8)+1)),l=Ae("#startlights");l.className=r?"waiting":n.t<.74?"out":"hidden",(r||n.t<.75)&&xt("startlights","<div>"+[0,1,2,3,4].map(b=>'<i class="'+(r&&c>b?"on":"")+'"></i>').join("")+"</div><b>"+(Nt?"\u5DF2\u6682\u505C":r?"\u51C6\u5907\u53D1\u8F66":"\u8D77\u8DD1")+"</b>"),!Nt&&n.lights!==void 0&&n.t<1&&l.dataset.lit!==String(r?c:6)&&(l.dataset.lit=String(r?c:6),c>0&&Er(r?535:1180)),xt("sector",(r?"\u53D1\u8F66\u533A":t.section(e.s))+"\u3000"+br(n.t)),xt("mobileSector",(r?"\u53D1\u8F66\u533A":t.section(e.s))+"\u3000"+br(n.t)),xt("pos","P"+i+" / 6"),xt("signal",a?"\u7EA2\u65D7\u3000\u6682\u505C":n.restartUntil>n.t?"\u7EFF\u65D7\u3000\u91CD\u542F":Nt?"\u2161\u3000\u5DF2\u6682\u505C":n.yellow?"\u9EC4\u65D7\u3000"+Math.ceil(n.yellow)+"s":"LAP\u3000"+oh(n)+" / "+Jn),Ae("#signal").classList.toggle("caution",!!n.yellow&&!Nt);let h=a?77*be(1-(a.time-.8)/3.35):e.v*3.6,u=o?"\u5F85\u547D":a?"\u56DE\u7AD9":e.dnf?"\u9000\u8D5B":e.finish?"\u5B8C\u8D5B":r?"\u5F85\u53D1":e.service?"\u7EF4\u4FEE":h<1?"\u9759\u6B62":e.braking?"\u5236\u52A8":e.load>.18?"\u52A0\u901F":"\u5DE1\u822A";S0(Ae("#kmh"),h,u),xt("redNotice",a?"<small>RACE CONTROL\u3000/\u3000RED FLAG</small><strong>\u7EA2\u65D7\u4E2D\u65AD\u3000"+(o?"\u5168\u5458\u5F85\u547D":"\u5168\u5458\u8FD4\u56DE P \u623F")+"</strong><span>"+a.reason+"</span>":""),Ae("#redNotice").className=a?a.time<1.65?"flagIntro":"inPit":"",Ae("#signal").classList.toggle("green",!a&&n.restartUntil>n.t),xt("videoInfo",`<b>P${i}</b><span>#${Kt(e)}\u3000${Ar(e)}<small>${e.box?e.service?"\u7EF4\u4FEE\u4E2D\u3000"+e.service.toFixed(1)+" \u79D2":"\u7EF4\u4FEE\u533A\u9650\u901F":e.spin>0?"\u6253\u6ED1\u5931\u63A7":"\u6700\u4F73\u5708\u3000"+Po(e.best)}</small></span>`);let d=Math.min(...n.field.map(b=>b.best||1/0));xt("tower",n.order.map((b,x)=>{let M=n.field[b],w=It[M.car],T=Ai[M.tire],[E,y]=t.xy(a&&!M.dnf?-48-(M.gridId??M.id)*14:M.s),_=Ae("#dot"+b);return _.setAttribute("cx",15+310*E),_.setAttribute("cy",14+310/t.aspect*y),_.style.opacity=M.dnf?.3:1,`<div class="${b?"":"mine"}"><b>${x+1}</b><i style="background:${kh(M)}"></i><strong class="${M.team?"humanName":""}" title="${M.team||w.name}">${M.team||(M.car===6?"F40":w.make.slice(0,3).toUpperCase())}</strong><small class="fastest">${M.best===d?"\u25C6":""}</small><em style="color:${T[2]}">${T[0]}</em><span>${r?"\u2014":a&&!M.dnf||M.box?"PIT":Wg(n,b)}</span></div>`}).join("")),xt("weather",`<span>${n.night&&!n.online?'<b class="moon">\u263E \u591C\u8D5B</b>':tt("rain",17)} ${Od(n.rain)}\u3000${Math.round(n.air??[28,23,20][n.track])}\xB0C</span><b>\u8DEF\u9762\u6E7F\u5EA6 ${Math.round(n.wet*100)}%</b>`),n.t-Lh>4&&(xt("forecast","<small>\u964D\u96E8\u9884\u62A5 \xB7 \u5B9E\u65F6\u4FEE\u6B63</small>"+Nh(t,n.keys,n.t||.01,n)),Lh=n.t),xt("tires",`<div class="row"><b style="color:${Ai[e.tire][2]}">${Ai[e.tire][1]}</b><small>\u8010\u4E45 / \u80CE\u6E29</small></div><div class="wheels">${e.hp.map((b,x)=>`<div><small>${["\u5DE6\u524D","\u53F3\u524D","\u5DE6\u540E","\u53F3\u540E"][x]}</small><b>${Math.round(b)}%</b> ${Math.round(e.temp[x])}\xB0${Rh(b,b<22?"#ff623a":b<44?"#ffbf52":"var(--green)")}</div>`).join("")}</div>`),xt("fuel",`<div class="row"><b>${tt("fuel",17)} \u71C3\u6CB9</b><b>${e.fuel.toFixed(1)} L</b></div>${Rh(e.fuel/1.1,"#6ba7ff")}${yt("\u9884\u8BA1\u7EED\u822A",_r(e).toFixed(2)+" \u5708")+yt("\u5269\u4F59\u8D5B\u7A0B",Ci(n).toFixed(2)+" \u5708")+yt("\u8F66\u8EAB\u635F\u4F24",Math.ceil(e.damage)+"%"+(e.losses?.length?" \xB7 \u574F "+e.losses.length+" \u4EF6":""))}`),xt("body",`\u4F53\u80FD ${Math.round(e.stamina)}%\u3000\u4FE1\u4EFB ${e.trust}`);let f=n.radio.find(b=>b.by!==1);pS(f),xt("word",f?`<small>${f.t}\u3000${["\u8F66\u624B","\u9886\u961F","\u6280\u5E08"][f.by]}</small> ${f.word}`:"\u7B49\u5F85\u8F66\u624B\u53CD\u9988\u2026");let g=Ae('[data-act="pause"]'),v=!n.online&&!!n.impact;if(!n.online)g.innerHTML=tt(Nt?"play":"pause",18)+(Nt?" \u7EE7\u7EED":" \u6682\u505C"),Ae("#speed").disabled=r||v||!!a,+Ae("#speed").value!==En&&(Ae("#speed").value=En),xt("rate",v?"0.25\xD7":ya(n,En)+"\xD7");else if(xt("netClock",mt?.online()?mt.info?.catching?"\u540C\u6B65\u4E2D":n.code+"\u3000\xB7\u30001\xD7":"\u6B63\u5728\u91CD\u8FDE\u2026"),_e==="pit")if(!isFinite(mn(n))||e.box||a||e.dnf||e.finish)Lt(),tn("\u8FDB\u7AD9\u7A97\u53E3\u5DF2\u5173\u95ED");else{xt("boxDistance","\u8DDD\u5165\u53E3 "+Math.ceil(mn(n))+" m");let b=xn.querySelector(".bar strong");b&&(b.textContent="\u7EF4\u4FEE\u533A\u6307\u4EE4 \xB7 \u7B2C "+Ls(n)+" \u5708\u8FDB\u7AD9"),Jo()}TS(n),xt("incident",v?e.terminalHit!=null?"\u4E25\u91CD\u78B0\u649E \xB7 \u65E0\u6CD5\u7EE7\u7EED\u6BD4\u8D5B":"\u78B0\u649E\u6162\u653E\u30000.25\xD7":e.box?"PIT\u3000/\u3000"+(e.service>0?"\u505C\u8F66\u4F5C\u4E1A "+e.service.toFixed(1)+" \u79D2":e.served?"\u9A76\u51FA\u7EF4\u4FEE\u533A":"\u9A76\u5165\u7EF4\u4FEE\u533A"):n.after>n.t?"\u6062\u590D 1\xD7\u3000\u67E5\u770B\u8F66\u635F":""),Ae("#incident").classList.toggle("pitLive",!!e.box&&!v);let m=Ae("#pace");!m.matches(":active")&&!m.dataset.sending&&(m.value=ih(e)),ib(m);for(let b of["saveFuel","saveTires"])Ae('[data-act="'+b+'"]').setAttribute("aria-pressed",!!e[b]);Ae(".orderRow").querySelectorAll("input,.economy").forEach(b=>b.disabled=!!a||e.finish>0||e.dnf);let p=Ae('[data-act="pit"]');p.disabled=!!e.box||!isFinite(mn(n)),p.innerHTML=tt("tool",17)+(e.box?"\u7EF4\u4FEE\u533A":e.pit?"\u4FEE\u6539\u8BA1\u5212":"\u8FDB\u7AD9\u8BA1\u5212");let S=e.pit;if(xt("modeStatus",`<span><b id="paceValue">${Hf(+m.value)}</b>\u3000${e.reply?"\u4F20\u8FBE\u4E2D":Ii(e).toFixed(1)+" L/\u5708"}${e.saveTires?"\u3000\u78E8\u635F \u221226%":""}${e.saveFuel?"\u3000\u6CB9\u8017 \u221218%":""}</span><span>${e.box?"\u8FDB\u7AD9\u4F5C\u4E1A\u4E2D":S?"\u7B2C "+Ls(n)+" \u5708\u8FDB\u7AD9 \xB7 "+(S.tire<0?"\u4E0D\u6362\u80CE":Ai[S.tire][1])+" \xB7 +"+S.fuel+" L\u3000":""}${e.box?"":isFinite(mn(n))?"\u8DDD\u5165\u53E3 "+Math.ceil(mn(n))+" m":"\u65E0\u5269\u4F59\u7A97\u53E3"}</span>`),a&&(p.disabled=!o,p.textContent=o?"\u91CD\u542F\u90E8\u7F72":"\u5168\u5458\u56DE\u7AD9\u4E2D",g&&(g.textContent=o?"\u91CD\u542F\u90E8\u7F72":Nt?"\u7EE7\u7EED":"\u6682\u505C"),xt("modeStatus","<span>\u7EA2\u65D7\u671F\u95F4\u4E0D\u8BA1\u65F6\uFF0C\u539F\u8FDB\u7AD9\u8BA1\u5212\u5DF2\u53D6\u6D88\u3002</span><span>P"+i+" \u91CD\u542F</span>")),n.online){if(a){let b=Math.max(0,Math.ceil(Bn+Gd-a.time));xt("redTimer","\u3000"+b+" \u79D2\u540E\u91CD\u542F"),xt("modeStatus","<span>"+(e.redChoice?"\u65B9\u6848\u5DF2\u786E\u8BA4":"\u672A\u786E\u8BA4\u5C06\u7531\u8F66\u7EC4\u81EA\u52A8\u5904\u7406")+"</span><span>"+b+" \u79D2\u540E\u91CD\u542F</span>")}(e.finish||e.dnf)&&(p.disabled=!0,xt("incident",(e.dnf?vr(e):"\u5DF2\u51B2\u7EBF")+" \xB7 \u7B49\u5F85\u5176\u4ED6\u8F66\u961F\u5B8C\u8D5B"),xt("modeStatus","<span>\u6B63\u5728\u89C2\u6218</span><span>\u5168\u90E8\u73A9\u5BB6\u5B8C\u8D5B\u540E\u7EDF\u4E00\u7ED3\u7B97</span>"))}Nf&&xt("lite",`<strong>${t.section(e.s)}</strong>\u7B80\u5316\u8F6C\u64AD \xB7 ${e.name} \xB7 P${i}`)}function wa(){let n=P.report,e=$t[n.driver],t=P.people[n.driver];Ni<0&&(Ni=n.gridTable?0:1),fi.innerHTML=Uh()+`<main class="finish">
 <div class="finishTabs">${he("resultTab-0","\u6BD4\u8D5B\u56DE\u987E",sn(!jo))+he("resultTab-1","\u7ED3\u7B97\u4E0E\u8FD4\u56DE",sn(!!jo))}</div><section class="pane finalMain finishPanel"><small>S${Cs(n.season)} / ROUND ${Cs(n.round+1)}\u3000\xB7\u3000${ot[n.track].name}${n.night?"\u3000\xB7\u3000\u591C\u8D5B":""}</small>
 <div class="headline"><h1>${n.dnf?"\u9000\u8D5B":"P"+n.pos}</h1><div><b>${n.dnf?vr(n):kf(n.pts)+" \u8F66\u961F\u79EF\u5206"}</b><p>P${n.grid} \u8D77\u6B65\u3000\xB7\u3000${n.stops} \u6B21\u8FDB\u7AD9\u3000\xB7\u3000${n.incidents} \u6B21\u5931\u8BEF</p></div></div>
 <div class="readings"><div><small>\u51FA\u8D5B\u8F66\u8F86</small><b>${Ar(n)}</b></div><div><small>\u6700\u5FEB\u5708</small><b>${Po(n.best)}</b></div></div>
 <div class="switch reviewTabs">${n.gridTable?he("detailTab-0","\u8054\u673A\u8D5B\u679C",sn(Ni===0)):""}${he("detailTab-1","\u5355\u5708\u56DE\u987E",sn(Ni===1))}${he("detailTab-2","\u8D5B\u5B63\u8D5B\u7A0B",sn(Ni===2))}</div>
 ${Ni===0&&n.gridTable?"<h3>\u8054\u673A\u8D5B\u679C <span>6 \u53F0\u8D5B\u8F66</span></h3>"+n.gridTable.map((i,s)=>yt("P"+(s+1)+"\u3000"+(i.team||i.name+" \xB7 \u7535\u8111")+(i.mine?" \xB7 \u6211":""),i.dnf?vr(i):Po(i.finish),i.mine?"pos":"")).join(""):""}
 ${Ni===2?SS():""}
 <div ${Ni===1?"":"hidden"}>
 <h3>\u5355\u5708\u56DE\u987E <span>\u8F6E\u80CE\u53CA\u71C3\u6CB9\u4E3A\u8FC7\u7EBF\u8BFB\u6570</span></h3>
 ${n.logs.map((i,s)=>yt("L"+(s+1)+"\u3000"+(i.neutral?"\u7EA2\u65D7\u5708":Po(i.time)),Ai[i.tire][0]+" "+Math.round(i.hp)+"%\u3000"+i.fuel.toFixed(1)+" L\u3000\u6E7F\u5EA6 "+Math.round(i.wet*100)+"%")).join("")||"<p>\u672A\u8DD1\u5B8C\u9996\u5708</p>"}</div>
 </section>
 <section class="pane account finishPanel"><div class="profile">${hs(n.driver)}<div><h2>${e.name} <small>LV.${t.lv}</small></h2><span>\u7ECF\u9A8C +${n.xp}\u3000\u4FE1\u4EFB ${kf(n.morale)}</span><p>\u53EF\u5206\u914D\u80FD\u529B\u70B9 ${t.points}\u3000\xB7\u3000\u5408\u540C\u4F59 ${t.contract} \u7AD9</p></div></div>
 ${n.losses?.length?'<div class="lostParts"><b>\u7EC4\u4EF6\u635F\u574F \xB7 \u52A0\u6210\u5931\u6548</b><span>'+n.losses.map(i=>ei[i][2]).join("\u3001")+"\uFF0C\u8BF7\u5230\u8F66\u8F86\u4E2D\u5FC3\u91CD\u65B0\u8D2D\u4E70\u5B89\u88C5\u3002</span></div>":""}${Bf()}<h3>\u8D5B\u4E8B\u6536\u652F</h3>${yt("\u53C2\u8D5B\u6210\u672C",ks(-n.expense))+yt("\u540D\u6B21\u5956\u91D1",ks(n.bonus))+yt(n.sponsorName||"\u8D5E\u52A9\u7ED3\u7B97",ks(n.funds))+yt("\u7EF4\u4FEE\u8D39\u7528",ks(-n.repair))+(n.repay?yt("\u9884\u652F\u8FD8\u6B3E",ks(-n.repay)):"")+(n.end?yt("\u8D5B\u5B63\u5956\u91D1",ks(n.cup)):"")+yt("\u51C0\u6536\u76CA",ks(n.profit),"line")}
 ${he("rank","\u73A9\u5BB6\u79EF\u5206\u699C","full")}${he("next",(n.end?"\u8FDB\u5165\u4E0B\u4E2A\u8D5B\u5B63":"\u8FD4\u56DE\u8F66\u961F")+tt("next"),"go full")}</section></main>`,Yo(),MS()}var Gf=0,Th=0,Os=0,Fs=0,Eh=0;function tb(n){requestAnimationFrame(tb);let e=Math.min(.35,(n-Gf)/1e3);Gf=n,!P.race&&!P.report&&Gt<0&&!_e&&!zs&&!document.hidden&&Dt?.turn(n);let t=P.race;if(t?.online){if(!mt||!mt.info||zs||document.hidden){mt?.info||xt("netClock","\u6B63\u5728\u91CD\u8FDE\u2026"),bn?.silence();return}if(Os=mt.read(t,n),En=1,Nt=!1,t.done){qf();return}t.red?(bn?.silence(),!Wo&&t.red.time>=Bn&&!t.field[0].dnf&&!t.field[0].finish&&(Bs(),Wo=!0,ct=null,en("red"))):(Wo&&(Wo=!1,_e==="red"&&Lt(),Dt?.follow&&(Dt.follow.ready=!1)),ut.sound&&Ln&&!t.field[0].finish&&!t.field[0].dnf?(bn??=new zo(Ln),bn.play(t,1)):bn?.silence()),(n-Fs>=105||!t.started)&&(di(),Fs=n),n-Eh>=(ut.low?47:15)&&(Dt?.race(t,Os,1),Eh=n),n-Th>3e3&&(lt(),Th=n);return}if(!t||Nt||_e||zs||document.hidden){bn?.silence();return}let i=!!t.impact;if([Os,En]=Ug(t,e,En,Os,hh),!i&&t.impact&&(Bs(),lt()),t.red){bn?.silence(),t.red.time===0&&(Bs(),lt(),Er(260),Fs=-999,Ae("#stewards").className=""),(n-Fs>=80||t.red.time>=Bn)&&(di(),Fs=n),Dt?.race(t,0,1),t.red.time>=Bn&&(Nt=!0,en("red"),lt());return}if(!t.done&&ut.sound&&Ln?(bn??=new zo(Ln),bn.play(t,ya(t,En))):bn?.silence(),i!==!!t.impact&&(Fs=-999),t.done){Nt=!0,Ld(P,t),lt(),Ta.sync(),Ko(P.report.dnf?"\u6BD4\u8D5B\u7ED3\u675F":"\u65B9\u683C\u65D7",P.report.dnf?"\u9000\u8D5B \xB7 "+vr(P.report):"P"+P.report.pos+"\u3000/\u3000+"+P.report.pts+" \u5206",wa),Er(990);return}(n-Fs>=105||t.started===!1)&&(di(),Fs=n),n-Eh>=(ut.low?47:15)&&(Dt?.race(t,Os,ya(t,En)),Eh=n),n-Th>2e3&&(lt(),Th=n)}function nb(){P.race&&(Nt=!rn(),bn?.silence(),zs||di(),window.speechSynthesis?.cancel()),lt()}document.addEventListener("visibilitychange",()=>{document.hidden&&nb()});window.addEventListener("pagehide",nb);function Hf(n){return n?(n<0?"\u9632\u5B88 ":"\u8FDB\u653B ")+Math.abs(n)+"%":"\u5747\u8861"}function ib(n){let e=+n.value,t=n.closest(".paceRail");t.style.setProperty("--power",Math.abs(e)/2+"%"),t.dataset.side=Math.sign(e),n.setAttribute("aria-valuetext",Hf(e)),xt("paceValue",Hf(e))}document.addEventListener("change",n=>{let e=n.target;if(!(e.dataset.slider!=="pace"||!P.race||e.disabled))if(rn()){if(!mt)return;let t=+e.value;e.dataset.sending=String(t),mt.send("pace",{value:t})?.finally(()=>{e.dataset.sending===String(t)&&delete e.dataset.sending})}else lt()});document.addEventListener("input",n=>{let e=n.target,t=+e.value;e.dataset.slider==="pace"&&P.race&&!e.disabled&&(ib(e),rn()||sh(P.race,t)),e.dataset.slider==="speed"&&!rn()&&P.race&&!P.race.impact&&!P.race.red&&P.race.started!==!1&&(En=t,xt("rate",ya(P.race,En)+"\xD7")),e.dataset.slider==="fuel"&&(P.plan.fuel=t,Ae("#rangeInfo").textContent=t+" L\u3000\u2248 "+(t/(19.7*(1-.015*P.upgrade[0])*(P.driver===4?.94:1))).toFixed(2)+" \u5708",lt()),e.dataset.slider==="add"&&(ct.fuel=t,Jo())});document.addEventListener("keydown",n=>{if(!(zs||_e==="greet")){if(_e==="register"){n.key==="Enter"&&!n.isComposing&&n.target.id==="teamName"&&(Ae('[data-act="createTeam"]').hidden?Ae('[data-act="loadOld"]'):Ae('[data-act="createTeam"]')).click();return}if(_e==="join"&&n.key==="Enter"&&n.target.id==="joinCode"){Ae('[data-act="joinRoom"]')?.click();return}if(n.key==="Escape"&&_e){if(j0("close"))return;Lt(),P.race&&di();return}n.code==="Space"&&P.race&&!_e&&n.target.tagName!=="BUTTON"&&(n.preventDefault(),eb())}});var V0=!1;document.addEventListener("click",n=>{if(zs)return;let e=n.target.closest("button");if(_e==="greet"){e?.dataset.act==="hello"?$0(1):e?.dataset.act==="signUp"&&(P.introduced=!0,lt(),K0());return}if(_e==="register"){["createTeam","loadOld","loadFile"].includes(e?.dataset.act)&&yS(e.dataset.act);return}if(n.target===xn){if(["room","connecting"].includes(_e))return;Lt(),P.race&&di();return}if(!e||e.disabled)return;let[t,i]=e.dataset.act.split("-"),s=Number(i),r=P.race;if(t==="exportCareer"){lt(),N0(P,ut);return}if(t==="shareGame"){bS();return}if(t!=="sound"&&Er(),clearTimeout(Df),Ah.classList.remove("open"),t==="detailTab"){Ni=s,wa();return}if(t==="resultTab"){jo=s,wa();return}if((t==="saveTires"||t==="saveFuel")&&r){let a=!r.field[0][t];rn()?mt?.send("save",{kind:t,on:a}):(Rg(r,t,a),lt(),di());return}if(!(vS(t,s)||j0(t,s))){if(["prevRank","nextRank","refreshRank"].includes(t)){Ta.open(t);return}if(t==="close")Lt();else if(t==="purchase")en("purchase");else if(t==="skin"&&kn[P.car][s]&&!P.race&&!P.report){let a=_e==="prepare";if(!mi(P,P.car,s)){Lt(),Oh=a,Us(P.car,s);return}if(!$h(P,P.car,s))return;lt(),ls(),a&&en("prepare")}else if(t==="sound"||t==="quality"||t==="voice"){let a=t==="quality"?"low":t;ut[a]=!ut[a],(!ut.sound||!ut.voice)&&window.speechSynthesis?.cancel(),t==="sound"&&ut.sound&&Er(),ut.sound||bn?.silence(),Dt&&(Dt.low=ut.low,Dt.draw()),Ae('[data-act="sound"]').innerHTML=tt(ut.sound?"sound":"mute",19),_e==="help"&&Q0()}else if(t==="reset")_e="reset",Ut("\u91CD\u65B0\u5F00\u59CB\u751F\u6DAF","<p>\u672C\u673A\u751F\u6DAF\u3001\u8D44\u91D1\u548C\u8F66\u624B\u6210\u957F\u5C06\u91CD\u65B0\u5F00\u59CB\u3002\u4FDD\u7559\u8F66\u961F\u8EAB\u4EFD\u3001\u603B\u699C\u79EF\u5206\u548C\u5F85\u540C\u6B65\u7684\u6210\u7EE9\u3002</p>"+he("erase","\u786E\u8BA4\u6E05\u9664\u5E76\u91CD\u5F00","full go")+he("close","\u4FDD\u7559\u5B58\u6863","full"));else if(t==="erase"){let a=ds(P);Lt(),P=nh(),P.weatherSeed=Math.floor(Math.random()*4294967296),P.friends=a,Nt=!0,Y0(),Ph()}else if(t==="select")Ns=s,en(_e);else if(t==="hire")Sg(P,Ns)?(Lt(),_e||ls(),tn($t[P.driver].name+" \u5DF2\u51FA\u8D5B\u5C31\u7EEA")):P.driver===Ns&&P.people[P.driver].runs?en("ledger"):tn("\u8FD8\u5DEE "+pt(_a(P,Ns)-P.bank)+" \u53EF\u7B7E\u7EA6");else if(t==="train"||t==="build")(t==="train"?wg(P,Ns,s):Tg(P,s))?(ls(),en(_e)):tn("\u8D44\u91D1\u4E0D\u8DB3");else if(t==="acceptOffer"||t==="rejectOffer")Cd(P,t==="acceptOffer")&&(_e==="partnership"&&Lt(),P.report?wa():en(_e),tn(P.offer?"\u5DF2\u7B7E\u7EA6\uFF0C\u4EC5\u4E0B\u4E00\u573A\u751F\u6548":"\u5DF2\u5A49\u62D2\uFF0C\u4FDD\u7559\u5E38\u89C4\u8D5E\u52A9"));else if(t==="rescue")Eg(P),Ch?P.people[P.driver].contract?Lt():(Ns=P.driver,en("roster")):(ls(),en(_e));else if(["wing","tire","sponsor"].includes(t))P.plan[t]=s,en(_e);else if(t==="start"){if(ch(P)){Os=0,Nt=!1,En=1,qo=0,lt(),Ko(P.race.night?"\u591C\u8D5B \xB7 \u8F66\u706F\u5DF2\u5F00\u542F":"\u5373\u5C06\u53D1\u8F66",ot[P.track].name+"\u3000/\u30005 \u5708",()=>{Lt(),jf()});return}}else if(t==="next")jo=0,Ni=-1,Ag(P),ls(),Ph(),window.scrollTo(0,0);else if(t==="pause")eb();else if(t==="mode")Hg(r,s);else if(t==="restart"&&_e==="red"&&r?.red){lh(r,ct)&&(En=1,Os=0,Lt(),lt(),Lh=-99,Dt?.follow&&(Dt.follow.ready=!1),Ko("\u7EFF\u65D7\u91CD\u542F","P"+(r.order.indexOf(0)+1)+"\u3000/\u3000\u6EDA\u52A8\u53D1\u8F66",()=>{Nt=!1,di(),Dt?.race(r,0,1)}));return}else if(t==="pit"&&r?.red)r.red.time>=Bn&&(rn()&&(ct=null),en("red"));else if(t==="pit")V0=!Nt,t==="pit"&&(ct=r.field[0].pit?{...r.field[0].pit}:{tire:-1,fuel:0,fix:!1}),en(t);else if(t==="finishFuel"){let a=r.field[0];ct.fuel=be(Math.ceil(Ci(r)*Ii(_e==="red"?Dd(a):a)+2-a.fuel),0,_e==="red"?Math.ceil(110-a.fuel):110),Ae('[data-slider="add"]').value=ct.fuel,Jo()}else t==="repair"?(ct.fix=!ct.fix,en(_e==="red"?"red":"pit")):t==="tyre"||t==="keep"?(ct.tire=t==="keep"?-1:s,en(_e==="red"?"red":"pit")):t==="confirmPit"||t==="cancelPit"?(Vg(r,t==="confirmPit"?ct:null),Lt(),Nt=!V0):["help","roster","shop","ledger","rank","prepare"].includes(t)&&(["prepare","join"].includes(_e)&&["roster","ledger"].includes(t)&&(Ch={mode:_e,code:Ae("#joinCode")?.value}),t==="roster"&&(Ns=P.driver),t==="prepare"&&Bs(),en(t));P.race&&di(),lt()}});var sb=Yh(P);sb&&lt();Y0();Ph();sb&&tn("\u5DF2\u8865\u53D1\u9996\u6B21\u5206\u4EAB\u5956\u91D1 100 \u4E07");P.link&&!P.report&&X0(P.link,!0);requestAnimationFrame(tb);})();
/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */

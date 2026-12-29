/* Flip Motion: a new 3D person generated from a picture. No ready-made body is used here.
   The generating is done by Microsoft's open TRELLIS.2 model, on its public Hugging Face page. */
import * as T from 'three';
import {GLTFLoader} from 'three/examples/jsm/loaders/GLTFLoader.js';
import {OrbitControls} from 'three/examples/jsm/controls/OrbitControls.js';
import {RoomEnvironment} from 'three/examples/jsm/environments/RoomEnvironment.js';
import {Client,handle_file} from '@gradio/client';
const SPACE='microsoft/TRELLIS.2',$=s=>document.querySelector(s);
/* ---------- kept on this phone ---------- */
const open_=()=>new Promise((ok,no)=>{const q=indexedDB.open('fm-fresh',1);q.onupgradeneeded=()=>q.result.createObjectStore('m');q.onsuccess=()=>ok(q.result);q.onerror=()=>no(q.error)});
const db=async(m,...a)=>{const d=await open_();return new Promise((ok,no)=>{const x=d.transaction('m','readwrite'),r=x.objectStore('m')[m](...a);x.oncomplete=()=>{d.close();ok(r.result)};x.onerror=()=>{d.close();no(x.error)}})};
const ls={get:k=>{try{return localStorage[k]||''}catch{return''}},set:(k,v)=>{try{v?localStorage[k]=v:delete localStorage[k]}catch{}}};
const say=(m,bad)=>{const q=$('#msg');q.textContent=m;q.classList.toggle('bad',!!bad)};
/* ---------- the picture, and the box round one person ---------- */
let im=null,box=null,drag=null,busy=false;const pc=$('#pic'),px=pc.getContext('2d');
function drawPic(){if(!im)return;px.drawImage(im,0,0,pc.width,pc.height);if(box){const [x,y,w,h]=norm();px.fillStyle='#1b1430b0';px.fillRect(0,0,pc.width,y);px.fillRect(0,y+h,pc.width,pc.height-y-h);px.fillRect(0,y,x,h);px.fillRect(x+w,y,pc.width-x-w,h);px.strokeStyle='#ffb81c';px.lineWidth=Math.max(3,pc.width/160);px.strokeRect(x,y,w,h)}}
const norm=()=>{const [a,b,c,d]=box;return[Math.min(a,c),Math.min(b,d),Math.abs(c-a),Math.abs(d-b)]};
const pos=e=>{const r=pc.getBoundingClientRect();return[(e.clientX-r.left)/r.width*pc.width,(e.clientY-r.top)/r.height*pc.height].map((v,i)=>Math.max(0,Math.min(i?pc.height:pc.width,v)))};
pc.onpointerdown=e=>{if(!im||busy)return;pc.setPointerCapture(e.pointerId);const p=pos(e);drag=[...p,...p]};
pc.onpointermove=e=>{if(!drag)return;const p=pos(e);drag[2]=p[0];drag[3]=p[1];if(Math.abs(drag[2]-drag[0])>pc.width*.03){box=drag;drawPic()}};
pc.onpointerup=pc.onpointercancel=()=>{if(!drag)return;drag=null;if(box){const n=norm();if(n[2]<pc.width*.05||n[3]<pc.height*.05)box=null}$('#whole').hidden=!box;drawPic()};
$('#whole').onclick=()=>{box=null;$('#whole').hidden=true;drawPic()};
async function setPic(f){try{im=await createImageBitmap(f)}catch{return say('That picture could not be opened. Try a JPG or PNG.',1)}const k=Math.min(1,2000/Math.max(im.width,im.height));pc.width=Math.round(im.width*k);pc.height=Math.round(im.height*k);box=null;$('#whole').hidden=true;$('#pw').hidden=false;$('#gen').disabled=false;$('#nm').value||=f.name.replace(/\.\w+$/,'').replace(/[_-]+/g,' ').slice(0,24);drawPic();say('If there is more than one person or view, draw a box round one full-body front view.')}
$('#up').onchange=e=>e.target.files[0]&&setPic(e.target.files[0]);
function cutOut(){const k=im.width/pc.width,[x,y,w,h]=box?norm().map(v=>v*k):[0,0,im.width,im.height],s=Math.min(1,1536/Math.max(w,h)),c=document.createElement('canvas');c.width=Math.round(w*s);c.height=Math.round(h*s);const g=c.getContext('2d');g.imageSmoothingQuality='high';g.drawImage(im,x,y,w,h,0,0,c.width,c.height);return new Promise(r=>c.toBlob(r,'image/png'))}
/* ---------- generating ---------- */
const why=e=>{const m=String(e?.message||e||'');if(/quota|exceeded/i.test(m))return 'The free time for today is used up, or no key is saved. Save your free Hugging Face key below, or try again tomorrow. ('+m.slice(0,160)+')';if(/token|auth|401|403/i.test(m))return 'Hugging Face did not accept the key. Check it below. ('+m.slice(0,160)+')';if(/fetch|network|connect|resolve|metadata/i.test(m))return 'The generator could not be reached. Check your internet, or its page may be down. ('+m.slice(0,160)+')';return 'The generator stopped: '+(m.slice(0,220)||'no reason given')};
const STEP={pending:'Waiting for a free computer',generating:'Generating the new person',complete:'Done'};
async function call(app,name,args,label){const job=app.submit(name,args);let out=null;const t=Date.now();for await(const m of job){if(m.type==='data')out=m.data;else if(m.type==='status'){if(m.stage==='error')throw new Error(m.message||'the generator reported an error');const p=m.progress_data?.at?.(-1),sec=Math.round((Date.now()-t)/1000);say(label+': '+(m.position>0?`number ${m.position+1} in the queue`:p?.desc?`${p.desc}${p.length?` ${p.index} of ${p.length}`:''}`:(STEP[m.stage]||'working').toLowerCase())+` (${sec} s)`)}}if(!out)throw new Error('nothing came back');return out}
const file=v=>{v=Array.isArray(v)?v[0]:v;v=v?.value??v;return v?.url||(typeof v==='string'?v:null)};
async function generate(){if(busy||!im)return;busy=true;$('#gen').disabled=true;let lock;try{lock=await navigator.wakeLock?.request('screen').catch(()=>{});const name=$('#nm').value.trim()||'New person',pic=await cutOut();say('Connecting to the generator');const connect=window.__connect||((s,o)=>Client.connect(s,o)),token=ls.get('fmHF');
  const app=await connect(SPACE,{events:['data','status'],...(token?{token}:{})});await app.predict('/start_session',[]).catch(()=>{});
  const clean=await call(app,'/preprocess_image',[handle_file(pic)],'Cutting the person out');const seed=Math.floor(Math.random()*2147483647);
  const r=await call(app,'/generate_glb',[clean[0],seed,$('#q').value,7.5,.7,12,5,7.5,.5,12,3,1,0,12,3,300000,+$('#q').value>1024?4096:2048],'Generating');
  const url=file(r);if(!url)throw new Error('no 3D file came back');say('Bringing the new person here');const g=await fetch(url,token?{headers:{Authorization:'Bearer '+token}}:{});if(!g.ok)throw new Error('the 3D file could not be fetched ('+g.status+')');const b=await g.arrayBuffer();await keep(name,b);app.close?.();say(name+' is ready. Turn him or her with one finger, zoom with two.')}
 catch(e){console.warn(e);say(why(e),1)}finally{lock?.release?.();busy=false;$('#gen').disabled=!im}}
$('#gen').onclick=generate;
/* ---------- looking at the result ---------- */
let R,scene,cam,ctl,cur=null,curB=null,curN='',H=1;
function start(){if(R)return;const cv=$('#view');R=new T.WebGLRenderer({canvas:cv,antialias:true,alpha:true});R.setPixelRatio(Math.min(2,devicePixelRatio));R.toneMapping=T.ACESFilmicToneMapping;R.shadowMap.enabled=true;R.shadowMap.type=T.PCFSoftShadowMap;scene=new T.Scene();scene.environment=new T.PMREMGenerator(R).fromScene(new RoomEnvironment(),.04).texture;scene.environmentIntensity=.75;const s=new T.DirectionalLight('#fff1dc',2.2);s.position.set(-2,4,3);s.castShadow=true;s.shadow.mapSize.set(2048,2048);Object.assign(s.shadow.camera,{left:-1.5,right:1.5,top:2,bottom:-1});s.shadow.bias=-.0004;s.shadow.normalBias=.01;scene.add(s);const f=new T.Mesh(new T.CircleGeometry(1.6,64),new T.ShadowMaterial({opacity:.3}));f.rotation.x=-Math.PI/2;f.receiveShadow=true;scene.add(f);cam=new T.PerspectiveCamera(28,1,.01,50);ctl=new OrbitControls(cam,cv);ctl.enableDamping=true;ctl.enablePan=false;ctl.minDistance=.4;ctl.maxDistance=9;R.setAnimationLoop(()=>{const w=cv.clientWidth,h=cv.clientHeight;if(cv.width!==Math.round(w*R.getPixelRatio())||cv.height!==Math.round(h*R.getPixelRatio())){R.setSize(w,h,false);cam.aspect=w/h;cam.updateProjectionMatrix()}ctl.update();R.render(scene,cam)})}
async function show(name,b){$('#vw').hidden=false;start();const g=await new GLTFLoader().parseAsync(b.slice(0),'');if(cur){scene.remove(cur);cur.traverse(o=>{o.geometry?.dispose();for(const m of[].concat(o.material||[])){m.map?.dispose();m.dispose()}})}const o=g.scene,B=new T.Box3().setFromObject(o),s=B.getSize(new T.Vector3()),c=B.getCenter(new T.Vector3()),k=1.8/s.y;o.scale.multiplyScalar(k);o.position.set(-c.x*k,-B.min.y*k,-c.z*k);H=1.8;let n=0;o.traverse(m=>{if(m.isMesh){m.castShadow=m.receiveShadow=true;n+=(m.geometry.index?.count||m.geometry.attributes.position.count)/3;for(const t of[m.material.map,m.material.normalMap])if(t)t.anisotropy=8}});cur=o;curB=b;curN=name;scene.add(o);$('#vn').textContent=name;$('#vi').textContent=`${Math.round(n).toLocaleString('en')} faces, ${(b.byteLength/1e6).toFixed(1)} MB. Generated from the picture, no bones yet.`;look('front');$('#vw').scrollIntoView({behavior:'smooth',block:'start'})}
const VW={front:[0,.95,4.4,.92],side:[4.4,.95,0,.92],back:[0,.95,-4.4,.92],face:[.12,1.66,1.05,1.62]};
function look(v){const [x,y,z,t]=VW[v];ctl.target.set(0,t,0);cam.position.set(x,y,z);ctl.update()}
document.querySelectorAll('[data-v]').forEach(b=>b.onclick=()=>look(b.dataset.v));
const isGlb=b=>b.byteLength>20&&new DataView(b).getUint32(0,true)===0x46546C67;
async function keep(name,b){if(!isGlb(b))throw new Error('that file is not a GLB');await show(name,b);const id='m'+Date.now().toString(36);await db('put',{name,b,at:Date.now()},id).catch(()=>say('Shown, but there was no room to keep it. Use Save GLB.',1));list()}
async function list(){const L=$('#list');try{const k=await db('getAllKeys'),v=await db('getAll');L.textContent='';$('#lw').hidden=!k.length;k.map((id,i)=>({id,...v[i]})).sort((a,b)=>b.at-a.at).forEach(m=>{const d=document.createElement('div'),a=document.createElement('button'),x=document.createElement('button');a.textContent=m.name;a.onclick=()=>show(m.name,m.b).catch(e=>say(why(e),1));x.textContent='Remove';x.className='q';x.onclick=async()=>{if(x.dataset.s){await db('delete',m.id);list()}else{x.dataset.s=1;x.textContent='Tap again to remove'}};d.append(a,x);L.append(d)})}catch{}}
$('#save').onclick=()=>{if(!curB)return;const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([curB],{type:'model/gltf-binary'}));a.download=curN.replace(/[^\w -]/g,'')+'.glb';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),6e4)};
$('#glb').onchange=async e=>{const f=e.target.files[0];if(!f)return;try{await keep(f.name.replace(/\.\w+$/,''),await f.arrayBuffer());say('Opened.')}catch(x){say('That file could not be opened as a GLB.',1)}e.target.value=''};
/* ---------- the free key ---------- */
const keyed=()=>{const h=!!ls.get('fmHF');$('#ks').textContent=h?'A key is saved on this device.':'No key saved yet.';$('#kx').hidden=!h};
$('#kb').onclick=()=>{const v=$('#key').value.trim();if(!/^hf_\w{20,}$/.test(v))return say('A Hugging Face key starts with hf_. Copy the whole key.',1);ls.set('fmHF',v);$('#key').value='';keyed();say('Key saved on this device.')};
$('#kx').onclick=()=>{ls.set('fmHF','');keyed();say('Key removed.')};
keyed();list();window.__C=Client;

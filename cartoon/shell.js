/* Flip Motion: the small part that is ready at once. It shows the first screen, takes a picture straight away,
   and brings in the 3D studio behind it. */
(()=>{const $=i=>document.getElementById(i),D=$('dlg'),uid=()=>Math.random().toString(36).slice(2,10);
const esc=s=>String(s).replace(/[&<>"']/g,c=>`&#${c.charCodeAt(0)};`),ic=n=>`<svg class="i"><use href="#${n}"/></svg>`;
let nT;const note=m=>{const n=$('note');n.textContent=m;n.hidden=false;clearTimeout(nT);nT=setTimeout(()=>n.hidden=true,4200)};
const sheetUI=(t,h)=>{$('dt').textContent=t;$('dbody').innerHTML=h;$('dbody').onclick=null;if(!D.open)D.showModal();D.scrollTop=0;return $('dbody')};
$('dx').onclick=()=>D.close();D.addEventListener('click',e=>{if(e.target===D)D.close()});
const shrink=(im,max)=>{const k=Math.min(1,max/Math.max(im.width,im.height)),c=document.createElement('canvas');c.width=Math.max(1,Math.round(im.width*k));c.height=Math.max(1,Math.round(im.height*k));c.getContext('2d').drawImage(im,0,0,c.width,c.height);return c};
const give=async(name,data)=>{const a=document.createElement('a');a.href=URL.createObjectURL(data instanceof Blob?data:new Blob([data]));a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),12e4)};
window.FM={up:Promise.resolve(),db:null,assets:null,uid,esc,ic,note,D,sheetUI,shrink,give,pend:null};
/* ---------- the first screen works before the studio has arrived ---------- */
const say=m=>$('bsay').textContent=m;$('btext').oninput=e=>FM.ptext=e.target.value;$('bfile').onchange=e=>{const f=[...e.target.files];if(!f.length)return;FM.pend=f;say('Got it. Opening the studio.')};
let tries=0;const get=()=>new Promise((ok,no)=>{const q=document.createElement('script');q.src='cine/studio.js'+(tries?'?t='+tries:'');q.onload=ok;q.onerror=()=>{q.remove();no()};document.body.append(q)});
async function start(){$('bagain').hidden=true;for(;;){try{await get();break}catch{if(++tries>3){say('Your connection dropped before the 3D studio could open.');$('bagain').hidden=false;return}say('Slow connection. Trying again.');await new Promise(r=>setTimeout(r,1500*tries))}}
 try{if($('btext').value.trim())FM.ptext=$('btext').value;await FMV.open();$('boot').remove()}catch(e){console.error(e);say('The 3D studio could not open here. Please update Chrome and try again.');$('bagain').hidden=false}}
$('bagain').onclick=()=>{tries=1;say('Opening the studio');start()};
FMT3?.scan();start();
if('serviceWorker' in navigator&&location.protocol.startsWith('http'))addEventListener('load',()=>navigator.serviceWorker.register('sw.js').catch(()=>{}))})();

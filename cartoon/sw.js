/* keeps 3D Flip Motion on the phone. New files are fetched first when there is a connection. */
const C='cartoon-1';
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>Promise.allSettled(['./','shell.js','tilt.js','manifest.webmanifest','icon-192.png'].map(u=>c.add(u)))))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('cartoon-')&&x!==C).map(x=>caches.delete(x)))).then(()=>clients.claim())));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin||e.request.headers.has('range'))return;
 if(/\/cine\/(v[msw]\d|s_\w\w)\.js$/.test(u.pathname))return; /* the voices and the picture reader are kept by the app itself */
 const big=/\/cine\/([hw]_|cast|sound|filmsound|aac|hero)/.test(u.pathname);
 e.respondWith(caches.open(C).then(async c=>{const had=await c.match(e.request);if(big&&had)return had;try{const r=await fetch(e.request);if(r.ok)c.put(e.request,r.clone());return r}catch(x){if(had)return had;throw x}}))});

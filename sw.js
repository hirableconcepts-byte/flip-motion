/* keeps Flip Motion on the phone, so it opens without internet. New files are fetched first when there is a connection. */
const C='flip-4';
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(['./','index.html','app.js','shots.js','examples.js','mp4-muxer.js','manifest.webmanifest','icon-192.png','tilt.js','fresh.html','fresh.js','cine/studio.js','cine/hero.jpg','cine/see.js','cine/voice.js','cine/cast.js','cine/sound.js'])))});
self.addEventListener('activate',e=>e.waitUntil(clients.claim()));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin||e.request.headers.has('range'))return;
 if(/\/cine\/(v[msw]\d|s_\w\w)\.js$/.test(u.pathname))return; /* the voices are kept by the app itself */
 const big=/\/(cine\/([hw]_|cast|sound|filmsound|aac)|film\/|man3d)/.test(u.pathname);
 e.respondWith(caches.open(C).then(async c=>{const had=await c.match(e.request);if(big&&had)return had;try{const r=await fetch(e.request);if(r.ok)c.put(e.request,r.clone());return r}catch(x){if(had)return had;throw x}}))});

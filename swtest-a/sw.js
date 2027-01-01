const V='swtest-a-v1', SHELL=['/swtest-a/','/swtest-a/index.html'];
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>Promise.all(SHELL.map(u=>c.add(new Request(u,{cache:'reload'})).catch(()=>{})))).then(()=>self.skipWaiting()));});
self.addEventListener('activate',e=>{e.waitUntil(self.clients.claim());});
self.addEventListener('fetch',e=>{const req=e.request;if(req.method!=='GET')return;const u=new URL(req.url);if(u.origin!==self.location.origin)return;
if(req.mode==='navigate'){e.respondWith((async()=>{await sleep(10000);try{const r=await fetch(new Request(req.url,{cache:'no-store'}));const cp=r.clone();caches.open(V).then(c=>c.put('/swtest-a/index.html',cp));return r;}catch(err){return caches.match('/swtest-a/index.html');}})());return;}
e.respondWith(caches.match(req).then(h=>h||fetch(req)));});

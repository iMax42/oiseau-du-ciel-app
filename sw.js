const C='oiseau-appli',F=['./','manifest.webmanifest','icon-180.png','icon-192.png','icon-512.png','icon-512-maskable.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(F.map(f=>new Request(f,{cache:'reload'})))).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(self.clients.claim())});
self.addEventListener('fetch',e=>{const q=e.request,u=new URL(q.url);if(q.method!=='GET'||u.origin!==self.location.origin)return;
 const page=q.mode==='navigate',cle=page?'./':q;
 const net=fetch(page?new Request(u.origin+u.pathname,{cache:'no-cache',credentials:'same-origin'}):q).then(async r=>{if(r.ok){const c=await caches.open(C);await c.put(cle,r.clone())}return r});
 e.respondWith((async()=>{const garde=await caches.match(cle);if(!garde)return net;try{return await Promise.race([net.then(r=>r.ok?r:garde),new Promise(ok=>setTimeout(()=>ok(garde),4000))])}catch(x){return garde}})());
 e.waitUntil(net.catch(()=>{}))});

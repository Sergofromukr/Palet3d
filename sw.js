const V='p3d-v1',A=['./','index.html','manifest.json','icon-192.png','icon-512.png','three.min.js'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>Promise.all(A.map(u=>c.add(u).catch(()=>{})))).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!=V).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!='GET')return;
 const nav=r.mode=='navigate'||r.url.endsWith('index.html');
 const put=x=>{if(x.ok||x.type=='opaque'){const y=x.clone();caches.open(V).then(c=>c.put(r,y))}return x};
 e.respondWith(nav?fetch(r).then(put).catch(()=>caches.match(r).then(m=>m||caches.match('index.html'))):caches.match(r).then(m=>m||fetch(r).then(put)))});

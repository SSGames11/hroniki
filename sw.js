const C='dc-v274';
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(['./','./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png','./three.module.min.js'].map(x=>new Request(x,{cache:'reload'})))));self.skipWaiting();});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))));self.clients.claim();});
self.addEventListener('fetch',e=>{const u=e.request.url;if(e.request.method!=='GET')return;
 if(u.includes('fonts.g')){e.respondWith(caches.open(C).then(c=>c.match(e.request).then(r=>r||fetch(e.request).then(n=>{c.put(e.request,n.clone());return n;}))));return;}
 const nav=e.request.mode==='navigate'||/\/(index\.html)?(\?.*)?$/.test(new URL(u).pathname+new URL(u).search)&&new URL(u).origin===location.origin;
 e.respondWith((nav?fetch(u,{cache:'no-cache',credentials:'same-origin'}):fetch(e.request)).then(n=>{if(n.ok&&new URL(u).origin===location.origin)caches.open(C).then(c=>c.put(e.request,n.clone()));return n;}).catch(()=>caches.match(e.request).then(r=>r||caches.match('./index.html'))));});

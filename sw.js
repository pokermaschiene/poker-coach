const nameBlue='pc-blue-static-21',files=['./index.html','./legacy.html','./manifest.webmanifest','./icon-192.png','./icon-512.png'];
self.addEventListener('install',event=>event.waitUntil((async()=>{const cache=await caches.open(nameBlue);await cache.addAll(files.map(f=>new Request(new URL(f,self.registration.scope),{cache:'reload'})));await self.skipWaiting()})()));
self.addEventListener('activate',ev=>ev.waitUntil(self.clients.claim()));
self.addEventListener('fetch',ev=>{
 const url=new URL(ev.request.url),base=self.registration.scope;
 if(ev.request.method!=='GET'||!url.href.startsWith(base))return;
 let file=url.href.split('?')[0].slice(base.length)||'index.html';
 if(!files.includes('./'+file))return;
 ev.respondWith(caches.open(nameBlue).then(async c=>await c.match(new URL(file,base).href)||fetch(ev.request)))
});

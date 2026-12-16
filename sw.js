// v5 — network-first navigation; retain the offline shell when disconnected.
const PREFIX='prospect-hunter-shell-';
const CACHE=PREFIX+'v5';
const SHELL=['./','./index.html','./manifest.json','./icon-192.png','./icon-512.png'];
self.addEventListener('install',event=>event.waitUntil((async()=>{
 const cache=await caches.open(CACHE);
 await cache.addAll(SHELL.map(path=>new Request(new URL(path,self.registration.scope),{cache:'reload'})));
 await self.skipWaiting();
})()));
self.addEventListener('activate',event=>event.waitUntil((async()=>{
 for(const key of await caches.keys())if(key.startsWith(PREFIX)&&key!==CACHE)await caches.delete(key);
 await self.clients.claim();
})()));
self.addEventListener('fetch',event=>{
 const req=event.request,url=new URL(req.url);
 if(req.method!=='GET'||url.origin!==self.location.origin||!url.href.startsWith(self.registration.scope))return;
 if(req.mode==='navigate'||url.pathname.endsWith('/index.html')){
  event.respondWith((async()=>{
   const cache=await caches.open(CACHE);
   try{const response=await fetch(req,{cache:'no-store'});if(response.ok){await cache.put(new URL('./index.html',self.registration.scope),response.clone()).catch(()=>{})}return response}
   catch(e){return (await cache.match(new URL('./index.html',self.registration.scope)))||Response.error()}
  })());return;
 }
 event.respondWith(caches.open(CACHE).then(async cache=>(await cache.match(req))||fetch(req)));
});

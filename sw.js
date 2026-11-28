const CACHE='barber-academy-v4-9-mobile360-20261128';
const ROOT=new URL('./',self.location.href);
const INDEX=new URL('index.html',ROOT).href;
const OPTIONAL=['manifest.webmanifest','icon-192.png','icon-512.png','social-cover.jpg'].map(p=>new URL(p,ROOT).href);
self.addEventListener('install',event=>{event.waitUntil((async()=>{
 const cache=await caches.open(CACHE);
 const response=await fetch(INDEX,{cache:'reload'});
 if(!response.ok) throw new Error('No se pudo descargar index.html');
 await cache.put(INDEX,response);
 await Promise.allSettled(OPTIONAL.map(async url=>{const r=await fetch(url,{cache:'reload'});if(r.ok)await cache.put(url,r);}));
 await self.skipWaiting();
})());});
self.addEventListener('activate',event=>{event.waitUntil((async()=>{for(const key of await caches.keys()){if(key.startsWith('barber-academy-v')&&key!==CACHE)await caches.delete(key);}await self.clients.claim();})());});
self.addEventListener('fetch',event=>{const r=event.request;const url=new URL(r.url);if(r.method!=='GET'||url.origin!==ROOT.origin||!url.pathname.startsWith(ROOT.pathname))return;
 if(r.mode==='navigate'){event.respondWith((async()=>{const cache=await caches.open(CACHE);try{const response=await fetch(r,{cache:'no-cache'});if(response.ok){await cache.put(INDEX,response.clone()).catch(()=>{});return response;}return (await cache.match(INDEX))||response;}catch(e){return (await cache.match(INDEX))||new Response('Abre Barber Academy con conexión a internet.',{status:503,headers:{'Content-Type':'text/plain; charset=utf-8'}});}})());return;}
 if(OPTIONAL.includes(url.href)){event.respondWith((async()=>{const cache=await caches.open(CACHE);try{const response=await fetch(r);if(response.ok)await cache.put(url.href,response.clone()).catch(()=>{});return response;}catch(e){return (await cache.match(url.href))||Response.error();}})());}
});

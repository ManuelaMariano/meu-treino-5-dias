const name8='manu8-'+self.registration.scope;
self.addEventListener('install',e=>e.waitUntil(caches.open(name8).then(c=>c.addAll(['./','./index.html','./icon.svg','./manifest.json'])).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||!r.url.startsWith(self.registration.scope))return;
e.respondWith(fetch(r).catch(async()=>{const c=await caches.open(name8);return (await c.match(r,{ignoreSearch:true}))||(r.mode==='navigate'?await c.match('./index.html'):Response.error())}))});

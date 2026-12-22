const cacheName='rehab-v2.0.0-'+self.registration.scope
const urls=['./','./index.html'].map(u=>new URL(u,self.registration.scope).href)
self.addEventListener('install',e=>e.waitUntil(caches.open(cacheName).then(c=>c.addAll(urls)).then(()=>self.skipWaiting())))
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()))
self.addEventListener('fetch',e=>{
 if(e.request.mode!=='navigate'||!urls.includes(e.request.url.split('?')[0]))return
 e.respondWith((async()=>{
 const c=await caches.open(cacheName)
 try{const res=await fetch(e.request);if(res.ok){await c.put(urls[1],res.clone());return res}}catch{}
 return await c.match(urls[1])||Response.error()
 })())
})

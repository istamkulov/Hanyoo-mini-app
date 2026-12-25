/* Public shell/model cache only. Personal data and results live in account-scoped IndexedDB. */
const OCR_CACHE='hanyoo-ocr-v1',SHELL_CACHE='hanyoo-shell-v1'
self.addEventListener('install',()=>self.skipWaiting())
self.addEventListener('activate',event=>event.waitUntil(self.clients.claim()))
self.addEventListener('fetch',event=>{
 const url=new URL(event.request.url)
 if(url.origin!==self.location.origin||event.request.method!=='GET')return
 if(url.pathname.startsWith('/api/lens/assets/'))event.respondWith(caches.open(OCR_CACHE).then(async cache=>(await cache.match(event.request))||fetch(event.request)))
 else if(event.request.mode==='navigate')event.respondWith(fetch(event.request).catch(async()=>{const cache=await caches.open(SHELL_CACHE);return await cache.match('/')||Response.error()}))
 else if(url.pathname.startsWith('/assets/'))event.respondWith(caches.open(SHELL_CACHE).then(async cache=>(await cache.match(event.request))||fetch(event.request)))
})

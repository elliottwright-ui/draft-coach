const scope=self.registration.scope
const prefix='draft-coach-shell-'
const shell=prefix+'1.3.0'
const images='draft-coach-images-1'
const files=['index.html','styles.css?v=1.3.0','mh2.js?v=1.3.0','keywords.js?v=1.3.0','app.js?v=1.3.0','manifest.webmanifest','apple-touch-icon.png','icon-192.png','icon-512.png']
const urls=files.map(path=>new URL(path,scope).href)
self.addEventListener('install',event=>event.waitUntil((async()=>{
 const cache=await caches.open(shell)
 await cache.addAll(urls.map(url=>new Request(url,{cache:'reload'})))
 await self.skipWaiting()
})()))
self.addEventListener('activate',event=>event.waitUntil((async()=>{
 await Promise.all((await caches.keys()).filter(k=>k.startsWith(prefix)&&k!==shell).map(k=>caches.delete(k)))
 await self.clients.claim()
})()))
async function cached(request,key,name){
 const cache=await caches.open(name).catch(()=>null)
 const hit=await cache?.match(key).catch(()=>null)
 if(hit)return hit
 const response=await fetch(request)
 if(cache&&response.ok&&(name!==images||response.headers.get('content-type')?.startsWith('image/'))){
  try{await cache.put(key,response.clone())}catch{}
 }
 return response
}
self.addEventListener('fetch',event=>{
 const request=event.request,url=new URL(request.url)
 if(request.method!=='GET')return
 if((url.origin==='https://svgs.scryfall.io'&&url.pathname.startsWith('/card-symbols/'))||url.origin==='https://cards.scryfall.io'&&/^\/(small|normal|art_crop)\/front\//.test(url.pathname)){
  event.respondWith(cached(request,request,images))
  return
 }
 const page=request.mode==='navigate'&&(url.origin+url.pathname===scope||url.origin+url.pathname===urls[0])
 if(page||urls.includes(url.href))event.respondWith(cached(request,page?urls[0]:url.href,shell))
})

'use strict'
const prefix='piano-phrases-v1-'+self.registration.scope+'::'
const cacheName=prefix+'4de3c88847ec07fe'
const root=self.registration.scope
const assets=["index.html","frames.js","manifest.webmanifest","apple-touch-icon.png","piano-192.png","piano-512.png"].map(path=>new URL(path,root).href)
const home=new URL('index.html',root).href
self.addEventListener('install',event=>{
  event.waitUntil((async()=>{
    const cache=await caches.open(cacheName)
    await cache.addAll(assets.map(url=>new Request(url,{cache:'reload'})))
    await self.skipWaiting()
  })())
})
self.addEventListener('activate',event=>{
  event.waitUntil((async()=>{
    const names=await caches.keys()
    await Promise.all(names.filter(n=>n.startsWith(prefix)&&n!==cacheName).map(n=>caches.delete(n)))
    await self.clients.claim()
  })())
})
self.addEventListener('fetch',event=>{
  if(event.request.method!=='GET')return
  const url=new URL(event.request.url)
  url.hash=''
  url.search=''
  const key=url.href===root?home:url.href
  if(!assets.includes(key))return
  event.respondWith((async()=>{
    const cache=await caches.open(cacheName)
    return await cache.match(key)||fetch(event.request)
  })())
})

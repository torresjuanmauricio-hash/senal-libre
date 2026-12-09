/* senal-libre-v8 · red-primero-html */
const C='senal-libre-v8';
self.addEventListener('install',e=>{self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil((async()=>{const ks=await caches.keys();await Promise.all(ks.filter(k=>k!==C).map(k=>caches.delete(k)));await self.clients.claim()})())});
self.addEventListener('fetch',e=>{
  const req=e.request, u=new URL(req.url);
  if(u.origin!==location.origin||req.method!=='GET')return;
  const isHTML=req.mode==='navigate'||(req.headers.get('accept')||'').includes('text/html');
  if(isHTML){
    e.respondWith((async()=>{try{const fresh=await fetch(req);const c=await caches.open(C);c.put(req,fresh.clone());return fresh}catch(x){const c=await caches.open(C);return (await c.match(req))||new Response('Sin conexión',{status:503})}})());
    return;
  }
  e.respondWith((async()=>{const c=await caches.open(C);const hit=await c.match(req);if(hit)return hit;try{const res=await fetch(req);try{c.put(req,res.clone())}catch(x){}return res}catch(x){return new Response('',{status:504})}})());
});
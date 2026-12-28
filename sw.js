/* Sardinian Route: fa aprire l'app anche senza rete */
const GUSCIO='guscio-1748e27a21',BASE=new URL('./',self.location).href,FILE=['./','manifest.webmanifest','i180.png','i192.png','i512.png'];
let mappa=null;
const attiva=async()=>{const r=await(await caches.open('stato')).match(BASE+'_attiva');return r?r.json():null};
self.addEventListener('install',e=>e.waitUntil((async()=>{const c=await caches.open(GUSCIO);await Promise.all(FILE.map(async f=>{const r=await fetch(new Request(f,{cache:'reload'}));if(!r.ok)throw Error(f);await c.put(new URL(f,BASE).href,new Response(await r.blob(),{headers:{'Content-Type':r.headers.get('Content-Type')||''}}))}));await self.skipWaiting()})()));
self.addEventListener('activate',e=>e.waitUntil((async()=>{for(const k of await caches.keys())if(k.startsWith('guscio-')&&k!==GUSCIO)await caches.delete(k);await self.clients.claim()})()));
self.addEventListener('fetch',e=>{const q=e.request,u=new URL(q.url);if(q.method!=='GET'||!u.href.startsWith(BASE))return;const p=u.href.slice(BASE.length).split(/[?#]/)[0];
 if(p==='app.html'||/^(zone|foto)\//.test(p))e.respondWith((async()=>{if(!mappa||p==='app.html')mappa=await attiva();const h=mappa&&mappa.dove[p],r=h&&await(await caches.open('p-'+h)).match(BASE+p);if(r)return r;return p==='app.html'?Response.redirect(BASE+'?ripara',302):new Response('',{status:404})})());
 else if(p===''||p==='index.html'||FILE.includes(p))e.respondWith((async()=>{const r=await(await caches.open(GUSCIO)).match(p===''||p==='index.html'?BASE:BASE+p);return r||fetch(q)})());
});

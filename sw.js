const C='workout-cd7e5ba428',F=['icons/180.png','icons/192.png','icons/512.png','img/gym-biceps.jpg','img/gym-chest-press.jpg','img/gym-high-row.jpg','img/gym-incline-press.jpg','img/gym-lat-pulldown.jpg','img/gym-lateral-raise.jpg','img/gym-leg-press.jpg','img/gym-pec-rear.jpg','img/gym-seated-row.jpg','index.html','manifest.webmanifest'];
const FONT='https://fonts.googleapis.com/css2?family=Cairo:wght@500;700;900&family=IBM+Plex+Sans+Arabic:wght@400;600&display=swap';
// Fonts are optional: the app still installs and works if they cannot be saved.
const fonts=async c=>{try{const r=await fetch(FONT);if(!r.ok)return;await c.put(FONT,r.clone());const u=[...(await r.text()).matchAll(/url\((https:[^)]+)\)/g)].map(m=>m[1]);await Promise.all(u.map(async x=>{const f=await fetch(x);if(f.ok)await c.put(x,f)}))}catch(e){}};
self.addEventListener('install',e=>e.waitUntil((async()=>{const c=await caches.open(C);await c.addAll(F.map(f=>new Request(f,{cache:'reload'})));await fonts(c);await self.skipWaiting()})()));
self.addEventListener('activate',e=>e.waitUntil((async()=>{for(const k of await caches.keys())if(k.startsWith('workout-')&&k!=C)await caches.delete(k);await self.clients.claim()})()));
// Saved copy first, so the gym's weak signal never blocks opening. A changed sw.js brings the new version.
self.addEventListener('fetch',e=>{if(e.request.method!='GET')return;e.respondWith((async()=>{const c=await caches.open(C);
 const h=await c.match(e.request,{ignoreVary:true})||(e.request.mode=='navigate'&&await c.match('index.html'));return h||fetch(e.request)})())});

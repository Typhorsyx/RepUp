const C='repup-v21';
const FILES=['./','index.html','manifest.webmanifest','icon-192.png','icon-512.png','icon-maskable-512.png','apple-touch-icon.png','accounts.js','firebase-config.js','timer.js','music.js'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(FILES)))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('repup-')&&n!==C).map(n=>caches.delete(n)))).then(()=>clients.claim())));
// натискання на сповіщення відкриває застосунок
self.addEventListener('notificationclick',e=>{e.notification.close();e.waitUntil(clients.matchAll({type:'window',includeUncontrolled:true}).then(l=>l.length?l[0].focus():clients.openWindow('./')))});
// спочатку мережа (щоб оновлення з'являлись); якщо мережа мовчить понад 4 с або її немає — кеш
const WAIT=4000;
async function load(e){
  const r=e.request;
  const cached=(await caches.match(r,{ignoreSearch:true}))||(r.mode==='navigate'?await caches.match('index.html'):undefined);
  const net=fetch(r).then(res=>{if(res.ok){const copy=res.clone();e.waitUntil(caches.open(C).then(c=>c.put(r,copy)))}return res});
  e.waitUntil(net.catch(()=>{}));
  if(!cached)return net.catch(()=>Response.error());
  return Promise.race([net,new Promise(ok=>setTimeout(()=>ok(cached),WAIT))]).catch(()=>cached);
}
self.addEventListener('fetch',e=>{
  const r=e.request,u=new URL(r.url);
  if(r.method!=='GET'||!(u.origin===location.origin||u.hostname.startsWith('fonts.')||u.hostname==='www.gstatic.com'))return;
  e.respondWith(load(e));
});

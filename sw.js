/* 오프라인 실행용: 앱 파일을 기기에 저장해 두고, 인터넷이 없을 때 저장본으로 엽니다 */
const V='hakhoe-note-v13';
const FILES=['./','index.html','privacy.html','manifest.webmanifest','icon.svg','icon-192.png','icon-512.png','vendor/xlsx.full.min.js','sample.json'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==V).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  const u=new URL(e.request.url);
  if(e.request.method!=='GET'||u.origin!==location.origin)return;
  /* 인터넷이 되면 새 버전을 받아 저장, 안 되면 저장본 사용 */
  e.respondWith(fetch(e.request).then(r=>{if(r.ok){const c=r.clone();caches.open(V).then(x=>x.put(e.request,c))}return r}).catch(()=>caches.match(e.request,{ignoreSearch:true}).then(r=>r||caches.match('index.html'))));
});

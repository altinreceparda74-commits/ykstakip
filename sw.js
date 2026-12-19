const API='https://studix-push.studix-recep.workers.dev';
async function hid(ep){const d=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(ep));return [...new Uint8Array(d)].slice(0,16).map(b=>b.toString(16).padStart(2,'0')).join('')}
self.addEventListener('install',e=>{self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(self.clients.claim())});
self.addEventListener('push',e=>{
  e.waitUntil((async()=>{
    let m={title:'STUDIX',body:'Çalışma zamanı',tag:'studix'};
    try{const sub=await self.registration.pushManager.getSubscription();if(sub){const h=await hid(sub.endpoint);const r=await fetch(API+'/next?h='+h);if(r.ok)m=await r.json()}}catch(_){}
    await self.registration.showNotification(m.title||'STUDIX',{body:m.body||'',tag:m.tag||'studix',icon:'icons/icon-192.png',badge:'icons/icon-192.png',vibrate:[120,60,120]});
  })());
});
self.addEventListener('notificationclick',e=>{
  e.notification.close();
  e.waitUntil((async()=>{
    const all=await self.clients.matchAll({type:'window',includeUncontrolled:true});
    for(const c of all){if('focus' in c){return c.focus()}}
    return self.clients.openWindow('./');
  })());
});

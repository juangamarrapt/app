// JuanGamarraPT · guarda la app en el móvil para que se abra aunque no haya cobertura
var C='jgpt-202612221653',PRE=['./','./index.html','./app.202612221653.js','./manifest.webmanifest','./jg-180.png','./jg-192.png','./jg-512.png'];
self.addEventListener('install',function(e){self.skipWaiting();e.waitUntil(caches.open(C).then(function(c){return c.addAll(PRE)}))});
self.addEventListener('activate',function(e){e.waitUntil(caches.keys().then(function(ks){return Promise.all(ks.filter(function(k){return k!==C&&k!=='jgpt-3d'&&k!=='jgpt-img'&&k!=='jgpt-fotos'}).map(function(k){return caches.delete(k)}))}).then(function(){return self.clients.claim()}))});
self.addEventListener('fetch',function(e){var r=e.request;if(r.method!=='GET')return;var u=new URL(r.url);
 if(u.origin===location.origin&&/\/audio\//.test(u.pathname))return;
 if(u.origin===location.origin&&/version\.json$/.test(u.pathname))return;
 if(u.hostname==='images.pexels.com'){e.respondWith(caches.open('jgpt-img').then(function(c){return c.match(r).then(function(m){return m||fetch(r).then(function(res){if(res&&(res.ok||res.type==='opaque')){c.put(r,res.clone());c.keys().then(function(ks){if(ks.length>90)for(var i=0;i<ks.length-90;i++)c.delete(ks[i])})}return res})})}));return}
 if(u.origin===location.origin&&/\/cuerpo3d\//.test(u.pathname)){if(r.mode==='navigate')return;e.respondWith(caches.open('jgpt-3d').then(function(c){return c.match(r).then(function(m){return m||fetch(r).then(function(res){if(res&&res.ok)c.put(r,res.clone());return res})})}));return}
 if(u.origin===location.origin&&/\/app\.\d+\.js$/.test(u.pathname)){e.respondWith(caches.match(r).then(function(m){return m||fetch(r).then(function(res){if(res&&res.ok){var cp=res.clone();caches.open(C).then(function(c){c.put(r,cp)})}return res})}));return}
 if(r.mode==='navigate'){e.respondWith(new Promise(function(ok){var hecho=false,fin=function(x){if(!hecho&&x){hecho=true;ok(x)}};
  var pag=/admin\.html$/.test(u.pathname)?'./admin.html':'./index.html';var deCache=function(){return caches.match(pag)};
  var t=setTimeout(function(){deCache().then(fin)},12000);
  fetch(r.url,{cache:'no-store',credentials:'same-origin'}).then(function(res){clearTimeout(t);if(res&&res.ok){var cp=res.clone();caches.open(C).then(function(c){c.put(pag,cp)})}fin(res)}).catch(function(){clearTimeout(t);deCache().then(function(m){fin(m||Response.error())})})}));return}
 if(u.origin===location.origin||/(^|\.)fonts\.(googleapis|gstatic)\.com$|^cdn\.jsdelivr\.net$/.test(u.hostname)||(u.hostname==='www.gstatic.com'&&/^\/firebasejs\//.test(u.pathname))){
  e.respondWith(caches.match(r).then(function(m){var red=fetch(r).then(function(res){if(res&&(res.ok||res.type==='opaque')){var cp=res.clone();caches.open(C).then(function(c){c.put(r,cp)})}return res}).catch(function(){return m});return m||red}))}});
// v170: avisos de tu entrenador aunque la app esté cerrada
self.addEventListener('push',function(e){var d={};try{var j=e.data?e.data.json():{};d=j.data||j.notification||j||{}}catch(x){d={b:e.data?e.data.text():''}}
 var t=d.t||d.title||'JuanGamarraPT',b=d.b||d.body||'';
 e.waitUntil(self.registration.showNotification(t,{body:b,icon:'jg-192.png',tag:d.g||'jgpt',renotify:true,data:{g:d.g||''}}))});
self.addEventListener('notificationclick',function(e){e.notification.close();e.waitUntil(clients.matchAll({type:'window',includeUncontrolled:true}).then(function(l){for(var i=0;i<l.length;i++){if('focus' in l[i])return l[i].focus()}return clients.openWindow('./')}))});

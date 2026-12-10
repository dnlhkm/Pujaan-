var C="deebo-v6",A=["./","index.html","manifest.webmanifest","icon-192.png","icon-512.png","login-bg.jpg"];
self.addEventListener("install",function(e){e.waitUntil(caches.open(C).then(function(c){return c.addAll(A)}));self.skipWaiting()});
self.addEventListener("activate",function(e){e.waitUntil(caches.keys().then(function(k){return Promise.all(k.filter(function(x){return x!=C}).map(function(x){return caches.delete(x)}))}))});
self.addEventListener("fetch",function(e){var u=new URL(e.request.url);if(e.request.method!="GET"||u.hostname.slice(-11)==".supabase.co")return;e.respondWith(fetch(e.request).then(function(r){var c=r.clone();caches.open(C).then(function(x){x.put(e.request,c)});return r}).catch(function(){return caches.match(e.request)}))});

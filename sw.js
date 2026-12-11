try{importScripts("https://cdn.onesignal.com/sdks/web/v16/OneSignalSDK.sw.js")}catch(e){}
var BAU_C="bau-v56";
var OFF = "<meta name=viewport content='width=device-width'><p style='font-family:sans-serif;padding:24px'>Pas de connexion internet. Reconnecte-toi puis réessaie. 📶</p>";
self.addEventListener("install", function (e) { self.skipWaiting(); e.waitUntil(caches.open(BAU_C).then(function (c) { return c.addAll(["/espace/", "/icon.png", "/logo-s.jpg", "/espace/logo-orbite.png"]); }).catch(function () {})); });
self.addEventListener("activate", function (e) { e.waitUntil(caches.keys().then(function (k) { return Promise.all(k.filter(function (n) { return n.indexOf("bau-") === 0 && n !== BAU_C; }).map(function (n) { return caches.delete(n); })); }).then(function () { return self.clients.claim(); })); });
self.addEventListener("fetch", function (e) {
  var u = new URL(e.request.url);
  if (e.request.mode === "navigate") {
    var esp = u.origin === location.origin && u.pathname.indexOf("/espace") === 0;
    var net = fetch(e.request).then(function (r) {
      if (esp && r && r.ok) { var cp = r.clone(); caches.open(BAU_C).then(function (c) { c.put("/espace/", cp); }); }
      return r;
    });
    if (!esp) { e.respondWith(net.catch(function () { return new Response(OFF, { headers: { "Content-Type": "text/html; charset=utf-8" } }); })); return; }
    // ⚡ Espace léger : si le réseau est lent (> 2,5 s), on montre tout de suite la version gardée sur le téléphone ; la nouvelle se met en mémoire pour la prochaine fois.
    e.waitUntil(net.catch(function () {}));
    e.respondWith(caches.match("/espace/").then(function (m) {
      if (!m) return net.catch(function () { return new Response(OFF, { headers: { "Content-Type": "text/html; charset=utf-8" } }); });
      return Promise.race([net, new Promise(function (res) { setTimeout(function () { res(m); }, 2500); })]).then(function (r) { return r && r.ok ? r : m; }, function () { return m; });
    }));
    return;
  }
  if (u.origin === location.origin && (u.pathname === "/icon.png" || u.pathname === "/logo-s.jpg" || u.pathname === "/espace/logo-orbite.png")) {
    e.respondWith(caches.match(u.pathname).then(function (m) { return m || fetch(e.request); }));
  }
});

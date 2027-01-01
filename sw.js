// يستقبل الإشعار حتى لو الموقع مسدود
self.addEventListener("push", e => e.waitUntil(self.registration.showNotification("محمد وعلي", {
  body: "📣 وصلتك نكزة أو رسالة، افتح وشوف",
  icon: "icon-192.png", badge: "icon-192.png", dir: "rtl", lang: "ar", tag: "friend", renotify: true
})));
self.addEventListener("notificationclick", e => {
  e.notification.close();
  e.waitUntil(self.clients.matchAll({type:"window", includeUncontrolled:true}).then(list => {
    const open = list.find(c => c.url.startsWith(self.registration.scope));
    return open ? open.focus() : self.clients.openWindow("./");
  }));
});
// إشعار تجريبي: ينتظر ١٠ ثواني حتى تلحك تسد التطبيق
self.addEventListener("message", e => {
  if (!e.data?.test) return;
  e.waitUntil(new Promise(done => setTimeout(done, 10000)).then(() =>
    fetch(e.data.url, {method:"POST", headers:{"Content-Type":"application/json"}, body:JSON.stringify({endpoint:e.data.test})})));
});

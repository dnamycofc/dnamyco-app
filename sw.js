// Avisos do D'NAMYCO FC com o app fechado
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('push', e => {
  let d = {};
  try { d = e.data.json(); } catch (x) {}
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(janelas => {
    // com o app aberto na tela, o próprio app já avisa
    if (janelas.some(j => j.visibilityState === 'visible' && j.focused)) return;
    return self.registration.showNotification(d.title || 'D’NAMYCO FC', {
      body: d.body || 'Chegou mensagem', icon: 'icone-192.png', tag: 'chat', renotify: true, vibrate: [200, 100, 200]
    });
  }));
});
self.addEventListener('notificationclick', e => {
  e.notification.close();
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(janelas => {
    const j = janelas.find(w => w.url.startsWith(self.registration.scope));
    if (j) return j.focus().then(w => w.navigate(self.registration.scope + '#chat')).catch(() => {});
    return self.clients.openWindow(self.registration.scope + '#chat');
  }));
});

/* Rotta: a tap on a notification opens (or focuses) the app at its page. */
/* global self, URL */
self.addEventListener('notificationclick', (event) => {
  event.notification.close();
  const path = (event.notification.data && event.notification.data.url) || '/';
  const target = new URL(path, self.location.origin).href;
  event.waitUntil(
    self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then((windows) => {
      // An open app is only told where to go: it moves there itself, so a
      // half-typed entry is not lost to a reload.
      for (const client of windows) {
        if ('focus' in client) {
          client.postMessage({ type: 'sail-companion:open', url: path });
          return client.focus();
        }
      }
      return self.clients.openWindow(target);
    }),
  );
});

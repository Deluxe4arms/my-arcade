/*! coi-serviceworker.js - Cross-Origin Isolation for GitHub Pages (enables SharedArrayBuffer for PSP/Saturn cores) */
if (typeof window === 'undefined') {
  self.addEventListener('install', () => self.skipWaiting());
  self.addEventListener('activate', (event) => event.waitUntil(self.clients.claim()));

  self.addEventListener('fetch', (event) => {
    const request = event.request;
    if (request.cache === 'only-if-cached' && request.mode !== 'same-origin') {
      return;
    }

    const fetchReq =
      request.mode === 'navigate' || /\.(html|css|js)(\?|$)/i.test(request.url)
        ? new Request(request, { cache: 'no-cache' })
        : request;

    event.respondWith(
      fetch(fetchReq)
        .then((response) => {
          if (response.status === 0) return response;
          const newHeaders = new Headers(response.headers);
          newHeaders.set('Cross-Origin-Embedder-Policy', 'credentialless');
          newHeaders.set('Cross-Origin-Opener-Policy', 'same-origin');

          return new Response(response.body, {
            status: response.status,
            statusText: response.statusText,
            headers: newHeaders,
          });
        })
        .catch(() => fetch(request))
    );
  });
} else {
  (() => {
    if (window.crossOriginIsolated) return;
    if (!window.isSecureContext || !('serviceWorker' in navigator)) return;

    const reloadedKey = 'ps4_arcade_coi_reloaded';
    navigator.serviceWorker
      .register('./coi-serviceworker.js')
      .then((registration) => {
        registration.addEventListener('updatefound', () => {
          const worker = registration.installing;
          if (!worker) return;
          worker.addEventListener('statechange', () => {
            if (worker.state === 'activated' && !window.crossOriginIsolated && !sessionStorage.getItem(reloadedKey)) {
              sessionStorage.setItem(reloadedKey, '1');
              window.location.reload();
            }
          });
        });

        if (registration.active && !navigator.serviceWorker.controller && !sessionStorage.getItem(reloadedKey)) {
          sessionStorage.setItem(reloadedKey, '1');
          window.location.reload();
        }
      })
      .catch((err) => console.warn('[COI] Service worker skipped:', err));
  })();
}

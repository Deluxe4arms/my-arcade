/*! coi-serviceworker.js - Cross-Origin Isolation for GitHub Pages (same-origin only; auto-recovers after hard refresh) */
if (typeof window === 'undefined') {
  self.addEventListener('install', () => self.skipWaiting());
  self.addEventListener('activate', (event) => event.waitUntil(self.clients.claim()));

  self.addEventListener('fetch', (event) => {
    const request = event.request;
    if (request.cache === 'only-if-cached' && request.mode !== 'same-origin') {
      return;
    }

    // Only intercept same-origin requests — never interfere with cdn.emulatorjs.org!
    const url = new URL(request.url);
    if (url.origin !== self.location.origin) {
      return;
    }

    const fetchReq =
      request.mode === 'navigate' || /\.(html|css|js)(\?|$)/i.test(url.pathname)
        ? new Request(request, { cache: 'no-cache' })
        : request;

    event.respondWith(
      fetch(fetchReq)
        .then((response) => {
          if (!response || response.status === 0 || response.type === 'opaque') {
            return response;
          }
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

    const tsKey = 'ps4_arcade_coi_ts';
    function reloadOnceSafely() {
      const last = Number(sessionStorage.getItem(tsKey) || 0);
      if (Date.now() - last < 4000) return; // Prevent any reload loop
      sessionStorage.setItem(tsKey, String(Date.now()));
      window.location.reload();
    }

    navigator.serviceWorker
      .register('./coi-serviceworker.js')
      .then((registration) => {
        registration.addEventListener('updatefound', () => {
          const worker = registration.installing;
          if (!worker) return;
          worker.addEventListener('statechange', () => {
            if (worker.state === 'activated' && !window.crossOriginIsolated) {
              reloadOnceSafely();
            }
          });
        });

        if (registration.active && !window.crossOriginIsolated) {
          reloadOnceSafely();
        }
      })
      .catch((err) => console.warn('[COI] Service worker skipped:', err));
  })();
}

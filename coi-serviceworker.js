/*! coi-serviceworker.js - Cross-Origin Isolation for GitHub Pages (ppsspp-web ?runtime-isolation pattern; same-origin only) */
if (typeof window === 'undefined') {
  self.addEventListener('install', () => self.skipWaiting());
  self.addEventListener('activate', (event) => event.waitUntil(self.clients.claim()));

  self.addEventListener('fetch', (event) => {
    const request = event.request;
    if (request.cache === 'only-if-cached' && request.mode !== 'same-origin') {
      return;
    }

    // Only intercept same-origin requests — never interfere with cdn.emulatorjs.org or Google Fonts!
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
          // require-corp is required by WebKit (iOS 26/27, iPadOS 26/27, macOS Safari) to enable
          // crossOriginIsolated + SharedArrayBuffer for Standalone PPSSPP & threaded cores!
          newHeaders.set('Cross-Origin-Embedder-Policy', 'require-corp');
          newHeaders.set('Cross-Origin-Opener-Policy', 'same-origin');
          newHeaders.set('Cross-Origin-Resource-Policy', 'same-origin');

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
    const ATTEMPT_KEY = 'my_arcade_coi_attempts';
    const MAX_ATTEMPTS = 3;

    // Once isolated, clean any ?runtime-isolation=<ts> cache-buster param from the URL bar
    if (window.crossOriginIsolated) {
      try {
        sessionStorage.removeItem(ATTEMPT_KEY);
        const url = new URL(window.location.href);
        if (url.searchParams.has('runtime-isolation')) {
          url.searchParams.delete('runtime-isolation');
          window.history.replaceState(null, '', url.pathname + url.search + url.hash);
        }
      } catch (_) {}
      return;
    }

    if (!window.isSecureContext || !('serviceWorker' in navigator)) return;

    function navigateWithIsolationParam() {
      let attempts = 0;
      try {
        attempts = Number(sessionStorage.getItem(ATTEMPT_KEY) || 0);
        if (attempts >= MAX_ATTEMPTS) return;
        sessionStorage.setItem(ATTEMPT_KEY, String(attempts + 1));
      } catch (_) {}

      const url = new URL(window.location.href);
      url.searchParams.set('runtime-isolation', String(Date.now()));
      window.location.replace(url.href);
    }

    function waitForServiceWorkerControl(timeoutMs = 4000) {
      if (navigator.serviceWorker.controller) {
        return Promise.resolve(true);
      }
      return new Promise((resolve) => {
        let settled = false;
        const finish = (ok) => {
          if (settled) return;
          settled = true;
          clearTimeout(timer);
          navigator.serviceWorker.removeEventListener('controllerchange', onChange);
          resolve(ok);
        };
        const onChange = () => finish(true);
        const timer = setTimeout(() => finish(Boolean(navigator.serviceWorker.controller)), timeoutMs);
        navigator.serviceWorker.addEventListener('controllerchange', onChange);
      });
    }

    // Resolve canonical COI service worker URL (without query string) so root & sub-players share one SW registration
    const rawSwSrc = document.currentScript && document.currentScript.src
      ? document.currentScript.src
      : './coi-serviceworker.js';
    const swUrlObj = new URL(rawSwSrc, window.location.href);
    swUrlObj.search = '';
    const swUrl = swUrlObj.href;
    const swScope = new URL('./', swUrl).href;

    navigator.serviceWorker
      .register(swUrl, { scope: swScope, updateViaCache: 'none' })
      .then((registration) => {
        registration.update().catch(() => {});
        const triggerReload = () => {
          if (window.crossOriginIsolated) return;
          waitForServiceWorkerControl(4000).then(() => {
            if (!window.crossOriginIsolated) {
              navigateWithIsolationParam();
            }
          });
        };

        if (registration.active && !window.crossOriginIsolated) {
          triggerReload();
          return;
        }

        const worker = registration.installing || registration.waiting;
        if (worker) {
          worker.addEventListener('statechange', () => {
            if (worker.state === 'activated' && !window.crossOriginIsolated) {
              triggerReload();
            }
          });
        }

        registration.addEventListener('updatefound', () => {
          const installing = registration.installing;
          if (!installing) return;
          installing.addEventListener('statechange', () => {
            if (installing.state === 'activated' && !window.crossOriginIsolated) {
              triggerReload();
            }
          });
        });
      })
      .catch((err) => console.warn('[COI] Service worker skipped:', err));
  })();
}

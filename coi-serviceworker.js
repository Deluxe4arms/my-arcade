/*! coi-serviceworker.js v54 - Safari/iOS 26-27 & Cross-Browser Cross-Origin Isolation for GitHub Pages */
if (typeof window === 'undefined') {
  self.addEventListener('install', () => self.skipWaiting());
  self.addEventListener('activate', (event) => event.waitUntil(self.clients.claim()));

  self.addEventListener('fetch', (event) => {
    const request = event.request;
    if (request.method !== 'GET' && request.method !== 'HEAD') return;
    if (request.cache === 'only-if-cached' && request.mode !== 'same-origin') return;

    const url = new URL(request.url);
    // Only intercept same-origin requests — never interfere with cdn.emulatorjs.org, jsDelivr, or Google Fonts
    if (url.origin !== self.location.origin) return;

    const isNav = request.mode === 'navigate';
    const bustHttpCache = isNav || /\.(html|css|js|webmanifest|json)(\?|$)/i.test(url.pathname);

    // CRITICAL WebKit / iOS / iPadOS Safari fix:
    // NEVER call `new Request(navigateRequest, { cache: 'no-cache' })` — WebKit throws TypeError on mode:'navigate'.
    // Fetching by string URL avoids mode:'navigate' cloning and returns a clean Response we can add COOP/COEP to!
    event.respondWith(
      (async () => {
        try {
          const response = bustHttpCache
            ? await fetch(request.url, { cache: 'no-cache', credentials: 'same-origin', redirect: 'follow' })
            : await fetch(request);

          if (!response || response.status === 0 || response.type === 'opaque') {
            return response;
          }

          const newHeaders = new Headers(response.headers);
          // require-corp is required by WebKit (iOS 26/27, iPadOS 26/27, macOS Safari) to enable
          // window.crossOriginIsolated + SharedArrayBuffer for Standalone PPSSPP!
          newHeaders.set('Cross-Origin-Embedder-Policy', 'require-corp');
          newHeaders.set('Cross-Origin-Opener-Policy', 'same-origin');
          newHeaders.set('Cross-Origin-Resource-Policy', 'same-origin');

          return new Response(response.body, {
            status: response.status,
            statusText: response.statusText,
            headers: newHeaders,
          });
        } catch (_) {
          return fetch(request);
        }
      })()
    );
  });
} else {
  (() => {
    const ATTEMPT_KEY = 'my_arcade_coi_attempts_v54';
    const MAX_ATTEMPTS = 3;

    // Once isolated, clean any ?runtime-isolation=<ts> param from the URL bar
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

    function waitForServiceWorkerControl(timeoutMs = 4500) {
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
        let reloaded = false;
        const triggerReload = () => {
          if (reloaded || window.crossOriginIsolated) return;
          reloaded = true;
          waitForServiceWorkerControl(4500).then(() => {
            if (!window.crossOriginIsolated) {
              navigateWithIsolationParam();
            }
          });
        };

        // Check for a newer SW (e.g. upgrading from broken v52 to Safari-fixed v54) BEFORE reloading
        registration.update().catch(() => {});

        const watchWorker = (w) => {
          if (!w) return;
          w.addEventListener('statechange', () => {
            if (w.state === 'activated' && !window.crossOriginIsolated) {
              triggerReload();
            }
          });
        };

        const pendingWorker = registration.installing || registration.waiting;
        if (pendingWorker) {
          watchWorker(pendingWorker);
        }

        registration.addEventListener('updatefound', () => {
          watchWorker(registration.installing);
        });

        // If an active worker already exists and no update starts within 900ms, reload to pick up COOP/COEP headers
        if (registration.active && !pendingWorker) {
          setTimeout(() => {
            if (!registration.installing && !registration.waiting && !window.crossOriginIsolated) {
              triggerReload();
            }
          }, 900);
        }
      })
      .catch((err) => console.warn('[COI] Service worker skipped:', err));
  })();
}

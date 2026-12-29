// Service worker: serves the app page itself, and caches the games (game/, chronicles/).
//
// A chapter link such as /books/<Book>/3 has no file behind it, so without
// this worker Pages answers with 404.html, which bounces to the site root,
// which loads the app — two page loads per link. Here every app route is
// answered straight from a cached copy of the app page (no network wait,
// and it opens offline), and the copy is refreshed in the background so the
// next visit picks up any change. Books, covers and lists are handled by the
// page's own caches and are never touched here.

var SHELL_CACHE = 'reader-shell-v1';
var SCOPE = new URL(self.registration.scope);
var SHELL_URL = SCOPE.href;  // the site root serves index.html

self.addEventListener('install', function (event) {
  event.waitUntil(
    caches.open(SHELL_CACHE)
      .then(function (cache) { return cache.add(new Request(SHELL_URL, { cache: 'no-cache' })); })
      .then(function () { return self.skipWaiting(); })
  );
});

self.addEventListener('activate', function (event) {
  event.waitUntil(
    caches.keys().then(function (keys) {
      return Promise.all(keys.map(function (k) {
        if (k.indexOf('reader-shell-') === 0 && k !== SHELL_CACHE) return caches.delete(k);
        if (k.indexOf('reader-game-') === 0 && k !== GAME_CACHE) return caches.delete(k);
        if (k.indexOf('reader-chronicles-') === 0 && k !== CHRONICLES_CACHE) return caches.delete(k);
      }));
    }).then(function () { return self.clients.claim(); })
  );
});

// The app's own routes: the root, index.html, and /books/... page URLs —
// but not the .txt / .epub files under books/, which are real downloads.
function isAppRoute(url) {
  if (url.origin !== SCOPE.origin) return false;
  var p = url.pathname;
  var base = SCOPE.pathname;
  if (p === base || p === base + 'index.html') return true;
  return p.indexOf(base + 'books/') === 0 && !/\.(txt|epub)$/i.test(p);
}

function refreshShell() {
  return fetch(SHELL_URL, { cache: 'no-cache' }).then(function (res) {
    if (res.ok) {
      var copy = res.clone();
      caches.open(SHELL_CACHE).then(function (cache) { cache.put(SHELL_URL, copy); });
    }
    return res;
  });
}

// The game under game/ is ~50 MB of scripts and map data. Its scripts have
// content hashes in their names, so a cached copy is always right: serve it
// from the cache with no request at all. Everything else of the game (its
// page and map data) is served from the cache at once and refreshed behind,
// so a second play starts without downloading the city again.
var GAME_CACHE = 'reader-game-v3';  // bump when game/ is replaced
var GAME_PATH = SCOPE.pathname + 'game/';

// The second game is a single page; its own cache keeps it out of the way
// when game/ is replaced.
var CHRONICLES_CACHE = 'reader-chronicles-v1';  // bump when chronicles/ is replaced
var CHRONICLES_PATH = SCOPE.pathname + 'chronicles/';

function isGameFile(url) {
  return url.origin === SCOPE.origin &&
    (url.pathname.indexOf(GAME_PATH) === 0 || url.pathname.indexOf(CHRONICLES_PATH) === 0);
}

function gameFetch(event) {
  var req = event.request;
  var url = new URL(req.url);
  var key = url.origin + url.pathname;  // ignore cache-busting queries
  var hashed = url.pathname.indexOf(GAME_PATH + 'assets/') === 0;
  return caches.open(url.pathname.indexOf(CHRONICLES_PATH) === 0 ? CHRONICLES_CACHE : GAME_CACHE).then(function (cache) {
    return cache.match(key).then(function (cached) {
      var fresh = fetch(req).then(function (res) {
        if (res.status === 200 && res.type === 'basic') cache.put(key, res.clone()).catch(function () {});
        return res;
      });
      if (cached) {
        if (!hashed) event.waitUntil(fresh.catch(function () {}));
        return cached;
      }
      return fresh;
    });
  });
}

self.addEventListener('fetch', function (event) {
  var req = event.request;
  if (req.method === 'GET' && !req.headers.has('range') && isGameFile(new URL(req.url))) {
    event.respondWith(gameFetch(event));
    return;
  }
  if (req.method !== 'GET' || req.mode !== 'navigate') return;
  var url = new URL(req.url);
  if (!isAppRoute(url)) return;

  event.respondWith(
    caches.open(SHELL_CACHE).then(function (cache) {
      return cache.match(SHELL_URL).then(function (cached) {
        var fresh = refreshShell();
        if (cached) {
          event.waitUntil(fresh.catch(function () {}));
          return cached;
        }
        // Nothing cached yet and the root failed: let the request go through
        // as it would without this worker.
        return fresh.catch(function () { return fetch(req); });
      });
    })
  );
});

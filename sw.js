// Offline: keeps the app's own files in this browser. Never anything from Google,
// never anything you typed or synced (those requests are not even looked at).
const VERSION = 'd0ea5cc6a998';
const FILES = ["/","/_expo/static/css/global-87fd0564cfa78f37afcb8d7603e15d75.css","/_expo/static/js/web/__common-2549ea4c3096fe7c00d2517170b8e813.js","/_expo/static/js/web/__expo-metro-runtime-ed4c1cfa6193d76fc294130e42bd1916.js","/_expo/static/js/web/_layout-42e14a9495f5641a1603ade05c524ba3.js","/_expo/static/js/web/assistant-3524ccef9acd6592c03ff5f9d75d296a.js","/_expo/static/js/web/calendar-67fd4b12ff2657814f9dd51944508d2f.js","/_expo/static/js/web/index-0ba501a3e1fe2f410694dd2c3c715989.js","/_expo/static/js/web/index-94b283ecea9b7150f4ca8bbffae9a6f1.js","/_expo/static/js/web/manage-8f560b3e1269c92531947aa976ceca61.js","/_expo/static/js/web/plan-fa5e1f4f9525d4aa831e205b02875feb.js","/_expo/static/js/web/settings-d4006a95f871a7a6ea614497804499d7.js","/_expo/static/js/web/tests-7ae513e98b4917e7edc932884fa725fb.js","/_expo/static/js/web/timetable-5e9bec56819a0351d7ebfa79ef4a2f45.js","/assets/lib/@expo-google-fonts/material-symbols/400Regular/MaterialSymbols_400Regular.24d675e00675c1fa5b599e35b6ca17f8.ttf","/assets/lib/expo-router/assets/arrow_down.017bc6ba3fc25503e5eb5e53826d48a8.png","/assets/lib/expo-router/assets/error.d1ea1496f9057eb392d5bbf3732a61b7.png","/assets/lib/expo-router/assets/file.19eeb73b9593a38f8e9f418337fc7d10.png","/assets/lib/expo-router/assets/forward.d8b800c443b8972542883e0b9de2bdc6.png","/assets/lib/expo-router/assets/pkg.ab19f4cbc543357183a20571f68380a3.png","/assets/lib/expo-router/assets/react-navigation/elements/back-icon-mask.0a328cd9c1afd0afe8e3b1ec5165b1b4.png","/assets/lib/expo-router/assets/react-navigation/elements/back-icon.35ba0eaec5a4f5ed12ca16fabeae451d.png","/assets/lib/expo-router/assets/react-navigation/elements/clear-icon.c94f6478e7ae0cdd9f15de1fcb9e5e55.png","/assets/lib/expo-router/assets/react-navigation/elements/clear-icon.c94f6478e7ae0cdd9f15de1fcb9e5e55@2x.png","/assets/lib/expo-router/assets/react-navigation/elements/clear-icon.c94f6478e7ae0cdd9f15de1fcb9e5e55@3x.png","/assets/lib/expo-router/assets/react-navigation/elements/clear-icon.c94f6478e7ae0cdd9f15de1fcb9e5e55@4x.png","/assets/lib/expo-router/assets/react-navigation/elements/close-icon.808e1b1b9b53114ec2838071a7e6daa7.png","/assets/lib/expo-router/assets/react-navigation/elements/close-icon.808e1b1b9b53114ec2838071a7e6daa7@2x.png","/assets/lib/expo-router/assets/react-navigation/elements/close-icon.808e1b1b9b53114ec2838071a7e6daa7@3x.png","/assets/lib/expo-router/assets/react-navigation/elements/close-icon.808e1b1b9b53114ec2838071a7e6daa7@4x.png","/assets/lib/expo-router/assets/react-navigation/elements/search-icon.286d67d3f74808a60a78d3ebf1a5fb57.png","/assets/lib/expo-router/assets/sitemap.412dd9275b6b48ad28f5e3d81bb1f626.png","/assets/lib/expo-router/assets/unmatched.20e71bdf79e3a97bf55fd9e164041578.png","/favicon.ico","/icons/180.png","/icons/192.png","/icons/512.png","/manifest.webmanifest","/site.css","/start.js"];
const CACHE = `teen-planner-${VERSION}`;

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES)));
});

// A new version takes over when the old page is closed, so an open page never loses its files.
self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches
      .keys()
      .then((names) => Promise.all(names.filter((n) => n.startsWith('teen-planner-') && n !== CACHE).map((n) => caches.delete(n))))
      .then(() => self.clients.claim()),
  );
});

const soon = (p, ms) => new Promise((ok, no) => (setTimeout(no, ms), p.then(ok, no)));

self.addEventListener('fetch', (e) => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET' || url.origin !== self.location.origin) return;
  if (e.request.mode === 'navigate') {
    // The newest page if there is internet, otherwise the saved one.
    e.respondWith(
      soon(fetch(new Request('/', { cache: 'no-cache' })), 4000)
        .then((r) => (r.ok && !r.redirected ? r : Promise.reject(new Error('no page'))))
        .catch(() => caches.match('/', { cacheName: CACHE }).then((r) => r || fetch(e.request))),
    );
    return;
  }
  e.respondWith(caches.match(url.pathname, { cacheName: CACHE }).then((r) => r || fetch(e.request)));
});

/* Keeps K Math working offline once it has loaded over HTTPS (or at localhost on the Mac).
   FILES must list every file the app loads, with the same ?v= numbers as index.html and the scripts.
   The cache name comes from this list, so raising a ?v= number here starts a fresh cache.
   The page itself is fetched from the network first, so a served app is always current.
   From TK Math's sw.js, with its own cache names. */
const FILES = [
  './',
  'index.html',
  'manifest.webmanifest?v=1',
  'icons/icon-192.png?v=1',
  'icons/apple-touch-icon.png?v=1',
  'styles.css?v=9',
  'styles2.css?v=3',
  'stylesU2.css?v=3',
  'stylesU3.css?v=4',
  'stylesU4.css?v=2',
  'stylesU5.css?v=3',
  'stylesU6.css?v=3',
  'stylesU7.css?v=1',
  'stylesU10.css?v=2',
  'stylesU8.css?v=5',
  'stylesU9.css?v=1',
  'book.js?v=6',
  'toys.js?v=1',
  'things.js?v=1',
  'rooms.js?v=2',
  'small.js?v=1',
  'coins.js?v=1',
  'numbers.js?v=1',
  'frames.js?v=1',
  'wood.js?v=1',
  'parts.js?v=1',
  'kit.js?v=5',
  'art.js?v=1',
  'art2.js?v=1',
  'artU2.js?v=2',
  'artU3.js?v=1',
  'trace.js?v=10',
  'engines.js?v=4',
  'sorting.js?v=1',
  'hunt.js?v=2',
  'cards.js?v=6',
  'money.js?v=1',
  'cents.js?v=1',
  'paper.js?v=3',
  'straws.js?v=1',
  'pattern.js?v=2',
  'body.js?v=1',
  'walker.js?v=1',
  'touch.js?v=4',
  'strip.js?v=3',
  'ordinal.js?v=2',
  'page.js?v=10',
  'pages.js?v=2',
  'pages2.js?v=1',
  'pagesU2.js?v=3',
  'pagesU3.js?v=2',
  'week1.js?v=3',
  'week2.js?v=1',
  'week3.js?v=1',
  'week4.js?v=1',
  'week5.js?v=1',
  'week6.js?v=1',
  'week7.js?v=2',
  'week8.js?v=1',
  'week9.js?v=3',
  'week10.js?v=1',
  'tallies.js?v=1',
  'doubleframe.js?v=1',
  'cardtable.js?v=4',
  'compare.js?v=1',
  'slots.js?v=1',
  'artU4.js?v=1',
  'pagesU4.js?v=1',
  'week11.js?v=3',
  'week12.js?v=1',
  'week13.js?v=1',
  'week14.js?v=6',
  'drawn.js?v=1',
  'equation.js?v=5',
  'joining.js?v=3',
  'crayonsheet.js?v=1',
  'addwar.js?v=3',
  'addscenes.js?v=1',
  'eqpage.js?v=10',
  'artU5.js?v=1',
  'pagesU5.js?v=1',
  'week15.js?v=2',
  'week16.js?v=5',
  'week17.js?v=1',
  'teens.js?v=4',
  'dimes.js?v=2',
  'count20.js?v=2',
  'numex.js?v=1',
  'pagesU6.js?v=1',
  'week18.js?v=2',
  'week19.js?v=1',
  'week20.js?v=1',
  'measure.js?v=1',
  'pagesU7.js?v=1',
  'week21.js?v=5',
  'water.js?v=1',
  'week22.js?v=5',
  'artU8.js?v=1',
  'takeaway.js?v=1',
  'takescenes.js?v=1',
  'divider.js?v=3',
  'pagesU8.js?v=2',
  'week23.js?v=3',
  'week24.js?v=3',
  'week25.js?v=2',
  'chart100.js?v=2',
  'countpile.js?v=2',
  'tens.js?v=1',
  'bags.js?v=1',
  'tallystrip.js?v=1',
  'artU9.js?v=1',
  'pagesU9.js?v=1',
  'week26.js?v=1',
  'week27.js?v=1',
  'week28.js?v=1',
  'calendar.js?v=1',
  'clocks.js?v=1',
  'day.js?v=1',
  'pagesU10.js?v=1',
  'review.js?v=1',
  'week29.js?v=4',
  'week30.js?v=4',
  'week31.js?v=4',
  'week32.js?v=1',
  'app.js?v=8',
  'wooden-tap.wav?v=1',
  'maple-cube.png?v=1',
  'icons/icon-512.png?v=1',
];

function hash(text) {
  let value = 2166136261;
  for (let i = 0; i < text.length; i += 1) value = Math.imul(value ^ text.charCodeAt(i), 16777619) >>> 0;
  return value.toString(36);
}

const CACHE = 'k-math-' + hash(FILES.join('|'));

self.addEventListener('install', event => {
  event.waitUntil(caches.open(CACHE).then(cache => cache.addAll(FILES)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', event => {
  event.waitUntil(caches.keys()
    .then(names => Promise.all(names.filter(name => name.startsWith('k-math-') && name !== CACHE)
      .map(name => caches.delete(name))))
    .then(() => self.clients.claim()));
});

self.addEventListener('fetch', event => {
  const { request } = event;
  if (request.method !== 'GET' || new URL(request.url).origin !== location.origin) return;
  if (request.mode === 'navigate') {
    event.respondWith(fetch(request).then(response => {
      const copy = response.clone();
      caches.open(CACHE).then(cache => cache.put('index.html', copy));
      return response;
    }).catch(() => caches.match('index.html')));
    return;
  }
  event.respondWith(caches.match(request).then(found => found || fetch(request)));
});

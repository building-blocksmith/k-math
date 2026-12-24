/* The Unit 9 workbook pages (101 to 112), in the same form as pages.js. Numbers, amounts and answers are the
   book's (Guide answer keys, pp. 357, 370 and 381); the drawings are our own, from KMArtU9. Directions are in
   the scripts, not on the page. Number cards on these pages are the oversized cards and ones cards (tens.js):
   she builds a number as tens and some more, then copies it. */
(() => {
  const n = v => +(+v).toFixed(1);
  const A = KMArtU9;
  const E = KMEqPage;
  const range = (a, b) => Array.from({ length: b - a + 1 }, (_, i) => a + i);
  const rule = (x1, y1, x2, y2) => `<line x1="${n(x1)}" y1="${n(y1)}" x2="${n(x2)}" y2="${n(y2)}" stroke="#cdbfa6" stroke-width="3"/>`;
  const boxRect = b => `<rect x="${n(b.x)}" y="${n(b.y)}" width="${n(b.w)}" height="${n(b.h)}" rx="14" fill="none" stroke="#cdbfa6" stroke-width="2.5"/>`;
  const quads = (W, H) => [0, 1, 2, 3].map(i => ({ x: (i % 2) * W / 2, y: Math.floor(i / 2) * H / 2, w: W / 2, h: H / 2 }));
  const quadLines = (W, H) => rule(W / 2, 8, W / 2, H - 8) + rule(8, H / 2, W - 8, H / 2);
  const WB = { w: 116, h: 136 };   // a writing box for a two-digit number
  const CARDS = [{ id: 'cards', label: 'Number cards', value: false }];

  // Number cards: a strip under the sheet with oversized cards and the ones cards 0 to 9.
  const bigCards = bigs => context => {
    const { kit } = context;
    const strip = document.createElement('div');
    strip.className = 'page-counters page-ten-card page-big-cards';
    strip.hidden = true;
    context.insert(strip);
    let drawer = null;
    function size() {
      const w = context.sheet.clientWidth || 600;
      const phone = Math.min(innerWidth, innerHeight) < 500;
      const h = Math.max(phone ? 76 : 92, Math.min(phone ? 110 : 168, w * 0.24));
      strip.style.height = h + 'px';
      drawer?.place({ x: 6, y: 4, w: (strip.clientWidth || w) - 12, h: h - 8 });
    }
    return {
      cards(on) {
        if (on && !drawer) drawer = KM.tensDrawer(strip, kit, { bigs, fixed: bigs.length === 1 });
        strip.hidden = !on;
        if (on) size();
        kit.sound.tap();
        kit.log({ event: on ? 'big-cards-open' : 'big-cards-closed' });
      },
      again() { drawer?.reset(); },
      height: () => (strip.hidden ? 0 : strip.offsetHeight + 8),
      layout() { if (!strip.hidden) size(); },
      get drawer() { return drawer; },
      get open() { return !strip.hidden; },
    };
  };

  // --- Page 101 (26.1d): beans on four double ten-frames; 12 is a gray example ---
  const BEANS101 = [2, 7, 9, 10];
  KMPages[101] = {
    page: 101, numbers: [13, 13, 13, 13, 13], writes: true, sheet: [1000, 760],
    label: 'four double ten-frames of red and white beans, each with a box to write how many; the first is done in gray',
    build(api) {
      api.art(quadLines(1000, 760));
      const rand = KM.seeded(101);
      quads(1000, 760).forEach((q, i) => {
        const cell = 40, gap = 12, x = q.x + (q.w - cell * 10) / 2, y = q.y + 44;
        const reds = Array.from({ length: 20 }, () => rand() < 0.62);
        api.target(`frames${i + 1}`, { x, y, w: cell * 10, h: cell * 2 + gap }, {
          html: A.sheetDouble(x, y, cell, gap, 10 + BEANS101[i], (cx, cy, r, k) => A.bean(cx, cy, r, reds[k])),
          label: `a double ten-frame of ${10 + BEANS101[i]} beans`,
        });
        const box = { x: q.x + (q.w - WB.w) / 2, y: q.y + q.h - WB.h - 34, ...WB };
        if (i === 0) E.grayBox(api, 'q1', box, 12);
        else api.box(`q${i + 1}`, box, { answer: 10 + BEANS101[i], write: true });
      });
    },
    extend: bigCards([10, 20]),
    key: {},
  };

  // --- Page 102 (26.2d): pairs of socks, 8, 6 and 10 pairs, each row with a box ---
  const SOCKS102 = [[8, 5], [6, 3], [10, 5]];
  KMPages[102] = {
    page: 102, numbers: [14, 14, 14, 14, 14], writes: true, sheet: [1000, 900],
    label: 'three rows of pairs of socks, 8, 6 and 10 pairs, each with a box to write how many socks',
    build(api) {
      SOCKS102.forEach(([pairs, per], i) => {
        const band = { x: 14, y: 14 + i * 296, w: 972, h: 280 };
        api.art(boxRect(band));
        const s = 0.74, pw = 150 * s, ph = 150 * s, rows = Math.ceil(pairs / per);
        const top = band.y + (band.h - rows * ph - (rows - 1) * 16) / 2;
        for (let k = 0; k < pairs; k += 1) {
          const r = Math.floor(k / per), c = k % per;
          const x = band.x + 30 + c * (pw + 24), y = top + r * (ph + 16);
          api.target(`sock${i + 1}-${k + 1}`, { x, y, w: pw, h: ph }, { html: A.at(x, y, s, A.sockPair(A.SOCKS[i])), label: 'a pair of socks' });
        }
        api.box(`socks${i + 1}`, { x: band.x + band.w - WB.w - 40, y: band.y + (band.h - WB.h) / 2, ...WB }, { answer: pairs * 2, write: true });
      });
    },
    extend: bigCards([10, 20]),
    key: {},
  };

  // --- Pages 103 and 104 (26.3c, 26.4d): a full double ten-frame and twenty and some more, to match ---
  function matchPage(page, numbers, rows, boxes, draw, what) {
    return {
      page, numbers, sheet: [1000, 900], toggles: CARDS,
      label: `four rows of two double ten-frames of ${what}, and four dark number boxes to match with lines`,
      build(api) {
        rows.forEach((k, i) => {
          const cell = 29, gap = 8, y = 40 + i * 222;
          const x0 = 24, x1 = x0 + cell * 10 + 24;
          const html = A.sheetDouble(x0, y, cell, gap, 20, draw) + A.sheetDouble(x1, y, cell, gap, k, draw);
          api.target(`set${i + 1}`, { x: x0, y, w: x1 + cell * 10 - x0, h: cell * 2 + gap }, { html, side: 'a', label: `twenty ${what} and ${k} more` });
        });
        boxes.forEach((v, i) => {
          const b = { x: 846, y: 18 + i * 222, w: 120, h: 120 };
          api.target(`n${v}`, b, { html: A.numberBox(b, v), side: 'b', label: `the number ${v}` });
        });
      },
      extend: bigCards([20]),
      key: { pairs: rows.map((k, i) => [`set${i + 1}`, `n${20 + k}`]) },
    };
  }
  KMPages[103] = matchPage(103, [15, 15, 15, 15, 15], [4, 7, 1, 10], [21, 24, 30, 27], (cx, cy, r) => A.star(cx, cy, r * 1.05), 'stars');
  KMPages[104] = matchPage(104, [16, 16, 16, 16, 16], [9, 5, 8, 3], [28, 25, 23, 29], (cx, cy, r) => A.dot(cx, cy, r * 0.8), 'dots');

  // --- Page 105 (27.1d): pairs of mittens, 13 pairs, 14 pairs, and 13 pairs and one more ---
  const M = A.MITTENS;
  // Each band's rows: [style, pairs] or [style, 1, true] for one mitten alone.
  const MITTENS105 = [
    [[[M.brown, 7]], [[M.blue, 6]]],
    [[[M.purple, 7]], [[M.red, 7]]],
    [[[M.blue, 7]], [[M.brown, 6], [M.red, 1, true]]],
  ];
  KMPages[105] = {
    page: 105, numbers: [17, 17, 17, 17, 17], writes: true, sheet: [1000, 900],
    label: 'three bands of pairs of mittens: 13 pairs, 14 pairs, and 13 pairs and one more mitten, each with a box to write how many',
    build(api) {
      MITTENS105.forEach((rows, i) => {
        const band = { x: 14, y: 14 + i * 296, w: 972, h: 280 };
        api.art(boxRect(band));
        const s = 0.6, pw = 150 * s, ph = 130 * s;
        let count = 0, total = 0;
        rows.forEach((segments, r) => {
          let c = 0;
          segments.forEach(([style, pairs, single]) => {
            for (let k = 0; k < pairs; k += 1) {
              const x = band.x + 26 + c * (pw + 12), y = band.y + 40 + r * (ph + 34);
              api.target(`mitten${i + 1}-${++count}`, { x, y, w: single ? pw * 0.7 : pw, h: ph }, { html: A.at(x, y, s, A.mittenPair(style, single)), label: single ? 'one mitten' : 'a pair of mittens' });
              total += single ? 1 : 2;
              c += 1;
            }
          });
        });
        api.box(`mittens${i + 1}`, { x: band.x + band.w - WB.w - 30, y: band.y + (band.h - WB.h) / 2, ...WB }, { answer: total, write: true });
      });
    },
    extend: bigCards([20]),
    key: {},
  };

  // --- Pages 106 and 109 (27.2d, 28.1d): numbers 10 to 50 and rows of bags of ten, to match ---
  function bagsPage(page, numbers, counts, bag, what) {
    return {
      page, numbers, sheet: [1000, 900],
      label: `the numbers 10 to 50 down the left and five rows of bags of 10 ${what}, to match with lines`,
      build(api) {
        [10, 20, 30, 40, 50].forEach((v, i) => {
          const b = { x: 30, y: 30 + i * 172, w: 112, h: 112 };
          api.target(`n${v}`, b, { html: A.numberBox(b, v), side: 'a', label: `the number ${v}` });
        });
        counts.forEach((k, i) => {
          const s = 1.0, w = 120 * s, gap = 22, y = 22 + i * 172;
          const x0 = 970 - k * w - (k - 1) * gap;
          let html = '';
          for (let j = 0; j < k; j += 1) html += A.at(x0 + j * (w + gap), y, s, bag());
          api.target(`row${i + 1}`, { x: x0, y: y + 12, w: 970 - x0, h: 106 }, { html, side: 'b', label: `${k === 1 ? 'one bag' : `${k} bags`} of ten ${what}` });
        });
      },
      key: { pairs: [10, 20, 30, 40, 50].map(v => [`n${v}`, `row${counts.indexOf(v / 10) + 1}`]) },
    };
  }
  KMPages[106] = bagsPage(106, [18, 18, 18, 18, 18], [3, 1, 5, 4, 2], A.marbleBag, 'marbles');
  KMPages[109] = bagsPage(109, [1, 2, 3, 4, 5], [4, 2, 5, 1, 3], A.cookieBag, 'cookies');

  // --- Page 107 (27.3d): bags of 10 cookies and loose cookies, four boxes ---
  const COOKIES107 = [[1, 'square'], [2, null], [2, 'row'], [0, 'square']];
  KMPages[107] = {
    page: 107, numbers: [19, 19, 19, 19, 19], writes: true, sheet: [1000, 760],
    label: 'four boxes of cookies: 1 bag and 4 more, 2 bags, 2 bags and 4 more, and 4 cookies, each with a box to write how many',
    build(api) {
      api.art(quadLines(1000, 760));
      quads(1000, 760).forEach((q, i) => {
        const [bags, loose] = COOKIES107[i];
        const s = 1.05, bw = 120 * s;
        const looseW = loose === 'row' ? 4 * 56 : loose === 'square' ? 2 * 56 : 0;
        const total = bags * bw + (bags ? (bags - 1) * 18 : 0) + (loose ? (bags ? 30 : 0) + looseW : 0);
        let x = q.x + (q.w - total) / 2;
        const y = q.y + 34;
        let html = '';
        for (let j = 0; j < bags; j += 1) { html += A.at(x, y, s, A.cookieBag()); x += bw + 18; }
        if (loose) {
          if (bags) x += 12;
          const spots = loose === 'row' ? [0, 1, 2, 3].map(k => [x + 28 + k * 56, y + 70]) : [[0, 0], [1, 0], [0, 1], [1, 1]].map(([c, r]) => [x + 28 + c * 56, y + 42 + r * 56]);
          html += spots.map(([cx, cy]) => A.cookie(cx, cy, 24)).join('');
        }
        api.target(`cookies${i + 1}`, { x: q.x + 20, y, w: q.w - 40, h: bw }, { html, label: `${bags ? `${bags === 1 ? 'one bag' : `${bags} bags`} of ten cookies${loose ? ' and 4 more' : ''}` : '4 cookies'}` });
        api.box(`q${i + 1}`, { x: q.x + (q.w - WB.w) / 2, y: q.y + q.h - WB.h - 26, ...WB }, { answer: bags * 10 + (loose ? 4 : 0), write: true });
      });
    },
    extend: bigCards([10, 20]),
    key: {},
  };

  // --- Page 108 (27.4d): rows of tally groups, 6, 5, 3 and 4 groups ---
  const TALLY108 = [6, 5, 3, 4];
  KMPages[108] = {
    page: 108, numbers: [20, 20, 20, 20, 20], writes: true, sheet: [1000, 800],
    label: 'four rows of tally groups of five, 6, 5, 3 and 4 groups, each with a box to write how many',
    build(api) {
      TALLY108.forEach((k, i) => {
        const band = { x: 14, y: 14 + i * 196, w: 972, h: 182 };
        api.art(boxRect(band));
        let html = '';
        for (let j = 0; j < k; j += 1) html += A.at(band.x + 34 + j * 112, band.y + 44, 1.05, A.tallyGroup());
        api.target(`tallies${i + 1}`, { x: band.x + 30, y: band.y + 40, w: k * 112, h: 100 }, { html, label: `${k} groups of five tallies` });
        api.box(`t${i + 1}`, { x: band.x + band.w - WB.w - 40, y: band.y + (band.h - WB.h) / 2, ...WB }, { answer: k * 5, write: true });
      });
    },
    extend: bigCards([10, 20, 30]),
    key: {},
  };

  // --- Page 110 (28.2d): boxes of ten berries, beads and shells ---
  const BOXES110 = [[4, 'berries'], [5, 'beads'], [3, 'shells']];
  KMPages[110] = {
    page: 110, numbers: [6, 7, 8, 9, 10], writes: true, sheet: [1000, 760],
    label: 'three rows of boxes of ten: 4 boxes of blackberries, 5 boxes of beads and 3 boxes of shells, each with a box to write how many',
    build(api) {
      BOXES110.forEach(([k, kind], i) => {
        const band = { x: 14, y: 14 + i * 248, w: 972, h: 232 };
        api.art(boxRect(band));
        let html = '';
        const s = 1.2;
        for (let j = 0; j < k; j += 1) html += A.at(band.x + 30 + j * (120 * s + 16), band.y + (band.h - 120 * s) / 2, s, A.tenBox(kind));
        api.target(`boxes${i + 1}`, { x: band.x + 30, y: band.y + (band.h - 120 * s) / 2, w: k * (120 * s + 16), h: 120 * s }, { html, label: `${k} boxes of ten ${kind}` });
        api.box(`b${i + 1}`, { x: band.x + band.w - WB.w - 30, y: band.y + (band.h - WB.h) / 2, ...WB }, { answer: k * 10, write: true });
      });
    },
    extend: bigCards([30, 40, 50]),
    key: {},
  };

  // --- Page 111 (28.3d): a dolphin, counting by 5s from 5 to 50 ---
  const DOLPHIN = [[0.81, 0.16], [0.63, 0.14], [0.48, 0.20], [0.37, 0.22], [0.40, 0.26], [0.26, 0.53], [0.23, 0.72], [0.10, 0.86], [0.39, 0.84], [0.28, 0.72]];
  KMPages[111] = {
    page: 111, numbers: [11, 12, 13, 14, 15], sheet: [1000, 1000], label: 'a dot-to-dot by fives from 5 to 50; the dolphin\'s head and belly are drawn',
    build(api) {
      const P = ([x, y]) => [Math.round(x * 1000), Math.round(y * 1000)];
      const ink = 'stroke="#4a4238" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" fill="none"';
      const [x5, y5] = P(DOLPHIN[0]), [x50, y50] = P(DOLPHIN[9]);
      api.art(`<g class="dolphin-drawn">
        <path d="M${x5} ${y5} C850 175 862 228 848 262 C872 272 874 300 856 312" ${ink}/>
        <path d="M742 268 Q792 290 850 284" ${ink}/>
        <ellipse cx="708" cy="248" rx="13" ry="10" fill="#4a4238"/>
        <path d="M856 312 C800 336 760 350 730 372 C620 450 380 540 ${x50} ${y50}" ${ink}/>
        <path d="M748 352 C736 410 694 460 702 486 C726 482 758 436 770 392" ${ink}/>
        <path d="M640 420 C580 470 520 520 470 548 Q500 556 530 540" ${ink}/></g>`);
      DOLPHIN.forEach((p, i) => { const [x, y] = P(p); api.dot((i + 1) * 5, x, y); });
    },
    key: { dots: true },
  };

  // --- Page 112 (28.4d): a leaf, counting by 10s from 10 to 100 ---
  const LEAF = [[0.52, 0.72], [0.35, 0.75], [0.20, 0.39], [0.35, 0.37], [0.54, 0.08], [0.71, 0.37], [0.90, 0.38], [0.72, 0.76], [0.54, 0.72], [0.55, 0.87]];
  KMPages[112] = {
    page: 112, numbers: [16, 17, 18, 19, 20], sheet: [1000, 1000], label: 'a dot-to-dot by tens from 10 to 100; the leaf\'s veins and stem are drawn',
    build(api) {
      const ink = 'stroke="#4a4238" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" fill="none"';
      api.art(`<g class="leaf-drawn">
        <path d="M535 716 Q540 420 540 130" ${ink}/>
        <path d="M538 560 Q450 520 380 450 M540 560 Q620 520 690 450 M539 400 Q480 360 420 320 M540 400 Q600 360 660 320 M540 260 Q510 230 490 200 M540 260 Q575 230 595 200" ${ink}/>
        <path d="M535 716 Q544 800 556 910" ${ink}/></g>`);
      LEAF.forEach(([fx, fy], i) => api.dot((i + 1) * 10, Math.round(fx * 1000), Math.round(fy * 1000)));
    },
    key: { dots: true },
  };

})();

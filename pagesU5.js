/* The Unit 5 workbook pages (57 to 68), in the same form as pages.js. Numbers, amounts and answers are the
   book's (Guide answer keys, pp. 205, 217 and 227); the drawings are our own, from KMArtU5. Written directions
   on the book's pages ("Trace.", "Solve.") are in the script, not on the page. */
(() => {
  const n = v => +(+v).toFixed(1);
  const A = KMArtU5;
  const E = KMEqPage;
  const at = (x, y, s, inner) => `<g transform="translate(${n(x)} ${n(y)}) scale(${n(s)})">${inner}</g>`;
  const rule = (x1, y1, x2, y2) => `<path d="M${n(x1)} ${n(y1)} L${n(x2)} ${n(y2)}" stroke="#d9cfbd" stroke-width="2"/>`;
  const boxRect = b => `<rect x="${n(b.x)}" y="${n(b.y)}" width="${n(b.w)}" height="${n(b.h)}" rx="14" fill="none" stroke="#cdbfa6" stroke-width="2.5"/>`;
  const grid = (W, H, cols, rows, gap = 24, m = 14) => {
    const w = (W - 2 * m - gap * (cols - 1)) / cols, h = (H - 2 * m - gap * (rows - 1)) / rows;
    const out = [];
    for (let r = 0; r < rows; r += 1) for (let c = 0; c < cols; c += 1) out.push({ x: m + c * (w + gap), y: m + r * (h + gap), w, h, r, c });
    return out;
  };
  const centered = (api, id, b, y, h, items) => E.row(api, id, b.x + (b.w - E.rowWidth(h, items)) / 2, y, h, items);
  const COUNTERS = [{ id: 'counters', label: 'Counters' }];

  // --- Page 57 (15.1d): draw what each box asks to add; nothing is judged ---
  const p57 = () => {
    const [b1, b2, b3, b4] = grid(1000, 760, 2, 2);
    const man = { s: Math.min(b1.w / 200 * 0.62, b1.h / 260 * 0.86) };
    man.x = b1.x + b1.w / 2 - 100 * man.s; man.y = b1.y + b1.h - 262 * man.s - 10;
    const pl = { s: b2.w * 0.86 / 300 };
    pl.x = b2.x + (b2.w - 300 * pl.s) / 2; pl.y = b2.y + (b2.h - 200 * pl.s) / 2;
    const cube = Math.min(52, b3.h / 9.2);
    const tw = { x: b3.x + b3.w / 2 - cube / 2, y: b3.y + b3.h - 14 };
    const ck = { s: Math.min(b4.w * 0.7 / 240, b4.h * 0.8 / 230) };
    ck.x = b4.x + (b4.w - 240 * ck.s) / 2; ck.y = b4.y + b4.h - 230 * ck.s - 16;
    return { b: [b1, b2, b3, b4], man, pl, cube, tw, ck };
  };
  KMPages[57] = {
    page: 57, numbers: [6, 7, 8, 9, 10], sheet: [1000, 760], label: 'four boxes to draw in: a snowman, a plate of cookies, a block tower and a birthday cake',
    build(api) {
      const { b, man, pl, cube, tw, ck } = p57();
      b.forEach(box => api.art(boxRect(box)));
      api.box('snowman', b[0], { html: at(man.x, man.y, man.s, A.snowman) });
      api.box('cookies', b[1], { html: at(pl.x, pl.y, pl.s, A.plate) });
      api.box('tower', b[2], { html: at(tw.x, tw.y, 1, A.TOWER.map(([c, e], i) => A.cube(0, -(4 - i) * cube, cube, c, e)).join('')) });
      api.box('cake', b[3], { html: at(ck.x, ck.y, ck.s, A.cake) });
    },
    extend({ keyLayer }) {
      return {
        check(on) {
          if (!on) return;
          const { man, pl, cube, tw } = p57();
          keyLayer.insertAdjacentHTML('beforeend', `<g class="key-drawing">
            ${at(man.x, man.y, man.s, `<g fill="#3a3632">${A.button(100, 126)}</g>`)}
            ${at(pl.x, pl.y, pl.s, A.MORE_COOKIES.map(([x, y]) => A.cookie(x, y)).join(''))}
            ${at(tw.x, tw.y, 1, [0, 1, 2].map(k => A.cube(0, -(5 + k) * cube, cube, '#e8c48a', '#a8844a')).join(''))}</g>`);
        },
      };
    },
    key: {},
  };

  // --- Page 58 (15.2d): write how many snowflakes in each group, with + between ---
  const FLAKES = [
    [[[0.5, 0.25], [0.5, 0.65]], [[0.3, 0.22], [0.7, 0.22], [0.3, 0.6], [0.72, 0.78]]],
    [[[0.5, 0.25], [0.5, 0.68]], [[0.78, 0.18], [0.5, 0.48], [0.22, 0.8]]],
    [[[0.25, 0.2], [0.75, 0.2], [0.5, 0.5], [0.25, 0.8], [0.75, 0.8]], [[0.2, 0.25], [0.5, 0.5], [0.8, 0.28], [0.45, 0.82]]],
    [[[0.5, 0.15], [0.5, 0.5], [0.5, 0.85]], [[0.3, 0.3], [0.7, 0.3], [0.3, 0.72], [0.7, 0.72]]],
  ];
  KMPages[58] = {
    page: 58, numbers: [5, 4, 3, 2, 1], writes: true, sheet: [1000, 760], label: 'four boxes of snowflakes in two groups, each with two boxes to write in and a plus sign',
    build(api) {
      grid(1000, 760, 2, 2).forEach((b, i) => {
        api.art(boxRect(b));
        const h = 104, y = b.y + b.h - h - 14;
        const area = { y: b.y + 18, h: y - b.y - 36 };
        FLAKES[i].forEach((spots, k) => {
          const x0 = b.x + (k ? b.w * 0.56 : b.w * 0.08), w = b.w * 0.36;
          const r = Math.min(22, area.h / (spots.length > 3 ? 7 : 5));
          api.art(spots.map(([fx, fy], m) => A.snowflake(x0 + fx * w, area.y + r + fy * (area.h - 2 * r), r, (i * 13 + m * 29) % 60)).join(''));
        });
        const [a, c] = FLAKES[i].map(s => s.length);
        const items = i === 0 ? [{ gray: a }, '+', { gray: c }] : [{ answer: a }, '+', { answer: c }];
        // Each box sits under its own group.
        E.row(api, `box${i + 1}`, b.x + b.w * 0.26 - h * E.BW / 2, y, h, [items[0], { space: (b.w * 0.48 - h * E.BW - h * 0.5) / 2 / h }, items[1], { space: (b.w * 0.48 - h * E.BW - h * 0.5) / 2 / h }, items[2]]);
      });
    },
    key: {},
  };

  // --- Page 59 (15.3c): write the numbers that match the hands ---
  const HANDS59 = [[3, 2, 5], [2, 2, 4], [5, 4, 9]];
  const hand = (x, y, w, up, mirror = false) => {
    const s = w / 160;
    return mirror ? `<g transform="translate(${n(x + w)} ${n(y)}) scale(${n(-s)} ${n(s)})">${KMArt.hand(up)}</g>` : at(x, y, s, KMArt.hand(up));
  };
  KMPages[59] = {
    page: 59, numbers: [2, 3, 5, 9, 4], writes: true, sheet: [1000, 820], label: 'three rows of hands showing fingers, each with boxes for number plus number equals number',
    build(api) {
      HANDS59.forEach(([a, b, c], i) => {
        const y = 14 + i * 272, h = 96, by = y + 160;
        if (i) api.art(rule(20, y - 8, 980, y - 8));
        const kind = v => (i === 0 ? { gray: v } : { answer: v });
        const items = [kind(a), '+', kind(b), { space: 0.9 }, '=', kind(c)];
        const x0 = 500 - E.rowWidth(h, items) / 2 - 60;
        const w = E.row(api, `row${i + 1}`, x0, by, h, items);
        const cx = k => x0 + [0, h * (E.BW + 0.5), h * (2 * E.BW + 0.5 + 0.9 + 0.5)][k] + h * E.BW / 2;
        const hw = 118;
        api.art(hand(cx(0) - hw / 2, y, hw, a, true) + hand(cx(1) - hw / 2, y, hw, b));
        if (c > 5) api.art(hand(cx(2) - hw - 2, y, hw, 5, true) + hand(cx(2) + 2, y, hw, c - 5));
        else api.art(hand(cx(2) - hw / 2, y, hw, c, true));
        void w;
      });
    },
    key: {},
  };

  // --- Page 60 (15.4d): cardinals and blue jays; write the total ---
  const BIRDS60 = [[5, 2, [[0, 0], [1, 0], [0, 1], [1, 1], [0.5, 2]]], [3, 3, [[0, 0], [1, 0], [0.5, 1]]], [4, 5, [[0, 0], [1, 0], [0, 1], [1, 1]]], [7, 1, [[0, 0], [1, 0], [0, 1], [1, 1], [2, 1], [0, 2], [1, 2]]]];
  const JAYS = [[0, 0], [1, 0.3], [0.3, 1], [1.3, 1.2], [0.6, 2]];
  KMPages[60] = {
    page: 60, numbers: [6, 7, 8, 9, 10], writes: true, sheet: [1000, 760], label: 'four boxes of red cardinals and blue jays, each with an equation and a box for the total',
    build(api) {
      grid(1000, 760, 2, 2).forEach((b, i) => {
        api.art(boxRect(b));
        const [red, blue, spots] = BIRDS60[i];
        const s = 1.05, bw = 62 * s, bh = 54 * s;
        api.art(spots.map(([c, r]) => at(b.x + 26 + c * bw, b.y + 20 + r * bh, s, A.bird('cardinal'))).join(''));
        const jays = i === 3 ? [[0.6, 1.4]] : JAYS.slice(0, blue);
        api.art(jays.map(([c, r]) => at(b.x + b.w * 0.5 + c * bw, b.y + 56 + r * bh * 0.9, s, A.bird('bluejay', true))).join(''));
        const h = 96, w = E.printedWidth(h, red, blue);
        E.printed(api, `eq${i + 1}`, b.x + (b.w - w) / 2, b.y + b.h - h - 12, h, red, blue, red + blue);
      });
    },
    key: {},
  };

  // --- Page 61 (16.1c): draw a picture of 5 + 3 = 8 ---
  const SAMPLE61 = { x: 800, y: 40, w: 180, h: 300 };
  KMPages[61] = {
    page: 61, numbers: [0, 5, 8, 2, 3], sheet: [1000, 760], label: 'a large open box to draw in, with five plus three equals eight printed at the bottom',
    colors: ['red', 'orange', 'yellow', 'green', 'blue', 'brown', 'black'],
    build(api) {
      const b = { x: 20, y: 20, w: 760, h: 720 };
      api.box('picture', b, { html: boxRect(b) });
      const size = 80, base = b.y + b.h - 34;
      const t = (x, v) => KMArt.text(x, base, size, v, { weight: 600, fill: '#2f2a24', extra: 'class="printed-eq"' });
      api.art(t(b.x + b.w / 2 - 130, '5') + t(b.x + b.w / 2 - 65, '+') + t(b.x + b.w / 2, '3') + t(b.x + b.w / 2 + 65, '=') + t(b.x + b.w / 2 + 130, '8'));
    },
    extend({ keyLayer }) {
      return {
        check(on) {
          if (!on) return;
          const { x, y, w, h } = SAMPLE61;
          const apples = [...Array(5).fill('#d2473b'), ...Array(3).fill('#6fae3e')];
          keyLayer.insertAdjacentHTML('beforeend', `<g class="key-drawing sample-idea"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="12" class="sample-card"/>
            ${apples.map((c, k) => A.apple(x + 50 + (k % 2) * 80, y + 46 + Math.floor(k / 2) * 66 + (k >= 5 ? 14 : 0), 24, c)).join('')}</g>`);
        },
      };
    },
    key: {},
  };

  // --- Pages 62 and 63 (16.2c, 16.3c): balloons, and the equation for each picture ---
  const balloonPage = (page, numbers, boxes, label) => ({
    page, numbers, writes: true, sheet: [1000, 760], label,
    build(api) {
      grid(1000, 760, 2, 2).forEach((b, i) => {
        api.art(boxRect(b));
        const [L, R, grays] = boxes[i];
        const h = 92, y = b.y + b.h - h - 12;
        const top = b.y + 20, room = y - top - 16;
        [L, R].forEach(({ k, color, r = 24, dots = false, cross = false }, side) => {
          const cx = b.x + b.w * (side ? 0.72 : 0.28);
          const R1 = Math.min(r, room / 6.2);
          api.art(A.bunch(cx, top + R1 * 1.9, k, color, { r: R1, drop: room - R1 * 2.4, dots, cross }));
        });
        const vals = [L.k, R.k, L.k + R.k];
        const items = vals.map((v, k) => (k < grays ? { gray: v } : { answer: v }));
        centered(api, `box${i + 1}`, b, y, h, [items[0], '+', items[1], '=', items[2]]);
      });
    },
    key: {},
  });
  KMPages[62] = balloonPage(62, [6, 3, 1, 4, 7], [
    [{ k: 3, color: '#3d6fc0' }, { k: 4, color: '#e0b43a' }, 2],
    [{ k: 5, color: '#8a5bb0' }, { k: 1, color: '#d2473b' }, 1],
    [{ k: 3, color: '#4f9a4a', r: 28 }, { k: 2, color: '#4f9a4a', r: 17 }, 0],
    [{ k: 4, color: '#f0c531', r: 18 }, { k: 2, color: '#f0c531', r: 28, cross: true }, 0],
  ], 'four boxes of balloon bunches, each with boxes for number plus number equals number');
  KMPages[63] = balloonPage(63, [1, 2, 3, 4, 5], [
    [{ k: 5, color: '#4f9a4a' }, { k: 1, color: '#3d6fc0' }, 2],
    [{ k: 1, color: '#3d6fc0' }, { k: 5, color: '#4f9a4a' }, 0],
    [{ k: 2, color: '#2c4c80', r: 28 }, { k: 4, color: '#2c4c80', r: 18 }, 0],
    [{ k: 3, color: '#4f9a4a' }, { k: 3, color: '#4f9a4a', dots: true }, 0],
  ], 'four boxes of balloon bunches, each with boxes for number plus number equals number');

  // --- Pages 64, 66 and 67: eight printed equations, four rows of two ---
  const solvePage = (page, numbers, left, right) => ({
    page, numbers, writes: true, sheet: [1000, 760], label: 'eight equations, each with a box for the answer', actions: COUNTERS,
    build(api) {
      [left, right].forEach((col, c) => col.forEach(([a, b], r) => {
        const h = 118, w = E.printedWidth(h, a, b);
        E.printed(api, `eq${c * 4 + r + 1}`, (c ? 520 : 40) + (440 - w) / 2, 22 + r * 186, h, a, b, a + b);
      }));
    },
    extend: E.counters(),
    key: {},
  });
  KMPages[64] = solvePage(64, [5, 6, 7, 8, 9], [[5, 4], [3, 5], [1, 4], [5, 0]], [[3, 3], [2, 6], [3, 2], [7, 1]]);
  KMPages[66] = solvePage(66, [6, 7, 8, 9, 10], [[7, 1], [9, 1], [6, 2], [7, 2]], [[6, 1], [8, 0], [8, 2], [5, 2]]);
  KMPages[67] = solvePage(67, [9, 6, 10, 5, 7], [[5, 3], [5, 4], [5, 5], [0, 5]], [[5, 0], [5, 2], [5, 1], [1, 5]]);

  // --- Page 65 (17.1c): ten-frames of blue and red buttons; write the equation ---
  const FRAMES65 = [[5, 4, 2], [4, 4, 1], [3, 4, 0]];
  KMPages[65] = {
    page: 65, numbers: [7, 9, 3, 8, 4], writes: true, sheet: [1000, 820], label: 'three ten-frames of blue and red buttons, each with boxes for number plus number equals number',
    build(api) {
      FRAMES65.forEach(([blue, red, grays], i) => {
        const y = 18 + i * 272, cell = 80;
        if (i) api.art(rule(20, y - 10, 980, y - 10));
        const f = KMArt.sheetFrame(100, y, cell);
        api.art(f.html + f.centers.map(([cx, cy], k) => (k < blue ? A.sewButton(cx, cy, cell * 0.36, '#3d6fc0') : k < blue + red ? A.sewButton(cx, cy, cell * 0.36, '#d2473b') : '')).join(''));
        const vals = [blue, red, blue + red];
        const items = vals.map((v, k) => (k < grays ? { gray: v } : { answer: v }));
        centered(api, `row${i + 1}`, { x: 0, w: 1000 }, y + cell + 30, 118, [items[0], '+', items[1], '=', items[2]]);
      });
    },
    key: {},
  };

  // --- Page 68 (17.4c): four boxes, each a pair of related equations ---
  const PAIRS68 = [[4, 3], [5, 4], [4, 1], [4, 2]];
  KMPages[68] = {
    page: 68, numbers: [2, 6, 9, 7, 5], writes: true, sheet: [1000, 760], label: 'four boxes, each with a pair of equations using the same two numbers',
    actions: [...COUNTERS, { id: 'both', label: 'Both ways' }],
    build(api) {
      grid(1000, 760, 2, 2).forEach((b, i) => {
        api.art(boxRect(b));
        const [a, c] = PAIRS68[i];
        const h = 112, w = E.printedWidth(h, a, c);
        E.printed(api, `eq${i + 1}a`, b.x + (b.w - w) / 2, b.y + 26, h, a, c, a + c);
        E.printed(api, `eq${i + 1}b`, b.x + (b.w - w) / 2, b.y + 26 + h + 52, h, c, a, a + c);
      });
    },
    extend: E.counters({ both: PAIRS68 }),
    key: {},
  };
})();

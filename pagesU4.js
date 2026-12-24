/* The Unit 4 workbook pages (41 to 56), in the same form as pages.js. Numbers, positions and answers are the
   book's (Guide answer keys, pp. 154, 167, 178 and 190); the drawings are our own, from KMArtU4. */
(() => {
  const n = v => +(+v).toFixed(1);
  const A = KMArtU4;
  const at = (x, y, s, inner) => `<g transform="translate(${n(x)} ${n(y)}) scale(${n(s)})">${inner}</g>`;
  const word = (x, y, size, text, anchor = 'start') => KMArt.text(x, y, size, text, { anchor, weight: 600, fill: '#5f554a' });
  const rule = (x1, y1, x2, y2) => `<path d="M${x1} ${y1} L${x2} ${y2}" stroke="#d9cfbd" stroke-width="2"/>`;
  const boxRect = b => `<rect x="${n(b.x)}" y="${n(b.y)}" width="${n(b.w)}" height="${n(b.h)}" rx="14" fill="none" stroke="#cdbfa6" stroke-width="2.5"/>`;
  const dashedRing = b => `<ellipse cx="${n(b.x + b.w / 2)}" cy="${n(b.y + b.h / 2)}" rx="${n(b.w * 0.62)}" ry="${n(b.h * 0.62)}" fill="none" stroke="#7d746a" stroke-width="3" stroke-dasharray="10 8"/>`;
  // A grid of boxes on the sheet: cols by rows, with a margin and gap. Returns each box, row by row.
  const grid = (W, H, cols, rows, gap = 24, m = 14) => {
    const w = (W - 2 * m - gap * (cols - 1)) / cols, h = (H - 2 * m - gap * (rows - 1)) / rows;
    const out = [];
    for (let r = 0; r < rows; r += 1) for (let c = 0; c < cols; c += 1) out.push({ x: m + c * (w + gap), y: m + r * (h + gap), w, h, r, c });
    return out;
  };
  const numberTile = (b, v, k) => A.tile(b.x, b.y, b.w, v, A.TILE_COLORS[k % A.TILE_COLORS.length]);

  // --- Page 41 (11.1d): circle the taller tower ---
  const TOWERS = [
    [[[120, 40], [70, 70], [50, 50]], [[130, 40], [60, 55], [110, 30], [50, 100]], 'right'],
    [[[130, 130], [70, 70]], [[140, 50], [140, 50]], 'left'],
    [[[120, 40], [100, 40], [80, 40], [60, 70]], [[120, 55], [70, 40], [90, 40], [60, 30], [50, 60], [50, 50]], 'right'],
    [[[60, 40], [50, 30], [50, 30], [44, 50], [44, 50], [40, 40], [40, 30], [50, 30]], [[150, 35], [140, 35], [130, 35]], 'left'],
  ];
  const towerH = blocks => blocks.reduce((s, b) => s + b[1], 0);
  KMPages[41] = {
    page: 41, numbers: [10, 9, 8, 7, 6], sheet: [1000, 760], label: 'four boxes, each with two block towers',
    build(api) {
      grid(1000, 760, 2, 2).forEach((b, i) => {
        api.art(boxRect(b));
        const ground = b.y + b.h - 26;
        api.art(rule(b.x + 20, ground, b.x + b.w - 20, ground));
        TOWERS[i].slice(0, 2).forEach((blocks, k) => {
          const cx = b.x + b.w * (k ? 0.68 : 0.32);
          const h = towerH(blocks), w = Math.max(...blocks.map(q => q[0])) + 16;
          api.target(`box${i + 1}-${k ? 'right' : 'left'}`, { x: cx - w / 2, y: ground - h - 10, w: w + 6, h: h + 10 },
            { html: at(cx, ground, 1, A.tower(blocks, i * 2 + k)), label: `a tower of ${blocks.length} blocks` });
        });
      });
    },
    key: { circle: TOWERS.map((t, i) => `box${i + 1}-${t[2]}`) },
  };

  // --- Page 42 (11.2d): circle the shorter strip in each pair; the first box is a dashed example ---
  const STRIPS = [[0.87, 0.71], [0.53, 0.79], [0.46, 0.78], [0.79, 0.54], [0.60, 0.46], [0.85, 0.80]];
  const RIBBON_COLORS = ['#d98c8c', '#8fb7b4', '#c9b45a', '#9a8fc0', '#d99a6a', '#7fa45a'];
  KMPages[42] = {
    page: 42, numbers: [5, 4, 3, 2, 1], sheet: [1000, 760], label: 'six boxes, each with two ribbon strips',
    build(api) {
      grid(1000, 760, 2, 3).forEach((b, i) => {
        api.art(boxRect(b));
        const x0 = b.x + 22, room = b.w - 44;
        STRIPS[i].forEach((f, k) => {
          const y = b.y + b.h * (k ? 0.7 : 0.3), L = room * f;
          api.target(`box${i + 1}-${k ? 'bottom' : 'top'}`, { x: x0, y: y - 20, w: L, h: 40 },
            { html: at(x0, y, 1, A.ribbon(L, 36, RIBBON_COLORS[(i + k * 3) % 6])), label: `a ribbon strip` });
          if (i === 0 && k === 1) api.art(dashedRing({ x: x0, y: y - 20, w: L, h: 40 }));
        });
      });
    },
    key: { circle: STRIPS.map(([a, b], i) => `box${i + 1}-${a < b ? 'top' : 'bottom'}`) },
  };

  // --- Page 43 (11.3c): draw a longer pencil, a shorter ribbon, a straw of equal length ---
  const DRAW43 = [
    ['pencil', 520, 800, L => A.tool('pencil', L)],
    ['ribbon', 700, 500, L => A.ribbon(L, 40, '#d98c8c')],
    ['straw', 600, 600, L => A.straw(L, '#8fb7b4', 18)],
  ];
  KMPages[43] = {
    page: 43, numbers: [10, 9, 8, 7, 6], sheet: [1000, 900], label: 'a pencil, a ribbon and a straw, each with a space below to draw in',
    build(api) {
      DRAW43.forEach(([id, L, , draw], i) => {
        const y = i * 300;
        if (i) api.art(rule(20, y, 980, y));
        api.target(id, { x: 60, y: y + 30, w: L, h: 50 }, { html: at(60, y + 58, 1, draw(L)), label: `a ${id}` });
        api.box(`draw-${id}`, { x: 40, y: y + 104, w: 920, h: 180 });
      });
    },
    extend({ keyLayer }) {
      return {
        check(on) {
          if (!on) return;
          DRAW43.forEach(([, , L, draw], i) => keyLayer.insertAdjacentHTML('beforeend', `<g class="key-example">${at(60, i * 300 + 194, 1, draw(L))}</g>`));
        },
      };
    },
    key: {},
  };

  // --- Page 44 (11.4c): match the glasses with equal water; empty to empty is a dashed example ---
  const glass = (level, w = 96, h = 130) => {
    const wl = h * level;
    return `<ellipse cx="0" cy="4" rx="${w * 0.48}" ry="7" fill="#3b2a1c" fill-opacity="0.12"/>
      ${level ? `<path d="M${n(-w * 0.44 + (w * 0.06) * (1 - level))} ${n(-wl)} L${n(w * 0.44 - (w * 0.06) * (1 - level))} ${n(-wl)} L${n(w * 0.42)} -2 L${n(-w * 0.42)} -2 Z" fill="#9fcde3" fill-opacity="0.75"/>
        <ellipse cx="0" cy="${n(-wl)}" rx="${n(w * 0.44 - w * 0.06 * (1 - level))}" ry="5" fill="#c6e4f0"/>` : ''}
      <path d="M${-w / 2} ${-h} L${w / 2} ${-h} L${n(w * 0.44)} 0 L${n(-w * 0.44)} 0 Z" fill="#eef6f8" fill-opacity="0.35" stroke="#7d8c94" stroke-width="3" stroke-linejoin="round"/>
      <ellipse cx="0" cy="${-h}" rx="${w / 2}" ry="7" fill="none" stroke="#7d8c94" stroke-width="2.5"/>
      <path d="M${n(-w * 0.32)} ${n(-h * 0.86)} L${n(-w * 0.28)} ${n(-h * 0.14)}" stroke="#fff" stroke-opacity="0.8" stroke-width="5" stroke-linecap="round"/>`;
  };
  const LEFT44 = [0, 0.5, 0.25, 0.7], RIGHT44 = [0.5, 0.7, 0, 0.25];
  KMPages[44] = {
    page: 44, numbers: [5, 4, 3, 2, 1], sheet: [1000, 760], label: 'two columns of four glasses of water',
    build(api) {
      [LEFT44, RIGHT44].forEach((levels, side) => levels.forEach((level, i) => {
        const cx = side ? 850 : 150, base = 160 + i * 180;
        api.target(`${side ? 'right' : 'left'}${i + 1}`, { x: cx - 50, y: base - 140, w: 100, h: 146 },
          { html: at(cx, base, 1, glass(level)), side: side ? 'b' : 'a', label: level ? 'a glass of water' : 'an empty glass' });
      }));
      api.art(`<path d="M206 ${160 - 70} L794 ${160 + 2 * 180 - 70}" stroke="#7d746a" stroke-width="3" stroke-dasharray="10 8"/>`);
    },
    key: { pairs: LEFT44.map((level, i) => [`left${i + 1}`, `right${RIGHT44.indexOf(level) + 1}`]) },
  };
  KMArtU4.glass = glass;

  // --- Page 45 (12.1c): circle the group that has fewer ---
  const brickTower = k => Array.from({ length: k }, (_, i) => A.brick(-40, -i * 34, 80, 34, ['#d2473b', '#3d6fc0', '#f0c531', '#4f9a4a', '#e8892f'][i % 5])).join('');
  KMPages[45] = {
    page: 45, numbers: [1, 2, 3, 4, 5], sheet: [1000, 760], label: 'four boxes, each with two groups to compare',
    build(api) {
      const boxes = grid(1000, 760, 2, 2);
      boxes.forEach(b => api.art(boxRect(b)));
      const [b1, b2, b3, b4] = boxes;
      // Bananas: 4 above, 3 below.
      [[4, 0.3], [3, 0.72]].forEach(([k, fy], i) => {
        const cx = b1.x + b1.w / 2, cy = b1.y + b1.h * fy;
        api.target(`bananas${k}`, { x: cx - 90, y: cy - 40, w: 180, h: 50 + k * 16 }, { html: at(cx, cy - 10, 1, A.banana(k)), label: `${k} bananas` });
      });
      // Crayon boxes: 4 at the front left, 2 at the back right.
      [[2, 0.68, 0.48], [4, 0.33, 0.9]].forEach(([k, fx, fy]) => {
        const cx = b2.x + b2.w * fx, base = b2.y + b2.h * fy - 8;
        api.target(`crayons${k}`, { x: cx - 60, y: base - 150, w: 120, h: 150 }, { html: at(cx, base, 1, A.crayonBox(k)), label: `a box of ${k} crayons` });
      });
      // Brick towers: 3 and 5.
      [[3, 0.32], [5, 0.68]].forEach(([k, fx]) => {
        const cx = b3.x + b3.w * fx, base = b3.y + b3.h - 24;
        api.target(`bricks${k}`, { x: cx - 42, y: base - k * 34 - 10, w: 84, h: k * 34 + 10 }, { html: at(cx, base, 1, brickTower(k)), label: `a tower of ${k} bricks` });
      });
      // Plates of oranges: 3 above, 4 below.
      [[3, 0.3], [4, 0.74]].forEach(([k, fy]) => {
        const cx = b4.x + b4.w / 2, cy = b4.y + b4.h * fy;
        api.target(`oranges${k}`, { x: cx - 86, y: cy - 30, w: 172, h: 80 }, { html: at(cx, cy, 1, A.orangePlate(k)), label: `a plate of ${k} oranges` });
      });
    },
    key: { circle: ['bananas3', 'crayons2', 'bricks3', 'oranges3'] },
  };

  // --- Page 46 (12.2c): draw an equal number of tallies; row 1 is a dashed example ---
  const TALLY46 = [3, 4, 5, 2];
  const tallyHtml = (k, box, cls = 'tally-print') => KMTally.strokes(k, box).map(([x1, y1, x2, y2]) => `<path class="${cls}" d="M${x1} ${y1} L${x2} ${y2}"/>`).join('');
  KMPages[46] = {
    page: 46, numbers: [6, 7, 8, 9, 10], sheet: [1000, 760], label: 'four rows of tallies, each joined to an empty box',
    build(api) {
      TALLY46.forEach((k, i) => {
        const y = 20 + i * 186, h = 150;
        const left = { x: 50, y, w: 380, h }, right = { x: 550, y, w: 400, h };
        api.art(boxRect(left) + `<path d="M430 ${y + h / 2} H550" stroke="#a99a80" stroke-width="3"/>`);
        api.art(tallyHtml(k, { x: left.x + 30, y: y + 24, w: left.w - 60, h: h - 48 }));
        api.box(`tallies${i + 1}`, right, { dashed: i === 0 ? tallyHtml(k, { x: right.x + 30, y: y + 24, w: right.w - 60, h: h - 48 }, 'tally-dashed') : '' });
      });
    },
    extend({ keyLayer }) {
      return {
        check(on) {
          if (!on) return;
          TALLY46.forEach((k, i) => keyLayer.insertAdjacentHTML('beforeend', tallyHtml(k, { x: 580, y: 44 + i * 186, w: 340, h: 102 }, 'tally-key')));
        },
      };
    },
    key: {},
  };

  // --- Page 47 (12.3d): circle the ten-frame with more ---
  const FISH = [[4, 2], [9, 6], [8, 5], [8, 10], [8, 7], [8, 9]];
  const fishFrame = (x, y, cell, k) => {
    const f = KMArt.sheetFrame(x, y, cell);
    return f.html + f.centers.slice(0, k).map(([cx, cy]) => at(cx, cy, cell / 60, A.fishCracker())).join('');
  };
  KMPages[47] = {
    page: 47, numbers: [1, 2, 3, 4, 5], sheet: [1000, 760], label: 'six boxes, each with two ten-frames of fish crackers',
    build(api) {
      grid(1000, 760, 2, 3).forEach((b, i) => {
        api.art(boxRect(b));
        const cell = 40, x = b.x + (b.w - cell * 10) / 2;
        FISH[i].forEach((k, j) => {
          const y = b.y + b.h * (j ? 0.62 : 0.16);
          api.target(`box${i + 1}-${j ? 'bottom' : 'top'}`, { x, y, w: cell * 10, h: cell }, { html: fishFrame(x, y, cell, k), label: `${k} fish crackers` });
        });
      });
    },
    key: { circle: FISH.map(([a, b], i) => `box${i + 1}-${a > b ? 'top' : 'bottom'}`) },
  };

  // The helper double ten-frame under a page (12.4d), opened by Blocks: tap to add a block, tap one to take it off.
  function blocksHelper(context) {
    const holder = document.createElement('div');
    holder.className = 'page-helper';
    holder.hidden = true;
    context.insert(holder);
    const df = KM.doubleFrame(holder, context.kit, { tap: 'both', className: 'helper-frames' });
    const H = () => (holder.hidden ? 0 : Math.min(150, Math.max(96, context.scene.clientHeight * 0.16)));
    return {
      action(id) {
        if (id !== 'blocks') return;
        holder.hidden = !holder.hidden;
        context.kit.log({ event: 'helper', open: !holder.hidden });
        context.layout();
      },
      height: H,
      layout() {
        if (holder.hidden) return;
        holder.style.height = H() + 'px';
        df.place({ x: 0, y: 4, w: holder.clientWidth, h: H() - 8 });
      },
      again() { df.clear(); },
      df,
    };
  }

  // --- Page 48 (12.4d): circle the greater number ---
  const PAIRS48 = [[4, 8], [5, 0], [3, 7], [8, 6], [10, 9], [8, 9]];
  KMPages[48] = {
    page: 48, numbers: [6, 7, 8, 9, 10], sheet: [1000, 760], label: 'six boxes, each with two number tiles',
    actions: [{ id: 'blocks', label: 'Blocks' }],
    build(api) {
      grid(1000, 760, 2, 3).forEach((b, i) => {
        api.art(boxRect(b));
        const s = 130;
        PAIRS48[i].forEach((v, k) => {
          const t = { x: b.x + b.w * (k ? 0.7 : 0.3) - s / 2, y: b.y + (b.h - s) / 2, w: s, h: s };
          api.target(`box${i + 1}-${v}`, t, { html: numberTile(t, v, i * 2 + k), label: `the number ${v}` });
        });
      });
    },
    extend: blocksHelper,
    key: { circle: PAIRS48.map((p, i) => `box${i + 1}-${Math.max(...p)}`) },
  };

  // --- Page 49 (13.1c): circle the greatest, cross out the least ---
  const TRIPLES = [[5, 7, 9], [3, 1, 4], [10, 6, 2], [7, 8, 9], [6, 5, 4], [3, 9, 6]];
  KMPages[49] = {
    page: 49, numbers: [5, 5, 5, 5, 5], sheet: [1000, 760], label: 'six boxes, each with three number tiles',
    build(api) {
      grid(1000, 760, 2, 3).forEach((b, i) => {
        api.art(boxRect(b));
        const s = 112;
        TRIPLES[i].forEach((v, k) => {
          const t = { x: b.x + b.w * (0.2 + k * 0.3) - s / 2, y: b.y + (b.h - s) / 2, w: s, h: s };
          api.target(`box${i + 1}-${v}`, t, { html: numberTile(t, v, i + k), label: `the number ${v}` });
        });
      });
    },
    key: { circle: TRIPLES.map((t, i) => `box${i + 1}-${Math.max(...t)}`), cross: TRIPLES.map((t, i) => `box${i + 1}-${Math.min(...t)}`) },
  };

  // --- Pages 50 and 51 (13.2d, 13.3c): write the missing number in each run of three ---
  const runsPage = (page, numbers, runs, label) => ({
    page, numbers, writes: true, sheet: [1000, 760], label,
    build(api) {
      grid(1000, 760, 2, 3).forEach((b, i) => {
        api.art(boxRect(b));
        runs[i].forEach((v, k) => {
          const cx = b.x + b.w * (0.2 + k * 0.3), cy = b.y + b.h / 2;
          if (v === null) {
            const answer = runs[i][k - 1] !== undefined && runs[i][k - 1] !== null ? runs[i][k - 1] + 1 : runs[i][k + 1] - 1;
            api.box(`run${i + 1}`, { x: cx - 56, y: cy - 78, w: 112, h: 156 }, { answer, write: true });
          } else api.art(KMArt.text(cx, cy + 40, 120, v));
        });
      });
    },
    key: {},
  });
  KMPages[50] = runsPage(50, [8, 5, 9, 10, 3], [[2, 3, null], [6, 7, null], [3, 4, null], [7, 8, null], [8, 9, null], [1, 2, null]], 'six counting runs, each missing its last number');
  KMPages[51] = runsPage(51, [1, 3, 7, 4, 6], [[1, 2, null], [5, 6, null], [3, null, 5], [6, null, 8], [null, 7, 8], [0, null, 2]], 'six counting runs, each missing a number');

  // --- Page 52 (13.4d): join the numbers from greatest to least; 10 to 9 is a dashed example ---
  const SPOTS52 = { 10: [0.18, 0.09], 9: [0.55, 0.18], 8: [0.87, 0.09], 7: [0.75, 0.38], 6: [0.28, 0.37], 5: [0.08, 0.56], 4: [0.29, 0.75], 3: [0.58, 0.57], 2: [0.58, 0.91], 1: [0.87, 0.63], 0: [0.89, 0.84] };
  KMPages[52] = {
    page: 52, numbers: [3, 3, 3, 3, 3], sheet: [1000, 820], label: 'eleven number tiles scattered on the page', dotOrder: 'down',
    build(api) {
      const s = 120;
      const P = v => [70 + SPOTS52[v][0] * 860, 70 + SPOTS52[v][1] * 680];
      const [ax, ay] = P(10), [bx, by] = P(9);
      api.art(`<path d="M${n(ax)} ${n(ay)} L${n(bx)} ${n(by)}" stroke="#7d746a" stroke-width="3" stroke-dasharray="10 8"/>`);
      Object.keys(SPOTS52).map(Number).forEach(v => {
        const [x, y] = P(v);
        api.dot(v, x, y, { label: false });
        api.art(numberTile({ x: x - s / 2, y: y - s / 2, w: s, h: s }, v, v));
      });
    },
    key: { dots: true },
  };

  // --- Pages 53 and 55: a ten-frame, and a sentence with a box to write in ---
  const pom = (color, edge) => {
    const fuzz = Array.from({ length: 22 }, (_, i) => {
      const a = i / 22 * Math.PI * 2;
      return `${n(Math.cos(a) * 38)},${n(Math.sin(a) * 38)} ${n(Math.cos(a + 0.14) * 43)},${n(Math.sin(a + 0.14) * 43)}`;
    }).join(' ');
    return `<polygon points="${fuzz}" fill="${color}" stroke="${edge}" stroke-width="2" stroke-linejoin="round"/><circle r="34" fill="${color}"/><circle cx="-10" cy="-10" r="14" fill="#fff" fill-opacity="0.25"/>`;
  };
  const DARK = pom('#c0506a', '#8f3448'), LIGHT = pom('#f2b6c4', '#cf8798');
  const sentencePage = (page, numbers, rows, label, item) => ({
    page, numbers, writes: true, sheet: [1000, 840], label,
    build(api) {
      rows.forEach(([text, answer, ...rest], i) => {
        const y = 24 + i * 280, cell = 84;
        if (i) api.art(rule(20, y - 22, 980, y - 22));
        const f = KMArt.sheetFrame(80, y, cell);
        api.art(f.html + f.centers.map(([cx, cy], k) => item(cx, cy, cell, k, rest)).join(''));
        api.art(word(560, y + cell + 112, 34, text, 'end'));
        api.box(`answer${i + 1}`, { x: 590, y: y + cell + 30, w: 110, h: 140 }, { answer, write: true });
      });
    },
    key: {},
  });
  KMPages[53] = sentencePage(53, [6, 7, 8, 9, 10], [['1 more than 6 is', 7, 6, 1], ['2 more than 4 is', 6, 4, 2], ['2 more than 8 is', 10, 8, 2]],
    'three ten-frames of pompoms in two shades, each with a sentence to finish',
    (cx, cy, cell, k, [dark, light]) => (k < dark ? at(cx, cy, cell / 104, DARK) : k < dark + light ? at(cx, cy, cell / 104, LIGHT) : ''));
  const BRICKS55 = ['YYBYY', 'YBBYYBY', 'YYBYYBYBB'];
  KMPages[55] = sentencePage(55, [1, 3, 5, 7, 9], [['2 less than 5 is', 3, 0], ['2 less than 7 is', 5, 1], ['2 less than 9 is', 7, 2]],
    'three ten-frames of toy bricks, the last two crossed out, each with a sentence to finish',
    (cx, cy, cell, k, [row]) => {
      const colors = BRICKS55[row];
      if (k >= colors.length) return '';
      const s = cell * 0.66;
      const brick = A.brick(cx - s / 2, cy + s * 0.42, s, s * 0.72, colors[k] === 'Y' ? '#f0c531' : '#3d6fc0');
      const cross = k >= colors.length - 2 ? `<path d="M${n(cx - cell * 0.36)} ${n(cy - cell * 0.36)} L${n(cx + cell * 0.36)} ${n(cy + cell * 0.36)} M${n(cx + cell * 0.36)} ${n(cy - cell * 0.36)} L${n(cx - cell * 0.36)} ${n(cy + cell * 0.36)}" stroke="#3f3529" stroke-width="5" stroke-linecap="round"/>` : '';
      return brick + cross;
    });

  // --- Page 54 (14.2d): draw 2 more tallies in each box and write the number ---
  const TALLY54 = [[6, 8], [8, 10], [4, 6]];
  const box54 = i => ({ x: 40, y: 30 + i * 260, w: 480, h: 190 });
  const tallyArea = b => ({ x: b.x + 20, y: b.y + 30, w: 440, h: b.h - 60 });
  KMPages[54] = {
    page: 54, numbers: [2, 4, 6, 8, 10], writes: true, sheet: [1000, 800], label: 'three boxes of tallies, each with a sentence to finish',
    build(api) {
      TALLY54.forEach(([k, answer], i) => {
        const b = box54(i);
        if (i) api.art(rule(20, b.y - 34, 980, b.y - 34));
        api.box(`tallies${i + 1}`, b, { html: `${boxRect(b)}${KMTally.strokes(k, tallyArea(b), { left: true }).map(([x1, y1, x2, y2]) => `<path class="tally-print" d="M${x1} ${y1} L${x2} ${y2}"/>`).join('')}` });
        api.art(word(800, b.y + 118, 32, `2 more than ${k} is`, 'end'));
        api.box(`answer${i + 1}`, { x: 830, y: b.y + 26, w: 110, h: 140 }, { answer, write: true });
      });
    },
    extend({ keyLayer }) {
      return {
        check(on) {
          if (!on) return;
          TALLY54.forEach(([k, total], i) => {
            const all = KMTally.strokes(total, tallyArea(box54(i)), { left: true });
            keyLayer.insertAdjacentHTML('beforeend', all.slice(k).map(([x1, y1, x2, y2]) => `<path class="tally-key" d="M${x1} ${y1} L${x2} ${y2}"/>`).join(''));
          });
        },
      };
    },
    key: {},
  };

  // --- Page 56 (14.4d): write how many marbles are on each ten-frame ---
  const MARBLES56 = [10, 8, 6, 4, 2];
  KMPages[56] = {
    page: 56, numbers: [2, 4, 6, 8, 10], writes: true, sheet: [1000, 800], label: 'five ten-frames of marbles, each with a box to write in',
    build(api) {
      MARBLES56.forEach((k, i) => {
        const cell = 66, y = 22 + i * 156;
        const f = KMArt.sheetFrame(50, y + 20, cell);
        api.art(f.html + f.centers.slice(0, k).map(([cx, cy], m) => at(cx, cy, cell / 56, A.marble((m * 7 + i) % 3))).join(''));
        api.box(`count${i + 1}`, { x: 780, y, w: 100, h: 130 }, { answer: k, write: true });
      });
    },
    key: {},
  };
})();

/* The Unit 1 workbook pages: for each, the five numbers she traces, the help on that row, and the practice
   sheet drawn in our own art, with the targets and the answer key from the Guide's answer keys
   (Guide pp. 23, 38, 52 and 63). Layouts are our own; the amounts, orders and answers are the book's.

   help: 'first' (a new number: dot and numbered arrows on the first, dot alone on the others) or
   'all' (a review row: dot and arrows on every number). writes: the page has writing boxes. */
const KMPages = {};

(() => {
  const { place } = KMArt;

  // Page 1 (1.1c): circle the 1 on a road sign, a front door, a price tag, a digital clock and a newspaper.
  KMPages[1] = {
    page: 1, numbers: [1, 1, 1, 1, 1], help: 'first', sheet: [1000, 620], label: 'five things with a number 1 on them',
    build(api) {
      const spots = [
        ['sign', KMArt.roadSign(), { x: 30, y: 10, w: 290, h: 290 }],
        ['door', KMArt.frontDoor(), { x: 355, y: 10, w: 290, h: 290 }],
        ['tag', KMArt.priceTag(), { x: 680, y: 30, w: 290, h: 260 }],
        ['clock', KMArt.digitalClock(), { x: 170, y: 330, w: 290, h: 260 }],
        ['paper', KMArt.newspaper(), { x: 540, y: 315, w: 290, h: 290 }],
      ];
      spots.forEach(([id, drawing, box]) => {
        api.target(id, '.the-one', { html: place(drawing.html, drawing, box).html, label: id });
      });
    },
    key: { circle: ['sign', 'door', 'tag', 'clock', 'paper'] },
  };
})();

(() => {
  const { place } = KMArt;
  const put = (drawing, box) => place(drawing.html, drawing, box).html;

  // Page 2 (1.2c): circle the pairs among the clothes. Socks, shoes and mittens are pairs; the scarf,
  // glove, hat and single sock are not.
  KMPages[2] = {
    page: 2, numbers: [2, 2, 2, 2, 2], help: 'first', sheet: [1000, 620], label: 'clothes, some in pairs',
    build(api) {
      const c = KMArt.clothes();
      const spots = [
        ['socks', { x: 30, y: 20, w: 210, h: 260 }], ['scarf', { x: 270, y: 20, w: 210, h: 260 }],
        ['glove', { x: 520, y: 20, w: 210, h: 260 }], ['shoes', { x: 760, y: 20, w: 220, h: 260 }],
        ['hat', { x: 130, y: 330, w: 220, h: 260 }], ['mittens', { x: 400, y: 330, w: 220, h: 260 }],
        ['oddSock', { x: 660, y: 330, w: 220, h: 260 }],
      ];
      spots.forEach(([id, box]) => api.target(id, box, { html: put(c[id], box), label: id }));
    },
    key: { circle: ['socks', 'shoes', 'mittens'] },
  };

  // Page 3 (1.3e): match each group of apples to its number: 3, 1 and 2 apples, to cards 1, 2 and 3.
  KMPages[3] = {
    page: 3, numbers: [3, 3, 3, 3, 3], help: 'first', sheet: [1000, 620], label: 'groups of apples and number cards',
    build(api) {
      const groups = [
        ['apples3', [[-62, 10, 0, false], [0, -26, 1, true], [52, 14, 1, false]]],
        ['apples1', [[0, 0, 1, false]]],
        ['apples2', [[-34, 0, 1, true], [34, 6, 0, false]]],
      ];
      groups.forEach(([id, apples], row) => {
        const cy = 105 + row * 205, cx = 220;
        const html = apples.map(([dx, dy, tone, leaf]) => KMArt.apple(cx + dx, cy + dy, 60, tone, leaf)).join('');
        const half = 70 + 55 * (apples.length - 1);
        api.target(id, { x: cx - half, y: cy - 90, w: half * 2, h: 170 }, { html, side: 'a', label: `${apples.length} apples` });
      });
      [1, 2, 3].forEach((n, row) => {
        const cy = 105 + row * 205;
        const box = { x: 700, y: cy - 80, w: 160, h: 160 };
        api.target(`card${n}`, box, {
          side: 'b', label: `the number ${n}`,
          html: `<rect x="${box.x}" y="${box.y}" width="${box.w}" height="${box.h}" rx="18" fill="#6f8a5f" stroke="#4b5d40" stroke-width="3"/>
            ${KMArt.text(box.x + box.w / 2, box.y + box.h * 0.76, 120, n, { fill: '#fbf7ee' })}`,
        });
      });
    },
    key: { pairs: [['apples3', 'card3'], ['apples1', 'card1'], ['apples2', 'card2']] },
  };

  // Page 4 (1.4d): draw 4 balls in each of four open boxes. The first box has 4 dashed balls to trace.
  KMPages[4] = {
    page: 4, numbers: [4, 4, 4, 4, 4], help: 'first', sheet: [1000, 620], label: 'four open boxes',
    build(api) {
      [[60, 30], [530, 30], [60, 330], [530, 330]].forEach(([x, y], i) => {
        const open = KMArt.openBox(410, 260);
        const f = { x: x + open.floor.x, y: y + open.floor.y, w: open.floor.w, h: open.floor.h };
        const balls = [[0.3, 0.32], [0.68, 0.3], [0.32, 0.72], [0.7, 0.7]].map(([fx, fy]) => [f.x + fx * f.w, f.y + fy * f.h, 34]);
        const dashed = i === 0 ? balls.map(([cx, cy, r]) => `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="#7d746a" stroke-width="3" stroke-dasharray="9 8"/>`).join('') : '';
        api.box(`box${i + 1}`, f, {
          answer: 4, key: balls, dashed,
          html: `<g transform="translate(${x} ${y})">${open.html}</g>`,
        });
      });
    },
    key: {},
  };
})();

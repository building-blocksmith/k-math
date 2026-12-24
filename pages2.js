/* The Week 2 workbook pages (5 to 8), in the same form as pages.js. Amounts, orders and answers are the
   book's (Guide answer key, p. 38); the drawings and layouts are our own. */
(() => {
  const { place } = KMArt;
  const put = (html, size, box) => place(html, { w: size[0], h: size[1] }, box).html;
  const numberCard = (box, n) => `<rect x="${box.x}" y="${box.y}" width="${box.w}" height="${box.h}" rx="${box.w * 0.12}" fill="#6f8a5f" stroke="#4b5d40" stroke-width="3"/>
    ${KMArt.text(box.x + box.w / 2, box.y + box.h * 0.77, box.h * 0.74, n, { fill: '#fbf7ee' })}`;

  // Page 5 (2.1d): match each hand to the number of fingers it shows. Hands show 3, 1, 2, 5 and 4.
  KMPages[5] = {
    page: 5, numbers: [5, 5, 5, 5, 5], help: 'first', sheet: [1000, 620], label: 'hands showing fingers, and the numbers 1 to 5',
    build(api) {
      [3, 1, 2, 5, 4].forEach((up, row) => {
        const cy = 64 + row * 123, cx = row % 2 ? 300 : 200;
        const box = { x: cx - 52, y: cy - 62, w: 104, h: 124 };
        api.target(`hand${up}`, box, { html: put(KMArt.hand(up), [160, 200], box), side: 'a', label: `a hand showing ${up}` });
      });
      [1, 2, 3, 4, 5].forEach((n, row) => {
        const box = { x: 770, y: 64 + row * 123 - 52, w: 104, h: 104 };
        api.target(`card${n}`, box, { html: numberCard(box, n), side: 'b', label: `the number ${n}` });
      });
    },
    key: { pairs: [3, 1, 2, 5, 4].map(n => [`hand${n}`, `card${n}`]) },
  };

  // Page 6 (2.2d): match each box of leaves to its number. The boxes hold 4, 3, 0, 1, 5 and 2 leaves.
  KMPages[6] = {
    page: 6, numbers: [0, 0, 0, 0, 0], help: 'first', sheet: [1000, 620], label: 'boxes of leaves, and the numbers 0 to 5',
    build(api) {
      [4, 3, 0, 1, 5, 2].forEach((count, row) => {
        const box = { x: 70, y: 10 + row * 101, w: 470, h: 88 };
        const leaves = Array.from({ length: count }, (_, i) => {
          const x = box.x + 30 + i * 84 + (i % 2) * 6, y = box.y + 8 + (i % 2) * 4;
          return `<g transform="translate(${x} ${y}) scale(0.72) rotate(${(i * 37) % 50 - 25} 50 50)">${KMArt.mapleLeaf(i + row)}</g>`;
        }).join('');
        api.target(`leaves${count}`, box, {
          side: 'a', label: `a box with ${count} leaves`,
          html: `<rect x="${box.x}" y="${box.y}" width="${box.w}" height="${box.h}" rx="6" fill="#fffdf6" stroke="#d8b9a6" stroke-width="2.5"/>${leaves}`,
        });
      });
      [0, 1, 2, 3, 4, 5].forEach((n, row) => {
        const box = { x: 800, y: 12 + row * 101, w: 84, h: 84 };
        api.target(`card${n}`, box, { html: numberCard(box, n), side: 'b', label: `the number ${n}` });
      });
    },
    key: { pairs: [4, 3, 0, 1, 5, 2].map(n => [`leaves${n}`, `card${n}`]) },
  };

  // Page 7 (2.3d): draw circles in each open box to match its number: 2, 1, 0 and 3. The first box has two
  // dashed circles to trace.
  KMPages[7] = {
    page: 7, numbers: [0, 1, 2, 3, 4], help: 'all', sheet: [1000, 620], label: 'numbers joined to open boxes',
    build(api) {
      [2, 1, 0, 3].forEach((n, i) => {
        const x = i % 2 ? 510 : 20, y = i < 2 ? 20 : 320;
        const card = { x, y: y + 70, w: 130, h: 130 };
        api.art(`${numberCard(card, n)}<line x1="${x + 130}" y1="${y + 135}" x2="${x + 190}" y2="${y + 135}" stroke="#7d746a" stroke-width="3"/>`);
        const open = KMArt.openBox(280, 270);
        const f = { x: x + 190 + open.floor.x, y: y + open.floor.y, w: open.floor.w, h: open.floor.h };
        const spots = [[0.3, 0.5], [0.7, 0.5]];
        const three = [[0.22, 0.5], [0.5, 0.5], [0.78, 0.5]];
        const key = (n === 3 ? three : spots.slice(0, n)).map(([fx, fy]) => [f.x + fx * f.w, f.y + fy * f.h, Math.min(26, f.w * 0.12)]);
        const dashed = i === 0 ? key.map(([cx, cy, r]) => `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="#7d746a" stroke-width="3" stroke-dasharray="8 7"/>`).join('') : '';
        api.box(`box${i + 1}`, f, { answer: n, key, dashed, html: `<g transform="translate(${x + 190} ${y})">${open.html}</g>` });
      });
    },
    key: {},
  };

  // Page 8 (2.4d): write how many hens, horses, pigs and ducks: 4, 2, 3 and 5.
  KMPages[8] = {
    page: 8, numbers: [1, 2, 3, 4, 5], help: 'all', writes: true, sheet: [1000, 620], label: 'farm animals, with a box to write how many',
    build(api) {
      const groups = [
        ['hens', 4, i => KMArt.hen(i % 2 === 1)],
        ['horses', 2, i => KMArt.horse(i ? '#4a3a32' : '#8a5a3a', false)],
        ['pigs', 3, i => KMArt.pig(i === 1)],
        ['ducks', 5, i => KMArt.duck(i % 2 === 1)],
      ];
      groups.forEach(([id, count, draw], q) => {
        const x = q % 2 ? 505 : 15, y = q < 2 ? 4 : 312;
        api.art(`<rect x="${x}" y="${y}" width="480" height="300" rx="10" fill="#fffdf6" stroke="#e2d6c2" stroke-width="2"/>`);
        // Animals in a row, overlapping a little, in a 460 by 170 strip.
        const each = Math.min(150, 440 / (count * 0.78 + 0.22));
        const step = (440 - each) / Math.max(1, count - 1);
        const art = Array.from({ length: count }, (_, i) => {
          const ax = x + 20 + (count === 1 ? (440 - each) / 2 : i * step), ay = y + 14 + (i % 2) * 22 + (id === 'ducks' ? (i % 3) * 8 : 0);
          return `<g transform="translate(${ax} ${ay}) scale(${each / 140})">${draw(i)}</g>`;
        }).join('');
        api.target(id, { x: x + 10, y: y + 10, w: 460, h: 175 }, { html: art, label: `${count} ${id}` });
        api.box(`write-${id}`, { x: x + 185, y: y + 192, w: 110, h: 100 }, { answer: count, write: true });
      });
    },
    key: {},
  };
})();

// The Week 3 workbook pages (9 to 12). Guide answer key, p. 52.
(() => {
  const { place } = KMArt;
  const put = (html, size, box) => place(html, { w: size[0], h: size[1] }, box).html;
  const numberCard = (box, n) => `<rect x="${box.x}" y="${box.y}" width="${box.w}" height="${box.h}" rx="${box.w * 0.12}" fill="#6f8a5f" stroke="#4b5d40" stroke-width="3"/>
    ${KMArt.text(box.x + box.w / 2, box.y + box.h * 0.77, box.h * 0.74, n, { fill: '#fbf7ee' })}`;
  const dashedCircle = b => `<ellipse cx="${b.x + b.w / 2}" cy="${b.y + b.h / 2}" rx="${b.w / 2 + 18}" ry="${b.h / 2 + 18}" fill="none" stroke="#7d746a" stroke-width="3" stroke-dasharray="10 8"/>`;
  const dashedX = b => `<path d="M${b.x + 10} ${b.y - 6} L${b.x + b.w - 10} ${b.y + b.h + 6} M${b.x + b.w - 10} ${b.y - 6} L${b.x + 10} ${b.y + b.h + 6}" stroke="#7d746a" stroke-width="3" stroke-dasharray="10 8" fill="none"/>`;

  // Page 9 (3.1d): ten frames of acorns, 5, 6, 7, 7, 5, 6, 6, 5, 6 and 7. Circle the 6s, X the others.
  // The first two (an X on 5 and a circle on 6) are dashed examples.
  const page9 = [5, 6, 7, 7, 5, 6, 6, 5, 6, 7];
  KMPages[9] = {
    page: 9, numbers: [6, 6, 6, 6, 6], help: 'first', sheet: [1000, 620], label: 'ten-frames of acorns',
    build(api) {
      page9.forEach((count, i) => {
        const x = i < 5 ? 40 : 530, y = 36 + (i % 5) * 120, cell = 43;
        const frame = KMArt.sheetFrame(x, y, cell);
        const acorns = frame.centers.slice(0, count).map(([cx, cy]) => `<g transform="translate(${cx - 19} ${cy - 19}) scale(0.38)">${KMArt.park.acorn}</g>`).join('');
        const box = { x, y, w: cell * 10, h: cell };
        api.target(`frame${i + 1}`, box, { html: frame.html + acorns, label: `${count} acorns` });
        if (i === 0) api.art(dashedX(box));
        if (i === 1) api.art(dashedCircle(box));
      });
    },
    key: { circle: page9.map((c, i) => (c === 6 ? `frame${i + 1}` : null)).filter(Boolean), cross: page9.map((c, i) => (c !== 6 ? `frame${i + 1}` : null)).filter(Boolean) },
  };

  // Page 10 (3.2d): draw circles on each ten-frame for its number, from the left: 5 (a dashed example), 4, 6, 7.
  KMPages[10] = {
    page: 10, numbers: [7, 7, 7, 7, 7], help: 'first', sheet: [1000, 620], label: 'numbers beside empty ten-frames',
    build(api) {
      [5, 4, 6, 7].forEach((n, i) => {
        const y = 18 + i * 152, cell = 76;
        api.art(numberCard({ x: 40, y, w: 112, h: 112 }, n));
        const frame = KMArt.sheetFrame(190, y + 18, cell);
        const key = frame.centers.slice(0, n).map(([cx, cy]) => [cx, cy, 26]);
        const dashed = i === 0 ? key.map(([cx, cy, r]) => `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="#7d746a" stroke-width="3" stroke-dasharray="8 7"/>`).join('') : '';
        api.box(`frame${i + 1}`, { x: 190, y: y + 18, w: cell * 10, h: cell }, { answer: n, key, dashed, html: frame.html });
      });
    },
    key: {},
  };

  // Page 11 (3.3d): six pairs of hands. Circle the pairs that show 8 (3 and 5, 4 and 4, 5 and 3) and X the
  // others (5 and 2, 1 and 5, 5 and 4).
  const page11 = [[3, 5], [5, 2], [1, 5], [4, 4], [5, 3], [5, 4]];
  KMPages[11] = {
    page: 11, numbers: [8, 8, 8, 8, 8], help: 'first', sheet: [1000, 620], label: 'pairs of hands showing fingers',
    build(api) {
      page11.forEach(([a, b], i) => {
        const x = i % 2 ? 560 : 90, y = 14 + Math.floor(i / 2) * 204;
        const left = { x, y, w: 150, h: 180 }, right = { x: x + 170, y, w: 150, h: 180 };
        const html = `<g transform="translate(${2 * left.x + left.w} 0) scale(-1 1)">${put(KMArt.hand(a), [160, 200], left)}</g>${put(KMArt.hand(b), [160, 200], right)}`;
        api.target(`hands${i + 1}`, { x, y, w: 320, h: 180 }, { html, label: `${a} and ${b} fingers` });
      });
    },
    key: { circle: ['hands1', 'hands4', 'hands5'], cross: ['hands2', 'hands3', 'hands6'] },
  };

  // Page 12 (3.4d): match each ten-frame of connecting blocks (6, 8, 5, 9 and 7) to its number. The 6 is a
  // dashed example.
  const page12 = [[6, '0110100000'], [8, '1101101100'], [5, '0110000000'], [9, '1110111110'], [7, '0000100000']];
  KMPages[12] = {
    page: 12, numbers: [9, 9, 9, 9, 9], help: 'first', sheet: [1000, 620], label: 'ten-frames of connecting blocks, and the numbers 5 to 9',
    build(api) {
      page12.forEach(([count, tones], i) => {
        const y = 22 + i * 120, cell = 60;
        const frame = KMArt.sheetFrame(30, y, cell);
        const blocks = frame.centers.slice(0, count).map(([cx, cy], k) => `<g transform="translate(${cx - 27} ${cy - 29}) scale(0.54)">${KMArt.connectingBlock(+tones[k])}</g>`).join('');
        api.target(`frame${count}`, { x: 30, y, w: cell * 10, h: cell }, { html: frame.html + blocks, side: 'a', label: `${count} blocks` });
      });
      [5, 6, 7, 8, 9].forEach((n, i) => {
        const box = { x: 810, y: 14 + i * 120, w: 92, h: 92 };
        api.target(`card${n}`, box, { html: numberCard(box, n), side: 'b', label: `the number ${n}` });
      });
      api.art(`<path d="M630 ${22 + 30} L800 ${14 + 120 + 46}" stroke="#7d746a" stroke-width="3" stroke-dasharray="10 8"/>`);
    },
    key: { pairs: [6, 8, 5, 9, 7].map(n => [`frame${n}`, `card${n}`]) },
  };
})();

// The Week 4 workbook pages (13 to 16). Guide answer key, p. 63.
(() => {
  const numberCard = (box, n) => `<rect x="${box.x}" y="${box.y}" width="${box.w}" height="${box.h}" rx="${box.w * 0.12}" fill="#6f8a5f" stroke="#4b5d40" stroke-width="3"/>
    ${KMArt.text(box.x + box.w / 2, box.y + box.h * 0.77, box.h * 0.74, n, { fill: '#fbf7ee' })}`;

  // Page 13 (4.1d): connect the dots from 1 to 10 to draw a butterfly's wings.
  KMPages[13] = {
    page: 13, numbers: [10, 10, 10, 10, 10], help: 'first', sheet: [1000, 620], label: 'a butterfly dot-to-dot',
    build(api) {
      const cx = 500, cy = 330;
      api.art(KMArt.butterflyBody(cx, cy));
      // Round the left wings from the body's top, down and back, then the right wings.
      [[cx - 22, cy - 50], [cx - 190, cy - 210], [cx - 300, cy - 120], [cx - 170, cy + 10], [cx - 240, cy + 190],
        [cx + 240, cy + 190], [cx + 170, cy + 10], [cx + 300, cy - 120], [cx + 190, cy - 210], [cx + 22, cy - 50]]
        .forEach(([x, y], i) => api.dot(i + 1, x, y));
    },
    key: { dots: true },
  };

  // Page 14 (4.2c): each ten-frame holds ten pompoms, some under a card. Write how many are hidden: 1, 3, 5.
  KMPages[14] = {
    page: 14, numbers: [1, 2, 3, 4, 5], help: 'all', writes: true, sheet: [1000, 620], label: 'ten-frames of pompoms, part covered by a card',
    build(api) {
      [[9, 1], [7, 3], [5, 5]].forEach(([seen, hidden], i) => {
        const y = 20 + i * 205, cell = 62, x = 20;
        const frame = KMArt.sheetFrame(x, y, cell);
        const poms = frame.centers.map(([px, py], k) => `<g transform="translate(${px - 27} ${py - 27}) scale(0.54)">${KMArt.pompom(k % 3)}</g>`).join('');
        const cardX = x + seen * cell - 8;
        const card = `<rect x="${cardX}" y="${y - 22}" width="${hidden * cell + 30}" height="${cell + 44}" rx="6" fill="#fffdf6" stroke="#cdbfa6" stroke-width="2.5" transform="rotate(-2 ${cardX} ${y})"/>`;
        api.art(frame.html + poms + card);
        api.box(`write${i + 1}`, { x: 700, y: y + cell + 20, w: 110, h: 100 }, { answer: hidden, write: true });
      });
    },
    key: {},
  };

  // Page 15 (4.3c): each frame needs ten buttons. Write how many dark buttons it has: 1 (with 9), 4 (with 6),
  // 2 (with 8).
  KMPages[15] = {
    page: 15, numbers: [1, 2, 3, 4, 5], help: 'all', writes: true, sheet: [1000, 620], label: 'ten-frames of buttons in two colors',
    build(api) {
      [[9, 1], [6, 4], [8, 2]].forEach(([light, dark], i) => {
        const y = 14 + i * 205, cell = 70, x = 30;
        const frame = KMArt.sheetFrame(x, y, cell);
        const buttons = frame.centers.map(([bx, by], k) => `<g transform="translate(${bx - 29} ${by - 29}) scale(0.58)">${KMArt.sewingButton(k < light ? 0 : 1)}</g>`).join('');
        // Under the frame: the light amount beside a light button, and her box beside a dark button.
        const mini = (bx, tone) => `<g transform="translate(${bx} ${y + cell + 44}) scale(0.5)">${KMArt.sewingButton(tone)}</g>`;
        api.art(frame.html + buttons + mini(250, 0) + KMArt.text(340, y + cell + 88, 64, light) + mini(470, 1));
        api.box(`write${i + 1}`, { x: 540, y: y + cell + 14, w: 100, h: 100 }, { answer: dark, write: true });
      });
    },
    key: {},
  };

  // Page 16 (4.4c): match the pairs that make 10. Left 10, 5, 9, 6, 7, 8; right 1, 3, 0, 2, 4, 5.
  // 10 and 0 is a dashed example.
  const left = [10, 5, 9, 6, 7, 8], right = [1, 3, 0, 2, 4, 5];
  KMPages[16] = {
    page: 16, numbers: [6, 7, 8, 9, 10], help: 'all', sheet: [1000, 620], label: 'two columns of numbers',
    build(api) {
      left.forEach((n, i) => {
        const box = { x: 250, y: 12 + i * 101, w: 88, h: 88 };
        api.target(`left${n}`, box, { html: numberCard(box, n), side: 'a', label: `the number ${n}` });
      });
      right.forEach((n, i) => {
        const box = { x: 660, y: 12 + i * 101, w: 88, h: 88 };
        api.target(`right${n}`, box, { html: numberCard(box, n), side: 'b', label: `the number ${n}` });
      });
      api.art(`<path d="M338 ${12 + 44} L660 ${12 + 2 * 101 + 44}" stroke="#7d746a" stroke-width="3" stroke-dasharray="10 8"/>`);
    },
    key: { pairs: left.map(n => [`left${n}`, `right${10 - n}`]) },
  };
})();

/* The Unit 8 workbook pages (89 to 100), in the same form as pages.js. Numbers, amounts and answers are the
   book's (Guide answer keys, pp. 316, 330 and 341); the drawings are our own, from KMArtU8. Written directions
   ("Cross out 2.", "Solve.") are in the scripts, not on the page; where one carries a number, the numeral alone
   sits in that box's header bar. Printed equations use − (a short dash) and = (two short bars), and the writing
   box comes right after the =. No − on page 89, which comes before the minus sign (23.2b). */
(() => {
  const n = v => +(+v).toFixed(1);
  const A = KMArtU8;
  const E = KMEqPage;
  const M = '\u2212';
  const at = A.at;
  const boxRect = b => `<rect x="${n(b.x)}" y="${n(b.y)}" width="${n(b.w)}" height="${n(b.h)}" rx="14" fill="none" stroke="#cdbfa6" stroke-width="2.5"/>`;
  const grid = (W, H, cols, rows, gap = 24, m = 14) => {
    const w = (W - 2 * m - gap * (cols - 1)) / cols, h = (H - 2 * m - gap * (rows - 1)) / rows;
    const out = [];
    for (let r = 0; r < rows; r += 1) for (let c = 0; c < cols; c += 1) out.push({ x: m + c * (w + gap), y: m + r * (h + gap), w, h, r, c });
    return out;
  };
  // A box's header bar, with a numeral alone in it when the direction carries a number (page 89).
  const header = (b, numeral = null) => `<path d="M${n(b.x)} ${n(b.y + 14)} Q${n(b.x)} ${n(b.y)} ${n(b.x + 14)} ${n(b.y)} L${n(b.x + b.w - 14)} ${n(b.y)} Q${n(b.x + b.w)} ${n(b.y)} ${n(b.x + b.w)} ${n(b.y + 14)} L${n(b.x + b.w)} ${n(b.y + 50)} L${n(b.x)} ${n(b.y + 50)} Z" fill="#efe6d4"/>
    ${numeral === null ? '' : KMArt.text(b.x + 34, b.y + 39, 36, String(numeral), { weight: 700, fill: '#2f2a24', extra: 'class="header-numeral"' })}`;
  // A dashed X printed over a picture as the book's example; she traces it.
  const dashedX = (b, p = 0.12) => `<path d="M${n(b.x + b.w * p)} ${n(b.y + b.h * p)} L${n(b.x + b.w * (1 - p))} ${n(b.y + b.h * (1 - p))} M${n(b.x + b.w * (1 - p))} ${n(b.y + b.h * p)} L${n(b.x + b.w * p)} ${n(b.y + b.h * (1 - p))}" stroke="#7d746a" stroke-width="3.5" stroke-dasharray="10 8" stroke-linecap="round" fill="none"/>`;
  // Pictures in a box's picture area: each at (fx, fy) of the area, w by h units, scaled by s.
  function pictures(api, prefix, area, spots, { w, h, s = 1, draw, label, dashed = [] }) {
    spots.forEach(([fx, fy, kind], i) => {
      const cx = area.x + fx * area.w, cy = area.y + fy * area.h;
      const tb = { x: cx - w * s / 2, y: cy - h * s / 2, w: w * s, h: h * s };
      api.target(`${prefix}${i + 1}`, tb, { html: at(cx, cy, s, draw(kind, i)), label: label(kind, i) });
      if (dashed.includes(i)) api.art(dashedX(tb));
    });
  }
  const H = 100;   // a writing box's height, the tracing cell's
  // A printed equation and its writing box, centered in a box's foot.
  function equation(api, id, b, a, c, answer) {
    const w = E.printedWidth(H, a, c);
    E.printed(api, id, b.x + (b.w - w) / 2, b.y + b.h - H - 12, H, a, c, answer, { sign: M });
  }
  const pictureArea = (b, { top = 16, foot = H + 30 } = {}) => ({ x: b.x + 20, y: b.y + top, w: b.w - 40, h: b.h - top - foot });

  // --- Page 89 (23.1d): cross out, then write how many are left ---
  const DONUTS = [[0.5, 0.17, 'chocolate'], [0.2, 0.5, 'purple'], [0.8, 0.5, 'chocolate-sprinkles'], [0.28, 0.85, 'pink'], [0.72, 0.85, 'chocolate']];
  const CUPCAKES = [[0.3, 0.3, 'chocolate'], [0.72, 0.3, 'vanilla'], [0.2, 0.76, 'vanilla'], [0.62, 0.76, 'chocolate']];
  const BARS = [[0.17, 0.27], [0.5, 0.27], [0.83, 0.27], [0.17, 0.77], [0.5, 0.77], [0.83, 0.77]];
  const COOKIES = [[0.24, 0.2], [0.72, 0.5], [0.3, 0.84]];
  KMPages[89] = {
    page: 89, numbers: [1, 1, 1, 1, 1], writes: true, sheet: [1000, 760],
    label: 'four boxes of treats to cross out: five donuts, four cupcakes, six chocolate bars and three cookies, each with the number to cross out and a box to write how many are left',
    build(api) {
      const boxes = grid(1000, 760, 2, 2);
      const sets = [
        { id: 'donut', cross: 2, spots: DONUTS, w: 96, h: 62, s: 1, draw: k => A.donut(k), label: k => `a ${k.replace('-', ' with ')} donut`, dashed: [0, 1], left: 3 },
        { id: 'cupcake', cross: 1, spots: CUPCAKES, w: 80, h: 96, s: 0.95, draw: k => A.cupcake(k), label: k => `a cupcake with ${k} frosting`, left: 3 },
        { id: 'bar', cross: 4, spots: BARS, w: 108, h: 84, s: 0.82, draw: () => A.chocolateBar(), label: () => 'a chocolate bar', left: 2 },
        { id: 'cookie', cross: 3, spots: COOKIES, w: 100, h: 56, s: 1.1, draw: () => A.cookie(), label: () => 'a chocolate chip cookie', left: 0 },
      ];
      boxes.forEach((b, i) => {
        const set = sets[i];
        api.art(header(b, set.cross) + boxRect(b));
        const area = { x: b.x + 18, y: b.y + 62, w: b.w - 36 - 96, h: b.h - 76 };
        pictures(api, set.id, area, set.spots, set);
        api.box(`left${i + 1}`, { x: b.x + b.w - 96, y: b.y + b.h - H - 14, w: H * E.BW, h: H }, { answer: set.left, write: true });
      });
    },
    key: { cross: ['donut1', 'donut2', 'cupcake3', 'bar1', 'bar2', 'bar3', 'bar4', 'cookie1', 'cookie2', 'cookie3'] },
  };

  // --- Page 90 (23.2d): trace the dashed X's and solve ---
  const STARS = [[0.18, 0.18], [0.82, 0.18], [0.5, 0.5], [0.18, 0.84], [0.82, 0.84]];
  const SUNS = [[0.2, 0.25], [0.5, 0.25], [0.8, 0.25], [0.2, 0.76], [0.5, 0.76], [0.8, 0.76]];
  const MOONS = [[0.2, 0.26], [0.5, 0.26], [0.8, 0.26], [0.35, 0.76], [0.65, 0.76]];
  const ROCKETS = [[0.13, 0.4], [0.4, 0.72], [0.64, 0.26], [0.88, 0.56]];
  KMPages[90] = {
    page: 90, numbers: [2, 2, 2, 2, 2], writes: true, sheet: [1000, 760],
    label: 'four boxes of pictures with subtraction equations: stars, suns, moons and rockets, some with dashed X\'s to trace',
    build(api) {
      const boxes = grid(1000, 760, 2, 2);
      const sets = [
        { id: 'star', spots: STARS, w: 96, h: 90, s: 0.8, draw: () => A.star(), label: () => 'a teal star', dashed: [0, 1, 2], eq: [5, 3, 2] },
        { id: 'sun', spots: SUNS, w: 96, h: 96, s: 0.82, draw: () => A.sun(), label: () => 'a yellow sun', dashed: [0, 1], eq: [6, 2, 4] },
        { id: 'moon', spots: MOONS, w: 80, h: 88, s: 0.86, draw: () => A.moon(), label: () => 'a crescent moon', eq: [5, 0, 5] },
        { id: 'rocket', spots: ROCKETS, w: 60, h: 96, s: 0.95, draw: () => A.rocket(), label: () => 'a red rocket', dashed: [0, 1, 2], eq: [4, 3, 1] },
      ];
      boxes.forEach((b, i) => {
        const set = sets[i];
        api.art(boxRect(b));
        pictures(api, set.id, pictureArea(b), set.spots, set);
        equation(api, `eq${i + 1}`, b, ...set.eq);
      });
    },
    key: { cross: ['star1', 'star2', 'star3', 'sun1', 'sun2', 'rocket1', 'rocket2', 'rocket3'] },
  };

  // --- Page 91 (23.3c): X the balloons to match each equation, and solve ---
  // Each balloon is its own target (balloon box-column-row): two on a string, top (1) and bottom (2).
  const BALLOONS = [
    { color: 'red', cols: [2, 2, 2, 2], eq: [8, 3, 5], dashed: [[2, 2], [3, 2], [4, 2]], key: [[2, 2], [3, 2], [4, 2]] },
    { color: 'black', cols: [2, 2], eq: [4, 4, 0], key: [[1, 1], [1, 2], [2, 1], [2, 2]] },
    { color: 'black', cols: [2, 2, 2], eq: [6, 1, 5], key: [[3, 2]] },
    { color: 'red', cols: [2, 2, 2, 1], eq: [7, 3, 4], key: [[1, 2], [2, 2], [3, 2]] },
  ];
  KMPages[91] = {
    page: 91, numbers: [3, 3, 3, 3, 3], writes: true, sheet: [1000, 760],
    label: 'four boxes of red and black balloons, two to a string, each with a subtraction equation',
    build(api) {
      grid(1000, 760, 2, 2).forEach((b, i) => {
        const set = BALLOONS[i];
        api.art(boxRect(b));
        const area = pictureArea(b, { top: 14, foot: H + 24 });
        const s = Math.min(1, area.h / 210), gap = 74 * s;
        const x0 = area.x + area.w / 2 - (set.cols.length - 1) * gap / 2;
        set.cols.forEach((count, c) => {
          const cx = x0 + c * gap, cy = area.y + 92 * s;
          api.art(at(cx, cy, s, A.balloonString(count)));
          for (let r = 1; r <= count; r += 1) {
            const by = cy + (r === 1 ? -60 : 0) * s;
            const tb = { x: cx - 24 * s, y: by - 29 * s, w: 48 * s, h: 60 * s };
            api.target(`b${i + 1}-${c + 1}-${r}`, tb, { html: at(cx, by, s, A.balloon(set.color)), label: `a ${set.color} balloon` });
            if ((set.dashed || []).some(([cc, rr]) => cc === c + 1 && rr === r)) api.art(dashedX(tb, 0.05));
          }
        });
        equation(api, `eq${i + 1}`, b, ...set.eq);
      });
    },
    key: { cross: BALLOONS.flatMap((set, i) => set.key.map(([c, r]) => `b${i + 1}-${c}-${r}`)) },
  };

  // --- Page 92 (23.4c): write how many were eaten, then how many are left ---
  // Each popsicle: [fx, fy, color, eaten]. A bare stick is a popsicle someone ate.
  const POPS = [
    { n: 3, items: [[0.22, 0.5, 'pink'], [0.5, 0.5, 'pink'], [0.78, 0.5, 'pink', true]], eq: [1, 2], gray: true },
    { n: 6, items: [[0.16, 0.42, 'pink'], [0.36, 0.42, 'pink'], [0.26, 0.6, 'pink'], [0.46, 0.6, 'pink'], [0.7, 0.5, 'pink', true], [0.88, 0.5, 'pink', true]], eq: [2, 4] },
    { n: 5, items: [[0.14, 0.5, 'yellow'], [0.34, 0.5, 'yellow'], [0.54, 0.5, 'yellow'], [0.74, 0.54, 'yellow', true], [0.88, 0.54, 'yellow', true]], eq: [2, 3] },
    { n: 4, items: [[0.3, 0.44, 'red', true], [0.48, 0.44, 'red', true], [0.39, 0.56, 'red', true], [0.57, 0.56, 'red', true]], eq: [4, 0] },
  ];
  KMPages[92] = {
    page: 92, numbers: [4, 4, 4, 4, 4], writes: true, sheet: [1000, 760],
    label: 'four boxes of popsicles and bare popsicle sticks, each with a subtraction equation that has two boxes to write in',
    build(api) {
      grid(1000, 760, 2, 2).forEach((b, i) => {
        const set = POPS[i];
        api.art(boxRect(b));
        const area = pictureArea(b, { top: 12, foot: H + 24 });
        const s = Math.min(1.1, area.h / 150);
        api.art(set.items.map(([fx, fy, color, eaten]) => at(area.x + fx * area.w, area.y + fy * area.h, s, A.popsicle(color, eaten))).join(''));
        // N − [ ] = [ ], centered under the picture.
        const items = [M, set.gray ? { gray: set.eq[0] } : { answer: set.eq[0] }, '=', { answer: set.eq[1] }];
        const nw = H * 0.42 * String(set.n).length;
        const w = nw + E.rowWidth(H, items);
        const x = b.x + (b.w - w) / 2, y = b.y + b.h - H - 12;
        api.art(KMArt.text(x + nw / 2, y + H / 2 + H * 0.62 * 0.35, H * 0.62, String(set.n), { weight: 600, fill: '#2f2a24', extra: 'class="printed-eq"' }));
        E.row(api, `eq${i + 1}`, x + nw, y, H, items);
      });
    },
    key: {},
  };
  // --- Page 93 (24.1d): two cups of pencils; the number after − is the left cup ---
  const CUPS = [[2, 3], [3, 2], [4, 1], [1, 4], [5, 0], [0, 5]];
  KMPages[93] = {
    page: 93, numbers: [5, 5, 5, 5, 5], writes: true, sheet: [1000, 900],
    label: 'six boxes, each with two blue cups of yellow pencils and a subtraction equation',
    build(api) {
      grid(1000, 900, 2, 3).forEach((b, i) => {
        const [left, right] = CUPS[i];
        api.art(boxRect(b));
        const area = pictureArea(b, { top: 10, foot: H + 20 });
        const s = Math.min(1, area.h / 142);
        const y = area.y + area.h - 46 * s;
        api.art(at(b.x + b.w * 0.36, y, s, A.pencilCup(left)) + at(b.x + b.w * 0.64, y, s, A.pencilCup(right)));
        equation(api, `eq${i + 1}`, b, 5, left, right);
      });
    },
    key: {},
  };

  // --- Page 94 (24.2c): full ten-frames of fish crackers, each split by a tall bar ---
  const FRAME_ROWS = [9, 8, 7];
  function frameRow(x, y, cell, fill, { split = null, thick = true } = {}) {
    let out = `<rect x="${n(x - 6)}" y="${n(y - 6)}" width="${n(cell * 10 + 12)}" height="${n(cell + 12)}" rx="8" fill="#e6c99c"/>`;
    for (let k = 0; k < 10; k += 1) out += `<rect x="${n(x + k * cell)}" y="${n(y)}" width="${n(cell)}" height="${n(cell)}" fill="#fbf6ec" stroke="#7d5c3c" stroke-width="2"/>`;
    if (thick) out += `<path d="M${n(x + 5 * cell)} ${n(y)} V${n(y + cell)}" stroke="#7d5c3c" stroke-width="6"/>`;
    for (let k = 0; k < 10; k += 1) out += fill(k, x + (k + 0.5) * cell, y + cell / 2);
    if (split !== null) out += `<rect x="${n(x + split * cell - 5)}" y="${n(y - 22)}" width="10" height="${n(cell + 44)}" rx="5" fill="#3d6fc0" stroke="#2a4f8f" stroke-width="2"/>`;
    return out;
  }
  KMPages[94] = {
    page: 94, numbers: [6, 6, 6, 6, 6], writes: true, sheet: [1000, 840],
    label: 'three full ten-frames of fish crackers, each split by a blue bar, with subtraction equations',
    build(api) {
      FRAME_ROWS.forEach((k, i) => {
        const b = { x: 14, y: 14 + i * 276, w: 972, h: 262 };
        api.art(boxRect(b));
        const cell = 80, x = b.x + (b.w - cell * 10) / 2;
        api.art(frameRow(x, b.y + 34, cell, (j, cx, cy) => at(cx, cy, 0.95, A.fish()), { split: k }));
        equation(api, `eq${i + 1}`, b, 10, k, 10 - k);
      });
    },
    key: {},
  };

  // --- Page 95 (24.3c): eight butterflies, orange from the top left, the rest yellow ---
  const ORANGE = [7, 5, 4, 6];
  KMPages[95] = {
    page: 95, numbers: [7, 7, 7, 7, 7], writes: true, sheet: [1000, 760],
    label: 'four boxes of eight butterflies, some orange and some yellow, each with a subtraction equation',
    build(api) {
      grid(1000, 760, 2, 2).forEach((b, i) => {
        api.art(boxRect(b));
        const area = pictureArea(b, { top: 14, foot: H + 26 });
        const s = Math.min(1, area.h / 200, area.w / 420);
        api.art(Array.from({ length: 8 }, (_, k) => at(area.x + area.w / 2 + ((k % 4) - 1.5) * 102 * s, area.y + area.h / 2 + (Math.floor(k / 4) - 0.5) * 96 * s, s, A.butterfly(k < ORANGE[i] ? 'orange' : 'yellow'))).join(''));
        equation(api, `eq${i + 1}`, b, 8, ORANGE[i], 8 - ORANGE[i]);
      });
    },
    key: {},
  };

  // --- Page 96 (24.4c): nine cupcakes, chocolate from the top left, the rest vanilla ---
  const CHOCOLATE = [8, 4, 7, 6];
  KMPages[96] = {
    page: 96, numbers: [8, 8, 8, 8, 8], writes: true, sheet: [1000, 800],
    label: 'four boxes of nine cupcakes, some with chocolate frosting and some with vanilla, each with a subtraction equation',
    build(api) {
      grid(1000, 800, 2, 2).forEach((b, i) => {
        api.art(boxRect(b));
        const area = pictureArea(b, { top: 10, foot: H + 22 });
        const s = Math.min(0.72, area.h / 300);
        api.art(Array.from({ length: 9 }, (_, k) => at(area.x + area.w / 2 + ((k % 3) - 1) * 96 * s, area.y + area.h / 2 + (Math.floor(k / 3) - 1) * 100 * s + 4, s, A.cupcake(k < CHOCOLATE[i] ? 'chocolate' : 'vanilla'))).join(''));
        equation(api, `eq${i + 1}`, b, 9, CHOCOLATE[i], 9 - CHOCOLATE[i]);
      });
    },
    key: {},
  };
  // --- The helper ten-frame under pages 98 to 100, opened by Blocks: a tap on an empty box adds a block,
  // a tap on a block lifts one off the right end. It never writes anything on the page. ---
  function blocksHelper(context) {
    const holder = document.createElement('div');
    holder.className = 'page-helper one-frame-helper';
    holder.hidden = true;
    context.insert(holder);
    const frame = KM.tenFrame('page-helper-frame');
    holder.append(frame);
    const cells = [...frame.querySelectorAll('.cell')];
    let count = 0;
    const draw = () => cells.forEach((c, i) => c.replaceChildren(...(i < count ? [KM.block('maple')] : [])));
    frame.addEventListener('click', event => {
      context.kit.sound.unlock();
      const hit = event.target.closest('.block');
      if (hit) count -= 1;
      else if (event.target.closest('.cell') && count < 10) count += 1;
      else return;
      draw();
      context.kit.sound.tap();
      context.kit.log({ event: 'helper-block', n: count });
    });
    const H = () => (holder.hidden ? 0 : Math.min(110, Math.max(context.scene.clientWidth < 520 ? 46 : 64, context.scene.clientHeight * 0.12)));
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
        const cell = Math.min(holder.clientWidth * 0.96 / 10.4, (H() - 8) / 1.24, 72);
        frame.style.setProperty('--cell', cell + 'px');
        KM.placeFrame(frame, { x: 0, y: 4, w: holder.clientWidth, h: H() - 8 });
      },
      again() { count = 0; draw(); },
      get count() { return count; },
      framePoint(i) { const b = cells[i].getBoundingClientRect(); return { x: b.left + b.width / 2, y: b.top + b.height / 2 }; },
    };
  }
  // A one-row ten-frame printed on the page, its boxes' centers handed to fill(k, cx, cy).
  function printedFrame(x, y, cell, fill) {
    let out = `<rect x="${n(x - 6)}" y="${n(y - 6)}" width="${n(cell * 10 + 12)}" height="${n(cell + 12)}" rx="8" fill="#e6c99c"/>`;
    for (let k = 0; k < 10; k += 1) out += `<rect x="${n(x + k * cell)}" y="${n(y)}" width="${n(cell)}" height="${n(cell)}" fill="#fbf6ec" stroke="#7d5c3c" stroke-width="2"/>`;
    out += `<path d="M${n(x + 5 * cell)} ${n(y)} V${n(y + cell)}" stroke="#7d5c3c" stroke-width="6"/>`;
    for (let k = 0; k < 10; k += 1) out += fill(k, x + (k + 0.5) * cell, y + cell / 2) || '';
    return out;
  }

  // --- Page 97 (25.1c): blueberries on ten-frames, some with solid printed X's ---
  const BERRIES = [[9, 3], [10, 4], [8, 4]];
  KMPages[97] = {
    page: 97, numbers: [9, 9, 9, 9, 9], writes: true, sheet: [1000, 840],
    label: 'three ten-frames of blueberries, the last few crossed out, each with a subtraction equation',
    build(api) {
      BERRIES.forEach(([k, x], i) => {
        const b = { x: 14, y: 14 + i * 276, w: 972, h: 262 };
        api.art(boxRect(b));
        const cell = 80, fx = b.x + (b.w - cell * 10) / 2;
        api.art(printedFrame(fx, b.y + 34, cell, (j, cx, cy) => (j < k ? at(cx, cy, 1.05, A.blueberry()) + (j >= k - x ? at(cx, cy, 1, A.printedX(30)) : '') : '')));
        equation(api, `eq${i + 1}`, b, k, x, k - x);
      });
    },
    key: {},
  };

  // --- Page 98 (25.2c): jelly beans on ten-frames; she may X the ones she takes away ---
  const BEANS98 = [
    { beans: ['green', 'brown', 'black', 'red', 'green', 'red', 'green', 'yellow', 'green'], take: 2 },
    { beans: ['red', 'green', 'yellow', 'black', 'brown', 'green', 'red', 'yellow'], take: 1 },
    { beans: ['black', 'brown', 'green', 'yellow', 'black', 'green', 'red'], take: 2 },
  ];
  KMPages[98] = {
    page: 98, numbers: [10, 10, 10, 10, 10], writes: true, sheet: [1000, 840],
    label: 'three ten-frames of jelly beans in five colors, each with a subtraction equation',
    actions: [{ id: 'blocks', label: 'Blocks' }],
    build(api) {
      BEANS98.forEach(({ beans, take }, i) => {
        const b = { x: 14, y: 14 + i * 276, w: 972, h: 262 };
        api.art(boxRect(b));
        const cell = 80, fx = b.x + (b.w - cell * 10) / 2, fy = b.y + 34;
        api.art(printedFrame(fx, fy, cell, () => ''));
        beans.forEach((color, j) => {
          const t = { x: fx + j * cell + 6, y: fy + 6, w: cell - 12, h: cell - 12 };
          api.target(`r${i + 1}-${j + 1}`, t, { html: at(t.x + t.w / 2, t.y + t.h / 2, 1.1, A.jellyBean(color)), label: `a ${color} jelly bean` });
        });
        equation(api, `eq${i + 1}`, b, beans.length, take, beans.length - take);
      });
    },
    extend: blocksHelper,
    key: { cross: BEANS98.flatMap(({ beans, take }, i) => beans.map((_, j) => j).slice(-take).map(j => `r${i + 1}-${j + 1}`)) },
  };

  // --- Page 99 (25.3c): ten equations in two columns ---
  const EQ99 = [[[3, 2], [4, 3]], [[4, 1], [5, 3]], [[3, 2], [3, 1]], [[2, 1], [5, 1]], [[5, 4], [5, 0]]];
  KMPages[99] = {
    page: 99, numbers: [11, 11, 11, 11, 11], writes: true, sheet: [1000, 800],
    label: 'ten subtraction equations in two columns, each with a box to write the answer',
    actions: [{ id: 'blocks', label: 'Blocks' }],
    build(api) {
      const h = 108, gap = (800 - 28 - 5 * h) / 4;
      EQ99.forEach((pair, r) => pair.forEach(([a, c], k) => {
        const w = E.printedWidth(h, a, c), cx = k ? 750 : 250;
        E.printed(api, `eq${r * 2 + k + 1}`, cx - w / 2, 14 + r * (h + gap), h, a, c, a - c, { sign: M });
      }));
      api.art('<path d="M500 30 V770" stroke="#e3d8c4" stroke-width="2.5" stroke-dasharray="6 10"/>');
    },
    extend: blocksHelper,
    key: {},
  };

  // --- Page 100 (25.4c): four boxes, each with two equations that go together ---
  const EQ100 = [[10, 6], [9, 3], [8, 3], [7, 4]];
  KMPages[100] = {
    page: 100, numbers: [12, 12, 12, 12, 12], writes: true, sheet: [1000, 760],
    label: 'four boxes, each with two related subtraction equations and boxes to write the answers',
    actions: [{ id: 'blocks', label: 'Blocks' }],
    build(api) {
      grid(1000, 760, 2, 2).forEach((b, i) => {
        const [a, c] = EQ100[i];
        api.art(boxRect(b));
        const h = 104;
        [[a, c], [a, a - c]].forEach(([x, y], k) => {
          const w = E.printedWidth(h, x, y);
          E.printed(api, `eq${i * 2 + k + 1}`, b.x + (b.w - w) / 2, b.y + 30 + k * (h + 40), h, x, y, x - y, { sign: M });
        });
      });
    },
    extend: blocksHelper,
    key: {},
  };
})();

/* The Unit 6 workbook pages (69 to 80), in the same form as pages.js. Numbers, amounts and answers are the
   book's (Guide answer keys, pp. 241, 255 and 271); the drawings are our own. Written directions on the
   book's pages ("Solve.", "Match.", the boxes' "fourteen circles") are in the script, not on the page.
   No page before 20.1 shows a teen numeral: pages 74 and 75 spell the names out, and the 19.x pages' frames
   ask only for the bottom frame's number (1 to 10).

   Helpers: pages 69 and 70 have Ten-frame (Unit 5's Counters strip, KMEqPage.counters); page 76's Ten-frame
   is a helper double ten-frame with a pile of maple and a pile of walnut blocks; page 77's 10 card opens the
   oversized 10-card and digit cards 1 to 9 (KM.tenCardDrawer in teens.js). On page 78 a tap with a crayon in
   a dashed circle colors it in, as a scribble does. */
(() => {
  const n = v => +(+v).toFixed(1);
  const E = KMEqPage;
  const at = (x, y, s, inner, r = 0) => `<g transform="translate(${n(x)} ${n(y)}) rotate(${n(r)}) scale(${n(s)})">${inner}</g>`;
  const rule = (x1, y1, x2, y2) => `<path d="M${n(x1)} ${n(y1)} L${n(x2)} ${n(y2)}" stroke="#d9cfbd" stroke-width="2"/>`;
  const boxRect = b => `<rect x="${n(b.x)}" y="${n(b.y)}" width="${n(b.w)}" height="${n(b.h)}" rx="14" fill="none" stroke="#cdbfa6" stroke-width="2.5"/>`;
  const grid = (W, H, cols, rows, gap = 24, m = 14) => {
    const w = (W - 2 * m - gap * (cols - 1)) / cols, h = (H - 2 * m - gap * (rows - 1)) / rows;
    const out = [];
    for (let r = 0; r < rows; r += 1) for (let c = 0; c < cols; c += 1) out.push({ x: m + c * (w + gap), y: m + r * (h + gap), w, h, r, c });
    return out;
  };
  const words = (x, y, size, value, fill = '#2f2a24') => KMArt.text(x, y, size, value, { weight: 600, fill, extra: 'class="printed-words"' });

  // --- Counters drawn on the page's frames, each centered on 0 0 with radius r ---
  const COUNTER = {
    green: r => `<circle r="${n(r)}" fill="#3e6b3c"/><circle r="${n(r)}" fill="none" stroke="#2c4f2b" stroke-width="${n(r * 0.12)}"/>
      ${[[-0.4, -0.2], [0.3, -0.4], [0.1, 0.3], [-0.3, 0.45], [0.5, 0.2]].map(([x, y]) => `<circle cx="${n(x * r)}" cy="${n(y * r)}" r="${n(r * 0.09)}" fill="#5d8a55"/>`).join('')}
      <ellipse cx="${n(-r * 0.32)}" cy="${n(-r * 0.4)}" rx="${n(r * 0.32)}" ry="${n(r * 0.17)}" fill="#ffffff" fill-opacity="0.22" transform="rotate(-30)"/>`,
    orange: r => {
      const bumps = Array.from({ length: 14 }, (_, i) => { const a = i / 14 * Math.PI * 2; return `<circle cx="${n(Math.cos(a) * r * 0.82)}" cy="${n(Math.sin(a) * r * 0.82)}" r="${n(r * 0.24)}"/>`; }).join('');
      return `<g fill="#e0893a">${bumps}<circle r="${n(r * 0.84)}"/></g>
        ${[[-0.35, -0.1], [0.25, -0.35], [0.2, 0.3], [-0.2, 0.4]].map(([x, y]) => `<circle cx="${n(x * r)}" cy="${n(y * r)}" r="${n(r * 0.08)}" fill="#f2b26a"/>`).join('')}
        <ellipse cx="${n(-r * 0.3)}" cy="${n(-r * 0.38)}" rx="${n(r * 0.3)}" ry="${n(r * 0.15)}" fill="#ffffff" fill-opacity="0.25" transform="rotate(-30)"/>`;
    },
    // A small faceted square stone: a table on top and four sloping sides.
    gem: (r, color, dark, light) => {
      const o = r * 0.92, i = r * 0.46;
      return `<path d="M${-o} ${-o} L${o} ${-o} L${o} ${o} L${-o} ${o} Z" fill="${dark}"/>
        <path d="M${-o} ${-o} L${o} ${-o} L${i} ${-i} L${-i} ${-i} Z" fill="${light}"/>
        <path d="M${-o} ${-o} L${-i} ${-i} L${-i} ${i} L${-o} ${o} Z" fill="${color}"/>
        <path d="M${-i} ${-i} L${i} ${-i} L${i} ${i} L${-i} ${i} Z" fill="${color}"/>
        <path d="M${-i} ${-i} L${-i * 0.2} ${-i} L${-i} ${-i * 0.2} Z" fill="#ffffff" fill-opacity="0.45"/>`;
    },
    teal: r => COUNTER.gem(r, '#3f9c94', '#24675f', '#7cc9bf'),
    jade: r => COUNTER.gem(r, '#2f7040', '#1d4a29', '#5f9e6b'),
    dot: r => `<circle r="${n(r * 0.82)}" fill="#2f5e3a"/>`,
    cube: r => { const s = r * 0.8; return `<path d="M${-s} ${-s * 0.6} L${s * 0.6} ${-s * 0.6} L${s * 0.6} ${s} L${-s} ${s} Z" fill="#7d8a3e"/>
      <path d="M${-s} ${-s * 0.6} L${-s * 0.6} ${-s} L${s} ${-s} L${s * 0.6} ${-s * 0.6} Z" fill="#a4b35c"/>
      <path d="M${s * 0.6} ${-s * 0.6} L${s} ${-s} L${s} ${s * 0.6} L${s * 0.6} ${s} Z" fill="#5e6a2c"/>`; },
    diamond: r => `<path d="M0 ${-r} L${r * 0.72} 0 L0 ${r} L${-r * 0.72} 0 Z" fill="#4e9a52"/><path d="M0 ${-r} L${r * 0.72} 0 L0 0 Z" fill="#7bc07a"/>`,
    ring: r => `<circle r="${n(r * 0.66)}" fill="none" stroke="#c8a572" stroke-width="${n(r * 0.5)}"/><circle r="${n(r * 0.66)}" fill="none" stroke="#a8844f" stroke-width="${n(r * 0.08)}" stroke-dasharray="2 3"/>`,
  };
  const counter = (kind, cx, cy, r) => `<g transform="translate(${n(cx)} ${n(cy)})">${COUNTER[kind](r)}</g>`;

  // A double ten-frame on the sheet (Blackline Master 4): two of Unit 1's frames, top over bottom, with the
  // things filling the top frame first, from the left. Returns its html and each box's center.
  function dframe(x, y, cell, gap, top, bottom, kinds) {
    const a = KMArt.sheetFrame(x, y, cell), b = KMArt.sheetFrame(x, y + cell + gap, cell);
    const r = cell * 0.36;
    const things = [...a.centers.slice(0, top).map(([cx, cy]) => counter(kinds[0], cx, cy, r)), ...b.centers.slice(0, bottom).map(([cx, cy]) => counter(kinds[1], cx, cy, r))];
    return { html: a.html + b.html + things.join(''), centers: [...a.centers, ...b.centers], h: cell * 2 + gap, w: cell * 10 };
  }

  const TEN_FRAME = [{ id: 'counters', label: 'Ten-frame' }];

  // --- Pages 69 and 70: four boxes of two equations each ---
  const sumsPage = (page, numbers, boxes) => ({
    page, numbers, writes: true, sheet: [1000, 760], label: 'four boxes, each with two equations and a box for each answer', actions: TEN_FRAME,
    build(api) {
      grid(1000, 760, 2, 2).forEach((b, i) => {
        api.art(boxRect(b));
        boxes[i].forEach(([a, c], k) => {
          const h = 118, w = E.printedWidth(h, a, c);
          E.printed(api, `eq${i * 2 + k + 1}`, b.x + (b.w - w) / 2, b.y + 26 + k * (h + 52), h, a, c, a + c);
        });
      });
    },
    extend: E.counters(),
    key: {},
  });
  KMPages[69] = sumsPage(69, [7, 9, 3, 8, 4], [[[2, 2], [2, 3]], [[1, 1], [1, 2]], [[4, 4], [4, 5]], [[3, 3], [3, 4]]]);
  KMPages[70] = sumsPage(70, [6, 7, 8, 9, 10], [[[5, 5], [5, 4]], [[8, 2], [8, 1]], [[6, 4], [6, 3]], [[7, 3], [7, 2]]]);

  // --- Page 71 (18.3d): moons, hearts, smiley faces and stars to count ---
  // A crescent moon, its points to the right before it turns.
  const moon = r => `<path d="M0 ${n(-r)} A${n(r)} ${n(r)} 0 1 0 0 ${n(r)} A${n(r * 0.6)} ${n(r)} 0 1 1 0 ${n(-r)} Z" fill="#9a6a3f" stroke="#6e4a2a" stroke-width="2" stroke-linejoin="round"/>`;
  const heart = r => `<path d="M0 ${n(r * 0.95)} C${n(-r * 1.2)} ${n(r * 0.1)} ${n(-r * 1.05)} ${n(-r * 0.95)} ${n(-r * 0.45)} ${n(-r * 0.9)} C${n(-r * 0.15)} ${n(-r * 0.88)} 0 ${n(-r * 0.62)} 0 ${n(-r * 0.45)} C0 ${n(-r * 0.62)} ${n(r * 0.15)} ${n(-r * 0.88)} ${n(r * 0.45)} ${n(-r * 0.9)} C${n(r * 1.05)} ${n(-r * 0.95)} ${n(r * 1.2)} ${n(r * 0.1)} 0 ${n(r * 0.95)} Z" fill="#e58fb0" stroke="#b9607f" stroke-width="2"/>`;
  const smiley = r => `<circle r="${n(r)}" fill="#f2cb45" stroke="#c49a1f" stroke-width="2"/><circle cx="${n(-r * 0.35)}" cy="${n(-r * 0.25)}" r="${n(r * 0.11)}" fill="#4a3a22"/><circle cx="${n(r * 0.35)}" cy="${n(-r * 0.25)}" r="${n(r * 0.11)}" fill="#4a3a22"/>
    <path d="M${n(-r * 0.48)} ${n(r * 0.18)} Q0 ${n(r * 0.68)} ${n(r * 0.48)} ${n(r * 0.18)}" fill="none" stroke="#4a3a22" stroke-width="${n(r * 0.1)}" stroke-linecap="round"/>`;
  const star = r => `<path d="${Array.from({ length: 10 }, (_, i) => { const a = -Math.PI / 2 + i * Math.PI / 5, rr = i % 2 ? r * 0.44 : r; return `${i ? 'L' : 'M'}${n(Math.cos(a) * rr)} ${n(Math.sin(a) * rr)}`; }).join(' ')} Z" fill="#f0c531" stroke="#c49a1f" stroke-width="2" stroke-linejoin="round"/>`;
  const MOONS = [[17, 34], [38, 23], [60, 23], [49, 40], [79, 39], [34, 51], [68, 56]];
  const STARS = [[17, 20], [31, 28], [49, 20], [73, 18], [47, 39], [68, 36], [27, 48], [78, 50], [65, 58], [44, 64]];
  KMPages[71] = {
    page: 71, numbers: [9, 6, 10, 5, 7], writes: true, sheet: [1000, 760], label: 'four boxes of moons, hearts, smiley faces and stars, each with a box to write how many',
    build(api) {
      const boxes = grid(1000, 760, 2, 2);
      boxes.forEach(b => api.art(boxRect(b)));
      const P = (b, fx, fy) => [b.x + b.w * fx / 100, b.y + b.h * fy / 100];
      const [m, h, s, st] = boxes;
      api.art(MOONS.map(([x, y], i) => { const [cx, cy] = P(m, x, 4 + y * 0.85); return at(cx, cy, 1, moon(26), [-30, 20, 140, 70, 200, -80, 110][i]); }).join(''));
      // Eight hearts in a ring, their points toward the middle.
      const hc = P(h, 50, 33), R = Math.min(h.w, h.h) * 0.22;
      api.art(Array.from({ length: 8 }, (_, i) => { const a = i * Math.PI / 4; return at(hc[0] + Math.sin(a) * R, hc[1] - Math.cos(a) * R, 1, heart(21), i * 45); }).join(''));
      api.art([0, 1, 2].flatMap(r => [0, 1, 2].map(c => { const [cx, cy] = P(s, 32 + c * 18, 14 + r * 19); return at(cx, cy, 1, smiley(21)); })).join(''));
      api.art(STARS.map(([x, y], i) => { const [cx, cy] = P(st, x, 4 + y * 0.8); return at(cx, cy, 1, star(22), [0, 18, -12, 30, -24, 8, 40, -6, 22, -34][i]); }).join(''));
      [7, 8, 9, 10].forEach((answer, i) => {
        const b = boxes[i], bh = 100, bw = 104;
        api.box(['moons', 'hearts', 'smileys', 'stars'][i], { x: b.x + (b.w - bw) / 2, y: b.y + b.h - bh - 10, w: bw, h: bh }, { answer, write: true });
      });
    },
    key: {},
  };

  // --- Page 72 (18.4d): two open boxes; she draws 14 circles and 20 Xs ---
  const B72 = [{ x: 18, y: 14, w: 730, h: 356 }, { x: 18, y: 390, w: 730, h: 356 }];
  const S72 = [{ x: 772, y: 104, w: 210, h: 176 }, { x: 772, y: 480, w: 210, h: 176 }];
  KMPages[72] = {
    page: 72, numbers: [8, 6, 9, 7, 5], sheet: [1000, 760], label: 'two large open boxes to draw in',
    build(api) {
      api.box('circles', B72[0], { html: boxRect(B72[0]) });
      api.box('xs', B72[1], { html: boxRect(B72[1]) });
    },
    // Check shows the key's sample in a small faint card beside each box, never over her marks.
    extend({ keyLayer }) {
      return {
        check(on) {
          if (!on) return;
          const [a, b] = S72;
          const circles = Array.from({ length: 14 }, (_, i) => `<circle cx="${n(a.x + 22 + (i % 7) * 27.5)}" cy="${n(a.y + 62 + Math.floor(i / 7) * 52)}" r="10"/>`).join('');
          const xs = Array.from({ length: 20 }, (_, i) => { const cx = b.x + 18 + (i % 10) * 19.4, cy = b.y + 62 + Math.floor(i / 10) * 52, s = 7; return `<path d="M${n(cx - s)} ${n(cy - s)} L${n(cx + s)} ${n(cy + s)} M${n(cx + s)} ${n(cy - s)} L${n(cx - s)} ${n(cy + s)}"/>`; }).join('');
          keyLayer.insertAdjacentHTML('beforeend', `<g class="key-drawing sample-idea">
            <rect x="${a.x}" y="${a.y}" width="${a.w}" height="${a.h}" rx="12" class="sample-card"/><g class="sample-marks">${circles}</g>
            <rect x="${b.x}" y="${b.y}" width="${b.w}" height="${b.h}" rx="12" class="sample-card"/><g class="sample-marks">${xs}</g></g>`);
        },
      };
    },
    key: {},
  };

  // --- Pages 73 and 76 (19.1c, 19.4d): five double ten-frames, "10 and", and a box for the bottom frame ---
  const tenAndPage = (page, numbers, rows, kinds, { example = false, label, extra = {} } = {}) => ({
    page, numbers, writes: true, sheet: [1000, 800], label, ...extra,
    build(api) {
      rows.forEach((bottom, i) => {
        const y0 = i * 160;
        if (i) api.art(rule(20, y0, 980, y0));
        const cell = 54, gap = 10;
        const f = dframe(28, y0 + (160 - (cell * 2 + gap)) / 2, cell, gap, 10, bottom, kinds);
        api.art(f.html);
        api.art(words(690, y0 + 100, 60, '10 and'));
        const box = { x: 822, y: y0 + 18, w: 112, h: 124 };
        if (example && i === 0) E.grayBox(api, `row${i + 1}`, box, bottom);
        else api.box(`row${i + 1}`, box, { answer: bottom, write: true });
      });
    },
    key: {},
  });
  KMPages[73] = tenAndPage(73, [1, 2, 3, 4, 5], [3, 7, 4, 1, 6], ['green', 'orange'], {
    label: 'five double ten-frames of counters, each with the words 10 and and a box to write the bottom frame\'s number',
  });

  // Page 76's Ten-frame: a helper double ten-frame in a strip below the page, with a pile of maple blocks
  // and a pile of walnut blocks. A tap on a pile puts a block in the next empty box (top frame first); a tap
  // on a block takes the last one off. Nothing there touches the page.
  function doubleHelper(context) {
    const { kit } = context;
    const strip = document.createElement('div');
    strip.className = 'page-counters page-double';
    strip.hidden = true;
    context.insert(strip);
    const df = KM.doubleFrame(strip, kit, { tap: null, className: 'page-helper' });
    const piles = ['maple', 'walnut'].map(tone => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = `bf-pile ${tone}`;
      b.dataset.tone = tone;
      b.setAttribute('aria-label', `a pile of ${tone} blocks`);
      b.innerHTML = [0, 1, 2].map(i => `<span class="block ${tone} bf-stack" style="--i:${i}"></span>`).join('');
      b.addEventListener('click', () => {
        kit.sound.unlock();
        const where = df.count(0) < 10 ? 0 : 1;
        if (df.add(where, 1, tone)) { kit.sound.tap(); kit.log({ event: 'helper-block', tone, n: df.count(0) + df.count(1) }); }
      });
      strip.append(b);
      return b;
    });
    df.frames.forEach(frame => frame.addEventListener('click', event => {
      if (!event.target.closest('.block')) return;
      kit.sound.unlock();
      if (df.remove(df.count(1) ? 1 : 0, 1)) { kit.sound.tap(); kit.log({ event: 'helper-back', n: df.count(0) + df.count(1) }); }
    }));
    const height = () => (strip.hidden ? 0 : strip.offsetHeight + 8);
    function size() {
      const w = context.sheet.clientWidth || 600;
      const h = Math.max(96, Math.min(170, w * 0.2));
      strip.style.height = h + 'px';
      const sw = strip.clientWidth || w;
      const pile = Math.min(h * 0.5, 64);
      piles.forEach((p, i) => KM.fit(p, { x: i ? sw - pile - 8 : 8, y: (h - pile) / 2, w: pile, h: pile }));
      strip.style.setProperty('--cell', pile / 1.3 + 'px');
      df.place({ x: pile + 16, y: 4, w: sw - pile * 2 - 32, h: h - 8 });
    }
    return {
      action(id) {
        if (id !== 'counters') return;
        strip.hidden = !strip.hidden;
        if (!strip.hidden) size();
        context.layout();
        kit.sound.tap();
        kit.log({ event: strip.hidden ? 'counters-closed' : 'counters-open' });
      },
      again() { df.clear(); },
      height,
      layout() { if (!strip.hidden) size(); },
      get helper() { return df; },
      get open() { return !strip.hidden; },
      pilePoint(tone) { const b = piles[tone === 'walnut' ? 1 : 0].getBoundingClientRect(); return { x: b.left + b.width / 2, y: b.top + b.height / 2 }; },
    };
  }
  KMPages[76] = tenAndPage(76, [5, 4, 3, 2, 1], [2, 5, 10, 8, 9], ['teal', 'jade'], {
    example: true,
    label: 'five double ten-frames of green gems, each with the words 10 and and a box to write the bottom frame\'s number; the first is done in gray',
    extra: { actions: TEN_FRAME, extend: doubleHelper },
  });

  // --- Pages 74 and 75 (19.2d, 19.3c): number names to match with hands, and with tally cards ---
  const nameCard = (b, word) => `<rect x="${n(b.x)}" y="${n(b.y)}" width="${n(b.w)}" height="${n(b.h)}" rx="14" fill="#4f5a6b" stroke="#353d49" stroke-width="3"/>
    ${words(b.x + b.w / 2, b.y + b.h * 0.64, Math.min(44, b.w / (word.length * 0.56)), word, '#fffdf6')}`;
  const handAt = (x, y, w, up, mirror) => {
    const s = w / 160;
    return mirror ? `<g transform="translate(${n(x + w)} ${n(y)}) scale(${n(-s)} ${n(s)})">${KMArt.hand(up)}</g>` : at(x, y, s, KMArt.hand(up));
  };
  const NAMES74 = ['eleven', 'nineteen', 'seventeen', 'fourteen', 'twenty'];
  const HANDS74 = [[5, 2, 17], [5, 5, 20], [4, 0, 14], [5, 4, 19], [1, 0, 11]];
  KMPages[74] = {
    page: 74, numbers: [6, 7, 8, 9, 10], sheet: [1000, 800], label: 'five number names to match with lines to five rows of four hands',
    build(api) {
      NAMES74.forEach((word, i) => {
        const b = { x: 30, y: 26 + i * 154, w: 250, h: 104 };
        api.target(word, b, { html: nameCard(b, word), side: 'a', label: word });
      });
      HANDS74.forEach(([a, c, total], i) => {
        const b = { x: 420, y: 12 + i * 154, w: 556, h: 132 };
        const hw = 100;
        const hands = handAt(b.x + 12, b.y + 3, hw, 5, true) + handAt(b.x + 12 + hw + 4, b.y + 3, hw, 5)
          + handAt(b.x + b.w - 2 * hw - 16, b.y + 3, hw, a, true) + handAt(b.x + b.w - hw - 12, b.y + 3, hw, c);
        api.target(`hands${total}`, b, { html: `<rect x="${b.x}" y="${b.y}" width="${b.w}" height="${b.h}" rx="12" fill="#fffdf8" stroke="#cdbfa6" stroke-width="2.5"/>${hands}`, side: 'b', label: 'four hands' });
      });
    },
    key: { pairs: [['eleven', 'hands11'], ['nineteen', 'hands19'], ['seventeen', 'hands17'], ['fourteen', 'hands14'], ['twenty', 'hands20']] },
  };

  const tallyCard = (b, count, tilt) => {
    const inner = { x: b.x + 10, y: b.y + 16, w: b.w - 20, h: b.h - 28 };
    const marks = KMTally.strokes(count, inner).map(([x1, y1, x2, y2]) => `M${x1} ${y1} L${x2} ${y2}`).join(' ');
    return `<g transform="rotate(${tilt} ${n(b.x + b.w / 2)} ${n(b.y + b.h / 2)})"><rect x="${n(b.x)}" y="${n(b.y)}" width="${n(b.w)}" height="${n(b.h)}" rx="7" fill="#d8e7ef" stroke="#9ab3c2" stroke-width="2"/>
      <path d="M${n(b.x + 6)} ${n(b.y + 10)} H${n(b.x + b.w - 6)}" stroke="#c78f8f" stroke-width="1.5" stroke-opacity="0.6"/>
      <path d="${marks}" stroke="#3a3a3a" stroke-width="5" stroke-linecap="round" fill="none"/></g>`;
  };
  const NAMES75 = ['eighteen', 'sixteen', 'fifteen', 'twelve', 'thirteen'];
  const TALLIES75 = [3, 5, 8, 2, 6];
  KMPages[75] = {
    page: 75, numbers: [10, 9, 8, 7, 6], sheet: [1000, 800], label: 'five number names to match with lines to five pairs of tally cards',
    build(api) {
      NAMES75.forEach((word, i) => {
        const b = { x: 30, y: 26 + i * 154, w: 250, h: 104 };
        api.target(word, b, { html: nameCard(b, word), side: 'a', label: word });
      });
      TALLIES75.forEach((k, i) => {
        const b = { x: 560, y: 14 + i * 154, w: 400, h: 128 };
        const cw = 196;
        const html = tallyCard({ x: b.x, y: b.y + 4, w: cw, h: b.h - 8 }, 10, -2 + (i % 2) * 2) + tallyCard({ x: b.x + cw, y: b.y + 4, w: cw, h: b.h - 8 }, k, 2 - (i % 3));
        api.target(`tallies${10 + k}`, b, { html, side: 'b', label: 'two tally cards' });
      });
    },
    key: { pairs: [['eighteen', 'tallies18'], ['sixteen', 'tallies16'], ['fifteen', 'tallies15'], ['twelve', 'tallies12'], ['thirteen', 'tallies13']] },
  };

  // --- Page 77 (20.1c): four double ten-frames to match with lines to 13, 19, 16 and 12 ---
  const greenCard = (b, value) => `<rect x="${n(b.x)}" y="${n(b.y)}" width="${n(b.w)}" height="${n(b.h)}" rx="${n(b.w * 0.12)}" fill="#3f6146" stroke="#2b4431" stroke-width="3"/>
    ${KMArt.text(b.x + b.w / 2, b.y + b.h * 0.7, b.h * 0.56, value, { fill: '#fffdf6' })}`;
  const FRAMES77 = [[6, 'dot'], [3, 'cube'], [2, 'diamond'], [9, 'ring']];
  const CARDS77 = [13, 19, 16, 12];

  // Page 77's 10 card: the oversized 10-card and digit cards 1 to 9, in a drawer below the page.
  function tenCardHelper(context) {
    const { kit } = context;
    const strip = document.createElement('div');
    strip.className = 'page-counters page-ten-card';
    strip.hidden = true;
    context.insert(strip);
    let drawer = null;
    const height = () => (strip.hidden ? 0 : strip.offsetHeight + 8);
    function size() {
      const w = context.sheet.clientWidth || 600;
      const h = Math.max(88, Math.min(150, w * 0.16));
      strip.style.height = h + 'px';
      drawer?.place({ x: 6, y: 4, w: (strip.clientWidth || w) - 12, h: h - 8 });
    }
    return {
      action(id) {
        if (id !== 'ten-card') return;
        if (!drawer && KM.tenCardDrawer) drawer = KM.tenCardDrawer(strip, kit);
        if (!drawer) { kit.log({ event: 'ten-card-missing' }); return; }
        strip.hidden = !strip.hidden;
        if (!strip.hidden) size();
        context.layout();
        kit.sound.tap();
        kit.log({ event: strip.hidden ? 'ten-card-closed' : 'ten-card-open' });
      },
      again() { drawer?.reset(); },
      height,
      layout() { if (!strip.hidden) size(); },
      get drawer() { return drawer; },
      get open() { return !strip.hidden; },
    };
  }
  KMPages[77] = {
    page: 77, numbers: [1, 2, 3, 4, 5], sheet: [1000, 800], label: 'four double ten-frames of counters to match with lines to four number cards',
    actions: [{ id: 'ten-card', label: '10 card' }],
    build(api) {
      FRAMES77.forEach(([bottom, kind], i) => {
        const cell = 50, gap = 8, y = 18 + i * 196;
        const f = dframe(30, y + (170 - (cell * 2 + gap)) / 2, cell, gap, 10, bottom, [kind, kind]);
        api.target(`frame${10 + bottom}`, { x: 30, y: y + (170 - f.h) / 2, w: f.w, h: f.h }, { html: f.html, side: 'a', label: `a double ten-frame of ${10 + bottom}` });
      });
      CARDS77.forEach((v, i) => {
        const b = { x: 790, y: 34 + i * 196, w: 140, h: 140 };
        api.target(`card${v}`, b, { html: greenCard(b, v), side: 'b', label: `the number ${v}` });
      });
    },
    extend: tenCardHelper,
    key: { pairs: [['frame16', 'card16'], ['frame13', 'card13'], ['frame12', 'card12'], ['frame19', 'card19']] },
  };

  // --- Page 78 (20.2c): color circles on double ten-frames for 14, 11 and 18 ---
  const ROWS78 = [14, 11, 18];
  const R78 = { cell: 72, gap: 12, x: 214 };
  const circle78 = (row, k) => {
    const y = 20 + row * 262 + (230 - (R78.cell * 2 + R78.gap)) / 2;
    const cx = R78.x + ((k % 10) + 0.5) * R78.cell, cy = y + (k >= 10 ? R78.cell + R78.gap : 0) + R78.cell / 2;
    return { cx, cy, r: R78.cell * 0.36 };
  };
  const circleD = ({ cx, cy, r }) => `M${n(cx - r)} ${n(cy)} A${n(r)} ${n(r)} 0 1 0 ${n(cx + r)} ${n(cy)} A${n(r)} ${n(r)} 0 1 0 ${n(cx - r)} ${n(cy)} Z`;
  // A tap with a crayon inside a circle fills it in, as a small scribble would; the line stays hers to erase.
  function tapToColor(context) {
    const { svg, targets } = context;
    const fill = () => {
      const line = context.lines[context.lines.length - 1];
      if (!line || !line.color || line.filled) return;
      const xs = line.points.map(p => p[0]), ys = line.points.map(p => p[1]);
      if (Math.max(...xs) - Math.min(...xs) > 14 || Math.max(...ys) - Math.min(...ys) > 14) return;
      const [x, y] = line.points[0];
      const target = Object.values(targets).find(t => t.circle && Math.hypot(t.circle.cx - x, t.circle.cy - y) < t.circle.r * 1.1);
      if (!target) return;
      const { cx, cy, r } = target.circle;
      const pts = [];
      for (let a = 0; a < Math.PI * 10; a += 0.35) { const rr = r * 0.74 * (a / (Math.PI * 10)); pts.push([+(cx + Math.cos(a) * rr).toFixed(1), +(cy + Math.sin(a) * rr).toFixed(1)]); }
      line.points.splice(0, line.points.length, ...pts.reverse());
      line.path.setAttribute('d', KMTrace.inkPath(line.points));
      line.path.classList.add('tap-fill');
      line.filled = true;
      context.kit.log({ event: 'tap-color', id: target.id, color: line.color });
    };
    const up = () => setTimeout(fill, 20);
    svg.addEventListener('pointerup', up);
    return { destroy() { svg.removeEventListener('pointerup', up); } };
  }
  KMPages[78] = {
    page: 78, numbers: [6, 7, 8, 9, 10], sheet: [1000, 800], label: 'three numbers, each beside a double ten-frame of dashed circles to color',
    colors: ['red', 'orange', 'yellow', 'green', 'blue', 'purple'],
    build(api) {
      ROWS78.forEach((value, row) => {
        const y = 20 + row * 262;
        if (row) api.art(rule(20, y - 16, 980, y - 16));
        const card = { x: 26, y: y + 40, w: 150, h: 150 };
        api.art(greenCard(card, value));
        const fy = y + (230 - (R78.cell * 2 + R78.gap)) / 2;
        api.art(KMArt.sheetFrame(R78.x, fy, R78.cell).html + KMArt.sheetFrame(R78.x, fy + R78.cell + R78.gap, R78.cell).html);
        for (let k = 0; k < 20; k += 1) {
          const c = circle78(row, k);
          const g = api.target(`r${row + 1}c${k + 1}`, { x: c.cx - c.r, y: c.cy - c.r, w: c.r * 2, h: c.r * 2 },
            { html: `<circle cx="${n(c.cx)}" cy="${n(c.cy)}" r="${n(c.r)}" class="dashed-circle"/>`, shape: circleD(c), label: 'a dashed circle' });
          void g;
        }
      });
    },
    extend(context) {
      ROWS78.forEach((_, row) => { for (let k = 0; k < 20; k += 1) context.targets[`r${row + 1}c${k + 1}`].circle = circle78(row, k); });
      return tapToColor(context);
    },
    key: { color: Object.fromEntries(ROWS78.flatMap((v, row) => Array.from({ length: v }, (_, k) => [`r${row + 1}c${k + 1}`, 'green']))) },
  };

  // --- Page 79 (20.3d): a bird standing, facing right, dots 1 to 20 ---
  const BIRD = [[69, 79], [67, 75], [58, 69], [56, 65], [47, 63], [41, 59], [31, 62], [36, 58], [25, 56], [4, 61], [9, 57], [32, 51],
    [78, 19], [86, 21], [90, 25], [89, 32], [86, 38], [82, 52], [70, 62], [62, 65]];
  KMPages[79] = {
    page: 79, numbers: [10, 9, 8, 7, 6], sheet: [1000, 760], label: 'a bird dot-to-dot from 1 to 20',
    build(api) {
      const X = v => 30 + v * 9.4, Y = v => v * 9.4 - 110;
      const P = ([x, y]) => `${n(X(x))} ${n(Y(y))}`;
      const d = k => BIRD[k - 1];
      const ink = 'stroke="#4a4238" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" fill="none"';
      api.art(`<g class="bird-drawn">
        <circle cx="${n(X(81))}" cy="${n(Y(27))}" r="7" fill="#4a4238"/>
        <path d="M${P(d(15))} L${P([97, 27])} L${P(d(16))}" ${ink}/>
        <path d="M${P(d(8))} Q${P([46, 46])} ${P([59, 45])}" ${ink}/>
        <path d="M${P(d(9))} L${P([36, 53])}" ${ink}/>
        <path d="M${P([77, 37])} Q${P([74, 48])} ${P([63, 53])}" ${ink}/>
        <path d="M${P(d(20))} L${P([74, 75])} M${P([74, 75])} L${P([80, 74])} M${P([74, 75])} L${P([80, 77])} M${P([74, 75])} L${P([78, 79])} M${P([68, 76])} L${P([64, 78])}" ${ink}/></g>`);
      BIRD.forEach((p, i) => api.dot(i + 1, X(p[0]), Y(p[1])));
    },
    key: { dots: true },
  };

  // --- Page 80 (20.4d): four double ten-frames, "10 and _ make", and a box to write the teen number ---
  const BOTTOM80 = [6, 9, 1, 3];
  KMPages[80] = {
    page: 80, numbers: [5, 4, 3, 2, 1], writes: true, cards: 20, sheet: [1000, 800], label: 'four double ten-frames, each with the words 10 and a number make, and a box to write the number',
    build(api) {
      grid(1000, 800, 2, 2).forEach((b, i) => {
        api.art(boxRect(b));
        const cell = 40, gap = 8, bottom = BOTTOM80[i];
        const f = dframe(b.x + (b.w - cell * 10) / 2, b.y + 18, cell, gap, 10, bottom, ['green', 'orange']);
        api.art(f.html);
        api.art(words(b.x + b.w / 2, b.y + 18 + f.h + 56, 42, `10 and ${bottom} make`));
        const bh = 130, bw = 124;
        api.box(`box${i + 1}`, { x: b.x + (b.w - bw) / 2, y: b.y + b.h - bh - 14, w: bw, h: bh }, { answer: 10 + bottom, write: true });
      });
    },
    key: {},
  };

  // --- The parts ---
  const R = KM.registry;
  [['18.1d', 69], ['18.2d', 70], ['18.3d', 71], ['18.4d', 72], ['19.1c', 73], ['19.2d', 74], ['19.3c', 75], ['19.4d', 76],
    ['20.1c', 77], ['20.2c', 78], ['20.3d', 79], ['20.4d', 80]].forEach(([id, page]) => { R[id] = KMPage.definition(page, id.slice(0, -1)); });
})();

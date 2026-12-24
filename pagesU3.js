/* The Unit 3 workbook pages (33 to 40), in the same form as pages.js. Numbers, answers and the places of
   things are the book's (Guide answer keys, pp. 129 and 139); the drawings are our own. From Lesson 9.1 the
   tracing rows have no dots or arrows unless the adult turns them on (KMPage.helpFor). */
(() => {
  const { place } = KMArt;
  const put = (html, size, box) => place(html, { w: size[0], h: size[1] }, box).html;
  const n = v => +(+v).toFixed(1);
  const INK = '#3f3a34';
  const RULE = '#e8a25a';
  const { insideShape } = KMPages.unit2;
  const U3 = () => KMArtU3;
  const rule = y => `<path d="M24 ${y} H976" stroke="${RULE}" stroke-width="2.5"/>`;

  // --- Page 33 (9.1d): gold and green ovals on ten-frames, "N and [box] make 10." ---
  KMPages[33] = {
    page: 33, numbers: [1, 2, 3, 4, 5], writes: true, sheet: [1000, 640], label: 'ten-frames of gold and green ovals',
    build(api) {
      [5, 6, 7].forEach((gold, i) => {
        const y = 12 + i * 212, cell = 80, x = 100;
        const frame = KMArt.sheetFrame(x, y, cell);
        const ovals = frame.centers.map(([cx, cy], k) => U3().oval(cx, cy, cell * 0.74, k >= gold)).join('');
        const line = y + cell + 92;
        api.art(frame.html + ovals
          + KMArt.text(440, line, 60, `${gold} and`, { anchor: 'end' })
          + KMArt.text(580, line, 60, 'make 10.', { anchor: 'start' }));
        api.box(`write${i + 1}`, { x: 456, y: y + cell + 14, w: 106, h: 104 }, { answer: 10 - gold, write: true });
      });
    },
    key: {},
  };

  // --- Page 34 (9.2c): a 5 by 5 grid, a snail at the bottom left, a house at the top right, four puddles ---
  const G34 = { x: 150, y: 10, cell: 140 };
  const cell34 = (r, c) => [G34.x + (c - 0.5) * G34.cell, G34.y + (r - 0.5) * G34.cell];
  const PUDDLES34 = [[1, 3], [2, 5], [3, 2], [5, 4]];
  const KEY34 = [[5, 1], [5, 3], [2, 3], [2, 4], [1, 4], [1, 5]];
  // The squares a line passes through, in order, each once in a row.
  const squaresOf = points => {
    const out = [];
    KMTrace.densify(points, 6).forEach(([x, y]) => {
      const c = Math.floor((x - G34.x) / G34.cell) + 1, r = Math.floor((y - G34.y) / G34.cell) + 1;
      if (r < 1 || r > 5 || c < 1 || c > 5) return;
      const last = out[out.length - 1];
      if (!last || last[0] !== r || last[1] !== c) out.push([r, c]);
    });
    return out;
  };
  KMPages.squaresOf34 = squaresOf;
  KMPages[34] = {
    page: 34, numbers: [6, 7, 8, 9, 10], sheet: [1000, 720], label: 'a grid with a snail, a house and mud puddles',
    build(api) {
      const { x, y, cell } = G34;
      let grid = `<rect x="${x}" y="${y}" width="${cell * 5}" height="${cell * 5}" fill="#f7f3e6" stroke="${INK}" stroke-width="3"/>`;
      for (let k = 1; k < 5; k += 1) grid += `<path d="M${x + k * cell} ${y} V${y + 5 * cell} M${x} ${y + k * cell} H${x + 5 * cell}" stroke="${INK}" stroke-width="2.5"/>`;
      api.art(grid);
      PUDDLES34.forEach(([r, c]) => { const [cx, cy] = cell34(r, c); api.art(`<g transform="translate(${cx} ${cy}) scale(1.35)">${U3().pagePuddle}</g>`); });
      const [hx, hy] = cell34(1, 5);
      api.target('house', { x: hx - 60, y: hy - 60, w: 120, h: 120 }, { label: 'a house', html: `<g transform="translate(${hx} ${hy + 4}) scale(1.3)">${U3().house}</g>` });
    },
    // The snail can be walked along her line; it moves square by square and turns to face the way it goes.
    extend(ctx) {
      const { svg, kit, keyLayer } = ctx;
      const g = document.createElementNS(KM.SVG, 'g');
      g.setAttribute('class', 'page-snail');
      g.setAttribute('aria-label', 'a snail');
      g.innerHTML = `<rect x="-60" y="-60" width="120" height="120" fill="transparent"/><g class="snail-turn">${U3().snail}</g>`;
      svg.append(g);
      let at = [5, 1], face = 0, dragging = false;
      const turn = g.querySelector('.snail-turn');
      function show() {
        const [cx, cy] = cell34(...at);
        g.setAttribute('transform', `translate(${cx} ${cy}) scale(1.35)`);
        turn.setAttribute('transform', `rotate(${face})`);
      }
      const toSheet = event => {
        const m = svg.getScreenCTM().inverse();
        const p = new DOMPoint(event.clientX, event.clientY).matrixTransform(m);
        return [p.x, p.y];
      };
      const move = event => {
        if (!dragging) return;
        const [x, y] = toSheet(event);
        const c = Math.min(5, Math.max(1, Math.floor((x - G34.x) / G34.cell) + 1));
        const r = Math.min(5, Math.max(1, Math.floor((y - G34.y) / G34.cell) + 1));
        const dr = r - at[0], dc = c - at[1];
        if (!dr && !dc) return;
        // One square at a time, up, down, left or right, as the snail can only walk.
        const step = Math.abs(dr) >= Math.abs(dc) ? [Math.sign(dr), 0] : [0, Math.sign(dc)];
        at = [at[0] + step[0], at[1] + step[1]];
        face = step[0] < 0 ? 0 : step[0] > 0 ? 180 : step[1] > 0 ? 90 : 270;
        show();
        kit.sound.tap();
        kit.log({ event: 'snail', at: at.slice(), face });
      };
      const up = () => {
        if (!dragging) return;
        dragging = false;
        g.classList.remove('dragging');
        window.removeEventListener('pointermove', move);
        window.removeEventListener('pointerup', up);
        window.removeEventListener('pointercancel', up);
      };
      // Before she has drawn, a touch on the snail starts her line; after, it picks the snail up.
      g.addEventListener('pointerdown', event => {
        if (!ctx.lines.length) return;
        event.preventDefault();
        kit.sound.unlock();
        dragging = true;
        g.classList.add('dragging');
        window.addEventListener('pointermove', move);
        window.addEventListener('pointerup', up);
        window.addEventListener('pointercancel', up);
      });
      show();
      return {
        get noInk() { return dragging; },
        // Check: the key's path, faint, with arrowheads; and in the log, the squares her lines went through.
        check(keyOn) {
          if (!keyOn) return;
          const pts = KEY34.map(rc => cell34(...rc));
          let html = `<path d="M${pts.map(p => p.join(' ')).join(' L')}" class="key-mark key-route"/>`;
          pts.slice(1).forEach((p, i) => {
            const q = pts[i];
            const a = Math.atan2(p[1] - q[1], p[0] - q[0]) * 180 / Math.PI;
            const mid = [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2];
            html += `<path d="M-14 -12 L8 0 L-14 12" class="key-mark" transform="translate(${n(mid[0])} ${n(mid[1])}) rotate(${n(a)})"/>`;
          });
          keyLayer.insertAdjacentHTML('beforeend', html);
          kit.log({ event: 'path-squares', lines: ctx.lines.map(line => squaresOf(line.points)) });
        },
        again() { at = [5, 1]; face = 0; show(); },
        destroy() { up(); },
        get snail() { return { at: at.slice(), face }; },
      };
    },
    key: {},
  };

  // --- Page 35 (9.3d): candy corn on ten-frames, matched to dark number cards ---
  const FRAMES35 = [6, 10, 4, 9, 0];
  const CARDS35 = [4, 0, 6, 9, 10];
  KMPages[35] = {
    page: 35, numbers: [1, 2, 3, 4, 5], sheet: [1000, 640], label: 'ten-frames of candy corn, and the numbers',
    build(api) {
      FRAMES35.forEach((count, i) => {
        const cell = 60, x = 30, y = 26 + i * 124;
        const frame = KMArt.sheetFrame(x, y, cell);
        const corns = frame.centers.slice(0, count).map(([cx, cy], k) => U3().candyCorn(cx, cy + 2, cell / 64, ((k * 37 + i * 11) % 30) - 15)).join('');
        api.target(`frame${count}`, { x, y, w: cell * 10, h: cell }, { side: 'a', label: `${count} candy corns`, html: frame.html + corns });
      });
      CARDS35.forEach((value, i) => {
        const box = { x: 820, y: 14 + i * 124, w: 90, h: 90 };
        api.target(`card${value}`, box, { side: 'b', label: `the number ${value}`, html: U3().darkCard(box, value) });
      });
      // The dashed example: from the frame of 6 to the 6.
      api.art(`<path d="M640 ${26 + 30} L812 ${14 + 2 * 124 + 45}" stroke="#7d746a" stroke-width="3" stroke-dasharray="10 8" fill="none"/>`);
    },
    key: { pairs: FRAMES35.map(v => [`frame${v}`, `card${v}`]) },
  };

  // --- Page 36 (9.4c): pairs of hands; she writes how many fingers are up: 10, 7, 8, 9 ---
  KMPages[36] = {
    page: 36, numbers: [6, 7, 8, 9, 10], writes: true, sheet: [1000, 760], label: 'pairs of hands holding up fingers',
    build(api) {
      api.art(`<path d="M500 10 V750 M20 380 H980" stroke="${RULE}" stroke-width="2.5"/>`);
      [10, 7, 8, 9].forEach((total, i) => {
        const x = (i % 2) * 500, y = i < 2 ? 0 : 380;
        const left = { x: x + 60, y: y + 20, w: 180, h: 220 }, right = { x: x + 250, y: y + 20, w: 180, h: 220 };
        const open = put(KMArt.hand(5), [160, 200], { x: 0, y: 0, w: 180, h: 220 });
        api.art(`<g transform="translate(${left.x + left.w} ${left.y}) scale(-1 1)">${open}</g>${put(KMArt.hand(total - 5), [160, 200], right)}`);
        api.box(`write${i + 1}`, { x: x + 195, y: y + 250, w: 110, h: 110 }, { answer: total, write: true });
      });
    },
    key: {},
  };

  // --- Page 37 (10.1c): rows of fruit in AB patterns; she circles the one that comes next ---
  const ROWS37 = [
    ['apple', 'orange', 'apple', 'orange', 'top'],
    ['banana', 'pear', 'banana', 'pear', 'top'],
    ['lemon', 'lime', 'lemon', 'lime', 'bottom'],
    ['kiwi', 'pineapple', 'kiwi', 'pineapple', 'bottom'],
  ];
  const CHOICES37 = [['apple', 'orange'], ['banana', 'pear'], ['lime', 'lemon'], ['pineapple', 'kiwi']];
  const fruit = (name, cx, cy, size) => `<g transform="translate(${n(cx)} ${n(cy)}) scale(${n(size / 90)})">${U3().FRUIT[name]}</g>`;
  KMPages[37] = {
    page: 37, numbers: [5, 4, 3, 2, 1], sheet: [1000, 720], label: 'rows of fruit in patterns, and two choices for what comes next',
    build(api) {
      ROWS37.forEach((row, r) => {
        const y = r * 180;
        if (r) api.art(rule(y));
        api.art(row.slice(0, 4).map((name, i) => fruit(name, 110 + i * 190, y + 90, 140)).join(''));
        api.art(`<path d="M870 ${y + 90} H940" stroke="${RULE}" stroke-width="6" stroke-linecap="round"/>`);
        CHOICES37[r].forEach((name, k) => {
          const box = { x: 870, y: y + 12 + k * 86, w: 70, h: 70 };
          api.target(`r${r + 1}${k ? 'bottom' : 'top'}`, box, { label: `a small ${name}`, html: fruit(name, box.x + 35, box.y + 35, 64) });
        });
      });
    },
    key: { circle: ROWS37.map((row, r) => `r${r + 1}${row[4]}`) },
  };

  // --- Page 38 (10.2c): rows of cookies; she colors the last two to keep each pattern going ---
  // Each cookie's outline as points around (cx, cy), r its half-width.
  function cookiePoints(kind, cx, cy, r) {
    const ring = (count, f) => Array.from({ length: count }, (_, i) => { const t = i / count * Math.PI * 2; const [x, y] = f(t, i); return [cx + x, cy + y]; });
    if (kind === 'round') return ring(48, t => [Math.cos(t) * r, Math.sin(t) * r]);
    if (kind === 'star') return ring(10, (t, i) => { const a = -Math.PI / 2 + i * Math.PI / 5, k = i % 2 ? 0.46 : 1.08; return [Math.cos(a) * r * k, Math.sin(a) * r * k + r * 0.06]; });
    if (kind === 'heart') return ring(60, t => [r * 0.066 * 16 * Math.sin(t) ** 3, -r * 0.066 * (13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t)) - r * 0.1]);
    return ring(96, t => { const k = r * (0.86 + 0.14 * Math.abs(Math.cos(4 * t))); return [Math.cos(t) * k, Math.sin(t) * k]; });
  }
  const polyD = pts => 'M' + pts.map(p => p.map(n).join(' ')).join(' L') + ' Z';
  function cookieHtml(kind, cx, cy, r, color) {
    const d = polyD(cookiePoints(kind, cx, cy, r));
    if (!color) {
      return `<path d="${d}" fill="#fffdf8" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>`
        + (kind === 'flower' ? `<circle cx="${cx}" cy="${cy}" r="${r * 0.28}" fill="none" stroke="${INK}" stroke-width="2.5"/>` : '');
    }
    const fill = KMPage.CRAYONS[color];
    const rim = polyD(cookiePoints(kind, cx, cy, r * 0.9));
    const dots = [[-0.3, -0.2], [0.25, 0.3], [0.3, -0.25], [-0.2, 0.35]].map(([x, y]) => `<circle cx="${n(cx + x * r)}" cy="${n(cy + y * r)}" r="3" fill="#fff" fill-opacity="0.8"/>`).join('');
    return `<path d="${d}" fill="${fill}" stroke="${INK}" stroke-width="2.5" stroke-linejoin="round"/>
      <path d="${rim}" fill="none" stroke="#fff" stroke-opacity="0.85" stroke-width="3" stroke-linejoin="round"/>
      <path d="M${n(cx - r * 0.45)} ${n(cy + r * 0.05)} l${n(r * 0.15)} ${n(r * 0.08)} l${n(r * 0.1)} ${n(-r * 0.05)} M${n(cx + r * 0.1)} ${n(cy - r * 0.45)} l${n(r * 0.06)} ${n(r * 0.14)}" stroke="#3a3632" stroke-opacity="0.3" stroke-width="2" fill="none"/>
      ${dots}${kind === 'flower' ? `<circle cx="${cx}" cy="${cy}" r="${r * 0.28}" fill="#f6e6c2" stroke="${INK}" stroke-width="2"/>` : ''}`;
  }
  const ROWS38 = [
    ['round', ['blue', 'green', 'orange', 'blue'], ['green', 'orange']],
    ['star', ['red', 'orange', 'yellow', 'red'], ['orange', 'yellow']],
    ['heart', ['red', 'blue', 'green', 'red'], ['blue', 'green']],
    ['flower', ['yellow', 'purple', 'yellow', 'purple'], ['yellow', 'purple']],
  ];
  KMPages.cookiePoints = cookiePoints;
  KMPages[38] = {
    page: 38, numbers: [1, 2, 3, 4, 5], sheet: [1000, 720], label: 'rows of cookies in color patterns, the last two in each row blank',
    colors: ['red', 'orange', 'yellow', 'green', 'blue', 'purple', 'brown', 'black'],
    build(api) {
      ROWS38.forEach(([kind, printed], r) => {
        const cy = 90 + r * 180, rad = 64;
        if (r) api.art(rule(r * 180));
        printed.forEach((color, i) => api.art(cookieHtml(kind, 90 + i * 164, cy, rad, color)));
        [4, 5].forEach(i => {
          const cx = 90 + i * 164;
          const pts = cookiePoints(kind, cx, cy, rad);
          api.target(`r${r + 1}c${i + 1}`, { x: cx - rad, y: cy - rad, w: rad * 2, h: rad * 2 }, { label: `a blank ${kind} cookie`, shape: polyD(pts), near: insideShape({ points: pts }), html: cookieHtml(kind, cx, cy, rad, null) });
        });
      });
    },
    key: { color: Object.fromEntries(ROWS38.flatMap(([, , answer], r) => answer.map((color, k) => [`r${r + 1}c${k + 5}`, color]))) },
  };

  // --- Page 39 (10.3c): weather pictures in patterns; she draws the next one in the dashed box ---
  const ROWS39 = [
    [['sun', 'cloud', 'cloud', 'sun', 'cloud'], 'cloud'],
    [['cloud', 'cloud', 'raindrop', 'cloud', 'cloud'], 'raindrop'],
    [['snowflake', 'snowflake', 'raindrop', 'raindrop', 'snowflake', 'snowflake', 'raindrop'], 'raindrop'],
    [['rainbow', 'sun', 'sun', 'rainbow', 'sun'], 'sun'],
  ];
  const weather = (name, cx, cy, s) => `<g transform="translate(${n(cx)} ${n(cy)}) scale(${n(s)})">${U3().WEATHER[name]}</g>`;
  const box39 = (r, len) => ({ x: 24 + len * 118, y: r * 170 + 30, w: 110, h: 110 });
  KMPages[39] = {
    page: 39, numbers: [6, 7, 8, 9, 10], sheet: [1000, 680], label: 'rows of weather pictures in patterns, each with a box for the next one',
    build(api) {
      ROWS39.forEach(([pics], r) => {
        if (r) api.art(rule(r * 170));
        api.art(pics.map((name, i) => weather(name, 79 + i * 118, r * 170 + 85, 1.2)).join(''));
        const b = box39(r, pics.length);
        api.box(`next${r + 1}`, b, { html: `<rect x="${b.x}" y="${b.y}" width="${b.w}" height="${b.h}" rx="6" fill="#fffdf8" stroke="#7d746a" stroke-width="3" stroke-dasharray="10 8"/>` });
      });
    },
    // Check: the answer picture, faint, in each box.
    extend({ keyLayer, kit }) {
      return {
        check(keyOn) {
          if (!keyOn) return;
          keyLayer.insertAdjacentHTML('beforeend', `<g class="key-picture">${ROWS39.map(([pics, next], r) => { const b = box39(r, pics.length); return weather(next, b.x + b.w / 2, b.y + b.h / 2, 1.1); }).join('')}</g>`);
          kit.log({ event: 'key-pictures', answers: ROWS39.map(([, next]) => next) });
        },
      };
    },
    key: {},
    answers: ROWS39.map(([, next]) => next),
  };

  // --- Page 40 (10.4c): strings of beads; she colors the blank bead to complete each pattern ---
  const STRINGS40 = [
    ['oval', ['red', 'green', 'red', 'green', 'red', null, 'red'], 'green'],
    ['round', ['blue', 'orange', 'purple', 'blue', 'orange', null, 'blue'], 'purple'],
    ['cube', ['yellow', 'red', 'red', 'yellow', 'red', null, 'yellow'], 'red'],
    ['cube', ['green', 'green', 'red', 'red', 'green', 'green', 'red', null, 'green'], 'red'],
  ];
  // A bead's outline as points around (cx, cy), turned by tilt (radians), about 2s across.
  function beadPoints(kind, cx, cy, s, tilt) {
    const turn = ([x, y]) => [cx + x * Math.cos(tilt) - y * Math.sin(tilt), cy + x * Math.sin(tilt) + y * Math.cos(tilt)];
    if (kind === 'oval') return Array.from({ length: 40 }, (_, i) => { const t = i / 40 * Math.PI * 2; return turn([Math.cos(t) * s * 1.15, Math.sin(t) * s * 0.78]); });
    if (kind === 'round') return Array.from({ length: 40 }, (_, i) => { const t = i / 40 * Math.PI * 2; return turn([Math.cos(t) * s * 0.92, Math.sin(t) * s * 0.92]); });
    return [[-0.8, -0.45], [-0.4, -0.85], [0.85, -0.85], [0.85, 0.4], [0.45, 0.8], [-0.8, 0.8]].map(([x, y]) => turn([x * s, y * s]));
  }
  function beadHtml(kind, cx, cy, s, tilt, color) {
    const pts = beadPoints(kind, cx, cy, s, tilt);
    const fill = color ? KMPage.CRAYONS[color] : '#fffdf8';
    let html = `<path d="${polyD(pts)}" fill="${fill}" stroke="${INK}" stroke-width="2.5" stroke-linejoin="round"/>`;
    if (kind === 'cube') {
      const turn = ([x, y]) => [cx + x * s * Math.cos(tilt) - y * s * Math.sin(tilt), cy + x * s * Math.sin(tilt) + y * s * Math.cos(tilt)].map(n).join(' ');
      html += `<path d="M${turn([-0.8, -0.45])} L${turn([0.45, -0.45])} L${turn([0.85, -0.85])} M${turn([0.45, -0.45])} L${turn([0.45, 0.8])}" fill="none" stroke="${INK}" stroke-width="2.2" stroke-linejoin="round"/>`
        + (color ? `<path d="M${turn([0.45, -0.45])} L${turn([0.85, -0.85])} L${turn([0.85, 0.4])} L${turn([0.45, 0.8])} Z" fill="#000" fill-opacity="0.14"/>` : '');
    } else if (color) {
      html += `<ellipse cx="${n(cx - s * 0.3)}" cy="${n(cy - s * 0.3)}" rx="${n(s * 0.28)}" ry="${n(s * 0.16)}" fill="#fff" fill-opacity="0.45"/>`;
    }
    return { html, pts };
  }
  KMPages[40] = {
    page: 40, numbers: [6, 7, 8, 9, 10], sheet: [1000, 760], label: 'four strings of beads in patterns, each with one blank bead',
    colors: ['red', 'orange', 'yellow', 'green', 'blue', 'purple', 'brown', 'black'],
    build(api) {
      STRINGS40.forEach(([kind, beads], r) => {
        const top = r * 190, x0 = 70, x1 = 930, sag = 50;
        if (r) api.art(rule(top));
        // The string hangs in a gentle smile, its ends rising at the left and right.
        const yAt = x => top + 70 + sag * (1 - ((x - 500) / 430) ** 2);
        const slope = x => -sag * 2 * (x - 500) / 430 ** 2;
        api.art(`<path d="M${x0 - 30} ${top + 24} Q${x0 - 10} ${yAt(x0)} ${x0} ${yAt(x0)} Q500 ${top + 70 + sag * 2} ${x1} ${yAt(x1)} Q${x1 + 10} ${yAt(x1)} ${x1 + 30} ${top + 24}" fill="none" stroke="#9a8a74" stroke-width="3"/>`);
        const step = (x1 - x0) / (beads.length - 1);
        const s = Math.min(42, step * 0.42);
        beads.forEach((color, i) => {
          const cx = x0 + i * step, cy = yAt(cx);
          const tilt = Math.atan(slope(cx)) + (kind === 'cube' ? ((i * 23) % 17 - 8) * Math.PI / 180 : 0);
          const bead = beadHtml(kind, cx, cy, s, tilt, color);
          if (color) api.art(bead.html);
          else api.target(`string${r + 1}`, { x: cx - s, y: cy - s, w: s * 2, h: s * 2 }, { label: `a blank ${kind} bead`, shape: polyD(bead.pts), near: insideShape({ points: bead.pts }), html: bead.html });
        });
      });
    },
    key: { color: Object.fromEntries(STRINGS40.map(([, , answer], r) => [`string${r + 1}`, answer])) },
  };
})();

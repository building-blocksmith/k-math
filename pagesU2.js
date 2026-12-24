/* The Unit 2 workbook pages (17 to 32), in the same form as pages.js. Numbers, answers and the places of
   things are the book's (Guide answer keys, pp. 78, 91, 102 and 115); the drawings are our own. Every page
   has dots only on its tracing row. */
(() => {
  const { place } = KMArt;
  const put = (html, size, box) => place(html, { w: size[0], h: size[1] }, box).html;
  const INK = '#3f3a34';
  const GRAY = '#8d877f';

  // A practice area laid out as the printed page: (fx, fy) fractions of it, sizes as fractions of its width.
  const P = (fx, fy) => [40 + fx * 920, 20 + fy * 820];
  const S = f => f * 828;

  // Points along a path given as segments ['M', x, y], ['L', x, y], ['Q', x1, y1, x, y], ['C', x1, y1, x2, y2, x, y].
  function sampled(segments, step = 6) {
    const out = [];
    let at = null;
    segments.forEach(([cmd, ...v]) => {
      if (cmd === 'M') { at = [v[0], v[1]]; out.push(at); return; }
      const curve = t => {
        if (cmd === 'L') return [at[0] + (v[0] - at[0]) * t, at[1] + (v[1] - at[1]) * t];
        if (cmd === 'Q') { const u = 1 - t; return [u * u * at[0] + 2 * u * t * v[0] + t * t * v[2], u * u * at[1] + 2 * u * t * v[1] + t * t * v[3]]; }
        const u = 1 - t;
        return [u ** 3 * at[0] + 3 * u * u * t * v[0] + 3 * u * t * t * v[2] + t ** 3 * v[4], u ** 3 * at[1] + 3 * u * u * t * v[1] + 3 * u * t * t * v[3] + t ** 3 * v[5]];
      };
      const end = curve(1);
      const n = Math.max(2, Math.ceil(Math.hypot(end[0] - at[0], end[1] - at[1]) * 1.4 / step));
      for (let k = 1; k <= n; k += 1) out.push(curve(k / n));
      at = end;
    });
    return out;
  }
  const pathD = segments => segments.map(([cmd, ...v]) => cmd + v.map(x => +x.toFixed(1)).join(' ')).join(' ');
  // Her crayon counts for a line where it runs close along it.
  const nearLine = (points, reach = 24) => p => points.some(q => Math.hypot(q[0] - p[0], q[1] - p[1]) < reach);
  const insideShape = shape => p => {
    if (shape.circle) return Math.hypot(p[0] - shape.circle[0], p[1] - shape.circle[1]) < shape.circle[2] * 0.92;
    if (shape.ellipse) { const [cx, cy, rx, ry] = shape.ellipse; return ((p[0] - cx) / rx) ** 2 + ((p[1] - cy) / ry) ** 2 < 0.85; }
    const pts = shape.points;
    let inside = false;
    for (let i = 0, j = pts.length - 1; i < pts.length; j = i++) {
      const [xi, yi] = pts[i], [xj, yj] = pts[j];
      if ((yi > p[1]) !== (yj > p[1]) && p[0] < (xj - xi) * (p[1] - yi) / (yj - yi) + xi) inside = !inside;
    }
    return inside;
  };
  KMPages.unit2 = { sampled, pathD, nearLine, insideShape, P, S };

  // --- Shapes for the color-or-cross-out pages (20, 22, 24) ---
  // Each returns { d, box, ...geometry } for a shape centered at (cx, cy).
  const shapes = {
    circle: (cx, cy, d) => ({ circle: [cx, cy, d / 2], d: `M${cx - d / 2} ${cy} a${d / 2} ${d / 2} 0 1 0 ${d} 0 a${d / 2} ${d / 2} 0 1 0 ${-d} 0 Z` }),
    ellipse: (cx, cy, w, h) => ({ ellipse: [cx, cy, w / 2, h / 2], d: `M${cx - w / 2} ${cy} a${w / 2} ${h / 2} 0 1 0 ${w} 0 a${w / 2} ${h / 2} 0 1 0 ${-w} 0 Z` }),
    poly: points => ({ points, d: 'M' + points.map(p => p.map(v => +v.toFixed(1)).join(' ')).join(' L') + ' Z' }),
    rect: (cx, cy, w, h, turn = 0) => {
      const c = Math.cos(turn), s = Math.sin(turn);
      return shapes.poly([[-w / 2, -h / 2], [w / 2, -h / 2], [w / 2, h / 2], [-w / 2, h / 2]].map(([x, y]) => [cx + x * c - y * s, cy + x * s + y * c]));
    },
    regular: (cx, cy, r, sides, start = -Math.PI / 2) => shapes.poly(Array.from({ length: sides }, (_, i) => [cx + r * Math.cos(start + i * 2 * Math.PI / sides), cy + r * Math.sin(start + i * 2 * Math.PI / sides)])),
  };
  const boxOf = shape => {
    if (shape.circle) { const [cx, cy, r] = shape.circle; return { x: cx - r, y: cy - r, w: 2 * r, h: 2 * r }; }
    if (shape.ellipse) { const [cx, cy, rx, ry] = shape.ellipse; return { x: cx - rx, y: cy - ry, w: 2 * rx, h: 2 * ry }; }
    const xs = shape.points.map(p => p[0]), ys = shape.points.map(p => p[1]);
    return { x: Math.min(...xs), y: Math.min(...ys), w: Math.max(...xs) - Math.min(...xs), h: Math.max(...ys) - Math.min(...ys) };
  };
  // A page of outlined shapes she colors (the answers) or crosses out (the rest).
  function colorOrCross(api, list, { fill = '#fffdf6' } = {}) {
    list.forEach(({ id, shape, label }) => {
      api.target(id, boxOf(shape), {
        label, shape: shape.d, near: insideShape(shape),
        html: `<path d="${shape.d}" fill="${fill}" stroke="${INK}" stroke-width="3.5" stroke-linejoin="round"/>`,
      });
    });
  }
  KMPages.unit2.shapes = shapes;
  KMPages.unit2.colorOrCross = colorOrCross;

  // --- Pages 17 and 18: four rows of four pictures; she crosses out the one that doesn't belong ---
  function rows(api, pictures) {
    const rowH = 170, top = 10;
    for (let r = 1; r < 4; r += 1) api.art(`<path d="M30 ${top + r * rowH} H970" stroke="#cfc6b8" stroke-width="2"/>`);
    pictures.forEach((row, r) => row.forEach(([html, label], i) => {
      const box = { x: 70 + i * 230, y: top + r * rowH + 14, w: 142, h: 142 };
      api.target(`r${r + 1}p${i + 1}`, box, { label, html: put(html, [160, 160], box) });
    }));
  }
  KMPages[17] = {
    page: 17, numbers: [6, 7, 8, 9, 10], sheet: [1000, 690], label: 'four rows of autumn pictures',
    build(api) {
      const U = KMArtU2;
      rows(api, [
        [[U.pumpkin(), 'pumpkin'], [U.apple('green'), 'green apple'], [U.pumpkin(), 'pumpkin'], [U.pumpkin(), 'pumpkin']],
        [[U.oakLeaf(), 'oak leaf'], [U.oakLeaf(), 'oak leaf'], [U.redMaple(), 'red maple leaf'], [U.oakLeaf(), 'oak leaf']],
        [[U.rake('red'), 'red rake'], [U.rake('green'), 'green rake'], [U.rake('green'), 'green rake'], [U.rake('green'), 'green rake']],
        [[U.leafPile(), 'pile of leaves'], [U.leafPile(), 'pile of leaves'], [U.leafPile(), 'pile of leaves'], [U.leafPile(true), 'small pile of leaves']],
      ]);
    },
    key: { cross: ['r1p2', 'r2p3', 'r3p1', 'r4p4'] },
  };
  KMPages[18] = {
    page: 18, numbers: [1, 2, 3, 4, 5], sheet: [1000, 690], label: 'four rows of autumn pictures',
    build(api) {
      const U = KMArtU2;
      rows(api, [
        [[U.apple('green'), 'green apple'], [U.apple('green'), 'green apple'], [U.apple('red'), 'red apple'], [U.apple('green'), 'green apple']],
        [[U.pinecone(), 'long pinecone'], [U.pinecone(), 'long pinecone'], [U.pinecone(), 'long pinecone'], [U.pinecone(true), 'round pinecone']],
        [[U.pumpkin(true), 'small pumpkin'], [U.pumpkin(), 'pumpkin'], [U.pumpkin(), 'pumpkin'], [U.pumpkin(), 'pumpkin']],
        [[U.acorn(), 'acorn'], [U.acornCap(), 'acorn cap'], [U.acorn(), 'acorn'], [U.acorn(), 'acorn']],
      ]);
    },
    key: { cross: ['r1p3', 'r2p4', 'r3p1', 'r4p2'] },
  };

  // --- Page 19: eight gray lines; straight ones traced in blue, curved ones in red ---
  const p = (fx, fy) => P(fx, fy);
  const LINES19 = {
    s1: [['M', ...p(0.47, 0.17)], ['L', ...p(0.77, 0.32)]],
    s2: [['M', ...p(0.19, 0.36)], ['L', ...p(0.46, 0.36)]],
    s3: [['M', ...p(0.72, 0.41)], ['L', ...p(0.92, 0.88)]],
    s4: [['M', ...p(0.19, 0.75)], ['L', ...p(0.46, 0.57)]],
    c1: [['M', ...p(0.13, 0.13)], ['C', ...p(0.2, 0.08), ...p(0.25, 0.27), ...p(0.33, 0.25)], ['Q', ...p(0.39, 0.24), ...p(0.42, 0.21)]],
    c2: [['M', ...p(0.76, 0.09)], ['C', ...p(0.86, 0.06), ...p(0.88, 0.15), ...p(0.85, 0.18)], ['C', ...p(0.82, 0.22), ...p(0.86, 0.3), ...p(0.94, 0.3)]],
    c3: [['M', ...p(0.18, 0.54)], ['C', ...p(0.27, 0.48), ...p(0.33, 0.56), ...p(0.4, 0.51)], ['C', ...p(0.46, 0.46), ...p(0.51, 0.42), ...p(0.57, 0.43)]],
    c4: [['M', ...p(0.37, 0.83)], ['Q', ...p(0.4, 0.93), ...p(0.48, 0.92)], ['Q', ...p(0.6, 0.9), ...p(0.67, 0.72)]],
  };
  KMPages[19] = {
    page: 19, numbers: [1, 3, 5, 7, 9], sheet: [1000, 860], label: 'eight lines, some straight and some curved',
    colors: ['blue', 'red', 'green', 'orange', 'purple', 'yellow', 'brown', 'black'],
    paths: Object.fromEntries(Object.entries(LINES19).map(([id, segs]) => [id, sampled(segs)])),
    build(api) {
      Object.entries(LINES19).forEach(([id, segs]) => {
        const points = this.paths[id];
        const xs = points.map(q => q[0]), ys = points.map(q => q[1]);
        const box = { x: Math.min(...xs) - 14, y: Math.min(...ys) - 14, w: Math.max(...xs) - Math.min(...xs) + 28, h: Math.max(...ys) - Math.min(...ys) + 28 };
        api.target(id, box, {
          label: id[0] === 's' ? 'a straight line' : 'a curved line', shape: pathD(segs), line: true, near: nearLine(points),
          html: `<path d="${pathD(segs)}" fill="none" stroke="${GRAY}" stroke-width="5" stroke-linecap="round"/>`,
        });
      });
    },
    key: { color: { s1: 'blue', s2: 'blue', s3: 'blue', s4: 'blue', c1: 'red', c2: 'red', c3: 'red', c4: 'red' } },
  };

  // --- Page 20: color the circles, cross out the other shapes ---
  KMPages[20] = {
    page: 20, numbers: [2, 4, 6, 8, 10], sheet: [1000, 860], label: 'circles and other shapes',
    colors: ['red', 'orange', 'yellow', 'green', 'blue', 'purple', 'brown', 'black'],
    build(api) {
      const { circle, rect, poly, ellipse, regular } = shapes;
      const at = (fx, fy) => P(fx, fy);
      const [hx, hy] = at(0.37, 0.65), hw = S(0.22);
      const half = { points: Array.from({ length: 25 }, (_, i) => [hx + Math.cos(Math.PI + i * Math.PI / 24) * hw / 2, hy + hw / 4 + Math.sin(Math.PI + i * Math.PI / 24) * hw / 2]) };
      half.d = `M${hx - hw / 2} ${hy + hw / 4} A${hw / 2} ${hw / 2} 0 0 1 ${hx + hw / 2} ${hy + hw / 4} Z`;
      const [tx, ty] = at(0.86, 0.53), tw = S(0.17);
      colorOrCross(api, [
        { id: 'circle1', shape: circle(...at(0.18, 0.19), S(0.11)), label: 'a small circle' },
        { id: 'circle2', shape: circle(...at(0.75, 0.22), S(0.11)), label: 'a small circle' },
        { id: 'circle3', shape: circle(...at(0.53, 0.39), S(0.31)), label: 'a large circle' },
        { id: 'circle4', shape: circle(...at(0.17, 0.70), S(0.21)), label: 'a circle' },
        { id: 'rectangle', shape: rect(...at(0.45, 0.08), S(0.22), S(0.11)), label: 'a rectangle' },
        { id: 'square', shape: rect(...at(0.24, 0.38), S(0.18), S(0.18)), label: 'a square' },
        { id: 'triangle', shape: poly([[tx, ty - tw * 0.45], [tx + tw / 2, ty + tw * 0.42], [tx - tw / 2, ty + tw * 0.42]]), label: 'a triangle' },
        { id: 'half', shape: half, label: 'a half-circle' },
        { id: 'oval', shape: ellipse(...at(0.81, 0.73), S(0.24), S(0.14)), label: 'an oval' },
        { id: 'octagon', shape: regular(...at(0.40, 0.87), S(0.19) / 2 / Math.cos(Math.PI / 8), 8, Math.PI / 8), label: 'an octagon' },
      ]);
    },
    key: { color: { circle1: 'red', circle2: 'red', circle3: 'red', circle4: 'red' }, cross: ['rectangle', 'square', 'triangle', 'half', 'oval', 'octagon'] },
  };

  // --- Page 21: how many sides? Four filled shapes, each with a box to write in ---
  KMPages[21] = {
    page: 21, numbers: [2, 3, 4, 5, 6], writes: true, sheet: [1000, 760], label: 'four shapes, with a box to write how many sides',
    build(api) {
      const { rect, regular, poly } = shapes;
      api.art('<path d="M500 10 V750 M20 380 H980" stroke="#cfc6b8" stroke-width="2.5"/>');
      const cells = [
        { id: 'square', answer: 4, fill: '#e8892f', shape: (cx, cy) => rect(cx, cy, 160, 160), label: 'an orange square' },
        { id: 'pentagon', answer: 5, fill: '#f0c531', shape: (cx, cy) => regular(cx, cy + 8, 100, 5), label: 'a yellow pentagon' },
        { id: 'tilted', answer: 4, fill: '#4f9a4a', shape: (cx, cy) => rect(cx, cy, 210, 105, -Math.PI / 4), label: 'a green rectangle, tilted' },
        { id: 'triangle', answer: 3, fill: '#de6a3f', shape: (cx, cy) => poly([[cx - 130, cy + 38], [cx + 130, cy + 38], [cx, cy - 37]]), label: 'a wide red-orange triangle' },
      ];
      cells.forEach((c, i) => {
        const x0 = i % 2 ? 500 : 0, y0 = i < 2 ? 0 : 380;
        const sh = c.shape(x0 + 250, y0 + 120);
        api.target(c.id, boxOf(sh), { label: c.label, html: `<path d="${sh.d}" fill="${c.fill}" stroke="${INK}" stroke-width="2" stroke-linejoin="round"/>` });
        api.box(`write${i + 1}`, { x: x0 + 195, y: y0 + 232, w: 110, h: 136 }, { answer: c.answer, write: true });
      });
    },
    key: {},
  };

  // --- Page 22: color the triangles, cross out the other shapes ---
  KMPages[22] = {
    page: 22, numbers: [7, 9, 1, 8, 0], sheet: [1000, 860], label: 'triangles and other shapes',
    colors: ['red', 'orange', 'yellow', 'green', 'blue', 'purple', 'brown', 'black'],
    build(api) {
      const { circle, rect, poly } = shapes;
      const tri = (fx, fy, w, h, pts) => { const [cx, cy] = P(fx, fy); const W = S(w), H = S(h); return poly(pts.map(([x, y]) => [cx + x * W, cy + y * H])); };
      colorOrCross(api, [
        { id: 'tri1', shape: tri(0.15, 0.16, 0.22, 0.19, [[0, -0.5], [0.5, 0.5], [-0.5, 0.5]]), label: 'a triangle' },
        { id: 'tri2', shape: tri(0.79, 0.32, 0.27, 0.13, [[0, -0.5], [0.5, 0.5], [-0.5, 0.5]]), label: 'a wide triangle' },
        { id: 'tri3', shape: tri(0.41, 0.51, 0.32, 0.2, [[-0.5, 0.5], [0.5, 0.5], [0.5, -0.5]]), label: 'a triangle with a long slanted side' },
        { id: 'tri4', shape: tri(0.60, 0.86, 0.16, 0.23, [[0, -0.5], [0.5, 0.5], [-0.5, 0.5]]), label: 'a tall, narrow triangle' },
        { id: 'parallelogram', shape: tri(0.53, 0.13, 0.32, 0.12, [[-0.5, 0.5], [0.25, 0.5], [0.5, -0.5], [-0.25, -0.5]]), label: 'a slanted shape with four sides' },
        { id: 'circle', shape: circle(...P(0.13, 0.44), S(0.15)), label: 'a circle' },
        { id: 'rectangle', shape: rect(...P(0.82, 0.58), S(0.25), S(0.15)), label: 'a rectangle' },
        { id: 'trapezoid', shape: tri(0.22, 0.74, 0.29, 0.13, [[-0.5, 0.5], [0.5, 0.5], [0.22, -0.5], [-0.22, -0.5]]), label: 'a shape with a flat top' },
      ]);
    },
    key: { color: { tri1: 'green', tri2: 'green', tri3: 'green', tri4: 'green' }, cross: ['parallelogram', 'circle', 'rectangle', 'trapezoid'] },
  };

  // --- Page 23: a cat with ten rectangles to color ---
  KMPages[23] = {
    page: 23, numbers: [10, 9, 8, 7, 6], sheet: [1000, 640], label: 'a cat with rectangles on it',
    colors: ['red', 'orange', 'yellow', 'green', 'blue', 'purple', 'brown', 'black'],
    build(api) {
      const cat = KMArtU2.cat();
      const placed = place(cat.html, { w: 900, h: 560 }, { x: 40, y: 10, w: 920, h: 620 });
      api.art(placed.html);
      cat.rects.forEach((r, i) => {
        const b = placed.map(r);
        const sh = shapes.poly([[b.x, b.y], [b.x + b.w, b.y], [b.x + b.w, b.y + b.h], [b.x, b.y + b.h]]);
        // A small rectangle counts her crayon a little beyond its edges, as a child's coloring goes.
        const pad = Math.max(0, 22 - Math.min(b.w, b.h) / 2);
        api.target(r.id, b, { label: `rectangle ${i + 1}`, shape: sh.d, near: q => q[0] > b.x - pad && q[0] < b.x + b.w + pad && q[1] > b.y - pad && q[1] < b.y + b.h + pad });
      });
    },
    key: { color: Object.fromEntries(Array.from({ length: 10 }, (_, i) => [`rect${i + 1}`, 'orange'])) },
  };

  // --- Page 24: color the squares, cross out the other shapes; Tilt rocks the page ---
  KMPages[24] = {
    page: 24, numbers: [5, 4, 3, 2, 1], sheet: [1000, 860], label: 'squares and other shapes',
    colors: ['red', 'orange', 'yellow', 'green', 'blue', 'purple', 'brown', 'black'],
    actions: [{ id: 'tilt', label: 'Tilt' }],
    build(api) {
      const { circle, rect, poly } = shapes;
      const sh = (fx, fy, w, h, pts) => { const [cx, cy] = P(fx, fy); const W = S(w), H = S(h); return poly(pts.map(([x, y]) => [cx + x * W, cy + y * H])); };
      colorOrCross(api, [
        { id: 'square1', shape: rect(...P(0.17, 0.17), S(0.17), S(0.17)), label: 'a square' },
        { id: 'square2', shape: rect(...P(0.48, 0.32), S(0.10), S(0.10)), label: 'a small square' },
        { id: 'square3', shape: rect(...P(0.33, 0.53), S(0.14), S(0.14)), label: 'a square' },
        { id: 'square4', shape: rect(...P(0.76, 0.49), S(0.29), S(0.29)), label: 'a large square' },
        { id: 'diamond', shape: rect(...P(0.47, 0.82), S(0.29) / Math.SQRT2, S(0.29) / Math.SQRT2, Math.PI / 4), label: 'a square on its corner' },
        { id: 'trapezoid', shape: sh(0.53, 0.13, 0.32, 0.14, [[-0.5, -0.5], [0.15, -0.5], [0.5, 0.5], [-0.5, 0.5]]), label: 'a shape with one slanted side' },
        { id: 'circle', shape: circle(...P(0.82, 0.27), S(0.14)), label: 'a circle' },
        { id: 'house', shape: sh(0.08, 0.42, 0.14, 0.18, [[-0.5, -0.1], [0, -0.5], [0.5, -0.1], [0.5, 0.5], [-0.5, 0.5]]), label: 'a house shape' },
        { id: 'rectangle', shape: rect(...P(0.14, 0.82), S(0.13), S(0.25)), label: 'a tall rectangle' },
        { id: 'triangle', shape: sh(0.75, 0.88, 0.28, 0.17, [[-0.5, 0.5], [0.5, 0.5], [0.5, -0.5]]), label: 'a triangle' },
      ]);
    },
    // Tilt rocks the practice sheet about 20 degrees each way and back, slowly.
    extend({ svg, kit }) {
      let rocking = null;
      return {
        action(id) {
          if (id !== 'tilt') return;
          rocking?.cancel();
          rocking = svg.animate([{ transform: 'rotate(0deg)' }, { transform: 'rotate(20deg)' }, { transform: 'rotate(0deg)' }, { transform: 'rotate(-20deg)' }, { transform: 'rotate(0deg)' }],
            { duration: 4200 / kit.drawPace(), easing: 'ease-in-out' });
          kit.log({ event: 'tilt' });
        },
        destroy() { rocking?.cancel(); },
      };
    },
    key: { color: { square1: 'blue', square2: 'blue', square3: 'blue', square4: 'blue', diamond: 'blue' }, cross: ['trapezoid', 'circle', 'house', 'rectangle', 'triangle'] },
  };

  // --- Pages 25 and 26: a ten-frame of two colors, "N and [box] make 10", laid out as page 15 ---
  function makeTen(page, numbers, rows, thing, label) {
    return {
      page, numbers, writes: true, sheet: [1000, 620], label,
      build(api) {
        rows.forEach(([first, second], i) => {
          const y = 14 + i * 205, cell = 70, x = 150;
          const frame = KMArt.sheetFrame(x, y, cell);
          const items = frame.centers.map(([bx, by], k) => `<g transform="translate(${bx - 29} ${by - 29}) scale(0.58)">${thing(k < first ? 0 : 1)}</g>`).join('');
          const mini = (bx, tone) => `<g transform="translate(${bx} ${y + cell + 44}) scale(0.5)">${thing(tone)}</g>`;
          api.art(frame.html + items + mini(330, 0) + KMArt.text(420, y + cell + 88, 64, first) + mini(550, 1));
          api.box(`write${i + 1}`, { x: 620, y: y + cell + 14, w: 100, h: 100 }, { answer: second, write: true });
        });
      },
      key: {},
    };
  }
  // Brown buttons, then blue; tan-brown pompoms, then blue.
  const button = tone => KMArt.sewingButton(tone ? 0 : 1).replaceAll('#c7765e', '#9a6a45').replaceAll('#8f4a36', '#6b4428');
  const pompom = tone => (tone ? KMArt.pompom(2) : KMArt.pompom(0).replaceAll('#e07a8f', '#b98a5e').replaceAll('#b9566b', '#8a6038'));
  KMPages[25] = makeTen(25, [0, 1, 2, 3, 4], [[7, 3], [9, 1], [10, 0]], button, 'ten-frames of brown and blue buttons');
  KMPages[26] = makeTen(26, [5, 6, 7, 8, 9], [[4, 6], [2, 8], [3, 7]], pompom, 'ten-frames of brown and blue pompoms');

  // --- Pattern block outlines on a page (27, 28, 30) ---
  const PB = () => KM.PB;
  // Blocks shifted by an origin, in units.
  const shift = (blocks, [ox, oy]) => blocks.map(b => ({ ...b, x: b.x + ox, y: b.y + oy, turn: b.turn || 0 }));
  // The origin (in units) that centers blocks on a point given in sheet pixels.
  function centered(blocks, [cx, cy], U) {
    const pts = blocks.flatMap(b => PB().corners(b.kind, { x: b.x, y: b.y, turn: b.turn || 0 }));
    const xs = pts.map(p => p[0]), ys = pts.map(p => p[1]);
    return [cx / U - (Math.min(...xs) + Math.max(...xs)) / 2, cy / U - (Math.min(...ys) + Math.max(...ys)) / 2];
  }
  const B = (kind, x, y, turn = 0) => ({ kind, x, y, turn });
  // Check for outlines to cover: a ring when one is covered with nothing sticking out, its gaps faintly
  // when she has started it, and the answer key's way faintly in one she hasn't touched.
  function outlineCheck(outlines, U) {
    return (core, layer) => {
      const mine = core.blocks.map(b => ({ kind: b.kind, x: b.x, y: b.y, turn: b.turn }));
      let html = '';
      const touches = (b, o) => o.blocks.some(g => PB().overlap(PB().corners(b.kind, b), PB().corners(g.kind, g)));
      outlines.forEach(o => {
        const cov = PB().coverage(o.blocks, mine.filter(b => touches(b, o)));
        const all = o.blocks.map(b => PB().pathOf(PB().corners(b.kind, { x: b.x * U, y: b.y * U, turn: b.turn }, U))).join(' ');
        if (cov.full) html += `<path class="pb-covered" d="${all}" fill="none" stroke="#e2b54a" stroke-width="${U * 0.16}" stroke-linejoin="round" opacity="0.8"/>`;
        else if (cov.touched.length) html += cov.gaps.filter((_, i) => i % 2 === 0).map(([x, y]) => `<circle class="pb-gap" cx="${x * U}" cy="${y * U}" r="${U * 0.05}" fill="#c98a3a" opacity="0.45"/>`).join('');
        else html += PB().designSvg(o.blocks, U, { style: 'faint' });
        cov.outside.forEach(b => { html += `<path class="pb-outside" d="${PB().pathOf(PB().corners(b.kind, { x: b.x * U, y: b.y * U, turn: b.turn }, U))}" fill="#d0533f" fill-opacity="0.18" stroke="none"/>`; });
      });
      // A block on no outline at all is tinted too.
      mine.filter(b => !outlines.some(o => touches(b, o))).forEach(b => {
        html += `<path class="pb-outside" d="${PB().pathOf(PB().corners(b.kind, { x: b.x * U, y: b.y * U, turn: b.turn }, U))}" fill="#d0533f" fill-opacity="0.18" stroke="none"/>`;
      });
      layer.innerHTML = html;
    };
  }
  function blocksPage(base, outlines, U, style = 'outline') {
    return {
      ...base,
      build(api) {
        outlines.forEach(o => api.art(PB().designSvg(o.blocks, U, { style: o.style || style, className: `outline-${o.id}` })));
      },
      extend: ctx => KM.pageBlocks(ctx, {
        unit: U,
        anchors: () => outlines.flatMap(o => o.blocks.flatMap(b => PB().corners(b.kind, b))),
        check: base.check || outlineCheck(outlines.filter(o => !o.given), U),
      }),
      key: {},
      outlines,
    };
  }

  // Page 27: four outlines, 2 by 2: a bow tie, a big triangle, a square and a six-point star.
  {
    const U = 74;
    const designs = {
      bowtie: [B('trapezoid', 0.433, 1.0, 3), B('trapezoid', 1.299, 1.0, 9)],
      triangle: [B('triangle', 1.5, -2.021), B('blue', 1.25, -1.299), B('triangle', 2.0, -1.155), B('blue', 0.75, -0.433), B('blue', 1.75, -0.433), B('triangle', 2.5, -0.289)],
      square: [B('square', 0.5, 0.5), B('square', 1.5, 0.5), B('square', 0.5, 1.5), B('square', 1.5, 1.5)],
      star: [B('hexagon', 0, 0), B('triangle', 0, -1.155), B('triangle', 1.0, -0.577, 2), B('triangle', 1.0, 0.577), B('triangle', 0, 1.155, 2), B('triangle', -1.0, 0.577), B('triangle', -1.0, -0.577, 2)],
    };
    const cells = { bowtie: [250, 190], triangle: [750, 190], square: [250, 570], star: [750, 570] };
    const outlines = Object.entries(designs).map(([id, blocks]) => ({ id, blocks: shift(blocks, centered(blocks, cells[id], U)) }));
    KMPages[27] = blocksPage({ page: 27, numbers: [0, 2, 4, 6, 8], sheet: [1000, 760], label: 'four pattern block outlines: a bow tie, a big triangle, a square and a star' }, outlines, U);
  }

  // Page 28: a big fish facing right.
  {
    const U = 96;
    const fish = [
      B('square', 0.5, 0.5), B('square', 1.5, 0.5), B('square', 0.5, 1.5), B('square', 1.5, 1.5), B('square', 0.5, 2.5), B('square', 1.5, 2.5),
      B('trapezoid', 0.5, -0.433, 6), B('triangle', 1.5, -0.289), B('trapezoid', 0.5, 3.433), B('triangle', 1.5, 3.289, 2),
      B('trapezoid', 2.65, 0.875, 7), B('triangle', 2.289, 1.5, 3), B('trapezoid', 2.65, 2.125, 11),
      B('triangle', -0.289, 0.5, 1), B('triangle', -0.289, 2.5, 1), B('hexagon', -0.866, 1.5, 1),
      B('blue', -2.232, 1.5, 4), B('trapezoid', -2.857, 0.417, 2), B('trapezoid', -2.857, 2.583, 4),
    ];
    const outlines = [{ id: 'fish', blocks: shift(fish, centered(fish, [500, 330], U)) }];
    KMPages[28] = blocksPage({ page: 28, numbers: [1, 3, 5, 7, 9], sheet: [1000, 660], label: 'a big fish outline to fill with pattern blocks' }, outlines, U);
  }

  // --- Page 29: circle the symmetric pictures, cross out the others; Fold line marks every middle ---
  {
    const pics = [
      ['kite', 0.19, 0.23, 'a kite'], ['scissors', 0.51, 0.23, 'closed scissors'], ['bowTie', 0.81, 0.27, 'a bow tie'],
      ['daisy', 0.17, 0.57, 'a daisy'], ['heart', 0.53, 0.63, 'a heart'], ['key', 0.88, 0.61, 'a key'],
      ['butterfly', 0.35, 0.85, 'a butterfly'], ['leaf', 0.69, 0.84, 'a leaf'],
    ];
    const SIZE = 186;
    const boxFor = (fx, fy) => { const [cx, cy] = P(fx, fy); return { x: Math.min(1000 - SIZE - 6, Math.max(6, cx - SIZE / 2)), y: cy - SIZE / 2, w: SIZE, h: SIZE }; };
    KMPages[29] = {
      page: 29, numbers: [10, 9, 8, 7, 6], sheet: [1000, 860], label: 'eight pictures, some symmetric',
      actions: [{ id: 'fold-line', label: 'Fold line' }],
      build(api) {
        pics.forEach(([name, fx, fy, label]) => api.target(name, boxFor(fx, fy), { label, html: put(KMArtU2[name](), [200, 200], boxFor(fx, fy)) }));
      },
      extend({ art, kit }) {
        let g = null;
        return {
          action(id) {
            if (id !== 'fold-line') return;
            if (g) { g.remove(); g = null; kit.log({ event: 'fold-line', on: false }); return; }
            g = document.createElementNS(KM.SVG, 'g');
            g.setAttribute('class', 'fold-lines');
            g.innerHTML = pics.map(([, fx, fy]) => { const b = boxFor(fx, fy); return `<path d="M${b.x + b.w / 2} ${b.y - 8} V${b.y + b.h + 8}"/>`; }).join('');
            art.append(g);
            kit.log({ event: 'fold-line', on: true });
          },
          again() { g?.remove(); g = null; },
        };
      },
      key: { circle: ['kite', 'bowTie', 'daisy', 'heart', 'butterfly'], cross: ['scissors', 'key', 'leaf'] },
    };
  }

  // --- Page 30: the left half of a design as block outlines; she finishes the right half ---
  {
    const U = 100;
    const given = [B('blue', -0.433, 0.75, 3), B('hexagon', -0.866, 2.0, 1), B('triangle', -0.289, 3.0, 1), B('hexagon', -0.866, 4.0, 1), B('square', -2.232, 4.0), B('trapezoid', -0.433, 5.5, 9)];
    const origin = [5.0, 0.45];
    const left = shift(given, origin);
    const answer = shift(given.map(b => KM.PB.mirror(b)), origin);
    KMPages[30] = {
      ...blocksPage({ page: 30, numbers: [5, 4, 3, 2, 1], sheet: [1000, 760], label: 'half of a pattern block design to finish',
        // Check: the answer faintly on the right, and a ring on each of her blocks that sits on its answer block.
        check: (core, layer) => {
          const mine = core.blocks.map(b => ({ kind: b.kind, x: b.x, y: b.y, turn: b.turn }));
          const right = answer.filter(a => mine.some(m => PB().same(m, a)));
          layer.innerHTML = PB().designSvg(answer, U, { style: 'faint' })
            + right.map(a => `<path class="pb-match" d="${PB().pathOf(PB().corners(a.kind, { x: a.x * U, y: a.y * U, turn: a.turn }, U))}" fill="none" stroke="#e2b54a" stroke-width="7" stroke-linejoin="round"/>`).join('');
          core.lastCheck = { matched: right.length, of: answer.length };
        } },
      [{ id: 'given', blocks: left, style: 'edges', given: true }], U),
      answer,
    };
  }

  // --- Page 31: a child to make into herself, with a dashed line down the middle ---
  {
    const box = { x: 205, y: 8, w: 590, h: 787 };
    const mid = 500;
    KMPages[31] = {
      page: 31, numbers: [1, 2, 3, 4, 5], sheet: [1000, 800], label: 'a child outline with a dashed line down the middle',
      colors: ['red', 'orange', 'yellow', 'green', 'blue', 'purple', 'brown', 'black'],
      build(api) {
        api.art(put(KMArtU2.child(), [600, 800], box));
        api.art(`<path d="M${mid} 0 V800" stroke="#7d746a" stroke-width="3" stroke-dasharray="14 10"/>`);
      },
      // Check: her marks, mirrored faintly across the dashed line.
      extend(ctx) {
        return {
          check(on) {
            ctx.keyLayer.querySelectorAll('.mirror-mark').forEach(m => m.remove());
            if (!on) return;
            ctx.lines.forEach(line => {
              const d = 'M' + line.points.map(([x, y]) => `${(2 * mid - x).toFixed(1)} ${y.toFixed(1)}`).join(' L');
              const path = document.createElementNS(KM.SVG, 'path');
              path.setAttribute('d', d);
              path.setAttribute('class', 'mirror-mark');
              if (line.color) path.style.stroke = KMPage.CRAYONS[line.color];
              ctx.keyLayer.append(path);
            });
            ctx.kit.log({ event: 'mirror-marks', lines: ctx.lines.length });
          },
        };
      },
      key: {},
    };
  }

  // --- Page 32: color the left half of each shape yellow and the right half red ---
  {
    // The part of a polygon on one side of the line x = c (Sutherland-Hodgman).
    const halfPoly = (pts, c, side) => {
      const inside = p => (side === 'left' ? p[0] <= c : p[0] >= c);
      const out = [];
      pts.forEach((p, i) => {
        const q = pts[(i + 1) % pts.length];
        if (inside(p)) out.push(p);
        if (inside(p) !== inside(q)) { const t = (c - p[0]) / (q[0] - p[0]); out.push([c, p[1] + (q[1] - p[1]) * t]); }
      });
      return out;
    };
    const { circle, poly, rect, regular } = shapes;
    const star = (cx, cy, r) => poly(Array.from({ length: 10 }, (_, i) => { const a = -Math.PI / 2 + i * Math.PI / 5, rr = i % 2 ? r * 0.42 : r; return [cx + rr * Math.cos(a), cy + rr * Math.sin(a)]; }));
    const list = [
      ['rhombus', (cx, cy) => poly([[cx - S(0.16), cy], [cx, cy - S(0.085)], [cx + S(0.16), cy], [cx, cy + S(0.085)]]), 0.22, 0.18, 'a wide diamond'],
      ['rectangle', (cx, cy) => rect(cx, cy, S(0.44), S(0.13)), 0.22, 0.49, 'a long rectangle'],
      ['hexagon', (cx, cy) => regular(cx, cy, S(0.12), 6, 0), 0.22, 0.82, 'a hexagon'],
      ['circle', (cx, cy) => circle(cx, cy, S(0.23)), 0.73, 0.17, 'a circle'],
      ['triangle', (cx, cy) => poly([[cx, cy - S(0.1)], [cx + S(0.105), cy + S(0.085)], [cx - S(0.105), cy + S(0.085)]]), 0.73, 0.51, 'a triangle'],
      ['star', (cx, cy) => star(cx, cy, S(0.125)), 0.73, 0.85, 'a star'],
    ];
    KMPages[32] = {
      page: 32, numbers: [6, 7, 8, 9, 10], sheet: [1000, 860], label: 'six shapes with a dashed line down the middle',
      colors: ['yellow', 'red', 'orange', 'green', 'blue', 'purple', 'brown', 'black'],
      build(api) {
        list.forEach(([id, make, fx, fy, label]) => {
          const [cx, cy] = P(fx, fy);
          const sh = make(cx, cy);
          const b = boxOf(sh);
          const within = insideShape(sh);
          ['left', 'right'].forEach(side => {
            let d;
            if (sh.circle) { const r = sh.circle[2]; d = `M${cx} ${cy - r} A${r} ${r} 0 0 ${side === 'left' ? 0 : 1} ${cx} ${cy + r} Z`; }
            else d = 'M' + halfPoly(sh.points, cx, side).map(p => p.map(v => +v.toFixed(1)).join(' ')).join(' L') + ' Z';
            const hb = side === 'left' ? { x: b.x, y: b.y, w: cx - b.x, h: b.h } : { x: cx, y: b.y, w: b.x + b.w - cx, h: b.h };
            api.target(`${id}-${side}`, hb, {
              label: `the ${side} half of ${label}`, shape: d,
              near: p => within(p) && (side === 'left' ? p[0] < cx - 3 : p[0] > cx + 3),
              html: side === 'left' ? `<path d="${sh.d}" fill="#fffdf6" stroke="${INK}" stroke-width="3.5" stroke-linejoin="round"/>
                <path d="M${cx} ${b.y - 16} V${b.y + b.h + 16}" stroke="#7d746a" stroke-width="3" stroke-dasharray="10 8"/>` : '',
            });
          });
        });
      },
      key: { color: Object.fromEntries(list.flatMap(([id]) => [[`${id}-left`, 'yellow'], [`${id}-right`, 'red']])) },
    };
  }
})();

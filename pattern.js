/* Pattern blocks, in the book's six shapes and colors (Blackline Master 3): a yellow hexagon, a red
   trapezoid, a blue wide diamond, a tan narrow diamond, a green triangle and an orange square, all with
   sides of one length (the trapezoid's long side is two).

   Coordinates: a block is { kind, x, y, turn }. x and y are its center (the average of its corners) in units
   of one side, y pointing down; turn is in twelfths of a full turn, clockwise on screen. At turn 0 the
   hexagon is flat on top and bottom, the trapezoid has its long side at the bottom, the diamonds lie on a
   flat side and lean right, and the triangle points up.

   KM.PB          the shapes and their geometry: SHAPES, KINDS, SYM (turns that look the same), corners(kind,
                  place, unit), drawBlock(kind, unit, turn), designSvg(blocks, unit, options), settle, overlap,
                  inside, mirror(block) (across x = 0), same(a, b, reach), match(design, mine) (the best fit
                  of a design to her blocks, slid anywhere and turned as a whole), groups(blocks, reach).
   KM.PB.core     the moving parts every pattern block screen shares: a tray that never runs out, blocks she
                  drags out, turns with a tap (a twelfth of a turn) and drags back to put away; a block let go
                  near another's corner, or an outline's, settles edge to edge with it. core(scene, kit,
                  { tray, frame, anchors, after }) where frame() gives { origin: [px, py], unit, clamp, trayBox }.
                  Blocks are kept in units from origin, so they keep their places when the screen resizes.
   KM.patternTable(stage, kit, options) is the table on screen: a mat, papers on it, drawn guides, the tray
                  (right in landscape, below in portrait), Check and Count with me. See its comment below.
   KM.pageBlocks(context, options) puts blocks and a tray on a workbook page (pages 27, 28 and 30). */
(() => {
  const r3 = Math.sqrt(3);
  const polygon = points => {
    const cx = points.reduce((a, p) => a + p[0], 0) / points.length;
    const cy = points.reduce((a, p) => a + p[1], 0) / points.length;
    return points.map(([x, y]) => [x - cx, y - cy]);
  };
  const deg = d => d * Math.PI / 180;
  const SHAPES = {
    hexagon: { name: 'hexagon', color: '#e9c13b', edge: '#a8851a',
      corners: polygon(Array.from({ length: 6 }, (_, i) => [Math.cos(deg(60 * i)), Math.sin(deg(60 * i))])) },
    trapezoid: { name: 'trapezoid', color: '#d0533f', edge: '#8e3122', corners: polygon([[0, 0], [2, 0], [1.5, -r3 / 2], [0.5, -r3 / 2]]) },
    blue: { name: 'blue diamond', color: '#4b74b8', edge: '#2c4c80', corners: polygon([[0, 0], [1, 0], [1.5, -r3 / 2], [0.5, -r3 / 2]]) },
    triangle: { name: 'triangle', color: '#5f9e4d', edge: '#3b6a2e', corners: polygon([[0, 0], [1, 0], [0.5, -r3 / 2]]) },
    square: { name: 'square', color: '#e48a37', edge: '#a65c17', corners: polygon([[0, 0], [1, 0], [1, -1], [0, -1]]) },
    tan: { name: 'narrow diamond', color: '#dcc49a', edge: '#9c8257',
      corners: polygon([[0, 0], [1, 0], [1 + Math.cos(deg(30)), -Math.sin(deg(30))], [Math.cos(deg(30)), -Math.sin(deg(30))]]) },
  };
  const KINDS = ['hexagon', 'trapezoid', 'blue', 'triangle', 'square', 'tan'];
  // A block looks the same after this many twelfths of a turn.
  const SYM = { hexagon: 2, trapezoid: 12, blue: 6, triangle: 4, square: 3, tan: 6 };
  const mod = (a, n) => ((a % n) + n) % n;

  function corners(kind, { x, y, turn = 0 }, unit = 1) {
    const a = deg(turn * 30), c = Math.cos(a), s = Math.sin(a);
    return SHAPES[kind].corners.map(([px, py]) => [x + (px * c - py * s) * unit, y + (px * s + py * c) * unit]);
  }
  const pathOf = pts => 'M' + pts.map(p => p.map(v => v.toFixed(2)).join(' ')).join(' L') + ' Z';

  function drawBlock(kind, unit, turn = 0) {
    const shape = SHAPES[kind];
    const half = unit * 1.25;
    const pts = corners(kind, { x: half, y: half, turn }, unit);
    const inset = pts.map(([px, py]) => [half + (px - half) * 0.8, half + (py - half) * 0.8]);
    return `<svg viewBox="0 0 ${half * 2} ${half * 2}" aria-hidden="true">
      <path d="${pathOf(pts)}" fill="${shape.color}" stroke="${shape.edge}" stroke-width="${Math.max(1.5, unit * 0.035)}" stroke-linejoin="round"/>
      <path class="shine" d="${pathOf(inset)}" fill="none" stroke="#fff" stroke-opacity="0.28" stroke-width="${Math.max(1, unit * 0.02)}" stroke-linejoin="round"/>
    </svg>`;
  }

  // A drawn design: style 'design' (colored blocks), 'outline' (only the outer edge, pale inside), 'edges'
  // (every block's edges, pale inside, for page 30's given half) or 'faint' (the answer key's lines).
  function designSvg(blocks, unit, { origin = [0, 0], style = 'design', outline = false, className = '' } = {}) {
    if (outline) style = 'outline';
    const paths = blocks.map(b => pathOf(corners(b.kind, { x: origin[0] + b.x * unit, y: origin[1] + b.y * unit, turn: b.turn || 0 }, unit)));
    const line = Math.max(2.5, unit * 0.06);
    if (style === 'outline') {
      const all = paths.join(' ');
      return `<g class="pb-outline ${className}"><path d="${all}" fill="none" stroke="#5f5242" stroke-width="${line * 1.6}" stroke-linejoin="round"/>
        <path d="${all}" fill="#f6efe0" stroke="#f6efe0" stroke-width="0.8"/></g>`;
    }
    if (style === 'edges') {
      return `<g class="pb-edges ${className}">${paths.map(d => `<path d="${d}" fill="#f6efe0" stroke="#5f5242" stroke-width="${line * 0.7}" stroke-linejoin="round"/>`).join('')}</g>`;
    }
    if (style === 'faint') {
      return `<g class="pb-faint ${className}">${blocks.map((b, i) => `<path d="${paths[i]}" fill="${SHAPES[b.kind].color}" fill-opacity="0.22" stroke="${SHAPES[b.kind].edge}"
        stroke-opacity="0.55" stroke-width="${line * 0.5}" stroke-dasharray="${unit * 0.12} ${unit * 0.08}"/>`).join('')}</g>`;
    }
    return `<g class="pb-design ${className}">${blocks.map((b, i) => `<path d="${paths[i]}" fill="${SHAPES[b.kind].color}"
      stroke="${SHAPES[b.kind].edge}" stroke-width="${Math.max(1.5, unit * 0.035)}" stroke-linejoin="round"/>`).join('')}</g>`;
  }

  // Move a block so its nearest corner lands on the nearest anchor corner within reach.
  function settle(kind, place, unit, others, reach) {
    const mine = corners(kind, place, unit);
    let best = null;
    mine.forEach(([mx, my]) => others.forEach(([ox, oy]) => {
      const d = Math.hypot(mx - ox, my - oy);
      if (d < reach && (!best || d < best.d)) best = { d, dx: ox - mx, dy: oy - my };
    }));
    return best ? { ...place, x: place.x + best.dx, y: place.y + best.dy } : place;
  }

  function overlap(a, b) {
    const axes = poly => poly.map((p, i) => {
      const q = poly[(i + 1) % poly.length];
      const len = Math.hypot(q[0] - p[0], q[1] - p[1]);
      return [-(q[1] - p[1]) / len, (q[0] - p[0]) / len];
    });
    for (const axis of [...axes(a), ...axes(b)]) {
      const pa = a.map(p => p[0] * axis[0] + p[1] * axis[1]);
      const pb = b.map(p => p[0] * axis[0] + p[1] * axis[1]);
      if (Math.max(...pa) <= Math.min(...pb) + 0.02 || Math.max(...pb) <= Math.min(...pa) + 0.02) return false;
    }
    return true;
  }

  function inside(poly, [x, y]) {
    let inn = false;
    for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
      const [xi, yi] = poly[i], [xj, yj] = poly[j];
      if ((yi > y) !== (yj > y) && x < (xj - xi) * (y - yi) / (yj - yi) + xi) inn = !inn;
    }
    return inn;
  }

  // The mirror image across x = 0. Shapes that are symmetric about an upright line just turn back; the
  // diamonds lean the other way.
  function mirror(b) {
    const turn = b.kind === 'blue' ? mod(2 - b.turn, 6) : b.kind === 'tan' ? mod(1 - b.turn, 6) : mod(-b.turn, SYM[b.kind]);
    return { ...b, x: -b.x, turn };
  }
  const same = (a, b, reach = 0.2) => a.kind === b.kind && Math.hypot(a.x - b.x, a.y - b.y) < reach && mod(a.turn - b.turn, SYM[a.kind]) === 0;

  // The best fit of a design (blocks in units) to her blocks: the design may slide anywhere and turn as a
  // whole. Returns { matched: [her blocks], missing: [design blocks], extra: [her blocks] }.
  function match(design, mine, { reach = 0.25, turns = true } = {}) {
    let best = { count: -1 };
    design.forEach(d0 => mine.forEach(h0 => {
      if (h0.kind !== d0.kind) return;
      for (let r = 0; r < (turns ? 12 : 1); r += 1) {
        const a = deg(r * 30), c = Math.cos(a), s = Math.sin(a);
        const moved = design.map(d => {
          const dx = d.x - d0.x, dy = d.y - d0.y;
          return { ...d, x: h0.x + dx * c - dy * s, y: h0.y + dx * s + dy * c, turn: mod(d.turn + r, 12), from: d };
        });
        if (moved.length && mod(moved[design.indexOf(d0)].turn - h0.turn, SYM[d0.kind])) continue;
        const used = new Set();
        const pairs = [];
        moved.forEach(m => {
          const h = mine.find(b => !used.has(b) && same(m, b, reach));
          if (h) { used.add(h); pairs.push([m.from, h]); }
        });
        if (pairs.length > best.count) best = { count: pairs.length, pairs };
      }
    }));
    const pairs = best.pairs || [];
    return { matched: pairs.map(p => p[1]), missing: design.filter(d => !pairs.some(p => p[0] === d)), extra: mine.filter(b => !pairs.some(p => p[1] === b)) };
  }

  // Groups of same-kind blocks that touch or sit close together (within reach units, center to center).
  function groups(blocks, reach = 2.4) {
    const left = blocks.slice();
    const out = [];
    while (left.length) {
      const group = [left.shift()];
      for (let i = 0; i < group.length; i += 1) {
        for (let j = left.length - 1; j >= 0; j -= 1) {
          if (left[j].kind === group[i].kind && Math.hypot(left[j].x - group[i].x, left[j].y - group[i].y) < reach) group.push(...left.splice(j, 1));
        }
      }
      out.push(group);
    }
    return out;
  }

  // How much of a list of shapes (blocks in units) her blocks cover, and whether any of hers hangs outside.
  function coverage(shapeBlocks, mine) {
    const shapes = shapeBlocks.map(g => corners(g.kind, g));
    const hers = mine.map(b => corners(b.kind, b));
    let total = 0, hit = 0;
    const gaps = [];
    shapes.forEach(poly => {
      const xs = poly.map(p => p[0]), ys = poly.map(p => p[1]);
      for (let x = Math.min(...xs) + 0.06; x <= Math.max(...xs); x += 0.12) {
        for (let y = Math.min(...ys) + 0.06; y <= Math.max(...ys); y += 0.12) {
          if (!inside(poly, [x, y])) continue;
          total += 1;
          if (hers.some(m => inside(m, [x, y]))) hit += 1; else gaps.push([x, y]);
        }
      }
    });
    const outside = mine.filter((b, i) => {
      // A block hangs out if a point well inside it is in no shape.
      const poly = hers[i];
      return poly.some(p => {
        const q = [b.x + (p[0] - b.x) * 0.8, b.y + (p[1] - b.y) * 0.8];
        return !shapes.some(s => inside(s, q));
      });
    });
    const touched = mine.filter(b => shapes.some(s => inside(s, [b.x, b.y])));
    return { covered: total ? hit / total : 0, gaps, outside, touched, full: total > 0 && hit / total > 0.97 && !outside.length };
  }

  KM.PB = { SHAPES, KINDS, SYM, corners, pathOf, drawBlock, designSvg, settle, overlap, inside, mirror, same, match, groups, coverage };

  /* The moving parts. scene: the positioned element the blocks live in. tray: an element she drags blocks
     out of (the sources are drawn inside it). frame() → { origin: [px, py] (scene pixels of unit 0, 0),
     unit (pixels per side), clamp: box blocks stay inside, trayBox: box in scene pixels where a block is
     put away }. anchors() → extra corners in units that blocks settle onto (outlines). after(change) is
     called after each change. */
  KM.PB.core = function core(scene, kit, { tray, frame, kinds = KINDS, anchors = () => [], after = () => {}, turnable = true, trayUnit }) {
    const blocks = [];
    let f = frame();
    const px = b => ({ x: f.origin[0] + b.x * f.unit, y: f.origin[1] + b.y * f.unit });
    function place(b) {
      const size = f.unit * 2.5;
      const key = `${b.kind}:${b.turn}:${f.unit.toFixed(2)}`;
      if (b.drawn !== key) { b.el.innerHTML = drawBlock(b.kind, f.unit, b.turn); b.drawn = key; }
      const p = px(b);
      Object.assign(b.el.style, { left: p.x - size / 2 + 'px', top: p.y - size / 2 + 'px', width: size + 'px', height: size + 'px' });
    }
    function add(kind, at, { locked = false, tag = null } = {}) {
      const el = document.createElement('div');
      el.className = 'pb-block' + (locked ? ' locked' : '');
      el.dataset.kind = kind;
      el.setAttribute('role', 'img');
      el.setAttribute('aria-label', `${SHAPES[kind].name} block`);
      const b = { kind, x: at.x, y: at.y, turn: mod(at.turn || 0, 12), el, locked, tag };
      blocks.push(b);
      scene.append(el);
      place(b);
      if (!locked) el.addEventListener('pointerdown', event => { event.stopPropagation(); startDrag(b, event, el); });
      return b;
    }
    function remove(b) {
      const i = blocks.indexOf(b);
      if (i >= 0) blocks.splice(i, 1);
      b.el.remove();
    }
    function drawTray() {
      tray.querySelectorAll('.pb-source').forEach(s => s.remove());
      const w = tray.clientWidth, h = tray.clientHeight;
      if (!w || !h) return;
      const tall = h > w;
      const step = (tall ? h : w) / kinds.length;
      const u = Math.min(trayUnit ? trayUnit(f.unit) : f.unit * 0.82, step / 2.4, (tall ? w : h) / 2.3);
      kinds.forEach((kind, i) => {
        const slot = document.createElement('div');
        slot.className = 'pb-source';
        slot.dataset.kind = kind;
        slot.setAttribute('role', 'button');
        slot.setAttribute('aria-label', `${SHAPES[kind].name} block`);
        slot.innerHTML = drawBlock(kind, u);
        const size = u * 2.5;
        const at = tall ? { x: w / 2, y: step * (i + 0.5) } : { x: step * (i + 0.5), y: h / 2 };
        Object.assign(slot.style, { left: at.x - size / 2 + 'px', top: at.y - size / 2 + 'px', width: size + 'px', height: size + 'px' });
        slot.addEventListener('pointerdown', event => {
          if (scene.kmPointer && scene.kmPointer !== event.pointerId) return;
          const s = scene.getBoundingClientRect();
          const b = add(kind, { x: (event.clientX - s.left - f.origin[0]) / f.unit, y: (event.clientY - s.top - f.origin[1]) / f.unit, turn: 0 });
          b.fresh = true;
          startDrag(b, event, slot);
        });
        tray.append(slot);
      });
    }
    function anchorCorners(except) {
      return [...blocks.filter(b => b !== except).flatMap(b => corners(b.kind, b)), ...anchors()];
    }
    function startDrag(b, event, target) {
      if (scene.kmPointer && scene.kmPointer !== event.pointerId) return;
      event.preventDefault();
      kit.sound.unlock();
      KM.clearReveal(scene);
      scene.kmPointer = event.pointerId;
      // Bring the block to the top first: moving it in the page would drop a pointer capture taken before.
      if (scene.lastElementChild !== b.el) scene.append(b.el);
      try { target.setPointerCapture(event.pointerId); } catch { /* Synthetic pointers. */ }
      const s0 = scene.getBoundingClientRect();
      const toUnits = e => [(e.clientX - s0.left - f.origin[0]) / f.unit, (e.clientY - s0.top - f.origin[1]) / f.unit];
      const p0 = toUnits(event);
      const grab = [p0[0] - b.x, p0[1] - b.y];
      const start = { x: event.clientX, y: event.clientY };
      let moved = false;
      b.el.classList.add('dragging');
      after({ type: 'pick', block: b });
      const follow = move => {
        if (move.pointerId !== event.pointerId) return;
        if (Math.hypot(move.clientX - start.x, move.clientY - start.y) > 6) moved = true;
        const p = toUnits(move);
        b.x = p[0] - grab[0];
        b.y = p[1] - grab[1];
        place(b);
      };
      const release = up => {
        if (up.pointerId !== event.pointerId) return;
        target.removeEventListener('pointermove', follow);
        target.removeEventListener('pointerup', release);
        target.removeEventListener('pointercancel', release);
        b.el.classList.remove('dragging');
        scene.kmPointer = null;
        const p = px(b), t = f.trayBox, m = f.clamp;
        const inTray = t && p.x > t.x && p.x < t.x + t.w && p.y > t.y && p.y < t.y + t.h;
        const fresh = b.fresh;
        b.fresh = false;
        if (inTray || (fresh && !moved)) {
          remove(b);
          kit.log({ event: 'put-away', kind: b.kind });
          after({ type: 'remove', block: b });
          return;
        }
        if (!moved) {
          if (turnable) {
            b.turn = mod(b.turn + 1, 12);
            place(b);
            kit.sound.tap();
            kit.log({ event: 'turned', kind: b.kind, turn: b.turn });
            after({ type: 'turn', block: b });
          }
          return;
        }
        const margin = 0.4;
        b.x = Math.min((m.x + m.w - f.origin[0]) / f.unit - margin, Math.max((m.x - f.origin[0]) / f.unit + margin, b.x));
        b.y = Math.min((m.y + m.h - f.origin[1]) / f.unit - margin, Math.max((m.y - f.origin[1]) / f.unit + margin, b.y));
        Object.assign(b, settle(b.kind, b, 1, anchorCorners(b), 0.45));
        place(b);
        kit.sound.tap();
        kit.log({ event: 'placed', kind: b.kind, x: +b.x.toFixed(3), y: +b.y.toFixed(3), turn: b.turn });
        after({ type: 'place', block: b });
      };
      target.addEventListener('pointermove', follow);
      target.addEventListener('pointerup', release);
      target.addEventListener('pointercancel', release);
    }
    return {
      blocks, add, remove, place,
      get unit() { return f.unit; },
      get origin() { return f.origin; },
      layout() { f = frame(); blocks.forEach(place); drawTray(); },
      clear(all = false) { blocks.slice().forEach(b => { if (all || !b.locked) remove(b); }); },
      // Scene pixels of a point in units, and the screen point for the test.
      toScene: (x, y) => ({ x: f.origin[0] + x * f.unit, y: f.origin[1] + y * f.unit }),
      screen(x, y) { const s = scene.getBoundingClientRect(); return { x: s.left + f.origin[0] + x * f.unit, y: s.top + f.origin[1] + y * f.unit }; },
      state: () => blocks.map(b => ({ kind: b.kind, x: +b.x.toFixed(3), y: +b.y.toFixed(3), turn: b.turn, locked: b.locked, tag: b.tag })),
    };
  };

  /* The pattern block table.
     options:
       kinds      the tray's blocks (default all six)
       need(wide) → { w, h } the units the board must hold; the board is centered on the mat
       papers(wide) → [{ id, x, y, w, h, className, html }] sheets of paper on the board, in units
       guides(api) → [{ blocks, origin: [x, y] in board units, style, className }] drawn on the board
       count      adds Count with me; count(api) → the elements to light, in order
       check(api) → Check's groups for KM.reveal
       after(api, change) after each change
     Returns { api } with api = core's plus scene, papers, redraw(), boxOf(blocks), reveal(groups). */
  KM.patternTable = function patternTable(stage, kit, options) {
    const { kinds = KINDS, check, count } = options;
    const scene = KM.makeScene(stage, 'pattern-table ' + (options.className || ''));
    const mat = KM.surface(scene, 'pb-mat');
    const paperLayer = document.createElement('div');
    paperLayer.className = 'pb-papers';
    scene.append(paperLayer);
    const guideLayer = document.createElementNS(KM.SVG, 'svg');
    guideLayer.classList.add('pb-guide');
    guideLayer.setAttribute('aria-hidden', 'true');
    scene.append(guideLayer);
    const tray = KM.surface(scene, 'pb-tray');
    const buttons = [];
    const countButton = count ? KM.countButton() : null;
    if (countButton) buttons.push(countButton);
    const checkButton = KM.checkButton();
    buttons.push(checkButton);
    const row = KM.buttonRow(scene, buttons);
    let zones = { mat: { x: 0, y: 0, w: 100, h: 100 }, tray: { x: 0, y: 0, w: 10, h: 10 } };
    let unit = 40, origin = [0, 0], wide = true;
    const papers = {};

    function measure() {
      const w = scene.clientWidth, h = scene.clientHeight - row.offsetHeight - 14;
      wide = w > h * 1.05;
      const need = options.need ? options.need(wide) : { w: 9, h: 6 };
      // The tray takes about 2.6 units beside or below the mat.
      const trayU = 2.7;
      unit = wide ? Math.min((w - 12) / (need.w + trayU + 0.4), h / (need.h + 0.4), 66) : Math.min(w / (need.w + 0.4), (h - 12) / (need.h + trayU + 0.4), 66);
      const trayRoom = trayU * unit;
      zones = wide
        ? { mat: { x: 0, y: 0, w: w - trayRoom - 12, h }, tray: { x: w - trayRoom, y: 0, w: trayRoom, h } }
        : { mat: { x: 0, y: 0, w, h: h - trayRoom - 12 }, tray: { x: 0, y: h - trayRoom, w, h: trayRoom } };
      origin = [zones.mat.x + (zones.mat.w - need.w * unit) / 2, zones.mat.y + (zones.mat.h - need.h * unit) / 2];
      return { origin, unit, clamp: zones.mat, trayBox: zones.tray };
    }
    let api = null;
    const core = KM.PB.core(scene, kit, {
      tray, kinds, frame: measure, anchors: () => (options.anchors ? options.anchors(api) : []),
      after: change => { options.after?.(api, change); },
    });

    function redraw() {
      paperLayer.replaceChildren();
      Object.keys(papers).forEach(k => delete papers[k]);
      (options.papers ? options.papers(wide) : []).forEach(p => {
        const div = document.createElement('div');
        div.className = 'pb-paper ' + (p.className || '');
        div.dataset.id = p.id;
        div.innerHTML = p.html || '';
        const s = core.toScene(p.x, p.y);
        KM.fit(div, { x: s.x, y: s.y, w: p.w * unit, h: p.h * unit });
        paperLayer.append(div);
        papers[p.id] = { ...p, el: div };
      });
      const W = scene.clientWidth, H = scene.clientHeight;
      Object.assign(guideLayer.style, { left: '0px', top: '0px', width: W + 'px', height: H + 'px' });
      guideLayer.setAttribute('viewBox', `0 0 ${W} ${H}`);
      guideLayer.replaceChildren();
      (options.guides ? options.guides(api) : []).forEach(g => {
        const o = core.toScene(...(g.origin || [0, 0]));
        guideLayer.insertAdjacentHTML('beforeend', g.html ? g.html(o, unit) : designSvg(g.blocks, unit, { origin: [o.x, o.y], style: g.style, className: g.className }));
      });
    }
    function layout() {
      measure();
      KM.fit(mat, zones.mat);
      KM.fit(tray, zones.tray);
      core.layout();
      redraw();
      options.layout?.(api);
    }
    // A box in scene pixels around blocks given in units.
    function boxOf(list) {
      const pts = list.flatMap(b => corners(b.kind, b)).map(([x, y]) => core.toScene(x, y));
      if (!pts.length) return null;
      const xs = pts.map(p => p.x), ys = pts.map(p => p.y);
      return { x: Math.min(...xs), y: Math.min(...ys), w: Math.max(...xs) - Math.min(...xs), h: Math.max(...ys) - Math.min(...ys) };
    }
    checkButton.addEventListener('click', () => {
      kit.sound.unlock();
      KM.reveal(scene, check ? check(api) : [], kit);
      kit.sound.tap();
    });
    countButton?.addEventListener('click', async () => {
      kit.sound.unlock();
      KM.clearReveal(scene);
      const items = count(api) || [];
      if (items.length) await kit.countAlong(scene, items);
    });
    api = Object.assign(Object.create(core), {
      scene, papers, guideLayer, redraw, boxOf, relayout: layout,
      get zones() { return zones; },
      get wide() { return wide; },
      get unitPx() { return unit; },
      // Board units of a point in scene pixels.
      units: (x, y) => [(x - origin[0]) / unit, (y - origin[1]) / unit],
    });
    const observer = KM.watchSize(scene, layout);
    layout();
    return { api, destroy() { kit.countAlong.cancel?.(); observer.disconnect(); scene.remove(); } };
  };

  /* Blocks on a workbook page: the tray sits under the sheet, and blocks lie on the sheet in its own units
     (sheet pixels / unit). ctx is page.extend's context. options: { unit (sheet pixels per side), anchors()
     → outline corners in those units, check(core, layer) draws Check's marks in the sheet's key layer }. Returns the page extension: Erase takes back her last block, Again
     clears them, and the page draws no pencil lines. */
  KM.pageBlocks = function pageBlocks(ctx, { unit, check, anchors = () => [] }) {
    const { scene, svg, kit } = ctx;
    const tray = document.createElement('div');
    tray.className = 'pb-tray page-tray';
    ctx.insert(tray);
    const keyLayer = document.createElementNS(KM.SVG, 'g');
    keyLayer.setAttribute('class', 'pb-key');
    ctx.keyLayer.after(keyLayer);
    const order = [];
    function frame() {
      const s = scene.getBoundingClientRect(), v = svg.getBoundingClientRect();
      const vb = svg.viewBox.baseVal;
      const scale = Math.min(v.width / vb.width, v.height / vb.height) || 1;
      // The sheet is drawn centered in the svg box (preserveAspectRatio meet).
      const ox = v.left - s.left + (v.width - vb.width * scale) / 2, oy = v.top - s.top + (v.height - vb.height * scale) / 2;
      const t = tray.getBoundingClientRect();
      return { origin: [ox, oy], unit: unit * scale, clamp: { x: ox, y: oy, w: vb.width * scale, h: vb.height * scale },
        trayBox: { x: t.left - s.left, y: t.top - s.top - 8, w: t.width, h: t.height + 8 } };
    }
    const core = KM.PB.core(scene, kit, {
      tray, frame, anchors,
      after: change => {
        if (change.type === 'place' && !order.includes(change.block)) order.push(change.block);
        if (change.type === 'remove') order.splice(order.indexOf(change.block) >>> 0, 1);
        keyLayer.replaceChildren();
      },
    });
    const visible = () => !!svg.getBoundingClientRect().width && getComputedStyle(ctx.practiceHalf).display !== 'none' && !ctx.practiceHalf.hidden;
    function layout() {
      const on = visible();
      tray.hidden = false;
      core.blocks.forEach(b => { b.el.hidden = !on; });
      if (on) core.layout();
    }
    return {
      core,
      height: () => (visible() ? tray.offsetHeight + 8 : 0),
      layout,
      erase() {
        const last = order.pop() || core.blocks[core.blocks.length - 1];
        if (!last) return false;
        core.remove(last);
        kit.sound.tap();
        kit.log({ event: 'erase-block', kind: last.kind });
        return true;
      },
      check(on) { keyLayer.replaceChildren(); if (on) check?.(core, keyLayer); else KM.clearReveal(scene); },
      again() { core.clear(); order.length = 0; keyLayer.replaceChildren(); KM.clearReveal(scene); },
      noInk: true,
      destroy() { core.clear(true); },
    };
  };
})();

/* Fill an outline (7.3c, 7.4b): a paper with one block on it. Trace around draws its outline in pencil;
   she drags the block back to the tray and fills the outline with other blocks. Slide off moves the
   blocks in the outline, in their shape and at a smaller size, to the next place in a row along the top
   of the mat, and the outline is empty again. Check rings the outline when it's covered with nothing
   sticking out (gaps show faintly otherwise); with counts, it also shows each slid-off design's number of
   blocks, and Count with me counts the design she taps (or the last one).
   KM.fillOutline(stage, kit, { block: { kind, x, y, turn }, counts }) → the part's handle. */
(() => {
  const PB = KM.PB;
  KM.fillOutline = function fillOutline(stage, kit, { block, counts = false }) {
    const NEED = { w: 7, h: 6.4 };
    // The paper sits below the row of slid-off designs; the outline at its middle.
    const paper = { x: 1.2, y: 2.2, w: 4.6, h: 4.1 };
    const center = [paper.x + paper.w / 2, paper.y + paper.h / 2];
    const shape = [{ ...block, x: block.x + center[0], y: block.y + center[1], turn: block.turn || 0 }];
    let traced = false, drawing = false;
    let designs = [];
    let chosen = null;
    let table = null;
    const slidLayer = document.createElement('div');
    slidLayer.className = 'pb-slid-row';
    const outlineD = unit => shape.map(b => PB.pathOf(PB.corners(b.kind, b, 1).map(([x, y]) => { const p = table.api.toScene(x, y); return [p.x, p.y]; }))).join(' ');
    // A design's blocks relative to its own middle.
    function drawSlid() {
      slidLayer.replaceChildren();
      const api = table.api;
      const small = 0.3;
      designs.forEach((design, i) => {
        const slot = { x: 0.1 + (i % 5) * 1.37, y: Math.floor(i / 5) * 1.05, w: 1.3, h: 0.98 };
        const u = api.unitPx * small;
        const div = document.createElement('div');
        div.className = 'pb-slid' + (design === chosen ? ' chosen' : '');
        div.setAttribute('role', 'button');
        div.setAttribute('aria-label', `a design of ${design.blocks.length} blocks`);
        const W = slot.w * api.unitPx, H = slot.h * api.unitPx;
        div.innerHTML = `<svg viewBox="0 0 ${W} ${H}" aria-hidden="true">${PB.designSvg(design.blocks, u, { origin: [W / 2, H / 2] })}</svg>`;
        const at = api.toScene(slot.x, slot.y);
        KM.fit(div, { x: at.x, y: at.y, w: W, h: H });
        div.addEventListener('click', () => {
          chosen = design;
          slidLayer.querySelectorAll('.pb-slid').forEach(d => d.classList.toggle('chosen', d === div));
          kit.sound.tap();
          kit.log({ event: 'design-chosen', blocks: design.blocks.length });
        });
        design.el = div;
        slidLayer.append(div);
      });
    }
    table = KM.patternTable(stage, kit, {
      className: 'fill-outline',
      need: () => NEED,
      papers: () => [{ id: 'paper', ...paper, className: 'pb-sheet' }],
      guides: () => (traced && !drawing ? [{ html: () => `<path class="traced-outline" d="${outlineD()}"/>` }] : []),
      anchors: () => (traced ? shape.flatMap(b => PB.corners(b.kind, b)) : []),
      layout: () => { table && drawSlid(); },
      after: () => { table.api.guideLayer.querySelectorAll('.pb-gap').forEach(g => g.remove()); },
      count: counts ? () => {
        const design = chosen || designs[designs.length - 1];
        return design ? [...design.el.querySelectorAll('path')] : [];
      } : null,
      check: api => {
        const mine = api.blocks.map(b => ({ kind: b.kind, x: b.x, y: b.y, turn: b.turn }));
        const near = mine.filter(b => shape.some(g => PB.overlap(PB.corners(b.kind, b), PB.corners(g.kind, g))));
        const cov = PB.coverage(shape, near);
        const groups = [];
        if (cov.full) groups.push({ box: api.boxOf(shape), n: near.length, tone: 0 });
        else if (near.length) {
          api.guideLayer.insertAdjacentHTML('beforeend', cov.gaps.filter((_, i) => i % 2 === 0)
            .map(([x, y]) => { const p = api.toScene(x, y); return `<circle class="pb-gap" cx="${p.x}" cy="${p.y}" r="${api.unitPx * 0.05}"/>`; }).join(''));
        }
        if (counts) designs.forEach((d, i) => groups.push({ els: [d.el], n: d.blocks.length, tone: (i + 1) % 2 }));
        kit.log({ event: 'outline-check', full: cov.full, covered: +cov.covered.toFixed(2), designs: designs.map(d => d.blocks.length) });
        return groups;
      },
    });
    const api = table.api;
    api.scene.insertBefore(slidLayer, api.guideLayer.nextSibling);
    function build() {
      api.clear(true);
      designs = [];
      chosen = null;
      traced = false;
      api.add(shape[0].kind, shape[0]);
      api.redraw();
      drawSlid();
      KM.clearReveal(api.scene);
    }
    function traceAround() {
      if (drawing) return;
      kit.sound.unlock();
      traced = true;
      drawing = true;
      api.redraw();
      KM.pencilAround(api.guideLayer, outlineD(), kit);
      setTimeout(() => { drawing = false; }, 2700 / kit.drawPace());
      kit.log({ event: 'trace-around' });
    }
    function slideOff() {
      const inOutline = api.blocks.filter(b => shape.some(g => PB.inside(PB.corners(g.kind, g), [b.x, b.y])));
      if (!inOutline.length) return;
      const cx = inOutline.reduce((a, b) => a + b.x, 0) / inOutline.length, cy = inOutline.reduce((a, b) => a + b.y, 0) / inOutline.length;
      // Keep the design's shape: its blocks relative to the outline's middle.
      const mid = shape[0];
      designs.push({ blocks: inOutline.map(b => ({ kind: b.kind, x: b.x - mid.x, y: b.y - mid.y, turn: b.turn })) });
      inOutline.forEach(b => api.remove(b));
      chosen = null;
      drawSlid();
      KM.clearReveal(api.scene);
      kit.sound.tap();
      kit.log({ event: 'slid-off', blocks: inOutline.length, center: [+cx.toFixed(2), +cy.toFixed(2)], designs: designs.length });
    }
    build();
    return {
      setAmount() {},
      again: build,
      action(id) {
        if (id === 'trace') traceAround();
        if (id === 'slide') slideOff();
      },
      destroy: table.destroy,
      api,
      shape,
      get designs() { return designs.map(d => d.blocks.length); },
      get traced() { return traced; },
    };
  };
})();

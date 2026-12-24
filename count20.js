/* Counting up to 20 things (Unit 6, Week 18; open to later units): blocks that move from pile to pile,
   blocks glued to the mat, the adult's silly counts, and counting out a given number into a place.
   Count with me lights each thing in turn, along the path a careful counter takes; the total goes in the
   panel (kit.roundNote), since teen numerals don't appear on the play area until 20.1.

   KM.c20.order(els, how)            els in counting order: 'reading' (rows from the top left), 'ring' (from the
                                     top, clockwise round their middle) or 'given' (as they are)
   KM.c20.ringSpots(n), KM.c20.gridSpots(cols, rows)   spots as fractions of a square box
   KM.c20.note(kit, n, noun)         the total after Count with me, in the panel ("Count with me: 15 blocks.")
   KM.c20.jumble(n, rand)            a careless path over n glued things: some skipped, some counted twice, and it
                                     stops before all are counted (at least two of each)

   KM.pileMat(stage, kit, { drag, noun }) two linen mats: a loose pile of blocks on the left and an empty place
     for the new pile on the right. drag: she drags blocks across, one at a time (18.2c); otherwise only the
     animations move them (18.2b). Handle: setAmount(n), again(), silly('wrong' | 'two') (a block slides over
     about once a beat; 'two' moves two touching blocks together about every third slide; the adult says the
     numbers), count() (Count with me: with drag, lights the new pile, then what is left; without, moves the
     blocks over one per beat, lighting each), counts() → [left, right], blockPoint(zone, i), zonePoint(zone).

   KM.gluedMat(stage, kit, { shows, show, silly }) blocks glued to a mat. A touch makes a block glow for half
     a second (nothing else moves). shows: { name: { spots(n, w, h, rand, size) → [{fx, fy}], order: 'reading' |
     'ring', n (a fixed number), square (a square mat), size(n, w, h) } }. silly: Silly count is an action.
     Handle: setAmount(n), setting('show', name), action('silly'), silly() (the jumbled path, lit one by one),
     count() (Count with me along the show's order), blocks, blockPoint(i), order() (the counting order).

   KM.c20.heap(k, box, size, { spacing, squash })  k spots [{x, y, w, h}] in a honeycomb inside box's ellipse,
                                     from the middle out (cookies on a plate); a second layer over the gaps
   KM.c20.pile(k, box, w, h, { across, up })  k spots for a pile on the ground: overlapping rows from the
                                     bottom, each narrower, then a second layer a little higher (shoes, pebbles)

   KM.countOut(stage, kit, { className, rounds, layout, actions }) counting out into a place: things in a
     source (a jar, a floor, a shelf) and a target (a plate, a pile, a box) that glows softly. She drags things
     one at a time into the target, and can drag them back out. rounds(i) → { id, total, want, noun, note (the
     panel's line for the round), make(i) → element, backdrop / source / target / front (html: the scene behind,
     the source's patch, the target's picture, a piece drawn over what is in the target such as a box's front),
     dims { source: [w, h], target: [w, h] } (a thing's size in each place, times size; .as-source and
     .as-target children show in each), spots(k, box, size) → [{fx, fy}] (where things wait in the source),
     settle (what is left takes the lowest spots), stack(k, box, size) → [{x, y, w, h}] (where each thing sits
     in the target, in the order it came) }. layout(w, h, spec) → { backdrop, sourceArt, source, targetArt,
     target, size } in scene pixels. actions: { id: (handle, kit) => … } for the panel's buttons. Handle:
     setAmount(i), again(), action(id), count() (Count with me over the target, in the order she put them in;
     the total goes in the panel after the round's note), empty() (the target's things go back to the source),
     inTarget(), things, spec, boxes, sourcePoint(i), targetPoint(), targetThing(i), fill(k) (for the tests). */
(() => {
  const wait = ms => new Promise(done => setTimeout(done, ms));

  // --- Shared helpers ---
  function order(els, how = 'reading') {
    if (how === 'given') return els.slice();
    const at = els.map(el => { const r = el.getBoundingClientRect(); return { el, x: r.left + r.width / 2, y: r.top + r.height / 2, h: r.height }; });
    if (how === 'ring') {
      const cx = at.reduce((s, p) => s + p.x, 0) / at.length, cy = at.reduce((s, p) => s + p.y, 0) / at.length;
      const angle = p => { const a = Math.atan2(p.x - cx, cy - p.y); return a < -0.1 ? a + Math.PI * 2 : a; };
      return at.sort((a, b) => angle(a) - angle(b)).map(p => p.el);
    }
    // Reading order: rows from the top, each from the left. Things within most of a block's height share a row.
    const sorted = at.sort((a, b) => a.y - b.y);
    const rows = [];
    sorted.forEach(p => {
      const row = rows.find(r => Math.abs(r.y - p.y) < p.h * 0.7);
      if (row) row.items.push(p); else rows.push({ y: p.y, items: [p] });
    });
    return rows.flatMap(r => r.items.sort((a, b) => a.x - b.x).map(p => p.el));
  }
  const ringSpots = n => Array.from({ length: n }, (_, i) => {
    const a = (i / n) * Math.PI * 2;
    return { fx: 0.5 + Math.sin(a) * 0.4, fy: 0.5 - Math.cos(a) * 0.4 };
  });
  const gridSpots = (cols, rows) => Array.from({ length: cols * rows }, (_, i) => ({ fx: (i % cols + 0.5) / cols, fy: (Math.floor(i / cols) + 0.5) / rows }));
  const note = (kit, n, noun) => kit.roundNote(`Count with me: ${n} ${n === 1 ? noun.replace(/s$/, '') : noun}.`);
  // A careless path: visit most things in a jumbled order, go back to two already counted, and stop early.
  function jumble(n, rand) {
    const shuffled = KM.shuffle(Array.from({ length: n }, (_, i) => i), rand);
    const skip = Math.max(2, Math.round(n * 0.2));
    const visit = shuffled.slice(0, Math.max(4, n - skip));
    const path = visit.slice();
    // Two different blocks counted again, each a few steps after the first time.
    const i1 = Math.floor(visit.length * 0.2), i2 = Math.floor(visit.length * 0.55);
    path.splice(Math.min(path.length, i2 + 3), 0, visit[i2]);
    path.splice(Math.min(path.length, i1 + 3), 0, visit[i1]);
    return path;
  }
  KM.c20 = { order, ringSpots, gridSpots, note, jumble };

  // Light items one by one along a list (repeats allowed): the silly counts' animation.
  async function lightPath(scene, kit, items, run) {
    const pace = kit.pace();
    scene.classList.add('counting');
    items.forEach(el => el.classList.remove('lit', 'now'));
    for (let i = 0; i < items.length; i += 1) {
      if (run.id !== run.ref.current) return false;
      items.forEach(el => el.classList.remove('now'));
      const el = items[i];
      el.classList.remove('lit');
      void el.offsetWidth;
      el.classList.add('lit', 'now');
      kit.sound.tap();
      kit.log({ event: 'silly-lit', index: i, label: el.getAttribute('aria-label') });
      await wait(pace);
    }
    if (run.id !== run.ref.current) return false;
    items.forEach(el => el.classList.remove('now'));
    await wait(pace * 1.6);
    if (run.id !== run.ref.current) return false;
    items.forEach(el => el.classList.remove('lit'));
    scene.classList.remove('counting');
    return true;
  }
  const runner = () => ({ id: 0, current: 0, next() { this.current += 1; return { id: this.current, ref: this }; } });

  // --- Two piles on linen mats ---
  KM.pileMat = function pileMat(stage, kit, { drag = false, noun = 'blocks' } = {}) {
    const scene = KM.makeScene(stage, `pile-mat${drag ? ' can-drag' : ''}`);
    const area = KM.board(scene);
    const mats = ['left', 'right'].map(side => KM.surface(scene, `mini-mat pile-place ${side}`));
    const count = KM.countButton();
    const row = KM.buttonRow(scene, [count]);
    let n = 15, blocks = [], size = 50, deals = 0, seq = 0;
    const runs = runner();
    let leftSpots = [], rightSpots = [];

    function layout() {
      const w = scene.clientWidth, h = scene.clientHeight - row.offsetHeight - 16;
      const wide = w >= h * 0.9;
      const gap = Math.max(12, Math.min(w, h) * 0.04);
      const boxes = wide
        ? [{ x: 0, y: 0, w: (w - gap) / 2, h }, { x: (w + gap) / 2, y: 0, w: (w - gap) / 2, h }]
        : [{ x: 0, y: 0, w, h: (h - gap) / 2 }, { x: 0, y: (h + gap) / 2, w, h: (h - gap) / 2 }];
      boxes.forEach((b, i) => KM.fit(mats[i], b));
      const inset = b => ({ x: b.x + 14, y: b.y + 14, w: b.w - 28, h: b.h - 28 });
      area.zones.left = inset(boxes[0]);
      area.zones.right = inset(boxes[1]);
      const z = area.zones.left;
      size = Math.max(30, Math.min(72, Math.sqrt(z.w * z.h / 20 / 2.2)));
      area.relayout();
    }
    // Loose piles: spots close together near the middle of each mat, the same each time for the same deal.
    function pileSpots(zone, k, seed) {
      const z = area.zones[zone];
      const spread = { w: Math.min(z.w, size * 7.2), h: Math.min(z.h, size * 6) };
      const spots = KM.scatter(k, spread.w, spread.h, size, KM.seeded(seed), size * 1.08);
      return spots.map(s => ({ fx: (z.w - spread.w) / 2 / z.w + s.fx * spread.w / z.w, fy: (z.h - spread.h) / 2 / z.h + s.fy * spread.h / z.h }));
    }
    const sizeFn = () => ({ w: size, h: size });
    function build(value) {
      n = value ?? n;
      runs.next();
      scene.classList.remove('counting', 'all-lit');
      KM.clearReveal(scene);
      kit.roundNote('');
      area.clear();
      layout();
      leftSpots = pileSpots('left', n, 182 + n * 7 + deals * 13);
      rightSpots = pileSpots('right', 20, 31 + deals);
      blocks = Array.from({ length: n }, (_, i) => {
        const piece = { el: KM.block('maple', 'block'), kind: 'block', zone: 'left', fx: leftSpots[i].fx, fy: leftSpots[i].fy, size: sizeFn, home: i, arrived: 0 };
        area.add(piece);
        if (drag) {
          KM.draggable(piece, scene, kit, {
            pick: () => { kit.roundNote(''); },
            drop(p, point) {
              if (point) {
                const zone = area.zoneAt(point, ['left', 'right'], 12) || p.zone;
                const { fx, fy } = area.fraction(point, zone, p);
                if (zone === 'right' && p.zone !== 'right') p.arrived = ++seq;
                area.place(p, zone, fx, fy);
                kit.sound.tap();
                kit.log({ event: 'moved', zone, counts: counts() });
              } else area.relayout();
            },
          });
        }
        return piece;
      });
      kit.log({ event: 'pile', n });
    }
    const counts = () => [blocks.filter(b => b.zone === 'left').length, blocks.filter(b => b.zone === 'right').length];
    function home() {
      blocks.forEach(b => { b.arrived = 0; area.place(b, 'left', leftSpots[b.home].fx, leftSpots[b.home].fy); b.el.classList.remove('lit', 'now'); });
      seq = 0;
    }
    // The block on top of the left pile: the last one there.
    const nextLeft = () => blocks.filter(b => b.zone === 'left').sort((a, b) => b.home - a.home)[0];
    function slide(b, k, beside = null) {
      b.arrived = ++seq;
      const s = rightSpots[k % rightSpots.length];
      if (beside) {
        const z = area.zones.right;
        area.place(b, 'right', Math.min(0.97, beside.fx + size * 0.98 / z.w), beside.fy);
      } else area.place(b, 'right', s.fx, s.fy);
    }
    async function silly(kind) {
      const run = runs.next();
      kit.countAlong.cancel();
      KM.clearReveal(scene);
      kit.roundNote('');
      home();
      scene.classList.add('counting');
      await wait(450);
      const pace = kit.pace();
      let k = 0, step = 0;
      while (run.id === runs.current && nextLeft()) {
        const b = nextLeft();
        slide(b, k);
        k += 1;
        let moved = 1;
        if (kind === 'two' && step % 3 === 1 && nextLeft()) {
          const c = nextLeft();
          slide(c, k, { fx: b.fx, fy: b.fy });
          k += 1;
          moved = 2;
        }
        step += 1;
        kit.sound.tap();
        kit.log({ event: 'silly-slide', kind, moved, step });
        await wait(pace);
      }
      if (run.id !== runs.current) return;
      scene.classList.remove('counting');
      kit.log({ event: 'silly-end', kind, steps: step });
    }
    async function countWithMe() {
      const run = runs.next();
      KM.clearReveal(scene);
      kit.roundNote('');
      if (drag) {
        const right = blocks.filter(b => b.zone === 'right').sort((a, b) => a.arrived - b.arrived).map(b => b.el);
        const left = order(blocks.filter(b => b.zone === 'left').map(b => b.el), 'reading');
        const done = await kit.countAlong(scene, [...right, ...left]);
        if (done && run.id === runs.current) note(kit, blocks.length, noun);
        return;
      }
      // Moving them for real: one block over for each number, lit as it goes.
      home();
      scene.classList.add('counting');
      await wait(450);
      const pace = kit.pace();
      let k = 0;
      kit.log({ event: 'count-start', count: blocks.length });
      while (run.id === runs.current && nextLeft()) {
        const b = nextLeft();
        blocks.forEach(o => o.el.classList.remove('now'));
        slide(b, k);
        b.el.classList.add('lit', 'now');
        kit.sound.tap();
        kit.log({ event: 'lit', index: k });
        k += 1;
        await wait(pace);
      }
      if (run.id !== runs.current) return;
      blocks.forEach(o => o.el.classList.remove('now'));
      scene.classList.add('all-lit');
      kit.log({ event: 'all-lit', count: k });
      note(kit, k, noun);
      await wait(pace * 1.4);
      if (run.id !== runs.current) return;
      scene.classList.remove('all-lit', 'counting');
      blocks.forEach(o => o.el.classList.remove('lit'));
      kit.log({ event: 'count-end' });
    }
    count.addEventListener('click', () => { kit.sound.unlock(); countWithMe(); });
    const observer = KM.watchSize(scene, layout);
    layout();
    return {
      setAmount(v) { deals += 1; build(v); },
      again() { build(n); },
      silly, count: countWithMe, counts,
      destroy() { runs.next(); kit.countAlong.cancel(); observer.disconnect(); scene.remove(); },
      get blocks() { return blocks; },
      get busy() { return scene.classList.contains('counting'); },
      blockPoint(zone, i = 0) {
        const list = blocks.filter(b => b.zone === zone).sort((a, b) => b.home - a.home);
        return list[i] ? __center(list[i].el) : null;
      },
      zonePoint(zone, fx = 0.5, fy = 0.5) {
        const z = area.zones[zone], s = scene.getBoundingClientRect();
        return { x: s.left + z.x + z.w * fx, y: s.top + z.y + z.h * fy };
      },
    };
  };
  const __center = el => { const r = el.getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2 }; };

  // --- Blocks glued to the mat ---
  KM.gluedMat = function gluedMat(stage, kit, { shows, show: first, silly: withSilly = false }) {
    const scene = KM.makeScene(stage, 'glued-mat');
    const mat = KM.surface(scene, 'mini-mat glued-place');
    const count = KM.countButton();
    const row = KM.buttonRow(scene, [count]);
    let n = 10, show = first || Object.keys(shows)[0], blocks = [], deals = 0;
    const runs = runner();

    function amount() { return shows[show].n || n; }
    function layout() {
      const w = scene.clientWidth, h = scene.clientHeight - row.offsetHeight - 16;
      const square = shows[show].square;
      const mw = square ? Math.min(w, h) : w, mh = square ? Math.min(w, h) : h;
      const box = { x: (w - mw) / 2, y: (h - mh) / 2, w: mw, h: mh };
      KM.fit(mat, box);
      const inner = { x: box.x + 16, y: box.y + 16, w: box.w - 32, h: box.h - 32 };
      const k = blocks.length;
      if (!k) return;
      const size = shows[show].size
        ? shows[show].size(k, inner.w, inner.h)
        : Math.max(30, Math.min(76, Math.sqrt(inner.w * inner.h / k / 3.4)));
      const spots = shows[show].spots(k, inner.w, inner.h, KM.seeded(184 + k * 11 + deals * 7), size);
      blocks.forEach((el, i) => {
        const s = spots[i];
        KM.fit(el, { x: inner.x + s.fx * inner.w - size / 2, y: inner.y + s.fy * inner.h - size / 2, w: size, h: size });
      });
    }
    function build() {
      runs.next();
      kit.countAlong.cancel();
      scene.classList.remove('counting', 'all-lit');
      KM.clearReveal(scene);
      kit.roundNote('');
      blocks.forEach(b => b.remove());
      blocks = Array.from({ length: amount() }, () => {
        const el = KM.block('maple', 'block');
        el.classList.add('glued');
        el.addEventListener('pointerdown', () => {
          kit.sound.unlock();
          el.classList.remove('touched');
          void el.offsetWidth;
          el.classList.add('touched');
          clearTimeout(el.kmGlow);
          el.kmGlow = setTimeout(() => el.classList.remove('touched'), 500);
          kit.log({ event: 'touch-glow' });
        });
        scene.insertBefore(el, row);
        return el;
      });
      scene.dataset.show = show;
      layout();
      kit.log({ event: 'glued', show, n: blocks.length });
    }
    async function silly() {
      const run = runs.next();
      kit.countAlong.cancel();
      KM.clearReveal(scene);
      kit.roundNote('');
      const path = jumble(blocks.length, KM.seeded(31 + blocks.length + deals));
      kit.log({ event: 'silly-path', steps: path.length, distinct: new Set(path).size, of: blocks.length });
      await lightPath(scene, kit, path.map(i => blocks[i]), run);
    }
    async function countWithMe() {
      const run = runs.next();
      KM.clearReveal(scene);
      kit.roundNote('');
      scene.classList.remove('counting');
      const done = await kit.countAlong(scene, order(blocks, shows[show].order || 'reading'));
      if (done && run.id === runs.current) note(kit, blocks.length, 'blocks');
    }
    count.addEventListener('click', () => { kit.sound.unlock(); countWithMe(); });
    const observer = KM.watchSize(scene, layout);
    return {
      setAmount(v) { n = v ?? n; deals += 1; build(); },
      setting(id, value) { if (id === 'show' && shows[value]) { show = value; build(); } },
      action(id) { if (id === 'silly' && withSilly) silly(); },
      again: build,
      silly, count: countWithMe,
      destroy() { runs.next(); kit.countAlong.cancel(); observer.disconnect(); scene.remove(); },
      get blocks() { return blocks; },
      get show() { return show; },
      blockPoint: i => __center(blocks[i]),
      order: () => order(blocks, shows[show].order || 'reading').map(el => blocks.indexOf(el)),
    };
  };

  // --- Counting out into a place ---
  // Spots for a loose heap inside a box: a honeycomb in the box's ellipse, from the middle out; past the
  // first layer, a second sits over the gaps.
  function heap(k, box, size, { spacing = 0.86, squash = 1 } = {}) {
    const step = size * spacing, rowStep = step * 0.87 * squash;
    const cx = box.x + box.w / 2, cy = box.y + box.h / 2, rx = Math.max(step / 2, box.w / 2 - size * 0.45), ry = Math.max(rowStep / 2, box.h / 2 - size * 0.45);
    const cells = [];
    for (let r = -12; r <= 12; r += 1) {
      for (let c = -16; c <= 16; c += 1) {
        const x = cx + (c + (r % 2 ? 0.5 : 0)) * step, y = cy + r * rowStep;
        if (((x - cx) / rx) ** 2 + ((y - cy) / ry) ** 2 <= 1.0001) cells.push({ x, y, d: Math.hypot((x - cx) / rx, (y - cy) / ry) });
      }
    }
    cells.sort((a, b) => a.d - b.d || a.y - b.y || a.x - b.x);
    if (!cells.length) cells.push({ x: cx, y: cy });
    return Array.from({ length: k }, (_, i) => {
      const layer = Math.floor(i / cells.length), c = cells[i % cells.length];
      const x = c.x + layer * step * 0.42, y = c.y - layer * rowStep * 0.55;
      return { x: x - size / 2, y: y - size / 2, w: size, h: size };
    });
  }
  KM.c20.heap = heap;
  // Spots for a pile on the ground: rows from the bottom, each a little narrower and overlapping the one
  // below, so it heaps up; past the top, a second layer goes over the first, a little higher.
  function pile(k, box, w, h, { across = 0.78, up = 0.5 } = {}) {
    const base = Math.max(1, Math.floor((box.w - w) / (w * across)) + 1);
    const cells = [];
    for (let r = 0; r < 30; r += 1) {
      const count = Math.max(1, base - r), y = box.y + box.h - h - r * h * up;
      if (r && y < box.y) break;
      const rowW = w + (count - 1) * w * across;
      for (let c = 0; c < count; c += 1) cells.push({ x: box.x + (box.w - rowW) / 2 + c * w * across, y });
    }
    return Array.from({ length: k }, (_, i) => {
      const layer = Math.floor(i / cells.length), c = cells[i % cells.length];
      return { x: c.x + (layer % 2 ? w * across / 2 : 0), y: c.y - layer * h * up * 0.5, w, h };
    });
  }
  KM.c20.pile = pile;

  KM.countOut = function countOut(stage, kit, { className = '', rounds, layout: layoutFn, actions = {} }) {
    const scene = KM.makeScene(stage, `count-out ${className}`.trim());
    const backdrop = KM.surface(scene, 'co-backdrop');
    const source = KM.surface(scene, 'co-source');
    const target = KM.surface(scene, 'co-target');
    const front = KM.surface(scene, 'co-front');
    const count = KM.countButton();
    const row = KM.buttonRow(scene, [count]);
    let round = 0, spec = null, things = [], boxes = null, seq = 0, spots = [];
    const runs = runner();

    const inTarget = () => things.filter(t => t.at === 'target').sort((a, b) => a.order - b.order);
    const dims = (t, size) => {
      const [mw, mh] = (spec.dims && spec.dims[t.at]) || [1, 1];
      return { w: size * mw, h: size * mh };
    };
    function layout() {
      const w = scene.clientWidth, h = scene.clientHeight - row.offsetHeight - 14;
      if (!spec || !w) return;
      boxes = layoutFn(w, h, spec);
      KM.fit(backdrop, boxes.backdrop || { x: 0, y: 0, w, h });
      KM.fit(source, boxes.sourceArt || boxes.source);
      KM.fit(target, boxes.targetArt || boxes.target);
      KM.fit(front, boxes.targetArt || boxes.target);
      const size = boxes.size;
      const key = `${Math.round(boxes.source.w)}x${Math.round(boxes.source.h)}`;
      if (spots.key !== key) {
        spots = spec.spots ? spec.spots(things.length, boxes.source, size) : KM.scatter(things.length, boxes.source.w, boxes.source.h, size * Math.max(...(spec.dims?.source || [1, 1])), KM.seeded(40 + things.length * 17 + round), size * 1.02);
        spots.key = key;
      }
      // settle: what is left sinks to the lowest spots (cookies in a jar); otherwise each keeps its own spot.
      things.filter(t => t.at === 'source').forEach((t, rank) => {
        const s = spots[spec.settle ? rank : t.i], d = dims(t, size);
        KM.fit(t.el, { x: boxes.source.x + s.fx * boxes.source.w - d.w / 2, y: boxes.source.y + s.fy * boxes.source.h - d.h / 2, w: d.w, h: d.h });
        t.el.style.zIndex = 3 + Math.round(s.fy * 20);
        t.el.classList.remove('at-target');
      });
      const placed = inTarget();
      const at = spec.stack(placed.length, boxes.target, size);
      placed.forEach((t, k) => { KM.fit(t.el, at[k]); t.el.style.zIndex = 30 + k; t.el.classList.add('at-target'); });
    }
    function build(value) {
      round = value ?? round;
      runs.next();
      kit.countAlong.cancel();
      scene.classList.remove('counting', 'all-lit');
      KM.clearReveal(scene);
      things.forEach(t => t.el.remove());
      spec = rounds(round);
      backdrop.innerHTML = spec.backdrop || '';
      source.innerHTML = spec.source || '';
      target.innerHTML = spec.target || '';
      front.innerHTML = spec.front || '';
      target.className = `co-target ${spec.targetClass || ''}`.trim();
      scene.dataset.round = spec.id || round;
      kit.roundNote(spec.note || '');
      spots = [];
      seq = 0;
      things = Array.from({ length: spec.total }, (_, i) => {
        const el = spec.make(i);
        el.classList.add('co-thing');
        const thing = { el, i, at: 'source', order: 0 };
        scene.insertBefore(el, front);
        // Where the finger lifted, too: a quick drag on a busy screen can leave the thing a step behind it.
        el.addEventListener('pointerup', e => { const r = scene.getBoundingClientRect(); thing.up = { x: e.clientX - r.left, y: e.clientY - r.top }; });
        el.addEventListener('pointerdown', () => { thing.up = null; });
        KM.draggable(thing, scene, kit, {
          pick: () => { KM.clearReveal(scene); kit.roundNote(spec.note || ''); },
          drop(t, point) {
            const room = boxes ? boxes.size * 0.45 : 0;
            const inside = point && boxes && (near(point, boxes.target, room) || (t.up && near(t.up, boxes.target, room)));
            if (inside && t.at !== 'target') { t.at = 'target'; t.order = ++seq; kit.sound.tap(); kit.log({ event: 'into', n: inTarget().length }); }
            else if (point && !inside && t.at === 'target') { t.at = 'source'; kit.sound.tap(); kit.log({ event: 'out', n: inTarget().length }); }
            layout();
          },
        });
        return thing;
      });
      layout();
      kit.log({ event: 'count-out', round: spec.id || round, total: spec.total, want: spec.want });
    }
    const near = (p, b, room) => p.x > b.x - room && p.x < b.x + b.w + room && p.y > b.y - room && p.y < b.y + b.h + room;
    async function countWithMe() {
      const run = runs.next();
      KM.clearReveal(scene);
      kit.roundNote(spec.note || '');
      const list = inTarget();
      const done = await kit.countAlong(scene, list.map(t => t.el));
      if (done && run.id === runs.current) kit.roundNote(`${spec.note ? spec.note + ' ' : ''}Count with me: ${list.length} ${list.length === 1 ? spec.noun.replace(/s$/, '') : spec.noun}.`);
    }
    // The target's things go back where they came from (Eat clears the plate and fills the jar again).
    function empty() {
      runs.next();
      kit.countAlong.cancel();
      scene.classList.remove('counting', 'all-lit');
      KM.clearReveal(scene);
      kit.roundNote(spec.note || '');
      inTarget().forEach(t => { t.at = 'source'; t.el.classList.remove('lit', 'now'); });
      seq = 0;
      layout();
    }
    count.addEventListener('click', () => { kit.sound.unlock(); countWithMe(); });
    const observer = KM.watchSize(scene, layout);
    const handle = {
      setAmount: build,
      again() { build(round); },
      action(id) { actions[id]?.(handle, kit); },
      count: countWithMe, empty, scene,
      destroy() { runs.next(); kit.countAlong.cancel(); observer.disconnect(); scene.remove(); },
      inTarget: () => inTarget().length,
      get things() { return things; },
      get spec() { return spec; },
      get boxes() { return boxes; },
      sourcePoint(i = 0) { const t = things.filter(x => x.at === 'source')[i]; return t ? __center(t.el) : null; },
      targetPoint() { const r = target.getBoundingClientRect(), b = boxes.target, s = scene.getBoundingClientRect(); return { x: s.left + b.x + b.w / 2, y: s.top + b.y + b.h / 2 }; },
      targetThing(i = 0) { const t = inTarget()[i]; return t ? __center(t.el) : null; },
      // For the tests: put k more things into the target, as if she had dragged them there.
      fill(k) { things.filter(t => t.at === 'source').slice(0, k).forEach(t => { t.at = 'target'; t.order = ++seq; }); layout(); },
    };
    return handle;
  };
})();

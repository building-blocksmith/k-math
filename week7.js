/* Week 7: Pattern blocks and the pairs that make 10 (Lessons 7.1 to 7.4). */
(() => {
  const R = KM.registry;
  const PB = KM.PB;
  const B = (kind, x, y, turn = 0) => ({ kind, x, y, turn });

  // --- 7.1a Hidden Combinations That Make 10: the frame full, the card over the right-most blocks ---
  R['7.1a'] = {
    amounts: { label: 'Under the card', min: 0, max: 5, sequence: [1, ...KM.shuffle([1, 2, 3, 4, 5], KM.seeded(71))] },
    mount(stage, kit) {
      const scene = KM.makeScene(stage, 'frame-card full-frame covered');
      const frame = KM.tenFrame();
      scene.append(frame);
      const cells = [...frame.querySelectorAll('.cell')];
      cells.forEach(c => c.append(KM.block('maple')));
      const card = document.createElement('button');
      card.type = 'button';
      card.className = 'index-card';
      card.setAttribute('aria-label', 'index card');
      scene.append(card);
      let under = 1;
      let cell = 60;
      function layout() {
        const w = scene.clientWidth, h = scene.clientHeight;
        cell = Math.min(w * 0.94 / 10.4, h * 0.3, 110);
        frame.style.setProperty('--cell', cell + 'px');
        const fh = cell * 1.24;
        KM.placeFrame(frame, { x: 0, y: (h - fh) / 2, w, h: fh });
        const fb = frame.getBoundingClientRect(), sb = scene.getBoundingClientRect();
        // The card covers the blocks but leaves the frame's top edge showing.
        const right = fb.right - sb.left + cell * 0.2;
        const cw = Math.max(cell * 0.5, under * cell + cell * 0.3);
        KM.fit(card, { x: right - cw, y: fb.top - sb.top + cell * 0.14, w: cw, h: cell * 1.9 });
      }
      function build(value) {
        under = value ?? 1;
        KM.clearReveal(scene);
        scene.classList.remove('lifted');
        layout();
        kit.log({ event: 'under', n: under });
      }
      card.addEventListener('click', () => {
        if (scene.classList.contains('lifted')) return;
        kit.sound.unlock();
        scene.classList.add('lifted');
        layout();
        kit.sound.tap();
        kit.log({ event: 'lift-card', under });
        const seen = cells.slice(0, 10 - under).map(c => c.firstChild);
        const hidden = cells.slice(10 - under).map(c => c.firstChild);
        setTimeout(() => KM.reveal(scene, [{ els: seen, n: seen.length, tone: 0 }, ...(under ? [{ els: hidden, n: under, tone: 1 }] : [])], kit), 300 / kit.drawPace());
      });
      const observer = KM.watchSize(scene, layout);
      build(1);
      return { setAmount: build, again() { build(under); }, destroy() { observer.disconnect(); scene.remove(); } };
    },
  };

  // --- 7.1b Explore Pattern Blocks: Handful drops a mixed handful; Check rings each kind's group ---
  // A block's outline grown outward by d units (from its middle), to keep blocks apart or find neighbors.
  const grown = (b, d) => {
    const pts = PB.corners(b.kind, b);
    const r = Math.max(...pts.map(([x, y]) => Math.hypot(x - b.x, y - b.y)));
    const k = (r + d) / r;
    return pts.map(([x, y]) => [b.x + (x - b.x) * k, b.y + (y - b.y) * k]);
  };
  // Sorted piles: two or more blocks of one kind lying close together, with no other kind among them.
  function sortedPiles(blocks) {
    const near = (a, b) => PB.overlap(grown(a, 0.25), grown(b, 0.25));
    const left = blocks.slice();
    const piles = [];
    while (left.length) {
      const pile = [left.shift()];
      for (let i = 0; i < pile.length; i += 1) {
        for (let j = left.length - 1; j >= 0; j -= 1) {
          if (left[j].kind === pile[i].kind && near(left[j], pile[i])) pile.push(...left.splice(j, 1));
        }
      }
      piles.push(pile);
    }
    const boxOf = pile => {
      const pts = pile.flatMap(b => PB.corners(b.kind, b));
      return { x0: Math.min(...pts.map(p => p[0])), x1: Math.max(...pts.map(p => p[0])), y0: Math.min(...pts.map(p => p[1])), y1: Math.max(...pts.map(p => p[1])) };
    };
    return piles.filter(pile => {
      if (pile.length < 2) return false;
      const b = boxOf(pile);
      return !blocks.some(o => o.kind !== pile[0].kind && o.x > b.x0 && o.x < b.x1 && o.y > b.y0 && o.y < b.y1);
    });
  }
  KM.sortedPiles = sortedPiles;
  // A handful: each block somewhere on the mat, touching no other block (a gap of about half a side).
  function scatterBlocks(kinds, box, others, rand) {
    const big = ['hexagon', 'trapezoid', 'square', 'blue', 'tan', 'triangle'];
    const order = kinds.slice().sort((a, b) => big.indexOf(a) - big.indexOf(b));
    for (let attempt = 0; attempt < 40; attempt += 1) {
      const gap = attempt < 30 ? 0.3 : 0.2;
      const placed = [];
      const clear = b => {
        const g = grown(b, gap);
        return PB.corners(b.kind, b).every(([x, y]) => x > box.x && x < box.x + box.w && y > box.y && y < box.y + box.h)
          && [...others, ...placed].every(o => !PB.overlap(g, grown(o, gap)));
      };
      const ok = order.every(kind => {
        for (let tries = 0; tries < 300; tries += 1) {
          const b = { kind, x: box.x + rand() * box.w, y: box.y + rand() * box.h, turn: Math.floor(rand() * 12) };
          if (clear(b)) { placed.push(b); return true; }
        }
        return false;
      });
      if (ok) return KM.shuffle(placed, rand);
    }
    return [];
  }
  R['7.1b'] = {
    actions: [{ id: 'handful', label: 'Handful' }],
    mount(stage, kit) {
      const table = KM.patternTable(stage, kit, {
        className: 'explore',
        need: wide => (wide ? { w: 9.6, h: 7 } : { w: 7, h: 9.6 }),
        check: api => {
          const mine = api.blocks.map(b => ({ kind: b.kind, x: b.x, y: b.y, turn: b.turn, el: b.el }));
          const piles = sortedPiles(mine);
          kit.log({ event: 'groups', groups: piles.map(g => [g[0].kind, g.length]) });
          return piles.map((g, i) => ({ els: g.map(b => b.el.querySelector('path')), n: g.length, tone: i % 2 }));
        },
      });
      const api = table.api;
      let round = 0;
      function handful() {
        kit.sound.unlock();
        KM.clearReveal(api.scene);
        const kinds = ['hexagon', 'hexagon', 'trapezoid', 'trapezoid', 'trapezoid', 'blue', 'blue', 'blue', 'triangle', 'triangle', 'triangle', 'triangle', 'square', 'square', 'square', 'tan', 'tan'];
        const rand = KM.seeded(711 + round++);
        const need = api.wide ? { w: 9.6, h: 7 } : { w: 7, h: 9.6 };
        const box = { x: 0.25, y: 0.25, w: need.w - 0.5, h: need.h - 0.5 };
        const spots = scatterBlocks(kinds, box, api.blocks.map(b => ({ kind: b.kind, x: b.x, y: b.y, turn: b.turn })), rand);
        spots.forEach(b => api.add(b.kind, b));
        kit.sound.tap();
        kit.log({ event: 'handful', blocks: spots.length });
      }
      return {
        setAmount() {},
        again() { api.clear(true); KM.clearReveal(api.scene); },
        action(id) { if (id === 'handful') handful(); },
        destroy: table.destroy,
        api,
      };
    },
  };

  // --- 7.2a Find the Coins ---
  R['7.2a'] = {
    amounts: { label: 'Price', min: 1, max: 10, sequence: [8, ...KM.shuffle([5, 6, 7, 9, 10], KM.seeded(72))], names: Object.fromEntries(Array.from({ length: 10 }, (_, i) => [i + 1, `${i + 1}¢`])) },
    mount: (stage, kit) => KM.payPrice(stage, kit, { toy: 5 }),
  };

  // --- 7.2b Copy Pattern Block Designs: the adult's paper and hers ---
  const DESIGNS = [
    ['Tower', [B('square', 0, -1.366), B('hexagon', 0, 0), B('square', 0, 1.366)]],
    ['Long hexagon', [B('trapezoid', 1.0, 0.433, 6), B('trapezoid', 1.0, 1.299), B('blue', 0, 0.866, 4), B('blue', 2.0, 0.866, 4)]],
    ['Crown', [B('triangle', 1.0, -0.289), B('triangle', 4.0, -0.289), B('trapezoid', 1.0, 0.433), B('trapezoid', 2.5, 0.433, 6), B('trapezoid', 4.0, 0.433), B('triangle', 2.5, 1.155, 2)]],
    ['Rocket', [B('triangle', 0.5, -0.289), B('square', 0.5, 0.5), B('tan', -0.25, 0.933, 4), B('tan', 1.25, 0.933, 3)]],
    ['Vase', [B('trapezoid', 1.0, 0.433, 6), B('hexagon', 1.0, 1.732)]],
    ['Slant', [B('blue', 0.75, -0.433), B('blue', 1.25, -1.299), B('blue', 1.75, -2.165)]],
    ['Cluster', [B('triangle', -1.155, 0, 1), B('hexagon', 0, 0, 1), B('blue', 0.866, -1.0, 1), B('blue', 0.866, 1.0, 1), B('trapezoid', 1.299, 0, 9)]],
    ['Your own', []],
  ];
  KM.PATTERN_DESIGNS = DESIGNS;
  // Blocks moved so their outer edge is centered on a point (units).
  function centeredOn(blocks, [cx, cy]) {
    if (!blocks.length) return [];
    const pts = blocks.flatMap(b => PB.corners(b.kind, b));
    const xs = pts.map(p => p[0]), ys = pts.map(p => p[1]);
    const dx = cx - (Math.min(...xs) + Math.max(...xs)) / 2, dy = cy - (Math.min(...ys) + Math.max(...ys)) / 2;
    return blocks.map(b => ({ ...b, x: b.x + dx, y: b.y + dy }));
  }
  KM.centeredOn = centeredOn;
  // Two papers side by side (one above the other in portrait), 6 units square.
  const twoPapers = wide => (wide
    ? [{ id: 'adult', x: 0, y: 0, w: 6, h: 6 }, { id: 'hers', x: 6.8, y: 0, w: 6, h: 6 }]
    : [{ id: 'adult', x: 0, y: 0, w: 6, h: 6 }, { id: 'hers', x: 0, y: 6.6, w: 6, h: 6 }]);
  KM.twoPapers = twoPapers;
  const onPaper = (b, p) => b.x > p.x && b.x < p.x + p.w && b.y > p.y && b.y < p.y + p.h;
  KM.onPaper = onPaper;

  R['7.2b'] = {
    amounts: { label: 'Design', min: 0, max: 7, values: [0, 1, 2, 3, 4, 5, 6, 7], sequence: [0, 1, 2, 3, 4, 5, 6], names: DESIGNS.map(d => d[0]) },
    settings: [KM.peekSetting],
    actions: [{ id: 'peek', label: 'Peek' }],
    mount(stage, kit, { settings }) {
      let design = 0;
      let peek = settings.peek || 1500;
      let covered = false;
      let cover = null;
      let api = null;
      const table = KM.patternTable(stage, kit, {
        className: 'copy-designs',
        need: wide => (wide ? { w: 12.8, h: 6 } : { w: 6, h: 12.6 }),
        papers: wide => twoPapers(wide).map(p => ({ ...p, className: `pb-sheet ${p.id}` })),
        layout: a => { api = a; placeCover(); },
        check: api => {
          showCover(false, true);
          const [adult, hers] = twoPapers(api.wide);
          const target = api.blocks.filter(b => onPaper(b, adult));
          const mine = api.blocks.filter(b => onPaper(b, hers));
          const result = PB.match(target, mine);
          api.blocks.forEach(b => b.el.classList.remove('missing', 'extra'));
          result.missing.forEach(b => b.el.classList.add('missing'));
          result.extra.forEach(b => b.el.classList.add('extra'));
          kit.log({ event: 'design-check', design: DESIGNS[design][0], matched: result.matched.length, missing: result.missing.length, extra: result.extra.length });
          return result.matched.map(b => ({ els: [b.el.querySelector('path')], tone: 0 }));
        },
        after: (api, change) => { if (change.type === 'pick') api.blocks.forEach(b => b.el.classList.remove('missing', 'extra')); },
      });
      api = table.api;
      // The paper cover over the adult's design, for the memory designs.
      function placeCover() {
        if (!cover) {
          cover = document.createElement('div');
          cover.className = 'pb-cover';
          cover.setAttribute('aria-label', 'paper cover');
          api.scene.append(cover);
        }
        const p = twoPapers(api.wide)[0];
        const at = api.toScene(p.x - 0.1, p.y - 0.1);
        KM.fit(cover, { x: at.x, y: at.y, w: (p.w + 0.2) * api.unitPx, h: (p.h + 0.2) * api.unitPx });
        api.scene.append(cover);
      }
      let timer = null;
      function showCover(on, keep = false) {
        clearTimeout(timer);
        covered = on;
        cover.classList.toggle('lifted', !on);
        if (keep && !on) covered = false;
      }
      function build(value) {
        design = value ?? 0;
        api.clear(true);
        KM.clearReveal(api.scene);
        const [adult] = twoPapers(api.wide);
        const blocks = DESIGNS[design][1];
        const own = design === DESIGNS.length - 1;
        centeredOn(blocks, [adult.x + adult.w / 2, adult.y + adult.h / 2]).forEach(b => api.add(b.kind, b, { locked: true, tag: 'design' }));
        placeCover();
        showCover(design >= 3 && !own);
        cover.hidden = !(design >= 3 && !own);
        kit.log({ event: 'design', name: DESIGNS[design][0], memory: design >= 3 && !own });
      }
      // Peek: a tap lifts the cover for the set Peek length; held, it stays up until let go.
      let downAt = 0;
      const release = KM.holdButton('peek', {
        down: () => { if (cover.hidden) return; downAt = performance.now(); showCover(false); kit.log({ event: 'peek' }); },
        up: () => {
          if (cover.hidden || !downAt) return;
          const held = performance.now() - downAt;
          downAt = 0;
          timer = setTimeout(() => showCover(true), Math.max(0, peek - held));
        },
      });
      build(0);
      return {
        setAmount: build,
        again() { build(design); },
        setting(id, value) { if (id === 'peek') peek = value; },
        action() {},
        destroy() { clearTimeout(timer); release(); table.destroy(); },
        api,
        get covered() { return covered && !cover.hidden; },
      };
    },
  };

  // --- 7.3a Make 10 Go Fish ---
  R['7.3a'] = {
    actions: [{ id: 'my-cards', label: 'My cards' }, { id: 'go-fish', label: 'Go fish' }],
    mount: (stage, kit) => KM.goFish(stage, kit, { seed: 73 }),
  };

  // --- 7.3b Introduce Outlines: her hand on paper ---
  R['7.3b'] = {
    actions: [{ id: 'trace', label: 'Trace around' }],
    mount(stage, kit) {
      const hand = KMArtU2.hand('left');
      return KM.traceAround(stage, kit, { thing: { html: hand.html, w: 300, h: 360, label: 'her hand', outline: hand.outline } });
    },
  };

  // --- 7.3c and 7.4b Fill an outline ---
  R['7.3c'] = {
    actions: [{ id: 'trace', label: 'Trace around' }, { id: 'slide', label: 'Slide off' }],
    mount: (stage, kit) => KM.fillOutline(stage, kit, { block: B('trapezoid', 0, 0) }),
  };
  R['7.4b'] = {
    actions: [{ id: 'trace', label: 'Trace around' }, { id: 'slide', label: 'Slide off' }],
    mount: (stage, kit) => KM.fillOutline(stage, kit, { block: B('hexagon', 0, 0), counts: true }),
  };

  // --- 7.4a Put Number Cards in Order ---
  R['7.4a'] = {
    actions: [{ id: 'mix', label: 'Mix up' }],
    mount: (stage, kit) => KM.cardRow(stage, kit, { check: true, seed: 74 }),
  };

  // --- Workbook pages 25 to 28 ---
  R['7.1c'] = KMPage.definition(25, '7.1');
  R['7.2c'] = KMPage.definition(26, '7.2');
  R['7.3d'] = KMPage.definition(27, '7.3');
  R['7.4c'] = KMPage.definition(28, '7.4');
})();

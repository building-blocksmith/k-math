/* Week 9: Directions (Lessons 9.1 to 9.4). */
(() => {
  const R = KM.registry;
  const PB = KM.PB;
  const B = (kind, x, y, turn = 0) => ({ kind, x, y, turn });
  const U3 = KMArtU3;

  // Direction card pictures: her Left and Right sign, steps and turns, two hands of fingers.
  Object.defineProperty(KM.cardIcons, 'lrSign', { get: () => U3.signCard(), enumerable: true });
  Object.defineProperty(KM.cardIcons, 'steps', { get: () => U3.stepsCard(), enumerable: true });
  Object.defineProperty(KM.cardIcons, 'twoHands', { get: () => U3.fingersCard(), enumerable: true });
  R['9.1a'] = { icon: 'lrSign' };
  R['9.1b'] = { icon: 'steps' };

  // --- 9.1c Follow Directions to the Secret Object: a room seen from above ---
  const SECRETS = [
    { id: 'pencil', name: 'Pencil', way: 'forward 3, turn left, forward 2, turn right, back 1' },
    { id: 'ball', name: 'Ball', way: 'forward 3, turn right, forward 2' },
    { id: 'teddy', name: 'Teddy bear', way: 'forward 1, turn right, forward 2' },
    { id: 'basket', name: 'Basket', way: 'turn right, back 2' },
    { id: 'books', name: 'Books', way: 'forward 4' },
    { id: 'plant', name: 'Plant', way: 'forward 4, turn right, forward 2' },
    { id: 'lamp', name: 'Lamp', way: 'forward 2, turn left, forward 2, turn right, forward 2' },
    { id: 'clock', name: 'Clock', way: 'turn right, forward 2, turn left, forward 2' },
  ];
  const ROOM_THINGS = [
    ['lamp', 1, 1, 'a floor lamp'], ['books', 1, 3, 'a low bookshelf with books'], ['plant', 1, 5, 'a potted plant'], ['ball', 2, 5, 'a ball'],
    ['pencil', 3, 1, 'a yellow pencil in a cup on a stool'], ['clock', 3, 5, 'a clock on a little table'], ['teddy', 4, 5, 'a teddy bear'],
    ['basket', 5, 1, 'a basket of blocks'],
  ].map(([id, r, c, label]) => ({ id, r, c, label, html: '' }));
  KM.ROOM_THINGS = ROOM_THINGS;
  KM.SECRETS = SECRETS;

  R['9.1c'] = {
    amounts: { label: 'Secret', min: 0, max: 7, values: [0, 1, 2, 3, 4, 5, 6, 7], sequence: [0, 1, 2, 3, 4, 5, 6, 7], names: SECRETS.map(s => s.name) },
    actions: [{ id: 'home', label: 'Back to start' }, { id: 'switch', label: 'Switch' }],
    mount(stage, kit) {
      U3.install();
      TKToys.install();
      const things = ROOM_THINGS.map(t => ({ ...t, html: U3.roomThing(t.id) }));
      let secret = 0, switched = false, picked = null;
      const lift = on => Object.values(things).forEach(t => w.api.thing(t.id)?.classList.toggle('lifted', on && t.id === SECRETS[secret].id));
      const w = KM.walker(stage, kit, {
        className: 'secret-room', rows: 5, cols: 5, start: { r: 5, c: 3, face: 0 }, label: 'a room seen from above, with a floor of large squares',
        board: () => U3.roomFloor(5, 5), things, figure: U3.doll(),
        onTap(thing) { if (switched) picked = thing.id; },
        check(api) {
          const id = switched ? picked : SECRETS[secret].id;
          lift(!switched);
          if (id) KM.reveal(api.scene, [{ els: [api.thing(id)], round: true }], kit);
          kit.log({ event: 'secret-check', id, switched });
        },
      });
      function note() { kit.roundNote(switched ? '' : `${SECRETS[secret].name}: ${SECRETS[secret].way}.`); }
      function build(value) {
        secret = value ?? 0;
        picked = null;
        lift(false);
        w.api.home();
        note();
        kit.log({ event: 'secret', id: SECRETS[secret].id });
      }
      return {
        setAmount: build,
        again() { build(secret); },
        action(id) {
          if (id === 'home') { lift(false); w.api.home(); }
          if (id === 'switch') {
            switched = !switched;
            picked = null;
            lift(false);
            w.api.home();
            note();
            kit.log({ event: 'switch', switched });
          }
        },
        destroy: w.destroy,
        api: w.api,
        get secret() { return SECRETS[secret].id; },
        get switched() { return switched; },
      };
    },
  };

  // --- 9.2a Hidden Combinations That Make 10: as 7.1a, the card over 1 to 5 blocks ---
  R['9.2a'] = {
    amounts: { label: 'Under the card', min: 1, max: 5, sequence: [1, ...KM.shuffle([2, 3, 4, 5], KM.seeded(92))] },
    mount: (stage, kit, context) => R['7.1a'].mount(stage, kit, context),
  };

  // --- 9.2b Give Directions on a Map: sixteen index cards, a house and a wooden bear ---
  const PUDDLES = [[1, 3], [2, 1], [4, 4]];
  R['9.2b'] = {
    actions: [{ id: 'puddles', label: 'Puddles' }, { id: 'home', label: 'Back to start' }],
    mount(stage, kit) {
      U3.install();
      TKToys.install();
      let puddles = false;
      const w = KM.walker(stage, kit, {
        className: 'card-map', rows: 4, cols: 4, start: { r: 4, c: 1, face: 0 }, label: 'sixteen index cards with a house on one',
        board: () => U3.cardMap(4, 4),
        things: [{ id: 'house', r: 1, c: 4, label: 'a house drawn in pencil', html: U3.pencilHouse }],
        figure: U3.bearTop(),
        blocked: (r, c) => puddles && PUDDLES.some(([pr, pc]) => pr === r && pc === c),
        check(api) {
          const steps = api.drawRoute();
          kit.log({ event: 'route', steps, route: api.route });
        },
      });
      function drawPuddles() {
        w.api.marks.innerHTML = puddles ? PUDDLES.map(([r, c]) => { const [x, y] = w.api.center(r, c); return `<g transform="translate(${x} ${y + 4})">${U3.puddle()}</g>`; }).join('') : '';
      }
      function reset() { puddles = false; drawPuddles(); w.api.home(); }
      return {
        setAmount() {},
        again: reset,
        action(id) {
          if (id === 'home') w.api.home();
          if (id === 'puddles') {
            puddles = !puddles;
            drawPuddles();
            kit.sound.tap();
            kit.log({ event: 'puddles', on: puddles });
          }
        },
        destroy: w.destroy,
        api: w.api,
        get puddles() { return puddles; },
      };
    },
  };

  // --- 9.3a Touch the Shape ---
  const BLOCK_NAMES = { square: 'orange square', triangle: 'green triangle', hexagon: 'yellow hexagon', blue: 'blue diamond', tan: 'white diamond', trapezoid: 'red trapezoid' };
  const blockTarget = (kind, turn = 0) => ({ id: kind, label: BLOCK_NAMES[kind], w: 1, h: 1, html: PB.drawBlock(kind, 40, turn) });
  const handName = side => `${side} hand`;
  // KM.touchShapePart(rounds, { drag }) is the part, with its seven directions; 22.1a and 31.4a use it with
  // their own directions and drag: true (she can drag a drawn hand onto a block).
  KM.touchShapePart = (rounds, { drag = false } = {}) => ({
    amounts: { label: 'Direction', min: 1, max: rounds.length, sequence: rounds.map((_, i) => i + 1) },
    mount: (stage, kit) => {
      const h = KM.touchRounds(stage, kit, {
        className: 'touch-shapes',
        targets: [blockTarget('square'), blockTarget('triangle'), blockTarget('hexagon'), blockTarget('blue', 1), blockTarget('tan', 3.5), blockTarget('trapezoid')],
        rounds,
        drag,
        note: (t, side) => `Touch the ${t.label} with your ${handName(side)}.`,
      });
      return { ...h, setAmount: v => h.setAmount(v - 1), get round() { return h.round; } };
    },
  });
  R['9.3a'] = KM.touchShapePart([['trapezoid', 'left'], ['blue', 'right'], ['hexagon', 'left'], ['triangle', 'right'], ['square', 'left'], ['tan', 'right'], ['blue', 'left']]);

  // --- 9.3b Above, Below, Left, and Right with Pattern Blocks ---
  // Where things are judged: each block by where its middle sits next to the block it was placed against.
  function box(b) {
    const pts = PB.corners(b.kind, b);
    const xs = pts.map(p => p[0]), ys = pts.map(p => p[1]);
    return { l: Math.min(...xs), r: Math.max(...xs), t: Math.min(...ys), b: Math.max(...ys), cx: (Math.min(...xs) + Math.max(...xs)) / 2, cy: (Math.min(...ys) + Math.max(...ys)) / 2 };
  }
  function where(b, ref, dir) {
    const R0 = box(ref), c = box(b);
    const sideways = Math.abs(c.cx - R0.cx) < (R0.r - R0.l) / 2 + 0.9;
    const upDown = Math.abs(c.cy - R0.cy) < (R0.b - R0.t) / 2 + 0.9;
    if (dir === 'above') return c.cy < R0.t && sideways;
    if (dir === 'below') return c.cy > R0.b && sideways;
    if (dir === 'left') return c.cx < R0.l && upDown;
    return c.cx > R0.r && upDown;
  }
  KM.whereBlock = where;
  // The Guide's arrangement, around the blue diamond at (0, 0).
  const PLACES_93 = [
    ['square', 'above', 'blue', B('square', 0, -1.02)],
    ['trapezoid', 'below', 'blue', B('trapezoid', 0, 0.95)],
    ['hexagon', 'left', 'blue', B('hexagon', -1.9, 0, 1)],
    ['triangle', 'right', 'blue', B('triangle', 1.39, 0.06, 9)],
    ['tan', 'below', 'triangle', B('tan', 1.62, 0.95)],
  ];
  R['9.3b'] = {
    mount(stage, kit) {
      let centre = [4.5, 3.5];
      const table = KM.patternTable(stage, kit, {
        className: 'positions',
        need: wide => (wide ? { w: 9, h: 7 } : { w: 7.4, h: 8 }),
        papers: wide => [{ id: 'paper', x: 0, y: 0, w: wide ? 9 : 7.4, h: wide ? 7 : 8, className: 'pb-sheet' }],
        layout: api => {
          const c = api.wide ? [4.5, 3.5] : [3.7, 4];
          if (c[0] !== centre[0] || c[1] !== centre[1]) {
            const d = [c[0] - centre[0], c[1] - centre[1]];
            api.blocks.forEach(b => { b.x += d[0]; b.y += d[1]; api.place(b); });
            centre = c;
          }
        },
        after: (api, change) => { if (change.type !== 'turn') api.guideLayer.querySelectorAll('.missing-key').forEach(g => g.remove()); },
        check: api => {
          const blue = api.blocks.find(b => b.locked);
          const mine = api.blocks.filter(b => !b.locked);
          const found = {};
          const spotOf = kind => { const s = PLACES_93.find(p => p[0] === kind)[3]; return { ...s, x: s.x + centre[0], y: s.y + centre[1] }; };
          const rings = [];
          const missing = [];
          PLACES_93.forEach(([kind, dir, refKind, spot]) => {
            const ref = refKind === 'blue' ? blue : (found[refKind] || mine.find(b => b.kind === refKind) || spotOf(refKind));
            const ofKind = mine.filter(b => b.kind === kind);
            const right = ofKind.find(b => where(b, ref, dir));
            if (right) { found[kind] = right; rings.push({ els: [right.el.querySelector('path')], tone: rings.length % 2 }); }
            if (!ofKind.length) missing.push({ ...spot, x: spot.x + centre[0], y: spot.y + centre[1] });
          });
          api.guideLayer.querySelectorAll('.missing-key').forEach(g => g.remove());
          if (missing.length) {
            const o = api.toScene(0, 0);
            api.guideLayer.insertAdjacentHTML('beforeend', PB.designSvg(missing, api.unitPx, { origin: [o.x, o.y], style: 'faint', className: 'missing-key' }));
          }
          kit.log({ event: 'positions-check', right: Object.keys(found), missing: missing.map(m => m.kind) });
          return rings;
        },
      });
      const api = table.api;
      function build() {
        api.clear(true);
        api.guideLayer.querySelectorAll('.missing-key').forEach(g => g.remove());
        KM.clearReveal(api.scene);
        centre = api.wide ? [4.5, 3.5] : [3.7, 4];
        api.add('blue', { x: centre[0], y: centre[1], turn: 1 }, { locked: true, tag: 'middle' });
      }
      build();
      return { setAmount() {}, again: build, destroy: table.destroy, api, get centre() { return centre; } };
    },
  };

  // --- 9.3c Create Matching Pattern Block Designs: two papers and a folding screen ---
  const DESIGNS_93 = [
    { name: "The Guide's", blocks: [B('square', 0, 0), B('triangle', -0.789, 0, 9), B('hexagon', 1.366, 0, 1), B('blue', 1.366, -1.866, 10), B('triangle', 0, 0.789, 6)],
      says: ['Put a square in the middle of your paper.', 'Put a triangle to the left of the square.', 'Put a yellow hexagon to the right of the square.', 'Put a blue diamond above the hexagon.', 'Put a triangle below the square.'] },
    { name: 'Second', blocks: [B('hexagon', 0, 0), B('triangle', 0, -1.155), B('trapezoid', 0, 1.299), B('blue', -1.866, 0, 1), B('square', 1.5, 0)],
      says: ['Put a hexagon in the middle of your paper.', 'Put a triangle above the hexagon.', 'Put a trapezoid below the hexagon.', 'Put a blue diamond to the left of the hexagon.', 'Put a square to the right of the hexagon.'] },
  ];
  KM.DESIGNS_93 = DESIGNS_93;
  // Her paper and the adult's, side by side (hers on the left), or the adult's above hers in portrait.
  const backToBack = wide => (wide
    ? { hers: { id: 'hers', x: 0, y: 0, w: 6, h: 6 }, adult: { id: 'adult', x: 7.4, y: 0, w: 6, h: 6 }, gap: { x: 6, y: -0.2, w: 1.4, h: 6.4 } }
    : { adult: { id: 'adult', x: 0, y: 0, w: 6, h: 6 }, hers: { id: 'hers', x: 0, y: 7.2, w: 6, h: 6 }, gap: { x: -0.2, y: 6, w: 6.4, h: 1.2 } });
  KM.backToBack = backToBack;
  R['9.3c'] = {
    // Next round puts down the adult's block for the direction just given; it has no picker of its own.
    amounts: { label: 'Direction', values: [0], sequence: [0, 1, 2, 3, 4, 5] },
    settings: [{ id: 'design', label: 'Design', choices: [[0, "The Guide's"], [1, 'Second']], value: 0 }],
    actions: [{ id: 'compare', label: 'Compare' }, { id: 'switch', label: 'Switch' }],
    mount(stage, kit, { settings }) {
      let design = settings.design ?? 0;
      let placed = 0, opened = false, folded = false, switched = false;
      let screen = null;
      let api = null;
      const onPaper = (b, p) => b.x > p.x && b.x < p.x + p.w && b.y > p.y && b.y < p.y + p.h;
      const table = KM.patternTable(stage, kit, {
        className: 'back-to-back',
        need: wide => (wide ? { w: 13.4, h: 6 } : { w: 6, h: 13.2 }),
        papers: wide => { const p = backToBack(wide); return [{ ...p.hers, className: 'pb-sheet hers' }, { ...p.adult, className: 'pb-sheet adult' }]; },
        layout: () => placeScreen(),
        check: api => {
          fold(true);
          const p = backToBack(api.wide);
          const target = api.blocks.filter(b => onPaper(b, p.adult));
          const mine = api.blocks.filter(b => onPaper(b, p.hers));
          const result = PB.match(target, mine);
          kit.log({ event: 'design-check', matched: result.matched.length, missing: result.missing.length, extra: result.extra.length });
          return result.matched.map(b => ({ els: [b.el.querySelector('path')], tone: 0 }));
        },
      });
      api = table.api;
      function placeScreen() {
        if (!api) return;
        if (!screen) {
          screen = document.createElement('div');
          screen.className = 'bb-screen';
          screen.setAttribute('aria-label', 'a folding screen');
          screen.innerHTML = U3.foldingScreen();
        }
        const p = backToBack(api.wide);
        const area = switched ? p.gap : { x: p.adult.x - 0.15, y: p.adult.y - 0.15, w: p.adult.w + 0.3, h: p.adult.h + 0.3 };
        const at = api.toScene(area.x, area.y);
        KM.fit(screen, { x: at.x, y: at.y, w: area.w * api.unitPx, h: area.h * api.unitPx });
        screen.classList.toggle('partition', switched);
        screen.classList.toggle('folded', folded);
        screen.dataset.wide = api.wide;
        api.scene.append(screen);
      }
      function fold(on) {
        folded = on;
        placeScreen();
        kit.log({ event: on ? 'screen-down' : 'screen-up' });
      }
      function adultBlocks() {
        const p = backToBack(api.wide).adult;
        const all = KM.centeredOn(DESIGNS_93[design].blocks, [p.x + p.w / 2, p.y + p.h / 2]);
        return all.slice(0, placed);
      }
      function drawAdult() {
        api.blocks.filter(b => b.tag === 'adult').forEach(b => api.remove(b));
        if (!switched) adultBlocks().forEach(b => api.add(b.kind, b, { locked: true, tag: 'adult' }));
      }
      function note() {
        const says = DESIGNS_93[design].says;
        kit.roundNote(switched ? '' : placed < says.length ? `Direction ${placed + 1}: ${says[placed]}` : 'All five are down behind the screen. Tap Compare.');
      }
      function build() {
        api.clear(true);
        KM.clearReveal(api.scene);
        placed = 0;
        switched = false;
        folded = false;
        drawAdult();
        placeScreen();
        note();
        kit.log({ event: 'design', name: DESIGNS_93[design].name });
      }
      build();
      return {
        setAmount() {
          if (!opened) { opened = true; return; }
          if (switched || placed >= DESIGNS_93[design].blocks.length) return;
          placed += 1;
          drawAdult();
          note();
          kit.sound.tap();
          kit.log({ event: 'adult-block', placed, kind: DESIGNS_93[design].blocks[placed - 1].kind });
        },
        setting(id, value) { if (id === 'design' && value !== design) { design = value; build(); } },
        again: build,
        action(id) {
          if (id === 'compare') { KM.clearReveal(api.scene); fold(!folded); }
          if (id === 'switch') {
            switched = !switched;
            api.clear(true);
            KM.clearReveal(api.scene);
            placed = 0;
            folded = false;
            drawAdult();
            placeScreen();
            note();
            kit.log({ event: 'switch', switched });
          }
        },
        destroy: table.destroy,
        api,
        get placed() { return placed; },
        get folded() { return folded; },
        get switched() { return switched; },
        get design() { return design; },
      };
    },
  };

  // --- 9.4a Touch the Number: cards 0 to 10 in order, then the touch directions ---
  const NUMBER_ROUNDS = [[8, 'left'], [4, 'right'], [2, 'right'], [10, 'left'], [6, 'right'], [0, 'left'], [7, 'right']];
  R['9.4a'] = {
    amounts: { label: 'Direction', min: 0, max: 7, values: [0, 1, 2, 3, 4, 5, 6, 7], sequence: [0, 1, 2, 3, 4, 5, 6, 7], names: ['Cards', '1', '2', '3', '4', '5', '6', '7'] },
    actions: [{ id: 'mix', label: 'Mix up' }],
    mount(stage, kit) {
      const holder = document.createElement('div');
      holder.className = 'stage-holder';
      stage.append(holder);
      let part = null, phase = null, round = 0;
      const targets = Array.from({ length: 11 }, (_, n) => ({ id: String(n), label: `the number ${n}`, w: 1, h: 1.35, html: TKNumbers.card(n).outerHTML }));
      function show(which, r = -1) {
        if (phase !== which) {
          part?.destroy();
          holder.replaceChildren();
          phase = which;
          part = which === 'cards'
            ? KM.cardRow(holder, kit, { check: true, seed: 94 })
            : KM.touchRounds(holder, kit, {
              className: 'touch-numbers', targets, rounds: NUMBER_ROUNDS.map(([v, s]) => [String(v), s]),
              note: (t, side) => `Touch the ${t.id} with your ${handName(side)}.`,
            });
        }
        if (which === 'touch') part.setAmount(r);
        else kit.roundNote('');
        kit.log({ event: 'touch-number-phase', phase, round: r });
      }
      // When the row is full, the hands come in below it.
      const watch = () => setTimeout(() => {
        if (phase === 'cards' && part.row.every((v, i) => v === i)) show('touch', -1);
      }, 80);
      holder.addEventListener('pointerup', watch);
      function build(value) {
        round = value ?? 0;
        if (round === 0) show('cards');
        else show('touch', round - 1);
      }
      return {
        setAmount: build,
        again() { phase = null; build(round); },
        action(id) { if (id === 'mix') { phase = null; show('cards'); } },
        destroy() { part?.destroy(); holder.remove(); },
        get phase() { return phase; },
        get part() { return part; },
        get round() { return phase === 'touch' ? part.round : null; },
      };
    },
  };

  // --- 9.4b Introduce Ordinal Numbers: five animals in line for a slide ---
  R['9.4b'] = {
    actions: [{ id: 'mix', label: 'Mix up' }],
    mount(stage, kit) {
      U3.install();
      const names = { dog: 'a stuffed dog', bear: 'a stuffed bear', pig: 'a stuffed pig', cat: 'a stuffed cat', elephant: 'a stuffed elephant' };
      return KM.ordinalLine(stage, kit, { animals: Object.keys(names).map(id => ({ id, label: names[id], html: U3.animal(id) })) });
    },
  };

  // --- Workbook pages 33 to 36 ---
  R['9.1d'] = KMPage.definition(33, '9.1');
  R['9.2c'] = KMPage.definition(34, '9.2');
  R['9.3d'] = KMPage.definition(35, '9.3');
  R['9.4c'] = KMPage.definition(36, '9.4');
})();

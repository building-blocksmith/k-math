/* Week 8: Symmetry, and left and right (Lessons 8.1 to 8.4). */
(() => {
  const R = KM.registry;
  const PB = KM.PB;
  const B = (kind, x, y, turn = 0) => ({ kind, x, y, turn });

  // --- Direction cards ---
  R['8.1a'] = { icon: 'fingers' };
  R['8.3c'] = { icon: 'hands' };
  R['8.4c'] = { icon: 'sign' };

  // --- 8.1b Introduce Symmetry: the book's cuts, in order; the last one from open paper ---
  // Half shapes on the left half of a 600 by 800 sheet, closed along the fold at x = 300.
  const CUTS = [
    { half: 'M300 270 C268 176 150 168 124 268 C102 352 200 452 300 584 Z' },
    { half: 'M300 230 L140 230 L140 570 L300 570 Z' },
    { half: 'M300 190 L128 600 L300 600 Z' },
    { half: 'M300 260 L160 260 L160 540 L300 540 Z' },
    { half: 'M300 250 C217 250 150 317 150 400 C150 483 217 550 300 550 Z' },
    { open: 'M70 352 L390 352 L488 400 L390 448 L70 448 Z' },
  ];
  R['8.1b'] = {
    amounts: { label: 'Shape', values: [0], sequence: [0, 1, 2, 3, 4, 5] },
    actions: [{ id: 'fold', label: 'Fold' }, { id: 'cut', label: 'Cut' }, { id: 'unfold', label: 'Unfold' }],
    mount: (stage, kit) => KM.paperCut(stage, kit, { rounds: CUTS }),
  };
  R['8.1c'] = {
    actions: [{ id: 'unfold', label: 'Unfold' }, { id: 'fold-line', label: 'Fold line' }],
    mount: (stage, kit) => KM.paperCut(stage, kit, { free: true }),
  };
  R['8.1d'] = KMPage.definition(29, '8.1');

  // --- 8.2a Match My Mat: the adult's mat and hers ---
  const MATS = [
    [B('hexagon', 0, 0, 1), B('hexagon', 2.1, 0, 1), B('hexagon', 0, 2.2, 1), B('hexagon', 2.1, 2.2, 1)],
    [B('square', 0, 0), B('square', 2.4, 0), B('square', 1.2, 1.2), B('square', 0, 2.4), B('square', 2.4, 2.4)],
    [B('triangle', 0.439, 0.76, 3), B('triangle', -0.439, 0.76, 1), B('triangle', -0.877, 0, 3), B('triangle', -0.439, -0.76, 1), B('triangle', 0.439, -0.76, 3), B('triangle', 0.877, 0, 1)],
    [B('blue', 0, 0, 4), B('blue', 1.3, 0, 4), B('blue', 2.6, 0, 4)],
  ];
  R['8.2a'] = {
    amounts: { label: 'Mat', values: [0], sequence: [0, 1, 2, 3] },
    mount(stage, kit) {
      let round = 0;
      const table = KM.patternTable(stage, kit, {
        className: 'match-mat',
        need: wide => (wide ? { w: 12.8, h: 6 } : { w: 6, h: 12.6 }),
        papers: wide => KM.twoPapers(wide).map(p => ({ ...p, className: `pb-sheet ${p.id}` })),
        check: api => {
          const [adult, hers] = KM.twoPapers(api.wide);
          const target = api.blocks.filter(b => KM.onPaper(b, adult));
          const mine = api.blocks.filter(b => KM.onPaper(b, hers));
          // Same kinds in the same pattern; the spacing needn't be exact.
          const result = PB.match(target, mine, { reach: 0.75 });
          kit.log({ event: 'mat-check', blocks: mine.length, matched: result.matched.length });
          if (!mine.length) return [];
          return [{ box: api.boxOf(mine), n: mine.length, tone: 1 }];
        },
      });
      const api = table.api;
      function build(value) {
        round = value ?? 0;
        api.clear(true);
        KM.clearReveal(api.scene);
        const [adult] = KM.twoPapers(api.wide);
        KM.centeredOn(MATS[round], [adult.x + adult.w / 2, adult.y + adult.h / 2]).forEach(b => api.add(b.kind, b, { locked: true }));
        kit.log({ event: 'mat', round, blocks: MATS[round].length });
      }
      build(0);
      return { setAmount: build, again() { build(round); }, destroy: table.destroy, api };
    },
  };

  // --- 8.2b Symmetric Pattern Block Designs: a paper with its fold marked ---
  const SYMMETRIC = [
    ['Start', [B('triangle', -3.021, 0, 1), B('square', -2.232, 0), B('hexagon', -0.866, 0, 1)]],
    ['Bow', [B('triangle', -2.155, -0.5, 1), B('triangle', -2.155, 0.5, 1), B('trapezoid', -1.433, 0, 3), B('tan', -0.933, -0.75, 1), B('tan', -0.933, 0.75, 0), B('square', -0.5, 0)]],
    ['Person', [B('trapezoid', -0.433, 1.0, 9), B('blue', -0.866, 2.0, 1), B('trapezoid', -0.433, 3.0, 9), B('square', -0.683, 4.183, 1), B('blue', -1.366, 4.866, 1)]],
    ['Tree', [B('hexagon', -0.866, 1.0, 1), B('hexagon', -1.732, 2.5, 1), B('trapezoid', -0.433, 2.5, 9), B('hexagon', -0.866, 4.0, 1), B('triangle', -0.289, 5.0, 1), B('triangle', -0.289, 6.0, 1), B('triangle', -0.289, 7.0, 1)]],
    ['Your own', []],
  ];
  KM.SYMMETRIC_DESIGNS = SYMMETRIC;
  const FOLD = 3.8;
  const SHEET = { x: 0.1, y: 0.1, w: 7.4, h: 8.0 };
  R['8.2b'] = {
    amounts: { label: 'Design', min: 0, max: 4, values: [0, 1, 2, 3, 4], sequence: [0, 1, 2, 3], names: SYMMETRIC.map(d => d[0]) },
    mount(stage, kit) {
      let design = 0;
      let given = [];
      let mirrored = null;
      const table = KM.patternTable(stage, kit, {
        className: 'symmetric',
        need: () => ({ w: 7.6, h: 8.2 }),
        papers: () => [{ id: 'paper', ...SHEET, className: 'pb-sheet fold' }],
        guides: () => (mirrored ? [{ blocks: mirrored, style: 'faint' }] : []),
        after: (api, change) => { if (change.type !== 'turn' && mirrored) { mirrored = null; api.redraw(); } },
        check: api => {
          const blocks = api.blocks.map(b => ({ kind: b.kind, x: b.x, y: b.y, turn: b.turn, el: b.el }));
          const sideOf = b => (b.x < FOLD ? 'left' : 'right');
          // The side to mirror: the given left side, or in Your own whichever side has more blocks.
          const own = design === SYMMETRIC.length - 1;
          const counts = { left: blocks.filter(b => sideOf(b) === 'left').length, right: blocks.filter(b => sideOf(b) === 'right').length };
          const from = own && counts.right > counts.left ? 'right' : 'left';
          const source = blocks.filter(b => sideOf(b) === from);
          mirrored = source.map(b => { const m = PB.mirror({ ...b, x: b.x - FOLD }); return { kind: m.kind, x: m.x + FOLD, y: m.y, turn: m.turn }; });
          api.redraw();
          const others = blocks.filter(b => sideOf(b) !== from);
          const matched = others.filter(b => mirrored.some(m => PB.same(m, b)));
          kit.log({ event: 'symmetry-check', design: SYMMETRIC[design][0], from, matched: matched.length, of: mirrored.length, extra: others.length - matched.length });
          return matched.map(b => ({ els: [b.el.querySelector('path')], tone: 0 }));
        },
      });
      const api = table.api;
      function build(value) {
        design = value ?? 0;
        mirrored = null;
        api.clear(true);
        KM.clearReveal(api.scene);
        const left = SYMMETRIC[design][1];
        // The whole design (both sides) centered top to bottom on the paper, its fold on the paper's fold.
        const whole = [...left, ...left.map(PB.mirror)];
        let dy = 0;
        if (whole.length) {
          const ys = whole.flatMap(b => PB.corners(b.kind, b)).map(p => p[1]);
          dy = SHEET.y + SHEET.h / 2 - (Math.min(...ys) + Math.max(...ys)) / 2;
        }
        given = left.map(b => ({ ...b, x: b.x + FOLD, y: b.y + dy }));
        given.forEach(b => api.add(b.kind, b, { locked: true, tag: 'given' }));
        api.redraw();
        kit.log({ event: 'symmetric-design', name: SYMMETRIC[design][0], given: given.length });
      }
      build(0);
      return {
        setAmount: build,
        again() { build(design); },
        destroy: table.destroy,
        api,
        // The right side's answer, for the test.
        answer: () => given.map(b => { const m = PB.mirror({ ...b, x: b.x - FOLD }); return { ...m, x: m.x + FOLD }; }),
      };
    },
  };
  R['8.2c'] = KMPage.definition(30, '8.2');

  // --- 8.3 Body symmetry ---
  R['8.3a'] = R['6.2a'];
  R['8.3b'] = {
    settings: [{ id: 'show', label: 'Show', choices: [['face', 'Face'], ['body', 'Body']], value: 'face' }],
    mount: (stage, kit, { settings }) => KM.bodyMirror(stage, kit, { settings }),
  };
  R['8.3d'] = KMPage.definition(31, '8.3');

  // --- 8.4 Left and right ---
  R['8.4a'] = R['7.3a'];
  R['8.4b'] = {
    actions: [{ id: 'trace', label: 'Trace around' }, { id: 'write', label: 'Write' }],
    mount: (stage, kit) => KM.lrSign(stage, kit),
  };
  R['8.4d'] = KMPage.definition(32, '8.4');
})();

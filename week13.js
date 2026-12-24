/* Week 13: Sequence numbers to 10 (Lessons 13.1 to 13.4). */
(() => {
  const R = KM.registry;
  const A = KMArtU4;

  // Remounts an ordering screen for each round; the handle passes through to the current one.
  function rounds(stage, kit, make, first) {
    let current = null, round = first;
    const mountRound = value => {
      round = value ?? first;
      current?.destroy();
      current = make(round);
      kit.log({ event: 'order-round', round });
    };
    mountRound(first);
    return {
      setAmount: mountRound,
      again: () => mountRound(round),
      destroy: () => current?.destroy(),
      get round() { return round; },
      get o() { return current; },
    };
  }
  // Four cards at random, different each time, never all already in order.
  function fourCards(k) {
    const rand = KM.seeded(1300 + k * 17);
    let list;
    do { list = KM.shuffle([0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10], rand).slice(0, 4); } while (list.every((v, i) => !i || v > list[i - 1]));
    return list;
  }

  // --- 13.1a Put Number Cards in Order: as 7.4a; Next round mixes them again ---
  R['13.1a'] = {
    rounds: true,
    mount(stage, kit) {
      const row = KM.cardRow(stage, kit, { check: true, seed: 131 });
      return Object.assign(row, { nextRound: row.again });
    },
  };

  // --- 13.1b Put 3 Numbers in Order from Least to Greatest ---
  const HOPS = [['bunny', 4], ['frog', 7], ['kangaroo', 10]];
  const TRIPLES = [[4, 7, 10], [2, 8, 3], [4, 7, 0], [10, 8, 6], [2, 1, 3]];
  R['13.1b'] = {
    amounts: { label: 'Cards', values: [0, 1, 2, 3, 4], sequence: [0, 1, 2, 3, 4], names: ['Hops', '2, 8, 3', '4, 7, 0', '10, 8, 6', '2, 1, 3'] },
    actions: [{ id: 'blocks', label: 'Blocks' }],
    mount(stage, kit) {
      const r = rounds(stage, kit, round => (round === 0
        ? KM.orderSlots(stage, kit, {
          className: 'hopping', row: { fill: false }, slots: 3, tray: true, blocks: true, oneAtATime: true, answer: TRIPLES[0],
          pictures: HOPS.map(([kind, v]) => ({ value: v, label: kind, html: `<svg viewBox="-70 -70 140 140">${A.plushFace(kind)}</svg>` })),
        })
        : KM.orderSlots(stage, kit, { row: { fill: false }, slots: 3, values: TRIPLES[round], blocks: true, seed: 131 + round })), 0);
      return Object.assign(r, {
        action(id) { if (id === 'blocks') r.o.toggleBlocks(); },
      });
    },
  };
  R['13.1c'] = KMPage.definition(49, '13.1');

  // --- 13.2a Count Forwards and Backwards ---
  R['13.2a'] = { mount: (stage, kit) => KM.countRow(stage, kit, { count: true, back: true, seed: 132 }) };

  // --- 13.2b Put 4 Numbers in Order from Least to Greatest ---
  R['13.2b'] = {
    rounds: true,
    actions: [{ id: 'blocks', label: 'Blocks' }],
    mount(stage, kit) {
      const o = KM.orderSlots(stage, kit, { row: { fill: false }, slots: 4, values: [7, 4, 9, 1], blocks: true, seed: 132 });
      let deals = 0;
      return Object.assign(o, {
        nextRound() { deals += 1; o.deal(fourCards(deals)); },
        again() { o.deal(deals ? fourCards(deals) : [7, 4, 9, 1]); },
        action(id) { if (id === 'blocks') o.toggleBlocks(); },
        o,
      });
    },
  };

  // --- 13.2c Play Least to Greatest ---
  R['13.2c'] = {
    rounds: true,
    actions: [{ id: 'my-cards', label: 'My cards' }],
    mount: (stage, kit) => KM.orderGame(stage, kit, { direction: 'up' }),
  };
  R['13.2d'] = KMPage.definition(50, '13.2');

  // --- 13.3a Make 10 Go Fish: as 7.3a ---
  R['13.3a'] = R['7.3a'];

  // --- 13.3b Put Ages in Order: the 0-to-10 row, then six children's cards; the star card is hers ---
  // Her age is set in the panel and kept only while the app is open (store: false); nothing personal is saved.
  const OTHERS = [1, 3, 6, 7, 9];
  const childFace = (age, i) => `<svg viewBox="0 0 100 135" aria-hidden="true">
      <rect x="6" y="6" width="88" height="76" rx="8" fill="${['#f3e6cf', '#e6eedc', '#e3ebf1', '#f5e3dc', '#ece5f1', '#f1ecd8'][i % 6]}"/>
      <g transform="translate(50 50) scale(0.58)">${A.kid(i ? i - 1 : 4)}</g>
      ${i === 0 ? `<g transform="translate(80 20)">${A.star(11)}</g>` : ''}
      <text x="50" y="120" text-anchor="middle" font-family="ui-rounded, 'SF Pro Rounded', system-ui, sans-serif" font-weight="700" font-size="38" fill="#3f3529">${age}</text></svg>`;
  R['13.3b'] = {
    amounts: { label: 'Cards', values: [0, 1], sequence: [0, 1], names: ['0 to 10', 'Children'] },
    settings: [{ id: 'age', label: 'Her age', choices: Array.from({ length: 11 }, (_, v) => [String(v), String(v)]), value: '4', store: false }],
    actions: [{ id: 'turn', label: 'Turn around' }],
    mount(stage, kit, { settings = {} } = {}) {
      let age = +(settings.age ?? 4);
      const r = rounds(stage, kit, round => (round === 0
        ? KM.orderSlots(stage, kit, { row: { fill: true }, seed: 133 })
        : KM.orderSlots(stage, kit, { className: 'ages', row: { fill: false }, slots: 6, values: [age, ...OTHERS], face: childFace, markers: true, seed: 134 })), 0);
      return Object.assign(r, {
        action(id) { if (id === 'turn' && r.round === 1) r.o.turnAround(); },
        setting(id, value) { if (id === 'age') { age = +value; if (r.round === 1) r.setAmount(1); } },
        age: () => age,
      });
    },
  };
  R['13.3c'] = KMPage.definition(51, '13.3');

  // --- 13.4a Count Forward and Backward: each round's start and stop ---
  const RUNS = [['forward', 6, 10], ['forward', 3, 10], ['forward', 9, 10], ['back', 10, 0], ['back', 10, 3], ['back', 7, 2]];
  R['13.4a'] = {
    amounts: { label: 'Count', values: [0, 1, 2, 3, 4, 5], sequence: [0, 1, 2, 3, 4, 5], names: RUNS.map(([, a, b]) => `${a} to ${b}`) },
    mount(stage, kit) {
      const row = KM.countRow(stage, kit, { count: true, back: true, forward: [6, 10], backward: [10, 0], seed: 134 });
      return Object.assign(row, {
        setAmount(k) {
          const [way, a, b] = RUNS[k ?? 0];
          row.setRange(way === 'forward' ? { forward: [a, b] } : { back: [a, b] });
          kit.log({ event: 'count-range', way, from: a, to: b });
        },
      });
    },
  };

  // --- 13.4b Put 4 Numbers in Order from Greatest to Least ---
  R['13.4b'] = {
    rounds: true,
    actions: [{ id: 'blocks', label: 'Blocks' }],
    mount(stage, kit) {
      const o = KM.orderSlots(stage, kit, { row: { fill: true, order: 'down' }, slots: 4, direction: 'down', values: [8, 5, 10, 0], blocks: true, seed: 135 });
      let deals = 0;
      return Object.assign(o, {
        nextRound() { deals += 1; o.deal(fourCards(deals + 40)); },
        again() { o.deal(deals ? fourCards(deals + 40) : [8, 5, 10, 0]); },
        action(id) { if (id === 'blocks') o.toggleBlocks(); },
        o,
      });
    },
  };

  // --- 13.4c Play Greatest to Least ---
  R['13.4c'] = {
    rounds: true,
    actions: [{ id: 'my-cards', label: 'My cards' }],
    mount: (stage, kit) => KM.orderGame(stage, kit, { direction: 'down' }),
  };
  R['13.4d'] = KMPage.definition(52, '13.4');
})();

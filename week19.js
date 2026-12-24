/* Week 19 (Unit 6), the parts reused from earlier units: symmetric designs on the folded sheet with Start one
   (19.1a, from 8.2b), Make 10 Go Fish (19.2a, as 7.3a) and Tally War (19.3a, KM.war with her tally cards
   against the adult's number cards). The double ten-frame parts are in teens.js, the dimes in dimes.js and
   the workbook pages in pagesU6.js. */
(() => {
  const R = KM.registry;
  const PB = KM.PB;
  const B = (kind, x, y, turn = 0) => ({ kind, x, y, turn });

  // --- 19.1a Make Symmetric Designs: 8.2b's folded sheet, starting empty; Start one lays a small left half ---
  const FOLD = 3.8;
  const SHEET = { x: 0.1, y: 0.1, w: 7.4, h: 8.0 };
  // Left halves of three to four blocks, each touching the fold (x is from the fold, as in 8.2b's designs).
  const STARTERS = [
    [B('triangle', -3.021, 0, 1), B('square', -2.232, 0), B('hexagon', -0.866, 0, 1)],
    [B('square', -0.5, -1), B('square', -0.5, 0), B('square', -0.5, 1), B('triangle', -1.289, 0, 1)],
    [B('square', -0.5, 0), B('square', -1.5, 0), B('triangle', -2.289, 0, 1)],
  ];
  R['19.1a'] = {
    actions: [{ id: 'start', label: 'Start one' }],
    mount(stage, kit, context) {
      const h = R['8.2b'].mount(stage, kit, context);
      h.setAmount(SYMMETRIC_OWN());
      const api = h.api;
      let next = 0;
      let given = [];
      function start() {
        h.again();
        const left = STARTERS[next % STARTERS.length];
        next += 1;
        // Centered top to bottom on the sheet, as 8.2b centers its designs.
        const whole = [...left, ...left.map(PB.mirror)];
        const ys = whole.flatMap(b => PB.corners(b.kind, b)).map(p => p[1]);
        const dy = SHEET.y + SHEET.h / 2 - (Math.min(...ys) + Math.max(...ys)) / 2;
        given = left.map(b => ({ ...b, x: b.x + FOLD, y: b.y + dy }));
        given.forEach(b => api.add(b.kind, b, { locked: true, tag: 'given' }));
        api.redraw();
        kit.sound.tap();
        kit.log({ event: 'start-one', blocks: given.length });
      }
      return {
        setAmount() {},
        action(id) { if (id === 'start') start(); },
        again() { given = []; h.again(); },
        destroy: h.destroy,
        api,
        get given() { return given.length; },
        // The right side's answer, for the test.
        answer: () => given.map(b => { const m = PB.mirror({ ...b, x: b.x - FOLD }); return { ...m, x: m.x + FOLD }; }),
      };
    },
  };
  // 8.2b's last design is Your own, an empty sheet.
  const SYMMETRIC_OWN = () => KM.SYMMETRIC_DESIGNS.length - 1;

  // --- 19.2a Make 10 Go Fish, as 7.3a ---
  R['19.2a'] = R['7.3a'];

  // --- 19.3a Tally War: her tally cards 1 to 10 against the adult's number cards 1 to 10 ---
  // A tally card: an index card standing up, with neat tallies in two rows of five.
  function tallyCard(n) {
    const rows = [Math.min(n, 5), Math.max(0, n - 5)];
    // A bundle of five sits in the middle of the card, and the next tallies start under its first line.
    const box = y => ({ x: 25, y, w: 51, h: 54 });
    const boxes = n > 5 ? [box(19), box(77)] : [box(46)];
    const marks = rows.map((k, i) => (k ? KMTally.strokes(k, boxes[i], { left: true }) : [])
      .map(([x1, y1, x2, y2]) => `<path d="M${x1} ${y1} L${x2} ${y2}"/>`).join('')).join('');
    const el = document.createElement('div');
    el.className = 'race-card tally-war-card face-down';
    el.dataset.n = n;
    el.setAttribute('role', 'img');
    el.setAttribute('aria-label', 'tally card');
    el.innerHTML = `<span class="rc-front"><svg viewBox="0 0 100 135" aria-hidden="true">
      <rect class="ic-face" x="1" y="1" width="98" height="133" rx="6"/><path class="ic-rule" d="M8 14 H92"/>
      <g class="tw-tallies">${marks}</g></svg></span><span class="rc-back"></span>`;
    return el;
  }
  const ONE_TO_TEN = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
  R['19.3a'] = {
    mount: (stage, kit) => KM.war(stage, kit, { decks: { her: ONE_TO_TEN, adult: ONE_TO_TEN }, faces: { her: tallyCard } }),
  };
})();

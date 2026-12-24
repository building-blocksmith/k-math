/* Week 25: Subtraction Practice. Symmetric designs (25.1a, Unit 2's 8.2b), subtracting on the ten-frame both
   ways (25.1b), 1 or 2 less with number cards (25.2a, Unit 4's 14.4c), Race to 0 with equations (25.2b),
   coins at a glance (25.3a), Subtraction War to 5 and to 10 (25.3b, 25.4b). Pages 97 to 100. */
(() => {
  const R = KM.registry;
  const M = '\u2212';
  const pair = v => [Math.floor(v / 100), v % 100];

  // 25.1a Make Symmetric Designs: 8.2b's folded paper, empty; Start a design lays the Guide's left side.
  R['25.1a'] = {
    actions: [{ id: 'start', label: 'Start a design' }],
    mount(stage, kit, options) {
      const inner = R['8.2b'].mount(stage, kit, options);
      const OWN = KM.SYMMETRIC_DESIGNS.length - 1, START = 0;
      let design = OWN;
      inner.setAmount(OWN);
      return {
        setAmount() {},
        action(id) { if (id === 'start') { design = START; inner.setAmount(START); kit.sound.tap(); } },
        again() { design = OWN; inner.setAmount(OWN); },
        destroy: inner.destroy,
        api: inner.api, answer: inner.answer,
        get started() { return design === START; },
      };
    },
  };

  // 25.1b Subtract on the Ten-Frame: the paper above, the frame with the pencil, a pile of blocks beside it.
  R['25.1b'] = {
    amounts: { label: 'Problem', pair: { a: [0, 10], b: [0, 10], under: true, join: 'minus' }, sequence: [803, 902, 1003, 804, 703, 605, 707, 800] },
    actions: [{ id: 'write', label: 'Write' }],
    mount(stage, kit) {
      const scene = KM.makeScene(stage, 'divider-table both-ways');
      const check = KM.checkButton();
      const row = KM.buttonRow(scene, [check]);
      const paper = KM.problemPaper(scene, kit);
      const mat = KM.surface(scene, 'join-mat');
      const f = KM.pencilFrame(scene, kit, { pile: true, lift: true });
      let v = 803, first = true, writing = null;
      function layout() {
        const w = scene.clientWidth, h = scene.clientHeight - row.offsetHeight - 14;
        const top = Math.max(w < 520 ? 60 : 80, Math.min(h * 0.26, 150));
        paper.place({ x: 0, y: 0, w, h: top });
        const m = { x: 0, y: top + 10, w, h: h - top - 10 };
        KM.fit(mat, m);
        f.place({ x: m.x + 8, y: m.y + 6, w: m.w - 16, h: m.h - 12 });
      }
      // The first problem's eight blocks are placed for her; after that she fills the frame from the pile.
      function build(next) {
        v = next ?? v;
        paper.clear();
        KM.clearReveal(scene);
        f.set(first && v === 803 ? 8 : 0);
        writing = null;
        layout();
        kit.log({ event: 'problem', v: pair(v) });
      }
      check.addEventListener('click', () => {
        kit.sound.unlock();
        const [a, b] = pair(v);
        f.check();
        if (paper.problem) paper.answerFaint(a - b);
        kit.log({ event: 'both-ways-check', v: pair(v), left: f.count(), split: f.split });
      });
      const observer = KM.watchSize(scene, layout);
      layout();
      build(803);
      return {
        setAmount(next) { if (next !== 803 || !first) first = false; build(next); },
        action(id) {
          if (id !== 'write' || writing) return;
          const [a, b] = pair(v);
          writing = paper.write(`${a} ${M} ${b} =`);
        },
        again() { build(v); }, destroy() { observer.disconnect(); f.destroy(); scene.remove(); },
        f, paper,
      };
    },
  };
  R['25.1c'] = KMPage.definition(97, '25.1');

  // 25.2a Find 1 or 2 Less with Number Cards: 14.4c's stack; Less by 2 takes the 1 card out.
  R['25.2a'] = {
    rounds: true,
    settings: [{ id: 'by', label: 'Less by', choices: [['1', '1'], ['2', '2']], value: '1' }],
    mount(stage, kit, { settings }) {
      const inner = KM.flipAnswer(stage, kit, { op: 'less', passes: [{ by: 1, deck: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10] }, { by: 2, deck: [2, 3, 4, 5, 6, 7, 8, 9, 10] }] });
      if (settings.by === '2') inner.setting('pass', 1);
      return {
        ...inner,
        setAmount() {},
        setting(id, value) { if (id === 'by') inner.setting('pass', value === '2' ? 1 : 0); },
        get turned() { return inner.turned; }, get pass() { return inner.pass; }, get left() { return inner.left; },
      };
    },
  };

  // 25.2b Play Race to 0: both frames full, twelve cards (four each of 0, 1 and 2), the equation by each move.
  R['25.2b'] = {
    rounds: true,
    mount: (stage, kit) => KM.frameRace(stage, kit, { op: 'less', deck: [0, 0, 0, 0, 1, 1, 1, 1, 2, 2, 2, 2], equation: true, exact: true, seed: 252 }),
  };
  R['25.2c'] = KMPage.definition(98, '25.2');

  // 25.3a How Many Cents?: a dime and a penny to name; then coins under the paper for a quick look (cents.js).
  const CENTS = [0, 12, ...KM.shuffle([11, 13, 14, 15, 16, 17, 18, 19], KM.seeded(253)), 20];
  R['25.3a'] = KM.centsPeek({ sequence: CENTS, peek: 3000 });

  // 25.3b and 25.4b Play Subtraction War: four sets of 0 to 5, then of 0 to 10.
  R['25.3b'] = { rounds: true, mount: (stage, kit) => KM.subtractionWar(stage, kit, { most: 5, helpers: 2, seed: 253 }) };
  R['25.3c'] = KMPage.definition(99, '25.3');
  R['25.4a'] = { icon: 'twoHands' };
  R['25.4b'] = { rounds: true, mount: (stage, kit) => KM.subtractionWar(stage, kit, { most: 10, helpers: 2, seed: 254 }) };
  R['25.4c'] = KMPage.definition(100, '25.4');
})();

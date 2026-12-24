/* Week 30: time of day. The calendar review opens each activity; then the times-of-day chart, the Hour, Minute
   and Second board, My Day, and paper with written times. Pages 117 to 120.
   The warm-ups are earlier units' games: word problems on Unit 8's ten-frame (KM.pencilFrame, no pencil) with
   Unit 5's card row (30.1a), penny riddles (30.3a, 24.3b's KM.pennyRiddles) and Make 10 Go Fish (30.4a, 7.3a).
   30.2a counts on 28.1b's 100 chart (KM.chartScene) with a Count by setting. */
(() => {
  const R = KM.registry;
  const M = '\u2212';

  // 30.1a Addition and Subtraction Word Problems: a ten-frame and a pile of blocks (a tap on the pile or an empty
  // box adds a block; a tap on a block takes one away, and it stays as a dotted ring), and the card row with
  // number cards 0 to 10 and the +, − and = cards. Check rings the two parts and lays the equation faintly.
  const STORIES = [[5, '+', 4], [6, '+', 2], [6, M, 2], [6, M, 4]];
  R['30.1a'] = {
    amounts: { label: 'Story', values: [0, 1, 2, 3], sequence: [0, 1, 2, 3], names: STORIES.map(([a, sign, b]) => `${a} ${sign} ${b}`) },
    mount(stage, kit) {
      const scene = KM.makeScene(stage, 'divider-table story-frame');
      const check = KM.checkButton();
      const row = KM.buttonRow(scene, [check]);
      const mat = KM.surface(scene, 'join-mat');
      const f = KM.pencilFrame(scene, kit, { pile: true, lift: true, pencil: false, ring: true, fill: true });
      const eq = KM.equationRow(scene, kit, { slots: ['n', '+', 'n', '=', 'n'], signs: ['+', M, '='] });
      let k = 0, matBox = null;
      function layout() {
        const w = scene.clientWidth, h = scene.clientHeight - row.offsetHeight - 14;
        const b = KM.tableBoxes(w, h, { row: true, tray: true, supplyShare: 0.001 });
        // Fourteen cards (with +, − and =) on a phone: a taller tray, so they sit in two rows at a size to drag.
        if (w < 520) {
          const extra = Math.min(44, b.mat.h * 0.25);
          b.tray.y -= extra; b.tray.h += extra; b.row.y -= extra; b.mat.h -= extra;
        }
        matBox = b.mat;
        KM.fit(mat, b.mat);
        f.place({ x: b.mat.x + 8, y: b.mat.y + 6, w: b.mat.w - 16, h: b.mat.h - 12 });
        eq.place(b.row, b.tray);
      }
      function build(next) {
        k = next ?? 0;
        KM.clearReveal(scene);
        f.set(0);
        eq.reset();
        layout();
        kit.log({ event: 'story', story: STORIES[k] });
      }
      // The boxes from i0 up to i1, in scene pixels.
      function boxes(i0, i1) {
        const sb = scene.getBoundingClientRect();
        const cells = [...f.frame.querySelectorAll('.cell')].slice(i0, i1).map(c => c.getBoundingClientRect());
        const x0 = Math.min(...cells.map(r => r.left)), x1 = Math.max(...cells.map(r => r.right));
        const y0 = Math.min(...cells.map(r => r.top)), y1 = Math.max(...cells.map(r => r.bottom));
        return { x: x0 - sb.left, y: y0 - sb.top, w: x1 - x0, h: y1 - y0 };
      }
      check.addEventListener('click', () => {
        kit.sound.unlock();
        const [a, sign, b] = STORIES[k];
        const parts = sign === '+' ? [[0, a, 0], [a, a + b, 1]] : [[0, a - b, 0], [a - b, a, 1]];
        const layer = KM.reveal(scene, parts.filter(([i0, i1]) => i1 > i0).map(([i0, i1, tone]) => ({ box: boxes(i0, i1), n: i1 - i0, tone })), kit);
        // No room under the frame (a phone): the numbers go above it.
        const fr = f.frame.getBoundingClientRect(), sb = scene.getBoundingClientRect();
        if (matBox.y + matBox.h - (fr.bottom - sb.top) < 60) {
          layer.querySelectorAll('.reveal-num').forEach(badge => {
            const size = parseFloat(badge.style.getPropertyValue('--size')) || 44;
            badge.style.top = Math.max(0, fr.top - sb.top - size - 14) + 'px';
          });
        }
        eq.check([a, sign, b, '=', sign === '+' ? a + b : a - b]);
        kit.sound.tap();
        kit.log({ event: 'story-check', story: STORIES[k], frame: f.count(), taken: f.lifted });
      });
      const observer = KM.watchSize(scene, layout);
      layout();
      build(0);
      return { setAmount: build, again() { build(k); }, destroy() { observer.disconnect(); f.destroy(); eq.destroy(); scene.remove(); }, f, eq, get story() { return STORIES[k]; } };
    },
  };

  // 30.2a Count to 100 by 1s, 5s and 10s on the 100 Chart (28.1b's chart): Count by picks the step and clears the
  // lights; she taps each number as she says it, and it lights; Count with me lights the chosen step to 100.
  const STEPS = { one: 1, five: 5, ten: 10 };
  R['30.2a'] = {
    settings: [{ id: 'by', label: 'Count by', choices: [['one', '1s'], ['five', '5s'], ['ten', '10s']], value: 'one', store: false }],
    mount(stage, kit, { settings }) {
      const count = KM.countButton();
      const s = KM.chartScene(stage, kit, { className: 'count-by-chart', counts: [], end: 100, extraButtons: [count] });
      let by = settings.by || 'one';
      count.addEventListener('click', async () => {
        kit.sound.unlock();
        KM.clearReveal(s.scene);
        kit.roundNote('');
        const step = STEPS[by];
        if (await s.chart.count({ by: step, end: 100 })) kit.roundNote(`By ${step === 1 ? 'ones' : step === 5 ? 'fives' : 'tens'}: to 100.`);
      });
      return {
        chart: s.chart, scene: s.scene, get by() { return by; },
        setAmount() {},
        setting(id, v) {
          if (id !== 'by') return;
          by = v;
          s.chart.reset();
          kit.roundNote('');
          kit.log({ event: 'count-by', by: STEPS[v] });
        },
        again() { s.chart.reset(); kit.roundNote(''); },
        destroy: s.destroy,
      };
    },
  };

  // 30.3a Penny Riddles: each riddle starts with every penny tails up; she turns the heads over.
  R['30.3a'] = KM.pennyRiddles({ sequence: [801, 502, 906, 808, 1007, 700], tails: true, from: 1 });

  // 30.4a Make 10 Go Fish, as 7.3a.
  R['30.4a'] = R['7.3a'];
  const rings = [['today', 'Today'], ['yesterday', 'Yesterday'], ['tomorrow', 'Tomorrow']].map(([id, label]) => ({ id, label }));
  const calendarRoutes = { today: 'calendar', yesterday: 'calendar', tomorrow: 'calendar' };

  // A part that opens on the calendar and has more sections; each part returns the review with handy getters.
  function withReview(stage, kit, sections, routes = {}) {
    const part = KMCal.review(stage, kit, { first: 'calendar', sections: { calendar: () => KMCal.wall(stage, kit), ...sections }, routes: { ...calendarRoutes, ...routes } });
    return {
      part,
      get section() { return part.section; },
      sectionOf: name => part.sectionOf(name),
      setAmount(a) { part.setAmount(a); },
      action(id) { part.action(id); },
      again() { part.again(); },
      destroy() { part.destroy(); },
    };
  }
  KMCal.withReview = withReview;

  // 30.1b: the calendar, then the times-of-day chart.
  R['30.1b'] = {
    actions: [...rings, { id: 'chart', label: 'Chart' }],
    mount: (stage, kit) => withReview(stage, kit, { chart: () => KMDay.chart(stage, kit) }),
  };
  // 30.1c: her chart, on the card.
  Object.defineProperty(KM.cardIcons, 'times-chart', { get: () => KMDay.chartIcon(), enumerable: true });
  R['30.1c'] = { icon: 'times-chart' };
  R['30.1d'] = KMPage.definition(117, '30.1');

  // 30.2b: the calendar, then the Hour, Minute and Second board.
  R['30.2b'] = {
    actions: [...rings, { id: 'board', label: 'Board' }],
    mount: (stage, kit) => withReview(stage, kit, { board: () => KMDay.board(stage, kit) }),
  };
  R['30.2c'] = KMPage.definition(118, '30.2');

  // 30.3b: the calendar, then My Day.
  R['30.3b'] = {
    actions: [...rings, { id: 'chart', label: 'Chart' }, { id: 'write', label: 'Write' }, { id: 'add', label: 'Add' }],
    mount(stage, kit) {
      const h = withReview(stage, kit, { chart: () => KMDay.myDay(stage, kit) });
      h.action = id => {
        if (id === 'write' || id === 'add') { const day = h.part.show('chart'); day[id](); return; }
        h.part.action(id);
      };
      return h;
    },
  };
  R['30.3c'] = KMPage.definition(119, '30.3');

  // 30.4b: the calendar, My Day, and paper: Write writes 9:00; Next round writes 10:00, 4:00 and 6:00;
  // Parts lights the hour, the colon, then the minutes. My Day again lights the times on the hour.
  R['30.4b'] = {
    amounts: { label: 'Time', values: [9], sequence: [9, 10, 4, 6] },
    actions: [...rings, { id: 'myday', label: 'My Day' }, { id: 'paper', label: 'Paper' }, { id: 'write', label: 'Write' }, { id: 'parts', label: 'Parts' }],
    mount(stage, kit) {
      let hour = 9;
      let wrote = false;
      const h = withReview(stage, kit, { myday: () => KMDay.myDay(stage, kit, { edit: false }), paper: () => KMDay.paper(stage, kit, { lines: 4 }) });
      h.action = id => {
        if (id === 'write' || id === 'parts') {
          const paper = h.part.show('paper');
          if (id === 'write') { wrote = true; paper.write(hour); } else paper.parts();
          return;
        }
        h.part.action(id);
        if (id === 'myday') h.part.sectionOf('myday').light(wrote);
      };
      h.setAmount = a => {
        const first = hour === a && !wrote;
        hour = a;
        if (!first && h.part.section === 'paper') { wrote = true; h.part.sectionOf('paper').write(a); }
      };
      Object.defineProperty(h, 'hour', { get: () => hour });
      return h;
    },
  };
  R['30.4c'] = KMPage.definition(120, '30.4');
})();

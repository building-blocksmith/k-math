/* Week 23: Take-Away Subtraction. Addition War as a warm-up (23.1a), subtracting without numbers (23.1b) and
   with blocks on paper (23.1c), addition equations with blocks (23.2a), the minus sign written on a blank card
   (23.2b) and stories acted out with toys (23.2c), subtraction on fingers (23.3b), measuring lines with squares
   (23.4a) and crackers eaten off a plate (23.4b). Pages 89 to 92.
   The minus sign first shows in 23.2b, when Write writes it; nothing in Lesson 23.1 shows it. */
(() => {
  const R = KM.registry;
  const M = '\u2212';
  const pair = v => [Math.floor(v / 100), v % 100];
  const toys = k => Array.from({ length: k }, (_, i) => ({ id: TKToys.names[i], label: `a ${TKToys.names[i]}`, html: TKToys.svg(i) }));

  // 23.1a Play Addition War: as 17.4b, with both pairs on the helper ten-frames.
  R['23.1a'] = { rounds: true, mount: (stage, kit) => KM.additionWar(stage, kit, { helpers: 2, seed: 231 }) };

  // 23.1b Subtracting without Numbers: six everyday scenes under Show.
  R['23.1b'] = {
    settings: [{ id: 'show', label: 'Show', choices: [['pencils', 'Pencils'], ['water', 'Water'], ['books', 'Books'], ['tower', 'Tower'], ['clay', 'Clay'], ['crackers', 'Crackers']], value: 'pencils' }],
    mount(stage, kit, { settings }) { TKToys.install(); return KM.takeScenes(stage, kit, { scene: settings.show || 'pencils' }); },
  };

  // A paper on the mat, its things set out, and what she drags off stays beside it.
  const paperAt = b => {
    const w = Math.min(b.w * 0.62, b.h * 1.3), h = Math.min(b.h * 0.9, w * 0.78);
    return { paper: { x: b.x + b.w * 0.04, y: b.y + (b.h - h) / 2, w, h } };
  };

  // 23.1c Subtracting with Numbers: blocks on paper; she drags some off. Check rings both groups with numerals.
  R['23.1c'] = {
    amounts: { label: 'Blocks', pair: { a: [1, 5], b: [0, 5], under: true, join: 'minus' }, sequence: [503, 401, 303, 501, 400] },
    mount(stage, kit) {
      const part = KM.takePart(stage, kit, {
        className: 'take-paper', pieces: { maple: 5 }, areas: [{ id: 'paper', kind: 'paper', label: 'a sheet of paper' }], arrange: paperAt,
        onCheck: () => part.m.check([{ where: 'paper' }, { where: 'aside', tone: 1 }]),
      });
      let v = 503;
      function build(next) { v = next ?? 503; part.m.set({ paper: pair(v)[0] }); kit.log({ event: 'take-round', v: pair(v) }); }
      build(503);
      return { setAmount: build, again() { build(v); }, destroy: part.destroy, m: part.m };
    },
  };
  R['23.1d'] = KMPage.definition(89, '23.1');

  // 23.2a Model Addition Equations with Counters: a + b = with blocks under each number, joined; the answer card.
  R['23.2a'] = {
    amounts: { label: 'Equation', pair: { a: [0, 10], b: [0, 10], sum: 10, join: 'plus' }, sequence: [302, 401, 3, 203, 600] },
    mount(stage, kit) {
      const scene = KM.makeScene(stage, 'join-table model-eq');
      const check = KM.checkButton();
      const row = KM.buttonRow(scene, [check]);
      const mat = KM.surface(scene, 'join-mat');
      const j = KM.joinGroups(scene, kit, { supply: { maple: 10 } });
      const eq = KM.equationRow(scene, kit, { slots: ['n', '+', 'n', '=', 'n'] });
      let v = 302;
      function layout() {
        const w = scene.clientWidth, h = scene.clientHeight - row.offsetHeight - 14;
        // A short phone in landscape: a narrower supply, so the mat is wide enough for blocks she can drag.
        const b = KM.tableBoxes(w, h, { row: true, tray: true, supplyShare: 0.22 });
        // The row goes above the mat, so the blocks go under the numbers.
        const rowB = { x: b.mat.x, y: b.mat.y, w: b.mat.w, h: b.row.h };
        eq.place(rowB, b.tray);
        const s0 = eq.slotBox(0), s2 = eq.slotBox(2);
        const c0 = s0.x + s0.w / 2, c2 = s2.x + s2.w / 2;
        // Top to bottom: the row, the mat, then the supply (or the supply beside them, on a wide or short stage).
        const beside = b.supply.x >= b.mat.x + b.mat.w - 1;
        const top = rowB.y + rowB.h + 6, bottom = beside ? b.row.y + b.row.h : b.mat.y + b.mat.h + b.row.h + 6;
        const supply = beside ? { ...b.supply, h: Math.max(b.supply.h, bottom - b.supply.y - 4) } : { ...b.supply, y: bottom + 8, h: b.row.y + b.row.h - bottom - 8 };
        // The mat's two halves sit under the two numbers, unless that makes the blocks too small to drag well.
        const fitFor = (mw0, mh0) => Math.max(...[5, 4, 3].map(c => Math.min(mw0 / (2 * c * 1.1 + 1.6), mh0 / (Math.ceil(10 / c) * 1.1 + 0.7), 84)));
        let mw = Math.min(b.mat.w, (c2 - c0) / 0.46);
        if (fitFor(mw, bottom - top) < 52) mw = b.mat.w;
        const mx = Math.max(b.mat.x, Math.min(b.mat.x + b.mat.w - mw, c0 - mw * 0.27));
        const matBox = { x: mx, y: top, w: mw, h: bottom - top };
        KM.fit(mat, matBox);
        j.place({ mat: matBox, tray: supply });
      }
      function build(next) {
        v = next ?? 302;
        const [a, c] = pair(v);
        j.clear();
        eq.reset();
        eq.set([a, '+', c, '=', null], { fixed: true });
        kit.log({ event: 'model-eq', a, b: c });
      }
      check.addEventListener('click', () => {
        kit.sound.unlock();
        const [a, c] = pair(v);
        j.check({ numbers: true });
        eq.check([a, '+', c, '=', a + c]);
      });
      const observer = KM.watchSize(scene, layout);
      layout();
      build(302);
      return { setAmount: build, again() { build(v); }, destroy() { observer.disconnect(); scene.remove(); }, j, eq };
    },
  };

  // 23.2b Introduce Minus Sign: Write writes − on a blank card, which then joins her tray; three toys on paper.
  R['23.2b'] = {
    actions: [{ id: 'write', label: 'Write' }],
    mount(stage, kit) {
      TKToys.install();
      let written = false, writing = null, blankBox = null;
      const part = KM.takePart(stage, kit, {
        className: 'take-paper minus-sign', pieces: toys(3), areas: [{ id: 'paper', kind: 'paper', label: 'a sheet of paper' }], arrange: paperAt,
        row: ['n', M, 'n', '=', 'n'], signs: ['='],
        // Until Write, the blank card lies at the right end of the card row, where the minus card will go.
        adjust(b) {
          if (written || !b.row) return;
          const ch = Math.max(44, Math.min(b.row.h * 0.72, 96)), cw = ch * 150 / 110;
          blankBox = { x: b.row.x + b.row.w - cw - 4, y: b.row.y + (b.row.h - ch) / 2, w: cw, h: ch };
          b.row = { ...b.row, w: b.row.w - cw - 12 };
        },
        onCheck() {
          part.m.check([{ where: 'paper' }]);
          if (part.eq.values()[4] === 1) part.eq.light(4);
        },
      });
      const blank = KM.blankSignCard(kit);
      part.scene.append(blank.el);
      function placeBlank() {
        blank.el.hidden = written;
        if (!written && blankBox) KM.fit(blank.el, blankBox);
      }
      const observer = KM.watchSize(part.scene, placeBlank);
      function build() { part.m.set({ paper: 3 }); part.eq.reset(); placeBlank(); kit.log({ event: 'minus-round' }); }
      part.layout();
      build();
      return {
        setAmount() {},
        action(id) {
          if (id !== 'write' || writing || written) return;
          writing = blank.write(M).then(async () => {
            await KM.wait(500 / kit.drawPace());
            written = true;
            writing = null;
            // The − card joins her cards: her tray now has it beside the =.
            const before = part.eq.values();
            part.remakeRow({ signs: [M, '='] });
            part.eq.set(before);
            placeBlank();
            kit.log({ event: 'sign-written', sign: M });
          });
        },
        again() { build(); },
        destroy() { observer.disconnect(); part.destroy(); },
        get written() { return written; }, m: part.m, get eq() { return part.eq; }, blank,
      };
    },
  };

  // 23.2c Act Out Word Problems: toys from the basket onto the paper, the friend's off beside it, then the cards.
  R['23.2c'] = {
    amounts: { label: 'Story', pair: { a: [1, 5], b: [0, 5], under: true, join: 'give' }, sequence: [401, 502, 400, 303] },
    mount(stage, kit) {
      TKToys.install();
      let v = 401;
      const part = KM.takePart(stage, kit, {
        className: 'take-paper act-out-minus', pieces: toys(5), supply: 'basket', areas: [{ id: 'paper', kind: 'paper', label: 'a sheet of paper' }], arrange: paperAt,
        row: ['n', M, 'n', '=', 'n'], signs: [M, '='], supplyShare: 0.22,
        onCheck() {
          const [a, b] = pair(v);
          part.m.check([{ where: 'paper' }]);
          part.eq.check([a, M, b, '=', a - b]);
        },
      });
      function build(next) { v = next ?? 401; part.m.set({}); part.eq.reset(); kit.log({ event: 'story', story: pair(v) }); }
      build(401);
      return { setAmount: build, again() { build(v); }, destroy: part.destroy, m: part.m, get eq() { return part.eq; } };
    },
  };
  R['23.2d'] = KMPage.definition(90, '23.2');

  // 23.3a Fingers Up and Fingers Down to 5 and 10: a direction card.
  R['23.3a'] = { icon: 'hands' };

  // 23.3b Use Fingers to Show Subtraction: the cards a − b =; Check folds fingers down on a drawn hand.
  R['23.3b'] = {
    amounts: { label: 'Equation', pair: { a: [0, 5], b: [0, 5], under: true, join: 'minus' }, sequence: [502, 403, 301, 504, 202, 401] },
    mount(stage, kit) {
      KMArt.install();
      const scene = KM.makeScene(stage, 'join-table finger-minus');
      const check = KM.checkButton();
      const row = KM.buttonRow(scene, [check]);
      const mat = KM.surface(scene, 'join-mat eq-mat');
      const eq = KM.equationRow(scene, kit, { slots: ['n', M, 'n', '=', 'n'], signs: [] });
      const hand = document.createElement('div');
      hand.className = 'fold-hand';
      hand.setAttribute('role', 'img');
      scene.append(hand);
      let v = 502, folding = 0;
      function layout() {
        const w = scene.clientWidth, h = scene.clientHeight - row.offsetHeight - 14;
        const b = KM.tableBoxes(w, h, { row: true, tray: true, supplyShare: 0.001 });
        KM.fit(mat, b.mat);
        const hh = Math.min(b.mat.h * 0.9, b.mat.w * 0.5 * 1.25), hw = hh * 0.8;
        KM.fit(hand, { x: b.mat.x + (b.mat.w - hw) / 2, y: b.mat.y + (b.mat.h - hh) / 2, w: hw, h: hh });
        eq.place(b.row, b.tray);
      }
      const draw = up => {
        hand.innerHTML = `<svg viewBox="0 0 160 200" aria-hidden="true">${KMArt.hand(up)}</svg>`;
        hand.setAttribute('aria-label', `a hand with ${up} fingers up`);
        hand.dataset.up = up;
      };
      function build(next) {
        v = next ?? 502;
        const [a, b] = pair(v);
        folding += 1;
        hand.hidden = true;
        eq.reset();
        eq.set([a, M, b, '=', null], { fixed: true });
        kit.log({ event: 'finger-eq', a, b });
      }
      check.addEventListener('click', async () => {
        kit.sound.unlock();
        const [a, b] = pair(v);
        const run = ++folding;
        hand.hidden = false;
        draw(a);
        kit.sound.tap();
        // One finger tucks down at a time.
        for (let k = 1; k <= b; k += 1) {
          await KM.wait(650 / kit.drawPace());
          if (run !== folding) return;
          draw(a - k);
          kit.sound.tap();
        }
        await KM.wait(400 / kit.drawPace());
        if (run !== folding) return;
        eq.check([a, M, b, '=', a - b]);
        if (eq.values()[4] === a - b) eq.light(4);
        kit.log({ event: 'fold-check', a, b, up: a - b });
      });
      const observer = KM.watchSize(scene, layout);
      layout();
      build(502);
      return { setAmount: build, again() { build(v); }, destroy() { folding += 1; observer.disconnect(); scene.remove(); }, eq, get up() { return hand.hidden ? null : +hand.dataset.up; } };
    },
  };
  R['23.3c'] = KMPage.definition(91, '23.3');

  // 23.4a Measure with Repeating Units: five lines on a sheet, squares from the tray, a card to write each length.
  // KM.measureLines({ lengths, keep, seed }) is the part; 29.2a uses it with keep: true (a square stays where
  // she drops it along the line, so she closes the gaps herself) and its own first lengths.
  KM.measureLines = ({ lengths: firstLengths, keep = false, seed = 234 }) => ({
    rounds: true,
    toggles: [{ id: 'faint', label: 'Faint number', value: false }, { id: 'cards', label: 'Number cards', value: false }],
    mount(stage, kit) {
      const Mz = KMMeasure;
      const check = KM.checkButton();
      const d = KM.drawn(stage, kit, { className: 'measure-lines', buttons: [check] });
      const U = Mz.U || 40;
      const W = 14.2 * U, Hh = 11.6 * U;
      d.size(W, Hh);
      const paper = d.g('lines-paper');
      paper.innerHTML = `<rect x="4" y="4" width="${W - 8}" height="${8.9 * U}" rx="14" fill="#fbf7ee" stroke="#d8ccb6" stroke-width="2"/>`;
      const units = d.g('units');
      const tools = Mz.tools(d, kit, { unit: 'square', supply: 12, layer: units, keep });
      tools.dish({ x: 1.9 * U, y: 9.2 * U, w: 10.4 * U, h: 2.3 * U }, paper);
      const w = KM.writeCards(d, kit, { cards: 10 });
      const cardsG = d.g('length-cards');
      const rand = KM.seeded(seed);
      let lengths = firstLengths.slice();
      const rowY = i => 0.95 * U + i * 1.72 * U;
      const lines = lengths.map((_, i) => tools.addLine(`line${i + 1}`, { start: { x: 1.5 * U, y: rowY(i) }, length: lengths[i] * U, parent: paper }));
      lines.forEach((line, i) => {
        const g = w.make(`len${i + 1}`, { answer: lengths[i] });
        g.setAttribute('transform', `translate(${12.05 * U} ${rowY(i) - 0.45 * U}) scale(${(1.9 * U) / 140})`);
        cardsG.append(g);
      });
      // Check's numbers, each at the start of its line.
      const keyG = d.g('measure-key');
      tools.onLay(() => keyG.replaceChildren());
      function build() {
        KM.clearReveal(d.scene);
        keyG.replaceChildren();
        lines.forEach((line, i) => { line.clear(); line.setLength(lengths[i] * U); w.clear(`len${i + 1}`); w.answer(`len${i + 1}`, lengths[i]); });
        kit.log({ event: 'lines', lengths });
      }
      check.addEventListener('click', () => {
        kit.sound.unlock();
        KM.clearReveal(d.scene);
        lines.forEach(line => line.faint(true));
        keyG.innerHTML = lengths.map((len, i) => `<g class="measure-num" transform="translate(${0.72 * U} ${rowY(i) + 0.5 * U})">
          <circle r="${0.56 * U}" fill="#fffdf6" stroke="#e0b25e" stroke-width="3"/><text y="${0.2 * U}" text-anchor="middle" font-size="${0.62 * U}" font-weight="700" fill="#3f3529">${len}</text></g>`).join('');
        KM.reveal(d.scene, lines.map((line, i) => ({ box: line.faintBox(), tone: i % 2 })), kit);
        kit.sound.tap();
        kit.log({ event: 'measure-check', lengths, laid: lines.map(l => l.list.length) });
      });
      d.fit();
      build();
      return {
        setAmount() {},
        setting(id, value) { if (id === 'faint') w.faint(value); else if (id === 'cards') w.tray(value); },
        nextRound() {
          const pool = KM.shuffle(Array.from({ length: 10 }, (_, k) => k + 1), rand);
          lengths = pool.slice(0, 5);
          build();
        },
        again: build,
        destroy: d.destroy,
        tools, lines, w, get lengths() { return lengths.slice(); },
        dishPoint() { const b = d.svg.querySelector('.m-dish').getBoundingClientRect(); return { x: b.left + b.width / 2, y: b.top + b.height / 2 }; },
        linePoint(i, k) { const line = lines[i]; const q = new DOMPoint(line.start.x + (k + 0.5) * U, line.start.y + U * 0.5).matrixTransform(d.svg.getScreenCTM()); return { x: q.x, y: q.y }; },
      };
    },
  });
  R['23.4a'] = KM.measureLines({ lengths: [5, 1, 8, 10, 3] });

  // 23.4b Create Equations to Match Counters: blocks on a plate are crackers; she drags the eaten ones off.
  R['23.4b'] = {
    amounts: { label: 'Crackers', pair: { a: [1, 10], b: [0, 10], under: true, join: 'eat' }, sequence: [401, 604, 801, 505, 605, 700, 702] },
    mount(stage, kit) {
      let v = 401;
      const plateAt = b => {
        const w = Math.min(b.w * 0.66, b.h * 1.5), h = Math.min(b.h * 0.92, w * 0.7);
        return { plate: { x: b.x + b.w * 0.03, y: b.y + (b.h - h) / 2, w, h } };
      };
      const part = KM.takePart(stage, kit, {
        className: 'take-plate', pieces: { maple: 10 }, areas: [{ id: 'plate', kind: 'plate', label: 'a plate' }], arrange: plateAt,
        row: ['n', M, 'n', '=', 'n'], signs: [M, '='],
        onCheck() {
          const [a, b] = pair(v);
          part.m.check([{ where: 'plate' }]);
          part.eq.check([a, M, b, '=', a - b]);
        },
      });
      function build(next) {
        v = next ?? 401;
        const [a] = pair(v);
        part.m.set({ plate: a });
        part.eq.reset();
        // The first plate comes with the adult's cards: 4 − 1 = 3.
        if (v === 401) part.eq.set([4, M, 1, '=', 3], { fixed: true });
        kit.log({ event: 'plate', v: pair(v) });
      }
      build(401);
      return { setAmount: build, again() { build(v); }, destroy: part.destroy, m: part.m, get eq() { return part.eq; } };
    },
  };
  R['23.4c'] = KMPage.definition(92, '23.4');
})();

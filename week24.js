/* Week 24: Take-Apart Subtraction. The ten-frame with an index card over its end (24.1a), crackers on a plate
   (24.1b), toys split between two rugs (24.1c), 9.1c's secret object (24.2a), ten cookies split by a pencil
   (24.2b), Number Memory 11 to 20 (24.3a), penny riddles (24.3b), tally cards for 11 to 20 (24.4a) and story
   drawings with outlines (24.4b). Pages 93 to 96. */
(() => {
  const R = KM.registry;
  const M = '\u2212';
  const pair = v => [Math.floor(v / 100), v % 100];
  const toys = k => Array.from({ length: k }, (_, i) => ({ id: TKToys.names[i], label: `a ${TKToys.names[i]}`, html: TKToys.svg(i) }));

  // 24.1a Combinations That Make 10: the frame already full; the card covers the last few. She taps the card.
  R['24.1a'] = {
    amounts: { label: 'Under the card', min: 1, max: 5, sequence: [1, 4, 2, 5, 3] },
    mount(stage, kit) {
      const scene = KM.makeScene(stage, 'frame-card covered make-ten');
      const frame = KM.tenFrame();
      scene.append(frame);
      const cells = [...frame.querySelectorAll('.cell')];
      cells.forEach(c => c.append(KM.block('maple')));
      const card = document.createElement('button');
      card.type = 'button';
      card.className = 'index-card';
      card.setAttribute('aria-label', 'index card');
      card.innerHTML = '<span class="index-card-face" style="inset:0"></span>';
      scene.append(card);
      let under = 1, cell = 60;
      function layout() {
        const w = scene.clientWidth, h = scene.clientHeight;
        cell = Math.min(w * 0.94 / 10.4, h * 0.3, 110);
        frame.style.setProperty('--cell', cell + 'px');
        KM.placeFrame(frame, { x: 0, y: (h - cell * 1.24) / 2, w, h: cell * 1.24 });
        const fb = frame.getBoundingClientRect(), sb = scene.getBoundingClientRect();
        const cw = under * cell + cell * 0.3, ch = cell * 1.9;
        KM.fit(card, { x: fb.right - sb.left + cell * 0.2 - cw, y: fb.top - sb.top - (ch - fb.height) / 2, w: cw, h: ch });
      }
      function build(v) {
        under = v ?? 1;
        KM.clearReveal(scene);
        scene.classList.add('covered');
        scene.classList.remove('lifted');
        layout();
        kit.log({ event: 'under', n: under });
      }
      card.addEventListener('click', () => {
        if (scene.classList.contains('lifted')) return;
        kit.sound.unlock();
        scene.classList.add('lifted');
        kit.sound.tap();
        kit.log({ event: 'lift-card', under });
        const seen = cells.slice(0, 10 - under).map(c => c.firstChild), hid = cells.slice(10 - under).map(c => c.firstChild);
        setTimeout(() => KM.reveal(scene, [{ els: seen, n: seen.length, tone: 0 }, { els: hid, n: hid.length, tone: 1 }], kit), 300 / kit.drawPace());
      });
      const observer = KM.watchSize(scene, layout);
      build(1);
      return {
        setAmount: build, again() { build(under); }, destroy() { observer.disconnect(); scene.remove(); },
        get under() { return under; }, get lifted() { return scene.classList.contains('lifted'); },
        cardPoint() { const b = card.getBoundingClientRect(); return { x: b.left + b.width / 2, y: b.top + b.height / 2 }; },
      };
    },
  };

  // 24.1b Take-Apart Subtraction: the cards 5 − 2 = 3, a plate and a tray of blocks. She acts it out.
  R['24.1b'] = {
    mount(stage, kit) {
      const plateAt = b => {
        const w = Math.min(b.w * 0.66, b.h * 1.5), h = Math.min(b.h * 0.92, w * 0.7);
        return { plate: { x: b.x + b.w * 0.03, y: b.y + (b.h - h) / 2, w, h } };
      };
      const part = KM.takePart(stage, kit, {
        className: 'take-plate', pieces: { maple: 10 }, supply: 'tray', areas: [{ id: 'plate', kind: 'plate', label: 'a plate' }], arrange: plateAt,
        row: ['n', M, 'n', '=', 'n'], tray: false, supplyShare: 0.2,
        onCheck() { part.m.check([{ where: 'plate' }]); if (part.eq.light(4)) setTimeout(() => part.eq.light(4, false), 2400); },
      });
      function build() { part.m.set({}); part.eq.set([5, M, 2, '=', 3], { fixed: true }); kit.log({ event: 'take-apart' }); }
      build();
      return { setAmount() {}, again: build, destroy: part.destroy, m: part.m, get eq() { return part.eq; } };
    },
  };

  // 24.1c Use Subtraction in a Take-Apart Situation: toys loose on the mat; the adult's rug and hers.
  R['24.1c'] = {
    amounts: { label: 'Toys', pair: { a: [1, 6], b: [0, 6], under: true, join: 'mine' }, sequence: [502, 601, 403, 505, 300] },
    mount(stage, kit) {
      TKToys.install();
      let v = 502;
      // Wide: the adult's rug at the left, the toys in the middle, hers at the right. Tall: top, middle, bottom.
      const rugsAt = b => {
        if (b.w > b.h * 1.4) {
          const w = b.w * 0.31;
          return { mine: { x: b.x, y: b.y + b.h * 0.08, w, h: b.h * 0.84 }, loose: { x: b.x + w + b.w * 0.035, y: b.y, w, h: b.h }, hers: { x: b.x + b.w - w, y: b.y + b.h * 0.08, w, h: b.h * 0.84 } };
        }
        const h = b.h * 0.31;
        return { mine: { x: b.x + b.w * 0.06, y: b.y, w: b.w * 0.88, h }, loose: { x: b.x, y: b.y + h + b.h * 0.035, w: b.w, h }, hers: { x: b.x + b.w * 0.06, y: b.y + b.h - h, w: b.w * 0.88, h } };
      };
      const part = KM.takePart(stage, kit, {
        className: 'take-rugs', pieces: toys(6), aside: false, arrange: rugsAt,
        areas: [{ id: 'mine', kind: 'rug', tone: 'mine', label: 'the grown-up\'s rug' }, { id: 'loose', kind: 'loose', label: 'the toys' }, { id: 'hers', kind: 'rug', tone: 'hers', label: 'her rug' }],
        row: ['n', M, 'n', '=', 'n'], signs: [M, '='],
        onCheck() {
          const [a, b] = pair(v);
          part.m.check([{ where: 'mine', tone: 0 }, { where: 'hers', tone: 1 }]);
          part.eq.check([a, M, b, '=', a - b]);
        },
      });
      function build(next) { v = next ?? 502; part.m.set({ loose: pair(v)[0] }); part.eq.reset(); kit.log({ event: 'split', v: pair(v) }); }
      build(502);
      return { setAmount: build, again() { build(v); }, destroy: part.destroy, m: part.m, get eq() { return part.eq; } };
    },
  };
  R['24.1d'] = KMPage.definition(93, '24.1');

  // 24.2a Follow Directions to a Secret Object: 9.1c's room and walker.
  R['24.2a'] = R['9.1c'];

  // 24.2b: ten cookies on the ten-frame and a pencil that splits them; the adult's share is the amount.
  R['24.2b'] = {
    amounts: { label: 'Cookies for you', min: 0, max: 10, sequence: [8, 4, 7, 5, 2, 1] },
    mount(stage, kit) {
      const scene = KM.makeScene(stage, 'divider-table');
      const check = KM.checkButton();
      const row = KM.buttonRow(scene, [check]);
      const mat = KM.surface(scene, 'join-mat');
      const f = KM.pencilFrame(scene, kit);
      const eq = KM.equationRow(scene, kit, { slots: ['n', M, 'n', '=', 'n'], signs: [M, '='] });
      let share = 8;
      function layout() {
        const w = scene.clientWidth, h = scene.clientHeight - row.offsetHeight - 14;
        const b = KM.tableBoxes(w, h, { row: true, tray: true, supplyShare: 0.001 });
        KM.fit(mat, b.mat);
        f.place({ x: b.mat.x + 10, y: b.mat.y + 8, w: b.mat.w - 20, h: b.mat.h - 16 });
        eq.place(b.row, b.tray);
      }
      function build(v) { share = v ?? 8; KM.clearReveal(scene); f.set(10); eq.reset(); kit.log({ event: 'cookies', share }); }
      check.addEventListener('click', () => {
        kit.sound.unlock();
        f.check();
        eq.check([10, M, share, '=', 10 - share]);
      });
      const observer = KM.watchSize(scene, layout);
      layout();
      build(8);
      return { setAmount: build, again() { build(share); }, destroy() { observer.disconnect(); scene.remove(); }, f, eq };
    },
  };
  R['24.2c'] = KMPage.definition(94, '24.2');

  // 24.3a Number Memory (11-20): two sets of 11 to 20 face down; same numbers match. Kept piles side by side.
  R['24.3a'] = {
    mount(stage, kit) {
      const scene = KM.makeScene(stage, 'memory teen-memory');
      const check = KM.checkButton();
      const row = KM.buttonRow(scene, [check]);
      let cards = [], up = [], busy = false, turnOf = 'her', last = null, numSize = 44, frameBoxes = [];
      const piles = ['her', 'adult'].map(who => {
        const pile = document.createElement('div');
        pile.className = `kept-pile ${who}`;
        pile.dataset.who = who;
        pile.setAttribute('aria-label', who === 'her' ? 'her pairs' : 'the grown-up\'s pairs');
        scene.append(pile);
        return pile;
      });
      // Check's two ten-frames wait on a bed over the cards; they show until the next card turns.
      const bed = KM.surface(scene, 'memory-check-bed');
      const frames = [KM.tenFrame('helper-frame'), KM.tenFrame('helper-frame')];
      frames.forEach(f => scene.append(f));
      const showCheck = on => { bed.hidden = !on; frames.forEach(f => { f.hidden = !on; }); };
      showCheck(false);
      function layout() {
        const w = scene.clientWidth, h = scene.clientHeight - row.offsetHeight - 16;
        const pileH = Math.max(60, Math.min(h * 0.2, 120)), pileW = Math.min(w * 0.42, 360);
        piles.forEach((pile, i) => {
          KM.fit(pile, { x: i ? w - pileW : 0, y: h - pileH, w: pileW, h: pileH });
          pile.classList.toggle('turn', pile.dataset.who === turnOf);
        });
        const gridH = h - pileH - 14;
        // The bed: two frames, one above the other, each with Check's number at its left.
        const cell = Math.max(18, Math.min((w * 0.92 - 64) / 10.4, (gridH - 40) / 3.3, 64));
        frames.forEach(f => f.style.setProperty('--cell', cell + 'px'));
        const fw = cell * 10.36, fh = cell * 1.24, gap = Math.max(22, cell * 0.8);
        numSize = Math.max(44, Math.min(78, fh * 1.15));
        const bedW = fw + numSize + 40, bedH = 2 * fh + gap + 28;
        const bx = (w - bedW) / 2, by = Math.max(0, (gridH - bedH) / 2);
        KM.fit(bed, { x: bx, y: by, w: bedW, h: bedH });
        frameBoxes = frames.map((f, i) => ({ x: bx + numSize + 26, y: by + 14 + i * (fh + gap), w: fw, h: fh }));
        frames.forEach((f, i) => KM.placeFrame(f, frameBoxes[i]));
        const grid = KM.cardGrid(20, { x: 0, y: 0, w, h: gridH }, { cols: w > h * 1.2 ? 7 : 5 });
        cards.forEach((card, i) => {
          if (!card.dataset.keptBy) { KM.fit(card, grid[i]); return; }
          const pile = piles.find(p => p.dataset.who === card.dataset.keptBy).getBoundingClientRect();
          const sb = scene.getBoundingClientRect();
          const k = +card.dataset.keptAt;
          const cw = Math.min(pileH * 0.8 / 1.35, grid[0].w);
          KM.fit(card, { x: pile.left - sb.left + 6 + k * Math.min(12, (pileW - cw - 12) / 19), y: pile.top - sb.top + (pileH - cw * 1.35) / 2, w: cw, h: cw * 1.35 });
        });
      }
      function build() {
        cards.forEach(c => c.remove());
        const values = KM.shuffle([...Array(10).keys(), ...Array(10).keys()].map(k => k + 11), KM.seeded(Math.floor(performance.now())));
        cards = values.map(n => {
          const card = TKNumbers.card(n, { faceUp: false, className: 'tappable' });
          card.addEventListener('click', () => turn(card));
          scene.append(card);
          return card;
        });
        up = []; busy = false; turnOf = 'her'; last = null;
        KM.clearReveal(scene);
        showCheck(false);
        layout();
        kit.log({ event: 'deal', order: values });
      }
      function turn(card) {
        if (busy || card.classList.contains('face-up') || card.classList.contains('kept')) return;
        kit.sound.unlock();
        KM.clearReveal(scene);
        showCheck(false);
        TKNumbers.turn(card, true);
        up.push(card);
        last = +card.dataset.n;
        kit.sound.tap();
        kit.log({ event: 'turned', n: last });
        if (up.length < 2) return;
        const [a, b] = up.map(c => +c.dataset.n);
        busy = true;
        const match = a === b;
        setTimeout(() => {
          if (match) {
            up.forEach(c => {
              c.classList.add('kept');
              c.dataset.keptBy = turnOf;
              c.dataset.keptAt = cards.filter(x => x.dataset.keptBy === turnOf).length - 1;
            });
            kit.log({ event: 'kept', a, b, by: turnOf });
          } else {
            up.forEach(c => TKNumbers.turn(c, false));
            kit.log({ event: 'turned-back', a, b });
          }
          up = [];
          busy = false;
          turnOf = turnOf === 'her' ? 'adult' : 'her';
          layout();
        }, (match ? 900 : 1800) / kit.drawPace());
      }
      // Check: the last card turned, as a full ten-frame and the rest.
      check.addEventListener('click', () => {
        kit.sound.unlock();
        if (last === null) return;
        KM.clearReveal(scene);
        showCheck(true);
        layout();
        const [one, two] = frames.map(f => [...f.querySelectorAll('.cell')]);
        one.forEach(c => c.replaceChildren(KM.block('maple')));
        two.forEach((c, i) => c.replaceChildren(...(i < last - 10 ? [KM.block('walnut')] : [])));
        const groups = [{ els: one.map(c => c.firstChild), n: 10, tone: 0 }];
        if (last > 10) groups.push({ els: two.slice(0, last - 10).map(c => c.firstChild), n: last - 10, tone: 1 });
        const layer = KM.reveal(scene, groups, kit);
        layer.querySelectorAll('.reveal-num').forEach((badge, i) => {
          const b = frameBoxes[i];
          badge.style.setProperty('--size', numSize + 'px');
          Object.assign(badge.style, { left: b.x - numSize - 16 + 'px', top: b.y + (b.h - numSize) / 2 + 'px' });
        });
        kit.sound.tap();
        kit.log({ event: 'memory-check', n: last });
      });
      const observer = KM.watchSize(scene, layout);
      build();
      return {
        setAmount() {}, again: build, destroy() { observer.disconnect(); scene.remove(); },
        get cards() { return cards; }, get turn() { return turnOf; }, get busy() { return busy; },
        kept: () => cards.filter(c => c.dataset.keptBy).map(c => [c.dataset.keptBy, +c.dataset.n]),
      };
    },
  };

  // 24.3b Penny Riddles: the big penny to flip (the amount 0), then rows of pennies she turns, and the cards.
  // KM.pennyRiddles({ sequence, tails, from }) is the part; 30.3a uses it with tails: true (each riddle starts
  // with every penny tails up) and from: 1 (no big penny); 26.4a uses heads: true (every penny heads up).
  KM.pennyRiddles = ({ sequence, tails = false, from = 0, heads = false }) => ({
    amounts: { label: 'Pennies', pair: { a: [from, 10], b: [0, 10], under: true, join: 'heads' }, sequence },
    mount(stage, kit) {
      TKSmall.install?.();
      // The flipping coin reads TK.flipNext (the test sets it); K Math has no TK of its own.
      window.TK = window.TK || {};
      const scene = KM.makeScene(stage, 'penny-riddles');
      const check = KM.checkButton();
      const row = KM.buttonRow(scene, [check]);
      const mat = KM.surface(scene, 'join-mat');
      const big = TKCoins.flipper(kit, () => {});
      big.el.classList.add('big-penny');
      scene.append(big.el);
      const eq = KM.equationRow(scene, kit, { slots: ['n', M, 'n', '=', 'n'], signs: [M, '='] });
      let v = 0, pennies = [], matBox = null;
      const rand = KM.seeded(243);
      const face = side => (side === 'heads' ? TKSmall.penny() : TKCoins.pennyTails());
      function layout() {
        const w = scene.clientWidth, h = scene.clientHeight - row.offsetHeight - 14;
        const b = KM.tableBoxes(w, h, { row: true, tray: true, supplyShare: 0.001 });
        matBox = b.mat;
        KM.fit(mat, b.mat);
        const bs = Math.min(b.mat.w * 0.6, b.mat.h * 0.8, 260);
        KM.fit(big.el, { x: b.mat.x + (b.mat.w - bs) / 2, y: b.mat.y + (b.mat.h - bs) / 2, w: bs, h: bs });
        placePennies();
        eq.place(b.row, b.tray);
      }
      // In one row up to five, else two rows of five.
      function placePennies(order = null) {
        if (!matBox) return;
        const list = order || pennies;
        const per = list.length > 5 ? 5 : Math.max(1, list.length), rows = Math.ceil(list.length / per);
        const s = Math.min(matBox.w * 0.9 / (per * 1.15), matBox.h * 0.86 / (rows * 1.15), 120);
        list.forEach((p, i) => {
          const r = Math.floor(i / per), c = i % per;
          const x0 = matBox.x + (matBox.w - per * s * 1.15 + s * 0.15) / 2, y0 = matBox.y + (matBox.h - rows * s * 1.15 + s * 0.15) / 2;
          KM.fit(p.el, { x: x0 + c * s * 1.15, y: y0 + r * s * 1.15, w: s, h: s });
        });
      }
      // On Check: the heads in a block on the left and the tails in a block on the right, leaving room under
      // both for the numbers, so neither number covers a penny or the cards.
      function placeSorted(heads, tails) {
        const rows = heads.length + tails.length > 5 ? 2 : 1;
        const ch = Math.ceil(heads.length / rows), ct = Math.ceil(tails.length / rows);
        const gap = ch && ct ? 0.6 : 0, cols = ch + ct + gap;
        const s = Math.min(matBox.w * 0.9 / (cols * 1.15), (matBox.h - 100) / (rows * 1.15), 120);
        const x0 = matBox.x + (matBox.w - cols * s * 1.15 + s * 0.15) / 2;
        const y0 = matBox.y + Math.max(8, (matBox.h - 100 - rows * s * 1.15 + s * 0.15) / 2);
        const put = (list, per, c0) => list.forEach((p, i) => {
          KM.fit(p.el, { x: x0 + (c0 + i % per) * s * 1.15, y: y0 + Math.floor(i / per) * s * 1.15, w: s, h: s });
        });
        put(heads, ch, 0);
        put(tails, ct, ch + gap);
      }
      function build(next) {
        v = next ?? 0;
        const [a] = pair(v);
        pennies.forEach(p => p.el.remove());
        KM.clearReveal(scene);
        eq.reset();
        big.reset();
        big.el.hidden = a > 0;
        // Like coins dropped on a table: a random mix of heads and tails (or all tails, with tails).
        pennies = Array.from({ length: a }, () => {
          const p = { side: heads ? 'heads' : tails || rand() >= 0.5 ? 'tails' : 'heads' };
          p.el = document.createElement('button');
          p.el.type = 'button';
          p.el.className = 'piece riddle-penny';
          const show = () => { p.el.innerHTML = face(p.side); p.el.dataset.side = p.side; p.el.setAttribute('aria-label', `a penny, ${p.side}`); };
          show();
          p.el.addEventListener('click', () => {
            kit.sound.unlock();
            KM.clearReveal(scene);
            p.side = p.side === 'heads' ? 'tails' : 'heads';
            p.el.classList.remove('turning');
            void p.el.offsetWidth;
            p.el.classList.add('turning');
            show();
            kit.sound.tap();
            kit.log({ event: 'penny-turn', heads: pennies.filter(q => q.side === 'heads').length });
          });
          scene.insertBefore(p.el, row);
          return p;
        });
        layout();
        kit.log({ event: 'riddle', v: pair(v) });
      }
      check.addEventListener('click', () => {
        kit.sound.unlock();
        const [a, b] = pair(v);
        if (!a) {
          if (big.side()) KM.reveal(scene, [{ els: [big.el], label: big.side() === 'heads' ? 'heads' : 'tails', n: 0, tone: 0 }], kit);
          return;
        }
        // The heads slide together on the left, the tails on the right, each ringed with how many.
        const heads = pennies.filter(p => p.side === 'heads'), tails = pennies.filter(p => p.side === 'tails');
        placeSorted(heads, tails);
        setTimeout(() => {
          KM.reveal(scene, [heads.length ? { els: heads.map(p => p.el), n: heads.length, tone: 0 } : null, tails.length ? { els: tails.map(p => p.el), n: tails.length, tone: 1 } : null].filter(Boolean), kit);
          eq.check([a, M, b, '=', a - b]);
        }, 420);
        kit.sound.tap();
        kit.log({ event: 'riddle-check', heads: heads.length, tails: tails.length });
      });
      const observer = KM.watchSize(scene, layout);
      layout();
      build(sequence[0]);
      return {
        setAmount: build, again() { build(v); }, destroy() { observer.disconnect(); scene.remove(); }, eq, big,
        sides: () => pennies.map(p => p.side),
        pennyPoint(i) { const b = pennies[i].el.getBoundingClientRect(); return { x: b.left + b.width / 2, y: b.top + b.height / 2 }; },
      };
    },
  });
  R['24.3b'] = KM.pennyRiddles({ sequence: [0, 503, 601, 604, 904, 808, 1005, 703, 1002] });
  R['24.3c'] = KMPage.definition(95, '24.3');

  // 24.4a Use Tallies to Show Numbers 11-20: tally cards 1 to 10 to put in order; then a number card and two spots.
  R['24.4a'] = {
    rounds: true,
    mount(stage, kit) {
      const scene = KM.makeScene(stage, 'tally-cards');
      const check = KM.checkButton();
      const row = KM.buttonRow(scene, [check]);
      const mat = KM.surface(scene, 'join-mat');
      const rand = KM.seeded(244);
      const numberCard = TKNumbers.card(11, { className: 'teen-card' });
      numberCard.hidden = true;
      scene.append(numberCard);
      let cards = [], slots = [], round = 0, numbers = [], n = null, box = null, cw = 90;
      const cardSvg = k => `<svg viewBox="0 0 150 100" aria-hidden="true">${KMArtU8.tallyCard(k)}</svg>`;
      function makeCards(withSecondTen) {
        cards.forEach(c => c.el.remove());
        const counts = [...Array.from({ length: 10 }, (_, i) => i + 1), ...(withSecondTen ? [10] : [])];
        cards = counts.map((k, i) => {
          const c = { k, el: KM.svgPiece(cardSvg(k), `a tally card with ${k}`, 'tally-card'), slot: null, fx: 0, fy: 0, i };
          scene.insertBefore(c.el, row);
          KM.draggable(c, scene, kit, { drop: (q, point) => drop(q, point) });
          return c;
        });
        scatter();
      }
      function scatter() {
        const spots = KM.shuffle(cards.map((_, i) => i), rand);
        cards.forEach((c, i) => { c.slot = null; c.fx = (spots[i] % 6 + 0.5) / 6 + (rand() - 0.5) * 0.05; c.fy = (Math.floor(spots[i] / 6) + 0.5) / 2 + (rand() - 0.5) * 0.1; });
      }
      function layout() {
        const w = scene.clientWidth, h = scene.clientHeight - row.offsetHeight - 14;
        box = { x: 0, y: 0, w, h };
        KM.fit(mat, box);
        const narrow = w < h * 0.9;
        // Round 0: ten spots in a row (two rows of five on a narrow stage). Later: a number card and two spots.
        const perRow = round === 0 && narrow ? 5 : round === 0 ? 10 : 2;
        const rowsN = round === 0 && narrow ? 2 : 1;
        const small = w < 520 || h < 420;
        const top = h * (small ? 0.46 : 0.5), badge = small ? 34 : 54;
        // Later rounds: the number card at the left of the two spots, all in one row.
        const lead = round ? 0.9 : 0;
        cw = Math.min(w * 0.94 / (perRow * 1.08 + lead), h * 0.42 / (rowsN * 0.75 * 1.1), round ? 200 : 140);
        // Keep room under the row for Check's numbers.
        cw = Math.min(cw, (h - badge - top) / (rowsN * 1.1) * 1.5);
        const ch = cw * 2 / 3;
        const y0 = top + Math.max(0, (h - badge - top - rowsN * ch * 1.1) / 2);
        const x0 = (w - (perRow + lead) * cw * 1.08 + cw * 0.08) / 2 + lead * cw * 1.08;
        slots.forEach((s, i) => {
          const r = Math.floor(i / perRow), c = i % perRow;
          s.box = { x: x0 + c * cw * 1.08, y: y0 + r * ch * 1.1, w: cw, h: ch };
          KM.fit(s.el, s.box);
        });
        if (round) {
          const nh = Math.min(ch * 1.25, h - top - 4), nw = nh / 1.35;
          KM.fit(numberCard, { x: x0 - cw * 0.2 - nw, y: y0 + (ch - nh) / 2, w: nw, h: nh });
        }
        // Loose cards in the top half, smaller.
        const lw = Math.min(w / 6.6, h * 0.4 / 2 * 1.5 / 1.15, 130), lh = lw * 2 / 3;
        cards.forEach(c => {
          if (c.slot !== null) { KM.fit(c.el, slots[c.slot].box); return; }
          KM.fit(c.el, { x: Math.max(0, Math.min(w - lw, c.fx * w - lw / 2)), y: Math.max(0, Math.min(top - lh - 4, c.fy * (top - lh) )), w: lw, h: lh });
        });
      }
      function makeSlots(k) {
        slots.forEach(s => s.el.remove());
        slots = Array.from({ length: k }, () => ({ el: KM.surface(scene, 'tally-slot') }));
      }
      function drop(c, point) {
        KM.clearReveal(scene);
        if (point) {
          // The nearest spot, if she let go on or near it.
          const near = s => point.x > s.box.x - 20 && point.x < s.box.x + s.box.w + 20 && point.y > s.box.y - 20 && point.y < s.box.y + s.box.h + 20;
          const dist = s => Math.hypot(point.x - s.box.x - s.box.w / 2, point.y - s.box.y - s.box.h / 2);
          let hit = -1;
          slots.forEach((s, i) => { if (near(s) && (hit < 0 || dist(s) < dist(slots[hit]))) hit = i; });
          if (hit >= 0) {
            const there = cards.find(o => o !== c && o.slot === hit);
            if (there) { there.slot = c.slot; if (there.slot === null) { there.fx = c.fx; there.fy = c.fy; } }
            c.slot = hit;
          } else {
            c.slot = null;
            c.fx = point.x / box.w;
            c.fy = Math.min(1, point.y / (box.h * 0.5));
          }
          kit.sound.tap();
          kit.log({ event: 'tally-card', k: c.k, slot: c.slot });
        }
        layout();
      }
      function start(r) {
        round = r;
        KM.clearReveal(scene);
        if (r === 0) {
          numbers = KM.shuffle(Array.from({ length: 10 }, (_, i) => i + 11), rand);
          numberCard.hidden = true;
          makeSlots(10);
          makeCards(false);
        } else {
          n = numbers[(r - 1) % 10];
          const fresh = TKNumbers.card(n, { className: 'teen-card' });
          numberCard.innerHTML = fresh.innerHTML;
          numberCard.dataset.n = n;
          numberCard.setAttribute('aria-label', fresh.getAttribute('aria-label') || `card ${n}`);
          numberCard.hidden = false;
          makeSlots(2);
          makeCards(n === 20);
        }
        layout();
        kit.log({ event: 'tally-round', round: r, n: r ? n : null });
      }
      check.addEventListener('click', () => {
        kit.sound.unlock();
        if (round === 0) {
          KM.reveal(scene, cards.filter(c => c.slot !== null).map(c => ({ els: [c.el], n: c.k, tone: c.slot % 2 })), kit);
        } else {
          const placed = slots.map((_, i) => cards.find(c => c.slot === i)).filter(Boolean);
          KM.reveal(scene, placed.map((c, i) => ({ els: [c.el], n: c.k, tone: i })), kit);
        }
        kit.sound.tap();
        kit.log({ event: 'tally-check', round, order: slots.map((_, i) => cards.find(c => c.slot === i)?.k ?? null) });
      });
      const observer = KM.watchSize(scene, layout);
      start(0);
      return {
        setAmount() {}, nextRound() { start(round + 1); }, again() { start(round); }, destroy() { observer.disconnect(); scene.remove(); },
        get round() { return round; }, get n() { return round ? n : null; },
        order: () => slots.map((_, i) => cards.find(c => c.slot === i)?.k ?? null),
        cardPoint(k, which = 0) { const c = cards.filter(o => o.k === k)[which]; const b = c.el.getBoundingClientRect(); return { x: b.left + b.width / 2, y: b.top + b.height / 2 }; },
        slotPoint(i) { const s = scene.getBoundingClientRect(), b = slots[i].box; return { x: s.left + b.x + b.w / 2, y: s.top + b.y + b.h / 2 }; },
      };
    },
  };

  // 24.4b Draw Pictures and Write Equations: socks outlined; candy, cookies and books with Outlines.
  // Each story: its outline, how many, and its equation (books: 6 − 4 = 2, as the script says).
  const STORIES = [['sock', 5, 4], ['candy', 7, 5], ['cookie', 8, 4], ['book', 6, 4]];
  R['24.4b'] = {
    rounds: true,
    actions: [{ id: 'write', label: 'Write' }, { id: 'outlines', label: 'Outlines' }],
    toggles: [{ id: 'faint', label: 'Faint number', value: false }, { id: 'cards', label: 'Number cards', value: false }],
    mount(stage, kit, { settings }) {
      const scene = KM.makeScene(stage, 'story-sheet minus-stories');
      const check = KM.checkButton();
      const erase = KM.childButton('Erase', 'erase-last', '<span class="eraser" aria-hidden="true"></span>');
      const row = KM.buttonRow(scene, [erase, check]);
      const sheet = KM.crayonSheet(scene, kit, { size: [1000, 760], strip: true, colors: ['black', 'red', 'orange', 'yellow', 'green', 'blue', 'purple', 'brown'] });
      const eq = KM.equationRow(scene, kit, { slots: ['n', M, 'n', '=', 'n'], signs: [M, '='] });
      const writtenG = KMTrace.el('g', { class: 'story-written' }, sheet.svg);
      let story = 0, cards = !!settings.cards, faint = !!settings.faint, outlined = false, writing = null;
      const text = () => { const [, a, b] = STORIES[story]; return `${a} ${M} ${b} = ${a - b}`; };
      // The outlines in a row (two rows past five), above the writing strip.
      function outlines() {
        const [name, k] = STORIES[story];
        const per = k > 5 ? Math.ceil(k / 2) : k, rows = Math.ceil(k / per);
        const s = Math.min(900 / per / 130, 500 / rows / 150, 1.5);
        return Array.from({ length: k }, (_, i) => {
          const r = Math.floor(i / per), c = i % per, inRow = Math.min(per, k - r * per);
          const x = 500 + (c - (inRow - 1) / 2) * 140 * s, y = 290 + (r - (rows - 1) / 2) * 170 * s;
          return KMArtU8.at(x, y, s, KMArtU8.outlines[name]);
        }).join('');
      }
      function layout() {
        const w = scene.clientWidth, h = scene.clientHeight - row.offsetHeight - 14;
        const small = w < 520, crayonW = small ? 44 : 60;
        const trayH = cards ? (small ? 60 : Math.max(56, Math.min(h * 0.15, 110))) : 0;
        const rowH = cards ? Math.max(small ? 50 : 64, Math.min(h * 0.17, 120)) : 0;
        const sh = h - trayH - rowH - (cards ? 16 : 0);
        sheet.place({ x: 0, y: 0, w: w - crayonW - 10, h: sh }, { x: w - crayonW, y: 0, w: crayonW, h: sh });
        scene.classList.toggle('cards-on', cards);
        eq.place({ x: 0, y: sh + 8, w, h: Math.max(1, rowH) }, cards ? { x: Math.max(0, (w - Math.min(w, 900)) / 2), y: h - trayH, w: Math.min(w, 900), h: trayH } : { x: 0, y: h, w: 1, h: 1 });
      }
      function showFaint() { sheet.clearKey(); if (faint && !cards) sheet.faintText(text()); }
      function showOutlines(on) { outlined = on; sheet.art.innerHTML = on ? outlines() : ''; }
      function start(k) {
        story = k;
        sheet.clear();
        eq.reset();
        writtenG.replaceChildren();
        writing = null;
        KM.clearReveal(scene);
        // The socks come outlined; for the others she draws the outlines, or Outlines draws them.
        showOutlines(k === 0);
        showFaint();
        kit.log({ event: 'story', story: STORIES[story][0] });
      }
      erase.addEventListener('click', () => { kit.sound.unlock(); if (sheet.erase()) kit.sound.tap(); });
      check.addEventListener('click', () => {
        kit.sound.unlock();
        const [, a, b] = STORIES[story];
        if (cards) eq.check([a, M, b, '=', a - b]);
        else {
          const s = sheet.stripBox;
          sheet.faintText(text(), { at: { x: s.x + s.w * 0.5, y: s.y, w: s.w * 0.5, h: s.h } });
        }
        kit.sound.tap();
        kit.log({ event: 'story-check', story: STORIES[story][0], equation: text() });
      });
      const observer = KM.watchSize(scene, layout);
      layout();
      start(0);
      return {
        setAmount() {},
        setting(id, v) { if (id === 'cards') { cards = !!v; layout(); showFaint(); } if (id === 'faint') { faint = !!v; showFaint(); } },
        action(id) {
          if (id === 'outlines') { showOutlines(true); kit.sound.tap(); kit.log({ event: 'outlines', story: STORIES[story][0] }); }
          if (id === 'write' && !writing) {
            writtenG.replaceChildren();
            const s = sheet.stripBox;
            const th = Math.min(s.h, 152 * (s.w * 0.48) / Math.max(1, KM.textWidth(text(), 152)));
            writing = KMTrace.writeInto(writtenG, text(), { x: s.x + 16, y: s.y + (s.h - th) / 2, w: KM.textWidth(text(), th), h: th }, kit).then(() => { kit.log({ event: 'story-written', text: text() }); });
          }
        },
        nextRound() { start((story + 1) % STORIES.length); },
        again() { start(story); },
        destroy() { observer.disconnect(); scene.remove(); },
        sheet, eq, get story() { return STORIES[story][0]; }, get outlined() { return outlined; }, text,
        get written() { return writtenG.querySelectorAll('path').length; },
      };
    },
  };
  R['24.4c'] = KMPage.definition(96, '24.4');
})();

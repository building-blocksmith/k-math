/* Week 12: Compare numbers to 10 (Lessons 12.1 to 12.4). */
(() => {
  const R = KM.registry;
  const A = KMArtU4;
  const n = v => +(+v).toFixed(1);
  const el = (name, attrs = {}, parent) => KMTrace.el(name, attrs, parent);

  // --- 12.1a Hidden Counters to 5: a hand lies over the right-most blocks ---
  R['12.1a'] = {
    amounts: { label: 'Hidden', min: 0, max: 5, sequence: KM.guideOrder(1, [0, 2, 3, 4, 5], 121) },
    actions: [{ id: 'hide', label: 'Hide' }],
    mount(stage, kit) {
      const scene = KM.makeScene(stage, 'hand-cover');
      const blocks = Array.from({ length: 5 }, () => { const b = KM.block('maple'); b.classList.add('line-block'); scene.append(b); return b; });
      const hand = document.createElement('button');
      hand.type = 'button';
      hand.className = 'covering-hand';
      hand.setAttribute('aria-label', 'hand');
      hand.innerHTML = TKFrames.hand('right');
      scene.append(hand);
      let hidden = 1, cell = 60, state = 'open';
      function layout() {
        const w = scene.clientWidth, h = scene.clientHeight;
        cell = Math.min(w / 8, h / 4, 110);
        const x0 = (w - cell * 5 * 1.12) / 2, y = (h - cell) / 2;
        blocks.forEach((b, i) => Object.assign(b.style, { width: cell + 'px', height: cell + 'px', left: x0 + i * cell * 1.12 + 'px', top: y + 'px' }));
        const k = Math.max(hidden, 0.6);
        const hw = k * cell * 1.12 + cell * 0.5, hh = Math.max(cell * 2.1, hw * 1.0);
        const right = x0 + 5 * cell * 1.12 + (hidden ? cell * 0.2 : cell * 1.0);
        KM.fit(hand, { x: right - hw, y: y + cell / 2 - hh * 0.55, w: hw, h: hh });
      }
      function build(value) {
        hidden = value ?? 1;
        state = 'open';
        KM.clearReveal(scene);
        scene.classList.remove('covered', 'lifted');
        layout();
        kit.log({ event: 'hidden', n: hidden });
      }
      function hide() {
        state = 'covered';
        KM.clearReveal(scene);
        scene.classList.remove('lifted');
        scene.classList.add('covered');
        layout();
        kit.sound.tap();
        kit.log({ event: 'hide', hidden, seen: 5 - hidden });
      }
      hand.addEventListener('click', () => {
        if (state !== 'covered') return;
        kit.sound.unlock();
        state = 'lifted';
        scene.classList.add('lifted');
        kit.sound.tap();
        kit.log({ event: 'lift-hand', hidden });
        const seen = blocks.slice(0, 5 - hidden), under = blocks.slice(5 - hidden);
        setTimeout(() => KM.reveal(scene, [
          seen.length ? { els: seen, n: seen.length, tone: 0 } : { box: { x: scene.clientWidth / 2 - 30, y: scene.clientHeight / 2 - 30, w: 60, h: 60 }, n: 0, tone: 0 },
          ...(under.length ? [{ els: under, n: under.length, tone: 1 }] : []),
        ], kit), 350 / kit.drawPace());
      });
      const observer = KM.watchSize(scene, layout);
      build(1);
      return { setAmount: build, action(id) { if (id === 'hide') hide(); }, again() { build(hidden); }, destroy() { observer.disconnect(); scene.remove(); } };
    },
  };

  // --- 12.1b More, Fewer, and Equal with Crayons ---
  const HANDS = [[2, 5], [3, 3], [4, 1], [0, 3], [2, 2], [5, 4]];
  R['12.1b'] = {
    amounts: { label: 'Crayons', values: [0, 1, 2, 3, 4, 5], sequence: [0, 1, 2, 3, 4, 5], names: HANDS.map(([a, b]) => `${a} and ${b}`) },
    actions: [{ id: 'switch', label: 'Switch' }],
    mount(stage, kit) {
      const check = KM.checkButton();
      const d = KM.drawn(stage, kit, { className: 'crayon-hands', buttons: [check] });
      let W = 1000, H = 700, wide = true;
      const palms = d.g('palms');
      const marks = d.g('check-marks');
      const layer = d.g('crayons');
      let crayons = [];
      let lined = false;
      let switched = false;
      const palm = i => ({ x: W * (i ? 0.72 : 0.28), y: H * (wide ? 0.4 : 0.36) });
      d.onLayout((w, h) => {
        wide = w / h > 1.05;
        W = wide ? 1000 : 760;
        H = wide ? 700 : 900;
        d.size(W, H);
        palms.innerHTML = [0, 1].map(i => `<g transform="translate(${n(palm(i).x)} ${n(palm(i).y)}) scale(${wide ? 0.95 : 0.8})">${A.openPalm(i ? 'right' : 'left')}</g>`).join('')
          + (switched ? `<ellipse cx="${W / 2}" cy="${n(H * 0.82)}" rx="${n(W * 0.3)}" ry="${n(H * 0.1)}" fill="#e9dcc4" opacity="0.7"/>` : '');
        place();
      });
      function spotIn(c) {
        if (c.hand === null) return { x: c.px * W, y: c.py * H, a: c.pa };
        const mine = crayons.filter(o => o.hand === c.hand);
        const j = mine.indexOf(c);
        const p = palm(c.hand);
        return { x: p.x - 62 + (j >= 5 ? 14 : 0), y: p.y - 84 + (j % 5) * 26 + (j >= 5 ? 12 : 0), a: -8 + (j % 3) * 4 };
      }
      function lineSpot(c) {
        const mine = crayons.filter(o => o.hand === c.hand);
        const j = mine.indexOf(c);
        return { x: W / 2 - 220 + j * 44, y: H * (c.hand ? 0.92 : 0.8), a: -90, short: true };
      }
      function place() {
        crayons.forEach(c => {
          const s = lined && c.hand !== null ? lineSpot(c) : spotIn(c);
          c.g.setAttribute('transform', `translate(${n(s.x)} ${n(s.y)}) rotate(${n(s.a)})${s.short ? ' translate(-45 0)' : ''}`);
          c.g.innerHTML = A.crayon(c.color, s.short ? 90 : 120, s.short ? 8 : 9);
        });
      }
      function make(hand, k) {
        const g = el('g', { class: 'hand-crayon', 'aria-label': 'crayon' }, layer);
        const c = { g, hand, color: A.CRAYONS[k % A.CRAYONS.length], px: 0.5, py: 0.8, pa: 0 };
        d.drag(g, {
          can: () => switched,
          start() { if (lined) { lined = false; marks.replaceChildren(); place(); } layer.append(g); },
          move(p, p0) { g.setAttribute('transform', `translate(${n(p.x - 50)} ${n(p.y)})`); },
          drop(p) {
            const into = [0, 1].find(i => Math.hypot(p.x - palm(i).x, p.y - palm(i).y) < 150);
            if (into !== undefined) c.hand = into;
            else Object.assign(c, { hand: null, px: Math.max(0.05, Math.min(0.85, (p.x - 50) / W)), py: Math.max(0.6, Math.min(0.95, p.y / H)), pa: 0 });
            place();
            kit.sound.tap();
            kit.log({ event: 'crayon', hand: c.hand, hands: counts() });
          },
        });
        return c;
      }
      const counts = () => [0, 1].map(i => crayons.filter(c => c.hand === i).length);
      function build(value) {
        switched = false;
        lined = false;
        layer.replaceChildren();
        marks.replaceChildren();
        KM.clearReveal(d.scene);
        const [a, b] = HANDS[value ?? 0];
        crayons = [...Array.from({ length: a }, (_, k) => make(0, k)), ...Array.from({ length: b }, (_, k) => make(1, k + 5))];
        d.fit();
        place();
        kit.log({ event: 'hands', left: a, right: b });
      }
      function doSwitch() {
        switched = true;
        lined = false;
        layer.replaceChildren();
        marks.replaceChildren();
        KM.clearReveal(d.scene);
        // Ten crayons lie loose below the hands, two rows of five, none on top of another.
        const rand = KM.seeded(1212);
        crayons = Array.from({ length: 10 }, (_, k) => Object.assign(make(null, k), { px: 0.08 + (k % 5) * 0.17 + rand() * 0.02, py: 0.8 + Math.floor(k / 5) * 0.1, pa: Math.round((rand() - 0.5) * 12) }));
        d.fit();
        place();
        kit.sound.tap();
        kit.log({ event: 'switch' });
      }
      check.addEventListener('click', () => {
        kit.sound.unlock();
        kit.sound.tap();
        lined = true;
        place();
        const [a, b] = counts();
        const groups = [0, 1].filter(i => counts()[i]).map(i => ({ els: crayons.filter(c => c.hand === i).map(c => c.g), tone: i }));
        setTimeout(() => {
          const layer2 = KM.reveal(d.scene, groups, kit);
          [0, 1].forEach(i => {
            const box = d.toScene({ x: W / 2 - 300, y: H * (i ? 0.92 : 0.8) - 45, w: 60, h: 90 });
            const badge = document.createElement('div');
            badge.className = 'reveal-num';
            badge.textContent = counts()[i];
            const s = Math.max(40, Math.min(64, box.h * 0.8));
            badge.style.setProperty('--size', s + 'px');
            Object.assign(badge.style, { left: box.x + 'px', top: box.y + (box.h - s) / 2 + 'px' });
            layer2.append(badge);
          });
        }, 20);
        kit.log({ event: 'crayon-check', left: a, right: b });
      });
      d.fit();
      build(0);
      return {
        setAmount: build,
        action(id) { if (id === 'switch') doSwitch(); },
        again() { if (switched) doSwitch(); else build(HANDS.findIndex(() => true)); },
        destroy: d.destroy,
        counts,
        get crayons() { return crayons; },
        page(x, y) { const m = d.svg.getScreenCTM(); const p = new DOMPoint(x, y).matrixTransform(m); return { x: p.x, y: p.y }; },
        palm,
      };
    },
  };
  R['12.1c'] = KMPage.definition(45, '12.1');

  // --- 12.2a Hidden Counters to 6: six blocks on the ten-frame; the card slides over the right-most ---
  R['12.2a'] = {
    amounts: { label: 'Under the card', min: 0, max: 6, sequence: KM.guideOrder(1, [0, 2, 3, 4, 5, 6], 122) },
    mount(stage, kit) {
      const scene = KM.makeScene(stage, 'frame-card six-card');
      const frame = KM.tenFrame();
      scene.append(frame);
      const cells = [...frame.querySelectorAll('.cell')];
      cells.slice(0, 6).forEach(c => c.append(KM.block('maple')));
      const card = document.createElement('button');
      card.type = 'button';
      card.className = 'index-card';
      card.setAttribute('aria-label', 'index card');
      scene.append(card);
      let under = 1, cell = 60, timer = null;
      function layout() {
        const w = scene.clientWidth, h = scene.clientHeight;
        cell = Math.min(w * 0.94 / 10.4, h * 0.3, 110);
        frame.style.setProperty('--cell', cell + 'px');
        const fh = cell * 1.24;
        KM.placeFrame(frame, { x: 0, y: (h - fh) / 2, w, h: fh });
        const fb = frame.getBoundingClientRect(), sb = scene.getBoundingClientRect();
        const covered = scene.classList.contains('covered');
        // Over the right-most `under` blocks (box 7, empty, when none are under it); before that, off to the side above.
        const k = Math.max(under, 1);
        const left = fb.left - sb.left + cell * 0.12 + 3 + (under ? 6 - under : 6) * cell - cell * 0.1;
        KM.fit(card, covered
          ? { x: left, y: fb.top - sb.top + cell * 0.14, w: k * cell + cell * 0.2, h: cell * 1.9 }
          : { x: fb.right - sb.left - cell * 2.6, y: fb.top - sb.top - cell * 2.4, w: cell * 2.6, h: cell * 1.9 });
      }
      function build(value) {
        under = value ?? 1;
        clearTimeout(timer);
        KM.clearReveal(scene);
        scene.classList.remove('covered', 'lifted');
        layout();
        // The card slides over after a moment for her to count the six.
        timer = setTimeout(() => { scene.classList.add('covered'); layout(); kit.log({ event: 'covered', under }); }, 1600 / kit.drawPace());
        kit.log({ event: 'under', n: under });
      }
      card.addEventListener('click', () => {
        if (!scene.classList.contains('covered') || scene.classList.contains('lifted')) return;
        kit.sound.unlock();
        scene.classList.add('lifted');
        kit.sound.tap();
        kit.log({ event: 'lift-card', under });
        const blocks = cells.slice(0, 6).map(c => c.firstChild);
        const seen = blocks.slice(0, 6 - under), hidden = blocks.slice(6 - under);
        setTimeout(() => KM.reveal(scene, [
          ...(seen.length ? [{ els: seen, n: seen.length, tone: 0 }] : [{ els: [cells[0]], n: 0, tone: 0 }]),
          ...(hidden.length ? [{ els: hidden, n: hidden.length, tone: 1 }] : []),
        ], kit), 300 / kit.drawPace());
      });
      const observer = KM.watchSize(scene, layout);
      build(1);
      return { setAmount: build, again() { build(under); }, destroy() { clearTimeout(timer); observer.disconnect(); scene.remove(); } };
    },
  };

  // A penny she taps to flip: it spins and lands heads or tails (K.flipNext, for tests, sets the next side).
  function pennyFlip(kit, onLand) {
    const el = document.createElement('button');
    el.type = 'button';
    el.className = 'score-penny';
    el.setAttribute('aria-label', 'penny');
    el.innerHTML = `<span class="penny-face">${TKSmall.penny()}</span>`;
    let spinning = false, side = 'heads', timer = null;
    el.addEventListener('click', () => {
      if (spinning) return;
      kit.sound.unlock();
      spinning = true;
      side = window.K?.flipNext || (Math.random() < 0.5 ? 'heads' : 'tails');
      if (window.K) window.K.flipNext = null;
      el.classList.add('spinning');
      kit.log({ event: 'flip' });
      timer = setTimeout(() => {
        el.querySelector('.penny-face').innerHTML = side === 'heads' ? TKSmall.penny() : TKCoins.pennyTails();
        el.dataset.side = side;
        el.classList.remove('spinning');
        spinning = false;
        kit.sound.tap();
        onLand(side);
      }, 800 / kit.drawPace());
    });
    return { el, reset() { clearTimeout(timer); spinning = false; el.classList.remove('spinning'); delete el.dataset.side; el.querySelector('.penny-face').innerHTML = TKSmall.penny(); } };
  }

  // --- 12.2b Keep Score with Tally Marks: a penny and a score sheet with a column each ---
  // Whoever draws (the adult in the first game, she in the next) draws each tally by hand; the column whose turn it is glows.
  R['12.2b'] = {
    rounds: true,
    mount(stage, kit) {
      const check = KM.checkButton();
      const d = KM.drawn(stage, kit, { className: 'score-sheet', buttons: [check] });
      const coin = pennyFlip(kit, landed);
      d.scene.append(coin.el);
      let W = 1000, H = 700, wide = true;
      const sheetG = d.g('sheet');
      const marks = d.g('check-marks');
      const inkG = d.g('columns');
      const papers = KMTally.papers(d, kit);
      const WHO = ['her', 'adult'];
      let turn = 'her';
      let flips = 0;
      let game = 1;
      const col = i => (wide ? { x: 330 + i * 330, y: 60, w: 310, h: H - 100 } : { x: 30 + i * 355, y: 330, w: 340, h: H - 360 });
      const inkBox = i => { const c = col(i); return { x: c.x + 10, y: c.y + 120, w: c.w - 20, h: c.h - 130 }; };
      d.onLayout((w, h) => {
        wide = w / h > 1.05;
        W = wide ? 1000 : 760;
        H = wide ? 700 : 1000;
        d.size(W, H);
        draw();
      });
      function placeCoin() {
        const s = Math.min(240, wide ? 240 : 260);
        const b = d.toScene(wide ? { x: 40, y: H / 2 - s / 2, w: s, h: s } : { x: W / 2 - s / 2, y: 40, w: s, h: s });
        const side = Math.min(b.w, b.h);
        KM.fit(coin.el, { x: b.x + (b.w - side) / 2, y: b.y + (b.h - side) / 2, w: side, h: side });
      }
      function draw() {
        sheetG.innerHTML = `<rect class="tally-sheet" x="${col(0).x - 14}" y="${col(0).y - 14}" width="${col(1).x + col(1).w - col(0).x + 28}" height="${col(0).h + 28}" rx="10"/>
          <path d="M${col(1).x - 10} ${col(0).y} V${col(0).y + col(0).h}" stroke="#d8ccb6" stroke-width="3"/>
          <path d="M${col(0).x} ${col(0).y + 110} H${col(1).x + col(1).w}" stroke="#d8ccb6" stroke-width="3"/>
          ${WHO.map((who, i) => `<rect class="score-col${turn === who ? ' turn' : ''}" x="${col(i).x}" y="${col(i).y}" width="${col(i).w - 14}" height="${col(i).h}" rx="8"/>
            <g transform="translate(${n(col(i).x + col(i).w / 2 - 7)} ${col(i).y + 56})">${who === 'her' ? `<g transform="scale(0.55)">${A.kid(2)}</g>` : `<g transform="translate(0 48)">${A.person('grown-up', 92)}</g>`}</g>`).join('')}`;
        WHO.forEach((who, i) => {
          const paper = papers.list[who] || papers.add(who, inkBox(i), { parent: inkG });
          paper.box = inkBox(i);
        });
        requestAnimationFrame(placeCoin);
      }
      function landed(side) {
        flips += 1;
        KM.clearReveal(d.scene);
        marks.replaceChildren();
        // Heads: a point, and the same player draws a tally; either way, the turn passes after each flip.
        kit.log({ event: 'penny', side, who: turn, flips });
        turn = turn === 'her' ? 'adult' : 'her';
        draw();
      }
      check.addEventListener('click', () => {
        kit.sound.unlock();
        kit.sound.tap();
        marks.replaceChildren();
        const counts = WHO.map(who => papers.lines(who).length);
        // The tallies drawn the right way, faintly, under each column's own, and each column's count.
        WHO.forEach((who, i) => {
          const b = inkBox(i);
          if (counts[i]) KMTally.faint(marks, counts[i], { x: b.x + 20, y: b.y + b.h - 130, w: b.w - 40, h: 110 });
        });
        KM.reveal(d.scene, WHO.map((who, i) => ({ box: d.toScene(inkBox(i)), n: counts[i], tone: i })), kit);
        kit.log({ event: 'score-check', her: counts[0], adult: counts[1] });
      });
      function newGame(next) {
        game = next;
        turn = 'her';
        flips = 0;
        coin.reset();
        papers.clear();
        marks.replaceChildren();
        KM.clearReveal(d.scene);
        draw();
        kit.log({ event: 'game', game, drawer: game % 2 ? 'adult' : 'her' });
      }
      const observer = KM.watchSize(d.scene, placeCoin);
      d.fit();
      newGame(1);
      return {
        setAmount() {},
        nextRound() { newGame(game + 1); },
        again() { newGame(game); },
        destroy() { observer.disconnect(); d.destroy(); },
        get turn() { return turn; },
        get game() { return game; },
        lines: who => papers.lines(who).length,
        columnPoint(i, fx, fy) { const b = inkBox(i); const m = d.svg.getScreenCTM(); const p = new DOMPoint(b.x + b.w * fx, b.y + b.h * fy).matrixTransform(m); return { x: p.x, y: p.y }; },
        coinPoint() { const r = coin.el.getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2 }; },
      };
    },
  };
  R['12.2c'] = KMPage.definition(46, '12.2');

  // --- 12.3a Equal Numbers of Tallies: the adult's half and hers ---
  R['12.3a'] = {
    amounts: { label: 'Tallies', min: 1, max: 5, sequence: [3, 1, 2, 4, 5] },
    actions: [{ id: 'write', label: 'Write' }],
    mount(stage, kit) {
      const check = KM.checkButton();
      const d = KM.drawn(stage, kit, { className: 'tally-halves', buttons: [check] });
      let W = 1000, H = 560, wide = true, count = 3, run = 0;
      const sheet = d.g('sheet');
      const adultG = d.g('adult-tallies');
      const marks = d.g('check-marks');
      const inkG = d.g('her-ink');
      const papers = KMTally.papers(d, kit);
      const half = i => (wide ? { x: 40 + i * 470, y: 40, w: 450, h: H - 80 } : { x: 40, y: 40 + i * 470, w: W - 80, h: 430 });
      const tallyBox = i => { const b = half(i); return { x: b.x + 40, y: b.y + b.h * 0.22, w: b.w - 80, h: b.h * 0.56 }; };
      d.onLayout((w, h) => {
        wide = w / h > 1.05;
        W = wide ? 1000 : 760;
        H = wide ? 560 : 1000;
        d.size(W, H);
        sheet.innerHTML = `<rect class="tally-sheet" x="20" y="20" width="${W - 40}" height="${H - 40}" rx="8"/>
          ${wide ? `<path d="M${W / 2} 40 V${H - 40}" stroke="#d8ccb6" stroke-width="3" stroke-dasharray="10 8"/>` : `<path d="M40 ${H / 2} H${W - 40}" stroke="#d8ccb6" stroke-width="3" stroke-dasharray="10 8"/>`}`;
        const paper = papers.list.hers || papers.add('hers', half(1), { parent: inkG });
        paper.box = half(1);
        if (adultG.childNodes.length) { adultG.replaceChildren(); KMTally.draw(adultG, count, tallyBox(0)); }
      });
      async function write() {
        const id = ++run;
        adultG.replaceChildren();
        marks.replaceChildren();
        KM.clearReveal(d.scene);
        kit.log({ event: 'write-tallies', n: count });
        await KMTally.draw(adultG, count, tallyBox(0), { kit });
        if (id === run) kit.log({ event: 'written', n: count });
      }
      function build(value) {
        count = value ?? 3;
        run += 1;
        adultG.replaceChildren();
        papers.clear();
        marks.replaceChildren();
        KM.clearReveal(d.scene);
        kit.log({ event: 'tallies', n: count });
      }
      check.addEventListener('click', () => {
        kit.sound.unlock();
        kit.sound.tap();
        marks.replaceChildren();
        KMTally.faint(marks, count, tallyBox(1));
        KM.reveal(d.scene, [{ box: d.toScene(tallyBox(1)), n: count, tone: 1 }], kit);
        kit.log({ event: 'tally-check', n: count, drawn: papers.lines('hers').length });
      });
      d.fit();
      build(3);
      return {
        setAmount: build,
        action(id) { if (id === 'write') write(); },
        again() { build(count); },
        destroy: d.destroy,
        lines: () => papers.lines('hers').length,
        get adultStrokes() { return adultG.childNodes.length; },
        herPoint(fx, fy) { const b = tallyBox(1); const m = d.svg.getScreenCTM(); const p = new DOMPoint(b.x + b.w * fx, b.y + b.h * fy).matrixTransform(m); return { x: p.x, y: p.y }; },
      };
    },
  };

  // --- Two heaps or story piles over the double ten-frame (12.3b, 12.3c) ---
  function heapsAndFrames(stage, kit, { className, tap, pictures, heap }) {
    const scene = KM.makeScene(stage, `heaps ${className}`);
    const check = KM.checkButton();
    const row = KM.buttonRow(scene, [check]);
    const holders = [0, 1].map(i => KM.surface(scene, `heap heap-${i}`));
    holders.forEach(h => h.removeAttribute('aria-hidden'));
    const df = KM.doubleFrame(scene, kit, { tap, pictures });
    const api = { scene, check, holders, df, layoutHook: null };
    api.layout = () => {
      const w = scene.clientWidth, h = scene.clientHeight - row.offsetHeight - 16;
      const top = h * 0.48;
      holders.forEach((holder, i) => KM.fit(holder, { x: w * (i ? 0.52 : 0.04), y: 8, w: w * 0.44, h: top - 16 }));
      df.place({ x: w * 0.02, y: top, w: w * 0.96, h: h - top });
      api.layoutHook?.();
    };
    api.observer = KM.watchSize(scene, api.layout);
    return api;
  }

  // --- 12.3b Compare with Ten-Frames: tap a heap to move its next block onto its frame ---
  const pairRand = KM.seeded(123);
  const PAIRS = [[7, 8], ...Array.from({ length: 2 }, () => { let a, b; do { a = 6 + Math.floor(pairRand() * 5); b = 6 + Math.floor(pairRand() * 5); } while (a === b); return [a, b]; })];
  R['12.3b'] = {
    amounts: { label: 'Piles', values: [0, 1, 2], sequence: [0, 1, 2], names: PAIRS.map(([a, b]) => `${a} and ${b}`) },
    mount(stage, kit) {
      const api = heapsAndFrames(stage, kit, { className: 'compare-heaps', tap: null });
      let pair = PAIRS[0], heaps = [[], []], round = 0;
      function drawHeaps() {
        api.holders.forEach((holder, i) => {
          holder.replaceChildren();
          const left = pair[i] - api.df.count(i);
          heaps[i] = left ? KM.blockCluster(left, holder, KM.seeded(round * 10 + i + 3))()[0].els : [];
          holder.setAttribute('aria-label', `a pile of ${left} blocks`);
        });
      }
      api.layoutHook = drawHeaps;
      api.holders.forEach((holder, i) => holder.addEventListener('click', () => {
        if (api.df.count(i) >= pair[i]) return;
        kit.sound.unlock();
        KM.clearReveal(api.scene);
        api.df.add(i, 1);
        drawHeaps();
        kit.sound.tap();
        kit.log({ event: 'heap-to-frame', frame: i, n: api.df.count(i) });
      }));
      api.check.addEventListener('click', () => {
        kit.sound.unlock();
        kit.sound.tap();
        api.df.check();
      });
      function build(value) {
        round = value ?? 0;
        pair = PAIRS[round];
        api.df.clear();
        KM.clearReveal(api.scene);
        api.layout();
        kit.log({ event: 'piles', pair });
      }
      build(0);
      return { setAmount: build, again() { build(round); }, destroy() { api.observer.disconnect(); api.scene.remove(); }, df: api.df, get pair() { return pair; } };
    },
  };

  // --- 12.3c Real-Life Comparisons: Bear's and Bunny's things, and the double ten-frame ---
  const STORIES = [['books', 7, 9, 'more'], ['dandelions', 8, 6, 'more'], ['basketballs', 10, 7, 'fewer'], ['stickers', 5, 8, 'fewer'], ['leaves', 8, 8, 'more']];
  const STORY_NAMES = ['Books', 'Dandelions', 'Basketballs', 'Stickers', 'Leaves'];
  R['12.3c'] = {
    amounts: { label: 'Story', values: [0, 1, 2, 3, 4], sequence: [0, 1, 2, 3, 4], names: STORY_NAMES },
    mount(stage, kit) {
      const faces = ['bear', 'bunny'].map(k => `<svg viewBox="-60 -60 120 120">${A.plushFace(k)}</svg>`);
      const api = heapsAndFrames(stage, kit, { className: 'story-heaps', tap: 'both', pictures: faces });
      let story = 0;
      function drawPiles() {
        const [thing, a, b] = STORIES[story];
        api.holders.forEach((holder, i) => {
          const k = i ? b : a;
          const rand = KM.seeded(story * 7 + i);
          const spots = KM.scatter(k, 1, 1, 0.16, rand, 0.2);
          holder.innerHTML = `<svg viewBox="0 0 400 260" preserveAspectRatio="xMidYMid meet" class="story-pile">
            <g transform="translate(50 130) scale(0.9)">${A.plushFace(i ? 'bunny' : 'bear')}</g>
            ${spots.map(s => `<g transform="translate(${n(110 + s.fx * 270)} ${n(20 + s.fy * 220)}) scale(0.42)">${A.story[thing]()}</g>`).join('')}</svg>`;
          holder.setAttribute('aria-label', `${k} ${thing}`);
        });
      }
      api.layoutHook = drawPiles;
      api.check.addEventListener('click', () => {
        kit.sound.unlock();
        kit.sound.tap();
        const [, a, b, ask] = STORIES[story];
        api.df.set(0, a);
        api.df.set(1, b);
        const layer = api.df.check();
        // The answer: the frame with more (or fewer); both when they're equal.
        const answer = a === b ? [0, 1] : (ask === 'more') === (a > b) ? [0] : [1];
        answer.forEach(i => {
          const box = api.df.frameBox(i);
          const ring = document.createElement('div');
          ring.className = 'reveal-ring tone-0 answer-ring';
          Object.assign(ring.style, { left: box.x - 10 + 'px', top: box.y - 8 + 'px', width: box.w + 20 + 'px', height: box.h + 16 + 'px' });
          layer.append(ring);
        });
        kit.log({ event: 'story-check', story: STORIES[story][0], a, b, answer });
      });
      function build(value) {
        story = value ?? 0;
        api.df.clear();
        KM.clearReveal(api.scene);
        api.layout();
        kit.log({ event: 'story', story: STORIES[story][0] });
      }
      build(0);
      return { setAmount: build, again() { build(story); }, destroy() { api.observer.disconnect(); api.scene.remove(); }, df: api.df };
    },
  };
  R['12.3d'] = KMPage.definition(47, '12.3');

  // --- 12.4a Count Forward: the cards in order, then Count with me from the round's start to 10 ---
  R['12.4a'] = {
    amounts: { label: 'From', values: [3, 5, 8], sequence: [3, 5, 8] },
    mount(stage, kit) {
      const row = KM.countRow(stage, kit, { seed: 124, forward: [3, 10] });
      return Object.assign(row, { setAmount(v) { row.setRange({ forward: [v, 10] }); kit.log({ event: 'count-from', from: v }); } });
    },
  };

  // --- 12.4b Introduce Greater Than and Less Than ---
  const GREATER = [[4, 2, true], [4, 2, false], [3, 5, false], [10, 2, false], [6, 9, false]];
  R['12.4b'] = {
    amounts: { label: 'Round', values: [0, 1, 2, 3, 4], sequence: [0, 1, 2, 3, 4], names: ['4 and 2 blocks', '4 and 2', '3 and 5', '10 and 2', '6 and 9'] },
    mount(stage, kit) {
      const scene = KM.makeScene(stage, 'greater-less');
      const area = KM.board(scene);
      const check = KM.checkButton();
      const row = KM.buttonRow(scene, [check]);
      const spots = [0, 1].map(i => KM.surface(scene, `card-slot greater-spot spot-${i}`));
      const groups = [0, 1].map(i => KM.surface(scene, `block-group group-${i}`));
      const df = KM.doubleFrame(scene, kit, { tap: 'both', className: 'under-cards' });
      let round = 0, cw = 50;
      const cards = Array.from({ length: 11 }, (_, v) => {
        const elc = TKNumbers.card(v, { className: 'row-card' });
        const piece = { el: elc, n: v, zone: 'tray', fx: (v + 0.5) / 11, fy: 0.5, spot: null, size: () => ({ w: cw, h: cw * 1.35 }) };
        area.add(piece);
        KM.draggable(piece, scene, kit, {
          drop(p, point) {
            if (!point) return;
            const s = [0, 1].find(i => area.inside(point, area.zones[`spot${i}`], cw * 0.5));
            if (s !== undefined) {
              const other = cards.find(q => q !== p && q.spot === s);
              if (other) Object.assign(other, { spot: null });
              p.spot = s;
              kit.sound.tap();
              kit.log({ event: 'card-by', n: p.n, spot: s });
            } else p.spot = null;
            layout();
          },
        });
        return piece;
      });
      function layout() {
        const w = scene.clientWidth, h = scene.clientHeight - row.offsetHeight - 16;
        cw = Math.min(w / 12.5, h / 8, 76);
        const trayH = cw * 1.5;
        area.zones.tray = { x: 0, y: h - trayH, w, h: trayH };
        const frameH = Math.min(h * 0.26, cw * 3);
        const top = h - trayH - frameH - 10;
        const spotY = top - cw * 1.35 - 12;
        [0, 1].forEach(i => {
          const cx = w * (i ? 0.7 : 0.3);
          area.zones[`spot${i}`] = { x: cx - cw / 2, y: spotY, w: cw, h: cw * 1.35 };
          KM.fit(spots[i], area.zones[`spot${i}`]);
          KM.fit(groups[i], { x: cx - w * 0.2, y: 6, w: w * 0.4, h: spotY - 18 });
        });
        df.place({ x: w * 0.1, y: top, w: w * 0.8, h: frameH });
        cards.forEach(p => {
          if (p.spot !== null) area.place(p, `spot${p.spot}`, 0.5, 0.5);
          else area.place(p, 'tray', (p.n + 0.5) / 11, 0.5);
        });
        drawGroups();
      }
      function drawGroups() {
        const [a, b, blocks] = GREATER[round];
        groups.forEach((g, i) => {
          g.replaceChildren();
          if (!blocks) return;
          KM.blockCluster(i ? b : a, g, KM.seeded(40 + i));
        });
      }
      function build(value) {
        round = value ?? 0;
        const [a, b] = GREATER[round];
        KM.clearReveal(scene);
        df.clear();
        // From round 3 the pairs of cards are dealt into the spots; round 2 keeps her cards.
        if (round === 0) cards.forEach(p => { p.spot = null; });
        if (round >= 2) cards.forEach(p => { p.spot = p.n === a ? 0 : p.n === b ? 1 : null; });
        layout();
        kit.log({ event: 'greater-round', round, a, b });
      }
      check.addEventListener('click', () => {
        kit.sound.unlock();
        kit.sound.tap();
        const [a, b, blocks] = GREATER[round];
        const at = [0, 1].map(i => cards.find(p => p.spot === i)?.n ?? (blocks ? (i ? b : a) : null));
        at.forEach((v, i) => df.set(i, v ?? 0));
        df.check([0, 1].filter(i => at[i] !== null));
        kit.log({ event: 'greater-check', cards: at });
      });
      const observer = KM.watchSize(scene, layout);
      build(0);
      return {
        setAmount: build, again() { build(round); }, destroy() { observer.disconnect(); scene.remove(); },
        df, get spots() { return [0, 1].map(i => cards.find(p => p.spot === i)?.n ?? null); },
        cardPoint(v) { const b = cards[v].el.getBoundingClientRect(); return { x: b.left + b.width / 2, y: b.top + b.height / 2 }; },
        spotPoint(i) { const b = spots[i].getBoundingClientRect(); return { x: b.left + b.width / 2, y: b.top + b.height / 2 }; },
      };
    },
  };

  // --- 12.4c Play War Card Game ---
  R['12.4c'] = { mount: (stage, kit) => KM.war(stage, kit, { cards: 1 }) };
  R['12.4d'] = KMPage.definition(48, '12.4');
})();

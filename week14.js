/* Week 14: 1 or 2 more, 1 or 2 less (Lessons 14.1 to 14.4). 14.1a (Ordinal Numbers) is KM.toyLine (ordinal.js). */
(() => {
  const R = KM.registry;
  const A = KMArtU4;
  const n = v => +(+v).toFixed(1);
  const el = (name, attrs = {}, parent) => KMTrace.el(name, attrs, parent);
  const RACE_KEY = 'k-math-race-cards';

  // --- 14.1a Ordinal Numbers: five wooden toys in a line; Check shows 1 to 5 faintly under them ---
  R['14.1a'] = {
    mount(stage, kit) {
      TKToys.install();
      return KM.toyLine(stage, kit, { check: 'numbers', toys: [0, 1, 2, 3, 4].map(i => ({ id: `toy${i}`, label: TKToys.names[i], html: TKToys.svg(i).replace(/^<svg[^>]*>|<\/svg>$/g, '') })) });
    },
  };

  // --- 1 or 2 more (14.1b) and 1 or 2 less (14.3b) with toys and a basket ---
  const MORE = [[3, 1], [2, 1], [3, 1], [4, 1], [0, 1], [1, 2], [2, 2], [3, 2]];
  const LESS = [[5, 1], [4, 1], [3, 1], [2, 1], [1, 1], [5, 2], [3, 2], [4, 2]];
  function toyRounds(op) {
    const list = op === 'more' ? MORE : LESS;
    return {
      amounts: { label: 'Question', values: list.map((_, i) => i), sequence: list.map((_, i) => i), names: list.map(([a, b]) => `${b} ${op} than ${a}`) },
      mount(stage, kit) {
        const scene = KM.makeScene(stage, `toy-basket ${op}`);
        const area = KM.board(scene);
        const check = KM.checkButton();
        const row = KM.buttonRow(scene, [check]);
        const basket = KM.surface(scene, 'toy-basket-art');
        basket.innerHTML = `<svg viewBox="-110 -60 220 120" aria-hidden="true">${A.basket(200)}</svg>`;
        let round = 0, size = 60, pieces = [];
        const spot = (zone, i, count) => (zone === 'mat'
          ? { fx: (i + 0.5) / Math.max(5, count), fy: 0.55 }
          : { fx: 0.18 + (i % 4) * 0.21, fy: i < 4 ? 0.4 : 0.72 });
        function layout() {
          const w = scene.clientWidth, h = scene.clientHeight - row.offsetHeight - 16;
          const wide = w / h > 1.15;
          area.zones.mat = wide ? { x: 0, y: h * 0.1, w: w * 0.62, h: h * 0.8 } : { x: 0, y: 0, w, h: h * 0.55 };
          area.zones.basket = wide ? { x: w * 0.66, y: h * 0.25, w: w * 0.34, h: h * 0.5 } : { x: w * 0.2, y: h * 0.6, w: w * 0.6, h: h * 0.38 };
          size = Math.max(44, Math.min(area.zones.mat.w / 6.2, area.zones.basket.w / 4.6, area.zones.basket.h / 2.4, 120));
          KM.fit(basket, area.zones.basket);
          pieces.forEach(p => area.place(p, p.zone, p.fx, p.fy));
        }
        function build(value) {
          round = value ?? 0;
          const [start, by] = list[round];
          pieces.forEach(p => p.el.remove());
          KM.clearReveal(scene);
          const inBasket = op === 'more' ? 5 : 0;
          pieces = Array.from({ length: start + inBasket }, (_, i) => {
            const zone = i < start ? 'mat' : 'basket';
            const k = zone === 'mat' ? i : i - start;
            const p = { el: KM.svgPiece(TKToys.svg(i), TKToys.names[i % TKToys.count], 'toy-piece'), zone, ...spot(zone, k, start), size: () => ({ w: size, h: size }) };
            area.add(p);
            KM.draggable(p, scene, kit, {
              drop(q, point) {
                if (!point) { layout(); return; }
                const to = ['mat', 'basket'].find(z => area.inside(point, area.zones[z]));
                if (to) Object.assign(q, { zone: to }, area.fraction(point, to, q));
                kit.sound.tap();
                kit.log({ event: 'toy', zone: q.zone, mat: onMat() });
                layout();
              },
            });
            return p;
          });
          layout();
          kit.log({ event: 'toys', start, by, op });
        }
        const onMat = () => pieces.filter(p => p.zone === 'mat').length;
        check.addEventListener('click', () => {
          kit.sound.unlock();
          kit.sound.tap();
          const mat = pieces.filter(p => p.zone === 'mat');
          KM.reveal(scene, [mat.length ? { els: mat.map(p => p.el), n: mat.length } : { box: { ...area.zones.mat, x: area.zones.mat.x + area.zones.mat.w * 0.4, w: area.zones.mat.w * 0.2 }, n: 0 }], kit);
          kit.log({ event: 'toy-check', mat: mat.length });
        });
        const observer = KM.watchSize(scene, layout);
        build(0);
        return {
          setAmount: build, again() { build(round); }, destroy() { observer.disconnect(); scene.remove(); },
          onMat,
          toyPoint(zone, k = 0) { const p = pieces.filter(q => q.zone === zone)[k]; const b = p.el.getBoundingClientRect(); return { x: b.left + b.width / 2, y: b.top + b.height / 2 }; },
          zonePoint(zone) { const z = area.zones[zone]; const s = scene.getBoundingClientRect(); return { x: s.left + z.x + z.w / 2, y: s.top + z.y + z.h / 2 }; },
        };
      },
    };
  }
  R['14.1b'] = toyRounds('more');
  R['14.3b'] = toyRounds('less');

  // --- The ten 1-and-2 cards, made once in 14.1c and kept for the races (only her pencil lines, nothing personal) ---
  const RACE_CARDS = [1, 1, 1, 1, 1, 2, 2, 2, 2, 2];
  function loadCards() {
    try { const saved = JSON.parse(localStorage.getItem(RACE_KEY) || 'null'); if (Array.isArray(saved) && saved.length === 10) return saved; } catch { /* none yet */ }
    return Array(10).fill(null);
  }
  const saveCards = cards => { try { localStorage.setItem(RACE_KEY, JSON.stringify(cards)); } catch { /* private mode */ } };
  // A card is made once it has her lines or the printed numeral ('print').
  const madeLines = c => (c && c !== 'print' ? c : null);

  // Making the cards: ten blank index cards (KM.writeCards, 3.4a's writing lines), five for 1 and five for 2.
  // Write writes the next blank card's number; or she writes on any card herself. Kept under RACE_KEY.
  function makeRaceCards(stage, kit, { onDone = () => {} } = {}) {
    const d = KM.drawn(stage, kit, { className: 'write-cards', buttons: [] });
    const w = KM.writeCards(d, kit, {});
    w.faint(true);   // the card she is writing on shows its number faintly to write over
    let cards = loadCards();
    let W = 1000, H = 560, finished = false;
    const cardG = d.g('cards');
    const at = i => {
      const wide = W > H;
      const cols = wide ? 5 : 2, rows = wide ? 2 : 5;
      const col = wide ? i % 5 : Math.floor(i / 5), r = wide ? Math.floor(i / 5) : i % 5;
      const cw = Math.min(wide ? 180 : 280, (W - 40) / (cols + 0.4) - 20, ((H - 40) / (rows + 0.4) - 20) * 140 / 120), ch = cw * 120 / 140;
      const gx = (W - cols * cw) / (cols + 1), gy = (H - rows * ch) / (rows + 1);
      return { x: gx + col * (cw + gx), y: gy + r * (ch + gy), s: cw / 140 };
    };
    RACE_CARDS.forEach((v, i) => {
      const g = w.make(`card${i}`, { answer: v });
      cardG.append(g);
      if (cards[i] === 'print') w.fill(`card${i}`, v);
      else if (cards[i]) w.load(`card${i}`, cards[i]);
    });
    const place = () => RACE_CARDS.forEach((_, i) => { const p = at(i); w.cards[`card${i}`].g.setAttribute('transform', `translate(${n(p.x)} ${n(p.y)}) scale(${n(p.s)})`); });
    const done = () => {
      if (finished || !cards.every(Boolean)) return;
      finished = true;
      setTimeout(() => onDone(cards), 900 / kit.drawPace());
    };
    w.onChange = id => {
      const i = +id.slice(4);
      const lines = w.lines(id);
      if (lines.length) cards[i] = lines;
      else if (w.cards[id].written) cards[i] = 'print';
      saveCards(cards);
      kit.log({ event: 'card-written', card: i, lines: lines.length });
      done();
    };
    d.onLayout((ww, hh) => {
      W = ww / hh > 1.05 ? 1000 : 640;
      H = ww / hh > 1.05 ? 560 : 1000;
      d.size(W, H);
      place();
    });
    d.fit();
    return {
      // Write: the next blank card gets its number, written stroke by stroke.
      write() {
        const i = cards.findIndex(c => !c);
        if (i < 0) return;
        cards[i] = 'print';
        saveCards(cards);
        w.write(`card${i}`, RACE_CARDS[i]);
        kit.log({ event: 'card-written', card: i, by: 'write' });
        done();
      },
      clear() { cards = Array(10).fill(null); saveCards(cards); RACE_CARDS.forEach((_, i) => w.clear(`card${i}`)); finished = false; },
      get cards() { return cards.slice(); },
      cardPoint(i, fx, fy) { const p = at(i); const m = d.svg.getScreenCTM(); const q = new DOMPoint(p.x + 140 * p.s * fx, p.y + 120 * p.s * fy).matrixTransform(m); return { x: q.x, y: q.y }; },
      destroy: d.destroy,
    };
  }

  // --- Race to 10 (14.1c) and Race to 0 (14.3c) on the double ten-frame ---
  // She picks a frame with her first turn; turns go back and forth; a flipped card lets that many blocks
  // go on (or come off). The frame whose turn it is glows. Ends when a frame is full (or empty).
  // Race to 10 or Race to 0 on the double ten-frame. Options (17.2b): deck, a list of card values in place of
  // her ones and twos, which then show printed; equation, so Check shows the turn's equation (4 + 2 = 6) by its frame.
  // exact (25.2b): a card that asks for more blocks than the player's frame has left passes the turn.
  function frameRace(stage, kit, { op, deck = null, equation = false, seed = 141, exact = false }) {
    const scene = KM.makeScene(stage, `frame-race ${op}${equation ? ' race-equations' : ''}`);
    const check = KM.checkButton();
    const row = KM.buttonRow(scene, [check]);
    const df = KM.doubleFrame(scene, kit, { className: 'race-frames' });
    const cards = loadCards();
    const pile = KM.racePile(scene, kit, { cards: deck || RACE_CARDS, lines: i => (deck ? null : madeLines(cards[i])), seed, onFlip: v => flipped(v) });
    let turn = null, allowance = 0, before = 0, moved = [], over = false, games = 0;
    function layout() {
      const w = scene.clientWidth, h = scene.clientHeight - row.offsetHeight - 14;
      const wide = w / h > 1.4;
      // With equations, room above the top frame and below the bottom one for each turn's equation.
      const eqRoom = equation ? Math.max(40, Math.min(70, h * 0.12)) : 0;
      if (wide) { pile.place({ x: 0, y: h * 0.15, w: w * 0.3, h: h * 0.7 }); df.place({ x: w * 0.3, y: eqRoom, w: w * 0.7, h: h - eqRoom * 2 }); }
      else { pile.place({ x: w * 0.15, y: 0, w: w * 0.7, h: h * 0.36 - (equation ? eqRoom * 0.5 : 0) }); df.place({ x: 0, y: h * 0.38 + eqRoom * 0.5, w, h: h * 0.62 - eqRoom * 1.5 }); }
    }
    function flipped(v) {
      if (over || allowance) return;
      KM.clearReveal(scene);
      const frame = turn ?? null;
      before = frame === null ? null : df.count(frame);
      allowance = v;
      moved = [];
      pile.glow(false);
      // A zero adds nothing: that turn is over, and it's the other player's turn. With exact, so is a card
      // greater than what is left on the frame.
      const tooMany = exact && frame !== null && op === 'less' && v > df.count(frame);
      if (tooMany) kit.log({ event: 'race-pass', frame, v });
      if ((v === 0 || tooMany) && frame !== null) {
        allowance = 0;
        last = { frame, before, after: before, add: 0 };
        turn = 1 - frame;
        df.glow(turn);
        pile.glow(true);
      } else if (v === 0) pile.glow(true);
    }
    df.frames.forEach((frame, i) => frame.addEventListener('click', () => {
      if (over || !allowance) return;
      if (turn !== null && i !== turn) return;
      kit.sound.unlock();
      KM.clearReveal(scene);
      if (turn === null) { turn = i; before = df.count(i); }
      if (op === 'more') {
        if (!df.add(i, 1)) return;
        moved.push(df.blocks(i)[df.count(i) - 1]);
      } else {
        if (!df.remove(i, 1)) return;
        moved.push(null);
      }
      allowance -= 1;
      kit.sound.tap();
      kit.log({ event: 'race-block', frame: i, n: df.count(i), op });
      const done = op === 'more' ? df.count(i) === 10 : df.count(i) === 0;
      if (done) { last = { frame: i, before, after: df.count(i), add: Math.abs(df.count(i) - before) }; allowance = 0; over = true; df.glow(null); kit.log({ event: 'race-end', frame: i }); return; }
      if (!allowance) {
        last = { frame: i, before, after: df.count(i), add: df.count(i) - before };
        turn = 1 - i;
        df.glow(turn);
        pile.glow(true);
      }
    }));
    let last = null;
    check.addEventListener('click', () => {
      kit.sound.unlock();
      kit.sound.tap();
      const info = allowance || !last ? (turn === null ? null : { frame: turn, before, after: df.count(turn), add: Math.abs(df.count(turn) - before) }) : last;
      if (!info) return;
      const blocks = df.blocks(info.frame);
      const groups = [];
      if (op === 'more') {
        const old = blocks.slice(0, info.before), added = blocks.slice(info.before);
        if (old.length) groups.push({ els: old, n: info.before, tone: 0 });
        if (added.length) groups.push({ els: added, tone: 1 });
      } else {
        df.ghost(info.frame, info.before - info.after);
        const left = df.blocks(info.frame);
        if (left.length) groups.push({ els: left, tone: 0 });
        const ghosts = [...df.frames[info.frame].querySelectorAll('.ghost')];
        if (ghosts.length) groups.push({ els: ghosts, tone: 1 });
      }
      const layer = KM.reveal(scene, groups, kit);
      const b = df.frameBox(info.frame);
      if (equation) {
        // The turn's equation, above the top frame or below the bottom one.
        const size = Math.max(36, Math.min(60, b.h * 0.8));
        const eq = document.createElement('div');
        eq.className = 'reveal-num race-equation';
        eq.textContent = `${info.before} ${op === 'more' ? '+' : '−'} ${Math.abs(info.add)} = ${info.after}`;
        eq.style.setProperty('--size', size + 'px');
        Object.assign(eq.style, { left: b.x + b.w / 2 + 'px', top: (info.frame ? b.y + b.h + 6 : Math.max(0, b.y - size - 6)) + 'px' });
        layer.append(eq);
        kit.log({ event: 'race-check', ...info });
        return;
      }
      const size = Math.max(40, Math.min(66, b.h * 0.95));
      [[info.before, b.x - size - 6], [info.after, Math.min(scene.clientWidth - size - 2, b.x + b.w + 6)]].forEach(([v, x], k) => {
        const badge = document.createElement('div');
        badge.className = `reveal-num df-number${k ? '' : ' old-number'}`;
        badge.textContent = v;
        badge.style.setProperty('--size', size + 'px');
        Object.assign(badge.style, { left: Math.max(2, x) + 'px', top: b.y + (b.h - size) / 2 + 'px' });
        layer.append(badge);
      });
      kit.log({ event: 'race-check', ...info });
    });
    function start() {
      games += 1;
      df.set(0, op === 'more' ? 0 : 10);
      df.set(1, op === 'more' ? 0 : 10);
      turn = null; allowance = 0; last = null; over = false;
      df.glow(null);
      pile.reset();
      pile.glow(true);
      KM.clearReveal(scene);
      layout();
      kit.log({ event: 'race-start', op, games });
    }
    const observer = KM.watchSize(scene, layout);
    start();
    return {
      setAmount() {}, again: start, nextRound: start,
      destroy() { observer.disconnect(); scene.remove(); },
      df, pile, get last() { return last; },
      get turn() { return turn; }, get allowance() { return allowance; }, get over() { return over; },
      flip: () => pile.flip(),
      framePoint(i) { const b = df.frames[i].getBoundingClientRect(); return { x: b.left + b.width * 0.5, y: b.top + b.height / 2 }; },
    };
  }

  // --- 14.1c Play Race to 10 on Ten-frames: first make the cards, then race ---
  R['14.1c'] = {
    rounds: true,
    actions: [{ id: 'write', label: 'Write' }],
    mount(stage, kit) {
      let phase = null, current = null;
      const handle = {
        setAmount() {},
        action(id) { if (id === 'write' && phase === 'cards') current.write(); },
        again() { if (phase === 'race') current.again(); else current.clear(); },
        nextRound() { if (phase === 'race') current.again(); },
        destroy() { current?.destroy(); },
        get phase() { return phase; },
        get h() { return current; },
      };
      const race = () => { current?.destroy(); phase = 'race'; current = frameRace(stage, kit, { op: 'more' }); };
      const making = () => { phase = 'cards'; current = makeRaceCards(stage, kit, { onDone: race }); };
      if (loadCards().every(Boolean)) race(); else making();
      handle.makeAgain = () => { current?.destroy(); localStorage.removeItem(RACE_KEY); making(); };
      return handle;
    },
  };
  R['14.1d'] = KMPage.definition(53, '14.1');

  // --- 14.2a Equal Tallies and Fingers: Write draws the round's tallies; Check rings five and shows how many ---
  R['14.2a'] = {
    amounts: { label: 'Tallies', values: [6, 10, 7, 9, 8], sequence: [6, 10, 7, 9, 8] },
    actions: [{ id: 'write', label: 'Write' }],
    mount(stage, kit) {
      const check = KM.checkButton();
      const d = KM.drawn(stage, kit, { className: 'tally-paper', buttons: [check] });
      const sheet = d.g('sheet');
      const ink = d.g('tallies');
      let count = 6, run = 0;
      const W = 1000, H = 600;
      const box = { x: 170, y: 150, w: 660, h: 300 };
      d.onLayout(() => {
        d.size(W, H);
        sheet.innerHTML = `<rect class="tally-sheet" x="60" y="40" width="${W - 120}" height="${H - 80}" rx="8"/>`;
      });
      async function write() {
        const id = ++run;
        ink.replaceChildren();
        KM.clearReveal(d.scene);
        await KMTally.draw(ink, count, box, { kit });
        if (id === run) kit.log({ event: 'written', n: count });
      }
      function build(value) {
        count = value ?? 6;
        run += 1;
        ink.replaceChildren();
        KM.clearReveal(d.scene);
        kit.log({ event: 'tallies', n: count });
      }
      check.addEventListener('click', () => {
        kit.sound.unlock();
        kit.sound.tap();
        if (!ink.childNodes.length) KMTally.draw(ink, count, box);
        const lines = [...ink.childNodes];
        KM.reveal(d.scene, [{ els: lines.slice(0, 5), tone: 0 }, ...(lines.length > 5 ? [{ els: lines.slice(5), tone: 1 }] : []), { box: d.toScene({ x: box.x + box.w + 10, y: box.y + box.h * 0.3, w: 40, h: 40 }), n: count, tone: 0 }].filter(g => g.box || g.els.length), kit);
        kit.log({ event: 'tally-check', n: count });
      });
      d.fit();
      build(6);
      return { setAmount: build, action(id) { if (id === 'write') write(); }, again() { build(count); }, destroy: d.destroy, get strokes() { return ink.childNodes.length; } };
    },
  };

  // --- 14.2b Play Race to 10 with Tally Marks: two papers and the pile ---
  R['14.2b'] = {
    rounds: true,
    mount(stage, kit) {
      const check = KM.checkButton();
      const d = KM.drawn(stage, kit, { className: 'tally-race', buttons: [check] });
      const cards = loadCards();
      const pile = KM.racePile(d.scene, kit, { cards: RACE_CARDS, lines: i => madeLines(cards[i]), seed: 142, onFlip: v => flipped(v) });
      const sheets = d.g('sheets');
      const marks = d.g('check-marks');
      const inkG = d.g('ink');
      const papers = KMTally.papers(d, kit);
      const WHO = ['her', 'adult'];
      let W = 1000, H = 640, wide = true;
      let turn = 'her', score = { her: 0, adult: 0 }, over = false, waiting = null;
      const paper = i => (wide ? { x: 320 + i * 340, y: 30, w: 320, h: H - 60 } : { x: 30 + i * 360, y: 330, w: 340, h: H - 360 });
      const inkBox = i => { const b = paper(i); return { x: b.x + 10, y: b.y + 70, w: b.w - 20, h: b.h - 80 }; };
      d.onLayout((w, h) => {
        wide = w / h > 1.05;
        W = wide ? 1000 : 760;
        H = wide ? 640 : 1000;
        d.size(W, H);
        draw();
      });
      d.afterFit = () => placePile();
      function placePile() {
        const b = d.toScene(wide ? { x: 20, y: H / 2 - 110, w: 280, h: 220 } : { x: W / 2 - 160, y: 40, w: 320, h: 240 });
        pile.place(b);
      }
      function draw() {
        sheets.innerHTML = WHO.map((who, i) => `<rect class="tally-sheet${turn === who && !over ? ' turn' : ''}" x="${paper(i).x}" y="${paper(i).y}" width="${paper(i).w}" height="${paper(i).h}" rx="10"/>
          <g transform="translate(${n(paper(i).x + paper(i).w / 2)} ${paper(i).y + 36})">${who === 'her' ? `<g transform="scale(0.4)">${A.kid(2)}</g>` : `<g transform="translate(0 28)">${A.person('grown-up', 62)}</g>`}</g>`).join('');
        WHO.forEach((who, i) => { const p = papers.list[who] || papers.add(who, inkBox(i), { parent: inkG }); p.box = inkBox(i); });
        requestAnimationFrame(placePile);
      }
      function flipped(v) {
        if (over) return;
        KM.clearReveal(d.scene);
        marks.replaceChildren();
        score[turn] = Math.min(10, score[turn] + v);
        waiting = turn;
        kit.log({ event: 'tally-race', who: turn, card: v, score: { ...score } });
        if (score[turn] >= 10) { over = true; kit.log({ event: 'race-end', who: turn }); }
        else turn = turn === 'her' ? 'adult' : 'her';
        draw();
      }
      check.addEventListener('click', () => {
        kit.sound.unlock();
        kit.sound.tap();
        marks.replaceChildren();
        WHO.forEach((who, i) => {
          const b = inkBox(i);
          if (score[who]) KMTally.faint(marks, score[who], { x: b.x + 20, y: b.y + b.h - 150, w: b.w - 40, h: 130 });
        });
        kit.log({ event: 'tally-race-check', score: { ...score }, drawn: { her: papers.lines('her').length, adult: papers.lines('adult').length } });
      });
      function start() {
        score = { her: 0, adult: 0 }; turn = 'her'; over = false; waiting = null;
        papers.clear();
        marks.replaceChildren();
        KM.clearReveal(d.scene);
        pile.reset();
        draw();
        kit.log({ event: 'race-start', op: 'tallies' });
      }
      const observer = KM.watchSize(d.scene, placePile);
      d.fit();
      start();
      return {
        setAmount() {}, again: start, nextRound: start,
        destroy() { observer.disconnect(); d.destroy(); },
        flip: () => pile.flip(),
        get score() { return { ...score }; }, get turn() { return turn; }, get over() { return over; },
        lines: who => papers.lines(who).length,
        paperPoint(i, fx, fy) { const b = inkBox(i); const m = d.svg.getScreenCTM(); const p = new DOMPoint(b.x + b.w * fx, b.y + b.h * fy).matrixTransform(m); return { x: p.x, y: p.y }; },
      };
    },
  };

  // --- 14.2c and 14.4c: 1 or 2 more (less) with number cards ---
  R['14.2c'] = {
    rounds: true,
    mount: (stage, kit) => KM.flipAnswer(stage, kit, { op: 'more', passes: [{ by: 1, deck: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9], first: 7 }, { by: 2, deck: [0, 1, 2, 3, 4, 5, 6, 7, 8], first: 3 }] }),
  };
  R['14.2d'] = KMPage.definition(54, '14.2');

  // --- 14.3a Count Backwards from 10¢: a nickel and five pennies; one penny into the dish for each number ---
  R['14.3a'] = {
    actions: [{ id: 'trade', label: 'Trade' }],
    mount(stage, kit) {
      const scene = KM.makeScene(stage, 'count-back-cents');
      const area = KM.board(scene);
      const check = KM.checkButton();
      const row = KM.buttonRow(scene, [check]);
      const dish = KM.surface(scene, 'cents-dish');
      dish.innerHTML = `<svg viewBox="0 0 240 120" aria-hidden="true">${KMArt.woodDish()}</svg>`;
      let size = 60, coins = [], traded = false;
      const coin = (kind, i) => {
        const p = { el: KM.svgPiece(kind === 'nickel' ? TKCoins.nickel() : TKSmall.penny(), kind, `coin ${kind}`), kind, zone: 'mat', fx: 0.15 + i * 0.14, fy: kind === 'nickel' ? 0.3 : 0.62,
          size: () => (kind === 'nickel' ? { w: size * 1.15, h: size * 1.15 } : { w: size, h: size }) };
        area.add(p);
        KM.draggable(p, scene, kit, {
          can: q => q.kind === 'penny',
          drop(q, point) {
            if (point && area.inside(point, area.zones.dish)) Object.assign(q, { zone: 'dish', fx: 0.25 + Math.random() * 0.5, fy: 0.35 + Math.random() * 0.3 });
            else if (point && area.inside(point, area.zones.mat)) Object.assign(q, { zone: 'mat' }, area.fraction(point, 'mat', q));
            kit.sound.tap();
            kit.log({ event: 'penny', zone: q.zone, cents: cents() });
            layout();
          },
        });
        return p;
      };
      const cents = () => coins.filter(c => c.zone === 'mat').reduce((s, c) => s + (c.kind === 'nickel' ? 5 : 1), 0);
      function layout() {
        const w = scene.clientWidth, h = scene.clientHeight - row.offsetHeight - 16;
        const wide = w / h > 1.2;
        area.zones.mat = wide ? { x: 0, y: 0, w: w * 0.6, h } : { x: 0, y: 0, w, h: h * 0.6 };
        area.zones.dish = wide ? { x: w * 0.62, y: h * 0.25, w: w * 0.38, h: h * 0.5 } : { x: w * 0.15, y: h * 0.64, w: w * 0.7, h: h * 0.34 };
        size = Math.max(48, Math.min(area.zones.mat.w / 7.5, area.zones.mat.h / 3.2, 100));
        const dz = area.zones.dish, dw = Math.min(dz.w, dz.h * 2);
        KM.fit(dish, { x: dz.x + (dz.w - dw) / 2, y: dz.y + (dz.h - dw / 2) / 2, w: dw, h: dw / 2 });
        coins.forEach(c => area.place(c, c.zone, c.fx, c.fy));
      }
      function build() {
        coins.forEach(c => c.el.remove());
        traded = false;
        coins = [coin('nickel', 0), ...Array.from({ length: 5 }, (_, i) => coin('penny', i))];
        KM.clearReveal(scene);
        layout();
        kit.log({ event: 'coins', cents: cents() });
      }
      function trade() {
        const nickel = coins.find(c => c.kind === 'nickel' && c.zone === 'mat');
        if (!nickel || traded) return;
        traded = true;
        nickel.el.remove();
        coins.splice(coins.indexOf(nickel), 1);
        const spots = [0.2, 0.35, 0.5, 0.65, 0.8];
        coins.push(...spots.map((fx, i) => Object.assign(coin('penny', i), { fx, fy: 0.3 })));
        KM.clearReveal(scene);
        layout();
        kit.sound.tap();
        kit.log({ event: 'trade', cents: cents() });
      }
      check.addEventListener('click', () => {
        kit.sound.unlock();
        kit.sound.tap();
        const left = coins.filter(c => c.zone === 'mat');
        const layer = KM.reveal(scene, [left.length ? { els: left.map(c => c.el), tone: 0 } : { box: { ...area.zones.mat, x: area.zones.mat.x + area.zones.mat.w * 0.4, w: area.zones.mat.w * 0.2 }, tone: 0 }], kit);
        const z = area.zones.mat, s = Math.max(48, Math.min(72, size));
        const badge = document.createElement('div');
        badge.className = 'reveal-num cents-left';
        badge.textContent = `${cents()}¢`;
        badge.style.setProperty('--size', s + 'px');
        Object.assign(badge.style, { left: z.x + z.w / 2 - s * 0.8 + 'px', top: z.y + z.h - s - 6 + 'px', width: s * 1.6 + 'px' });
        layer.append(badge);
        kit.log({ event: 'cents-check', cents: cents() });
      });
      const observer = KM.watchSize(scene, layout);
      build();
      return {
        setAmount() {}, action(id) { if (id === 'trade') trade(); }, again: build,
        destroy() { observer.disconnect(); scene.remove(); },
        cents,
        pennyPoint() { const p = coins.find(c => c.kind === 'penny' && c.zone === 'mat'); const b = p.el.getBoundingClientRect(); return { x: b.left + b.width / 2, y: b.top + b.height / 2 }; },
        dishPoint() { const b = dish.getBoundingClientRect(); return { x: b.left + b.width / 2, y: b.top + b.height / 2 }; },
      };
    },
  };

  // --- 14.3c Play Race to 0 on Ten-frames ---
  R['14.3c'] = { rounds: true, mount: (stage, kit) => frameRace(stage, kit, { op: 'less' }) };
  KM.frameRace = frameRace;
  R['14.3d'] = KMPage.definition(55, '14.3');

  // --- 14.4a Draw Shapes: four spaces; Show me draws a sample; Check lights the sides and corners ---
  const SHAPES = [['circle', 0], ['triangle', 3], ['square', 4], ['rectangle', 4]];
  function shapeModel(kind, box) {
    const { x, y, w, h } = box, cx = x + w / 2, cy = y + h / 2, r = Math.min(w, h) * 0.38;
    if (kind === 'circle') return { d: `M${n(cx + r)} ${n(cy)} A${n(r)} ${n(r)} 0 1 1 ${n(cx - r)} ${n(cy)} A${n(r)} ${n(r)} 0 1 1 ${n(cx + r)} ${n(cy)}`, corners: [], sides: [] };
    let pts;
    if (kind === 'triangle') pts = [[cx, cy - r], [cx + r * 0.95, cy + r * 0.7], [cx - r * 0.95, cy + r * 0.7]];
    if (kind === 'square') pts = [[cx - r * 0.8, cy - r * 0.8], [cx + r * 0.8, cy - r * 0.8], [cx + r * 0.8, cy + r * 0.8], [cx - r * 0.8, cy + r * 0.8]];
    if (kind === 'rectangle') pts = [[cx - r * 1.15, cy - r * 0.6], [cx + r * 1.15, cy - r * 0.6], [cx + r * 1.15, cy + r * 0.6], [cx - r * 1.15, cy + r * 0.6]];
    const sides = pts.map((p, i) => [p, pts[(i + 1) % pts.length]]);
    return { d: `M${pts.map(p => p.map(n).join(' ')).join(' L')} Z`, corners: pts, sides };
  }
  R['14.4a'] = {
    actions: [{ id: 'show', label: 'Show me' }],
    mount(stage, kit) {
      const check = KM.checkButton();
      const d = KM.drawn(stage, kit, { className: 'draw-shapes', buttons: [check] });
      const sheet = d.g('sheet');
      const samples = d.g('samples');
      const marks = d.g('check-marks');
      const inkG = d.g('ink');
      const papers = KMTally.papers(d, kit);
      let W = 1000, H = 640, wide = true, run = 0;
      const space = i => (wide
        ? { x: 30 + (i % 2) * 480, y: 30 + Math.floor(i / 2) * 300, w: 460, h: 280 }
        : { x: 30, y: 30 + i * 240, w: W - 60, h: 225 });
      const herBox = i => { const b = space(i); return { x: b.x + 8, y: b.y + 8, w: b.w * 0.6 - 8, h: b.h - 16 }; };
      const modelBox = i => { const b = space(i); return { x: b.x + b.w * 0.6, y: b.y + 20, w: b.w * 0.4 - 10, h: b.h - 40 }; };
      d.onLayout((w, h) => {
        wide = w / h > 0.9;
        W = wide ? 1000 : 640;
        H = wide ? 640 : 1000;
        d.size(W, H);
        sheet.innerHTML = SHAPES.map((_, i) => `<rect class="tally-sheet" x="${space(i).x}" y="${space(i).y}" width="${space(i).w}" height="${space(i).h}" rx="10"/>`).join('');
        SHAPES.forEach(([kind], i) => { const p = papers.list[kind] || papers.add(kind, herBox(i), { parent: inkG }); p.box = herBox(i); });
      });
      // Show me: the next shape she hasn't drawn, drawn slowly in her space.
      function show() {
        const i = Math.max(0, SHAPES.findIndex(([kind]) => !papers.lines(kind).length));
        const [kind] = SHAPES[i];
        samples.replaceChildren();
        const path = el('path', { class: 'shape-sample', d: shapeModel(kind, herBox(i)).d }, samples);
        const length = path.getTotalLength();
        path.style.strokeDasharray = `${length} ${length + 10}`;
        path.style.strokeDashoffset = length;
        path.getBoundingClientRect();
        path.style.transition = `stroke-dashoffset ${length / (180 * kit.drawPace())}s ease-in-out`;
        path.style.strokeDashoffset = 0;
        kit.sound.tap();
        kit.log({ event: 'show-shape', kind });
        const id = ++run;
        setTimeout(() => { if (id === run) { path.style.transition = 'opacity 600ms ease'; path.style.opacity = 0; } }, (length / (180 * kit.drawPace())) * 1000 + 1400);
      }
      check.addEventListener('click', async () => {
        kit.sound.unlock();
        kit.sound.tap();
        marks.replaceChildren();
        samples.replaceChildren();
        const id = ++run;
        const pace = 420 / kit.drawPace();
        for (let i = 0; i < SHAPES.length; i += 1) {
          const [kind, count] = SHAPES[i];
          const model = shapeModel(kind, modelBox(i));
          el('path', { class: 'shape-model', d: model.d }, marks);
          const label = el('text', { class: 'shape-count', x: modelBox(i).x + modelBox(i).w - 6, y: modelBox(i).y + 26, 'text-anchor': 'end' }, marks);
          label.textContent = count;
          if (kind === 'circle') continue;
          for (let k = 0; k < model.sides.length; k += 1) {
            if (id !== run) return;
            const [[x1, y1], [x2, y2]] = model.sides[k];
            el('path', { class: 'shape-side', d: `M${n(x1)} ${n(y1)} L${n(x2)} ${n(y2)}` }, marks);
            el('circle', { class: 'shape-corner', cx: n(x1), cy: n(y1), r: 7 }, marks);
            kit.sound.tap();
            await new Promise(done => setTimeout(done, pace));
          }
        }
        kit.log({ event: 'shape-check', drawn: SHAPES.map(([kind]) => papers.lines(kind).length) });
      });
      d.fit();
      return {
        setAmount() {}, action(id) { if (id === 'show') show(); },
        again() { run += 1; papers.clear(); marks.replaceChildren(); samples.replaceChildren(); KM.clearReveal(d.scene); },
        destroy: d.destroy,
        lines: kind => papers.lines(kind).length,
        spacePoint(i, fx, fy) { const b = herBox(i); const m = d.svg.getScreenCTM(); const p = new DOMPoint(b.x + b.w * fx, b.y + b.h * fy).matrixTransform(m); return { x: p.x, y: p.y }; },
      };
    },
  };

  // --- 14.4b Play Race to 0 with Tally Marks: ten straws each, laid as two tallies of five ---
  R['14.4b'] = {
    rounds: true,
    mount(stage, kit) {
      const check = KM.checkButton();
      const d = KM.drawn(stage, kit, { className: 'straw-race', buttons: [check] });
      const cards = loadCards();
      const pile = KM.racePile(d.scene, kit, { cards: RACE_CARDS, lines: i => madeLines(cards[i]), seed: 144, onFlip: v => flipped(v) });
      const mats = d.g('mats');
      const strawG = d.g('straws');
      let W = 1000, H = 640, wide = true;
      let turn = 'her', allowance = 0, over = false, sets = {};
      const WHO = ['her', 'adult'];
      const mat = i => (wide ? { x: 330 + i * 0, y: i ? 30 : H / 2 + 10, w: 640, h: H / 2 - 40 } : { x: 30, y: i ? 300 : 300 + (H - 300) / 2 + 10, w: W - 60, h: (H - 300) / 2 - 30 });
      d.onLayout((w, h) => {
        wide = w / h > 1.05;
        W = wide ? 1000 : 760;
        H = wide ? 640 : 1000;
        d.size(W, H);
        build(false);
      });
      d.afterFit = () => placePile();
      function placePile() {
        pile.place(d.toScene(wide ? { x: 20, y: H / 2 - 110, w: 290, h: 220 } : { x: W / 2 - 160, y: 30, w: 320, h: 240 }));
      }
      function build(fresh) {
        const kept = fresh ? {} : Object.fromEntries(WHO.map(who => [who, sets[who] ? 10 - sets[who].left : 0]));
        mats.innerHTML = WHO.map((who, i) => `<rect class="straw-mat${turn === who && !over ? ' turn' : ''}" x="${mat(i).x}" y="${mat(i).y}" width="${mat(i).w}" height="${mat(i).h}" rx="12"/>
          <g transform="translate(${n(mat(i).x + 44)} ${n(mat(i).y + mat(i).h / 2)})">${who === 'her' ? `<g transform="scale(0.4)">${A.kid(2)}</g>` : `<g transform="translate(0 30)">${A.person('grown-up', 64)}</g>`}</g>`).join('');
        strawG.replaceChildren();
        WHO.forEach((who, i) => {
          const m = mat(i);
          const unit = Math.min(m.h / 3.4, m.w / 9);
          const side = { x: m.x + m.w * 0.62, y: m.y + 8, w: m.w * 0.36, h: m.h - 16 };
          el('rect', { class: 'straw-aside', x: side.x, y: side.y, width: side.w, height: side.h, rx: 10 }, strawG);
          const parent = el('g', {}, strawG);
          sets[who] = KMTally.straws(d, kit, parent, { x: m.x + 110, y: m.y + (m.h - unit * 2.6) / 2, unit, side, color: who === 'her' ? '#e9a3a3' : '#9fc0d8',
            can: () => !over && turn === who && allowance > 0,
            onTake: left => taken(who, left) });
          if (kept[who]) sets[who].take(kept[who]);
        });
        requestAnimationFrame(placePile);
      }
      function flipped(v) {
        if (over || allowance) return;
        allowance = v;
        KM.clearReveal(d.scene);
        kit.log({ event: 'straw-turn', who: turn, card: v });
      }
      function taken(who, left) {
        if (who !== turn) return;
        allowance -= 1;
        if (!left) { over = true; allowance = 0; kit.log({ event: 'race-end', who }); }
        else if (allowance <= 0) { allowance = 0; turn = turn === 'her' ? 'adult' : 'her'; }
        mats.querySelectorAll('.straw-mat').forEach((r, i) => r.classList.toggle('turn', WHO[i] === turn && !over));
      }
      check.addEventListener('click', () => {
        kit.sound.unlock();
        kit.sound.tap();
        KM.reveal(d.scene, WHO.map((who, i) => {
          const items = sets[who].items().filter(it => !it.off).map(it => it.node);
          return items.length ? { els: items, n: items.length, tone: i } : { box: d.toScene({ x: mat(i).x + 110, y: mat(i).y + 10, w: 200, h: mat(i).h - 20 }), n: 0, tone: i };
        }), kit);
        kit.log({ event: 'straw-check', left: { her: sets.her.left, adult: sets.adult.left } });
      });
      function start() { turn = 'her'; allowance = 0; over = false; pile.reset(); build(true); KM.clearReveal(d.scene); kit.log({ event: 'race-start', op: 'straws' }); }
      const observer = KM.watchSize(d.scene, placePile);
      d.fit();
      start();
      return {
        setAmount() {}, again: start, nextRound: start,
        destroy() { observer.disconnect(); d.destroy(); },
        flip: () => pile.flip(),
        get turn() { return turn; }, get allowance() { return allowance; }, get over() { return over; },
        left: who => sets[who].left,
        strawPoint(who) { const it = sets[who].next(); const b = it.node.getBoundingClientRect(); return { x: b.left + b.width / 2, y: b.top + b.height / 2 }; },
        asidePoint(i) { const r = d.svg.querySelectorAll('.straw-aside')[i].getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2 }; },
      };
    },
  };

  R['14.4c'] = {
    rounds: true,
    mount: (stage, kit) => KM.flipAnswer(stage, kit, { op: 'less', passes: [{ by: 1, deck: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10], first: 7 }, { by: 2, deck: [2, 3, 4, 5, 6, 7, 8, 9, 10], first: 3 }] }),
  };
  R['14.4d'] = KMPage.definition(56, '14.4');
})();

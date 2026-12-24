/* Week 16: Addition. One more and two more with face-down cards (16.1a), one equation shown many ways
   (16.1b), hidden coins (16.2a), cookies decorated and equations for parts of them (16.2b), stories drawn
   and written (16.3b), and blocks standing for a story, then for a problem (16.4b). Pages 61 to 64. */
(() => {
  const R = KM.registry;
  const A = KMArtU5;
  const pair = v => [Math.floor(v / 100), v % 100];
  const tableBoxes = KM.tableBoxes;

  // --- 16.1a Find 1 or 2 More: cards 0 to 9 face down, spread; a helper ten-frame below ---
  R['16.1a'] = {
    settings: [{ id: 'more', label: 'More', choices: [['1', '1 more'], ['2', '2 more']], value: '1' }],
    mount(stage, kit, { settings }) {
      const scene = KM.makeScene(stage, 'more-cards');
      const check = KM.checkButton();
      const row = KM.buttonRow(scene, [check]);
      const bf = KM.blockFrame(scene, kit, { className: 'more-helper' });
      let by = settings.more === '2' ? 2 : 1, cards = [], last = null, spots = [];
      function deal() {
        cards.forEach(c => c.remove());
        const values = KM.shuffle(Array.from({ length: by === 2 ? 9 : 10 }, (_, i) => i));
        cards = values.map(n => {
          const el = TKNumbers.card(n, { faceUp: false, className: 'spread-card' });
          el.addEventListener('click', () => turn(el));
          scene.insertBefore(el, row);
          return el;
        });
        // A loose spread: a little off the grid and a little turned.
        spots = cards.map(() => ({ dx: (Math.random() - 0.5) * 0.18, dy: (Math.random() - 0.5) * 0.14, r: (Math.random() - 0.5) * 10 }));
        last = null;
        bf.clear();
        KM.clearReveal(scene);
        layout();
        kit.log({ event: 'spread', by, cards: values });
      }
      function turn(el) {
        kit.sound.unlock();
        KM.clearReveal(scene);
        if (!el.classList.contains('face-up')) { TKNumbers.turn(el, true); kit.sound.tap(); }
        cards.forEach(c => c.classList.toggle('current', c === el));
        last = +el.dataset.n;
        bf.clear();
        kit.log({ event: 'turned', n: last, by });
      }
      function layout() {
        const w = scene.clientWidth, h = scene.clientHeight - row.offsetHeight - 14;
        const frameH = Math.max(52, Math.min(h * 0.2, 96));
        // Room under the frame for the total that Check shows.
        const below = Math.max(52, Math.min(frameH * 0.95, 84));
        const area = { x: 0, y: 0, w, h: h - frameH - below - 12 };
        const cols = 5, rows = Math.ceil(cards.length / cols);
        const cw = Math.max(40, Math.min(area.w / (cols * 1.35), area.h / (rows * 1.35 * 1.25), 130)), ch = cw * 1.35;
        const gx = area.w / cols, gy = area.h / rows;
        cards.forEach((el, i) => {
          const c = i % cols, r = Math.floor(i / cols), s = spots[i];
          KM.fit(el, { x: gx * (c + 0.5 + s.dx) - cw / 2, y: gy * (r + 0.5 + s.dy) - ch / 2, w: cw, h: ch });
          el.style.transform = `rotate(${s.r}deg)`;
        });
        bf.place({ x: 0, y: h - frameH - below, w, h: frameH });
      }
      check.addEventListener('click', () => {
        kit.sound.unlock();
        if (last === null) return;
        KM.clearReveal(scene);
        bf.set(last, 0);
        kit.sound.tap();
        setTimeout(() => {
          bf.set(last, by);
          kit.sound.tap();
          const r = bf.frame.getBoundingClientRect(), sb = scene.getBoundingClientRect();
          KM.reveal(scene, [{ box: { x: r.left - sb.left, y: r.top - sb.top, w: r.width, h: r.height }, n: last + by }], kit);
          kit.log({ event: 'more-check', n: last, by, total: last + by });
        }, 500 / kit.drawPace());
      });
      const observer = KM.watchSize(scene, layout);
      deal();
      return {
        setAmount() {},
        setting(id, v) { if (id === 'more') { by = v === '2' ? 2 : 1; deal(); } },
        again: deal,
        destroy() { observer.disconnect(); scene.remove(); },
        bf, get last() { return last; }, get by() { return by; },
        cardPoint(i) { const b = cards[i].getBoundingClientRect(); return { x: b.left + b.width / 2, y: b.top + b.height / 2 }; },
        get count() { return cards.length; },
      };
    },
  };

  // --- 16.1b Show 5 + 3 = 8 in Many Ways: the cards at the top; blocks or a vase below ---
  const RED_SPOTS = [[74, 70], [114, 38], [52, 120], [104, 104], [44, 168]];
  const ORANGE_SPOTS = [[190, 40], [234, 70], [182, 104], [232, 122], [254, 172]];
  function vaseSvg() {
    return `<svg viewBox="0 0 300 330" class="vase-svg" aria-hidden="true">
      <g class="vase-stems"></g><g transform="translate(50 130)">${A.vase}</g><g class="vase-flowers"></g></svg>`;
  }
  R['16.1b'] = {
    settings: [{ id: 'show', label: 'Show', choices: [['counters', 'Counters'], ['vase', 'Vase']], value: 'counters' }],
    mount(stage, kit, { settings }) {
      const scene = KM.makeScene(stage, 'join-table many-ways');
      const check = KM.checkButton();
      const row = KM.buttonRow(scene, [check]);
      const mat = KM.surface(scene, 'join-mat');
      const eq = KM.equationRow(scene, kit, { slots: ['n', '+', 'n', '=', 'n'], tray: false });
      eq.set([5, '+', 3, '=', 8], { fixed: true });
      // Eight of each: room for her five and three, and pieces still big enough on a phone.
      const j = KM.joinGroups(scene, kit, { supply: { maple: 8, walnut: 8 } });
      const vase = document.createElement('button');
      vase.type = 'button';
      vase.className = 'vase-box';
      vase.setAttribute('aria-label', 'vase of flowers');
      vase.innerHTML = vaseSvg();
      scene.append(vase);
      let show = settings.show === 'vase' ? 'vase' : 'counters', orange = 0;
      const svg = vase.querySelector('svg');
      function drawVase() {
        const stems = svg.querySelector('.vase-stems'), flowers = svg.querySelector('.vase-flowers');
        const heads = [...RED_SPOTS.map(p => ['#d2473b', p, 'red']), ...ORANGE_SPOTS.slice(0, orange).map(p => ['#e8892f', p, 'orange'])];
        stems.innerHTML = heads.map(([, [x, y]]) => `<path d="M150 214 Q${(150 + x) / 2} ${y + 70} ${x} ${y}" stroke="#5f8a45" stroke-width="4" fill="none"/>`).join('');
        flowers.innerHTML = heads.map(([color, [x, y], name], i) => `<g class="vase-flower ${name}" data-i="${i}" transform="translate(${x} ${y}) scale(22)">${A.flower(color)}</g>`).join('');
      }
      vase.addEventListener('click', event => {
        kit.sound.unlock();
        KM.clearReveal(scene);
        const hit = event.target.closest('.vase-flower.orange');
        if (hit) orange = Math.max(0, orange - 1);
        else if (orange < 5) orange += 1;
        else return;
        kit.sound.tap();
        drawVase();
        kit.log({ event: 'orange-flowers', n: orange });
      });
      function layout() {
        const w = scene.clientWidth, h = scene.clientHeight - row.offsetHeight - 14;
        const rowH = Math.max(56, Math.min(h * 0.2, 130));
        const rest = h - rowH - 10;
        const b = tableBoxes(w, rest, { supplyShare: 0.28 });
        [b.mat, b.supply].forEach(x => { x.y += rowH + 10; });
        const counters = show === 'counters';
        // A phone, where the blocks wait in a column at the right: the column runs up beside the cards too.
        const side = counters && b.supply.x > w * 0.5 && b.mat.w < w * 0.9;
        if (side) { b.supply.y = 0; b.supply.h += rowH + 10; }
        eq.place({ x: 0, y: 0, w: side ? b.mat.w : w, h: rowH });
        mat.hidden = !counters;
        j.place({ mat: b.mat, tray: b.supply });
        j.groups().flat().forEach(el => { el.hidden = !counters; });
        scene.querySelectorAll('.join-tray, .join-piece, .join-gap').forEach(el => { el.hidden = !counters; });
        KM.fit(mat, b.mat);
        vase.hidden = counters;
        const vh = Math.min(rest, w * 1.1), vw = vh * 300 / 330;
        KM.fit(vase, { x: (w - vw) / 2, y: rowH + 10, w: vw, h: vh });
      }
      function choose(v) {
        show = v === 'vase' ? 'vase' : 'counters';
        KM.clearReveal(scene);
        j.set([0, 0]);
        orange = 0;
        drawVase();
        layout();
        kit.log({ event: 'show', show });
      }
      check.addEventListener('click', () => {
        kit.sound.unlock();
        if (show === 'counters') { j.check({ numbers: true }); return; }
        const red = [...svg.querySelectorAll('.vase-flower.red')], or = [...svg.querySelectorAll('.vase-flower.orange')];
        const layer = KM.reveal(scene, [{ els: red, n: 5, tone: 0 }, ...(or.length ? [{ els: or, n: or.length, tone: 1 }] : [])], kit);
        setTimeout(() => { if (layer.isConnected) KM.ringAll(scene, layer, [...red, ...or], 5 + or.length, kit, { corner: true }); }, 650 / kit.drawPace());
        kit.log({ event: 'vase-check', orange: or.length });
      });
      const observer = KM.watchSize(scene, layout);
      choose(show);
      return {
        setAmount() {}, setting(id, v) { if (id === 'show') choose(v); }, again() { choose(show); },
        destroy() { observer.disconnect(); scene.remove(); },
        j, eq, get orange() { return orange; }, get show() { return show; },
        vasePoint() { const b = vase.getBoundingClientRect(); return { x: b.left + b.width / 2, y: b.top + b.height * 0.8 }; },
      };
    },
  };

  R['16.1c'] = KMPage.definition(61, '16.1');

  // --- 16.2a Hidden Coins: a nickel and five pennies; Hide covers some with a hand ---
  R['16.2a'] = {
    amounts: { label: 'Hidden', min: 0, max: 6, names: ['0', '1', '2', '3', '4', '5', 'All coins'], sequence: [1, 3, 0, 5, 2, 6, 4] },
    actions: [{ id: 'hide', label: 'Hide' }],
    mount(stage, kit) {
      const scene = KM.makeScene(stage, 'hidden-coins');
      const mat = KM.surface(scene, 'coin-mat');
      const hand = document.createElement('button');
      hand.type = 'button';
      hand.className = 'closed-hand coin-hand';
      hand.setAttribute('aria-label', 'closed hand');
      hand.innerHTML = TKFrames.hand('right');
      hand.hidden = true;
      scene.append(hand);
      const coins = [
        { kind: 'nickel', el: KM.svgPiece(TKCoins.nickel(), 'nickel', 'coin nickel'), home: [0.16, 0.36] },
        ...[[0.42, 0.28], [0.62, 0.44], [0.82, 0.3], [0.5, 0.7], [0.74, 0.72]].map((home, i) => ({ kind: 'penny', el: KM.svgPiece(TKSmall.penny(), 'penny', 'coin penny'), home, i })),
      ];
      coins.forEach(c => scene.append(c.el));
      let hiddenN = 1, hidden = false, lifted = false, under = [];
      const cents = list => list.reduce((s, c) => s + (c.kind === 'nickel' ? 5 : 1), 0);
      let z = 60, box = null;
      function layout() {
        const w = scene.clientWidth, h = scene.clientHeight;
        box = { x: w * 0.04, y: h * 0.06, w: w * 0.92, h: h * 0.88 };
        KM.fit(mat, box);
        z = Math.max(46, Math.min(box.w / 8, box.h / 4.2, 110));
        const pile = { x: box.x + box.w * 0.24, y: box.y + box.h * 0.62 };
        coins.forEach(c => {
          const k = c.kind === 'nickel' ? 1.18 : 1;
          let x = box.x + box.w * c.home[0], y = box.y + box.h * c.home[1];
          if (hidden && under.includes(c)) {
            const j = under.indexOf(c);
            x = pile.x + (j % 3 - 1) * z * 0.3; y = pile.y + (Math.floor(j / 3) - 0.5) * z * 0.3;
          }
          KM.fit(c.el, { x: x - z * k / 2, y: y - z * k / 2, w: z * k, h: z * k });
        });
        const hw = z * 2.6, hh = hw * 1.1;
        KM.fit(hand, { x: pile.x - hw / 2, y: pile.y - hh * 0.55, w: hw, h: hh });
      }
      function build(v) {
        hiddenN = v ?? 1;
        hidden = false; lifted = false; under = [];
        hand.hidden = true;
        scene.classList.remove('hiding', 'lifted');
        KM.clearReveal(scene);
        layout();
        kit.log({ event: 'coins-out', hide: hiddenN });
      }
      function hide() {
        KM.clearReveal(scene);
        const pennies = coins.filter(c => c.kind === 'penny');
        under = hiddenN === 6 ? coins.slice() : KM.shuffle(pennies).slice(0, hiddenN);
        hidden = true; lifted = false;
        scene.classList.add('hiding');
        scene.classList.remove('lifted');
        layout();
        hand.hidden = false;
        kit.sound.tap();
        kit.log({ event: 'hide', cents: cents(under), coins: under.length });
      }
      hand.addEventListener('click', () => {
        if (!hidden || lifted) return;
        kit.sound.unlock();
        lifted = true;
        scene.classList.add('lifted');
        kit.sound.tap();
        const c = cents(under);
        const hb = hand.getBoundingClientRect(), sb = scene.getBoundingClientRect();
        setTimeout(() => {
          KM.reveal(scene, [under.length ? { els: under.map(u => u.el), n: c, label: `${c}¢` } : { box: { x: hb.left - sb.left + hb.width * 0.3, y: hb.top - sb.top + hb.height * 0.5, w: hb.width * 0.4, h: hb.height * 0.3 }, n: 0, label: '0¢' }], kit);
        }, 350 / kit.drawPace());
        kit.log({ event: 'lift-hand', cents: c });
      });
      const observer = KM.watchSize(scene, layout);
      build(1);
      return {
        setAmount: build, again() { build(hiddenN); },
        action(id) { if (id === 'hide') hide(); },
        destroy() { observer.disconnect(); scene.remove(); },
        get hidden() { return hidden; }, get lifted() { return lifted; },
        hiddenCents: () => cents(under),
      };
    },
  };

  // --- 16.2b Create Equations to Match Parts of a Group: ten cookies, four crayons, the card row ---
  const COOKIE_R = 68;
  const cookieAt = i => [110 + (i % 5) * 195, i < 5 ? 135 : 375];
  const DECOR = [
    { id: 'frost-green', kind: 'frost', color: '#6aa84f', label: 'green frosting' },
    { id: 'frost-red', kind: 'frost', color: '#d65a4a', label: 'red frosting' },
    { id: 'sprinkle-green', kind: 'sprinkle', color: '#3f8a3a', label: 'green sprinkles' },
    { id: 'sprinkle-red', kind: 'sprinkle', color: '#c23b2e', label: 'red sprinkles' },
  ];
  const decorIcon = d => `<svg viewBox="0 0 40 40" class="decor-icon" aria-hidden="true"><circle cx="20" cy="20" r="16" fill="${d.kind === 'frost' ? d.color : '#d9a35f'}" stroke="#9c6a34" stroke-width="2"/>${d.kind === 'sprinkle' ? `<g transform="translate(20 20) scale(17)">${A.sprinkles(d.color, 3)}</g>` : ''}</svg>`;
  // Each question: which two decorations, in the Guide's order.
  const QUESTIONS = [['sprinkle-green', 'sprinkle-red'], ['frost-red', 'frost-green'], ['frost-green', 'sprinkle-green'], ['frost-red', 'sprinkle-red']];
  R['16.2b'] = {
    rounds: true,
    actions: [{ id: 'cover', label: 'Cover' }],
    mount(stage, kit) {
      const scene = KM.makeScene(stage, 'cookie-sheet-part');
      const check = KM.checkButton();
      const row = KM.buttonRow(scene, [check]);
      const decor = Array(10).fill(null);
      const sheet = KM.crayonSheet(scene, kit, {
        size: [1000, 520], pencil: false, draw: false,
        colors: DECOR.map(d => ({ id: d.id, label: d.label, color: d.color, icon: decorIcon(d) })),
        onTap(p) {
          const i = Array.from({ length: 10 }, (_, k) => k).find(k => { const [x, y] = cookieAt(k); return Math.hypot(p.x - x, p.y - y) < COOKIE_R * 1.1; });
          if (i === undefined || !sheet.color) return;
          KM.clearReveal(scene);
          decor[i] = decor[i] === sheet.color ? null : sheet.color;
          kit.sound.tap();
          drawCookies();
          kit.log({ event: 'decorate', cookie: i, decor: decor[i] });
        },
      });
      sheet.el.classList.add('cookie-sheet');
      const cookieG = KMTrace.el('g', { class: 'cookies' }, sheet.art);
      function drawCookies() {
        cookieG.innerHTML = decor.map((d, i) => {
          const [x, y] = cookieAt(i), dec = DECOR.find(q => q.id === d);
          return `<g class="cookie-spot" data-i="${i}" data-decor="${d || ''}" transform="translate(${x} ${y})">
            <circle r="${COOKIE_R}" fill="${dec?.kind === 'frost' ? dec.color : '#e6c08a'}" stroke="#9c6a34" stroke-width="4"/>
            ${dec?.kind === 'frost' ? `<circle r="${COOKIE_R - 12}" fill="#fff" fill-opacity="0.16"/>` : ''}
            ${dec?.kind === 'sprinkle' ? `<g transform="scale(${COOKIE_R})">${A.sprinkles(dec.color, i + 1)}</g>` : ''}</g>`;
        }).join('');
      }
      const eq = KM.equationRow(scene, kit, { slots: ['n', '+', 'n', '=', 'n'], signs: ['+', '='] });
      const cover = document.createElement('div');
      cover.className = 'cover-paper';
      cover.setAttribute('role', 'img');
      cover.setAttribute('aria-label', 'cover paper');
      cover.hidden = true;
      scene.append(cover);
      let q = 0, sheetBox = null;
      // The cover paper drags anywhere over the sheet.
      cover.addEventListener('pointerdown', event => {
        event.preventDefault();
        const start = { x: event.clientX, y: event.clientY, l: parseFloat(cover.style.left), t: parseFloat(cover.style.top) };
        const move = e => { cover.style.left = start.l + e.clientX - start.x + 'px'; cover.style.top = start.t + e.clientY - start.y + 'px'; };
        const up = () => { window.removeEventListener('pointermove', move); window.removeEventListener('pointerup', up); kit.log({ event: 'cover-moved' }); };
        window.addEventListener('pointermove', move);
        window.addEventListener('pointerup', up);
      });
      function layout() {
        const w = scene.clientWidth, h = scene.clientHeight - row.offsetHeight - 14;
        const small = w < 520;
        const trayH = small ? Math.max(60, Math.min(h * 0.17, 84)) : Math.max(56, Math.min(h * 0.15, 110));
        const rowH = Math.max(small ? 50 : 64, Math.min(h * 0.17, 130));
        const crayonW = small ? 46 : 64;
        const sh = h - trayH - rowH - 16;
        const placed = sheet.place({ x: 0, y: 0, w: w - crayonW - 10, h: sh }, { x: w - crayonW, y: 0, w: crayonW, h: sh });
        sheetBox = { x: placed.x, y: placed.y, s: placed.s };
        eq.place({ x: 0, y: sh + 8, w, h: rowH }, { x: Math.max(0, (w - Math.min(w, 900)) / 2), y: h - trayH, w: Math.min(w, 900), h: trayH });
        if (!cover.style.width || cover.dataset.s !== String(placed.s)) {
          cover.dataset.s = placed.s;
          KM.fit(cover, { x: placed.x + 20 * placed.s, y: placed.y + 300 * placed.s, w: 980 * placed.s, h: 220 * placed.s });
        }
      }
      check.addEventListener('click', () => {
        kit.sound.unlock();
        const [a, b] = QUESTIONS[q];
        const els = id => [...cookieG.querySelectorAll(`.cookie-spot[data-decor="${id}"]`)];
        const ga = els(a), gb = els(b);
        // On a phone the numbers would sit on her cards; the faint equation on the cards shows them instead.
        const numbers = scene.clientWidth >= 520;
        const layer = KM.reveal(scene, [ga, gb].map((list, k) => (list.length ? { els: list, n: numbers ? list.length : null, tone: k } : null)).filter(Boolean), kit);
        if (ga.length + gb.length) setTimeout(() => { if (layer.isConnected) KM.ringAll(scene, layer, [...ga, ...gb], numbers ? ga.length + gb.length : null, kit, { corner: true }); }, 650 / kit.drawPace());
        eq.check([ga.length, '+', gb.length, '=', ga.length + gb.length], { either: true });
        kit.log({ event: 'cookie-check', question: q, counts: [ga.length, gb.length] });
      });
      const observer = KM.watchSize(scene, layout);
      drawCookies();
      layout();
      return {
        setAmount() {},
        nextRound() { q = (q + 1) % QUESTIONS.length; eq.reset(); KM.clearReveal(scene); kit.log({ event: 'question', q }); },
        action(id) { if (id === 'cover') { cover.hidden = !cover.hidden; kit.sound.tap(); kit.log({ event: 'cover', on: !cover.hidden }); } },
        again() { decor.fill(null); q = 0; eq.reset(); cover.hidden = true; KM.clearReveal(scene); drawCookies(); },
        destroy() { observer.disconnect(); scene.remove(); },
        eq, sheet, get q() { return q; }, decor: () => decor.slice(),
        get covered() { return !cover.hidden; },
        cookiePoint: i => sheet.point(...cookieAt(i)),
        crayonPoint(id) { const b = sheet.tray.querySelector(`[data-color="${id}"]`).getBoundingClientRect(); return { x: b.left + b.width / 2, y: b.top + b.height / 2 }; },
      };
    },
  };

  R['16.2c'] = KMPage.definition(62, '16.2');
  R['16.3a'] = R['13.2c'];

  // --- 16.3b Draw Pictures and Write Equations: a crayon sheet with a writing strip; four stories ---
  const STORIES = [['birds', 4, 3], ['leaves', 2, 2], ['books', 4, 1], ['candy', 2, 5]];
  const DRAWINGS = 'k-math-drawings';
  const savedDrawings = () => { try { return JSON.parse(localStorage.getItem(DRAWINGS) || '{}'); } catch { return {}; } };
  function saveDrawing(name, lines) {
    try {
      const all = savedDrawings();
      all[name] = lines.map(l => ({ points: l.points.map(p => [Math.round(p[0]), Math.round(p[1])]), color: l.color || null }));
      localStorage.setItem(DRAWINGS, JSON.stringify(all));
    } catch { /* Storage full or blocked: the drawing just isn't kept. */ }
  }
  KM.savedDrawings = savedDrawings;
  R['16.3b'] = {
    rounds: true,
    toggles: [{ id: 'faint', label: 'Faint number', value: false }, { id: 'cards', label: 'Number cards', value: false }],
    mount(stage, kit, { settings }) {
      const scene = KM.makeScene(stage, 'story-sheet');
      const check = KM.checkButton();
      const erase = KM.childButton('Erase', 'erase-last', '<span class="eraser" aria-hidden="true"></span>');
      const row = KM.buttonRow(scene, [erase, check]);
      const sheet = KM.crayonSheet(scene, kit, { size: [1000, 760], strip: true });
      const eq = KM.equationRow(scene, kit, { slots: ['n', '+', 'n', '=', 'n'], signs: ['+', '='] });
      let story = 0, cards = !!settings.cards, faint = !!settings.faint;
      const text = () => { const [, a, b] = STORIES[story]; return `${a} + ${b} = ${a + b}`; };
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
      function showFaint() {
        sheet.clearKey();
        if (faint && !cards) sheet.faintText(text());
      }
      function start(k) {
        story = k;
        sheet.clear();
        eq.reset();
        KM.clearReveal(scene);
        showFaint();
        kit.log({ event: 'story', story: STORIES[story][0] });
      }
      erase.addEventListener('click', () => { kit.sound.unlock(); if (sheet.erase()) kit.sound.tap(); });
      check.addEventListener('click', () => {
        kit.sound.unlock();
        const [, a, b] = STORIES[story];
        if (cards) eq.check([a, '+', b, '=', a + b], { either: true });
        else {
          const s = sheet.stripBox;
          sheet.faintText(text(), { at: { x: s.x + s.w * 0.5, y: s.y, w: s.w * 0.5, h: s.h } });
        }
        kit.sound.tap();
        kit.log({ event: 'story-check', story: STORIES[story][0] });
      });
      const observer = KM.watchSize(scene, layout);
      layout();
      start(0);
      return {
        setAmount() {},
        setting(id, v) { if (id === 'cards') { cards = !!v; layout(); showFaint(); } if (id === 'faint') { faint = !!v; showFaint(); } },
        nextRound() { saveDrawing(STORIES[story][0], sheet.lines()); start((story + 1) % STORIES.length); },
        again() { start(story); },
        destroy() { if (sheet.lines().length) saveDrawing(STORIES[story][0], sheet.lines()); observer.disconnect(); scene.remove(); },
        sheet, eq, get story() { return STORIES[story][0]; },
      };
    },
  };

  R['16.3c'] = KMPage.definition(63, '16.3');
  R['16.4a'] = R['12.4c'];

  // --- 16.4b Use Counters to Model Addition Problems: her bird picture, blocks, then problems on paper ---
  // A branch with four brown birds and three black ones, when no drawing of hers is kept.
  const plainBird = (x, y, color) => `<g transform="translate(${x} ${y})"><ellipse rx="30" ry="20" fill="${color}"/><circle cx="24" cy="-14" r="13" fill="${color}"/>
    <path d="M36 -16 L48 -12 L36 -9 Z" fill="#e0a43a"/><circle cx="27" cy="-17" r="2.6" fill="#fff"/><path d="M-26 -4 L-48 -14 L-44 6 Z" fill="${color}"/>
    <path d="M-4 18 L-6 30 M8 18 L8 30" stroke="#6b4a31" stroke-width="3"/></g>`;
  const BRANCH = `<path d="M20 520 Q500 470 980 500" stroke="#7a5638" stroke-width="22" fill="none" stroke-linecap="round"/>
    ${[110, 230, 350, 470].map(x => plainBird(x, 460, '#8a5a36')).join('')}${[620, 740, 860].map(x => plainBird(x, 455, '#3a3632')).join('')}`;
  function modelPart({ problems, picture = false, frame = false }) {
    return {
      amounts: { label: 'Problem', pair: { a: [0, 10], b: [0, 10], sum: 10, join: '+' }, sequence: problems },
      rounds: true,
      actions: [{ id: 'write', label: 'Write' }, ...(frame ? [{ id: 'frame', label: 'Onto frame' }] : [])],
      mount(stage, kit) {
        const scene = KM.makeScene(stage, `join-table model-part${picture ? ' with-picture' : ''}`);
        const check = KM.checkButton();
        const row = KM.buttonRow(scene, [check]);
        let pic = null;
        if (picture) {
          pic = document.createElement('div');
          pic.className = 'kept-drawing';
          pic.setAttribute('role', 'img');
          pic.setAttribute('aria-label', 'her bird picture');
          const lines = savedDrawings().birds;
          pic.innerHTML = `<svg viewBox="0 0 1000 760" aria-hidden="true"><rect width="1000" height="760" rx="18" class="sheet-paper"/>${lines?.length
            ? lines.map(l => `<path class="${l.color ? 'pencil crayon-line' : 'pencil'}" d="${KMTrace.inkPath(l.points)}"${l.color ? ` style="stroke:${KMPage.CRAYONS[l.color] || l.color}"` : ''}/>`).join('')
            : BRANCH}</svg>`;
          scene.append(pic);
        }
        const paper = KM.problemPaper(scene, kit);
        const mat = KM.surface(scene, 'join-mat');
        // Eight of each: enough for every problem (she can finish a big group with the other color), and big enough to pick up.
        const j = KM.joinGroups(scene, kit, { supply: { maple: 8, walnut: 8 } });
        const tf = frame ? KM.tenFrame('model-frame') : null;
        if (tf) scene.insertBefore(tf, row);
        // Steps before the problems: 0 her picture alone, 1 the blocks for the story (16.4b only).
        let step = picture ? 0 : 2, problem = problems[0], writing = null, onFrame = false, opened = false;
        // Other ways to lay out a mat and its tray in w by r: a full-height tray at the right, or the tray
        // under the mat; the one that gives the largest blocks.
        function roomier(w, r) {
          const tries = [
            ...[0.31, 0.37].map(f => ({ mat: { x: 0, y: 0, w: w - f * w - 10, h: r }, supply: { x: w - f * w, y: 0, w: f * w, h: r } })),
            ...[0.42, 0.5].map(f => ({ mat: { x: 0, y: 0, w, h: r * (1 - f) - 8 }, supply: { x: w * 0.02, y: r * (1 - f), w: w * 0.96, h: r * f } })),
          ];
          return tries.reduce((a, c) => (j.fits(c.mat, c.supply) > j.fits(a.mat, a.supply) + 0.5 ? c : a));
        }
        function layout() {
          const w = scene.clientWidth, h = scene.clientHeight - row.offsetHeight - 14;
          const small = w < 520;
          let top = Math.max(small ? 54 : 70, Math.min(h * 0.2, 130));
          // On an iPad the frame stays tall enough for tablet-size blocks (62: a cell of 50, blocks of 46);
          // the room under it for Check's numbers stays as it was.
          const frameRaw = Math.max(44, Math.min(h * 0.14, 90));
          const frameH = tf ? Math.max(KM.least(44, 62), frameRaw) : 0;
          // Room under the frame for Check's numbers.
          // (On a phone there is no room: Check rings the blocks there, and the paper shows the total.)
          const below = tf && !small ? Math.max(46, Math.min(frameRaw * 0.9, 70)) : 0;
          if (pic) {
            const showPic = step < 2;
            pic.hidden = !showPic;
            paper.el.hidden = showPic;
            const ph = top * 1.6, pw = ph * 1000 / 760;
            KM.fit(pic, { x: (w - pw) / 2, y: 0, w: pw, h: ph });
            if (showPic) {
              const rest = { y: ph + 10, h: h - ph - 10 };
              let b = tableBoxes(w, rest.h, { supplyShare: 0.26 });
              if (!KM.phone() && j.fits(b.mat, b.supply) < KM.least(0)) {
                const c = roomier(w, rest.h);
                if (j.fits(c.mat, c.supply) > j.fits(b.mat, b.supply) + 0.5) b = c;
              }
              [b.mat, b.supply].forEach(x => { x.y += rest.y; });
              KM.fit(mat, b.mat);
              j.place({ mat: b.mat, tray: b.supply });
              return;
            }
          }
          let restH = h - top - 10 - (tf ? frameH + below + 10 : 0);
          let b = tableBoxes(w, restH, { supplyShare: small && tf ? 0.4 : small || tf ? 0.32 : 0.26 });
          // A tight iPad (the 9.7 inch): when the blocks would come out smaller than her tablet size, try a
          // shorter paper, a taller tray at the right, or the tray under the mat, and keep the largest.
          if (!KM.phone() && j.fits(b.mat, b.supply) < KM.least(0)) {
            let best = { fit: j.fits(b.mat, b.supply), b, top, restH };
            [top, Math.min(top, 60)].forEach(t => {
              const r = h - t - 10 - (tf ? frameH + below + 10 : 0);
              const c = roomier(w, r);
              const fit = j.fits(c.mat, c.supply);
              if (fit > best.fit + 0.5) best = { fit, b: c, top: t, restH: r };
            });
            ({ b, top, restH } = best);
          }
          [b.mat, b.supply].forEach(x => { x.y += top + 10; });
          // A phone, where the blocks wait in a column at the right: the column runs up beside the paper too.
          const side = w < 520 && b.supply.x > w * 0.5;
          if (side) { b.supply.y = 0; b.supply.h += top + 10; }
          paper.place({ x: 0, y: 0, w: side ? b.mat.w : w, h: top });
          KM.fit(mat, b.mat);
          j.place({ mat: b.mat, tray: b.supply });
          if (tf) {
            const cell = Math.min(w * (small ? 0.97 : 0.9) / 10.4, Math.max(frameH, small ? 38 : 0) / 1.24, 80);
            tf.style.setProperty('--cell', cell + 'px');
            const fw = cell * 10.4, fh = cell * 1.24;
            KM.fit(tf, { x: (w - fw) / 2, y: h - below - frameH + (frameH - fh) / 2, w: fw, h: fh });
            if (onFrame) {
              const s = scene.getBoundingClientRect();
              const cells = [...tf.querySelectorAll('.cell')].map(c => { const r = c.getBoundingClientRect(); return { x: r.left - s.left + r.width / 2, y: r.top - s.top + r.height / 2 }; });
              // On an iPad the blocks keep the tablet size even on a short frame (KM.least).
              cells.size = Math.max(cell * (small ? 0.84 : 0.82), Math.min(KM.least(0, 46), cell * 0.92));
              j.toFrame(cells);
            }
          }
        }
        function build(v) {
          problem = v ?? problem;
          step = 2;
          onFrame = false;
          paper.clear();
          j.clear();
          KM.clearReveal(scene);
          layout();
          kit.log({ event: 'problem', problem: pair(problem) });
        }
        function writeNext() {
          if (writing || step < 2) return;
          const [a, b] = pair(problem);
          writing = (paper.problem ? paper.writeAnswer(a + b) : paper.write(`${a} + ${b} =`)).then(() => { writing = null; });
        }
        check.addEventListener('click', () => {
          kit.sound.unlock();
          if (step < 2) { if (step === 1) j.check({ numbers: true }); return; }
          const [a, b] = pair(problem);
          if (tf && onFrame) {
            const blocks = j.groups().flat();
            const numbers = scene.clientWidth >= 520;
            const layer = KM.reveal(scene, [{ els: blocks.slice(0, 5), n: numbers ? Math.min(5, blocks.length) : null, tone: 0 }, ...(blocks.length > 5 ? [{ els: blocks.slice(5), n: numbers ? blocks.length - 5 : null, tone: 1 }] : [])].filter(g => g.els.length), kit);
            void layer;
          } else {
            const all = j.groups().flat();
            if (all.length) { const layer = KM.reveal(scene, [], kit); KM.ringAll(scene, layer, all, all.length, kit); }
          }
          paper.answerFaint(a + b);
          kit.log({ event: 'model-check', problem: [a, b] });
        });
        const observer = KM.watchSize(scene, layout);
        layout();
        if (step === 2) build(problems[0]);
        return {
          // The app sets the first problem as the part opens; keep her picture up until Next round.
          setAmount(v) { if (step < 2 && !opened) { opened = true; problem = v; return; } build(v); },
          action(id) {
            if (id === 'write') writeNext();
            if (id === 'frame' && tf) { onFrame = true; KM.clearReveal(scene); layout(); kit.sound.tap(); kit.log({ event: 'onto-frame', n: j.groups().flat().length }); }
          },
          nextRound() {
            if (step === 0) { step = 1; j.set([4, 3], { tones: ['maple', 'walnut'] }); layout(); kit.log({ event: 'story-blocks' }); return; }
            if (step === 1) { build(problems[0]); K.setAmount(problems[0]); return; }
            const i = problems.indexOf(problem);
            K.setAmount(problems[(i + 1) % problems.length]);
          },
          again() { if (step < 2) { step = picture ? 0 : 2; j.set([0, 0]); layout(); } else build(problem); },
          destroy() { observer.disconnect(); scene.remove(); },
          j, paper, get step() { return step; }, get problem() { return problem; }, get writing() { return !!writing; },
          get onFrame() { return onFrame; },
        };
      },
    };
  }
  KM.modelPart = modelPart;
  R['16.4b'] = modelPart({ problems: [203, 502, 202, 800, 303, 403, 505], picture: true });
  R['16.4c'] = KMPage.definition(64, '16.4');
})();

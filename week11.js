/* Week 11: Compare without numbers (Lessons 11.1 to 11.4). 11.1a (Touch the Number) uses Unit 3's 9.4a
   screens: the card row, then the touch screen. */
(() => {
  const R = KM.registry;
  const A = KMArtU4;
  const n = v => +(+v).toFixed(1);
  const el = (name, attrs = {}, parent) => KMTrace.el(name, attrs, parent);

  // --- 11.1a Touch the Number: cards 0 to 10 in order (Check slides any card out of place into its spot), then
  // she touches each card the adult names, with the hand the adult names. No rounds in the panel: the adult
  // names them aloud, and each card she has touched keeps a soft mark until all eleven are done. ---
  R['11.1a'] = {
    actions: [{ id: 'mix', label: 'Mix up' }],
    mount(stage, kit) {
      const holder = document.createElement('div');
      holder.className = 'stage-holder';
      stage.append(holder);
      let part = null, phase = null, timer = null;
      const targets = Array.from({ length: 11 }, (_, v) => ({ id: String(v), label: `the number ${v}`, w: 1, h: 1.35, html: TKNumbers.card(v).outerHTML }));
      function show(which) {
        clearTimeout(timer);
        part?.destroy();
        holder.replaceChildren();
        phase = which;
        part = which === 'cards'
          ? KM.cardRow(holder, kit, { check: 'slide', seed: 111 })
          : KM.touchRounds(holder, kit, { className: 'touch-numbers', targets, rounds: [], keep: true, check: false });
        kit.log({ event: 'touch-number-phase', phase });
      }
      // When the row is in order, the hands come in below the cards.
      const watch = () => {
        clearTimeout(timer);
        timer = setTimeout(() => { if (phase === 'cards' && part.row.every((v, i) => v === i)) show('touch'); }, phase === 'cards' && part.row.every((v, i) => v === i) ? 900 / kit.drawPace() : 80);
      };
      holder.addEventListener('pointerup', watch);
      holder.addEventListener('row-slid', watch);
      show('cards');
      return {
        setAmount() {},
        again() { if (phase === 'touch') part.again(); else show('cards'); },
        action(id) { if (id === 'mix') show('cards'); },
        destroy() { clearTimeout(timer); part?.destroy(); holder.remove(); },
        get phase() { return phase; },
        get part() { return part; },
      };
    },
  };

  // --- 11.1b Compare the Heights of Books ---
  const BOOKS = [[1.0, 62], [0.85, 54], [0.7, 70], [0.55, 48], [0.4, 58]];
  R['11.1b'] = {
    mount(stage, kit) {
      const things = () => BOOKS.map(([f, t], i) => ({
        id: `book${i + 1}`, label: 'a book', h: f * 300, w: t, draw: () => A.book(f * 300, t, A.BOOK_COLORS[i]),
      }));
      const s = KM.standUp(stage, kit, { things: KM.shuffle(things(), KM.seeded(111)), start: 'flat', className: 'stand-up books' });
      return { setAmount() {}, again() { s.set(KM.shuffle(things(), KM.seeded(Date.now()))); }, destroy: s.destroy, s };
    },
  };

  // --- 11.1c Compare Heights: animals, or Me and you ---
  const ANIMALS = [['owl', 0.5], ['cat', 0.75], ['giraffe', 0.9]];
  const MORE_ANIMALS = [['frog', 0.6], ['kangaroo', 1.0]];
  const plushThing = ([kind, f]) => ({ id: kind, label: `a stuffed ${kind}`, h: f * 320, w: A.plushWidth(kind, f * 320), draw: () => A.plush(kind, f * 320) });
  const PEOPLE = [
    { id: 'grown-up', label: 'a grown-up', h: 340, w: 120, draw: () => A.person('grown-up', 340) },
    { id: 'girl', label: 'a girl', h: 210, w: 110, draw: () => A.person('girl', 210) },
  ];
  R['11.1c'] = {
    settings: [{ id: 'show', label: 'Show', choices: [['animals', 'Animals'], ['people', 'Me and you']], value: 'animals' }],
    actions: [{ id: 'bring-more', label: 'Bring more' }],
    mount(stage, kit) {
      KMArt.install();
      let show = 'animals';
      let more = false;
      const s = KM.standUp(stage, kit, { things: ANIMALS.map(plushThing), start: 'mat', className: 'stand-up animals', wall: 'mat' });
      function build() {
        more = false;
        s.set(show === 'people' ? PEOPLE : ANIMALS.map(plushThing));
        kit.log({ event: 'show', show });
      }
      return {
        setAmount() {},
        setting(id, value) { if (id === 'show' && value !== show) { show = value; build(); } },
        action(id) {
          if (id !== 'bring-more' || show !== 'animals' || more) return;
          more = true;
          s.add(MORE_ANIMALS.map(plushThing));
        },
        again: build,
        destroy: s.destroy,
        s,
      };
    },
  };
  R['11.1d'] = KMPage.definition(41, '11.1');

  // --- 11.2a Match My Mat, with maple blocks ---
  const X5 = [[0, 0], [2, 0], [1, 1], [0, 2], [2, 2]];
  const MATS = [
    { n: 10, blocks: [...X5, ...X5.map(([x, y]) => [x + 3.6, y])], groups: [[0, 5], [5, 10]] },
    { n: 9, blocks: [0, 1, 2].flatMap(r => [0, 1, 2].map(c => [c, r])), groups: [[0, 3], [3, 6], [6, 9]] },
    { n: 6, blocks: [[0, 0], [0, 1], [1, 1], [0, 2], [1, 2], [2, 2]], groups: [[0, 1], [1, 3], [3, 6]] },
    { n: 7, blocks: [[0.8, 0], [2.8, 0], [0, 1.7], [0.8, 2.4], [1.8, 2.7], [2.8, 2.4], [3.6, 1.7]], groups: [[0, 2], [2, 7]] },
  ];
  R['11.2a'] = {
    amounts: { label: 'Blocks', values: [0, 1, 2, 3], sequence: [0, 1, 2, 3], names: MATS.map(m => String(m.n)) },
    mount(stage, kit) {
      const scene = KM.makeScene(stage, 'maple-mats');
      const area = KM.board(scene);
      const check = KM.checkButton();
      const row = KM.buttonRow(scene, [check]);
      const sheets = ['adult', 'hers'].map(id => KM.surface(scene, `mm-sheet ${id}`));
      const trayBed = KM.surface(scene, 'mm-tray');
      let round = 0;
      let cell = 40;
      let given = [];
      let pieces = [];
      function layout() {
        const w = scene.clientWidth, h = scene.clientHeight - row.offsetHeight - 16;
        const wide = w / h > 1.1;
        const trayH = Math.min(120, h * 0.2);
        const gap = 16;
        const room = { w, h: h - trayH - gap };
        const sw = wide ? (room.w - gap) / 2 : room.w, sh = wide ? room.h : (room.h - gap) / 2;
        area.zones.adult = { x: 0, y: 0, w: sw, h: sh };
        area.zones.hers = wide ? { x: sw + gap, y: 0, w: sw, h: sh } : { x: 0, y: sh + gap, w: sw, h: sh };
        area.zones.tray = { x: 0, y: h - trayH, w, h: trayH };
        cell = Math.max(KM.least(28), Math.min(sw / 7.4, sh / 5.2, trayH * 0.52, 70));
        KM.fit(sheets[0], area.zones.adult);
        KM.fit(sheets[1], area.zones.hers);
        KM.fit(trayBed, area.zones.tray);
        // The adult's arrangement, centered on the adult's sheet.
        const mat = MATS[round];
        const xs = mat.blocks.map(b => b[0]), ys = mat.blocks.map(b => b[1]);
        const cx = (Math.min(...xs) + Math.max(...xs)) / 2, cy = (Math.min(...ys) + Math.max(...ys)) / 2;
        const z = area.zones.adult;
        given.forEach((b, i) => {
          const [bx, by] = mat.blocks[i];
          Object.assign(b.style, { width: cell + 'px', height: cell + 'px',
            left: z.x + z.w / 2 + (bx - cx) * cell * 1.08 - cell / 2 + 'px', top: z.y + z.h / 2 + (by - cy) * cell * 1.08 - cell / 2 + 'px' });
        });
        area.relayout();
      }
      const size = () => ({ w: cell, h: cell });
      function trayPlace(i) { return { fx: (i % 12 + 0.5) / 12, fy: 0.5 }; }
      function build(value) {
        round = value ?? 0;
        KM.clearReveal(scene);
        given.forEach(b => b.remove());
        given = MATS[round].blocks.map(() => { const b = KM.block('maple'); b.classList.add('given'); scene.append(b); return b; });
        area.clear();
        pieces = Array.from({ length: 12 }, (_, i) => {
          const piece = { el: KM.block('maple'), zone: 'tray', ...trayPlace(i), size };
          area.add(piece);
          KM.draggable(piece, scene, kit, {
            drop(p, point) {
              if (!point) return;
              const zone = area.zoneAt(point, ['hers', 'tray'], 10);
              if (zone) area.place(p, zone, ...Object.values(area.fraction(point, zone, p)));
              else area.place(p, 'tray', ...Object.values(trayPlace(pieces.indexOf(p))));
              kit.sound.tap();
              kit.log({ event: 'block', zone: p.zone, on: pieces.filter(q => q.zone === 'hers').length });
            },
          });
          return piece;
        });
        layout();
        kit.log({ event: 'mat', n: MATS[round].n });
      }
      check.addEventListener('click', () => {
        kit.sound.unlock();
        kit.sound.tap();
        const mat = MATS[round];
        const mine = pieces.filter(p => p.zone === 'hers').map(p => p.el);
        const groups = mat.groups.map(([a, b], i) => ({ els: given.slice(a, b), tone: i % 2 }));
        if (mine.length) groups.push({ els: mine, n: mine.length, tone: 1 });
        const layer = KM.reveal(scene, groups, kit);
        const z = area.zones.adult;
        const badge = document.createElement('div');
        badge.className = 'reveal-num';
        badge.textContent = mat.n;
        const s = Math.max(44, Math.min(70, cell * 1.1));
        badge.style.setProperty('--size', s + 'px');
        Object.assign(badge.style, { left: z.x + z.w / 2 - s / 2 + 'px', top: z.y + z.h - s - 8 + 'px' });
        layer.append(badge);
        kit.log({ event: 'mat-check', n: mat.n, hers: mine.length });
      });
      const observer = KM.watchSize(scene, layout);
      build(0);
      return {
        setAmount: build,
        again() { build(round); },
        destroy() { observer.disconnect(); scene.remove(); },
        get pieces() { return pieces; },
        area,
      };
    },
  };

  // --- 11.2b Compare Lengths Directly ---
  const TOOLS = [['marker', 1.0], ['pencil', 0.95], ['pen', 0.8], ['colored', 0.65], ['crayon', 0.4]];
  const scatterTools = (seed, wide) => {
    const rand = KM.seeded(seed);
    const W = wide ? 1000 : 760, H = wide ? 720 : 980;
    const rows = KM.shuffle(TOOLS.map((_, i) => i), rand);
    return TOOLS.map((t, i) => {
      const k = rows.indexOf(i);
      const L = t[1] * 500;
      return { x: 150 + rand() * Math.max(10, W - L - 200), y: 90 + k * (H - 180) / 4, a: Math.round((rand() - 0.5) * 36) };
    });
  };
  R['11.2b'] = {
    mount(stage, kit) {
      const l = KM.lineUp(stage, kit, { things: [], className: 'line-up tools' });
      let seed = 112;
      const set = () => l.set(TOOLS.map(([kind, f]) => ({ id: kind, label: `a ${A.TOOL_NAMES[kind]}`, len: f * 500, draw: L => A.tool(kind, L) })), scatterTools(seed, l.W > l.H));
      set();
      return { setAmount() {}, again() { seed += 1; set(); }, destroy: l.destroy, l };
    },
  };

  // --- 11.2c Compare Lengths Indirectly: taped straws, the Fingers span, number cards ---
  const STRAWS = [[8, '#e9a3a3'], [6, '#8fb7b4'], [5, '#c9b45a'], [4, '#9a8fc0'], [2, '#d99a6a']];
  R['11.2c'] = {
    actions: [{ id: 'fingers', label: 'Fingers' }, { id: 'bring-more', label: 'Bring more' }],
    mount(stage, kit) {
      let all = false;
      const make = () => {
        const list = (all ? STRAWS : STRAWS.filter(s => s[0] === 5 || s[0] === 4));
        return list.map(([inch, color]) => ({ id: `straw${inch}`, label: 'a straw', len: inch * 60, draw: L => A.straw(L, color, 16) }));
      };
      const spots = () => (all
        ? [{ x: 520, y: 120, a: 14 }, { x: 140, y: 250, a: -22 }, { x: 560, y: 360, a: -8 }, { x: 160, y: 470, a: 18 }, { x: 650, y: 520, a: 30 }]
        : [{ x: 120, y: 150, a: -18 }, { x: 560, y: 430, a: 24 }]);
      let l = null;
      function build() {
        l?.destroy();
        l = KM.lineUp(stage, kit, { things: [], taped: true, edge: false, cards: all, className: 'line-up straws' });
        l.set(make(), spots());
        if (all) l.dealCards([1, 2, 3, 4, 5]);
        kit.log({ event: 'straws', all });
      }
      build();
      return {
        setAmount() {},
        action(id) {
          if (id === 'fingers') l.toggleFingers();
          if (id === 'bring-more') { all = true; build(); }
        },
        again() { all = false; build(); },
        destroy() { l.destroy(); },
        get l() { return l; },
      };
    },
  };
  R['11.2d'] = KMPage.definition(42, '11.2');

  // --- 11.3a Make 10 Memory ---
  R['11.3a'] = R['4.4b'];

  // --- 11.3b Find Equal Lengths: a straw cut to her hand, then things in the places ---
  // Each place's things, as [kind, label, multiple of her straw].
  const PLACES = [
    [['spoon', 'a spoon', 0.6], ['carrot', 'a carrot', 1.4], ['fork', 'a fork', 1.0], ['banana', 'a banana', 0.75]],
    [['book', 'a book', 1.4], ['pencil', 'a pencil', 0.6], ['comb', 'a comb', 1.0], ['crayon', 'a crayon', 0.45]],
    [['brush', 'a hairbrush', 1.0], ['sock', 'a sock', 0.6], ['car', 'a toy car', 0.55], ['shoe', 'a shoe', 1.4]],
    [['stick', 'a stick', 1.4], ['leaf', 'a leaf', 0.6], ['shovel', 'a sand shovel', 1.0], ['feather', 'a feather', 0.7]],
    [['box', 'a cereal box', 1.4], ['banana', 'a banana', 1.0], ['carrot', 'a carrot', 0.6], ['marker', 'a marker', 0.65]],
  ];
  R['11.3b'] = {
    amounts: { label: 'Place', values: [0, 1, 2, 3, 4, 5], sequence: [0, 1, 2, 3, 4, 5], names: ['Straw', 'Kitchen', 'Living room', 'Bedroom', 'Park', 'Store'] },
    actions: [{ id: 'cut', label: 'Cut' }],
    mount(stage, kit) {
      KMMeasure.install();
      KMArt.install();
      const check = KM.checkButton();
      const d = KM.drawn(stage, kit, { className: 'equal-lengths', buttons: [check] });
      let W = 1000, H = 720, place = 0;
      let cut = 300;        // her straw, in SVG units; kept only while this screen is open
      let scissorsX = 420;
      let straw = { x: 120, y: 560, a: 0 };
      let things = [];
      let beside = null;
      const back = d.g('backdrop');
      const marks = d.g('check-marks');
      const layer = d.g('things');
      const strawG = d.g('her-straw');
      const scissors = d.g('scissors');
      scissors.setAttribute('aria-label', 'scissors');
      const WRIST = 110;
      d.onLayout((w, h) => {
        const wide = w / h > 1.05;
        W = wide ? 1000 : 760;
        H = wide ? 720 : 900;
        d.size(W, H);
        draw();
      });
      const longStraw = () => W - WRIST - 40;
      function drawStraw() {
        const L = place ? cut : longStraw();
        strawG.innerHTML = `<g transform="translate(${n(straw.x)} ${n(straw.y)})">${A.straw(L, '#e9a3a3', 22)}</g>`;
      }
      function draw() {
        marks.replaceChildren();
        if (!place) {
          straw = { x: WRIST, y: H * 0.72, a: 0 };
          const hand = KMArtU2.hand('left');
          // A drawn child's hand, faint, lying with its wrist at the straw's left end and its fingers to the right.
          back.innerHTML = `<rect x="0" y="0" width="${W}" height="${H}" fill="#e9dcc4"/>
            <g class="drawn-hand" opacity="0.4" transform="translate(${n(WRIST - 4)} ${n(straw.y - 30)}) rotate(-90) scale(0.86) translate(-150 0)">${hand.html}</g>
            <path class="wrist-mark" d="M${WRIST} ${n(straw.y - 60)} V${n(straw.y + 26)}"/>`;
          layer.replaceChildren();
          scissors.innerHTML = `<g transform="translate(${n(scissorsX)} ${n(straw.y - 10)}) scale(0.7)">${A.scissorsFlat()}</g>`;
          scissors.style.display = '';
        } else {
          scissors.style.display = 'none';
          const pic = TKRooms.places[place - 1];
          back.innerHTML = `<g opacity="0.35" transform="scale(${n(W / 1000)} ${n(H * 0.42 / 750)})">${pic.draw()}</g>
            <rect x="0" y="${n(H * 0.42)}" width="${W}" height="${n(H * 0.58)}" fill="url(#mz-table)"/>`;
          layer.replaceChildren();
          things = PLACES[place - 1].map(([kind, label, f], i) => {
            const L = f * cut;
            const x = 60 + ((i * 0.37 + 0.1) % 1) * Math.max(10, W - L - 120);
            const y = H * 0.42 + 50 + i * (H * 0.58 - 180) / 4;
            const g = el('g', { class: 'room-thing', 'data-id': kind, 'aria-label': label, transform: `translate(${n(x)} ${n(y)})` }, layer);
            g.innerHTML = A.lying[kind](L);
            return { kind, label, f, L, x, y, g };
          });
          if (!beside) straw = { x: Math.max(20, (W - cut) / 2), y: H - 50, a: 0 };
        }
        drawStraw();
      }
      // The scissors slide along the straw.
      let sx0 = 0;
      d.drag(scissors, {
        can: () => !place,
        start() { sx0 = scissorsX; },
        move(p, p0) { scissorsX = Math.max(WRIST + 60, Math.min(WRIST + longStraw() - 10, sx0 + p.x - p0.x)); draw(); },
        drop() { kit.log({ event: 'scissors', at: Math.round(scissorsX - WRIST) }); },
      });
      // Her straw is dragged beside a thing; it lies just under it, its left end at the thing's left end.
      let from = null;
      d.drag(strawG, {
        can: () => place > 0,
        start() { from = { ...straw }; marks.replaceChildren(); },
        move(p, p0) { straw = { ...from, x: from.x + p.x - p0.x, y: from.y + p.y - p0.y }; drawStraw(); },
        drop() {
          const near = things.map(t => ({ t, dist: Math.hypot(straw.x - t.x, straw.y - t.y) + Math.abs(straw.y - t.y) })).sort((a, b) => a.dist - b.dist)[0];
          if (near && near.dist < 160) {
            beside = near.t;
            straw = { x: beside.x, y: beside.y + 44, a: 0 };
          } else beside = null;
          drawStraw();
          kit.sound.tap();
          kit.log({ event: 'straw-by', thing: beside?.kind || null });
        },
      });
      function doCut() {
        if (place) return;
        cut = Math.round(scissorsX - WRIST);
        const piece = el('g', { class: 'cut-piece' }, d.svg);
        piece.innerHTML = `<g transform="translate(${n(scissorsX)} ${n(straw.y)})">${A.straw(longStraw() - cut, '#e9a3a3', 22)}</g>`;
        strawG.innerHTML = `<g transform="translate(${n(straw.x)} ${n(straw.y)})">${A.straw(cut, '#e9a3a3', 22)}</g>`;
        requestAnimationFrame(() => piece.classList.add('falling'));
        setTimeout(() => piece.remove(), 900);
        kit.sound.tap();
        kit.log({ event: 'cut', length: cut });
      }
      check.addEventListener('click', () => {
        kit.sound.unlock();
        kit.sound.tap();
        marks.replaceChildren();
        if (!place || !beside) { kit.log({ event: 'length-check', thing: null }); return; }
        const t = beside;
        const close = Math.abs(t.L - cut) <= cut * 0.08;
        el('path', { class: 'level-edge', d: `M${n(t.x)} ${n(t.y - 30)} V${n(straw.y + 20)}` }, marks);
        if (close) el('path', { class: 'level-edge', d: `M${n(t.x + t.L)} ${n(t.y - 30)} V${n(straw.y + 20)}` }, marks);
        else if (t.L > cut) el('rect', { class: 'overhang-glow', x: n(t.x + cut), y: n(t.y - 30), width: n(t.L - cut), height: 60, rx: 10 }, marks);
        else el('rect', { class: 'overhang-glow', x: n(t.x + t.L), y: n(straw.y - 16), width: n(cut - t.L), height: 32, rx: 10 }, marks);
        const result = close ? 'equal' : t.L > cut ? 'longer' : 'shorter';
        kit.log({ event: 'length-check', thing: t.kind, result });
      });
      d.fit();
      function setPlace(value) {
        place = value ?? 0;
        beside = null;
        draw();
        kit.log({ event: 'place', place: place ? TKRooms.places[place - 1].id : 'straw' });
      }
      return {
        setAmount: setPlace,
        action(id) { if (id === 'cut') doCut(); },
        again() { setPlace(place); },
        destroy: d.destroy,
        // For the browser test.
        get cut() { return cut; },
        get things() { return things; },
        get beside() { return beside?.kind || null; },
        page(x, y) { const m = d.svg.getScreenCTM(); const p = new DOMPoint(x, y).matrixTransform(m); return { x: p.x, y: p.y }; },
        get straw() { return straw; },
        get scissorsX() { return scissorsX; },
        get H() { return H; },
      };
    },
  };
  R['11.3c'] = KMPage.definition(43, '11.3');

  // --- 11.4a Ten-Frame Flash ---
  R['11.4a'] = {
    amounts: { label: 'Blocks', min: 5, max: 10, sequence: KM.guideOrder(8, [5, 6, 7, 9, 10], 114) },
    settings: [KM.peekSetting],
    actions: [{ id: 'peek', label: 'Peek' }],
    mount: (stage, kit, { settings }) => KM.flash(stage, kit, { settings, draw: KM.tenFlash, className: 'flash wide-flash' }),
  };

  // --- 11.4b More, Less, and Equal with Water ---
  const TEA = ['bear', 'bunny', 'cat', 'frog'];
  R['11.4b'] = {
    amounts: { label: 'Round', values: [1, 2], sequence: [1, 2] },
    actions: [{ id: 'empty', label: 'Empty' }],
    mount(stage, kit) {
      const check = KM.checkButton();
      const d = KM.drawn(stage, kit, { className: 'tea-party', buttons: [check] });
      let W = 1000, H = 720;
      const room = d.g('room');
      const marks = d.g('check-marks');
      const glassLayer = d.g('glasses');
      const pitcherG = d.g('pitcher');
      pitcherG.setAttribute('aria-label', 'pitcher of water');
      const tilt = d.g('pitcher-tilt', pitcherG);
      const stream = el('path', { class: 'pour-stream', fill: 'none', opacity: 0 }, d.svg);
      const GW = 110, GH = 160, FULL = 0.92;
      const glasses = TEA.map((animal, i) => {
        const g = el('g', { class: 'tea-glass', 'aria-label': 'glass', 'data-i': i }, glassLayer);
        return { animal, g, level: 0, x: 0, base: 0, i };
      });
      let home = { x: 900, y: 600 };
      let at = { ...home };
      let table = 520;
      d.onLayout((w, h) => {
        const wide = w / h > 1.05;
        W = wide ? 1000 : 760;
        H = wide ? 720 : 860;
        d.size(W, H);
        table = H * 0.72;
        room.innerHTML = `<rect x="0" y="0" width="${W}" height="${n(table)}" fill="#efe6d6"/>
          <rect x="0" y="${n(table)}" width="${W}" height="${n(H - table)}" fill="url(#mz-table)"/>
          ${TEA.map((a, i) => `<g transform="translate(${n(gx(i))} ${n(table - 40)})">${A.plush(a, 250)}</g>`).join('')}`;
        glasses.forEach((g, i) => { g.x = gx(i); g.base = table + 40; drawGlass(g); });
        home = { x: W - 90, y: table + 120 };
        at = { ...home };
        putPitcher();
      });
      const gx = i => (W - 180) * (i + 0.5) / 4 + 10;
      function drawGlass(g, dx = 0, dy = 0) {
        g.g.setAttribute('transform', `translate(${n(g.x + dx)} ${n(g.base + dy)})`);
        g.g.innerHTML = `<rect x="${-GW / 2}" y="${-GH - 10}" width="${GW}" height="${GH + 20}" fill="transparent"/>${KMArtU4.glass(g.level, GW, GH)}`;
      }
      const putPitcher = () => pitcherG.setAttribute('transform', `translate(${n(at.x)} ${n(at.y)})`);
      KMMeasure.install();
      tilt.innerHTML = `<rect x="-120" y="-220" width="200" height="230" fill="transparent"/>${KMWater.pitcher(30)}`;
      // The spout, in the pitcher's own units (KMWater.pitcher: scale 1 for k = 30).
      const SPOUT = { x: 80, y: -205 };
      let timer = null, last = 0, overGlass = null, overSince = 0;
      const RATE = 0.22;
      function over() {
        const sx = at.x + SPOUT.x, sy = at.y + SPOUT.y;
        return glasses.find(g => Math.abs(sx + 20 - g.x) < GW * 0.7 && sy < g.base - GH + 40 && sy > g.base - GH - 300);
      }
      function step(now) {
        const dt = Math.min(0.1, (now - last) / 1000);
        last = now;
        // It pours once it has been held over the same glass for a moment, not while it passes over others.
        const g0 = over();
        if (g0 !== overGlass) { overGlass = g0; overSince = now; }
        const g = g0 && now - overSince > 260 ? g0 : null;
        if (g && g.level < FULL) {
          tilt.setAttribute('transform', 'rotate(34)');
          g.level = Math.min(FULL, g.level + RATE * kit.drawPace() * dt);
          drawGlass(g);
          stream.setAttribute('d', `M${n(at.x + SPOUT.x + 40)} ${n(at.y + SPOUT.y + 60)} L${n(g.x)} ${n(g.base - GH * g.level)}`);
          stream.setAttribute('opacity', 0.85);
        } else {
          tilt.setAttribute('transform', '');
          stream.setAttribute('opacity', 0);
        }
        timer = requestAnimationFrame(step);
      }
      d.drag(pitcherG, {
        start() { marks.replaceChildren(); last = performance.now(); timer = requestAnimationFrame(step); },
        move(p, p0) { at = { x: home.x + p.x - p0.x, y: home.y + p.y - p0.y }; putPitcher(); },
        drop() {
          cancelAnimationFrame(timer);
          tilt.setAttribute('transform', '');
          stream.setAttribute('opacity', 0);
          at = { ...home };
          putPitcher();
          kit.log({ event: 'poured', levels: glasses.map(g => +g.level.toFixed(2)) });
        },
      });
      // A glass held over the pitcher tips some water back into it.
      glasses.forEach(g => {
        let off = { x: 0, y: 0 };
        let backTimer = null, t0 = 0;
        const backStep = now => {
          const dt = Math.min(0.1, (now - t0) / 1000);
          t0 = now;
          const gxNow = g.x + off.x, gyNow = g.base + off.y;
          if (Math.abs(gxNow - home.x) < 130 && gyNow < home.y - 60 && g.level > 0) {
            g.level = Math.max(0, g.level - RATE * kit.drawPace() * dt);
            g.g.classList.add('tipping');
          } else g.g.classList.remove('tipping');
          drawGlass(g, off.x, off.y);
          backTimer = requestAnimationFrame(backStep);
        };
        d.drag(g.g, {
          start() { marks.replaceChildren(); glassLayer.append(g.g); t0 = performance.now(); backTimer = requestAnimationFrame(backStep); },
          move(p, p0) { off = { x: p.x - p0.x, y: p.y - p0.y }; },
          drop() {
            cancelAnimationFrame(backTimer);
            off = { x: 0, y: 0 };
            g.g.classList.remove('tipping');
            drawGlass(g);
            kit.log({ event: 'poured-back', glass: g.i + 1, level: +g.level.toFixed(2) });
          },
        });
      });
      check.addEventListener('click', () => {
        kit.sound.unlock();
        kit.sound.tap();
        marks.replaceChildren();
        const first = glasses[0];
        if (!first.level) { kit.log({ event: 'water-check', levels: glasses.map(g => +g.level.toFixed(2)) }); return; }
        const y = first.base - GH * first.level;
        el('path', { class: 'level-line dashed', d: `M${n(glasses[0].x - GW * 0.7)} ${n(y)} H${n(glasses[3].x + GW * 0.7)}` }, marks);
        kit.log({ event: 'water-check', levels: glasses.map(g => +g.level.toFixed(2)) });
      });
      function empty() {
        glasses.forEach(g => { g.level = 0; drawGlass(g); });
        marks.replaceChildren();
        kit.sound.tap();
        kit.log({ event: 'empty' });
      }
      d.fit();
      return {
        setAmount() { glasses.forEach(g => { g.level = 0; drawGlass(g); }); marks.replaceChildren(); },
        action(id) { if (id === 'empty') empty(); },
        again() { glasses.forEach(g => { g.level = 0; drawGlass(g); }); marks.replaceChildren(); },
        destroy() { cancelAnimationFrame(timer); stream.remove(); d.destroy(); },
        // For the browser test: a glass's level, as if poured.
        pour(i, level) { glasses[i].level = Math.min(FULL, level); drawGlass(glasses[i]); },
        get levels() { return glasses.map(g => g.level); },
        pitcherPoint() { const m = d.svg.getScreenCTM(); const p = new DOMPoint(at.x, at.y - 100).matrixTransform(m); return { x: p.x, y: p.y }; },
        // Where to carry the pitcher's grab point (pitcherPoint) so its spout is over glass i.
        glassPoint(i) { const g = glasses[i]; const m = d.svg.getScreenCTM(); const p = new DOMPoint(g.x - SPOUT.x - 20, g.base - GH - 100 - SPOUT.y - 100).matrixTransform(m); return { x: p.x, y: p.y }; },
      };
    },
  };
  R['11.4c'] = KMPage.definition(44, '11.4');
})();

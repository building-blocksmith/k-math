/* Week 10: Patterns (Lessons 10.1 to 10.4). */
(() => {
  const R = KM.registry;
  const SVGNS = KM.SVG;
  const el = (name, attrs = {}, parent) => {
    const node = document.createElementNS(SVGNS, name);
    Object.entries(attrs).forEach(([k, v]) => node.setAttribute(k, v));
    parent?.append(node);
    return node;
  };

  // --- 10.1a Shape Clues: four shapes draw themselves on paper; a clue each round ---
  // The shapes in a 1000 by 400 sheet, each drawn as the adult would, stroke by stroke.
  const SHAPES_101 = [
    { id: 'circle', label: 'a circle', strokes: ['M200 120 A80 80 0 1 0 200.1 120'], box: [120, 120, 160, 160] },
    { id: 'triangle', label: 'a triangle', strokes: ['M410 120 L330 280', 'M330 280 L490 280', 'M490 280 L410 120'], box: [330, 120, 160, 160] },
    { id: 'square', label: 'a square', strokes: ['M560 125 L710 125', 'M710 125 L710 275', 'M710 275 L560 275', 'M560 275 L560 125'], box: [560, 125, 150, 150] },
    { id: 'rectangle', label: 'a rectangle', strokes: ['M760 160 L960 160', 'M960 160 L960 260', 'M960 260 L760 260', 'M760 260 L760 160'], box: [760, 160, 200, 100] },
  ];
  const CLUES_101 = [
    ['I curve all the way around, with no corners.', ['circle']],
    ['I have three straight sides and three angles.', ['triangle']],
    ['We both have four square corners, like a sheet of paper.', ['square', 'rectangle']],
    ["I have four sides, and they're all the same length.", ['square']],
  ];
  R['10.1a'] = {
    amounts: { label: 'Clue', min: 1, max: 4, sequence: [1, 2, 3, 4] },
    actions: [{ id: 'draw', label: 'Draw' }],
    mount(stage, kit) {
      const scene = KM.makeScene(stage, 'shape-clues');
      const sheet = KM.surface(scene, 'pb-paper clue-paper');
      const svg = el('svg', { viewBox: '60 60 940 280', class: 'clue-svg', role: 'img', 'aria-label': 'a sheet of paper' });
      sheet.append(svg);
      const check = KM.checkButton();
      const row = KM.buttonRow(scene, [check]);
      let clue = 0, drawn = false, timers = [];
      const groups = {};
      function layout() {
        const w = scene.clientWidth, h = scene.clientHeight - row.offsetHeight - 14;
        const bw = Math.min(w * 0.96, h * 0.9 * 940 / 280 * 1.0), bh = bw * 280 / 940;
        KM.fit(sheet, { x: (w - bw) / 2, y: Math.max(0, (h - bh) / 2), w: bw, h: bh });
      }
      function clear() {
        timers.forEach(clearTimeout);
        timers = [];
        svg.replaceChildren();
        KM.clearReveal(scene);
        drawn = false;
      }
      function draw() {
        clear();
        let t = 0;
        SHAPES_101.forEach(shape => {
          const g = el('g', { class: 'clue-shape', 'data-id': shape.id, role: 'img', 'aria-label': shape.label }, svg);
          const [x, y, w, h] = shape.box;
          el('rect', { x: x - 14, y: y - 14, width: w + 28, height: h + 28, fill: 'transparent', class: 'clue-hit' }, g);
          groups[shape.id] = g;
          shape.strokes.forEach(d => {
            const ms = shape.id === 'circle' ? 1800 : 650;
            timers.push(setTimeout(() => { KM.pencilAround(g, d, kit, { ms, className: 'clue-line' }); kit.sound.tap(); }, t / kit.drawPace()));
            t += ms + 160;
          });
        });
        timers.push(setTimeout(() => { drawn = true; kit.log({ event: 'shapes-drawn' }); }, t / kit.drawPace()));
        kit.log({ event: 'draw-shapes' });
      }
      svg.addEventListener('click', event => {
        const g = event.target.closest('.clue-shape');
        if (!g) return;
        kit.sound.unlock();
        g.classList.remove('glow');
        void g.getBoundingClientRect();
        g.classList.add('glow');
        setTimeout(() => g.classList.remove('glow'), 1300);
        kit.sound.tap();
        kit.log({ event: 'shape-tap', id: g.dataset.id });
      });
      check.addEventListener('click', () => {
        kit.sound.unlock();
        const ids = CLUES_101[clue][1];
        if (!svg.querySelector('.clue-shape')) return;
        KM.reveal(scene, ids.map(id => ({ els: [groups[id].querySelector('.clue-hit')], round: id === 'circle' })), kit);
        kit.sound.tap();
        kit.log({ event: 'clue-check', clue: clue + 1, shapes: ids });
      });
      function setClue(value) {
        clue = (value ?? 1) - 1;
        KM.clearReveal(scene);
        kit.roundNote(`Clue ${clue + 1}: "${CLUES_101[clue][0]}"`);
        kit.log({ event: 'clue', clue: clue + 1 });
      }
      const observer = KM.watchSize(scene, layout);
      layout();
      return {
        setAmount: setClue,
        again() { clear(); },
        action(id) { if (id === 'draw') draw(); },
        destroy() { clear(); observer.disconnect(); scene.remove(); },
        get drawn() { return drawn; },
        get clue() { return clue + 1; },
        screen(id) { const b = groups[id].querySelector('.clue-hit').getBoundingClientRect(); return { x: b.left + b.width / 2, y: b.top + b.height / 2 }; },
      };
    },
  };

  // --- The pattern strip parts (10.1b, 10.2b, 10.3b, 10.4b) ---
  const S = 'square', T = 'triangle', Tz = 'trapezoid', D = 'tan', H = 'hexagon', Bl = 'blue';
  const strip = (patterns, cover = false) => ({
    amounts: { label: 'Pattern', min: 0, max: patterns.length - 1, values: patterns.map((_, i) => i), sequence: patterns.map((_, i) => i), names: patterns.map(p => p.name) },
    ...(cover ? { actions: [{ id: 'cover', label: 'Cover' }] } : {}),
    mount: (stage, kit) => KM.patternStrip(stage, kit, { patterns, cover }),
  });
  const twice = (rule, n) => Array.from({ length: n }, (_, i) => rule[i % rule.length]);
  KM.STRIP_PATTERNS = {
    '10.1b': [
      { name: 'Random row', rule: null, start: [T, H, S, Bl, Bl, S], extend: 8 },
      { name: 'Square, triangle', rule: [S, T], start: twice([S, T], 6), extend: 8 },
    ],
    '10.2b': [
      { name: 'Trapezoid, diamond', rule: [Tz, D], start: twice([Tz, D], 4), extend: 6 },
      { name: 'Trapezoid, diamond, square', rule: [Tz, D, S], start: twice([Tz, D, S], 6), extend: 9 },
    ],
    '10.3b': [
      { name: 'Triangle, diamond, diamond', rule: [T, D, D], start: twice([T, D, D], 6), extend: 9 },
      { name: 'Trapezoid, trapezoid, square, square', rule: [Tz, Tz, S, S], start: twice([Tz, Tz, S, S], 8), extend: 12 },
    ],
    '10.4b': [
      { name: 'Hexagon, square', rule: [H, S], start: twice([H, S], 6), extend: 8 },
      { name: 'Triangle, square, square', rule: [T, S, S], start: twice([T, S, S], 6), extend: 9 },
    ],
  };
  R['10.1b'] = strip(KM.STRIP_PATTERNS['10.1b']);
  R['10.2b'] = strip(KM.STRIP_PATTERNS['10.2b']);
  R['10.3b'] = strip(KM.STRIP_PATTERNS['10.3b']);
  R['10.4b'] = strip(KM.STRIP_PATTERNS['10.4b'], true);

  // --- 10.2a Fingers Up and Down to 10: a direction card ---
  R['10.2a'] = { icon: 'twoHands' };

  // --- 10.3a Make 10 Go Fish: Unit 2's game ---
  R['10.3a'] = {
    actions: [{ id: 'my-cards', label: 'My cards' }, { id: 'go-fish', label: 'Go fish' }],
    mount: (stage, kit) => KM.goFish(stage, kit, { seed: 103 }),
  };

  // --- 10.4a How Many Cents? Two nickels and five pennies, then a quick look under a paper cover ---
  // 11 stands for 10¢ as a nickel and five pennies; 10 is 10¢ as two nickels.
  const COINS_104 = v => (v === 11 ? ['nickel', 'penny', 'penny', 'penny', 'penny', 'penny'] : KM.coinsFor(v));
  const CENTS_104 = v => (v === 11 ? 10 : v);
  KM.coins104 = COINS_104;
  R['10.4a'] = {
    amounts: {
      label: 'Cents', min: 5, max: 11, values: [5, 6, 7, 8, 9, 10, 11],
      sequence: [6, ...KM.shuffle([5, 7, 8, 9, 10, 11], KM.seeded(104))],
      names: { 5: '5¢', 6: '6¢', 7: '7¢', 8: '8¢', 9: '9¢', 10: '10¢ (2 nickels)', 11: '10¢ (nickel, 5 pennies)' },
    },
    settings: [KM.peekSetting],
    actions: [{ id: 'peek', label: 'Peek' }],
    mount(stage, kit, { settings }) {
      TKSmall.install();
      const scene = KM.makeScene(stage, 'coin-peek');
      const holder = document.createElement('div');
      holder.className = 'flash-holder coin-holder';
      scene.append(holder);
      const cover = KM.paper('flash-paper');
      scene.append(cover);
      const card = KM.surface(scene, 'row-cents price-card');
      const check = KM.checkButton();
      const row = KM.buttonRow(scene, [check]);
      const coinSvg = kind => (kind === 'nickel' ? TKCoins.nickel() : TKSmall.penny());
      let peekMs = settings.peek ?? 1500;
      let value = 6, intro = true, lifted = false, timer = null;
      let coins = [];
      function layout() {
        const w = scene.clientWidth, h = scene.clientHeight - row.offsetHeight - 14;
        const kinds = coins.map(c => c.dataset.kind);
        const size = Math.min(w * 0.84 / (Math.max(3, kinds.length) * 1.2), h * 0.26, 118);
        const widths = kinds.map(k => (k === 'nickel' ? 1.15 : 1) * size);
        const total = widths.reduce((s, x) => s + x * 1.18, 0);
        const y = h * 0.4;
        let x = (w - total) / 2;
        coins.forEach((c, i) => { KM.fit(c, { x: x + widths[i] * 0.09, y: y - widths[i] / 2, w: widths[i], h: widths[i] }); x += widths[i] * 1.18; });
        const pad = size * 0.35;
        KM.fit(holder, { x: (w - total) / 2 - pad, y: y - size * 0.7, w: total + pad * 2, h: size * 1.4 });
        KM.fit(cover, { x: (w - total) / 2 - pad, y: y - size * 0.72, w: total + pad * 2, h: size * 1.44 });
        const cw = Math.min(w * 0.4, size * 2.2, 220);
        KM.fit(card, { x: (w - cw) / 2, y: y + size * 0.85, w: cw, h: cw * 0.7 });
      }
      function setLifted(on, by) {
        lifted = on;
        cover.classList.toggle('lifted', on);
        cover.setAttribute('aria-label', on ? 'paper, lifted' : 'paper');
        if (by) kit.log({ event: on ? 'lift' : 'drop', by });
      }
      function lay(kinds) {
        coins.forEach(c => c.remove());
        coins = kinds.map(kind => {
          const c = KM.svgPiece(coinSvg(kind), kind, `coin ${kind}`);
          c.dataset.kind = kind;
          scene.insertBefore(c, cover);
          return c;
        });
      }
      function build(v) {
        value = v ?? value;
        clearTimeout(timer);
        KM.clearReveal(scene);
        card.classList.remove('shown');
        card.innerHTML = `<svg viewBox="0 0 120 84">${KMArt.centsCard(CENTS_104(value))}</svg>`;
        if (intro) {
          // The opening: two nickels and five pennies, face up, for the adult to name.
          lay(['nickel', 'nickel', 'penny', 'penny', 'penny', 'penny', 'penny']);
          cover.hidden = true;
          setLifted(true);
        } else {
          lay(COINS_104(value));
          cover.hidden = false;
          setLifted(false);
        }
        layout();
        kit.log({ event: intro ? 'coins-shown' : 'hidden', cents: CENTS_104(value), coins: intro ? null : COINS_104(value) });
      }
      function peek() {
        if (intro) { intro = false; build(value); }
        KM.clearReveal(scene);
        card.classList.remove('shown');
        clearTimeout(timer);
        setLifted(true, 'peek');
        kit.log({ event: 'peek-start', ms: peekMs, t: Math.round(performance.now()) });
        timer = setTimeout(() => { timer = null; setLifted(false); kit.log({ event: 'peek-end', t: Math.round(performance.now()) }); }, peekMs);
      }
      const lift = () => {
        kit.sound.unlock();
        if (intro) return;
        clearTimeout(timer);
        if (lifted && !timer) return;
        timer = null;
        setLifted(true, 'child');
        kit.sound.tap();
      };
      cover.addEventListener('click', lift);
      holder.addEventListener('click', () => { if (!lifted) lift(); });
      check.addEventListener('click', () => {
        kit.sound.unlock();
        if (!intro && !lifted) { clearTimeout(timer); timer = null; setLifted(true, 'check'); }
        card.classList.add('shown');
        KM.reveal(scene, [{ els: coins }], kit);
        kit.sound.tap();
        kit.log({ event: 'cents-card', cents: CENTS_104(value) });
      });
      const observer = KM.watchSize(scene, layout);
      let opened = false;
      return {
        setAmount(v) {
          // Opening the part shows the coins to name; the first Peek or Next round hides the first amount.
          if (opened) intro = false;
          opened = true;
          build(v);
        },
        again() { build(value); },
        action(id) { if (id === 'peek') peek(); },
        setting(id, v) { if (id === 'peek') peekMs = v; },
        destroy() { clearTimeout(timer); observer.disconnect(); scene.remove(); },
        get coins() { return coins.map(c => c.dataset.kind); },
        get intro() { return intro; },
        get lifted() { return lifted; },
      };
    },
  };

  // --- Workbook pages 37 to 40 ---
  R['10.1c'] = KMPage.definition(37, '10.1');
  R['10.2c'] = KMPage.definition(38, '10.2');
  R['10.3c'] = KMPage.definition(39, '10.3');
  R['10.4c'] = KMPage.definition(40, '10.4');
})();

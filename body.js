/* Bodies and hands: the mirror (8.3b) and the Left and Right sign (8.4b).

   KM.bodyMirror(stage, kit, { settings }): a tall drawn mirror with a girl and a grown-up in it (no camera).
     Show picks Face or Body. A pencil lies at the mirror's foot; dragged onto a person it stands upright down
     their middle. A tap on a part lights it and its match on the other side (the nose and mouth light as
     one piece; the grown-up's freckle lights alone). Check lights every pair, one after another.
   KM.lrSign(stage, kit): her two hands, palms down, on a sheet of paper. A tap on the left hand lights the L
     of thumb and pointer finger; a tap on the right hand lights it softly. Trace around outlines both and the
     hands lift off; Write writes Left and Right under them; she colors from the crayon tray. Check shows
     faint yellow in the left hand and faint red in the right. The sheet is kept on this device only
     (localStorage 'k-math-sign': her lines and colors, nothing else) as her Left and Right sign.
   KM.signSvg() draws the sign for the 8.4c card and later parts (KM.cardIcons.sign). */
(() => {
  const SVGNS = KM.SVG;
  const el = (name, attrs = {}, parent) => {
    const node = document.createElementNS(SVGNS, name);
    Object.entries(attrs).forEach(([k, v]) => node.setAttribute(k, v));
    parent?.append(node);
    return node;
  };
  const toSvg = (svg, event) => {
    const p = new DOMPoint(event.clientX, event.clientY).matrixTransform(svg.getScreenCTM().inverse());
    return [p.x, p.y];
  };
  const pencilD = (x1, y1, x2, y2, w = 13) => {
    const len = Math.hypot(x2 - x1, y2 - y1) || 1;
    const ux = (x2 - x1) / len, uy = (y2 - y1) / len, nx = -uy * w / 2, ny = ux * w / 2;
    const tip = Math.min(40, len * 0.12);
    const bx = x2 - ux * tip, by = y2 - uy * tip;
    return { body: `M${x1 + nx} ${y1 + ny} L${bx + nx} ${by + ny} L${bx - nx} ${by - ny} L${x1 - nx} ${y1 - ny} Z`,
      wood: `M${bx + nx} ${by + ny} L${x2} ${y2} L${bx - nx} ${by - ny} Z`,
      lead: `M${x2 - ux * tip * 0.35 + nx * 0.35} ${y2 - uy * tip * 0.35 + ny * 0.35} L${x2} ${y2} L${x2 - ux * tip * 0.35 - nx * 0.35} ${y2 - uy * tip * 0.35 - ny * 0.35} Z`,
      eraser: `M${x1 + nx} ${y1 + ny} L${x1 + ux * 16 + nx} ${y1 + uy * 16 + ny} L${x1 + ux * 16 - nx} ${y1 + uy * 16 - ny} L${x1 - nx} ${y1 - ny} Z` };
  };

  // --- 8.3b The mirror ---
  KM.bodyMirror = function bodyMirror(stage, kit, { settings }) {
    KMArt.install();
    const scene = KM.makeScene(stage, 'body-mirror');
    const svg = el('svg', { class: 'mirror-art', viewBox: '0 0 1000 700', role: 'img', 'aria-label': 'a mirror with a girl and a grown-up in it' });
    scene.append(svg);
    const art = el('g', {}, svg);
    const pencil = el('g', { class: 'mirror-pencil', role: 'button', 'aria-label': 'pencil' }, svg);
    const check = KM.checkButton();
    const row = KM.buttonRow(scene, [check]);
    let view = settings.show || 'face';
    let people = [];
    let stand = null; // the person the pencil stands on
    let timers = [];
    const REST = [40, 684, 150, 684];

    function drawPencil([x1, y1, x2, y2]) {
      const d = pencilD(x1, y1, x2, y2);
      pencil.innerHTML = `<path class="hit" d="${pencilD(x1, y1, x2, y2, 34).body}" fill="transparent"/>
        <path d="${d.body}" fill="#e9b949" stroke="#8a6a24" stroke-width="1.5"/><path d="${d.wood}" fill="#e8c9a0" stroke="#8a6a24" stroke-width="1.5"/>
        <path d="${d.lead}" fill="#3a3632"/><path d="${d.eraser}" fill="#d98c8c" stroke="#8a5a5a" stroke-width="1.5"/>`;
    }
    function build() {
      const m = KMArtU2.mirror(view);
      art.innerHTML = m.html;
      people = m.people;
      stand = null;
      drawPencil(REST);
      clearLights();
      KM.clearReveal(scene);
      scene.dataset.view = view;
      kit.log({ event: 'mirror', view });
    }
    function layout() {
      const W = scene.clientWidth, H = scene.clientHeight - row.offsetHeight - 14;
      const w = Math.min(W, H * 1000 / 700);
      KM.fit(svg, { x: (W - w) / 2, y: 0, w, h: w * 0.7 });
    }
    function clearLights() {
      timers.forEach(clearTimeout);
      timers = [];
      art.querySelectorAll('.body-part.lit').forEach(p => p.classList.remove('lit'));
    }
    // The part and its match: both sides of the same part on the same person.
    function light(partEl, ms = 1800) {
      const { part, person } = partEl.dataset;
      const matches = part === 'freckle' ? [partEl] : [...art.querySelectorAll(`.body-part[data-part="${part}"][data-person="${person}"]`)];
      matches.forEach(p => p.classList.add('lit'));
      timers.push(setTimeout(() => matches.forEach(p => p.classList.remove('lit')), ms / kit.drawPace()));
      return matches;
    }
    art.addEventListener('click', event => {
      const partEl = event.target.closest('.body-part');
      if (!partEl) return;
      kit.sound.unlock();
      KM.clearReveal(scene);
      const lit = light(partEl);
      kit.sound.tap();
      kit.log({ event: 'body-part', name: partEl.dataset.part, person: partEl.dataset.person, lit: lit.length });
    });

    // The pencil: drag it onto a person and it stands down their middle.
    pencil.addEventListener('pointerdown', event => {
      event.preventDefault();
      kit.sound.unlock();
      try { pencil.setPointerCapture(event.pointerId); } catch { /* Synthetic pointers. */ }
      const move = e => {
        if (e.pointerId !== event.pointerId) return;
        const [x, y] = toSvg(svg, e);
        drawPencil([x - 55, y, x + 55, y]);
      };
      const up = e => {
        if (e.pointerId !== event.pointerId) return;
        pencil.removeEventListener('pointermove', move);
        pencil.removeEventListener('pointerup', up);
        pencil.removeEventListener('pointercancel', up);
        const [x, y] = toSvg(svg, e);
        const person = people.find(p => Math.abs(x - p.cx) < 130 && y > p.top - 40 && y < p.bottom + 20);
        stand = person || null;
        drawPencil(person ? [person.cx, person.top - 14, person.cx, Math.min(668, person.bottom)] : REST);
        kit.sound.tap();
        kit.log({ event: 'pencil', on: person ? person.who : null });
      };
      pencil.addEventListener('pointermove', move);
      pencil.addEventListener('pointerup', up);
      pencil.addEventListener('pointercancel', up);
    });

    // Check: each pair lights in turn, the girl's first.
    check.addEventListener('click', () => {
      kit.sound.unlock();
      clearLights();
      const seen = new Set();
      const pairs = [];
      art.querySelectorAll('.body-part').forEach(p => {
        const key = `${p.dataset.person}:${p.dataset.part}`;
        if (p.dataset.part === 'freckle' || seen.has(key)) return;
        seen.add(key);
        pairs.push(p);
      });
      const step = 750 / kit.drawPace();
      pairs.forEach((p, i) => timers.push(setTimeout(() => { light(p, step * 0.95); kit.sound.tap(); }, i * step)));
      timers.push(setTimeout(() => kit.log({ event: 'pairs-done' }), pairs.length * step));
      kit.log({ event: 'mirror-check', pairs: pairs.length });
    });

    const observer = KM.watchSize(scene, layout);
    layout();
    build();
    return {
      setAmount() {},
      again: build,
      setting(id, value) { if (id === 'show') { view = value; build(); } },
      destroy() { clearLights(); observer.disconnect(); scene.remove(); },
      get stand() { return stand?.who || null; },
      get people() { return people; },
      // Screen point of an svg point, for the test.
      screen(x, y) { const p = new DOMPoint(x, y).matrixTransform(svg.getScreenCTM()); return { x: p.x, y: p.y }; },
    };
  };

  // --- 8.4b The Left and Right sign ---
  const KEY = 'k-math-sign';
  const HANDS = { left: { x: 70, y: 40 }, right: { x: 430, y: 40 } };
  const words = { left: 'Left', right: 'Right' };
  const loadSign = () => { try { return JSON.parse(localStorage.getItem(KEY)) || null; } catch { return null; } };
  const saveSign = sign => { try { localStorage.setItem(KEY, JSON.stringify(sign)); } catch { /* Private browsing. */ } };
  const handG = (side, inner) => `<g transform="translate(${HANDS[side].x} ${HANDS[side].y})">${inner}</g>`;
  const outlineOf = side => KMArtU2.hand(side).outline;
  const wordSvg = side => `<text class="sign-word" x="${HANDS[side].x + 150}" y="468" text-anchor="middle">${words[side]}</text>`;
  const lineD = pts => (pts.length ? 'M' + pts.map(p => p.map(v => Math.round(v)).join(' ')).join(' L') : '');

  KM.signSvg = function signSvg(sign = loadSign()) {
    const traced = sign?.traced !== false;
    const lines = (sign?.lines || []).map(l => `<path d="${lineD(l.points)}" fill="none" stroke="${KMPage.CRAYONS[l.color] || '#888'}" stroke-width="16" stroke-linecap="round" stroke-linejoin="round" opacity="0.75"/>`).join('');
    return `<svg viewBox="0 0 800 520" aria-hidden="true"><rect x="10" y="10" width="780" height="500" rx="10" fill="#fffdf6" stroke="#d9cdb8" stroke-width="4"/>
      ${lines}${traced ? ['left', 'right'].map(s => handG(s, `<path d="${outlineOf(s)}" fill="none" stroke="#5f5850" stroke-width="5" stroke-linejoin="round"/>`)).join('') : ''}
      ${(sign?.written ?? true) ? `<g font-family="'Bradley Hand', 'Segoe Print', 'Comic Sans MS', cursive" font-size="64" fill="#3f3529">${wordSvg('left')}${wordSvg('right')}</g>` : ''}</svg>`;
  };
  Object.defineProperty(KM.cardIcons, 'sign', { get: () => KM.signSvg(), enumerable: true });
  Object.defineProperty(KM.cardIcons, 'hands', {
    get: () => `<svg viewBox="0 0 640 380" aria-hidden="true">${['left', 'right'].map((s, i) => `<g transform="translate(${i * 330 + 10} 10)">${KMArtU2.hand(s).html}</g>`).join('')}</svg>`,
    enumerable: true,
  });

  KM.lrSign = function lrSign(stage, kit) {
    KMArt.install();
    const scene = KM.makeScene(stage, 'lr-sign');
    const svg = el('svg', { class: 'sign-sheet', viewBox: '0 0 800 520', role: 'img', 'aria-label': 'her two hands on a sheet of paper' });
    scene.append(svg);
    el('rect', { class: 'sign-paper', x: 10, y: 10, width: 780, height: 500, rx: 10 }, svg);
    const keyLayer = el('g', { class: 'sign-key' }, svg);
    const ink = el('g', { class: 'sign-ink' }, svg);
    const outlines = el('g', { class: 'sign-outlines' }, svg);
    const wordLayer = el('g', { class: 'sign-words' }, svg);
    const handLayer = el('g', { class: 'sign-hands' }, svg);
    let crayon = null;
    const tray = KM.crayonTray(kit, ['red', 'yellow', 'blue', 'green', 'orange', 'purple', 'brown', 'black'], name => { crayon = name; });
    scene.append(tray);
    const check = KM.checkButton();
    const row = KM.buttonRow(scene, [check]);
    let sign = loadSign() || { traced: false, written: false, lines: [] };
    const hands = {};
    const paths = {};

    function drawHands() {
      handLayer.replaceChildren();
      ['left', 'right'].forEach(side => {
        const h = KMArtU2.hand(side);
        const g = el('g', { class: `sign-hand ${side}`, transform: `translate(${HANDS[side].x} ${HANDS[side].y})`, role: 'button', 'aria-label': `${side} hand` }, handLayer);
        g.innerHTML = `${h.html}<path class="hand-ell" d="${h.ell}"/><path class="hand-glow" d="${h.outline}"/>`;
        g.dataset.side = side;
        // Pointer up, not click: the drawing surface underneath cancels the touch, which drops the click.
        let down = null;
        g.addEventListener('pointerdown', e => { down = [e.clientX, e.clientY]; });
        g.addEventListener('pointerup', e => {
          if (!down || Math.hypot(e.clientX - down[0], e.clientY - down[1]) > 14) { down = null; return; }
          down = null;
          kit.sound.unlock();
          g.classList.remove('lit');
          void g.getBBox();
          g.classList.add('lit');
          setTimeout(() => g.classList.remove('lit'), 2200 / kit.drawPace());
          kit.sound.tap();
          kit.log({ event: 'hand', side, ell: side === 'left' });
        });
        hands[side] = g;
      });
      handLayer.classList.toggle('lifted', !!sign.traced);
    }
    function drawOutlines(animate = false) {
      outlines.replaceChildren();
      if (!sign.traced) return;
      ['left', 'right'].forEach(side => {
        const g = el('g', { transform: `translate(${HANDS[side].x} ${HANDS[side].y})` }, outlines);
        paths[side] = animate ? KM.pencilAround(g, outlineOf(side), kit, { ms: 3200 }) : el('path', { d: outlineOf(side), class: 'traced-outline' }, g);
      });
    }
    function drawWords(animate = false) {
      wordLayer.replaceChildren();
      if (!sign.written) return;
      wordLayer.innerHTML = `<g class="sign-writing${animate ? ' writing' : ''}">${wordSvg('left')}${wordSvg('right')}</g>`;
    }
    function drawLines() {
      ink.replaceChildren();
      sign.lines.forEach(l => {
        const p = el('path', { d: lineD(l.points), class: 'pencil crayon-line' }, ink);
        p.style.stroke = KMPage.CRAYONS[l.color] || l.color;
      });
    }
    const drawingApi = KM.drawing(svg, kit, {
      color: () => crayon,
      canStart: () => !!sign.traced && !!crayon && handLayer.classList.contains('lifted'),
      after: lines => {
        const line = lines[lines.length - 1];
        sign.lines.push({ color: line.color, points: line.points.map(p => [Math.round(p[0]), Math.round(p[1])]) });
        saveSign(sign);
        keyLayer.replaceChildren();
      },
    });
    function layout() {
      const W = scene.clientWidth, H = scene.clientHeight - row.offsetHeight - 14;
      const trayH = tray.offsetHeight || 60;
      const h = Math.min(H - trayH - 10, W * 520 / 800);
      const w = h * 800 / 520;
      KM.fit(svg, { x: (W - w) / 2, y: 0, w, h });
      Object.assign(tray.style, { left: '0px', width: W + 'px', top: h + 6 + 'px' });
    }
    function build(fresh) {
      if (fresh) { sign = { traced: false, written: false, lines: [] }; saveSign(sign); drawingApi.clear(); }
      drawHands();
      drawOutlines();
      drawWords();
      drawLines();
      keyLayer.replaceChildren();
      KM.clearReveal(scene);
    }
    // Which crayon fills most of each hand.
    function colors() {
      const out = {};
      ['left', 'right'].forEach(side => {
        const shape = paths[side];
        if (!shape) return;
        const tally = {};
        sign.lines.forEach(l => l.points.forEach(([x, y]) => {
          if (shape.isPointInFill(new DOMPoint(x - HANDS[side].x, y - HANDS[side].y))) tally[l.color] = (tally[l.color] || 0) + 1;
        }));
        const best = Object.entries(tally).sort((a, b) => b[1] - a[1])[0];
        if (best) out[side] = best[0];
      });
      return out;
    }
    check.addEventListener('click', () => {
      kit.sound.unlock();
      keyLayer.innerHTML = ['left', 'right'].map(side => handG(side, `<path class="sign-key-fill ${side}" d="${outlineOf(side)}"/>`)).join('');
      kit.sound.tap();
      kit.log({ event: 'sign-check', colors: colors() });
    });
    const observer = KM.watchSize(scene, layout);
    layout();
    build(false);
    return {
      setAmount() {},
      again: () => build(true),
      action(id) {
        kit.sound.unlock();
        if (id === 'trace' && !sign.traced) {
          sign.traced = true;
          saveSign(sign);
          drawOutlines(true);
          setTimeout(() => handLayer.classList.add('lifted'), 3300 / kit.drawPace());
          kit.log({ event: 'trace-around' });
        }
        if (id === 'write' && sign.traced) {
          sign.written = true;
          saveSign(sign);
          drawWords(true);
          kit.log({ event: 'write' });
        }
      },
      destroy() { drawingApi?.destroy?.(); observer.disconnect(); scene.remove(); },
      colors,
      get sign() { return JSON.parse(JSON.stringify(sign)); },
      screen(x, y) { const p = new DOMPoint(x, y).matrixTransform(svg.getScreenCTM()); return { x: p.x, y: p.y }; },
    };
  };
})();

/* Week 5: Sorting and Classifying (Lessons 5.1 to 5.4). */
(() => {
  const R = KM.registry;
  const A = () => KMArtU2;

  // --- 5.1a Ten-Frame Flash: the 3.3a screen, 9 first ---
  R['5.1a'] = {
    amounts: { label: 'Blocks', min: 0, max: 10, sequence: KM.guideOrder(9, [5, 6, 7, 8, 10], 51) },
    settings: [KM.peekSetting],
    actions: [{ id: 'peek', label: 'Peek' }],
    mount: (stage, kit, { settings }) => KM.flash(stage, kit, { settings, draw: KM.tenFlash, className: 'flash wide-flash' }),
  };

  // --- The art supplies (5.1b, 5.1c) and the spoons (5.2b, 5.2c) ---
  const typeNames = { marker: 'marker', crayon: 'crayon', pencil: 'colored pencil' };
  const supply = (type, color) => ({
    id: `${color}-${type}`, type, color, label: `${color} ${typeNames[type]}`,
    html: A().utensil(type, color), box: [240, 60], w: 2.4, h: 0.6,
  });
  const supplies = () => [
    supply('marker', 'red'), supply('marker', 'yellow'), supply('marker', 'blue'),
    supply('crayon', 'red'), supply('crayon', 'yellow'), supply('crayon', 'blue'),
    supply('pencil', 'red'), supply('pencil', 'blue'),
  ];
  const SPOONS = {
    ladle: { label: 'metal ladle', size: 'large', material: 'metal', use: 'serving' },
    serving: { label: 'metal serving spoon', size: 'large', material: 'metal', use: 'serving' },
    slotted: { label: 'plastic slotted spoon', size: 'large', material: 'plastic', use: 'serving' },
    wooden: { label: 'wooden spoon', size: 'large', material: 'wood', use: 'cooking' },
    wooden2: { label: 'wooden spoon', size: 'large', material: 'wood', use: 'cooking' },
    measuring: { label: 'measuring spoons', size: 'small', material: 'metal', use: 'cooking' },
    teaspoon: { label: 'teaspoon', size: 'small', material: 'metal', use: 'eating' },
    soup: { label: 'soup spoon', size: 'small', material: 'metal', use: 'eating' },
    baby: { label: 'plastic baby spoon', size: 'small', material: 'plastic', use: 'eating' },
  };
  const spoon = kind => ({ id: kind, kind, ...SPOONS[kind], html: A().spoon(kind), box: [100, 300], w: 1, h: 3 });

  R['5.1b'] = {
    settings: [{ id: 'sort', label: 'Sort by', choices: [['color', 'Color'], ['type', 'Type']], value: 'color' }],
    actions: [{ id: 'mix', label: 'Mix up' }],
    mount(stage, kit, { settings }) {
      KMArt.install();
      return KM.sortMat(stage, kit, {
        things: supplies(), className: 'supplies',
        sort: settings.sort || 'color',
        sorts: { color: { spots: 3, by: t => t.color, clear: true }, type: { spots: 3, by: t => t.type, clear: true } },
      });
    },
  };

  R['5.2b'] = {
    settings: [{ id: 'sort', label: 'Sort by', choices: [['size', 'Size'], ['material', 'Material'], ['use', 'Use']], value: 'size' }],
    actions: [{ id: 'mix', label: 'Mix up' }],
    mount(stage, kit, { settings }) {
      KMArt.install();
      return KM.sortMat(stage, kit, {
        things: Object.keys(SPOONS).map(spoon), className: 'spoons',
        sort: settings.sort || 'size',
        sorts: {
          size: { spots: 2, extra: true, by: t => t.size },
          material: { spots: 3, by: t => t.material, clear: true },
          use: { spots: 3, by: t => t.use },
        },
      });
    },
  };

  // --- 5.1c and 5.2c Which One Doesn't Belong? ---
  const oddPart = rounds => ({
    amounts: { label: 'Round', min: 0, max: rounds().length - 1, sequence: rounds().map((_, i) => i), names: rounds().map((_, i) => `Round ${i + 1}`) },
    mount(stage, kit) {
      KMArt.install();
      const upright = rounds().map(r => ({ ...r, things: r.things.map(t => ({ ...t, upright: t.w > t.h * 2 })) }));
      return KM.oddOne(stage, kit, { rounds: upright, className: 'odd-supplies' });
    },
  });
  R['5.1c'] = oddPart(() => [
    { things: [supply('marker', 'blue'), supply('pencil', 'blue'), supply('crayon', 'yellow'), supply('crayon', 'blue')], odd: 2 },
    { things: [supply('marker', 'red'), supply('marker', 'blue'), supply('crayon', 'blue'), supply('marker', 'yellow')], odd: 2 },
  ]);
  R['5.2c'] = oddPart(() => [
    { things: ['teaspoon', 'wooden', 'ladle', 'serving'].map(spoon), odd: 1 },
    { things: ['wooden', 'ladle', 'baby', 'wooden2'].map(spoon), odd: 2 },
  ]);

  // --- 5.2a Name Written Numerals ---
  // The picker stays hidden (the adult names any number), but Next round sets the found card aside.
  R['5.2a'] = {
    amounts: { label: 'Round', values: [1], sequence: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11] },
    mount: (stage, kit) => KM.nameCards(stage, kit),
  };

  // --- 5.3a Make 10 Memory: the 4.4b game ---
  R['5.3a'] = R['4.4b'];

  // --- 5.3b Sort Straight and Curved Lines ---
  // The six cards' lines, on a 200 by 140 index card: straight, curved, straight, straight, curved, curved.
  const CARD_LINES = [
    { kind: 'straight', d: 'M42 34 L160 108' },
    { kind: 'curved', d: 'M78 22 Q168 70 78 118' },
    { kind: 'straight', d: 'M28 80 L172 64' },
    { kind: 'straight', d: 'M86 18 L116 122' },
    { kind: 'curved', d: 'M34 104 C66 14 134 128 166 36' },
    { kind: 'curved', d: 'M80 124 C76 78 74 32 110 28 C142 25 150 50 140 68' },
  ];
  const cardFace = d => `<rect x="2" y="2" width="196" height="136" rx="6" fill="#fffdf6"/>
    <path d="M2 30 H198" stroke="#d98f8f" stroke-opacity="0.5" stroke-width="1.5"/>
    ${[52, 74, 96, 118].map(y => `<path d="M2 ${y} H198" stroke="#9fb7cf" stroke-opacity="0.35" stroke-width="1"/>`).join('')}
    ${d ? `<path class="card-line" d="${d}"/>` : ''}`;
  const lineThings = () => CARD_LINES.map((line, i) => ({
    id: `card${i + 1}`, kind: line.kind, label: `${line.kind} line card`, box: [200, 140], w: 2, h: 1.4, html: cardFace(line.d),
  }));

  function linesPart(stage, kit) {
    const holder = KM.makeScene(stage, 'lines-sort');
    let phase = 'rope';
    let sorter = null;
    let drawn = 0;
    let scene = null;
    let cleanup = () => {};

    // A light along a path while her finger moves near it. paths: [{ path (SVG path), svg }].
    function lightFollower(svg, getPaths) {
      const layer = document.createElementNS(KM.SVG, 'g');
      layer.setAttribute('class', 'follow-light');
      svg.append(layer);
      let timer = null;
      const light = (event, captured) => {
        const point = new DOMPoint(event.clientX, event.clientY).matrixTransform(svg.getScreenCTM().inverse());
        getPaths().forEach(path => {
          const len = path.getTotalLength();
          for (let s = 0; s <= len; s += 6) {
            const q = path.getPointAtLength(s);
            if (Math.hypot(q.x - point.x, q.y - point.y) < (path.dataset.reach || 22)) {
              const m = path.getCTM ? null : null;
              void m;
              const dot = document.createElementNS(KM.SVG, 'circle');
              const p2 = new DOMPoint(q.x, q.y).matrixTransform(svg.getCTM().inverse().multiply(path.getCTM()));
              dot.setAttribute('cx', p2.x);
              dot.setAttribute('cy', p2.y);
              dot.setAttribute('r', path.dataset.glow || 9);
              dot.setAttribute('class', 'light-dot');
              layer.append(dot);
            }
          }
        });
        if (captured && layer.childElementCount) kit.log({ event: 'lit', n: layer.childElementCount });
      };
      return {
        layer,
        start(event) { clearTimeout(timer); layer.classList.remove('fading'); layer.replaceChildren(); light(event, true); },
        move(event) { light(event); },
        end() {
          kit.log({ event: 'traced-line', lit: layer.childElementCount });
          layer.classList.add('fading');
          timer = setTimeout(() => { layer.replaceChildren(); layer.classList.remove('fading'); }, 1400);
        },
      };
    }

    // The straw and the yarn. The yarn is a soft rope: pressing on it for a moment picks it up, and
    // dragging then bends it there. A finger that just runs along either one lights it.
    function rope() {
      scene = KM.makeScene(holder, 'rope-view');
      const svg = document.createElementNS(KM.SVG, 'svg');
      svg.setAttribute('class', 'rope-svg');
      svg.setAttribute('viewBox', '0 0 1000 700');
      svg.innerHTML = `<rect class="felt" x="0" y="0" width="1000" height="700" rx="26"/>
        <g class="straw"><rect x="150" y="180" width="700" height="34" rx="17" fill="#e9eef2" stroke="#9fb1bf" stroke-width="2"/>
        ${Array.from({ length: 12 }, (_, i) => `<path d="M${190 + i * 56} 180 l26 34" stroke="#7fa3b8" stroke-width="7" stroke-opacity="0.65"/>`).join('')}
        <rect x="150" y="186" width="700" height="6" rx="3" fill="#fff" fill-opacity="0.6"/>
        <path class="trace-path" data-reach="34" data-glow="13" d="M160 197 L840 197" stroke="none" fill="none"/></g>
        <path class="yarn-shadow"/><path class="yarn"/><path class="yarn-hi"/>`;
      scene.append(svg);
      const N = 36;
      let pts = Array.from({ length: N }, (_, i) => [160 + i * 680 / (N - 1), 470 + Math.sin(i / (N - 1) * Math.PI * 1.6) * 34]);
      const yarnD = () => {
        let s = `M${pts[0][0]} ${pts[0][1]}`;
        for (let i = 1; i < pts.length - 1; i += 1) s += ` Q${pts[i][0]} ${pts[i][1]} ${(pts[i][0] + pts[i + 1][0]) / 2} ${(pts[i][1] + pts[i + 1][1]) / 2}`;
        return s + ` L${pts[N - 1][0]} ${pts[N - 1][1]}`;
      };
      const draw = () => {
        const d = yarnD();
        svg.querySelector('.yarn').setAttribute('d', d);
        svg.querySelector('.yarn-hi').setAttribute('d', d);
        svg.querySelector('.yarn-shadow').setAttribute('d', d);
      };
      draw();
      const yarnPath = svg.querySelector('.yarn');
      yarnPath.dataset.reach = 30;
      yarnPath.dataset.glow = 10;
      const follower = lightFollower(svg, () => [svg.querySelector('.straw .trace-path'), yarnPath]);
      const local = e => { const p = new DOMPoint(e.clientX, e.clientY).matrixTransform(svg.getScreenCTM().inverse()); return [p.x, p.y]; };
      // Keep the rope's length: each piece pulled back toward the one before it.
      const seg = 680 / (N - 1);
      function relax(from) {
        for (let k = 0; k < 3; k += 1) {
          for (let i = from + 1; i < N; i += 1) {
            const [ax, ay] = pts[i - 1], [bx, by] = pts[i];
            const d = Math.hypot(bx - ax, by - ay) || 1;
            pts[i] = [ax + (bx - ax) * seg / d, ay + (by - ay) * seg / d];
          }
          for (let i = from - 1; i >= 0; i -= 1) {
            const [ax, ay] = pts[i + 1], [bx, by] = pts[i];
            const d = Math.hypot(bx - ax, by - ay) || 1;
            pts[i] = [ax + (bx - ax) * seg / d, ay + (by - ay) * seg / d];
          }
        }
        pts = pts.map(([x, y]) => [Math.min(980, Math.max(20, x)), Math.min(680, Math.max(260, y))]);
      }
      let mode = null;
      let held = null;
      let holdTimer = null;
      let start = null;
      svg.addEventListener('pointerdown', event => {
        event.preventDefault();
        kit.sound.unlock();
        try { svg.setPointerCapture(event.pointerId); } catch { /* Synthetic pointers. */ }
        start = local(event);
        const near = pts.map((p, i) => ({ i, d: Math.hypot(p[0] - start[0], p[1] - start[1]) })).sort((a, b) => a.d - b.d)[0];
        mode = 'trace';
        follower.start(event);
        if (near.d < 34) {
          holdTimer = setTimeout(() => {
            mode = 'bend';
            held = near.i;
            follower.layer.replaceChildren();
            svg.classList.add('holding');
            kit.log({ event: 'yarn-held', at: held });
          }, 450);
        }
      });
      svg.addEventListener('pointermove', event => {
        if (!mode) return;
        const p = local(event);
        if (mode === 'trace') {
          if (Math.hypot(p[0] - start[0], p[1] - start[1]) > 10) clearTimeout(holdTimer);
          follower.move(event);
        } else {
          pts[held] = p;
          relax(held);
          draw();
        }
      });
      const up = () => {
        if (!mode) return;
        clearTimeout(holdTimer);
        if (mode === 'trace') follower.end();
        else kit.log({ event: 'yarn-bent', points: pts.map(q => q.map(Math.round)) });
        svg.classList.remove('holding');
        mode = null;
      };
      svg.addEventListener('pointerup', up);
      svg.addEventListener('pointercancel', up);
      const layout = () => {
        const W = holder.clientWidth, H = holder.clientHeight;
        const w = Math.min(W, H * 1000 / 700);
        Object.assign(svg.style, { width: w + 'px', height: w * 0.7 + 'px', left: (W - w) / 2 + 'px', top: (H - w * 0.7) / 2 + 'px' });
      };
      const observer = KM.watchSize(holder, layout);
      layout();
      cleanup = () => { clearTimeout(holdTimer); observer.disconnect(); scene.remove(); };
      return { bend(points) { pts = points.map(p => p.slice()); draw(); } };
    }

    // The six index cards in a row; Draw draws the next card's line slowly.
    function cards() {
      scene = KM.makeScene(holder, 'card-lines');
      const svgs = CARD_LINES.map((line, i) => {
        const card = document.createElement('div');
        card.className = 'index-card-face line-card';
        card.dataset.card = i + 1;
        card.innerHTML = `<svg viewBox="0 0 200 140" aria-label="index card">${cardFace('')}</svg>`;
        scene.append(card);
        const svg = card.querySelector('svg');
        const follower = lightFollower(svg, () => [...svg.querySelectorAll('.card-line')]);
        svg.addEventListener('pointerdown', e => { e.preventDefault(); try { svg.setPointerCapture(e.pointerId); } catch { /* */ } follower.start(e); svg.dataset.down = '1'; });
        svg.addEventListener('pointermove', e => { if (svg.dataset.down) follower.move(e); });
        const up = () => { if (svg.dataset.down) { delete svg.dataset.down; follower.end(); } };
        svg.addEventListener('pointerup', up);
        svg.addEventListener('pointercancel', up);
        return svg;
      });
      const layout = () => {
        const W = holder.clientWidth, H = holder.clientHeight;
        const cols = W / H > 1.6 ? 6 : 3;
        const grid = KM.cardGrid(6, { x: 0, y: 0, w: W, h: H * 0.9 }, { cols, ratio: 0.7, gap: 0.14 });
        scene.querySelectorAll('.line-card').forEach((card, i) => KM.fit(card, grid[i]));
      };
      const observer = KM.watchSize(holder, layout);
      layout();
      cleanup = () => { observer.disconnect(); scene.remove(); };
      return {
        draw(i, animate = true) {
          const path = document.createElementNS(KM.SVG, 'path');
          path.setAttribute('class', 'card-line');
          path.setAttribute('d', CARD_LINES[i].d);
          path.dataset.reach = 22;
          svgs[i].insertBefore(path, svgs[i].querySelector('.follow-light'));
          if (!animate) return;
          const len = path.getTotalLength();
          path.style.strokeDasharray = `${len} ${len}`;
          path.animate([{ strokeDashoffset: len }, { strokeDashoffset: 0 }], { duration: 1600 / kit.drawPace(), easing: 'ease-in-out' })
            .finished.then(() => { path.style.strokeDasharray = ''; }).catch(() => {});
        },
      };
    }

    function show(next) {
      cleanup();
      sorter?.destroy();
      sorter = null;
      phase = next;
      holder.dataset.phase = phase;
      if (phase === 'rope') { drawn = 0; view = rope(); }
      if (phase === 'cards') { view = cards(); for (let i = 0; i < drawn; i += 1) view.draw(i, false); }
      if (phase === 'sort') {
        cleanup = () => {};
        sorter = KM.sortMat(holder, kit, { things: lineThings(), className: 'line-cards', sort: 'lines', sorts: { lines: { spots: 2, by: t => t.kind, clear: true } } });
        holder.kmZones = holder.querySelector('.sort-mat').kmZones;
      }
      kit.log({ event: 'phase', phase });
    }
    let view = null;
    show('rope');
    return {
      setAmount() {},
      again() { show('rope'); },
      action(id) {
        if (id === 'draw') {
          if (phase !== 'cards') { drawn = 0; show('cards'); }
          if (drawn < CARD_LINES.length) {
            view.draw(drawn);
            kit.sound.tap();
            kit.log({ event: 'drew', card: drawn + 1, kind: CARD_LINES[drawn].kind });
            drawn += 1;
          }
        }
        if (id === 'mix') {
          if (phase === 'sort') sorter.again(); else show('sort');
        }
      },
      destroy() { cleanup(); sorter?.destroy(); holder.remove(); },
      get phase() { return phase; },
      get sorter() { return sorter; },
      get drawn() { return drawn; },
      get rope() { return phase === 'rope' ? view : null; },
    };
  }
  R['5.3b'] = {
    actions: [{ id: 'draw', label: 'Draw' }, { id: 'mix', label: 'Mix up' }],
    mount: linesPart,
  };

  // --- The shape hunts (5.3c, 5.4c; Week 6 adds triangles, rectangles and squares) ---
  R['5.3c'] = KM.huntPart('lines');
  R['5.4c'] = KM.huntPart('circle');

  // --- 5.4a How Many Cents? 7¢ first, then 0¢ to 10¢ in random order ---
  R['5.4a'] = {
    amounts: { label: 'Cents', min: 0, max: 10, sequence: KM.guideOrder(7, [0, 1, 2, 3, 4, 5, 6, 8, 9, 10], 54), names: Array.from({ length: 11 }, (_, i) => `${i}¢`) },
    mount: (stage, kit) => KM.coinRow(stage, kit),
  };

  // --- 5.4b Identify and Trace Circles ---
  R['5.4b'] = {
    settings: [{ id: 'show', label: 'Show', choices: [['lids', 'Lids'], ['paper', 'Paper']], value: 'lids' }],
    mount(stage, kit, { settings }) { KMArt.install(); return KM.lidsPaper(stage, kit, { settings }); },
  };

  // --- Workbook pages 17 to 20 ---
  R['5.1d'] = KMPage.definition(17, '5.1');
  R['5.2d'] = KMPage.definition(18, '5.2');
  R['5.3d'] = KMPage.definition(19, '5.3');
  R['5.4d'] = KMPage.definition(20, '5.4');
})();

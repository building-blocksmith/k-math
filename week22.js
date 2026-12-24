/* Week 22, Weight and Capacity: Lessons 22.1 to 22.4. The warm-ups are earlier units' screens: Touch the Shape
   (22.1a, 9.3a's row, with hands she can drag), What's the Missing Number? with cards 11 to 20 (22.2a, 6.3a's
   KM.cardRow), the Ten-Frame Flash on two frames (22.3a, KM.flash with KM.doubleTenFlash) and Ordinal Numbers
   (22.4a, KM.toyLine with blocks). */
(() => {
  const R = KM.registry;
  const M = KMMeasure;
  const n = v => +(+v).toFixed(1);
  const el = KMTrace.el;

  // 22.1a Touch the Shape: the Guide's two directions, then five more, each a block and a hand, never the same
  // pair twice in a row. She drags the named drawn hand onto the block (or touches it).
  const KINDS = ['square', 'triangle', 'hexagon', 'blue', 'tan', 'trapezoid'];
  KM.touchDirections = (first, more, seed) => {
    const rand = KM.seeded(seed), list = first.slice();
    while (list.length < first.length + more) {
      const next = [KINDS[Math.floor(rand() * KINDS.length)], rand() < 0.5 ? 'left' : 'right'];
      const last = list[list.length - 1];
      if (next[0] !== last[0] || next[1] !== last[1]) list.push(next);
    }
    return list;
  };
  R['22.1a'] = KM.touchShapePart(KM.touchDirections([['hexagon', 'left'], ['square', 'right']], 5, 221), { drag: true });

  // 22.4a Ordinal Numbers: five maple blocks in a line; a tap lifts one; Check shows 1 to 5 faintly under them.
  const blockHtml = '<image href="maple-cube.png?v=1" x="8" y="8" width="104" height="104"/>';
  // 22.2a What's the Missing Number?: 6.3a's row with cards 11 to 20.
  R['22.2a'] = {
    actions: [{ id: 'turn', label: 'Turn over' }],
    mount: (stage, kit) => KM.cardRow(stage, kit, { values: [11, 12, 13, 14, 15, 16, 17, 18, 19, 20], turnOver: true, seed: 222 }),
  };

  // Two one-row ten-frames, one above the other: blocks fill the top frame from the left, then the bottom.
  // Check rings each frame's blocks with how many, the top frame's number beside it.
  KM.doubleTenFlash = function doubleTenFlash(n, holder) {
    const w = holder.clientWidth, h = holder.clientHeight;
    const cell = Math.min(w / 10.6, h / 2.9);
    const fh = cell * 1.24, gap = cell * 0.36;
    const y0 = (h - fh * 2 - gap) / 2;
    const groups = [0, 1].map(f => {
      const frame = KM.tenFrame();
      holder.append(frame);
      frame.style.setProperty('--cell', cell + 'px');
      KM.placeFrame(frame, { x: 0, y: y0 + f * (fh + gap), w, h: fh });
      const k = Math.max(0, Math.min(10, n - f * 10));
      const els = [...frame.querySelectorAll('.cell')].slice(0, k).map(c => {
        const block = KM.block('maple', 'block');
        c.append(block);
        return block;
      });
      return els.length ? { els, n: els.length, tone: f, side: f === 0 } : null;
    }).filter(Boolean);
    return () => groups;
  };

  // 22.3a Ten-Frame Flash: the Guide's order, 15, 18, 12, 19, 13, 11, 15 and 20. Fifteen comes twice, so the
  // part keeps its own place in the order for Next round.
  const FLASH = [15, 18, 12, 19, 13, 11, 15, 20];
  R['22.3a'] = {
    amounts: { label: 'Blocks', min: 11, max: 20, sequence: FLASH },
    settings: [{ ...KM.peekSetting, key: undefined, value: 2000 }], // Its own 2 s, not the shared Peek length.
    actions: [{ id: 'peek', label: 'Peek' }],
    mount(stage, kit, { settings }) {
      const f = KM.flash(stage, kit, { settings, draw: KM.doubleTenFlash, className: 'flash wide-flash double-flash' });
      let at = 0, now = null;
      return {
        setAmount(v) {
          if (v === now) return;
          now = v;
          if (FLASH[at] !== v && FLASH.includes(v)) at = FLASH.indexOf(v);
          f.setAmount(v);
        },
        nextRound() {
          at = (at + 1) % FLASH.length;
          now = FLASH[at];
          f.setAmount(now);
          window.K.setAmount(now);
        },
        again: f.again,
        action: f.action,
        setting: f.setting,
        destroy: f.destroy,
        get at() { return at; },
      };
    },
  };

  R['22.4a'] = {
    mount: (stage, kit) => KM.toyLine(stage, kit, { check: 'numbers', className: 'block-line', toys: [1, 2, 3, 4, 5].map(i => ({ id: `block${i}`, label: 'maple block', html: blockHtml })) }),
  };

  R['22.1c'] = KMPage.definition(85, '22.1');
  R['22.2d'] = KMPage.definition(86, '22.2');
  R['22.3c'] = KMPage.definition(87, '22.3');
  R['22.4c'] = KMPage.definition(88, '22.4');

  // A pair-round helper: Next round walks the pairs; the picker stays hidden (one value).
  const rounds = count => ({ label: 'Pair', values: [0], sequence: Array.from({ length: count }, (_, i) => i) });

  // --- Weighing: things dragged into open hands ---
  // things: [{ g, weight, home() }]; hands: from KMMeasure.hands. A thing in a hand rides in its seat.
  function weighing(d, kit, layer, hands, things, { onChange = () => {} } = {}) {
    function seat(thing, hand) {
      if (thing.hand) {
        const old = thing.hand;
        thing.hand = null;
        old.hold(things.filter(t => t.hand === old).reduce((s, t) => s + t.weight, 0));
      }
      if (hand) {
        // One thing in each hand: another one already there goes home.
        things.filter(t => t.hand === hand).forEach(t => { t.hand = null; layer.append(t.g); t.home(); });
        thing.hand = hand;
        hand.seat.append(thing.g);
        thing.g.setAttribute('transform', `translate(${n(thing.seatX ?? -20)} -4)`);
        hand.hold(thing.weight);
      } else {
        layer.append(thing.g);
        thing.home();
      }
      kit.sound.tap();
      kit.log({ event: 'weigh', thing: thing.name, hand: hand ? hands.indexOf(hand) : null, weights: hands.map(h => h.weight) });
      onChange();
    }
    things.forEach(thing => {
      d.drag(thing.g, {
        start(p) {
          thing.from = thing.hand;
          if (thing.hand) {
            const hand = thing.hand;
            thing.hand = null;
            hand.hold(0);
          }
          layer.append(thing.g);
          thing.g.setAttribute('transform', `translate(${n(p.x)} ${n(p.y)})`);
        },
        move(p) { thing.g.setAttribute('transform', `translate(${n(p.x)} ${n(p.y)})`); },
        drop(p) {
          const near = hands.map(h => ({ h, dist: Math.hypot(h.palm().x - p.x, h.palm().y - p.y) })).sort((a, b) => a.dist - b.dist)[0];
          seat(thing, near && near.dist < 170 ? near.h : null);
        },
        tap() {},
      });
    });
    return { seat, reset() { things.forEach(t => { if (t.hand) seat(t, null); }); } };
  }

  // --- 22.1b Compare Weights: five books, two at a time ---
  const BOOKS = [
    { name: 'picture book', h: 10, w: 10, t: 0.4, lb: 0.5, color: '#e58f6e', trim: '#f6d27a' },
    { name: 'paperback', h: 7, w: 4.2, t: 1, lb: 0.6, color: '#7fa7d8', trim: '#fbf7ee' },
    { name: 'hardcover novel', h: 9.5, w: 6.5, t: 1.3, lb: 1.3, color: '#7a5a8c', trim: '#e8d6a0' },
    { name: 'cookbook', h: 10, w: 8, t: 1.2, lb: 2.5, color: '#8fb07a', trim: '#fbf7ee' },
    { name: 'textbook', h: 11, w: 8.5, t: 1.8, lb: 4, color: '#c4553d', trim: '#f0e2c4' },
  ];
  const PAIRS = [[0, 4], [1, 3], [2, 4], [0, 1], [2, 1]];
  // A book's front cover (w by h inches at k), standing on (0, 0), centered.
  function cover(book, k) {
    const w = book.w * k, h = book.h * k;
    return `<rect x="${n(-w / 2 + 4)}" y="${n(-h + 4)}" width="${n(w)}" height="${n(h)}" rx="4" fill="#5a432d" opacity="0.15"/>
      <rect x="${n(-w / 2)}" y="${n(-h)}" width="${n(w)}" height="${n(h)}" rx="4" fill="${book.color}" stroke="#4a4038" stroke-width="2.5"/>
      <rect x="${n(-w / 2)}" y="${n(-h)}" width="${n(Math.max(6, w * 0.06))}" height="${n(h)}" fill="#000" opacity="0.12"/>
      <rect x="${n(-w * 0.32)}" y="${n(-h * 0.84)}" width="${n(w * 0.64)}" height="${n(h * 0.2)}" rx="3" fill="${book.trim}"/>
      <circle cx="0" cy="${n(-h * 0.42)}" r="${n(Math.min(w, h) * 0.16)}" fill="${book.trim}" opacity="0.8"/>`;
  }
  // A book's spine, lying flat: its height across, its thickness up, standing on (0, 0), centered.
  function spine(book, k) {
    const w = book.h * k, h = book.t * k;
    return `<rect x="${n(-w / 2)}" y="${n(-h)}" width="${n(w)}" height="${n(h)}" rx="3" fill="${book.color}" stroke="#4a4038" stroke-width="2.5"/>
      <path d="M${n(-w / 2 + w * 0.1)} ${n(-h)} V0 M${n(w / 2 - w * 0.1)} ${n(-h)} V0" stroke="${book.trim}" stroke-width="${n(Math.max(2, k * 0.12))}"/>`;
  }
  // A book lying flat seen from the front: its width across, its thickness up, standing on (0, 0), centered.
  function slab(book, k) {
    const w = book.w * k, h = Math.max(6, book.t * k);
    return `<rect x="${n(-w / 2)}" y="${n(-h)}" width="${n(w)}" height="${n(h)}" rx="2" fill="${book.color}" stroke="#4a4038" stroke-width="2.5"/>
      <rect x="${n(-w / 2 + 3)}" y="${n(-h * 0.7)}" width="${n(w - 6)}" height="${n(h * 0.4)}" fill="#fbf7ee"/>`;
  }

  // The compare scene, for 22.1b (books) and 22.3b (containers). items: the things, each { name, draws },
  // views: { id: (pair, layer) → nodes } and greater: { id: (a, b) → [ids of the greater one(s)] }.
  R['22.1b'] = {
    amounts: rounds(PAIRS.length),
    settings: [{ id: 'compare', label: 'Compare', choices: [['height', 'Height'], ['thickness', 'Thickness'], ['width', 'Width'], ['weight', 'Weight']], value: 'height' }],
    mount(stage, kit, { settings }) {
      M.install();
      const d = KM.drawn(stage, kit, { className: 'compare-books', buttons: [KM.checkButton()] });
      const [checkButton] = d.row.children;
      const W = 1000, H = 760, k = 34;
      d.size(W, H);
      const bg = d.g('');
      bg.innerHTML = `<rect x="0" y="0" width="${W}" height="${H}" rx="22" fill="#f3ead9"/>
        <rect x="0" y="140" width="${W}" height="16" fill="#a77b52"/><rect x="0" y="${H - 50}" width="${W}" height="50" rx="0" fill="url(#mz-table)"/>`;
      // The shelf: all five books, spines out. A tap puts one in the pair, in place of the older one.
      const shelf = d.g('book-shelf');
      const view = d.g('compare-view');
      let pair = PAIRS[0].slice();
      let newest = 1;
      let mode = settings.compare || 'height';
      let first = true;
      const nodes = {};
      function drawShelf() {
        shelf.replaceChildren();
        BOOKS.forEach((book, i) => {
          const g = d.g(`shelf-book${pair.includes(i) ? ' chosen' : ''}`, shelf);
          g.setAttribute('aria-label', book.name);
          const w = book.t * 12 + 14, h = book.h * 11;
          const x = 240 + i * 110;
          g.innerHTML = `<rect x="${n(x - w / 2)}" y="${n(140 - h)}" width="${n(w)}" height="${n(h)}" rx="3" fill="${book.color}" stroke="#4a4038" stroke-width="2"/>
            <rect x="${n(x - w / 2)}" y="${n(140 - h * 0.8)}" width="${n(w)}" height="${n(h * 0.1)}" fill="${book.trim}"/>`;
          d.drag(g, { tap: () => choose(i), start() {}, move() {}, drop() {} });
        });
      }
      function choose(i) {
        if (pair.includes(i)) return;
        pair[1 - newest] = i;
        newest = 1 - newest;
        kit.sound.tap();
        kit.log({ event: 'pair', pair: pair.map(j => BOOKS[j].name) });
        render();
      }
      let weigh = null;
      function render() {
        KM.clearReveal(d.scene);
        view.replaceChildren();
        drawShelf();
        const floor = H - 50;
        const [a, b] = pair.map(i => BOOKS[i]);
        Object.keys(nodes).forEach(key => delete nodes[key]);
        if (mode === 'height') {
          [a, b].forEach((book, j) => {
            const g = d.g('book', view);
            g.setAttribute('aria-label', book.name);
            g.setAttribute('transform', `translate(${j ? 690 : 310} ${floor})`);
            g.innerHTML = cover(book, k);
            nodes[pair[j]] = g;
          });
        } else if (mode === 'thickness') {
          let y = floor;
          [a, b].forEach((book, j) => {
            const g = d.g('book', view);
            g.setAttribute('aria-label', book.name);
            g.setAttribute('transform', `translate(500 ${n(y)})`);
            g.innerHTML = spine(book, k * 1.4);
            y -= book.t * k * 1.4;
            nodes[pair[j]] = g;
          });
        } else if (mode === 'width') {
          const order = a.w >= b.w ? [0, 1] : [1, 0];
          order.forEach((j, depth) => {
            const book = [a, b][j];
            const g = d.g('book', view);
            g.setAttribute('aria-label', book.name);
            g.setAttribute('transform', `translate(${depth ? 500 : 500} ${floor - (depth ? 0 : 14)})`);
            g.innerHTML = cover(book, k);
            nodes[pair[j]] = g;
          });
        } else {
          const hands = [M.hands(d, view, { x: 290, y: 430, side: 1, scale: 1.25, label: 'left hand' }), M.hands(d, view, { x: 710, y: 430, side: -1, scale: 1.25, label: 'right hand' })];
          const things = [a, b].map((book, j) => {
            const g = d.g('weigh-thing book', view);
            g.setAttribute('aria-label', book.name);
            const kk = k * 0.62;
            g.innerHTML = `<rect x="${n(-book.w * kk / 2 - 10)}" y="${n(-book.t * kk - 14)}" width="${n(book.w * kk + 20)}" height="${n(book.t * kk + 22)}" fill="transparent"/>${slab(book, kk)}`;
            const thing = { g, name: book.name, weight: book.lb, home: () => g.setAttribute('transform', `translate(${j ? 690 : 310} ${floor})`), seatX: 0 };
            thing.home();
            nodes[pair[j]] = g;
            return thing;
          });
          weigh = weighing(d, kit, view, hands, things);
          weigh.hands = hands;
        }
        kit.log({ event: 'compare', view: mode, pair: pair.map(i => BOOKS[i].name) });
      }
      const size = { height: b => b.h, thickness: b => b.t, width: b => b.w, weight: b => b.lb };
      checkButton.addEventListener('click', () => {
        kit.sound.unlock();
        KM.clearReveal(d.scene);
        const [i, j] = pair;
        const va = size[mode](BOOKS[i]), vb = size[mode](BOOKS[j]);
        const same = Math.abs(va - vb) < (mode === 'weight' ? 0.15 : 0.15);
        const ring = same ? [i, j] : [va > vb ? i : j];
        KM.reveal(d.scene, ring.map((id, index) => ({ els: [nodes[id]], n: null, tone: index })), kit);
        kit.sound.tap();
        kit.log({ event: 'check', view: mode, greater: ring.map(id => BOOKS[id].name) });
      });
      d.fit();
      render();
      return {
        setAmount(value) {
          pair = PAIRS[value].slice();
          newest = 1;
          if (!first && mode !== 'height') window.K.setSetting('compare', 'height');
          first = false;
          render();
        },
        setting(id, value) { if (id === 'compare') { mode = value; render(); } },
        again() { render(); },
        destroy() { d.destroy(); },
        get pair() { return pair.map(i => BOOKS[i].name); },
        get mode() { return mode; }, get weigh() { return weigh; }, nodes,
      };
    },
  };

  // --- A 1-pound box of pasta ---
  function pasta(s = 1) {
    return `<g transform="scale(${n(s)})"><rect x="-34" y="-50" width="68" height="50" rx="3" fill="#3d6fc0" stroke="#4a4038" stroke-width="2.5"/>
      <rect x="-26" y="-40" width="52" height="22" rx="10" fill="#fbf7ee"/>
      <path d="M-16 -30 q4 -6 8 0 t8 0 t8 0 t8 0" stroke="#e8b93c" stroke-width="3" fill="none"/>
      <rect x="-34" y="-12" width="68" height="6" fill="#e8b93c"/></g>`;
  }
  // A bathroom scale with a window showing a number.
  function bathScale(num) {
    return `<rect x="-90" y="-26" width="180" height="26" rx="10" fill="#e9e4dc" stroke="#4a4038" stroke-width="2.5"/>
      <rect x="-30" y="-22" width="60" height="18" rx="4" fill="#fbf7ee" stroke="#8f877c" stroke-width="1.5"/>
      <text x="0" y="-8" text-anchor="middle" font-family="${KMArt.ROUND}" font-weight="700" font-size="15" fill="#3f3529">${num}</text>`;
  }

  // --- 22.2b Introduce Pounds: a pound of pasta in an open hand; Her weight shows the drawn girl ---
  R['22.2b'] = {
    actions: [{ id: 'weight', label: 'Her weight' }],
    mount(stage, kit) {
      M.install();
      const d = KM.drawn(stage, kit, { className: 'pounds' });
      const W = 1000, H = 720;
      d.size(W, H);
      d.g('').innerHTML = `<rect x="0" y="0" width="${W}" height="${H}" rx="22" fill="#f3ead9"/><rect x="0" y="${H - 70}" width="${W}" height="70" fill="url(#mz-table)"/>`;
      const handView = d.g('hand-view');
      const girlView = d.g('girl-view');
      const hand = M.hands(d, handView, { x: 470, y: 380, side: 1, scale: 1.7, label: 'open hand' });
      const box = d.g('weigh-thing pasta', handView);
      box.setAttribute('aria-label', 'box of pasta, one pound');
      box.innerHTML = `<rect x="-50" y="-70" width="100" height="80" fill="transparent"/>${pasta(1.3)}`;
      const thing = { g: box, name: 'pasta', weight: 1, home: () => box.setAttribute('transform', `translate(800 ${H - 70})`), seatX: -10 };
      thing.home();
      const weigh = weighing(d, kit, handView, [hand], [thing]);
      // Her weight: a drawn girl of 40 pounds on a scale, and 40 boxes in rows of ten.
      girlView.innerHTML = `<g transform="translate(200 ${H - 70})">${bathScale(40)}<g transform="translate(0 -26)">${M.girl(380)}</g></g>`
        + Array.from({ length: 40 }, (_, i) => {
          const col = i % 10, row = Math.floor(i / 10);
          return `<g class="pasta-box" transform="translate(${n(430 + col * 50 + (col >= 5 ? 28 : 0))} ${n(H - 80 - (3 - row) * 52 - 40)})">${pasta(0.62)}</g>`;
        }).join('');
      girlView.style.display = 'none';
      let showing = false;
      d.fit();
      return {
        setAmount() {},
        action(id) {
          if (id !== 'weight') return;
          showing = !showing;
          girlView.style.display = showing ? '' : 'none';
          handView.style.display = showing ? 'none' : '';
          kit.sound.tap();
          kit.log({ event: 'her-weight', on: showing, boxes: girlView.querySelectorAll('.pasta-box').length });
        },
        again() { weigh.reset(); showing = true; this.action('weight'); },
        destroy() { d.destroy(); },
        hand, thing, get showing() { return showing; },
      };
    },
  };

  // --- 22.2c Pounds Scavenger Hunt: things in a room, weighed against a pound of pasta ---
  // Each thing: a drawing about 100 units tall standing on (0, 0), its weight in pounds, and where it sits.
  const T = KMArt7.LINE;
  const HUNT = {
    kitchen: [
      { name: 'loaf of bread', lb: 1, at: [180, 330], s: 1, art: `<path d="M-60 0 L-60 -40 Q-60 -64 -30 -66 L30 -66 Q60 -64 60 -40 L60 0 Z" fill="#d9a05b" ${T}/><path d="M-30 -56 q6 10 0 20 M0 -58 q6 10 0 20 M30 -56 q6 10 0 20" stroke="#b07b45" stroke-width="3" fill="none"/>` },
      { name: 'pound of butter', lb: 1, at: [330, 330], s: 1, art: `<rect x="-46" y="-30" width="92" height="30" rx="3" fill="#f7e39a" ${T}/><rect x="-46" y="-30" width="30" height="30" fill="#fbf7ee" opacity="0.7"/>` },
      { name: 'kitchen table', lb: 40, at: [640, 560], s: 1, art: `<rect x="-200" y="-190" width="400" height="26" rx="4" fill="#b98a5e" ${T}/><rect x="-180" y="-166" width="22" height="166" fill="#a4774c" ${T}/><rect x="158" y="-166" width="22" height="166" fill="#a4774c" ${T}/>` },
      { name: 'apple', lb: 0.4, at: [560, 370], s: 1, art: `<circle cx="0" cy="-30" r="30" fill="#d2473b" ${T}/><path d="M0 -58 q4 -14 12 -18" stroke="#6b4a31" stroke-width="4" fill="none"/><ellipse cx="14" cy="-64" rx="10" ry="5" fill="#6fa257"/>` },
      { name: 'spoon', lb: 0.1, at: [720, 370], s: 1, art: `<ellipse cx="-50" cy="-8" rx="20" ry="9" fill="url(#mz-steel)" ${T}/><path d="M-30 -8 L60 -4" stroke="#8c9399" stroke-width="7" stroke-linecap="round"/>` },
    ],
    living: [
      { name: 'toy car', lb: 0.2, at: [200, 560], s: 1, art: `<path d="M-50 -14 L-46 -34 L-20 -36 L-8 -54 L26 -54 L40 -36 L50 -30 L50 -14 Z" fill="#d2473b" ${T}/><circle cx="-26" cy="-12" r="12" fill="#3f3a36"/><circle cx="28" cy="-12" r="12" fill="#3f3a36"/><rect x="-2" y="-50" width="22" height="14" fill="#cfe5ea"/>` },
      { name: 'paperback book', lb: 0.6, at: [430, 400], s: 1, art: `<rect x="-30" y="-100" width="60" height="100" rx="3" fill="#7fa7d8" ${T}/><rect x="-20" y="-84" width="40" height="18" fill="#fbf7ee"/>` },
      { name: 'armchair', lb: 15, at: [720, 560], s: 1, art: `<rect x="-120" y="-220" width="240" height="160" rx="30" fill="#c4553d" ${T}/><rect x="-150" y="-130" width="60" height="110" rx="24" fill="#b04a34" ${T}/><rect x="90" y="-130" width="60" height="110" rx="24" fill="#b04a34" ${T}/><rect x="-100" y="-90" width="200" height="60" rx="14" fill="#d26a52" ${T}/><path d="M-120 -20 v20 M120 -20 v20" stroke="#4a4038" stroke-width="8"/>` },
    ],
    bedroom: [
      { name: 'stuffed animal', lb: 0.3, at: [200, 560], s: 1, art: `<ellipse cx="0" cy="-34" rx="34" ry="32" fill="#c99a6a" ${T}/><circle cx="0" cy="-86" r="26" fill="#c99a6a" ${T}/><circle cx="-20" cy="-108" r="10" fill="#c99a6a" ${T}/><circle cx="20" cy="-108" r="10" fill="#c99a6a" ${T}/><circle cx="-9" cy="-90" r="3" fill="#3f3529"/><circle cx="9" cy="-90" r="3" fill="#3f3529"/><ellipse cx="0" cy="-78" rx="8" ry="6" fill="#e9cfa8"/>` },
      { name: 'soccer ball', lb: 0.9, at: [380, 560], s: 1, art: `<circle cx="0" cy="-44" r="44" fill="#fbf7ee" ${T}/><path d="M0 -58 l13 9 -5 15 h-16 l-5 -15 Z" fill="#3f3a36"/><path d="M-34 -70 l10 6 M34 -70 l-10 6 M-40 -24 l12 -4 M40 -24 l-12 -4 M0 -2 v-14" stroke="#3f3a36" stroke-width="6"/>` },
      { name: 'bed', lb: 100, at: [710, 560], s: 1, art: `<rect x="-230" y="-120" width="460" height="70" rx="12" fill="#c9b7d6" ${T}/><rect x="-250" y="-200" width="30" height="200" rx="6" fill="#a4774c" ${T}/><rect x="220" y="-140" width="26" height="140" rx="6" fill="#a4774c" ${T}/><rect x="-210" y="-150" width="110" height="36" rx="16" fill="#fbf7ee" ${T}/><rect x="-220" y="-56" width="440" height="20" fill="#a4774c"/>` },
    ],
  };
  const PLACES = [['kitchen', 'Kitchen'], ['living', 'Living room'], ['bedroom', 'Bedroom']];
  const basketFor = lb => (lb < 0.8 ? 'lighter' : lb <= 1.2 ? 'same' : 'heavier');
  R['22.2c'] = {
    amounts: { label: 'Place', values: [0], sequence: [0, 1, 2] },
    settings: [{ id: 'place', label: 'Place', choices: PLACES, value: 'kitchen' }],
    mount(stage, kit, { settings }) {
      M.install();
      const d = KM.drawn(stage, kit, { className: 'pound-hunt', buttons: [KM.checkButton()] });
      const [checkButton] = d.row.children;
      const W = 1000, H = 1000;
      d.size(W, H);
      const room = d.g('hunt-room');
      const bottom = d.g('hunt-bottom');
      const layer = d.g('hunt-layer');
      bottom.innerHTML = `<rect x="0" y="620" width="${W}" height="380" rx="22" fill="#f6efe2"/>`;
      const left = M.hands(d, bottom, { x: 170, y: 730, side: 1, scale: 1.05, label: 'left hand', limit: 10 });
      const right = M.hands(d, bottom, { x: 440, y: 730, side: -1, scale: 1.05, label: 'right hand' });
      const box = d.g('pasta', right.seat);
      box.innerHTML = pasta(0.9);
      box.setAttribute('transform', 'translate(10 -4)');
      right.hold(1);
      // Three baskets, each with a small picture of the two hands: the thing's hand higher, level, or lower.
      const baskets = {};
      [['lighter', -14, 'lighter than a pound'], ['same', 0, 'about the same as a pound'], ['heavier', 14, 'heavier than a pound']].forEach(([id, tilt, label], i) => {
        const x = 640 + i * 112, y = 860;
        const g = d.g(`basket basket-${id}`, bottom);
        g.setAttribute('aria-label', `basket: ${label}`);
        g.innerHTML = `<path d="M${x} ${y} L${x + 92} ${y} L${x + 82} ${y + 100} L${x + 10} ${y + 100} Z" fill="#d9b27c" stroke="#8a643f" stroke-width="3"/>
          <path d="M${x + 4} ${y + 30} H${x + 88} M${x + 7} ${y + 60} H${x + 85}" stroke="#b98c5a" stroke-width="3"/>
          <g transform="translate(${x + 46} ${y - 52}) scale(1.5)"><path d="M-36 ${tilt} h22 M14 ${-tilt} h22" stroke="#b98a68" stroke-width="7" stroke-linecap="round"/>
          <circle cx="-25" cy="${tilt - 9}" r="6" fill="#8f877c"/><rect x="18" y="${-tilt - 16}" width="14" height="11" fill="#3d6fc0"/></g>`;
        baskets[id] = { g, x, y, items: [] };
      });
      const faintG = d.g('basket-faint', bottom);
      let place = settings.place || 'kitchen';
      let first = true;
      let held = null;
      const sorted = {};
      function icon(thing, s) { return `<g transform="scale(${n(s)})">${thing.art}</g>`; }
      // The size a thing's icon needs to fit a basket or a hand.
      const iconScale = thing => Math.min(0.55, 70 / Math.max(110, thing.lb > 10 ? 460 : 130));
      function placeInBasket(entry, id) {
        Object.values(baskets).forEach(b => { b.items = b.items.filter(e => e !== entry); });
        baskets[id].items.push(entry);
        sorted[entry.thing.name] = id;
        layout();
        kit.sound.tap();
        kit.log({ event: 'basket', thing: entry.thing.name, basket: id });
      }
      function layout() {
        Object.values(baskets).forEach(b => b.items.forEach((entry, i) => {
          entry.g.setAttribute('transform', `translate(${n(b.x + 22 + (i % 2) * 48)} ${n(b.y + 44 + Math.floor(i / 2) * 30)}) scale(0.9)`);
        }));
      }
      function hold(thing, g) {
        KM.clearReveal(d.scene);
        if (held && !Object.values(baskets).some(b => b.items.includes(held))) held.g.remove();
        const heavy = thing.lb > 10;
        const copy = d.g('hunt-copy', layer);
        copy.setAttribute('aria-label', thing.name);
        copy.innerHTML = `<rect x="-40" y="-60" width="80" height="70" fill="transparent"/>${icon(thing, iconScale(thing))}`;
        const entry = { thing, g: copy };
        held = entry;
        if (heavy) {
          // Too heavy to lift: it wobbles where it is, and a small picture sits by the hands.
          g.classList.remove('wobble');
          void g.getBoundingClientRect();
          g.classList.add('wobble');
          copy.setAttribute('transform', 'translate(320 930)');
          left.hold(0);
        } else {
          left.seat.append(copy);
          copy.setAttribute('transform', 'translate(-20 -4)');
          left.hold(thing.lb);
        }
        kit.sound.tap();
        kit.log({ event: 'hunt-hold', thing: thing.name, lb: thing.lb, lifted: !heavy });
        d.drag(copy, {
          start(p) { layer.append(copy); if (!heavy && left.seat.contains(copy) === false) left.hold(0); copy.setAttribute('transform', `translate(${n(p.x)} ${n(p.y)})`); },
          move(p) { copy.setAttribute('transform', `translate(${n(p.x)} ${n(p.y)})`); },
          drop(p) {
            const hit = Object.entries(baskets).find(([, b]) => p.x > b.x - 20 && p.x < b.x + 112 && p.y > b.y - 60 && p.y < b.y + 120);
            if (hit) {
              left.hold(0);
              placeInBasket(entry, hit[0]);
              if (held === entry) held = null;
            } else if (heavy) copy.setAttribute('transform', 'translate(320 930)');
            else { left.seat.append(copy); copy.setAttribute('transform', 'translate(-20 -4)'); left.hold(thing.lb); }
          },
          tap() {},
        });
      }
      function build() {
        KM.clearReveal(d.scene);
        room.replaceChildren();
        layer.replaceChildren();
        faintG.replaceChildren();
        Object.values(baskets).forEach(b => { b.items = []; });
        Object.keys(sorted).forEach(key => delete sorted[key]);
        held = null;
        left.hold(0);
        const wall = { kitchen: '#efe4cf', living: '#e9e0cf', bedroom: '#e8dfe6' }[place];
        room.innerHTML = `<rect x="0" y="0" width="${W}" height="600" rx="22" fill="${wall}"/><rect x="0" y="560" width="${W}" height="40" fill="#c99d6a"/>`
          + (place === 'kitchen' ? `<rect x="60" y="330" width="420" height="230" fill="#e2d3bb" stroke="#b9a88c" stroke-width="3"/><rect x="40" y="316" width="460" height="18" fill="#b9a88c"/>`
            : place === 'living' ? `<rect x="330" y="400" width="200" height="160" fill="#b8875a" stroke="#8f6643" stroke-width="3"/>` : '');
        HUNT[place].forEach(thing => {
          const g = d.g('hunt-thing', room);
          g.setAttribute('aria-label', thing.name);
          g.setAttribute('role', 'button');
          g.setAttribute('transform', `translate(${thing.at[0]} ${thing.at[1]})`);
          const inner = d.g('', g);
          inner.innerHTML = thing.art;
          // The whole of it answers a tap, the space under a table too.
          const bb = inner.getBBox();
          el('rect', { x: n(bb.x), y: n(bb.y), width: n(bb.width), height: n(bb.height), fill: 'transparent' }, g).before(inner);
          d.drag(g, { tap: () => hold(thing, inner), start() {}, move() {}, drop() {} });
        });
        kit.log({ event: 'place', place });
      }
      checkButton.addEventListener('click', () => {
        kit.sound.unlock();
        KM.clearReveal(d.scene);
        faintG.replaceChildren();
        const groups = [];
        ['lighter', 'same', 'heavier'].forEach((id, index) => {
          const b = baskets[id];
          const mine = HUNT[place].filter(thing => basketFor(thing.lb) === id);
          mine.forEach((thing, i) => {
            el('g', { class: 'faint-thing', transform: `translate(${n(b.x + 22 + (i % 2) * 48)} ${n(b.y - 76 - Math.floor(i / 2) * 40)}) scale(0.9)` }, faintG).innerHTML = icon(thing, iconScale(thing));
          });
          if (mine.length) groups.push({ els: [b.g], n: null, tone: index });
        });
        KM.reveal(d.scene, groups, kit);
        kit.sound.tap();
        kit.log({ event: 'check', sorted: { ...sorted } });
      });
      d.fit();
      build();
      return {
        setAmount(value) {
          if (!first) window.K.setSetting('place', PLACES[value][0]);
          first = false;
        },
        setting(id, value) { if (id === 'place' && value !== place) { place = value; build(); } },
        again() { build(); },
        destroy() { d.destroy(); },
        get place() { return place; }, get held() { return held; }, sorted, left, right, baskets,
      };
    },
  };

  // --- 22.3b Introduce Capacity: two containers, Height, Weight or Holds ---
  const CPAIRS = [['smallCup', 'largeBowl'], ['bottle', 'smallBowl'], ['smallBowl', 'largeBowl'], ['smallCup', 'bottle'], ['smallCup', 'smallBowl'], ['bottle', 'largeBowl']];
  const K = 26;
  // Pouring with a held pitcher: while its spout is over a container's mouth, it tips and the water rises.
  function pourer(d, kit, layer, { home, containers, onFull = () => {}, art, spout }) {
    const g = d.g('pitcher', layer);
    g.setAttribute('aria-label', 'pitcher of water');
    const tilt = d.g('pitcher-tilt', g);
    tilt.innerHTML = `<rect x="-90" y="-220" width="190" height="230" fill="transparent"/>${art}`;
    const stream = el('path', { class: 'pour-stream', stroke: '#7cb7dd', 'stroke-width': 9, 'stroke-linecap': 'round', fill: 'none', opacity: 0 }, layer);
    let at = { ...home };
    let pouring = null;
    let timer = null;
    let last = 0;
    const put = () => g.setAttribute('transform', `translate(${n(at.x)} ${n(at.y)})`);
    put();
    function target() {
      const sx = at.x + spout.x, sy = at.y + spout.y;
      return containers().find(c => {
        const m = c.mouth();
        return Math.abs(sx + 30 - m.x) < Math.max(40, m.r + 20) && sy < m.y + 10 && sy > m.y - 260;
      });
    }
    function step(now) {
      const dt = Math.min(0.1, (now - last) / 1000);
      last = now;
      const c = target();
      if (c && !c.full() && !c.done) {
        pouring = c;
        tilt.setAttribute('transform', 'rotate(38)');
        c.funnel(true);
        const rate = Math.max(1.2, c.kind.cups / 3) * kit.drawPace();
        c.set(c.level + rate * dt);
        const m = c.mouth();
        stream.setAttribute('d', `M${n(at.x + spout.x + 34)} ${n(at.y + spout.y + 30)} L${n(m.x)} ${n(m.y - c.kind.heightFor(c.level) * 0 + 6)}`);
        stream.setAttribute('opacity', 0.85);
        if (c.full()) {
          c.done = true;
          tilt.setAttribute('transform', '');
          stream.setAttribute('opacity', 0);
          kit.log({ event: 'filled', container: c.name, cups: c.kind.cups });
          onFull(c);
        }
      } else {
        if (pouring) { pouring.funnel(false); pouring = null; }
        tilt.setAttribute('transform', '');
        stream.setAttribute('opacity', 0);
      }
      timer = requestAnimationFrame(step);
    }
    d.drag(g, {
      start() { last = performance.now(); timer = requestAnimationFrame(step); },
      move(p, p0) { at = { x: home.x + p.x - p0.x, y: home.y + p.y - p0.y }; put(); },
      drop() {
        cancelAnimationFrame(timer);
        pouring?.funnel(false);
        pouring = null;
        tilt.setAttribute('transform', '');
        stream.setAttribute('opacity', 0);
        at = { ...home };
        put();
      },
      tap() {},
    });
    return {
      g, stop() { cancelAnimationFrame(timer); },
      // For the browser test: fill a container as if she held the pitcher over it.
      fillNow(c) { c.set(c.kind.cups); c.done = true; kit.log({ event: 'filled', container: c.name, cups: c.kind.cups }); onFull(c); },
    };
  }

  R['22.3b'] = {
    amounts: rounds(CPAIRS.length),
    settings: [{ id: 'compare', label: 'Compare', choices: [['height', 'Height'], ['weight', 'Weight'], ['holds', 'Holds']], value: 'height' }],
    mount(stage, kit, { settings }) {
      M.install();
      const d = KM.drawn(stage, kit, { className: 'capacity', buttons: [KM.checkButton()] });
      const [checkButton] = d.row.children;
      const W = 1000, H = 760, floor = H - 60;
      d.size(W, H);
      d.g('').innerHTML = `<rect x="0" y="0" width="${W}" height="${H}" rx="22" fill="#eef1ea"/><rect x="0" y="${floor}" width="${W}" height="60" fill="#d8ccb6"/><rect x="0" y="${floor}" width="${W}" height="8" fill="#c4b59a"/>`;
      const view = d.g('capacity-view');
      let pair = CPAIRS[0];
      let mode = settings.compare || 'height';
      let first = true;
      let cs = [];
      let jug = null;
      let weigh = null;
      let result = null;
      const spots = [{ x: 420, y: floor }, { x: 740, y: floor }];
      function makePair(parent) {
        return pair.map((name, j) => {
          const g = d.g('pair-spot', parent);
          const c = KMWater.container(d, g, name, { k: K });
          c.spot = spots[j];
          c.place = () => g.setAttribute('transform', `translate(${c.spot.x} ${c.spot.y})`);
          c.place();
          c.wrap = g;
          c.mouth = () => ({ x: c.spot.x, y: c.spot.y - c.kind.H * K, r: c.kind.r(c.kind.H) * K });
          return c;
        });
      }
      async function pourInto(from, to) {
        if (from.level <= 0.01) return;
        KM.clearReveal(d.scene);
        const m = to.mouth();
        from.wrap.classList.add('pouring');
        from.wrap.setAttribute('transform', `translate(${n(m.x - (from === cs[0] ? 1 : -1) * (from.kind.r(from.kind.H) * K + 20))} ${n(m.y - 30)}) rotate(${from === cs[0] ? 70 : -70})`);
        to.funnel(true);
        const amount = from.level;
        const room = to.room();
        const moved = Math.min(amount, room);
        await KM.wait(400 / kit.drawPace());
        const steps = 20;
        for (let i = 1; i <= steps; i += 1) {
          to.set(to.level + moved / steps);
          from.set(amount - moved * i / steps);
          await KM.wait(45 / kit.drawPace());
        }
        let spilled = 0;
        if (amount - moved > 0.05) {
          // It spills over: a puddle on the counter, and some stays behind.
          spilled = Math.min(amount - moved, Math.max(0.3, (amount - moved) * 0.35));
          from.set(amount - moved - spilled);
          const p = KMWater.puddle(view, to.spot.x + 20, floor + 4, 20 + Math.min(120, spilled * 14));
          view.insertBefore(p, view.firstChild);
        }
        await KM.wait(250 / kit.drawPace());
        to.funnel(false);
        from.wrap.classList.remove('pouring');
        from.place();
        result = moved >= amount - 0.05 ? (Math.abs(to.room()) < to.kind.cups * 0.05 ? 'same' : 'more') : 'less';
        kit.sound.tap();
        kit.log({ event: 'poured', from: from.name, to: to.name, result, spilled: n(spilled) });
      }
      function render() {
        KM.clearReveal(d.scene);
        jug?.stop();
        view.replaceChildren();
        weigh = null;
        jug = null;
        result = null;
        if (mode === 'weight') {
          const hands = [M.hands(d, view, { x: 290, y: 400, side: 1, scale: 1.25, label: 'left hand' }), M.hands(d, view, { x: 710, y: 400, side: -1, scale: 1.25, label: 'right hand' })];
          const things = pair.map((name, j) => {
            const g = d.g('weigh-thing', view);
            const kind = KMWater.kinds[name];
            g.setAttribute('aria-label', kind.name);
            const s = Math.min(1, 150 / (kind.r(kind.H) * 2 * K), 200 / (kind.H * K));
            const inner = d.g('', g);
            inner.setAttribute('transform', `scale(${n(s)})`);
            KMWater.container(d, inner, name, { k: K });
            const thing = { g, name: kind.name, weight: kind.weight, home: () => g.setAttribute('transform', `translate(${j ? 690 : 310} ${floor})`), seatX: 0 };
            thing.home();
            return thing;
          });
          weigh = weighing(d, kit, view, hands, things);
          cs = things.map(t => ({ wrap: t.g }));
        } else {
          cs = makePair(view);
          if (mode === 'holds') {
            jug = pourer(d, kit, view, {
              home: { x: 130, y: floor }, containers: () => cs, art: KMWater.pitcher(K), spout: { x: 2.7 * K, y: -6.9 * K },
              onFull: () => kit.sound.tap(),
            });
            // A full container can be dragged over the other to pour into it.
            cs.forEach((c, j) => {
              const other = cs[1 - j];
              d.drag(c.wrap, {
                can: () => c.level > 0.01,
                start() {}, move(p, p0) { c.wrap.setAttribute('transform', `translate(${n(c.spot.x + p.x - p0.x)} ${n(c.spot.y + p.y - p0.y)})`); },
                drop(p) {
                  const m = other.mouth();
                  if (Math.abs(p.x - m.x) < Math.max(120, m.r + 60) && p.y < floor) pourInto(c, other);
                  else c.place();
                },
                tap() {},
              });
            });
          }
        }
        kit.log({ event: 'compare', view: mode, pair });
      }
      checkButton.addEventListener('click', () => {
        kit.sound.unlock();
        KM.clearReveal(d.scene);
        const [a, b] = pair.map(name => KMWater.kinds[name]);
        const value = { height: k => k.H, weight: k => k.weight, holds: k => k.cups }[mode];
        const same = mode === 'holds' ? Math.abs(a.cups - b.cups) <= Math.max(a.cups, b.cups) * 0.05 : Math.abs(value(a) - value(b)) < 0.05;
        const ring = same ? [0, 1] : [value(a) > value(b) ? 0 : 1];
        KM.reveal(d.scene, ring.map((j, index) => ({ els: [cs[j].wrap], n: null, tone: index })), kit);
        kit.sound.tap();
        kit.log({ event: 'check', view: mode, greater: ring.map(j => pair[j]) });
      });
      d.fit();
      render();
      return {
        setAmount(value) {
          pair = CPAIRS[value];
          if (!first && mode !== 'height') window.K.setSetting('compare', 'height');
          first = false;
          render();
        },
        setting(id, value) { if (id === 'compare') { mode = value; render(); } },
        again() { render(); },
        destroy() { jug?.stop(); d.destroy(); },
        get pair() { return pair; }, get mode() { return mode; }, get cs() { return cs; }, get jug() { return jug; },
        get weigh() { return weigh; }, get result() { return result; }, pourInto,
      };
    },
  };

  // --- 22.4b Measure Capacity with Cups ---
  const ORDER = ['smallBowl', 'smallCup', 'bottle', 'largeBowl'];
  R['22.4b'] = {
    amounts: { label: 'Container', values: [0], sequence: [0, 1, 2, 3] },
    actions: [{ id: 'fill', label: 'Fill up' }],
    toggles: [{ id: 'faint', label: 'Faint number', value: false }, { id: 'cards', label: 'Number cards', value: false }],
    mount(stage, kit) {
      M.install();
      const d = KM.drawn(stage, kit, { className: 'cups', buttons: [KM.countButton(), KM.checkButton()] });
      const [countButton, checkButton] = d.row.children;
      const W = 1000, H = 960, floor = 560;
      d.size(W, H);
      d.g('').innerHTML = `<rect x="0" y="0" width="${W}" height="${H}" rx="22" fill="#eef1ea"/>
        <rect x="0" y="${floor}" width="${W}" height="30" fill="#d8ccb6"/><rect x="0" y="${floor}" width="${W}" height="6" fill="#c4b59a"/>
        <rect x="0" y="640" width="${W}" height="${H - 640}" rx="0" fill="#f6efe2"/>`;
      // Three everyday cups of different sizes, for the first step.
      const C = KMArt7.containers;
      d.g('house-cups').innerHTML = `<g transform="translate(70 150)">${C.glass(34, 56, '#e9e4dc')}</g><g transform="translate(140 150)">${C.cup(56, 50, '#8fb07a')}</g><g transform="translate(215 150)">${C.glass(44, 96, '#b8d7ea')}</g>`;
      const middle = d.g('middle');
      const marksG = d.g('cup-marks');
      const fullLine = d.g('full-line');
      const shelf = d.g('slots');
      const cardLayer = d.g('cards');
      const cards = KM.writeCards(d, kit, { cards: 20 });
      const cupIcon = `<g transform="translate(16 108) scale(0.16)">${KMWater.measuringCup(30, true)}</g>`;
      // The four slots in a row along the bottom; each container sits in one, its card under it.
      const slotX = i => 140 + i * 240;
      const items = ORDER.map((name, i) => {
        const g = d.g('cup-container', shelf);
        const c = KMWater.container(d, g, name, { k: K });
        c.wrap = g;
        c.slot = i;
        c.marks = 0;
        c.card = cards.make(name, { word: 'cups', icon: cupIcon, answer: c.kind.cups });
        cardLayer.append(c.card);
        g.setAttribute('aria-label', c.kind.name);
        return c;
      });
      d.el('path', { d: 'M40 820 H960', stroke: '#d8ccb6', 'stroke-width': 3 }, shelf);
      let current = null;
      let busy = false;
      const smallScale = () => 0.5;
      function placeAll() {
        items.forEach(c => {
          if (c === current) {
            middle.append(c.wrap);
            c.wrap.setAttribute('transform', `translate(560 ${floor})`);
            c.card.setAttribute('transform', `translate(800 300) scale(${n(150 / 140)})`);
            cards.writable(c.name, true);
          } else {
            shelf.append(c.wrap);
            c.wrap.setAttribute('transform', `translate(${slotX(c.slot)} 820) scale(${n(smallScale(c))})`);
            c.card.setAttribute('transform', `translate(${slotX(c.slot) - 52} 828) scale(${n(104 / 140)})`);
            cards.writable(c.name, false);
          }
        });
        drawMarks();
      }
      // Cup marks beside the middle container: rows of ten with a gap after five.
      function drawMarks() {
        marksG.replaceChildren();
        fullLine.replaceChildren();
        if (!current) return;
        for (let i = 0; i < current.marks; i += 1) {
          const col = i % 10, row = Math.floor(i / 10);
          d.el('g', { class: 'cup-mark', 'aria-label': `cup ${i + 1}`, transform: `translate(${n(660 + col * 32 + (col >= 5 ? 12 : 0))} ${n(130 + row * 52)}) scale(0.24)` }, marksG).innerHTML = `<rect x="-50" y="-90" width="110" height="100" fill="transparent"/>${KMWater.measuringCup(30, true)}`;
        }
      }
      const measure = d.g('measuring-cup');
      measure.setAttribute('aria-label', 'measuring cup');
      let cupFull = false;
      const cupHome = { x: 300, y: floor };
      const drawCup = (tip = 0) => { measure.innerHTML = `<rect x="-60" y="-100" width="130" height="110" fill="transparent"/><g transform="rotate(${tip} 40 -80)">${KMWater.measuringCup(36, cupFull)}</g>`; };
      drawCup();
      measure.setAttribute('transform', `translate(${cupHome.x} ${cupHome.y})`);
      const jugG = d.g('pitcher', middle.parentNode);
      jugG.setAttribute('transform', `translate(120 ${floor})`);
      jugG.innerHTML = KMWater.pitcher(K * 1.1);
      jugG.setAttribute('aria-label', 'pitcher of water');
      async function pourOne() {
        if (!current || !cupFull) return false;
        cupFull = false;
        drawCup(-60);
        await KM.wait(260 / kit.drawPace());
        if (current.full()) {
          const p = KMWater.puddle(middle, 600, floor + 6, 40);
          setTimeout(() => p.remove(), 2400);
          kit.log({ event: 'spill', container: current.name });
        } else {
          current.set(current.level + 1);
          current.marks += 1;
          drawMarks();
          kit.sound.tap();
          kit.log({ event: 'cup-poured', container: current.name, cups: current.marks });
        }
        drawCup();
        return true;
      }
      d.drag(measure, {
        start() {},
        move(p) { measure.setAttribute('transform', `translate(${n(p.x)} ${n(p.y)})`); },
        async drop(p) {
          if (p.x < 260 && p.y > floor - 260) {
            cupFull = true;
            drawCup();
            kit.sound.tap();
            kit.log({ event: 'cup-filled' });
          } else if (current && Math.abs(p.x - 560) < 200 && p.y < floor) {
            await pourOne();
          }
          measure.setAttribute('transform', `translate(${cupHome.x} ${cupHome.y})`);
        },
        tap() {},
      });
      // Tapping a container on the shelf brings it to the middle; tapping it there puts it back.
      // Dragging one along the shelf swaps it with the one in that slot.
      items.forEach(c => {
        d.drag(c.wrap, {
          start() {},
          move(p, p0) {
            if (c === current) return;
            c.wrap.setAttribute('transform', `translate(${n(slotX(c.slot) + p.x - p0.x)} ${n(820 + p.y - p0.y)}) scale(${n(smallScale(c))})`);
            c.card.setAttribute('transform', `translate(${n(slotX(c.slot) - 52 + p.x - p0.x)} ${n(828 + p.y - p0.y)}) scale(${n(104 / 140)})`);
          },
          drop(p) {
            if (c === current) return;
            const to = Math.max(0, Math.min(3, Math.round((p.x - 140) / 240)));
            const there = items.find(o => o.slot === to && o !== c);
            if (there) there.slot = c.slot;
            c.slot = to;
            kit.sound.tap();
            kit.log({ event: 'ordered', order: order() });
            placeAll();
          },
          tap() { choose(c === current ? null : c); },
        });
      });
      const order = () => [0, 1, 2, 3].map(s => items.find(c => c.slot === s).name);
      function choose(c) {
        KM.clearReveal(d.scene);
        current = c;
        if (c) cards.focus(c.name);
        placeAll();
        kit.log({ event: 'container', container: c?.name || null });
      }
      countButton.addEventListener('click', () => {
        kit.sound.unlock();
        KM.clearReveal(d.scene);
        kit.countAlong(d.scene, [...marksG.children]);
      });
      checkButton.addEventListener('click', () => {
        kit.sound.unlock();
        KM.clearReveal(d.scene);
        if (current) {
          const top = -current.kind.H * K;
          fullLine.replaceChildren();
          d.el('path', { d: `M${n(560 - current.kind.r(current.kind.H) * K)} ${n(floor + top)} H${n(560 + current.kind.r(current.kind.H) * K)}`, class: 'm-line-mark full-mark' }, fullLine);
          KM.reveal(d.scene, [{ els: [current.wrap], n: current.kind.cups }], kit);
        } else {
          // The faint order, least to most, above the slots.
          fullLine.replaceChildren();
          ['smallCup', 'smallBowl', 'bottle', 'largeBowl'].forEach((name, i) => {
            const t = d.el('text', { x: slotX(i), y: 668, class: 'order-number', 'text-anchor': 'middle' }, fullLine);
            t.textContent = KMWater.kinds[name].name;
          });
          KM.reveal(d.scene, [{ els: [shelf], n: null }], kit);
        }
        kit.sound.tap();
      });
      async function fillUp() {
        if (!current || busy) return;
        busy = true;
        while (current && !current.full()) {
          cupFull = true;
          drawCup();
          measure.setAttribute('transform', 'translate(620 330)');
          await KM.wait(300 / kit.drawPace());
          await pourOne();
          measure.setAttribute('transform', `translate(${cupHome.x} ${cupHome.y})`);
          await KM.wait(700 / kit.drawPace());
        }
        busy = false;
      }
      d.fit();
      placeAll();
      return {
        setAmount(value) { choose(items.find(c => c.name === ORDER[value])); },
        setting(id, value) {
          if (id === 'faint') cards.faint(value);
          if (id === 'cards') cards.tray(value);
        },
        action(id) { if (id === 'fill') fillUp(); },
        again() {
          items.forEach((c, i) => { c.set(0); c.marks = 0; c.slot = i; cards.clear(c.name); });
          cupFull = false;
          drawCup();
          choose(items.find(c => c.name === ORDER[0]));
        },
        destroy() { current = null; d.destroy(); },
        items, order, cards, fillUp, pourOne,
        get current() { return current?.name || null; },
        fillCup() { cupFull = true; drawCup(); },
      };
    },
  };
})();

/* Week 2, Numbers 0 and 5: Lessons 2.1 to 2.4. */
(() => {
  const R = KM.registry;

  // --- 2.1b Introduce 5: five blocks in shapes that each show four and one more ---
  // Each shape lists five spots (fractions of the mat); the last is the "one more".
  const s = 0.16;
  const shapes = {
    line: [[-2.1, 0], [-1.1, 0], [-0.1, 0], [0.9, 0], [2.3, 0]],
    fourOne: [[-1.5, -0.6], [-0.5, -0.6], [0.5, -0.6], [1.5, -0.6], [-1.5, 0.8]],
    die: [[-1, -1], [1, -1], [-1, 1], [1, 1], [0, 0]],
    square: [[-1.2, -0.5], [-0.2, -0.5], [-1.2, 0.5], [-0.2, 0.5], [1.4, 0]],
    bend: [[-1.6, -1.2], [-1.6, -0.2], [-1.6, 0.8], [-0.6, 0.8], [0.8, 0.8]],
  };
  const shapeChoices = [['line', 'Line'], ['fourOne', '4 and 1'], ['die', 'Dice'], ['square', 'Square and 1'], ['bend', 'Bend']];
  R['2.1b'] = {
    settings: [{ id: 'shape', label: 'Arrangement', choices: shapeChoices, value: 'line' }],
    mount(stage, kit, { settings }) {
      let shape = settings.shape || 'line';
      const handle = KM.arrange(stage, kit, {
        className: 'introduce-five',
        pieces: () => shapes[shape].map(([dx, dy], i) => {
          const el = KM.block('maple', i === 4 ? 'one more block' : 'block');
          el.dataset.role = i === 4 ? 'one' : 'four';
          return { el, kind: 'block', fx: 0.5 + dx * s * 0.62, fy: 0.5 + dy * s * 0.95, w: 0.15, h: 0.15 };
        }),
        check: pieces => {
          const four = pieces.filter(p => p.el.dataset.role === 'four').map(p => p.el);
          const one = pieces.filter(p => p.el.dataset.role === 'one').map(p => p.el);
          return [{ els: four, tone: 0 }, { els: one, tone: 1 }, { els: [...four, ...one], n: 5, tone: 0 }];
        },
      });
      handle.setting = (id, value) => {
        if (id !== 'shape') return;
        shape = value;
        handle.setAmount(null);
        kit.log({ event: 'shape', shape });
      };
      return handle;
    },
  };

  // --- The one-row ten-frame, with blocks that fill it from the left ---
  // A frame on the mat at the largest size that fits; cells are its ten boxes.
  function frameOn(scene, className = '') {
    const frame = KM.tenFrame(className);
    scene.append(frame);
    const cells = [...frame.querySelectorAll('.cell')];
    return {
      el: frame,
      cells,
      fit(box, count = 10) {
        const cell = Math.min(box.w / (count + 0.6), box.h * 0.9, 120);
        frame.style.setProperty('--cell', cell + 'px');
        frame.dataset.count = count;
        const w = cell * count + cell * 0.36, h = cell * 1.24;
        KM.placeFrame(frame, box);
      },
      // Fill boxes from..to with blocks of a tone, from the left.
      put(index, tone) {
        const block = KM.block(tone, tone === 'walnut' ? 'dark block' : 'light block');
        cells[index].append(block);
        return block;
      },
      clear() { cells.forEach(cell => cell.replaceChildren()); },
      blocks(tone) { return cells.map(cell => cell.querySelector(`.block.${tone}`)).filter(Boolean); },
      filled() { return cells.filter(cell => cell.firstChild).length; },
    };
  }
  // The box of some cells, in scene pixels.
  function cellsBox(scene, cells) {
    const sb = scene.getBoundingClientRect();
    const rects = cells.map(cell => cell.getBoundingClientRect());
    const x = Math.min(...rects.map(r => r.left)) - sb.left, y = Math.min(...rects.map(r => r.top)) - sb.top;
    return { x, y, w: Math.max(...rects.map(r => r.right)) - sb.left - x, h: Math.max(...rects.map(r => r.bottom)) - sb.top - y };
  }

  // --- 2.1c and 2.2c Find Combinations That Make 5 ---
  // Paper covers boxes 6 to 10. Light blocks fill the first boxes; she taps the frame to add dark blocks,
  // one box at a time from the left, and taps a dark block to take the last one back.
  function makeFive(stage, kit) {
    const scene = KM.makeScene(stage, 'make-five');
    const frame = frameOn(scene);
    const cover = document.createElement('div');
    cover.className = 'frame-paper';
    cover.setAttribute('aria-hidden', 'true');
    scene.append(cover);
    const check = KM.checkButton();
    const row = KM.buttonRow(scene, [check]);
    let light = 0;

    function layout() {
      const w = scene.clientWidth, h = scene.clientHeight - row.offsetHeight - 16;
      frame.fit({ x: w * 0.03, y: 0, w: w * 0.94, h }, 10);
      const box = cellsBox(scene, frame.cells.slice(5));
      const pad = 6;
      KM.fit(cover, { x: box.x - pad, y: box.y - pad * 2, w: box.w + pad * 3, h: box.h + pad * 4 });
    }
    function build(n) {
      light = n ?? 0;
      KM.clearReveal(scene);
      frame.clear();
      for (let i = 0; i < light; i += 1) frame.put(i, 'maple');
      kit.log({ event: 'light', n: light });
    }
    function add() {
      const filled = frame.filled();
      if (filled >= 5) return;
      KM.clearReveal(scene);
      frame.put(filled, 'walnut');
      kit.sound.tap();
      kit.log({ event: 'add-dark', dark: frame.blocks('walnut').length });
    }
    function takeBack() {
      const dark = frame.blocks('walnut');
      if (!dark.length) return;
      KM.clearReveal(scene);
      dark[dark.length - 1].remove();
      kit.sound.tap();
      kit.log({ event: 'take-dark', dark: dark.length - 1 });
    }
    frame.el.addEventListener('click', event => {
      kit.sound.unlock();
      if (event.target.closest('.block.walnut')) takeBack();
      else add();
    });
    check.addEventListener('click', () => {
      kit.sound.unlock();
      const lights = frame.blocks('maple'), darks = frame.blocks('walnut');
      const groups = [];
      if (lights.length) groups.push({ els: lights, n: lights.length, tone: 0 });
      else groups.push({ box: cellsBox(scene, frame.cells.slice(0, 1)), n: 0, tone: 0 });
      if (darks.length) groups.push({ els: darks, n: darks.length, tone: 1 });
      else groups.push({ box: cellsBox(scene, frame.cells.slice(4, 5)), n: 0, tone: 1 });
      KM.reveal(scene, groups, kit);
      kit.sound.tap();
    });
    const observer = KM.watchSize(scene, layout);
    layout();
    build(0);
    return {
      setAmount: build,
      again() { build(light); },
      destroy() { observer.disconnect(); scene.remove(); },
      frame,
    };
  }
  R['2.1c'] = { amounts: { label: 'Light blocks', min: 1, max: 4, sequence: [4, 2, 1, 3] }, mount: makeFive };
  R['2.2c'] = { amounts: { label: 'Light blocks', min: 0, max: 5, sequence: [3, 5, 2, 4, 0, 1] }, mount: makeFive };

  // --- 2.1d, 2.2d, 2.3d and 2.4d: workbook pages 5 to 8 ---
  R['2.1d'] = KMPage.definition(5, '2.1');
  R['2.2d'] = KMPage.definition(6, '2.2');
  R['2.3d'] = KMPage.definition(7, '2.3');
  R['2.4d'] = KMPage.definition(8, '2.4');

  // --- 2.2a Hidden Counters: blocks in a line under the paper ---
  KM.blockLine = function blockLine(n, holder) {
    const w = holder.clientWidth, h = holder.clientHeight;
    const size = Math.min(h * 0.34, w / 6.2);
    const els = Array.from({ length: n }, (_, i) => {
      const block = KM.block('maple', 'block');
      Object.assign(block.style, { width: size + 'px', height: size + 'px', top: (h - size) / 2 + 'px',
        left: w / 2 + (i - (n - 1) / 2) * size * 1.12 - size / 2 + 'px' });
      holder.append(block);
      return block;
    });
    return () => [{ els, n }];
  };
  R['2.2a'] = {
    amounts: { label: 'Blocks', min: 1, max: 5, sequence: KM.guideOrder(3, [1, 2, 4, 5], 22) },
    settings: [KM.peekSetting],
    actions: [{ id: 'peek', label: 'Peek' }],
    mount: (stage, kit, { settings }) => KM.flash(stage, kit, { settings, draw: KM.blockLine }),
  };

  // --- 2.4a Five-Frame Flash: the first five boxes of the ten-frame ---
  KM.fiveFrame = function fiveFrame(n, holder) {
    const frame = KM.tenFrame('five-only');
    holder.append(frame);
    const w = holder.clientWidth, h = holder.clientHeight;
    const cell = Math.min(w / 5.6, h * 0.6);
    frame.style.setProperty('--cell', cell + 'px');
    const fw = cell * 5 + cell * 0.36, fh = cell * 1.24;
    KM.placeFrame(frame, { x: 0, y: (h - fh) / 2, w, h: fh });
    const cells = [...frame.querySelectorAll('.cell')];
    const els = cells.slice(0, n).map(cell => {
      const block = KM.block('maple', 'block');
      cell.append(block);
      return block;
    });
    return () => [{ els, n }];
  };
  R['2.4a'] = {
    amounts: { label: 'Blocks', min: 1, max: 5, sequence: KM.guideOrder(5, [1, 2, 3, 4], 24) },
    settings: [KM.peekSetting],
    actions: [{ id: 'peek', label: 'Peek' }],
    mount: (stage, kit, { settings }) => KM.flash(stage, kit, { settings, draw: KM.fiveFrame }),
  };

  // --- 2.2b Introduce 0: an empty dish she can tip ---
  R['2.2b'] = {
    mount(stage, kit) {
      const scene = KM.makeScene(stage, 'empty-dish');
      const dish = document.createElement('button');
      dish.type = 'button';
      dish.className = 'wood-dish';
      dish.setAttribute('aria-label', 'empty dish');
      dish.innerHTML = `<svg viewBox="0 0 240 120">${KMArt.woodDish()}</svg>`;
      scene.append(dish);
      const check = KM.checkButton();
      const row = KM.buttonRow(scene, [check]);
      function layout() {
        const w = scene.clientWidth, h = scene.clientHeight - row.offsetHeight - 16;
        const dw = Math.min(w * 0.7, h * 1.4, 520);
        KM.fit(dish, { x: (w - dw) / 2, y: (h - dw / 2) / 2, w: dw, h: dw / 2 });
      }
      dish.addEventListener('click', () => {
        kit.sound.unlock();
        KM.clearReveal(scene);
        dish.classList.remove('tipped');
        void dish.offsetWidth;
        dish.classList.add('tipped');
        kit.sound.tap();
        kit.log({ event: 'tipped' });
      });
      check.addEventListener('click', () => {
        kit.sound.unlock();
        KM.reveal(scene, [{ els: [dish], n: 0 }], kit);
        kit.sound.tap();
      });
      const observer = KM.watchSize(scene, layout);
      layout();
      return {
        setAmount() {},
        again() { KM.clearReveal(scene); dish.classList.remove('tipped'); },
        destroy() { observer.disconnect(); scene.remove(); },
      };
    },
  };

  // --- Coins ---
  const coinSvg = kind => (kind === 'nickel' ? TKCoins.nickel() : TKSmall.penny());
  const worth = kind => (kind === 'nickel' ? 5 : 1);

  // --- 2.3b Introduce Pennies: pennies on the mat; Write makes her cents card, and she traces the ¢ ---
  function introducePennies(stage, kit) {
    TKSmall.install();
    const scene = KM.makeScene(stage, 'pennies');
    const tray = document.createElement('div');
    tray.className = 'penny-row';
    scene.append(tray);
    const card = document.createElement('div');
    card.className = 'cents-card big';
    card.setAttribute('role', 'img');
    scene.append(card);
    const made = document.createElement('div');
    made.className = 'made-cards';
    made.setAttribute('aria-label', 'her cents cards');
    scene.append(made);
    const check = KM.checkButton();
    const row = KM.buttonRow(scene, [check]);
    let n = 1;
    let coins = [];
    let cent = null;

    function layout() {
      const w = scene.clientWidth, h = scene.clientHeight - row.offsetHeight - 16;
      // On a very short play area the pennies share the top row with her finished cards, so the card can
      // take the rest of the height.
      const compact = h < 330 && w <= 560 + 0 * h;
      const madeH = compact ? Math.min(48, h * 0.2) : Math.min(64, Math.max(30, h * 0.1));
      KM.fit(made, compact ? { x: w * 0.55, y: 0, w: w * 0.45, h: madeH } : { x: 0, y: 0, w, h: madeH });
      const top = madeH + 8, room = h - top;
      if (compact) {
        const cardH = room, cardW = Math.min(w * 0.96, cardH * 1.6);
        const coin = Math.min(madeH * 0.9, (w * 0.55) / (n * 1.14 + 0.2));
        KM.fit(tray, { x: 0, y: (madeH - coin) / 2, w: w * 0.55, h: coin });
        coins.forEach((el, i) => Object.assign(el.style, {
          width: coin + 'px', height: coin + 'px', top: '0px',
          left: w * 0.275 + (i - (n - 1) / 2) * coin * 1.14 - coin / 2 + 'px',
        }));
        KM.fit(card, { x: (w - cardW) / 2, y: top, w: cardW, h: cardH });
        sizeCent();
        return;
      }
      // The card is large enough for her finger to trace its ¢. On a wide screen the pennies sit beside it;
      // on a narrow one they sit above it and the card is a little taller than wide.
      const wide = w > room * 1.5 && w > 560;
      const aspect = wide ? 1.5 : Math.max(1.25, Math.min(1.6, w / room * 1.4));
      let cardH, cardBox, coinBox;
      if (wide) {
        cardH = Math.min(room, (w * 0.6) / aspect, 300);
        const cardW = cardH * aspect;
        cardBox = { x: w - cardW - Math.max(0, (w * 0.62 - cardW) / 2), y: top + (room - cardH) / 2, w: cardW, h: cardH };
        coinBox = { x: 0, y: top, w: cardBox.x - 8, h: room };
      } else {
        cardH = Math.min(room * 0.62, w * 0.94 / aspect, 300);
        cardH = Math.max(cardH, Math.min(room - 50, 230));
        const cardW = Math.min(w * 0.96, cardH * aspect);
        cardBox = { x: (w - cardW) / 2, y: top + room - cardH, w: cardW, h: cardH };
        coinBox = { x: 0, y: top, w, h: room - cardH - 6 };
      }
      const coin = Math.max(30, Math.min(coinBox.w / (n * 1.2 + 0.4), coinBox.h * 0.85, n === 1 ? 220 : 130));
      KM.fit(tray, { x: coinBox.x, y: coinBox.y + (coinBox.h - coin * 1.1) / 2, w: coinBox.w, h: coin * 1.1 });
      coins.forEach((el, i) => Object.assign(el.style, {
        width: coin + 'px', height: coin + 'px', top: coin * 0.05 + 'px',
        left: coinBox.w / 2 + (i - (n - 1) / 2) * coin * 1.14 - coin / 2 + 'px',
      }));
      KM.fit(card, cardBox);
      sizeCent();
    }
    // The ¢ and its Erase button both fit inside the card.
    function sizeCent() {
      if (!cent) return;
      // On a short card, Erase sits beside the ¢ instead of under it.
      const side = card.clientHeight < 260;
      card.classList.toggle('side-erase', side);
      const eraseH = side ? 0 : (cent.el.querySelector('.erase-button')?.offsetHeight || 44) + 8;
      cent.svg.style.height = Math.max(60, card.clientHeight * 0.92 - eraseH) + 'px';
    }
    function build(value) {
      n = value ?? 1;
      KM.clearReveal(scene);
      tray.replaceChildren();
      coins = Array.from({ length: n }, () => {
        const el = KM.svgPiece(coinSvg('penny'), 'penny', 'coin penny');
        tray.append(el);
        return el;
      });
      card.replaceChildren();
      card.classList.remove('written');
      card.setAttribute('aria-label', 'a blank card');
      cent = null;
      layout();
      kit.log({ event: 'pennies', n });
    }
    // The card's number is written stroke by stroke; the ¢ waits, light gray, for her finger.
    async function write() {
      if (card.classList.contains('written')) return;
      card.classList.add('written');
      card.setAttribute('aria-label', `${n} cents`);
      const svg = document.createElementNS(KM.SVG, 'svg');
      svg.setAttribute('viewBox', '0 0 200 124');
      svg.classList.add('card-number');
      card.append(svg);
      cent = KMTrace.cell({ n: '¢', kit, index: 0, dots: true, arrows: true });
      cent.el.classList.add('card-cent');
      card.append(cent.el);
      sizeCent();
      kit.log({ event: 'write', n });
      await KMTrace.writeInto(svg, n, { x: 30, y: 12, w: 120, h: 100 }, kit);
      if (!made.querySelector(`[data-n="${n}"]`)) {
        const small = document.createElement('span');
        small.className = 'made-card';
        small.dataset.n = n;
        small.textContent = `${n}¢`;
        made.append(small);
        [...made.children].sort((a, b) => a.dataset.n - b.dataset.n).forEach(c => made.append(c));
      }
    }
    check.addEventListener('click', () => {
      kit.sound.unlock();
      KM.reveal(scene, [{ els: coins, n, label: n }], kit);
      kit.sound.tap();
    });
    const observer = KM.watchSize(scene, layout);
    build(1);
    return {
      setAmount: build,
      again() { build(n); },
      action(id) { if (id === 'write') write(); },
      destroy() { observer.disconnect(); scene.remove(); },
      get cent() { return cent; },
    };
  }
  R['2.3b'] = {
    amounts: { label: 'Pennies', min: 1, max: 5, sequence: [1, 3, 1, 2, 4, 5] },
    actions: [{ id: 'write', label: 'Write' }],
    mount: introducePennies,
  };

  // --- 2.4b Introduce Nickels: one penny, five pennies and a nickel ---
  R['2.4b'] = {
    mount(stage, kit) {
      TKSmall.install();
      const scene = KM.makeScene(stage, 'nickel-intro');
      const groups = [
        { kind: 'penny', n: 1, label: '1¢' }, { kind: 'penny', n: 5, label: '5¢' }, { kind: 'nickel', n: 1, label: '5¢' },
      ].map(group => {
        const holder = document.createElement('div');
        holder.className = 'coin-group';
        holder.dataset.kind = group.kind;
        scene.append(holder);
        const els = Array.from({ length: group.n }, () => {
          const el = KM.svgPiece(coinSvg(group.kind), group.kind, `coin ${group.kind}`);
          holder.append(el);
          return el;
        });
        return { ...group, holder, els };
      });
      const check = KM.checkButton();
      const row = KM.buttonRow(scene, [check]);
      function layout() {
        const w = scene.clientWidth, h = scene.clientHeight - row.offsetHeight - 16;
        const portrait = w < h * 1.1;
        const coin = Math.min(portrait ? w / 4.4 : w / 9.5, h * (portrait ? 0.15 : 0.22), 110);
        // The five pennies sit as four and one more, the way she has learned to see five.
        const fiveSpots = [[0, 0], [1, 0], [2, 0], [3, 0], [0, 1]];
        const sizes = [[coin, coin], [coin * 4.3, coin * 2.2], [coin * 1.25, coin * 1.25]];
        const slots = portrait
          ? sizes.map(([gw, gh], i) => ({ x: (w - gw) / 2, y: h * (0.12 + i * 0.32) - gh / 2, w: gw, h: gh }))
          : (() => {
            const total = sizes.reduce((sum, [gw]) => sum + gw, 0);
            const gap = (w - total) / 4;
            let x = gap;
            return sizes.map(([gw, gh]) => { const box = { x, y: (h - gh) / 2 - coin * 0.3, w: gw, h: gh }; x += gw + gap; return box; });
          })();
        groups.forEach((group, i) => {
          KM.fit(group.holder, slots[i]);
          group.els.forEach((el, j) => {
            const size = group.kind === 'nickel' ? coin * 1.25 : coin;
            const [cx, cy] = group.n === 5 ? fiveSpots[j] : [0, 0];
            Object.assign(el.style, { width: size + 'px', height: size + 'px', left: cx * coin * 1.1 + 'px', top: cy * coin * 1.15 + 'px' });
          });
        });
      }
      check.addEventListener('click', () => {
        kit.sound.unlock();
        KM.reveal(scene, groups.map((group, i) => ({ els: group.els, n: worth(group.kind) * group.n, label: group.label, tone: i === 2 ? 1 : 0 })), kit);
        kit.sound.tap();
      });
      const observer = KM.watchSize(scene, layout);
      layout();
      return { setAmount() {}, again() { KM.clearReveal(scene); }, destroy() { observer.disconnect(); scene.remove(); } };
    },
  };

  // --- The shop: five toys on a shelf, priced 1¢ to 5¢, and her coins ---
  // mode 'buy': she taps a toy, drags coins to the counter, and Count with me counts them; when they make
  // the price, the toy comes down to her. mode 'match' (2.4c): five spots on the counter, each with a
  // cents card, and a dish of 15 pennies and a nickel; Count with me counts the spot she last filled.
  const shopToys = [0, 3, 5, 7, 9];
  function shop(stage, kit, { coins: coinKinds, mode = 'buy', className = '' }) {
    TKSmall.install();
    const scene = KM.makeScene(stage, `shop ${className}`.trim());
    scene.dataset.mode = mode;
    const area = KM.board(scene);
    const shelf = KM.surface(scene, 'shop-shelf', TKSmall.shopShelf());
    const counter = KM.surface(scene, 'shop-counter', TKSmall.shopCounter());
    const dish = KM.surface(scene, 'coin-dish', TKSmall.coinDish());
    const count = KM.countButton();
    const row = KM.buttonRow(scene, [count]);
    let wanted = null;
    let last = null;
    let coin = 50;

    const toys = shopToys.map((index, i) => {
      const toy = document.createElement('button');
      toy.type = 'button';
      toy.className = 'toy shop-toy';
      toy.dataset.price = i + 1;
      toy.setAttribute('aria-label', `${TKToys.names[index]}, ${i + 1} cents`);
      toy.innerHTML = TKToys.svg(index);
      toy.addEventListener('click', () => {
        if (mode !== 'buy' || scene.classList.contains('counting') || toy.classList.contains('bought')) return;
        kit.sound.unlock();
        toys.forEach(t => t.classList.remove('wanted'));
        toy.classList.add('wanted');
        wanted = toy;
        kit.sound.tap();
        kit.log({ event: 'want', price: i + 1 });
      });
      scene.append(toy);
      return toy;
    });
    const tags = [1, 2, 3, 4, 5].map(price => {
      const tag = document.createElement('div');
      tag.className = 'price-card';
      tag.dataset.price = price;
      tag.setAttribute('role', 'img');
      tag.setAttribute('aria-label', `${price} cents`);
      tag.innerHTML = `<svg viewBox="0 0 120 84">${KMArt.centsCard(price)}</svg>`;
      scene.append(tag);
      return tag;
    });

    const zoneNames = mode === 'match' ? ['spot1', 'spot2', 'spot3', 'spot4', 'spot5'] : ['counter'];
    const inZone = zone => pieces.filter(p => p.zone === zone).sort((a, b) => (worth(b.kind) - worth(a.kind)) || (a.order - b.order));
    function arrange(zone) {
      const list = inZone(zone);
      const cols = mode === 'match' ? 2 : 10;
      const rows = mode === 'match' ? 3 : 1;
      list.forEach((p, i) => {
        p.order = i;
        area.place(p, zone, ((i % cols) + 0.5) / cols, Math.min(rows - 1, Math.floor(i / cols) + 0.5) / rows + (mode === 'match' ? 0.5 / rows - 0.5 / rows : 0));
      });
    }
    let dishSpots = [];
    const toDish = p => area.place(p, 'dish', dishSpots[p.slot].fx, dishSpots[p.slot].fy);
    const pieces = coinKinds.map((kind, i) => {
      const across = kind === 'nickel' ? 1.15 : 1;
      const piece = { el: KM.svgPiece(coinSvg(kind), kind, `coin ${kind}`), kind, slot: i, order: 0, zone: 'dish', fx: 0.5, fy: 0.5,
        size: () => ({ w: coin * across, h: coin * across }) };
      area.add(piece);
      KM.draggable(piece, scene, kit, {
        pick: clearLights,
        drop(p, point, cancelled) {
          const zone = !cancelled && point ? area.zoneAt(point, zoneNames, coin * 0.4) : null;
          const from = p.zone;
          if (zone) {
            if (zone !== from) p.order = 99;
            p.zone = zone;
            arrange(zone);
            if (from !== zone && from !== 'dish') arrange(from);
            last = zone;
            kit.sound.tap();
            kit.log({ event: 'pay', zone, count: inZone(zone).length });
          } else {
            toDish(p);
            if (from !== 'dish') arrange(from);
          }
        },
      });
      return piece;
    });

    function clearLights() {
      kit.countAlong.cancel();
      scene.classList.remove('counting', 'all-lit');
      pieces.forEach(p => p.el.classList.remove('lit', 'now'));
      KM.clearReveal(scene);
    }

    function layout() {
      const W = scene.clientWidth, H = scene.clientHeight - row.offsetHeight - 16;
      const shopW = Math.min(W, H * 1.5);
      const left = (W - shopW) / 2;
      const shelfH = H * (mode === 'match' ? 0.3 : 0.44), counterH = H - shelfH;
      KM.fit(shelf, { x: left, y: 0, w: shopW, h: shelfH });
      KM.fit(counter, { x: left - 4, y: shelfH, w: shopW + 8, h: counterH });
      const slotW = shopW * 0.92 / 5;
      const toy = Math.min(slotW * 0.82, shelfH * 0.56);
      const tagW = Math.min(slotW * 0.8, toy * 0.9), tagH = tagW * 0.7;
      toys.forEach((t, i) => {
        const x = left + shopW * 0.04 + slotW * (i + 0.5);
        if (!t.classList.contains('bought')) {
          Object.assign(t.style, { width: toy + 'px', height: toy + 'px', left: x - toy / 2 + 'px', top: shelfH * 0.42 - toy * 0.86 + 'px' });
        }
        // In the shop each price card stands under its toy; in matching it lies on the counter by its spot.
        const tagY = mode === 'match' ? shelfH + counterH * 0.02 : shelfH * 0.5;
        KM.fit(tags[i], { x: x - tagW / 2, y: tagY, w: tagW, h: tagH });
      });
      if (mode === 'match') {
        coin = Math.max(26, Math.min(slotW / 2.25, counterH / 6.4, 64));
        for (let i = 0; i < 5; i += 1) {
          const x = left + shopW * 0.04 + slotW * i;
          area.zones[`spot${i + 1}`] = { x: x + slotW * 0.05, y: shelfH + counterH * 0.02 + tagH + 4, w: slotW * 0.9, h: coin * 3.4 };
        }
        const dishTop = shelfH + counterH * 0.02 + tagH + coin * 3.4 + 10;
        const dishH = Math.min(coin * 3.2, H - dishTop - 4), dishW = Math.min(shopW * 0.94, coin * 11);
        const box = { x: left + (shopW - dishW) / 2, y: dishTop, w: dishW, h: dishH };
        KM.fit(dish, box);
        area.zones.dish = { x: box.x + dishW * 0.07, y: box.y + dishH * 0.04, w: dishW * 0.86, h: dishH * 0.62 };
        dishSpots = pieces.map((p, i) => (p.kind === 'nickel' ? { fx: 0.06, fy: 0.5 }
          : { fx: 0.16 + ((i - 1) % 8) * 0.115, fy: (i - 1) < 8 ? 0.3 : 0.78 }));
      } else {
        const payW = shopW * 0.7;
        coin = Math.max(28, Math.min(payW / 7, counterH / 3.6, 70));
        area.zones.counter = { x: left + shopW * 0.04, y: shelfH + 6, w: payW, h: coin * 1.2 };
        const dishW = coin * 6.6, dishH = coin * 2.4;
        const box = { x: left + shopW * 0.96 - dishW, y: shelfH + coin * 1.35 + 12, w: dishW, h: dishH };
        KM.fit(dish, box);
        area.zones.dish = { x: box.x + coin * 0.4, y: box.y, w: dishW - coin * 0.8, h: dishH * 0.9 };
        dishSpots = pieces.map((p, i) => (coinKinds.length <= 6
          ? (p.kind === 'nickel' ? { fx: 0.12, fy: 0.5 } : { fx: 0.32 + ((coinKinds.includes('nickel') ? i - 1 : i) % 3) * 0.24, fy: (coinKinds.includes('nickel') ? i - 1 : i) < 3 ? 0.3 : 0.72 })
          : { fx: ((i % 5) + 0.5) / 5, fy: i < 5 ? 0.3 : 0.72 }));
        boughtSpot = { x: left + shopW * 0.06, y: shelfH + coin * 1.35 + 12, w: Math.min(toy, dishH * 1.1) };
      }
      pieces.forEach(p => { if (p.zone === 'dish') toDish(p); });
      zoneNames.forEach(arrange);
      toys.filter(t => t.classList.contains('bought')).forEach((t, i) => {
        Object.assign(t.style, { left: boughtSpot.x + i * boughtSpot.w * 0.5 + 'px', top: boughtSpot.y + 'px', width: boughtSpot.w + 'px', height: boughtSpot.w + 'px' });
      });
      area.relayout();
    }
    let boughtSpot = { x: 0, y: 0, w: 0 };

    function giveBack() {
      clearLights();
      pieces.forEach(p => { p.el.classList.remove('away'); p.zone = 'dish'; toDish(p); });
      toys.forEach(t => t.classList.remove('bought', 'wanted'));
      wanted = null;
      last = null;
      layout();
      kit.log({ event: 'give-back' });
    }

    count.addEventListener('click', async () => {
      if (scene.classList.contains('counting')) return;
      kit.sound.unlock();
      KM.clearReveal(scene);
      const zone = mode === 'match' ? last : 'counter';
      const paid = zone ? inZone(zone) : [];
      const done = await kit.countAlong(scene, paid.map(p => p.el));
      if (!done) return;
      const total = paid.reduce((sum, p) => sum + worth(p.kind), 0);
      if (mode === 'match' && zone) {
        KM.reveal(scene, [{ els: paid.map(p => p.el), n: total, label: `${total}¢` }], kit);
        kit.log({ event: 'counted', zone, total, matches: total === +zone.slice(4) });
      } else if (mode === 'buy' && wanted && total === +wanted.dataset.price) {
        // The storekeeper takes the coins, and the toy comes down to her.
        paid.forEach(p => { p.el.classList.add('away'); p.zone = 'till'; p.el.dataset.zone = 'till'; });
        wanted.classList.remove('wanted');
        wanted.classList.add('bought');
        kit.sound.tap();
        kit.log({ event: 'bought', price: +wanted.dataset.price });
        wanted = null;
        layout();
      }
    });
    const observer = KM.watchSize(scene, layout);
    layout();
    return {
      setAmount() {},
      again: giveBack,
      action(id) { if (id === 'give-back') giveBack(); },
      destroy() { kit.countAlong.cancel(); observer.disconnect(); scene.remove(); },
      pieces, toys,
    };
  }

  R['2.3c'] = {
    actions: [{ id: 'give-back', label: 'Give back' }],
    mount: (stage, kit) => shop(stage, kit, { coins: Array(5).fill('penny') }),
  };

  // 2.4c: matching coins to the cents cards first; Play store switches to buying with 5 pennies and a nickel.
  R['2.4c'] = {
    actions: [{ id: 'store', label: 'Play store' }, { id: 'give-back', label: 'Give back' }],
    mount(stage, kit) {
      let inner = null;
      let mode = 'match';
      const start = () => {
        inner?.destroy();
        inner = mode === 'match'
          ? shop(stage, kit, { mode: 'match', coins: ['nickel', ...Array(15).fill('penny')], className: 'match-coins' })
          : shop(stage, kit, { coins: ['nickel', ...Array(5).fill('penny')] });
        kit.log({ event: 'shop-mode', mode });
      };
      start();
      return {
        setAmount() {},
        again() { inner.again(); },
        action(id) {
          if (id === 'store') { mode = mode === 'match' ? 'buy' : 'match'; start(); } else inner.action(id);
        },
        destroy() { inner.destroy(); },
        get inner() { return inner; },
        get mode() { return mode; },
      };
    },
  };

  R['2.1a'] = { icon: 'fingers' };
  R['2.3a'] = { icon: 'fingers' };
})();

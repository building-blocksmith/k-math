/* Week 4, Combinations That Make 10: Lessons 4.1 to 4.4. */
(() => {
  const R = KM.registry;

  // --- 4.1b Count to 10, with a crab that needs five legs on each side ---
  const crab = {
    id: 'crab', label: 'Crab',
    draw(n, holder, kit) {
      const box = document.createElement('div');
      box.className = 'count-svg crab';
      box.setAttribute('role', 'img');
      holder.append(box);
      const legs = [0, 0];
      const draw = () => {
        box.innerHTML = `<svg viewBox="0 0 520 340">${KMArt.crab(legs[0], legs[1])}</svg>`;
        box.setAttribute('aria-label', `a crab with ${legs[0] + legs[1]} legs`);
      };
      draw();
      // A tap on either side of the crab gives that side a leg, up to five.
      box.addEventListener('click', event => {
        kit.sound.unlock();
        const r = box.getBoundingClientRect();
        const side = event.clientX < r.left + r.width / 2 ? 0 : 1;
        if (legs[side] >= 5) return;
        legs[side] += 1;
        draw();
        kit.sound.tap();
        kit.log({ event: 'leg', side, legs: legs.slice() });
      });
      return {
        box,
        layout(w, h) {
          const s = Math.min(w * 0.94 / 520, h * 0.94 / 340);
          KM.fit(box, { x: (w - 520 * s) / 2, y: (h - 340 * s) / 2, w: 520 * s, h: 340 * s });
        },
        // Left side front to back, then right side front to back.
        items: () => [...box.querySelectorAll('.leg[data-side="0"]'), ...box.querySelectorAll('.leg[data-side="1"]')],
        legs,
      };
    },
  };
  R['4.1b'] = KM.countTo(10, crab);
  R['4.1c'] = KM.fiveMore(10);

  // --- Workbook pages 13 to 16 ---
  R['4.1d'] = KMPage.definition(13, '4.1');
  R['4.2c'] = KMPage.definition(14, '4.2');
  R['4.3c'] = KMPage.definition(15, '4.3');
  R['4.4c'] = KMPage.definition(16, '4.4');

  // --- 4.2a Hidden Counters: five blocks split between an open hand and a closed one ---
  // The amount is how many stay in the open hand; the closed hand hides the rest.
  R['4.2a'] = {
    amounts: { label: 'In the open hand', min: 0, max: 5, sequence: [3, 1, 2, 4, 5, 0] },
    actions: [{ id: 'hide', label: 'Hide' }],
    mount(stage, kit) {
      const scene = KM.makeScene(stage, 'two-hands');
      const sides = [0, 1].map(i => {
        const spot = document.createElement('div');
        spot.className = 'hand-spot';
        spot.dataset.side = i;
        scene.append(spot);
        return spot;
      });
      const cover = document.createElement('button');
      cover.type = 'button';
      cover.className = 'closed-hand';
      cover.setAttribute('aria-label', 'closed hand');
      cover.innerHTML = TKFrames.hand('right');
      scene.append(cover);
      let open = 3;
      let hidden = false;
      let blocks = [];
      function layout() {
        const w = scene.clientWidth, h = scene.clientHeight;
        const size = Math.min(w / 8, h / 4.5, 84);
        const spotW = size * 3.4, spotH = size * 2.4;
        const gap = hidden ? w * 0.06 : 0;
        const together = !hidden;
        sides.forEach((spot, i) => KM.fit(spot, together
          ? { x: (w - spotW * 1.6) / 2, y: (h - spotH) / 2, w: spotW * 1.6, h: spotH }
          : { x: i ? w / 2 + gap / 2 : w / 2 - gap / 2 - spotW, y: (h - spotH) / 2, w: spotW, h: spotH }));
        // Blocks sit as a loose line in their hand's spot.
        const groups = together ? [blocks] : [blocks.slice(0, open), blocks.slice(open)];
        groups.forEach((group, g) => {
          const spot = sides[together ? 0 : g].getBoundingClientRect();
          const sb = scene.getBoundingClientRect();
          group.forEach((b, i) => {
            const cols = Math.min(group.length, together ? 5 : 3);
            const col = i % cols, row = Math.floor(i / cols);
            Object.assign(b.style, { width: size + 'px', height: size + 'px',
              left: spot.left - sb.left + spot.width / 2 + (col - (cols - 1) / 2) * size * 1.08 - size / 2 + 'px',
              top: spot.top - sb.top + spot.height / 2 + (row - (Math.ceil(group.length / cols) - 1) / 2) * size * 1.08 - size / 2 + 'px' });
          });
        });
        const hs = sides[1].getBoundingClientRect(), sb = scene.getBoundingClientRect();
        const cw = spotW * 1.05, ch = cw * 1.1;
        KM.fit(cover, { x: hs.left - sb.left + (spotW - cw) / 2, y: hs.top - sb.top + (spotH - ch) / 2, w: cw, h: ch });
      }
      function build(value) {
        open = value ?? 3;
        hidden = false;
        KM.clearReveal(scene);
        blocks.forEach(b => b.remove());
        blocks = Array.from({ length: 5 }, () => { const b = KM.block('maple'); b.classList.add('hand-block'); scene.append(b); return b; });
        scene.classList.remove('hidden', 'opened');
        layout();
        kit.log({ event: 'five' });
      }
      function hide() {
        hidden = true;
        KM.clearReveal(scene);
        scene.classList.add('hidden');
        scene.classList.remove('opened');
        layout();
        kit.sound.tap();
        kit.log({ event: 'hide', open, closed: 5 - open });
      }
      cover.addEventListener('click', () => {
        if (!hidden) return;
        kit.sound.unlock();
        scene.classList.add('opened');
        kit.sound.tap();
        kit.log({ event: 'open-hand', closed: 5 - open });
        const inHand = blocks.slice(open);
        setTimeout(() => KM.reveal(scene, [inHand.length ? { els: inHand, n: inHand.length } : { els: [sides[1]], n: 0 }], kit), 300 / kit.drawPace());
      });
      const observer = KM.watchSize(scene, layout);
      build(3);
      return {
        setAmount: build,
        again() { build(open); },
        action(id) { if (id === 'hide') hide(); },
        destroy() { observer.disconnect(); scene.remove(); },
      };
    },
  };

  // --- 4.2b Hidden Counters on the Ten-Frame: she fills it; a card slides over the right-most blocks ---
  R['4.2b'] = {
    amounts: { label: 'Under the card', min: 0, max: 5, sequence: [2, 1, 3, 5, 4, 0] },
    mount(stage, kit) {
      const scene = KM.makeScene(stage, 'frame-card');
      const frame = KM.tenFrame();
      scene.append(frame);
      const cells = [...frame.querySelectorAll('.cell')];
      const card = document.createElement('button');
      card.type = 'button';
      card.className = 'index-card';
      card.setAttribute('aria-label', 'index card');
      scene.append(card);
      let under = 2;
      let cell = 60;
      function layout() {
        const w = scene.clientWidth, h = scene.clientHeight;
        cell = Math.min(w * 0.94 / 10.4, h * 0.3, 110);
        frame.style.setProperty('--cell', cell + 'px');
        const fw = cell * 10.36, fh = cell * 1.24;
        KM.placeFrame(frame, { x: 0, y: (h - fh) / 2, w, h: fh });
        placeCard();
      }
      function placeCard() {
        const fb = frame.getBoundingClientRect(), sb = scene.getBoundingClientRect();
        const covered = scene.classList.contains('covered') ? under : 0;
        const cw = Math.max(cell * 0.5, covered * cell + cell * 0.3), ch = cell * 1.9;
        const right = fb.right - sb.left + cell * 0.2;
        KM.fit(card, covered
          ? { x: right - cw, y: fb.top - sb.top - (ch - fb.height) / 2, w: cw, h: ch }
          : { x: right + cell * 0.4 - cell * 0.5, y: fb.top - sb.top - ch - cell * 0.3, w: cell * 2.6, h: ch });
      }
      function full() { return cells.every(c => c.firstChild); }
      function build(value) {
        under = value ?? 2;
        KM.clearReveal(scene);
        cells.forEach(c => c.replaceChildren());
        scene.classList.remove('covered', 'lifted');
        layout();
        kit.log({ event: 'under', n: under });
      }
      frame.addEventListener('click', event => {
        if (scene.classList.contains('covered')) return;
        kit.sound.unlock();
        const filled = cells.filter(c => c.firstChild).length;
        if (event.target.closest('.block')) { if (filled) cells[filled - 1].replaceChildren(); } else if (filled < 10) cells[filled].append(KM.block('maple'));
        kit.sound.tap();
        kit.log({ event: 'frame', filled: cells.filter(c => c.firstChild).length });
        if (full()) {
          // The card slides over the right-most blocks.
          setTimeout(() => {
            scene.classList.add('covered');
            placeCard();
            kit.log({ event: 'covered', under });
          }, 400 / kit.drawPace());
        }
      });
      card.addEventListener('click', () => {
        if (!scene.classList.contains('covered')) return;
        kit.sound.unlock();
        scene.classList.add('lifted');
        kit.sound.tap();
        kit.log({ event: 'lift-card', under });
        const hiddenBlocks = cells.slice(10 - under).map(c => c.firstChild);
        const seen = cells.slice(0, 10 - under).map(c => c.firstChild);
        setTimeout(() => KM.reveal(scene, [
          { els: seen, n: seen.length, tone: 0 },
          under ? { els: hiddenBlocks, n: under, tone: 1 } : { box: (b => ({ x: b.right - scene.getBoundingClientRect().left, y: b.top - scene.getBoundingClientRect().top, w: 2, h: b.height }))(frame.getBoundingClientRect()), n: 0, tone: 1 },
        ], kit), 300 / kit.drawPace());
      });
      const observer = KM.watchSize(scene, layout);
      build(2);
      return {
        setAmount: build,
        again() { build(under); },
        destroy() { observer.disconnect(); scene.remove(); },
      };
    },
  };

  // --- 4.3a Write Numbers 0-10: the adult's card writes itself; she writes hers on writing lines ---
  R['4.3a'] = {
    amounts: { label: 'Number', min: 0, max: 10, sequence: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10] },
    actions: [{ id: 'write', label: 'Write' }],
    toggles: [{ id: 'faint', label: 'Faint number', value: false }],
    mount(stage, kit, { settings }) {
      const scene = KM.makeScene(stage, 'write-cards');
      const svgNS = KM.SVG;
      const mk = (cls, label) => {
        const card = document.createElement('div');
        card.className = `index-card-face ${cls}`;
        card.setAttribute('aria-label', label);
        card.innerHTML = `<svg viewBox="0 0 160 200"><g class="lines"></g><g class="faint"></g><g class="written-number"></g><g class="ink"></g></svg>`;
        scene.append(card);
        return card;
      };
      const mine = mk('adult-card', 'the grown-up\'s card');
      const hers = mk('her-card', 'her card');
      const stack = document.createElement('div');
      stack.className = 'card-stack';
      stack.setAttribute('aria-label', 'her number cards');
      scene.append(stack);
      const erase = KM.childButton('Erase', 'erase-button');
      scene.append(erase);
      const herSvg = hers.querySelector('svg');
      KMTrace.writingLines(hers.querySelector('.lines'), { x: 14, y: 24, w: 132, h: 152 });
      KMTrace.writingLines(mine.querySelector('.lines'), { x: 14, y: 24, w: 132, h: 152 });
      const box = { x: 14, y: 24, w: 132, h: 152 };
      let n = 0;
      let faintOn = !!settings.faint;
      let lines = [];
      let current = null;
      KMTrace.inkSurface(herSvg, kit, {
        start(point) { current = { points: [point], path: KMTrace.el('path', { class: 'pencil' }, hers.querySelector('.ink')) }; current.path.setAttribute('d', KMTrace.inkPath(current.points)); return true; },
        move(points) { current.points.push(...points); current.path.setAttribute('d', KMTrace.inkPath(current.points)); },
        end() {
          if (current.points.length === 1) current.points.push([current.points[0][0] + 0.1, current.points[0][1] + 0.1]);
          current.path.setAttribute('d', KMTrace.inkPath(current.points));
          lines.push(current);
          current = null;
          kit.log({ event: 'her-line', lines: lines.length });
        },
        cancel() { current?.path.remove(); current = null; },
      });
      erase.addEventListener('click', () => {
        kit.sound.unlock();
        const last = lines.pop();
        if (last) last.path.remove();
        kit.sound.tap();
        kit.log({ event: 'erase-line', left: lines.length });
      });
      function showFaint() {
        const g = hers.querySelector('.faint');
        g.replaceChildren();
        if (faintOn) KMTrace.faintGlyph(g, n, box);
      }
      function layout() {
        const w = scene.clientWidth, h = scene.clientHeight;
        const stackH = Math.min(90, h * 0.16);
        const room = h - stackH - 24;
        const cw = Math.min(w * 0.36, room * 0.8 * 0.8), ch = cw * 1.25;
        const gap = Math.min(w * 0.08, 60);
        const top = (room - ch) / 2;
        KM.fit(mine, { x: w / 2 - gap / 2 - cw, y: top, w: cw, h: ch });
        KM.fit(hers, { x: w / 2 + gap / 2, y: top, w: cw, h: ch });
        const eb = Math.max(56, Math.min(72, cw * 0.3));
        KM.fit(erase, { x: Math.min(w - eb - 4, w / 2 + gap / 2 + cw + 12), y: top + ch - eb, w: eb, h: eb });
        if (w / 2 + gap / 2 + cw + 12 + eb > w) KM.fit(erase, { x: w / 2 + gap / 2 + cw - eb, y: top + ch + 8, w: eb, h: eb });
        KM.fit(stack, { x: 0, y: h - stackH, w, h: stackH });
      }
      // Her finished card goes onto the stack, and a fresh pair of cards comes out.
      function keep() {
        if (!lines.length) return;
        const small = document.createElement('div');
        small.className = 'stack-card';
        small.dataset.n = n;
        small.innerHTML = `<svg viewBox="0 0 160 200">${hers.querySelector('.ink').outerHTML}</svg>`;
        stack.append(small);
        kit.log({ event: 'kept', n, cards: stack.children.length });
      }
      function build(value) {
        if (value !== n || value === undefined) keep();
        n = value ?? 0;
        mine.querySelector('.written-number').replaceChildren();
        hers.querySelector('.ink').replaceChildren();
        lines = [];
        showFaint();
        layout();
        kit.log({ event: 'number', n });
      }
      const observer = KM.watchSize(scene, layout);
      build(0);
      return {
        setAmount: build,
        again() { hers.querySelector('.ink').replaceChildren(); lines = []; mine.querySelector('.written-number').replaceChildren(); },
        action(id) { if (id === 'write') KMTrace.writeInto(mine.querySelector('.written-number'), n, box, kit); },
        setting(id, value) { if (id === 'faint') { faintOn = value; showFaint(); } },
        destroy() { observer.disconnect(); scene.remove(); },
        get lines() { return lines.length; },
      };
    },
  };

  // Cards 0 to 10 in a grid inside a box. Returns each card's box.
  function cardGrid(count, box, { cols: wantCols } = {}) {
    let best = null;
    for (let cols = wantCols || 1; cols <= (wantCols || count); cols += 1) {
      const rows = Math.ceil(count / cols);
      const cw = Math.min(box.w / (cols * 1.12), box.h / (rows * 1.12) / 1.35);
      if (!best || cw > best.cw) best = { cols, rows, cw };
    }
    const { cols, rows, cw } = best;
    const ch = cw * 1.35;
    const gx = cw * 0.12, gy = ch * 0.1;
    const x0 = box.x + (box.w - cols * cw - (cols - 1) * gx) / 2, y0 = box.y + (box.h - rows * ch - (rows - 1) * gy) / 2;
    return Array.from({ length: count }, (_, i) => ({ x: x0 + (i % cols) * (cw + gx), y: y0 + Math.floor(i / cols) * (ch + gy), w: cw, h: ch }));
  }

  // --- 4.3b Find Pairs That Make 10 ---
  // Cards 0 to 10 face up. The adult picks a card; she builds it with light blocks, fills the frame with
  // dark ones, then taps the card that goes with it, and the pair moves aside.
  R['4.3b'] = {
    amounts: { label: 'Card', min: 0, max: 10, sequence: KM.guideOrder(8, [0, 1, 2, 3, 4, 5, 6, 7, 9, 10], 43) },
    mount(stage, kit) {
      const scene = KM.makeScene(stage, 'pairs-ten');
      const frame = KM.tenFrame();
      scene.append(frame);
      const cells = [...frame.querySelectorAll('.cell')];
      const cards = Array.from({ length: 11 }, (_, i) => {
        const card = TKNumbers.card(i, { className: 'tappable' });
        scene.append(card);
        card.addEventListener('click', () => pick(i));
        return card;
      });
      // There is one 5 card, so for 5 a second 5 card slides in to be its partner (see the map's choices).
      const twin = TKNumbers.card(5, { className: 'tappable twin' });
      twin.dataset.twin = '1';
      scene.append(twin);
      twin.addEventListener('click', () => pick(11));
      cards.push(twin);
      const pairs = document.createElement('div');
      pairs.className = 'pair-shelf';
      scene.append(pairs);
      let start = 8;
      let found = [];
      function layout() {
        const w = scene.clientWidth, h = scene.clientHeight;
        const cell = Math.min(w * 0.94 / 10.4, h * 0.13, 84);
        frame.style.setProperty('--cell', cell + 'px');
        const fw = cell * 10.36, fh = cell * 1.24;
        KM.placeFrame(frame, { x: 0, y: h * 0.04, w, h: fh });
        const shelfH = Math.min(h * 0.2, 110);
        KM.fit(pairs, { x: 0, y: h - shelfH, w, h: shelfH });
        const area = { x: w * 0.02, y: h * 0.04 + fh + 16, w: w * 0.96, h: h - shelfH - fh - h * 0.04 - 28 };
        const showTwin = start === 5 && !found.includes(11);
        twin.hidden = !(start === 5 || found.includes(11));
        const free = cards.filter((c, i) => !found.includes(i) && (i < 11 || showTwin));
        cardGrid(showTwin ? 12 : 11, area, { cols: w > h ? 6 : 4 }).forEach((b, k) => { if (free[k]) KM.fit(free[k], b); });
        // Found pairs sit side by side on the shelf.
        const pw = Math.min(shelfH * 0.74 / 1.35, w / 13);
        const pairList = [];
        for (let i = 0; i < found.length; i += 2) pairList.push(found.slice(i, i + 2));
        pairList.forEach((pair, p) => pair.forEach((i, k) => KM.fit(cards[i], { x: 12 + p * pw * 2.5 + k * pw * 1.08, y: h - shelfH + (shelfH - pw * 1.35) / 2, w: pw, h: pw * 1.35 })));
      }
      function fill() {
        const filled = cells.filter(c => c.firstChild).length;
        return { filled, light: cells.filter(c => c.querySelector('.maple')).length };
      }
      frame.addEventListener('click', event => {
        kit.sound.unlock();
        KM.clearReveal(scene);
        const { filled, light } = fill();
        if (event.target.closest('.block')) { if (filled) cells[filled - 1].replaceChildren(); } else if (filled < 10) {
          cells[filled].append(KM.block(light < start && filled === light ? 'maple' : 'walnut'));
        }
        kit.sound.tap();
        kit.log({ event: 'frame', light: fill().light, dark: fill().filled - fill().light });
      });
      function pick(i) {
        if (found.includes(i)) return;
        kit.sound.unlock();
        const value = i === 11 ? 5 : i;
        if (i === start) return;
        if (value + start === 10 && !found.includes(start)) {
          found.push(start, i);
          kit.sound.tap();
          kit.log({ event: 'pair', a: start, b: value });
          layout();
        } else {
          cards[i].classList.remove('nudge');
          void cards[i].offsetWidth;
          cards[i].classList.add('nudge');
          kit.log({ event: 'not-pair', a: start, b: value });
        }
      }
      function build(value) {
        start = value ?? 8;
        KM.clearReveal(scene);
        cells.forEach(c => c.replaceChildren());
        cards.forEach(c => c.classList.remove('start'));
        cards[start].classList.add('start');
        layout();
        kit.log({ event: 'start-card', n: start });
      }
      const observer = KM.watchSize(scene, layout);
      build(8);
      return {
        setAmount: build,
        again() { found = []; build(start); },
        destroy() { observer.disconnect(); scene.remove(); },
        get found() { return found; },
      };
    },
  };

  // --- 4.4a Read Written Numbers: eleven cards face down; Check shows the card's amount in blocks ---
  R['4.4a'] = {
    mount(stage, kit) {
      const scene = KM.makeScene(stage, 'read-cards');
      const order = KM.shuffle([0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10], KM.seeded(44));
      const cards = order.map(n => {
        const card = TKNumbers.card(n, { faceUp: false, className: 'tappable' });
        card.addEventListener('click', () => {
          if (card.classList.contains('face-up')) return;
          kit.sound.unlock();
          TKNumbers.turn(card, true);
          last = card;
          KM.clearReveal(scene);
          kit.sound.tap();
          kit.log({ event: 'turned', n });
        });
        scene.append(card);
        return card;
      });
      const frame = KM.tenFrame('read-frame');
      scene.append(frame);
      const check = KM.checkButton();
      const row = KM.buttonRow(scene, [check]);
      let last = null;
      function layout() {
        const w = scene.clientWidth, h = scene.clientHeight - row.offsetHeight - 16;
        const cell = Math.min(w * 0.94 / 10.4, h * 0.12, 70);
        frame.style.setProperty('--cell', cell + 'px');
        const fw = cell * 10.36, fh = cell * 1.24;
        KM.placeFrame(frame, { x: 0, y: h - fh, w, h: fh });
        cardGrid(11, { x: 0, y: 0, w, h: h - fh - 20 }, { cols: w > h ? 6 : 4 }).forEach((b, i) => KM.fit(cards[i], b));
      }
      check.addEventListener('click', () => {
        kit.sound.unlock();
        const cells = [...frame.querySelectorAll('.cell')];
        cells.forEach(c => c.replaceChildren());
        if (!last) return;
        const n = +last.dataset.n;
        const blocks = cells.slice(0, n).map(c => { const b = KM.block('maple'); c.append(b); return b; });
        frame.classList.add('shown');
        KM.reveal(scene, [n ? { els: blocks, n } : { els: [frame], n: 0 }], kit);
        kit.sound.tap();
      });
      const observer = KM.watchSize(scene, layout);
      layout();
      return {
        setAmount() {},
        again() {
          cards.forEach(c => TKNumbers.turn(c, false));
          last = null;
          frame.classList.remove('shown');
          frame.querySelectorAll('.cell').forEach(c => c.replaceChildren());
          KM.clearReveal(scene);
        },
        destroy() { observer.disconnect(); scene.remove(); },
      };
    },
  };

  // --- 4.4b Make 10 Memory Game: 22 cards face down; pairs that make 10 are kept ---
  R['4.4b'] = {
    mount(stage, kit) {
      const scene = KM.makeScene(stage, 'memory');
      const frame = KM.tenFrame('helper-frame');
      scene.append(frame);
      const check = KM.checkButton();
      const row = KM.buttonRow(scene, [check]);
      let cards = [];
      let up = [];
      let kept = [];
      let busy = false;
      let turnOf = 'her';
      // Two piles for kept pairs: hers on the left, the grown-up's on the right. The pile whose turn it is glows.
      const piles = ['her', 'adult'].map(who => {
        const pile = document.createElement('div');
        pile.className = `kept-pile ${who}`;
        pile.dataset.who = who;
        pile.setAttribute('aria-label', who === 'her' ? 'her pairs' : 'the grown-up\'s pairs');
        scene.append(pile);
        return pile;
      });
      function layout() {
        const w = scene.clientWidth, h = scene.clientHeight - row.offsetHeight - 16;
        const cell = Math.min(w * 0.6 / 10.4, h * 0.1, 56);
        frame.style.setProperty('--cell', cell + 'px');
        const fw = cell * 10.36, fh = cell * 1.24;
        KM.placeFrame(frame, { x: 0, y: h - fh, w, h: fh });
        const pileW = Math.max(54, (w - fw) / 2 - 16), pileH = Math.max(fh, cell * 1.8);
        piles.forEach((pile, i) => KM.fit(pile, { x: i ? w - pileW : 0, y: h - pileH, w: pileW, h: pileH }));
        piles.forEach(pile => pile.classList.toggle('turn', pile.dataset.who === turnOf));
        const grid = cardGrid(22, { x: 0, y: 0, w, h: h - pileH - 14 }, { cols: w > h * 1.2 ? 8 : w > h * 0.8 ? 6 : 5 });
        cards.forEach((card, i) => {
          if (!card.dataset.keptBy) { KM.fit(card, grid[i]); return; }
          // A kept card sits small on its pile, fanned a little.
          const pile = piles.find(p => p.dataset.who === card.dataset.keptBy).getBoundingClientRect();
          const sb = scene.getBoundingClientRect();
          const k = +card.dataset.keptAt;
          const cw = Math.min(pileH * 0.8 / 1.35, grid[0].w * 0.6);
          KM.fit(card, { x: pile.left - sb.left + 6 + k * Math.min(14, (pileW - cw - 12) / 10), y: pile.top - sb.top + (pileH - cw * 1.35) / 2, w: cw, h: cw * 1.35 });
        });
      }
      function showOnFrame(values) {
        const cells = [...frame.querySelectorAll('.cell')];
        cells.forEach(c => c.replaceChildren());
        const [a, b] = values;
        const groups = [];
        const light = cells.slice(0, Math.min(10, a)).map(c => { const x = KM.block('maple'); c.append(x); return x; });
        if (light.length) groups.push({ els: light, n: light.length, tone: 0 });
        if (b !== undefined) {
          const dark = cells.slice(a, Math.min(10, a + b)).map(c => { const x = KM.block('walnut'); c.append(x); return x; });
          if (dark.length) groups.push({ els: dark, n: dark.length, tone: 1 });
        }
        return groups;
      }
      function build() {
        cards.forEach(c => c.remove());
        const values = KM.shuffle([...Array(11).keys(), ...Array(11).keys()], KM.seeded(Math.floor(performance.now())));
        cards = values.map(n => {
          const card = TKNumbers.card(n, { faceUp: false, className: 'tappable' });
          card.addEventListener('click', () => turn(card));
          scene.append(card);
          return card;
        });
        up = [];
        kept = [];
        busy = false;
        turnOf = 'her';
        KM.clearReveal(scene);
        frame.querySelectorAll('.cell').forEach(c => c.replaceChildren());
        layout();
        kit.log({ event: 'deal', order: values });
      }
      function turn(card) {
        if (busy || card.classList.contains('face-up') || card.classList.contains('kept')) return;
        kit.sound.unlock();
        KM.clearReveal(scene);
        TKNumbers.turn(card, true);
        up.push(card);
        kit.sound.tap();
        kit.log({ event: 'turned', n: +card.dataset.n });
        if (up.length < 2) return;
        const [a, b] = up.map(c => +c.dataset.n);
        busy = true;
        if (a + b === 10) {
          setTimeout(() => {
            up.forEach(c => {
              c.classList.add('kept');
              c.dataset.keptBy = turnOf;
              c.dataset.keptAt = cards.filter(x => x.dataset.keptBy === turnOf).length - 1;
            });
            kept.push(a, b);
            kit.log({ event: 'kept', a, b, by: turnOf });
            up = [];
            busy = false;
            nextTurn();
          }, 900 / kit.drawPace());
        } else {
          setTimeout(() => {
            up.forEach(c => TKNumbers.turn(c, false));
            kit.log({ event: 'turned-back', a, b });
            up = [];
            busy = false;
            nextTurn();
          }, 1800 / kit.drawPace());
        }
      }
      function nextTurn() {
        turnOf = turnOf === 'her' ? 'adult' : 'her';
        layout();
        kit.log({ event: 'turn', who: turnOf });
      }
      check.addEventListener('click', () => {
        kit.sound.unlock();
        const values = up.map(c => +c.dataset.n);
        if (!values.length) return;
        KM.reveal(scene, showOnFrame(values), kit);
        kit.sound.tap();
      });
      const observer = KM.watchSize(scene, layout);
      build();
      return {
        setAmount() {},
        again: build,
        destroy() { observer.disconnect(); scene.remove(); },
        get kept() { return kept; },
        get cards() { return cards; },
        get turn() { return turnOf; },
      };
    },
  };

  R['4.1a'] = { icon: 'fingers' };
})();

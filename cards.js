/* Number card engines, first used in Unit 2 and reused in later units.

   KM.cardGrid(count, box, { cols }) gives each card's box in a grid that fills the box (as 4.3b's).
   KM.nameCards (5.2a): cards face up, scattered at slants. She taps the card the adult names; it lifts.
     Check shows its amount on a ten-frame; Next round sets it aside on a pile.
   KM.relay (6.2a, 8.3a; 20.1a and 21.3a with cards to 20): number cards lying around TK Math's living
     room and a basket by the adult. She drags the called card to the basket (or, with bring, taps it); Check shows its amount in
     blocks on the ten-frame (two frames past 10). called(deal) gives the order the adult calls the
     numbers in (20.1a): the panel names the number to call, Next round moves to the next one (a new order
     once all are called), and Check lights the called card and shows its amount.
   KM.cardRow (6.3a, 7.4a; Units 3 and 4 with other card sets): cards scattered face up and a row of slots.
     She drags cards into the slots; a card dropped on a filled slot swaps with it. options:
       values     the cards, in the row's right order (default 0 to 10)
       turnOver   Turn over turns one card in the row face down, each card once, in random order; she taps
                  it to turn it back
       check      a Check button that shows faint numbers under the slots and rings the cards in place;
                  'slide' also slides any card out of place into its spot first (11.1a)
     Mix up (action 'mix') scatters them again.
   KM.goFish (7.3a, 8.4a; also 10.3a, 13.3a, 19.2a, 28.4a, 30.4a): Make 10 Go Fish with two sets of cards
     0 to 10. Her hand face up at the bottom, the adult's face down at the top, the pond face down between.
     The adult holds My cards to see their hand. Each player's pairs stay in front of them, and no winner
     is named. A helper ten-frame sits below; Check shows the lifted card or the last pair on it. */
(() => {
  KM.cardGrid = function cardGrid(count, box, { cols: wantCols, ratio = 1.35, gap = 0.12 } = {}) {
    let best = null;
    for (let cols = wantCols || 1; cols <= (wantCols || count); cols += 1) {
      const rows = Math.ceil(count / cols);
      const cw = Math.min(box.w / (cols * (1 + gap)), box.h / (rows * (1 + gap * 0.8)) / ratio);
      if (!best || cw > best.cw) best = { cols, rows, cw };
    }
    const { cols, rows, cw } = best;
    const ch = cw * ratio;
    const gx = cw * gap, gy = ch * gap * 0.8;
    const x0 = box.x + (box.w - cols * cw - (cols - 1) * gx) / 2, y0 = box.y + (box.h - rows * ch - (rows - 1) * gy) / 2;
    return Array.from({ length: count }, (_, i) => ({ x: x0 + (i % cols) * (cw + gx), y: y0 + Math.floor(i / cols) * (ch + gy), w: cw, h: ch }));
  };

  // Blocks for an amount on one or two ten-frames (frames are KM.tenFrame elements). Returns Check's groups.
  function fillFrames(frames, n) {
    frames.forEach(frame => frame.querySelectorAll('.cell').forEach(cell => cell.replaceChildren()));
    const groups = [];
    frames.forEach((frame, f) => {
      const k = Math.max(0, Math.min(10, n - f * 10));
      const blocks = [...frame.querySelectorAll('.cell')].slice(0, k).map(cell => { const b = KM.block('maple'); cell.append(b); return b; });
      if (blocks.length) groups.push({ els: blocks, n: blocks.length, tone: f, side: f === 0 && frames.length > 1 });
    });
    return groups.length ? groups : [{ els: [frames[0]], n: 0 }];
  }
  KM.fillFrames = fillFrames;

  // --- 5.2a Name Written Numerals ---
  KM.nameCards = function nameCards(stage, kit, { values = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10], seed = 52 } = {}) {
    const scene = KM.makeScene(stage, 'name-cards');
    const frame = KM.tenFrame('name-frame');
    scene.append(frame);
    const pile = KM.surface(scene, 'aside-pile');
    const check = KM.checkButton();
    const row = KM.buttonRow(scene, [check]);
    const rand = KM.seeded(seed);
    const order = KM.shuffle(values, rand);
    const tilts = order.map(() => Math.round((rand() - 0.5) * 30));
    let aside = [];
    let lifted = null;
    const cards = order.map((n, i) => {
      const card = TKNumbers.card(n, { className: 'tappable scattered' });
      card.style.setProperty('--tilt', tilts[i] + 'deg');
      card.addEventListener('click', () => {
        if (aside.includes(card)) return;
        kit.sound.unlock();
        KM.clearReveal(scene);
        frame.querySelectorAll('.cell').forEach(c => c.replaceChildren());
        cards.forEach(c => c.classList.toggle('lifted', c === card));
        lifted = card;
        kit.sound.tap();
        kit.log({ event: 'picked-card', n });
      });
      scene.insertBefore(card, row);
      return card;
    });
    function layout() {
      const w = scene.clientWidth, h = scene.clientHeight - row.offsetHeight - 14;
      const cell = Math.min(w * 0.7 / 10.4, h * 0.11, 64);
      frame.style.setProperty('--cell', cell + 'px');
      const fh = cell * 1.24;
      const pileW = Math.min(w * 0.18, 120);
      KM.placeFrame(frame, { x: 0, y: h - fh, w: w - pileW, h: fh });
      const free = cards.filter(c => !aside.includes(c));
      const grid = KM.cardGrid(cards.length, { x: 0, y: 0, w: w - pileW - 10, h: h - fh - 20 }, { cols: w > h ? 6 : 4, gap: 0.3 });
      const jig = KM.seeded(seed + 1);
      cards.forEach((card, i) => {
        const b = grid[i];
        if (!aside.includes(card)) KM.fit(card, { x: b.x + (jig() - 0.5) * b.w * 0.25, y: b.y + (jig() - 0.5) * b.h * 0.12, w: b.w, h: b.h });
        else jig(), jig();
      });
      const pw = grid[0].w * 0.8;
      KM.fit(pile, { x: w - pileW, y: h * 0.1, w: pileW, h: pw * 1.35 + 30 });
      aside.forEach((card, k) => KM.fit(card, { x: w - pileW + (pileW - pw) / 2 + k * 2, y: h * 0.1 + 12 + k * 3, w: pw, h: pw * 1.35 }));
      void free;
    }
    check.addEventListener('click', () => {
      kit.sound.unlock();
      if (!lifted) return;
      KM.reveal(scene, fillFrames([frame], +lifted.dataset.n), kit);
      kit.sound.tap();
    });
    function build(value) {
      // Next round sets the card she found aside; the first round starts with every card out.
      if (value === 1) aside = [];
      else if (lifted && !aside.includes(lifted)) aside.push(lifted);
      cards.forEach(c => c.classList.remove('lifted'));
      cards.forEach(c => c.classList.toggle('aside', aside.includes(c)));
      lifted = null;
      KM.clearReveal(scene);
      frame.querySelectorAll('.cell').forEach(c => c.replaceChildren());
      layout();
      kit.log({ event: 'round', aside: aside.map(c => +c.dataset.n) });
    }
    const observer = KM.watchSize(scene, layout);
    layout();
    return {
      setAmount: build,
      again() { build(1); },
      destroy() { observer.disconnect(); scene.remove(); },
      cards,
      get aside() { return aside.map(c => +c.dataset.n); },
    };
  };

  // --- Number Relay ---
  // Where the cards lie in the living room, as fractions of the room drawing: the rug, the sofa, the
  // sideboard, the floor and the window sill.
  const RELAY_SPOTS = [[0.13, 0.86], [0.3, 0.52], [0.62, 0.48], [0.47, 0.82], [0.85, 0.47], [0.07, 0.62], [0.76, 0.86],
    [0.39, 0.92], [0.96, 0.78], [0.55, 0.6], [0.22, 0.73], [0.69, 0.66], [0.9, 0.95], [0.33, 0.63], [0.58, 0.95],
    [0.03, 0.94], [0.81, 0.62], [0.45, 0.47], [0.17, 0.96], [0.66, 0.92], [0.93, 0.6]];
  // bring: true lets a tap on a card in the room send it to the basket too (21.3a); she can still drag it.
  KM.relay = function relay(stage, kit, { values = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10], seed = 62, called = null, bring = false } = {}) {
    const scene = KM.makeScene(stage, 'relay places');
    const area = KM.board(scene);
    const frameEl = document.createElement('div');
    frameEl.className = 'room-frame';
    scene.append(frameEl);
    frameEl.innerHTML = TKRooms.places[1].draw();
    frameEl.querySelectorAll('.item').forEach(item => item.classList.remove('item'));
    const basket = KM.surface(scene, 'relay-basket', `<svg viewBox="0 0 200 130"><ellipse cx="100" cy="122" rx="86" ry="8" fill="#3b2a1c" fill-opacity="0.25"/>
      <path d="M30 40 Q100 -30 170 40" stroke="#8a5a3a" stroke-width="9" fill="none"/>
      <path d="M14 46 L186 46 L168 120 L32 120 Z" fill="#c99a62" stroke="#7a5534" stroke-width="3"/>
      ${[62, 78, 94, 110].map(y => `<path d="M${16 + (y - 46) * 0.24} ${y} L${184 - (y - 46) * 0.24} ${y}" stroke="#a87a48" stroke-width="3"/>`).join('')}
      <ellipse cx="100" cy="46" rx="86" ry="10" fill="#8a5a3a" fill-opacity="0.45"/></svg>`);
    const frames = values.length > 11 || Math.max(...values) > 10 ? [KM.tenFrame('relay-frame'), KM.tenFrame('relay-frame')] : [KM.tenFrame('relay-frame')];
    frames.forEach(f => scene.append(f));
    const check = KM.checkButton();
    const row = KM.buttonRow(scene, [check]);
    const rand = KM.seeded(seed);
    const spots = KM.shuffle(RELAY_SPOTS.slice(0, Math.max(values.length, 11)), rand);
    let last = null;
    let room = { x: 0, y: 0, w: 100, h: 75 };
    let cw = 40;
    const pieces = values.map((n, i) => {
      const el = TKNumbers.card(n, { className: 'relay-card' });
      el.style.setProperty('--tilt', Math.round((rand() - 0.5) * 40) + 'deg');
      const piece = { el, n, zone: 'room', fx: spots[i][0], fy: spots[i][1], home: spots[i], size: () => ({ w: cw, h: cw * 1.35 }) };
      area.add(piece);
      const toBasket = p => {
        p.order = pieces.filter(q => q.inBasket).length;
        p.inBasket = true;
        last = p;
        kit.sound.tap();
        kit.log({ event: 'brought', n: p.n });
      };
      KM.draggable(piece, scene, kit, {
        pick: () => { KM.clearReveal(scene); el.style.setProperty('--tilt', '0deg'); },
        ...(bring ? { tap: p => { if (!p.inBasket) toBasket(p); } } : {}),
        drop(p, point) {
          if (point && area.inside(point, area.zones.basket, cw * 0.4)) {
            toBasket(p);
          } else if (point && area.inside(point, area.zones.room)) {
            const { fx, fy } = area.fraction(point, 'spots', p);
            Object.assign(p, { zone: 'room', fx, fy, inBasket: false });
          }
          layout();
        },
      });
      return piece;
    });
    function layout() {
      const w = scene.clientWidth, h = scene.clientHeight - row.offsetHeight - 14;
      const cell = Math.min(w * 0.55 / 10.4, h * 0.07, 40);
      const fh = cell * 1.24 * frames.length + (frames.length - 1) * 6;
      const roomH = h - fh - 12;
      const fw = Math.min(w, roomH * 4 / 3);
      room = { x: (w - fw) / 2, y: 0, w: fw, h: fw * 0.75 };
      KM.fit(frameEl, room);
      area.zones.room = room;
      cw = Math.max(34, fw * 0.055);
      // Cards lie inside the room's edges, even where the room is narrow.
      area.zones.spots = { x: room.x + cw * 0.7, y: room.y + cw * 0.95, w: room.w - cw * 1.4, h: room.h - cw * 1.9 };
      const bw = Math.max(90, Math.min(fw * 0.2, 170)), bh = bw * 0.65;
      const bbox = { x: w - bw - 4, y: h - bh, w: bw, h: bh };
      KM.fit(basket, bbox);
      area.zones.basket = { x: bbox.x, y: bbox.y + bh * 0.2, w: bw, h: bh * 0.8 };
      frames.forEach((f, i) => {
        f.style.setProperty('--cell', cell + 'px');
        KM.placeFrame(f, { x: 0, y: h - fh + i * (cell * 1.24 + 6), w: Math.max(cell * 10.6, bbox.x - 8), h: cell * 1.24 });
      });
      pieces.forEach(p => {
        if (p.inBasket) {
          const k = p.order % 6;
          area.zones[`basket-${p.n}`] = { x: bbox.x + bw * 0.22 + k * bw * 0.06, y: bbox.y - cw * 0.6, w: cw, h: cw * 1.35 };
          area.place(p, `basket-${p.n}`, 0.5, 0.5);
        } else area.place(p, 'spots', Math.min(1, Math.max(0, p.fx)), Math.min(1, Math.max(0, p.fy)));
      });
    }
    // The numbers the adult calls, in order, when the part has them.
    let calls = null, callAt = 0, callDeals = 0;
    const calling = () => (calls ? calls[callAt] : null);
    const unlight = () => pieces.forEach(p => p.el.classList.remove('lit'));
    function sayCall() {
      if (!calls) return;
      kit.roundNote(`Call: ${calling()}.`);
      kit.log({ event: 'call', n: calling(), at: callAt });
    }
    if (called) { calls = called(callDeals); }
    check.addEventListener('click', () => {
      kit.sound.unlock();
      if (calls) {
        const p = pieces.find(q => q.n === calling());
        unlight();
        p?.el.classList.add('lit');
        KM.reveal(scene, fillFrames(frames, calling()), kit);
        kit.sound.tap();
        kit.log({ event: 'call-check', n: calling(), brought: last ? last.n : null });
        return;
      }
      if (!last) return;
      KM.reveal(scene, fillFrames(frames, last.n), kit);
      kit.sound.tap();
    });
    function reset() {
      pieces.forEach(p => Object.assign(p, { zone: 'room', fx: p.home[0], fy: p.home[1], inBasket: false }));
      if (calls) { callAt = 0; unlight(); sayCall(); }
      last = null;
      frames.forEach(f => f.querySelectorAll('.cell').forEach(c => c.replaceChildren()));
      KM.clearReveal(scene);
      layout();
    }
    const observer = KM.watchSize(scene, layout);
    layout();
    sayCall();
    return {
      setAmount() {},
      again: reset,
      ...(calls ? {
        nextRound() {
          callAt += 1;
          if (callAt >= calls.length) {
            // Every number has been called: the cards go back around the room for a new order.
            callDeals += 1;
            calls = called(callDeals);
            reset();
            return;
          }
          unlight();
          frames.forEach(f => f.querySelectorAll('.cell').forEach(c => c.replaceChildren()));
          KM.clearReveal(scene);
          sayCall();
        },
      } : {}),
      get call() { return calling(); },
      destroy() { observer.disconnect(); scene.remove(); },
      pieces,
      get basket() { return pieces.filter(p => p.inBasket).sort((a, b) => a.order - b.order).map(p => p.n); },
    };
  };

  // --- Card row ---
  KM.cardRow = function cardRow(stage, kit, { values = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10], turnOver = false, check: withCheck = false, seed = 63 } = {}) {
    const scene = KM.makeScene(stage, 'card-row');
    const area = KM.board(scene);
    const slots = values.map((v, i) => {
      const slot = document.createElement('div');
      slot.className = 'card-slot';
      slot.dataset.slot = i;
      slot.innerHTML = `<b class="slot-number">${v}</b>`;
      scene.append(slot);
      return slot;
    });
    const buttons = [];
    const checkButton = withCheck ? KM.checkButton() : null;
    if (checkButton) buttons.push(checkButton);
    const row = KM.buttonRow(scene, buttons);
    let cw = 50;
    let mixes = 0;
    let hidden = [];
    let down = null;
    const pieces = values.map((n, i) => {
      const el = TKNumbers.card(n, { className: 'row-card' });
      const piece = { el, n, zone: 'mat', fx: 0.5, fy: 0.5, slot: null, size: () => ({ w: cw, h: cw * 1.35 }) };
      area.add(piece);
      KM.draggable(piece, scene, kit, {
        can: p => !p.el.classList.contains('face-down'),
        pick: () => { KM.clearReveal(scene); scene.classList.remove('show-numbers'); },
        tap: p => {
          if (p.el.classList.contains('face-down')) return;
        },
        drop(p, point) {
          if (!point) { layout(); return; }
          // The nearest slot she dropped it on.
          let best = null;
          slots.forEach((slot, s) => {
            const z = area.zones[`slot${s}`];
            const d = Math.hypot(point.x - (z.x + z.w / 2), point.y - (z.y + z.h / 2));
            if (d < z.w * 0.9 && (!best || d < best.d)) best = { s, d };
          });
          const from = p.slot;
          if (best) {
            const other = pieces.find(q => q !== p && q.slot === best.s);
            if (other) {
              // Swap: the card that was there goes where this one came from.
              if (from !== null) other.slot = from;
              else Object.assign(other, { slot: null, zone: 'mat', fx: p.fx, fy: p.fy });
            }
            p.slot = best.s;
            kit.sound.tap();
            kit.log({ event: 'slotted', n: p.n, slot: best.s, row: rowValues() });
          } else if (area.inside(point, area.zones.mat)) {
            const { fx, fy } = area.fraction(point, 'mat', p);
            Object.assign(p, { slot: null, zone: 'mat', fx, fy });
          }
          layout();
        },
      });
      el.addEventListener('click', () => {
        if (!el.classList.contains('face-down')) return;
        kit.sound.unlock();
        TKNumbers.turn(el, true);
        kit.sound.tap();
        kit.log({ event: 'turned-back', n, slot: piece.slot });
        down = null;
      });
      return piece;
    });
    const rowValues = () => slots.map((_, s) => pieces.find(p => p.slot === s)?.n ?? null);
    function layout() {
      const w = scene.clientWidth, h = scene.clientHeight - row.offsetHeight - 14;
      const n = values.length;
      cw = Math.min(w / (n * 1.1 + 0.2), h * 0.36 / 1.35, 92);
      const slotH = cw * 1.35;
      const rowY = h - slotH - cw * 0.5;
      const x0 = (w - n * cw * 1.1 + cw * 0.1) / 2;
      slots.forEach((slot, s) => {
        const box = { x: x0 + s * cw * 1.1, y: rowY, w: cw, h: slotH };
        KM.fit(slot, box);
        area.zones[`slot${s}`] = box;
      });
      area.zones.mat = { x: 0, y: 0, w, h: rowY - cw * 0.4 };
      pieces.forEach(p => {
        if (p.slot !== null) area.place(p, `slot${p.slot}`, 0.5, 0.5);
        else area.place(p, 'mat', p.fx, p.fy);
        p.el.classList.toggle('in-row', p.slot !== null);
      });
    }
    function mix() {
      mixes += 1;
      const rand = KM.seeded(seed + mixes * 7);
      const w = scene.clientWidth || 600, h = (scene.clientHeight || 500) * 0.5;
      const spots = KM.scatter(values.length, w, h, Math.min(w, h) * 0.16, rand, Math.min(w, h) * 0.2);
      KM.shuffle(pieces, rand).forEach((p, i) => {
        Object.assign(p, { slot: null, zone: 'mat', fx: spots[i].fx, fy: spots[i].fy });
        TKNumbers.turn(p.el, true);
      });
      hidden = [];
      down = null;
      KM.clearReveal(scene);
      scene.classList.remove('show-numbers');
      layout();
      kit.log({ event: 'mix' });
    }
    // Turn over: one card in the row face down, a different one each time until every card has had a turn.
    function turn() {
      kit.sound.unlock();
      if (down) TKNumbers.turn(down.el, true);
      let left = pieces.filter(p => p.slot !== null && !hidden.includes(p.n));
      if (!left.length) { hidden = []; left = pieces.filter(p => p.slot !== null); }
      if (!left.length) return;
      const pickOne = left[Math.floor(Math.random() * left.length)];
      hidden.push(pickOne.n);
      TKNumbers.turn(pickOne.el, false);
      down = pickOne;
      kit.sound.tap();
      kit.log({ event: 'turned-over', n: pickOne.n, slot: pickOne.slot, hidden: hidden.length });
    }
    checkButton?.addEventListener('click', () => {
      kit.sound.unlock();
      if (withCheck === 'slide' && pieces.some(p => values[p.slot] !== p.n)) {
        // Every card glides to its own spot, then the row is checked as usual.
        scene.classList.add('sliding');
        pieces.forEach(p => { p.slot = values.indexOf(p.n); });
        layout();
        kit.sound.tap();
        kit.log({ event: 'row-slide', row: rowValues() });
        setTimeout(() => { scene.classList.remove('sliding'); checkRow(); scene.dispatchEvent(new Event('row-slid', { bubbles: true })); }, 700 / kit.drawPace());
        return;
      }
      checkRow();
    });
    function checkRow() {
      scene.classList.add('show-numbers');
      const right = pieces.filter(p => p.slot !== null && values[p.slot] === p.n);
      if (right.length) KM.reveal(scene, [{ els: right.map(p => p.el) }], kit);
      kit.log({ event: 'row-check', right: right.length, row: rowValues() });
      kit.sound.tap();
    }
    const observer = KM.watchSize(scene, layout);
    mix();
    return {
      setAmount() {},
      again: mix,
      action(id) { if (id === 'mix') mix(); if (id === 'turn' && turnOver) turn(); },
      destroy() { observer.disconnect(); scene.remove(); },
      pieces,
      get row() { return rowValues(); },
      get hidden() { return hidden.slice(); },
      get down() { return down ? down.n : null; },
    };
  };

  // --- Make 10 Go Fish ---
  // A panel button the adult holds (My cards, Peek): down and up call back while this part is open.
  KM.holdButton = function holdButton(action, { down, up }) {
    const selector = `#round-controls [data-action="${action}"]`;
    const onDown = event => { if (event.target.closest(selector)) down(); };
    const onUp = event => { if (event.target.closest(selector) || event.type === 'pointercancel') up(); };
    document.addEventListener('pointerdown', onDown, true);
    document.addEventListener('pointerup', onUp, true);
    document.addEventListener('pointercancel', onUp, true);
    return () => {
      document.removeEventListener('pointerdown', onDown, true);
      document.removeEventListener('pointerup', onUp, true);
      document.removeEventListener('pointercancel', onUp, true);
    };
  };

  KM.goFish = function goFish(stage, kit, { seed } = {}) {
    const scene = KM.makeScene(stage, 'go-fish');
    const frame = KM.tenFrame('helper-frame');
    scene.append(frame);
    const areas = { her: KM.surface(scene, 'fish-pairs her'), adult: KM.surface(scene, 'fish-pairs adult') };
    const pondBed = KM.surface(scene, 'fish-pond');
    const check = KM.checkButton();
    const row = KM.buttonRow(scene, [check]);
    let cards = [];
    let turnOf = 'her';
    let fishing = false;
    let showing = false;
    let hideTimer = null;
    let lastPair = null;
    let deals = 0;
    let cw = 50;
    const of = where => cards.filter(c => c.where === where);
    const value = c => +c.el.dataset.n;

    function deal() {
      deals += 1;
      cards.forEach(c => c.el.remove());
      const values = KM.shuffle([...Array(11).keys(), ...Array(11).keys()], KM.seeded(seed ?? (Math.floor(performance.now()) + deals)));
      cards = values.map((n, i) => {
        const where = i < 5 ? 'her' : i < 10 ? 'adult' : 'pond';
        const el = TKNumbers.card(n, { faceUp: where === 'her', className: 'fish-card' });
        el.dataset.where = where;
        const card = { el, where, order: i };
        scene.insertBefore(el, row);
        el.addEventListener('pointerdown', event => press(card, event));
        return card;
      });
      turnOf = 'her';
      fishing = false;
      lastPair = null;
      KM.clearReveal(scene);
      frame.querySelectorAll('.cell').forEach(c => c.replaceChildren());
      layout();
      kit.log({ event: 'deal', her: of('her').map(value), adult: of('adult').map(value) });
    }

    function setWhere(card, where) {
      card.where = where;
      card.el.dataset.where = where;
      card.order = ++orderSeq;
      card.el.classList.remove('lifted');
      TKNumbers.turn(card.el, where === 'her' || where.startsWith('pair') || (where === 'adult' && showing));
    }
    let orderSeq = 100;

    function layout() {
      const W = scene.clientWidth, H = scene.clientHeight - row.offsetHeight - 14;
      if (!W) return;
      const cell = Math.min(W * 0.5 / 10.4, H * 0.07, 40);
      frame.style.setProperty('--cell', cell + 'px');
      const fh = cell * 1.24;
      const pairsW = Math.min(W * 0.26, 220);
      const handW = W - pairsW - 16;
      cw = Math.min(handW / 7.2, (H - fh - 20) / 4.4 / 1.35, 84);
      const ch = cw * 1.35;
      const rowGap = (H - fh - 16 - ch * 4) / 3;
      const ys = { adult: 0, pond: ch + rowGap, her: H - fh - 16 - ch };
      KM.placeFrame(frame, { x: 0, y: H - fh, w: W, h: fh });
      // A hand fans out; when it grows long, its cards overlap.
      ['adult', 'her'].forEach(who => {
        const hand = of(who).sort((a, b) => a.order - b.order);
        const step = Math.min(cw * 1.08, (handW - cw) / Math.max(1, hand.length - 1));
        const x0 = (handW - (step * (hand.length - 1) + cw)) / 2;
        hand.forEach((c, i) => {
          KM.fit(c.el, { x: x0 + i * step, y: ys[who] - (c.el.classList.contains('lifted') ? ch * 0.18 : 0), w: cw, h: ch });
          c.el.style.zIndex = 2 + i;
        });
        const box = { x: W - pairsW, y: ys[who] - 4, w: pairsW, h: ch + 8 };
        KM.fit(areas[who], box);
        areas[who].classList.toggle('turn', turnOf === who);
        const pairs = cards.filter(c => c.where === `pair-${who}`).sort((a, b) => a.order - b.order);
        const pw = Math.min(cw * 0.7, (box.h - 8) / 1.35);
        pairs.forEach((c, i) => {
          const p = Math.floor(i / 2), k = i % 2;
          const per = Math.max(1, Math.floor((pairsW - 12) / (pw * 0.95)));
          const px = box.x + 6 + (p % per) * pw * 0.95 + k * pw * 0.32, py = box.y + 4 + Math.floor(p / per) * pw * 0.3 + k * pw * 0.1;
          KM.fit(c.el, { x: px, y: py, w: pw, h: pw * 1.35 });
          c.el.style.zIndex = 2 + i;
        });
      });
      const pond = of('pond');
      const pondBox = { x: 0, y: ys.pond, w: handW, h: ch * 2 + rowGap * 0.4 };
      KM.fit(pondBed, { x: pondBox.x + 4, y: pondBox.y - 6, w: pondBox.w - 8, h: pondBox.h + 12 });
      pondBed.classList.toggle('fishing', fishing);
      const cols = Math.max(6, Math.ceil(pond.length / 2));
      pond.forEach((c, i) => {
        const r = KM.seeded(c.order * 13 + 5);
        const col = i % cols, line = Math.floor(i / cols);
        KM.fit(c.el, { x: pondBox.x + (pondBox.w - cols * cw * 1.08) / 2 + col * cw * 1.08 + (r() - 0.5) * cw * 0.12, y: pondBox.y + line * (ch * 0.9 + rowGap * 0.2) + (r() - 0.5) * 6, w: cw, h: ch });
        c.el.style.setProperty('--tilt', Math.round((r() - 0.5) * 16) + 'deg');
        c.el.style.zIndex = 1;
      });
      cards.filter(c => c.where !== 'pond').forEach(c => c.el.style.setProperty('--tilt', '0deg'));
    }

    function nextTurn() {
      turnOf = turnOf === 'her' ? 'adult' : 'her';
      fishing = false;
      cards.forEach(c => c.el.classList.remove('lifted'));
      // A player whose hand is empty takes one card from the pond.
      if (!of(turnOf).length && of('pond').length) {
        const c = of('pond')[0];
        setWhere(c, turnOf);
        kit.log({ event: 'empty-hand-draw', who: turnOf });
      }
      layout();
      kit.log({ event: 'turn', who: turnOf });
      if (!cards.some(c => !c.where.startsWith('pair'))) kit.log({ event: 'all-paired', her: of('pair-her').length / 2, adult: of('pair-adult').length / 2 });
    }

    function layPair(a, b, who) {
      setWhere(a, `pair-${who}`);
      setWhere(b, `pair-${who}`);
      lastPair = [value(a), value(b)];
      kit.sound.tap();
      kit.log({ event: 'pair', who, a: value(a), b: value(b) });
      layout();
      if (!cards.some(c => !c.where.startsWith('pair'))) kit.log({ event: 'all-paired', her: of('pair-her').length / 2, adult: of('pair-adult').length / 2 });
    }

    // Her cards: on her turn a tap lifts the card she will ask with, and a drag lays a pair down; on the
    // adult's turn a tap gives the asked-for card. The adult's cards answer only while they show.
    function press(card, event) {
      kit.sound.unlock();
      KM.clearReveal(scene);
      if (card.where === 'pond') {
        if (!fishing) return;
        setWhere(card, turnOf);
        kit.sound.tap();
        kit.log({ event: 'fished', who: turnOf, n: value(card) });
        nextTurn();
        return;
      }
      if (card.where === 'adult') {
        if (!showing) return;
        const asked = of('her').find(c => c.el.classList.contains('lifted'));
        if (turnOf === 'her' && asked && value(asked) + value(card) === 10) {
          setWhere(card, 'her');
          kit.sound.tap();
          kit.log({ event: 'given', to: 'her', n: value(card) });
          nextTurn();
          return;
        }
        const partner = of('adult').find(c => c !== card && value(c) + value(card) === 10);
        if (partner) layPair(card, partner, 'adult');
        return;
      }
      if (card.where !== 'her') return;
      if (turnOf === 'adult') {
        setWhere(card, 'adult');
        kit.sound.tap();
        kit.log({ event: 'given', to: 'adult', n: value(card) });
        nextTurn();
        return;
      }
      dragHers(card, event);
    }
    function dragHers(card, event) {
      event.preventDefault();
      const el = card.el;
      const sb = scene.getBoundingClientRect();
      const box = el.getBoundingClientRect();
      const grab = { x: event.clientX - box.left, y: event.clientY - box.top };
      const start = { x: event.clientX, y: event.clientY };
      let moved = false;
      try { el.setPointerCapture(event.pointerId); } catch { /* Synthetic pointers. */ }
      el.classList.add('dragging');
      const move = e => {
        if (e.pointerId !== event.pointerId) return;
        if (Math.hypot(e.clientX - start.x, e.clientY - start.y) > 6) moved = true;
        el.style.left = e.clientX - sb.left - grab.x + 'px';
        el.style.top = e.clientY - sb.top - grab.y + 'px';
      };
      const up = e => {
        if (e.pointerId !== event.pointerId) return;
        el.removeEventListener('pointermove', move);
        el.removeEventListener('pointerup', up);
        el.removeEventListener('pointercancel', up);
        el.classList.remove('dragging');
        if (!moved) {
          const lift = !el.classList.contains('lifted');
          of('her').forEach(c => c.el.classList.remove('lifted'));
          el.classList.toggle('lifted', lift);
          kit.sound.tap();
          kit.log({ event: 'lifted', n: value(card), lifted: lift });
          layout();
          return;
        }
        const now = el.getBoundingClientRect();
        const c = { x: now.left + now.width / 2, y: now.top + now.height / 2 };
        const pairs = areas.her.getBoundingClientRect();
        const onto = of('her').find(o => o !== card && (r => c.x > r.left && c.x < r.right && c.y > r.top && c.y < r.bottom)(o.el.getBoundingClientRect()));
        const inPairs = c.x > pairs.left - 10 && c.x < pairs.right && c.y > pairs.top - 10 && c.y < pairs.bottom + 10;
        const partner = onto && value(onto) + value(card) === 10 ? onto
          : inPairs ? of('her').find(o => o !== card && value(o) + value(card) === 10) : null;
        if (partner) layPair(card, partner, 'her');
        else {
          if (onto || inPairs) kit.log({ event: 'not-pair', n: value(card), with: onto ? value(onto) : null });
          layout();
        }
      };
      el.addEventListener('pointermove', move);
      el.addEventListener('pointerup', up);
      el.addEventListener('pointercancel', up);
    }

    function show(on) {
      clearTimeout(hideTimer);
      if (on) {
        showing = true;
        of('adult').forEach(c => TKNumbers.turn(c.el, true));
        kit.log({ event: 'my-cards', shown: true });
      } else {
        // A moment after the adult lets go, so they can tap a card; then the hand turns face down again.
        hideTimer = setTimeout(() => {
          showing = false;
          of('adult').forEach(c => TKNumbers.turn(c.el, false));
          kit.log({ event: 'my-cards', shown: false });
        }, 1500);
      }
    }
    const release = KM.holdButton('my-cards', { down: () => show(true), up: () => show(false) });

    check.addEventListener('click', () => {
      kit.sound.unlock();
      const lifted = of('her').find(c => c.el.classList.contains('lifted'));
      const values = lifted ? [value(lifted)] : lastPair;
      if (!values) return;
      const cells = [...frame.querySelectorAll('.cell')];
      cells.forEach(c => c.replaceChildren());
      const groups = [];
      const light = cells.slice(0, values[0]).map(c => { const b = KM.block('maple'); c.append(b); return b; });
      if (light.length) groups.push({ els: light, n: light.length, tone: 0 });
      if (values.length > 1) {
        const dark = cells.slice(values[0], values[0] + values[1]).map(c => { const b = KM.block('walnut'); c.append(b); return b; });
        if (dark.length) groups.push({ els: dark, n: dark.length, tone: 1 });
      }
      KM.reveal(scene, groups.length ? groups : [{ els: [frame], n: 0 }], kit);
      kit.sound.tap();
    });

    const observer = KM.watchSize(scene, layout);
    deal();
    return {
      setAmount() {},
      again: deal,
      action(id) {
        if (id === 'go-fish') {
          fishing = true;
          layout();
          kit.log({ event: 'go-fish', who: turnOf });
        }
        if (id === 'my-cards' && !showing) { show(true); show(false); }
      },
      destroy() { clearTimeout(hideTimer); release(); observer.disconnect(); scene.remove(); },
      get cards() { return cards.map(c => ({ n: value(c), where: c.where })); },
      get turn() { return turnOf; },
      get showing() { return showing; },
      show,
    };
  };
})();

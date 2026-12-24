/* Unit 6, the teens: the double ten-frame parts (19.1b, 19.2b, 19.2c, 19.3b, 20.1b, 20.2b, 20.3b), memory with
   11 to 20 (20.3c), her cards in order (20.4b), and the cards that show 10 and some more. Week 19 shows no teen
   numeral on the play area: Check rings "10" and the some more, and the teen number goes in the panel.

   KM.teens.word(n), KM.teens.chant(n)   "eleven"; "Ten and one. Eleven!" (the chant line for 11 to 20)
   KM.cardSlots(container, kit, { onChange, onTap, can })   cards she drags between slots, and digit cards she
     slides onto the 0 of a big 10 or 20 card, where they sit on top until she drags them off:
     s.slot(id, { kind: 'spot'|'home'|'fixed', box, unit: {w, h}, wide })   a place a card can sit (box in
       container pixels; unit is one card's size there, a wide slot holds a big card)
     s.add(el, { n, kind: 'digit'|'big'|'tally'|'blank'|'teen', home, wide, fixed })   a card, at its home slot
     s.put(card, slotId), s.over(digit, big), s.home(card), s.homeAll(), s.layout()
     s.at(slotId) the card there; s.value(slotId) its number (10 + a digit on it); s.find(kind, n); s.cards
   KM.digitCard(n), KM.bigCard(n, { write: kit })   a number card 1 to 9; the oversized 10 or 20 card, two taped
     index cards with the digits in the tracing tool's strokes (written stroke by stroke when kit is given)
   KM.tallyIndexCard(n), KM.blankTallyCard()   tally cards 1 to 10 (17.3) and a blank card she draws on
   KM.teenFace(n, { lines })   an index card with n written on writing lines: her own lines if given, else the
     tracing tool's strokes. KM.teenCards.load() / .save(n, lines) keep her cards from 20.3b (her strokes only).
   KM.teenMat(stage, kit, opts)   the double ten-frame with card spots beside each frame and a tray of cards:
     opts { className, tap: 'both'|'next'|null, spots: 'big'|'small'|null, tray: [{ kind, n }], total, buttons,
            extra(box) for a part's own room (20.3b's cards), onChange(total) }
     m.total(), m.set(n), m.addOne(), m.fill(), m.check(), m.slots, m.df, m.scene, m.layout(), m.destroy()
   KM.tenCardDrawer(container, kit)   the 10 card and digits 1 to 9 as a helper (p. 77's and 20.3c's 10 card):
     d.el, d.place(box), d.reset(), d.value() */
(() => {
  const R = KM.registry;
  const el = (name, attrs = {}, parent) => KMTrace.el(name, attrs, parent);
  const WORDS = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve',
    'thirteen', 'fourteen', 'fifteen', 'sixteen', 'seventeen', 'eighteen', 'nineteen', 'twenty'];
  const cap = s => s.charAt(0).toUpperCase() + s.slice(1);
  const chant = n => (n > 10 ? `Ten and ${WORDS[n - 10]}. ${cap(WORDS[n])}!` : `${cap(WORDS[n])}!`);
  const make = n => `Ten and ${WORDS[n - 10]} make ${WORDS[n]}.`;
  const range = (a, b) => Array.from({ length: b - a + 1 }, (_, i) => a + i);
  KM.teens = { word: n => WORDS[n], chant, make };

  // --- Card faces ---
  // A number in the tracing tool's strokes, drawn at once.
  function glyphInto(group, n, box) {
    const { glyph } = KMTrace.geometry(n);
    const s = box.h / 152;
    const g = el('g', { class: 'written', transform: `translate(${box.x + box.w / 2 - glyph.w * s / 2} ${box.y + 26 * s}) scale(${s})` }, group);
    glyph.strokes.forEach(stroke => el('path', { d: KMTrace.strokeD(stroke) }, g));
  }

  KM.digitCard = function digitCard(n) {
    const card = TKNumbers.card(n, { className: 'teen-digit movable' });
    card.dataset.kind = 'digit';
    return card;
  };

  // The oversized card: two index cards taped side by side, the tens digit on the left and a 0 on the right.
  KM.bigCard = function bigCard(n, { write = null } = {}) {
    const card = document.createElement('div');
    card.className = 'piece movable big-card';
    card.dataset.kind = 'big';
    card.dataset.n = n;
    card.setAttribute('role', 'img');
    card.setAttribute('aria-label', `big ${n} card`);
    const svg = el('svg', { viewBox: '0 0 200 135', 'aria-hidden': 'true' });
    svg.innerHTML = `<rect class="bc-face" x="1.5" y="1.5" width="97" height="132" rx="6"/>
      <rect class="bc-face" x="101.5" y="1.5" width="97" height="132" rx="6"/>
      <rect class="bc-tape" x="86" y="34" width="28" height="66" rx="2"/>`;
    const left = el('g', {}, svg), right = el('g', {}, svg);
    card.append(svg);
    const boxL = { x: 10, y: 16, w: 80, h: 104 }, boxR = { x: 110, y: 16, w: 80, h: 104 };
    const tens = Math.floor(n / 10), ones = n % 10;
    if (write) {
      card.written = (async () => {
        await KMTrace.writeInto(left, tens, boxL, write);
        await KMTrace.writeInto(right, ones, boxR, write);
      })();
    } else {
      glyphInto(left, tens, boxL);
      glyphInto(right, ones, boxR);
      card.written = Promise.resolve();
    }
    return card;
  };

  // A tally card (17.3): an index card standing up, a bundle of five with the rest under it.
  function tallyMarks(n) {
    const rows = [Math.min(n, 5), Math.max(0, n - 5)];
    const box = y => ({ x: 25, y, w: 51, h: 50 });
    const boxes = n > 5 ? [box(20), box(76)] : [box(44)];
    return rows.map((k, i) => (k ? KMTally.strokes(k, boxes[i], { left: true }) : [])
      .map(([x1, y1, x2, y2]) => `<path d="M${x1} ${y1} L${x2} ${y2}"/>`).join('')).join('');
  }
  KM.tallyIndexCard = function tallyIndexCard(n) {
    const card = document.createElement('div');
    card.className = 'piece movable teen-tally';
    card.dataset.kind = 'tally';
    card.dataset.n = n;
    card.setAttribute('role', 'img');
    card.setAttribute('aria-label', 'tally card');
    card.innerHTML = `<svg viewBox="0 0 100 135" aria-hidden="true"><rect class="ic-face" x="1.5" y="1.5" width="97" height="132" rx="6"/>
      <path class="ic-rule" d="M8 13 H92"/><g class="tt-marks">${tallyMarks(n)}</g></svg>`;
    return card;
  };
  KM.blankTallyCard = function blankTallyCard() {
    const card = document.createElement('div');
    card.className = 'piece movable teen-tally blank';
    card.dataset.kind = 'blank';
    card.setAttribute('role', 'img');
    card.setAttribute('aria-label', 'blank card');
    card.innerHTML = `<svg viewBox="0 0 100 135" aria-hidden="true"><rect class="ic-face" x="1.5" y="1.5" width="97" height="132" rx="6"/>
      <path class="ic-rule" d="M8 13 H92"/><g class="tt-ink"></g></svg>`;
    return card;
  };

  // Her teen cards from 20.3b: only the lines she drew, by number.
  const TEEN_KEY = 'k-math-teen-cards';
  KM.teenCards = {
    load() { try { return JSON.parse(localStorage.getItem(TEEN_KEY) || '{}'); } catch (e) { return {}; } },
    save(n, lines) {
      try {
        const saved = KM.teenCards.load();
        saved[n] = lines;
        localStorage.setItem(TEEN_KEY, JSON.stringify(saved));
      } catch (e) { /* no storage: the cards stay on the screen only */ }
    },
  };
  const CARD_BOX = { x: 18, y: 22, w: 164, h: 106 };
  // An index card lying flat (200 by 150) with n on writing lines.
  KM.teenFace = function teenFace(n, { lines = null } = {}) {
    const svg = el('svg', { viewBox: '0 0 200 150', class: 'teen-face', 'aria-hidden': 'true' });
    el('rect', { class: 'tc-face', x: 1.5, y: 1.5, width: 197, height: 147, rx: 7 }, svg);
    KMTrace.writingLines(el('g', { class: 'tc-lines' }, svg), CARD_BOX);
    if (lines && lines.length) {
      const g = el('g', { class: 'tc-ink' }, svg);
      lines.forEach(points => el('path', { class: 'pencil', d: KMTrace.inkPath(points) }, g));
    } else {
      glyphInto(el('g', { class: 'tc-pen' }, svg), n, CARD_BOX);
    }
    return svg;
  };

  // --- Cards in slots, and a digit over the 0 ---
  KM.cardSlots = function cardSlots(container, kit, { onChange = () => {}, onTap = null, can = () => true } = {}) {
    const slots = {};
    const cards = [];
    let dragging = null;
    const local = event => {
      const b = container.getBoundingClientRect();
      return { x: event.clientX - b.left, y: event.clientY - b.top };
    };
    function slot(id, { kind = 'spot', box, unit, wide = false, accepts = null }) {
      slots[id] = { id, kind, box, unit: unit || { w: box.w, h: box.h }, wide, accepts };
      return slots[id];
    }
    function add(cardEl, { n = null, kind, home, wide = false, fixed = false }) {
      const card = { el: cardEl, n, kind, home, at: home, on: null, wide, fixed };
      cardEl.dataset.slot = home;
      container.append(cardEl);
      cards.push(card);
      if (!fixed) bind(card);
      else cardEl.classList.remove('movable');
      return card;
    }
    const riders = big => cards.filter(c => c.on === big);
    const at = id => cards.find(c => c.at === id && !c.on) || null;
    function boxOf(card) {
      if (card.on) {
        const b = boxOf(card.on);
        const lift = Math.max(2, b.h * 0.04);
        return { x: b.x + b.w / 2 - lift * 0.6, y: b.y - lift, w: b.w / 2, h: b.h };
      }
      const s = slots[card.at];
      if (!s) return null;
      const w = s.unit.w * (card.wide ? 2 : 1), h = s.unit.h;
      return { x: s.box.x + (s.box.w - w) / 2, y: s.box.y + (s.box.h - h) / 2, w, h };
    }
    function layout() {
      cards.forEach(card => {
        if (card === dragging) return;
        const b = boxOf(card);
        if (!b) return;
        KM.fit(card.el, b);
        card.el.classList.toggle('riding', !!card.on);
        card.el.dataset.slot = card.on ? `on-${card.on.n}` : card.at;
      });
    }
    function home(card) {
      card.on = null;
      card.at = card.home;
    }
    function put(card, id) {
      const there = at(id);
      if (there && there !== card) home(there);
      card.on = null;
      card.at = id;
      layout();
    }
    function over(digit, big) {
      riders(big).forEach(other => { if (other !== digit) home(other); });
      digit.on = big;
      digit.at = null;
      layout();
    }
    const value = id => {
      const card = at(id);
      if (!card) return null;
      const rider = riders(card)[0];
      return (card.n || 0) + (rider ? rider.n : 0);
    };
    const inside = (p, b, room = 0) => b && p.x >= b.x - room && p.x <= b.x + b.w + room && p.y >= b.y - room && p.y <= b.y + b.h + room;
    function drop(card, p) {
      // A digit on a big card's 0, where the big card sits in a spot.
      if (card.kind === 'digit') {
        const big = cards.find(c => c.kind === 'big' && c.at && slots[c.at] && slots[c.at].kind !== 'home'
          && (() => { const b = boxOf(c); return inside(p, { x: b.x + b.w / 2, y: b.y, w: b.w / 2, h: b.h }, b.w * 0.12); })());
        if (big) { over(card, big); return `on-${big.n}`; }
      }
      const spots = Object.values(slots).filter(s => s.kind === 'spot' && (!s.accepts || s.accepts(card)))
        .filter(s => inside(p, s.box, Math.min(s.unit.w, s.unit.h) * 0.45));
      if (spots.length) {
        const d = s => Math.hypot(p.x - (s.box.x + s.box.w / 2), p.y - (s.box.y + s.box.h / 2));
        const best = spots.sort((a, b) => d(a) - d(b))[0];
        put(card, best.id);
        return best.id;
      }
      // A card dropped among the tray's homes goes home; one dropped on another card's home takes it if empty.
      home(card);
      layout();
      return card.home;
    }
    function bind(card) {
      card.el.addEventListener('pointerdown', event => {
        if (dragging || !can(card) || event.button > 0) return;
        event.preventDefault();
        kit.sound.unlock();
        const start = local(event);
        const b = boxOf(card) || { x: 0, y: 0, w: 0, h: 0 };
        const offset = { x: start.x - b.x, y: start.y - b.y };
        let moved = false;
        const id = event.pointerId;
        try { card.el.setPointerCapture(id); } catch (e) { /* synthetic pointers */ }
        const move = e => {
          if (e.pointerId !== id) return;
          const p = local(e);
          if (!moved && Math.hypot(p.x - start.x, p.y - start.y) < 6) return;
          if (!moved) {
            moved = true;
            dragging = card;
            KM.clearReveal(container.closest('.scene') || container);
            card.el.classList.add('dragging');
          }
          card.el.style.left = (p.x - offset.x) + 'px';
          card.el.style.top = (p.y - offset.y) + 'px';
          riders(card).forEach(r => {
            r.el.style.left = (p.x - offset.x + b.w / 2) + 'px';
            r.el.style.top = (p.y - offset.y - 2) + 'px';
          });
        };
        const up = e => {
          if (e.pointerId !== id) return;
          card.el.removeEventListener('pointermove', move);
          card.el.removeEventListener('pointerup', up);
          card.el.removeEventListener('pointercancel', up);
          if (!moved) { onTap?.(card); return; }
          dragging = null;
          card.el.classList.remove('dragging');
          const to = e.type === 'pointercancel' ? (home(card), card.home) : drop(card, local(e));
          layout();
          kit.sound.tap();
          kit.log({ event: 'card-drop', kind: card.kind, n: card.n, to });
          onChange(card, to);
        };
        card.el.addEventListener('pointermove', move);
        card.el.addEventListener('pointerup', up);
        card.el.addEventListener('pointercancel', up);
      });
    }
    return {
      slots, cards, slot, add, put, over, home(card) { home(card); layout(); },
      homeAll() { cards.forEach(home); layout(); },
      remove(card) { card.el.remove(); cards.splice(cards.indexOf(card), 1); riders(card).forEach(home); },
      layout, at, value, riders, boxOf,
      find: (kind, n) => cards.find(c => c.kind === kind && (n === undefined || c.n === n)) || null,
      state() {
        const out = {};
        Object.values(slots).filter(s => s.kind !== 'home').forEach(s => { out[s.id] = value(s.id); });
        return out;
      },
    };
  };

  // A badge with a number, for Check.
  function badge(layer, text, x, y, size) {
    const b = document.createElement('div');
    b.className = 'reveal-num teen-badge';
    b.textContent = text;
    b.style.setProperty('--size', size + 'px');
    Object.assign(b.style, { left: x + 'px', top: y + 'px' });
    layer.append(b);
    return b;
  }

  // --- The double ten-frame with card spots and a tray ---
  KM.teenMat = function teenMat(stage, kit, opts = {}) {
    const { className = '', tap = 'both', spots = null, tray = [], total: showTotal = false, buttons = [],
      extra = null, onChange = () => {}, max = 20 } = opts;
    const scene = KM.makeScene(stage, `teen-mat ${className}`.trim());
    const df = KM.doubleFrame(scene, kit, { tap: null });
    const row = buttons.length ? KM.buttonRow(scene, buttons) : null;
    const slots = KM.cardSlots(scene, kit, { onChange: (card, to) => { changed(); opts.onCards?.(card, to); }, onTap: opts.onTap });
    let geo = null;
    const spotEls = [];
    if (spots) {
      [0, 1].forEach(i => {
        const s = document.createElement('div');
        s.className = `teen-spot spot-${i}`;
        s.dataset.spot = i;
        scene.append(s);
        spotEls.push(s);
      });
    }
    // The tray's cards, each with its own home.
    const trayCards = tray.map((spec, i) => {
      const home = `home-${i}`;
      slots.slot(home, { kind: 'home', box: { x: 0, y: 0, w: 10, h: 10 }, unit: { w: 10, h: 10 } });
      const wide = spec.kind === 'big';
      let cardEl = null;
      if (spec.kind === 'digit') cardEl = KM.digitCard(spec.n);
      else if (spec.kind === 'big') cardEl = spec.made === false ? null : KM.bigCard(spec.n);
      else if (spec.kind === 'tally') cardEl = KM.tallyIndexCard(spec.n);
      else if (spec.kind === 'blank') cardEl = KM.blankTallyCard();
      const card = cardEl ? slots.add(cardEl, { n: spec.n ?? null, kind: spec.kind, home, wide }) : null;
      return { spec, home, wide, card };
    });

    const total = () => df.count(0) + df.count(1);
    function changed() { onChange(total()); }
    function set(n) {
      n = Math.max(0, Math.min(20, n));
      KM.clearReveal(scene);
      df.set(0, Math.min(10, n));
      df.set(1, Math.max(0, n - 10));
      changed();
    }
    function addOne() {
      const n = total();
      if (n >= max) return false;
      KM.clearReveal(scene);
      df.add(n < 10 ? 0 : 1, 1);
      kit.sound.tap();
      kit.log({ event: 'frame-add', n: total() });
      changed();
      return true;
    }
    function fill() {
      KM.clearReveal(scene);
      const i = df.count(0) < 10 ? 0 : df.count(1) < 10 ? 1 : null;
      if (i === null) return;
      df.add(i, 10 - df.count(i));
      kit.sound.tap();
      kit.log({ event: 'frame-fill', frame: i, n: total() });
      changed();
    }
    // Taps on the frames: 'both' adds to the tapped frame or takes its last block off; 'next' adds the next block.
    df.frames.forEach((frame, i) => frame.addEventListener('click', event => {
      if (!tap || scene.classList.contains('counting')) return;
      kit.sound.unlock();
      KM.clearReveal(scene);
      if (tap === 'next') { addOne(); return; }
      const onBlock = !!event.target.closest('.block:not(.ghost)');
      if (onBlock) df.remove(i, 1);
      else if (total() < max) df.add(i, 1);
      else return;
      kit.sound.tap();
      kit.log({ event: 'frame-tap', frame: i, n: total() });
      changed();
    }));

    function layout() {
      const W = scene.clientWidth, H0 = scene.clientHeight;
      if (!W || !H0) return;
      const rowH = row ? row.offsetHeight + 14 : 0;
      const H = H0 - rowH;
      let main = { x: 0, y: 0, w: W, h: H };
      let side = null;
      if (extra) {
        if (W / H > 1.25 && W > 760) { main = { x: 0, y: 0, w: W * 0.56, h: H }; side = { x: W * 0.56, y: 0, w: W * 0.44, h: H }; }
        else { main = { x: 0, y: 0, w: W, h: H * 0.56 }; side = { x: 0, y: H * 0.56, w: W, h: H * 0.44 }; }
      }
      const units = trayCards.map(t => (t.wide ? 2 : 1));
      const measure = (c, ts) => {
        const fw = c * 10.36 + 6, fh = c * 1.24, gap = Math.max(8, c * 0.22);
        const bw = Math.max(42, c * 1.3);
        const ch = fh * 1.1, cw = ch / 1.35;
        const sw = spots ? c * 0.4 + (spots === 'big' ? 2 * cw : cw) + c * 0.1 : c * 0.3;
        const width = bw + fw + sw;
        const top = showTotal ? Math.max(44, c * 1.0) + 6 : Math.max(6, c * 0.2);
        const framesH = 2 * fh + gap;
        // Tray rows at ts times the spot cards' size.
        const tw = cw * ts, th = ch * ts, tg = Math.max(6, tw * 0.14);
        const rows = [];
        let line = [], used = 0;
        units.forEach((u, i) => {
          const need = u * tw + (u - 1) * tg * 0.2 + (line.length ? tg : 0);
          if (line.length && used + need > main.w - 8) { rows.push(line); line = []; used = 0; }
          line.push(i);
          used += u * tw + (u - 1) * tg * 0.2 + (line.length > 1 ? tg : 0);
        });
        if (line.length) rows.push(line);
        const trayH = units.length ? rows.length * th + (rows.length - 1) * tg + c * 0.5 : 0;
        return { c, ts, fw, fh, gap, bw, ch, cw, sw, width, top, framesH, tw, th, tg, rows, trayH, height: top + framesH + trayH + 8 };
      };
      let g = null;
      for (let c = 84; c >= 12; c -= 0.5) {
        const m = measure(c, 1);
        if (m.width <= main.w - 8 && m.height <= main.h - 6) { g = m; break; }
      }
      if (!g) g = measure(12, 1);
      for (let ts = main.w < 600 ? 1.7 : 1.3; ts > 1; ts -= 0.05) {
        const m = measure(g.c, ts);
        if (m.height <= main.h - 6) { g = m; break; }
      }
      const x0 = main.x + (main.w - g.width) / 2;
      const y0 = main.y + Math.max(0, (main.h - g.height) / 2) + g.top;
      const fx = x0 + g.bw;
      df.frames.forEach((frame, i) => {
        frame.style.setProperty('--cell', g.c + 'px');
        Object.assign(frame.style, { left: fx + 'px', top: y0 + i * (g.fh + g.gap) + 'px' });
      });
      const fb = [0, 1].map(i => df.frameBox(i));
      const right = Math.max(fb[0].x + fb[0].w, fb[1].x + fb[1].w);
      if (spots) {
        const sx = right + g.c * 0.4;
        const big = spots === 'big';
        const s0 = { x: sx, y: fb[0].y + fb[0].h / 2 - g.ch / 2, w: big ? 2 * g.cw : g.cw, h: g.ch };
        const s1 = { x: big ? sx + g.cw : sx, y: fb[1].y + fb[1].h / 2 - g.ch / 2, w: g.cw, h: g.ch };
        slots.slot('spot0', { kind: 'spot', box: s0, unit: { w: g.cw, h: g.ch }, wide: big });
        slots.slot('spot1', { kind: 'spot', box: s1, unit: { w: g.cw, h: g.ch }, accepts: c => !c.wide });
        [s0, s1].forEach((b, i) => KM.fit(spotEls[i], b));
      }
      // The tray, row by row, centered.
      let ty = y0 + g.framesH + g.c * 0.5;
      g.rows.forEach(line => {
        const widthOf = i => units[i] * g.tw + (units[i] - 1) * g.tg * 0.2;
        const lw = line.reduce((s, i) => s + widthOf(i), 0) + (line.length - 1) * g.tg;
        let tx = main.x + (main.w - lw) / 2;
        line.forEach(i => {
          const w = widthOf(i);
          slots.slot(trayCards[i].home, { kind: 'home', box: { x: tx, y: ty, w, h: g.th }, unit: { w: g.tw, h: g.th } });
          tx += w + g.tg;
        });
        ty += g.th + g.tg;
      });
      geo = { ...g, x0, y0, fx, fb, right, main, side };
      slots.layout();
      if (side) extra(side, geo);
    }

    function check({ note = true } = {}) {
      kit.sound.unlock();
      const top = df.blocks(0), bottom = df.blocks(1);
      const groups = [];
      if (top.length) groups.push({ els: top, tone: 0 });
      if (bottom.length) groups.push({ els: bottom, tone: 1 });
      const layer = KM.reveal(scene, groups, kit);
      if (!geo) return layer;
      const size = Math.max(36, Math.min(64, geo.fh * 0.9));
      [top, bottom].forEach((list, i) => {
        if (!list.length) return;
        const b = geo.fb[i];
        badge(layer, String(list.length), Math.max(0, b.x - size - Math.max(6, geo.c * 0.25)), b.y + (b.h - size) / 2, size);
      });
      const n = total();
      if (showTotal && n) {
        const s = Math.max(44, Math.min(70, geo.c * 1.0));
        badge(layer, String(n), geo.fx + (geo.fb[0].w - s) / 2, Math.max(0, geo.fb[0].y - s - 8), s).classList.add('teen-total');
      }
      if (note) kit.roundNote(n > 10 ? make(n) : '');
      kit.sound.tap();
      kit.log({ event: 'teen-check', top: top.length, bottom: bottom.length, total: n });
      return layer;
    }

    const observer = KM.watchSize(scene, layout);
    layout();
    return {
      scene, df, slots, row, trayCards, total, set, addOne, fill, check, layout,
      get geo() { return geo; },
      destroy() { observer.disconnect(); scene.remove(); },
    };
  };

  // --- The 10 card helper: the big 10 card and digit cards 1 to 9 (p. 77, 20.3c) ---
  KM.tenCardDrawer = function tenCardDrawer(container, kit) {
    const holder = document.createElement('div');
    holder.className = 'ten-card-drawer';
    container.append(holder);
    const slots = KM.cardSlots(holder, kit, { onChange: () => kit.log({ event: 'ten-card-value', n: value() }) });
    slots.slot('big', { kind: 'fixed', box: { x: 0, y: 0, w: 10, h: 10 }, unit: { w: 5, h: 10 }, wide: true });
    const big = slots.add(KM.bigCard(10), { n: 10, kind: 'big', home: 'big', wide: true, fixed: true });
    const digits = range(1, 9).map(n => {
      slots.slot(`d${n}`, { kind: 'home', box: { x: 0, y: 0, w: 10, h: 10 }, unit: { w: 10, h: 10 } });
      return slots.add(KM.digitCard(n), { n, kind: 'digit', home: `d${n}` });
    });
    function value() { const r = slots.riders(big)[0]; return 10 + (r ? r.n : 0); }
    function place(box) {
      Object.assign(holder.style, { left: box.x + 'px', top: box.y + 'px', width: box.w + 'px', height: box.h + 'px' });
      // The big card and nine digit cards in one row: 2 + 9 card widths and gaps.
      // 11.3 card widths and ten gaps of at least 5 px (or 0.14 of a card).
      const cw = Math.min(box.h * 0.9 / 1.35, (box.w - 8) / 12.7, (box.w - 58) / 11.3), ch = cw * 1.35;
      const gap = () => Math.max(5, cw * 0.14);
      const y = (box.h - ch) / 2;
      let x = Math.max(0, (box.w - (11 * cw + 10 * gap() + cw * 0.3)) / 2);
      slots.slot('big', { kind: 'fixed', box: { x, y, w: 2 * cw, h: ch }, unit: { w: cw, h: ch }, wide: true });
      x += 2 * cw + gap() + cw * 0.3;
      digits.forEach(d => {
        slots.slot(d.home, { kind: 'home', box: { x, y, w: cw, h: ch }, unit: { w: cw, h: ch } });
        x += cw + gap();
      });
      slots.layout();
    }
    return {
      el: holder, place, value, slots,
      reset() { digits.forEach(d => slots.home(d)); },
    };
  };

  // --- The parts ---
  const checkRow = () => { const b = KM.checkButton(); return b; };

  // 19.1b: Fill fills the top frame; each tap on the bottom frame adds the next block, 11 to 19.
  R['19.1b'] = {
    amounts: { label: 'Blocks', min: 10, max: 19, sequence: range(10, 19) },
    actions: [{ id: 'fill', label: 'Fill' }],
    mount(stage, kit) {
      const check = checkRow();
      const m = KM.teenMat(stage, kit, { className: 'teens-fill', buttons: [check], max: 19 });
      check.addEventListener('click', () => m.check());
      let opened = false;
      return {
        // The part opens with both frames empty, for the adult's Fill.
        setAmount(n) { if (!opened) { opened = true; return; } m.set(n); },
        action(id) { if (id === 'fill') m.fill(); },
        again() { m.set(0); kit.roundNote(''); },
        destroy: m.destroy,
        get total() { return m.total(); },
        mat: m,
      };
    },
  };

  // 19.2b: the chant, from 11 to 19. Add one (or a tap) adds the next block, and the panel shows the line.
  R['19.2b'] = {
    actions: [{ id: 'add', label: 'Add one' }],
    mount(stage, kit) {
      const m = KM.teenMat(stage, kit, { className: 'teens-chant', tap: 'next', max: 19, onChange: n => kit.roundNote(n > 10 ? chant(n) : '') });
      m.set(11);
      return {
        setAmount() {},
        action(id) { if (id === 'add') m.addOne(); },
        again() { m.set(11); },
        destroy: m.destroy,
        get total() { return m.total(); },
        mat: m,
      };
    },
  };

  // 19.2c: 11 to 20, with fingers as a team; a tap adds the next block.
  R['19.2c'] = {
    amounts: { label: 'Blocks', min: 11, max: 20, sequence: range(11, 20) },
    mount(stage, kit) {
      const check = checkRow();
      const m = KM.teenMat(stage, kit, { className: 'teens-fingers', buttons: [check] });
      check.addEventListener('click', () => m.check());
      return {
        setAmount(n) { m.set(n); kit.roundNote(''); },
        again() { m.set(11); kit.roundNote(''); },
        destroy: m.destroy,
        get total() { return m.total(); },
        mat: m,
      };
    },
  };

  // 19.3b: tally cards 1 to 10 below the frames; she drags the ten card and the some-more card beside them.
  // At 20 she draws ten tallies on the blank card.
  R['19.3b'] = {
    amounts: { label: 'Blocks', min: 11, max: 20, sequence: range(11, 20) },
    mount(stage, kit) {
      const check = checkRow();
      let pad = null;
      const m = KM.teenMat(stage, kit, {
        className: 'teens-tallies', spots: 'small', buttons: [check],
        tray: [...range(1, 10).map(n => ({ kind: 'tally', n })), { kind: 'blank' }],
        onTap: card => { if (card.kind === 'blank') openPad(card); },
      });
      const blank = m.slots.find('blank');
      let lines = [];
      // The blank card opens large to draw on; Done (or a tap beside it) puts it back.
      function openPad() {
        if (pad) return;
        kit.sound.tap();
        pad = document.createElement('div');
        pad.className = 'tally-pad';
        const card = document.createElement('div');
        card.className = 'tally-pad-card';
        card.innerHTML = `<svg viewBox="0 0 100 135" aria-label="the blank card, to draw tallies on"><rect class="ic-face" x="1.5" y="1.5" width="97" height="132" rx="6"/>
          <path class="ic-rule" d="M8 13 H92"/><g class="tt-ink"></g></svg>`;
        const done = KM.childButton('Done', 'pad-done');
        pad.append(card, done);
        m.scene.append(pad);
        m.row.style.visibility = 'hidden';
        m.scene.classList.add('pad-open');
        const svg = card.querySelector('svg'), ink = card.querySelector('.tt-ink');
        lines.forEach(l => el('path', { class: 'pencil', d: KMTrace.inkPath(l) }, ink));
        let current = null;
        KMTrace.inkSurface(svg, kit, {
          start(point) { current = { points: [point], path: el('path', { class: 'pencil' }, ink) }; current.path.setAttribute('d', KMTrace.inkPath(current.points)); return true; },
          move(points) { current.points.push(...points); current.path.setAttribute('d', KMTrace.inkPath(current.points)); },
          end() {
            if (current.points.length === 1) current.points.push([current.points[0][0] + 0.1, current.points[0][1] + 0.1]);
            current.path.setAttribute('d', KMTrace.inkPath(current.points));
            lines.push(current.points);
            current = null;
            kit.log({ event: 'tally-line', lines: lines.length });
          },
          cancel() { current?.path.remove(); current = null; },
        });
        const close = () => {
          blank.el.querySelector('.tt-ink').innerHTML = ink.innerHTML;
          pad.remove();
          pad = null;
          m.row.style.visibility = '';
          m.scene.classList.remove('pad-open');
          kit.sound.tap();
          kit.log({ event: 'pad-closed', lines: lines.length });
        };
        // The click that follows the tap that opened the pad can land on Done or beside the card (on a large
        // iPad the pad opens under her finger): only a later tap closes it.
        const openedAt = performance.now();
        const later = () => performance.now() - openedAt > 450;
        done.addEventListener('click', () => { if (later()) close(); });
        pad.addEventListener('click', event => { if (event.target === pad && later()) close(); });
        layoutPad();
        kit.log({ event: 'pad-open' });
      }
      function layoutPad() {
        if (!pad) return;
        const W = m.scene.clientWidth, H = m.scene.clientHeight;
        const doneH = Math.max(56, Math.min(72, H * 0.12));
        const ch = Math.min(H - doneH - 40, (W - 40) * 1.35, 520), cw = ch / 1.35;
        KM.fit(pad.querySelector('.tally-pad-card'), { x: (W - cw) / 2, y: 12, w: cw, h: ch });
        const done = pad.querySelector('.pad-done');
        done.style.left = (W / 2 - done.offsetWidth / 2) + 'px';
        done.style.top = (12 + ch + 12) + 'px';
      }
      new ResizeObserver(layoutPad).observe(m.scene);
      check.addEventListener('click', () => {
        if (pad) return;
        m.check();
        const n = m.total(), some = n - 10;
        const lit = [m.slots.find('tally', 10)];
        if (some === 10) { if (lines.length) lit.push(blank); }
        else if (some > 0) lit.push(m.slots.find('tally', some));
        m.slots.cards.forEach(c => c.el.classList.toggle('lit', lit.includes(c)));
      });
      const unlight = () => m.slots.cards.forEach(c => c.el.classList.remove('lit'));
      m.scene.addEventListener('pointerdown', unlight);
      return {
        setAmount(n) { m.set(n); kit.roundNote(''); },
        again() { m.set(11); m.slots.homeAll(); lines = []; blank.el.querySelector('.tt-ink').replaceChildren(); kit.roundNote(''); },
        destroy() { pad?.remove(); m.destroy(); },
        get total() { return m.total(); },
        get lines() { return lines.length; },
        get padOpen() { return !!pad; },
        get spots() { return m.slots.state(); },
        mat: m,
      };
    },
  };

  // The number cards for 11 to 20: digits 1 to 9, and the big 10 and 20 cards.
  const NUMBER_TRAY = (made = true) => [...range(1, 9).map(n => ({ kind: 'digit', n })), { kind: 'big', n: 10, made }, { kind: 'big', n: 20, made }];
  // Makes a big card in its tray place and moves it to the top spot.
  function makeBig(m, kit, n) {
    const t = m.trayCards.find(x => x.spec.kind === 'big' && x.spec.n === n);
    if (!t.card) {
      t.card = m.slots.add(KM.bigCard(n, { write: kit }), { n, kind: 'big', home: t.home, wide: true });
      kit.log({ event: 'big-card-made', n });
    }
    m.slots.layout();
    m.slots.put(t.card, 'spot0');
    kit.sound.tap();
    return t.card;
  }

  // 20.1b: the chant, then cards 1 to 9 as blocks go on, the big 10 card, and a digit slid onto its 0.
  R['20.1b'] = {
    actions: [{ id: 'add', label: 'Add one' }, { id: 'make10', label: 'Make 10 card' }, { id: 'make20', label: 'Make 20 card' }],
    mount(stage, kit) {
      const check = checkRow();
      const m = KM.teenMat(stage, kit, {
        className: 'teens-written', spots: 'big', total: true, buttons: [check], tray: NUMBER_TRAY(false),
        onChange: n => kit.roundNote(n > 10 ? chant(n) : ''),
      });
      check.addEventListener('click', () => m.check({ note: false }));
      m.set(11);
      return {
        setAmount() {},
        action(id) {
          if (id === 'add') m.addOne();
          if (id === 'make10') makeBig(m, kit, 10);
          if (id === 'make20') makeBig(m, kit, 20);
        },
        again() {
          m.set(0);
          m.slots.homeAll();
          m.trayCards.filter(t => t.spec.kind === 'big' && t.card).forEach(t => { m.slots.remove(t.card); t.card = null; });
          kit.roundNote('');
        },
        destroy: m.destroy,
        get total() { return m.total(); },
        get spots() { return m.slots.state(); },
        mat: m,
      };
    },
  };

  // 20.2b: Cards (blocks to read with the cards) or the chocolate store (boxes to fill for an order).
  const CARD_ROUNDS = [17, 16, 12];
  const ORDERS = [14, 19, 13, 11, 15, 20];
  R['20.2b'] = {
    rounds: true,
    settings: [{ id: 'show', label: 'Show', choices: [['cards', 'Cards'], ['store', 'Chocolate store']], value: 'cards', store: false }],
    actions: [{ id: 'add', label: 'Add one' }, { id: 'fill', label: 'Fill' }, { id: 'switch', label: 'Switch' }],
    mount(stage, kit) {
      const check = checkRow();
      let mode = 'cards', herOrder = false, round = -1, order = -1, chanting = true;
      const m = KM.teenMat(stage, kit, {
        className: 'teens-model', spots: 'big', total: true, buttons: [check], tray: NUMBER_TRAY(),
        onChange: n => { if (mode === 'cards' && chanting && n > 10) kit.roundNote(chant(n)); },
      });
      const counter = document.createElement('div');
      counter.className = 'teen-counter';
      m.scene.prepend(counter);
      const layoutCounter = () => {
        const g = m.geo;
        if (!g) return;
        const s0 = m.slots.slots.spot0.box, s1 = m.slots.slots.spot1.box;
        KM.fit(counter, { x: s0.x - g.c * 0.2, y: s0.y - g.c * 0.2, w: s0.w + g.c * 0.4, h: s1.y + s1.h - s0.y + g.c * 0.4 });
      };
      new ResizeObserver(layoutCounter).observe(m.scene);
      check.addEventListener('click', () => m.check({ note: false }));
      function blocks(n) { chanting = false; m.slots.homeAll(); m.set(n); kit.roundNote(''); }
      // An order: the big card on the counter and the digit card waiting beside it, for the adult to slide on.
      function placeOrder(n) {
        chanting = false;
        m.set(0);
        m.slots.homeAll();
        if (herOrder) { kit.roundNote('She orders. You fill the boxes.'); return; }
        const big = m.slots.find('big', n >= 20 ? 20 : 10);
        m.slots.put(big, 'spot0');
        if (n > 10 && n < 20) m.slots.put(m.slots.find('digit', n - 10), 'spot1');
        kit.roundNote(`Order: ${n} chocolates.`);
      }
      function show(value) {
        mode = value;
        m.scene.classList.toggle('choc-store', mode === 'store');
        counter.hidden = mode !== 'store';
        KM.clearReveal(m.scene);
        if (mode === 'store') { order = 0; placeOrder(ORDERS[0]); } else { round = -1; chanting = true; m.slots.homeAll(); m.set(11); kit.roundNote(chant(11)); }
        layoutCounter();
      }
      return {
        setting(id, value) { if (id === 'show') show(value); },
        setAmount(n) { if (mode === 'store') placeOrder(n); else blocks(n); },
        nextRound() {
          if (mode === 'store') { order = (order + 1) % ORDERS.length; placeOrder(ORDERS[order]); }
          else { round = (round + 1) % CARD_ROUNDS.length; blocks(CARD_ROUNDS[round]); }
        },
        action(id) {
          if (id === 'add') m.addOne();
          if (id === 'fill') m.fill();
          if (id === 'switch') {
            herOrder = !herOrder;
            kit.log({ event: 'switch', herOrder });
            if (mode === 'store') placeOrder(ORDERS[Math.max(0, order)]);
          }
        },
        again() { show(mode); },
        destroy: m.destroy,
        get total() { return m.total(); },
        get spots() { return m.slots.state(); },
        get mode() { return mode; },
        get herOrder() { return herOrder; },
        mat: m,
      };
    },
  };

  // 20.3b: the double frame with the cards, and two index cards: Write writes the adult's; she writes hers.
  R['20.3b'] = {
    rounds: true,
    amounts: { label: 'Number', min: 11, max: 20, sequence: range(11, 20) },
    actions: [{ id: 'write', label: 'Write' }],
    toggles: [{ id: 'faint', label: 'Faint number', value: false }],
    mount(stage, kit, { settings }) {
      let cardBox = null, n = 11, faintOn = !!settings.faint, lines = [], current = null, adultDone = false, herWritten = false;
      const kept = { adult: [], her: [] };
      const pair = {};
      const erase = KM.childButton('Erase', 'erase-button');
      const m = KM.teenMat(stage, kit, { className: 'teens-write', spots: 'big', tray: NUMBER_TRAY(), extra: (box, g) => layoutCards(box, g) });
      m.scene.append(erase);
      ['adult', 'her'].forEach(who => {
        const card = document.createElement('div');
        card.className = `index-card-face teen-write-card ${who}-card`;
        card.setAttribute('aria-label', who === 'her' ? 'her card' : 'the grown-up\'s card');
        card.innerHTML = '<svg viewBox="0 0 200 150"><rect class="tc-face" x="1.5" y="1.5" width="197" height="147" rx="7"/><g class="tc-lines"></g><g class="faint"></g><g class="written-number"></g><g class="ink"></g></svg>';
        KMTrace.writingLines(card.querySelector('.tc-lines'), CARD_BOX);
        const stack = document.createElement('div');
        stack.className = `teen-stack ${who}-stack`;
        stack.setAttribute('aria-label', who === 'her' ? 'her cards' : 'the grown-up\'s cards');
        m.scene.append(stack, card);
        pair[who] = { card, stack };
      });
      m.layout();
      const herSvg = pair.her.card.querySelector('svg'), herInk = pair.her.card.querySelector('.ink');
      KMTrace.inkSurface(herSvg, kit, {
        start(point) { current = { points: [point], path: el('path', { class: 'pencil' }, herInk) }; current.path.setAttribute('d', KMTrace.inkPath(current.points)); return true; },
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
      function layoutCards(box) {
        if (!pair.her) return;
        const eb = Math.max(56, Math.min(68, box.h * 0.2));
        const stackH = Math.max(24, Math.min(40, box.h * 0.12));
        const room = { x: box.x + 8, y: box.y + 6, w: box.w - 16, h: box.h - stackH - 16 };
        const wide = room.w / room.h > 1.9;
        let cw, ch;
        if (wide) { cw = Math.min((room.w - eb - 36) / 2, room.h / 0.75); ch = cw * 0.75; }
        else { cw = Math.min((room.w - 24) / 2, (room.h - eb - 10) / 0.75); ch = cw * 0.75; }
        const totalW = 2 * cw + 18 + (wide ? eb + 16 : 0);
        const x = room.x + (room.w - totalW) / 2, y = room.y + Math.max(0, (room.h - ch - (wide ? 0 : eb + 10)) / 2);
        KM.fit(pair.adult.card, { x, y, w: cw, h: ch });
        KM.fit(pair.her.card, { x: x + cw + 18, y, w: cw, h: ch });
        KM.fit(pair.adult.stack, { x, y: y + ch + 6, w: cw, h: stackH });
        KM.fit(pair.her.stack, { x: x + cw + 18, y: y + ch + 6, w: cw, h: stackH });
        if (wide) KM.fit(erase, { x: x + 2 * cw + 34, y: y + ch - eb, w: eb, h: eb });
        else KM.fit(erase, { x: x + 2 * cw + 18 - eb, y: y + ch + stackH + 12, w: eb, h: eb });
        cardBox = { cw, ch };
        drawStacks();
      }
      function drawStacks() {
        ['adult', 'her'].forEach(who => {
          const s = pair[who].stack;
          s.replaceChildren();
          kept[who].forEach((k, i) => {
            const c = document.createElement('div');
            c.className = 'teen-stack-card';
            c.style.left = (i * Math.min(10, (s.clientWidth - 20) / 10)) + 'px';
            s.append(c);
          });
        });
      }
      function showFaint() {
        const g = pair.her.card.querySelector('.faint');
        g.replaceChildren();
        if (faintOn) KMTrace.faintGlyph(g, n, CARD_BOX);
      }
      // Her card and the adult's go onto their stacks; her lines are kept as her card for n.
      function keep() {
        const herLines = lines.map(l => l.points.map(p => [Math.round(p[0]), Math.round(p[1])]));
        if (herLines.length) KM.teenCards.save(n, herLines);
        if (adultDone) kept.adult.push(n);
        if (herLines.length || herWritten) kept.her.push(n);
        kit.log({ event: 'teen-card-kept', n, lines: herLines.length, written: herWritten });
        drawStacks();
      }
      function fresh() {
        pair.adult.card.querySelector('.written-number').replaceChildren();
        pair.her.card.querySelector('.written-number').replaceChildren();
        herInk.replaceChildren();
        lines = [];
        adultDone = false;
        herWritten = false;
        showFaint();
      }
      function go(value) {
        n = value;
        m.slots.homeAll();
        m.set(n);
        fresh();
        kit.log({ event: 'number', n });
      }
      let opened = false;
      let writing = false;
      return {
        setAmount(value) { if (opened && (lines.length || adultDone)) keep(); opened = true; go(value); },
        nextRound() {
          keep();
          if (n >= 20) { kept.adult = []; kept.her = []; go(11); return; }
          go(n + 1);
        },
        async action(id) {
          if (id !== 'write' || writing) return;
          writing = true;
          kit.sound.unlock();
          if (!adultDone) { await KMTrace.writeInto(pair.adult.card.querySelector('.written-number'), n, CARD_BOX, kit); adultDone = true; }
          else if (!herWritten) {
            herInk.replaceChildren();
            lines = [];
            await KMTrace.writeInto(pair.her.card.querySelector('.written-number'), n, CARD_BOX, kit);
            herWritten = true;
          }
          writing = false;
        },
        setting(id, value) { if (id === 'faint') { faintOn = value; showFaint(); } },
        again() { fresh(); m.slots.homeAll(); },
        destroy: m.destroy,
        get n() { return n; },
        get total() { return m.total(); },
        get writing() { return writing; },
        get lines() { return lines.length; },
        get kept() { return kept; },
        get spots() { return m.slots.state(); },
        mat: m,
      };
    },
  };

  // 20.3c: memory with two sets of 11 to 20: the adult's model cards and hers.
  R['20.3c'] = {
    actions: [{ id: 'ten-card', label: '10 card' }],
    mount(stage, kit) {
      const scene = KM.makeScene(stage, 'memory teen-memory');
      const check = KM.checkButton();
      const row = KM.buttonRow(scene, [check]);
      const strip = document.createElement('div');
      strip.className = 'teen-drawer-strip';
      strip.hidden = true;
      scene.append(strip);
      let drawer = null;
      let cards = [], up = [], last = [], busy = false, turnOf = 'her', deals = 0;
      const piles = ['her', 'adult'].map(who => {
        const pile = document.createElement('div');
        pile.className = `kept-pile ${who}`;
        pile.dataset.who = who;
        pile.setAttribute('aria-label', who === 'her' ? 'her pairs' : 'the grown-up\'s pairs');
        scene.append(pile);
        return pile;
      });
      function layout() {
        const W = scene.clientWidth, H0 = scene.clientHeight;
        if (!W || !H0) return;
        let H = H0 - row.offsetHeight - 16;
        if (!strip.hidden) {
          const sh = Math.max(70, Math.min(130, H * 0.2, W * 0.13));
          KM.fit(strip, { x: 0, y: H - sh, w: W, h: sh });
          drawer?.place({ x: 4, y: 3, w: W - 8, h: sh - 6 });
          H -= sh + 10;
        }
        const wide = W / H > 1.15;
        const pileW = wide ? (W < 520 ? 50 : Math.max(70, Math.min(150, W * 0.14))) : Math.max(70, W * 0.3);
        const pileH = wide ? H * 0.42 : Math.max(50, Math.min(90, H * 0.14));
        const gridBox = wide ? { x: pileW + 14, y: 0, w: W - 2 * pileW - 28, h: H } : { x: 0, y: 0, w: W, h: H - pileH - 12 };
        // 4 across and 5 down; each card lies flat, 4 by 3.
        const cw = Math.min(gridBox.w / 4.3, gridBox.h / 5.3 / 0.75), ch = cw * 0.75;
        const gx = cw * 0.1, gy = ch * 0.1;
        const x0 = gridBox.x + (gridBox.w - 4 * cw - 3 * gx) / 2, y0 = gridBox.y + (gridBox.h - 5 * ch - 4 * gy) / 2;
        piles.forEach((pile, i) => {
          const b = wide ? { x: i ? W - pileW : 0, y: (H - pileH) / 2, w: pileW, h: pileH } : { x: i ? W - pileW : 0, y: H - pileH, w: pileW, h: pileH };
          KM.fit(pile, b);
          pile.classList.toggle('turn', pile.dataset.who === turnOf);
          pile.box = b;
        });
        cards.forEach((card, i) => {
          if (!card.dataset.keptBy) {
            KM.fit(card, { x: x0 + (i % 4) * (cw + gx), y: y0 + Math.floor(i / 4) * (ch + gy), w: cw, h: ch });
            return;
          }
          const b = piles.find(p => p.dataset.who === card.dataset.keptBy).box;
          const k = +card.dataset.keptAt;
          const kw = Math.min(b.w * 0.7, (b.h - 8) / 0.75, cw * 0.8);
          const step = wide ? Math.min(12, (b.h - kw * 0.75 - 8) / 10) : Math.min(12, (b.w - kw - 8) / 10);
          KM.fit(card, wide ? { x: b.x + (b.w - kw) / 2, y: b.y + 4 + k * step, w: kw, h: kw * 0.75 }
            : { x: b.x + 4 + k * step, y: b.y + (b.h - kw * 0.75) / 2, w: kw, h: kw * 0.75 });
        });
      }
      function build() {
        cards.forEach(c => c.remove());
        deals += 1;
        const saved = KM.teenCards.load();
        const deck = KM.shuffle([...range(11, 20).map(n => ['model', n]), ...range(11, 20).map(n => ['hers', n])], KM.seeded(203 + deals * 17));
        cards = deck.map(([set, n]) => {
          const card = document.createElement('div');
          card.className = 'num-card piece face-down tappable teen-mem';
          card.dataset.n = n;
          card.dataset.set = set;
          card.setAttribute('role', 'button');
          card.setAttribute('aria-label', 'card, face down');
          const front = document.createElement('span');
          front.className = 'num-front';
          front.append(KM.teenFace(n, { lines: set === 'hers' ? saved[n] : null }));
          const back = document.createElement('span');
          back.className = 'num-back';
          card.append(front, back);
          card.addEventListener('click', () => turn(card));
          scene.append(card);
          return card;
        });
        up = []; last = []; busy = false; turnOf = 'her';
        KM.clearReveal(scene);
        layout();
        kit.log({ event: 'deal', order: deck.map(d => d[1]) });
      }
      function turn(card) {
        if (busy || card.classList.contains('face-up') || card.dataset.keptBy) return;
        kit.sound.unlock();
        KM.clearReveal(scene);
        TKNumbers.turn(card, true);
        card.setAttribute('aria-label', `card ${card.dataset.n}`);
        up.push(card);
        kit.sound.tap();
        kit.log({ event: 'turned', n: +card.dataset.n });
        if (up.length < 2) return;
        const [a, b] = up.map(c => +c.dataset.n);
        last = up.slice();
        busy = true;
        setTimeout(() => {
          if (a === b) {
            up.forEach(c => {
              c.classList.add('kept');
              c.dataset.keptBy = turnOf;
              c.dataset.keptAt = cards.filter(x => x.dataset.keptBy === turnOf).length - 1;
            });
            kit.log({ event: 'kept', a, b, by: turnOf });
          } else {
            up.forEach(c => { TKNumbers.turn(c, false); c.setAttribute('aria-label', 'card, face down'); });
            kit.log({ event: 'turned-back', a, b });
          }
          up = [];
          busy = false;
          turnOf = turnOf === 'her' ? 'adult' : 'her';
          layout();
          kit.log({ event: 'turn', who: turnOf });
        }, (a === b ? 1100 : 2200) / kit.drawPace());
      }
      // Check: each face-up card (or the last two turned) as the big 10 card with its digit on, over a double frame.
      check.addEventListener('click', () => {
        kit.sound.unlock();
        const values = (up.length ? up : last).map(c => +c.dataset.n);
        if (!values.length) return;
        const layer = KM.reveal(scene, [], kit);
        const W = scene.clientWidth, H = scene.clientHeight - row.offsetHeight - 16;
        const bw = Math.min(W * 0.46, 340), bh = bw * 0.62;
        values.forEach((n, i) => {
          const box = document.createElement('div');
          box.className = 'teen-show';
          const x = values.length > 1 ? (i ? W / 2 + 6 : W / 2 - bw - 6) : (W - bw) / 2;
          Object.assign(box.style, { left: x + 'px', top: Math.max(4, (H - bh) / 2) + 'px', width: bw + 'px', height: bh + 'px' });
          layer.append(box);
          const ch = bh * 0.42, cw = ch / 1.35;
          const big = KM.bigCard(n >= 20 ? 20 : 10);
          big.classList.remove('movable');
          KM.fit(big, { x: (bw - 2 * cw) / 2, y: bh * 0.05, w: 2 * cw, h: ch });
          box.append(big);
          if (n % 10) {
            const d = KM.digitCard(n - 10);
            d.classList.remove('movable');
            d.classList.add('riding');
            KM.fit(d, { x: (bw - 2 * cw) / 2 + cw - 2, y: bh * 0.05 - 3, w: cw, h: ch });
            box.append(d);
          }
          const df = KM.doubleFrame(box, kit, {});
          const c = Math.min(bw * 0.86 / 10.4, bh * 0.46 / 2.7);
          df.frames.forEach((f, k) => {
            f.style.setProperty('--cell', c + 'px');
            Object.assign(f.style, { left: (bw - c * 10.36) / 2 + 'px', top: bh * 0.52 + k * (c * 1.24 + Math.max(4, c * 0.2)) + 'px' });
          });
          df.set(0, Math.min(10, n));
          df.set(1, Math.max(0, n - 10));
        });
        kit.sound.tap();
        kit.log({ event: 'memory-check', values });
      });
      const observer = KM.watchSize(scene, layout);
      build();
      return {
        setAmount() {},
        action(id) {
          if (id !== 'ten-card') return;
          if (!drawer) drawer = KM.tenCardDrawer(strip, kit);
          strip.hidden = !strip.hidden;
          kit.sound.tap();
          layout();
          kit.log({ event: strip.hidden ? 'ten-card-closed' : 'ten-card-open' });
        },
        again: build,
        destroy() { observer.disconnect(); scene.remove(); },
        get cards() { return cards; },
        get turn() { return turnOf; },
        get drawer() { return drawer; },
        get busy() { return busy; },
      };
    },
  };

  // 20.4b: her cards 11 to 20 mixed on the mat; she lays them in a row of spots and taps each as they chant.
  R['20.4b'] = {
    mount(stage, kit) {
      const scene = KM.makeScene(stage, 'teen-order');
      const check = KM.checkButton();
      const row = KM.buttonRow(scene, [check]);
      let deals = 0;
      const slots = KM.cardSlots(scene, kit, {
        onTap: card => {
          kit.sound.tap();
          card.el.classList.remove('lifted');
          card.el.getBoundingClientRect();
          card.el.classList.add('lifted');
          clearTimeout(card.timer);
          card.timer = setTimeout(() => card.el.classList.remove('lifted'), 1100);
          kit.roundNote(chant(card.n));
          kit.log({ event: 'chant-tap', n: card.n });
        },
      });
      const spotEls = range(0, 9).map(i => {
        const s = document.createElement('div');
        s.className = 'teen-spot row-spot';
        s.dataset.spot = i;
        scene.append(s);
        slots.slot(`row${i}`, { kind: 'spot', box: { x: 0, y: 0, w: 10, h: 10 } });
        return s;
      });
      let order = [];
      function build() {
        slots.cards.slice().forEach(c => slots.remove(c));
        deals += 1;
        const saved = KM.teenCards.load();
        order = KM.shuffle(range(11, 20), KM.seeded(311 + deals * 23));
        order.forEach((n, i) => {
          const card = document.createElement('div');
          card.className = 'piece movable teen-card';
          card.dataset.kind = 'teen';
          card.dataset.n = n;
          card.setAttribute('role', 'img');
          card.setAttribute('aria-label', `card ${n}`);
          card.append(KM.teenFace(n, { lines: saved[n] }));
          slots.slot(`mix${i}`, { kind: 'home', box: { x: 0, y: 0, w: 10, h: 10 } });
          slots.add(card, { n, kind: 'teen', home: `mix${i}` });
        });
        KM.clearReveal(scene);
        layout();
      }
      function layout() {
        const W = scene.clientWidth, H = scene.clientHeight - row.offsetHeight - 16;
        if (!W || !H) return;
        // The row of ten spots: one line when wide, two lines of five when narrow.
        const two = W / H < 1.6;
        const cols = two ? 5 : 10, rowsN = two ? 2 : 1;
        const cw = Math.min((W - 16) / (cols * 1.12), H * 0.5 / (rowsN * 0.75 * 1.4)), ch = cw * 0.75;
        const gx = cw * 0.12, gy = ch * 0.45;
        const rx = (W - cols * cw - (cols - 1) * gx) / 2, ry = H * 0.52 + gy * 0.6;
        spotEls.forEach((s, i) => {
          const b = { x: rx + (i % cols) * (cw + gx), y: ry + Math.floor(i / cols) * (ch + gy), w: cw, h: ch };
          slots.slot(`row${i}`, { kind: 'spot', box: b, unit: { w: cw, h: ch } });
          KM.fit(s, b);
        });
        // Mixed: scattered a little above the row.
        const rand = KM.seeded(97 + deals);
        const mixCols = two ? 5 : 5, mixRows = 2;
        const mw = Math.min(W / mixCols, cw * 1.35), mh = Math.min((H * 0.5 - 8) / mixRows, mw * 0.95);
        const mx = (W - mixCols * mw) / 2;
        order.forEach((n, i) => {
          const jx = (rand() - 0.5) * (mw - cw) * 0.7, jy = (rand() - 0.5) * Math.max(0, mh - ch) * 0.7;
          slots.slot(`mix${i}`, { kind: 'home', box: { x: mx + (i % mixCols) * mw + jx, y: 4 + Math.floor(i / mixCols) * mh + jy, w: mw, h: mh }, unit: { w: cw, h: ch } });
        });
        slots.layout();
      }
      check.addEventListener('click', () => {
        kit.sound.unlock();
        const layer = KM.reveal(scene, [], kit);
        range(0, 9).forEach(i => {
          const b = slots.slots[`row${i}`].box;
          const f = document.createElement('div');
          f.className = 'teen-faint';
          f.textContent = 11 + i;
          const size = Math.max(22, Math.min(44, b.h * 0.42));
          Object.assign(f.style, { left: b.x + 'px', top: (b.y - size - 4) + 'px', width: b.w + 'px', height: size + 'px', fontSize: size * 0.8 + 'px' });
          layer.append(f);
          const card = slots.at(`row${i}`);
          if (card && card.n === 11 + i) card.el.classList.add('lit');
        });
        kit.sound.tap();
        kit.log({ event: 'order-check', row: range(0, 9).map(i => slots.at(`row${i}`)?.n ?? null) });
      });
      scene.addEventListener('pointerdown', () => slots.cards.forEach(c => c.el.classList.remove('lit')));
      const observer = KM.watchSize(scene, layout);
      build();
      return {
        setAmount() {},
        again: build,
        destroy() { observer.disconnect(); scene.remove(); },
        get row() { return range(0, 9).map(i => slots.at(`row${i}`)?.n ?? null); },
        slots,
      };
    },
  };
})();

/* Equations with cards (Unit 5 on; Unit 8 adds the − card, and 30.1a lays one under a ten-frame).

   The + and = cards are landscape index cards, a little wider than tall, as in the Guide's pictures; number
   cards stay portrait. Signs appear only once the book has taught them (+ from 15.2, = from 15.3, − from 23.2).

   KM.signCard(sign, { className }) → a card element for '+', '=' or '−' (a TKNumbers card, landscape).
   KM.blankSignCard(kit) → a blank landscape index card the adult's Write writes a sign on, stroke by stroke:
     { el, write(sign) (a promise), clear(), get written }
   KM.equationRow(scene, kit, options) → eq: a row of card spots on the mat and, below it, her card tray.
     slots     the row's spots by kind: ['n', '+', 'n'] or ['n', '+', 'n', '=', 'n'] (a sign spot is landscape);
               any card fits any spot, and nothing is marked wrong
     numbers   the tray's number cards go 0 to this (default 10); false for none
     signs     the sign cards in her tray, such as ['+'] or ['+', '=']
     tray      false: no tray (the row is laid by the app, as in 15.2b and 15.4b)
     onChange(values) after every change she makes
   A card dragged out of the tray leaves its twin there, as she has more than one set; a card dragged off the
   row goes back to the tray, and one dropped on a filled spot swaps with it.
     eq.place(rowBox, trayBox)   lays the row and the tray out in boxes of scene pixels (trayBox optional)
     eq.set(values, { fixed })   lays cards in the spots (null leaves one empty); fixed cards stay put
     eq.slideIn(values, from)    cards slide one by one into the spots from a point (scene pixels), for 15.2b
     eq.values()                 what each spot holds: numbers, sign strings, or null
     eq.clear()                  empties every spot she filled
     eq.check(answer, { either }) Check: the answer's cards, faint, over the row (a reveal layer); with either,
                                 a row that has the two numbers the other way round shows them her way
     eq.light(i) lights the card in spot i (Unit 8's Check lights the answer card).
     eq.cardW, eq.slotBox(i) (scene pixels), eq.slotPoint(i) and eq.trayPoint(value) (page pixels, for the test)
   KM.signText(sign) is the sign as text, for printed equations ('+', '=' or '−'). */
(() => {
  const SIGNS = ['+', '=', '\u2212'];
  const isSign = v => SIGNS.includes(v);
  const SIGN_NAMES = { '+': 'plus', '=': 'equals', '\u2212': 'minus' };

  KM.signText = sign => sign;

  KM.signCard = function signCard(sign, { className = '' } = {}) {
    const el = TKNumbers.card(sign, { className: `sign-card ${className}`.trim() });
    el.dataset.sign = sign;
    el.setAttribute('aria-label', `${SIGN_NAMES[sign] || sign} card`);
    return el;
  };
  const cardFor = (v, className) => (isSign(v) ? KM.signCard(v, { className }) : TKNumbers.card(v, { className }));

  // A blank landscape index card, 150 by 110, with Write drawing a sign on it in the adult's pencil.
  KM.blankSignCard = function blankSignCard(kit) {
    const el = document.createElement('div');
    el.className = 'blank-sign-card';
    el.setAttribute('role', 'img');
    el.setAttribute('aria-label', 'a blank index card');
    el.innerHTML = '<svg viewBox="0 0 150 110" aria-hidden="true"><rect class="bsc-face" x="1" y="1" width="148" height="108" rx="7"/><path class="bsc-rule" d="M12 22 H138"/><g class="bsc-written written"></g></svg>';
    const g = el.querySelector('.bsc-written');
    let written = null;
    return {
      el,
      async write(sign) {
        written = null;
        await KMTrace.writeInto(g, sign, { x: 25, y: 4, w: 100, h: 116 }, kit);
        written = sign;
        el.setAttribute('aria-label', `index card with the ${SIGN_NAMES[sign] || sign} sign`);
      },
      clear() { g.replaceChildren(); written = null; el.setAttribute('aria-label', 'a blank index card'); },
      get written() { return written; },
    };
  };

  KM.equationRow = function equationRow(scene, kit, { slots: kinds = ['n', '+', 'n', '=', 'n'], numbers = 10, signs = [], tray: withTray = true, onChange = () => {} } = {}) {
    if (typeof kinds === 'number') kinds = kinds === 3 ? ['n', '+', 'n'] : ['n', '+', 'n', '=', 'n'];
    const slotEls = kinds.map((kind, i) => {
      const slot = document.createElement('div');
      slot.className = `eq-slot${kind === 'n' ? '' : ' sign-slot'}`;
      slot.dataset.slot = i;
      slot.setAttribute('aria-hidden', 'true');
      scene.append(slot);
      return slot;
    });
    const trayValues = withTray ? [...(numbers === false ? [] : Array.from({ length: numbers + 1 }, (_, v) => v)), ...signs] : [];
    const trayBed = withTray ? KM.surface(scene, 'eq-tray') : null;
    const trayCards = trayValues.map(v => {
      const el = cardFor(v, 'eq-card tray-source');
      el.classList.add('movable');
      scene.append(el);
      el.addEventListener('pointerdown', event => startDrag(event, { value: v, from: null }));
      return { v, el };
    });
    let cw = 50;
    let rowBox = { x: 0, y: 0, w: 300, h: 80 };
    let trayBox = null;
    // What each spot holds: { v, el, fixed } or null.
    const held = kinds.map(() => null);
    const slotW = i => (kinds[i] === 'n' ? cw : cw * 1.25);
    const cardSize = v => (isSign(v) ? { w: cw * 1.25, h: cw * 0.95 } : { w: cw, h: cw * 1.35 });

    function slotBox(i) {
      const gap = cw * 0.22;
      const total = kinds.reduce((s, _, k) => s + slotW(k), 0) + gap * (kinds.length - 1);
      let x = rowBox.x + (rowBox.w - total) / 2;
      for (let k = 0; k < i; k += 1) x += slotW(k) + gap;
      const h = cw * 1.35;
      return { x, y: rowBox.y + (rowBox.h - h) / 2, w: slotW(i), h };
    }
    function fitCard(item, box) {
      const size = cardSize(item.v);
      KM.fit(item.el, { x: box.x + (box.w - size.w) / 2, y: box.y + (box.h - size.h) / 2, ...size });
    }
    function layout() {
      slotEls.forEach((slot, i) => KM.fit(slot, slotBox(i)));
      held.forEach((item, i) => item && fitCard(item, slotBox(i)));
      if (trayBox && trayCards.length) {
        KM.fit(trayBed, trayBox);
        // One or two rows of small cards, as large as fit; a sign card is wider, and each card keeps its own
        // room, so sign cards side by side never overlap.
        const n = trayCards.length;
        const GAP = 0.12;
        // On an iPad a sign card stays at least the tablet size across (KM.least), even on a tight tray.
        let signU = 1.25;
        const across = list => list.reduce((s, item) => s + (isSign(item.v) ? signU : 1) + GAP, 0) - GAP;
        let best = null;
        for (let rows = 1; rows <= 3; rows += 1) {
          const perRow = Math.ceil(n / rows);
          const widest = Math.max(...Array.from({ length: rows }, (_, r) => across(trayCards.slice(r * perRow, (r + 1) * perRow))));
          const w = Math.min((trayBox.w - 16) / widest, (trayBox.h - 10) / (rows * 1.35 * 1.12));
          if (!best || w > best.w) best = { rows, perRow, w };
        }
        if (best.w * 1.25 < KM.least(0)) {
          signU = KM.least(0) / best.w;
          const widest = Math.max(...Array.from({ length: best.rows }, (_, r) => across(trayCards.slice(r * best.perRow, (r + 1) * best.perRow))));
          if (widest * best.w > trayBox.w - 16) signU = 1.25;
        }
        const tw = best.w;
        for (let r = 0; r < best.rows; r += 1) {
          const list = trayCards.slice(r * best.perRow, (r + 1) * best.perRow);
          let x = trayBox.x + (trayBox.w - across(list) * tw) / 2;
          list.forEach(item => {
            const size = isSign(item.v) ? { w: tw * signU, h: tw * signU * 0.76 } : { w: tw, h: tw * 1.35 };
            const y = trayBox.y + (trayBox.h - best.rows * tw * 1.35 * 1.12) / 2 + r * tw * 1.35 * 1.12 + (tw * 1.35 - size.h) / 2;
            KM.fit(item.el, { x, y, ...size });
            x += size.w + tw * GAP;
          });
        }
      }
    }
    function place(row, trayB = null) {
      rowBox = row;
      trayBox = trayB;
      const totalUnits = kinds.reduce((s, k) => s + (k === 'n' ? 1 : 1.25), 0) + 0.22 * (kinds.length - 1);
      cw = Math.max(26, Math.min(row.w * 0.96 / totalUnits, row.h * 0.94 / 1.35, 110));
      layout();
    }
    const values = () => held.map(item => (item ? item.v : null));
    function put(i, v, { fixed = false } = {}) {
      if (held[i]) held[i].el.remove();
      if (v === null || v === undefined) { held[i] = null; return; }
      const el = cardFor(v, 'eq-card in-row');
      if (!fixed) el.classList.add('movable');
      else el.classList.add('fixed');
      scene.append(el);
      const item = { v, el, fixed };
      if (!fixed) el.addEventListener('pointerdown', event => startDrag(event, { value: v, from: held.indexOf(item), item }));
      held[i] = item;
      fitCard(item, slotBox(i));
    }
    // She drags a card: from the tray (a twin comes out) or from a spot in the row.
    function startDrag(event, { value, from, item }) {
      if (scene.kmPointer && scene.kmPointer !== event.pointerId) return;
      if (from !== null && from < 0) return;
      event.preventDefault();
      kit.sound.unlock();
      KM.clearReveal(scene);
      scene.kmPointer = event.pointerId;
      const sb = scene.getBoundingClientRect();
      let el;
      if (from === null) {
        el = cardFor(value, 'eq-card dragging');
        scene.append(el);
        const src = event.currentTarget.getBoundingClientRect();
        const size = cardSize(value);
        Object.assign(el.style, { width: size.w + 'px', height: size.h + 'px' });
        el.style.left = src.left - sb.left + src.width / 2 - size.w / 2 + 'px';
        el.style.top = src.top - sb.top + src.height / 2 - size.h / 2 + 'px';
      } else {
        el = item.el;
        el.classList.add('dragging');
      }
      const box = el.getBoundingClientRect();
      const grab = { x: Math.min(box.width, Math.max(0, event.clientX - box.left)), y: Math.min(box.height, Math.max(0, event.clientY - box.top)) };
      const start = { x: event.clientX, y: event.clientY };
      let moved = false;
      const follow = e => {
        if (e.pointerId !== event.pointerId) return;
        if (Math.hypot(e.clientX - start.x, e.clientY - start.y) > 6) moved = true;
        el.style.left = e.clientX - sb.left - grab.x + 'px';
        el.style.top = e.clientY - sb.top - grab.y + 'px';
      };
      const up = e => {
        if (e.pointerId !== event.pointerId) return;
        window.removeEventListener('pointermove', follow);
        window.removeEventListener('pointerup', up);
        window.removeEventListener('pointercancel', up);
        scene.kmPointer = null;
        el.classList.remove('dragging');
        const now = el.getBoundingClientRect();
        const c = { x: now.left - sb.left + now.width / 2, y: now.top - sb.top + now.height / 2 };
        // The nearest spot within reach.
        let best = null;
        kinds.forEach((_, i) => {
          const b = slotBox(i);
          const d = Math.hypot(c.x - (b.x + b.w / 2), c.y - (b.y + b.h / 2));
          if (d < Math.max(b.w, b.h) * 0.9 && (!best || d < best.d)) best = { i, d };
        });
        if (!moved && from !== null) { fitCard(item, slotBox(from)); return; }
        if (from === null) el.remove();
        if (best && held[best.i]?.fixed) best = null;
        if (best) {
          const there = held[best.i];
          if (from !== null && from !== best.i) {
            held[from] = null;
            item.el.remove();
            if (there) put(from, there.v);
          } else if (from === best.i) {
            fitCard(item, slotBox(from));
            return;
          }
          put(best.i, value);
          kit.sound.tap();
          kit.log({ event: 'eq-card', v: value, slot: best.i, row: values() });
        } else if (from !== null) {
          held[from] = null;
          item.el.remove();
          kit.sound.tap();
          kit.log({ event: 'eq-card-back', v: value, row: values() });
        }
        onChange(values());
      };
      window.addEventListener('pointermove', follow);
      window.addEventListener('pointerup', up);
      window.addEventListener('pointercancel', up);
    }
    function set(list, { fixed = false } = {}) {
      kinds.forEach((_, i) => put(i, list[i] ?? null, { fixed: fixed && list[i] !== null && list[i] !== undefined }));
    }
    async function slideIn(list, from) {
      for (let i = 0; i < kinds.length; i += 1) {
        if (list[i] === null || list[i] === undefined) continue;
        put(i, list[i], { fixed: true });
        const item = held[i];
        const b = item.el.getBoundingClientRect(), sb = scene.getBoundingClientRect();
        const dx = from.x - (b.left - sb.left + b.width / 2), dy = from.y - (b.top - sb.top + b.height / 2);
        item.el.animate([{ transform: `translate(${dx}px, ${dy}px)`, opacity: 0.2 }, { transform: 'translate(0, 0)', opacity: 1 }],
          { duration: 650 / kit.drawPace(), easing: 'ease-out' });
        kit.sound.tap();
        await KM.wait(450 / kit.drawPace());
      }
      kit.log({ event: 'eq-slid', row: values() });
    }
    function check(answer, { either = false } = {}) {
      // Only the row's own key goes: rings that another Check just drew over the mat stay.
      scene.querySelectorAll('.eq-key').forEach(layer => layer.remove());
      let show = answer.slice();
      const now = values();
      if (either && show.length >= 3 && now[0] === answer[2] && now[2] === answer[0]) [show[0], show[2]] = [answer[2], answer[0]];
      const layer = document.createElement('div');
      layer.className = 'reveal eq-key';
      layer.setAttribute('aria-hidden', 'true');
      show.forEach((v, i) => {
        if (v === null || v === undefined) return;
        const el = cardFor(v, 'eq-faint');
        el.classList.remove('piece');
        const size = cardSize(v), b = slotBox(i);
        KM.fit(el, { x: b.x + (b.w - size.w) / 2, y: b.y + (b.h - size.h) / 2, ...size });
        layer.append(el);
      });
      scene.append(layer);
      kit.log({ event: 'eq-check', answer: show, row: now });
      return show;
    }
    const pagePoint = b => { const s = scene.getBoundingClientRect(); return { x: s.left + b.x + b.w / 2, y: s.top + b.y + b.h / 2 }; };
    return {
      place, set, slideIn, values, check,
      clear() { held.forEach((item, i) => { if (item && !item.fixed) put(i, null); }); },
      reset() { held.forEach((_, i) => put(i, null)); KM.clearReveal(scene); },
      relayout: layout,
      // Check lights a card in the row (Unit 8: the answer card); any move clears it.
      light(i, on = true) { held[i]?.el.classList.toggle('eq-lit', on); return !!held[i]; },
      slotBox,
      slotPoint: i => pagePoint(slotBox(i)),
      trayPoint(v) { const item = trayCards.find(t => t.v === v); if (!item) return null; const b = item.el.getBoundingClientRect(); return { x: b.left + b.width / 2, y: b.top + b.height / 2 }; },
      get cardW() { return cw; },
      get kinds() { return kinds.slice(); },
      destroy() { slotEls.forEach(s => s.remove()); trayCards.forEach(t => t.el.remove()); held.forEach(item => item?.el.remove()); trayBed?.remove(); },
    };
  };
})();

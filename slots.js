/* Ordering slots (Unit 4: 12.4a, 13.1a to 13.4b, 14.1c). Two engines.

   KM.countRow(stage, kit, { count, back, forward, backward, check, seed }) → handle
     7.4a's card row (KM.cardRow: cards 0 to 10 she drags into order) with a Count with me button (count) that
     lights the cards from forward[0] up to forward[1], and a Count back button (back) that lights them from
     backward[0] down to backward[1], one count apart, by their numbers wherever they lie.
     handle: everything KM.cardRow returns, plus setRange({ forward, back }) and the two buttons.

   KM.orderSlots(stage, kit, options) → handle: number cards she puts in order in a row of empty spots.
     slots       how many order spots (0 for none)
     direction   'up' (least on the left) or 'down' (greatest on the left); Check reads the spots this way
     values      the cards to put in order: dealt loose on the table under the spots (none: no table)
     row         { fill: true } a row of 11 spots 0 to 10 at the top, with 11 loose cards she puts in it
                 (row.order 'down' runs 10 to 0); { fill: false } the same row printed, to look at
     tray        true: the cards 0 to 10 lie in a line at the bottom; each one dragged away goes back if not used
     pictures    [{ html, label, value }]: pictures across the top, each with a spot for a card under it; with
                 oneAtATime, each picture comes once the one before it has its card (13.1b's hopping story)
     markers     true: Check also drops a faint line from each card in a spot to its number on the printed row
     face(v, i)  markup for a dealt card's face (13.3b's children) instead of its number
     blocks      true: a Blocks action puts blocks on (under) each dealt or used card
     answer      the values the spots should hold, if not the dealt ones (13.1b's first round)
     Check: the cards in the right spots light, and each spot shows its number faintly; the row the same.
     handle: check(), deal(values) (new cards; the row stays), turnAround() (direction flips and the dealt cards go back on the table), toggleBlocks(),
       spots() / row() / pictures() the values in each, cardPoint(id) and spotPoint(kind, i) in page pixels,
       pieces, direction, destroy().
   Cards in spots swap when one is dropped on another; a card dropped anywhere else goes back to the table. */
(() => {
  const countIcon = '<span class="count-icon" aria-hidden="true"><i></i><i></i><i></i></span>';

  KM.countRow = function countRow(stage, kit, { count = true, back = false, forward = [0, 10], backward = [10, 0], check = false, seed = 63 } = {}) {
    const handle = KM.cardRow(stage, kit, { check, seed });
    const scene = [...stage.querySelectorAll('.card-row')].pop();
    const row = scene.querySelector('.child-row');
    let range = { forward, back: backward };
    const up = count ? KM.countButton() : null;
    const down = back ? KM.childButton('Count back', 'count-along count-back', countIcon) : null;
    if (down) row.prepend(down);
    if (up) row.prepend(up);
    const run = ([a, b]) => {
      kit.sound.unlock();
      KM.clearReveal(scene);
      const step = a <= b ? 1 : -1;
      const els = [];
      for (let v = a; step > 0 ? v <= b : v >= b; v += step) {
        const p = handle.pieces.find(q => q.n === v);
        if (p) els.push(p.el);
      }
      kit.log({ event: 'count-run', from: a, to: b });
      kit.countAlong(scene, els);
    };
    up?.addEventListener('click', () => run(range.forward));
    down?.addEventListener('click', () => run(range.back));
    return Object.assign(handle, { setRange(next) { range = { ...range, ...next }; }, countButton: up, backButton: down, scene });
  };

  KM.orderSlots = function orderSlots(stage, kit, {
    slots: nSlots = 0, direction = 'up', values = [], row = null, tray = false, pictures = [], face = null,
    blocks: withBlocks = false, answer = null, className = '', seed = 131, oneAtATime = false, markers = false,
  } = {}) {
    const scene = KM.makeScene(stage, `order-slots ${className}`.trim());
    const area = KM.board(scene);
    const check = KM.checkButton();
    const buttons = KM.buttonRow(scene, [check]);
    const rowOrder = row?.order === 'down' ? [10, 9, 8, 7, 6, 5, 4, 3, 2, 1, 0] : [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
    let cw = 50;
    let showingBlocks = false;
    let shownPics = 1;   // oneAtATime: how many pictures have come so far
    const spots = [];   // { kind: 'row' | 'pic' | 'slot', i, el, expect }
    const spot = (kind, i, label) => {
      const el = document.createElement('div');
      el.className = `card-slot order-spot ${kind}-spot`;
      el.dataset.kind = kind;
      el.dataset.i = i;
      el.innerHTML = `<b class="slot-number">${label ?? ''}</b>`;
      scene.append(el);
      const s = { kind, i, el };
      spots.push(s);
      return s;
    };
    // The printed row (row.fill false) is plain cards, not pieces.
    const printed = row && !row.fill ? rowOrder.map(v => {
      const el = TKNumbers.card(v, { className: 'row-card printed-card' });
      scene.append(el);
      return el;
    }) : [];
    if (row?.fill) rowOrder.forEach((v, i) => spot('row', i, v));
    const picEls = pictures.map((p, i) => {
      const el = document.createElement('div');
      el.className = 'order-picture';
      el.setAttribute('role', 'img');
      el.setAttribute('aria-label', p.label || 'picture');
      el.innerHTML = p.html;
      scene.append(el);
      spot('pic', i, p.value);
      return el;
    });
    for (let i = 0; i < nSlots; i += 1) spot('slot', i, '');
    const bed = values.length ? KM.surface(scene, 'order-bed') : null;
    const trayEl = tray ? KM.surface(scene, 'order-tray') : null;

    const pieces = [];
    function makePiece(v, kind, i) {
      let el;
      if (face) {
        el = document.createElement('div');
        el.className = 'num-card piece face-up picture-card';
        el.dataset.n = v;
        el.setAttribute('role', 'img');
        el.setAttribute('aria-label', `card ${v}`);
        el.innerHTML = `<span class="num-front">${face(v, i)}</span>`;
      } else el = TKNumbers.card(v, { className: 'row-card' });
      const p = { id: `${kind}${i}`, v, kind, el, at: null, zone: kind === 'row' ? 'mat' : kind === 'tray' ? 'tray' : 'bed', fx: 0.5, fy: 0.5,
        size: () => ({ w: cw, h: cw * 1.35 }) };
      el.dataset.id = p.id;
      area.add(p);
      KM.draggable(p, scene, kit, {
        pick: () => { KM.clearReveal(scene); scene.classList.remove('show-numbers'); pieces.forEach(q => q.el.classList.remove('right')); },
        drop: (q, point) => drop(q, point),
      });
      pieces.push(p);
      return p;
    }
    const home = p => (p.kind === 'tray' ? { zone: 'tray', fx: (p.v + 0.5) / 11, fy: 0.5 } : null);
    function drop(p, point) {
      if (!point) { layout(); return; }
      const allowed = spots.filter(s => (p.kind === 'row' ? s.kind === 'row' : s.kind !== 'row'));
      let best = null;
      allowed.forEach(s => {
        const z = area.zones[`${s.kind}${s.i}`];
        if (!z) return;
        const d = Math.hypot(point.x - (z.x + z.w / 2), point.y - (z.y + z.h / 2));
        if (d < z.w * 0.95 && (!best || d < best.d)) best = { s, d };
      });
      const from = p.at;
      if (best) {
        const other = pieces.find(q => q !== p && q.at && q.at.kind === best.s.kind && q.at.i === best.s.i);
        if (other) {
          if (from) other.at = from;
          else { other.at = null; Object.assign(other, home(other) || { zone: p.zone, fx: p.fx, fy: p.fy }); }
        }
        p.at = { kind: best.s.kind, i: best.s.i };
        kit.sound.tap();
        kit.log({ event: 'card-spot', n: p.v, spot: best.s.kind, i: best.s.i, slots: slotValues() });
      } else {
        p.at = null;
        const zone = p.kind === 'row' ? 'mat' : 'bed';
        if (home(p)) Object.assign(p, home(p));
        else if (area.zones[zone] && area.inside(point, area.zones[zone])) Object.assign(p, { zone }, area.fraction(point, zone, p));
      }
      layout();
    }
    const valuesAt = kind => spots.filter(s => s.kind === kind).map(s => pieces.find(p => p.at && p.at.kind === kind && p.at.i === s.i)?.v ?? null);
    const slotValues = () => valuesAt('slot');

    function band(list) {
      // Bands from top to bottom, each a height in card widths.
      return list.filter(Boolean);
    }
    function layout() {
      const w = scene.clientWidth, h = scene.clientHeight - buttons.offsetHeight - 14;
      const blockRoom = withBlocks ? 0.5 : 0;
      const bands = band([
        row && { id: 'row', k: 1.6 },
        row?.fill && { id: 'mat', k: 2.5 },
        pictures.length && { id: 'pics', k: 3.2 + blockRoom },
        nSlots && { id: 'slots', k: 1.65 + blockRoom },
        bed && { id: 'bed', k: 2.3 + blockRoom },
        tray && { id: 'tray', k: 1.6 },
      ]);
      const sum = bands.reduce((a, b) => a + b.k, 0);
      const across = Math.max(row || tray ? 11 * 1.1 + 0.4 : 0, nSlots * 1.3 + 0.4, pictures.length * 2.2, 4);
      cw = Math.max(26, Math.min(w / across, h / sum, 96));
      const ch = cw * 1.35;
      const spare = Math.max(0, h - sum * cw);
      // Spare room: most goes to the loose areas (the table and the mat), a little above and between the rest.
      const loose = bands.filter(b => b.id === 'bed' || b.id === 'mat').length;
      const share = b => (loose ? (b.id === 'bed' || b.id === 'mat' ? 0.8 / loose : 0.1 / bands.length) : 0.8 / bands.length);
      let y = spare * 0.1;
      bands.forEach(b => {
        const H = b.k * cw + spare * share(b);
        const box = { x: 0, y, w, h: H };
        const lineUp = (n, gap, top, put) => {
          const x0 = (w - n * cw * gap + cw * (gap - 1)) / 2;
          for (let i = 0; i < n; i += 1) put({ x: x0 + i * cw * gap, y: top, w: cw, h: ch }, i);
        };
        if (b.id === 'row') {
          lineUp(11, 1.1, y + (H - ch) / 2, (r, i) => {
            if (row.fill) { area.zones[`row${i}`] = r; KM.fit(spots.find(s => s.kind === 'row' && s.i === i).el, r); } else KM.fit(printed[i], r);
          });
        }
        if (b.id === 'mat') area.zones.mat = { x: w * 0.04, y, w: w * 0.92, h: H };
        if (b.id === 'pics') {
          const n = pictures.length;
          const gap = Math.min(2.6, w / cw / n);
          lineUp(n, gap, y + H - ch - blockRoom * cw - 4, (r, i) => {
            area.zones[`pic${i}`] = r;
            KM.fit(spots.find(s => s.kind === 'pic' && s.i === i).el, r);
            const ph = H - ch - blockRoom * cw - 10;
            KM.fit(picEls[i], { x: r.x + r.w / 2 - ph * 0.6, y: y, w: ph * 1.2, h: ph });
          });
        }
        if (b.id === 'slots') {
          lineUp(nSlots, 1.3, y + (H - ch - blockRoom * cw) / 2, (r, i) => {
            area.zones[`slot${i}`] = r;
            KM.fit(spots.find(s => s.kind === 'slot' && s.i === i).el, r);
          });
        }
        if (b.id === 'bed') { area.zones.bed = { x: w * 0.06, y: y + 4, w: w * 0.88, h: H - 8 }; KM.fit(bed, area.zones.bed); }
        if (b.id === 'tray') { area.zones.tray = { x: 0, y: y + (H - ch) / 2, w, h: ch }; KM.fit(trayEl, { x: w * 0.01, y: y + (H - ch) / 2 - cw * 0.1, w: w * 0.98, h: ch + cw * 0.2 }); }
        y += H;
      });
      // One picture at a time: the next comes once the one before has its card.
      if (oneAtATime) {
        const filled = valuesAt('pic');
        filled.forEach((v, i) => { if (v !== null) shownPics = Math.max(shownPics, i + 2); });
        picEls.forEach((el, i) => {
          const later = i >= shownPics;
          el.classList.toggle('later', later);
          spots.find(s => s.kind === 'pic' && s.i === i).el.classList.toggle('later', later);
        });
      }
      pieces.forEach(p => {
        if (p.at) area.place(p, `${p.at.kind}${p.at.i}`, 0.5, 0.5);
        else if (p.kind === 'tray') area.place(p, 'tray', (p.v + 0.5) / 11, 0.5);
        else area.place(p, p.zone, p.fx, p.fy);
        p.el.classList.toggle('in-spot', !!p.at);
      });
      drawBlocks();
    }
    function drawBlocks() {
      pieces.forEach(p => {
        let holder = p.el.querySelector('.card-blocks');
        const want = showingBlocks && p.kind !== 'row' && (p.kind === 'deal' || p.at);
        if (!want) { holder?.remove(); return; }
        if (!holder) {
          holder = document.createElement('span');
          holder.className = 'card-blocks';
          holder.setAttribute('aria-hidden', 'true');
          for (let k = 0; k < p.v; k += 1) holder.append(KM.block('maple'));
          p.el.append(holder);
        }
        holder.style.setProperty('--b', cw / 5.4 + 'px');
      });
    }
    function scatterDealt() {
      const rand = KM.seeded(seed);
      const dealt = pieces.filter(p => p.kind === 'deal');
      // A loose, mixed-up line across the table: a little up or down, never on top of each other.
      KM.shuffle(dealt, rand).forEach((p, i) => Object.assign(p, { at: null, zone: 'bed', fx: (i + 0.5) / dealt.length + (rand() - 0.5) * 0.04, fy: 0.5 + (rand() - 0.5) * 0.3 }));
    }
    if (row?.fill) {
      const rand = KM.seeded(seed + 1);
      const at = KM.scatter(11, 800, 200, 60, rand, 70);
      KM.shuffle(rowOrder, rand).forEach((v, i) => Object.assign(makePiece(v, 'row', v), { fx: 0.05 + at[i].fx * 0.9, fy: 0.2 + at[i].fy * 0.6 }));
    }
    if (tray) for (let v = 0; v <= 10; v += 1) makePiece(v, 'tray', v);
    values.forEach((v, i) => makePiece(v, 'deal', i));
    scatterDealt();

    function expected() {
      const list = (answer || values).slice().sort((a, b) => a - b);
      return direction === 'down' ? list.reverse() : list;
    }
    check.addEventListener('click', () => {
      kit.sound.unlock();
      kit.sound.tap();
      const right = [];
      const exp = expected();
      spots.forEach(s => {
        const p = pieces.find(q => q.at && q.at.kind === s.kind && q.at.i === s.i);
        let want = null;
        if (s.kind === 'row') want = rowOrder[s.i];
        if (s.kind === 'pic') want = pictures[s.i].value;
        if (s.kind === 'slot') want = exp[s.i];
        s.el.querySelector('.slot-number').textContent = want ?? '';
        if (p && p.v === want) right.push(p);
      });
      scene.classList.add('show-numbers');
      pieces.forEach(p => p.el.classList.toggle('right', right.includes(p)));
      // The right cards ringed: the row's together, and the spots' together.
      const groups = ['row', 'other'].map(k => right.filter(p => (p.at.kind === 'row') === (k === 'row')).map(p => p.el)).filter(g => g.length).map(els => ({ els }));
      const layer = KM.reveal(scene, groups, kit);
      if (markers && printed.length) {
        const sb = scene.getBoundingClientRect();
        const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
        svg.setAttribute('class', 'age-markers');
        svg.setAttribute('width', scene.clientWidth);
        svg.setAttribute('height', scene.clientHeight);
        pieces.filter(p => p.at && p.at.kind === 'slot').forEach(p => {
          const a = p.el.getBoundingClientRect(), b = printed[rowOrder.indexOf(p.v)].getBoundingClientRect();
          const line = document.createElementNS('http://www.w3.org/2000/svg', 'path');
          line.setAttribute('d', `M${a.left - sb.left + a.width / 2} ${a.top - sb.top} L${b.left - sb.left + b.width / 2} ${b.bottom - sb.top + 4}`);
          line.setAttribute('class', 'age-marker');
          svg.append(line);
          const dot = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
          Object.entries({ cx: b.left - sb.left + b.width / 2, cy: b.bottom - sb.top + 4, r: 5, class: 'age-dot' }).forEach(([k, v]) => dot.setAttribute(k, v));
          svg.append(dot);
        });
        layer.append(svg);
      }
      const inOrder = nSlots ? slotValues().every((v, i) => v === exp[i]) : null;
      kit.log({ event: 'order-check', right: right.length, slots: slotValues(), row: valuesAt('row'), pictures: valuesAt('pic'), inOrder });
    });
    const observer = KM.watchSize(scene, layout);
    return {
      setAmount() {},
      check: () => check.click(),
      turnAround() {
        direction = direction === 'up' ? 'down' : 'up';
        KM.clearReveal(scene);
        scene.classList.remove('show-numbers');
        scatterDealt();
        layout();
        kit.sound.tap();
        kit.log({ event: 'turn-around', direction });
      },
      // New cards to put in order (Next round): the dealt cards are replaced; the row and spots stay.
      deal(next) {
        pieces.filter(p => p.kind === 'deal').forEach(p => { p.el.remove(); pieces.splice(pieces.indexOf(p), 1); });
        values = next.slice();
        values.forEach((v, i) => makePiece(v, 'deal', i));
        seed += 7;
        scatterDealt();
        KM.clearReveal(scene);
        scene.classList.remove('show-numbers');
        layout();
        kit.log({ event: 'deal', values });
      },
      toggleBlocks() { showingBlocks = !showingBlocks; drawBlocks(); kit.log({ event: 'blocks', on: showingBlocks }); },
      spots: slotValues,
      row: () => valuesAt('row'),
      pictures: () => valuesAt('pic'),
      cardPoint(id) { const b = pieces.find(p => p.id === id).el.getBoundingClientRect(); return { x: b.left + b.width / 2, y: b.top + b.height / 2 }; },
      spotPoint(kind, i) { const b = spots.find(s => s.kind === kind && s.i === i).el.getBoundingClientRect(); return { x: b.left + b.width / 2, y: b.top + b.height / 2 }; },
      pieces,
      get direction() { return direction; },
      scene,
      destroy() { observer.disconnect(); scene.remove(); },
    };
  };
})();

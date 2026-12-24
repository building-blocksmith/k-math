/* Tens and some more (Unit 9, 26.3b to 27.3c and the Unit 9 workbook pages): the oversized cards 10 to 50 that a
   ones card overlaps, and the double ten-frame with a single ten-frame below for "20 and some more."

   KM.tensDrawer(container, kit, { bigs, digits, fixed, onChange, className }) → drawer
     bigs     the oversized cards to offer (default [10]); digits the ones cards (default 0 to 9)
     fixed    true (default with one big card): the big card sits still and she slides a ones card onto its 0;
              false: a dashed spot where she puts a big card, then a ones card onto its 0
     ones     true: a second dashed spot for a ones card alone (27.3c: the tens card under the bags, the ones
              card under the loose blocks); value() adds them until she slides the ones card onto the 0
     drawer.place(box, { tray, spots })   lays it out in a box of container pixels: one row when it fits, else
              two; tray (holder pixels) is where the cards wait, and spots { build, ones } where the spots go
     drawer.value()           the number built (null when no big card is in the spot)
     drawer.reset()           every card home
     drawer.setBig(n, { write })   (fixed) the big card becomes n; write: kit writes it stroke by stroke;
                              returns the card's written promise
     drawer.build(n)          puts the cards for n in place (for the adult's order and the tests)
     drawer.point(kind, n)    a card's center in page pixels ('big' or 'digit'); drawer.spotPoint(right)
     drawer.lock(on)          her drags off (an order card on the counter)
     drawer.el, drawer.slots
   KM.orderCards(container) → order   the adult's order on the counter: an oversized card with a ones card over its 0
     order.show(n), order.place(box) (container pixels), order.value, order.el
   KM.twentyFrames(scene, kit, { tap, hold, className, onChange }) → mat
     three one-row ten-frames: the double ten-frame (two stacked) and a single frame below. A tap adds the next
     block, filling the double frame first; a long press on the double frame fills it at once. tap: 'add' or
     'both' (a tap on a block takes the last one off) or null.
     mat.place(box) → its box, mat.total(), mat.set(n), mat.add(k), mat.clear(), mat.blocks()
     mat.check()               rings the double frame's blocks (20 when full) and the single frame's, each
                               with its number at the right
     mat.el, mat.frames, mat.point(i) (page pixels of frame i) */
(() => {
  const range = (a, b) => Array.from({ length: b - a + 1 }, (_, i) => a + i);
  const center = el => { const r = el.getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2 }; };

  KM.tensDrawer = function tensDrawer(container, kit, { bigs = [10], digits = range(0, 9), fixed = bigs.length === 1, ones = false, onChange = () => {}, className = '' } = {}) {
    const holder = document.createElement('div');
    holder.className = `ten-card-drawer tens-drawer ${className}`.trim();
    container.append(holder);
    let locked = false, lastOpts = {};
    const slots = KM.cardSlots(holder, kit, { onChange: () => { kit.log({ event: 'tens-value', n: value() }); onChange(value()); }, can: () => !locked });
    const zero = { x: 0, y: 0, w: 10, h: 10 };
    const spotId = fixed ? 'big' : 'build';
    slots.slot(spotId, { kind: fixed ? 'fixed' : 'spot', box: zero, unit: { w: 5, h: 10 }, wide: true, accepts: c => c.kind === 'big' });
    let spotEl = null, onesEl = null;
    if (!fixed) { spotEl = document.createElement('div'); spotEl.className = 'teen-spot tens-spot'; holder.append(spotEl); }
    if (ones) {
      slots.slot('ones', { kind: 'spot', box: zero, unit: { w: 10, h: 10 }, accepts: c => c.kind === 'digit' });
      onesEl = document.createElement('div'); onesEl.className = 'teen-spot tens-spot ones-spot'; holder.append(onesEl);
    }
    let bigCards = bigs.map(n => {
      const home = fixed ? 'big' : `b${n}`;
      if (!fixed) slots.slot(home, { kind: 'home', box: zero, unit: { w: 5, h: 10 }, wide: true });
      return slots.add(KM.bigCard(n), { n, kind: 'big', home, wide: true, fixed });
    });
    const digitCards = digits.map(n => {
      slots.slot(`d${n}`, { kind: 'home', box: zero, unit: { w: 10, h: 10 } });
      return slots.add(KM.digitCard(n), { n, kind: 'digit', home: `d${n}` });
    });
    function value() {
      const v = slots.value(spotId);
      if (!ones) return v;
      const o = slots.value('ones');
      return v === null && o === null ? null : (v || 0) + (o || 0);
    }
    let last = null;
    function place(outer, { tray = null, spots = null } = {}) {
      last = outer;
      lastOpts = { tray, spots };
      Object.assign(holder.style, { left: outer.x + 'px', top: outer.y + 'px', width: outer.w + 'px', height: outer.h + 'px' });
      const box = tray || { x: 0, y: 0, w: outer.w, h: outer.h };
      const outside = !!spots; // the build spot (and ones spot) sit outside the tray
      const top = outside ? 2 * bigs.length : fixed ? 2 : 2 + 2 * bigs.length; // card widths in the first group
      const units = top + digits.length;
      const g = 0.16;
      // One row: the big cards' group, a wider gap, then the ones. Two rows: the big cards above the ones.
      const one = Math.min(box.h * 0.92 / 1.35, box.w / (units + (units + (fixed ? 1 : 2)) * g));
      const two = Math.min(box.h * 0.92 / (2 * 1.35 + 0.2), box.w / (Math.max(top, digits.length) * (1 + g) + 2 * g)); // with room for the wider gap after the build spot
      const rows = two > one * 1.12 ? 2 : 1;
      const cw = rows === 1 ? one : two, ch = cw * 1.35, gap = cw * g;
      const rowW = k => k * cw + (k - 1) * gap;
      let x, y;
      const lay = (id, w, cx, cy) => slots.slot(id, { ...slots.slots[id], box: { x: cx, y: cy, w, h: ch }, unit: { w: cw, h: ch } });
      const first = top;
      if (rows === 1) {
        const total = rowW(units) + (fixed || outside ? gap : gap * 3);
        x = box.x + (box.w - total) / 2; y = box.y + (box.h - ch) / 2;
      } else {
        x = box.x + (box.w - rowW(first) - (fixed || outside ? 0 : gap * 2)) / 2; y = box.y + (box.h - (2 * ch + cw * 0.2)) / 2;
      }
      if (outside) {
        const b = spots.build;
        lay(spotId, 2 * cw, b.x + b.w / 2 - cw, b.y + b.h / 2 - ch / 2);
        const sb = slots.slots[spotId].box;
        if (spotEl) KM.fit(spotEl, { x: sb.x - 3, y: sb.y - 3, w: 2 * cw + 6, h: ch + 6 });
        if (ones && spots.ones) {
          const o = spots.ones;
          lay('ones', cw, o.x + o.w / 2 - cw / 2, o.y + o.h / 2 - ch / 2);
          const ob = slots.slots.ones.box;
          KM.fit(onesEl, { x: ob.x - 3, y: ob.y - 3, w: cw + 6, h: ch + 6 });
        }
      } else {
        lay(spotId, 2 * cw, x, y);
        if (spotEl) KM.fit(spotEl, { x: x - 3, y: y - 3, w: 2 * cw + 6, h: ch + 6 });
        x += 2 * cw + gap * (fixed ? 1 : 3);
      }
      if (!fixed) bigCards.forEach(c => { lay(c.home, 2 * cw, x, y); x += 2 * cw + gap; });
      if (rows === 2) { x = box.x + (box.w - rowW(digits.length)) / 2; y += ch + cw * 0.2; }
      digitCards.forEach(c => { lay(c.home, cw, x, y); x += cw + gap; });
      slots.layout();
    }
    function setBig(n, { write = null } = {}) {
      const old = bigCards[0];
      const rider = old ? slots.riders(old)[0] : null;
      if (old) slots.remove(old);
      const card = slots.add(KM.bigCard(n, { write }), { n, kind: 'big', home: spotId, wide: true, fixed: true });
      bigCards = [card];
      if (rider) slots.over(rider, card);
      if (last) place(last, lastOpts);
      kit.log({ event: 'big-card', n });
      return card.el.written;
    }
    function build(n) {
      slots.homeAll();
      const tens = Math.floor(n / 10) * 10, ones = n % 10;
      const big = fixed ? bigCards[0] : bigCards.find(c => c.n === tens);
      if (!big) return;
      if (!fixed) slots.put(big, spotId);
      const d = digitCards.find(c => c.n === ones);
      if (d && (ones || !fixed)) slots.over(d, big);
      slots.layout();
    }
    return {
      el: holder, slots, place, value, setBig, build,
      reset() { slots.homeAll(); },
      lock(on) { locked = !!on; holder.classList.toggle('locked', locked); },
      point(kind, n) { const c = slots.find(kind, n); return c ? center(c.el) : null; },
      spotPoint(right = false, id = spotId) {
        const b = holder.getBoundingClientRect(), s = slots.slots[id].box;
        return { x: b.left + s.x + s.w * (right ? 0.75 : 0.5), y: b.top + s.y + s.h / 2 };
      },
      get big() { return fixed ? bigCards[0].n : null; },
    };
  };

  KM.orderCards = function orderCards(container) {
    const el = document.createElement('div');
    el.className = 'order-cards';
    el.setAttribute('role', 'img');
    container.append(el);
    let n = null, box = null;
    function draw() {
      el.replaceChildren();
      el.setAttribute('aria-label', n === null ? 'no order' : `an order of ${n}`);
      if (n === null || !box) return;
      const tens = Math.floor(n / 10) * 10, ones = n % 10;
      const ch = Math.min(box.h * 0.9, box.w * 0.9 / 2 * 1.35), cw = ch / 1.35;
      const b = { x: (box.w - 2 * cw) / 2, y: (box.h - ch) / 2, w: 2 * cw, h: ch };
      const big = KM.bigCard(tens);
      big.classList.remove('movable');
      el.append(big);
      KM.fit(big, b);
      if (ones) {
        const d = KM.digitCard(ones);
        d.classList.remove('movable');
        d.classList.add('riding');
        el.append(d);
        const lift = Math.max(2, ch * 0.04);
        KM.fit(d, { x: b.x + b.w / 2 - lift * 0.6, y: b.y - lift, w: b.w / 2, h: ch });
      }
    }
    return {
      el,
      show(v) { n = v; draw(); },
      place(b) { box = b; KM.fit(el, b); draw(); },
      get value() { return n; },
    };
  };

  KM.twentyFrames = function twentyFrames(scene, kit, { tap = 'add', hold = true, className = '', onChange = () => {} } = {}) {
    const el = document.createElement('div');
    el.className = `twenty-frames ${className}`.trim();
    el.setAttribute('role', 'group');
    el.setAttribute('aria-label', 'a double ten-frame and a ten-frame');
    scene.append(el);
    const frames = [0, 1, 2].map(i => {
      const f = KM.tenFrame('df-frame tf-frame');
      f.dataset.frame = i;
      el.append(f);
      return f;
    });
    const cells = () => frames.flatMap(f => [...f.querySelectorAll('.cell')]);
    const blocks = () => cells().map(c => c.querySelector('.block')).filter(Boolean);
    const total = () => blocks().length;
    function set(n) { cells().forEach((c, k) => { c.replaceChildren(); if (k < n) c.append(KM.block('maple')); }); }
    function add(k = 1) { let a = 0; for (let j = 0; j < k; j += 1) { const free = cells().find(c => !c.querySelector('.block')); if (!free) break; free.append(KM.block('maple')); a += 1; } return a; }
    function take() { const all = blocks(); if (!all.length) return 0; all[all.length - 1].remove(); return 1; }
    let cell = 40, held = false, timer = null;
    if (tap) {
      el.addEventListener('pointerdown', event => {
        if (event.button > 0 || el.classList.contains('locked')) return;
        const f = event.target.closest('.tf-frame');
        if (!f) return;
        held = false;
        if (hold && +f.dataset.frame < 2) timer = setTimeout(() => {
          held = true;
          KM.clearReveal(scene);
          const n = Math.max(20, total());
          set(n);
          kit.sound.tap();
          kit.log({ event: 'fill-double', n: total() });
          onChange(total());
        }, 560);
      });
      const end = () => clearTimeout(timer);
      el.addEventListener('pointerup', end);
      el.addEventListener('pointercancel', end);
      el.addEventListener('pointerleave', end);
      el.addEventListener('click', event => {
        if (held) { held = false; return; }
        if (!event.target.closest('.tf-frame') || el.classList.contains('locked') || scene.classList.contains('counting')) return;
        kit.sound.unlock();
        KM.clearReveal(scene);
        const onBlock = !!event.target.closest('.block');
        const changed = tap === 'both' && onBlock ? -take() : add(1);
        if (!changed) return;
        kit.sound.tap();
        kit.log({ event: 'frame-tap', n: total() });
        onChange(total());
      });
    }
    let geo = null;
    function place(box) {
      cell = Math.max(16, Math.min(box.w / 11.9, (box.h - 6) / 4.3, 76));
      const fw = cell * 10 + cell * 0.24 + 6, fh = cell * 1.24, gap = Math.max(4, cell * 0.12), big = Math.max(12, cell * 0.5);
      const w = fw + cell * 1.5, h = fh * 3 + gap + big;
      const x = box.x + (box.w - w) / 2, y = box.y + (box.h - h) / 2;
      frames.forEach((f, i) => {
        f.style.setProperty('--cell', cell + 'px');
        Object.assign(f.style, { left: x + 'px', top: y + i * (fh + gap) + (i === 2 ? big - gap : 0) + 'px' });
      });
      geo = { x, y, w, h, fw, fh, cell };
      return geo;
    }
    function frameBox(i) {
      const s = scene.getBoundingClientRect(), b = frames[i].getBoundingClientRect();
      return { x: b.left - s.left, y: b.top - s.top, w: b.width, h: b.height };
    }
    function badgeAt(layer, text, b, size) {
      const badge = document.createElement('div');
      badge.className = 'reveal-num tf-total';
      badge.textContent = text;
      badge.style.setProperty('--size', size + 'px');
      Object.assign(badge.style, { left: b.x + b.w + size * 0.18 + 'px', top: b.y + b.h / 2 - size / 2 + 'px' });
      layer.append(badge);
    }
    // Check: the double frame ringed with its number (20 when full), the single frame's blocks with theirs.
    function check() {
      const all = blocks(), top = all.slice(0, 20), rest = all.slice(20);
      const groups = [];
      if (top.length) groups.push({ els: top, tone: 0 });
      if (rest.length) groups.push({ els: rest, tone: 1 });
      const layer = KM.reveal(scene, groups, kit);
      const size = Math.max(36, Math.min(60, cell * 0.95));
      const d0 = frameBox(0), d1 = frameBox(1);
      if (top.length) badgeAt(layer, String(top.length), { x: d0.x, y: d0.y, w: d0.w, h: d1.y + d1.h - d0.y }, size);
      if (rest.length) badgeAt(layer, String(rest.length), frameBox(2), size);
      kit.log({ event: 'check', total: all.length, top: top.length, rest: rest.length });
      return layer;
    }
    return {
      el, frames, place, total, set, add, blocks, check,
      clear() { set(0); },
      lock(on) { el.classList.toggle('locked', !!on); },
      point(i) { return center(frames[i]); },
      get box() { return geo; },
    };
  };
})();

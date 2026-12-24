/* Counting piles to 100 (Unit 9; again in 29.1a): a loose pile on the left and a new pile on the right (or the
   adult's plate). She drags each thing across as she counts it. With pair drag on, the thing she drags brings
   its nearest neighbor along, so she moves two at a time, as the Guide shows for counting by 2s; a thing with
   no neighbor close by moves alone. Count with me lights the new pile in the order she moved it; Count by 2s
   lights it two at a time with the running number over each pair, and a last lone one gets the next number.

   KM.dragWith(el, scene, kit, { can, start, move, end, tap })   a drag with a move callback: start(event) →
     false to refuse; move({ dx, dy }) while it moves; end(point in scene pixels, { moved, cancelled }); tap()
     when it never moved. Used here and by the bags and the craft.

   KM.countPile(stage, kit, opts) → pile
     opts.noun      'blocks' (the panel's word), opts.make(i) → an element (default a maple block)
     opts.pair      pair drag on (pile.setPair(on) changes it)
     opts.counts    the child's buttons: 'one' (Count with me), 'two' (Count by 2s), 'pairs' (Count with me that
                    counts by 2s, a lone last one getting the next number: 29.1a)
     opts.right     'mat' (default) or 'plate' (things on the plate sit in a loose heap, in the order served), or
                    'pairs' (things on the right stand in a row of pairs, in the order moved, with a gap between
                    pairs and five pairs to a line: 29.1a)
     opts.arrange(W, H, gap) → [first box, second box], the two mats' places in the room above the buttons
                    (default side by side, or one above the other)
     opts.tapMove   a tap on a thing in the first pile sends it across (with pair on, with the nearest other one
                    there, however far; the last one goes alone)
     opts.source    { html, label } a container drawn on the left (a jar, a basket): the things wait inside until
                    she taps it and they spill out (27.1c); without it the left is a linen mat
     opts.surface   'linen' | 'table' | 'rug' | 'quilt' | 'blanket' | 'counter' (the mats' look)
     pile.deal(n, { spilled })   n things in a loose pile on the left, nothing on the right
     pile.gather(n)  everything comes back to the left pile, then some slip away (or come back) to make n, as
                     when the adult takes some while she looks away (26.2c, 26.3b, 26.4b)
     pile.count(which) 'one' or 'two'; pile.counts() → { left, right }; pile.things; pile.busy
     pile.thingPoint(zone, i), pile.zonePoint(zone, fx, fy) (page pixels, for the tests); pile.spill()
     pile.scene, pile.row, pile.destroy() */
(() => {
  const wait = ms => new Promise(done => setTimeout(done, ms));
  const center = el => { const r = el.getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2 }; };

  KM.dragWith = function dragWith(el, scene, kit, { can = () => true, start = () => true, move = () => {}, end = () => {}, tap = null }) {
    el.classList.add('movable');
    el.addEventListener('pointerdown', event => {
      if (event.button > 0 || !can() || scene.classList.contains('counting')) return;
      if (scene.kmPointer && scene.kmPointer !== event.pointerId) return;
      if (start(event) === false) return;
      event.preventDefault();
      kit.sound.unlock();
      scene.kmPointer = event.pointerId;
      try { el.setPointerCapture(event.pointerId); } catch { /* synthetic pointers */ }
      const s = { x: event.clientX, y: event.clientY };
      let moved = false;
      const follow = e => {
        if (e.pointerId !== event.pointerId) return;
        if (!moved && Math.hypot(e.clientX - s.x, e.clientY - s.y) > 6) moved = true;
        if (moved) move({ dx: e.clientX - s.x, dy: e.clientY - s.y });
      };
      const up = e => {
        if (e.pointerId !== event.pointerId) return;
        el.removeEventListener('pointermove', follow);
        el.removeEventListener('pointerup', up);
        el.removeEventListener('pointercancel', up);
        scene.kmPointer = null;
        const b = scene.getBoundingClientRect();
        if (!moved && tap && e.type !== 'pointercancel') { tap(); end(null, { moved: false, cancelled: false }); return; }
        end({ x: e.clientX - b.left, y: e.clientY - b.top }, { moved, cancelled: e.type === 'pointercancel' });
      };
      el.addEventListener('pointermove', follow);
      el.addEventListener('pointerup', up);
      el.addEventListener('pointercancel', up);
    });
  };

  // The row of pairs (right: 'pairs'): five pairs to a line, half a block between pairs, lines 1.2 blocks apart.
  const PER_LINE = 5, PAIR_GAP = 0.5, LINE_H = 1.2;

  // A badge with the running number over the pair being counted.
  function badge(scene) {
    const b = document.createElement('div');
    b.className = 'cp-badge';
    b.hidden = true;
    scene.append(b);
    return b;
  }

  KM.countPile = function countPile(stage, kit, opts = {}) {
    const { className = '', noun = 'blocks', make = () => KM.block('maple', 'block'), counts: which = ['one'], right = 'mat',
      source = null, surface = 'linen', tapMove = false } = opts;
    let pair = !!opts.pair;
    const pairsRow = right === 'pairs';
    const scene = KM.makeScene(stage, `count-pile surface-${surface} right-${right} ${className}`.trim());
    const mats = { left: KM.surface(scene, `mini-mat cp-mat cp-left`), right: KM.surface(scene, `mini-mat cp-mat cp-right${right === 'plate' ? ' cp-plate-mat' : ''}`) };
    const plate = right === 'plate' ? KM.surface(scene, 'cp-plate', plateSvg()) : null;
    const box = source ? KM.surface(scene, 'cp-source', source.html) : null;
    if (box) { box.removeAttribute('aria-hidden'); box.setAttribute('role', 'button'); box.setAttribute('aria-label', source.label || 'the supply'); }
    const buttons = which.map(w => (w === 'pairs' ? KM.countButton() : KM.countByButton(w)));
    const row = KM.buttonRow(scene, buttons);
    const tag = badge(scene);
    const zones = {};
    let things = [], size = 40, pairSize = 40, seq = 0, spilled = !source, run = 0, pending = null;

    function layout() {
      const W = scene.clientWidth, H = scene.clientHeight - row.offsetHeight - 14;
      if (!W || H <= 0) return;
      const wide = W >= H * 0.95;
      const gap = Math.max(12, Math.min(W, H) * 0.035);
      const b = opts.arrange ? opts.arrange(W, H, gap) : wide
        ? [{ x: 0, y: 0, w: (W - gap) / 2, h: H }, { x: (W + gap) / 2, y: 0, w: (W - gap) / 2, h: H }]
        : [{ x: 0, y: 0, w: W, h: (H - gap) / 2 }, { x: 0, y: (H + gap) / 2, w: W, h: (H - gap) / 2 }];
      KM.fit(mats.left, b[0]);
      KM.fit(mats.right, b[1]);
      const inset = z => ({ x: z.x + 12, y: z.y + 12, w: z.w - 24, h: z.h - 24 });
      zones.left = inset(b[0]);
      zones.right = inset(b[1]);
      if (plate) {
        const s = Math.min(b[1].w, b[1].h) * 0.96;
        const pb = { x: b[1].x + (b[1].w - s) / 2, y: b[1].y + (b[1].h - s * 0.86) / 2, w: s, h: s * 0.86 };
        KM.fit(plate, pb);
        zones.plate = { x: pb.x + s * 0.17, y: pb.y + s * 0.14, w: s * 0.66, h: s * 0.56 };
      }
      if (box) {
        const s = Math.min(b[0].w * 0.62, b[0].h * 0.72);
        KM.fit(box, { x: b[0].x + (b[0].w - s) / 2, y: b[0].y + (b[0].h - s) / 2, w: s, h: s });
        box.hidden = spilled;
      }
      sizeFor(Math.max(things.length, pending ? pending.n : 0, 10));
      if (pending) { const p = pending; pending = null; build(p.n, p.spilled); return; }
      position();
    }
    function sizeFor(n) {
      const z = zones.left;
      const phone = Math.min(innerWidth, innerHeight) < 500;
      const least = phone ? 26 : 46;
      size = Math.max(least, Math.min(66, Math.sqrt(z.w * z.h / (n * 1.25))));
      // A row of pairs: small enough for all the pairs' lines to fit on the right. The pile's blocks are the same
      // size where that leaves them big enough to pick up; on a small phone the pairs are smaller than the pile.
      if (pairsRow) {
        const r = zones.right, lines = Math.ceil(n / (PER_LINE * 2));
        pairSize = Math.min(size, r.w / (PER_LINE * 2 + (PER_LINE - 1) * PAIR_GAP + PER_LINE * 0.06), r.h / (lines * LINE_H - (LINE_H - 1)));
        size = Math.max(least, pairSize);
      }
    }
    // Spots for a loose pile in a zone, as fractions of it: a honeycomb from the middle out, a little jumbled.
    function pileSpots(k, seed) {
      const z = zones.left;
      const rand = KM.seeded(seed);
      return KM.c20.heap(k, { x: 0, y: 0, w: z.w, h: z.h }, size, { spacing: 0.84 }).map(s => ({
        fx: Math.min(1, Math.max(0, (s.x + size / 2 + (rand() - 0.5) * size * 0.3) / z.w)),
        fy: Math.min(1, Math.max(0, (s.y + size / 2 + (rand() - 0.5) * size * 0.3) / z.h)),
      }));
    }
    // The row of pairs: the k-th thing moved sits in pair floor(k / 2), five pairs to a line, the lines centered.
    function pairSpots() {
      const z = zones.right, n = Math.max(things.length, 2);
      const size = pairSize;
      const lines = Math.ceil(n / (PER_LINE * 2)), inner = size * 0.06, between = size * PAIR_GAP;
      const across = Math.min(PER_LINE, Math.ceil(n / 2));
      const usedW = across * (2 * size + inner) + (across - 1) * between, usedH = lines * size * LINE_H - size * (LINE_H - 1);
      const x0 = z.x + Math.max(0, (z.w - usedW) / 2), y0 = z.y + Math.max(0, (z.h - usedH) / 2);
      return k => {
        const line = Math.floor(k / (PER_LINE * 2)), within = k % (PER_LINE * 2), p = Math.floor(within / 2);
        return { x: x0 + p * (2 * size + inner + between) + (within % 2) * (size + inner), y: y0 + line * size * LINE_H };
      };
    }
    function position() {
      const onPlate = things.filter(t => t.zone === 'right').sort((a, b) => a.order - b.order);
      const heapSpots = plate ? KM.c20.heap(onPlate.length, zones.plate, size * 0.92) : null;
      const pairSpot = pairsRow ? pairSpots() : null;
      things.forEach(t => {
        t.el.style.width = t.el.style.height = size + 'px';
        // In the row of pairs a block stays put: her taps move blocks there, and nothing moves them back.
        if (pairsRow) t.el.classList.toggle('movable', t.zone !== 'right');
        if (pairSpot && t.zone === 'right') {
          const s = pairSpot(onPlate.indexOf(t));
          Object.assign(t.el.style, { left: s.x + 'px', top: s.y + 'px', width: pairSize + 'px', height: pairSize + 'px', zIndex: 10 });
          return;
        }
        if (plate && t.zone === 'right') {
          const s = heapSpots[onPlate.indexOf(t)];
          Object.assign(t.el.style, { left: s.x + 'px', top: s.y + 'px', zIndex: 10 + onPlate.indexOf(t) });
          return;
        }
        const z = zones[t.zone];
        const x = Math.min(z.x + z.w - size, Math.max(z.x, z.x + t.fx * z.w - size / 2));
        const y = Math.min(z.y + z.h - size, Math.max(z.y, z.y + t.fy * z.h - size / 2));
        Object.assign(t.el.style, { left: x + 'px', top: y + 'px', zIndex: t.zone === 'right' ? 10 + Math.round(t.fy * 40) : 2 + Math.round(t.fy * 6) });
      });
    }
    function newThing(i, spot) {
      const el = make(i);
      el.classList.add('cp-thing');
      if (!spilled) el.hidden = true;
      const t = { el, i, zone: 'left', fx: spot.fx, fy: spot.fy, order: 0, home: spot };
      scene.insertBefore(el, row);
      bind(t);
      return t;
    }
    function build(n, isSpilled = !source) {
      stopCount();
      things.forEach(t => t.el.remove());
      spilled = isSpilled;
      seq = 0;
      if (!zones.left || !zones.left.w) { things = []; pending = { n, spilled: isSpilled }; return; }
      if (pairsRow) sizeFor(Math.max(n, 10));
      const spots = pileSpots(n, 401 + n * 7);
      things = Array.from({ length: n }, (_, i) => newThing(i, spots[i]));
      if (box) box.hidden = spilled;
      position();
      kit.log({ event: 'pile-deal', n, spilled });
    }
    // A tap (tapMove) sends a thing in the first pile across, with its nearest neighbor there, however far.
    function tapAcross(t) {
      if (t.zone !== 'left' || t.el.hidden || scene.classList.contains('counting')) return;
      KM.clearReveal(scene);
      tag.hidden = true;
      const group = [t, partnerOf(t, true)].filter(Boolean);
      group.forEach(o => { o.zone = 'right'; o.order = ++seq; o.fx = 0.5; o.fy = 0.5; });
      kit.sound.tap();
      kit.log({ event: 'pile-move', moved: group.length, zone: 'right', counts: counts(), tap: true });
    }
    // The nearest other thing in the same place, within about one thing's width (or any distance, with far).
    function partnerOf(t, far = false) {
      if (!pair) return null;
      const a = center(t.el);
      let best = null, bd = Infinity;
      things.forEach(o => {
        if (o === t || o.zone !== t.zone || o.el.hidden) return;
        const b = center(o.el), d = Math.hypot(a.x - b.x, a.y - b.y);
        if (d < bd) { bd = d; best = o; }
      });
      return best && (far || bd <= size * 1.25) ? best : null;
    }
    function bind(t) {
      let partner = null, starts = null;
      KM.dragWith(t.el, scene, kit, {
        can: () => !t.el.hidden && !(pairsRow && t.zone === 'right'),
        tap: tapMove ? () => tapAcross(t) : null,
        start() {
          KM.clearReveal(scene);
          tag.hidden = true;
          partner = partnerOf(t);
          const sb = scene.getBoundingClientRect();
          starts = [t, partner].filter(Boolean).map(o => { const r = o.el.getBoundingClientRect(); return { o, x: r.left - sb.left, y: r.top - sb.top }; });
          // A pair lifts side by side, so they travel and land together.
          if (partner) starts[1] = { o: partner, x: starts[0].x + size * 0.96, y: starts[0].y };
          starts.forEach(s => { s.o.el.classList.add('dragging'); s.o.el.style.zIndex = 60; });
          return true;
        },
        move({ dx, dy }) { starts.forEach(s => { s.o.el.style.left = (s.x + dx) + 'px'; s.o.el.style.top = (s.y + dy) + 'px'; }); },
        end(point, { moved, cancelled }) {
          starts.forEach(s => s.o.el.classList.remove('dragging'));
          if (!moved || cancelled || !point) { position(); return; }
          const sb = scene.getBoundingClientRect();
          const r = t.el.getBoundingClientRect();
          const c = { x: r.left - sb.left + size / 2, y: r.top - sb.top + size / 2 };
          const near = (z, p) => p.x >= z.x - size * 0.5 && p.x <= z.x + z.w + size * 0.5 && p.y >= z.y - size * 0.5 && p.y <= z.y + z.h + size * 0.5;
          const zone = near(zones.right, c) ? 'right' : near(zones.left, c) ? 'left' : t.zone;
          const group = starts.map(s => s.o);
          group.forEach((o, k) => {
            const z = zones[zone];
            if (zone === 'right' && o.zone !== 'right') o.order = ++seq;
            o.zone = zone;
            const ox = c.x + k * size * 0.96;
            o.fx = Math.min(1, Math.max(0, (ox - z.x) / z.w));
            o.fy = Math.min(1, Math.max(0, (c.y - z.y) / z.h));
          });
          // A pair that would hang off the right edge sits a little to the left instead.
          if (group.length === 2 && !(plate && zone === 'right')) {
            const z = zones[zone];
            if (group[1].fx * z.w > z.w - size / 2) { const shift = (group[1].fx * z.w - (z.w - size / 2)) / z.w; group.forEach(o => { o.fx -= shift; }); }
          }
          position();
          kit.sound.tap();
          kit.log({ event: 'pile-move', moved: group.length, zone, counts: counts() });
        },
      });
    }
    const counts = () => ({ left: things.filter(t => t.zone === 'left' && !t.el.hidden).length, right: things.filter(t => t.zone === 'right').length });
    // What a count counts: the new pile in the order she made it, or the first pile if nothing has moved.
    function counted() {
      const moved = things.filter(t => t.zone === 'right').sort((a, b) => a.order - b.order);
      if (moved.length) return moved;
      return KM.c20.order(things.filter(t => !t.el.hidden).map(t => t.el), 'reading').map(el => things.find(t => t.el === el));
    }
    function stopCount() {
      run += 1;
      kit.countAlong.cancel();
      tag.hidden = true;
      scene.classList.remove('counting', 'all-lit');
      things.forEach(t => t.el.classList.remove('lit', 'now'));
    }
    async function count(kind = 'one') {
      stopCount();
      KM.clearReveal(scene);
      kit.roundNote('');
      const list = counted();
      if (!list.length) return;
      const id = run;
      if (kind === 'one') {
        const done = await kit.countAlong(scene, list.map(t => t.el));
        if (done && id === run) KM.c20.note(kit, list.length, noun);
        return;
      }
      // Count by 2s: each pair lights together, and its number shows over it.
      const pace = kit.pace();
      scene.classList.add('counting');
      kit.log({ event: 'count-start', count: list.length, by: 2 });
      const sb = scene.getBoundingClientRect();
      for (let k = 0; k < list.length; k += 2) {
        if (id !== run) return;
        const group = list.slice(k, k + 2);
        list.forEach(t => t.el.classList.remove('now'));
        group.forEach(t => t.el.classList.add('lit', 'now'));
        const n = k + group.length;
        const rects = group.map(t => t.el.getBoundingClientRect());
        const s = Math.max(38, Math.min(58, size * 0.9));
        tag.style.setProperty('--size', s + 'px');
        tag.textContent = n;
        const cx = rects.reduce((a, r) => a + r.left + r.width / 2, 0) / rects.length - sb.left;
        const top = Math.min(...rects.map(r => r.top)) - sb.top;
        Object.assign(tag.style, { left: Math.max(0, Math.min(scene.clientWidth - s, cx - s / 2)) + 'px', top: Math.max(0, top - s - 4) + 'px' });
        tag.hidden = false;
        kit.sound.tap();
        kit.log({ event: 'lit-two', n, index: k });
        await wait(pace);
      }
      if (id !== run) return;
      list.forEach(t => t.el.classList.remove('now'));
      scene.classList.add('all-lit');
      kit.roundNote(`Count by 2s: ${list.length} ${noun}.`);
      kit.log({ event: 'all-lit', count: list.length, by: 2 });
      await wait(pace * 1.4);
      if (id !== run) return;
      tag.hidden = true;
      scene.classList.remove('all-lit', 'counting');
      list.forEach(t => t.el.classList.remove('lit'));
      kit.log({ event: 'count-end' });
    }
    // Everything back on the first pile; then some slip away, or some come back, to make n.
    async function gather(n) {
      stopCount();
      KM.clearReveal(scene);
      if (!zones.left || !zones.left.w) { build(n); return; }
      spilled = true;
      const keep = things.filter(t => t.zone === 'right').concat(things.filter(t => t.zone === 'left'));
      const spots = pileSpots(Math.max(n, keep.length), 911 + n);
      keep.forEach((t, i) => { t.zone = 'left'; t.order = 0; t.el.hidden = false; Object.assign(t, spots[i]); });
      seq = 0;
      const extra = keep.slice(n);
      things = keep.slice(0, n);
      for (let i = keep.length; i < n; i += 1) {
        const t = newThing(i, spots[i]);
        t.el.classList.add('arriving');
        things.push(t);
        setTimeout(() => t.el.classList.remove('arriving'), 600);
      }
      position();
      extra.forEach(t => { t.el.classList.add('leaving'); setTimeout(() => t.el.remove(), 650); });
      if (box) box.hidden = true;
      kit.sound.tap();
      kit.log({ event: 'pile-gather', n, gone: extra.length });
    }
    function spill() {
      if (spilled) return;
      spilled = true;
      things.forEach(t => { t.el.hidden = false; t.el.classList.add('arriving'); setTimeout(() => t.el.classList.remove('arriving'), 600); });
      if (box) box.hidden = true;
      kit.sound.tap();
      kit.log({ event: 'pile-spill', n: things.length });
    }
    box?.addEventListener('click', () => { kit.sound.unlock(); spill(); });
    buttons.forEach((b, k) => b.addEventListener('click', () => { kit.sound.unlock(); count(which[k] === 'pairs' ? 'two' : which[k]); }));
    const observer = KM.watchSize(scene, layout);
    layout();
    return {
      scene, row, deal: (n, { spilled: s = !source } = {}) => build(n, s), gather, spill, count, counts,
      setPair(on) { pair = !!on; kit.log({ event: 'pair-drag', on: pair }); },
      get pair() { return pair; },
      get things() { return things; },
      get busy() { return scene.classList.contains('counting'); },
      get size() { return size; },
      thingPoint(zone, i = 0) {
        const list = things.filter(t => t.zone === zone && !t.el.hidden);
        const sorted = zone === 'left' ? list.sort((a, b) => b.fy - a.fy || a.fx - b.fx) : list;
        return sorted[i] ? center(sorted[i].el) : null;
      },
      // A thing on the left that has a neighbor close enough to come along (or, with alone, one that has none).
      pairPoint(alone = false) {
        const was = pair; pair = true;
        const t = things.filter(o => o.zone === 'left' && !o.el.hidden).find(o => !!partnerOf(o) !== alone);
        pair = was;
        return t ? center(t.el) : null;
      },
      zonePoint(zone, fx = 0.5, fy = 0.5) {
        const z = zone === 'plate' ? zones.plate : zones[zone], s = scene.getBoundingClientRect();
        return { x: s.left + z.x + z.w * fx, y: s.top + z.y + z.h * fy };
      },
      sourcePoint() { return box ? center(box) : null; },
      stop: stopCount,
      destroy() { stopCount(); observer.disconnect(); scene.remove(); },
    };
  };

  // The adult's round wooden plate, seen a little from above.
  function plateSvg() {
    return `<svg viewBox="0 0 200 172" preserveAspectRatio="none" aria-hidden="true">
      <ellipse cx="100" cy="94" rx="96" ry="74" fill="#3b2a1c" fill-opacity="0.16"/>
      <ellipse cx="100" cy="86" rx="96" ry="74" fill="#c9a171"/>
      <ellipse cx="100" cy="86" rx="80" ry="60" fill="#dcbb8b"/>
      <ellipse cx="100" cy="86" rx="80" ry="60" fill="none" stroke="#a97d4e" stroke-opacity="0.45" stroke-width="2"/>
      <path d="M40 70 Q100 50 160 72 M34 96 Q100 80 166 100" stroke="#b48a5a" stroke-opacity="0.25" stroke-width="2" fill="none"/></svg>`;
  }
  KM.plateSvg = plateSvg;
})();

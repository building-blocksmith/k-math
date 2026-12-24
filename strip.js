/* The pattern strip (10.1b, 10.2b, 10.3b, 10.4b; later 17.4a and 28.3a): a row across the mat with a faint
   line under it, and Unit 2's pattern block tray below (all six blocks, never running out). A block dragged
   anywhere near the strip goes to the end of the row, standing the standard way up: the triangle point up,
   the trapezoid long side down, the square upright, the white diamond on its point, the blue diamond lying
   wide and the hexagon flat side down. A strip block dragged near the strip again moves to where it is let
   go; dragged away or onto the tray, it comes off and the blocks after it close the gap. The row never wraps:
   the blocks grow smaller to fit a long row on a narrow screen.

   Choosing a pattern clears the strip and lays its starting blocks down one at a time from the left, about
   half a second apart. A tap on a strip block makes it glow (for pointing to first, second, third). Check
   rings each complete repeat of the pattern's rule from the left and stops at the first block that doesn't
   fit; a row with no rule gets no rings. Cover (with cover: true): the adult taps Cover, then a strip block,
   and an index card slides over it; Cover again lets the adult move it. She taps the card to lift it.

   Hide (with hide: true, 17.4a): each tap of Hide slips the card over a different strip block, picked by the app.

   KM.patternStrip(stage, kit, { patterns, cover, hide, kinds }) → the part's handle.
     kinds     the tray's blocks, when not all six (17.4a: triangles and blue diamonds)
     turns     a block's way up on the strip, in twelfths of a turn, in place of the standard one
               (17.4a: { blue: 4 }, the blue diamond stood on its point)
     patterns  [{ name, rule: [kinds] (none for a row with no rule), start: [kinds], extend: n }], with kinds
               from KM.PB.KINDS ('tan' is the white diamond); extend is the longest row the Guide makes, so
               the blocks are sized for it from the start
   The handle's setAmount(i) picks pattern i. For the test: kinds (the row), rings, covered (the index under
   the card, or null), screen(i) (a strip block's middle), api (Unit 2's block core). */
(() => {
  const PB = KM.PB;
  // The standard way up, in twelfths of a turn: the white diamond on its point, the blue diamond lying wide.
  const UPRIGHT = { hexagon: 0, trapezoid: 0, blue: 1, triangle: 0, square: 0, tan: 3.5 };
  const GAP = 0.18;
  function extent(kind, turn = UPRIGHT[kind]) {
    const pts = PB.corners(kind, { x: 0, y: 0, turn });
    const xs = pts.map(p => p[0]), ys = pts.map(p => p[1]);
    return { w: Math.max(...xs) - Math.min(...xs), left: -Math.min(...xs), bottom: Math.max(...ys), h: Math.max(...ys) - Math.min(...ys) };
  }
  const width = (kinds, up = UPRIGHT) => kinds.reduce((s, k) => s + extent(k, up[k]).w, 0) + GAP * Math.max(0, kinds.length - 1);
  KM.stripExtent = extent;

  // How many complete repeats of the rule run from the left before a block doesn't fit.
  function repeats(kinds, rule) {
    if (!rule || !rule.length) return 0;
    let n = 0;
    while ((n + 1) * rule.length <= kinds.length && rule.every((k, i) => kinds[n * rule.length + i] === k)) n += 1;
    return n;
  }
  KM.stripRepeats = repeats;

  KM.patternStrip = function patternStrip(stage, kit, { patterns, cover: withCover = false, hide = false, kinds: trayKinds = null, turns = null }) {
    const up = { ...UPRIGHT, ...(turns || {}) };
    const scene = KM.makeScene(stage, 'pattern-strip');
    const mat = KM.surface(scene, 'pb-mat strip-mat');
    const line = KM.surface(scene, 'strip-line');
    const tray = KM.surface(scene, 'pb-tray strip-tray');
    const check = KM.checkButton();
    const row = KM.buttonRow(scene, [check]);
    let card = null;
    if (withCover || hide) {
      card = document.createElement('button');
      card.type = 'button';
      card.className = 'index-card strip-card';
      card.setAttribute('aria-label', 'index card');
      card.hidden = true;
      scene.append(card);
    }
    let pattern = patterns[0];
    let order = [];
    let timers = [];
    let covered = null;
    let arming = false;
    let rings = 0;
    let covers = 0;
    let lastHidden = null;
    let box = { mat: { x: 0, y: 0, w: 100, h: 100 }, tray: { x: 0, y: 0, w: 10, h: 10 } };
    let unit = 30, origin = [0, 0];

    function need() {
      const target = pattern.extend ? Array.from({ length: pattern.extend }, (_, i) => (pattern.rule || pattern.start)[i % (pattern.rule || pattern.start).length]) : pattern.start;
      return Math.max(width(target, up), width(order.map(b => b.kind), up) + 1.2) + 0.8;
    }
    function measure() {
      const w = scene.clientWidth, h = scene.clientHeight - row.offsetHeight - 14;
      const trayH = Math.max(64, Math.min(h * 0.3, 118));
      box = { mat: { x: 0, y: 0, w, h: h - trayH - 12 }, tray: { x: Math.max(0, (w - Math.min(w, 620)) / 2), y: h - trayH, w: Math.min(w, 620), h: trayH } };
      unit = Math.min((w - 24) / need(), box.mat.h / 3.1, 64);
      origin = [(w - need() * unit) / 2 + 0.4 * unit, box.mat.y + box.mat.h * 0.5 + unit * 0.95];
      return { origin, unit, clamp: box.mat, trayBox: { x: box.tray.x, y: box.tray.y - 6, w: box.tray.w, h: box.tray.h + 6 } };
    }
    const api = KM.PB.core(scene, kit, {
      tray, frame: measure, turnable: false, ...(trayKinds ? { kinds: trayKinds } : {}),
      trayUnit: () => Math.min(box.tray.h / 2.5, 40),
      after: change => {
        const b = change.block;
        if (change.type === 'pick') { KM.clearReveal(scene); return; }
        if (change.type === 'remove') { drop(b); return; }
        if (change.type !== 'place') return;
        const p = api.toScene(b.x, b.y);
        const near = Math.abs(p.y - (origin[1] - unit * 0.8)) < unit * 2.2 + 20;
        if (!near) {
          api.remove(b);
          drop(b);
          kit.log({ event: 'strip-off', kind: b.kind });
          return;
        }
        const was = order.indexOf(b);
        if (was >= 0) order.splice(was, 1);
        if (was < 0) order.push(b);
        else {
          // Back among the others, at the place it was let go.
          const at = order.findIndex(o => o.x > b.x);
          order.splice(at < 0 ? order.length : at, 0, b);
        }
        kit.log({ event: 'strip-add', kind: b.kind, row: kinds() });
        reflow();
      },
    });
    const kinds = () => order.map(b => b.kind);
    function drop(b) {
      const i = order.indexOf(b);
      if (i < 0) return;
      order.splice(i, 1);
      if (covered === b) uncover(false);
      reflow();
    }
    function reflow() {
      const before = unit;
      measure();
      if (Math.abs(before - unit) > 0.01) api.layout();
      let x = 0;
      order.forEach(b => {
        const e = extent(b.kind, up[b.kind]);
        Object.assign(b, { x: x + e.left, y: -e.bottom, turn: up[b.kind] });
        b.drawn = null;
        api.place(b);
        b.el.dataset.index = order.indexOf(b);
        x += e.w + GAP;
      });
      placeLine();
      placeCard();
    }
    function placeLine() {
      const w = Math.max(need() - 0.8, 4) * unit;
      KM.fit(line, { x: origin[0] - 0.3 * unit, y: origin[1] + 4, w: w + 0.6 * unit, h: 3 });
    }
    function layout() {
      measure();
      KM.fit(mat, box.mat);
      KM.fit(tray, box.tray);
      api.layout();
      reflow();
    }

    // Choosing a pattern: the strip clears and the starting blocks go down one by one from the left.
    function choose(i) {
      timers.forEach(clearTimeout);
      timers = [];
      pattern = patterns[i ?? 0];
      api.clear(true);
      order = [];
      uncover(false);
      arming = false;
      covers = 0;
      scene.classList.remove('arming');
      KM.clearReveal(scene);
      measure();
      layout();
      pattern.start.forEach((kind, k) => {
        timers.push(setTimeout(() => {
          const b = api.add(kind, { x: 0, y: 0, turn: up[kind] });
          order.push(b);
          reflow();
          kit.sound.tap();
          if (k === pattern.start.length - 1) kit.log({ event: 'strip-laid', name: pattern.name, row: kinds() });
        }, (k + 1) * 520 / kit.drawPace()));
      });
      kit.log({ event: 'strip-pattern', name: pattern.name });
    }

    // A tap on a strip block: it glows, or, after Cover, the card slides over it. The tap is read from the
    // pointer itself, not click: the block core moves a pressed block to the top of the scene, and a mouse
    // then gets no click.
    let press = null;
    scene.addEventListener('pointerdown', event => {
      const el = event.target.closest('.pb-block');
      press = el ? { el, id: event.pointerId, x: event.clientX, y: event.clientY } : null;
    }, true);
    scene.addEventListener('pointerup', event => {
      if (!press || event.pointerId !== press.id) return;
      const { el, x, y } = press;
      press = null;
      if (Math.hypot(event.clientX - x, event.clientY - y) > 6) return;
      tapBlock(el);
    });
    function tapBlock(el) {
      const b = order.find(o => o.el === el);
      if (!b) return;
      kit.sound.unlock();
      if (arming && card) {
        arming = false;
        scene.classList.remove('arming');
        covered = b;
        covers += 1;
        card.hidden = false;
        card.classList.remove('lifted');
        placeCard();
        kit.sound.tap();
        kit.log({ event: 'covered', index: order.indexOf(b), kind: b.kind });
        return;
      }
      el.classList.remove('glow');
      void el.offsetWidth;
      el.classList.add('glow');
      setTimeout(() => el.classList.remove('glow'), 1300);
      kit.sound.tap();
      kit.log({ event: 'strip-tap', index: order.indexOf(b) });
    }
    function placeCard() {
      if (!card || !covered) return;
      const pts = PB.corners(covered.kind, covered).map(([x, y]) => api.toScene(x, y));
      const xs = pts.map(p => p.x);
      const cw = Math.max(...xs) - Math.min(...xs) + unit * 0.5, ch = unit * 2.7;
      KM.fit(card, { x: (Math.min(...xs) + Math.max(...xs)) / 2 - cw / 2, y: origin[1] - ch + unit * 0.35, w: cw, h: ch });
      scene.append(card);
    }
    function uncover(lift) {
      if (!card) return;
      if (lift && covered) {
        card.classList.add('lifted');
        kit.log({ event: 'card-lifted', kind: covered.kind, index: order.indexOf(covered) });
        const was = covered;
        setTimeout(() => { if (covered === was) { card.hidden = true; covered = null; } }, 500 / kit.drawPace());
        return;
      }
      covered = null;
      card.hidden = true;
      card.classList.remove('lifted');
    }
    card?.addEventListener('click', () => {
      kit.sound.unlock();
      if (!covered || card.classList.contains('lifted')) return;
      kit.sound.tap();
      uncover(true);
    });

    check.addEventListener('click', () => {
      kit.sound.unlock();
      rings = repeats(kinds(), pattern.rule);
      const L = pattern.rule ? pattern.rule.length : 0;
      const groups = Array.from({ length: rings }, (_, k) => ({ els: order.slice(k * L, k * L + L).map(b => b.el.querySelector('path')), tone: k % 2 }));
      KM.reveal(scene, groups, kit);
      kit.sound.tap();
      kit.log({ event: 'strip-check', rings, row: kinds() });
    });

    const observer = KM.watchSize(scene, layout);
    layout();
    return {
      setAmount: choose,
      again() { choose(patterns.indexOf(pattern)); },
      action(id) {
        if (id === 'hide' && card && order.length) {
          // A different block from the last one each time.
          const last = covered ? order.indexOf(covered) : lastHidden;
          const choices = order.map((_, i) => i).filter(i => i !== last);
          const i = choices[Math.floor(Math.random() * choices.length)] ?? 0;
          lastHidden = i;
          KM.clearReveal(scene);
          covered = order[i];
          covers += 1;
          card.hidden = false;
          card.classList.remove('lifted');
          placeCard();
          kit.sound.tap();
          kit.log({ event: 'covered', index: i, kind: covered.kind });
          return;
        }
        if (id !== 'cover' || !card) return;
        if (covered && !card.classList.contains('lifted')) { card.hidden = true; covered = null; }
        arming = true;
        scene.classList.add('arming');
        // The first cover of each pattern suggests the third block, as the Guide covers it first.
        const third = order[2];
        if (third && !covers) {
          third.el.classList.add('suggest');
          setTimeout(() => third.el.classList.remove('suggest'), 2400);
        }
        kit.log({ event: 'cover-armed' });
      },
      destroy() { timers.forEach(clearTimeout); observer.disconnect(); scene.remove(); },
      api,
      get kinds() { return kinds(); },
      get rings() { return rings; },
      get covered() { return covered ? order.indexOf(covered) : null; },
      get laid() { return order.length; },
      get unit() { return unit; },
      screen(i) {
        const b = order[i];
        return b ? api.screen(b.x, b.y) : null;
      },
    };
  };
})();

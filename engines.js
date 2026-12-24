/* Engines that several parts share.

   KM.arrange: pieces on the linen mat that she moves anywhere; Check rings them in groups.
   KM.flash: a quick look. Blocks sit under a sheet of paper. The adult's Peek lifts it for the Peek length
   (one, one and a half, or two seconds), then it drops again. She taps the paper to lift it herself and check. */
(() => {
  // pieces(amount) gives [{ el, fx, fy, w, h }]: fractions of the mat and sizes as fractions of its shorter side.
  // check(pieces, scene) gives Check's groups. extra(scene, area) may add things such as the dog in 1.4b.
  KM.arrange = function arrange(stage, kit, { className = 'arrange', pieces: make, check, extra, after }) {
    const scene = KM.makeScene(stage, className);
    const area = KM.board(scene);
    const checkButton = KM.checkButton();
    const row = KM.buttonRow(scene, [checkButton]);
    let pieces = [];
    let amount = null;
    const more = extra ? extra(scene, area, kit) : null;

    function layout() {
      const w = scene.clientWidth, h = scene.clientHeight - row.offsetHeight - 16;
      if (more?.layout) more.layout(w, h, area);
      else area.zones.mat = { x: 0, y: 0, w, h };
      area.relayout();
    }
    function build(value) {
      amount = value;
      KM.clearReveal(scene);
      area.clear();
      pieces = make(value).map(spec => {
        const piece = {
          el: spec.el, kind: spec.kind, zone: spec.zone || 'mat', fx: spec.fx, fy: spec.fy,
          size: zone => {
            const m = area.zones[zone];
            const unit = Math.min(m.w, m.h);
            return { w: Math.max(40, spec.w * unit), h: Math.max(40, spec.h * unit) };
          },
        };
        area.add(piece);
        KM.draggable(piece, scene, kit, {
          can: () => !scene.classList.contains('locked'),
          drop(p, point) {
            if (point) {
              const zone = area.zoneAt(point, Object.keys(area.zones), 10) || p.zone;
              const { fx, fy } = area.fraction(point, zone, p);
              area.place(p, zone, fx, fy);
              kit.sound.tap();
              kit.log({ event: 'moved', kind: p.kind, zone, fx: Math.round(fx * 100), fy: Math.round(fy * 100) });
              after?.(pieces, p);
            } else area.relayout();
          },
        });
        return piece;
      });
      more?.reset?.();
      kit.log({ event: 'pieces', n: pieces.length });
    }
    checkButton.addEventListener('click', () => {
      kit.sound.unlock();
      KM.reveal(scene, check(pieces, scene, more), kit);
      kit.sound.tap();
    });
    const observer = KM.watchSize(scene, layout);
    layout();
    build(null);
    return {
      setAmount: build,
      again() { build(amount); },
      action: id => more?.action?.(id),
      destroy() { observer.disconnect(); scene.remove(); },
      get pieces() { return pieces; },
      more,
    };
  };

  // Pair pieces by nearness: the two closest, then the two closest of the rest, and so on.
  KM.nearestPairs = function nearestPairs(els) {
    const left = els.map(el => ({ el, c: (r => ({ x: r.left + r.width / 2, y: r.top + r.height / 2 }))(el.getBoundingClientRect()) }));
    const pairs = [];
    while (left.length > 1) {
      let best = null;
      left.forEach((a, i) => left.slice(i + 1).forEach(b => {
        const d = Math.hypot(a.c.x - b.c.x, a.c.y - b.c.y);
        if (!best || d < best.d) best = { a, b, d };
      }));
      pairs.push([best.a.el, best.b.el]);
      left.splice(left.indexOf(best.a), 1);
      left.splice(left.indexOf(best.b), 1);
    }
    return pairs;
  };

  // Put a ten-frame at the center of a box, at the size its boxes give it.
  KM.placeFrame = function placeFrame(frame, box) {
    frame.style.width = '';
    frame.style.height = '';
    const w = frame.offsetWidth, h = frame.offsetHeight;
    Object.assign(frame.style, { left: box.x + (box.w - w) / 2 + 'px', top: box.y + (box.h - h) / 2 + 'px' });
  };

  // --- The quick look ---

  KM.peekSetting = { id: 'peek', key: 'peek', label: 'Peek length', choices: [[1000, '1 s'], [1500, '1½ s'], [2000, '2 s']], value: 1500 };

  // draw(amount, holder, rand) fills the holder (a box under the paper) and returns Check's groups,
  // given the holder's box in scene pixels.
  KM.flash = function flash(stage, kit, { settings, className = 'flash', draw }) {
    const scene = KM.makeScene(stage, className);
    const holder = document.createElement('div');
    holder.className = 'flash-holder';
    scene.append(holder);
    const cover = KM.paper('flash-paper');
    scene.append(cover);
    let peekMs = settings.peek ?? 1500;
    let amount = null;
    let groups = () => [];
    let timer = null;
    let lifted = false;
    let round = 0;

    function layout() {
      const w = scene.clientWidth, h = scene.clientHeight;
      const bw = Math.min(w * 0.86, h * 1.25), bh = Math.min(h * 0.7, bw * 0.72);
      const box = { x: (w - bw) / 2, y: (h - bh) / 2, w: bw, h: bh };
      KM.fit(holder, box);
      const pad = Math.min(bw, bh) * 0.06;
      KM.fit(cover, { x: box.x - pad, y: box.y - pad, w: box.w + pad * 2, h: box.h + pad * 2 });
      holder.replaceChildren();
      if (amount !== null) groups = draw(amount, holder, KM.seeded(round * 31 + amount + 7));
    }
    function setLifted(value, by) {
      lifted = value;
      cover.classList.toggle('lifted', value);
      cover.setAttribute('aria-label', value ? 'paper, lifted' : 'paper');
      if (by) kit.log({ event: value ? 'lift' : 'drop', by });
    }
    function build(value) {
      amount = value;
      round += 1;
      clearTimeout(timer);
      KM.clearReveal(scene);
      setLifted(false);
      holder.replaceChildren();
      layout();
      kit.log({ event: 'hidden', n: value });
    }
    function peek() {
      KM.clearReveal(scene);
      clearTimeout(timer);
      setLifted(true, 'peek');
      kit.log({ event: 'peek-start', ms: peekMs, t: Math.round(performance.now()) });
      timer = setTimeout(() => {
        setLifted(false);
        kit.log({ event: 'peek-end', t: Math.round(performance.now()) });
      }, peekMs);
    }
    // She lifts the paper to check: it stays up, and Check's rings show the groups. A tap that lands on the
    // blocks while the paper is still settling counts too.
    holder.addEventListener('click', () => cover.click());
    cover.addEventListener('click', () => {
      kit.sound.unlock();
      clearTimeout(timer);
      if (lifted && scene.querySelector('.reveal')) return;
      setLifted(true, 'child');
      kit.sound.tap();
      setTimeout(() => KM.reveal(scene, groups(), kit), 260 / kit.drawPace());
    });
    const observer = KM.watchSize(scene, layout);
    layout();
    return {
      setAmount: build,
      again() { build(amount); },
      action(id) { if (id === 'peek') peek(); },
      setting(id, value) { if (id === 'peek') peekMs = value; },
      destroy() { clearTimeout(timer); observer.disconnect(); scene.remove(); },
    };
  };

  // Blocks in a loose cluster for a quick look: returns Check's groups.
  KM.blockCluster = function blockCluster(n, holder, rand) {
    const w = holder.clientWidth, h = holder.clientHeight;
    const size = Math.min(w, h) * 0.24;
    const spots = n ? KM.scatter(n, w, h, size, rand, size * 1.25) : [];
    const els = spots.map(({ fx, fy }) => {
      const block = KM.block('maple', 'block');
      Object.assign(block.style, { width: size + 'px', height: size + 'px', left: fx * w - size / 2 + 'px', top: fy * h - size / 2 + 'px',
        transform: `rotate(${Math.round((rand() - 0.5) * 24)}deg)` });
      holder.append(block);
      return block;
    });
    return () => [n ? { els, n } : { box: (b => ({ x: b.x, y: b.y, w: b.w, h: b.h }))(boxIn(holder)), n: 0 }];
  };
  function boxIn(el) {
    const scene = el.closest('.scene').getBoundingClientRect();
    const b = el.getBoundingClientRect();
    return { x: b.left - scene.left + b.width * 0.3, y: b.top - scene.top + b.height * 0.3, w: b.width * 0.4, h: b.height * 0.4 };
  }
})();

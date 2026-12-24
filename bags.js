/* Bags of ten (Unit 9, 27.2b to 27.3c): small clear zip bags that hold maple blocks and zip shut at ten, so a
   closed bag is always a ten. The blocks inside sit in two rows of five, the bottom row first.

   KM.bag(label) → bag    one bag: bag.el (a .piece), bag.n, bag.set(k), bag.add() (false when full), bag.full,
                          bag.light(on); a bag zips shut (class closed) when its tenth block goes in
   KM.bagsAndLoose(scene, { bags, loose, box, size }) → group   bags in a row and loose blocks beside them, in
                          a box of scene pixels: group.bags, group.loose (block elements), group.box(kind) the
                          scene box around the bags or the loose ones, group.remove()
   KM.tapOn(scene, selector, fn)   fn(el) when a finger goes down and up on the same element matching selector,
                          moving less than 12 px (a pointer tap, which works the same with touch, Pencil and mouse)
   KM.countTens(scene, kit, bags, onEnd) → Promise   Count by 10s: each full bag lights in turn with 10, 20, 30…
                          over it; onEnd(total) when the last one lights; the numbers stay a moment, then clear. KM.countTens.stop(scene) ends it.
   KM.bagFill(stage, kit, { pile, bags, buttons, className }) → fill   27.2b's Bags: a pile of blocks on the
                          left and five empty bags; she drags each block into a bag.
     fill.bags, fill.left() (blocks still in the pile), fill.blockPoint(i), fill.bagPoint(i) (page pixels),
     fill.fillAll(k) (k bags full, for the tests and Again), fill.last (the bag she filled last),
     fill.scene, fill.row, fill.cardBox() (scene box beside the bags, for the oversized card), fill.destroy() */
(() => {
  const center = el => { const r = el.getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2 }; };
  const bagSvg = `<svg viewBox="0 0 120 120" aria-hidden="true">
    <path class="bag-body" d="M10 22 L110 22 L106 112 Q106 118 100 118 L20 118 Q14 118 14 112 Z"/>
    <rect class="zip" x="8" y="12" width="104" height="12" rx="4"/>
    <path class="zip-teeth" d="M14 18 L106 18"/>
    <rect class="zip-pull" x="96" y="6" width="12" height="18" rx="3"/>
    <path class="bag-shine" d="M20 32 L24 104"/></svg>`;

  KM.bag = function bag(label = 'a clear bag') {
    const el = document.createElement('div');
    el.className = 'piece zip-bag';
    el.setAttribute('role', 'img');
    el.innerHTML = `${bagSvg}<div class="bag-blocks"></div>`;
    const inner = el.querySelector('.bag-blocks');
    let n = 0;
    function set(k) {
      n = Math.max(0, Math.min(10, k));
      inner.replaceChildren();
      for (let i = 0; i < n; i += 1) {
        const b = document.createElement('i');
        b.className = 'bag-block';
        b.style.gridRow = i < 5 ? '2' : '1';
        b.style.gridColumn = String(i % 5 + 1);
        inner.append(b);
      }
      el.classList.toggle('closed', n === 10);
      el.setAttribute('aria-label', n === 10 ? 'a closed bag of ten blocks' : `${label} with ${n} blocks`);
    }
    set(0);
    return {
      el, set,
      add() { if (n >= 10) return false; set(n + 1); return true; },
      light(on) { el.classList.toggle('lit', !!on); },
      get n() { return n; },
      get full() { return n === 10; },
    };
  };

  KM.bagsAndLoose = function bagsAndLoose(scene, { bags = 0, loose = 0, box, size = null, className = '' }) {
    const s = size || Math.max(44, Math.min(130, box.h * 0.8, box.w / (bags + Math.ceil(loose / 2) * 0.5 + 1.2)));
    const list = Array.from({ length: bags }, () => { const b = KM.bag(); b.set(10); b.el.classList.add('mat-bag'); if (className) b.el.classList.add(className); scene.append(b.el); return b; });
    const bs = s * 0.42;
    const cols = Math.min(5, Math.max(1, Math.ceil(loose / 2)));
    const looseW = loose ? cols * bs * 1.08 : 0;
    // Where the bags don't fit side by side (a phone), they overlap like a stack set down in a row.
    const looseRoom = loose ? (bags ? s * 0.3 : 0) + looseW : 0;
    const step = bags > 1 ? Math.max(s * 0.4, Math.min(s * 1.12, (box.w - s - looseRoom) / (bags - 1))) : s * 1.12;
    const total = (bags ? s + (bags - 1) * step : 0) + looseRoom;
    let x = box.x + (box.w - total) / 2;
    const y = box.y + (box.h - s) / 2;
    list.forEach((b, i) => { KM.fit(b.el, { x, y, w: s, h: s }); x += i < bags - 1 ? step : s; });
    if (bags) x += s * 0.3 - (loose ? 0 : s * 0.3);
    const blocks = Array.from({ length: loose }, (_, i) => {
      const el = KM.block('maple', 'a loose block');
      el.classList.add('loose-block');
      const c = i % cols, r = Math.floor(i / cols);
      const rows = Math.ceil(loose / cols);
      KM.fit(el, { x: x + c * bs * 1.08, y: y + s * 0.55 - (rows - r) * bs * 1.06 + bs * 0.9, w: bs, h: bs });
      scene.append(el);
      return el;
    });
    const boxOf = els => {
      if (!els.length) return null;
      const sb = scene.getBoundingClientRect();
      const rs = els.map(e => e.getBoundingClientRect());
      const x0 = Math.min(...rs.map(r => r.left)) - sb.left, y0 = Math.min(...rs.map(r => r.top)) - sb.top;
      return { x: x0, y: y0, w: Math.max(...rs.map(r => r.right)) - sb.left - x0, h: Math.max(...rs.map(r => r.bottom)) - sb.top - y0 };
    };
    return {
      bags: list, loose: blocks, size: s,
      box: kind => boxOf(kind === 'bags' ? list.map(b => b.el) : blocks),
      remove() { list.forEach(b => b.el.remove()); blocks.forEach(b => b.remove()); },
    };
  };

  const wait = ms => new Promise(done => setTimeout(done, ms));
  KM.tapOn = function tapOn(scene, selector, fn) {
    let down = null;
    scene.addEventListener('pointerdown', event => {
      const el = event.target.closest(selector);
      down = el ? { el, id: event.pointerId, x: event.clientX, y: event.clientY } : null;
    });
    scene.addEventListener('pointerup', event => {
      if (!down || event.pointerId !== down.id) return;
      const d = down;
      down = null;
      if (Math.hypot(event.clientX - d.x, event.clientY - d.y) < 12) fn(d.el, event);
    });
    scene.addEventListener('pointercancel', () => { down = null; });
  };
  KM.countTens = async function countTens(scene, kit, bags, onEnd = null) {
    const id = (scene.kmTens = (scene.kmTens || 0) + 1);
    scene.querySelectorAll('.bag-badge').forEach(b => b.remove());
    const full = bags.filter(b => b.full);
    bags.forEach(b => b.light(false));
    scene.classList.add('counting');
    const sb = scene.getBoundingClientRect();
    for (let i = 0; i < full.length; i += 1) {
      if (scene.kmTens !== id) return false;
      const b = full[i], r = b.el.getBoundingClientRect();
      b.light(true);
      const size = Math.max(36, Math.min(60, r.width * 0.5));
      const badge = document.createElement('div');
      badge.className = 'bag-badge';
      badge.textContent = (i + 1) * 10;
      badge.style.setProperty('--size', size + 'px');
      Object.assign(badge.style, { left: r.left - sb.left + r.width / 2 - size / 2 + 'px', top: Math.max(0, r.top - sb.top - size * 0.35) + 'px' });
      scene.append(badge);
      kit.sound.tap();
      kit.log({ event: 'bag-ten', n: (i + 1) * 10 });
      await wait(kit.pace());
    }
    scene.classList.remove('counting');
    onEnd?.(full.length * 10);
    kit.log({ event: 'tens-end', n: full.length * 10 });
    await wait(kit.pace() * 1.6);
    if (scene.kmTens !== id) return false;
    scene.querySelectorAll('.bag-badge').forEach(b => b.remove());
    bags.forEach(b => b.light(false));
    return true;
  };
  KM.countTens.stop = scene => { scene.kmTens = (scene.kmTens || 0) + 1; scene.classList.remove('counting'); scene.querySelectorAll('.bag-badge').forEach(b => b.remove()); };

  KM.bagFill = function bagFill(stage, kit, { pile = 60, bags: count = 5, buttons = [], className = '' } = {}) {
    const scene = KM.makeScene(stage, `bag-fill ${className}`.trim());
    const mat = KM.surface(scene, 'mini-mat bf-mat');
    const row = KM.buttonRow(scene, buttons);
    const bags = Array.from({ length: count }, (_, i) => { const b = KM.bag(`bag ${i + 1}`); b.el.dataset.i = i; scene.append(b.el); return b; });
    let blocks = [], zone = null, size = 40, bagBox = [], last = null;
    function spots(k) {
      return KM.c20.heap(k, { x: 0, y: 0, w: zone.w, h: zone.h }, size, { spacing: 0.8 }).map((p, i) => ({ fx: (p.x + size / 2) / zone.w, fy: (p.y + size / 2) / zone.h, i }));
    }
    function deal() {
      blocks.forEach(b => b.el.remove());
      blocks = [];
      if (!zone) return;
      const rand = KM.seeded(272);
      spots(pile).forEach((p, i) => {
        const el = KM.block('maple', 'block');
        el.classList.add('bf-block');
        const b = { el, fx: Math.min(1, Math.max(0, p.fx + (rand() - 0.5) * 0.03)), fy: Math.min(1, Math.max(0, p.fy + (rand() - 0.5) * 0.03)), i };
        scene.insertBefore(el, row);
        bind(b);
        blocks.push(b);
      });
      position();
    }
    function position() {
      blocks.forEach(b => {
        Object.assign(b.el.style, { width: size + 'px', height: size + 'px', zIndex: 2 + Math.round(b.fy * 8),
          left: Math.min(zone.x + zone.w - size, Math.max(zone.x, zone.x + b.fx * zone.w - size / 2)) + 'px',
          top: Math.min(zone.y + zone.h - size, Math.max(zone.y, zone.y + b.fy * zone.h - size / 2)) + 'px' });
      });
    }
    function bagAt(p) {
      return bags.find((b, i) => { const r = bagBox[i]; return r && p.x >= r.x - 10 && p.x <= r.x + r.w + 10 && p.y >= r.y - 10 && p.y <= r.y + r.h + 10; });
    }
    function bind(b) {
      let start = null;
      KM.dragWith(b.el, scene, kit, {
        start() { KM.clearReveal(scene); const sb = scene.getBoundingClientRect(), r = b.el.getBoundingClientRect(); start = { x: r.left - sb.left, y: r.top - sb.top }; b.el.classList.add('dragging'); b.el.style.zIndex = 60; },
        move({ dx, dy }) { b.el.style.left = start.x + dx + 'px'; b.el.style.top = start.y + dy + 'px'; },
        end(point, { moved, cancelled }) {
          b.el.classList.remove('dragging');
          if (!moved || cancelled || !point) { position(); return; }
          const into = bagAt(point);
          if (into && into.add()) {
            blocks.splice(blocks.indexOf(b), 1);
            b.el.remove();
            last = into;
            kit.sound.tap();
            kit.log({ event: 'bag-in', bag: bags.indexOf(into), n: into.n });
            if (into.full) kit.log({ event: 'bag-closed', bag: bags.indexOf(into) });
            return;
          }
          b.fx = Math.min(1, Math.max(0, (point.x - zone.x) / zone.w));
          b.fy = Math.min(1, Math.max(0, (point.y - zone.y) / zone.h));
          position();
        },
      });
    }
    let cardArea = null;
    function layout() {
      const W = scene.clientWidth, H = scene.clientHeight - row.offsetHeight - 14;
      if (!W || H <= 0) return;
      const wide = W >= H;
      const pileBox = wide ? { x: 0, y: 0, w: W * 0.44, h: H } : { x: 0, y: 0, w: W, h: H * 0.46 };
      KM.fit(mat, pileBox);
      const first = !zone;
      zone = { x: pileBox.x + 14, y: pileBox.y + 14, w: pileBox.w - 28, h: pileBox.h - 28 };
      const phone = Math.min(innerWidth, innerHeight) < 500;
      size = Math.max(phone ? 24 : 44, Math.min(56, Math.sqrt(zone.w * zone.h / (pile * 1.2))));
      const rest = wide ? { x: W * 0.48, y: 0, w: W * 0.52, h: H } : { x: 0, y: H * 0.5, w: W, h: H * 0.5 };
      const per = rest.w > rest.h * 2.2 ? count : Math.min(count, 3);
      const rows = Math.ceil(count / per);
      const s = Math.max(phone ? 44 : 60, Math.min(150, rest.w / (per * 1.15), rest.h * 0.62 / rows));
      bagBox = bags.map((b, i) => {
        const r = Math.floor(i / per), c = i % per, inRow = Math.min(per, count - r * per);
        const bx = rest.x + (rest.w - inRow * s * 1.15) / 2 + c * s * 1.15, by = rest.y + 8 + r * s * 1.1;
        KM.fit(b.el, { x: bx, y: by, w: s, h: s });
        return { x: bx, y: by, w: s, h: s };
      });
      const top = rest.y + 8 + rows * s * 1.1 + 10;
      cardArea = { x: rest.x, y: top, w: rest.w, h: Math.max(60, rest.y + rest.h - top) };
      if (first) deal(); else position();
    }
    const observer = KM.watchSize(scene, layout);
    layout();
    return {
      scene, row, bags,
      left: () => blocks.length,
      get last() { return last; },
      blockPoint(i = 0) { const b = [...blocks].sort((p, q) => q.fy - p.fy)[i]; return b ? center(b.el) : null; },
      bagPoint(i) { return center(bags[i].el); },
      cardBox: () => cardArea,
      fillAll(k) {
        bags.forEach((b, i) => b.set(i < k ? 10 : 0));
        let take = k * 10;
        while (take > 0 && blocks.length) { blocks.pop().el.remove(); take -= 1; }
        last = k ? bags[k - 1] : null;
      },
      reset() { bags.forEach(b => { b.set(0); b.light(false); }); last = null; deal(); },
      destroy() { observer.disconnect(); scene.remove(); },
    };
  };
})();

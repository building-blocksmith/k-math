/* Taking away and taking apart (Unit 8: 23.1c, 23.2b, 23.2c, 23.4b, 24.1b, 24.1c; later units can reuse it).

   KM.takeMat(scene, kit, options) → m: things on a mat, in named areas (a sheet of paper, a plate, two rugs, a
   loose group in the middle), with a supply they come from (a tray of blocks or a basket of toys) and the aside
   zone: anything she drags off an area and lets go of elsewhere on the mat stays right where she let go, so what
   was taken away stays in sight. Pieces in an area lie in neat rows of up to five.
     pieces   { maple: 10 } (blocks) or [{ id, label, html }] (toys; html is a whole <svg>)
     areas    [{ id, kind: 'paper' | 'plate' | 'rug' | 'loose', label, tone }] (tone 'hers' or 'mine' for a rug)
     supply   'tray' (blocks) or 'basket' (toys), or null: pieces not set out are out of sight
     aside    false: a piece let go of off every area goes back where it was (default true)
     fixed    true: pieces put out with set() can't be moved (the adult's demonstration)
     onChange(counts) after each move she makes
   m.place({ mat, areas: { id: box }, supply }) lays it out (boxes in scene pixels)
   m.set({ id: n, ... }, { fixed })  sets n pieces in each area (and the rest back in the supply)
   m.counts() { id: n, aside: n, supply: n }; m.els(where) the pieces there; m.move(where, to, k) moves k pieces
   m.check([{ where, tone, number }]) Check: a soft ring around each group with how many it holds (an empty area
     shows 0 on itself); returns the reveal layer
   m.areaPoint(id), m.asidePoint(fx, fy), m.supplyPoint(), m.piecePoint(where, k) page pixels, for the test

   KM.takePart(stage, kit, options) → a part's whole scene around a take mat: the mat, its areas and supply, the
   card row with her tray, and Check. options: className, pieces, areas, supply, aside, fixed, scale,
     row        the card row's slots (['n', '−', 'n', '=', 'n']) or null; signs, numbers, tray (her card tray)
     arrange(mat) → { id: box }: where the areas go on the mat (default: one area on the left, the aside at right)
     supplyShare  how much of the stage the supply takes (default 0.24)
     adjust(boxes) can change the boxes (mat, supply, row, tray) before they are laid out
     onCheck()  what Check does
   → { scene, m, eq, check, layout, row (her buttons), mat (the mat's box), remakeRow(options), destroy } */
(() => {
  KM.takeMat = function takeMat(scene, kit, { pieces: spec = { maple: 10 }, areas: areaSpecs = [{ id: 'paper', kind: 'paper' }], supply = null, aside = true, fixed: fixedDefault = false, scale = 1, onChange = () => {} } = {}) {
    const toys = Array.isArray(spec);
    const areaEls = {};
    areaSpecs.forEach(a => {
      const el = KM.surface(scene, `take-area kind-${a.kind}${a.tone ? ` tone-${a.tone}` : ''}`);
      el.dataset.area = a.id;
      if (a.label) el.setAttribute('aria-label', a.label);
      if (a.kind === 'rug') el.innerHTML = '<i class="rug-fringe left"></i><i class="rug-fringe right"></i>';
      areaEls[a.id] = el;
    });
    const supplyEl = supply ? KM.surface(scene, supply === 'basket' ? 'take-basket' : 'join-tray take-tray') : null;
    if (supplyEl && supply === 'basket') supplyEl.innerHTML = '<i class="basket-rim"></i>';
    const list = [];
    let seq = 0;
    function make(s) {
      const el = toys ? KM.svgPiece(s.html, s.label, 'toy-piece take-toy') : KM.block(s.tone);
      el.classList.add('take-piece');
      const p = { el, id: s.id || null, tone: s.tone || null, where: supply ? 'supply' : null, order: ++seq, ax: 0.5, ay: 0.5, fixed: false };
      scene.append(el);
      KM.draggable(p, scene, kit, { can: q => !q.fixed, drop: (q, point) => drop(q, point) });
      list.push(p);
      return p;
    }
    if (toys) spec.forEach(make);
    else Object.entries(spec).forEach(([tone, k]) => { for (let i = 0; i < k; i += 1) make({ tone }); });

    let mat = { x: 0, y: 0, w: 300, h: 200 }, boxes = {}, supplyBox = null, s = 50;
    const at = where => list.filter(p => p.where === where).sort((a, b) => a.order - b.order);
    const counts = () => Object.fromEntries([...areaSpecs.map(a => a.id), 'aside', 'supply'].map(w => [w, at(w).length]));
    function grid(box, items, z) {
      const per = Math.max(1, Math.min(5, Math.floor((box.w * 0.94 + z * 0.12) / (z * 1.12)) || 1));
      const rows = Math.ceil(items.length / per);
      items.forEach((p, i) => {
        const r = Math.floor(i / per), inRow = Math.min(per, items.length - r * per), c = i % per;
        const x0 = box.x + (box.w - inRow * z * 1.12 + z * 0.12) / 2;
        const y0 = box.y + (box.h - rows * z * 1.12 + z * 0.12) / 2;
        KM.fit(p.el, { x: x0 + c * z * 1.12, y: y0 + r * z * 1.12, w: z, h: z });
      });
    }
    function layout() {
      areaSpecs.forEach(a => { if (boxes[a.id]) KM.fit(areaEls[a.id], boxes[a.id]); });
      if (supplyEl && supplyBox) KM.fit(supplyEl, supplyBox);
      areaSpecs.forEach(a => {
        const b = boxes[a.id];
        if (!b) return;
        const inset = a.kind === 'plate' ? 0.2 : a.kind === 'rug' ? 0.1 : a.kind === 'loose' ? 0 : 0.06;
        grid({ x: b.x + b.w * inset, y: b.y + b.h * inset * (a.kind === 'plate' ? 1.1 : 1), w: b.w * (1 - 2 * inset), h: b.h * (1 - 2 * inset * (a.kind === 'plate' ? 1.1 : 1)) }, at(a.id), s);
      });
      at('aside').forEach(p => {
        const x = Math.max(mat.x, Math.min(mat.x + mat.w - s, mat.x + p.ax * mat.w - s / 2));
        const y = Math.max(mat.y, Math.min(mat.y + mat.h - s, mat.y + p.ay * mat.h - s / 2));
        KM.fit(p.el, { x, y, w: s, h: s });
      });
      if (supplyBox) {
        // The supply: as large as fits, never smaller than a finger can pick up.
        const items = at('supply');
        const floor = Math.min(innerWidth, innerHeight) < 600 ? 27 : 46;
        let z = 0;
        for (let r = 1; r <= 5; r += 1) {
          const c = Math.ceil(list.length / r);
          const fit = Math.min(supplyBox.w * 0.92 / (c * 1.12), supplyBox.h * 0.84 / (r * 1.12), s);
          if (fit > z) z = fit;
        }
        grid({ x: supplyBox.x + supplyBox.w * 0.04, y: supplyBox.y + supplyBox.h * (supply === 'basket' ? 0.12 : 0.06), w: supplyBox.w * 0.92, h: supplyBox.h * (supply === 'basket' ? 0.8 : 0.88) }, items, Math.max(floor, z));
      }
      list.forEach(p => {
        p.el.hidden = p.where === null;
        p.el.dataset.zone = p.where || 'away';
      });
    }
    function place({ mat: m, areas = {}, supply: sb = null }) {
      mat = m; boxes = areas; supplyBox = sb;
      // One size for every piece: what the most crowded area needs for all the pieces, as large as fits.
      const most = list.length;
      const per = Math.min(5, most), rows = Math.ceil(most / 5);
      const fits = areaSpecs.map(a => {
        const b = boxes[a.id];
        if (!b) return Infinity;
        const k = a.kind === 'plate' ? 0.58 : a.kind === 'rug' ? 0.8 : 0.88;
        return Math.min(b.w * k / (per * 1.12), b.h * k / (rows * 1.12));
      });
      const floor = Math.min(innerWidth, innerHeight) < 600 ? 27 : 46;
      s = Math.max(floor, Math.min(...fits, toys ? 104 * scale : 82));
      layout();
    }
    const inBox = (pt, b, room = 0) => b && pt.x > b.x - room && pt.x < b.x + b.w + room && pt.y > b.y - room && pt.y < b.y + b.h + room;
    function drop(p, point) {
      KM.clearReveal(scene);
      if (!point) { layout(); return; }
      const from = p.where;
      const area = areaSpecs.find(a => inBox(point, boxes[a.id], s * 0.25));
      let to = null;
      if (area) to = area.id;
      else if (supplyBox && inBox(point, supplyBox, s * 0.3)) to = 'supply';
      else if (aside && inBox(point, mat, s * 0.4)) {
        to = 'aside';
        let x = point.x, y = point.y;
        // Beside what is already there, not on top of it.
        for (let tries = 0; tries < 12; tries += 1) {
          const near = at('aside').find(q => q !== p && Math.hypot(mat.x + q.ax * mat.w - x, mat.y + q.ay * mat.h - y) < s * 0.92);
          if (!near) break;
          y += s * 1.02;
          if (y > mat.y + mat.h - s / 2) { y = mat.y + s / 2; x -= s * 1.02; }
        }
        p.ax = (x - mat.x) / mat.w;
        p.ay = (y - mat.y) / mat.h;
      }
      if (to && to !== from) {
        p.where = to;
        p.order = ++seq;
        kit.sound.tap();
        kit.log({ event: 'take-move', from, to, counts: counts() });
        onChange(counts());
      } else if (to === 'aside') {
        kit.sound.tap();
      }
      layout();
    }
    function set(map, { fixed = fixedDefault } = {}) {
      KM.clearReveal(scene);
      list.forEach(p => { p.where = supply ? 'supply' : null; p.fixed = false; p.el.classList.remove('fixed'); });
      Object.entries(map).forEach(([where, k]) => {
        for (let i = 0; i < k; i += 1) {
          const p = list.find(q => q.where === (supply ? 'supply' : null));
          if (!p) break;
          p.where = where;
          p.order = ++seq;
          if (where === 'aside') { p.ax = 0.86; p.ay = 0.2 + i * 0.18; }
          if (fixed) { p.fixed = true; p.el.classList.add('fixed'); }
        }
      });
      layout();
    }
    function move(where, to, k = 1, { ax = 0.84, ay = 0.3 } = {}) {
      const from = at(where).slice(-k);
      from.forEach((p, i) => { p.where = to; p.order = ++seq; p.ax = ax; p.ay = ay + i * 0.2; });
      layout();
      kit.log({ event: 'take-move', from: where, to, counts: counts() });
      return from.length;
    }
    function check(groups) {
      const sb = scene.getBoundingClientRect();
      const ringed = groups.map(({ where, tone = 0, number = true }) => {
        const els = at(where).map(p => p.el);
        if (els.length) return { els, n: number ? els.length : null, tone };
        const b = boxes[where];
        if (!b) return null;
        // An empty area: its 0 sits on the area itself.
        return { box: { x: b.x + b.w * 0.3, y: b.y + b.h * 0.3, w: b.w * 0.4, h: b.h * 0.4 }, n: number ? 0 : null, tone };
      }).filter(Boolean);
      void sb;
      const layer = KM.reveal(scene, ringed, kit);
      kit.sound.tap();
      kit.log({ event: 'take-check', counts: counts() });
      return layer;
    }
    const page = (x, y) => { const b = scene.getBoundingClientRect(); return { x: b.left + x, y: b.top + y }; };
    return {
      place, set, move, check, counts, relayout: layout,
      els: where => at(where).map(p => p.el),
      get size() { return s; },
      areaPoint(id, fx = 0.5, fy = 0.5) { const b = boxes[id]; return b ? page(b.x + b.w * fx, b.y + b.h * fy) : null; },
      asidePoint(fx = 0.85, fy = 0.4) { return page(mat.x + mat.w * fx, mat.y + mat.h * fy); },
      supplyPoint() { const p = at('supply')[0]; if (!p) return null; const b = p.el.getBoundingClientRect(); return { x: b.left + b.width / 2, y: b.top + b.height / 2 }; },
      piecePoint(where, k = 0) {
        const items = at(where);
        const p = k < 0 ? items[items.length + k] : items[k];
        if (!p) return null;
        const b = p.el.getBoundingClientRect();
        return { x: b.left + b.width / 2, y: b.top + b.height / 2 };
      },
      destroy() { list.forEach(p => p.el.remove()); Object.values(areaEls).forEach(e => e.remove()); supplyEl?.remove(); },
    };
  };

  // --- A part's scene around a take mat ---
  KM.takePart = function takePart(stage, kit, { className = '', pieces, areas, supply = null, aside = true, fixed = false, scale = 1, row: slots = null, signs = [], numbers = 10, tray = true, arrange = null, supplyShare = 0.24, adjust = null, onCheck = () => {} } = {}) {
    const scene = KM.makeScene(stage, `take-table ${className}`.trim());
    const check = KM.checkButton();
    const buttons = KM.buttonRow(scene, [check]);
    const matEl = KM.surface(scene, 'join-mat take-mat');
    const m = KM.takeMat(scene, kit, { pieces, areas, supply, aside, fixed, scale });
    let eq = slots ? KM.equationRow(scene, kit, { slots, signs, numbers, tray }) : null;
    let rowOptions = { slots, signs, numbers, tray };
    let matBox = null, boxes = null;
    const defaultArrange = b => {
      const out = {};
      if (areas.length === 1) {
        const a = areas[0];
        const w = Math.min(b.w * 0.6, a.kind === 'plate' ? b.h * 1.5 : b.h * 1.45), h = Math.min(b.h * 0.86, a.kind === 'plate' ? w * 0.66 : w * 0.72);
        out[a.id] = { x: b.x + b.w * 0.05, y: b.y + (b.h - h) / 2, w, h };
      }
      return out;
    };
    function layout() {
      const w = scene.clientWidth, h = scene.clientHeight - buttons.offsetHeight - 14;
      const withTray = !!(eq && rowOptions.tray);
      boxes = KM.tableBoxes(w, h, { row: !!eq, tray: withTray, supplyShare: supply ? supplyShare : 0.001 });
      adjust?.(boxes);
      matBox = boxes.mat;
      KM.fit(matEl, matBox);
      const inner = { x: matBox.x + 10, y: matBox.y + 10, w: matBox.w - 20, h: matBox.h - 20 };
      m.place({ mat: inner, areas: (arrange || defaultArrange)(inner), supply: supply ? boxes.supply : null });
      if (eq) eq.place(boxes.row, withTray ? boxes.tray : null);
    }
    check.addEventListener('click', () => { kit.sound.unlock(); onCheck(); });
    const observer = KM.watchSize(scene, layout);
    layout();
    return {
      scene, m, check, layout, row: buttons,
      get eq() { return eq; },
      get mat() { return matBox; },
      get boxes() { return boxes; },
      // A new card row (her tray grows a card, as − joins her cards in 23.2b).
      remakeRow(options) {
        const values = eq ? eq.values() : [];
        eq?.destroy();
        rowOptions = { ...rowOptions, ...options };
        eq = KM.equationRow(scene, kit, rowOptions);
        layout();
        return values;
      },
      destroy() { observer.disconnect(); scene.remove(); },
    };
  };
})();

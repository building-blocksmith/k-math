/* Joining groups (Unit 5 on: 15.1c, 15.2b, 15.2c, 16.1b, 16.4b, 17.1b; Unit 8's take-apart is its mirror), and
   the helper ten-frame with a pile of maple and a pile of walnut blocks (Addition War, the workbook's Counters).

   KM.joinGroups(scene, kit, options) → j: two groups on the mat with a clear gap, the first on the left. She
   drags pieces from the tray (or the toy shelf) onto the mat: the left half makes the first group and the right
   half the second. Dragging a piece of one group across to the other slides the whole group over, so the two
   touch but keep their own pieces and order (the first stays on the left); dragging a piece of a joined group
   back out to its own side parts them again. A piece dropped on the tray goes back. Each group lies in rows of
   five, so five and some more is easy to see.
     supply   what the tray holds: { maple: 10, walnut: 10 } (blocks), or [{ id, label, html }] (toys)
     side     1: every piece she brings goes to the second group, so the gap stays (15.1c); null: by half
     fixed    true: the pieces set with set() stay put (the adult's start)
     scale    a toy's size against a block's (default 1)
     tray     false: no tray; pieces not in a group wait out of sight and slide in from the mat's right edge
     onChange(counts) after each move
   j.place({ mat, tray })      lays the mat and the tray out in boxes of scene pixels
   j.set([a, b], { tones })    puts a pieces in the first group and b in the second (tones: ['maple', 'walnut'])
   j.counts(), j.groups()      how many in each group, and their elements
   j.join(), j.part(), j.joined
   j.check({ numbers })        Check: a ring around each group (its number above it unless numbers is false),
                               then a larger ring around both with the total below
   j.toFrame(cells)            the pieces slide onto a ten-frame's boxes, first group first (17.1b's Onto frame);
                               cells are the boxes' centers in scene pixels
   j.clear(), j.size, j.trayPoint(tone|id), j.matPoint(side), j.piecePoint(group, k) (page pixels, for the test)

   KM.blockFrame(scene, kit, { className, label }) → bf: a one-row ten-frame with a pile of maple blocks and a
   pile of walnut blocks beside it. A tap on a pile puts that block in the next empty box; a tap on a block on
   the frame sends it back (the rest close up from the left). bf.place(box) lays it out in scene pixels and
   returns its box; bf.set(a, b) shows a maple then b walnut; bf.clear(), bf.count(), bf.blocks(), bf.frame. */
(() => {
  KM.joinGroups = function joinGroups(scene, kit, { supply = { maple: 10 }, side: oneSide = null, fixed = false, scale = 1, tray: withTray = true, onChange = () => {} } = {}) {
    const toys = Array.isArray(supply);
    const bed = KM.surface(scene, `join-tray${toys ? ' toy-shelf' : ''}`);
    bed.hidden = !withTray;
    const gapLine = KM.surface(scene, 'join-gap');
    const pieces = [];
    let mat = { x: 0, y: 0, w: 300, h: 200 };
    let tray = { x: 0, y: 200, w: 300, h: 80 };
    let s = 50;
    let joined = false;
    let per = 5;
    let seq = 0;
    function makePiece(spec) {
      const el = toys ? KM.svgPiece(`<svg viewBox="0 0 120 120" aria-hidden="true">${spec.html}</svg>`, spec.label, 'toy-piece join-toy') : KM.block(spec.tone);
      el.classList.add('join-piece');
      const p = { el, tone: spec.tone || null, id: spec.id || null, group: null, order: 0, fixed: false };
      scene.append(el);
      KM.draggable(p, scene, kit, { can: q => !q.fixed, drop: (q, point) => drop(q, point) });
      pieces.push(p);
      return p;
    }
    if (toys) supply.forEach(spec => makePiece(spec));
    else Object.entries(supply).forEach(([tone, k]) => { for (let i = 0; i < k; i += 1) makePiece({ tone }); });

    const group = g => pieces.filter(p => p.group === g).sort((a, b) => a.order - b.order);
    const counts = () => [group(0).length, group(1).length];
    const size = () => s * (toys ? scale : 1);
    // A group's grid: up to five across, then a new row.
    function groupBox(g) {
      const list = group(g), n = list.length, z = size(), step = z * 1.1;
      const cols = Math.max(1, Math.min(per, n)), rows = Math.max(1, Math.ceil(n / per));
      const w = cols * step - (step - z), h = rows * step - (step - z);
      const cx = mat.x + mat.w / 2;
      let x;
      if (joined) x = g === 0 ? cx - z * 0.05 - w : cx + z * 0.05;
      else x = g === 0 ? mat.x + mat.w * 0.27 - w / 2 : mat.x + mat.w * 0.73 - w / 2;
      return { x, y: mat.y + (mat.h - h) / 2, w, h, cols, step, z };
    }
    const kinds = toys ? [null] : [...new Set(pieces.map(p => p.tone))];
    // Tone k's band of the tray, and the size and columns its pieces take there.
    function trayFit(t, k, matSize) {
      const all = pieces.filter(p => toys || p.tone === kinds[k]).length;
      const band = { x: t.x, y: t.y + k * t.h / kinds.length, w: t.w, h: t.h / kinds.length };
      let z = 0, cols = 1;
      // Never smaller than a finger can pick up, even beside a small mat.
      const floor = Math.min(innerWidth, innerHeight) < 600 ? 27 : 47;
      for (let r = 1; r <= 6; r += 1) {
        const c = Math.ceil(all / r);
        const fit = Math.min(band.w * 0.94 / (c * 1.08), band.h * 0.9 / (r * 1.08), Math.max(floor, matSize * (toys ? 1 : 0.92)));
        if (fit > z + 0.5) { z = fit; cols = c; }
      }
      return { band, z, cols };
    }
    // The size on the mat: two groups side by side with a gap, the most a group holds in rows of five, four or three.
    function matFit(m) {
      const most = toys ? supply.length : Math.min(10, pieces.length);
      let best = 0, across = 5;
      [5, 4, 3].forEach(c => {
        const rows = Math.ceil(most / c);
        const fit = Math.min(m.w / ((2 * c * 1.1 + 1.6) * (toys ? scale : 1)), m.h / ((rows * 1.1 + 0.7) * (toys ? scale : 1)), toys ? 120 : 84);
        if (fit > best + 0.5) { best = fit; across = c; }
      });
      return { s: Math.max(24, best), per: across };
    }
    function layout() {
      KM.fit(bed, tray);
      KM.fit(gapLine, { x: mat.x + mat.w / 2 - 1, y: mat.y + mat.h * 0.12, w: 2, h: mat.h * 0.76 });
      gapLine.hidden = joined;
      [0, 1].forEach(g => {
        const b = groupBox(g);
        group(g).forEach((p, i) => KM.fit(p.el, { x: b.x + (i % b.cols) * b.step, y: b.y + Math.floor(i / b.cols) * b.step, w: b.z, h: b.z }));
      });
      // The tray: each tone in its own rows; toys in one row on the shelf.
      const loose = pieces.filter(p => p.group === null);
      pieces.forEach(p => { p.el.hidden = !withTray && p.group === null; });
      if (!withTray) {
        // No tray: the pieces wait out of sight at the mat's right edge, and slide in from there.
        const z = size();
        loose.forEach(p => KM.fit(p.el, { x: mat.x + mat.w - z, y: mat.y + (mat.h - z) / 2, w: z, h: z }));
        pieces.forEach(p => { p.el.dataset.zone = p.group === null ? 'tray' : `group${p.group}`; });
        return;
      }
      // Each tone in its own band, its pieces in as few rows as fit, at the mat's size or smaller.
      kinds.forEach((tone, k) => {
        const list = loose.filter(p => toys || p.tone === tone);
        const { band, z, cols } = trayFit(tray, k, size());
        const rows = Math.ceil(list.length / cols);
        const x0 = band.x + (band.w - Math.min(cols, list.length) * z * 1.08) / 2;
        const y0 = band.y + (band.h - rows * z * 1.08) / 2;
        list.forEach((p, i) => KM.fit(p.el, { x: x0 + (i % cols) * z * 1.08, y: y0 + Math.floor(i / cols) * z * 1.08, w: z, h: z }));
      });
      pieces.forEach(p => { p.el.dataset.zone = p.group === null ? 'tray' : `group${p.group}`; });
    }
    function place({ mat: m, tray: t }) {
      mat = m;
      tray = t;
      // Two groups side by side with a gap: the most a group holds, in rows of `per`, as large as fits.
      ({ s, per } = matFit(mat));
      layout();
    }
    function drop(p, point) {
      KM.clearReveal(scene);
      if (!point) { layout(); return; }
      const inTray = point.x > tray.x - s * 0.3 && point.x < tray.x + tray.w + s * 0.3 && point.y > tray.y - s * 0.3 && point.y < tray.y + tray.h + s * 0.3;
      const inMat = point.x > mat.x - s && point.x < mat.x + mat.w + s && point.y > mat.y - s && point.y < mat.y + mat.h + s * 0.3;
      const half = point.x < mat.x + mat.w / 2 ? 0 : 1;
      const from = p.group;
      if (inTray && !inMat) {
        p.group = null;
        if (!group(0).length || !group(1).length) joined = false;
        kit.log({ event: 'join-back', counts: counts() });
      } else if (inMat || inTray) {
        if (from === null) {
          p.group = oneSide ?? half;
          p.order = ++seq;
          kit.log({ event: 'join-add', group: p.group, counts: counts() });
        } else if (!joined && half !== from && group(1 - from).length) {
          joined = true;
          kit.log({ event: 'joined', counts: counts() });
        } else if (joined) {
          // Pulled back out to its own side, away from the other group: they part.
          const b = groupBox(from);
          const away = from === 0 ? point.x < b.x - s * 0.2 : point.x > b.x + b.w + s * 0.2;
          if (away) { joined = false; kit.log({ event: 'parted', counts: counts() }); }
        }
      }
      kit.sound.tap();
      layout();
      onChange(counts());
    }
    function set([a, b], { tones = ['maple', 'maple'] } = {}) {
      joined = false;
      KM.clearReveal(scene);
      pieces.forEach(p => { p.group = null; p.fixed = false; p.el.classList.remove('fixed'); });
      [[0, a], [1, b]].forEach(([g, k]) => {
        for (let i = 0; i < k; i += 1) {
          const p = pieces.find(q => q.group === null && (toys || q.tone === tones[g]));
          if (!p) break;
          p.group = g;
          p.order = ++seq;
          if (fixed) { p.fixed = true; p.el.classList.add('fixed'); }
        }
      });
      layout();
    }
    // Check: each group ringed, its number above it; then both, with the total below.
    function check({ numbers = true } = {}) {
      const [g0, g1] = [group(0).map(p => p.el), group(1).map(p => p.el)];
      const all = [...g0, ...g1];
      const total = all.length;
      const layer = KM.reveal(scene, [g0, g1].filter(list => list.length).map((els, k) => ({ els, tone: k })), kit);
      const sb = scene.getBoundingClientRect();
      const boxOf = els => {
        const r = els.map(e => e.getBoundingClientRect());
        const x = Math.min(...r.map(q => q.left)) - sb.left, y = Math.min(...r.map(q => q.top)) - sb.top;
        return { x, y, w: Math.max(...r.map(q => q.right)) - sb.left - x, h: Math.max(...r.map(q => q.bottom)) - sb.top - y };
      };
      const badge = (n, box, below) => {
        const z = Math.max(38, Math.min(66, s * 0.95));
        const b = document.createElement('div');
        b.className = `reveal-num${below ? ' join-total' : ' join-part'}`;
        b.textContent = n;
        b.style.setProperty('--size', z + 'px');
        const pad = Math.max(8, Math.min(box.w, box.h) * 0.12) + 6;
        const top = below ? Math.min(sb.height - z, box.y + box.h + pad + 8) : Math.max(0, box.y - pad - z - 4);
        Object.assign(b.style, { left: Math.max(0, Math.min(sb.width - z, box.x + box.w / 2 - z / 2)) + 'px', top: top + 'px' });
        layer.append(b);
      };
      if (numbers) [g0, g1].forEach(els => els.length && badge(els.length, boxOf(els), false));
      const run = ++checks;
      setTimeout(() => {
        if (run !== checks || !layer.isConnected) return;
        const box = total ? boxOf(all) : { x: mat.x + mat.w * 0.4, y: mat.y + mat.h * 0.35, w: mat.w * 0.2, h: mat.h * 0.3 };
        const pad = Math.max(16, Math.min(box.w, box.h) * 0.22);
        const ring = document.createElement('div');
        ring.className = 'reveal-ring tone-0 join-all';
        Object.assign(ring.style, { left: box.x - pad + 'px', top: box.y - pad + 'px', width: box.w + pad * 2 + 'px', height: box.h + pad * 2 + 'px' });
        layer.append(ring);
        badge(total, { x: box.x, y: box.y + pad - 6, w: box.w, h: box.h }, true);
        kit.sound.tap();
        kit.log({ event: 'join-check', counts: [g0.length, g1.length], total });
      }, (numbers ? 650 : 450) / kit.drawPace());
      kit.sound.tap();
      return [g0.length, g1.length, total];
    }
    let checks = 0;
    function toFrame(cells) {
      const list = [...group(0), ...group(1)];
      list.forEach((p, i) => {
        if (!cells[i]) return;
        p.el.classList.add('on-frame');
        p.onFrame = i;
      });
      frameCells = cells;
      layoutFrame();
      kit.log({ event: 'onto-frame', n: Math.min(list.length, cells.length) });
    }
    let frameCells = null;
    function layoutFrame() {
      if (!frameCells) return;
      const z = frameCells.size;
      [...group(0), ...group(1)].forEach((p, i) => {
        const c = frameCells[i];
        if (c) KM.fit(p.el, { x: c.x - z / 2, y: c.y - z / 2, w: z, h: z });
      });
    }
    const pagePoint = (x, y) => { const b = scene.getBoundingClientRect(); return { x: b.left + x, y: b.top + y }; };
    return {
      place, set, check, toFrame, counts,
      // The smallest piece a mat and tray would give, before placing them (to choose between layouts).
      fits(m, t) {
        const { s: z } = matFit(m), one = z * (toys ? scale : 1);
        return Math.min(one, ...(withTray ? kinds.map((_, k) => trayFit(t, k, one).z) : []));
      },
      groups: () => [group(0).map(p => p.el), group(1).map(p => p.el)],
      join() { joined = true; layout(); },
      part() { joined = false; layout(); },
      get joined() { return joined; },
      get size() { return size(); },
      get onFrame() { return !!frameCells; },
      clear() {
        joined = false; frameCells = null;
        pieces.forEach(p => { p.group = null; p.fixed = false; p.el.classList.remove('fixed', 'on-frame'); });
        KM.clearReveal(scene);
        layout();
      },
      relayout() { layout(); layoutFrame(); },
      trayPoint(key) {
        const p = pieces.find(q => q.group === null && (toys ? q.id === key || key === undefined : q.tone === (key || 'maple')));
        if (!p) return null;
        const b = p.el.getBoundingClientRect();
        return { x: b.left + b.width / 2, y: b.top + b.height / 2 };
      },
      matPoint(side, fy = 0.5) { return pagePoint(mat.x + mat.w * (side ? 0.78 : 0.22), mat.y + mat.h * fy); },
      piecePoint(g, k = 0) { const p = group(g)[k]; if (!p) return null; const b = p.el.getBoundingClientRect(); return { x: b.left + b.width / 2, y: b.top + b.height / 2 }; },
      destroy() { pieces.forEach(p => p.el.remove()); bed.remove(); gapLine.remove(); },
    };
  };

  // --- The helper ten-frame with a pile of each color ---
  // A larger ring around everything a Check ringed in parts, with the total below it (as joinGroups does).
  // KM.ringAll(scene, layer, els, n, kit, { size }) adds to a reveal layer from KM.reveal; els are elements
  // (or a box { x, y, w, h } in scene pixels). Returns the ring.
  KM.ringAll = function ringAll(scene, layer, els, n, kit, { size = 54, corner = false } = {}) {
    const sb = scene.getBoundingClientRect();
    let box = els;
    if (Array.isArray(els)) {
      const r = els.map(e => e.getBoundingClientRect());
      if (!r.length) return null;
      const x = Math.min(...r.map(q => q.left)) - sb.left, y = Math.min(...r.map(q => q.top)) - sb.top;
      box = { x, y, w: Math.max(...r.map(q => q.right)) - sb.left - x, h: Math.max(...r.map(q => q.bottom)) - sb.top - y };
    }
    const pad = Math.max(16, Math.min(box.w, box.h) * 0.22);
    const ring = document.createElement('div');
    ring.className = 'reveal-ring tone-0 join-all';
    Object.assign(ring.style, { left: box.x - pad + 'px', top: box.y - pad + 'px', width: box.w + pad * 2 + 'px', height: box.h + pad * 2 + 'px' });
    layer.append(ring);
    if (n === null || n === undefined) { kit?.sound.tap(); return ring; }
    const z = Math.max(38, Math.min(66, size));
    const b = document.createElement('div');
    b.className = 'reveal-num join-total';
    b.textContent = n;
    b.style.setProperty('--size', z + 'px');
    const below = box.y + box.h + pad + z + 4 < sb.height;
    // corner: on the ring's lower right corner, clear of the groups' own numbers below them.
    const left = corner ? box.x + box.w + pad - z * 0.7 : box.x + box.w / 2 - z / 2;
    const top = corner ? Math.min(sb.height - z, box.y + box.h + pad - z * 0.3) : below ? box.y + box.h + pad + 4 : Math.max(0, box.y - pad - z - 4);
    Object.assign(b.style, { left: Math.max(0, Math.min(sb.width - z, left)) + 'px', top: top + 'px' });
    layer.append(b);
    kit?.sound.tap();
    return ring;
  };

  KM.blockFrame = function blockFrame(scene, kit, { className = '', label = 'helper ten-frame' } = {}) {
    const el = document.createElement('div');
    el.className = `block-frame ${className}`.trim();
    el.setAttribute('role', 'group');
    el.setAttribute('aria-label', label);
    const frame = KM.tenFrame('bf-frame');
    const piles = ['maple', 'walnut'].map(tone => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = `bf-pile ${tone}`;
      b.dataset.tone = tone;
      b.setAttribute('aria-label', `a pile of ${tone} blocks`);
      b.innerHTML = [0, 1, 2].map(i => `<span class="block ${tone} bf-stack" style="--i:${i}"></span>`).join('');
      b.addEventListener('click', () => add(tone));
      return b;
    });
    el.append(piles[0], frame, piles[1]);
    scene.append(el);
    const cells = () => [...frame.querySelectorAll('.cell')];
    const blocks = () => cells().map(c => c.querySelector('.block')).filter(Boolean);
    function add(tone) {
      kit.sound.unlock();
      KM.clearReveal(scene);
      const free = cells().find(c => !c.querySelector('.block'));
      if (!free) return;
      free.append(KM.block(tone));
      kit.sound.tap();
      kit.log({ event: 'helper-block', tone, n: blocks().length });
    }
    frame.addEventListener('click', event => {
      const hit = event.target.closest('.block');
      if (!hit) return;
      kit.sound.unlock();
      const tones = blocks().filter(b => b !== hit).map(b => b.dataset.tone);
      set(0, 0, tones);
      kit.sound.tap();
      kit.log({ event: 'helper-back', n: blocks().length });
    });
    function set(a, b, list) {
      const tones = list || [...Array(a).fill('maple'), ...Array(b).fill('walnut')];
      cells().forEach((c, i) => { c.replaceChildren(); if (tones[i]) c.append(KM.block(tones[i])); });
    }
    function place(box) {
      const cell = Math.max(16, Math.min(box.w / 13.4, box.h / 1.3, 70));
      frame.style.setProperty('--cell', cell + 'px');
      el.style.setProperty('--cell', cell + 'px');
      const w = cell * 13.4, h = cell * 1.3;
      const out = { x: box.x + (box.w - w) / 2, y: box.y + (box.h - h) / 2, w, h };
      KM.fit(el, out);
      return out;
    }
    return {
      el, frame, place, set: (a, b) => set(a, b), add,
      clear() { set(0, 0); },
      count: () => blocks().length,
      blocks,
      pilePoint(tone) { const b = piles[tone === 'walnut' ? 1 : 0].getBoundingClientRect(); return { x: b.left + b.width / 2, y: b.top + b.height / 2 }; },
    };
  };
})();

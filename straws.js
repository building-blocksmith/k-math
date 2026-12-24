/* Straws on a felt mat (6.1b, 6.2b, 6.3b, 6.4b), for building shapes from sides and angles.

   KM.straws(stage, kit, { shows, show, rightMarks, ticks, corner, rounds }) puts a green felt mat and a cup
   of 15 whole straws on the screen. Lengths are in straws (a whole straw is 1).
     shows      { id: { straws: [[x1, y1, x2, y2], ...] | (round) => straws, groups: true, odd } }, the
                ready-made shapes for each Show choice. With groups, each preset shape is one group: a tap
                slides the whole shape aside (the odd-one step), and the straws stay put otherwise.
     rightMarks Check also marks each right angle (within 5°) with a small square.
     ticks      Check also ticks each side of a four-sided shape whose sides are all the same (within 5%).
     A Show with free: true starts from her own straws, kept for the session (KM.strawsKept) until Again.
     corner     the Paper corner action (KM.paperCorner): it fits the angle where two straws meet.
   Handling: drag a straw by its middle to move it, or near an end to swing it around its other end. An end
   that comes near another straw's end settles onto it. A tap selects a straw; Cut halves it. Drag from the
   cup for a new straw.
   Shapes: straws whose ends meet all the way around make a closed shape; straws end to end in a straight
   line are one side. Check rings each closed shape, dots its angles and shows how many sides; Count with me
   lights the sides of a shape one by one, starting from a dotted corner.
   The handle offers shapes() (each with sides, angles and side lengths) and straws for the test. */
(() => {
  const SVGNS = KM.SVG;
  const WORLD = { w: 4.8, h: 3.1 };
  const U = 100; // svg units per straw
  const SNAP = 0.14;
  const el = (name, attrs = {}, parent) => {
    const node = document.createElementNS(SVGNS, name);
    Object.entries(attrs).forEach(([k, v]) => node.setAttribute(k, v));
    parent?.append(node);
    return node;
  };
  const dist = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]);

  // Ready-made shapes: a closed path of side lengths and turns, laid out from a start point.
  // sides: [[length, pieces?], ...] going around; each side may be made of several straws end to end.
  KM.strawShape = function strawShape(cx, cy, points, pieces = null) {
    // points: the corners, relative to the shape's center; pieces[i]: the lengths that make side i.
    const straws = [];
    points.forEach((p, i) => {
      const q = points[(i + 1) % points.length];
      const len = dist(p, q);
      const parts = pieces?.[i] || [len];
      let at = 0;
      parts.forEach(part => {
        const t0 = at / len, t1 = (at + part) / len;
        straws.push([cx + p[0] + (q[0] - p[0]) * t0, cy + p[1] + (q[1] - p[1]) * t0, cx + p[0] + (q[0] - p[0]) * t1, cy + p[1] + (q[1] - p[1]) * t1]);
        at += part;
      });
    });
    return straws;
  };
  const S3 = Math.sqrt(3) / 2;
  KM.strawShapes = {
    triangle: (cx, cy, s = 1) => KM.strawShape(cx, cy, [[0, -S3 * s * 2 / 3], [s / 2, S3 * s / 3], [-s / 2, S3 * s / 3]]),
    hexagon: (cx, cy, s = 1) => KM.strawShape(cx, cy, Array.from({ length: 6 }, (_, i) => [s * Math.cos(Math.PI / 3 * i + Math.PI), s * Math.sin(Math.PI / 3 * i + Math.PI)])),
    rect: (cx, cy, w, h, pieces) => KM.strawShape(cx, cy, [[-w / 2, -h / 2], [w / 2, -h / 2], [w / 2, h / 2], [-w / 2, h / 2]], pieces),
  };

  KM.straws = function straws(stage, kit, { shows, show: first, rightMarks = false, ticks = false, corner = false }) {
    const scene = KM.makeScene(stage, 'straws');
    const felt = KM.surface(scene, 'straw-felt');
    const svg = el('svg', { class: 'straw-mat', viewBox: `0 0 ${WORLD.w * U} ${WORLD.h * U}`, role: 'img', 'aria-label': 'straws on a felt mat' });
    scene.append(svg);
    const strawLayer = el('g', { class: 'straw-layer' }, svg);
    const marks = el('g', { class: 'straw-marks' }, svg);
    const lights = el('g', { class: 'straw-lights' }, svg);
    const cup = document.createElement('div');
    cup.className = 'straw-cup';
    cup.setAttribute('role', 'button');
    cup.setAttribute('aria-label', 'cup of straws');
    scene.append(cup);
    const count = KM.countButton();
    const check = KM.checkButton();
    const row = KM.buttonRow(scene, [count, check]);
    const paperCorner = corner ? KM.paperCorner(scene, kit, { fit: point => fitCorner(point) }) : null;
    let view = first || Object.keys(shows)[0];
    let round = 0;
    let list = [];
    let nextId = 1;
    let selected = null;
    let inCup = 15;
    let scale = 100; // pixels per straw
    let mat = { x: 0, y: 0, w: 100, h: 100 };

    function drawCup() {
      const shown = Math.min(inCup, 9);
      cup.innerHTML = `<svg viewBox="0 0 120 200" aria-hidden="true">
        ${Array.from({ length: shown }, (_, i) => `<g transform="rotate(${(i - (shown - 1) / 2) * 5} 60 190)"><line x1="60" y1="190" x2="60" y2="14" stroke="#b9c6cf" stroke-width="11" stroke-linecap="round"/>
          <line x1="60" y1="190" x2="60" y2="14" stroke="#f4f1ea" stroke-width="8" stroke-linecap="round"/>
          <line x1="60" y1="186" x2="60" y2="16" stroke="#7fa3b8" stroke-width="8" stroke-dasharray="5 13" stroke-opacity="0.55"/></g>`).join('')}
        <path d="M22 96 L98 96 L90 194 L30 194 Z" fill="#c9a77f" stroke="#8a6a4a" stroke-width="3"/>
        <path d="M24 112 L96 112" stroke="#8a6a4a" stroke-width="2" stroke-opacity="0.4"/>
        <ellipse cx="60" cy="96" rx="38" ry="7" fill="#8a6a4a" fill-opacity="0.5"/></svg>`;
      cup.classList.toggle('empty', inCup <= 0);
    }

    function add([x1, y1, x2, y2], group = null) {
      const straw = { id: nextId++, a: [x1, y1], b: [x2, y2], group };
      straw.len = dist(straw.a, straw.b);
      straw.g = el('g', { class: 'straw', 'data-id': straw.id }, strawLayer);
      list.push(straw);
      render(straw);
      return straw;
    }
    function render(straw) {
      const [x1, y1] = straw.a.map(v => v * U), [x2, y2] = straw.b.map(v => v * U);
      straw.g.innerHTML = `<line class="straw-edge" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}"/>
        <line class="straw-body" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}"/>
        <line class="straw-stripe" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}"/>`;
      straw.g.classList.toggle('selected', straw === selected);
    }
    function remove(straw) { straw.g.remove(); list = list.filter(s => s !== straw); }

    // Her straws in Free stay for the session across the straw parts, as the Guide saves the straws.
    const kept = KM.strawsKept || (KM.strawsKept = { straws: [], inCup: 15 });
    function keep() {
      if (shows[view].free) Object.assign(kept, { straws: list.map(s => [...s.a, ...s.b]), inCup });
    }
    function build(fresh = false) {
      list.slice().forEach(remove);
      selected = null;
      if (fresh && shows[view].free) Object.assign(kept, { straws: [], inCup: 15 });
      inCup = shows[view].free ? kept.inCup : 15;
      drawCup();
      clearMarks();
      const preset = shows[view];
      if (preset.free) kept.straws.forEach(s => add(s));
      const groups = typeof preset.straws === 'function' ? preset.straws(round) : preset.straws;
      // A preset is a list of shapes, each a list of straws.
      groups.forEach((shape, i) => shape.forEach(s => add(s, preset.groups ? i : null)));
      paperCorner?.reset();
      scene.dataset.view = view;
      kit.log({ event: 'straws', view, round, straws: list.length });
    }
    function clearMarks() { marks.replaceChildren(); lights.replaceChildren(); KM.clearReveal(scene); }

    function layout() {
      const W = scene.clientWidth, H = scene.clientHeight - row.offsetHeight - 14;
      if (!W) return;
      const wide = W / H > 1.15;
      const cupBox = wide ? { w: Math.min(110, W * 0.14), h: Math.min(180, H * 0.4) } : { w: Math.min(90, W * 0.18), h: Math.min(150, H * 0.2) };
      // The cup stands at the lower left, leaving the lower right for the paper corner.
      const room = wide ? { x: cupBox.w + 16, y: 0, w: W - cupBox.w - 16, h: H } : { x: 0, y: 0, w: W, h: H - cupBox.h - 12 };
      scale = Math.min(room.w / WORLD.w, room.h / WORLD.h);
      mat = { x: room.x + (room.w - WORLD.w * scale) / 2, y: room.y + (room.h - WORLD.h * scale) / 2, w: WORLD.w * scale, h: WORLD.h * scale };
      KM.fit(felt, mat);
      KM.fit(svg, mat);
      KM.fit(cup, wide ? { x: 0, y: H - cupBox.h - 6, w: cupBox.w, h: cupBox.h } : { x: 8, y: H - cupBox.h, w: cupBox.w, h: cupBox.h });
      paperCorner?.layout(scale / 110);
    }

    // --- Moving, swinging and settling ---
    const toWorld = event => {
      const p = new DOMPoint(event.clientX, event.clientY).matrixTransform(svg.getScreenCTM().inverse());
      return [p.x / U, p.y / U];
    };
    function nearest(p) {
      let best = null;
      list.forEach(s => {
        const dx = s.b[0] - s.a[0], dy = s.b[1] - s.a[1];
        const t = Math.max(0, Math.min(1, ((p[0] - s.a[0]) * dx + (p[1] - s.a[1]) * dy) / (dx * dx + dy * dy || 1)));
        const d = dist(p, [s.a[0] + dx * t, s.a[1] + dy * t]);
        if (!best || d < best.d) best = { s, d, t };
      });
      return best && best.d < 0.06 + 22 / scale ? best : null;
    }
    // Settle the moved straw's ends onto other straws' ends nearby.
    function settle(straw, mode) {
      const others = list.filter(s => s !== straw).flatMap(s => [s.a, s.b]);
      const near = end => others.map(o => ({ o, d: dist(end, o) })).sort((x, y) => x.d - y.d)[0];
      if (mode === 'move') {
        const best = [straw.a, straw.b].map((end, i) => ({ i, ...(near(end) || { d: Infinity }) })).sort((x, y) => x.d - y.d)[0];
        if (best && best.d < SNAP) {
          const end = best.i ? straw.b : straw.a;
          const dx = best.o[0] - end[0], dy = best.o[1] - end[1];
          straw.a = [straw.a[0] + dx, straw.a[1] + dy];
          straw.b = [straw.b[0] + dx, straw.b[1] + dy];
          kit.log({ event: 'straw-settled', id: straw.id });
        }
      } else {
        const free = mode === 'swingA' ? 'a' : 'b', pivot = free === 'a' ? straw.b : straw.a;
        const hit = near(straw[free]);
        if (hit && hit.d < SNAP) {
          const ang = Math.atan2(hit.o[1] - pivot[1], hit.o[0] - pivot[0]);
          // If the other end is about a straw away, the end lands on it exactly.
          straw[free] = Math.abs(dist(pivot, hit.o) - straw.len) < SNAP ? hit.o.slice() : [pivot[0] + Math.cos(ang) * straw.len, pivot[1] + Math.sin(ang) * straw.len];
          kit.log({ event: 'straw-settled', id: straw.id });
        }
      }
      const clamp = (v, max) => Math.min(max, Math.max(0, v));
      const off = [Math.min(0, ...[straw.a, straw.b].map(p => p[0])) , Math.min(0, ...[straw.a, straw.b].map(p => p[1]))];
      const over = [Math.max(WORLD.w, ...[straw.a, straw.b].map(p => p[0])) - WORLD.w, Math.max(WORLD.h, ...[straw.a, straw.b].map(p => p[1])) - WORLD.h];
      const shift = [-off[0] - over[0], -off[1] - over[1]];
      if (shift[0] || shift[1]) {
        straw.a = [clamp(straw.a[0] + shift[0], WORLD.w), clamp(straw.a[1] + shift[1], WORLD.h)];
        straw.b = [clamp(straw.b[0] + shift[0], WORLD.w), clamp(straw.b[1] + shift[1], WORLD.h)];
      }
      render(straw);
    }

    let drag = null;
    svg.addEventListener('pointerdown', event => {
      if (drag) return;
      kit.sound.unlock();
      const p = toWorld(event);
      const hit = nearest(p);
      if (!hit) { select(null); return; }
      event.preventDefault();
      clearMarks();
      try { svg.setPointerCapture(event.pointerId); } catch { /* Synthetic pointers. */ }
      const straw = hit.s;
      const preset = straw.group !== null && shows[view].groups;
      const mode = preset ? 'group' : hit.t < 0.25 ? 'swingA' : hit.t > 0.75 ? 'swingB' : 'move';
      drag = { id: event.pointerId, straw, mode, start: p, a: straw.a.slice(), b: straw.b.slice(), moved: false };
      straw.g.classList.add('lifted');
    });
    svg.addEventListener('pointermove', event => {
      if (!drag || event.pointerId !== drag.id) return;
      const p = toWorld(event);
      if (dist(p, drag.start) * scale > 6) drag.moved = true;
      if (!drag.moved || drag.mode === 'group') return;
      const s = drag.straw;
      if (drag.mode === 'move') {
        const dx = p[0] - drag.start[0], dy = p[1] - drag.start[1];
        s.a = [drag.a[0] + dx, drag.a[1] + dy];
        s.b = [drag.b[0] + dx, drag.b[1] + dy];
      } else {
        const pivot = drag.mode === 'swingA' ? s.b : s.a;
        const ang = Math.atan2(p[1] - pivot[1], p[0] - pivot[0]);
        const end = [pivot[0] + Math.cos(ang) * s.len, pivot[1] + Math.sin(ang) * s.len];
        if (drag.mode === 'swingA') s.a = end; else s.b = end;
      }
      render(s);
    });
    const up = event => {
      if (!drag || event.pointerId !== drag.id) return;
      const { straw, mode, moved } = drag;
      drag = null;
      straw.g.classList.remove('lifted');
      if (mode === 'group') { slideGroup(straw.group); return; }
      if (!moved) { select(straw === selected ? null : straw); return; }
      settle(straw, mode);
      kit.sound.tap();
      keep();
      kit.log({ event: mode === 'move' ? 'straw-moved' : 'straw-swung', id: straw.id, a: straw.a.map(v => +v.toFixed(3)), b: straw.b.map(v => +v.toFixed(3)) });
    };
    svg.addEventListener('pointerup', up);
    svg.addEventListener('pointercancel', up);

    function select(straw) {
      selected = straw;
      list.forEach(s => s.g.classList.toggle('selected', s === selected));
      if (straw) kit.log({ event: 'straw-selected', id: straw.id, len: +straw.len.toFixed(3) });
    }
    // The odd-one step: a tap slides a whole preset shape a little aside, and a second tap brings it back.
    function slideGroup(group) {
      const members = list.filter(s => s.group === group);
      const apart = !members[0].apart;
      const dy = apart ? 0.42 : -0.42;
      members.forEach(s => { s.apart = apart; s.a = [s.a[0], s.a[1] + dy]; s.b = [s.b[0], s.b[1] + dy]; render(s); s.g.classList.toggle('apart', apart); });
      kit.sound.tap();
      kit.log({ event: apart ? 'apart' : 'back', group, odd: group === shows[view].odd });
    }

    // A new straw from the cup, carried to wherever she lets go.
    cup.addEventListener('pointerdown', event => {
      if (inCup <= 0 || drag) return;
      event.preventDefault();
      kit.sound.unlock();
      clearMarks();
      inCup -= 1;
      drawCup();
      const p = toWorld(event);
      const straw = add([p[0] - 0.5, p[1], p[0] + 0.5, p[1]]);
      try { svg.setPointerCapture(event.pointerId); } catch { /* Synthetic pointers. */ }
      drag = { id: event.pointerId, straw, mode: 'move', start: p, a: straw.a.slice(), b: straw.b.slice(), moved: true };
      straw.g.classList.add('lifted');
      kit.log({ event: 'straw-from-cup', left: inCup });
    });

    function cut() {
      if (!selected) return;
      const s = selected;
      const mid = [(s.a[0] + s.b[0]) / 2, (s.a[1] + s.b[1]) / 2];
      const ux = (s.b[0] - s.a[0]) / s.len, uy = (s.b[1] - s.a[1]) / s.len;
      const gap = 0.05;
      remove(s);
      const one = add([s.a[0], s.a[1], mid[0] - ux * gap, mid[1] - uy * gap], s.group);
      add([mid[0] + ux * gap, mid[1] + uy * gap, s.b[0], s.b[1]], s.group);
      select(one);
      kit.sound.tap();
      keep();
      kit.log({ event: 'cut', len: +s.len.toFixed(3) });
    }

    // --- Shapes: straws whose ends meet all the way around ---
    function shapesNow() {
      const nodes = [];
      const nodeOf = p => {
        let n = nodes.find(q => dist(q.p, p) < 0.07);
        if (!n) { n = { p: p.slice(), edges: [] }; nodes.push(n); }
        return n;
      };
      const edges = list.map(s => ({ s, u: nodeOf(s.a), v: nodeOf(s.b) }));
      edges.forEach(e => { e.u.edges.push(e); e.v.edges.push(e); });
      const seen = new Set();
      const found = [];
      nodes.forEach(start => {
        if (seen.has(start)) return;
        // The connected group of this node.
        const group = [], stack = [start];
        seen.add(start);
        while (stack.length) {
          const n = stack.pop();
          group.push(n);
          n.edges.forEach(e => [e.u, e.v].forEach(m => { if (!seen.has(m)) { seen.add(m); stack.push(m); } }));
        }
        if (group.length < 3 || group.some(n => n.edges.length !== 2)) return;
        // Walk around it.
        const ring = [];
        let at = start, came = null;
        do {
          ring.push(at.p);
          const e = at.edges.find(x => x !== came);
          came = e;
          at = e.u === at ? e.v : e.u;
        } while (at !== start && ring.length <= group.length);
        if (ring.length !== group.length) return;
        // Corners are where the direction turns; straws in a straight line make one side.
        const corners = ring.filter((p, i) => {
          const a = ring[(i + ring.length - 1) % ring.length], b = ring[(i + 1) % ring.length];
          const t1 = Math.atan2(p[1] - a[1], p[0] - a[0]), t2 = Math.atan2(b[1] - p[1], b[0] - p[0]);
          const turn = Math.abs(((t2 - t1 + 3 * Math.PI) % (2 * Math.PI)) - Math.PI);
          return turn > 0.14;
        });
        if (corners.length < 3) return;
        const sides = corners.map((c, i) => dist(c, corners[(i + 1) % corners.length]));
        const angles = corners.map((c, i) => {
          const a = corners[(i + corners.length - 1) % corners.length], b = corners[(i + 1) % corners.length];
          const v1 = [a[0] - c[0], a[1] - c[1]], v2 = [b[0] - c[0], b[1] - c[1]];
          return Math.acos(Math.max(-1, Math.min(1, (v1[0] * v2[0] + v1[1] * v2[1]) / (Math.hypot(...v1) * Math.hypot(...v2))))) * 180 / Math.PI;
        });
        found.push({ corners, sides, angles, points: ring });
      });
      return found;
    }
    const toScene = p => ({ x: mat.x + p[0] * scale, y: mat.y + p[1] * scale });

    check.addEventListener('click', () => {
      kit.sound.unlock();
      clearMarks();
      const shapes = shapesNow();
      shapes.forEach(shape => {
        const cx = shape.corners.reduce((s, c) => s + c[0], 0) / shape.corners.length, cy = shape.corners.reduce((s, c) => s + c[1], 0) / shape.corners.length;
        shape.corners.forEach((c, i) => {
          // A dot just inside each angle.
          const k = 0.11 / Math.max(0.2, dist(c, [cx, cy]));
          el('circle', { class: 'angle-dot', cx: (c[0] + (cx - c[0]) * k) * U, cy: (c[1] + (cy - c[1]) * k) * U, r: 5 }, marks);
          if (rightMarks && Math.abs(shape.angles[i] - 90) < 5) {
            const a = shape.corners[(i + shape.corners.length - 1) % shape.corners.length], b = shape.corners[(i + 1) % shape.corners.length];
            const ua = [(a[0] - c[0]) / dist(a, c), (a[1] - c[1]) / dist(a, c)], ub = [(b[0] - c[0]) / dist(b, c), (b[1] - c[1]) / dist(b, c)];
            const m = Math.min(0.13, Math.min(dist(a, c), dist(b, c)) * 0.3);
            const p1 = [c[0] + ua[0] * m, c[1] + ua[1] * m], p2 = [c[0] + (ua[0] + ub[0]) * m, c[1] + (ua[1] + ub[1]) * m], p3 = [c[0] + ub[0] * m, c[1] + ub[1] * m];
            el('path', { class: 'right-mark', d: `M${p1[0] * U} ${p1[1] * U} L${p2[0] * U} ${p2[1] * U} L${p3[0] * U} ${p3[1] * U}` }, marks);
          }
        });
        const equal = shape.sides.length === 4 && Math.max(...shape.sides) / Math.min(...shape.sides) < 1.05;
        if (ticks && equal) {
          shape.corners.forEach((c, i) => {
            const d = shape.corners[(i + 1) % shape.corners.length];
            const mid = [(c[0] + d[0]) / 2, (c[1] + d[1]) / 2], len = dist(c, d);
            const n = [-(d[1] - c[1]) / len * 0.07, (d[0] - c[0]) / len * 0.07];
            el('path', { class: 'side-tick', d: `M${(mid[0] - n[0]) * U} ${(mid[1] - n[1]) * U} L${(mid[0] + n[0]) * U} ${(mid[1] + n[1]) * U}` }, marks);
          });
        }
      });
      KM.reveal(scene, shapes.map((shape, i) => {
        const pts = shape.points.map(toScene);
        const xs = pts.map(p => p.x), ys = pts.map(p => p.y);
        return { box: { x: Math.min(...xs), y: Math.min(...ys), w: Math.max(...xs) - Math.min(...xs), h: Math.max(...ys) - Math.min(...ys) }, n: shape.corners.length, tone: i % 2 };
      }), kit);
      kit.sound.tap();
      kit.log({ event: 'straw-check', shapes: shapes.map(s => ({ sides: s.corners.length, right: s.angles.filter(a => Math.abs(a - 90) < 5).length,
        equal: s.sides.length === 4 && Math.max(...s.sides) / Math.min(...s.sides) < 1.05 })) });
    });

    // Count with me: the sides of the first shape light one by one, from a dotted corner.
    count.addEventListener('click', async () => {
      kit.sound.unlock();
      clearMarks();
      const shape = shapesNow()[0];
      if (!shape) { kit.log({ event: 'count-none' }); return; }
      const start = shape.corners[0];
      el('circle', { class: 'start-corner', cx: start[0] * U, cy: start[1] * U, r: 9 }, lights);
      const sides = shape.corners.map((c, i) => {
        const d = shape.corners[(i + 1) % shape.corners.length];
        const path = el('path', { class: 'side-light', d: `M${c[0] * U} ${c[1] * U} L${d[0] * U} ${d[1] * U}`, 'aria-label': `side ${i + 1}` }, lights);
        return path;
      });
      await kit.countAlong(scene, sides);
    });

    // The paper corner fits where two straws meet.
    function fitCorner(point) {
      const p = [(point.x - mat.x) / scale, (point.y - mat.y) / scale];
      let best = null;
      list.forEach(s => [['a', 'b'], ['b', 'a']].forEach(([end, other]) => {
        const v = s[end];
        const d = dist(v, p);
        if (d * scale > 60 || (best && d >= best.d)) return;
        const partner = list.find(t => t !== s && (dist(t.a, v) < 0.07 || dist(t.b, v) < 0.07));
        if (!partner) return;
        const far = dist(partner.a, v) < 0.07 ? partner.b : partner.a;
        best = { d, vertex: toScene(v), a: Math.atan2(s[other][1] - v[1], s[other][0] - v[0]), b: Math.atan2(far[1] - v[1], far[0] - v[0]) };
      }));
      return best;
    }

    const observer = KM.watchSize(scene, layout);
    layout();
    build();
    return {
      // Rounds only change a Show whose shapes come by round (6.3b's right angles); the others keep her work.
      setAmount(value) { round = value ?? 0; if (typeof shows[view].straws === 'function') build(); },
      again: () => build(true),
      setting(id, value) { if (id === 'show' && shows[value]) { view = value; round = 0; build(); } },
      action(id) {
        if (id === 'cut') cut();
        if (id === 'corner') paperCorner?.tear();
      },
      destroy() { kit.countAlong.cancel(); observer.disconnect(); scene.remove(); },
      shapes: shapesNow,
      get straws() { return list.map(s => ({ id: s.id, a: s.a.slice(), b: s.b.slice(), len: s.len, group: s.group })); },
      get view() { return view; },
      get selected() { return selected?.id ?? null; },
      get corner() { return paperCorner; },
      // For the test: where a world point is on the screen.
      screen(p) { const b = svg.getBoundingClientRect(); return { x: b.left + p[0] * scale, y: b.top + p[1] * scale }; },
    };
  };
})();

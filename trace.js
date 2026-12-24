/* Tracing and writing numbers: the one shared tool every workbook page uses.

   Numbers are drawn on three writing lines (solid top at y = 0, dashed middle at y = 50, solid bottom at
   y = 100), in the Guide's plain shapes and stroke order: an oval 0, a 1 that is a single line, the
   open-topped 4, a 4 and 5 that lift the pencil and go back to the top, and a 10 written 1 first, then 0.

   Each glyph is a list of strokes (the pencil lifts between strokes). Each stroke starts at a point and is
   made of segments; each segment can carry an arrow, numbered as in the Guide's stroke diagrams (n) or
   plain (n: 0). side puts the arrow to the left (-1) or right (1) of the line as it is drawn.

   Her line follows her finger or Pencil exactly. Nothing is snapped or finished for her, and nothing is
   marked wrong: a start far from the dot, or a first move the wrong way, makes the dot glow softly. */
const KMTrace = (() => {
  const SVG = 'http://www.w3.org/2000/svg';

  const glyphs = {
    0: { w: 60, strokes: [{ start: [30, 0], segs: [
      { d: 'C15.1 0 3 22.4 3 50 C3 77.6 15.1 100 30 100 C44.9 100 57 77.6 57 50 C57 22.4 44.9 0 30 0', n: 1, side: -1, at: 0.22 }] }] },
    1: { w: 40, strokes: [{ start: [20, 0], segs: [{ d: 'L20 100', n: 1, side: -1, at: 0.45 }] }] },
    2: { w: 62, strokes: [{ start: [6, 24], segs: [
      { d: 'C8 9 19 0 31 0 C45 0 55 10 55 24 C55 37 47 47 37 57 L4 100', n: 1, side: 1, at: 0.3 },
      { d: 'L58 100', n: 2, side: 1, at: 0.5 }] }] },
    3: { w: 62, strokes: [{ start: [7, 15], segs: [
      { d: 'C12 5 21 0 31 0 C45 0 54 10 54 24 C54 39 43 48 28 48', n: 1, side: 1, at: 0.45 },
      { d: 'C45 48 57 60 57 75 C57 90 45 100 30 100 C18 100 8 94 4 85', n: 2, side: 1, at: 0.35 }] }] },
    4: { w: 64, strokes: [
      { start: [9, 0], segs: [{ d: 'L9 60', n: 1, side: -1, at: 0.5 }, { d: 'L60 60', n: 2, side: 1, at: 0.55 }] },
      { start: [45, 0], segs: [{ d: 'L45 100', n: 3, side: 1, at: 0.22 }] }] },
    5: { w: 62, strokes: [
      { start: [12, 0], segs: [
        { d: 'L10 44', n: 1, side: -1, at: 0.5 },
        { d: 'C18 38 26 36 33 36 C47 36 56 47 56 66 C56 86 45 100 29 100 C18 100 9 95 5 87', n: 2, side: 1, at: 0.35 }] },
      { start: [12, 0], segs: [{ d: 'L54 0', n: 3, side: -1, at: 0.55 }] }] },
    6: { w: 62, strokes: [{ start: [50, 2], segs: [
      { d: 'C40 -1 32 2 25 10 C13 25 6 44 6 66', n: 1, side: -1, at: 0.5 },
      { d: 'C6 87 16 100 31 100 C46 100 56 89 56 75 C56 60 45 50 31 50 C19 50 9 58 7 68', n: 0, side: 1, at: 0.28 }] }] },
    7: { w: 62, strokes: [{ start: [5, 0], segs: [
      { d: 'L57 0', n: 1, side: -1, at: 0.5 },
      { d: 'L23 100', n: 0, side: 1, at: 0.45 }] }] },
    8: { w: 62, strokes: [{ start: [51, 13], segs: [
      { d: 'C46 4 39 0 30 0 C18 0 9 7 9 19 C9 31 19 38 30 45', n: 1, side: -1, at: 0.4 },
      { d: 'C44 53 56 62 56 76 C56 91 44 100 30 100 C16 100 4 91 4 76 C4 62 16 53 30 45 C38 38 48 29 51 16', n: 0, side: 1, at: 0.2 }] }] },
    9: { w: 62, strokes: [{ start: [53, 14], segs: [
      { d: 'C50 5 41 0 30 0 C17 0 7 10 7 23 C7 36 17 46 30 46 C43 46 53 37 53 23 L53 14', n: 1, side: -1, at: 0.35 },
      { d: 'L53 100', n: 2, side: 1, at: 0.6 }] }] },
    10: { w: 98, strokes: [
      { start: [12, 0], segs: [{ d: 'L12 100', n: 1, side: -1, at: 0.45 }] },
      { start: [66, 0], segs: [
        { d: 'C51.1 0 39 22.4 39 50 C39 77.6 51.1 100 66 100 C80.9 100 93 77.6 93 50 C93 22.4 80.9 0 66 0', n: 2, side: -1, at: 0.22 }] }] },
    // The cents sign, traced with a finger in 2.3. It sits like a small letter: a c, then a line through it.
    '¢': { w: 56, strokes: [
      { start: [50, 32], segs: [{ d: 'C45 24 39 21 32 21 C19 21 9 33 9 51 C9 69 19 81 32 81 C39 81 45 78 50 70', n: 1, side: -1, at: 0.4 }] },
      { start: [31, 8], segs: [{ d: 'L31 94', n: 2, side: 1, at: 0.2 }] }] },
  };

  // The plus and equals signs (Unit 5), written as the adult writes them on an index card: + a line down,
  // then a line across through its middle; = the top line, then the bottom line, each left to right. They sit
  // on the dashed middle line. Never in a tracing row; Write, Faint number and her writing strip use them.
  glyphs['+'] = { w: 64, strokes: [
    { start: [32, 22], segs: [{ d: 'L32 78', n: 1, side: -1, at: 0.5 }] },
    { start: [6, 50], segs: [{ d: 'L58 50', n: 2, side: 1, at: 0.5 }] }] };
  glyphs['='] = { w: 64, strokes: [
    { start: [6, 36], segs: [{ d: 'L58 36', n: 1, side: -1, at: 0.5 }] },
    { start: [6, 64], segs: [{ d: 'L58 64', n: 2, side: 1, at: 0.5 }] }] };
  // The minus sign (Unit 8, from 23.2b): one short line across the middle, left to right.
  glyphs['\u2212'] = { w: 64, strokes: [
    { start: [8, 50], segs: [{ d: 'L56 50', n: 1, side: -1, at: 0.5 }] }] };

  glyphs[10].digitStarts = [0, 1];

  // Numbers past 10 are their digits side by side, written left to right, each from its own starting dot,
  // spaced as the 1 and 0 of 10 are. The glyphs use only absolute M, L and C commands, so a digit moves
  // across by adding to every x.
  const shiftD = (d, dx) => d.replace(/(-?[\d.]+) (-?[\d.]+)/g, (_, x, y) => `${+(+x + dx).toFixed(2)} ${y}`);
  const ink = d => d === '1' ? { left: 20, right: 20 } : { left: 3, right: glyphs[d].w - 3 };
  function compose(key) {
    const digits = String(key).split('');
    const strokes = [];
    const digitStarts = [];
    let edge = null;
    let last = null;
    digits.forEach(d => {
      const { left, right } = ink(d);
      const at = edge === null ? (d === '1' ? 12 : 3) : edge + (last === '1' || d === '1' ? 27 : 14);
      const dx = at - left;
      digitStarts.push(strokes.length);
      glyphs[d].strokes.forEach((stroke, k) => strokes.push({
        start: [stroke.start[0] + dx, stroke.start[1]],
        segs: stroke.segs.map(seg => ({ ...seg, d: shiftD(seg.d, dx) })),
        base: { key: d, index: k, dx },
      }));
      edge = right + dx;
      last = d;
    });
    // Arrows are numbered through the whole number, as the Guide numbers the 1 and 0 of 10.
    let count = 0;
    strokes.forEach(stroke => stroke.segs.forEach(seg => { if (seg.n) seg.n = ++count; }));
    return { w: edge + (last === '1' ? 12 : 3), strokes, digitStarts };
  }
  const glyphOf = key => glyphs[key] || (/^\d{2,}$/.test(String(key)) ? (glyphs[key] = compose(key)) : null);

  const strokeD = stroke => `M${stroke.start[0]} ${stroke.start[1]} ` + stroke.segs.map(seg => seg.d).join(' ');

  // A hidden SVG in which paths are measured.
  let ruler = null;
  function measure(d) {
    if (!ruler) {
      ruler = document.createElementNS(SVG, 'svg');
      ruler.setAttribute('aria-hidden', 'true');
      ruler.style.cssText = 'position:absolute;width:0;height:0;overflow:hidden;visibility:hidden';
      document.body.append(ruler);
    }
    const path = document.createElementNS(SVG, 'path');
    path.setAttribute('d', d);
    ruler.append(path);
    return path;
  }

  // Points along each stroke, every `step` units, and where each segment begins and ends along it.
  const geometryCache = {};
  // A digit of a number past 10 is its own digit moved across: its measurements are the digit's, moved by dx,
  // so each digit's paths are measured once (measuring is slow on an older iPad).
  function shifted(g, stroke, dx) {
    const sx = p => [p[0] + dx, p[1]];
    const path = {
      getTotalLength: () => g.length,
      getPointAtLength(at) { const p = g.path.getPointAtLength(at); return { x: p.x + dx, y: p.y }; },
    };
    return {
      path, length: g.length, points: g.points.map(sx), bounds: g.bounds, start: stroke.start, early: sx(g.early),
      arrows: g.arrows.map((a, i) => ({ ...a, n: stroke.segs[i].n, p0: sx(a.p0), p1: sx(a.p1), mid: sx(a.mid), path, base: a, dx })),
    };
  }
  function geometry(n) {
    if (geometryCache[n]) return geometryCache[n];
    const glyph = glyphOf(n);
    const strokes = glyph.strokes.map(stroke => {
      if (stroke.base) return shifted(geometry(stroke.base.key).strokes[stroke.base.index], stroke, stroke.base.dx);
      const path = measure(strokeD(stroke));
      const length = path.getTotalLength();
      const points = [];
      for (let s = 0; s <= length; s += 2.5) {
        const p = path.getPointAtLength(s);
        points.push([p.x, p.y]);
      }
      const bounds = [];
      let prefix = `M${stroke.start[0]} ${stroke.start[1]}`;
      let from = 0;
      stroke.segs.forEach(seg => {
        prefix += ' ' + seg.d;
        const partial = measure(prefix);
        const to = partial.getTotalLength();
        partial.remove();
        bounds.push([from, to]);
        from = to;
      });
      const arrows = stroke.segs.map((seg, i) => {
        const [a, b] = bounds[i];
        const at = a + (b - a) * (seg.at ?? 0.5);
        const span = Math.min(13, (b - a) * 0.3);
        const p0 = path.getPointAtLength(Math.max(a, at - span));
        const p1 = path.getPointAtLength(Math.min(b, at + span));
        const mid = path.getPointAtLength(at);
        return { n: seg.n, side: seg.side || 1, p0: [p0.x, p0.y], p1: [p1.x, p1.y], mid: [mid.x, mid.y], path, a: at - span, b: at + span };
      });
      const early = path.getPointAtLength(Math.min(10, length));
      return { path, length, points, bounds, arrows, start: stroke.start, early: [early.x, early.y] };
    });
    geometryCache[n] = { glyph, strokes };
    return geometryCache[n];
  }

  function el(name, attributes = {}, parent) {
    const node = document.createElementNS(SVG, name);
    Object.entries(attributes).forEach(([key, value]) => node.setAttribute(key, value));
    if (parent) parent.append(node);
    return node;
  }

  // An arrow drawn beside a stroke, following its curve, with its number in a small circle at its tail.
  // The arrow's line beside the stroke, worked out once per arrow (a moved digit's comes from its digit's).
  function arrowPoints(arrow) {
    if (arrow.pts) return arrow.pts;
    if (arrow.base) return (arrow.pts = arrowPoints(arrow.base).map(([x, y]) => [x + arrow.dx, y]));
    const { path, side } = arrow;
    const offset = 13;
    const pts = [];
    for (let s = arrow.a; s <= arrow.b + 0.01; s += (arrow.b - arrow.a) / 8) {
      const p = path.getPointAtLength(s);
      const q = path.getPointAtLength(Math.min(path.getTotalLength(), s + 0.5));
      const r = path.getPointAtLength(Math.max(0, s - 0.5));
      const tx = q.x - r.x, ty = q.y - r.y;
      const len = Math.hypot(tx, ty) || 1;
      // The normal to the drawing direction: side 1 is to the right of the way the pencil moves.
      pts.push([p.x - ty / len * offset * side, p.y + tx / len * offset * side]);
    }
    return (arrow.pts = pts);
  }
  function arrowSvg(arrow, group) {
    const pts = arrowPoints(arrow);
    const line = el('path', { d: 'M' + pts.map(p => p.map(v => v.toFixed(1)).join(' ')).join(' L'), class: 'arrow-line' }, group);
    const [ax, ay] = pts[pts.length - 1];
    const [bx, by] = pts[pts.length - 2];
    const angle = Math.atan2(ay - by, ax - bx);
    const head = 6;
    const left = [ax - head * Math.cos(angle - 0.5), ay - head * Math.sin(angle - 0.5)];
    const right = [ax - head * Math.cos(angle + 0.5), ay - head * Math.sin(angle + 0.5)];
    el('path', { d: `M${left.join(' ')} L${ax} ${ay} L${right.join(' ')}`, class: 'arrow-head' }, group);
    if (arrow.n) {
      const [tx, ty] = pts[0];
      const [ux, uy] = pts[1];
      const back = Math.atan2(ty - uy, tx - ux);
      const cx = tx + Math.cos(back) * 7, cy = ty + Math.sin(back) * 7;
      el('circle', { cx: cx.toFixed(1), cy: cy.toFixed(1), r: 6.2, class: 'arrow-badge' }, group);
      const label = el('text', { x: cx.toFixed(1), y: (cy + 3.6).toFixed(1), class: 'arrow-number' }, group);
      label.textContent = arrow.n;
    }
    return line;
  }

  // --- Ink: her own line, with a resting palm ignored while she uses the Pencil ---

  let lastPen = -Infinity;
  let penDown = false;
  document.addEventListener('pointerdown', event => {
    if (event.pointerType === 'pen') { penDown = true; lastPen = performance.now(); }
  }, true);
  document.addEventListener('pointermove', event => {
    if (event.pointerType === 'pen') lastPen = performance.now();
  }, true);
  const penUp = event => {
    if (event.pointerType === 'pen') { penDown = false; lastPen = performance.now(); }
  };
  document.addEventListener('pointerup', penUp, true);
  document.addEventListener('pointercancel', penUp, true);

  // A writing surface: an SVG she draws on. Points come in the SVG's own units.
  // handlers: start(point, event) → false to refuse; move(points); end(); cancel().
  function inkSurface(svg, kit, handlers) {
    let active = null;
    const toLocal = event => {
      const matrix = svg.getScreenCTM();
      if (!matrix) return null;
      const point = new DOMPoint(event.clientX, event.clientY).matrixTransform(matrix.inverse());
      return [Math.round(point.x * 10) / 10, Math.round(point.y * 10) / 10];
    };
    const palm = event => event.pointerType === 'touch'
      && (penDown || performance.now() - lastPen < 1500 || event.width > 46 || event.height > 46);
    function down(event) {
      if (palm(event)) { kit.log({ event: 'palm-ignored' }); return; }
      if (active !== null) {
        // A Pencil wins over a finger that started first (a palm landing just before the Pencil).
        if (event.pointerType === 'pen' && active.type === 'touch') {
          handlers.cancel?.();
          active = null;
          kit.log({ event: 'palm-ignored' });
        } else {
          return;
        }
      }
      const point = toLocal(event);
      if (!point || handlers.start(point, event) === false) return;
      event.preventDefault();
      active = { id: event.pointerId, type: event.pointerType };
      try { svg.setPointerCapture(event.pointerId); } catch { /* Synthetic pointers can't always be captured. */ }
    }
    function move(event) {
      if (!active || event.pointerId !== active.id) return;
      event.preventDefault();
      const events = event.getCoalescedEvents ? event.getCoalescedEvents() : [];
      const points = (events.length ? events : [event]).map(toLocal).filter(Boolean);
      handlers.move(points);
    }
    function up(event) {
      if (!active || event.pointerId !== active.id) return;
      active = null;
      handlers.end();
    }
    svg.addEventListener('pointerdown', down);
    svg.addEventListener('pointermove', move);
    svg.addEventListener('pointerup', up);
    svg.addEventListener('pointercancel', up);
    svg.addEventListener('touchstart', event => event.preventDefault(), { passive: false });
    return { get drawing() { return !!active; } };
  }

  const inkPath = points => 'M' + points.map(([x, y]) => `${x} ${y}`).join(' L');

  // Points closer together than `step`, so coverage can be measured along her line.
  function densify(points, step = 2.5) {
    const out = [];
    points.forEach((point, i) => {
      if (i) {
        const [px, py] = points[i - 1];
        const d = Math.hypot(point[0] - px, point[1] - py);
        for (let s = step; s < d; s += step) out.push([px + (point[0] - px) * s / d, py + (point[1] - py) * s / d]);
      }
      out.push(point);
    });
    return out;
  }

  function nearest(point, points) {
    let best = Infinity;
    for (const [x, y] of points) {
      const d = (x - point[0]) ** 2 + (y - point[1]) ** 2;
      if (d < best) best = d;
    }
    return Math.sqrt(best);
  }

  // --- One number to trace ---

  // options: { n, dots, arrows, kit, index, onInk }
  function cell(options) {
    const { n, kit } = options;
    const { glyph, strokes } = geometry(n);
    const wrap = document.createElement('div');
    wrap.className = 'trace-cell';
    wrap.dataset.n = n;
    const width = Math.max(glyph.w + 34, 72);
    const x0 = -(width - glyph.w) / 2;
    const svg = el('svg', { viewBox: `${x0} -26 ${width} 152`, class: 'trace-svg', role: 'img', 'aria-label': `the number ${n} to trace` });
    wrap.append(svg);
    const lines = el('g', { class: 'writing-lines' }, svg);
    el('line', { x1: x0, x2: x0 + width, y1: 0, y2: 0, class: 'line-solid' }, lines);
    el('line', { x1: x0, x2: x0 + width, y1: 50, y2: 50, class: 'line-dashed' }, lines);
    el('line', { x1: x0, x2: x0 + width, y1: 100, y2: 100, class: 'line-solid' }, lines);
    const gray = el('g', { class: 'glyph' }, svg);
    glyph.strokes.forEach(stroke => el('path', { d: strokeD(stroke) }, gray));
    const arrowGroup = el('g', { class: 'arrows' }, svg);
    strokes.forEach(stroke => stroke.arrows.forEach(arrow => arrowSvg(arrow, arrowGroup)));
    // A dot where the pencil starts: on each separate number (the 1 and the 0 of 10), not where a stroke restarts.
    const dotGroup = el('g', { class: 'dots' }, svg);
    const dotFor = [];
    strokes.forEach((stroke, i) => {
      const repeat = strokes.slice(0, i).some(other => Math.hypot(other.start[0] - stroke.start[0], other.start[1] - stroke.start[1]) < 4);
      const startsNumber = i === 0 || (glyph.digitStarts || []).includes(i);
      const dot = el('circle', { cx: stroke.start[0], cy: stroke.start[1], r: 5.2, class: 'start-dot' + (startsNumber ? '' : ' later') }, dotGroup);
      dot.dataset.stroke = i;
      dotFor[i] = repeat ? dotFor[strokes.findIndex(other => Math.hypot(other.start[0] - stroke.start[0], other.start[1] - stroke.start[1]) < 4)] : dot;
    });
    const demo = el('g', { class: 'demo' }, svg);
    const faint = el('g', { class: 'faint' }, svg);
    const ink = el('g', { class: 'ink' }, svg);

    const herStrokes = [];
    let current = null;
    let currentPath = null;
    let checkedStart = false;
    let showing = false;

    const samples = strokes.map(stroke => stroke.points);
    function strokeCoverage(i) {
      const mine = herStrokes.flatMap(s => densify(s));
      if (!mine.length) return 0;
      const pts = samples[i];
      return pts.filter(p => nearest(p, mine) <= 9).length / pts.length;
    }
    // The stroke she should draw next: the first one she hasn't mostly covered yet.
    const nextStroke = () => strokes.findIndex((_, i) => strokeCoverage(i) < 0.6);

    function glow(i) {
      const dot = dotFor[Math.max(0, i)];
      dot.classList.remove('glow');
      void dot.getBoundingClientRect();
      dot.classList.add('glow');
      clearTimeout(dot.kmGlow);
      // The glow stays while she is still drawing, and fades a little after she lifts.
      dot.kmGlow = setTimeout(function fade() {
        if (current) { dot.kmGlow = setTimeout(fade, 300); return; }
        dot.classList.remove('glow');
      }, 1800);
    }

    inkSurface(svg, kit, {
      start(point) {
        if (showing || wrap.classList.contains('model')) return false;
        current = [point];
        currentPath = el('path', { d: inkPath(current), class: 'pencil' }, ink);
        checkedStart = false;
        const expected = nextStroke();
        const target = strokes[expected === -1 ? 0 : expected];
        const off = Math.hypot(point[0] - target.start[0], point[1] - target.start[1]);
        options.onTouch?.();
        if (expected !== -1 && off > 16) {
          glow(expected);
          kit.log({ event: 'wrong-start', n, index: options.index, stroke: expected, off: Math.round(off) });
          checkedStart = true;
        }
        current.expected = expected;
        return true;
      },
      move(points) {
        if (!current) return;
        current.push(...points);
        currentPath.setAttribute('d', inkPath(current));
        // Once she has moved a little from the right start, check that she set off the right way.
        if (!checkedStart && current.expected !== -1) {
          const [sx, sy] = current[0];
          const [lx, ly] = current[current.length - 1];
          if (Math.hypot(lx - sx, ly - sy) > 9) {
            checkedStart = true;
            const target = strokes[current.expected];
            const want = [target.early[0] - target.start[0], target.early[1] - target.start[1]];
            const went = [lx - sx, ly - sy];
            const cos = (want[0] * went[0] + want[1] * went[1]) / (Math.hypot(...want) * Math.hypot(...went) || 1);
            if (cos < -0.2) {
              glow(current.expected);
              kit.log({ event: 'wrong-way', n, index: options.index, stroke: current.expected });
            }
          }
        }
      },
      end() {
        if (!current) return;
        // A glowing dot fades 1.8 s after she lifts.
        new Set(dotFor).forEach(dot => {
          if (!dot.classList.contains('glow')) return;
          clearTimeout(dot.kmGlow);
          dot.kmGlow = setTimeout(() => dot.classList.remove('glow'), 1800);
        });
        if (current.length === 1) {
          current.push([current[0][0] + 0.1, current[0][1] + 0.1]);
          currentPath.setAttribute('d', inkPath(current));
        }
        herStrokes.push(current.map(p => p.slice()));
        kit.log({ event: 'ink', n, index: options.index, points: current.length });
        current = null;
        currentPath = null;
        options.onInk?.();
      },
      cancel() {
        currentPath?.remove();
        current = null;
        currentPath = null;
      },
    });

    // The erase button under the number clears that number alone.
    const erase = document.createElement('button');
    erase.type = 'button';
    erase.className = 'erase-button';
    erase.setAttribute('aria-label', `Erase this ${n}`);
    erase.innerHTML = '<span class="eraser" aria-hidden="true"></span>';
    erase.addEventListener('click', () => {
      clear();
      kit.sound.tap();
      kit.log({ event: 'erase', n, index: options.index });
      options.onInk?.();
    });
    wrap.append(erase);

    function clear() {
      herStrokes.length = 0;
      ink.replaceChildren();
    }

    function setHelp({ dots, arrows }) {
      wrap.classList.toggle('no-dots', !dots);
      wrap.classList.toggle('no-arrows', !arrows);
    }
    setHelp({ dots: options.dots, arrows: options.arrows });

    // Show me: the number draws itself slowly along its path, stroke by stroke, lifting between strokes.
    let showRun = 0;
    async function showMe() {
      const run = ++showRun;
      showing = true;
      wrap.classList.add('showing');
      demo.replaceChildren();
      kit.log({ event: 'show-start', n, index: options.index });
      const speed = 70 * kit.drawPace();
      for (let i = 0; i < strokes.length; i += 1) {
        const stroke = strokes[i];
        const line = el('path', { d: strokeD(glyph.strokes[i]), class: 'demo-line' }, demo);
        line.style.strokeDasharray = `${stroke.length} ${stroke.length + 10}`;
        line.style.strokeDashoffset = stroke.length;
        const tip = el('circle', { r: 4.5, class: 'demo-tip', cx: stroke.start[0], cy: stroke.start[1] }, demo);
        kit.log({ event: 'show-stroke', n, index: options.index, stroke: i, start: stroke.start, length: Math.round(stroke.length) });
        const began = performance.now();
        const duration = stroke.length / speed * 1000;
        await new Promise(done => {
          const frame = now => {
            if (run !== showRun) return done();
            const t = Math.min(1, (now - began) / duration);
            const s = stroke.length * t;
            line.style.strokeDashoffset = stroke.length - s;
            const p = stroke.path.getPointAtLength(s);
            tip.setAttribute('cx', p.x);
            tip.setAttribute('cy', p.y);
            if (t < 1) requestAnimationFrame(frame); else done();
          };
          requestAnimationFrame(frame);
        });
        tip.remove();
        if (run !== showRun) return;
        kit.log({ event: 'show-stroke-end', n, index: options.index, stroke: i });
        // The pencil lifts before the next stroke.
        if (i < strokes.length - 1) await new Promise(done => setTimeout(done, 450 / kit.drawPace()));
      }
      if (run !== showRun) return;
      kit.log({ event: 'show-end', n, index: options.index });
      await new Promise(done => setTimeout(done, 900 / kit.drawPace()));
      if (run !== showRun) return;
      demo.classList.add('fading');
      await new Promise(done => setTimeout(done, 700 / kit.drawPace()));
      if (run !== showRun) return;
      demo.replaceChildren();
      demo.classList.remove('fading');
      showing = false;
      wrap.classList.remove('showing');
    }
    function stopShow() {
      showRun += 1;
      demo.replaceChildren();
      demo.classList.remove('fading');
      showing = false;
      wrap.classList.remove('showing');
    }

    // A copy of the cell for the model row on the practice half: her line on the gray number, not for drawing.
    function model() {
      const copy = svg.cloneNode(true);
      copy.removeAttribute('role');
      copy.setAttribute('aria-hidden', 'true');
      copy.querySelectorAll('.demo, .faint').forEach(node => node.replaceChildren());
      return copy;
    }

    return {
      el: wrap, svg, n, strokes: herStrokes, clear, setHelp, showMe, stopShow, model,
      coverage: () => {
        const total = strokes.reduce((sum, s) => sum + s.points.length, 0);
        return strokes.reduce((sum, _, i) => sum + strokeCoverage(i) * samples[i].length, 0) / total;
      },
      strokeCoverage,
      get showing() { return showing; },
      // For the browser test: points along the number's strokes, in page coordinates.
      pagePoints(step = 6) {
        const matrix = svg.getScreenCTM();
        return strokes.map(stroke => {
          const out = [];
          for (let s = 0; s <= stroke.length; s += step) {
            const p = stroke.path.getPointAtLength(s);
            const q = new DOMPoint(p.x, p.y).matrixTransform(matrix);
            out.push({ x: q.x, y: q.y });
          }
          const end = stroke.path.getPointAtLength(stroke.length);
          const q = new DOMPoint(end.x, end.y).matrixTransform(matrix);
          out.push({ x: q.x, y: q.y });
          return out;
        });
      },
    };
  }

  // A faint number drawn into a writing box for her to trace over (2.4 on, where the Guide suggests it).
  function faintGlyph(group, n, box) {
    group.replaceChildren();
    if (n === null || n === undefined) return;
    const { glyph } = geometry(n);
    const scale = box.h / 152;
    const g = el('g', { class: 'faint-glyph', transform: `translate(${box.x + box.w / 2 - glyph.w * scale / 2} ${box.y + 26 * scale}) scale(${scale})` }, group);
    glyph.strokes.forEach(stroke => el('path', { d: strokeD(stroke) }, g));
  }

  // Writing lines drawn into a box of a larger sheet, in the sheet's units.
  function writingLines(group, box) {
    const scale = box.h / 152;
    const y = v => box.y + (26 + v) * scale;
    el('line', { x1: box.x, x2: box.x + box.w, y1: y(0), y2: y(0), class: 'line-solid' }, group);
    el('line', { x1: box.x, x2: box.x + box.w, y1: y(50), y2: y(50), class: 'line-dashed' }, group);
    el('line', { x1: box.x, x2: box.x + box.w, y1: y(100), y2: y(100), class: 'line-solid' }, group);
  }

  // A number written stroke by stroke onto a card or paper by the adult's button (3.4a, 4.3a, 2.3b).
  async function writeInto(group, n, box, kit, { className = 'written' } = {}) {
    group.replaceChildren();
    // A whole number is one composed glyph (12 is the 1, then the 2); anything else goes number by number and
    // sign by sign, so "2 + 3 =" is 2, +, 3, = (spaces only part them), with a wider gap beside a sign.
    const chars = /^\d+$/.test(String(n)) ? [n] : String(n).match(/\d+|\S/g);
    const scale = box.h / 152;
    const glyphList = chars.map(c => geometry(c));
    const signGap = i => (/[+=\u2212]/.test(chars[i]) || /[+=\u2212]/.test(chars[i + 1] || '') ? 16 : 8);
    const total = glyphList.reduce((sum, g) => sum + g.glyph.w, 0) + chars.slice(0, -1).reduce((sum, _, i) => sum + signGap(i), 0);
    let x = box.x + box.w / 2 - total * scale / 2;
    const speed = 110 * kit.drawPace();
    for (const [k, { glyph, strokes }] of glyphList.entries()) {
      const g = el('g', { class: className, transform: `translate(${x} ${box.y + 26 * scale}) scale(${scale})` }, group);
      for (let i = 0; i < strokes.length; i += 1) {
        const line = el('path', { d: strokeD(glyph.strokes[i]) }, g);
        const length = strokes[i].length;
        line.style.strokeDasharray = `${length} ${length + 10}`;
        line.style.strokeDashoffset = length;
        line.getBoundingClientRect();
        line.style.transition = `stroke-dashoffset ${length / speed}s linear`;
        line.style.strokeDashoffset = 0;
        await new Promise(done => setTimeout(done, length / speed * 1000 + 120 / kit.drawPace()));
      }
      x += (glyph.w + signGap(k)) * scale;
    }
    kit.log({ event: 'written', n });
  }

  // Measure the ten digits and their arrows a little at a time once the app has opened, so a workbook page
  // opens without a pause on an older iPad (each digit takes tens of milliseconds there).
  function warm(keys) {
    if (!keys.length || !document.body) return;
    const [key, ...rest] = keys;
    geometry(key).strokes.forEach(stroke => stroke.arrows.forEach(arrowPoints));
    setTimeout(() => warm(rest), 60);
  }
  setTimeout(() => warm(['0', '1', '2', '3', '4', '5', '6', '7', '8', '9', '10']), 1500);

  return { glyphs, geometry, cell, inkSurface, inkPath, densify, nearest, faintGlyph, writingLines, writeInto, strokeD, el };
})();

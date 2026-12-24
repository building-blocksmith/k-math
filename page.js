/* The workbook page: the shared engine behind all 16 Unit 1 workbook parts (and later ones).

   Each page has two halves, in the book's order: the tracing row of five numbers, then the practice.
   The adult switches halves with Tracing and Practice in the panel, and can move past the tracing.
   On the practice half the traced row stays in view above as a model.

   The practice is a drawn sheet (KMPages[page] in pages.js) on which she uses one shared set of actions:
   circle, cross out, match with a line, draw, write a number, and connect the dots. Her line is hers;
   the app notes what it shows (for the test and the log) but never judges it. Check lays the book's answer
   key faintly over the page and leaves her marks alone.

   Help on the tracing row comes from the page: 'first' (the first number has the dot and numbered arrows,
   the others the dot alone), 'all' (every number has both), 'dots' (dots only) or 'none'. Dots and Arrows
   in the panel turn the help off, or back on at any time. */
const KMPage = (() => {
  const { el } = KMTrace;

  // Crayon colors for the Color action, by name.
  const CRAYONS = {
    red: '#d2473b', orange: '#e8892f', yellow: '#f0c531', green: '#4f9a4a', blue: '#3d6fc0',
    purple: '#8a5bb0', brown: '#8a5a36', black: '#3a3632', pink: '#e58fb0', gray: '#9a958c',
  };

  // Her lines on each page are kept on this iPad, so a later part (the look-back album in Week 32) can show
  // the pages she has done. Nothing leaves the iPad.
  const STORE = 'k-math-pages';
  function saveLines(pageNumber, lines) {
    try {
      const all = JSON.parse(localStorage.getItem(STORE) || '{}');
      all[pageNumber] = lines.map(line => ({ points: line.points.map(p => [Math.round(p[0]), Math.round(p[1])]), color: line.color || null }));
      localStorage.setItem(STORE, JSON.stringify(all));
    } catch { /* Storage can be refused; the page still works. */ }
  }
  function savedLines(pageNumber) {
    try { return JSON.parse(localStorage.getItem(STORE) || '{}')[pageNumber] || []; } catch { return []; }
  }

  // Help on the tracing row by the Guide's stage: Weeks 1 to 4 as the page says, 5.1 to 8.4 dots, 9.1 on neither.
  function helpFor(page, lessonId) {
    if (page.help) return page.help;
    const [week] = lessonId.split('.').map(Number);
    return week <= 4 ? 'first' : week <= 8 ? 'dots' : 'none';
  }

  function mount(stage, kit, { part, settings }) {
    const page = KMPages[Number(part.workbook.replace(/\D+/g, ''))];
    const help = helpFor(page, part.lesson.id);
    const scene = KM.makeScene(stage, 'workbook');
    scene.dataset.page = page.page;
    const sheet = document.createElement('div');
    sheet.className = 'sheet';
    scene.append(sheet);

    // --- The tracing half ---
    const traceHalf = document.createElement('div');
    traceHalf.className = 'trace-half';
    const row = document.createElement('div');
    row.className = 'trace-row';
    traceHalf.append(row);
    sheet.append(traceHalf);
    let selected = 0;
    let single = false;
    let showDots = settings.dots !== false;
    let showArrows = settings.arrows !== false;
    const cells = page.numbers.map((n, index) => KMTrace.cell({
      n, kit, index,
      dots: true, arrows: true,
      onTouch: () => select(index),
      onInk: () => { kit.log({ event: 'trace-coverage', index, coverage: Math.round(cells[index].coverage() * 100) }); },
    }));
    cells.forEach(cell => row.append(cell.el));
    function applyHelp() {
      // On a 'first' page the arrows belong to the first number; turned on at a later stage, they show on all.
      cells.forEach((cell, index) => {
        cell.setHelp({ dots: !!showDots, arrows: !!showArrows && (help !== 'first' || index === 0) });
      });
    }
    function select(index) {
      selected = index;
      cells.forEach((cell, i) => cell.el.classList.toggle('selected', i === index));
      if (single) layout();
    }
    select(0);

    const showMe = KM.childButton('Show me', 'show-me', '<span class="pencil-icon" aria-hidden="true"></span>');
    const prev = KM.childButton('', 'nav-cell prev', '<span class="nav-arrow" aria-hidden="true">‹</span>');
    const next = KM.childButton('', 'nav-cell next', '<span class="nav-arrow" aria-hidden="true">›</span>');
    prev.setAttribute('aria-label', 'Previous number');
    next.setAttribute('aria-label', 'Next number');
    const traceButtons = KM.buttonRow(traceHalf, [prev, showMe, next]);
    showMe.addEventListener('click', () => {
      kit.sound.unlock();
      cells.forEach(cell => cell.stopShow());
      cells[selected].showMe();
    });
    prev.addEventListener('click', () => select(Math.max(0, selected - 1)));
    next.addEventListener('click', () => select(Math.min(cells.length - 1, selected + 1)));

    // --- The practice half ---
    const practiceHalf = document.createElement('div');
    practiceHalf.className = 'practice-half';
    const modelRow = document.createElement('div');
    modelRow.className = 'model-row';
    modelRow.setAttribute('aria-label', 'the numbers she traced');
    const [W, H] = page.sheet;
    const svg = el('svg', { viewBox: `0 0 ${W} ${H}`, class: 'practice-svg', role: 'img', 'aria-label': page.label || 'workbook practice' });
    const art = el('g', { class: 'art' }, svg);
    const faint = el('g', { class: 'faint' }, svg);
    const keyLayer = el('g', { class: 'answer-key' }, svg);
    const ink = el('g', { class: 'ink' }, svg);
    practiceHalf.append(modelRow, svg);
    sheet.append(practiceHalf);
    const erase = KM.childButton('Erase', 'erase-last', '<span class="eraser" aria-hidden="true"></span>');
    const check = KM.checkButton();
    const practiceButtons = KM.buttonRow(practiceHalf, [erase, check]);
    const cardTray = document.createElement('div');
    cardTray.className = 'card-tray';
    cardTray.hidden = true;
    // The tray takes its own place between the drawing and Erase and Check, so it never covers an answer box.
    practiceHalf.insertBefore(cardTray, practiceButtons);
    // The Color action: a box of crayons. She picks one, and her lines are that color until she picks another;
    // the pencil goes back to gray lines.
    let crayon = null;
    const crayonTray = document.createElement('div');
    crayonTray.className = 'crayon-tray';
    if (page.colors) {
      const pick = (name, button) => {
        crayon = name;
        crayonTray.querySelectorAll('button').forEach(b => b.classList.toggle('picked', b === button));
        kit.sound.tap();
        kit.log({ event: 'crayon', color: name });
      };
      const pencil = document.createElement('button');
      pencil.type = 'button';
      pencil.className = 'crayon pencil-choice picked';
      pencil.setAttribute('aria-label', 'pencil');
      pencil.addEventListener('click', () => pick(null, pencil));
      crayonTray.append(pencil);
      page.colors.forEach(name => {
        const button = document.createElement('button');
        button.type = 'button';
        button.className = 'crayon';
        button.dataset.color = name;
        button.style.setProperty('--crayon', CRAYONS[name] || name);
        button.setAttribute('aria-label', `${name} crayon`);
        button.addEventListener('click', () => pick(name, button));
        crayonTray.append(button);
      });
      practiceHalf.insertBefore(crayonTray, practiceButtons);
    }

    // The page's drawing and its targets.
    const targets = {};
    const boxes = {};
    const dots = [];
    const api = {
      W, H,
      art(html) { art.insertAdjacentHTML('beforeend', html); },
      // box is a box on the sheet, or a selector inside the target's drawing whose box is measured when needed.
      // shape (a path) lets Check's color key follow the target's own outline, or its line when line is true;
      // near(point) says which of her crayon points count for the target's color (default: its middle).
      target(id, box, { html = '', side = null, label = id, shape = null, line = false, near = null } = {}) {
        const g = el('g', { class: 'target', 'data-id': id, 'aria-label': label }, art);
        g.innerHTML = html;
        const target = { id, side, g, shape, line, near };
        if (typeof box === 'string') Object.defineProperty(target, 'box', { get: () => measure(g.querySelector(box)) });
        else target.box = box;
        targets[id] = target;
        return g;
      },
      // A box she writes or draws in. html replaces the plain outline with a drawing (an open box, a frame).
      box(id, box, { answer = null, write = false, dashed = '', key = null, html = '' } = {}) {
        const g = el('g', { class: 'box', 'data-id': id }, art);
        if (html) g.insertAdjacentHTML('beforeend', html);
        else el('rect', { x: box.x, y: box.y, width: box.w, height: box.h, rx: 10, class: write ? 'write-box' : 'draw-box' }, g);
        if (write) {
          const lines = el('g', { class: 'writing-lines' }, g);
          KMTrace.writingLines(lines, { x: box.x + 8, y: box.y + (box.h - Math.min(box.h, box.w * 1.4)) / 2, w: box.w - 16, h: Math.min(box.h, box.w * 1.4) });
        }
        if (dashed) g.insertAdjacentHTML('beforeend', dashed);
        boxes[id] = { id, box, answer, write, key, strokes: 0, card: null };
        return g;
      },
      dot(n, x, y, { label = true } = {}) {
        const g = el('g', { class: 'dot-to-dot', 'data-n': n }, art);
        el('circle', { cx: x, cy: y, r: 9, class: 'dot' }, g);
        if (label) {
          const text = el('text', { x: x + 14, y: y - 12, class: 'dot-number' }, g);
          text.textContent = n;
        }
        dots.push({ n, x, y });
      },
    };
    // The box of a drawn element, in the sheet's units.
    function measure(node) {
      const b = node.getBBox();
      const m = svg.getCTM().inverse().multiply(node.getCTM());
      const corners = [[b.x, b.y], [b.x + b.width, b.y + b.height]].map(([x, y]) => new DOMPoint(x, y).matrixTransform(m));
      return { x: corners[0].x, y: corners[0].y, w: corners[1].x - corners[0].x, h: corners[1].y - corners[0].y };
    }
    page.build(api);
    const writeBoxes = Object.values(boxes).filter(box => box.write);
    let focusBox = writeBoxes[0]?.id || null;

    // --- Her lines on the practice sheet ---
    const lines = [];
    let current = null;
    let currentPath = null;
    KMTrace.inkSurface(svg, kit, {
      start(point) {
        if (extension?.noInk) return false;
        KM.clearReveal(scene);
        current = [point];
        current.t = performance.now();
        currentPath = el('path', { d: KMTrace.inkPath(current), class: crayon ? 'pencil crayon-line' : 'pencil' }, ink);
        if (crayon) currentPath.style.stroke = CRAYONS[crayon] || crayon;
        current.color = crayon;
        const box = Object.values(boxes).find(b => inBox(point, b.box, 6));
        if (box?.write) setFocus(box.id);
        return true;
      },
      move(points) {
        current.push(...points);
        currentPath.setAttribute('d', KMTrace.inkPath(current));
      },
      end() {
        if (current.length === 1) current.push([current[0][0] + 0.1, current[0][1] + 0.1]);
        currentPath.setAttribute('d', KMTrace.inkPath(current));
        lines.push({ points: current, path: currentPath, t: current.t, color: current.color || null });
        kit.log({ event: 'line', points: current.length, color: current.color || null });
        saveLines(page.page, lines);
        current = null;
        currentPath = null;
        kit.log({ event: 'marks', marks: marks() });
      },
      cancel() {
        currentPath?.remove();
        current = null;
      },
    });
    erase.addEventListener('click', () => {
      if (extension?.erase?.()) return;
      const last = lines.pop();
      if (last) last.path.remove();
      saveLines(page.page, lines);
      kit.sound.tap();
      kit.log({ event: 'erase-line', left: lines.length });
    });

    function setFocus(id) {
      focusBox = id;
      if (faintOn) showFaint();
    }

    // --- What her lines show, in the sheet's units ---
    const inBox = (p, b, pad = 0) => p[0] >= b.x - pad && p[0] <= b.x + b.w + pad && p[1] >= b.y - pad && p[1] <= b.y + b.h + pad;
    const center = b => [b.x + b.w / 2, b.y + b.h / 2];
    function bounds(points) {
      const xs = points.map(p => p[0]), ys = points.map(p => p[1]);
      return { x: Math.min(...xs), y: Math.min(...ys), w: Math.max(...xs) - Math.min(...xs), h: Math.max(...ys) - Math.min(...ys) };
    }
    function area(points) {
      let sum = 0;
      for (let i = 0; i < points.length; i += 1) {
        const [x1, y1] = points[i];
        const [x2, y2] = points[(i + 1) % points.length];
        sum += x1 * y2 - x2 * y1;
      }
      return Math.abs(sum) / 2;
    }
    function contains(points, [x, y]) {
      let inside = false;
      for (let i = 0, j = points.length - 1; i < points.length; j = i++) {
        const [xi, yi] = points[i];
        const [xj, yj] = points[j];
        if ((yi > y) !== (yj > y) && x < (xj - xi) * (y - yi) / (yj - yi) + xi) inside = !inside;
      }
      return inside;
    }
    // A loop goes around something; a line goes from one place to another.
    function isLoop(points) {
      const b = bounds(points);
      const gap = Math.hypot(points[0][0] - points[points.length - 1][0], points[0][1] - points[points.length - 1][1]);
      return gap < Math.max(b.w, b.h) * 0.45 && area(points) > b.w * b.h * 0.3;
    }
    function marks() {
      const result = { circled: [], crossed: [], pairs: [], boxes: {}, dots: [], colored: {} };
      // Color: the crayon whose lines fall most inside each target's middle.
      Object.values(targets).forEach(target => {
        const t = target.box;
        const inner = { x: t.x + t.w * 0.1, y: t.y + t.h * 0.1, w: t.w * 0.8, h: t.h * 0.8 };
        const tally = {};
        const counts = target.near || (p => inBox(p, inner));
        lines.filter(line => line.color).forEach(line => {
          const n = KMTrace.densify(line.points, 3).filter(counts).length;
          if (n) tally[line.color] = (tally[line.color] || 0) + n;
        });
        const best = Object.entries(tally).sort((a, b) => b[1] - a[1])[0];
        if (best && best[1] >= 6) result.colored[target.id] = best[0];
      });
      Object.values(targets).forEach(target => {
        const c = center(target.box);
        const t = target.box;
        if (lines.some(line => isLoop(line.points) && contains(line.points, c)
          && area(line.points) < t.w * t.h * 6)) result.circled.push(target.id);
        const inner = { x: t.x + t.w * 0.15, y: t.y + t.h * 0.15, w: t.w * 0.7, h: t.h * 0.7 };
        // A quick stroke can have few points, so follow the line between them too.
        const passes = points => points.some((p, i) => {
          const q = points[i + 1] || p;
          for (let k = 0; k <= 8; k += 1) if (inBox([p[0] + (q[0] - p[0]) * k / 8, p[1] + (q[1] - p[1]) * k / 8], inner)) return true;
          return false;
        });
        const through = lines.filter(line => !isLoop(line.points) && passes(line.points));
        const angles = through.map(line => {
          const [a, b] = [line.points[0], line.points[line.points.length - 1]];
          return Math.atan2(b[1] - a[1], b[0] - a[0]);
        });
        // A cross is two strokes that meet inside the target at a clear angle. On a long, thin target such as a
        // row of ten boxes, an X can be flat, so the angle it needs is smaller there.
        const flat = Math.min(t.w, t.h) / Math.max(t.w, t.h);
        const least = flat < 0.5 ? 0.3 : 0.6;
        const ends = line => [line.points[0], line.points[line.points.length - 1]];
        const meet = (l, m) => {
          const [[ax, ay], [bx, by]] = ends(l), [[cx, cy], [dx, dy]] = ends(m);
          const den = (bx - ax) * (dy - cy) - (by - ay) * (dx - cx);
          if (!den) return null;
          const u = ((cx - ax) * (dy - cy) - (cy - ay) * (dx - cx)) / den;
          return [ax + u * (bx - ax), ay + u * (by - ay)];
        };
        const differ = angles.some((a, i) => angles.slice(i + 1).some((b, k) => {
          const d = Math.abs(((a - b) % Math.PI + Math.PI) % Math.PI);
          if (!(d > least && d < Math.PI - least)) return false;
          const at = meet(through[i], through[i + 1 + k]);
          return !!at && inBox(at, t, 6);
        }));
        if (differ) result.crossed.push(target.id);
      });
      const sides = Object.values(targets).filter(target => target.side);
      lines.forEach(line => {
        if (isLoop(line.points)) return;
        const a = line.points[0], b = line.points[line.points.length - 1];
        const at = p => sides.filter(t => inBox(p, t.box, 34))
          .sort((s, u) => Math.hypot(...center(s.box).map((v, i) => v - p[i])) - Math.hypot(...center(u.box).map((v, i) => v - p[i])))[0];
        const from = at(a), to = at(b);
        if (from && to && from.side !== to.side) {
          const pair = from.side === 'a' ? [from.id, to.id] : [to.id, from.id];
          if (!result.pairs.some(p => p[0] === pair[0] && p[1] === pair[1])) result.pairs.push(pair);
        }
      });
      Object.values(boxes).forEach(box => {
        const inside = lines.filter(line => line.points.filter(p => inBox(p, box.box, 8)).length >= line.points.length * 0.6);
        result.boxes[box.id] = { lines: inside.length, loops: inside.filter(line => isLoop(line.points)).length, card: box.card };
      });
      if (dots.length) {
        const seen = [];
        lines.slice().sort((a, b) => a.t - b.t).forEach(line => {
          KMTrace.densify(line.points, 4).forEach(p => {
            const dot = dots.find(d => !seen.includes(d.n) && Math.hypot(d.x - p[0], d.y - p[1]) < 20);
            if (dot) seen.push(dot.n);
          });
        });
        result.dots = seen;
      }
      return result;
    }

    // --- Check: the answer key, faint, over the page ---
    let keyOn = false;
    function drawKey() {
      keyLayer.replaceChildren();
      const key = page.key;
      (key.circle || []).forEach(id => {
        const b = targets[id].box;
        el('ellipse', { cx: b.x + b.w / 2, cy: b.y + b.h / 2, rx: b.w * 0.62, ry: b.h * 0.62, class: 'key-mark' }, keyLayer);
      });
      (key.cross || []).forEach(id => {
        const b = targets[id].box;
        const p = 0.2;
        el('path', { d: `M${b.x + b.w * p} ${b.y + b.h * p} L${b.x + b.w * (1 - p)} ${b.y + b.h * (1 - p)} M${b.x + b.w * (1 - p)} ${b.y + b.h * p} L${b.x + b.w * p} ${b.y + b.h * (1 - p)}`, class: 'key-mark' }, keyLayer);
      });
      (key.pairs || []).forEach(([a, b]) => {
        const A = targets[a].box, B = targets[b].box;
        const horizontal = Math.abs(center(A)[0] - center(B)[0]) > Math.abs(center(A)[1] - center(B)[1]);
        const from = horizontal ? [A.x + A.w + 6, A.y + A.h / 2] : [A.x + A.w / 2, A.y + A.h + 6];
        const to = horizontal ? [B.x - 6, B.y + B.h / 2] : [B.x + B.w / 2, B.y - 6];
        el('path', { d: `M${from.join(' ')} L${to.join(' ')}`, class: 'key-mark' }, keyLayer);
      });
      Object.entries(key.color || {}).forEach(([id, color]) => {
        const b = targets[id].box;
        const { shape, line } = targets[id];
        if (shape && line) el('path', { d: shape, class: 'key-color-line', stroke: CRAYONS[color] || color }, keyLayer);
        else if (shape) el('path', { d: shape, class: 'key-color', fill: CRAYONS[color] || color }, keyLayer);
        else el('rect', { x: b.x, y: b.y, width: b.w, height: b.h, rx: Math.min(b.w, b.h) * 0.2, class: 'key-color', fill: CRAYONS[color] || color }, keyLayer);
      });
      Object.values(boxes).forEach(box => {
        if (box.answer === null || box.answer === undefined) return;
        if (box.write) {
          const h = Math.min(box.box.h, box.box.w * 1.4);
          KMTrace.faintGlyph(el('g', { class: 'key-number' }, keyLayer), box.answer, { x: box.box.x, y: box.box.y + (box.box.h - h) / 2, w: box.box.w, h });
        } else if (box.key) {
          box.key.forEach(([x, y, r]) => el('circle', { cx: x, cy: y, r, class: 'key-mark' }, keyLayer));
        }
      });
      if (dots.length) {
        const ordered = dots.slice().sort((a, b) => (page.dotOrder === 'down' ? b.n - a.n : a.n - b.n));
        el('path', { d: 'M' + ordered.map(d => `${d.x} ${d.y}`).join(' L'), class: 'key-mark' }, keyLayer);
      }
    }
    check.addEventListener('click', () => {
      kit.sound.unlock();
      keyOn = !keyOn;
      if (keyOn) drawKey(); else keyLayer.replaceChildren();
      extension?.check?.(keyOn);
      check.classList.toggle('on', keyOn);
      kit.sound.tap();
      kit.log({ event: keyOn ? 'check' : 'check-off', marks: marks(), key: page.key });
    });

    // --- The fallbacks for writing: a faint number to trace, and number cards ---
    let faintOn = false;
    function showFaint() {
      faint.replaceChildren();
      if (!faintOn || !focusBox) return;
      const box = boxes[focusBox];
      const h = Math.min(box.box.h, box.box.w * 1.4);
      KMTrace.faintGlyph(el('g', {}, faint), box.answer, { x: box.box.x, y: box.box.y + (box.box.h - h) / 2, w: box.box.w, h });
      kit.log({ event: 'faint', box: focusBox, n: box.answer });
    }
    const placed = [];
    function buildCards() {
      cardTray.replaceChildren();
      for (let n = 0; n <= (page.cards || 10); n += 1) {
        const card = document.createElement('button');
        card.type = 'button';
        card.className = 'tray-card';
        card.dataset.n = n;
        card.setAttribute('aria-label', `card ${n}`);
        card.innerHTML = `<b>${n}</b>`;
        card.addEventListener('pointerdown', event => dragCard(event, n));
        cardTray.append(card);
      }
    }
    // She drags a number card from the tray onto a writing box.
    function dragCard(event, n) {
      event.preventDefault();
      const ghost = document.createElement('div');
      ghost.className = 'tray-card ghost';
      ghost.innerHTML = `<b>${n}</b>`;
      scene.append(ghost);
      const sceneBox = scene.getBoundingClientRect();
      const size = event.currentTarget.getBoundingClientRect();
      Object.assign(ghost.style, { width: size.width + 'px', height: size.height + 'px' });
      const follow = e => {
        ghost.style.left = (e.clientX - sceneBox.left - size.width / 2) + 'px';
        ghost.style.top = (e.clientY - sceneBox.top - size.height / 2) + 'px';
      };
      follow(event);
      const target = event.currentTarget;
      try { target.setPointerCapture(event.pointerId); } catch { /* Synthetic pointers. */ }
      const move = e => { if (e.pointerId === event.pointerId) follow(e); };
      const up = e => {
        if (e.pointerId !== event.pointerId) return;
        target.removeEventListener('pointermove', move);
        target.removeEventListener('pointerup', up);
        target.removeEventListener('pointercancel', up);
        ghost.remove();
        const matrix = svg.getScreenCTM();
        const p = new DOMPoint(e.clientX, e.clientY).matrixTransform(matrix.inverse());
        const box = writeBoxes.find(b => inBox([p.x, p.y], b.box, 20));
        if (box) placeCard(box, n);
      };
      target.addEventListener('pointermove', move);
      target.addEventListener('pointerup', up);
      target.addEventListener('pointercancel', up);
    }
    function placeCard(box, n) {
      box.card = n;
      placed.filter(item => item.box === box).forEach(item => item.g.remove());
      const b = box.box;
      const g = el('g', { class: 'placed-card', 'data-box': box.id }, ink);
      const w = Math.min(b.w * 0.8, b.h * 0.6);
      const h = w * 1.3;
      el('rect', { x: b.x + b.w / 2 - w / 2, y: b.y + b.h / 2 - h / 2, width: w, height: h, rx: w * 0.1, class: 'card-face' }, g);
      const text = el('text', { x: b.x + b.w / 2, y: b.y + b.h / 2 + h * 0.22, class: 'card-numeral', 'font-size': h * 0.62 }, g);
      text.textContent = n;
      placed.push({ box, g });
      kit.sound.tap();
      kit.log({ event: 'card-placed', box: box.id, n });
      setFocus(box.id);
    }

    // --- Halves and layout ---
    let half = settings.half || 'tracing';
    function setHalf(value) {
      half = value;
      scene.dataset.half = half;
      cells.forEach(cell => cell.stopShow());
      if (half === 'practice') {
        modelRow.replaceChildren(...cells.map(cell => {
          const wrap = document.createElement('div');
          wrap.className = 'model-cell ' + [...cell.el.classList].filter(name => name.startsWith('no-')).join(' ');
          wrap.append(cell.model());
          return wrap;
        }));
      }
      layout();
      kit.log({ event: 'half', half });
    }

    function layout() {
      const box = scene.getBoundingClientRect();
      if (!box.width) return;
      const pad = Math.min(16, box.width * 0.025);
      sheet.style.inset = '0';
      // Tracing: one big row, or one number at a time on a small screen.
      const buttonsH = traceButtons.offsetHeight || 64;
      const eraseH = 58;
      const widths = cells.map(cell => Number(cell.svg.getAttribute('viewBox').split(' ')[2]));
      const sum = widths.reduce((a, b) => a + b, 0);
      const availW = box.width - pad * 2 - 6 * (cells.length - 1);
      const availH = box.height - pad * 2 - buttonsH - eraseH - 16;
      let scale = Math.min(availW / sum, availH / 152, 3.4);
      single = 152 * scale < 170 && cells.length > 1;
      // One number at a time: the erase button moves beside it, so the number can use the height.
      if (single) scale = Math.min((box.width - pad * 2 - 70) * 0.85 / Math.max(...widths), (availH + eraseH) / 152, 2.6);
      cells.forEach((cell, i) => {
        cell.el.style.width = widths[i] * scale + (single ? 66 : 0) + 'px';
        cell.svg.style.height = 152 * scale + 'px';
        cell.el.hidden = single && i !== selected;
      });
      scene.classList.toggle('single', single);
      prev.hidden = next.hidden = !single;
      prev.disabled = selected === 0;
      next.disabled = selected === cells.length - 1;
      // Practice: the model row above, the sheet below.
      const modelH = Math.max(40, Math.min(96, box.height * 0.13));
      modelRow.style.height = modelH + 'px';
      modelRow.querySelectorAll('svg').forEach((copy, i) => {
        copy.style.height = modelH + 'px';
        copy.style.width = widths[i] * modelH / 152 + 'px';
      });
      const practiceButtonsH = practiceButtons.offsetHeight || 64;
      // The number cards sit in one row when they fit at a good size, and in two rows on a narrow sheet.
      let trayH = 0;
      if (!cardTray.hidden) {
        // On an iPad a card stays at least 44 px across (KM.least), even on the short 9.7 inch screen.
        const cardH = Math.min(70, Math.max(KM.least(52, 58), box.height * 0.11));
        const perRow = Math.max(1, Math.floor((sheet.clientWidth - pad * 2 - 20) / (cardH * 0.76 + 6)));
        const count = (page.cards || 10) + 1;
        const rows = Math.ceil(count / perRow);
        trayH = rows * (cardH + 6) + 10;
        cardTray.style.setProperty('--card', cardH + 'px');
        cardTray.style.maxWidth = (Math.ceil(count / rows) * (cardH * 0.76 + 6) + 22) + 'px';
      }
      const crayonH = page.colors ? (crayonTray.offsetHeight || 54) + 6 : 0;
      const extraH = extension?.height?.() || 0;
      svg.style.height = Math.max(120, box.height - pad * 2 - modelH - practiceButtonsH - trayH - crayonH - extraH - 24) + 'px';
      extension?.layout?.();
      cardTray.style.setProperty('--tray', trayH + 'px');
    }
    // A page can add its own tools (a counters helper, a tilt, a sand timer) through page.extend(context).
    // It returns { setting(id, value), action(id), again(), layout(), height(), destroy() }, all optional,
    // and may add erase() (true when it took back something of its own), check(keyOn) and noInk (no pencil).
    let extension = null;
    if (page.extend) {
      extension = page.extend({
        scene, sheet, svg, art, ink, keyLayer, practiceHalf, traceHalf, kit, settings, targets, boxes,
        get lines() { return lines; }, marks, layout: () => layout(),
        // Put an element in the practice half, between the sheet and the child's buttons.
        insert(node) { practiceHalf.insertBefore(node, practiceButtons); },
        addButton(button) { practiceButtons.insertBefore(button, practiceButtons.firstChild); },
      });
    }
    const observer = KM.watchSize(scene, layout);
    applyHelp();
    setHalf(half);

    function clearHalf() {
      if (half === 'tracing') cells.forEach(cell => cell.clear());
      else {
        lines.splice(0).forEach(line => line.path.remove());
        saveLines(page.page, lines);
        placed.splice(0).forEach(item => item.g.remove());
        Object.values(boxes).forEach(box => { box.card = null; });
        keyLayer.replaceChildren();
        keyOn = false;
        check.classList.remove('on');
      }
    }

    const handle = {
      setAmount() {},
      setting(id, value) {
        if (id === 'half') { if (value !== half) setHalf(value); }
        else if (id === 'dots') { showDots = value; applyHelp(); }
        else if (id === 'arrows') { showArrows = value; applyHelp(); }
        else if (id === 'faint') { faintOn = value; showFaint(); if (!value) faint.replaceChildren(); }
        // A page with its own number cards (Unit 9's oversized cards) takes the toggle itself.
        else if (id === 'cards' && extension?.cards) { extension.cards(value); layout(); }
        else if (id === 'cards') {
          cardTray.hidden = !value;
          if (value && !cardTray.children.length) buildCards();
          layout();
        } else extension?.setting?.(id, value);
      },
      action(id) { extension?.action?.(id); },
      again() { clearHalf(); extension?.again?.(half); },
      destroy() {
        extension?.destroy?.();
        cells.forEach(cell => cell.stopShow());
        observer.disconnect();
        scene.remove();
      },
      // For the browser test.
      cells, marks, page, boxes, targets, dots, select, extension,
      get crayon() { return crayon; },
      get lines() { return lines; },
      sheetToPage(x, y) {
        const matrix = svg.getScreenCTM();
        const p = new DOMPoint(x, y).matrixTransform(matrix);
        return { x: p.x, y: p.y };
      },
      get half() { return half; },
      get selected() { return selected; },
      get single() { return single; },
      get keyOn() { return keyOn; },
    };
    scene.kmHandle = handle;
    return handle;
  }

  // The panel's settings and toggles for a workbook part. Writing pages add Faint number and Number cards.
  function definition(pageNumber, lessonId) {
    const page = KMPages[pageNumber];
    const writes = !!page.writes;
    const help = helpFor(page, lessonId);
    const def = {
      settings: [{ id: 'half', label: '', choices: [['tracing', 'Tracing'], ['practice', 'Practice']], value: 'tracing' }],
      toggles: [
        { id: 'dots', label: 'Dots', value: help !== 'none' },
        { id: 'arrows', label: 'Arrows', value: help === 'first' || help === 'all' },
        ...(writes ? [{ id: 'faint', label: 'Faint number', value: false }, { id: 'cards', label: 'Number cards', value: false }] : []),
        ...(page.toggles || []),
      ],
      ...(page.settings ? { settings: [{ id: 'half', label: '', choices: [['tracing', 'Tracing'], ['practice', 'Practice']], value: 'tracing' }, ...page.settings] } : {}),
      ...(page.actions ? { actions: page.actions } : {}),
      mount,
    };
    // From 20.4 on, every page has Number examples (numex.js).
    return typeof KMExamples !== 'undefined' && KMExamples.applies(lessonId) ? KMExamples.wrap(def) : def;
  }

  return { mount, definition, helpFor, savedLines, CRAYONS };
})();

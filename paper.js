/* Paper engines, first used in Unit 2.

   KM.crayonTray(kit, colors, onPick): the workbook's box of crayons for an on-screen part (5.4b, 8.4b);
     a pencil choice first, then the colors. Returns the tray element.
   KM.pencilAround(group, d, kit, { ms }): a pencil line drawing itself slowly along a path (Trace around).
   KM.traceAround (7.3b): a sheet of paper and a thing she drags onto it (her drawn hand). Trace around
     draws a pencil line around it; she lifts it off and the outline stays; dropped near the outline it
     settles exactly into it. Check settles it in and rings it.
   KM.lidsPaper (5.4b): Show picks Lids or Paper. Lids: four lids; she taps the one that doesn't belong and
     it slides aside; a light follows her finger around a round rim; Check rings the circles. Paper: she
     drags lids onto a sheet and traces around them with a marker; her line stops at a lid's rim, as a
     real rim stops a marker. A tap lifts a lid off. Check rings the circles she drew around.
   KM.paperCut (8.1b, 8.1c): paper that folds, is cut along the fold, and unfolds into a shape with a
     crease. rounds: [{ half: path d in the left half of a 600 by 800 sheet, touching the fold at x 300 }
     or { open: path d on the open sheet, not folded }]. With free: true her finger is the scissors: a cut
     from the fold back to the fold frees a piece. Check folds the shape on its crease and opens it again;
     where the halves don't match, a soft tint shows. */
(() => {
  const SVGNS = KM.SVG;
  const el = (name, attrs = {}, parent) => {
    const node = document.createElementNS(SVGNS, name);
    Object.entries(attrs).forEach(([k, v]) => node.setAttribute(k, v));
    parent?.append(node);
    return node;
  };

  KM.crayonTray = function crayonTray(kit, colors, onPick) {
    const tray = document.createElement('div');
    tray.className = 'crayon-tray part-crayons';
    const pick = (name, button) => {
      tray.querySelectorAll('button').forEach(b => b.classList.toggle('picked', b === button));
      kit.sound.unlock();
      kit.sound.tap();
      kit.log({ event: 'crayon', color: name });
      onPick(name);
    };
    const pencil = document.createElement('button');
    pencil.type = 'button';
    pencil.className = 'crayon pencil-choice picked';
    pencil.setAttribute('aria-label', 'pencil');
    pencil.addEventListener('click', () => pick(null, pencil));
    tray.append(pencil);
    colors.forEach(name => {
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'crayon';
      button.dataset.color = name;
      button.style.setProperty('--crayon', KMPage.CRAYONS[name] || name);
      button.setAttribute('aria-label', `${name} crayon`);
      button.addEventListener('click', () => pick(name, button));
      tray.append(button);
    });
    return tray;
  };

  KM.pencilAround = function pencilAround(group, d, kit, { ms = 2600, className = 'traced-outline' } = {}) {
    const path = el('path', { d, class: className }, group);
    const len = path.getTotalLength();
    path.style.strokeDasharray = `${len} ${len}`;
    path.style.strokeDashoffset = len;
    const time = ms / kit.drawPace();
    path.animate([{ strokeDashoffset: len }, { strokeDashoffset: 0 }], { duration: time, easing: 'ease-in-out', fill: 'forwards' });
    setTimeout(() => { path.style.strokeDasharray = ''; path.style.strokeDashoffset = ''; kit.log({ event: 'traced-around' }); }, time + 30);
    return path;
  };

  // Her drawing on a sheet: lines in pencil or a crayon color. keepOut(point) may move a point (a rim).
  function drawing(svg, kit, { color = () => null, keepOut = p => p, after = () => {}, canStart = () => true } = {}) {
    const layer = el('g', { class: 'ink' }, svg);
    const lines = [];
    let current = null;
    KMTrace.inkSurface(svg, kit, {
      start(point) {
        if (!canStart(point)) return false;
        current = { points: [keepOut(point)], color: color() };
        current.path = el('path', { class: current.color ? 'pencil crayon-line' : 'pencil' }, layer);
        if (current.color) current.path.style.stroke = KMPage.CRAYONS[current.color] || current.color;
        current.path.setAttribute('d', KMTrace.inkPath(current.points));
        return true;
      },
      move(points) {
        points.forEach(p => current.points.push(keepOut(p, current.points[current.points.length - 1])));
        current.path.setAttribute('d', KMTrace.inkPath(current.points));
      },
      end() {
        if (current.points.length === 1) current.points.push([current.points[0][0] + 0.1, current.points[0][1] + 0.1]);
        current.path.setAttribute('d', KMTrace.inkPath(current.points));
        lines.push(current);
        kit.log({ event: 'line', points: current.points.length, color: current.color });
        current = null;
        after(lines);
      },
      cancel() { current?.path.remove(); current = null; },
    });
    return { layer, lines, clear() { lines.splice(0).forEach(l => l.path.remove()); } };
  }
  KM.drawing = drawing;

  // --- 7.3b Introduce Outlines ---
  KM.traceAround = function traceAround(stage, kit, { thing }) {
    KMArt.install();
    const scene = KM.makeScene(stage, 'trace-around');
    const area = KM.board(scene);
    const sheet = KM.surface(scene, 'drawing-paper');
    const svg = el('svg', { class: 'outline-layer', 'aria-hidden': 'true' });
    scene.append(svg);
    const check = KM.checkButton();
    const row = KM.buttonRow(scene, [check]);
    let unit = 1;
    let outline = null; // where the outline was drawn: fractions of the paper
    let paper = { x: 0, y: 0, w: 100, h: 100 };
    const piece = { el: KM.svgPiece(`<svg viewBox="0 0 ${thing.w} ${thing.h}">${thing.html}</svg>`, thing.label, 'traced-thing'),
      zone: 'side', fx: 0.5, fy: 0.5, size: () => ({ w: thing.w * unit, h: thing.h * unit }) };
    area.add(piece);
    KM.draggable(piece, scene, kit, {
      pick: () => KM.clearReveal(scene),
      drop(p, point) {
        if (!point) return area.relayout();
        if (area.inside(point, area.zones.paper)) {
          const { fx, fy } = area.fraction(point, 'paper', p);
          Object.assign(p, { zone: 'paper', fx, fy });
          // Near its outline, it settles exactly in.
          if (outline && Math.hypot((fx - outline.fx) * paper.w, (fy - outline.fy) * paper.h) < thing.w * unit * 0.25) {
            Object.assign(p, { fx: outline.fx, fy: outline.fy });
            kit.log({ event: 'fits-outline' });
          }
        } else Object.assign(p, { zone: 'side', fx: 0.5, fy: 0.5 });
        kit.sound.tap();
        kit.log({ event: 'moved', zone: p.zone });
        layout();
      },
    });
    function layout() {
      const W = scene.clientWidth, H = scene.clientHeight - row.offsetHeight - 14;
      const wide = W > H;
      paper = wide ? { x: W * 0.04, y: H * 0.04, w: Math.min(W * 0.6, H * 0.92 * 0.8), h: H * 0.92 } : { x: W * 0.08, y: H * 0.02, w: W * 0.84, h: H * 0.62 };
      const side = wide ? { x: paper.x + paper.w + 16, y: 0, w: W - paper.x - paper.w - 20, h: H } : { x: 0, y: paper.y + paper.h + 8, w: W, h: H - paper.y - paper.h - 8 };
      unit = Math.min(paper.w * 0.62 / thing.w, paper.h * 0.62 / thing.h, side.w * 0.92 / thing.w, side.h * 0.92 / thing.h);
      KM.fit(sheet, paper);
      area.zones.paper = paper;
      area.zones.side = side;
      Object.assign(svg.style, { left: '0px', top: '0px', width: W + 'px', height: H + 'px' });
      svg.setAttribute('viewBox', `0 0 ${W} ${H}`);
      drawOutline(false);
      area.relayout();
    }
    function drawOutline(animate) {
      svg.replaceChildren();
      if (!outline) return;
      const x = paper.x + outline.fx * paper.w - thing.w * unit / 2, y = paper.y + outline.fy * paper.h - thing.h * unit / 2;
      const g = el('g', { transform: `translate(${x} ${y}) scale(${unit})` }, svg);
      if (animate) KM.pencilAround(g, thing.outline, kit);
      else el('path', { d: thing.outline, class: 'traced-outline' }, g);
    }
    function trace() {
      kit.sound.unlock();
      if (piece.zone !== 'paper') return;
      outline = { fx: piece.fx, fy: piece.fy };
      drawOutline(true);
      kit.sound.tap();
    }
    check.addEventListener('click', () => {
      kit.sound.unlock();
      if (outline) {
        Object.assign(piece, { zone: 'paper', fx: outline.fx, fy: outline.fy });
        area.relayout();
      }
      KM.reveal(scene, [{ els: [piece.el] }], kit);
      kit.sound.tap();
      kit.log({ event: 'outline-check', fits: !!outline });
    });
    const observer = KM.watchSize(scene, layout);
    layout();
    return {
      setAmount() {},
      again() { outline = null; Object.assign(piece, { zone: 'side', fx: 0.5, fy: 0.5 }); KM.clearReveal(scene); layout(); },
      action(id) { if (id === 'trace') trace(); },
      destroy() { observer.disconnect(); scene.remove(); },
      piece,
      get outline() { return outline; },
    };
  };

  // --- 5.4b Identify and Trace Circles ---
  KM.lidsPaper = function lidsPaper(stage, kit, { settings }) {
    const scene = KM.makeScene(stage, 'lids-paper');
    const area = KM.board(scene);
    const sheet = KM.surface(scene, 'drawing-paper');
    const svg = el('svg', { class: 'lid-drawing', role: 'img', 'aria-label': 'drawing paper' });
    scene.append(svg);
    const lightLayer = el('svg', { class: 'rim-light', 'aria-hidden': 'true' });
    scene.append(lightLayer);
    let crayon = null;
    const tray = KM.crayonTray(kit, ['red', 'orange', 'yellow', 'green', 'blue', 'purple', 'brown', 'black'], name => { crayon = name; });
    scene.append(tray);
    const check = KM.checkButton();
    const row = KM.buttonRow(scene, [check]);
    let view = settings.show || 'lids';
    let paper = { x: 0, y: 0, w: 100, h: 100 };
    let lid = 60;
    const kinds = ['pot', 'plastic', 'rect', 'jar'];
    const pieces = kinds.map((kind, i) => {
      const art = KMArtU2.lid(kind);
      const piece = { el: KM.svgPiece(`<svg viewBox="0 0 200 200">${art.html}</svg>`, kind === 'rect' ? 'rectangular lid' : 'round lid', 'lid'),
        kind, shape: art.shape, slot: i, zone: 'row', fx: (i + 0.5) / 4, fy: 0.5, size: () => ({ w: lid, h: lid }) };
      piece.el.dataset.kind = kind;
      area.add(piece);
      KM.draggable(piece, scene, kit, {
        can: p => view === 'paper' && p.kind !== 'rect',
        tap: p => { if (p.zone === 'paper') { p.zone = 'side'; kit.log({ event: 'lid-lifted', kind: p.kind }); } },
        drop(p, point) {
          if (point && area.inside(point, area.zones.paper)) {
            const { fx, fy } = area.fraction(point, 'paper', p);
            Object.assign(p, { zone: 'paper', fx, fy });
            kit.sound.tap();
            kit.log({ event: 'lid-on-paper', kind: p.kind });
          } else if (point) p.zone = 'side';
          layout();
        },
      });
      piece.el.addEventListener('click', () => {
        if (view !== 'lids') return;
        kit.sound.unlock();
        if (kind === 'rect') {
          piece.el.classList.toggle('apart');
          kit.sound.tap();
        }
        kit.log({ event: 'lid-tap', kind, apart: piece.el.classList.contains('apart') });
      });
      return piece;
    });
    const round = () => pieces.filter(p => p.kind !== 'rect');
    // A lid's rim in the drawing's coordinates (the scene's pixels).
    const rim = p => {
      const b = p.el.getBoundingClientRect(), s = scene.getBoundingClientRect();
      const k = b.width / 200;
      return { cx: b.left - s.left + p.shape.cx * k, cy: b.top - s.top + p.shape.cy * k, r: p.shape.r * k };
    };
    const ink = drawing(svg, kit, {
      color: () => crayon,
      canStart: ([x, y]) => view === 'paper' && x >= paper.x && x <= paper.x + paper.w && y >= paper.y && y <= paper.y + paper.h,
      // A point inside a lid on the paper moves out to its rim.
      keepOut(point) {
        let [x, y] = point;
        round().filter(p => p.zone === 'paper').forEach(p => {
          const c = rim(p);
          const d = Math.hypot(x - c.cx, y - c.cy);
          if (d < c.r + 3) { const k = (c.r + 3) / (d || 1); x = c.cx + (x - c.cx) * k; y = c.cy + (y - c.cy) * k; }
        });
        return [x, y];
      },
    });
    function layout() {
      const W = scene.clientWidth, H = scene.clientHeight - row.offsetHeight - 14;
      scene.dataset.view = view;
      Object.assign(svg.style, { left: '0px', top: '0px', width: W + 'px', height: H + 'px' });
      svg.setAttribute('viewBox', `0 0 ${W} ${H}`);
      Object.assign(lightLayer.style, { left: '0px', top: '0px', width: W + 'px', height: H + 'px' });
      lightLayer.setAttribute('viewBox', `0 0 ${W} ${H}`);
      if (view === 'lids') {
        lid = Math.min(W / 4.6, H * 0.7, 220);
        area.zones.row = { x: 0, y: H * 0.15, w: W, h: H * 0.7 };
        pieces.forEach(p => { p.zone = 'row'; area.place(p, 'row', (p.slot + 0.5) / 4, 0.5); });
      } else {
        tray.style.left = '0px';
        tray.style.width = W + 'px';
        const trayH = (tray.offsetHeight || 60) + 8;
        const wide = W > H;
        paper = wide ? { x: W * 0.03, y: 0, w: W * 0.7, h: H - trayH } : { x: W * 0.04, y: 0, w: W * 0.92, h: (H - trayH) * 0.74 };
        const side = wide ? { x: paper.x + paper.w + 10, y: 0, w: W - paper.w - paper.x - 14, h: H - trayH } : { x: 0, y: paper.h + 6, w: W, h: H - trayH - paper.h - 6 };
        lid = Math.min(wide ? side.w * 0.8 : side.h * 0.9, paper.h * 0.34, 170);
        KM.fit(sheet, paper);
        area.zones.paper = paper;
        area.zones.side = side;
        tray.style.top = (H - trayH + 4) + 'px';
        const sides = round().filter(p => p.zone !== 'paper');
        round().forEach(p => { if (p.zone !== 'paper') p.zone = 'side'; });
        sides.forEach((p, i) => area.place(p, 'side', wide ? 0.5 : (i + 0.5) / sides.length, wide ? (i + 0.5) / sides.length : 0.5));
        round().filter(p => p.zone === 'paper').forEach(p => area.place(p, 'paper', p.fx, p.fy));
      }
      pieces.find(p => p.kind === 'rect').el.hidden = view === 'paper';
    }
    // In Lids, a light follows her finger around a round rim.
    let lit = [];
    scene.addEventListener('pointermove', event => {
      if (view !== 'lids' || !(event.buttons || event.pointerType === 'touch')) return;
      const s = scene.getBoundingClientRect();
      const x = event.clientX - s.left, y = event.clientY - s.top;
      round().forEach(p => {
        const c = rim(p);
        if (Math.abs(Math.hypot(x - c.cx, y - c.cy) - c.r) < Math.max(14, c.r * 0.18)) lit.push({ p: p.kind, a: Math.atan2(y - c.cy, x - c.cx) });
      });
      drawLight();
    });
    scene.addEventListener('pointerup', () => setTimeout(() => { lit = []; drawLight(); kit.log({ event: 'rim-light-off' }); }, 1200));
    function drawLight() {
      lightLayer.replaceChildren();
      round().forEach(p => {
        const c = rim(p);
        lit.filter(l => l.p === p.kind).forEach(l => {
          el('path', { class: 'line-light', d: `M${c.cx + Math.cos(l.a - 0.16) * c.r} ${c.cy + Math.sin(l.a - 0.16) * c.r} A${c.r} ${c.r} 0 0 1 ${c.cx + Math.cos(l.a + 0.16) * c.r} ${c.cy + Math.sin(l.a + 0.16) * c.r}` }, lightLayer);
        });
      });
      if (lit.length) kit.log({ event: 'rim-light', n: lit.length });
    }
    // The circles she drew: a line that goes most of the way around a point, at a steady distance.
    function circles() {
      return ink.lines.filter(line => {
        const pts = line.points;
        if (pts.length < 8) return false;
        const cx = pts.reduce((a, p) => a + p[0], 0) / pts.length, cy = pts.reduce((a, p) => a + p[1], 0) / pts.length;
        const rs = pts.map(p => Math.hypot(p[0] - cx, p[1] - cy));
        const mean = rs.reduce((a, b) => a + b, 0) / rs.length;
        if (mean < 12 || rs.some(r => Math.abs(r - mean) > mean * 0.35)) return false;
        let turn = 0;
        for (let i = 1; i < pts.length; i += 1) {
          let da = Math.atan2(pts[i][1] - cy, pts[i][0] - cx) - Math.atan2(pts[i - 1][1] - cy, pts[i - 1][0] - cx);
          da = ((da + 3 * Math.PI) % (2 * Math.PI)) - Math.PI;
          turn += da;
        }
        return Math.abs(turn) > Math.PI * 1.6;
      });
    }
    check.addEventListener('click', () => {
      kit.sound.unlock();
      if (view === 'lids') {
        const rect = pieces.find(p => p.kind === 'rect');
        rect.el.classList.add('apart');
        setTimeout(() => KM.reveal(scene, round().map(p => ({ els: [p.el], round: true, tone: 0 })), kit), 380 / kit.drawPace());
        kit.log({ event: 'lids-check' });
      } else {
        const found = circles();
        const s = scene.getBoundingClientRect();
        void s;
        KM.reveal(scene, found.map((line, i) => {
          const b = line.path.getBBox();
          return { box: { x: b.x, y: b.y, w: b.width, h: b.height }, round: true, n: i === found.length - 1 ? found.length : undefined, tone: 0 };
        }), kit);
        kit.log({ event: 'circles-check', circles: found.length });
      }
      kit.sound.tap();
    });
    const observer = KM.watchSize(scene, layout);
    layout();
    return {
      setAmount() {},
      again() { ink.clear(); round().forEach(p => { p.zone = 'side'; }); pieces.forEach(p => p.el.classList.remove('apart')); KM.clearReveal(scene); layout(); },
      setting(id, value) { if (id === 'show') { view = value; KM.clearReveal(scene); layout(); kit.log({ event: 'show', view }); } },
      destroy() { observer.disconnect(); scene.remove(); },
      pieces, circles, get view() { return view; }, get lines() { return ink.lines; },
    };
  };

  // --- 8.1b and 8.1c: paper that folds, cuts and unfolds ---
  const PW = 600, PH = 800, FOLD = 300;
  const mirrorD = d => d.replace(/([MLQCAZ])([^MLQCAZ]*)/gi, (m, cmd, args) => {
    const nums = args.trim().split(/[\s,]+/).filter(Boolean).map(Number);
    if (/z/i.test(cmd)) return cmd;
    if (/a/i.test(cmd)) {
      const [rx, ry, rot, large, sweep, x, y] = nums;
      return `${cmd}${rx} ${ry} ${-rot} ${large} ${1 - sweep} ${2 * FOLD - x} ${y} `;
    }
    return cmd + nums.map((v, i) => (i % 2 ? v : 2 * FOLD - v)).join(' ') + ' ';
  });
  KM.mirrorD = mirrorD;

  KM.paperCut = function paperCut(stage, kit, { rounds = [], free = false }) {
    const scene = KM.makeScene(stage, 'paper-cut');
    const table = document.createElement('div');
    table.className = 'cut-table';
    scene.append(table);
    // The sheet in two halves: the right half turns over onto the left to fold.
    const halves = ['left', 'right'].map(side => {
      const half = document.createElement('div');
      half.className = `cut-half ${side}`;
      half.innerHTML = `<svg viewBox="${side === 'left' ? 0 : FOLD} 0 ${FOLD} ${PH}" preserveAspectRatio="none">
        <defs><clipPath id="cut-clip-${side}"><path class="clip-shape" d="M0 0 H${PW} V${PH} H0 Z"/></clipPath></defs>
        <g clip-path="url(#cut-clip-${side})"><rect class="paper-face" x="0" y="0" width="${PW}" height="${PH}"/>
        <line class="crease" x1="${FOLD}" y1="0" x2="${FOLD}" y2="${PH}"/><path class="tint"/></g>
        <path class="cut-line"/><path class="fold-mark"/><g class="ink"></g></svg>`;
      table.append(half);
      return half;
    });
    const scrap = document.createElement('div');
    scrap.className = 'cut-scrap';
    scrap.innerHTML = `<svg viewBox="0 0 ${FOLD} ${PH}" preserveAspectRatio="none"><path class="paper-face" fill-rule="evenodd"/></svg>`;
    table.append(scrap);
    const check = KM.checkButton();
    const row = KM.buttonRow(scene, [check]);
    let round = 0;
    let state = 'open';
    let shape = null; // the cut shape on the whole sheet
    let halfShape = null;
    let busy = false;
    let foldMark = false;
    const front = halves[0].querySelector('svg');

    function layout() {
      const W = scene.clientWidth, H = scene.clientHeight - row.offsetHeight - 14;
      const h = Math.min(H * 0.94, W * 0.9 * PH / PW);
      const w = h * PW / PH;
      KM.fit(table, { x: (W - w) / 2, y: (H - h) / 2, w, h });
    }
    function setState(value) {
      state = value;
      scene.dataset.state = value;
      kit.log({ event: 'paper', state: value });
    }
    function setShape(d) {
      shape = d;
      scene.classList.toggle('has-shape', !!d);
      halves.forEach(half => half.querySelector('.clip-shape').setAttribute('d', d || `M0 0 H${PW} V${PH} H0 Z`));
    }
    function build(value) {
      round = value ?? 0;
      busy = false;
      foldMark = false;
      setShape(null);
      halfShape = null;
      halves.forEach(half => { half.querySelector('.tint').removeAttribute('d'); half.querySelector('.cut-line').removeAttribute('d'); half.querySelector('.ink').replaceChildren(); half.querySelector('.fold-mark').removeAttribute('d'); });
      scrap.classList.remove('falling');
      KM.clearReveal(scene);
      setState(free ? 'folded' : 'open');
      scene.classList.toggle('crease-shown', !!rounds[round]?.open);
      layout();
    }
    const wait = ms => new Promise(done => setTimeout(done, ms / kit.drawPace()));
    async function fold() {
      if (busy || state !== 'open' || rounds[round]?.open) return;
      kit.sound.unlock();
      setState('folded');
      kit.sound.tap();
    }
    // The scissors go along the half shape's open edge; the piece comes free and the scrap falls.
    async function cut() {
      const r = rounds[round];
      if (busy || !r) return;
      if (r.open) {
        if (state !== 'open' || shape) return;
        busy = true;
        await scissors(r.open, 0);
        setShape(r.open);
        busy = false;
        kit.log({ event: 'cut', open: true });
        return;
      }
      if (state !== 'folded' || shape) return;
      busy = true;
      await scissors(r.half, 0);
      freePiece(r.half);
      busy = false;
    }
    function freePiece(half) {
      halfShape = half;
      setShape(`${half} ${mirrorD(half)}`);
      scrap.querySelector('path').setAttribute('d', `M0 0 H${FOLD} V${PH} H0 Z ${half}`);
      scrap.classList.remove('falling');
      void scrap.offsetWidth;
      scrap.classList.add('falling');
      kit.sound.tap();
      kit.log({ event: 'cut', half: true });
    }
    async function scissors(d, side) {
      const line = halves[side].querySelector('.cut-line');
      line.setAttribute('d', d);
      const len = line.getTotalLength();
      line.style.strokeDasharray = `${len} ${len}`;
      const anim = line.animate([{ strokeDashoffset: len }, { strokeDashoffset: 0 }], { duration: 1800 / kit.drawPace(), easing: 'ease-in-out', fill: 'forwards' });
      await anim.finished.catch(() => {});
      line.removeAttribute('d');
      line.style.strokeDasharray = '';
    }
    async function unfold() {
      if (busy || state !== 'folded') return;
      kit.sound.unlock();
      setState('open');
      kit.sound.tap();
      kit.log({ event: 'unfold', shape: !!shape });
    }
    // Check: the shape folds on its crease, slowly, then opens again. Where the halves differ, a tint shows.
    async function foldCheck() {
      if (busy || state !== 'open' || !shape) return;
      busy = true;
      const r = rounds[round];
      const tint = halves[0].querySelector('.tint');
      if (r?.open) tint.setAttribute('d', `${r.open} ${mirrorD(r.open)}`);
      else tint.removeAttribute('d');
      scene.classList.add('checking');
      setState('folded');
      kit.log({ event: 'fold-check', matches: !r?.open });
      await wait(2400);
      setState('open');
      await wait(900);
      scene.classList.remove('checking');
      busy = false;
    }
    check.addEventListener('click', () => { kit.sound.unlock(); kit.sound.tap(); foldCheck(); });

    // 8.1c: her finger is the scissors on the folded paper.
    if (free) {
      const g = front.querySelector('.ink');
      let line = null;
      KMTrace.inkSurface(front, kit, {
        start(point) {
          if (state !== 'folded' || shape || busy) return false;
          line = { points: [point], path: el('path', { class: 'her-cut' }, g) };
          return true;
        },
        move(points) { line.points.push(...points); line.path.setAttribute('d', KMTrace.inkPath(line.points)); },
        end() {
          const pts = line.points;
          line.path.remove();
          const near = p => p[0] > FOLD - 40;
          const along = pts.filter(p => p[0] > FOLD - 14).length > pts.length * 0.6;
          if (along) {
            // A cut along the fold would part the halves: the fold glows instead.
            halves[0].classList.remove('fold-glow');
            void halves[0].offsetWidth;
            halves[0].classList.add('fold-glow');
            kit.log({ event: 'cut-on-fold' });
          } else if (pts.length > 6 && near(pts[0]) && near(pts[pts.length - 1])) {
            const clipped = pts.map(p => [Math.min(FOLD, p[0]), p[1]]);
            const d = `M${FOLD} ${clipped[0][1]} L${clipped.map(p => p.join(' ')).join(' L')} L${FOLD} ${clipped[clipped.length - 1][1]} Z`;
            freePiece(d);
          } else kit.log({ event: 'cut-open', start: pts[0], end: pts[pts.length - 1] });
          line = null;
        },
        cancel() { line?.path.remove(); line = null; },
      });
    }
    function showFoldLine() {
      foldMark = !foldMark;
      halves.forEach(half => {
        const m = half.querySelector('.fold-mark');
        if (foldMark) m.setAttribute('d', `M${FOLD - 2} 10 L${FOLD - 2} ${PH - 10}`); else m.removeAttribute('d');
      });
      kit.log({ event: 'fold-line', on: foldMark });
    }

    const observer = KM.watchSize(scene, layout);
    build(0);
    return {
      setAmount: build,
      again() { build(round); },
      action(id) {
        if (id === 'fold') fold();
        if (id === 'cut') cut();
        if (id === 'unfold') unfold();
        if (id === 'fold-line') showFoldLine();
      },
      destroy() { observer.disconnect(); scene.remove(); },
      get state() { return state; },
      get shape() { return shape; },
      get busy() { return busy; },
      cutWith: d => freePiece(d),
    };
  };
})();

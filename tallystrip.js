/* The tally strip (Unit 9, 27.4b, 27.4c and 28.3c): half sheets of paper taped end to end, ten faint spaces for
   groups of five on each row, and a small box under each for its label (5, 10, 15…). She draws the tallies with
   her pencil. A paper cover hides the groups not yet reached; Slide moves it one group along. Write writes the
   newest group's label. Her lines and the written labels are kept on this iPad (her lines only, nothing else),
   so the strip from 27.4b comes back in 27.4c and grows to 100 in 28.3c.

   KM.tallyStrip(container, kit, { rows, editRow, cover, className }) → strip
     rows      1 (50 tallies, two half sheets) or 2 (100: a second row of two more half sheets, taped on)
     editRow   the row she draws on (0 or 1; default the last row); earlier rows show as kept
     cover     true: the cover hides all but the groups shown (strip.shown, from 1); false: everything shows
     strip.place(box), strip.slide(), strip.write() → Promise, strip.shown, strip.setShown(n)
     strip.count() → Promise: Count by 5s, lighting each shown group with its label (strip.onLit(k) is called)
     strip.groupBox(k) (container pixels), strip.drawPoint(k, fx, fy) (page pixels), strip.lines(row),
     strip.labels (the labels written), strip.clearRow(), strip.el, strip.svg
   KM.tallyStrip.load() / .save(data) / .KEY   what is kept: { lines: [[row, points]...], labels: [n...] } */
(() => {
  const KEY = 'k-math-tally-strip';
  const el = (name, attrs, parent) => KMTrace.el(name, attrs, parent);
  const wait = ms => new Promise(done => setTimeout(done, ms));
  const RW = 1000, RH = 210, GAP = 40;
  const load = () => { try { const d = JSON.parse(localStorage.getItem(KEY) || 'null'); return d && Array.isArray(d.lines) ? { lines: d.lines, labels: d.labels || [] } : { lines: [], labels: [] }; } catch { return { lines: [], labels: [] }; } };
  const save = data => { try { localStorage.setItem(KEY, JSON.stringify(data)); } catch { /* private browsing: kept only while open */ } };

  KM.tallyStrip = function tallyStrip(container, kit, { rows = 1, editRow = rows - 1, cover = true, className = '' } = {}) {
    const holder = document.createElement('div');
    holder.className = `tally-strip ${className}`.trim();
    container.append(holder);
    const H = rows * RH + (rows - 1) * GAP;
    const svg = el('svg', { viewBox: `-12 -8 ${RW + 24} ${H + 16}`, class: 'ts-svg', role: 'img', 'aria-label': `a tally strip with ${rows * 10} spaces for groups of five` }, holder);
    const paper = el('g', { class: 'ts-paper' }, svg);
    const lit = el('g', { class: 'ts-lit' }, svg);
    const inkG = el('g', { class: 'ts-ink' }, svg);
    const labelsG = el('g', { class: 'ts-labels' }, svg);
    const coverG = el('g', { class: 'ts-cover' }, svg);
    const top = r => r * (RH + GAP);
    const gBox = k => { const r = Math.floor(k / 10), c = k % 10; return { x: c * 100 + 8, y: top(r) + 10, w: 84, h: 124 }; };
    const lBox = k => { const r = Math.floor(k / 10), c = k % 10; return { x: c * 100 + 18, y: top(r) + 142, w: 64, h: 58 }; };
    for (let r = 0; r < rows; r += 1) {
      el('rect', { x: 0, y: top(r), width: 498, height: RH, rx: 6, class: 'ts-sheet' }, paper);
      el('rect', { x: 502, y: top(r), width: 498, height: RH, rx: 6, class: 'ts-sheet' }, paper);
      el('rect', { x: 484, y: top(r) + 60, width: 32, height: 90, rx: 3, class: 'ts-tape' }, paper);
      for (let c = 0; c < 10; c += 1) {
        const g = gBox(r * 10 + c), l = lBox(r * 10 + c);
        el('rect', { x: g.x, y: g.y, width: g.w, height: g.h, rx: 8, class: 'ts-space' }, paper);
        el('rect', { x: l.x, y: l.y, width: l.w, height: l.h, rx: 6, class: 'ts-label-box' }, paper);
      }
      if (r > 0) {
        // The second row is taped to the first's end, wrapping around under it.
        el('path', { d: `M1000 ${top(r - 1) + RH - 20} Q1030 ${top(r) - GAP / 2} 1000 ${top(r) - 4} L8 ${top(r) - 4}`, class: 'ts-wrap' }, paper);
        el('rect', { x: -8, y: top(r) + 60, width: 30, height: 90, rx: 3, class: 'ts-tape' }, paper);
      }
    }
    const data = load();
    let shown = cover ? 1 + editRow * 10 : rows * 10;
    let current = null, currentPath = null;
    function drawLines() {
      inkG.replaceChildren();
      data.lines.filter(([r]) => r < rows).forEach(([, pts]) => el('path', { d: KMTrace.inkPath(pts), class: 'pencil' }, inkG));
      labelsG.replaceChildren();
      data.labels.filter(n => n / 5 <= rows * 10).forEach(n => {
        const g = el('g', { class: 'kept' }, labelsG);
        drawNumber(g, n, lBox(n / 5 - 1));
      });
    }
    // A kept label, drawn just where writeInto wrote it.
    const writeBox = b => ({ x: b.x + 4, y: b.y - 2, w: b.w - 8, h: b.h + 4 });
    function drawNumber(g, n, b) {
      const { glyph } = KMTrace.geometry(n);
      const box = writeBox(b), s = box.h / 152;
      const inner = el('g', { transform: `translate(${box.x + box.w / 2 - glyph.w * s / 2} ${box.y + 26 * s}) scale(${s})` }, g);
      glyph.strokes.forEach(stroke => el('path', { d: KMTrace.strokeD(stroke) }, inner));
    }
    function drawCover() {
      coverG.replaceChildren();
      if (!cover) return;
      for (let r = 0; r < rows; r += 1) {
        const from = Math.max(0, shown - r * 10);
        if (from >= 10) continue;
        const x = from * 100 + (from ? 2 : -6);
        el('rect', { x, y: top(r) - 6, width: RW + 8 - x, height: RH + 12, rx: 8, class: 'ts-cover-sheet' }, coverG);
      }
    }
    const hidden = ([x, y]) => {
      const r = Math.floor(y / (RH + GAP)), c = Math.floor(x / 100);
      return r !== editRow || (cover && r * 10 + c >= shown);
    };
    KMTrace.inkSurface(svg, kit, {
      start(p) {
        if (hidden(p)) return false;
        KM.clearReveal(container.closest('.scene') || container);
        current = [p];
        currentPath = el('path', { d: KMTrace.inkPath(current), class: 'pencil' }, inkG);
        return true;
      },
      move(points) { if (!current) return; current.push(...points); currentPath.setAttribute('d', KMTrace.inkPath(current)); },
      end() {
        if (!current) return;
        data.lines.push([editRow, current]);
        save(data);
        kit.log({ event: 'tally-line', row: editRow, n: data.lines.filter(([r]) => r === editRow).length });
        current = null;
      },
      cancel() { currentPath?.remove(); current = null; },
    });
    let box = null;
    function place(b) {
      const aspect = (RW + 24) / (H + 16);
      const w = Math.min(b.w, b.h * aspect), h = w / aspect;
      box = { x: b.x + (b.w - w) / 2, y: b.y + (b.h - h) / 2, w, h };
      KM.fit(holder, box);
      return box;
    }
    const unit = () => box.w / (RW + 24);
    function groupBox(k) {
      const g = gBox(k), u = unit();
      return { x: box.x + (g.x + 12) * u, y: box.y + (g.y + 8) * u, w: g.w * u, h: (g.h + 70) * u };
    }
    let run = 0;
    const strip = {
      el: holder, svg, place, groupBox,
      get shown() { return shown; },
      get labels() { return data.labels.slice(); },
      setShown(n) { shown = Math.max(1, Math.min(rows * 10, n)); drawCover(); },
      slide() {
        if (shown >= rows * 10) return false;
        shown += 1;
        drawCover();
        kit.sound.tap();
        kit.log({ event: 'slide', shown });
        return true;
      },
      async write() {
        const n = shown * 5;
        if (data.labels.includes(n)) return;
        data.labels.push(n);
        save(data);
        const g = el('g', { class: 'written' }, labelsG);
        await KMTrace.writeInto(g, n, writeBox(lBox(shown - 1)), kit);
        kit.log({ event: 'tally-label', n });
      },
      async count({ from = 0, to = shown, onLit = null } = {}) {
        const id = ++run;
        lit.replaceChildren();
        for (let k = from; k < to; k += 1) {
          if (id !== run) return false;
          lit.querySelectorAll('.now').forEach(n => n.classList.remove('now'));
          const g = gBox(k);
          el('rect', { x: g.x - 3, y: g.y - 3, width: g.w + 6, height: g.h + 66, rx: 10, class: 'ts-glow now' }, lit);
          kit.sound.tap();
          kit.log({ event: 'tally-group', n: (k + 1) * 5 });
          onLit?.(k, (k + 1) * 5);
          await wait(kit.pace());
        }
        if (id !== run) return false;
        lit.querySelectorAll('.now').forEach(n => n.classList.remove('now'));
        kit.log({ event: 'tally-count-end', n: to * 5 });
        return true;
      },
      stop() { run += 1; lit.replaceChildren(); },
      lines: row => data.lines.filter(([r]) => r === row).length,
      clearRow() {
        data.lines = data.lines.filter(([r]) => r !== editRow);
        data.labels = data.labels.filter(n => Math.ceil(n / 50) - 1 !== editRow);
        save(data);
        shown = cover ? 1 + editRow * 10 : rows * 10;
        lit.replaceChildren();
        drawLines();
        drawCover();
      },
      drawPoint(k, fx, fy) {
        const g = gBox(k), m = svg.getScreenCTM();
        const p = new DOMPoint(g.x + g.w * fx, g.y + g.h * fy).matrixTransform(m);
        return { x: p.x, y: p.y };
      },
    };
    drawLines();
    drawCover();
    return strip;
  };
  KM.tallyStrip.KEY = KEY;
  KM.tallyStrip.load = load;
  KM.tallyStrip.save = save;
})();

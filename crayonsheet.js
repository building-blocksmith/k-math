/* The crayon drawing sheet (16.2b, 16.3b; Unit 8's 24.4b) and the problem paper (16.4b, 17.1b).

   KM.crayonSheet(scene, kit, options) → a sheet of paper in the scene, with a crayon box beside it.
     options:
       size     [W, H] of the sheet in its own units (default [1000, 700])
       colors   crayon names from KMPage.CRAYONS (default brown, black, red, yellow, green, orange, blue), or
                [{ id, label, color, icon }] for crayons that do something else (16.2b's frosting and sprinkles)
       pencil   true: a pencil comes first in the box (gray lines); default true
       draw     false: her finger does not draw (16.2b taps shapes instead); default true
       strip    true: one long writing strip along the bottom of the sheet (writing lines, no boxes)
       art      SVG drawn on the sheet under her lines
       onTap(point) for draw: false sheets, in sheet units
     → sheet { el, svg, tray, art, key, place(sheetBox, trayBox), color (the picked crayon's id or null),
       pick(id), lines() (her lines: [{ points, color }]), erase() (her last line), clear(), load(lines),
       stripBox (sheet units), faintText(text, { at }) (the text faintly on the strip, or at a box),
       clearKey(), point(x, y) (page pixels, for the test), toLocal(event), destroy }

   KM.problemPaper(scene, kit) → a strip of paper with writing lines where Write writes a problem
     ("2 + 3 =") stroke by stroke from the left, and she writes the answer after it.
     → paper { el, place(box), write(text) (a promise), writeAnswer(n), answerFaint(n), clear(),
       lines() (her lines after the problem), answerBox, point(fx, fy), problem }

   KM.writeText(group, text, box, { className }) lays numbers and signs (as KMTrace.writeInto, without the
   animation) from box.x, box.h tall, and returns the width. KM.textWidth(text, h) is that width. */
(() => {
  const { el } = KMTrace;
  const SIGN = /[+=\u2212]/;
  const tokens = text => (/^\d+$/.test(String(text)) ? [String(text)] : String(text).match(/\d+|\S/g) || []);
  const gap = (list, i) => (SIGN.test(list[i]) || SIGN.test(list[i + 1] || '') ? 16 : 8);
  function textWidth(text, h) {
    const list = tokens(text);
    return (list.reduce((s, c) => s + KMTrace.geometry(c).glyph.w, 0) + list.slice(0, -1).reduce((s, _, i) => s + gap(list, i), 0)) * h / 152;
  }
  function writeText(group, text, box, { className = 'faint-glyph' } = {}) {
    const list = tokens(text), scale = box.h / 152;
    let x = box.x;
    list.forEach((c, i) => {
      const { glyph } = KMTrace.geometry(c);
      const g = el('g', { class: className, transform: `translate(${x} ${box.y + 26 * scale}) scale(${scale})` }, group);
      glyph.strokes.forEach(stroke => el('path', { d: KMTrace.strokeD(stroke) }, g));
      x += (glyph.w + (i < list.length - 1 ? gap(list, i) : 0)) * scale;
    });
    return x - box.x;
  }
  KM.textWidth = textWidth;
  KM.writeText = writeText;

  // --- A pencil line on a sheet's ink layer ---
  function inkLayer(svg, ink, kit, { can = () => true, colorOf = () => null, onLine = () => {} }) {
    const lines = [];
    let current = null, path = null;
    const surface = KMTrace.inkSurface(svg, kit, {
      start(point) {
        if (!can(point)) return false;
        current = { points: [point], color: colorOf() };
        path = el('path', { d: KMTrace.inkPath(current.points), class: current.color ? 'pencil crayon-line' : 'pencil' }, ink);
        if (current.color) path.style.stroke = KMPage.CRAYONS[current.color] || current.color;
        return true;
      },
      move(points) { if (!current) return; current.points.push(...points); path.setAttribute('d', KMTrace.inkPath(current.points)); },
      end() {
        if (!current) return;
        if (current.points.length === 1) current.points.push([current.points[0][0] + 0.5, current.points[0][1] + 0.5]);
        path.setAttribute('d', KMTrace.inkPath(current.points));
        current.path = path;
        lines.push(current);
        onLine(current);
        kit.log({ event: 'line', color: current.color, n: lines.length });
        current = null;
      },
      cancel() { path?.remove(); current = null; },
    });
    return {
      lines,
      erase() { const last = lines.pop(); last?.path.remove(); return !!last; },
      clear() { lines.splice(0).forEach(l => l.path.remove()); },
      load(list) {
        lines.splice(0).forEach(l => l.path.remove());
        (list || []).forEach(l => {
          const p = el('path', { d: KMTrace.inkPath(l.points), class: l.color ? 'pencil crayon-line' : 'pencil' }, ink);
          if (l.color) p.style.stroke = KMPage.CRAYONS[l.color] || l.color;
          lines.push({ points: l.points, color: l.color || null, path: p });
        });
      },
      destroy: () => surface?.destroy?.(),
    };
  }

  KM.crayonSheet = function crayonSheet(scene, kit, options = {}) {
    const { size: [W, H] = [1000, 700], pencil = true, draw = true, strip = false, art = '', onTap = () => {} } = options;
    const colors = (options.colors || ['brown', 'black', 'red', 'yellow', 'green', 'orange', 'blue'])
      .map(c => (typeof c === 'string' ? { id: c, label: `${c} crayon`, color: KMPage.CRAYONS[c] || c } : c));
    const box = document.createElement('div');
    box.className = 'crayon-sheet';
    const svg = el('svg', { viewBox: `0 0 ${W} ${H}`, class: 'sheet-svg' }, box);
    el('rect', { x: 0, y: 0, width: W, height: H, rx: 18, class: 'sheet-paper' }, svg);
    const artG = el('g', { class: 'sheet-art' }, svg);
    artG.innerHTML = art;
    const stripBox = strip ? { x: 40, y: H - 176, w: W - 80, h: 150 } : null;
    if (strip) {
      const lines = el('g', { class: 'writing-lines sheet-strip' }, svg);
      KMTrace.writingLines(lines, stripBox);
    }
    const ink = el('g', { class: 'ink' }, svg);
    const key = el('g', { class: 'answer-key sheet-key' }, svg);
    scene.append(box);
    // The crayon box.
    const tray = document.createElement('div');
    tray.className = 'crayon-tray sheet-crayons';
    let color = null;
    const buttons = [];
    function pick(id) {
      color = id;
      buttons.forEach(b => b.classList.toggle('picked', (b.dataset.color || null) === (id || null)));
      kit.log({ event: 'crayon', color: id });
    }
    if (pencil) {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'crayon pencil-choice picked';
      b.setAttribute('aria-label', 'pencil');
      b.addEventListener('click', () => { kit.sound.tap(); pick(null); });
      buttons.push(b);
    }
    colors.forEach(c => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = `crayon${c.icon ? ' crayon-icon' : ''}`;
      b.dataset.color = c.id;
      b.style.setProperty('--crayon', c.color);
      b.setAttribute('aria-label', c.label);
      if (c.icon) b.innerHTML = c.icon;
      b.addEventListener('click', () => { kit.sound.unlock(); kit.sound.tap(); pick(c.id); });
      buttons.push(b);
    });
    tray.append(...buttons);
    scene.append(tray);
    if (!pencil) pick(colors[0]?.id ?? null);
    const toLocalPoint = (x, y) => {
      const m = svg.getScreenCTM();
      if (!m) return null;
      const p = new DOMPoint(x, y).matrixTransform(m.inverse());
      return { x: p.x, y: p.y };
    };
    const layer = draw ? inkLayer(svg, ink, kit, { colorOf: () => color, can: () => true }) : null;
    if (!draw) {
      svg.addEventListener('click', event => {
        const p = toLocalPoint(event.clientX, event.clientY);
        if (p) { kit.sound.unlock(); onTap(p); }
      });
    }
    function place(sheetBox, trayBox) {
      const s = Math.min(sheetBox.w / W, sheetBox.h / H);
      KM.fit(box, { x: sheetBox.x + (sheetBox.w - W * s) / 2, y: sheetBox.y + (sheetBox.h - H * s) / 2, w: W * s, h: H * s });
      if (trayBox) KM.fit(tray, trayBox);
      tray.classList.toggle('upright', !!trayBox && trayBox.h > trayBox.w);
      return { s, x: sheetBox.x + (sheetBox.w - W * s) / 2, y: sheetBox.y + (sheetBox.h - H * s) / 2 };
    }
    function faintText(text, { at = null } = {}) {
      key.replaceChildren();
      const b = at || stripBox;
      if (!b) return;
      const h = Math.min(b.h, 152 * (b.w / Math.max(1, textWidth(text, 152))));
      const w = textWidth(text, h);
      writeText(key, text, { x: at ? b.x + (b.w - w) / 2 : b.x + 16, y: b.y + (b.h - h) / 2, h }, { className: 'faint-glyph' });
    }
    return {
      el: box, svg, tray, art: artG, key, place, pick, stripBox, faintText,
      get color() { return color; },
      lines: () => (layer ? layer.lines.map(l => ({ points: l.points, color: l.color })) : []),
      erase: () => layer?.erase(),
      clear() { layer?.clear(); key.replaceChildren(); },
      load: list => layer?.load(list),
      clearKey: () => key.replaceChildren(),
      point(x, y) { const m = svg.getScreenCTM(); const p = new DOMPoint(x, y).matrixTransform(m); return { x: p.x, y: p.y }; },
      toLocal: event => toLocalPoint(event.clientX, event.clientY),
      destroy() { layer?.destroy(); box.remove(); tray.remove(); },
    };
  };

  // --- The problem paper: Write writes the problem; she writes the answer after it ---
  KM.problemPaper = function problemPaper(scene, kit) {
    const W = 1000, H = 230;
    const box = document.createElement('div');
    box.className = 'problem-paper';
    const svg = el('svg', { viewBox: `0 0 ${W} ${H}`, class: 'sheet-svg' }, box);
    el('rect', { x: 0, y: 0, width: W, height: H, rx: 14, class: 'sheet-paper' }, svg);
    const row = { x: 40, y: 32, w: W - 80, h: 170 };
    KMTrace.writingLines(el('g', { class: 'writing-lines' }, svg), row);
    const printed = el('g', { class: 'problem-text' }, svg);
    const answerG = el('g', { class: 'problem-answer' }, svg);
    const ink = el('g', { class: 'ink' }, svg);
    const key = el('g', { class: 'answer-key' }, svg);
    scene.append(box);
    let problem = '', answerX = row.x + row.w * 0.6;
    const layer = inkLayer(svg, ink, kit, { can: () => !!problem });
    const answerBox = () => ({ x: answerX, y: row.y, w: Math.min(260, row.x + row.w - answerX), h: row.h });
    function place(b) {
      const s = Math.min(b.w / W, b.h / H);
      KM.fit(box, { x: b.x + (b.w - W * s) / 2, y: b.y + (b.h - H * s) / 2, w: W * s, h: H * s });
    }
    function clear() {
      problem = '';
      printed.replaceChildren();
      answerG.replaceChildren();
      key.replaceChildren();
      layer.clear();
    }
    async function write(text) {
      clear();
      problem = text;
      const w = textWidth(text, row.h);
      answerX = row.x + w + 40;
      await KMTrace.writeInto(printed, text, { x: row.x, y: row.y, w, h: row.h }, kit);
      kit.log({ event: 'problem-written', text });
    }
    return {
      el: box, svg, place, write, clear, answerBox,
      get problem() { return problem; },
      async writeAnswer(n) { key.replaceChildren(); await KMTrace.writeInto(answerG, n, answerBox(), kit); },
      answerFaint(n) {
        key.replaceChildren();
        const b = answerBox(), w = textWidth(n, b.h);
        writeText(key, n, { x: b.x + Math.max(0, (b.w - w) / 2), y: b.y, h: b.h }, { className: 'faint-glyph' });
      },
      lines: () => layer.lines.map(l => ({ points: l.points })),
      point(fx, fy) { const b = answerBox(); const m = svg.getScreenCTM(); const p = new DOMPoint(b.x + b.w * fx, b.y + b.h * fy).matrixTransform(m); return { x: p.x, y: p.y }; },
      destroy() { layer.destroy(); box.remove(); },
    };
  };
})();

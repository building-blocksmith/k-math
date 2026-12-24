/* Week 32's look back and review choosers.

   KMReview.album(stage, kit, { ranges })  a book of her workbook pages in page order, for the given ranges
                                    ([[1, 16], [41, 56], ...]). Each page is drawn from its KMPages description with her
                                    saved lines (KMPage.savedLines) over it; a page she never did shows its answer key
                                    faintly and a small "not done in K Math" mark. A page not built yet shows only its
                                    number. Look back opens the book; Next page and Last page turn it, or a swipe;
                                    the range strip jumps to the first page of a range.
   KMReview.chooser(stage, kit, { groups })  a grid of tiles [{ title, tiles: [[id, name, icon]] }] that opens earlier
                                    parts by id. A part not built yet has a dimmed tile. Back to the list (in the panel)
                                    returns. Tiles opened today get a small dot. */
const KMReview = (() => {
  const el = (name, attrs = {}, parent) => KMTrace.el(name, attrs, parent);

  // --- Drawing one workbook page, as the page engine would, without its tools ---
  function drawPage(pageNumber, holder) {
    holder.replaceChildren();
    const page = KMPages[pageNumber];
    const wrap = document.createElement('div');
    wrap.className = 'album-page' + (page ? '' : ' not-built');
    holder.append(wrap);
    const label = document.createElement('p');
    label.className = 'album-number';
    label.textContent = `page ${pageNumber}`;
    wrap.append(label);
    if (!page) {
      const note = document.createElement('p');
      note.className = 'album-note';
      note.textContent = 'not in K Math yet';
      wrap.append(note);
      return { page: pageNumber, built: false, done: false };
    }
    // The tracing row: the five numbers, faint.
    const trace = el('svg', { viewBox: '0 0 1000 170', class: 'album-trace', role: 'img', 'aria-label': `numbers ${page.numbers.join(', ')}` });
    page.numbers.forEach((num, i) => {
      const box = { x: 20 + i * 196, y: 10, w: 176, h: 150 };
      KMTrace.writingLines(el('g', { class: 'album-lines' }, trace), box);
      KMTrace.faintGlyph(el('g', { class: 'album-faint' }, trace), num, { x: box.x + 20, y: box.y, w: box.w - 40, h: box.h });
    });
    wrap.append(trace);
    const [W, H] = page.sheet;
    const svg = el('svg', { viewBox: `0 0 ${W} ${H}`, class: 'album-sheet practice-svg', role: 'img', 'aria-label': page.label || 'workbook practice' });
    wrap.append(svg);
    const art = el('g', { class: 'art' }, svg);
    const keyLayer = el('g', { class: 'answer-key' }, svg);
    const ink = el('g', { class: 'ink' }, svg);
    const targets = {}, boxes = [], dots = [];
    const api = {
      W, H,
      art(html) { art.insertAdjacentHTML('beforeend', html); },
      target(id, box, { html = '', label = id } = {}) {
        const g = el('g', { class: 'target', 'data-id': id, 'aria-label': label }, art);
        g.innerHTML = html;
        targets[id] = { g, box };
        return g;
      },
      box(id, box, { answer = null, write = false, html = '', dashed = '', key = null } = {}) {
        const g = el('g', { class: 'box', 'data-id': id }, art);
        if (html) g.insertAdjacentHTML('beforeend', html);
        else el('rect', { x: box.x, y: box.y, width: box.w, height: box.h, rx: 10, class: write ? 'write-box' : 'draw-box' }, g);
        if (write) KMTrace.writingLines(el('g', { class: 'writing-lines' }, g), { x: box.x + 8, y: box.y + (box.h - Math.min(box.h, box.w * 1.4)) / 2, w: box.w - 16, h: Math.min(box.h, box.w * 1.4) });
        if (dashed) g.insertAdjacentHTML('beforeend', dashed);
        boxes.push({ id, box, answer, write, key });
        return g;
      },
      dot(n, x, y, { label: show = true } = {}) {
        const g = el('g', { class: 'dot-to-dot' }, art);
        el('circle', { cx: x, cy: y, r: 9, class: 'dot' }, g);
        if (show) el('text', { x: x + 14, y: y - 12, class: 'dot-number' }, g).textContent = n;
        dots.push({ n, x, y });
      },
    };
    try { page.build(api); } catch (error) { console.warn('look back: page', pageNumber, error); }
    const lines = KMPage.savedLines(pageNumber);
    lines.forEach(line => {
      const path = el('path', { class: 'pencil' + (line.color ? ' crayon-line' : ''), d: KMTrace.inkPath(line.points) }, ink);
      if (line.color) path.style.stroke = KMPage.CRAYONS[line.color] || line.color;
    });
    const done = lines.length > 0;
    if (!done) {
      drawKey(page, svg, keyLayer, targets, boxes, dots);
      const mark = document.createElement('p');
      mark.className = 'album-note';
      mark.textContent = 'not done in K Math';
      wrap.append(mark);
    }
    return { page: pageNumber, built: true, done, lines: lines.length };
  }
  function boxOf(svg, target) {
    if (typeof target.box !== 'string') return target.box;
    const node = target.g.querySelector(target.box);
    const b = node.getBBox();
    const m = svg.getCTM()?.inverse().multiply(node.getCTM());
    if (!m) return { x: b.x, y: b.y, w: b.width, h: b.height };
    const [p, q] = [[b.x, b.y], [b.x + b.width, b.y + b.height]].map(([x, y]) => new DOMPoint(x, y).matrixTransform(m));
    return { x: p.x, y: p.y, w: q.x - p.x, h: q.y - p.y };
  }
  function drawKey(page, svg, layer, targets, boxes, dots) {
    const key = page.key || {};
    const B = id => targets[id] && boxOf(svg, targets[id]);
    (key.circle || []).forEach(id => { const b = B(id); if (b) el('ellipse', { cx: b.x + b.w / 2, cy: b.y + b.h / 2, rx: b.w * 0.62, ry: b.h * 0.62, class: 'key-mark' }, layer); });
    (key.cross || []).forEach(id => {
      const b = B(id);
      if (b) el('path', { d: `M${b.x + b.w * 0.2} ${b.y + b.h * 0.2} L${b.x + b.w * 0.8} ${b.y + b.h * 0.8} M${b.x + b.w * 0.8} ${b.y + b.h * 0.2} L${b.x + b.w * 0.2} ${b.y + b.h * 0.8}`, class: 'key-mark' }, layer);
    });
    (key.pairs || []).forEach(([a, b]) => {
      const A = B(a), C = B(b);
      if (!A || !C) return;
      const horizontal = Math.abs((A.x + A.w / 2) - (C.x + C.w / 2)) > Math.abs((A.y + A.h / 2) - (C.y + C.h / 2));
      const from = horizontal ? [A.x + A.w + 6, A.y + A.h / 2] : [A.x + A.w / 2, A.y + A.h + 6];
      const to = horizontal ? [C.x - 6, C.y + C.h / 2] : [C.x + C.w / 2, C.y - 6];
      el('path', { d: `M${from.join(' ')} L${to.join(' ')}`, class: 'key-mark' }, layer);
    });
    Object.entries(key.color || {}).forEach(([id, color]) => {
      const b = B(id);
      if (b) el('rect', { x: b.x, y: b.y, width: b.w, height: b.h, rx: Math.min(b.w, b.h) * 0.2, class: 'key-color', fill: KMPage.CRAYONS[color] || color }, layer);
    });
    boxes.forEach(box => {
      if (box.answer === null || box.answer === undefined) return;
      if (box.write) {
        const h = Math.min(box.box.h, box.box.w * 1.4);
        KMTrace.faintGlyph(el('g', { class: 'key-number' }, layer), box.answer, { x: box.box.x, y: box.box.y + (box.box.h - h) / 2, w: box.box.w, h });
      } else if (box.key) box.key.forEach(([x, y, r]) => el('circle', { cx: x, cy: y, r, class: 'key-mark' }, layer));
    });
    if (dots.length) {
      const ordered = dots.slice().sort((a, b) => (page.dotOrder === 'down' ? b.n - a.n : a.n - b.n));
      el('path', { d: 'M' + ordered.map(d => `${d.x} ${d.y}`).join(' L'), class: 'key-mark' }, layer);
    }
  }

  // --- The album ---
  function album(stage, kit, { ranges }) {
    const scene = KM.makeScene(stage, 'look-back');
    const pages = ranges.flatMap(([a, b]) => Array.from({ length: b - a + 1 }, (_, i) => a + i));
    const strip = document.createElement('div');
    strip.className = 'album-strip';
    strip.setAttribute('aria-label', 'jump to pages');
    ranges.forEach(([a, b]) => {
      const chip = document.createElement('button');
      chip.type = 'button';
      chip.className = 'adult-button chip album-jump';
      chip.textContent = `${a}–${b}`;
      chip.addEventListener('click', () => { kit.sound.unlock(); go(pages.indexOf(a)); });
      strip.append(chip);
    });
    const book = document.createElement('div');
    book.className = 'album-book';
    const cover = document.createElement('div');
    cover.className = 'album-cover';
    cover.innerHTML = `<svg viewBox="0 0 400 300" aria-hidden="true"><rect x="40" y="20" width="320" height="260" rx="18" fill="#7a8f6a"/><rect x="58" y="36" width="284" height="228" rx="12" fill="none" stroke="#e8dcc0" stroke-width="4"/>
      <path d="M200 92 L214 128 L252 130 L222 154 L232 192 L200 170 L168 192 L178 154 L148 130 L186 128 Z" fill="#f0c531" stroke="#c99a23" stroke-width="3"/>
      <text x="200" y="240" text-anchor="middle" font-size="30" font-weight="700" fill="#f6efe0" font-family="ui-rounded, system-ui">My workbook</text></svg>`;
    const holder = document.createElement('div');
    holder.className = 'album-holder';
    holder.hidden = true;
    book.append(cover, holder);
    const last = KM.childButton('Last page', 'album-last');
    const next = KM.childButton('Next page', 'album-next');
    scene.append(strip, book);
    const row = KM.buttonRow(scene, [last, next]);
    let index = -1;
    let shown = null;
    function sync() {
      last.disabled = index <= 0;
      next.disabled = index >= pages.length - 1;
      strip.hidden = index < 0;
      row.hidden = index < 0;
    }
    function go(i) {
      index = Math.max(0, Math.min(pages.length - 1, i));
      cover.hidden = true;
      holder.hidden = false;
      shown = drawPage(pages[index], holder);
      sync();
      kit.sound.tap();
      kit.log({ event: 'album', page: pages[index], ...shown });
    }
    last.addEventListener('click', () => { kit.sound.unlock(); go(index - 1); });
    next.addEventListener('click', () => { kit.sound.unlock(); go(index + 1); });
    // A swipe across the page turns it.
    let start = null;
    book.addEventListener('pointerdown', e => { start = { x: e.clientX, y: e.clientY }; });
    book.addEventListener('pointerup', e => {
      if (!start || index < 0) return;
      const dx = e.clientX - start.x, dy = e.clientY - start.y;
      start = null;
      if (Math.abs(dx) > 70 && Math.abs(dx) > Math.abs(dy) * 1.5) go(index + (dx < 0 ? 1 : -1));
    });
    sync();
    return {
      scene, pages,
      get index() { return index; },
      get shown() { return shown; },
      open() { go(Math.max(0, index)); },
      go,
      action(id) { if (id === 'look') go(Math.max(0, index)); },
      again() { index = -1; cover.hidden = false; holder.hidden = true; shown = null; sync(); },
      destroy() { scene.remove(); },
    };
  }

  // --- Review choosers ---
  const ICONS = {
    cards: '<rect x="18" y="22" width="40" height="56" rx="5" fill="#fffdf6" stroke="#8f877c" stroke-width="2.5" transform="rotate(-10 38 50)"/><rect x="42" y="20" width="40" height="56" rx="5" fill="#fffdf6" stroke="#8f877c" stroke-width="2.5" transform="rotate(8 62 48)"/><text x="64" y="58" text-anchor="middle" font-size="26" font-weight="700" fill="#5a5048" transform="rotate(8 62 48)">7</text>',
    blocks: '<path d="M20 70 L44 28 L68 70 Z" fill="#6f9a5a"/><rect x="56" y="44" width="28" height="28" fill="#e8892f"/><path d="M30 80 L50 80 L60 92 L20 92 Z" fill="#d2473b" transform="translate(0 -6)"/><path d="M62 18 L80 18 L88 34 L80 50 L62 50 L54 34 Z" fill="#f0c531"/>',
    pattern: '<circle cx="18" cy="50" r="10" fill="#d2473b"/><rect x="34" y="40" width="20" height="20" fill="#3d6fc0"/><circle cx="70" cy="50" r="10" fill="#d2473b"/><rect x="86" y="40" width="20" height="20" fill="#3d6fc0" opacity="0.35"/>',
    hands: '<path d="M28 88 L26 58 L18 44 C16 38 22 36 26 42 L32 52 L32 22 C32 16 40 16 40 22 L40 46 L42 16 C42 10 50 10 50 16 L50 46 L52 20 C52 14 60 14 60 20 L60 52 L64 34 C66 28 72 30 70 36 L66 66 C64 78 56 88 50 88 Z" fill="#e9c4a0" stroke="#a8826a" stroke-width="2"/>',
    hunt: '<circle cx="42" cy="42" r="22" fill="#e8f2f7" stroke="#5a5048" stroke-width="5"/><path d="M58 58 L82 82" stroke="#8a5a36" stroke-width="9" stroke-linecap="round"/>',
    chart: '<rect x="14" y="14" width="72" height="72" rx="4" fill="#fffdf6" stroke="#8f877c" stroke-width="2"/>' + [0, 1, 2, 3].map(i => `<path d="M14 ${32 + i * 18} L86 ${32 + i * 18} M${32 + i * 18} 14 L${32 + i * 18} 86" stroke="#c9bda8" stroke-width="1.5"/>`).join('') + '<rect x="50" y="32" width="18" height="18" fill="#d9a55e"/>',
    coins: '<circle cx="38" cy="52" r="24" fill="#c9c3b8" stroke="#8f877c" stroke-width="3"/><circle cx="66" cy="44" r="18" fill="#c98a5a" stroke="#8a5a36" stroke-width="3"/>',
    hide: '<path d="M20 86 L20 40 L50 18 L80 40 L80 86 Z" fill="#e8c9a0" stroke="#9a7650" stroke-width="3"/><circle cx="62" cy="66" r="8" fill="#e9c4a0"/><rect x="34" y="56" width="20" height="30" fill="#8a5a36"/>',
    ten: [0, 1, 2, 3, 4].map(i => `<rect x="${16 + i * 14}" y="16" width="10" height="68" rx="2" fill="#d9a55e" stroke="#a87b3a" stroke-width="1.5"/>`).join(''),
  };
  function chooser(stage, kit, { groups, back }) {
    const scene = KM.makeScene(stage, 'review-chooser');
    const grid = document.createElement('div');
    grid.className = 'chooser';
    scene.append(grid);
    const today = KMCal.iso(KMCal.now());
    const chosen = () => { const c = KMCal.store('chosen'); return c && c.date === today ? c.ids : []; };
    const tiles = {};
    groups.forEach(({ title, tiles: list }) => {
      if (title) {
        const h = document.createElement('h3');
        h.className = 'chooser-group';
        h.textContent = title;
        grid.append(h);
      }
      const box = document.createElement('div');
      box.className = 'chooser-tiles';
      grid.append(box);
      list.forEach(([id, name, icon]) => {
        const built = Object.hasOwn(KM.registry, id);
        const tile = document.createElement('button');
        tile.type = 'button';
        tile.className = 'chooser-tile' + (built ? '' : ' unbuilt') + (chosen().includes(id) ? ' done-today' : '');
        tile.dataset.id = id;
        tile.setAttribute('aria-label', built ? `${name}, ${id}` : `${name}, ${id}, not built yet`);
        tile.innerHTML = `<svg viewBox="0 0 100 100" aria-hidden="true">${ICONS[icon] || ICONS.cards}</svg><span class="chooser-name">${name}</span><span class="chooser-id">${id}</span><i class="chooser-dot" aria-hidden="true"></i>`;
        tile.addEventListener('click', () => {
          kit.sound.unlock();
          if (!built) { tile.classList.add('nudge'); setTimeout(() => tile.classList.remove('nudge'), 400); kit.log({ event: 'chooser-unbuilt', id }); return; }
          const ids = chosen();
          if (!ids.includes(id)) KMCal.store('chosen', { date: today, ids: [...ids, id] });
          kit.sound.tap();
          kit.log({ event: 'chooser-open', id, from: back });
          backTo.set(back);
          setTimeout(() => window.K.open(id), 0);
        });
        tiles[id] = tile;
        box.append(tile);
      });
    });
    return { scene, tiles, destroy() { scene.remove(); } };
  }

  // Back to the list: an adult button in the panel while a part opened from a chooser is on screen.
  const backTo = (() => {
    let from = null;
    let button = null;
    function ensure() {
      if (button) return button;
      const tools = document.getElementById('tools');
      if (!tools) return null;
      button = document.createElement('button');
      button.type = 'button';
      button.className = 'adult-button text-button back-to-list';
      button.textContent = 'Back to the list';
      button.hidden = true;
      button.addEventListener('click', () => { const to = from; from = null; button.hidden = true; if (to) window.K.open(to); });
      tools.prepend(button);
      const stage = document.getElementById('stage');
      new MutationObserver(() => {
        const part = stage.dataset.part;
        if (from && part === from) from = null;
        button.hidden = !from;
      }).observe(stage, { attributes: true, attributeFilter: ['data-part'] });
      return button;
    }
    return { set(id) { from = id; ensure(); }, get from() { return from; } };
  })();

  return { drawPage, album, chooser, backTo, ICONS };
})();

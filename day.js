/* Unit 10's pieces about her day, drawn in code.

   KMDay.PICS[id]() / KMDay.NAMES[id]  little pictures of everyday things (getting dressed, breakfast, math, ...),
                                    each in a box 100 by 100; pictures only, no words on them
   KMDay.sky(part)                  the small sky for morning, afternoon, evening or night
   KMDay.chart(stage, kit)          30.1b's times-of-day chart: four columns and a tray of picture tiles she drags
                                    in and out (five a column at most); kept on this iPad for 30.1c's card
   KMDay.chartIcon()                that chart as a small picture, for 30.1c's direction card
   KMDay.board(stage, kit)          30.2b's Hour, Minute and Second board; tapping a panel lights it
   KMDay.myDay(stage, kit, { edit })  30.3b's My Day chart: rows of a time and a picture; the adult changes either,
                                    Write writes the next time, Add adds a row, a swipe takes one away; kept for 30.4b
   KMDay.paper(stage, kit)          a sheet the adult writes times on (Write) with Parts lighting hour, colon, minutes
   KMTrace.glyphs[':']              the colon, so writeInto can write a time like 9:00 */
const KMDay = (() => {
  const el = (name, attrs = {}, parent) => KMTrace.el(name, attrs, parent);
  const n = v => +(+v).toFixed(1);

  // The colon, written as two dots, top then bottom.
  KMTrace.glyphs[':'] = { w: 26, strokes: [
    { start: [13, 30], segs: [{ d: 'C18 30 19 34 19 37 C19 41 16 43 13 43 C9 43 7 40 7 37 C7 33 9 30 13 30', n: 1, side: 1, at: 0.5 }] },
    { start: [13, 80], segs: [{ d: 'C18 80 19 84 19 87 C19 91 16 93 13 93 C9 93 7 90 7 87 C7 83 9 80 13 80', n: 2, side: 1, at: 0.5 }] }] };

  const skin = '#e9c4a0', hair = '#6b4a31';
  const PICS = {
    wake: () => `<rect x="14" y="56" width="72" height="22" rx="6" fill="#c9b79a"/><rect x="14" y="50" width="24" height="14" rx="5" fill="#fffdf6"/><path d="M38 56 L86 56 L86 66 L38 66 Z" fill="#9fb48c"/><path d="M62 30 A14 14 0 0 1 90 30 Z" fill="#f0c531"/><path d="M58 30 L94 30" stroke="#e8a92f" stroke-width="3"/><circle cx="30" cy="44" r="9" fill="${skin}"/><path d="M21 42 C22 33 38 33 39 42" fill="${hair}"/><rect x="12" y="78" width="6" height="10" fill="#8a5a36"/><rect x="82" y="78" width="6" height="10" fill="#8a5a36"/>`,
    dressed: () => `<path d="M30 20 L42 14 C46 22 54 22 58 14 L70 20 L84 36 L74 44 L68 38 L68 86 L32 86 L32 38 L26 44 L16 36 Z" fill="#7fa3c4" stroke="#55789a" stroke-width="2.5" stroke-linejoin="round"/><path d="M42 14 C46 22 54 22 58 14" fill="none" stroke="#55789a" stroke-width="2.5"/>`,
    breakfast: () => `<path d="M14 46 L86 46 C84 70 68 82 50 82 C32 82 16 70 14 46 Z" fill="#f2ead8" stroke="#b9ab92" stroke-width="2.5"/><ellipse cx="50" cy="46" rx="36" ry="7" fill="#e8d6ac"/>${[[36, 44], [48, 42], [58, 46], [44, 48], [64, 43]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="3.5" fill="#c98a3a"/>`).join('')}<path d="M66 40 L84 16" stroke="#9a958c" stroke-width="4" stroke-linecap="round"/><ellipse cx="86" cy="13" rx="5" ry="7" fill="#9a958c" transform="rotate(35 86 13)"/>`,
    math: () => `<rect x="12" y="30" width="76" height="40" rx="3" fill="#fffdf6" stroke="#6f8a5f" stroke-width="3"/>${[0, 1, 2, 3, 4].map(i => `<line x1="${12 + i * 15.2}" y1="30" x2="${12 + i * 15.2}" y2="70" stroke="#6f8a5f" stroke-width="2"/>`).join('')}<line x1="12" y1="50" x2="88" y2="50" stroke="#6f8a5f" stroke-width="2"/>${[0, 1, 2, 3, 4, 5, 6].map(i => `<rect x="${15 + (i % 5) * 15.2}" y="${33 + Math.floor(i / 5) * 20}" width="9.5" height="14" rx="2" fill="#d9a55e"/>`).join('')}`,
    blocks: () => `<rect x="18" y="58" width="28" height="28" rx="3" fill="#d9a55e" stroke="#a87b3a" stroke-width="2"/><rect x="50" y="58" width="28" height="28" rx="3" fill="#7fa3c4" stroke="#55789a" stroke-width="2"/><rect x="34" y="28" width="28" height="28" rx="3" fill="#d77a6a" stroke="#a8574a" stroke-width="2"/><path d="M48 6 L64 26 L32 26 Z" fill="#6f9a5a" stroke="#4f7a3a" stroke-width="2"/>`,
    lunch: () => `<path d="M14 54 L50 26 L86 54 Z" fill="#e8c98a" stroke="#b9934a" stroke-width="2.5"/><path d="M16 56 L84 56" stroke="#6f9a5a" stroke-width="6" stroke-linecap="round"/><path d="M16 63 L84 63" stroke="#d77a6a" stroke-width="5" stroke-linecap="round"/><path d="M14 68 L86 68 L82 76 L18 76 Z" fill="#e8c98a" stroke="#b9934a" stroke-width="2.5"/>`,
    rest: () => `<path d="M10 60 C10 46 26 42 50 42 C74 42 90 46 90 60 C90 74 74 78 50 78 C26 78 10 74 10 60 Z" fill="#fffdf6" stroke="#b9ab92" stroke-width="2.5"/><path d="M30 60 C40 66 60 66 70 60" fill="none" stroke="#d8ccb6" stroke-width="2"/><text x="64" y="32" font-size="20" font-weight="700" fill="#7f8fa8">z</text><text x="76" y="20" font-size="14" font-weight="700" fill="#7f8fa8">z</text>`,
    outside: () => `<path d="M8 84 L92 84" stroke="#6f9a5a" stroke-width="6" stroke-linecap="round"/><rect x="66" y="46" width="7" height="38" fill="#8a5a36"/><circle cx="70" cy="38" r="20" fill="#6f9a5a"/><circle cx="34" cy="70" r="14" fill="#d77a6a"/><path d="M20 70 C28 64 40 64 48 70 M34 56 C30 64 30 76 34 84" fill="none" stroke="#fffdf6" stroke-width="2.5"/><circle cx="22" cy="20" r="9" fill="#f0c531"/>`,
    art: () => `<path d="M18 60 C10 36 36 14 60 20 C82 26 90 48 76 58 C66 64 62 56 54 62 C46 68 54 80 42 82 C30 84 22 74 18 60 Z" fill="#f2ead8" stroke="#b9ab92" stroke-width="2.5"/><circle cx="36" cy="40" r="6" fill="#d77a6a"/><circle cx="54" cy="32" r="6" fill="#f0c531"/><circle cx="70" cy="42" r="6" fill="#7fa3c4"/><circle cx="32" cy="60" r="6" fill="#6f9a5a"/><path d="M58 88 L86 52" stroke="#8a5a36" stroke-width="5" stroke-linecap="round"/><path d="M84 54 L92 42 L88 58 Z" fill="#7fa3c4"/>`,
    snack: () => `<path d="M50 32 C30 20 12 38 18 60 C24 80 40 86 50 80 C60 86 76 80 82 60 C88 38 70 20 50 32 Z" fill="#c9573f"/><path d="M50 32 L54 14" stroke="#6b4a31" stroke-width="4"/><path d="M54 22 C64 12 76 16 78 22 C68 28 60 26 54 22 Z" fill="#6f9a5a"/><path d="M30 44 C28 52 30 58 34 62" fill="none" stroke="#e8907e" stroke-width="4" stroke-linecap="round"/>`,
    dinner: () => `<ellipse cx="50" cy="58" rx="34" ry="24" fill="#fffdf6" stroke="#b9ab92" stroke-width="2.5"/><ellipse cx="50" cy="58" rx="22" ry="14" fill="#f2ead8"/><circle cx="42" cy="56" r="6" fill="#6f9a5a"/><path d="M48 54 C54 48 64 52 62 60 C60 66 50 66 48 60 Z" fill="#c98a5a"/><path d="M8 34 L8 82 M4 34 L4 46 M12 34 L12 46 M4 46 L12 46" stroke="#9a958c" stroke-width="3" stroke-linecap="round"/><path d="M92 34 C86 40 86 52 92 56 L92 82" fill="none" stroke="#9a958c" stroke-width="3.5" stroke-linecap="round"/>`,
    bath: () => `<path d="M10 50 L90 50 L84 76 C82 82 78 84 72 84 L28 84 C22 84 18 82 16 76 Z" fill="#fffdf6" stroke="#9fb0bc" stroke-width="3"/><path d="M84 50 L84 24 C84 16 74 16 72 24" fill="none" stroke="#9a958c" stroke-width="3.5"/>${[[24, 42, 8], [38, 38, 10], [54, 42, 8], [66, 40, 7], [46, 28, 6]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#e8f2f7" stroke="#9fc4d8" stroke-width="2"/>`).join('')}<path d="M24 84 L22 92 M76 84 L78 92" stroke="#9a958c" stroke-width="4"/>`,
    teeth: () => `<rect x="14" y="62" width="64" height="10" rx="5" fill="#7fa3c4" transform="rotate(-30 46 67)"/><g transform="rotate(-30 46 67)"><rect x="62" y="52" width="20" height="10" rx="2" fill="#fffdf6" stroke="#9fb0bc" stroke-width="2"/>${[0, 1, 2, 3].map(i => `<line x1="${65 + i * 5}" y1="52" x2="${65 + i * 5}" y2="44" stroke="#9fc4d8" stroke-width="2.5"/>`).join('')}</g><path d="M22 30 C22 22 34 20 38 26 C42 20 54 22 54 30 C54 40 50 48 46 50 C44 44 40 42 38 42 C36 42 32 44 30 50 C26 48 22 40 22 30 Z" fill="#fffdf6" stroke="#b9ab92" stroke-width="2.5"/>`,
    pajamas: () => `<path d="M30 16 L42 12 C46 18 54 18 58 12 L70 16 L84 30 L76 38 L68 32 L68 60 L32 60 L32 32 L24 38 L16 30 Z" fill="#b9a6d6" stroke="#8a74b0" stroke-width="2.5" stroke-linejoin="round"/><path d="M32 62 L68 62 L70 92 L54 92 L50 72 L46 92 L30 92 Z" fill="#b9a6d6" stroke="#8a74b0" stroke-width="2.5" stroke-linejoin="round"/>${[[42, 30], [56, 42], [44, 50], [40, 76], [60, 80]].map(([x, y]) => `<path d="M${x} ${y - 4} L${x + 1.5} ${y - 1} L${x + 4} ${y - 1} L${x + 2} ${y + 1} L${x + 3} ${y + 4} L${x} ${y + 2} L${x - 3} ${y + 4} L${x - 2} ${y + 1} L${x - 4} ${y - 1} L${x - 1.5} ${y - 1} Z" fill="#fffdf6"/>`).join('')}`,
    story: () => `<path d="M50 30 C38 22 22 22 10 26 L10 80 C22 76 38 76 50 84 Z" fill="#fffdf6" stroke="#b9ab92" stroke-width="2.5"/><path d="M50 30 C62 22 78 22 90 26 L90 80 C78 76 62 76 50 84 Z" fill="#fffdf6" stroke="#b9ab92" stroke-width="2.5"/>${[40, 50, 60].map(y => `<path d="M18 ${y} C28 ${y - 3} 36 ${y - 3} 42 ${y}" stroke="#c9bda8" stroke-width="2" fill="none"/>`).join('')}<circle cx="70" cy="48" r="9" fill="#e8a92f"/><path d="M60 68 L80 68" stroke="#6f9a5a" stroke-width="4"/>`,
    sleeping: () => `<rect x="10" y="54" width="80" height="22" rx="6" fill="#9fb48c"/><rect x="10" y="48" width="26" height="14" rx="6" fill="#fffdf6"/><circle cx="26" cy="46" r="9" fill="${skin}"/><path d="M17 44 C18 35 34 35 35 44" fill="${hair}"/><path d="M22 47 L25 47 M28 47 L31 47" stroke="#6b4a31" stroke-width="1.6"/><rect x="8" y="40" width="6" height="48" fill="#8a5a36"/><rect x="86" y="54" width="6" height="34" fill="#8a5a36"/><path d="M74 12 A14 14 0 1 0 88 34 A11 11 0 1 1 74 12 Z" fill="#f0d98a"/>`,
    park: () => `<path d="M8 86 L92 86" stroke="#6f9a5a" stroke-width="6" stroke-linecap="round"/><path d="M14 86 L30 14 L70 14 L86 86" fill="none" stroke="#8a5a36" stroke-width="5" stroke-linejoin="round"/><path d="M26 14 L74 14" stroke="#8a5a36" stroke-width="6"/><path d="M42 14 L42 60 M58 14 L58 60" stroke="#9a958c" stroke-width="2.5"/><rect x="36" y="58" width="28" height="7" rx="3" fill="#d77a6a"/>`,
    bed: () => `<rect x="10" y="54" width="80" height="22" rx="6" fill="#7fa3c4"/><rect x="12" y="44" width="24" height="14" rx="6" fill="#fffdf6"/><rect x="8" y="34" width="6" height="54" fill="#8a5a36"/><rect x="86" y="50" width="6" height="38" fill="#8a5a36"/><path d="M62 10 A12 12 0 1 0 74 30 A9 9 0 1 1 62 10 Z" fill="#f0d98a"/><circle cx="84" cy="16" r="2" fill="#f0d98a"/><circle cx="44" cy="20" r="2" fill="#f0d98a"/>`,
  };
  const NAMES = {
    wake: 'waking up', dressed: 'getting dressed', breakfast: 'breakfast', math: 'math', blocks: 'playing with blocks',
    lunch: 'lunch', rest: 'rest', outside: 'playing outside', art: 'an art project', snack: 'a snack', dinner: 'dinner',
    bath: 'a bath', teeth: 'brushing teeth', pajamas: 'pajamas', story: 'a bedtime story', sleeping: 'sleeping',
    park: 'going to the park', bed: 'bedtime',
  };
  const CHART_TILES = ['dressed', 'breakfast', 'math', 'blocks', 'lunch', 'rest', 'outside', 'art', 'snack', 'dinner', 'bath', 'teeth', 'pajamas', 'story', 'sleeping', 'park'];
  const PARTS = ['Morning', 'Afternoon', 'Evening', 'Night'];
  const TINTS = { Morning: '#f6e7b8', Afternoon: '#e3eecf', Evening: '#f3d6c2', Night: '#d6dbea' };
  function sky(part) {
    if (part === 'Morning') return `<rect width="100" height="70" rx="10" fill="#f4e4c2"/><path d="M26 56 A24 24 0 0 1 74 56 Z" fill="#f0b84a"/><path d="M6 56 L94 56" stroke="#9fb48c" stroke-width="5"/>${[-60, -30, 0, 30, 60].map(a => `<path d="M50 26 L50 18" stroke="#f0b84a" stroke-width="4" stroke-linecap="round" transform="rotate(${a} 50 56)"/>`).join('')}`;
    if (part === 'Afternoon') return `<rect width="100" height="70" rx="10" fill="#d7e8f2"/><circle cx="50" cy="30" r="15" fill="#f0c531"/>${[0, 45, 90, 135, 180, 225, 270, 315].map(a => `<path d="M50 9 L50 4" stroke="#e8a92f" stroke-width="4" stroke-linecap="round" transform="rotate(${a} 50 30)"/>`).join('')}<path d="M6 60 L94 60" stroke="#9fb48c" stroke-width="5"/>`;
    if (part === 'Evening') return `<rect width="100" height="70" rx="10" fill="#f0c9a6"/><path d="M30 60 A20 20 0 0 1 70 60 Z" fill="#e0703a"/><path d="M6 60 L94 60" stroke="#8a7a5a" stroke-width="5"/><path d="M10 22 C30 18 50 26 70 20" stroke="#e8a0a0" stroke-width="3" fill="none"/>`;
    return `<rect width="100" height="70" rx="10" fill="#4f5d7a"/><path d="M58 14 A18 18 0 1 0 76 44 A14 14 0 1 1 58 14 Z" fill="#f0d98a"/>${[[18, 16], [30, 40], [86, 18], [20, 56]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2.2" fill="#f4eed8"/>`).join('')}`;
  }

  // A time or number already written, laid out as writeInto lays it, without the stroke-by-stroke drawing.
  function inkText(group, text, box) {
    group.replaceChildren();
    const chars = /^\d+$/.test(String(text)) ? [text] : String(text).split('');
    const scale = box.h / 152;
    const list = chars.map(c => KMTrace.geometry(c).glyph);
    const total = list.reduce((sum, g) => sum + g.w, 0) + (list.length - 1) * 8;
    let x = box.x + box.w / 2 - total * scale / 2;
    list.forEach(glyph => {
      const g = el('g', { transform: `translate(${n(x)} ${n(box.y + 26 * scale)}) scale(${n(scale * 1000) / 1000})` }, group);
      glyph.strokes.forEach(stroke => el('path', { d: KMTrace.strokeD(stroke) }, g));
      x += (glyph.w + 8) * scale;
    });
  }

  // A picture tile: the picture on a small card.
  function tile(id, parent, { x = 0, y = 0, s = 1 } = {}) {
    const g = el('g', { class: 'pic-tile', 'data-pic': id, 'aria-label': NAMES[id], role: 'img', transform: `translate(${n(x)} ${n(y)}) scale(${s})` }, parent);
    g.innerHTML = `<rect class="pic-card" width="100" height="100" rx="12"/>${PICS[id]()}`;
    return g;
  }

  // --- 30.1b: the times-of-day chart ---
  function chart(stage, kit) {
    const d = KM.drawn(stage, kit, { className: 'day-chart' });
    const W = 1000, H = 920, COLW = 240, TS = 92;
    d.size(W, H);
    const sheet = d.g('dc-sheet');
    el('rect', { x: 8, y: 8, width: W - 16, height: 676, rx: 14, class: 'dc-paper' }, sheet);
    PARTS.forEach((part, i) => {
      const x = 20 + i * COLW;
      el('text', { x: x + COLW / 2, y: 52, class: 'dc-head' }, sheet).textContent = part;
      sheet.insertAdjacentHTML('beforeend', `<g transform="translate(${x + COLW / 2 - 40} 66) scale(0.8)">${sky(part)}</g>`);
      if (i) el('line', { x1: x, x2: x, y1: 24, y2: 668, class: 'dc-rule' }, sheet);
    });
    el('rect', { x: 8, y: 700, width: W - 16, height: 212, rx: 14, class: 'dc-tray' }, sheet);
    const tilesG = d.g('dc-tiles');
    const saved = KMCal.store('timesChart') || {};
    const where = {}; // tile → part or null
    CHART_TILES.forEach(id => { where[id] = Object.keys(saved).find(p => saved[p].includes(id)) || null; });
    const tiles = {};
    const trayAt = k => ({ x: 26 + (k % 8) * 120, y: 712 + Math.floor(k / 8) * 100 });
    const slotAt = (part, k) => ({ x: 20 + PARTS.indexOf(part) * COLW + (COLW - TS) / 2, y: 140 + k * 104 });
    function columns() {
      const out = Object.fromEntries(PARTS.map(p => [p, []]));
      (KMCal.store('timesChartOrder') || CHART_TILES).forEach(id => { if (where[id]) out[where[id]].push(id); });
      return out;
    }
    let order = CHART_TILES.slice();
    function layout(animate = true) {
      const cols = Object.fromEntries(PARTS.map(p => [p, []]));
      order.forEach(id => { if (where[id]) cols[where[id]].push(id); });
      CHART_TILES.forEach((id, k) => {
        const g = tiles[id];
        let at;
        if (where[id]) at = slotAt(where[id], cols[where[id]].indexOf(id));
        else at = trayAt(k);
        g.classList.toggle('moving', animate);
        g.setAttribute('transform', `translate(${at.x} ${at.y}) scale(${TS / 100})`);
        g.dataset.x = at.x; g.dataset.y = at.y;
      });
      const keep = Object.fromEntries(PARTS.map(p => [p, cols[p]]));
      KMCal.store('timesChart', keep);
    }
    CHART_TILES.forEach(id => {
      const g = tile(id, tilesG, { s: TS / 100 });
      tiles[id] = g;
      d.drag(g, {
        start() { tilesG.append(g); g.dataset.sx = g.dataset.x; g.dataset.sy = g.dataset.y; },
        move(p, p0) { g.setAttribute('transform', `translate(${n(+g.dataset.sx + p.x - p0.x)} ${n(+g.dataset.sy + p.y - p0.y)}) scale(${TS / 100})`); },
        drop(p) {
          let part = null;
          if (p.y < 690) part = PARTS[Math.max(0, Math.min(3, Math.floor((p.x - 20) / COLW)))];
          if (part && part !== where[id] && Object.values(where).filter(w => w === part).length >= 5) part = where[id];
          where[id] = part;
          order = order.filter(o => o !== id).concat(id);
          layout();
          kit.sound.tap();
          kit.log({ event: 'chart', tile: id, part });
        },
      });
    });
    layout(false);
    return {
      d, scene: d.scene, tiles,
      columns: () => Object.fromEntries(PARTS.map(p => [p, CHART_TILES.filter(id => where[id] === p)])),
      tileCenter(id) { const b = tiles[id].getBoundingClientRect(); return { x: b.left + b.width / 2, y: b.top + b.height / 2 }; },
      columnPoint(part, k = 0) { const at = slotAt(part, k); const q = new DOMPoint(at.x + TS / 2, at.y + TS / 2).matrixTransform(d.svg.getScreenCTM()); return { x: q.x, y: q.y }; },
      again() { CHART_TILES.forEach(id => { where[id] = null; }); layout(); },
      destroy() { d.destroy(); },
    };
  }
  // 30.1c's card: her chart, small, in four columns.
  function chartIcon() {
    const saved = KMCal.store('timesChart') || {};
    let s = '';
    PARTS.forEach((part, i) => {
      s += `<text x="${i * 100 + 50}" y="22" text-anchor="middle" font-size="15" font-weight="700" fill="#5a5048">${part}</text>`;
      (saved[part] || []).forEach((id, k) => { if (PICS[id]) s += `<g transform="translate(${i * 100 + 22} ${32 + k * 60}) scale(0.56)"><rect width="100" height="100" rx="12" fill="#fffdf6" stroke="#d8ccb6" stroke-width="2"/>${PICS[id]()}</g>`; });
      if (i) s += `<line x1="${i * 100}" x2="${i * 100}" y1="8" y2="330" stroke="#d8ccb6" stroke-width="2"/>`;
    });
    return `<svg viewBox="0 0 400 336" aria-hidden="true" class="chart-icon">${s}</svg>`;
  }

  // --- 30.2b: Hour, Minute and Second ---
  function board(stage, kit) {
    const d = KM.drawn(stage, kit, { className: 'time-board' });
    const W = 1050, H = 560;
    d.size(W, H);
    const smallClock = `<circle r="16" fill="#fffdf6" stroke="#6b6156" stroke-width="3"/><path d="M0 0 L0 -10 M0 0 L7 4" stroke="#3f3529" stroke-width="3" stroke-linecap="round"/>`;
    const pictures = {
      Hour: `<g transform="translate(20 110)"><rect width="130" height="110" rx="10" fill="#9a958c"/><rect x="12" y="30" width="106" height="68" rx="6" fill="#3f3a36"/><rect x="24" y="52" width="82" height="34" rx="3" fill="#8a5a36"/>${[0, 1, 2].map(i => `<line x1="${24 + 27 * (i + 1)}" y1="52" x2="${24 + 27 * (i + 1)}" y2="86" stroke="#6b4a31" stroke-width="2"/>`).join('')}<circle cx="24" cy="15" r="6" fill="#d8ccb6"/><circle cx="46" cy="15" r="6" fill="#d8ccb6"/></g>
        <g transform="translate(170 110)"><rect width="120" height="110" rx="10" fill="#9fc48c"/><path d="M60 0 L60 110" stroke="#fffdf6" stroke-width="3"/><circle cx="60" cy="55" r="18" fill="none" stroke="#fffdf6" stroke-width="3"/><circle cx="88" cy="80" r="11" fill="#fffdf6" stroke="#3f3a36" stroke-width="2"/><path d="M83 76 L93 84 M93 76 L83 84" stroke="#3f3a36" stroke-width="2"/></g>
        <g transform="translate(70 250)"><rect width="170" height="110" rx="10" fill="#5a5048"/><rect x="10" y="10" width="150" height="80" rx="4" fill="#8fb9d6"/><path d="M10 70 L50 40 L80 64 L110 36 L160 74 L160 90 L10 90 Z" fill="#6f9a5a"/><rect x="60" y="94" width="50" height="10" fill="#3f3a36"/><text x="125" y="34" font-size="22" font-weight="700" fill="#fffdf6">× 2</text></g>`,
      Minute: `<g transform="translate(30 104)"><rect y="40" width="110" height="70" rx="12" fill="#c9c3b8" stroke="#8a857c" stroke-width="2"/><rect x="20" y="0" width="30" height="50" rx="6" fill="#e3b97a" stroke="#b98a4a" stroke-width="2"/><rect x="58" y="10" width="30" height="40" rx="6" fill="#e3b97a" stroke="#b98a4a" stroke-width="2"/><path d="M20 -16 C24 -10 18 -6 22 0 M66 -8 C70 -2 64 2 68 8" stroke="#b9ab92" stroke-width="2" fill="none"/></g>
        <g transform="translate(170 120)"><path d="M0 70 C0 40 30 30 50 30 L70 0 L100 10 L96 50 C110 54 120 62 120 76 L120 90 L0 90 Z" fill="#7fa3c4" stroke="#55789a" stroke-width="2.5"/><path d="M60 22 C40 36 80 46 66 60 M66 30 C90 34 76 52 56 54" fill="none" stroke="#fffdf6" stroke-width="3"/></g>
        <g transform="translate(70 260)"><rect width="170" height="90" rx="8" fill="#c9a37a" stroke="#8a6a46" stroke-width="2"/><rect x="10" y="10" width="150" height="70" rx="4" fill="#efe4cf"/>${[0, 1, 2, 3, 4].map(i => `<g transform="translate(${30 + i * 26} 18) rotate(8)"><ellipse cx="0" cy="8" rx="7" ry="10" fill="#b9bec4"/><rect x="-2.5" y="16" width="5" height="34" rx="2" fill="#b9bec4"/></g>`).join('')}</g>`,
      Second: `<g transform="translate(40 130)"><path d="M10 10 L250 10 C262 10 270 18 270 30 L270 120 C270 132 262 140 250 140 L80 140 L40 180 L50 140 L10 140 C2 140 -6 132 -6 120 L-6 30 C-6 18 2 10 10 10 Z" fill="#fffdf6" stroke="#b9ab92" stroke-width="3"/><text x="132" y="88" text-anchor="middle" font-size="30" font-weight="700" fill="#5a5048">Mississippi!</text></g>`,
    };
    const panels = {};
    ['Hour', 'Minute', 'Second'].forEach((word, i) => {
      const g = el('g', { class: 'tb-panel', role: 'button', 'aria-label': word, 'data-panel': word, transform: `translate(${10 + i * 350} 10)` }, d.svg);
      g.innerHTML = `<rect class="tb-back" width="330" height="540" rx="18"/><text class="tb-word" x="145" y="70">${word}</text><g transform="translate(292 56)">${smallClock}</g>${pictures[word]}`;
      g.addEventListener('pointerdown', event => {
        event.preventDefault();
        kit.sound.unlock();
        Object.values(panels).forEach(p => p.classList.toggle('dim', p !== g));
        g.classList.add('lit');
        Object.values(panels).forEach(p => { if (p !== g) p.classList.remove('lit'); });
        kit.sound.tap();
        kit.log({ event: 'panel', word });
      });
      panels[word] = g;
    });
    return { d, scene: d.scene, panels, again() { Object.values(panels).forEach(p => p.classList.remove('dim', 'lit')); }, destroy() { d.destroy(); } };
  }

  // --- 30.3b: My Day ---
  const STARTER = [[7, 0, 'wake'], [7, 30, 'breakfast'], [9, 0, 'math'], [12, 0, 'lunch'], [1, 0, 'rest'], [3, 30, 'outside'], [5, 30, 'dinner'], [7, 0, 'bath'], [7, 30, 'story'], [8, 0, 'bed']];
  // The day's order: morning hours from 5, then afternoon and evening (1 to 4 come after 12).
  const dayMinutes = (h, m, pm) => (pm ? ((h % 12) + 12) : (h % 12)) * 60 + m;
  function starterRows() {
    let pm = false, last = 0;
    return STARTER.map(([h, m, pic]) => {
      let t = dayMinutes(h, m, pm);
      if (t < last) { pm = true; t = dayMinutes(h, m, true); }
      last = t;
      return { h, m, pic, pm, tint: null, written: false };
    });
  }
  const timeText = row => `${row.h}:${String(row.m).padStart(2, '0')}`;
  function myDay(stage, kit, { edit = true } = {}) {
    const d = KM.drawn(stage, kit, { className: 'my-day' });
    const W = 1000, ROW = 74, TOP = 120;
    let rows = (KMCal.store('myDay') || starterRows()).map(r => ({ ...r }));
    const save = () => KMCal.store('myDay', rows);
    const sheet = d.g('md-sheet');
    const rowsG = d.g('md-rows');
    const pop = d.g('md-pop');
    let selected = null;
    let writing = false;
    let lit = false;
    function sort() { rows.sort((a, b) => dayMinutes(a.h, a.m, a.pm) - dayMinutes(b.h, b.m, b.pm)); }
    function draw() {
      const H = TOP + Math.max(8, rows.length) * ROW + 30;
      d.size(W, H);
      sheet.innerHTML = `<rect x="8" y="8" width="${W - 16}" height="${H - 16}" rx="14" class="md-paper"/>`;
      el('text', { x: W / 2, y: 82, class: 'md-title' }, sheet).textContent = 'My Day';
      el('text', { x: W - 40, y: 82, class: 'md-count' }, sheet).textContent = `${rows.length} things`;
      rowsG.replaceChildren();
      rows.forEach((row, i) => {
        const y = TOP + i * ROW;
        const g = el('g', { class: 'md-row' + (row === selected ? ' selected' : '') + (lit && row.m === 0 ? ' hour-lit' : ''), 'data-row': i, transform: `translate(0 ${y})` }, rowsG);
        el('rect', { x: 30, y: 4, width: W - 60, height: ROW - 8, rx: 10, class: 'md-band', fill: row.tint ? TINTS[row.tint] : '#fffdf6' }, g);
        const timeG = el('g', { class: 'md-time', role: 'button', 'aria-label': `time ${timeText(row)}` }, g);
        el('rect', { x: 46, y: 8, width: 270, height: ROW - 16, rx: 8, class: 'md-time-back' }, timeG);
        el('text', { x: 181, y: 52, class: 'md-time-faint' }, timeG).textContent = timeText(row);
        const written = el('g', { class: 'md-written written' }, timeG);
        if (row.written) inkText(written, timeText(row), { x: 66, y: 6, w: 230, h: 64 });
        const pic = tile(row.pic, g, { x: 360, y: 5, s: 0.64 });
        pic.setAttribute('role', 'button');
        el('text', { x: 430, y: 48, class: 'md-pic-name' }, g).textContent = KMDay.NAMES[row.pic];
        const tint = el('circle', { cx: W - 70, cy: ROW / 2, r: 20, class: 'md-tint', role: 'button', 'aria-label': 'part of the day', fill: row.tint ? TINTS[row.tint] : '#fffdf6' }, g);
        if (!edit) return;
        d.drag(g, {
          start() { g.classList.add('swiping'); },
          move(p, p0) { g.setAttribute('transform', `translate(${n(Math.min(0, p.x - p0.x))} ${y})`); },
          drop(p, p0) {
            g.classList.remove('swiping');
            if (p0.x - p.x > 220) { rows.splice(rows.indexOf(row), 1); if (selected === row) selected = null; save(); kit.log({ event: 'row-removed', rows: rows.length }); }
            draw();
          },
          tap(p) {
            selected = row;
            if (p.x > W - 100) { const k = [null, ...Object.keys(TINTS)]; row.tint = k[(k.indexOf(row.tint) + 1) % k.length]; save(); draw(); kit.sound.tap(); kit.log({ event: 'tint', tint: row.tint }); }
            else if (p.x < 330) timePicker(row);
            else picPicker(row);
          },
        });
      });
      d.fit();
    }
    function closePop() { pop.replaceChildren(); }
    function timePicker(row) {
      closePop();
      kit.sound.tap();
      const y0 = Math.min(TOP + rows.indexOf(row) * ROW + ROW, d.H - 330);
      el('rect', { x: 40, y: y0, width: 920, height: 300, rx: 16, class: 'md-pop-back' }, pop);
      const choose = (label, x, y, on, fn, cls) => {
        const g = el('g', { class: `md-chip ${cls}` + (on ? ' on' : ''), role: 'button', 'aria-label': label, transform: `translate(${x} ${y})` }, pop);
        el('rect', { width: 64, height: 56, rx: 12 }, g);
        el('text', { x: 32, y: 39 }, g).textContent = label;
        g.addEventListener('pointerdown', event => { event.preventDefault(); event.stopPropagation(); fn(); });
      };
      const redraw = () => { sort(); save(); draw(); timePicker(row); };
      for (let h = 1; h <= 12; h += 1) choose(String(h), 60 + (h - 1) * 74, y0 + 20, row.h === h, () => { row.h = h; row.written = false; redraw(); kit.log({ event: 'time', time: timeText(row) }); }, 'hour');
      for (let k = 0; k < 12; k += 1) choose(':' + String(k * 5).padStart(2, '0'), 60 + k * 74, y0 + 96, row.m === k * 5, () => { row.m = k * 5; row.written = false; redraw(); kit.log({ event: 'time', time: timeText(row) }); }, 'minute');
      choose('am', 60, y0 + 172, !row.pm, () => { row.pm = false; row.written = false; redraw(); }, 'ampm');
      choose('pm', 134, y0 + 172, row.pm, () => { row.pm = true; row.written = false; redraw(); }, 'ampm');
      choose('OK', 836, y0 + 172, false, () => { closePop(); kit.sound.tap(); }, 'ok');
    }
    function picPicker(row) {
      closePop();
      kit.sound.tap();
      const ids = Object.keys(PICS);
      const y0 = Math.min(TOP + rows.indexOf(row) * ROW + ROW, d.H - 250);
      el('rect', { x: 40, y: y0, width: 920, height: 230, rx: 16, class: 'md-pop-back' }, pop);
      ids.forEach((id, k) => {
        const g = tile(id, pop, { x: 56 + (k % 9) * 100, y: y0 + 14 + Math.floor(k / 9) * 104, s: 0.88 });
        g.setAttribute('role', 'button');
        if (id === row.pic) g.classList.add('on');
        g.addEventListener('pointerdown', event => { event.preventDefault(); event.stopPropagation(); row.pic = id; save(); closePop(); draw(); kit.sound.tap(); kit.log({ event: 'picture', pic: id }); });
      });
    }
    async function write() {
      const row = rows.find(r => !r.written);
      if (!row || writing) return;
      writing = true;
      selected = row;
      draw();
      const g = rowsG.querySelector(`[data-row="${rows.indexOf(row)}"] .md-written`);
      await KMTrace.writeInto(g, timeText(row), { x: 66, y: 6, w: 230, h: 64 }, kit);
      row.written = true;
      save();
      writing = false;
    }
    function add() {
      const after = selected || rows[rows.length - 1];
      let t = after ? dayMinutes(after.h, after.m, after.pm) + 30 : 8 * 60;
      t = Math.min(t, 23 * 60 + 55);
      const row = { h: (Math.floor(t / 60) % 12) || 12, m: t % 60, pm: t >= 12 * 60, pic: 'snack', tint: null, written: false };
      rows.push(row);
      sort();
      selected = row;
      save();
      draw();
      kit.sound.tap();
      kit.log({ event: 'row-added', rows: rows.length, time: timeText(row) });
    }
    draw();
    return {
      d, scene: d.scene, write, add,
      get rows() { return rows.map(r => ({ time: timeText(r), pic: r.pic, tint: r.tint, written: r.written })); },
      light(on) { lit = on; draw(); },
      rowPoint(i, part = 'time') { const x = part === 'time' ? 181 : part === 'tint' ? W - 70 : 600; const q = new DOMPoint(x, TOP + i * ROW + ROW / 2).matrixTransform(d.svg.getScreenCTM()); return { x: q.x, y: q.y }; },
      chipPoint(label) { const g = [...pop.querySelectorAll('.md-chip')].find(c => c.getAttribute('aria-label') === label); const b = g.getBoundingClientRect(); return { x: b.left + b.width / 2, y: b.top + b.height / 2 }; },
      again() { rows = starterRows(); selected = null; save(); closePop(); draw(); },
      onShow() { rows = (KMCal.store('myDay') || starterRows()).map(r => ({ ...r })); draw(); },
      destroy() { d.destroy(); },
    };
  }

  // --- A sheet of paper the adult writes times on ---
  function paper(stage, kit, { lines = 6 } = {}) {
    const d = KM.drawn(stage, kit, { className: 'time-paper' });
    const W = 900, LH = 150, H = 40 + lines * LH;
    d.size(W, H);
    el('rect', { x: 8, y: 8, width: W - 16, height: H - 16, rx: 12, class: 'tp-sheet' }, d.svg);
    const linesG = d.g('tp-lines');
    for (let i = 0; i < lines; i += 1) KMTrace.writingLines(linesG, { x: 150, y: 30 + i * LH, w: 600, h: 130 });
    const writtenG = d.g('tp-written');
    const times = [];
    let step = -1;
    let busy = false;
    async function write(h, m = 0) {
      if (busy) return;
      busy = true;
      if (times.length >= lines) { writtenG.replaceChildren(); times.length = 0; }
      const g = el('g', { class: 'tp-time written' }, writtenG);
      const text = `${h}:${String(m).padStart(2, '0')}`;
      times.push({ text, g });
      step = -1;
      await KMTrace.writeInto(g, text, { x: 150, y: 30 + (times.length - 1) * LH, w: 600, h: 130 }, kit);
      const chars = [...g.children];
      chars.forEach((c, i) => c.classList.add(i < String(h).length ? 'tp-hour' : i === String(h).length ? 'tp-colon' : 'tp-minutes'));
      busy = false;
    }
    function parts() {
      const last = times[times.length - 1];
      if (!last) return;
      step = (step + 1) % 3;
      writtenG.querySelectorAll('.part-lit').forEach(c => c.classList.remove('part-lit'));
      last.g.querySelectorAll(['.tp-hour', '.tp-colon', '.tp-minutes'][step]).forEach(c => c.classList.add('part-lit'));
      kit.sound.tap();
      kit.log({ event: 'parts', step: ['hour', 'colon', 'minutes'][step] });
    }
    return {
      d, scene: d.scene, write, parts,
      get times() { return times.map(t => t.text); },
      get busy() { return busy; },
      again() { writtenG.replaceChildren(); times.length = 0; step = -1; },
      destroy() { d.destroy(); },
    };
  }

  return { inkText, PICS, NAMES, PARTS, TINTS, CHART_TILES, sky, tile, chart, chartIcon, board, myDay, paper, starterRows, timeText };
})();

/* Measuring, for Unit 7 (and Unit 8's 23.4a and 29.2a, which measure lines with squares).

   Everything is drawn in a KM.drawn scene, where one inch is U = 40 of the SVG's units, so a thing and the
   units that measure it keep their sizes against each other on every screen.

   KMMeasure.art: the things she measures and the units she measures with, each lying flat from x = 0 to its
   length, centered on y = 0: toothpick, fork, comb, pencil, screwdriver, clip, square, ruler, and more.
   KMMeasure.tools(d, kit, { unit, supply, layer }): a dish (clips) or tray (squares) she drags units from,
     and measuring lines the units settle on, end to end from the line's start, touching, never overlapping.
     addLine(id, { start: {x, y}, angle, length, parent }) → line; line.laid() the laid units in order;
     line.answer the closest whole number of units; line.faint(on) lays the right number faintly;
     dish(box) draws the supply; clear(); onLay(fn). keep: true leaves a square where she drops it along the line
     (29.2a), instead of sliding it to touch the one before.
   KMMeasure.ruler(d, kit, parent, { start, end, foot, y }): the 1-foot ruler walked along a floor. tap()
     leaves a finger at its end and moves it on one length, stopping at the far bound with a gentle bump.
     places() the places it has been (for Count with me); faint(on) shows them all; answer, reset().
   KMMeasure.hands(d, parent, { x, y, side, scale }): an open hand, palm up, that sinks by weight:
     hand.hold(weight) and hand.sinkFor(weight). Things over `limit` pounds can't be lifted.
   KMMeasure.sink(weight): the eased sink, in SVG units. */
const KMMeasure = (() => {
  const U = 40;
  const el = (name, attrs = {}, parent) => KMTrace.el(name, attrs, parent);
  const n = v => +v.toFixed(1);

  // --- The things and the units, lying flat ---
  const art = {
    toothpick: { len: 2.4, h: 0.16, html: L => `<path d="M0 0 L9 -2.6 L${L - 9} -2.6 L${L} 0 L${L - 9} 2.6 L9 2.6 Z" fill="#e2c28c" stroke="#b08a52" stroke-width="1"/>
      <path d="M12 -0.8 L${L - 14} -0.8" stroke="#f3dfb6" stroke-width="1.2"/>` },
    fork: { len: 5, h: 0.9, html: L => `<path d="M2 -5 Q0 0 2 5 L112 6 Q126 6 136 3 L148 4 L148 -4 L136 -3 Q126 -6 112 -6 Z" fill="url(#mz-steel)" stroke="#7c8288" stroke-width="1.2"/>
      <path d="M146 -9 Q150 -13 160 -14 L${L} -14 L${L} -9.5 L164 -9.5 L164 -4.5 L${L} -4.5 L${L} 0 L164 0 L164 4.5 L${L} 4.5 L${L} 9.5 L164 9.5 L164 14 L${L} 14 L160 14 Q150 13 146 9 Z" fill="url(#mz-steel)" stroke="#7c8288" stroke-width="1.2" stroke-linejoin="round"/>
      <path d="M16 -2.6 L104 -3" stroke="#fff" stroke-opacity="0.55" stroke-width="1.6"/>` },
    comb: { len: 6.2, h: 0.75, html: L => `<path d="M0 -14 L${L} -14 L${L} -5 L0 -5 Z" fill="#5d6f7c"/>
      ${Array.from({ length: Math.floor((L - 8) / 6) }, (_, i) => `<rect x="${n(5 + i * 6)}" y="-5" width="3.4" height="${i % 4 === 0 ? 18 : 15}" fill="#5d6f7c"/>`).join('')}
      <path d="M3 -11.5 L${L - 3} -11.5" stroke="#8fa1ae" stroke-width="1.5"/>` },
    pencil: { len: 7.4, h: 0.32, html: L => `<rect x="0" y="-6.5" width="20" height="13" rx="4" fill="#e59a9a"/>
      <rect x="18" y="-7" width="14" height="14" fill="#b9b2a2"/><path d="M21 -7 V7 M25 -7 V7 M29 -7 V7" stroke="#8f887a" stroke-width="1"/>
      <path d="M32 -6.5 L${L - 40} -6.5 L${L - 40} 6.5 L32 6.5 Z" fill="#e8b93c"/>
      <path d="M32 -2.2 L${L - 40} -2.2 M32 2.2 L${L - 40} 2.2" stroke="#c8962a" stroke-width="1.2"/>
      <path d="M${L - 40} -6.5 L${L - 6} -1.4 L${L - 6} 1.4 L${L - 40} 6.5 Z" fill="#e7c9a0"/>
      <path d="M${L - 12} -2.3 L${L} 0 L${L - 12} 2.3 Z" fill="#3f3a36"/>` },
    screwdriver: { len: 9.8, h: 0.9, html: L => `<path d="M2 -14 Q0 0 2 14 L130 15 Q142 15 148 8 L148 -8 Q142 -15 130 -15 Z" fill="#c4553d"/>
      <path d="M10 -9 L136 -9.5 M10 -3 L138 -3 M10 3 L138 3 M10 9 L136 9.5" stroke="#9e3f2c" stroke-width="2.4" stroke-linecap="round"/>
      <path d="M8 -11 L130 -12" stroke="#e9907a" stroke-width="2" stroke-linecap="round" opacity="0.7"/>
      <rect x="148" y="-6" width="16" height="12" fill="#a7adb3"/>
      <path d="M164 -3.2 L${L - 14} -3.2 L${L - 2} -1.2 L${L} 0 L${L - 2} 1.2 L${L - 14} 3.2 L164 3.2 Z" fill="url(#mz-steel)" stroke="#7c8288" stroke-width="1"/>` },
    clip: { len: 1.25, h: 0.4, html: L => `<path d="M${L - 3} -3 L6 -3 Q1 -3 1 1.5 Q1 6 6 6 L${L - 6} 6 Q${L - 1} 6 ${L - 1} 1 Q${L - 1} -4 ${L - 6} -4.5 L9 -4.5 L9 3 L${L - 9} 3"
      fill="none" stroke="#8c949a" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" transform="translate(0 -1)"/>` },
    square: { len: 1, h: 1, html: L => `<rect x="0.6" y="${n(-L / 2 + 0.6)}" width="${L - 1.2}" height="${L - 1.2}" rx="2.5" fill="#e8892f" stroke="#b9661d" stroke-width="1.2"/>
      <path d="M3 ${n(-L / 2 + 3)} L${L - 3} ${n(-L / 2 + 3)}" stroke="#f4b46e" stroke-width="2" stroke-linecap="round"/>` },
  };
  // A unit's own drawing at its length in SVG units.
  const draw = (name, len = art[name].len * U) => art[name].html(len);

  const defs = `<defs><linearGradient id="mz-steel" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e4e7ea"/><stop offset="0.55" stop-color="#b4bac0"/><stop offset="1" stop-color="#8c9399"/></linearGradient>
    <linearGradient id="mz-ruler" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e9cf9c"/><stop offset="1" stop-color="#d2ae72"/></linearGradient>
    <linearGradient id="mz-table" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#caa06e"/><stop offset="1" stop-color="#b98c5a"/></linearGradient></defs>`;
  function install() {
    if (!document.querySelector('.mz-defs')) document.body.insertAdjacentHTML('afterbegin', `<svg class="mz-defs" aria-hidden="true" width="0" height="0" style="position:absolute">${defs}</svg>`);
  }

  // A thing lying flat at (x, y), turned by angle degrees about its left end.
  function thing(name, x, y, angle = 0) {
    return `<g transform="translate(${n(x)} ${n(y)}) rotate(${n(angle)})">${draw(name)}</g>`;
  }

  // The foot ruler: 12 inches long, at a given length per foot, lying from x = 0 to len, its top edge at y = 0.
  function ruler(len, h = len * 0.12) {
    const inch = len / 12;
    const ticks = Array.from({ length: 11 }, (_, i) => `<path d="M${n((i + 1) * inch)} 0 V${n(h * 0.42)}" stroke="#6b4a2b" stroke-width="${n(Math.max(1, len / 220))}"/>`).join('')
      + Array.from({ length: 12 }, (_, i) => `<path d="M${n((i + 0.5) * inch)} 0 V${n(h * 0.22)}" stroke="#6b4a2b" stroke-width="${n(Math.max(0.6, len / 380))}"/>`).join('')
      + Array.from({ length: 12 }, (_, i) => `<text x="${n((i + 1) * inch - inch * 0.16)}" y="${n(h * 0.86)}" font-size="${n(h * 0.32)}" text-anchor="end" fill="#6b4a2b" font-family="${KMArt.ROUND}" font-weight="600">${i + 1}</text>`).join('');
    return `<rect x="0" y="0" width="${n(len)}" height="${n(h)}" rx="${n(h * 0.08)}" fill="url(#mz-ruler)" stroke="#a07b45" stroke-width="${n(Math.max(1, len / 300))}"/>${ticks}`;
  }

  // An open hand, palm up, seen from the side and a little above. Its palm's middle is at (0, 0); it reaches
  // right (side 1) or left (side -1). About 3.2 U across.
  function openHand(side = 1, skin = '#e9c2a0') {
    const s = side;
    return `<g transform="scale(${s} 1)">
      <path d="M-150 54 Q-120 30 -70 20 L-60 30 Q-110 44 -138 70 Z" fill="${skin}" stroke="#b98a68" stroke-width="2"/>
      <path d="M-72 4 Q-74 22 -50 26 L44 22 Q70 20 76 8 Q78 -2 66 -2 L-56 -6 Q-70 -6 -72 4 Z" fill="${skin}" stroke="#b98a68" stroke-width="2"/>
      <path d="M40 -2 Q58 -14 74 -10 Q82 -6 74 2" fill="${skin}" stroke="#b98a68" stroke-width="2"/>
      <path d="M-58 -4 Q-62 -20 -44 -18 L-20 -12" fill="${skin}" stroke="#b98a68" stroke-width="2"/>
      <path d="M-40 6 Q0 12 40 8" stroke="#c99878" stroke-width="2" fill="none" opacity="0.6"/>
      <path d="M-60 12 Q-10 20 50 16" stroke="#fff" stroke-opacity="0.25" stroke-width="5" fill="none"/></g>`;
  }

  // How far a hand sinks under a weight in pounds, eased, in SVG units.
  const sink = weight => Math.min(1.9 * U, 1.6 * U * Math.log(1 + Math.max(0, weight)) / Math.log(5));

  function hands(d, parent, { x, y, side = 1, scale = 1, limit = 10, label = 'open hand' }) {
    const g = el('g', { class: 'weigh-hand', 'aria-label': label }, parent);
    const inner = el('g', { class: 'hand-sink' }, g);
    inner.innerHTML = openHand(side);
    const seat = el('g', { class: 'hand-seat' }, inner);
    let weight = 0;
    function set(w) {
      weight = w;
      const down = w > limit ? 0 : sink(w);
      g.setAttribute('transform', `translate(${n(x)} ${n(y)}) scale(${scale})`);
      inner.style.transform = `translateY(${n(down / scale)}px)`;
    }
    set(0);
    return {
      g, seat, side,
      hold(w) { set(w); },
      get weight() { return weight; },
      move(nx, ny, ns = scale) { x = nx; y = ny; scale = ns; set(weight); },
      // Where the palm's middle is, in SVG units of the scene, now.
      palm() { return { x, y: y + (weight > limit ? 0 : sink(weight)) }; },
    };
  }

  // --- The measuring tools: a supply of units and the lines they settle on ---
  function tools(d, kit, { unit = 'clip', supply = 10, layer, keep = false, u: unitSize = U } = {}) {
    install();
    const len = art[unit].len * unitSize;
    const high = art[unit].h * unitSize;
    const lines = {};
    const units = [];
    let dishG = null;
    let dishBox = null;
    let lay = () => {};
    // The distance from a point to a line, along it (t) and across it (off).
    function along(line, p) {
      const a = line.angle * Math.PI / 180;
      const dx = p.x - line.start.x, dy = p.y - line.start.y;
      return { t: dx * Math.cos(a) + dy * Math.sin(a), off: -dx * Math.sin(a) + dy * Math.cos(a) };
    }
    function placeUnit(u) {
      const line = lines[u.line];
      const list = line.list;
      const k = list.indexOf(u);
      const t = keep ? u.t : k * len;
      const a = line.angle;
      // Squares sit on the line, just below it; clips sit just below it too.
      const off = unit === 'square' ? high / 2 + 2 : high / 2 + 3;
      u.g.setAttribute('transform', `translate(${n(line.start.x)} ${n(line.start.y)}) rotate(${n(a)}) translate(${n(t)} ${n(off)})`);
    }
    function relay(line) { line.list.forEach(placeUnit); }
    function makeUnit() {
      const g = el('g', { class: `m-unit ${unit}`, 'aria-label': unit === 'clip' ? 'paper clip' : 'square block' }, layer);
      g.innerHTML = `<rect x="-2" y="${n(-high / 2 - 6)}" width="${n(len + 4)}" height="${n(high + 12)}" fill="transparent"/>${draw(unit, len)}`;
      return g;
    }
    function nearest(p) {
      let best = null;
      Object.values(lines).forEach(line => {
        if (line.hidden) return;
        const { t, off } = along(line, p);
        const room = 0.75 * unitSize;
        if (t > -unitSize && t < line.length + 2.2 * unitSize && Math.abs(off - high / 2) < room + high / 2) {
          const score = Math.abs(off - high / 2);
          if (!best || score < best.score) best = { line, score, t };
        }
      });
      return best;
    }
    function settle(u, p) {
      const hit = nearest(p);
      if (hit) {
        const line = hit.line;
        if (u.line && u.line !== line.id) lines[u.line].list.splice(lines[u.line].list.indexOf(u), 1);
        if (!line.list.includes(u)) line.list.push(u);
        u.line = line.id;
        if (keep) {
          // A square stays where she drops it, but never overlaps another.
          let t = Math.max(0, hit.t - len / 2);
          const others = line.list.filter(o => o !== u).map(o => o.t).sort((a, b) => a - b);
          for (let tries = 0; tries < 30; tries += 1) {
            const clash = others.find(o => Math.abs(o - t) < len - 0.5);
            if (clash === undefined) break;
            t = t >= clash ? clash + len : clash - len;
            if (t < 0) t = clash + len;
          }
          u.t = t;
          line.list.sort((a, b) => a.t - b.t);
        }
        relay(line);
        kit.sound.tap();
        kit.log({ event: 'laid', line: line.id, n: line.list.length });
        lay(line);
        return true;
      }
      // Off the line: back to the dish, and the units after it close up.
      if (u.line) {
        const line = lines[u.line];
        line.list.splice(line.list.indexOf(u), 1);
        relay(line);
        kit.log({ event: 'taken-off', line: line.id, n: line.list.length });
        lay(line);
      }
      u.g.remove();
      units.splice(units.indexOf(u), 1);
      drawDish();
      t.onSupply?.();
      return false;
    }
    function hook(u) {
      d.drag(u.g, {
        start() { u.g.parentNode.append(u.g); },
        move(p) { u.g.setAttribute('transform', `translate(${n(p.x - len / 2)} ${n(p.y)})`); },
        drop(p) { settle(u, p); },
        tap() {},
      });
    }
    function drawDish() {
      if (!dishG) return;
      const left = supply - units.length;
      const b = dishBox;
      const inner = dishG.querySelector('.dish-units');
      inner.replaceChildren();
      for (let i = 0; i < left; i += 1) {
        const cols = Math.max(1, Math.floor((b.w - 12) / (len + 6)));
        const rows = Math.ceil(supply / cols);
        const col = unit === 'square' ? i % cols : i % 2, rowN = unit === 'square' ? Math.floor(i / cols) : Math.floor(i / 2);
        const x = unit === 'square' ? b.x + b.w / 2 + (col - (cols - 1) / 2) * (len + 6) - len / 2 + (rowN % 2) * 2 : b.x + b.w / 2 - len / 2 + (col ? len * 0.2 : -len * 0.2);
        const y = unit === 'square' ? b.y + b.h / 2 + (rowN - (rows - 1) / 2) * (high + 6) : b.y + b.h * 0.2 + rowN * high * 0.7;
        const turn = unit === 'square' ? (i * 7) % 9 - 4 : (i * 23) % 40 - 20;
        el('g', { transform: `translate(${n(x)} ${n(y)}) rotate(${turn} ${n(len / 2)} 0)`, class: 'dish-unit' }, inner).innerHTML = draw(unit, len);
      }
      dishG.classList.toggle('empty', left <= 0);
    }
    const t = {
      U, len, lines, units,
      get left() { return supply - units.length; },
      // Taking a unit from the supply: the dish here, or a tray outside the SVG (a workbook page).
      beginTake(p) {
        if (units.length >= supply) return false;
        const u = { g: makeUnit(), line: null, t: 0 };
        units.push(u);
        t.taking = u;
        u.g.classList.add('dragging');
        u.g.setAttribute('transform', `translate(${n(p.x - len / 2)} ${n(p.y)})`);
        drawDish();
        t.onSupply?.();
        return true;
      },
      moveTake(p) { t.taking?.g.setAttribute('transform', `translate(${n(p.x - len / 2)} ${n(p.y)})`); },
      endTake(p) {
        const u = t.taking;
        t.taking = null;
        if (!u) return;
        u.g.classList.remove('dragging');
        if (settle(u, p)) hook(u);
        t.onSupply?.();
      },
      onLay(fn) { lay = fn; },
      dish(box, parent = layer) {
        dishBox = box;
        dishG?.remove();
        dishG = el('g', { class: `m-dish ${unit}`, role: 'button', 'aria-label': unit === 'clip' ? 'dish of paper clips' : 'tray of square blocks' }, parent);
        dishG.innerHTML = unit === 'clip'
          ? `<ellipse cx="${n(box.x + box.w / 2)}" cy="${n(box.y + box.h / 2 + 4)}" rx="${n(box.w / 2)}" ry="${n(box.h / 2)}" fill="#5a432d" opacity="0.18"/>
             <ellipse cx="${n(box.x + box.w / 2)}" cy="${n(box.y + box.h / 2)}" rx="${n(box.w / 2)}" ry="${n(box.h / 2)}" fill="#f4efe4" stroke="#c9bba2" stroke-width="2"/>
             <ellipse cx="${n(box.x + box.w / 2)}" cy="${n(box.y + box.h / 2)}" rx="${n(box.w / 2 - 8)}" ry="${n(box.h / 2 - 7)}" fill="#ebe4d5"/><g class="dish-units"></g>`
          : `<rect x="${n(box.x)}" y="${n(box.y)}" width="${n(box.w)}" height="${n(box.h)}" rx="12" fill="url(#mz-table)" stroke="#8a643f" stroke-width="2"/>
             <rect x="${n(box.x + 6)}" y="${n(box.y + 6)}" width="${n(box.w - 12)}" height="${n(box.h - 12)}" rx="8" fill="#7a5638" opacity="0.5"/><g class="dish-units"></g>`;
        drawDish();
        d.drag(dishG, {
          can: () => units.length < supply,
          start: p => t.beginTake(p),
          move: p => t.moveTake(p),
          drop: p => t.endTake(p),
          tap() {},
        });
        return dishG;
      },
      addLine(id, { start, angle = 0, length, parent = layer, show = true, hidden = false }) {
        const line = { id, start, angle, length, list: [], hidden, answer: Math.round(length / len) };
        line.g = el('g', { class: 'm-line', 'data-line': id }, parent);
        if (show) {
          el('path', { d: `M0 0 L${n(length)} 0`, class: 'm-line-mark', transform: `translate(${n(start.x)} ${n(start.y)}) rotate(${n(angle)})` }, line.g);
        }
        line.faintG = el('g', { class: 'm-faint' }, parent);
        line.laid = () => line.list.map(u => u.g);
        line.faint = on => {
          line.faintG.replaceChildren();
          if (!on) return;
          const off = unit === 'square' ? high / 2 + 2 : high / 2 + 3;
          for (let k = 0; k < line.answer; k += 1) {
            el('g', { transform: `translate(${n(start.x)} ${n(start.y)}) rotate(${n(angle)}) translate(${n(k * len)} ${n(off)})` }, line.faintG).innerHTML = draw(unit, len);
          }
        };
        // The faint row's box in the scene's pixels, for Check's ring.
        line.faintBox = () => d.sceneBox(line.faintG);
        line.clear = () => { line.list.splice(0).forEach(u => { u.g.remove(); units.splice(units.indexOf(u), 1); }); line.faint(false); drawDish(); t.onSupply?.(); };
        line.move = (nextStart, nextAngle = line.angle) => {
          line.start = nextStart;
          line.angle = nextAngle;
          line.g.querySelector('.m-line-mark')?.setAttribute('transform', `translate(${n(nextStart.x)} ${n(nextStart.y)}) rotate(${n(nextAngle)})`);
          relay(line);
        };
        line.setLength = value => {
          line.length = value;
          line.answer = Math.round(value / len);
          line.g.querySelector('.m-line-mark')?.setAttribute('d', `M0 0 L${n(value)} 0`);
        };
        line.show = on => { line.hidden = !on; line.g.style.display = on ? '' : 'none'; line.list.forEach(u => { u.g.style.display = on ? '' : 'none'; }); if (!on) line.faint(false); };
        lines[id] = line;
        if (hidden) line.show(false);
        return line;
      },
      clear() { Object.values(lines).forEach(line => line.clear()); },
      // For the browser test: the dish's middle and a line's drop point, in page pixels.
      testPoints(id, k = 0) {
        const line = lines[id];
        const a = line.angle * Math.PI / 180;
        const tt = keep ? k * len + len / 2 : line.list.length * len + len / 2;
        const p = { x: line.start.x + Math.cos(a) * tt - Math.sin(a) * (high / 2 + 2), y: line.start.y + Math.sin(a) * tt + Math.cos(a) * (high / 2 + 2) };
        const m = d.svg.getScreenCTM();
        const q = new DOMPoint(p.x, p.y).matrixTransform(m);
        const db = (dishG || t.trayEl).getBoundingClientRect();
        return { dish: { x: db.left + db.width / 2, y: db.top + db.height / 2 }, drop: { x: q.x, y: q.y } };
      },
    };
    return t;
  }

  // --- The ruler walk ---
  function rulerWalk(d, kit, parent, { start, end, foot, y, label = 'ruler' }) {
    install();
    const g = el('g', { class: 'ruler-walk' }, parent);
    const placesG = el('g', { class: 'ruler-places' }, g);
    const faintG = el('g', { class: 'ruler-faint' }, g);
    const ticksG = el('g', { class: 'ruler-ticks' }, g);
    const h = foot * 0.12;
    const rulerG = el('g', { class: 'foot-ruler', role: 'button', 'aria-label': label }, g);
    rulerG.innerHTML = `<rect x="-4" y="${n(-h * 1.6)}" width="${n(foot + 8)}" height="${n(h * 3.2)}" fill="transparent"/>${ruler(foot, h)}`;
    const finger = el('g', { class: 'ruler-finger' }, g);
    finger.innerHTML = `<path d="M-7 ${n(-h * 2.6)} Q-8 ${n(-h * 0.2)} 0 ${n(h * 0.1)} Q8 ${n(-h * 0.2)} 7 ${n(-h * 2.6)} Z" fill="#e9c2a0" stroke="#b98a68" stroke-width="1.5"/>
      <path d="M-4 ${n(-h * 0.6)} Q0 ${n(-h * 0.2)} 4 ${n(-h * 0.6)}" stroke="#f6e3d2" stroke-width="2" fill="none"/>`;
    let at = start;
    let busy = false;
    const places = [];
    function show() {
      rulerG.setAttribute('transform', `translate(${n(at)} ${n(y - h)})`);
    }
    function reset() {
      at = start;
      places.splice(0).forEach(p => p.remove());
      ticksG.replaceChildren();
      faintG.replaceChildren();
      finger.style.opacity = 0;
      addPlace();
      show();
    }
    function addPlace() {
      const p = el('rect', { x: n(at), y: n(y - h), width: n(foot), height: n(h), rx: 3, class: 'ruler-place', 'aria-label': `foot ${places.length + 1}` }, placesG);
      places.push(p);
    }
    async function tap() {
      if (busy) return;
      busy = true;
      kit.sound.unlock();
      KM.clearReveal(d.scene);
      faintG.replaceChildren();
      if (at + foot * 2 > end + foot * 0.02) {
        // Less than a foot left: the ruler bumps the wall gently and stays.
        rulerG.classList.remove('bump');
        void rulerG.getBoundingClientRect();
        rulerG.classList.add('bump');
        kit.log({ event: 'ruler-bump', places: places.length });
        busy = false;
        return;
      }
      finger.setAttribute('transform', `translate(${n(at + foot)} ${n(y - h)})`);
      finger.style.opacity = 1;
      await KM.wait(300 / kit.drawPace());
      at += foot;
      el('path', { d: `M${n(at)} ${n(y)} V${n(y + h * 0.5)}`, class: 'ruler-tick' }, ticksG);
      show();
      kit.sound.tap();
      addPlace();
      kit.log({ event: 'ruler-move', places: places.length });
      await KM.wait(360 / kit.drawPace());
      finger.style.opacity = 0;
      busy = false;
    }
    d.drag(rulerG, { tap, start() {}, move() {}, drop() { tap(); } });
    reset();
    const answer = Math.round((end - start) / foot);
    return {
      g, tap, reset, places: () => places.slice(),
      answer,
      get count() { return places.length; },
      faint(on) {
        faintG.replaceChildren();
        if (!on) return;
        for (let k = 0; k < answer; k += 1) el('rect', { x: n(start + k * foot), y: n(y - h), width: n(foot), height: n(h), rx: 3, class: 'ruler-faint-place' }, faintG);
      },
      faintBox: () => d.sceneBox(faintG),
      rulerEl: rulerG,
    };
  }


  // --- Squares on a workbook page (pp. 82 to 84, and later pages that measure) ---
  // lines: [{ id, start, angle, length }] in the sheet's units, u: an inch in the sheet's units.
  // A tray of squares sits under the sheet; squares she drags onto the page settle on the nearest line.
  // Check (the page's own button) also lays the right number of squares faintly on each line.
  function pageSquares({ lines: specs, u, supply = 12, keep = false, turn = null }) {
    return function extend(context) {
      const { svg, scene, kit } = context;
      install();
      const layer = el('g', { class: 'm-units page-units' });
      svg.insertBefore(layer, context.ink);
      const lineLayer = el('g', { class: 'm-lines' });
      svg.insertBefore(lineLayer, layer);
      const { local, drag } = KM.dragKit(svg, scene, kit);
      const d = { svg, scene, drag, local, sceneBox(node) { const sb = scene.getBoundingClientRect(), b = node.getBoundingClientRect(); return { x: b.left - sb.left, y: b.top - sb.top, w: b.width, h: b.height }; } };
      const tools = KMMeasure.tools(d, kit, { unit: 'square', supply, layer, keep, u });
      specs.forEach(spec => tools.addLine(spec.id, { ...spec, parent: lineLayer }));
      // The tray, under the sheet.
      const tray = document.createElement('div');
      tray.className = 'square-tray';
      tray.setAttribute('role', 'button');
      tray.setAttribute('aria-label', 'tray of square blocks');
      tools.trayEl = tray;
      context.insert(tray);
      const drawTray = () => {
        tray.replaceChildren(...Array.from({ length: tools.left }, () => { const i = document.createElement('i'); return i; }));
      };
      tools.onSupply = drawTray;
      drawTray();
      tray.addEventListener('pointerdown', event => {
        if (!tools.left) return;
        event.preventDefault();
        kit.sound.unlock();
        try { tray.setPointerCapture(event.pointerId); } catch { /* Synthetic pointers. */ }
        tools.beginTake(local(event));
        const move = e => { if (e.pointerId === event.pointerId) tools.moveTake(local(e)); };
        const up = e => {
          if (e.pointerId !== event.pointerId) return;
          tray.removeEventListener('pointermove', move);
          tray.removeEventListener('pointerup', up);
          tray.removeEventListener('pointercancel', up);
          tools.endTake(local(e));
        };
        tray.addEventListener('pointermove', move);
        tray.addEventListener('pointerup', up);
        tray.addEventListener('pointercancel', up);
      });
      // Check lays faint squares too.
      const check = scene.querySelector('.practice-half .check-button');
      check?.addEventListener('click', () => {
        const on = check.classList.contains('on');
        Object.values(tools.lines).forEach(line => line.faint(on));
      });
      const extra = turn ? turn({ ...context, tools, layer, d }) : {};
      const ext = {
        tools,
        height: () => tray.offsetHeight + 8,
        layout() {
          const m = svg.getScreenCTM();
          const px = m ? Math.min(34, Math.max(22, u * m.a * 0.7)) : 30;
          tray.style.setProperty('--sq', px + 'px');
          extra.layout?.();
        },
        again(half) { if (half === 'practice') { tools.clear(); extra.again?.(); } },
        destroy() { extra.destroy?.(); },
      };
      if (extra.api) Object.defineProperties(ext, Object.getOwnPropertyDescriptors(extra.api));
      return ext;
    };
  }

  return { pageSquares, U, art, draw, thing, ruler, openHand, hands, sink, tools, rulerWalk, install };
})();

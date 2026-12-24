/* Tallies, first used in Unit 4 (12.2b, 12.2c, 12.3a, 14.2a, 14.2b, 14.4b) and reused by Units 6 and 9
   (tallies to 20, Tally War, counting tallies by fives). Everything is drawn in SVG, in a KM.drawn scene or on
   a workbook page.

   KMTally.strokes(n, box, { from }) the neat tallies for n in a box: upright lines, and every fifth slanting
     across the four before it, with a gap after each bundle of five. Each stroke is [x1, y1, x2, y2].
   KMTally.draw(parent, n, box, { kit, from, className }) draws them (from tally `from`), one stroke at a time
     with a pencil's pace when kit is given, or all at once; returns a promise.
   KMTally.faint(parent, n, box) faint neat tallies, for Check.
   KMTally.bundles(n, box) the boxes of each bundle of five and of the rest, for Check's rings.
   KMTally.papers(d, kit) sheets she draws on freehand with a finger or the Pencil (never judged):
     p.add(id, box, { parent, can }) a sheet (box in SVG units); p.lines(id), p.clear(id), p.onLine(fn).
   KMTally.straws(d, kit, parent, { x, y, unit, onTake }) ten straws laid as two tallies of five (14.4b): four
     upright straws in each bundle and one across them on top. She drags straws off to the side; an upright
     straw can't move while the crossing straw lies on it. s.left, s.take(k), s.reset(), s.box(). */
const KMTally = (() => {
  const el = (name, attrs = {}, parent) => KMTrace.el(name, attrs, parent);
  const n1 = v => +v.toFixed(1);

  function layoutOf(n, box) {
    const bundles = Math.ceil(Math.max(1, n) / 5);
    const h = box.h;
    // An upright every s; a bundle is 4 uprights (3s wide) and a gap of 1.7s.
    const s = Math.min(h * 0.24, box.w / (bundles * 3 + (bundles - 1) * 1.7 + 0.9));
    const total = bundles * 3 * s + (bundles - 1) * 1.7 * s;
    const x0 = box.x + Math.max(s * 0.45, (box.w - total) / 2);
    return { s, x0, h, y: box.y };
  }
  function strokes(n, box, { left = false } = {}) {
    const { s, h, y } = layoutOf(n, box);
    let { x0 } = layoutOf(n, box);
    if (left) x0 = box.x + s * 0.45;
    const out = [];
    for (let i = 0; i < n; i += 1) {
      const b = Math.floor(i / 5), k = i % 5;
      const bx = x0 + b * 4.7 * s;
      if (k < 4) out.push([bx + k * s, y + h * 0.06, bx + k * s + s * 0.04, y + h * 0.94]);
      else out.push([bx - s * 0.5, y + h * 0.74, bx + 3.5 * s, y + h * 0.26]);
    }
    return out.map(p => p.map(n1));
  }
  function bundles(n, box) {
    const { s, x0, h, y } = layoutOf(n, box);
    const out = [];
    for (let b = 0; b * 5 < n; b += 1) {
      const k = Math.min(5, n - b * 5);
      const bx = x0 + b * 4.7 * s;
      out.push({ x: bx - (k === 5 ? s * 0.5 : s * 0.2), y, w: (k === 5 ? 4 * s : (Math.min(k, 4) - 1) * s + s * 0.4), h, n: k });
    }
    return out;
  }
  async function draw(parent, n, box, { kit = null, from = 0, className = 'tally', left = false } = {}) {
    const list = strokes(n, box, { left });
    for (let i = from; i < list.length; i += 1) {
      const [x1, y1, x2, y2] = list[i];
      const line = el('path', { d: `M${x1} ${y1} L${x2} ${y2}`, class: className }, parent);
      if (kit) {
        const length = Math.hypot(x2 - x1, y2 - y1);
        const speed = 260 * kit.drawPace();
        line.style.strokeDasharray = `${length} ${length + 10}`;
        line.style.strokeDashoffset = length;
        line.getBoundingClientRect();
        line.style.transition = `stroke-dashoffset ${length / speed}s ease-in-out`;
        line.style.strokeDashoffset = 0;
        kit.sound.tap();
        await new Promise(done => setTimeout(done, (length / speed * 1000 + 260) / 1));
      }
    }
  }
  function faint(parent, n, box, opts = {}) {
    strokes(n, box, opts).forEach(([x1, y1, x2, y2]) => el('path', { d: `M${x1} ${y1} L${x2} ${y2}`, class: 'tally-faint' }, parent));
  }

  // --- Sheets she draws tallies on ---
  function papers(d, kit) {
    const list = {};
    let current = null;
    let lineFn = () => {};
    const toLocal = (paper, [x, y]) => {
      const m = paper.parent.getScreenCTM().inverse().multiply(d.svg.getScreenCTM());
      const p = new DOMPoint(x, y).matrixTransform(m);
      return [n1(p.x), n1(p.y)];
    };
    KMTrace.inkSurface(d.svg, kit, {
      start(point) {
        const hit = Object.values(list).find(paper => {
          if (paper.can && !paper.can()) return false;
          if (!paper.parent.isConnected) return false;
          const [x, y] = toLocal(paper, point);
          const b = paper.box;
          return x >= b.x && x <= b.x + b.w && y >= b.y && y <= b.y + b.h;
        });
        if (!hit) return false;
        KM.clearReveal(d.scene);
        current = { paper: hit, points: [toLocal(hit, point)] };
        current.path = el('path', { class: 'pencil' }, hit.ink);
        current.path.setAttribute('d', KMTrace.inkPath(current.points));
        return true;
      },
      move(points) {
        current.points.push(...points.map(p => toLocal(current.paper, p)));
        current.path.setAttribute('d', KMTrace.inkPath(current.points));
      },
      end() {
        if (current.points.length === 1) current.points.push([current.points[0][0] + 0.1, current.points[0][1] + 0.1]);
        current.path.setAttribute('d', KMTrace.inkPath(current.points));
        current.paper.lines.push({ points: current.points, path: current.path });
        kit.log({ event: 'tally-line', paper: current.paper.id, lines: current.paper.lines.length });
        lineFn(current.paper.id, current.paper.lines.length);
        current = null;
      },
      cancel() { current?.path.remove(); current = null; },
    });
    return {
      add(id, box, { parent = d.svg, can = null } = {}) {
        const ink = el('g', { class: 'tally-ink', 'data-paper': id }, parent);
        list[id] = { id, box, parent, can, ink, lines: [] };
        return list[id];
      },
      lines: id => list[id]?.lines || [],
      clear(id) { (id ? [list[id]] : Object.values(list)).forEach(p => { if (!p) return; p.lines.splice(0).forEach(l => l.path.remove()); }); },
      onLine(fn) { lineFn = fn; },
      list,
    };
  }

  // --- Straws laid as tallies (14.4b) ---
  // A straw lying from (0, 0) along +x, `len` long: a soft striped tube.
  const strawArt = (len, w, color) => `<rect x="0" y="${n1(-w / 2)}" width="${n1(len)}" height="${n1(w)}" rx="${n1(w / 2)}" fill="${color}" stroke="#00000026" stroke-width="1.2"/>
    <path d="M${n1(w * 0.6)} ${n1(-w * 0.18)} H${n1(len - w * 0.6)}" stroke="#ffffff" stroke-opacity="0.55" stroke-width="${n1(w * 0.22)}" stroke-linecap="round"/>`;
  function straws(d, kit, parent, { x, y, unit = 40, color = '#e9a3a3', side = { x: 0, y: 0, w: 100, h: 100 }, onTake = () => {}, can = () => true }) {
    const g = el('g', { class: 'straw-tallies' }, parent);
    const len = unit * 2.6, w = unit * 0.24, s = unit * 0.5;
    let items = [];
    let taken = 0;
    function build() {
      g.replaceChildren();
      items = [];
      taken = 0;
      for (let b = 0; b < 2; b += 1) {
        const bx = x + b * (s * 3 + unit * 1.1);
        const ups = [];
        // Each straw is an outer group (moved while dragged) around its laid place.
        const straw = (cls, label, place, L) => {
          const node = el('g', { class: cls, 'aria-label': label }, g);
          const lay = el('g', { transform: place }, node);
          lay.innerHTML = strawArt(L, w, color);
          return { node, lay };
        };
        for (let k = 0; k < 4; k += 1) {
          ups.push({ ...straw('tally-straw', 'straw', `translate(${n1(bx + k * s)} ${n1(y)}) rotate(90)`, len), bundle: b, k, across: false });
        }
        const across = straw('tally-straw across', 'crossing straw', `translate(${n1(bx - s * 0.7)} ${n1(y + len * 0.72)}) rotate(-34)`, len * 0.98);
        items.push(...ups, { ...across, bundle: b, k: 4, across: true });
      }
      items.forEach(item => {
        d.drag(item.node, {
          can: () => can() && !item.off && free(item),
          start() { item.node.parentNode.append(item.node); },
          move(p, p0) { item.node.setAttribute('transform', `translate(${n1(p.x - p0.x)} ${n1(p.y - p0.y)})`); },
          drop(p) {
            item.node.setAttribute('transform', '');
            if (p.x > side.x && p.x < side.x + side.w && p.y > side.y && p.y < side.y + side.h) takeItem(item);
          },
        });
      });
    }
    // An upright straw is free once its bundle's crossing straw is off.
    const free = item => item.across || items.find(o => o.across && o.bundle === item.bundle).off;
    function takeItem(item) {
      item.off = true;
      taken += 1;
      item.node.classList.add('off');
      const k = taken - 1;
      item.node.setAttribute('transform', '');
      item.lay.setAttribute('transform', `translate(${n1(side.x + 14 + (k % 10) * (side.w - 28) / 10)} ${n1(side.y + side.h * 0.12)}) rotate(${84 + (k % 3) * 4})`);
      kit.sound.tap();
      kit.log({ event: 'straw-off', left: 10 - taken, across: item.across });
      onTake(10 - taken);
    }
    // The next straw she would take: a crossing straw first, then the upright ones from the right.
    function nextItem() {
      for (let b = 1; b >= 0; b -= 1) {
        const left = items.filter(o => o.bundle === b && !o.off);
        if (!left.length) continue;
        const across = left.find(o => o.across);
        if (across) return across;
        return left.sort((a, c) => c.k - a.k)[0];
      }
      return null;
    }
    build();
    return {
      g,
      get left() { return 10 - taken; },
      take(k = 1) { for (let i = 0; i < k; i += 1) { const it = nextItem(); if (it) takeItem(it); } },
      next: nextItem,
      reset: build,
      items: () => items,
      box: () => ({ x: x - s, y, w: s * 3 * 2 + unit * 1.1 + s * 2, h: len }),
    };
  }

  return { strokes, draw, faint, bundles, papers, straws, strawArt };
})();

/* The 100 Chart (Blackline Master 8), first used in Unit 9 (26.1c on) and again in Unit 10's warm-ups (29.4a,
   30.2a, 31.3a). A 10 by 10 grid, 1 to 10 across the top and 91 to 100 across the bottom, thin rules, and each
   numeral in the tracing tool's own strokes. It is one SVG: 100 cell rectangles, 100 numeral paths and one path
   for the rules, so even the old iPad draws it quickly. Pennies (or blocks) that cover a number sit over it.

   KM.chart100(container, kit, { tap, hold, className, onTap }) → chart
     tap      true: her tap lights a square, and a second tap puts the light out (default true)
     hold     true: a long press lights the square's whole column, and another long press clears it
     onTap(n) called after each tap on a square (after it lights), with the number
     chart.el, chart.svg; chart.place(box) lays the chart square and centered in a box of container pixels
     chart.light(n, on), chart.toggle(n), chart.lit() → the lit numbers, chart.clearLight()
     chart.column(c, on)        column c (1 to 10) lit or not
     chart.count({ by, end, from }) → Promise (true when it ran to the end): one square a beat (kit.pace),
                                each passed square staying lit and the current one brighter; by 2, 5 or 10 lights
                                only the multiples. A tap on the chart pauses and resumes it.
     chart.stop(), chart.counting, chart.paused
     chart.ring(list), chart.clearRings()   Check's faint rings
     chart.tint(list), chart.clearTint()    a soft gold on squares (28.4c's picture)
     chart.cover(n, { kind, drop })        a penny (kind 'penny', default) or a maple block (kind 'block') over n;
                                drop: true lets it fall into place. chart.lift(n) slides it aside, showing the
                                number; chart.uncover(n) takes it away; chart.covers() → the covered numbers (not
                                lifted); chart.lifted() → the lifted ones; chart.clearCovers()
     chart.cellBox(n) (container pixels), chart.cellPoint(n) (page pixels), chart.cellAt(clientX, clientY)
     chart.reset()              lights, rings, tints and covers all cleared

   KM.chartScene(stage, kit, { className, counts, end, chart }) a scene holding a chart and her count buttons:
     counts   any of 'one' (Count with me), 'two' (Count by 2s), 'five' (Count by 5s), 'ten' (Count by 10s)
     end      where the counts stop (30, 50, 100); handle.setEnd(n) changes it
     Handle: scene, chart, row, buttons, setEnd(n), end, count(by), layout(box?) (box: where the chart goes,
       default the whole scene above the buttons), destroy().

   KM.chartPart({ end, ends, counts, className }) a ready part: the chart and its count buttons, with the amount
     picker's Count to (ends, default 10 to 100 by tens) and Again clearing the lights.
   KM.hiddenNumbers({ rounds, kind, counts, end }) a ready part (28.4b, 29.4a, 31.3a): rounds is a list of lists
     of numbers; Hide covers the round's numbers (kind 'penny' or 'block'), she taps a cover to lift it; Next
     round moves to the next list. The panel's note names how many are hidden. With covered: true (29.4a, 31.3a)
     the first list is covered when the chart opens, with no Hide and no Next round; Again covers it again. */
(() => {
  const wait = ms => new Promise(done => setTimeout(done, ms));
  const SVGNS = 'http://www.w3.org/2000/svg';
  const make = (name, attrs = {}, parent) => {
    const node = document.createElementNS(SVGNS, name);
    Object.entries(attrs).forEach(([k, v]) => node.setAttribute(k, v));
    if (parent) parent.append(node);
    return node;
  };

  // A number's strokes as one path, its digits side by side as the tracing tool composes them.
  const shiftD = (d, dx) => d.replace(/(-?[\d.]+) (-?[\d.]+)/g, (_, x, y) => `${+(+x + dx).toFixed(1)} ${y}`);
  function numberPath(n) {
    const G = KMTrace.glyphs;
    const digits = String(n).split('');
    const parts = [];
    let edge = null, last = null;
    digits.forEach(d => {
      const left = d === '1' ? 20 : 3, right = d === '1' ? 20 : G[d].w - 3;
      const at = edge === null ? (d === '1' ? 12 : 3) : edge + (last === '1' || d === '1' ? 27 : 14);
      const dx = at - left;
      G[d].strokes.forEach(s => parts.push(`M${s.start[0] + dx} ${s.start[1]} ${s.segs.map(seg => shiftD(seg.d, dx)).join(' ')}`));
      edge = right + dx;
      last = d;
    });
    return { d: parts.join(' '), w: edge + (last === '1' ? 12 : 3) };
  }
  const paths = {};
  const pathOf = n => paths[n] || (paths[n] = numberPath(n));
  const rc = n => ({ r: Math.floor((n - 1) / 10), c: (n - 1) % 10 });

  KM.chart100 = function chart100(container, kit, { tap = true, hold = true, className = '', onTap = null } = {}) {
    const el = document.createElement('div');
    el.className = `chart100 ${className}`.trim();
    container.append(el);
    const svg = make('svg', { viewBox: '-8 -8 1016 1016', class: 'chart-svg', role: 'img', 'aria-label': 'the 100 chart' }, el);
    make('rect', { x: -6, y: -6, width: 1012, height: 1012, rx: 10, class: 'ch-paper' }, svg);
    const cellsG = make('g', { class: 'ch-cells' }, svg);
    const tintG = make('g', { class: 'ch-tints' }, svg);
    let grid = '';
    for (let k = 1; k < 10; k += 1) grid += `M${k * 100} 0 V1000 M0 ${k * 100} H1000 `;
    make('path', { d: grid, class: 'ch-grid' }, svg);
    make('rect', { x: 0, y: 0, width: 1000, height: 1000, class: 'ch-edge' }, svg);
    const numsG = make('g', { class: 'ch-nums' }, svg);
    const ringG = make('g', { class: 'ch-rings' }, svg);
    const S = 0.4;
    const cells = [null];
    for (let n = 1; n <= 100; n += 1) {
      const { r, c } = rc(n);
      cells.push(make('rect', { x: c * 100, y: r * 100, width: 100, height: 100, class: 'ch-cell', 'data-n': n }, cellsG));
      const { d, w } = pathOf(n);
      make('path', { d, transform: `translate(${c * 100 + 50 - w * S / 2} ${r * 100 + 30}) scale(${S})`, 'data-n': n }, numsG);
    }
    const lit = new Set();
    const covers = new Map();
    let size = 300, origin = { x: 0, y: 0 };
    let run = 0, counting = false, paused = false;

    function place(box) {
      size = Math.max(60, Math.min(box.w, box.h));
      origin = { x: box.x + (box.w - size) / 2, y: box.y + (box.h - size) / 2 };
      Object.assign(el.style, { left: origin.x + 'px', top: origin.y + 'px', width: size + 'px', height: size + 'px' });
      // The numerals' line keeps about the same weight on a small chart as on a large one.
      const cellPx = size / 10.16;
      numsG.style.strokeWidth = Math.max(1.5, Math.min(3.4, cellPx * 0.055)) / (cellPx / 100) / S;
      covers.forEach(layoutCover);
      return { ...origin, size };
    }
    const cellPx = () => size / 10.16;
    function cellBox(n) {
      const { r, c } = rc(n), u = size / 1016;
      return { x: origin.x + (8 + c * 100) * u, y: origin.y + (8 + r * 100) * u, w: 100 * u, h: 100 * u };
    }
    function cellPoint(n) {
      const b = el.getBoundingClientRect(), u = b.width / 1016, { r, c } = rc(n);
      return { x: b.left + (8 + c * 100 + 50) * u, y: b.top + (8 + r * 100 + 50) * u };
    }
    function cellAt(x, y) {
      const b = el.getBoundingClientRect(), u = b.width / 1016;
      const c = Math.floor(((x - b.left) / u - 8) / 100), r = Math.floor(((y - b.top) / u - 8) / 100);
      return r >= 0 && r < 10 && c >= 0 && c < 10 ? r * 10 + c + 1 : null;
    }
    function light(n, on = true) {
      if (!cells[n]) return;
      if (on) lit.add(n); else lit.delete(n);
      cells[n].classList.toggle('lit', on);
    }
    const toggle = n => light(n, !lit.has(n));
    function clearLight() { [...lit].forEach(n => light(n, false)); cells.forEach(c => c?.classList.remove('now')); }
    function column(c, on) { for (let r = 0; r < 10; r += 1) light(r * 10 + c, on); }
    function ring(list) {
      clearRings();
      list.forEach(n => { const { r, c } = rc(n); make('circle', { cx: c * 100 + 50, cy: r * 100 + 50, r: 44, class: 'ch-ring' }, ringG); });
      kit.log({ event: 'chart-ring', list });
    }
    function clearRings() { ringG.replaceChildren(); }
    function tint(list) {
      clearTint();
      list.forEach(n => { const { r, c } = rc(n); make('rect', { x: c * 100 + 3, y: r * 100 + 3, width: 94, height: 94, rx: 8, class: 'ch-tint' }, tintG); });
    }
    function clearTint() { tintG.replaceChildren(); }

    // --- Covers: a penny or a block over a number ---
    function layoutCover(cover, n) {
      // A cover sits inside the chart's own box, so its place is measured from the chart's corner.
      const b = cellBox(n), s = b.w * (cover.kind === 'block' ? 0.78 : 0.86);
      KM.fit(cover.el, { x: b.x - origin.x + (b.w - s) / 2, y: b.y - origin.y + (b.h - s) / 2, w: s, h: s });
    }
    function cover(n, { kind = 'penny', drop = false } = {}) {
      uncover(n);
      const node = kind === 'block' ? KM.block('maple', 'a block on the chart') : KM.svgPiece(TKSmall.penny(), 'a penny on the chart', 'chart-penny');
      node.classList.add('chart-cover');
      node.dataset.n = n;
      if (drop) node.classList.add('dropping');
      const c = { el: node, kind, lifted: false };
      covers.set(n, c);
      el.append(node);
      layoutCover(c, n);
      if (drop) setTimeout(() => node.classList.remove('dropping'), 700);
      return node;
    }
    function lift(n) {
      const c = covers.get(n);
      if (!c || c.lifted) return false;
      c.lifted = true;
      c.el.classList.add('lifted');
      kit.sound.tap();
      kit.log({ event: 'chart-lift', n });
      return true;
    }
    function uncover(n) { const c = covers.get(n); if (c) { c.el.remove(); covers.delete(n); } }
    const covered = () => [...covers].filter(([, c]) => !c.lifted).map(([n]) => n);
    const lifted = () => [...covers].filter(([, c]) => c.lifted).map(([n]) => n);
    function clearCovers() { [...covers.keys()].forEach(uncover); }

    // --- Counting: one square a beat; each passed square stays lit ---
    async function count({ by = 1, end = 30, from = by } = {}) {
      const id = ++run;
      clearLight();
      clearRings();
      counting = true;
      paused = false;
      el.classList.add('is-counting');
      kit.log({ event: 'chart-count', by, end });
      let prev = null;
      for (let n = from; n <= end; n += by) {
        if (id !== run) return false;
        if (prev) cells[prev].classList.remove('now');
        light(n, true);
        cells[n].classList.add('now');
        prev = n;
        kit.sound.tap();
        kit.log({ event: 'chart-lit', n });
        await wait(kit.pace());
        while (paused && id === run) await wait(80);
      }
      if (id !== run) return false;
      if (prev) cells[prev].classList.remove('now');
      counting = false;
      el.classList.remove('is-counting');
      kit.log({ event: 'chart-count-end', by, end });
      return true;
    }
    function stop() { run += 1; counting = false; paused = false; el.classList.remove('is-counting', 'paused'); cells.forEach(c => c?.classList.remove('now')); }

    // --- Her touch: a tap lights a square; a long press lights its column; a tap on a cover lifts it ---
    let press = null;
    el.addEventListener('pointerdown', event => {
      if (event.button > 0 || press) return;
      kit.sound.unlock();
      const n = cellAt(event.clientX, event.clientY);
      if (counting) {
        paused = !paused;
        el.classList.toggle('paused', paused);
        kit.log({ event: paused ? 'chart-pause' : 'chart-resume' });
        return;
      }
      if (!n) return;
      event.preventDefault();
      press = { n, id: event.pointerId, x: event.clientX, y: event.clientY, long: false };
      if (hold) press.timer = setTimeout(() => {
        if (!press) return;
        press.long = true;
        const col = (n - 1) % 10 + 1;
        const on = !Array.from({ length: 10 }, (_, r) => r * 10 + col).every(k => lit.has(k));
        column(col, on);
        kit.sound.tap();
        kit.log({ event: 'chart-column', column: col, on });
      }, 560);
    });
    const release = event => {
      if (!press || event.pointerId !== press.id) return;
      clearTimeout(press.timer);
      const p = press;
      press = null;
      if (p.long || event.type === 'pointercancel') return;
      if (Math.hypot(event.clientX - p.x, event.clientY - p.y) > 14) return;
      const c = covers.get(p.n);
      if (c && !c.lifted) { lift(p.n); onTap?.(p.n, 'lift'); return; }
      if (!tap) { onTap?.(p.n); return; }
      KM.clearReveal(container.closest('.scene') || container);
      toggle(p.n);
      kit.sound.tap();
      kit.log({ event: 'chart-tap', n: p.n, lit: lit.has(p.n) });
      onTap?.(p.n);
    };
    el.addEventListener('pointerup', release);
    el.addEventListener('pointercancel', release);
    el.addEventListener('pointermove', event => {
      if (press && Math.hypot(event.clientX - press.x, event.clientY - press.y) > 14) { clearTimeout(press.timer); }
    });

    return {
      el, svg, place, light, toggle, lit: () => [...lit].sort((a, b) => a - b), clearLight, column, count, stop,
      get counting() { return counting; }, get paused() { return paused; },
      ring, clearRings, tint, clearTint, cover, lift, uncover, covers: covered, lifted, clearCovers,
      cellBox, cellPoint, cellAt, cellPx,
      reset() { stop(); clearLight(); clearRings(); clearTint(); clearCovers(); },
      destroy() { stop(); el.remove(); },
    };
  };

  // --- A scene with the chart and her count buttons ---
  const LABELS = { one: 'Count with me', two: 'Count by 2s', five: 'Count by 5s', ten: 'Count by 10s' };
  const STEP = { one: 1, two: 2, five: 5, ten: 10 };
  KM.countByButton = which => (which === 'one' ? KM.countButton()
    : KM.childButton(LABELS[which], `count-by by-${STEP[which]}`, '<span class="count-icon skip" aria-hidden="true"><i></i><i></i></span>'));
  KM.chartScene = function chartScene(stage, kit, { className = '', counts = ['one'], end: firstEnd = 30, chart: chartOptions = {}, extraButtons = [], layout: custom = null } = {}) {
    const scene = KM.makeScene(stage, `chart-scene ${className}`.trim());
    const chart = KM.chart100(scene, kit, chartOptions);
    const buttons = {};
    counts.forEach(which => { buttons[which] = KM.countByButton(which); });
    const row = KM.buttonRow(scene, [...counts.map(w => buttons[w]), ...extraButtons]);
    let end = firstEnd;
    function layout() {
      const w = scene.clientWidth, h = scene.clientHeight - row.offsetHeight - 14;
      if (!w || h <= 0) return;
      if (custom) custom({ w, h }, chart);
      else chart.place({ x: 0, y: 0, w, h });
    }
    async function count(which) {
      KM.clearReveal(scene);
      kit.roundNote('');
      const done = await chart.count({ by: STEP[which], end });
      if (done) kit.roundNote(`${LABELS[which]}: to ${end}.`);
      return done;
    }
    counts.forEach(which => buttons[which].addEventListener('click', () => { kit.sound.unlock(); count(which); }));
    const observer = KM.watchSize(scene, layout);
    layout();
    return {
      scene, chart, row, buttons, count, layout,
      get end() { return end; },
      setEnd(n) { end = n; chart.stop(); kit.log({ event: 'chart-end', end }); },
      destroy() { chart.stop(); observer.disconnect(); scene.remove(); },
    };
  };

  const TENS = [10, 20, 30, 40, 50, 60, 70, 80, 90, 100];
  KM.chartPart = ({ end = 30, ends = TENS, counts = ['one'], className = '' } = {}) => ({
    amounts: { label: 'Count to', values: ends, sequence: [end, ...ends.filter(v => v !== end)] },
    mount(stage, kit) {
      const s = KM.chartScene(stage, kit, { className, counts, end });
      return {
        setAmount(n) { s.setEnd(n); },
        again() { s.chart.reset(); kit.roundNote(''); },
        destroy: s.destroy,
        chart: s.chart, scene: s.scene, count: s.count, get end() { return s.end; },
      };
    },
  });

  KM.hiddenNumbers = ({ rounds, kind = 'penny', counts = [], end = 100, className = '', covered = false }) => ({
    rounds: !covered,
    actions: covered ? [] : [{ id: 'hide', label: 'Hide' }],
    mount(stage, kit) {
      const s = KM.chartScene(stage, kit, { className: `hidden-numbers ${className}`.trim(), counts, end, chart: { tap: true, hold: false } });
      let round = 0;
      const note = () => kit.roundNote(covered ? `${rounds[round].length} numbers under ${kind === 'block' ? 'blocks' : 'pennies'}.`
        : `Round ${round + 1}: ${rounds[round].length === 1 ? 'one number' : `${rounds[round].length} numbers`} to hide.`);
      function hide() {
        s.chart.stop();
        s.chart.clearLight();
        s.chart.clearCovers();
        KM.clearReveal(s.scene);
        rounds[round].forEach((n, i) => setTimeout(() => s.chart.cover(n, { kind, drop: true }), i * 70));
        kit.sound.tap();
        kit.log({ event: 'hide', round, numbers: rounds[round] });
      }
      note();
      // covered (29.4a, 31.3a): the numbers are under their covers when the chart opens, and Again covers them again.
      if (covered) hide();
      return {
        setAmount() {},
        nextRound() { round = (round + 1) % rounds.length; s.chart.reset(); note(); kit.log({ event: 'hidden-round', round }); },
        action(id) { if (id === 'hide') hide(); },
        again() { s.chart.reset(); note(); if (covered) hide(); },
        destroy: s.destroy,
        chart: s.chart, scene: s.scene, get round() { return round; },
      };
    },
  });
})();

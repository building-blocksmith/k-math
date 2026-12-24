/* Unit 10's clocks, drawn in code.

   KMClock.digitalArt(h, m, { x, y, s, shapes })  a dark digital clock showing h:mm (12-hour, no leading zero) as
                                    SVG text; shapes 'book' (the workbook's 6 with a top) or 'toothpick'
   KMClock.digital(parent, { x, y, s })  a live one: set(h, m), now(), parts(step) lights the hour, the colon or the
                                    minutes (step 0, 1, 2; -1 for none), time
   KMClock.toothpicks(d, kit, parent, { x, y, s })  four digit boxes of seven slots and a printed colon, with 20
                                    toothpicks she can drag; lay(h) lays them for h:00 as the Guide draws them
                                    (6 without its top, 9 without its bottom); placed() reads the slots
   KMClock.faceArt(cx, cy, r, { h, m, blanks, hands })  a still clock with hands, for the workbook pages
   KMClock.face(d, kit, parent, { cx, cy, r })  a clock with hands: set(h, m), the hands drag together as on a
                                    real clock (the minute hand twelve times as fast), tap a hand to name it,
                                    numbers to light, notes to cover numbers, lightHour() for Check
   KMClock.WORDS                    hours as the script says them */
const KMClock = (() => {
  const el = (name, attrs = {}, parent) => KMTrace.el(name, attrs, parent);
  const n = v => +(+v).toFixed(1);
  const SEGS = {
    0: 'abcdef', 1: 'bc', 2: 'abged', 3: 'abgcd', 4: 'fgbc', 5: 'afgcd', 6: 'afgedc', 7: 'abc', 8: 'abcdefg', 9: 'abcdfg',
  };
  // The Guide's toothpick digits: the 6 has no top, the 9 no bottom.
  const PICKS = { ...SEGS, 6: 'fgedc', 9: 'abcfg' };
  // A segment's two ends in a digit cell 60 wide and 110 tall.
  const ENDS = {
    a: [[8, 4], [52, 4]], b: [[56, 8], [56, 51]], c: [[56, 59], [56, 102]], d: [[8, 106], [52, 106]],
    e: [[4, 59], [4, 102]], f: [[4, 8], [4, 51]], g: [[8, 55], [52, 55]],
  };
  function segPath([[x0, y0], [x1, y1]], t = 7) {
    if (y0 === y1) return `M${x0} ${y0} L${x0 + t} ${y0 - t} L${x1 - t} ${y1 - t} L${x1} ${y1} L${x1 - t} ${y1 + t} L${x0 + t} ${y0 + t} Z`;
    return `M${x0} ${y0} L${x0 + t} ${y0 + t} L${x1 + t} ${y1 - t} L${x1} ${y1} L${x1 - t} ${y1 - t} L${x0 - t} ${y0 + t} Z`;
  }
  const digitsOf = (h, m) => [h >= 10 ? Math.floor(h / 10) : null, h % 10, Math.floor(m / 10), m % 10];
  // Cells at these x places in a display 340 wide and 150 tall; the colon sits between the second and third.
  const CELLS = [26, 100, 190, 264];
  function displayInner(h, m, shapes = SEGS) {
    const ds = digitsOf(h, m);
    let s = '';
    ds.forEach((dg, i) => {
      s += `<g class="dc-digit dc-${i < 2 ? 'hour' : 'minutes'}" transform="translate(${CELLS[i]} 20)">`;
      Object.keys(ENDS).forEach(k => {
        const on = dg !== null && shapes[dg].includes(k);
        s += `<path d="${segPath(ENDS[k])}" class="${on ? 'dc-on' : 'dc-off'}"/>`;
      });
      s += '</g>';
    });
    s += '<g class="dc-colon"><circle cx="172" cy="56" r="7"/><circle cx="172" cy="98" r="7"/></g>';
    return s;
  }
  function digitalArt(h, m, { x = 0, y = 0, s = 1 } = {}) {
    return `<g class="digital-clock" transform="translate(${n(x)} ${n(y)}) scale(${s})"><rect class="dc-case" x="-8" y="-8" width="356" height="166" rx="26"/>
      <rect class="dc-screen" width="340" height="150" rx="18"/>${displayInner(h, m)}</g>`;
  }
  function digital(parent, { x = 0, y = 0, s = 1 } = {}) {
    const g = el('g', { class: 'digital-clock live', transform: `translate(${n(x)} ${n(y)}) scale(${s})`, role: 'img' }, parent);
    let time = [12, 0];
    const set = (h, m) => {
      time = [h, m];
      g.innerHTML = `<rect class="dc-case" x="-8" y="-8" width="356" height="166" rx="26"/><rect class="dc-screen" width="340" height="150" rx="18"/>${displayInner(h, m)}`;
      g.setAttribute('aria-label', `a digital clock showing ${h}:${String(m).padStart(2, '0')}`);
    };
    set(12, 0);
    return {
      g, set,
      now() { const t = new Date(); set(t.getHours() % 12 || 12, t.getMinutes()); },
      parts(step) {
        g.querySelectorAll('.part-lit').forEach(node => node.classList.remove('part-lit'));
        const sel = ['.dc-hour', '.dc-colon', '.dc-minutes'][step];
        if (sel) g.querySelectorAll(sel).forEach(node => node.classList.add('part-lit'));
        g.classList.toggle('parts-on', !!sel);
      },
      get time() { return time.slice(); },
    };
  }

  // --- Toothpick digits (31.1c) ---
  function toothpicks(d, kit, parent, { x = 0, y = 0, s = 1, pileAt = { x: 0, y: 0, w: 200, h: 200 } } = {}) {
    const g = el('g', { class: 'toothpick-sheet' }, parent);
    const boxes = el('g', {}, g);
    const picksG = el('g', { class: 'picks' }, parent);
    const BOX = { w: 60, h: 110 };
    // Box k's slot positions, in the scene's units.
    const slotEnds = (k, seg) => ENDS[seg].map(([px, py]) => ({ x: x + (CELLS[k] + px) * s, y: y + (20 + py) * s }));
    el('rect', { x: x - 10 * s, y: y - 6 * s, width: 360 * s, height: 162 * s, rx: 12 * s, class: 'tp-paper' }, boxes);
    CELLS.forEach((cx, k) => {
      el('rect', { x: x + (cx - 6) * s, y: y + 8 * s, width: 72 * s, height: 134 * s, rx: 6 * s, class: 'tp-box' }, boxes);
      Object.keys(ENDS).forEach(seg => {
        const [a, b] = slotEnds(k, seg);
        el('line', { x1: n(a.x), y1: n(a.y), x2: n(b.x), y2: n(b.y), class: 'tp-slot' }, boxes);
      });
    });
    el('circle', { cx: x + 172 * s, cy: y + 76 * s, r: 7 * s, class: 'tp-colon' }, boxes);
    el('circle', { cx: x + 172 * s, cy: y + 118 * s, r: 7 * s, class: 'tp-colon' }, boxes);
    const LEN = 50 * s;
    const slots = {};
    const picks = [];
    const pilePlace = i => {
      const r = (i * 7919) % 97 / 97, q = (i * 104729) % 89 / 89;
      return { x: pileAt.x + 20 + r * (pileAt.w - 40), y: pileAt.y + 20 + q * (pileAt.h - 40), a: ((i * 37) % 180) };
    };
    for (let i = 0; i < 20; i += 1) {
      const pg = el('g', { class: 'toothpick', 'aria-label': 'toothpick' }, picksG);
      pg.innerHTML = `<rect x="${n(-LEN / 2)}" y="${n(-3.2 * s)}" width="${n(LEN)}" height="${n(6.4 * s)}" rx="${n(3 * s)}" class="tp-wood"/>
        <path d="M${n(-LEN / 2)} 0 L${n(-LEN / 2 - 5 * s)} 0 M${n(LEN / 2)} 0 L${n(LEN / 2 + 5 * s)} 0" class="tp-tip"/>
        <rect x="${n(-LEN / 2 - 8)}" y="${n(-14)}" width="${n(LEN + 16)}" height="28" fill="transparent"/>`;
      const pick = { i, g: pg, at: pilePlace(i), slot: null };
      picks.push(pick);
      d.drag(pg, {
        start() { picksG.append(pg); pick.s0 = { ...pick.at }; free(pick); },
        move(p, p0) { place(pick, { x: pick.s0.x + p.x - p0.x, y: pick.s0.y + p.y - p0.y, a: pick.s0.a }, false); },
        drop(p, p0) {
          const c = { x: pick.s0.x + p.x - p0.x, y: pick.s0.y + p.y - p0.y };
          let best = null;
          CELLS.forEach((_, k) => Object.keys(ENDS).forEach(seg => {
            const key = `${k}${seg}`;
            if (slots[key]) return;
            const [a, b] = slotEnds(k, seg);
            const dist = Math.hypot((a.x + b.x) / 2 - c.x, (a.y + b.y) / 2 - c.y);
            if (dist < 30 * s && (!best || dist < best.dist)) best = { key, dist };
          }));
          if (best) seat(pick, best.key);
          else place(pick, { x: c.x, y: c.y, a: pick.s0.a });
          kit.sound.tap();
          kit.log({ event: 'toothpick', slot: best?.key || null, placed: placed() });
        },
      });
    }
    function place(pick, at, animate = true) {
      pick.at = at;
      pick.g.classList.toggle('moving', animate);
      pick.g.setAttribute('transform', `translate(${n(at.x)} ${n(at.y)}) rotate(${n(at.a)})`);
    }
    function free(pick) { if (pick.slot) { delete slots[pick.slot]; pick.slot = null; } }
    function seat(pick, key) {
      free(pick);
      const [a, b] = slotEnds(+key[0], key[1]);
      slots[key] = pick;
      pick.slot = key;
      place(pick, { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2, a: a.y === b.y ? 0 : 90 });
    }
    picks.forEach(pick => place(pick, pick.at, false));
    function lay(h) {
      picks.forEach(pick => { free(pick); place(pick, pilePlace(pick.i)); });
      const ds = digitsOf(h, 0);
      let k = 0;
      ds.forEach((dg, box) => {
        if (dg === null) return;
        [...PICKS[dg]].forEach(seg => { seat(picks[k], `${box}${seg}`); k += 1; });
      });
      kit.log({ event: 'lay', time: `${h}:00`, picks: k });
      return k;
    }
    // What the slots show, digit by digit ('' for an empty box, '?' for a shape that isn't a digit).
    function placed() {
      return CELLS.map((_, box) => {
        const on = Object.keys(ENDS).filter(seg => slots[`${box}${seg}`]).join('');
        if (!on) return '';
        const hit = Object.entries(PICKS).find(([, segs]) => [...segs].sort().join('') === [...on].sort().join(''))
          || Object.entries(SEGS).find(([, segs]) => [...segs].sort().join('') === [...on].sort().join(''));
        return hit ? hit[0] : '?';
      });
    }
    return { g, picks, lay, placed, slots, clear() { picks.forEach(pick => { free(pick); place(pick, pilePlace(pick.i)); }); } };
  }

  // --- Clocks with hands ---
  const WORDS = ['twelve', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve'];
  function handPath(len, w, tail) {
    return `M${-w} ${tail} L${-w * 0.9} ${-len + w * 3} L0 ${-len} L${w * 0.9} ${-len + w * 3} L${w} ${tail} Z`;
  }
  function faceInner(r, { blanks = [], numbers = true } = {}) {
    let s = `<circle r="${r}" class="cf-rim"/><circle r="${r * 0.92}" class="cf-face"/>`;
    for (let k = 0; k < 60; k += 1) {
      const a = k * 6 * Math.PI / 180;
      const r0 = r * (k % 5 ? 0.86 : 0.83), r1 = r * 0.9;
      s += `<line x1="${n(Math.sin(a) * r0)}" y1="${n(-Math.cos(a) * r0)}" x2="${n(Math.sin(a) * r1)}" y2="${n(-Math.cos(a) * r1)}" class="${k % 5 ? 'cf-tick' : 'cf-tick hour'}"/>`;
    }
    if (numbers) {
      for (let h = 1; h <= 12; h += 1) {
        if (blanks.includes(h)) continue;
        const a = h * 30 * Math.PI / 180;
        s += `<text class="cf-number" data-n="${h}" x="${n(Math.sin(a) * r * 0.68)}" y="${n(-Math.cos(a) * r * 0.68 + r * 0.085)}" font-size="${n(r * 0.24)}">${h}</text>`;
      }
    }
    return s;
  }
  function handsInner(r, h, m) {
    const ha = ((h % 12) + m / 60) * 30, ma = m * 6;
    return `<g class="cf-hand hour" transform="rotate(${n(ha)})"><path d="${handPath(r * 0.5, r * 0.055, r * 0.1)}"/></g>
      <g class="cf-hand minute" transform="rotate(${n(ma)})"><path d="${handPath(r * 0.78, r * 0.035, r * 0.12)}"/></g><circle r="${n(r * 0.06)}" class="cf-hub"/>`;
  }
  function faceArt(cx, cy, r, { h = 12, m = 0, blanks = [], hands = true, numbers = true } = {}) {
    return `<g class="clock-face still" transform="translate(${n(cx)} ${n(cy)})">${faceInner(r, { blanks, numbers })}${hands ? handsInner(r, h, m) : ''}</g>`;
  }
  function face(d, kit, parent, { cx, cy, r }) {
    const g = el('g', { class: 'clock-face live', transform: `translate(${n(cx)} ${n(cy)})`, role: 'img' }, parent);
    g.innerHTML = faceInner(r);
    const names = el('g', { class: 'cf-names' }, g);
    const notesG = el('g', { class: 'cf-notes' }, g);
    const handsG = el('g', {}, g);
    const notes = KM.stickyNotes(d, kit, notesG);
    let T = 0; // minutes past 12:00, 0 to 719
    let hourG, minuteG;
    function drawHands() {
      const h = Math.floor(T / 60) % 12, m = Math.round(T % 60);
      handsG.innerHTML = handsInner(r, h, T % 60);
      [hourG, minuteG] = handsG.querySelectorAll('.cf-hand');
      hourG.setAttribute('aria-label', 'hour hand');
      minuteG.setAttribute('aria-label', 'minute hand');
      // A wider, invisible grip around each hand.
      hourG.insertAdjacentHTML('afterbegin', `<path d="${handPath(r * 0.52, r * 0.13, r * 0.08)}" fill="transparent"/>`);
      minuteG.insertAdjacentHTML('afterbegin', `<path d="${handPath(r * 0.82, r * 0.1, -r * 0.5)}" fill="transparent"/>`);
      grip(hourG, 'hour');
      grip(minuteG, 'minute');
      g.setAttribute('aria-label', `a clock with hands showing ${h || 12}:${String(m % 60).padStart(2, '0')}`);
    }
    const angleOf = p => (Math.atan2(p.x - cx, -(p.y - cy)) * 180 / Math.PI + 360) % 360;
    function grip(node, which) {
      let last = 0;
      d.drag(node, {
        start(p0) { last = angleOf(p0); g.classList.add('turning'); },
        move(p) {
          const a = angleOf(p);
          const delta = ((a - last + 540) % 360) - 180;
          last = a;
          T = (((T + delta * (which === 'minute' ? 1 / 6 : 2)) % 720) + 720) % 720;
          drawHands();
        },
        drop() { g.classList.remove('turning'); kit.sound.tap(); kit.log({ event: 'hands', time: time() }); },
        tap() { name(which); },
      });
    }
    function name(which) {
      names.replaceChildren();
      handsG.querySelectorAll('.cf-hand').forEach(h => h.classList.toggle('named', h.classList.contains(which)));
      const len = which === 'hour' ? r * 0.5 : r * 0.78;
      const a = (which === 'hour' ? T / 2 : (T % 60) * 6) * Math.PI / 180;
      const side = Math.cos(a) > 0.3 ? 1 : -1;
      const tx = Math.sin(a) * len * 0.6 + Math.cos(a) * r * 0.16 * side, ty = -Math.cos(a) * len * 0.6 + Math.sin(a) * r * 0.16 * side;
      el('text', { x: n(tx), y: n(ty), class: 'cf-name', 'font-size': n(r * 0.11) }, names).textContent = which;
      kit.sound.tap();
      kit.log({ event: 'hand-named', which });
    }
    function time() { const h = Math.floor(T / 60) % 12 || 12; return `${h}:${String(Math.round(T % 60) % 60).padStart(2, '0')}`; }
    function set(h, m = 0) {
      T = ((h % 12) * 60 + m) % 720;
      names.replaceChildren();
      drawHands();
      clearLight();
    }
    function numberEls() { return [...g.querySelectorAll('.cf-number')].sort((a, b) => a.dataset.n - b.dataset.n); }
    function clearLight() { g.querySelectorAll('.cf-number').forEach(t => t.classList.remove('lit', 'checked')); }
    function lightHour() {
      clearLight();
      const h = Math.floor(T / 60) % 12 || 12;
      numberEls().forEach(t => { if (+t.dataset.n === h || +t.dataset.n === 12) t.classList.add('checked'); });
    }
    function cover(list) {
      notes.clear();
      list.forEach((h, i) => {
        const a = h * 30 * Math.PI / 180;
        const x = Math.sin(a) * r * 0.68, y = -Math.cos(a) * r * 0.68;
        notes.add({ x: x - r * 0.15, y: y - r * 0.15, w: r * 0.3, h: r * 0.3 }, String(h), { turn: [-6, 4, -3, 5][i % 4] });
      });
      kit.log({ event: 'cover', numbers: list });
    }
    set(12, 0);
    return {
      g, set, time, name, lightHour, clearLight, cover, notes, numbers: numberEls,
      get hands() { return { hour: hourG, minute: minuteG }; },
      get T() { return T; },
      handTip(which) {
        const len = which === 'hour' ? r * 0.42 : r * 0.68;
        const a = (which === 'hour' ? T / 2 : (T % 60) * 6) * Math.PI / 180;
        return { x: cx + Math.sin(a) * len, y: cy - Math.cos(a) * len };
      },
    };
  }

  return { SEGS, PICKS, digitalArt, digital, toothpicks, faceArt, face, WORDS, digitsOf };
})();

/* Week 31: reading clocks to the hour. The digital clock, toothpick digits, the clock with hands, and the drawn
   places with their clocks. Pages 121 to 124. The scenes here are shared with Week 32 (KMClock.scenes).
   The warm-ups are earlier units' games: How Many Cents? with a dime, a nickel and pennies (31.1a, 25.3a's
   KM.centsPeek), Addition War (31.2a, 17.3b) and Touch the Shape (31.4a, as 22.1a), and 31.3a is 29.4a's hidden numbers on the
   100 chart (KM.hiddenNumbers). */
(() => {
  const R = KM.registry;

  // 31.1a How Many Cents?: a dime, a nickel and a penny to name; Hide puts 15¢ under the paper; then 11¢ to 20¢
  // in random order, with a dime and a nickel for anything over 14¢.
  R['31.1a'] = KM.centsPeek({
    sequence: [0, 15, ...KM.shuffle([11, 12, 13, 14, 16, 17, 18, 19, 20], KM.seeded(311))],
    peek: 2000, nickel: true, hide: true,
  });

  // 31.2a Play Addition War, as 17.3b.
  R['31.2a'] = R['17.3b'];

  // 31.3a Hidden Numbers on the 100 Chart, as 29.4a: twelve blocks on the chart when it opens; a tap lifts one.
  R['31.3a'] = KM.hiddenNumbers({ rounds: [[18, 27, 30, 45, 61, 74, 80, 81, 82, 93, 99, 100]], kind: 'block', covered: true });

  // 31.4a Touch the Shape, as 22.1a: the Guide's two directions (green triangle, left; blue diamond, right), then five more.
  R['31.4a'] = KM.touchShapePart(KM.touchDirections([['triangle', 'left'], ['blue', 'right']], 5, 314), { drag: true });
  const el = (name, attrs = {}, parent) => KMTrace.el(name, attrs, parent);
  const rings = [['today', 'Today'], ['yesterday', 'Yesterday'], ['tomorrow', 'Tomorrow']].map(([id, label]) => ({ id, label }));
  const clockText = h => `${h}:00`;

  // A digital clock; Check writes the time in ordinary numbers below it. Parts lights hour, colon, minutes.
  function digitalScene(stage, kit, { check = true, now = false } = {}) {
    const checkButton = check ? KM.checkButton() : null;
    const d = KM.drawn(stage, kit, { className: 'digital-scene', buttons: checkButton ? [checkButton] : [] });
    d.size(1000, check ? 620 : 420);
    const clock = KMClock.digital(d.svg, { x: 215, y: 50, s: 1.6 });
    const below = d.g('dc-written written');
    let h = 12, m = 0, checkOn = false, step = -1, timer = null;
    function clear() { checkOn = false; checkButton?.classList.remove('on'); below.replaceChildren(); }
    function set(hh, mm = 0) { h = hh; m = mm; clock.set(h, m); clear(); step = -1; clock.parts(-1); }
    checkButton?.addEventListener('click', () => {
      kit.sound.unlock();
      if (checkOn) { clear(); return; }
      checkOn = true;
      checkButton.classList.add('on');
      KMTrace.writeInto(below, `${h}:${String(m).padStart(2, '0')}`, { x: 300, y: 340, w: 400, h: 230 }, kit);
      kit.log({ event: 'check', time: `${h}:${String(m).padStart(2, '0')}` });
    });
    if (now) {
      const tick = () => { const t = new Date(); h = t.getHours() % 12 || 12; m = t.getMinutes(); clock.set(h, m); if (step >= 0) clock.parts(step); };
      tick();
      timer = setInterval(tick, 15000);
    }
    return {
      d, scene: d.scene, clock, set, check: checkButton,
      get time() { return `${h}:${String(m).padStart(2, '0')}`; },
      parts() { step = (step + 1) % 3; clock.parts(step); kit.sound.tap(); kit.log({ event: 'parts', step: ['hour', 'colon', 'minutes'][step] }); },
      again() { clear(); step = -1; clock.parts(-1); },
      destroy() { clearInterval(timer); d.destroy(); },
    };
  }

  // A clock with hands, alone (to drag and name the hands, or with notes over numbers).
  function handsScene(stage, kit, { count = false } = {}) {
    const countButton = count ? KM.countButton() : null;
    const d = KM.drawn(stage, kit, { className: 'hands-scene', buttons: countButton ? [countButton] : [] });
    d.size(800, 800);
    const clock = KMClock.face(d, kit, d.svg, { cx: 400, cy: 400, r: 380 });
    countButton?.addEventListener('click', () => { kit.sound.unlock(); kit.countAlong(d.scene, clock.numbers()); });
    return { d, scene: d.scene, clock, again() { clock.set(Math.floor(clock.T / 60) % 12 || 12, Math.round(clock.T % 60)); }, destroy() { d.destroy(); } };
  }

  // The clock with hands beside paper (31.3b: the adult's Write) or writing lines (31.4b: she writes the time).
  // Check lights the hour's number and the 12, and shows o'clock or the time faintly.
  function clockPaper(stage, kit, { write = false } = {}) {
    const check = KM.checkButton();
    const d = KM.drawn(stage, kit, { className: `clock-paper ${write ? 'clock-write' : ''}`.trim(), buttons: [check] });
    d.size(1120, 660);
    const clock = KMClock.face(d, kit, d.svg, { cx: 310, cy: 330, r: 300 });
    const paper = d.g('cp-paper');
    el('rect', { x: 650, y: 20, width: 450, height: 620, rx: 12, class: 'tp-sheet' }, paper);
    const linesG = d.g('cp-lines');
    const doneG = d.g('cp-done');
    const writtenG = d.g('cp-written written');
    const faintG = d.g('cp-faint');
    const inkG = d.g('cp-ink');
    const hint = d.g('cp-hint');
    const BOX = { x: 680, y: 360, w: 390, h: 250 };
    if (write) KMTrace.writingLines(linesG, BOX);
    else for (let k = 0; k < 4; k += 1) KMTrace.writingLines(linesG, { x: 690, y: 40 + k * 150, w: 370, h: 130 });
    let hour = 9, checkOn = false, rows = 0;
    const lines = [];
    let current = null;
    if (write) {
      KMTrace.inkSurface(d.svg, kit, {
        start(p) {
          if (p[0] < BOX.x - 20 || p[0] > BOX.x + BOX.w + 20 || p[1] < BOX.y - 20 || p[1] > BOX.y + BOX.h + 20) return false;
          KM.clearReveal(d.scene);
          current = { points: [p], path: el('path', { class: 'pencil' }, inkG) };
          current.path.setAttribute('d', KMTrace.inkPath(current.points));
          return true;
        },
        move(points) { current.points.push(...points); current.path.setAttribute('d', KMTrace.inkPath(current.points)); },
        end() { lines.push(current); kit.log({ event: 'time-line', lines: lines.length }); current = null; },
        cancel() { current?.path.remove(); current = null; },
      });
    }
    function clearCheck() { checkOn = false; check.classList.remove('on'); clock.clearLight(); faintG.replaceChildren(); hint.replaceChildren(); }
    check.addEventListener('click', () => {
      kit.sound.unlock();
      if (checkOn) { clearCheck(); return; }
      checkOn = true;
      check.classList.add('on');
      clock.lightHour();
      if (write) KMDay.inkText(faintG, clockText(hour), BOX);
      else el('text', { x: 310, y: 650, class: 'cp-oclock' }, hint).textContent = `${KMClock.WORDS[hour]} o'clock`;
      kit.sound.tap();
      kit.log({ event: 'check', time: clockText(hour) });
    });
    // Her earlier times move up, small, so each round has fresh lines.
    function keepWriting() {
      if (!lines.length) return;
      const k = doneG.children.length;
      const g = el('g', { class: 'cp-kept', transform: `translate(${690 + (k % 3) * 130 - BOX.x * 0.3} ${40 + Math.floor(k / 3) * 90 - BOX.y * 0.3}) scale(0.3)` }, doneG);
      lines.splice(0).forEach(line => g.append(line.path));
    }
    function set(h) {
      hour = h;
      clearCheck();
      clock.set(h, 0);
    }
    clock.set(hour, 0);
    return {
      d, scene: d.scene, clock, set, check,
      get hour() { return hour; },
      get lines() { return lines; },
      get kept() { return doneG.children.length; },
      box: BOX,
      toPage(x, y) { const q = new DOMPoint(x, y).matrixTransform(d.svg.getScreenCTM()); return { x: q.x, y: q.y }; },
      next(h) { keepWriting(); set(h); },
      async write() {
        if (rows >= 4) { writtenG.replaceChildren(); rows = 0; }
        const g = el('g', {}, writtenG);
        rows += 1;
        await KMTrace.writeInto(g, clockText(hour), { x: 690, y: 40 + (rows - 1) * 150, w: 370, h: 130 }, kit);
      },
      get written() { return writtenG.children.length; },
      again() { clearCheck(); lines.splice(0).forEach(l => l.path.remove()); },
      destroy() { d.destroy(); },
    };
  }

  // The drawn places from TK Math, each with its clocks. She taps a clock and it rings; Count with me counts them all.
  const PLACE_CLOCKS = {
    kitchen: [['wall', 640, 130, 46], ['microwave', 100, 300, 0.9]],
    livingRoom: [['wall', 500, 120, 50], ['shelf', 210, 330, 30]],
    bedroom: [['alarm', 770, 312, 0.7], ['watch', 680, 322, 16]],
    store: [['wall', 500, 110, 48]],
    park: [['post', 900, 230, 36]],
  };
  function clocksScene(stage, kit) {
    const countButton = KM.countButton();
    const d = KM.drawn(stage, kit, { className: 'clock-places', buttons: [countButton] });
    d.size(1000, 870);
    const room = d.g('cp-room');
    const clocksG = d.g('cp-clocks');
    const strip = d.g('cp-strip');
    const order = ['kitchen', 'livingRoom', 'bedroom', 'store', 'park'];
    const rung = [];
    let index = 0;
    function show(i) {
      index = ((i % order.length) + order.length) % order.length;
      const place = TKRooms.places.find(p => p.id === order[index]);
      room.innerHTML = place.draw().replace('<svg ', '<svg x="0" y="0" width="1000" height="750" ');
      clocksG.replaceChildren();
      PLACE_CLOCKS[place.id].forEach(([kind, x, y, s], k) => {
        const id = `${place.id}-${kind}`;
        const g = el('g', { class: 'place-clock' + (rung.includes(id) ? ' rung' : ''), role: 'button', 'aria-label': `${kind} clock`, 'data-clock': id }, clocksG);
        if (['oven', 'microwave', 'alarm'].includes(kind)) {
          g.innerHTML = (kind === 'alarm' ? `<rect x="${x - 70 * s}" y="${y - 40 * s}" width="${140 * s}" height="${96 * s}" rx="${16 * s}" fill="#8a7f6c"/>` : '')
            + (kind === 'microwave' ? `<rect x="${x - 80 * s}" y="${y - 44 * s}" width="${170 * s}" height="${92 * s}" rx="${8 * s}" fill="#d8d2c8" stroke="#9a958c" stroke-width="2"/><rect x="${x - 70 * s}" y="${y - 34 * s}" width="${100 * s}" height="${72 * s}" rx="${4 * s}" fill="#5a5a56"/>` : '')
            + KMClock.digitalArt(kind === 'microwave' ? 12 : 7, kind === 'microwave' ? 15 : 0, kind === 'microwave' ? { x: x + 36 * s, y: y - 30 * s, s: s * 0.14 } : { x: x - 52 * s, y: y - 24 * s, s: s * 0.3 });
        } else g.innerHTML = (kind === 'post' ? `<rect x="${x - 6}" y="${y + s - 4}" width="12" height="300" fill="#5a5048"/>` : '') + KMClock.faceArt(x, y, s, { h: 10, m: 10, numbers: s > 30 });
        el('circle', { cx: x, cy: y, r: 64, class: 'place-clock-ring' }, g);
        g.addEventListener('pointerdown', event => {
          event.preventDefault();
          kit.sound.unlock();
          if (rung.includes(id)) return;
          rung.push(id);
          g.classList.add('rung');
          drawStrip();
          kit.sound.tap();
          kit.log({ event: 'clock-found', id, count: rung.length });
        });
      });
      kit.log({ event: 'place', place: place.id });
    }
    function drawStrip() {
      strip.replaceChildren();
      el('rect', { x: 0, y: 760, width: 1000, height: 110, rx: 14, class: 'cp-strip-back' }, strip);
      rung.forEach((id, k) => {
        const g = el('g', { class: 'cp-found', 'aria-label': id.replace('-', ' '), transform: `translate(${60 + k * 100} 815)` }, strip);
        g.innerHTML = KMClock.faceArt(0, 0, 38, { h: 10, m: 10, numbers: false });
      });
    }
    countButton.addEventListener('click', () => { kit.sound.unlock(); kit.countAlong(d.scene, [...strip.querySelectorAll('.cp-found')]); });
    show(0);
    drawStrip();
    return {
      d, scene: d.scene, show, get rung() { return rung.slice(); }, get place() { return order[index]; },
      clockPoint(id) { const g = clocksG.querySelector(`[data-clock="${id}"] .place-clock-ring`); const b = g.getBoundingClientRect(); return { x: b.left + b.width / 2, y: b.top + b.height / 2 }; },
      again() { rung.length = 0; drawStrip(); show(index); },
      destroy() { d.destroy(); },
    };
  }

  // Each part switches the Next round list as its sections change, by the definition's sequence.
  function useSequence(id, list) {
    R[id].amounts.sequence = list;
    setTimeout(() => window.K.setAmount(list[0]), 0);
  }

  // 31.1b: the calendar, then Paper (Write 8:00; Next round 5:00, 11:00), Clocks (the places), Clock (now) and Parts.
  const PAPER311 = [8, 5, 11], PLACES = [100, 101, 102, 103, 104];
  R['31.1b'] = {
    amounts: { label: 'Round', values: [8], sequence: PAPER311 },
    actions: [...rings, { id: 'paper', label: 'Paper' }, { id: 'write', label: 'Write' }, { id: 'clocks', label: 'Clocks' }, { id: 'clock', label: 'Clock' }, { id: 'parts', label: 'Parts' }],
    mount(stage, kit) {
      let hour = 8;
      const h = KMCal.withReview(stage, kit, {
        paper: () => KMDay.paper(stage, kit, { lines: 4 }),
        clocks: () => clocksScene(stage, kit),
        clock: () => digitalScene(stage, kit, { check: false, now: true }),
      });
      const section = () => h.part.section;
      h.action = id => {
        if (id === 'write') { h.part.show('paper').write(hour); return; }
        if (id === 'parts') { (section() === 'paper' ? h.part.sectionOf('paper') : h.part.show('clock')).parts(); return; }
        const before = section();
        h.part.action(id);
        if (id === 'clocks' && before !== 'clocks') useSequence('31.1b', PLACES);
        if (id === 'paper' && before !== 'paper') useSequence('31.1b', PAPER311);
      };
      h.setAmount = a => {
        if (a >= 100) { if (section() === 'clocks') h.part.sectionOf('clocks').show(a - 100); return; }
        const first = a === hour;
        hour = a;
        if (!first && section() === 'paper') h.part.sectionOf('paper').write(a);
      };
      const destroy = h.destroy;
      h.destroy = () => { R['31.1b'].amounts.sequence = PAPER311; destroy(); };
      return h;
    },
  };

  // 31.1c: toothpick digits for 1:00 to 12:00; then Clock, a digital clock at 4:00, 10:00, 3:00, 5:00, 8:00, 12:00.
  const PICKS = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12], CLOCK311 = [104, 110, 103, 105, 108, 112];
  R['31.1c'] = {
    amounts: { label: 'Time', values: [0], sequence: PICKS },
    actions: [{ id: 'clock', label: 'Clock' }],
    mount(stage, kit) {
      const check = KM.checkButton();
      const d = KM.drawn(stage, kit, { className: 'toothpick-scene', buttons: [check] });
      d.size(1000, 720);
      const picks = KMClock.toothpicks(d, kit, d.svg, { x: 96, y: 16, s: 2.25, pileAt: { x: 60, y: 540, w: 880, h: 170 } });
      const below = d.g('tp-written written');
      let hour = 0, checkOn = false;
      const clear = () => { checkOn = false; check.classList.remove('on'); below.replaceChildren(); };
      check.addEventListener('click', () => {
        kit.sound.unlock();
        if (part.section === 'clock') return;
        if (checkOn) { clear(); return; }
        if (!hour) return;
        checkOn = true;
        check.classList.add('on');
        KMTrace.writeInto(below, clockText(hour), { x: 340, y: 398, w: 320, h: 136 }, kit);
        kit.log({ event: 'check', time: clockText(hour) });
      });
      const sheet = { d, scene: d.scene, picks, again() { clear(); if (hour) picks.lay(hour); else picks.clear(); }, destroy() { d.destroy(); } };
      const part = KMCal.review(stage, kit, { first: 'picks', sections: { picks: () => sheet, clock: () => digitalScene(stage, kit) } });
      return {
        part, picks, get section() { return part.section; }, get hour() { return hour; },
        setAmount(a) {
          if (a >= 100) { part.show('clock').set(a - 100); return; }
          part.show('picks');
          hour = a;
          clear();
          if (a) picks.lay(a); else picks.clear();
        },
        action(id) { if (id === 'clock' && part.section !== 'clock') { part.show('clock'); useSequence('31.1c', CLOCK311); } },
        again() { part.again(); },
        destroy() { R['31.1c'].amounts.sequence = PICKS; part.destroy(); },
      };
    },
  };
  R['31.1d'] = KMPage.definition(121, '31.1');

  // 31.2b: the calendar, then Digital (7:00; Next round 1:00, 2:00, 6:00, 9:00), then Hands (new times each round).
  const DIGITAL312 = [7, 1, 2, 6, 9], HANDS = Array.from({ length: 10 }, (_, i) => 200 + i);
  R['31.2b'] = {
    amounts: { label: 'Round', values: [7], sequence: DIGITAL312 },
    actions: [...rings, { id: 'digital', label: 'Digital' }, { id: 'hands', label: 'Hands' }],
    mount(stage, kit) {
      const h = KMCal.withReview(stage, kit, { digital: () => digitalScene(stage, kit, { check: false }), hands: () => handsScene(stage, kit) });
      let hour = 7;
      h.action = id => {
        const before = h.part.section;
        h.part.action(id);
        if (id === 'digital') { h.part.sectionOf('digital').set(hour); if (before !== 'digital') useSequence('31.2b', DIGITAL312); }
        if (id === 'hands' && before !== 'hands') useSequence('31.2b', HANDS);
      };
      h.setAmount = a => {
        if (a >= 200) {
          if (h.part.section !== 'hands') return;
          const clock = h.part.sectionOf('hands').clock;
          if (a === 200) { clock.set(10, 10); return; }
          clock.set(1 + Math.floor(Math.random() * 12), Math.floor(Math.random() * 12) * 5);
          return;
        }
        hour = a;
        if (h.part.section === 'digital') h.part.sectionOf('digital').set(a);
      };
      const destroy = h.destroy;
      h.destroy = () => { R['31.2b'].amounts.sequence = DIGITAL312; destroy(); };
      return h;
    },
  };

  // 31.2c: the clock at 9:00. Count with me lights 1 to 12; Next round covers 4, 7, 11; then 3, 6, 9, 12; then 1, 2, 4, 8.
  const NOTES = [[], [4, 7, 11], [3, 6, 9, 12], [1, 2, 4, 8]];
  R['31.2c'] = {
    amounts: { label: 'Round', values: [0], sequence: [0, 1, 2, 3] },
    mount(stage, kit) {
      const s = handsScene(stage, kit, { count: true });
      s.clock.set(9, 0);
      let round = 0;
      return { ...s, get round() { return round; }, setAmount(a) { round = a; s.clock.cover(NOTES[a]); }, again() { s.clock.cover(NOTES[round]); }, destroy: s.destroy };
    },
  };
  R['31.2d'] = KMPage.definition(122, '31.2');

  // 31.3b: the clock and paper. Check lights the hour; Write writes the time on the paper.
  R['31.3b'] = {
    amounts: { label: 'Hour', min: 1, max: 12, sequence: [9, 10, 3, 5, 6, 8] },
    actions: [{ id: 'write', label: 'Write' }],
    mount(stage, kit) {
      const s = clockPaper(stage, kit);
      return Object.assign(s, { setAmount(a) { s.set(a); }, action(id) { if (id === 'write') s.write(); } });
    },
  };
  R['31.3c'] = KMPage.definition(123, '31.3');

  // 31.4b (and 32.3a, 32.4a): the clock beside writing lines; she writes the time.
  function clockWrite(list) {
    return {
      amounts: { label: 'Hour', min: 1, max: 12, sequence: list },
      mount(stage, kit) {
        const s = clockPaper(stage, kit, { write: true });
        let first = true;
        return Object.assign(s, { setAmount(a) { if (first) { first = false; s.set(a); } else s.next(a); } });
      },
    };
  }
  R['31.4b'] = clockWrite([7, 11, 1, 2, 5, 10, 12]);
  R['31.4c'] = KMPage.definition(124, '31.4');

  KMClock.scenes = { digitalScene, handsScene, clockPaper, clocksScene, clockWrite };
})();

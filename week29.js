/* Week 29: months, dates and the days of the week. The wall calendar, the month cards and pages 113 to 116.
   29.2a is 23.4a's lines and squares (KM.measureLines). 29.1a is 26.4b's pile counted by 2s (KM.countPile, with a
   Guess and Actual chart), and 29.4a is 28.4b's hidden numbers on the 100 chart (KM.hiddenNumbers). */
(() => {
  const R = KM.registry;

  // 29.2a Measure with Repeating Units: lines of 4, 7, 2, 9 and 6 squares; a square stays where she drops it along
  // the line, so she closes the gaps herself. Next round draws five new lengths from 1 to 10.
  R['29.2a'] = KM.measureLines({ lengths: [4, 7, 2, 9, 6], keep: true, seed: 292 });

  // 29.1a Count by 2s: a loose pile of 30 to 40 blocks (26.4b's pile, countpile.js) beside a Guess and Actual chart
  // with writing lines, one row a pile. A tap on a block sends it and its nearest neighbor into a row of pairs; the
  // last one alone goes by itself. Count with me counts the pairs by 2s and the leftover last. Three piles.
  const PILES_291 = KM.shuffle(Array.from({ length: 11 }, (_, i) => 30 + i)).slice(0, 3);
  R['29.1a'] = {
    rounds: true,
    // Every pile the Guide allows (30 to 40), and 20, 25, 45 and 50 for a smaller or larger one: one row of chips.
    amounts: { label: 'Blocks', values: [20, 25, ...Array.from({ length: 11 }, (_, i) => 30 + i), 45, 50], sequence: PILES_291 },
    mount(stage, kit) {
      const CW = 180, HEAD = 64, RH = 132, W = CW * 2, H = HEAD + RH * 3;
      const holder = KM.makeScene(stage, 'guess-pile');
      let d = null;
      // The first pile at the top left, the chart at the top right, and the row of pairs across the bottom.
      function arrange(Wd, Hd, gap) {
        const top = (Hd - gap) * 0.5;
        const cw = Math.min(Wd * 0.4, top * (W / H) + 6);
        if (d) KM.fit(d.scene, { x: Wd - cw, y: 0, w: cw, h: top });
        return [{ x: 0, y: 0, w: Wd - cw - gap, h: top }, { x: 0, y: top + gap, w: Wd, h: Hd - top - gap }];
      }
      const pile = KM.countPile(holder, kit, { className: 'pile-pairs', counts: ['pairs'], pair: true, right: 'pairs', tapMove: true, arrange });
      const erase = KM.childButton('Erase', 'erase-last', '<span class="eraser" aria-hidden="true"></span>');
      erase.setAttribute('aria-label', 'Erase');
      pile.row.append(erase);
      d = KM.drawn(holder, kit, { className: 'guess-chart' });
      d.size(W, H);
      const el = (name, attrs, parent) => KMTrace.el(name, attrs, parent);
      el('rect', { x: 1, y: 1, width: W - 2, height: H - 2, rx: 10, class: 'ga-paper' }, d.svg);
      const now = el('rect', { x: 4, y: HEAD + 2, width: W - 8, height: RH - 4, rx: 6, class: 'ga-now' }, d.svg);
      el('path', { d: `M${CW} 10 V${H - 10} M10 ${HEAD} H${W - 10} M10 ${HEAD + RH} H${W - 10} M10 ${HEAD + RH * 2} H${W - 10}`, class: 'ga-rules' }, d.svg);
      [['Guess', CW / 2], ['Actual', CW * 1.5]].forEach(([word, x]) => { el('text', { x, y: 44, class: 'ga-head' }, d.svg).textContent = word; });
      const w = KM.writeCards(d, kit, { cards: 0 });
      const ids = [0, 1, 2].flatMap(r => [`guess${r}`, `actual${r}`]);
      ids.forEach((id, k) => {
        const card = w.make(id, {});
        card.setAttribute('transform', `translate(${(k % 2) * CW + 20} ${HEAD + Math.floor(k / 2) * RH + 6})`);
        d.svg.append(card);
      });
      let round = 0, n = PILES_291[0];
      function showRow() {
        now.setAttribute('y', HEAD + round * RH + 2);
        kit.roundNote(`Pile ${round + 1} of 3.`);
      }
      function deal(k) { n = k; pile.deal(k); showRow(); kit.log({ event: 'guess-pile', round, n }); }
      const clearAll = () => ids.forEach(id => w.clear(id));
      erase.addEventListener('click', () => { kit.sound.unlock(); if (w.focused) { w.erase(w.focused); kit.sound.tap(); } });
      deal(n);
      return {
        pile, w, d,
        get round() { return round; }, get n() { return n; },
        setAmount(k) { if (k !== n) deal(k); },
        nextRound() {
          round = (round + 1) % 3;
          if (round === 0) clearAll();
          deal(PILES_291[round]);
          window.K.setAmount(n);
        },
        again() { round = 0; clearAll(); deal(PILES_291[0]); window.K.setAmount(n); },
        destroy() { pile.destroy(); d.destroy(); holder.remove(); },
      };
    },
  };

  // 29.4a Hidden Numbers on the 100 Chart, as 28.4b: twelve blocks on the chart when it opens; a tap lifts one.
  R['29.4a'] = KM.hiddenNumbers({ rounds: [[14, 20, 35, 48, 67, 70, 71, 72, 84, 90, 96, 100]], kind: 'block', covered: true });
  const { MONTHS, DAYS } = KMCal;
  const months = [['last', 'Last month'], ['next', 'Next month'], ['this', 'This month']].map(([id, label]) => ({ id, label }));
  const rings = [['today', 'Today'], ['yesterday', 'Yesterday'], ['tomorrow', 'Tomorrow']].map(([id, label]) => ({ id, label }));
  const rounds = n => ({ label: 'Round', values: [0], sequence: Array.from({ length: n }, (_, i) => i) });

  // The cards for the name chants: the months in three rows of four, and the days in a row.
  KM.cardIcons.months = `<svg viewBox="0 0 400 190" aria-hidden="true" class="wide-icon">${MONTHS.map((m, i) => `<text x="${50 + (i % 4) * 100}" y="${46 + Math.floor(i / 4) * 60}" text-anchor="middle" font-size="22" font-weight="700" fill="#5a5048" font-family="ui-rounded, system-ui">${m}</text>`).join('')}</svg>`;
  KM.cardIcons.days = `<svg viewBox="0 0 700 70" aria-hidden="true" class="wide-icon">${DAYS.map((d, i) => `<text x="${50 + i * 100}" y="44" text-anchor="middle" font-size="21" font-weight="700" fill="#5a5048" font-family="ui-rounded, system-ui">${d}</text>`).join('')}</svg>`;

  // 29.1b: the wall calendar for this year. Count with me counts the pages from this month to hers.
  R['29.1b'] = {
    actions: [...months, { id: 'mark', label: 'Mark' }],
    mount(stage, kit) {
      const cal = KMCal.wall(stage, kit, { count: true });
      return { cal, setAmount() {}, action: id => cal.action(id), again: () => cal.reset(), destroy: () => cal.destroy() };
    },
  };
  R['29.1c'] = { icon: 'months' };
  R['29.1d'] = KMPage.definition(113, '29.1');

  // 29.2b: the calendar from January, to say the months in order.
  R['29.2b'] = {
    actions: months,
    mount(stage, kit) {
      const cal = KMCal.wall(stage, kit);
      cal.show(KMCal.now().getFullYear(), 0);
      return { cal, setAmount() {}, action: id => cal.action(id), again: () => cal.show(KMCal.now().getFullYear(), 0), destroy: () => cal.destroy() };
    },
  };

  // 29.2c: the month cards. Write, Mix up, Check, and Next round hides three.
  R['29.2c'] = {
    amounts: rounds(9),
    actions: [{ id: 'write', label: 'Write' }, { id: 'mix', label: 'Mix up' }],
    mount(stage, kit) {
      const cards = KMCal.monthCards(stage, kit);
      return {
        cards,
        setAmount(a) { if (a > 0) cards.hide(a); },
        action(id) { if (id === 'write') cards.write(); else if (id === 'mix') cards.mixUp(); },
        again: () => cards.again(),
        destroy: () => cards.destroy(),
      };
    },
  };
  R['29.2d'] = KMPage.definition(114, '29.2');

  // 29.3a: read and write numbers to 31. Read: the adult's Write, and Check shows the blocks in ten-frames.
  // Write: she writes the number said; Check lays it faintly over her writing.
  const READ = [17, 7, 27, 30, 19, 12, 25, 22], WRITE = [4, 24, 14, 20, 21, 31, 11, 13];
  R['29.3a'] = {
    // The picker offers the Guide's sixteen numbers, so it stays one or two rows; Next round goes through the list being used.
    amounts: { label: 'Number', values: [...READ, ...WRITE].sort((a, b) => a - b), sequence: READ },
    settings: [{ id: 'show', label: 'Show', choices: [['read', 'Read'], ['write', 'Write']], value: 'read' }],
    toggles: [{ id: 'faint', label: 'Faint number', value: false }],
    actions: [{ id: 'write', label: 'Write' }],
    mount(stage, kit, { settings }) {
      const check = KM.checkButton();
      const d = KM.drawn(stage, kit, { className: 'numbers-31', buttons: [check] });
      const W = 1000, H = 820;
      d.size(W, H);
      const w = KM.writeCards(d, kit, { cards: 0 });
      const card = w.make('paper', {});
      card.setAttribute('transform', 'translate(240 10) scale(3.7)');
      d.svg.append(card);
      const framesG = d.g('frames-31');
      const keyG = d.g('key-31');
      let mode = settings.show || 'read';
      let n = READ[0];
      let checkOn = false;
      const el = (name, attrs, parent) => KMTrace.el(name, attrs, parent);
      function frames(num) {
        framesG.replaceChildren();
        const tens = Math.floor(num / 10), ones = num % 10;
        const list = [...Array(tens).fill(10), ...(ones ? [ones] : [])];
        const C = 40;
        list.forEach((count, i) => {
          const x = 70 + (i % 2) * 450, y = 480 + Math.floor(i / 2) * 64 + 10;
          const g = el('g', { class: 'frame-row', 'aria-label': `${count} blocks` }, framesG);
          for (let k = 0; k < 10; k += 1) {
            el('rect', { x: x + k * C, y, width: C, height: C, class: 'frame-cell' }, g);
            if (k < count) el('rect', { x: x + k * C + 4, y: y + 4, width: C - 8, height: C - 8, rx: 4, class: 'frame-block' }, g);
          }
        });
        return list.length;
      }
      function clear() {
        checkOn = false;
        check.classList.remove('on');
        framesG.replaceChildren();
        keyG.replaceChildren();
        KM.clearReveal(d.scene);
      }
      function setMode(m) {
        mode = m;
        clear();
        w.clear('paper');
        w.writable('paper', mode === 'write');
        w.answer('paper', mode === 'write' ? n : null);
        d.scene.dataset.mode = mode;
      }
      check.addEventListener('click', () => {
        kit.sound.unlock();
        if (checkOn) { clear(); return; }
        checkOn = true;
        check.classList.add('on');
        if (mode === 'read') frames(n);
        else KMTrace.faintGlyph(el('g', { class: 'faint-key', transform: 'translate(240 10) scale(3.7)' }, keyG), n, { x: 14, y: 4, w: 112, h: 92 });
        kit.sound.tap();
        kit.log({ event: 'check', mode, n });
      });
      setMode(mode);
      const def = R['29.3a'];
      return {
        d, w,
        get mode() { return mode; }, get n() { return n; },
        setAmount(a) { n = a; clear(); w.clear('paper'); if (mode === 'write') w.answer('paper', n); },
        setting(id, v) {
          if (id === 'show' && v !== mode) {
            setMode(v);
            def.amounts.sequence = v === 'write' ? WRITE : READ;
            setTimeout(() => window.K.setAmount(def.amounts.sequence[0]), 0);
          } else if (id === 'faint') w.faint(v);
        },
        action(id) { if (id === 'write' && mode === 'read') { clear(); w.write('paper', n); } },
        again() { clear(); w.clear('paper'); },
        destroy() { def.amounts.sequence = READ; d.destroy(); },
      };
    },
  };

  // 29.3b and 29.4b: the month cards, mixed up, then the calendar.
  function cardsThenCalendar(extra) {
    return (stage, kit) => {
      const part = KMCal.review(stage, kit, {
        first: 'cards',
        sections: { cards: () => KMCal.monthCards(stage, kit, { mixed: true }), calendar: () => KMCal.wall(stage, kit) },
        routes: Object.fromEntries([...extra, 'today', 'yesterday', 'tomorrow'].map(id => [id, 'calendar']).concat([['mix', 'cards']])),
      });
      return {
        part,
        get cards() { return part.sectionOf('cards'); },
        get cal() { return part.sectionOf('calendar'); },
        setAmount(a) { if (a > 0) { part.show('cards'); part.sectionOf('cards').hide(a); } },
        action(id) {
          if (id === 'mix') { part.show('cards'); part.sectionOf('cards').mixUp(); return; }
          part.action(id);
        },
        again() { part.again(); },
        destroy() { part.destroy(); },
      };
    };
  }
  R['29.3b'] = {
    amounts: rounds(9),
    actions: [{ id: 'mix', label: 'Mix up' }, { id: 'calendar', label: 'Calendar' }, ...rings, ...months, { id: 'mark', label: 'Mark' }],
    mount: cardsThenCalendar(['last', 'next', 'this', 'mark']),
  };

  // 29.3c: three sticky notes over dates; she names each and taps it off.
  R['29.3c'] = {
    amounts: rounds(10),
    mount(stage, kit) {
      const cal = KMCal.wall(stage, kit);
      const first = [9, 16, 27];
      let covered = first;
      // Three dates in different rows, never side by side.
      function pick() {
        const s = cal.shown;
        const count = KMCal.daysIn(s.year, s.m);
        const start = new Date(s.year, s.m, 1).getDay();
        const rowOf = day => Math.floor((start + day - 1) / 7);
        for (let tries = 0; tries < 200; tries += 1) {
          const list = KM.shuffle(Array.from({ length: count }, (_, i) => i + 1)).slice(0, 3).sort((a, b) => a - b);
          if (new Set(list.map(rowOf)).size === 3) return list;
        }
        return first;
      }
      cal.cover(covered);
      return {
        cal,
        get covered() { return covered; },
        setAmount(a) { cal.thisMonth(); covered = a === 0 ? first : pick(); cal.cover(covered); },
        again() { cal.cover(covered); },
        destroy: () => cal.destroy(),
      };
    },
  };
  R['29.3d'] = KMPage.definition(115, '29.3');

  R['29.4b'] = {
    amounts: rounds(9),
    actions: [{ id: 'mix', label: 'Mix up' }, { id: 'calendar', label: 'Calendar' }, ...rings, { id: 'days', label: 'Days' }, { id: 'week', label: 'This week' }],
    mount: cardsThenCalendar(['days', 'week']),
  };
  R['29.4c'] = { icon: 'days' };
  R['29.4d'] = KMPage.definition(116, '29.4');
})();

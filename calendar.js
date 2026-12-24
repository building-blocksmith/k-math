/* Unit 10's calendar pieces: the wall calendar, the month cards, and the calendar review that opens many
   Unit 10 activities, drawn in code.

   KMCal.now()                      today, from the iPad's clock (KMCal.fixed, an ISO date, pins it for the test)
   KMCal.store(key[, value])        Unit 10's saved things on this iPad (stickers, month cards, charts)
   KMCal.wall(stage, kit, opts)     a wall calendar for real dates, one page a month, Sunday first, in its own
                                    drawn scene. Returns cal with show(y, m), shift(±1), thisMonth(), ring('today'|
                                    'yesterday'|'tomorrow'), days(), thisWeek(), mark(), count(), notes (sticky
                                    notes over dates), cover(dates), cellBox(day), shown, rung, show/hide of the scene
   KMCal.monthCards(stage, kit, opts)  twelve index cards with the month names: write(), mixUp(), check(), hide(round),
                                    turn(month); kept on this iPad for 29.3 and 29.4
   KMCal.review(stage, kit, { sections, first, routes })  one part made of sections (the calendar and others), each
                                    a { scene, show(), hide(), action(id), ... }; an action that names a section shows it
   The app keeps no personal details: a sticker is only a little drawing on a date, placed by the adult. */
const KMCal = (() => {
  const el = (name, attrs = {}, parent) => KMTrace.el(name, attrs, parent);
  const n = v => +(+v).toFixed(1);
  const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  const DAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  const STORE = 'k-math-unit10';

  const api = { MONTHS, DAYS, fixed: null };
  api.now = () => {
    if (api.fixed) { const [y, m, d] = api.fixed.split('-').map(Number); return new Date(y, m - 1, d); }
    const t = new Date();
    return new Date(t.getFullYear(), t.getMonth(), t.getDate());
  };
  api.store = (key, value) => {
    let all = {};
    try { all = JSON.parse(localStorage.getItem(STORE) || '{}'); } catch { all = {}; }
    if (value === undefined) return all[key];
    all[key] = value;
    try { localStorage.setItem(STORE, JSON.stringify(all)); } catch { /* Storage can be refused; the part still works. */ }
    return value;
  };
  const iso = date => `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
  const daysIn = (y, m) => new Date(y, m + 1, 0).getDate();
  api.iso = iso;
  api.daysIn = daysIn;

  // --- Little drawings: one for each month, and the stickers ---
  const season = [
    // January: a snowflake.
    () => `<g stroke="#7fa3c4" stroke-width="5" stroke-linecap="round">${[0, 60, 120].map(a => `<path d="M0 -40 L0 40 M-10 -30 L0 -20 L10 -30 M-10 30 L0 20 L10 30" transform="rotate(${a})"/>`).join('')}</g>`,
    // February: two hearts.
    () => `<path d="M-18 -6 C-34 -22 -50 -2 -18 22 C14 -2 -2 -22 -18 -6 Z" fill="#d77a86"/><path d="M20 -16 C8 -28 -4 -12 20 6 C44 -12 32 -28 20 -16 Z" fill="#e8a3ab"/>`,
    // March: a kite.
    () => `<path d="M10 -44 L34 -12 L10 18 L-14 -12 Z" fill="#e2b04a" stroke="#a87b2a" stroke-width="2"/><path d="M10 18 C0 30 18 34 6 46 C-2 54 -12 48 -24 52" fill="none" stroke="#8a7f6c" stroke-width="2.5"/>`,
    // April: a rain cloud.
    () => `<path d="M-34 0 C-40 -16 -22 -26 -12 -18 C-6 -34 22 -34 24 -16 C40 -18 44 4 30 6 L-30 6 C-38 6 -40 2 -34 0 Z" fill="#b9c6cf"/>${[-22, -4, 14, 28].map((x, i) => `<path d="M${x} ${16 + (i % 2) * 8} l-4 10" stroke="#7fa3c4" stroke-width="4" stroke-linecap="round"/>`).join('')}`,
    // May: flowers.
    () => [[-20, 0, '#e58fb0'], [16, -10, '#f0c531']].map(([x, y, c]) => `<path d="M${x} ${y + 8} L${x} 44" stroke="#6f9a5a" stroke-width="4"/>${[0, 72, 144, 216, 288].map(a => `<circle cx="${x}" cy="${y - 10}" r="9" fill="${c}" transform="rotate(${a} ${x} ${y})"/>`).join('')}<circle cx="${x}" cy="${y}" r="6" fill="#c9893a"/>`).join(''),
    // June: the sun.
    () => `<circle r="20" fill="#f0c531"/><g stroke="#e8a92f" stroke-width="5" stroke-linecap="round">${[0, 45, 90, 135, 180, 225, 270, 315].map(a => `<path d="M0 -30 L0 -40" transform="rotate(${a})"/>`).join('')}</g>`,
    // July: the sea.
    () => `<path d="M-46 4 C-34 -8 -22 -8 -12 4 C-2 16 10 16 22 4 C34 -8 44 -8 50 0 L50 40 L-46 40 Z" fill="#8fb9d6"/><path d="M-46 22 C-34 10 -22 10 -12 22 C-2 34 10 34 22 22 C34 10 44 10 50 18" fill="none" stroke="#e8f2f7" stroke-width="3"/>`,
    // August: a slice of watermelon.
    () => `<path d="M-40 -6 A40 40 0 0 0 40 -6 Z" fill="#6f9a5a"/><path d="M-34 -6 A34 34 0 0 0 34 -6 Z" fill="#e06a5e"/>${[-18, -4, 10, 22].map((x, i) => `<ellipse cx="${x}" cy="${6 + (i % 2) * 6}" rx="2.5" ry="4" fill="#3a3632"/>`).join('')}`,
    // September: an apple.
    () => `<path d="M0 -18 C-22 -32 -42 -10 -32 14 C-24 34 -8 36 0 30 C8 36 24 34 32 14 C42 -10 22 -32 0 -18 Z" fill="#c9573f"/><path d="M0 -18 L4 -36" stroke="#6b4a31" stroke-width="4"/><path d="M4 -30 C14 -40 26 -36 28 -30 C18 -24 10 -26 4 -30 Z" fill="#6f9a5a"/>`,
    // October: a pumpkin.
    () => `<ellipse cx="-14" cy="6" rx="22" ry="26" fill="#d8812f"/><ellipse cx="14" cy="6" rx="22" ry="26" fill="#d8812f"/><ellipse cx="0" cy="6" rx="16" ry="27" fill="#e8923a"/><path d="M0 -20 C0 -28 4 -32 8 -34" stroke="#6f7a3a" stroke-width="5" fill="none" stroke-linecap="round"/>`,
    // November: a falling leaf.
    () => `<path d="M-26 24 C-30 -8 -6 -34 30 -30 C32 6 8 28 -26 24 Z" fill="#c98a3a"/><path d="M-26 24 L22 -22 M-8 6 L-12 -6 M4 -6 L14 0" stroke="#8a5a26" stroke-width="2.5" fill="none"/>`,
    // December: a snowy tree.
    () => `<path d="M0 -44 L26 -6 L14 -6 L32 22 L-32 22 L-14 -6 L-26 -6 Z" fill="#5f8a5a"/><rect x="-5" y="22" width="10" height="14" fill="#8a5a36"/><path d="M-12 -14 L12 -14 M-20 12 L20 12" stroke="#f4f6f4" stroke-width="5" stroke-linecap="round"/>`,
  ];
  const STICKERS = {
    star: () => `<path d="M0 -20 L6 -7 L20 -6 L9 4 L12 18 L0 11 L-12 18 L-9 4 L-20 -6 L-6 -7 Z" fill="#f0c531" stroke="#c99a23" stroke-width="2"/>`,
    heart: () => `<path d="M0 -6 C-10 -20 -28 -8 0 18 C28 -8 10 -20 0 -6 Z" fill="#d77a86" stroke="#b05a66" stroke-width="2"/>`,
    cake: () => `<rect x="-18" y="-2" width="36" height="18" rx="3" fill="#f2d9b8" stroke="#b9936a" stroke-width="2"/><path d="M-18 4 C-12 8 -6 0 0 4 C6 8 12 0 18 4" fill="none" stroke="#e58fb0" stroke-width="3"/><rect x="-2" y="-16" width="4" height="14" fill="#7fa3c4"/><path d="M0 -24 C4 -20 3 -17 0 -16 C-3 -17 -4 -20 0 -24 Z" fill="#f0a531"/>`,
    house: () => `<path d="M-18 -2 L0 -18 L18 -2 L18 18 L-18 18 Z" fill="#e8c9a0" stroke="#9a7650" stroke-width="2"/><path d="M-22 0 L0 -20 L22 0" fill="none" stroke="#b0503d" stroke-width="4" stroke-linecap="round"/><rect x="-5" y="4" width="10" height="14" fill="#8a5a36"/>`,
    bag: () => `<rect x="-16" y="-8" width="32" height="26" rx="3" fill="#7fa3c4" stroke="#55789a" stroke-width="2"/><path d="M-8 -8 C-8 -20 8 -20 8 -8" fill="none" stroke="#55789a" stroke-width="3"/>`,
  };
  api.season = season;
  api.STICKERS = STICKERS;

  // --- The wall calendar ---
  api.wall = function wall(stage, kit, { className = '', count = false, buttons = [] } = {}) {
    const countButton = count ? KM.countButton() : null;
    const d = KM.drawn(stage, kit, { className: `wall-calendar ${className}`.trim(), buttons: [...(countButton ? [countButton] : []), ...buttons] });
    const W = 1000, TOP = 150, HEAD = 46;
    const COL = (W - 40) / 7;
    let rows = 5, CELL = 112;
    let short = false;
    d.size(W, 900);
    d.onLayout(w => {
      const wasShort = short;
      short = w < 560;
      if (wasShort !== short) drawHeader();
    });
    const page = d.g('cal-page');
    el('rect', { x: 6, y: 6, width: W - 12, height: 888, rx: 14, class: 'cal-paper' }, page);
    const title = el('text', { x: 40, y: 104, class: 'cal-month' }, page);
    const art = el('g', { class: 'cal-season' }, page);
    const header = d.g('cal-days', page);
    const grid = d.g('cal-grid', page);
    const stickersG = d.g('cal-stickers', page);
    const ringsG = d.g('cal-rings', page);
    const notesG = d.g('cal-notes', page);
    const picker = d.g('cal-picker', page);
    const badge = d.g('cal-count', page);
    const notes = KM.stickyNotes(d, kit, notesG);
    const today = api.now();
    let year = today.getFullYear(), month = today.getMonth();
    let cells = {};
    let rung = null;
    let soft = null;
    let marking = false;
    let daysRun = 0;

    function drawHeader() {
      header.replaceChildren();
      DAYS.forEach((name, i) => {
        const g = el('g', { class: 'cal-day', 'data-day': i }, header);
        el('rect', { x: n(20 + i * COL + 3), y: TOP, width: n(COL - 6), height: HEAD - 6, rx: 8, class: 'cal-day-back' }, g);
        const t = el('text', { x: n(20 + i * COL + COL / 2), y: TOP + 30, class: 'cal-day-name' }, g);
        t.textContent = short ? name.slice(0, 3) : name;
      });
    }
    function cellBox(day) {
      const first = new Date(year, month, 1).getDay();
      const k = first + day - 1;
      return { x: 20 + (k % 7) * COL, y: TOP + HEAD + Math.floor(k / 7) * CELL, w: COL, h: CELL };
    }
    function draw() {
      title.textContent = MONTHS[month];
      art.innerHTML = `<g transform="translate(${W - 110} 80) scale(1.1)">${season[month]()}</g>`;
      const first = new Date(year, month, 1).getDay();
      const count = daysIn(year, month);
      rows = Math.ceil((first + count) / 7);
      CELL = (880 - TOP - HEAD) / rows;
      grid.replaceChildren();
      cells = {};
      for (let k = 0; k < rows * 7; k += 1) {
        const x = 20 + (k % 7) * COL, y = TOP + HEAD + Math.floor(k / 7) * CELL;
        const day = k - first + 1;
        const g = el('g', { class: 'cal-cell' + (day >= 1 && day <= count ? '' : ' empty') }, grid);
        el('rect', { x: n(x), y: n(y), width: n(COL), height: n(CELL), class: 'cal-box' }, g);
        if (day >= 1 && day <= count) {
          g.dataset.date = day;
          g.setAttribute('aria-label', `${MONTHS[month]} ${day}`);
          const t = el('text', { x: n(x + 12), y: n(y + 44), class: 'cal-date' }, g);
          t.textContent = day;
          cells[day] = g;
          g.addEventListener('pointerdown', event => { event.preventDefault(); tapDate(day); });
        }
      }
      drawStickers();
      drawRings();
      kit.log({ event: 'calendar', year, month: MONTHS[month] });
    }
    function drawStickers() {
      stickersG.replaceChildren();
      const all = api.store('stickers') || {};
      Object.entries(all).forEach(([date, name]) => {
        const [y, m, dd] = date.split('-').map(Number);
        if (y !== year || m - 1 !== month || !STICKERS[name]) return;
        const b = cellBox(dd);
        const s = Math.min(1.5, CELL / 80);
        el('g', { class: `cal-sticker sticker-${name}`, 'data-date': dd, 'aria-label': `${name} sticker`, transform: `translate(${n(b.x + b.w - 30 * s)} ${n(b.y + b.h - 28 * s)}) scale(${n(s)})` }, stickersG).innerHTML = STICKERS[name]();
      });
    }
    // The ring on today, yesterday or tomorrow stays until another is tapped; her own taps ring softly.
    function drawRings() {
      ringsG.replaceChildren();
      header.querySelectorAll('.cal-day').forEach(g => g.classList.remove('lit', 'faint-lit'));
      grid.querySelectorAll('.cal-cell').forEach(g => g.classList.remove('column-lit', 'week-lit'));
      const ringOn = (date, cls) => {
        if (!date || date.getFullYear() !== year || date.getMonth() !== month) return;
        const b = cellBox(date.getDate());
        el('rect', { x: n(b.x + 5), y: n(b.y + 5), width: n(b.w - 10), height: n(b.h - 10), rx: 14, class: cls }, ringsG);
      };
      if (rung) {
        ringOn(rung.date, 'cal-ring');
        if (rung.date.getFullYear() === year && rung.date.getMonth() === month) {
          header.querySelector(`[data-day="${rung.date.getDay()}"]`).classList.add('lit');
          if (rung.which === 'today') {
            const first = new Date(year, month, 1).getDay();
            Object.entries(cells).forEach(([day, g]) => { if ((first + +day - 1) % 7 === rung.date.getDay()) g.classList.add('column-lit'); });
          }
        }
      }
      if (rung?.week && rung.date.getFullYear() === year && rung.date.getMonth() === month) {
        const first = new Date(year, month, 1).getDay();
        const row = Math.floor((first + rung.date.getDate() - 1) / 7);
        Object.entries(cells).forEach(([day, g]) => { if (Math.floor((first + +day - 1) / 7) === row) g.classList.add('week-lit'); });
      }
      if (soft && soft.y === year && soft.m === month) ringOn(new Date(year, month, soft.day), 'cal-soft');
    }
    function tapDate(day) {
      kit.sound.unlock();
      if (marking) { pick(day); return; }
      soft = { y: year, m: month, day };
      drawRings();
      kit.sound.tap();
      kit.log({ event: 'date-tap', month: MONTHS[month], day });
    }
    function show(y, m) {
      const t = new Date(y, m, 1);
      year = t.getFullYear();
      month = t.getMonth();
      closePicker();
      notes.clear();
      draw();
    }
    // Mark: the adult taps a date, then one of five stickers. Tapping a date with a sticker takes it off.
    function pick(day) {
      const all = api.store('stickers') || {};
      const key = iso(new Date(year, month, day));
      if (all[key]) {
        delete all[key];
        api.store('stickers', all);
        marking = false;
        d.scene.classList.remove('marking');
        drawStickers();
        kit.log({ event: 'sticker-off', day });
        return;
      }
      closePicker();
      const b = cellBox(day);
      const names = Object.keys(STICKERS);
      const pw = names.length * 76 + 16;
      const px = Math.max(16, Math.min(W - pw - 16, b.x + b.w / 2 - pw / 2));
      const py = b.y > 500 ? b.y - 96 : b.y + b.h + 8;
      el('rect', { x: px, y: py, width: pw, height: 88, rx: 16, class: 'cal-picker-back' }, picker);
      names.forEach((name, i) => {
        const g = el('g', { class: 'cal-pick', role: 'button', 'aria-label': `${name} sticker`, 'data-sticker': name, transform: `translate(${px + 46 + i * 76} ${py + 44}) scale(1.4)` }, picker);
        el('circle', { r: 26, class: 'cal-pick-back' }, g);
        g.insertAdjacentHTML('beforeend', STICKERS[name]());
        g.addEventListener('pointerdown', event => {
          event.preventDefault();
          event.stopPropagation();
          const now = api.store('stickers') || {};
          now[key] = name;
          api.store('stickers', now);
          closePicker();
          marking = false;
          d.scene.classList.remove('marking');
          drawStickers();
          kit.sound.tap();
          kit.log({ event: 'sticker', name, day });
        });
      });
    }
    function closePicker() { picker.replaceChildren(); }

    function ring(which) {
      const t = api.now();
      const date = new Date(t.getFullYear(), t.getMonth(), t.getDate() + (which === 'yesterday' ? -1 : which === 'tomorrow' ? 1 : 0));
      rung = { which, date };
      soft = null;
      if (date.getFullYear() !== year || date.getMonth() !== month) show(date.getFullYear(), date.getMonth());
      else drawRings();
      kit.sound.tap();
      kit.log({ event: 'ring', which, date: iso(date), day: DAYS[date.getDay()] });
    }
    // Days: the day names light one by one, left to right; tapping again stops.
    async function days() {
      const id = ++daysRun;
      if (d.scene.classList.contains('days-running')) { d.scene.classList.remove('days-running'); header.querySelectorAll('.cal-day').forEach(g => g.classList.remove('reading')); daysRun += 1; return; }
      d.scene.classList.add('days-running');
      kit.log({ event: 'days-start' });
      for (let i = 0; i < 7; i += 1) {
        if (id !== daysRun) return;
        header.querySelectorAll('.cal-day').forEach(g => g.classList.toggle('reading', +g.dataset.day === i));
        kit.sound.tap();
        kit.log({ event: 'lit', index: i, label: DAYS[i] });
        await KM.wait(kit.pace() * 1.2);
      }
      if (id !== daysRun) return;
      header.querySelectorAll('.cal-day').forEach(g => g.classList.remove('reading'));
      d.scene.classList.remove('days-running');
      kit.log({ event: 'days-end' });
    }
    function thisWeek() {
      const t = api.now();
      rung = { which: 'week', date: t, week: true };
      if (t.getFullYear() !== year || t.getMonth() !== month) show(t.getFullYear(), t.getMonth());
      else drawRings();
      kit.sound.tap();
      kit.log({ event: 'this-week' });
    }
    // Count with me: from this month's page to hers (the page showing, or the next month with a cake),
    // one page and one number at a time.
    let countRun = 0;
    async function countPages() {
      const id = ++countRun;
      const t = api.now();
      let target = { y: year, m: month };
      if (year === t.getFullYear() && month === t.getMonth()) {
        const cakes = Object.entries(api.store('stickers') || {}).filter(([, s]) => s === 'cake').map(([k]) => k.split('-').map(Number));
        const ahead = cakes.map(([y, m]) => ((m - 1 - t.getMonth()) + 12) % 12).sort((a, b) => a - b)[0];
        if (ahead) target = { y: t.getFullYear(), m: t.getMonth() + ahead };
      }
      let steps = (target.y - t.getFullYear()) * 12 + target.m - t.getMonth();
      if (steps < 0) steps = ((steps % 12) + 12) % 12;
      d.scene.classList.add('counting');
      kit.log({ event: 'count-start', count: steps });
      show(t.getFullYear(), t.getMonth());
      const say = k => {
        badge.replaceChildren();
        el('circle', { cx: W - 110, cy: 80, r: 56, class: 'cal-count-back' }, badge);
        el('text', { x: W - 110, y: 104, class: 'cal-count-n' }, badge).textContent = k;
      };
      say(0);
      await KM.wait(kit.pace());
      for (let k = 1; k <= steps; k += 1) {
        if (id !== countRun) return;
        show(t.getFullYear(), t.getMonth() + k);
        say(k);
        kit.sound.tap();
        kit.log({ event: 'lit', index: k - 1, label: MONTHS[month] });
        await KM.wait(kit.pace());
      }
      if (id !== countRun) return;
      kit.log({ event: 'all-lit', count: steps });
      await KM.wait(kit.pace() * 1.4);
      if (id !== countRun) return;
      badge.replaceChildren();
      d.scene.classList.remove('counting');
      kit.log({ event: 'count-end' });
    }
    countButton?.addEventListener('click', () => { kit.sound.unlock(); countPages(); });

    // Sticky notes over dates (29.3c): spread over different rows, never two side by side.
    function cover(dates) {
      notes.clear();
      dates.forEach((day, i) => {
        const b = cellBox(day);
        notes.add({ x: b.x + 6, y: b.y + 6, w: b.w - 12, h: b.h - 12 }, String(day), { turn: [-4, 3, -2][i % 3] });
      });
      kit.log({ event: 'cover', dates });
    }

    drawHeader();
    draw();
    const cal = {
      d, scene: d.scene, notes, cellBox, cover, show, ring, days, thisWeek, count: countPages,
      shift(k) { show(year, month + k); kit.sound.tap(); },
      thisMonth() { const t = api.now(); show(t.getFullYear(), t.getMonth()); kit.sound.tap(); },
      mark() { marking = !marking; d.scene.classList.toggle('marking', marking); closePicker(); kit.log({ event: 'mark', on: marking }); },
      get shown() { return { year, month: MONTHS[month], m: month, rows }; },
      get rung() { return rung && { which: rung.which, date: iso(rung.date) }; },
      get marking() { return marking; },
      cells: () => cells,
      action(id) {
        if (id === 'last') cal.shift(-1);
        else if (id === 'next') cal.shift(1);
        else if (id === 'this') cal.thisMonth();
        else if (['today', 'yesterday', 'tomorrow'].includes(id)) ring(id);
        else if (id === 'days') days();
        else if (id === 'week') thisWeek();
        else if (id === 'mark') cal.mark();
        else return false;
        return true;
      },
      reset() { rung = null; soft = null; marking = false; daysRun += 1; countRun += 1; badge.replaceChildren(); d.scene.classList.remove('marking', 'days-running', 'counting'); cal.thisMonth(); },
      destroy() { countRun += 1; daysRun += 1; d.destroy(); },
    };
    return cal;
  };

  // --- The month cards (29.2c, 29.3b, 29.4b) ---
  api.monthCards = function monthCards(stage, kit, { mixed = false } = {}) {
    const check = KM.checkButton();
    const d = KM.drawn(stage, kit, { className: 'month-cards', buttons: [check] });
    const W = 1000, H = 760;
    d.size(W, H);
    const CW = 150, CH = 92;
    const placeAt = i => ({ x: 22 + (i % 6) * 161, y: i < 6 ? 400 : 590 });
    const placesG = d.g('mc-places');
    const ghosts = d.g('mc-ghosts');
    const stackG = d.g('mc-stack');
    const cardsG = d.g('mc-cards');
    let written = Math.min(12, api.store('monthCards')?.written || 0);
    let showingPlaces = false;
    let hiddenRound = 0;
    const slots = Array(12).fill(null);
    const cards = MONTHS.map((name, i) => {
      const g = el('g', { class: 'month-card', 'data-month': name, 'aria-label': `${name} card` }, cardsG);
      g.innerHTML = `<rect class="mc-face" width="${CW}" height="${CH}" rx="6"/><line class="mc-rule" x1="10" x2="${CW - 10}" y1="22" y2="22"/>
        <clipPath id="mc-clip-${i}"><rect class="mc-wipe" x="0" y="0" width="0" height="${CH}"/></clipPath>
        <text class="mc-name" x="${CW / 2}" y="66" clip-path="url(#mc-clip-${i})">${name}</text>
        <g class="mc-back"><rect width="${CW}" height="${CH}" rx="6"/><path d="M14 14 L${CW - 14} ${CH - 14} M${CW - 14} 14 L14 ${CH - 14}" /></g>`;
      const card = { i, name, g, x: 0, y: 0, slot: null, down: false, written: i < written };
      g.style.display = card.written ? '' : 'none';
      if (card.written) g.querySelector('.mc-wipe').setAttribute('width', CW);
      d.drag(g, {
        can: () => card.written && showingPlaces && !card.down,
        start() { card.sx = card.x; card.sy = card.y; cardsG.append(g); },
        move(p, p0) { put(card, card.sx + p.x - p0.x, card.sy + p.y - p0.y, false); },
        drop(p, p0) {
          const x = card.sx + p.x - p0.x + CW / 2, y = card.sy + p.y - p0.y + CH / 2;
          const k = [...Array(12).keys()].find(j => { const q = placeAt(j); return x > q.x - 10 && x < q.x + CW + 10 && y > q.y - 20 && y < q.y + CH + 20; });
          if (k === undefined) { if (card.slot !== null) slots[card.slot] = null; card.slot = null; put(card, Math.max(0, Math.min(W - CW, x - CW / 2)), Math.max(0, Math.min(330, y - CH / 2))); }
          else seat(card, k);
          kit.sound.tap();
          kit.log({ event: 'month-card', month: card.name, place: k ?? null, order: order() });
        },
      });
      g.addEventListener('pointerdown', event => { if (card.down) { event.stopPropagation(); turn(card.name); } });
      return card;
    });
    function put(card, x, y, animate = true) {
      card.x = x; card.y = y;
      card.g.classList.toggle('moving', animate);
      card.g.setAttribute('transform', `translate(${n(x)} ${n(y)})`);
    }
    function seat(card, k) {
      const other = slots[k];
      if (other && other !== card) {
        if (card.slot !== null) { slots[card.slot] = other; other.slot = card.slot; const q = placeAt(other.slot); put(other, q.x, q.y); }
        else { other.slot = null; put(other, other.x, 250); }
      } else if (card.slot !== null) slots[card.slot] = null;
      slots[k] = card;
      card.slot = k;
      const q = placeAt(k);
      put(card, q.x, q.y);
    }
    function drawPlaces(on) {
      showingPlaces = on;
      placesG.replaceChildren();
      if (!on) return;
      for (let k = 0; k < 12; k += 1) {
        const q = placeAt(k);
        el('rect', { x: q.x, y: q.y, width: CW, height: CH, rx: 6, class: 'mc-place' }, placesG);
      }
    }
    function drawStack() {
      stackG.replaceChildren();
      const left = 12 - written;
      for (let k = Math.min(left, 4) - 1; k >= 0; k -= 1) {
        const g = el('g', { class: 'mc-blank', transform: `translate(${40 + k * 5} ${60 - k * 5})` }, stackG);
        el('rect', { width: CW, height: CH, rx: 6, class: 'mc-face' }, g);
        el('line', { x1: 10, x2: CW - 10, y1: 22, y2: 22, class: 'mc-rule' }, g);
      }
    }
    // Write: the next month's name, written across the top blank card, then laid in the row.
    let writing = false;
    async function write() {
      if (writing || written >= 12) return;
      writing = true;
      const card = cards[written];
      written += 1;
      api.store('monthCards', { written });
      drawStack();
      card.written = true;
      card.g.style.display = '';
      put(card, 40, 60, false);
      const wipe = card.g.querySelector('.mc-wipe');
      const steps = 24;
      for (let s = 1; s <= steps; s += 1) {
        wipe.setAttribute('width', n(CW * s / steps));
        await KM.wait(46 / kit.drawPace());
      }
      kit.log({ event: 'written', n: card.name });
      drawPlaces(true);
      seat(card, card.i);
      kit.sound.tap();
      syncWrite();
      writing = false;
    }
    function syncWrite() {
      const button = document.querySelector('#round-controls [data-action="write"]');
      if (button) button.disabled = written >= 12;
    }
    function fillAll() {
      written = 12;
      api.store('monthCards', { written });
      cards.forEach(card => { card.written = true; card.g.style.display = ''; card.g.querySelector('.mc-wipe').setAttribute('width', CW); });
      drawStack();
    }
    function mixUp() {
      if (written < 12) fillAll();
      clearCheck();
      drawPlaces(true);
      slots.fill(null);
      const spots = KM.shuffle ? KM.shuffle([...Array(12).keys()]) : [...Array(12).keys()].sort(() => Math.random() - 0.5);
      cards.forEach((card, i) => {
        card.slot = null;
        card.down = false;
        card.g.classList.remove('down');
        const k = spots[i];
        put(card, 24 + (k % 6) * 160 + ((k * 37) % 23), 30 + Math.floor(k / 6) * 150 + ((k * 53) % 41));
        card.g.setAttribute('transform', card.g.getAttribute('transform') + ` rotate(${((k * 29) % 11) - 5} ${CW / 2} ${CH / 2})`);
      });
      kit.sound.tap();
      kit.log({ event: 'mix-up' });
    }
    function inOrder() {
      if (written < 12) fillAll();
      drawPlaces(true);
      slots.fill(null);
      cards.forEach(card => seat(card, card.i));
    }
    function hide(round) {
      clearCheck();
      if (order().join() !== MONTHS.join()) inOrder();
      cards.forEach(card => { card.down = false; card.g.classList.remove('down'); });
      const pick = round === 1 ? [2, 8, 10] : KM.shuffle([...Array(12).keys()]).slice(0, 3).sort((a, b) => a - b);
      pick.forEach(i => { cards[i].down = true; cards[i].g.classList.add('down'); cards[i].g.setAttribute('aria-label', 'a card turned face down'); });
      hiddenRound = round;
      kit.sound.tap();
      kit.log({ event: 'hide', months: pick.map(i => MONTHS[i]) });
    }
    function turn(name) {
      const card = cards.find(c => c.name === name);
      if (!card?.down) return;
      card.down = false;
      card.g.classList.remove('down');
      card.g.setAttribute('aria-label', `${name} card`);
      kit.sound.tap();
      kit.log({ event: 'turn-up', month: name });
    }
    function order() { return slots.map(card => card?.name || null); }
    let checkOn = false;
    function clearCheck() { checkOn = false; ghosts.replaceChildren(); check.classList.remove('on'); }
    check.addEventListener('click', () => {
      kit.sound.unlock();
      if (checkOn) { clearCheck(); return; }
      checkOn = true;
      check.classList.add('on');
      if (!showingPlaces) drawPlaces(true);
      for (let k = 0; k < 12; k += 1) {
        const q = placeAt(k);
        el('text', { x: q.x + CW / 2, y: q.y - 12, class: 'mc-ghost' }, ghosts).textContent = MONTHS[k];
      }
      kit.sound.tap();
      kit.log({ event: 'check', order: order() });
    });

    drawStack();
    if (mixed) mixUp();
    else if (written) { drawPlaces(true); cards.filter(c => c.written).forEach(c => seat(c, c.i)); }
    setTimeout(syncWrite, 0);
    return {
      d, scene: d.scene, cards, write, mixUp, hide, turn, order, inOrder, check,
      get written() { return written; },
      get hiddenRound() { return hiddenRound; },
      down: () => cards.filter(c => c.down).map(c => c.name),
      again() { clearCheck(); cards.forEach(c => { c.down = false; c.g.classList.remove('down'); }); if (written) { drawPlaces(true); slots.fill(null); cards.filter(c => c.written).forEach(c => seat(c, c.i)); } },
      clearCheck,
      destroy() { d.destroy(); },
    };
  };

  // --- A part made of sections: the calendar first, then a chart, a board, a clock or paper ---
  api.review = function review(stage, kit, { sections, first, routes = {} }) {
    const made = {};
    let current = null;
    function get(name) {
      if (!made[name]) made[name] = sections[name]();
      return made[name];
    }
    function showSection(name) {
      if (current === name) return made[name];
      Object.entries(made).forEach(([key, s]) => { s.scene.style.display = key === name ? '' : 'none'; });
      const s = get(name);
      s.scene.style.display = '';
      current = name;
      KM.clearReveal(s.scene);
      s.onShow?.();
      s.d?.fit();
      kit.log({ event: 'section', name });
      return s;
    }
    showSection(first);
    return {
      get section() { return current; },
      get sections() { return made; },
      sectionOf: name => get(name),
      show: showSection,
      action(id) {
        const name = routes[id] || (sections[id] ? id : null);
        if (name) {
          const s = showSection(name);
          if (routes[id] && routes[id] !== id) s.action?.(id);
          else s.entered?.();
          return;
        }
        made[current]?.action?.(id);
      },
      setAmount(a) { made[current]?.setAmount?.(a); },
      setting(id, v) { Object.values(made).forEach(s => s.setting?.(id, v)); },
      again() { made[current]?.again?.(); },
      destroy() { Object.values(made).forEach(s => s.destroy()); },
    };
  };

  return api;
})();

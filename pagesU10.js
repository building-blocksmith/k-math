/* The Unit 10 and Week 32 workbook pages (113 to 128), drawn in code. Guide answer keys, pp. 394, 406, 419 and 429.
   Every page traces five numbers from 21 to 100 (page 113 traces 21 to 25, and so on). Pages with no answer
   key (draw-only pages, and page 118's guesses) hide Check. Page 118 adds One minute (a sand timer), Tally and
   Name sheet. */
(() => {
  const ROUND = 'ui-rounded, "SF Pro Rounded", "Arial Rounded MT Bold", system-ui, sans-serif';
  const word = (x, y, text, size = 30, { anchor = 'middle', weight = 600, fill = '#5a5048' } = {}) =>
    `<text x="${x}" y="${y}" font-family='${ROUND}' font-size="${size}" font-weight="${weight}" fill="${fill}" text-anchor="${anchor}">${text}</text>`;
  const numbersFor = page => { const a = 21 + (page - 113) * 5; return [a, a + 1, a + 2, a + 3, a + 4]; };
  const noCheck = ({ scene }) => {
    const check = scene.querySelector('.practice-half .check-button');
    if (check) check.hidden = true;
    return {};
  };
  const tileArt = (box, text, size) => `<rect x="${box.x}" y="${box.y}" width="${box.w}" height="${box.h}" rx="${Math.min(box.w, box.h) * 0.14}" fill="#5f6f58" stroke="#43503e" stroke-width="3"/>
    ${word(box.x + box.w / 2, box.y + box.h / 2 + size * 0.36, text, size, { weight: 700, fill: '#fbf7ee' })}`;

  // Pages 113 and 114: six months to draw in.
  [[113, ['January', 'February', 'March', 'April', 'May', 'June']], [114, ['July', 'August', 'September', 'October', 'November', 'December']]].forEach(([p, months]) => {
    KMPages[p] = {
      page: p, numbers: numbersFor(p), sheet: [1000, 900], label: `six boxes to draw in, one for each month from ${months[0]} to ${months[5]}`,
      build(api) {
        months.forEach((m, i) => {
          const box = { x: 20 + (i % 2) * 490, y: 16 + Math.floor(i / 2) * 296, w: 470, h: 280 };
          api.box(m.toLowerCase(), box);
          api.art(word(box.x + box.w / 2, box.y + 44, m, 32));
        });
      },
      extend: noCheck,
      key: {},
    };
  });

  // Page 115: May, starting on a Wednesday; write the missing dates 4, 10, 12, 21 and 30.
  const DAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  KMPages[115] = {
    page: 115, numbers: numbersFor(115), writes: true, cards: 31, sheet: [1000, 860], label: 'a calendar page for May with five dates missing',
    build(api) {
      const CW = 136, CH = 130, X = 24, Y = 140;
      api.art(`<rect x="10" y="6" width="980" height="848" rx="12" fill="#fffdf6" stroke="#8f877c" stroke-width="3"/>` + word(500, 66, 'May', 52, { weight: 700 }));
      DAYS.forEach((d, i) => { api.art(word(X + i * CW + CW / 2, 120, d, 19)); });
      for (let k = 0; k < 35; k += 1) {
        const x = X + (k % 7) * CW, y = Y + Math.floor(k / 7) * CH;
        api.art(`<rect x="${x}" y="${y}" width="${CW}" height="${CH}" fill="none" stroke="#8f877c" stroke-width="2"/>`);
        const day = k - 2;
        if (day < 1 || day > 31) continue;
        if ([4, 10, 12, 21, 30].includes(day)) api.box(`date${day}`, { x: x + 10, y: y + 8, w: CW - 20, h: CH - 16 }, { answer: day, write: true, html: '<g></g>' });
        else api.art(word(x + 16, y + 52, day, 42, { anchor: 'start', weight: 700, fill: '#3f3529' }));
      }
    },
    key: {},
  };

  // Page 116: seven days of the week to draw in.
  KMPages[116] = {
    page: 116, numbers: numbersFor(116), sheet: [1000, 900], label: 'seven boxes to draw in, one for each day of the week',
    build(api) {
      const rows = [['Sunday', 'Monday'], ['Tuesday', 'Wednesday', 'Thursday'], ['Friday', 'Saturday']];
      rows.forEach((row, r) => {
        const w = (960 - (row.length - 1) * 20) / row.length;
        row.forEach((d, i) => {
          const box = { x: 20 + i * (w + 20), y: 16 + r * 296, w, h: 280 };
          api.box(d.toLowerCase(), box);
          api.art(word(box.x + box.w / 2, box.y + 44, d, 30));
        });
      });
    },
    extend: noCheck,
    key: {},
  };

  // Page 117: a round dial in four parts, Morning, Afternoon, Evening and Night, clockwise from the top left.
  KMPages[117] = {
    page: 117, numbers: numbersFor(117), sheet: [1000, 900], label: 'a round dial in four parts: morning, afternoon, evening and night',
    build(api) {
      const cx = 500, cy = 450, R = 430, r = 80, gap = 5;
      const pt = (a, rr) => [cx + Math.sin(a * Math.PI / 180) * rr, cy - Math.cos(a * Math.PI / 180) * rr].map(v => +v.toFixed(1));
      const parts = ['Morning', 'Afternoon', 'Evening', 'Night'];
      let s = '';
      parts.forEach((name, i) => {
        const a0 = -60 + i * 90 + gap, a1 = -60 + (i + 1) * 90 - gap;
        // Each part bends a little at its edges, like a puzzle piece around the hub.
        const [ox0, oy0] = pt(a0, R), [ox1, oy1] = pt(a1, R), [ix1, iy1] = pt(a1 - 6, r + 14), [ix0, iy0] = pt(a0 + 6, r + 14);
        const [m0x, m0y] = pt(a0 + 10, (R + r) / 2), [m1x, m1y] = pt(a1 - 10, (R + r) / 2);
        s += `<path d="M${ox0} ${oy0} A${R} ${R} 0 0 1 ${ox1} ${oy1} Q${m1x} ${m1y} ${ix1} ${iy1} A${r + 14} ${r + 14} 0 0 0 ${ix0} ${iy0} Q${m0x} ${m0y} ${ox0} ${oy0} Z" fill="#fffdf6" stroke="#6f665c" stroke-width="3"/>`;
        const [lx0, ly0] = pt(a0 + 8, R - 46), [lx1, ly1] = pt(a1 - 8, R - 46);
        const flip = i === 1 || i === 2;
        s += `<path id="p117-${i}" d="${flip ? `M${lx1} ${ly1} A${R - 46} ${R - 46} 0 0 0 ${lx0} ${ly0}` : `M${lx0} ${ly0} A${R - 46} ${R - 46} 0 0 1 ${lx1} ${ly1}`}" fill="none"/>`;
        s += `<text font-family='${ROUND}' font-size="34" font-weight="700" fill="#5a5048"><textPath href="#p117-${i}" startOffset="50%" text-anchor="middle" ${flip ? 'dominant-baseline="hanging"' : ''}>${name}</textPath></text>`;
      });
      s += `<circle cx="${cx}" cy="${cy}" r="${r}" fill="#efe6d6" stroke="#6f665c" stroke-width="3"/>`;
      api.art(s);
    },
    extend: noCheck,
    key: {},
  };

  // Page 118: what can she do in a minute? Three rows of Guess and Actual. One minute, Tally and Name sheet help.
  const kid = (body) => `<g stroke="#5a5048" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" fill="none">${body}</g>`;
  const PEOPLE118 = [
    // Jumping jacks: arms and legs out.
    `<circle cx="120" cy="58" r="24" fill="#e9c4a0" stroke="#5a5048" stroke-width="4"/>${kid('<path d="M120 82 L120 150 M120 96 L72 52 M120 96 L168 52 M120 150 L86 210 M120 150 L154 210"/>')}<path d="M60 40 l-10 -8 M180 40 l10 -8" stroke="#b9ab92" stroke-width="4" stroke-linecap="round"/>`,
    // Singing her letters.
    `<circle cx="96" cy="76" r="26" fill="#e9c4a0" stroke="#5a5048" stroke-width="4"/><ellipse cx="108" cy="86" rx="6" ry="8" fill="#8a4a3a"/>${kid('<path d="M96 102 L96 180 M96 124 L66 160 M96 124 L126 160 M96 180 L76 226 M96 180 L116 226"/>')}${word(176, 70, 'A B C', 34, { weight: 700, fill: '#7a8fa8' })}<path d="M150 82 C158 92 168 92 176 84" stroke="#b9ab92" stroke-width="3" fill="none"/>`,
    // Writing on paper.
    `<circle cx="80" cy="70" r="26" fill="#e9c4a0" stroke="#5a5048" stroke-width="4"/>${kid('<path d="M80 96 L84 170 M82 120 L140 150 M84 170 L70 222 M84 170 L110 220"/>')}<rect x="120" y="154" width="110" height="70" rx="4" fill="#fffdf6" stroke="#b9ab92" stroke-width="3"/><path d="M132 176 C142 168 150 184 160 174 C170 166 176 182 188 174 M132 200 C146 192 158 206 176 196" stroke="#8f877c" stroke-width="3" fill="none"/><path d="M140 150 L156 172" stroke="#c98a3a" stroke-width="6" stroke-linecap="round"/>`,
  ];
  KMPages[118] = {
    page: 118, numbers: numbersFor(118), cards: 99, sheet: [1000, 900], label: 'three things to try for one minute, each with a guess box and an actual box',
    actions: [{ id: 'minute', label: 'One minute' }, { id: 'tally', label: 'Tally' }, { id: 'names', label: 'Name sheet' }],
    build(api) {
      PEOPLE118.forEach((art, i) => {
        const y = 14 + i * 296;
        api.art(`<rect x="10" y="${y}" width="980" height="280" rx="12" fill="none" stroke="#d8ccb6" stroke-width="2"/><g transform="translate(16 ${y + 22})">${art}</g>`);
        ['guess', 'actual'].forEach((kind, k) => {
          const x = 380 + k * 305;
          api.art(`<rect x="${x}" y="${y + 18}" width="285" height="52" rx="8" fill="#5f6f58"/>` + word(x + 142, y + 54, kind === 'guess' ? 'Guess' : 'Actual', 30, { weight: 700, fill: '#fbf7ee' }));
          api.box(`${kind}${i + 1}`, { x, y: y + 80, w: 285, h: 186 }, { write: true });
        });
      });
    },
    extend(context) {
      const { scene, svg, kit, practiceHalf } = context;
      const el = KMTrace.el;
      const check = scene.querySelector('.practice-half .check-button');
      if (check) check.hidden = true;
      let row = 0;
      // The row in use: the last box she wrote in.
      const watch = new MutationObserver(() => {
        const last = context.lines[context.lines.length - 1];
        if (!last) return;
        const y = last.points[0][1];
        const r = Math.max(0, Math.min(2, Math.floor((y - 14) / 296)));
        if (r !== row) { row = r; place(); }
      });
      watch.observe(context.ink, { childList: true });
      // The tallies, one set for each row, beside its picture.
      const tallies = [0, 0, 0];
      const tallyG = el('g', { class: 'tally-marks' }, svg);
      function drawTallies() {
        tallyG.replaceChildren();
        tallies.forEach((count, r) => {
          const g = el('g', { class: 'tally-row', 'data-row': r, role: 'button', 'aria-label': `${count} tally marks` }, tallyG);
          el('rect', { x: 250, y: 30 + r * 296, width: 122, height: 230, fill: 'transparent' }, g);
          for (let k = 0; k < count; k += 1) {
            const group = Math.floor(k / 5), j = k % 5;
            const gx = 258 + (group % 3) * 40, gy = 40 + r * 296 + Math.floor(group / 3) * 58;
            if (j < 4) el('line', { x1: gx + j * 8, y1: gy, x2: gx + j * 8, y2: gy + 44, class: 'tally' }, g);
            else el('line', { x1: gx - 6, y1: gy + 34, x2: gx + 32, y2: gy + 10, class: 'tally' }, g);
          }
          // The adult taps the marks to take the last one away.
          g.addEventListener('pointerdown', event => {
            if (!tallies[r]) return;
            event.stopPropagation();
            event.preventDefault();
            tallies[r] -= 1;
            drawTallies();
            kit.log({ event: 'tally-off', row: r, count: tallies[r] });
          });
        });
      }
      // The sand timer: a minute of sand, no numbers and no ticking, and a soft chime at the end.
      const timerG = el('g', { class: 'sand-timer', role: 'img', 'aria-label': 'a one-minute sand timer' }, svg);
      timerG.style.display = 'none';
      let run = 0;
      const ext = { seconds: 60 };
      function drawTimer(left) {
        const y0 = 40 + row * 296;
        const x0 = 250;
        const top = 70 * left, bottom = 70 * (1 - left);
        timerG.innerHTML = `<g transform="translate(${x0} ${y0})">
          <rect x="0" y="0" width="110" height="14" rx="5" fill="#a77b52"/><rect x="0" y="206" width="110" height="14" rx="5" fill="#a77b52"/>
          <path d="M14 14 C14 70 48 92 52 110 C48 128 14 150 14 206 L96 206 C96 150 62 128 58 110 C62 92 96 70 96 14 Z" fill="#eef4f2" stroke="#8f877c" stroke-width="3" opacity="0.95"/>
          <clipPath id="sand-top"><path d="M14 14 C14 70 48 92 52 110 L58 110 C62 92 96 70 96 14 Z"/></clipPath>
          <clipPath id="sand-bottom"><path d="M52 110 C48 128 14 150 14 206 L96 206 C96 150 62 128 58 110 Z"/></clipPath>
          <rect x="0" y="${(110 - top).toFixed(1)}" width="110" height="${top.toFixed(1)}" fill="#e2c084" clip-path="url(#sand-top)"/>
          <path d="M${(55 - 40 * Math.sqrt(1 - left)).toFixed(1)} 206 Q55 ${(206 - bottom * 1.25).toFixed(1)} ${(55 + 40 * Math.sqrt(1 - left)).toFixed(1)} 206 Z" fill="#e2c084" clip-path="url(#sand-bottom)"/>
          ${left > 0 && left < 1 ? '<line x1="55" y1="110" x2="55" y2="204" stroke="#e2c084" stroke-width="2.5"/>' : ''}</g>`;
      }
      async function minute() {
        const id = ++run;
        if (timerG.dataset.running === '1') { timerG.dataset.running = ''; timerG.style.display = 'none'; kit.log({ event: 'timer-stop' }); return; }
        timerG.dataset.running = '1';
        timerG.style.display = '';
        kit.log({ event: 'timer-start', row });
        const t0 = performance.now();
        const total = ext.seconds * 1000;
        while (id === run) {
          const left = Math.max(0, 1 - (performance.now() - t0) / total);
          drawTimer(left);
          if (left <= 0) break;
          await KM.wait(250);
        }
        if (id !== run) return;
        timerG.dataset.running = '';
        kit.sound.knock();
        setTimeout(() => kit.sound.tap(), 380);
        kit.log({ event: 'timer-end', row });
      }
      function place() { if (timerG.style.display !== 'none') drawTimer(timerG.dataset.running === '1' ? 0.5 : 0); }
      // The name sheet: writing lines over the page, where she writes her name again and again.
      const sheetWrap = document.createElement('div');
      sheetWrap.className = 'name-sheet';
      sheetWrap.hidden = true;
      const nameSvg = el('svg', { viewBox: '0 0 1000 900', class: 'name-sheet-svg', role: 'img', 'aria-label': 'a sheet of writing lines' });
      sheetWrap.append(nameSvg);
      practiceHalf.append(sheetWrap);
      el('rect', { x: 0, y: 0, width: 1000, height: 900, rx: 14, class: 'name-paper' }, nameSvg);
      const ROWH = 150;
      for (let k = 0; k < 6; k += 1) KMTrace.writingLines(nameSvg, { x: 30, y: 10 + k * ROWH, w: 940, h: 130 });
      const wordsG = el('g', {}, nameSvg);
      const nameInk = el('g', { class: 'ink' }, nameSvg);
      const nameLines = [];
      let current = null;
      KMTrace.inkSurface(nameSvg, kit, {
        start(point) { current = { points: [point], path: el('path', { class: 'pencil' }, nameInk) }; current.path.setAttribute('d', KMTrace.inkPath(current.points)); return true; },
        move(points) { current.points.push(...points); current.path.setAttribute('d', KMTrace.inkPath(current.points)); },
        end() { nameLines.push(current); current = null; kit.log({ event: 'name-line', lines: nameLines.length }); },
        cancel() { current?.path.remove(); current = null; },
      });
      // Her names: strokes on one writing row, close together, make one word.
      function words() {
        const out = [];
        for (let r = 0; r < 6; r += 1) {
          const spans = nameLines.map(line => {
            const xs = line.points.map(p => p[0]), ys = line.points.map(p => p[1]);
            const my = (Math.min(...ys) + Math.max(...ys)) / 2;
            return { x0: Math.min(...xs), x1: Math.max(...xs), y0: Math.min(...ys), y1: Math.max(...ys), r: Math.max(0, Math.min(5, Math.floor((my - 10) / ROWH))) };
          }).filter(s => s.r === r).sort((a, b) => a.x0 - b.x0);
          spans.forEach(s => {
            const last = out[out.length - 1];
            if (last && last.r === r && s.x0 - last.x1 < 46) { last.x1 = Math.max(last.x1, s.x1); last.y0 = Math.min(last.y0, s.y0); last.y1 = Math.max(last.y1, s.y1); }
            else out.push({ ...s });
          });
        }
        return out;
      }
      const countButton = KM.countButton();
      countButton.hidden = true;
      context.addButton(countButton);
      countButton.addEventListener('click', () => {
        kit.sound.unlock();
        wordsG.replaceChildren();
        const rings = words().map(w => el('rect', { x: w.x0 - 10, y: w.y0 - 10, width: w.x1 - w.x0 + 20, height: w.y1 - w.y0 + 20, rx: 14, class: 'name-word', 'aria-label': 'her name' }, wordsG));
        kit.countAlong(sheetWrap, rings);
      });
      function toggleSheet() {
        sheetWrap.hidden = !sheetWrap.hidden;
        countButton.hidden = sheetWrap.hidden;
        kit.log({ event: 'name-sheet', on: !sheetWrap.hidden });
        context.layout();
      }
      drawTallies();
      return Object.defineProperties(ext, Object.getOwnPropertyDescriptors({
        get row() { return row; }, set row(r) { row = r; place(); },
        get tallies() { return tallies.slice(); },
        get timerRunning() { return timerG.dataset.running === '1'; },
        get nameWords() { return words().length; },
        nameSvg, words,
        action(id) {
          if (id === 'minute') minute();
          else if (id === 'tally') { tallies[row] += 1; drawTallies(); kit.sound.tap(); kit.log({ event: 'tally', row, count: tallies[row] }); }
          else if (id === 'names') toggleSheet();
        },
        layout() {
          const b = svg.getBoundingClientRect(), p = practiceHalf.getBoundingClientRect();
          Object.assign(sheetWrap.style, { left: (b.left - p.left) + 'px', top: (b.top - p.top) + 'px', width: b.width + 'px', height: b.height + 'px' });
        },
        again() { run += 1; tallies.fill(0); drawTallies(); timerG.style.display = 'none'; timerG.dataset.running = ''; nameLines.splice(0).forEach(l => l.path.remove()); wordsG.replaceChildren(); },
        destroy() { run += 1; watch.disconnect(); },
      }));
    },
    key: {},
  };

  // Page 119: four times of day to draw in.
  KMPages[119] = {
    page: 119, numbers: numbersFor(119), sheet: [1000, 900], label: 'four boxes to draw in: 8 in the morning, 3 in the afternoon, 6 in the evening and 9 at night',
    build(api) {
      [["8 o'clock in the morning", 'Morning'], ["3 o'clock in the afternoon", 'Afternoon'], ["6 o'clock in the evening", 'Evening'], ["9 o'clock at night", 'Night']].forEach(([label, part], i) => {
        const box = { x: 20 + (i % 2) * 490, y: 16 + Math.floor(i / 2) * 444, w: 470, h: 428 };
        api.box(`time${i + 1}`, box);
        api.art(word(box.x + 22, box.y + 46, label, 27, { anchor: 'start' }) + `<g transform="translate(${box.x + box.w - 84} ${box.y + 14}) scale(0.66)">${KMDay.sky(part)}</g>`);
      });
    },
    extend: noCheck,
    key: {},
  };

  // Page 120: match each written time to its o'clock.
  const left120 = [4, 7, 8, 12, 1, 5], right120 = [7, 12, 4, 1, 5, 8];
  KMPages[120] = {
    page: 120, numbers: numbersFor(120), sheet: [1000, 900], label: "written times to match with their o'clock",
    build(api) {
      left120.forEach((h, i) => { const box = { x: 120, y: 14 + i * 148, w: 230, h: 120 }; api.target(`time${h}`, box, { html: tileArt(box, `${h}:00`, 56), side: 'a', label: `${h}:00` }); });
      right120.forEach((h, i) => { const box = { x: 620, y: 14 + i * 148, w: 280, h: 120 }; api.target(`oclock${h}`, box, { html: tileArt(box, `${h} o'clock`, 44), side: 'b', label: `${h} o'clock` }); });
    },
    key: { pairs: left120.map(h => [`time${h}`, `oclock${h}`]) },
  };

  // Page 121: digital clocks; write the hour by o'clock.
  const oclock = (x, y) => word(x, y, "o'clock", 36, { anchor: 'start' });
  KMPages[121] = {
    page: 121, numbers: numbersFor(121), writes: true, cards: 12, sheet: [1000, 960], label: "six digital clocks, each with a box to write the hour before o'clock",
    build(api) {
      [4, 3, 12, 6, 8, 5].forEach((h, i) => {
        const x = 20 + (i % 2) * 490, y = 14 + Math.floor(i / 2) * 316;
        api.art(KMClock.digitalArt(h, 0, { x: x + 90, y: y + 14, s: 0.86 }));
        api.box(`clock${i + 1}`, { x: x + 60, y: y + 166, w: 140, h: 132 }, { answer: h, write: true });
        api.art(oclock(x + 216, y + 260));
      });
    },
    key: {},
  };

  // Page 122: a clock with six numbers missing (11, 2, 4, 5, 8 and 9); the hands show 3:00.
  KMPages[122] = {
    page: 122, numbers: numbersFor(122), writes: true, cards: 12, sheet: [1000, 900], label: 'a clock with six numbers missing',
    build(api) {
      const cx = 500, cy = 450, r = 430;
      const blanks = [11, 2, 4, 5, 8, 9];
      api.art(KMClock.faceArt(cx, cy, r, { h: 3, m: 0, blanks }));
      blanks.forEach(h => {
        const a = h * 30 * Math.PI / 180;
        const x = cx + Math.sin(a) * r * 0.68, y = cy - Math.cos(a) * r * 0.68;
        const w = h > 9 ? 130 : 100;
        api.box(`n${h}`, { x: x - w / 2, y: y - 60, w, h: 120 }, { answer: h, write: true });
      });
    },
    key: {},
  };

  // Page 123: clocks with hands; write the hour by o'clock.
  KMPages[123] = {
    page: 123, numbers: numbersFor(123), writes: true, cards: 12, sheet: [1000, 960], label: "six clocks with hands, each with a box to write the hour before o'clock",
    build(api) {
      [4, 8, 9, 11, 5, 1].forEach((h, i) => {
        const x = 20 + (i % 2) * 490, y = 14 + Math.floor(i / 2) * 316;
        api.art(KMClock.faceArt(x + 340, y + 128, 118, { h }));
        api.box(`clock${i + 1}`, { x: x + 10, y: y + 166, w: 130, h: 126 }, { answer: h, write: true });
        api.art(oclock(x + 146, y + 256));
      });
    },
    key: {},
  };

  // Page 124: clocks with hands; write the time, with the colon printed: 2:00, 6:00, 10:00 and 7:00.
  KMPages[124] = {
    page: 124, numbers: numbersFor(124), writes: true, cards: 12, sheet: [1000, 900], label: 'four clocks with hands, each with lines to write the time',
    build(api) {
      [2, 6, 10, 7].forEach((h, i) => {
        const x = 20 + (i % 2) * 490, y = 14 + Math.floor(i / 2) * 444;
        api.art(KMClock.faceArt(x + 235, y + 160, 150, { h }));
        api.box(`hour${i + 1}`, { x: x + 40, y: y + 326, w: 170, h: 110 }, { answer: h, write: true });
        api.art(`<circle cx="${x + 228}" cy="${y + 365}" r="7" fill="#3f3529"/><circle cx="${x + 228}" cy="${y + 401}" r="7" fill="#3f3529"/>`);
        api.box(`minutes${i + 1}`, { x: x + 246, y: y + 326, w: 170, h: 110 }, { answer: '00', write: true });
      });
    },
    key: {},
  };

  // Page 125: pairs that make 10. Left 4, 8, 0, 3, 9, 5; right 10, 1, 7, 5, 2, 6; 0 and 10 is the dashed example.
  const left125 = [4, 8, 0, 3, 9, 5], right125 = [10, 1, 7, 5, 2, 6];
  KMPages[125] = {
    page: 125, numbers: numbersFor(125), sheet: [1000, 900], label: 'two columns of numbers to pair up to make ten',
    build(api) {
      left125.forEach((v, i) => { const box = { x: 220, y: 16 + i * 148, w: 120, h: 120 }; api.target(`left${v}`, box, { html: tileArt(box, v, 74), side: 'a', label: `the number ${v}` }); });
      right125.forEach((v, i) => { const box = { x: 660, y: 16 + i * 148, w: 120, h: 120 }; api.target(`right${v}`, box, { html: tileArt(box, v, 74), side: 'b', label: `the number ${v}` }); });
      api.art(`<path d="M340 ${16 + 2 * 148 + 60} L660 ${16 + 60}" stroke="#7d746a" stroke-width="4" stroke-dasharray="12 9"/>`);
    },
    key: { pairs: left125.filter(v => v !== 0).map(v => [`left${v}`, `right${10 - v}`]) },
  };

  // Page 126: a park with ten shapes hidden in it. Triangles green, circles red, rectangles (and the square) blue.
  KMPages[126] = {
    page: 126, numbers: numbersFor(126), colors: ['green', 'red', 'blue'], sheet: [1000, 900], label: 'a park with triangles, circles and rectangles hidden in it',
    build(api) {
      const line = 'fill="none" stroke="#5a5048" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"';
      let s = '';
      // The city and the trees at the back, birds, the path.
      s += `<path d="M0 250 L60 250 L60 170 L120 170 L120 210 L170 210 L170 130 L240 130 L240 230 L300 230 L300 180 L360 180 L360 250 L640 250 L640 160 L700 160 L700 200 L760 200 L760 120 L830 120 L830 220 L890 220 L890 170 L960 170 L960 250 L1000 250" ${line}/>`;
      [[120, 300], [260, 290], [400, 300], [540, 285], [680, 300], [820, 290]].forEach(([x, y]) => { s += `<path d="M${x} ${y + 70} L${x} ${y + 30}" ${line}/><path d="M${x - 60} ${y + 30} C${x - 70} ${y - 40} ${x - 10} ${y - 60} ${x} ${y - 30} C${x + 20} ${y - 60} ${x + 80} ${y - 30} ${x + 60} ${y + 30} Z" ${line}/>`; });
      [[300, 70], [360, 95], [600, 60]].forEach(([x, y]) => { s += `<path d="M${x - 14} ${y} Q${x - 7} ${y - 9} ${x} ${y} Q${x + 7} ${y - 9} ${x + 14} ${y}" ${line}/>`; });
      s += `<path d="M0 900 C200 760 360 600 520 560 C680 520 860 540 1000 520" ${line}/><path d="M200 900 C360 780 520 680 660 640 C800 600 900 600 1000 600" ${line}/>`;
      // The lamppost at the left, and a tall tree.
      s += `<path d="M90 840 L90 380" stroke="#5a5048" stroke-width="7"/><path d="M60 380 L120 380" ${line}/>`;
      s += `<path d="M40 860 L40 620 M-20 620 C-30 520 100 500 110 600 C120 650 60 660 40 620" ${line}/>`;
      // People: a woman and a child on the path, a man walking toward us, a child running, a dog walker.
      s += `<circle cx="560" cy="470" r="22" ${line}/><path d="M540 470 C536 500 540 520 548 540 M580 470 C584 500 580 520 572 540" ${line}/><path d="M530 500 L590 500 L600 640 L520 640 Z" ${line}/><path d="M540 640 L536 720 M580 640 L584 720" ${line}/><path d="M530 520 L500 600" ${line}/>`;
      s += `<circle cx="470" cy="580" r="16" ${line}/><path d="M470 596 L470 660 M470 610 L500 600 M470 610 L452 640 M470 660 L458 710 M470 660 L484 710" ${line}/><path d="M470 560 L440 360" stroke="#8f877c" stroke-width="2"/>`;
      s += `<circle cx="300" cy="470" r="22" ${line}/><path d="M280 500 L320 500 L330 620 L270 620 Z" ${line}/><path d="M284 620 L280 720 M316 620 L320 720 M280 520 L250 600 M320 520 L350 600" ${line}/><path d="M276 510 L324 510 M272 540 L328 540 M268 570 L332 570 M290 500 L286 620 M310 500 L314 620" stroke="#8f877c" stroke-width="1.6"/>`;
      s += `<circle cx="760" cy="640" r="15" ${line}/><path d="M760 655 L770 710 M764 670 L790 650 M764 670 L740 690 M770 710 L790 750 M770 710 L748 742" ${line}/>`;
      s += `<circle cx="880" cy="600" r="16" ${line}/><path d="M880 616 L880 690 M880 690 L868 750 M880 690 L894 750 M880 636 L920 670" ${line}/><path d="M920 670 L950 700" stroke="#8f877c" stroke-width="2"/><path d="M940 700 C950 690 980 690 990 704 L984 730 M948 706 L946 732 M986 704 L996 696" ${line}/>`;
      // The squirrel, leaves and flowers at the lower left, and the bench at the lower right.
      s += `<path d="M130 820 C110 800 120 770 140 780 C150 760 180 770 176 800 C190 800 196 830 170 836 L140 836 Z" ${line}/><path d="M176 800 C210 770 210 730 190 720" ${line}/>`;
      [[250, 830], [330, 850], [420, 820]].forEach(([x, y]) => { s += `<circle cx="${x}" cy="${y - 20}" r="12" ${line}/><path d="M${x} ${y - 8} L${x} ${y + 30}" ${line}/>`; });
      s += `<path d="M700 780 L960 780 M700 820 L960 820 M720 820 L716 880 M940 820 L944 880" ${line}/>`;
      api.art(s);
      // The ten shapes.
      const shape = (id, label, html, box) => api.target(id, box, { html, label });
      const st = 'fill="#fffdf6" stroke="#3f3529" stroke-width="4" stroke-linejoin="round"';
      shape('lampGlass', 'the lamp glass, a triangle', `<path d="M58 384 L122 384 L90 440 Z" ${st}/>`, { x: 58, y: 384, w: 64, h: 56 });
      shape('hat', "the man's hat, a triangle", `<path d="M272 452 L328 452 L300 400 Z" ${st}/>`, { x: 272, y: 400, w: 56, h: 52 });
      shape('flowerTriangle', 'a triangle among the flowers', `<path d="M480 800 L540 800 L510 852 Z" ${st}/>`, { x: 480, y: 800, w: 60, h: 52 });
      shape('balloon', 'the balloon, a circle', `<circle cx="440" cy="330" r="38" ${st}/>`, { x: 402, y: 292, w: 76, h: 76 });
      shape('fruitTop', 'a round fruit in a tree', `<circle cx="830" cy="250" r="20" ${st}/>`, { x: 810, y: 230, w: 40, h: 40 });
      shape('fruitLow', 'a round fruit in a tree', `<circle cx="830" cy="300" r="20" ${st}/>`, { x: 810, y: 280, w: 40, h: 40 });
      shape('patch', "a patch on the woman's back", `<rect x="540" y="540" width="44" height="36" ${st}/>`, { x: 540, y: 540, w: 44, h: 36 });
      shape('lampSquare', "a square on the lamppost's base", `<rect x="68" y="780" width="44" height="44" ${st}/>`, { x: 68, y: 780, w: 44, h: 44 });
      shape('post', 'a tall post in the grass', `<rect x="650" y="600" width="26" height="150" ${st}/>`, { x: 650, y: 600, w: 26, h: 150 });
      shape('sign', 'the sign on the bench', `<rect x="740" y="730" width="180" height="40" ${st}/>`, { x: 740, y: 730, w: 180, h: 40 });
    },
    key: { color: { lampGlass: 'green', hat: 'green', flowerTriangle: 'green', balloon: 'red', fruitTop: 'red', fruitLow: 'red', patch: 'blue', lampSquare: 'blue', post: 'blue', sign: 'blue' } },
  };

  // Page 127: count by 5s to 100 to draw a tulip. The short line from 5 to 100 is printed.
  const DOTS127 = [[53, 90], [51, 63], [46, 40], [35, 35], [28, 15], [32, 15], [31, 11], [34, 11], [38, 8], [41, 10], [45, 7], [49, 11], [50, 16], [56, 29], [48, 38], [53, 59], [55, 77], [61, 59], [77, 39], [58, 95]];
  KMPages[127] = {
    page: 127, numbers: numbersFor(127), sheet: [1000, 1000], label: 'a dot-to-dot by fives from 5 to 100',
    build(api) {
      // The page's dots spread a little wider, and each number sits outward from the tulip, so they stay apart.
      const at = ([x, y]) => [Math.round(500 + (x - 50) * 19), Math.round(20 + y * 10.4)];
      const [ax, ay] = at(DOTS127[0]), [bx, by] = at(DOTS127[19]);
      api.art(`<path d="M${ax} ${ay} L${bx} ${by}" stroke="#5a5048" stroke-width="4"/>`);
      const [cx, cy] = at([46, 30]);
      DOTS127.forEach((p, i) => {
        const [x, y] = at(p);
        api.dot((i + 1) * 5, x, y, { label: false });
        const len = Math.hypot(x - cx, y - cy) || 1;
        const lx = x + (x - cx) / len * 34, ly = y + (y - cy) / len * 30 + 11;
        api.art(`<text x="${Math.round(lx)}" y="${Math.round(ly)}" class="dot-number" text-anchor="middle">${(i + 1) * 5}</text>`);
      });
    },
    key: { dots: true },
  };

  // Page 128: four questions about the year, in our own words, with lines for the adult and room to draw.
  KMPages[128] = {
    page: 128, numbers: numbersFor(128), sheet: [1000, 960], label: 'four boxes about the year, each with writing lines and room to draw',
    build(api) {
      ['My favorite math this year', 'The most interesting thing I learned', 'Something I worked hard to learn', 'What I want to learn next year'].forEach((q, i) => {
        const box = { x: 20 + (i % 2) * 490, y: 14 + Math.floor(i / 2) * 474, w: 470, h: 458 };
        api.box(`q${i + 1}`, box);
        let lines = '';
        [0, 1].forEach(k => { lines += `<line x1="${box.x + 24}" x2="${box.x + box.w - 24}" y1="${box.y + 110 + k * 56}" y2="${box.y + 110 + k * 56}" stroke="#b9ab92" stroke-width="2"/>`; });
        api.art(word(box.x + box.w / 2, box.y + 46, q, 25, { weight: 700 }) + lines);
      });
    },
    extend: noCheck,
    key: {},
  };
})();

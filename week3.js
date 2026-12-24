/* Week 3, Numbers 6-9: Lessons 3.1 to 3.4. Also the engines Week 4 shares: counting to a number
   (KM.countTo) and seeing it as five and some more (KM.fiveMore). */
(() => {
  const R = KM.registry;

  // Reading order: top row first, left to right, so Count with me goes the way she would.
  function readingOrder(els) {
    const at = els.map(el => ({ el, r: el.getBoundingClientRect() })).sort((a, b) => a.r.top - b.r.top);
    const rows = [];
    at.forEach(item => {
      const row = rows.find(r => Math.abs(r.y - (item.r.top + item.r.height / 2)) < item.r.height * 0.6);
      if (row) row.items.push(item);
      else rows.push({ y: item.r.top + item.r.height / 2, items: [item] });
    });
    return rows.flatMap(row => row.items.sort((a, b) => a.r.left - b.r.left).map(item => item.el));
  }
  KM.readingOrder = readingOrder;

  // --- Count to n: scattered blocks, counting out from a pile, or the week's own object ---
  // object: { id, label, draw(n, holder, kit) → { items() } }, where items are the things Count with me lights.
  KM.countTo = function countTo(n, object) {
    return {
      settings: [{ id: 'show', label: 'Show', choices: [['scattered', 'Scattered'], ['countOut', 'Count out'], [object.id, object.label]], value: 'scattered' }],
      mount(stage, kit, { settings }) {
        const scene = KM.makeScene(stage, 'count-to');
        const area = KM.board(scene);
        const holder = document.createElement('div');
        holder.className = 'count-object';
        scene.append(holder);
        const pile = KM.surface(scene, 'block-pile');
        const count = KM.countButton();
        const row = KM.buttonRow(scene, [count]);
        let show = settings.show || 'scattered';
        let drawn = null;

        function layout() {
          const w = scene.clientWidth, h = scene.clientHeight - row.offsetHeight - 16;
          const wide = w > h;
          if (show === 'countOut') {
            const mat = wide ? { x: 0, y: 0, w: w * 0.66, h } : { x: 0, y: 0, w, h: h * 0.64 };
            const tray = wide ? { x: w * 0.7, y: h * 0.05, w: w * 0.3, h: h * 0.9 } : { x: w * 0.05, y: h * 0.7, w: w * 0.9, h: h * 0.3 };
            area.zones.mat = mat;
            area.zones.pile = tray;
            KM.fit(pile, tray);
          } else area.zones.mat = { x: 0, y: 0, w, h };
          KM.fit(holder, { x: 0, y: 0, w, h });
          if (show === object.id && drawn?.layout) drawn.layout(w, h);
          area.relayout();
        }
        function unit() {
          const m = area.zones.mat;
          return Math.max(40, Math.min(90, Math.min(m.w, m.h) * 0.15));
        }
        function build() {
          kit.countAlong.cancel();
          KM.clearReveal(scene);
          area.clear();
          holder.replaceChildren();
          drawn = null;
          scene.dataset.show = show;
          pile.hidden = show !== 'countOut';
          layout();
          const size = () => ({ w: unit(), h: unit() });
          if (show === 'scattered') {
            const m = area.zones.mat;
            const spots = KM.scatter(n, m.w, m.h, unit(), KM.seeded(n * 7 + 3), unit() * 1.5);
            spots.forEach(({ fx, fy }) => addBlock('mat', fx, fy, size));
          } else if (show === 'countOut') {
            // A loose pile of more blocks than she needs.
            const extra = n + 4;
            const rand = KM.seeded(n + 11);
            for (let i = 0; i < extra; i += 1) addBlock('pile', 0.2 + rand() * 0.6, 0.2 + rand() * 0.6, size);
          } else {
            drawn = object.draw(n, holder, kit);
            layout();
          }
          kit.log({ event: 'show', show });
        }
        function addBlock(zone, fx, fy, size) {
          const piece = { el: KM.block('maple'), kind: 'block', zone, fx, fy, size };
          area.add(piece);
          KM.draggable(piece, scene, kit, {
            drop(p, point) {
              if (point) {
                const zoneName = area.zoneAt(point, Object.keys(area.zones), 8) || p.zone;
                const { fx: x, fy: y } = area.fraction(point, zoneName, p);
                area.place(p, zoneName, x, y);
                kit.sound.tap();
                kit.log({ event: 'moved', zone: zoneName, onMat: area.pieces.filter(q => q.zone === 'mat').length });
              } else area.relayout();
            },
          });
        }
        count.addEventListener('click', async () => {
          if (scene.classList.contains('counting')) return;
          kit.sound.unlock();
          KM.clearReveal(scene);
          const items = show === object.id ? drawn.items() : readingOrder(area.pieces.filter(p => p.zone === 'mat').map(p => p.el));
          await kit.countAlong(scene, items);
        });
        const observer = KM.watchSize(scene, layout);
        build();
        return {
          setAmount() {},
          again: build,
          setting(id, value) { if (id === 'show') { show = value; build(); } },
          destroy() { kit.countAlong.cancel(); observer.disconnect(); scene.remove(); },
          get drawn() { return drawn; },
        };
      },
    };
  };

  // An SVG object filling the holder at the largest size that fits; items are its countable parts.
  function svgObject(holder, html, viewW, viewH, className, label) {
    const box = document.createElement('div');
    box.className = `count-svg ${className}`;
    box.setAttribute('role', 'img');
    box.setAttribute('aria-label', label);
    box.innerHTML = `<svg viewBox="0 0 ${viewW} ${viewH}">${html}</svg>`;
    holder.append(box);
    return {
      box,
      layout(w, h) {
        const s = Math.min(w * 0.92 / viewW, h * 0.92 / viewH);
        KM.fit(box, { x: (w - viewW * s) / 2, y: (h - viewH * s) / 2, w: viewW * s, h: viewH * s });
      },
    };
  }
  const objects = {
    eggCarton: { id: 'eggCarton', label: 'Egg carton', draw(n, holder) {
      const o = svgObject(holder, KMArt.eggCarton(), 640, 300, 'egg-carton', 'an egg carton with two rows of six cups');
      return { ...o, items: () => [...o.box.querySelectorAll('.cup[data-row="0"]')] };
    } },
    calendar: { id: 'calendar', label: 'Calendar', draw(n, holder) {
      const o = svgObject(holder, KMArt.calendarWeek(), 720, 500, 'calendar-week', 'a month on a calendar, with one week lit');
      return { ...o, items: () => [...o.box.querySelectorAll('.day')] };
    } },
    stopSign: { id: 'stopSign', label: 'Stop sign', draw(n, holder) {
      const o = svgObject(holder, KMArt.stopSign(), 400, 400, 'stop-sign', 'a stop sign with eight sides');
      return { ...o, items: () => [...o.box.querySelectorAll('.side')] };
    } },
    ticTacToe: { id: 'ticTacToe', label: 'Tic-tac-toe', draw(n, holder) {
      const o = svgObject(holder, KMArt.ticTacToe(), 360, 360, 'tic-tac-toe', 'a tic-tac-toe grid');
      return { ...o, items: () => [...o.box.querySelectorAll('.square')] };
    } },
  };
  KM.countObjects = objects;

  // --- n as five and some more: a group of five, the ten-frame, and pennies traded for a nickel ---
  // The five she pushed together: the five blocks closest to each other.
  function tightestFive(els) {
    const at = els.map(el => (r => ({ el, x: r.left + r.width / 2, y: r.top + r.height / 2 }))(el.getBoundingClientRect()));
    let best = null;
    at.forEach(a => {
      const near = at.slice().sort((p, q) => Math.hypot(p.x - a.x, p.y - a.y) - Math.hypot(q.x - a.x, q.y - a.y)).slice(0, 5);
      const cx = near.reduce((s, p) => s + p.x, 0) / 5, cy = near.reduce((s, p) => s + p.y, 0) / 5;
      const spread = near.reduce((s, p) => s + Math.hypot(p.x - cx, p.y - cy), 0);
      if (!best || spread < best.spread) best = { spread, els: near.map(p => p.el) };
    });
    return best ? best.els : [];
  }
  KM.tightestFive = tightestFive;

  KM.fiveMore = function fiveMore(n) {
    return {
      settings: [{ id: 'show', label: 'Show', choices: [['group', 'Group of five'], ['frame', 'Ten-frame'], ['pennies', 'Pennies']], value: 'group' }],
      actions: [{ id: 'trade', label: 'Trade' }],
      mount(stage, kit, { settings }) {
        TKSmall.install();
        const scene = KM.makeScene(stage, 'five-more');
        const area = KM.board(scene);
        const frameEl = KM.tenFrame();
        scene.append(frameEl);
        const cells = [...frameEl.querySelectorAll('.cell')];
        const coinRow = document.createElement('div');
        coinRow.className = 'coin-row';
        scene.append(coinRow);
        const check = KM.checkButton();
        const row = KM.buttonRow(scene, [check]);
        let show = settings.show || 'group';
        let coins = [];

        function layout() {
          const w = scene.clientWidth, h = scene.clientHeight - row.offsetHeight - 16;
          area.zones.mat = { x: 0, y: 0, w, h };
          const cell = Math.min(w * 0.94 / 10.4, h * 0.5, 110);
          frameEl.style.setProperty('--cell', cell + 'px');
          const fw = cell * 10.36, fh = cell * 1.24;
          KM.placeFrame(frameEl, { x: 0, y: (h - fh) / 2, w, h: fh });
          KM.fit(coinRow, { x: 0, y: 0, w, h });
          layoutCoins(w, h);
          area.relayout();
        }
        // Pennies in rows of five, so five and some more is easy to see. After a trade the nickel sits at the
        // left of the row, a gap, then the pennies left over. Rows are far enough apart for Check's labels.
        function layoutCoins(w, h) {
          const nickels = coins.filter(c => c.kind === 'nickel'), pennies = coins.filter(c => c.kind === 'penny' && !c.away);
          const lines = [];
          for (let i = 0; i < pennies.length; i += 5) lines.push(pennies.slice(i, i + 5));
          if (nickels.length) {
            if (lines.length) lines[0] = [...nickels, null, ...lines[0]];
            else lines.push(nickels);
          }
          const longest = Math.max(...lines.map(line => line.length), 1);
          const coin = Math.min(w / (longest * 1.3 + 0.8), h / (lines.length * 1.9 + 0.6), 100);
          const top = (h - lines.length * coin * 1.9) / 2 + coin * 0.2;
          lines.forEach((line, r) => line.forEach((c, i) => {
            if (!c) return;
            const size = c.kind === 'nickel' ? coin * 1.18 : coin;
            Object.assign(c.el.style, { width: size + 'px', height: size + 'px',
              left: w / 2 + (i - (line.length - 1) / 2) * coin * 1.3 - size / 2 + 'px', top: top + r * coin * 1.9 + (coin - size) / 2 + 'px' });
          }));
        }
        function build() {
          KM.clearReveal(scene);
          area.clear();
          cells.forEach(cell => cell.replaceChildren());
          coinRow.replaceChildren();
          coins = [];
          scene.dataset.show = show;
          frameEl.hidden = show !== 'frame';
          coinRow.hidden = show !== 'pennies';
          if (show === 'group') {
            const m = area.zones.mat || { w: scene.clientWidth, h: scene.clientHeight };
            const spots = KM.scatter(n, m.w, m.h, Math.min(m.w, m.h) * 0.14, KM.seeded(n * 5 + 1), Math.min(m.w, m.h) * 0.2);
            spots.forEach(({ fx, fy }) => {
              const piece = { el: KM.block('maple'), kind: 'block', zone: 'mat', fx, fy,
                size: () => (s => ({ w: s, h: s }))(Math.max(40, Math.min(86, Math.min(area.zones.mat.w, area.zones.mat.h) * 0.13))) };
              area.add(piece);
              KM.draggable(piece, scene, kit, {
                drop(p, point) {
                  if (point) {
                    const { fx: x, fy: y } = area.fraction(point, 'mat', p);
                    area.place(p, 'mat', x, y);
                    kit.sound.tap();
                    kit.log({ event: 'moved' });
                  } else area.relayout();
                },
              });
            });
          } else if (show === 'pennies') {
            coins = Array.from({ length: n }, () => ({ kind: 'penny', el: KM.svgPiece(TKSmall.penny(), 'penny', 'coin penny') }));
            coins.forEach(c => coinRow.append(c.el));
          }
          layout();
          kit.log({ event: 'show', show });
        }
        // Trade five pennies for a nickel. The coins slide to their new places, so Check waits for them.
        let tradedAt = -1e9;
        function trade() {
          if (show !== 'pennies') { show = 'pennies'; build(); }
          const pennies = coins.filter(c => c.kind === 'penny' && !c.away);
          if (pennies.length < 5) return;
          pennies.slice(0, 5).forEach(c => { c.away = true; c.el.remove(); });
          tradedAt = performance.now();
          const nickel = { kind: 'nickel', el: KM.svgPiece(TKCoins.nickel(), 'nickel', 'coin nickel') };
          coins.unshift(nickel);
          coinRow.append(nickel.el);
          KM.clearReveal(scene);
          layout();
          kit.sound.tap();
          kit.log({ event: 'trade', nickels: coins.filter(c => c.kind === 'nickel').length });
        }
        frameEl.addEventListener('click', event => {
          kit.sound.unlock();
          KM.clearReveal(scene);
          const filled = cells.filter(cell => cell.firstChild).length;
          if (event.target.closest('.block')) {
            if (filled) cells[filled - 1].replaceChildren();
          } else if (filled < 10) cells[filled].append(KM.block('maple'));
          kit.sound.tap();
          kit.log({ event: 'frame', filled: cells.filter(cell => cell.firstChild).length });
        });
        check.addEventListener('click', () => {
          kit.sound.unlock();
          let groups = [];
          if (show === 'group') {
            const all = area.pieces.map(p => p.el);
            const five = tightestFive(all);
            const rest = all.filter(el => !five.includes(el));
            groups = [{ els: five, n: 5, tone: 0 }];
            if (rest.length === 5) groups.push({ els: tightestFive(rest), n: 5, tone: 1 });
            else if (rest.length) groups.push({ els: rest, n: rest.length, tone: 1 });
          } else if (show === 'frame') {
            const blocks = cells.map(cell => cell.firstChild).filter(Boolean);
            if (blocks.length) groups.push({ els: blocks.slice(0, 5), n: Math.min(5, blocks.length), tone: 0 });
            if (blocks.length > 5) groups.push({ els: blocks.slice(5), n: blocks.length - 5, tone: 1 });
          } else {
            const nickels = coins.filter(c => c.kind === 'nickel'), pennies = coins.filter(c => c.kind === 'penny' && !c.away);
            nickels.forEach((c, i) => groups.push({ els: [c.el], n: 5, label: '5¢', tone: i }));
            // Pennies not yet traded: each five in a ring of its own, then the rest.
            for (let i = 0; i < pennies.length; i += 5) {
              const part = pennies.slice(i, i + 5);
              groups.push({ els: part.map(c => c.el), n: part.length, label: `${part.length}¢`, tone: (nickels.length + i / 5) % 2 });
            }
          }
          const wait = show === 'pennies' ? Math.max(0, tradedAt + 400 - performance.now()) : 0;
          setTimeout(() => KM.reveal(scene, groups, kit), wait);
          kit.sound.tap();
        });
        const observer = KM.watchSize(scene, layout);
        build();
        return {
          setAmount() {},
          again: build,
          action(id) { if (id === 'trade') trade(); },
          setting(id, value) { if (id === 'show') { show = value; build(); } },
          destroy() { observer.disconnect(); scene.remove(); },
          get coins() { return coins; },
        };
      },
    };
  };

  // --- The quick look on the whole ten-frame (3.3a) ---
  KM.tenFlash = function tenFlash(n, holder) {
    const frame = KM.tenFrame();
    holder.append(frame);
    const w = holder.clientWidth, h = holder.clientHeight;
    const cell = Math.min(w / 10.6, h * 0.6);
    frame.style.setProperty('--cell', cell + 'px');
    const fw = cell * 10.36, fh = cell * 1.24;
    KM.placeFrame(frame, { x: 0, y: (h - fh) / 2, w, h: fh });
    const els = [...frame.querySelectorAll('.cell')].slice(0, n).map(cell => {
      const block = KM.block('maple', 'block');
      cell.append(block);
      return block;
    });
    return () => [n ? { els, n } : { els: [frame], n: 0 }];
  };
  const flashPart = (draw, sequence, min, max) => ({
    amounts: { label: 'Blocks', min, max, sequence },
    settings: [KM.peekSetting],
    actions: [{ id: 'peek', label: 'Peek' }],
    mount: (stage, kit, { settings }) => KM.flash(stage, kit, { settings, draw, className: 'flash wide-flash' }),
  });
  R['3.1a'] = flashPart(KM.fiveFrame, KM.guideOrder(3, [0, 1, 2, 4, 5], 31), 0, 5);
  R['3.3a'] = flashPart(KM.tenFlash, KM.guideOrder(5, [0, 1, 2, 3, 4, 6, 7], 33), 0, 7);

  // --- Count to 6, 7, 8 and 9 ---
  R['3.1b'] = KM.countTo(6, objects.eggCarton);
  R['3.2b'] = KM.countTo(7, objects.calendar);
  R['3.3b'] = KM.countTo(8, objects.stopSign);
  R['3.4b'] = KM.countTo(9, objects.ticTacToe);

  // --- 6, 7, 8 and 9 as five and some more ---
  R['3.1c'] = KM.fiveMore(6);
  R['3.2c'] = KM.fiveMore(7);
  R['3.3c'] = KM.fiveMore(8);
  R['3.4c'] = KM.fiveMore(9);

  // --- 3.4a Read Numbers: a number writes itself on paper; Check shows it on the ten-frame ---
  R['3.4a'] = {
    amounts: { label: 'Number', min: 0, max: 8, sequence: KM.guideOrder(6, [0, 1, 2, 3, 4, 5, 7, 8], 34) },
    actions: [{ id: 'write', label: 'Write' }],
    mount(stage, kit) {
      const scene = KM.makeScene(stage, 'read-numbers');
      const sheet = document.createElement('div');
      sheet.className = 'note-paper';
      sheet.innerHTML = '<svg viewBox="0 0 200 160"><g class="written-number"></g></svg>';
      scene.append(sheet);
      const frameEl = KM.tenFrame('read-frame');
      scene.append(frameEl);
      const check = KM.checkButton();
      const row = KM.buttonRow(scene, [check]);
      let n = 6;
      let writing = null;
      function layout() {
        const w = scene.clientWidth, h = scene.clientHeight - row.offsetHeight - 16;
        const cell = Math.min(w * 0.94 / 10.4, h * 0.14, 80);
        frameEl.style.setProperty('--cell', cell + 'px');
        const fw = cell * 10.36, fh = cell * 1.24;
        // Room under the frame for Check's number.
        const badge = Math.min(64, fh * 1.1);
        const sheetH = Math.min(h - fh - badge - 24, w * 0.6), sheetW = sheetH * 1.25;
        KM.fit(sheet, { x: (w - sheetW) / 2, y: 0, w: sheetW, h: sheetH });
        KM.placeFrame(frameEl, { x: 0, y: sheetH + 14, w, h: fh });
      }
      function build(value) {
        n = value ?? 6;
        KM.clearReveal(scene);
        sheet.querySelector('.written-number').replaceChildren();
        frameEl.querySelectorAll('.cell').forEach(cell => cell.replaceChildren());
        frameEl.classList.remove('shown');
        sheet.setAttribute('aria-label', 'a blank sheet of paper');
        writing = null;
        kit.log({ event: 'number', n });
      }
      async function write() {
        if (writing) return;
        writing = KMTrace.writeInto(sheet.querySelector('.written-number'), n, { x: 40, y: 10, w: 120, h: 140 }, kit);
        sheet.setAttribute('aria-label', `the number ${n}`);
        await writing;
      }
      check.addEventListener('click', () => {
        kit.sound.unlock();
        const cells = [...frameEl.querySelectorAll('.cell')];
        cells.forEach(cell => cell.replaceChildren());
        const blocks = cells.slice(0, n).map(cell => { const b = KM.block('maple'); cell.append(b); return b; });
        frameEl.classList.add('shown');
        KM.reveal(scene, [n ? { els: blocks, n } : { els: [frameEl], n: 0 }], kit);
        kit.sound.tap();
      });
      const observer = KM.watchSize(scene, layout);
      layout();
      build(6);
      return {
        setAmount: build,
        again() { build(n); },
        action(id) { if (id === 'write') write(); },
        destroy() { observer.disconnect(); scene.remove(); },
      };
    },
  };

  // --- Workbook pages 9 to 12 ---
  R['3.1d'] = KMPage.definition(9, '3.1');
  R['3.2d'] = KMPage.definition(10, '3.2');
  R['3.3d'] = KMPage.definition(11, '3.3');
  R['3.4d'] = KMPage.definition(12, '3.4');

  R['3.2a'] = { icon: 'fingers' };
})();

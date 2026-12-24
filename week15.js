/* Week 15: Addition. Adding without numbers (15.1b), two groups and how many in all (15.1c), the plus sign
   on a card the adult writes (15.2b) and stories acted out with toys and cards (15.2c), the equals sign and
   fingers (15.3b, 15.4b), and a restaurant counter of pattern-block crackers (15.4c). Pages 57 to 60.
   Signs appear only once the book has taught them: + from 15.2, = from 15.3. */
(() => {
  const R = KM.registry;
  const A = KMArtU5;
  const pair = v => [Math.floor(v / 100), v % 100];

  // 15.1a Play Simon Says: a direction card with the Left/Right Sign.
  R['15.1a'] = { icon: 'sign' };

  // 15.1b Add without Numbers: six everyday scenes, chosen under Show.
  R['15.1b'] = {
    settings: [{ id: 'show', label: 'Show', choices: [['pencils', 'Pencils'], ['water', 'Water'], ['books', 'Books'], ['tower', 'Tower'], ['clay', 'Clay'], ['crackers', 'Crackers']], value: 'pencils' }],
    mount(stage, kit, { settings }) { TKToys.install(); return KM.addScenes(stage, kit, { scene: settings.show || 'pencils' }); },
  };

  // --- A table: the mat, the supply beside or below it, and (from 15.2) the card row and her card tray ---
  // Returns boxes in scene pixels for { mat, supply, row, tray } given what the part shows.
  function tableBoxes(w, h, { row = false, tray = false, supplyShare = 0.3, top = 0 } = {}) {
    const wide = w / h > 1.6, small = w < 520;
    const trayH = tray ? (small ? Math.max(60, Math.min(h * 0.17, 84)) : Math.max(56, Math.min(h * 0.17, 120))) : 0;
    const rowH = row ? Math.max(small ? 56 : 70, Math.min(h * 0.2, 150)) : 0;
    const playH = h - top - trayH - rowH - (tray ? 8 : 0) - (row ? 6 : 0);
    const out = {};
    const sH = supplyShare < 0.05 ? -8 : Math.max(60, playH * Math.min(0.34, supplyShare + 0.04));
    if (wide) {
      out.mat = { x: 0, y: top, w: w * (1 - supplyShare) - 10, h: playH };
      out.supply = { x: w * (1 - supplyShare), y: top + playH * 0.08, w: w * supplyShare, h: playH * 0.84 };
    } else if (supplyShare >= 0.05 && playH - sH - 8 < 120) {
      // A short, narrow stage (a phone): the supply is a column at the right, beside the mat and the card row.
      const colW = Math.max(64, w * 0.22);
      out.mat = { x: 0, y: top, w: w - colW - 8, h: playH };
      out.supply = { x: w - colW, y: top, w: colW, h: playH + (row ? rowH + 6 : 0) };
      if (row) out.row = { x: 0, y: top + playH + 6, w: w - colW - 8, h: rowH };
    } else {
      out.mat = { x: 0, y: top, w, h: playH - sH - 8 };
      out.supply = { x: w * 0.04, y: top + playH - sH, w: w * 0.92, h: sH };
    }
    if (row && !out.row) out.row = { x: 0, y: top + playH + 6, w, h: rowH };
    if (tray) out.tray = { x: Math.max(0, (w - Math.min(w, 900)) / 2), y: h - trayH, w: Math.min(w, 900), h: trayH };
    return out;
  }
  KM.tableBoxes = tableBoxes;

  // 15.1c Add with Numbers: maple blocks only; the adult's group on the left, hers on the right.
  R['15.1c'] = {
    amounts: { label: 'Groups', pair: { a: [0, 5], b: [0, 5], join: 'and' }, sequence: [203, 401, 303, 502, 400] },
    mount(stage, kit) {
      const scene = KM.makeScene(stage, 'join-table one-color');
      const check = KM.checkButton();
      const row = KM.buttonRow(scene, [check]);
      const mat = KM.surface(scene, 'join-mat');
      const j = KM.joinGroups(scene, kit, { supply: { maple: 10 }, side: 1, fixed: true });
      let a = 2;
      function layout() {
        const w = scene.clientWidth, h = scene.clientHeight - row.offsetHeight - 14;
        const b = tableBoxes(w, h, { supplyShare: 0.26 });
        KM.fit(mat, b.mat);
        j.place({ mat: b.mat, tray: b.supply });
      }
      function build(v) { [a] = pair(v ?? 203); j.set([a, 0]); kit.log({ event: 'first-group', n: a }); }
      check.addEventListener('click', () => { kit.sound.unlock(); j.check({ numbers: false }); });
      const observer = KM.watchSize(scene, layout);
      layout();
      build(203);
      return { setAmount: build, again() { build(a * 100); }, destroy() { observer.disconnect(); scene.remove(); }, j };
    },
  };

  R['15.1d'] = KMPage.definition(57, '15.1');

  // --- The five wooden animals: dog, bear, pig, cat, elephant ---
  const animals = () => A.ANIMALS.map(name => ({ id: name, label: `wooden ${name}`, html: A.woodAnimal(name) }));

  // 15.2a Ordinal Numbers: the animals in a line; Check lights them one at a time from the left.
  R['15.2a'] = {
    actions: [{ id: 'mix', label: 'Mix up' }],
    mount(stage, kit) {
      TKToys.install();
      KMArtU3.install?.();
      const line = KM.toyLine(stage, kit, { check: 'light', seed: 152, toys: animals(), className: 'animal-line' });
      return line;
    },
  };

  // 15.2b Introduce Plus Sign: Write writes + on a blank card; three toys, then two more; then the cards.
  R['15.2b'] = {
    rounds: true,
    actions: [{ id: 'write', label: 'Write' }],
    mount(stage, kit) {
      TKToys.install();
      KMArtU3.install?.();
      const scene = KM.makeScene(stage, 'join-table plus-sign');
      const check = KM.checkButton();
      const row = KM.buttonRow(scene, [check]);
      const mat = KM.surface(scene, 'join-mat');
      const j = KM.joinGroups(scene, kit, { supply: animals(), fixed: true, scale: 1.25, tray: false });
      const eq = KM.equationRow(scene, kit, { slots: ['n', '+', 'n'], tray: false });
      const blank = KM.blankSignCard(kit);
      scene.append(blank.el);
      let step = 0, written = false, writing = null;
      let boxes = null;
      function layout() {
        const w = scene.clientWidth, h = scene.clientHeight - row.offsetHeight - 14;
        // The blank card waits at the right end of the card row, where the plus card will go.
        boxes = tableBoxes(w, h, { row: true, supplyShare: 0.001 });
        const cardH = Math.max(46, Math.min(boxes.row.h * 0.7, 100)), cw = cardH * 150 / 110;
        boxes.row = { ...boxes.row, w: boxes.row.w - cw - 12 };
        KM.fit(mat, boxes.mat);
        j.place({ mat: boxes.mat, tray: { x: 0, y: 0, w: 0, h: 0 } });
        eq.place(boxes.row);
        KM.fit(blank.el, { x: w - cw - 4, y: boxes.row.y + (boxes.row.h - cardH) / 2, w: cw, h: cardH });
        blank.el.hidden = step >= 2;
      }
      function show(k) {
        step = k;
        KM.clearReveal(scene);
        j.set(k >= 1 ? [3, 2] : [3, 0]);
        eq.reset();
        if (k >= 2) {
          const b = blank.el.getBoundingClientRect(), s = scene.getBoundingClientRect();
          written = true;
          eq.slideIn([3, '+', 2], { x: b.left - s.left + b.width / 2, y: b.top - s.top + b.height / 2 });
        }
        layout();
        kit.log({ event: 'plus-step', step: k });
      }
      check.addEventListener('click', () => { kit.sound.unlock(); j.check({ numbers: false }); });
      const observer = KM.watchSize(scene, layout);
      layout();
      show(0);
      return {
        setAmount() {},
        action(id) {
          if (id !== 'write' || writing) return;
          writing = blank.write('+').then(() => { written = true; writing = null; kit.log({ event: 'sign-written', sign: '+' }); });
        },
        nextRound() { if (step < 2) show(step + 1); },
        again() { show(0); },
        destroy() { observer.disconnect(); scene.remove(); },
        get step() { return step; }, get written() { return written; }, j, eq, blank,
      };
    },
  };

  // 15.2c Act Out Word Problems: toys from the shelf, then the cards under them.
  R['15.2c'] = {
    amounts: { label: 'Story', pair: { a: [0, 5], b: [0, 5], sum: 5, join: 'and' }, sequence: [103, 102, 401, 400] },
    mount(stage, kit) {
      TKToys.install();
      KMArtU3.install?.();
      const scene = KM.makeScene(stage, 'join-table act-out');
      const check = KM.checkButton();
      const row = KM.buttonRow(scene, [check]);
      const mat = KM.surface(scene, 'join-mat');
      const j = KM.joinGroups(scene, kit, { supply: animals(), scale: 1.15 });
      const eq = KM.equationRow(scene, kit, { slots: ['n', '+', 'n'], signs: ['+'] });
      let story = 103;
      function layout() {
        const w = scene.clientWidth, h = scene.clientHeight - row.offsetHeight - 14;
        const b = tableBoxes(w, h, { row: true, tray: true, supplyShare: 0.24 });
        KM.fit(mat, b.mat);
        j.place({ mat: b.mat, tray: b.supply });
        eq.place(b.row, b.tray);
      }
      function build(v) { story = v ?? 103; j.clear(); eq.reset(); layout(); kit.log({ event: 'story', story: pair(story) }); }
      check.addEventListener('click', () => {
        kit.sound.unlock();
        const [x, y] = pair(story);
        j.check({ numbers: true });
        eq.check([x, '+', y]);
      });
      const observer = KM.watchSize(scene, layout);
      layout();
      build(103);
      return { setAmount: build, again() { build(story); }, destroy() { observer.disconnect(); scene.remove(); }, j, eq };
    },
  };

  R['15.2d'] = KMPage.definition(58, '15.2');

  // 15.3a Equal Tallies and Fingers: as 14.2a, with this week's tallies.
  R['15.3a'] = { ...R['14.2a'], amounts: { label: 'Tallies', min: 1, max: 10, sequence: [6, 10, 7, 9, 8] } };

  // --- 15.3b and 15.4b: the card row, and drawn hands that show the two numbers and come together ---
  function fingersRow(stage, kit, { start, write = false, tray = true }) {
    KMArt.install();
    const scene = KM.makeScene(stage, 'join-table equals-sign');
    const check = KM.checkButton();
    const row = KM.buttonRow(scene, [check]);
    const mat = KM.surface(scene, 'join-mat eq-mat');
    let signs = write ? ['+'] : ['+', '='];
    let eq = KM.equationRow(scene, kit, { slots: ['n', '+', 'n', '=', 'n'], signs: tray ? signs : [], tray });
    const blank = write ? KM.blankSignCard(kit) : null;
    if (blank) { blank.el.classList.add('in-slot'); scene.append(blank.el); }
    let problem = start, written = !write, writing = null, boxes = null;
    const hands = document.createElement('div');
    hands.className = 'eq-hands';
    hands.setAttribute('aria-hidden', 'true');
    function layout() {
      const w = scene.clientWidth, h = scene.clientHeight - row.offsetHeight - 14;
      const trayH = tray ? Math.max(56, Math.min(h * 0.17, 120)) : 0;
      const rowH = Math.max(80, Math.min(h * 0.3, 170));
      const top = Math.max(20, (h - trayH - rowH) * 0.62);
      boxes = { mat: { x: 0, y: 0, w, h: h - trayH - (tray ? 8 : 0) }, row: { x: w * 0.03, y: top, w: w * 0.94, h: rowH }, tray: tray ? { x: Math.max(0, (w - Math.min(w, 900)) / 2), y: h - trayH, w: Math.min(w, 900), h: trayH } : null };
      KM.fit(mat, boxes.mat);
      eq.place(boxes.row, boxes.tray);
      if (blank) {
        const sb = eq.slotBox(3);
        KM.fit(blank.el, { x: sb.x, y: sb.y + (sb.h - sb.w * 110 / 150) / 2, w: sb.w, h: sb.w * 110 / 150 });
        blank.el.hidden = written;
      }
    }
    function build(v) {
      problem = v ?? start;
      const [a, b] = pair(problem);
      KM.clearReveal(scene);
      eq.reset();
      const full = !tray;
      eq.set([a, '+', b, written ? '=' : null, full ? a + b : null], { fixed: true });
      layout();
      kit.log({ event: 'equation', a, b });
    }
    check.addEventListener('click', () => {
      kit.sound.unlock();
      const [a, b] = pair(problem);
      const layer = document.createElement('div');
      layer.className = 'reveal eq-key';
      KM.clearReveal(scene);
      if (tray) eq.check([a, '+', b, '=', a + b]);
      (scene.querySelector('.eq-key') || scene.appendChild(layer)).append(hands);
      // The hands start over the two numbers, then slide together over the last card.
      const s0 = eq.slotBox(0), s2 = eq.slotBox(2), s4 = eq.slotBox(4);
      const hw = Math.min(eq.cardW * 1.3, 120), hh = hw * 1.25;
      hands.innerHTML = [a, b].map((k, i) => `<div class="eq-hand${i ? '' : ' left'}" data-up="${k}"><svg viewBox="0 0 160 200">${i ? KMArt.hand(k) : `<g transform="translate(160 0) scale(-1 1)">${KMArt.hand(k)}</g>`}</svg></div>`).join('');
      const [left, right] = hands.children;
      const y = Math.max(0, s0.y - hh - 6);
      KM.fit(left, { x: s0.x + s0.w / 2 - hw / 2, y, w: hw, h: hh });
      KM.fit(right, { x: s2.x + s2.w / 2 - hw / 2, y, w: hw, h: hh });
      kit.sound.tap();
      setTimeout(() => {
        if (!hands.isConnected) return;
        hands.classList.add('together');
        const cx = Math.min(s4.x + s4.w / 2, scene.clientWidth - hw * 1.05);
        KM.fit(left, { x: cx - hw * 0.95, y, w: hw, h: hh });
        KM.fit(right, { x: cx - hw * 0.05, y, w: hw, h: hh });
        kit.log({ event: 'hands-together', a, b });
      }, 700 / kit.drawPace());
      kit.log({ event: 'eq-hands', a, b });
    });
    const observer = KM.watchSize(scene, layout);
    layout();
    build(start);
    return {
      setAmount: build,
      action(id) {
        if (id !== 'write' || !blank || writing || written) return;
        writing = blank.write('=').then(() => {
          written = true; writing = null;
          signs = ['+', '='];
          eq.destroy();
          eq = KM.equationRow(scene, kit, { slots: ['n', '+', 'n', '=', 'n'], signs });
          const [a, b] = pair(problem);
          eq.set([a, '+', b, '=', null], { fixed: true });
          layout();
          kit.log({ event: 'sign-written', sign: '=' });
        });
      },
      again() { build(problem); },
      destroy() { observer.disconnect(); scene.remove(); },
      get eq() { return eq; }, get written() { return written; },
    };
  }
  R['15.3b'] = {
    amounts: { label: 'Problem', pair: { a: [0, 5], b: [0, 5], join: '+' }, sequence: [102, 302, 101, 400, 303, 104] },
    actions: [{ id: 'write', label: 'Write' }],
    mount: (stage, kit) => fingersRow(stage, kit, { start: 102, write: true }),
  };
  R['15.3c'] = KMPage.definition(59, '15.3');

  R['15.4a'] = R['4.4b'];
  R['15.4b'] = { mount: (stage, kit) => fingersRow(stage, kit, { start: 402, tray: false }) };

  // 15.4c Create Equations: the restaurant counter.
  R['15.4c'] = {
    amounts: { label: 'Order', pair: { a: [0, 5], b: [0, 5], join: 'and' }, sequence: [403, 501, 305, 404] },
    mount(stage, kit) {
      const scene = KM.makeScene(stage, 'restaurant');
      const check = KM.checkButton();
      const row = KM.buttonRow(scene, [check]);
      const counter = KM.surface(scene, 'counter-top');
      const customer = KM.surface(scene, 'customer-place');
      const jars = ['triangle', 'square'].map(kind => {
        const el = document.createElement('div');
        el.className = 'cracker-jar';
        el.dataset.kind = kind;
        el.setAttribute('role', 'img');
        el.setAttribute('aria-label', `a jar of ${kind} crackers`);
        el.innerHTML = A.jar(kind);
        scene.append(el);
        el.addEventListener('pointerdown', event => takeOut(event, kind));
        return el;
      });
      const plate = document.createElement('div');
      plate.className = 'serving-plate piece';
      plate.setAttribute('role', 'img');
      plate.setAttribute('aria-label', 'plate');
      scene.append(plate);
      const eq = KM.equationRow(scene, kit, { slots: ['n', '+', 'n', '=', 'n'], signs: ['+', '='] });
      let order = 403, served = false, crackers = [], boxes = null, u = 30;
      function layout() {
        const w = scene.clientWidth, h = scene.clientHeight - row.offsetHeight - 14;
        const b = tableBoxes(w, h, { row: true, tray: true, supplyShare: 0.001 });
        const play = { x: 0, y: 0, w, h: b.row.y - 6 };
        boxes = b;
        const wide = play.w / play.h > 1.5;
        const jarH = Math.min(play.h * (wide ? 0.7 : 0.42), (wide ? play.w * 0.14 : play.w * 0.26) * 1.25);
        const jw = jarH / 1.25;
        KM.fit(counter, { x: play.x, y: play.y + play.h * 0.55, w: play.w, h: play.h * 0.45 });
        KM.fit(jars[0], { x: play.x + play.w * 0.02, y: play.y + play.h - jarH, w: jw, h: jarH });
        KM.fit(jars[1], { x: play.x + play.w * 0.04 + jw, y: play.y + play.h - jarH, w: jw, h: jarH });
        const pw = Math.min(play.w * (wide ? 0.32 : 0.4), play.h * 0.9), ph = pw * 0.62;
        // Crackers stay big enough to drag; with five on a row they overlap a little on the plate.
        u = Math.max(KM.least(26, 46), Math.min(pw / 5.5, 56));
        const home = { x: play.x + play.w * 0.06 + jw * 2 + (play.w * 0.6 - jw * 2 - pw) / 2 + play.w * 0.04, y: play.y + play.h - ph - 4, w: pw, h: ph };
        const there = { x: play.x + play.w - pw - 6, y: play.y + 4, w: pw, h: ph };
        KM.fit(customer, { ...there, x: there.x - 6, y: there.y - 4, w: pw + 12, h: ph + 8 });
        KM.fit(plate, served ? there : home);
        plate.dataset.at = served ? 'customer' : 'counter';
        placeCrackers();
        eq.place(b.row, b.tray);
      }
      function placeCrackers() {
        const pb = { x: parseFloat(plate.style.left), y: parseFloat(plate.style.top), w: parseFloat(plate.style.width), h: parseFloat(plate.style.height) };
        // Triangles on the plate's left half, squares on its right, each in up to three columns.
        ['triangle', 'square'].forEach((kind, side) => {
          const list = crackers.filter(c => c.kind === kind);
          const half = { x: pb.x + pb.w * (side ? 0.5 : 0.1), w: pb.w * 0.4, y: pb.y + pb.h * 0.14, h: pb.h * 0.72 };
          const cols = list.length <= 2 ? Math.max(1, list.length) : list.length <= 4 ? 2 : 3, rows = Math.max(1, Math.ceil(list.length / cols));
          const sx = Math.min(u * 1.08, (half.w - u) / Math.max(1, cols - 1)), sy = Math.min(u * 1.08, (half.h - u) / Math.max(1, rows - 1));
          const x0 = half.x + (half.w - (sx * (cols - 1) + u)) / 2, y0 = half.y + (half.h - (sy * (rows - 1) + u)) / 2;
          list.forEach((c, i) => KM.fit(c.el, { x: x0 + (i % cols) * sx, y: y0 + Math.floor(i / cols) * sy, w: u, h: u }));
        });
      }
      function makeCracker(kind) {
        const el = KM.svgPiece(A.cracker(kind, 40), `${kind} cracker`, 'cracker');
        el.dataset.kind = kind;
        scene.insertBefore(el, row);
        const c = { el, kind };
        KM.draggable(c, scene, kit, {
          drop: (piece, point) => {
            if (point && !inPlate(point)) { remove(piece); kit.log({ event: 'cracker-back', kind }); }
            placeCrackers();
          },
        });
        return c;
      }
      const pbox = () => plate.getBoundingClientRect();
      function inPlate(p) {
        const b = pbox(), s = scene.getBoundingClientRect();
        return p.x > b.left - s.left - u * 0.6 && p.x < b.right - s.left + u * 0.6 && p.y > b.top - s.top - u * 0.6 && p.y < b.bottom - s.top + u * 0.6;
      }
      function remove(c) { crackers = crackers.filter(x => x !== c); c.el.remove(); }
      // A drag out of a jar brings a new cracker; let go over the plate, it stays.
      function takeOut(event, kind) {
        if (served) return;
        event.preventDefault();
        kit.sound.unlock();
        KM.clearReveal(scene);
        const c = makeCracker(kind);
        const s = scene.getBoundingClientRect();
        KM.fit(c.el, { x: event.clientX - s.left - u / 2, y: event.clientY - s.top - u / 2, w: u, h: u });
        c.el.classList.add('dragging');
        const move = e => { if (e.pointerId === event.pointerId) { c.el.style.left = e.clientX - s.left - u / 2 + 'px'; c.el.style.top = e.clientY - s.top - u / 2 + 'px'; } };
        const up = e => {
          if (e.pointerId !== event.pointerId) return;
          window.removeEventListener('pointermove', move);
          window.removeEventListener('pointerup', up);
          c.el.classList.remove('dragging');
          const p = { x: e.clientX - s.left, y: e.clientY - s.top };
          if (inPlate(p)) { crackers.push(c); kit.sound.tap(); kit.log({ event: 'cracker-on-plate', kind, counts: counts() }); }
          else c.el.remove();
          placeCrackers();
        };
        window.addEventListener('pointermove', move);
        window.addEventListener('pointerup', up);
      }
      const counts = () => [crackers.filter(c => c.kind === 'triangle').length, crackers.filter(c => c.kind === 'square').length];
      // The plate slides over to the customer when she drags it there.
      plate.addEventListener('pointerdown', event => {
        if (event.target.closest('.cracker')) return;
        event.preventDefault();
        kit.sound.unlock();
        const start = { x: event.clientX, y: event.clientY };
        const up = e => {
          if (e.pointerId !== event.pointerId) return;
          window.removeEventListener('pointerup', up);
          const c = customer.getBoundingClientRect();
          const toward = Math.hypot(e.clientX - (c.left + c.width / 2), e.clientY - (c.top + c.height / 2)) < Math.hypot(start.x - (c.left + c.width / 2), start.y - (c.top + c.height / 2)) - 20;
          if (toward && !served) { served = true; scene.classList.add('served'); kit.sound.tap(); kit.log({ event: 'served', counts: counts() }); layout(); }
        };
        window.addEventListener('pointerup', up);
      });
      function build(v) {
        order = v ?? 403;
        crackers.splice(0).forEach(c => c.el.remove());
        served = false;
        scene.classList.remove('served');
        eq.reset();
        KM.clearReveal(scene);
        layout();
        kit.log({ event: 'order', order: pair(order) });
      }
      check.addEventListener('click', () => {
        kit.sound.unlock();
        const [t, s] = counts();
        const tri = crackers.filter(c => c.kind === 'triangle').map(c => c.el), sq = crackers.filter(c => c.kind === 'square').map(c => c.el);
        const groups = [];
        if (tri.length) groups.push({ els: tri, n: t, tone: 0 });
        if (sq.length) groups.push({ els: sq, n: s, tone: 1 });
        const layer = KM.reveal(scene, groups, kit);
        if (tri.length + sq.length) {
          const all = document.createElement('div');
          all.className = 'reveal-num join-total plate-total';
          all.textContent = t + s;
          const p = plate.getBoundingClientRect(), sb = scene.getBoundingClientRect();
          const z = Math.max(40, Math.min(60, u * 1.4));
          all.style.setProperty('--size', z + 'px');
          Object.assign(all.style, { left: p.left - sb.left - z - 8 + 'px', top: p.top - sb.top + p.height / 2 - z / 2 + 'px' });
          if (p.left - sb.left - z - 8 < 0) Object.assign(all.style, { left: p.left - sb.left + p.width / 2 - z / 2 + 'px', top: Math.max(0, p.top - sb.top - z - 10) + 'px' });
          layer.append(all);
        }
        const [a, b] = pair(order);
        const key = eq.check([a, '+', b, '=', a + b], { either: true });
        layer.dataset.key = key.join(' ');
        kit.log({ event: 'plate-check', counts: [t, s] });
      });
      const observer = KM.watchSize(scene, layout);
      layout();
      build(403);
      return {
        setAmount: build, again() { build(order); }, destroy() { observer.disconnect(); scene.remove(); },
        counts, eq, get served() { return served; },
        jarPoint(kind) { const b = jars[kind === 'square' ? 1 : 0].getBoundingClientRect(); return { x: b.left + b.width / 2, y: b.top + b.height * 0.6 }; },
        platePoint() { const b = plate.getBoundingClientRect(); return { x: b.left + b.width / 2, y: b.top + b.height / 2 }; },
        plateEdge() { const b = plate.getBoundingClientRect(); return { x: b.left + b.width * 0.08, y: b.top + b.height * 0.5 }; },
        customerPoint() { const b = customer.getBoundingClientRect(); return { x: b.left + b.width / 2, y: b.top + b.height / 2 }; },
      };
    },
  };
  R['15.4d'] = KMPage.definition(60, '15.4');
})();

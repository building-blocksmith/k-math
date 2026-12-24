/* Week 27 (Unit 9): numbers to 50. Xs on paper, supplies in TK Math's places, bags of ten (bags.js), the tally
   strip (tallystrip.js) and the 100 Chart. Workbook pages 105 to 108 are in pagesU9.js. */
(() => {
  const R = KM.registry;
  const { range, twentyAnd } = KM.u9;
  const wait = ms => new Promise(done => setTimeout(done, ms));
  const center = el => { const r = el.getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2 }; };
  const tensAnd = n => (n % 10 ? `${n - n % 10} and ${n % 10} make ${n}.` : `${n / 10 === 1 ? 'One ten makes' : `${['', '', 'Two', 'Three', 'Four', 'Five'][n / 10]} tens make`} ${n}.`);
  KM.u9.tensAnd = tensAnd;

  R['27.1a'] = R['20.3c'];

  // --- 27.1b: the chart to 50, or a sheet of paper for her Xs ---
  // KM.xPaper(stage, kit): a blank sheet; two strokes that cross make one X. Count with me lights her Xs in
  // the order she drew them, with the running number in the panel. paper.xs (how many), paper.clear().
  function crosses(a, b) {
    const seg = (p, q, r, s) => {
      const d = (q[0] - p[0]) * (s[1] - r[1]) - (q[1] - p[1]) * (s[0] - r[0]);
      if (!d) return false;
      const t = ((r[0] - p[0]) * (s[1] - r[1]) - (r[1] - p[1]) * (s[0] - r[0])) / d;
      const u = ((r[0] - p[0]) * (q[1] - p[1]) - (r[1] - p[1]) * (q[0] - p[0])) / d;
      return t >= 0 && t <= 1 && u >= 0 && u <= 1;
    };
    for (let i = 1; i < a.length; i += 1) for (let j = 1; j < b.length; j += 1) if (seg(a[i - 1], a[i], b[j - 1], b[j])) return true;
    return false;
  }
  KM.xPaper = function xPaper(stage, kit) {
    const scene = KM.makeScene(stage, 'x-paper');
    const sheet = document.createElement('div');
    sheet.className = 'x-sheet';
    scene.append(sheet);
    const svg = KMTrace.el('svg', { viewBox: '0 0 1000 700', class: 'x-svg', role: 'img', 'aria-label': 'a sheet of paper for Xs' }, sheet);
    KMTrace.el('rect', { x: 0, y: 0, width: 1000, height: 700, class: 'x-page' }, svg);
    const ink = KMTrace.el('g', { class: 'x-ink' }, svg);
    const count = KM.countButton();
    const row = KM.buttonRow(scene, [count]);
    let marks = [], current = null, path = null, run = 0;
    KMTrace.inkSurface(svg, kit, {
      start(p) { stopCount(); current = [p]; path = KMTrace.el('path', { d: KMTrace.inkPath(current), class: 'pencil' }, ink); return true; },
      move(points) { if (!current) return; current.push(...points); path.setAttribute('d', KMTrace.inkPath(current)); },
      end() {
        if (!current) return;
        const last = marks[marks.length - 1];
        if (last && last.strokes.length === 1 && crosses(last.strokes[0], current)) { last.strokes.push(current); last.g.append(path); }
        else { const g = KMTrace.el('g', { class: 'x-mark' }, ink); g.append(path); marks.push({ g, strokes: [current] }); }
        kit.log({ event: 'x-stroke', marks: marks.length, strokes: marks[marks.length - 1].strokes.length });
        current = null;
      },
      cancel() { path?.remove(); current = null; },
    });
    function stopCount() { run += 1; marks.forEach(m => m.g.classList.remove('lit', 'now')); scene.classList.remove('counting'); }
    async function countXs() {
      stopCount();
      const id = run;
      if (!marks.length) return;
      scene.classList.add('counting');
      kit.log({ event: 'count-start', count: marks.length });
      for (let i = 0; i < marks.length; i += 1) {
        if (id !== run) return;
        marks.forEach(m => m.g.classList.remove('now'));
        marks[i].g.classList.add('lit', 'now');
        kit.roundNote(String(i + 1));
        kit.sound.tap();
        kit.log({ event: 'lit', index: i });
        await wait(kit.pace());
      }
      if (id !== run) return;
      marks.forEach(m => m.g.classList.remove('now'));
      kit.roundNote(`Count with me: ${marks.length} ${marks.length === 1 ? 'X' : 'Xs'}.`);
      kit.log({ event: 'all-lit', count: marks.length });
      await wait(kit.pace() * 1.4);
      if (id !== run) return;
      stopCount();
    }
    count.addEventListener('click', () => { kit.sound.unlock(); countXs(); });
    function layout() {
      const W = scene.clientWidth, H = scene.clientHeight - row.offsetHeight - 14;
      if (!W || H <= 0) return;
      const w = Math.min(W, H * 10 / 7), h = w * 0.7;
      KM.fit(sheet, { x: (W - w) / 2, y: (H - h) / 2, w, h });
    }
    const observer = KM.watchSize(scene, layout);
    layout();
    return {
      scene, svg,
      get xs() { return marks.length; },
      clear() { stopCount(); marks = []; ink.replaceChildren(); kit.roundNote(''); },
      sheetPoint(fx, fy) { const p = new DOMPoint(fx * 1000, fy * 700).matrixTransform(svg.getScreenCTM()); return { x: p.x, y: p.y }; },
      destroy() { stopCount(); observer.disconnect(); scene.remove(); },
    };
  };
  // Two views: the chart, and another scene; returns the handle pieces both parts use.
  function chartOr(stage, kit, { className, counts, end, other }) {
    const holder = KM.makeScene(stage, `u9-views ${className}`.trim());
    const chart = KM.chartScene(holder, kit, { counts, end });
    const second = other(holder);
    const v = KM.u9.views({ chart: chart.scene, [second.view]: second.scene });
    return {
      holder, chart, second, v,
      show(id) { chart.chart.stop(); v.show(id); kit.roundNote(''); if (id === 'chart') chart.layout(); },
      destroy() { chart.destroy(); second.destroy(); holder.remove(); },
    };
  }

  R['27.1b'] = {
    settings: [{ id: 'show', label: 'Show', choices: [['chart', 'Chart'], ['paper', 'Paper']], value: 'chart', store: false }],
    mount(stage, kit) {
      let paper = null;
      const c = chartOr(stage, kit, { className: 'count-50', counts: ['one'], end: 50, other: h => { paper = KM.xPaper(h, kit); return { view: 'paper', scene: paper.scene, destroy: paper.destroy }; } });
      c.show('chart');
      return {
        setting(id, value) { if (id === 'show') c.show(value); },
        again() { c.chart.chart.reset(); paper.clear(); },
        destroy: c.destroy,
        chart: c.chart.chart, paper, get view() { return c.v.current; },
      };
    },
  };

  // --- 27.1c: TK Math's places, each with a big supply; count out 50 by 1s, then by 2s ---
  const T = KMArtU9.thing;
  const SUPPLY = {
    kitchen: { kind: 'pasta', noun: 'pieces of pasta', n: 70, label: 'a jar of pasta', make: i => KM.svgPiece(`<svg viewBox="0 0 100 100" aria-hidden="true"><g transform="rotate(${(i * 53) % 360} 50 50)">${T.pasta()}</g></svg>`, 'a piece of pasta', 'u9-thing') },
    livingRoom: { kind: 'blocks', noun: 'blocks', n: 64, label: 'a basket of blocks', make: () => KM.block('maple', 'block') },
    bedroom: { kind: 'crayon', noun: 'crayons', n: 66, label: 'a box of crayons', make: i => KM.svgPiece(`<svg viewBox="0 0 100 100" aria-hidden="true">${T.crayon(i)}</svg>`, 'a crayon', 'u9-thing') },
    park: { kind: 'button', noun: 'buttons', n: 72, label: 'a tin of buttons', make: i => KM.svgPiece(`<svg viewBox="0 0 100 100" aria-hidden="true">${T.button(i)}</svg>`, 'a button', 'u9-thing') },
    store: { kind: 'penny', noun: 'pennies', n: 80, label: 'a jar of pennies', make: () => KM.svgPiece(TKSmall.penny(), 'a penny', 'u9-thing u9-penny') },
  };
  const SURFACE = { kitchen: 'counter', livingRoom: 'rug', bedroom: 'quilt', park: 'blanket', store: 'counter' };
  const ORDER_271 = ['kitchen', 'bedroom', 'livingRoom'];
  R['27.1c'] = {
    rounds: true,
    settings: [{ id: 'place', label: 'Place', choices: TKRooms.places.map(p => [p.id, p.name]), value: 'kitchen', store: false }],
    mount(stage, kit) {
      TKSmall.install?.();
      const holder = KM.makeScene(stage, 'supply-hunt');
      // The first place she opens is counted by 1s; every place after it by 2s.
      let pile = null, place = 'kitchen', round = 0, want = 50, opened = 0;
      function open(id, fresh = true) {
        place = id;
        if (fresh) opened += 1;
        round = opened > 1 ? 1 : 0;
        pile?.destroy();
        const s = SUPPLY[id];
        pile = KM.countPile(holder, kit, {
          className: `supply-${id}`, surface: SURFACE[id], noun: s.noun, make: s.make, counts: ['one', 'two'], pair: round > 0,
          source: { html: KMArtU9.containers[s.kind](), label: s.label },
        });
        pile.deal(s.n, { spilled: false });
        note();
        kit.log({ event: 'place', place: id, round });
      }
      function note() {
        const name = TKRooms.places.find(p => p.id === place).name;
        kit.roundNote(`${name}: count out ${want} ${SUPPLY[place].noun}${round > 0 ? ' by 2s' : ''}.`);
      }
      open(ORDER_271[0]);
      return {
        setting(id, value) { if (id === 'place' && value !== place) open(value); },
        setAmount(n) { want = n; note(); },
        nextRound() { const next = ORDER_271[(ORDER_271.indexOf(place) + 1) % ORDER_271.length]; K.setSetting('place', next); if (place !== next) open(next); },
        again() { open(place, false); },
        destroy() { pile?.destroy(); holder.remove(); },
        get pile() { return pile; }, get place() { return place; }, get round() { return round; },
      };
    },
  };

  R['27.1d'] = KMPage.definition(105, '27.1');

  R['27.2a'] = { rounds: true, mount: (stage, kit) => KM.subtractionWar(stage, kit, { most: 10, helpers: 2, seed: 272 }) };

  // --- 27.2b: the chart (to 50 by 1s and 2s), or a pile of blocks and five bags that zip shut at ten ---
  R['27.2b'] = {
    settings: [{ id: 'show', label: 'Show', choices: [['chart', 'Chart'], ['bags', 'Bags']], value: 'chart', store: false }],
    actions: [{ id: 'write', label: 'Write' }],
    mount(stage, kit) {
      const countOne = KM.countButton(), tens = KM.countByButton('ten');
      let fill = null, card = null, written = new Set();
      const c = chartOr(stage, kit, { className: 'tens-50', counts: ['one', 'two'], end: 50, other: h => {
        fill = KM.bagFill(h, kit, { pile: 60, buttons: [countOne, tens] });
        return { view: 'bags', scene: fill.scene, destroy: fill.destroy };
      } });
      const lit = () => fill.bags.filter(b => b.el.classList.contains('lit')).length;
      // The oversized card beside the bags: 10, 20 or 30 at once; 40 and 50 only once Write has written them.
      function showCard(k, write = false) {
        card?.remove();
        card = null;
        if (!k || (k > 3 && !written.has(k * 10) && !write)) return null;
        card = KM.bigCard(k * 10, write ? { write: kit } : {});
        card.classList.remove('movable');
        card.classList.add('bag-card');
        const b = fill.cardBox();
        const h = Math.min(b.h * 0.9, b.w * 0.6 / 2 * 1.35), w = h / 1.35 * 2;
        KM.fit(card, { x: b.x + (b.w - w) / 2, y: b.y + (b.h - h) / 2, w, h });
        fill.scene.append(card);
        return card;
      }
      KM.tapOn(fill.scene, '.zip-bag', el => {
        const i = +el.dataset.i, b = fill.bags[i];
        if (!b.full) return;
        // A tap on a bag ends any count still going.
        kit.countAlong.cancel?.();
        fill.scene.classList.remove('counting', 'all-lit');
        fill.scene.querySelectorAll('.bag-block.lit').forEach(x => x.classList.remove('lit', 'now'));
        KM.countTens.stop(fill.scene);
        // A tap lights the bags up to this one, as she points to one bag, then two, then three.
        const on = !(b.el.classList.contains('lit') && lit() === i + 1);
        fill.bags.forEach((x, k) => x.light(on ? k <= i && x.full : k < i && x.full));
        kit.sound.tap();
        showCard(lit());
        kit.roundNote(lit() ? `${lit() === 1 ? 'One bag' : `${lit()} bags`}: ${lit() * 10}.` : '');
        kit.log({ event: 'bags-lit', n: lit() });
      });
      countOne.addEventListener('click', () => {
        kit.sound.unlock();
        KM.countTens.stop(fill.scene);
        const bag = fill.last;
        const items = bag ? [...bag.el.querySelectorAll('.bag-block')] : [];
        if (items.length) kit.countAlong(fill.scene, items).then(done => { if (done) kit.roundNote(`Count with me: ${items.length} blocks in the bag.`); });
      });
      tens.addEventListener('click', () => { kit.sound.unlock(); KM.countTens(fill.scene, kit, fill.bags, total => kit.roundNote(`Count by 10s: ${total}.`)); });
      c.show('chart');
      return {
        setting(id, value) { if (id === 'show') c.show(value); },
        action(id) {
          if (id !== 'write') return;
          if (c.v.current !== 'bags') K.setSetting('show', 'bags');
          const k = Math.max(4, lit());
          written.add(k * 10);
          showCard(k, true);
          kit.log({ event: 'write', n: k * 10 });
        },
        again() { c.chart.chart.reset(); fill.reset(); showCard(0); written = new Set(); kit.roundNote(''); },
        destroy: c.destroy,
        chart: c.chart.chart, fill, get view() { return c.v.current; }, get card() { return card ? +card.dataset.n : null; },
      };
    },
  };

  // --- 27.2c: the shop; five full bags on her side, the order card on the counter ---
  R['27.2c'] = {
    rounds: true,
    amounts: { label: 'Order', values: [10, 20, 30, 40, 50], sequence: [20, 40, 10, 50, 30] },
    mount(stage, kit) {
      const check = KM.checkButton();
      const s = KM.u9.shopScene(stage, kit, { className: 'bag-shop', buttons: [check] });
      const scene = s.scene;
      const orderStrip = KM.surface(scene, 'tm-cards order-cards');
      const order = KM.orderCards(orderStrip);
      const bags = range(0, 4).map(i => { const b = KM.bag(); b.set(10); b.el.dataset.i = i; scene.append(b.el); return { ...b, i, where: 'hers' }; });
      let n = 20, geo = null;
      function layout() {
        const W = scene.clientWidth, H = scene.clientHeight - s.row.offsetHeight - 14;
        if (!W || H <= 0) return;
        const shelfH = Math.min(H * 0.12, 90), counterH = Math.max(100, Math.min(H * 0.3, 220));
        KM.fit(s.shelf, { x: 0, y: 0, w: W, h: shelfH });
        const cb = { x: 0, y: shelfH + 4, w: W, h: counterH };
        KM.fit(s.counter, cb);
        const cardBox = { x: W * 0.68, y: cb.y + cb.h * 0.06, w: W * 0.3, h: cb.h * 0.6 };
        KM.fit(orderStrip, cardBox);
        order.place({ x: 0, y: 0, w: cardBox.w, h: cardBox.h });
        const phone = Math.min(innerWidth, innerHeight) < 500;
        const size = Math.max(phone ? 44 : 64, Math.min(140, W * 0.62 / 5.6, cb.h * 0.56, (H - cb.y - cb.h) * 0.6));
        geo = { cb, size, counter: { x: W * 0.04, y: cb.y + cb.h * 0.06, w: W * 0.62, h: cb.h * 0.6 }, hers: { x: 0, y: cb.y + cb.h + 10, w: W, h: H - cb.y - cb.h - 10 } };
        position();
      }
      function position() {
        if (!geo) return;
        const { size } = geo;
        ['counter', 'hers'].forEach(where => {
          const list = bags.filter(b => b.where === where);
          const z = geo[where], gap = size * 0.16;
          const x0 = z.x + (z.w - (list.length * size + (list.length - 1) * gap)) / 2;
          list.forEach((b, k) => KM.fit(b.el, { x: x0 + k * (size + gap), y: z.y + (z.h - size) / 2, w: size, h: size }));
        });
      }
      bags.forEach(b => {
        let start = null;
        KM.dragWith(b.el, scene, kit, {
          start() { KM.clearReveal(scene); KM.countTens.stop(scene); const sb = scene.getBoundingClientRect(), r = b.el.getBoundingClientRect(); start = { x: r.left - sb.left, y: r.top - sb.top }; b.el.style.zIndex = 60; },
          move({ dx, dy }) { b.el.style.left = start.x + dx + 'px'; b.el.style.top = start.y + dy + 'px'; },
          end(p, { moved, cancelled }) {
            b.el.style.zIndex = '';
            if (moved && !cancelled && p) {
              const onCounter = p.y < geo.cb.y + geo.cb.h;
              b.where = onCounter ? 'counter' : 'hers';
              kit.sound.tap();
              kit.log({ event: 'bag-move', where: b.where, counter: bags.filter(x => x.where === 'counter').length });
            }
            position();
          },
        });
      });
      function placeOrder(k) {
        n = k;
        KM.countTens.stop(scene);
        KM.clearReveal(scene);
        bags.forEach(b => { b.where = 'hers'; b.light(false); });
        position();
        order.show(k);
        kit.roundNote(`Order: ${k} chocolates.`);
        kit.log({ event: 'order', n: k });
      }
      check.addEventListener('click', () => {
        kit.sound.unlock();
        const on = bags.filter(b => b.where === 'counter');
        KM.countTens(scene, kit, on, total => kit.roundNote(`${on.length === 1 ? 'One bag' : `${on.length} bags`}: ${total}. The order: ${n}.`));
      });
      const observer = KM.watchSize(scene, layout);
      layout();
      return {
        setAmount: placeOrder,
        again() { placeOrder(n); },
        destroy() { KM.countTens.stop(scene); observer.disconnect(); scene.remove(); },
        bags, order, counterPoint: () => { const z = geo.counter; const b = scene.getBoundingClientRect(); return { x: b.left + z.x + z.w * 0.3, y: b.top + z.y + z.h / 2 }; },
        bagPoint(where, k = 0) { const b = bags.filter(x => x.where === where)[k]; return b ? center(b.el) : null; },
        onCounter: () => bags.filter(b => b.where === 'counter').length,
      };
    },
  };

  R['27.2d'] = KMPage.definition(106, '27.2');

  // --- 27.3a: two bags and some loose blocks; she overlaps the cards to show how many ---
  const ALL_BIGS = [10, 20, 30, 40, 50];
  R['27.3a'] = {
    amounts: { label: 'Loose', values: range(0, 9), sequence: [4, 7, 1, 5] },
    mount(stage, kit) {
      const check = KM.checkButton();
      const scene = KM.makeScene(stage, 'bags-loose');
      const mat = KM.surface(scene, 'mini-mat bl-mat');
      const strip = KM.surface(scene, 'tm-cards');
      strip.removeAttribute('aria-hidden');
      const drawer = KM.tensDrawer(strip, kit, { bigs: ALL_BIGS, fixed: false, onChange: () => KM.clearReveal(scene) });
      const row = KM.buttonRow(scene, [check]);
      let group = null, loose = 4, matBox = null;
      function layout() {
        const W = scene.clientWidth, H = scene.clientHeight - row.offsetHeight - 14;
        if (!W || H <= 0) return;
        const cardsH = Math.max(110, Math.min(H * 0.42, 300));
        matBox = { x: 0, y: 0, w: W, h: H - cardsH - 12 };
        KM.fit(mat, matBox);
        KM.fit(strip, { x: 0, y: H - cardsH, w: W, h: cardsH });
        drawer.place({ x: 4, y: 0, w: W - 8, h: cardsH });
        draw();
      }
      function draw() {
        group?.remove();
        if (!matBox) return;
        group = KM.bagsAndLoose(scene, { bags: 2, loose, box: { x: matBox.x + 20, y: matBox.y + 16, w: matBox.w - 40, h: matBox.h - 32 } });
      }
      function set(k) { loose = k; KM.clearReveal(scene); drawer.reset(); draw(); kit.roundNote(''); }
      check.addEventListener('click', () => {
        kit.sound.unlock();
        const groups = [{ box: group.box('bags'), n: 20, tone: 0 }];
        if (loose) groups.push({ box: group.box('loose'), n: loose, tone: 1 });
        KM.reveal(scene, groups, kit);
        kit.roundNote(twentyAnd(20 + loose));
      });
      const observer = KM.watchSize(scene, layout);
      layout();
      return {
        setAmount: set,
        again() { set(loose); },
        destroy() { observer.disconnect(); scene.remove(); },
        drawer, get loose() { return loose; },
      };
    },
  };

  // --- 27.3b: the chart (by 10s), or the five oversized cards to put in order and the bags to name ---
  R['27.3b'] = {
    settings: [{ id: 'show', label: 'Show', choices: [['chart', 'Chart'], ['bags', 'Bags']], value: 'chart', store: false }],
    // No Bags picker, so the script keeps its room on a portrait iPad; Next round goes 3, 2, 5, 1, 4 bags.
    rounds: true,
    mount(stage, kit) {
      const BAGS = [3, 2, 5, 1, 4];
      let round = 0;
      const check = KM.checkButton(), tens = KM.countByButton('ten');
      let api = null;
      const c = chartOr(stage, kit, { className: 'tens-order', counts: ['ten'], end: 50, other: h => {
        const scene = KM.makeScene(h, 'big-order');
        const row = KM.buttonRow(scene, [check, tens]);
        const slots = KM.cardSlots(scene, kit, {
          onChange: () => KM.clearReveal(scene),
          onTap: card => { KM.clearReveal(scene); scene.querySelectorAll('.big-card.lit').forEach(e => e.classList.remove('lit')); card.el.classList.add('lit'); kit.sound.tap(); kit.log({ event: 'card-tap', n: card.n }); },
        });
        const z = { x: 0, y: 0, w: 10, h: 10 };
        range(0, 4).forEach(i => slots.slot(`row${i}`, { kind: 'spot', box: z, unit: { w: 5, h: 10 }, wide: true }));
        const order = KM.shuffle(ALL_BIGS.slice(), KM.seeded(273));
        const cards = order.map((n, i) => { slots.slot(`h${i}`, { kind: 'home', box: z, unit: { w: 5, h: 10 }, wide: true }); return slots.add(KM.bigCard(n), { n, kind: 'big', home: `h${i}`, wide: true }); });
        let group = null, k = 3, geo = null;
        function layout() {
          const W = scene.clientWidth, H = scene.clientHeight - row.offsetHeight - 14;
          if (!W || H <= 0) return;
          const cw = Math.min(W / 11.6, H / 1.35 / 3.4), ch = cw * 1.35, gap = cw * 0.3;
          const bagsH = H - 2 * ch - 3 * gap - 20;
          geo = { bags: { x: 0, y: 0, w: W, h: Math.max(60, bagsH) } };
          const rowW = 5 * 2 * cw + 4 * gap, x0 = (W - rowW) / 2;
          range(0, 4).forEach(i => slots.slot(`row${i}`, { kind: 'spot', box: { x: x0 + i * (2 * cw + gap), y: geo.bags.h + gap, w: 2 * cw, h: ch }, unit: { w: cw, h: ch }, wide: true }));
          // The homes scattered a little below the row, as cards set out on the table.
          const jitter = [0, 0.35, 0.1, 0.45, 0.2];
          cards.forEach((c2, i) => slots.slot(c2.home, { kind: 'home', box: { x: x0 + i * (2 * cw + gap), y: geo.bags.h + 2 * gap + ch + jitter[i] * gap, w: 2 * cw, h: ch }, unit: { w: cw, h: ch }, wide: true }));
          slots.layout();
          scene.querySelectorAll('.order-spot').forEach(e => e.remove());
          range(0, 4).forEach(i => { const b = slots.slots[`row${i}`].box; const d = document.createElement('div'); d.className = 'teen-spot order-spot'; KM.fit(d, { x: b.x - 3, y: b.y - 3, w: b.w + 6, h: b.h + 6 }); scene.append(d); });
          draw();
        }
        function draw() {
          group?.remove();
          if (!geo) return;
          group = KM.bagsAndLoose(scene, { bags: k, loose: 0, box: { x: 10, y: 6, w: geo.bags.w - 20, h: geo.bags.h - 12 } });
        }
        check.addEventListener('click', () => {
          kit.sound.unlock();
          const layer = KM.reveal(scene, [], kit);
          range(0, 4).forEach(i => {
            const b = slots.slots[`row${i}`].box;
            const f = document.createElement('div');
            f.className = 'teen-faint';
            f.textContent = (i + 1) * 10;
            Object.assign(f.style, { left: b.x + 'px', top: b.y + b.h + 2 + 'px', width: b.w + 'px', height: Math.max(20, b.h * 0.3) + 'px', fontSize: Math.max(16, b.h * 0.26) + 'px' });
            layer.append(f);
          });
        });
        tens.addEventListener('click', () => { kit.sound.unlock(); if (group) KM.countTens(scene, kit, group.bags, total => kit.roundNote(`Count by 10s: ${total}.`)); });
        const observer = KM.watchSize(scene, layout);
        layout();
        api = {
          slots, setBags(n) { k = n; KM.countTens.stop(scene); KM.clearReveal(scene); scene.querySelectorAll('.big-card.lit').forEach(e => e.classList.remove('lit')); draw(); },
          rowValues: () => range(0, 4).map(i => slots.value(`row${i}`)),
          cardPoint: n => center(slots.find('big', n).el), spotPoint: i => { const s0 = scene.getBoundingClientRect(), b = slots.slots[`row${i}`].box; return { x: s0.left + b.x + b.w / 2, y: s0.top + b.y + b.h / 2 }; },
          get bags() { return k; }, scene,
        };
        return { view: 'bags', scene, destroy() { KM.countTens.stop(scene); observer.disconnect(); scene.remove(); } };
      } });
      c.show('chart');
      return {
        setting(id, value) { if (id === 'show') c.show(value); },
        nextRound() { round = (round + 1) % BAGS.length; api.setBags(BAGS[round]); },
        again() { c.chart.chart.reset(); api.slots.homeAll(); api.setBags(api.bags); },
        destroy: c.destroy,
        chart: c.chart.chart, get api() { return api; }, get view() { return c.v.current; },
      };
    },
  };

  // --- 27.3c: bags and loose blocks with a spot under each for its card, the cards, and a small 100 Chart ---
  const SEQ_273 = [42, 35, 48, 39, 41, 34, 45, 40, 27];
  R['27.3c'] = {
    rounds: true,
    amounts: { label: 'Number', values: [...SEQ_273].sort((a, b) => a - b), sequence: SEQ_273 },
    mount(stage, kit) {
      const check = KM.checkButton();
      const scene = KM.makeScene(stage, 'read-50');
      const mat = KM.surface(scene, 'mini-mat r50-mat');
      const supply = KM.surface(scene, 'r50-supply');
      const drawer = KM.tensDrawer(scene, kit, { bigs: ALL_BIGS, fixed: false, ones: true, onChange: () => KM.clearReveal(scene) });
      const chart = KM.chart100(scene, kit, { hold: false, className: 'small-chart' });
      const row = KM.buttonRow(scene, [check]);
      let round = 0, n = 42, onMat = { bags: 4, loose: 2 }, group = null, stock = null, geo = null;
      const mode = () => (round < 5 ? 'bags' : 'chart');
      function layout() {
        const W = scene.clientWidth, H = scene.clientHeight - row.offsetHeight - 14;
        if (!W || H <= 0) return;
        const wide = W > H * 1.2;
        // On a phone side by side, the cards' tray runs under both the mat and the chart, so each card stays big enough to drag.
        const across = wide && Math.min(innerWidth, innerHeight) < 500;
        const acrossH = across ? Math.max(72, H * 0.24) : 0, topH = H - (across ? acrossH + 8 : 0);
        const left = wide ? { x: 0, y: 0, w: W * 0.64, h: topH } : { x: 0, y: 0, w: W, h: H * 0.68 };
        const chartBox = wide ? { x: left.w + 14, y: 0, w: W - left.w - 14, h: topH } : { x: 0, y: left.h + 10, w: W, h: H - left.h - 10 };
        chart.place(chartBox);
        const supplyH = mode() === 'chart' ? left.h * 0.2 : 0;
        const trayH = across ? -12 : left.h * 0.3;
        const spotH = Math.min(left.h * 0.2, 150);
        const matH = left.h - supplyH - trayH - 12;
        geo = { supply: { x: left.x, y: 0, w: left.w, h: supplyH }, mat: { x: left.x, y: supplyH, w: left.w, h: matH } };
        supply.hidden = !supplyH;
        KM.fit(supply, geo.supply);
        KM.fit(mat, geo.mat);
        const objH = matH - spotH - 16;
        geo.objects = { x: geo.mat.x + 16, y: geo.mat.y + 8, w: geo.mat.w - 32, h: objH };
        draw();
        // The spots sit under the bags and under the loose ones.
        const bb = group?.box('bags'), lb = group?.box('loose');
        const spotY = geo.mat.y + objH + 4;
        const build = bb ? { x: bb.x, y: spotY, w: bb.w, h: spotH } : { x: geo.mat.x + geo.mat.w * 0.1, y: spotY, w: geo.mat.w * 0.45, h: spotH };
        const ones = lb ? { x: lb.x - 10, y: spotY, w: lb.w + 20, h: spotH } : { x: geo.mat.x + geo.mat.w * 0.65, y: spotY, w: geo.mat.w * 0.25, h: spotH };
        const tray = across ? { x: 0, y: H - acrossH, w: W, h: acrossH } : { x: left.x, y: left.h - trayH, w: left.w, h: trayH };
        drawer.place({ x: 0, y: 0, w: W, h: H }, { tray, spots: { build, ones } });
      }
      function draw() {
        group?.remove();
        stock?.remove();
        if (!geo) return;
        group = KM.bagsAndLoose(scene, { bags: onMat.bags, loose: onMat.loose, box: geo.objects, size: Math.min(geo.objects.h * 0.9, geo.objects.w / 7.4), className: 'on-mat' });
        group.bags.forEach(b => { b.el.dataset.where = 'mat'; });
        group.loose.forEach(b => { b.dataset.where = 'mat'; });
        if (mode() === 'chart') {
          stock = KM.bagsAndLoose(scene, { bags: 5 - onMat.bags, loose: 10 - onMat.loose, box: { x: geo.supply.x + 8, y: geo.supply.y + 4, w: geo.supply.w - 16, h: geo.supply.h - 8 }, className: 'in-supply' });
          stock.bags.forEach(b => { b.el.dataset.where = 'supply'; });
          stock.loose.forEach(b => { b.dataset.where = 'supply'; });
        }
      }
      // In the chart rounds she builds the number: a tap moves a bag or a block between the supply and the mat.
      KM.tapOn(scene, '[data-where]', t => {
        if (mode() !== 'chart') return;
        kit.sound.unlock();
        KM.clearReveal(scene);
        const isBag = t.classList.contains('zip-bag'), from = t.dataset.where;
        const key = isBag ? 'bags' : 'loose';
        onMat[key] += from === 'supply' ? 1 : -1;
        kit.sound.tap();
        kit.log({ event: 'build', bags: onMat.bags, loose: onMat.loose });
        layout();
      });
      function show(k) {
        n = k;
        KM.clearReveal(scene);
        drawer.reset();
        chart.clearLight();
        chart.clearRings();
        if (mode() === 'bags') { onMat = { bags: Math.floor(k / 10), loose: k % 10 }; kit.roundNote(''); }
        else { onMat = { bags: 0, loose: 0 }; chart.light(k, true); kit.roundNote(`The chart shows ${k}.`); }
        layout();
      }
      check.addEventListener('click', () => {
        kit.sound.unlock();
        const total = onMat.bags * 10 + onMat.loose;
        const groups = [];
        if (onMat.bags) groups.push({ box: group.box('bags'), n: onMat.bags * 10, tone: 0 });
        if (onMat.loose) groups.push({ box: group.box('loose'), n: onMat.loose, tone: 1 });
        KM.reveal(scene, groups, kit);
        if (total) chart.ring([total]);
        kit.roundNote(total ? tensAnd(total) : '');
      });
      const observer = KM.watchSize(scene, layout);
      layout();
      return {
        setAmount: show,
        nextRound() { round = (round + 1) % SEQ_273.length; K.setAmount(SEQ_273[round]); if (n !== SEQ_273[round]) show(SEQ_273[round]); },
        again() { show(n); },
        destroy() { observer.disconnect(); chart.destroy(); scene.remove(); },
        drawer, chart, get mode() { return mode(); }, get onMat() { return { ...onMat }; },
        tapPoint(where, kind) { const el = scene.querySelector(`[data-where="${where}"]${kind === 'bag' ? '.zip-bag' : '.loose-block'}`); return el ? center(el) : null; },
      };
    },
  };

  R['27.3d'] = KMPage.definition(107, '27.3');

  R['27.4a'] = R['19.3a'];

  // --- 27.4b: the chart (to 50 by 1s, 2s and 10s), or the tally strip under its cover ---
  R['27.4b'] = {
    settings: [{ id: 'show', label: 'Show', choices: [['chart', 'Chart'], ['strip', 'Strip']], value: 'chart', store: false }],
    actions: [{ id: 'slide', label: 'Slide' }, { id: 'write', label: 'Write' }],
    mount(stage, kit) {
      let strip = null;
      const c = chartOr(stage, kit, { className: 'tallies-50', counts: ['one', 'two', 'ten'], end: 50, other: h => {
        const scene = KM.makeScene(h, 'strip-scene');
        strip = KM.tallyStrip(scene, kit, { rows: 1 });
        const lay = () => { const W = scene.clientWidth, H = scene.clientHeight; if (W) strip.place({ x: 0, y: 0, w: W, h: H }); };
        const observer = KM.watchSize(scene, lay);
        lay();
        return { view: 'strip', scene, destroy() { observer.disconnect(); scene.remove(); } };
      } });
      c.show('chart');
      return {
        setting(id, value) { if (id === 'show') c.show(value); },
        action(id) {
          if (c.v.current !== 'strip') K.setSetting('show', 'strip');
          if (id === 'slide') strip.slide();
          if (id === 'write') strip.write();
        },
        again() { c.chart.chart.reset(); strip.clearRow(); },
        destroy: c.destroy,
        chart: c.chart.chart, strip, get view() { return c.v.current; },
      };
    },
  };

  // --- 27.4c: her strip over the 100 Chart; Count by 5s lights each group and its number on the chart ---
  KM.u9.stripChart = ({ rows, end }) => ({
    mount(stage, kit) {
      const scene = KM.makeScene(stage, 'strip-chart');
      const strip = KM.tallyStrip(scene, kit, { rows, cover: false, editRow: rows - 1 });
      const chart = KM.chart100(scene, kit, { hold: false });
      const check = KM.checkButton(), five = KM.countByButton('five');
      const row = KM.buttonRow(scene, [five, check]);
      function layout() {
        const W = scene.clientWidth, H = scene.clientHeight - row.offsetHeight - 14;
        if (!W || H <= 0) return;
        const wide = W > H * 1.25;
        const sb = wide ? strip.place({ x: 0, y: 0, w: W * 0.55, h: H }) : strip.place({ x: 0, y: 0, w: W, h: H * (rows === 2 ? 0.42 : 0.28) });
        chart.place(wide ? { x: sb.x + sb.w + 16, y: 0, w: W - sb.x - sb.w - 16, h: H } : { x: 0, y: sb.y + sb.h + 12, w: W, h: H - sb.y - sb.h - 12 });
      }
      five.addEventListener('click', async () => {
        kit.sound.unlock();
        KM.clearReveal(scene);
        chart.clearRings();
        const done = await strip.count({ to: end / 5, onLit: (k, n) => { chart.light(n, true); kit.roundNote(String(n)); } });
        if (done) kit.roundNote(`Count by 5s: ${end}.`);
      });
      check.addEventListener('click', () => {
        kit.sound.unlock();
        chart.ring(range(1, end / 5).map(k => k * 5));
      });
      const observer = KM.watchSize(scene, layout);
      layout();
      return {
        again() { strip.stop(); chart.reset(); kit.roundNote(''); },
        destroy() { strip.stop(); observer.disconnect(); chart.destroy(); scene.remove(); },
        strip, chart,
      };
    },
  });
  R['27.4c'] = KM.u9.stripChart({ rows: 1, end: 50 });

  R['27.4d'] = KMPage.definition(108, '27.4');
})();

/* Week 26 (Unit 9): numbers to 30. Counting piles (countpile.js), the 100 Chart (chart100.js), and twenty and
   some more on ten-frames with the oversized cards (tens.js). Workbook pages 101 to 104 are in pagesU9.js. */
(() => {
  const R = KM.registry;
  const range = (a, b) => Array.from({ length: b - a + 1 }, (_, i) => a + i);
  const WORDS = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten'];
  const twentyAnd = n => (n > 20 ? `20 and ${n - 20} make ${n}.` : n === 20 ? 'Two tens make 20.' : `${n}.`);
  KM.u9 = { range, twentyAnd, WORDS };

  // Two scenes in one stage, one showing at a time (Pile or Ten-frames, the mat or the chart).
  KM.u9.views = function views(map) {
    let current = null;
    return {
      show(id) {
        current = id;
        Object.entries(map).forEach(([k, scene]) => { scene.hidden = k !== id; });
      },
      get current() { return current; },
    };
  };

  // Next round's piles: new each time, never the same twice in a row, from lo to hi.
  function freshPiles(lo, hi, seed) {
    const rand = KM.seeded(seed);
    let bag = [];
    let last = null;
    return () => {
      if (!bag.length) bag = KM.shuffle(range(lo, hi), rand);
      let n = bag.shift();
      if (n === last && bag.length) { bag.push(n); n = bag.shift(); }
      last = n;
      return n;
    };
  }

  R['26.1a'] = { icon: 'fingers' };

  // 26.1b Count to 30: a pile of 20 to 30 blocks; she slides each one to a new pile as she counts.
  R['26.1b'] = {
    rounds: true,
    amounts: { label: 'Blocks', min: 20, max: 30, sequence: [24] },
    mount(stage, kit) {
      const pile = KM.countPile(stage, kit, { className: 'pile-30', counts: ['one'] });
      const next = freshPiles(20, 30, 261);
      const seen = [];
      function deal(n) { seen.push(n); pile.deal(n); kit.roundNote(''); }
      return {
        setAmount: deal,
        nextRound() {
          let n = next();
          while (n === K.amount() && seen.length < 40) n = next();
          K.setAmount(n);
        },
        again() { deal(K.amount() || 24); },
        destroy: pile.destroy,
        pile,
      };
    },
  };

  // 26.1c Introduce the 100 Chart: Count with me to 30 (the picker sets the end); long press lights a column.
  R['26.1c'] = KM.chartPart({ end: 30, counts: ['one'] });

  R['26.1d'] = KMPage.definition(101, '26.1');

  R['26.2a'] = KM.measureLines({ lengths: [5, 2, 9, 7, 3], seed: 262 });

  // 26.2b Count Out a Given Quantity: a pile of 40 cookies and the adult's plate; she serves the order.
  const ORDERS_262 = [28, 23, 30];
  R['26.2b'] = {
    rounds: true,
    amounts: { label: 'Cookies', min: 1, max: 30, sequence: ORDERS_262 },
    mount(stage, kit) {
      const pile = KM.countPile(stage, kit, { className: 'cookie-plate', right: 'plate', noun: 'cookies' });
      let want = 28;
      function order(n) {
        want = n;
        pile.deal(40);
        kit.roundNote(`Order: ${n} cookies.`);
        kit.log({ event: 'order', n });
      }
      return {
        setAmount: order,
        again() { order(want); },
        destroy: pile.destroy,
        pile,
        get want() { return want; },
      };
    },
  };

  // 26.2c Count by 2s: 30 blocks that move in twos; Next round takes 4 away, then brings 2 back.
  // Chart shows the 100 Chart, where Count by 2s lights 2 to 30; Mat goes back to the blocks.
  const PILES_262 = [30, 26, 28];
  KM.u9.pairPile = ({ piles, countOut = false, className = '' }) => ({
    rounds: true,
    amounts: { label: 'Blocks', values: countOut ? range(20, 30) : range(1, 15).map(k => k * 2), sequence: piles },
    actions: [{ id: 'chart', label: 'Chart' }, { id: 'mat', label: 'Mat' }],
    mount(stage, kit) {
      const holder = KM.makeScene(stage, `pair-pile ${className}`.trim());
      const pile = KM.countPile(holder, kit, { className: 'pile-by-2', counts: ['one', 'two'], pair: !countOut });
      const chart = KM.chartScene(holder, kit, { className: 'chart-by-2', counts: ['two'], end: 30 });
      const v = KM.u9.views({ mat: pile.scene, chart: chart.scene });
      v.show('mat');
      let round = 0, n = piles[0];
      // Round 0 with countOut: a supply of 40 to count 30 from, one at a time; after that the piles move in twos.
      function show(k, first = false) {
        n = k;
        if (countOut && round === 0) { pile.setPair(false); pile.deal(40); kit.roundNote(`Count out ${k} blocks.`); return; }
        pile.setPair(true);
        if (first) pile.deal(k); else pile.gather(k);
        kit.roundNote('');
      }
      show(n, true);
      return {
        setAmount(k) { if (k !== n) { round = Math.max(round, countOut ? 1 : 0); show(k, true); } },
        nextRound() {
          round = (round + 1) % piles.length;
          v.show('mat');
          n = piles[round];
          if (countOut && round === 0) { show(n, true); K.setAmount(n); return; }
          show(n);
          K.setAmount(n);
        },
        action(id) {
          kit.sound.unlock();
          if (id === 'chart') { pile.stop(); v.show('chart'); chart.setEnd(30); chart.layout(); }
          if (id === 'mat') { chart.chart.stop(); v.show('mat'); }
          kit.log({ event: 'view', view: v.current });
        },
        again() { round = 0; v.show('mat'); chart.chart.reset(); n = piles[0]; show(n, true); },
        destroy() { pile.destroy(); chart.destroy(); holder.remove(); },
        pile, chart, get view() { return v.current; }, get round() { return round; },
      };
    },
  });
  R['26.2c'] = KM.u9.pairPile({ piles: PILES_262 });

  R['26.2d'] = KMPage.definition(102, '26.2');

  R['26.3a'] = R['20.4b'];

  // --- 26.3b: the pile (count out 30, then 26 by 2s) or the ten-frames with the 20 card and the chart ---
  // The ten-frames scene: the double ten-frame over a single one, the oversized card with cards 0 to 9, and a
  // small 100 Chart. Used again by 26.4c (the chocolate store), 27.3a and 27.3c with their own pieces.
  KM.u9.framesScene = function framesScene(stage, kit, { className = '', bigs = [20], chart = true, buttons = [], drawer: drawerOpts = {}, onChange = () => {} } = {}) {
    const scene = KM.makeScene(stage, `twenty-mat ${className}`.trim());
    const mat = KM.surface(scene, 'mini-mat tm-mat');
    const frames = KM.twentyFrames(scene, kit, { tap: 'add', onChange });
    const strip = KM.surface(scene, 'tm-cards');
    strip.removeAttribute('aria-hidden');
    const drawer = KM.tensDrawer(strip, kit, { bigs, ...drawerOpts });
    const ch = chart ? KM.chart100(scene, kit, { hold: false, className: 'small-chart' }) : null;
    const row = KM.buttonRow(scene, buttons);
    function layout() {
      const W = scene.clientWidth, H = scene.clientHeight - row.offsetHeight - 14;
      if (!W || H <= 0) return;
      const wide = W > H * 1.25;
      const left = chart ? (wide ? { x: 0, y: 0, w: W * 0.62, h: H } : { x: 0, y: 0, w: W, h: H * 0.6 }) : { x: 0, y: 0, w: W, h: H };
      const phone = Math.min(innerWidth, innerHeight) < 500;
      const cardsH = Math.max(phone ? 72 : 70, Math.min(left.h * 0.34, 150));
      // On a phone side by side, the cards run under both the frames and the chart, so each card stays big enough to drag.
      const across = phone && chart && wide;
      const cards = across ? { x: 0, y: H - cardsH, w: W, h: cardsH } : { x: left.x, y: left.y + left.h - cardsH, w: left.w, h: cardsH };
      KM.fit(mat, { x: left.x, y: left.y, w: left.w, h: left.h - cardsH - 8 });
      frames.place({ x: left.x + 14, y: left.y + 12, w: left.w - 28, h: left.h - cardsH - 32 });
      KM.fit(strip, cards);
      drawer.place({ x: 4, y: 0, w: cards.w - 8, h: cardsH });
      if (ch) {
        const rest = wide ? { x: left.w + 16, y: 0, w: W - left.w - 16, h: across ? H - cardsH - 8 : H } : { x: 0, y: left.h + 12, w: W, h: H - left.h - 12 };
        ch.place(rest);
      }
    }
    const observer = KM.watchSize(scene, layout);
    layout();
    return { scene, frames, drawer, chart: ch, row, layout, destroy() { observer.disconnect(); ch?.destroy(); scene.remove(); } };
  };

  R['26.3b'] = {
    rounds: true,
    settings: [{ id: 'show', label: 'Show', choices: [['pile', 'Pile'], ['frames', 'Ten-frames']], value: 'pile', store: false }],
    actions: [{ id: 'write', label: 'Write' }],
    mount(stage, kit, { settings }) {
      const holder = KM.makeScene(stage, 'combos-26');
      const pile = KM.countPile(holder, kit, { className: 'pile-by-2', counts: ['one', 'two'] });
      const check = KM.checkButton();
      const f = KM.u9.framesScene(holder, kit, { buttons: [check], onChange: () => KM.clearReveal(f.scene) });
      const v = KM.u9.views({ pile: pile.scene, frames: f.scene });
      let round = 0, written = false;
      function showView(id) {
        v.show(id);
        kit.roundNote(id === 'pile' ? (round === 0 ? 'Count out 30 blocks.' : '') : '');
        if (id === 'frames') f.layout();
      }
      function pileRound() {
        if (round === 0) { pile.setPair(false); pile.deal(40); } else { pile.setPair(true); pile.gather(26); }
      }
      function frameTo(k) {
        f.frames.set(k);
        f.drawer.reset();
        f.chart.clearLight();
        KM.clearReveal(f.scene);
      }
      check.addEventListener('click', () => {
        kit.sound.unlock();
        const t = f.frames.total();
        f.frames.check();
        if (t) f.chart.ring([t]);
        kit.roundNote(twentyAnd(t));
      });
      pileRound();
      frameTo(0);
      showView(settings.show || 'pile');
      return {
        setting(id, value) { if (id === 'show') showView(value); },
        // The frames start empty: she fills them by tapping (a long press fills the double frame).
        nextRound() {
          if (v.current === 'pile') { round = round ? 0 : 1; pileRound(); kit.roundNote(round ? '' : 'Count out 30 blocks.'); return; }
          frameTo(0); f.drawer.setBig(20); written = false;
        },
        action(id) {
          if (id !== 'write') return;
          if (v.current !== 'frames') { K.setSetting('show', 'frames'); }
          if (f.frames.total() < 30) f.frames.set(30);
          written = true;
          f.drawer.setBig(30, { write: kit });
          f.chart.light(30, true);
          kit.log({ event: 'write', n: 30 });
        },
        again() { round = 0; pileRound(); frameTo(0); f.drawer.setBig(20); written = false; },
        destroy() { pile.destroy(); f.destroy(); holder.remove(); },
        pile, frames: f.frames, drawer: f.drawer, chart: f.chart, get view() { return v.current; }, get written() { return written; },
      };
    },
  };

  R['26.3c'] = KMPage.definition(103, '26.3');

  R['26.4a'] = KM.pennyRiddles({ sequence: [0, 602, 503, 905, 707, 1005, 700], heads: true });

  // 26.4b Count by 2s with a Leftover: count out 30, then piles of 25, 23 and 29 by 2s.
  R['26.4b'] = KM.u9.pairPile({ piles: [30, 25, 23, 29], countOut: true });

  // --- 26.4c: the chocolate store. The order (the 20 card and a ones card) on the counter; her boxes below. ---
  const ORDERS_264 = [29, 23, 25, 20, 24];
  KM.u9.shopScene = function shopScene(stage, kit, { className = '', buttons = [] } = {}) {
    const scene = KM.makeScene(stage, `u9-shop ${className}`.trim());
    const shelf = KM.surface(scene, 'shop-shelf', TKSmall.shopShelf());
    const counter = KM.surface(scene, 'shop-counter', TKSmall.shopCounter());
    const row = KM.buttonRow(scene, buttons);
    return { scene, shelf, counter, row };
  };
  R['26.4c'] = {
    rounds: true,
    amounts: { label: 'Order', min: 20, max: 30, sequence: ORDERS_264 },
    actions: [{ id: 'swap', label: 'Swap' }],
    mount(stage, kit) {
      const check = KM.checkButton();
      const s = KM.u9.shopScene(stage, kit, { className: 'choc-store', buttons: [check] });
      const scene = s.scene;
      const frames = KM.twentyFrames(scene, kit, { tap: 'both', onChange: () => KM.clearReveal(scene) });
      const orderStrip = KM.surface(scene, 'tm-cards order-cards');
      const herStrip = KM.surface(scene, 'tm-cards her-cards');
      const order = KM.orderCards(orderStrip);
      const hers = KM.tensDrawer(herStrip, kit, { bigs: [20, 30], fixed: false, className: 'her-drawer' });
      let swapped = false, n = 29;
      function layout() {
        const W = scene.clientWidth, H = scene.clientHeight - s.row.offsetHeight - 14;
        if (!W || H <= 0) return;
        const shelfH = Math.min(H * 0.12, 90);
        const counterH = Math.max(80, Math.min(H * 0.26, 190));
        KM.fit(s.shelf, { x: 0, y: 0, w: W, h: shelfH });
        const cb = { x: 0, y: shelfH + 4, w: W, h: counterH };
        KM.fit(s.counter, cb);
        const below = { x: 0, y: cb.y + cb.h + 10, w: W, h: H - cb.y - cb.h - 10 };
        // The order (or her cards, after Swap) on the counter; the boxes below (or on the counter, after Swap).
        const cardBox = { x: W * 0.06, y: cb.y + cb.h * 0.08, w: W * 0.88, h: cb.h * 0.62 };
        // The order sits on the counter: the adult's cards, or after Swap hers to build; the boxes stay below.
        frames.place(below);
        if (!swapped) {
          KM.fit(orderStrip, cardBox);
          order.place({ x: 0, y: 0, w: cardBox.w, h: cardBox.h });
          herStrip.hidden = true; orderStrip.hidden = false;
        } else {
          const herBox = { x: W * 0.03, y: cb.y + 4, w: W * 0.94, h: cb.h - 8 };
          KM.fit(herStrip, herBox);
          hers.place({ x: 0, y: 0, w: herBox.w, h: herBox.h });
          herStrip.hidden = false; orderStrip.hidden = true;
        }
      }
      // The order shows only the 20 card and the ones card for it, as the adult would set it out.
      function placeOrder(k) {
        n = k;
        frames.clear();
        KM.clearReveal(scene);
        order.show(swapped ? null : k);
        kit.roundNote(swapped ? 'She orders. You fill the boxes.' : `Order: ${k} chocolates.`);
        kit.log({ event: 'order', n: k });
      }
      check.addEventListener('click', () => {
        kit.sound.unlock();
        const t = frames.total();
        frames.check();
        const want = swapped ? hers.value() : n;
        kit.roundNote(`${twentyAnd(t)}${want ? ` The order: ${want}.` : ''}`);
      });
      const observer = KM.watchSize(scene, layout);
      layout();
      return {
        setAmount: placeOrder,
        action(id) {
          if (id !== 'swap') return;
          swapped = !swapped;
          hers.reset();
          layout();
          placeOrder(n);
          kit.log({ event: 'swap', swapped });
        },
        again() { hers.reset(); placeOrder(n); },
        destroy() { observer.disconnect(); scene.remove(); },
        frames, order, hers, get swapped() { return swapped; }, get n() { return n; },
      };
    },
  };

  R['26.4d'] = KMPage.definition(104, '26.4');
})();

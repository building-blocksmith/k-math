/* Coins with the dime (Unit 6 on: 19.4a to 19.4c, 20.2a, 20.4c; later units reuse it). Pennies, nickels and
   dimes at their true sizes against each other (a dime 17.9 mm, a penny 19.05 mm, a nickel 21.2 mm), so the
   dime is the smallest coin though it is worth the most. Like Unit 1's coins they carry no date; the dime's
   back shows a torch between an olive and an oak branch and the words ONE DIME, which the Guide points to.

   KM.COIN = { worth: { penny, nickel, dime }, size: { penny, nickel, dime } }: cents, and each drawing's box
     as a share of the penny's, so the coins' faces come out at their true relative sizes.
   KM.installCoins() puts the nickel's and dime's silver gradients once at the top of the page; each engine
     here calls it (call it before drawing a dime anywhere else).
   KM.coinArt(kind, side) → svg markup: 'penny' | 'nickel' | 'dime', side 'heads' (default) or 'tails'.
   KM.coinEl(kind, { className, side }) → a .coin piece element with data-kind.
   KM.coinGroupLayout(els, box, { unit }) lays coins larger ones first, then pennies in lines of five (five
     and some more), at their true sizes; returns the size unit (a penny's box).
   KM.coinValues(layer, els, scene) writes each coin's cents in a small tag under it (Check).
   KM.coinPeek(stage, kit, { settings, reference, coinsOf, centsOf }) → the quick look with coins. The
     reference row (19.4a: two nickels and five pennies; 20.2a: a dime and five pennies) shows at the start, for
     the adult to name, and goes away at the first Peek or Next round. Coins lie under a paper; Peek (action
     'peek') lifts it for the Peek length; she taps the paper to lift it. Check lifts it if needed, tags each
     coin's cents and shows the cents card of the total. setAmount(v) lays coinsOf(v). Handle: coins,
     reference, intro, lifted, total.
   KM.dimeIntro(stage, kit) → 19.4b: a large dime (Flip, or a tap on it, turns it over), a penny and a nickel
     beside it, and ten pennies in a line. Trade slides ten pennies together into a dime and brings two nickels;
     Trade again makes the nickels a dime. Sort (action 'sort') mixes 10 pennies, 10 nickels and 10 dimes on
     the mat over three wooden dishes; she drags any coin into any dish. Check rings each coin in a dish that
     holds mostly another kind, or, when every dish holds one kind, labels each dish 1¢, 5¢ or 10¢. Again
     starts over. Handle: stage, tails, busy, tradeRow, dishes(), coinPoint(kind, i), dishPoint(i).
   KM.dimeChant(stage, kit, { rounds }) → 19.4c: rounds [[dimes, pennies], ...] by amount; round 0 is the
     chant. Add one (action 'add') adds a penny, up to ten; Trade swaps ten pennies for a dime. The coins lie in
     one line, dimes first. Check rings each dime with 10¢ and the pennies with their cents; the total goes in
     the panel (kit.roundNote), never on the play area, as teen numerals wait for 20.1. Handle: coins, total, busy.
   KM.coinShop(stage, kit, { toys, prices, coins, extra, settings }) → the toy shop with any toys and prices:
     toys [{ name, svg }] on the shelf over cents cards, prices [[one per toy], ...] by round (setAmount(i)),
     her dish of coins ({ dime: 3, penny: 20 }), and extra coins the 'nickels' toggle adds ({ nickel: 4 }).
     She taps a toy, then drags coins onto the green pay mat; when it holds the toy's price, the coins go into
     the till and the toy comes down to her side. Check tags each coin on the mat and shows their total. Give
     back (action 'give-back') and Again return the toys and coins. Handle: pieces, paid, bought, wanted,
     prices, toyPoint(i), counterPoint(i), coinPoint(kind, i).
   KM.shopToys: the store's new toys, ball, horse (on wheels), pencil and notebook, 120 by 120 as TKToys.
   The five parts are registered at the bottom of this file. */
(() => {
  const n = v => +(+v).toFixed(1);
  const worth = { penny: 1, nickel: 5, dime: 10 };
  // The penny's face is r 44 in its 100 box, the nickel's r 46; the dime is drawn at r 44 like the penny.
  const size = { penny: 1, dime: 17.9 / 19.05, nickel: (21.2 / 19.05) * 44 / 46 };
  KM.COIN = { worth, size };

  const shadow = '<ellipse cx="50" cy="91" rx="38" ry="6" fill="url(#sm-shadow)"/>';
  // The silver gradients sit once at the top of the page: a coin's own copy stops drawing when the coin that
  // carries it is hidden (the reference row after the first Peek, the big dime during Sort).
  const dimeDefs = `<defs>
    <radialGradient id="cn-nickel" cx="0.36" cy="0.3" r="0.8"><stop offset="0" stop-color="#f4f4ef"/><stop offset="0.55" stop-color="#c9cbc4"/><stop offset="1" stop-color="#8e918a"/></radialGradient>
    <linearGradient id="cn-nickel-rim" x1="0" y1="0" x2="0.6" y2="1"><stop offset="0" stop-color="#e4e5df"/><stop offset="1" stop-color="#7d807a"/></linearGradient>
    <radialGradient id="cn-dime" cx="0.36" cy="0.3" r="0.82"><stop offset="0" stop-color="#f7f7f3"/><stop offset="0.55" stop-color="#cfd1cb"/><stop offset="1" stop-color="#959891"/></radialGradient>
    <linearGradient id="cn-dime-rim" x1="0" y1="0" x2="0.6" y2="1"><stop offset="0" stop-color="#ecede8"/><stop offset="1" stop-color="#80837d"/></linearGradient></defs>`;
  function install() {
    TKSmall.install();
    if (!document.querySelector('.km-coin-defs')) {
      document.body.insertAdjacentHTML('afterbegin', `<svg class="km-coin-defs" aria-hidden="true" focusable="false" width="0" height="0" style="position:absolute">${dimeDefs}</svg>`);
    }
  }
  KM.installCoins = install;
  // The dime's ridged edge: fine lines all the way round.
  const reeds = Array.from({ length: 72 }, (_, i) => {
    const a = i / 72 * Math.PI * 2, c = Math.cos(a), s = Math.sin(a);
    return `M${n(50 + c * 40.5)} ${n(50 + s * 40.5)} L${n(50 + c * 44)} ${n(50 + s * 44)}`;
  }).join(' ');
  function dimeFace(side) {
    const rim = `<circle cx="50" cy="50" r="44" fill="url(#cn-dime-rim)"/>
      <path d="${reeds}" stroke="#6f726c" stroke-opacity="0.45" stroke-width="0.9"/>
      <circle cx="50" cy="50" r="39.5" fill="url(#cn-dime)"/>
      <circle cx="50" cy="50" r="39.5" fill="none" stroke="#5d605b" stroke-opacity="0.35" stroke-width="1.1"/>`;
    const shine = '<ellipse cx="38" cy="30" rx="15" ry="8" fill="#ffffff" fill-opacity="0.38" transform="rotate(-30 38 30)"/>';
    if (side === 'tails') {
      const leaf = (x, y, a, fill) => `<ellipse cx="${x}" cy="${y}" rx="5.2" ry="2.3" transform="rotate(${a} ${x} ${y})" fill="${fill}"/>`;
      const olive = [[33, 62, -60], [30, 54, -75], [29, 46, -85], [30, 38, -100], [36, 57, 20], [34, 49, 10], [34, 41, 0]]
        .map(([x, y, a]) => leaf(x, y, a, '#5a5d58')).join('');
      const oak = [[67, 62, 60], [70, 54, 75], [71, 46, 85], [70, 38, 100], [64, 57, -20], [66, 49, -10], [66, 41, 0]]
        .map(([x, y, a]) => `<path d="M${x - 4} ${y} q2 -3 4 -1 q2 -3 4 1 q-2 3 -4 2 q-2 1 -4 -2 z" transform="rotate(${a - 90} ${x} ${y})" fill="#5a5d58"/>`).join('');
      return `${rim}<g fill-opacity="0.32" opacity="0.85">
        <path d="M31 68 Q27 52 31 34 M69 68 Q73 52 69 34" stroke="#5a5d58" stroke-opacity="0.5" stroke-width="1.6" fill="none"/>
        <g opacity="0.55">${olive}${oak}</g>
        <path d="M47.5 36 H52.5 L51.5 70 H48.5 Z" fill="#5a5d58" fill-opacity="0.5"/>
        <path d="M44 36 H56 L54 31 H46 Z" fill="#5a5d58" fill-opacity="0.5"/>
        <path d="M50 30 Q43 24 47 17 Q49 21 50 18 Q51 13 54 12 Q52 19 56 22 Q56 27 50 30 Z" fill="#5a5d58" fill-opacity="0.5"/>
        <path d="M45 46 H55 M46 56 H54" stroke="#f4f4ef" stroke-opacity="0.6" stroke-width="1.2"/></g>
        <text x="50" y="81.5" text-anchor="middle" font-size="7.6" font-weight="700" letter-spacing="0.6" fill="#55585a" fill-opacity="0.75"
          font-family="ui-rounded, 'SF Pro Rounded', system-ui, sans-serif">ONE DIME</text>${shine}`;
    }
    // Heads: a profile facing left, raised softly from the silver.
    return `${rim}<path d="M62 80 Q64 70 60 64 Q64 58 63 48 Q62 34 50 31 Q39 29 36 38 Q34 42 35 45 L31 50 L35 52 Q34 55 36 57
        Q35 60 38 61 Q40 66 45 66 L45 70 Q35 73 32 80 Z" fill="#55585a" fill-opacity="0.25"/>
      <path d="M62 80 Q64 70 60 64 Q64 58 63 48 Q62 34 50 31" fill="none" stroke="#ffffff" stroke-opacity="0.45" stroke-width="1.3"/>
      <path d="M41 36 Q49 27 59 33" fill="none" stroke="#55585a" stroke-opacity="0.22" stroke-width="4" stroke-linecap="round"/>${shine}`;
  }
  KM.coinArt = function coinArt(kind, side = 'heads') {
    if (kind === 'dime') return `<svg viewBox="0 0 100 100" aria-hidden="true" focusable="false">${shadow}${dimeFace(side)}</svg>`;
    if (kind === 'nickel') return TKCoins.nickel();
    return side === 'tails' ? TKCoins.pennyTails() : TKSmall.penny();
  };
  KM.coinEl = function coinEl(kind, { className = '', side = 'heads' } = {}) {
    const el = KM.svgPiece(KM.coinArt(kind, side), kind, `coin ${kind} ${className}`.trim());
    el.dataset.kind = kind;
    return el;
  };
  const fitCoin = (el, cx, cy, unit) => {
    const s = unit * size[el.dataset.kind];
    KM.fit(el, { x: cx - s / 2, y: cy - s / 2, w: s, h: s });
  };

  // Larger coins in a row first, then pennies in rows of five beside them. Returns the unit (a penny's box).
  KM.coinGroupLayout = function coinGroupLayout(els, box, { unit: most = 110 } = {}) {
    const big = els.filter(e => e.dataset.kind !== 'penny'), pennies = els.filter(e => e.dataset.kind === 'penny');
    const rows = pennies.length > 5 ? 2 : 1;
    const across = big.length * 1.18 + Math.min(5, pennies.length) * 1.12 + (big.length && pennies.length ? 0.35 : 0);
    const unit = Math.max(20, Math.min(box.w / Math.max(1, across), box.h / (rows * 1.14), most));
    let x = box.x + (box.w - Math.max(1, across) * unit) / 2;
    const cy = box.y + box.h / 2;
    big.forEach(e => { fitCoin(e, x + unit * 0.59, cy, unit); x += unit * 1.18; });
    if (big.length && pennies.length) x += unit * 0.35;
    pennies.forEach((e, i) => {
      const r = rows === 2 ? (i < 5 ? -0.57 : 0.57) : 0;
      fitCoin(e, x + ((i % 5) + 0.5) * unit * 1.12, cy + r * unit * 1.14, unit);
    });
    return unit;
  };

  // Check's small cents tags, one under each coin.
  KM.coinValues = function coinValues(layer, els, scene) {
    const sb = scene.getBoundingClientRect();
    els.forEach(e => {
      const b = e.getBoundingClientRect();
      const tag = document.createElement('div');
      tag.className = 'coin-value';
      tag.dataset.kind = e.dataset.kind;
      tag.textContent = `${worth[e.dataset.kind]}¢`;
      const fs = Math.max(11, Math.min(22, b.width * 0.34));
      tag.style.setProperty('--fs', fs + 'px');
      Object.assign(tag.style, { left: b.left - sb.left + b.width / 2 + 'px', top: b.bottom - sb.top - b.height * 0.08 + 'px' });
      layer.append(tag);
    });
  };
  const centsCard = (el, cents) => { el.innerHTML = `<svg viewBox="0 0 120 84" aria-hidden="true">${KMArt.centsCard(cents)}</svg>`; el.setAttribute('aria-label', `${cents} cents`); };

  // --- The quick look with coins ---
  KM.coinPeek = function coinPeek(stage, kit, { settings = {}, reference = [], coinsOf, centsOf = null, className = '' }) {
    install();
    const scene = KM.makeScene(stage, `coin-peek dime-peek ${className}`.trim());
    const refRow = document.createElement('div');
    refRow.className = 'coin-reference';
    refRow.setAttribute('aria-label', 'coins to name');
    scene.append(refRow);
    const refs = reference.map(kind => { const e = KM.coinEl(kind); refRow.append(e); return e; });
    const holder = document.createElement('div');
    holder.className = 'flash-holder coin-holder';
    scene.append(holder);
    const cover = KM.paper('flash-paper');
    scene.append(cover);
    const card = KM.surface(scene, 'row-cents price-card peek-total');
    const check = KM.checkButton();
    const row = KM.buttonRow(scene, [check]);
    let peekMs = settings.peek ?? 1500;
    let value = null, lifted = false, timer = null, coins = [], builds = 0, intro = reference.length > 0;
    const setIntro = on => { intro = on; refRow.hidden = !on; scene.classList.toggle('intro', on); };
    setIntro(intro);
    const total = () => coins.reduce((s, c) => s + worth[c.dataset.kind], 0);
    function layout() {
      const w = scene.clientWidth, h = scene.clientHeight - row.offsetHeight - 14;
      const refH = Math.min(h * 0.2, 86);
      const rb = { x: w * 0.06, y: 2, w: w * 0.88, h: refH };
      KM.fit(refRow, { x: 0, y: 0, w, h: refH + 4 });
      KM.coinGroupLayout(refs, { x: rb.x, y: 0, w: rb.w, h: refH }, { unit: refH * 0.9 });
      const cardH = Math.min(h * 0.2, 96), cardW = cardH / 0.7;
      const area = { x: w * 0.08, y: refH + h * 0.06, w: w * 0.84, h: h - refH - cardH - h * 0.1 };
      const unit = KM.coinGroupLayout(coins, { x: area.x + area.w * 0.08, y: area.y + area.h * 0.12, w: area.w * 0.84, h: area.h * 0.76 }, { unit: 118 });
      const rect = coins.length ? coins.map(c => ({ x: parseFloat(c.style.left), y: parseFloat(c.style.top), r: parseFloat(c.style.left) + parseFloat(c.style.width), b: parseFloat(c.style.top) + parseFloat(c.style.height) })) : [];
      const gb = rect.length ? { x: Math.min(...rect.map(r => r.x)), y: Math.min(...rect.map(r => r.y)), r: Math.max(...rect.map(r => r.r)), b: Math.max(...rect.map(r => r.b)) } : { x: w / 2 - unit, y: area.y + area.h / 2 - unit / 2, r: w / 2 + unit, b: area.y + area.h / 2 + unit / 2 };
      const pad = Math.max(16, unit * 0.4);
      const paperBox = { x: Math.max(4, gb.x - pad), y: Math.max(refH + 6, gb.y - pad), w: 0, h: 0 };
      paperBox.w = Math.min(w - 4, gb.r + pad) - paperBox.x;
      paperBox.h = Math.min(area.y + area.h + pad * 0.6, gb.b + pad) - paperBox.y;
      paperBox.w = Math.max(paperBox.w, Math.min(w * 0.6, 260));
      paperBox.x = Math.max(4, Math.min(paperBox.x, w / 2 - paperBox.w / 2));
      KM.fit(holder, paperBox);
      KM.fit(cover, paperBox);
      KM.fit(card, { x: (w - cardW) / 2, y: h - cardH, w: cardW, h: cardH });
    }
    function setLifted(on, by) {
      lifted = on;
      cover.classList.toggle('lifted', on);
      cover.setAttribute('aria-label', on ? 'paper, lifted' : 'paper');
      if (by) kit.log({ event: on ? 'lift' : 'drop', by });
    }
    function build(v, again = false) {
      value = v ?? value;
      builds += 1;
      if (builds > 1 && !again) setIntro(false);
      clearTimeout(timer);
      timer = null;
      KM.clearReveal(scene);
      card.classList.remove('shown');
      coins.forEach(c => c.remove());
      coins = coinsOf(value).map(kind => { const e = KM.coinEl(kind); scene.insertBefore(e, cover); return e; });
      centsCard(card, centsOf ? centsOf(value) : total());
      setLifted(false);
      layout();
      kit.log({ event: 'hidden', cents: total(), coins: coins.map(c => c.dataset.kind) });
    }
    function peek() {
      KM.clearReveal(scene);
      card.classList.remove('shown');
      clearTimeout(timer);
      setIntro(false);
      setLifted(true, 'peek');
      kit.log({ event: 'peek-start', ms: peekMs, t: Math.round(performance.now()) });
      timer = setTimeout(() => { timer = null; setLifted(false); kit.log({ event: 'peek-end', t: Math.round(performance.now()) }); }, peekMs);
    }
    const lift = () => {
      kit.sound.unlock();
      clearTimeout(timer);
      if (lifted && !timer) return;
      timer = null;
      setLifted(true, 'child');
      kit.sound.tap();
    };
    cover.addEventListener('click', lift);
    holder.addEventListener('click', () => { if (!lifted) lift(); });
    check.addEventListener('click', () => {
      kit.sound.unlock();
      if (!lifted || timer) { clearTimeout(timer); timer = null; setLifted(true, 'check'); }
      card.classList.add('shown');
      const layer = KM.reveal(scene, [], kit);
      setTimeout(() => KM.coinValues(layer, coins, scene), 0);
      kit.sound.tap();
      kit.log({ event: 'cents-card', cents: total() });
    });
    const observer = KM.watchSize(scene, layout);
    return {
      setAmount: build,
      again() { build(value, true); },
      action(id) { if (id === 'peek') peek(); },
      setting(id, v) { if (id === 'peek') peekMs = v; },
      destroy() { clearTimeout(timer); observer.disconnect(); scene.remove(); },
      get coins() { return coins.map(c => c.dataset.kind); },
      get reference() { return intro ? refs.map(c => c.dataset.kind) : []; },
      get intro() { return intro; },
      get lifted() { return lifted; },
      get total() { return total(); },
    };
  };

  // --- 19.4b Introduce Dimes ---
  KM.dimeIntro = function dimeIntro(stage, kit) {
    install();
    KMArt.install?.();
    const scene = KM.makeScene(stage, 'dime-intro');
    const area = KM.board(scene);
    const big = document.createElement('button');
    big.type = 'button';
    big.className = 'big-dime';
    big.dataset.kind = 'dime';
    big.setAttribute('aria-label', 'a dime');
    big.innerHTML = `<span class="dime-face">${KM.coinArt('dime')}</span>`;
    scene.append(big);
    const beside = ['penny', 'nickel'].map(kind => { const e = KM.coinEl(kind, { className: 'beside-coin' }); scene.append(e); return e; });
    const tradeEl = document.createElement('div');
    tradeEl.className = 'trade-row';
    scene.append(tradeEl);
    const dishes = [0, 1, 2].map(i => {
      const d = KM.surface(scene, 'sort-dish', `<svg viewBox="0 0 240 120" aria-hidden="true">${KMArt.woodDish()}</svg>`);
      d.dataset.dish = i;
      d.setAttribute('role', 'img');
      d.setAttribute('aria-label', 'a wooden dish');
      return d;
    });
    const check = KM.checkButton();
    const row = KM.buttonRow(scene, [check]);
    let tails = false, stage_ = 'intro', trade = [], sortCoins = [], coin = 40, busy = false;
    const slow = ms => ms / kit.drawPace();

    function flip() {
      if (stage_ !== 'intro') return;
      kit.sound.unlock();
      KM.clearReveal(scene);
      tails = !tails;
      big.classList.remove('flipping');
      void big.offsetWidth;
      big.classList.add('flipping');
      setTimeout(() => { big.querySelector('.dime-face').innerHTML = KM.coinArt('dime', tails ? 'tails' : 'heads'); }, slow(180));
      big.setAttribute('aria-label', tails ? 'a dime, the back with the words one dime' : 'a dime');
      kit.sound.tap();
      kit.log({ event: 'flip', side: tails ? 'tails' : 'heads' });
    }
    big.addEventListener('click', flip);

    function layIntro(w, h) {
      const topH = h * 0.56;
      const u = Math.min(w / (size.dime + size.penny + size.nickel + 1.4), topH * 0.7, 190);
      const widths = [size.dime, size.penny, size.nickel].map(k => k * u);
      let x = (w - widths.reduce((a, b) => a + b, 0) - u * 0.7) / 2;
      const cy = topH * 0.48;
      [big, ...beside].forEach((e, i) => { KM.fit(e, { x, y: cy - widths[i] / 2, w: widths[i], h: widths[i] }); x += widths[i] + u * 0.35; });
      KM.fit(tradeEl, { x: 0, y: topH, w, h: h - topH });
      // The trade row: ten pennies as five and five, or the dimes and nickels traded for them.
      const cyT = (h - topH) * 0.48;
      const pennies = trade.filter(c => c.kind === 'penny' && !c.gone), others = trade.filter(c => c.kind !== 'penny' && !c.gone);
      const items = [...others.map(c => ({ c, w: 1.25 })), ...(others.length && pennies.length ? [{ gap: 0.4 }] : []), ...pennies.map((c, i) => ({ c, w: 1.12, extra: i === 5 ? 0.35 : 0 }))];
      const total = items.reduce((t, it) => t + (it.gap || it.w) + (it.extra || 0), 0);
      const s = Math.min(w * 0.9 / Math.max(total, 6), (h - topH) * 0.6, pennies.length ? 92 : 120);
      let tx = (w - total * s) / 2;
      items.forEach(it => {
        if (it.gap) { tx += it.gap * s; return; }
        tx += (it.extra || 0) * s;
        if (!it.c.merging) fitCoin(it.c.el, tx + it.w * s / 2, cyT, s);
        tx += it.w * s;
      });
      coin = s;
    }
    function laySort(w, h) {
      const dishH = Math.min(h * 0.32, w / 3 * 0.5);
      const dishW = dishH * 2;
      const gap = (w - dishW * 3) / 4;
      dishes.forEach((d, i) => {
        const box = { x: gap + i * (dishW + gap), y: h - dishH, w: dishW, h: dishH };
        KM.fit(d, box);
        area.zones[`dish${i}`] = { x: box.x + dishW * 0.08, y: box.y + dishH * 0.08, w: dishW * 0.84, h: dishH * 0.62 };
      });
      // Room above the dishes for Check's labels.
      area.zones.mat = { x: w * 0.03, y: 0, w: w * 0.94, h: h - dishH - Math.max(16, Math.min(84, h * 0.13)) };
      const m = area.zones.mat;
      coin = Math.max(26, Math.min(Math.sqrt(m.w * m.h / 30) * 0.62, 70));
      // Never smaller than a finger can drag: the dime, the smallest, at least 46 px on an iPad.
      if (!matchMedia('(max-width: 480px), (max-height: 480px)').matches) coin = Math.max(coin, 46 / size.dime);
      [0, 1, 2].forEach(i => {
        const list = sortCoins.filter(c => c.zone === `dish${i}`).sort((a, b) => a.order - b.order);
        const z = area.zones[`dish${i}`];
        const cols = Math.max(1, Math.floor(z.w / (coin * 0.55)));
        list.forEach((c, k) => { c.fx = Math.min(0.95, ((k % cols) + 0.5) / cols); c.fy = Math.min(0.9, 0.3 + Math.floor(k / cols) * 0.26); });
      });
      area.relayout();
    }
    function layout() {
      const w = scene.clientWidth, h = scene.clientHeight - row.offsetHeight - 14;
      if (stage_ === 'intro') layIntro(w, h); else laySort(w, h);
    }
    function addTrade(kind) {
      const el = KM.coinEl(kind, { className: 'trade-coin' });
      tradeEl.append(el);
      const c = { kind, el };
      trade.push(c);
      return c;
    }
    function startIntro() {
      stage_ = 'intro';
      scene.dataset.stage = 'intro';
      area.clear();
      sortCoins = [];
      tradeEl.replaceChildren();
      trade = [];
      for (let i = 0; i < 10; i += 1) addTrade('penny');
      tails = false;
      big.querySelector('.dime-face').innerHTML = KM.coinArt('dime');
      KM.clearReveal(scene);
      busy = false;
      layout();
      kit.log({ event: 'dime-intro' });
    }
    // Trade: the coins slide together into the middle and become one dime.
    async function doTrade() {
      if (stage_ !== 'intro' || busy) return;
      KM.clearReveal(scene);
      const pennies = trade.filter(c => c.kind === 'penny' && !c.gone);
      const nickels = trade.filter(c => c.kind === 'nickel' && !c.gone);
      const from = pennies.length === 10 ? pennies : nickels.length === 2 ? nickels : null;
      if (!from) return;
      busy = true;
      const tb = tradeEl.getBoundingClientRect();
      const rects = from.map(c => c.el.getBoundingClientRect());
      const mx = rects.reduce((a, r) => a + r.left + r.width / 2, 0) / rects.length - tb.left;
      const my = rects[0].top + rects[0].height / 2 - tb.top;
      from.forEach(c => { c.merging = true; c.el.classList.add('merging'); fitCoin(c.el, mx, my, coin); });
      kit.sound.tap();
      await KM.wait(slow(650));
      from.forEach(c => { c.gone = true; c.el.remove(); });
      const dime = addTrade('dime');
      dime.el.classList.add('arriving');
      if (from === pennies) addTrade('nickel'), addTrade('nickel');
      trade = [...trade.filter(c => c.kind === 'dime'), ...trade.filter(c => c.kind !== 'dime')];
      layout();
      kit.sound.tap();
      kit.log({ event: 'trade', from: from[0].kind, count: from.length, row: trade.filter(c => !c.gone).map(c => c.kind) });
      busy = false;
    }
    function startSort() {
      stage_ = 'sort';
      scene.dataset.stage = 'sort';
      KM.clearReveal(scene);
      tradeEl.replaceChildren();
      trade = [];
      area.clear();
      const kinds = KM.shuffle([...Array(10).fill('penny'), ...Array(10).fill('nickel'), ...Array(10).fill('dime')], KM.seeded(1942));
      const rand = KM.seeded(77);
      const cols = 6, rows = 5;
      let orders = 0;
      sortCoins = kinds.map((kind, i) => {
        const c = { el: KM.coinEl(kind, { className: 'sort-coin' }), kind, zone: 'mat', order: 0,
          fx: ((i % cols) + 0.5 + (rand() - 0.5) * 0.5) / cols, fy: (Math.floor(i / cols) + 0.5 + (rand() - 0.5) * 0.4) / rows,
          size: () => ({ w: coin * size[kind], h: coin * size[kind] }) };
        area.add(c);
        KM.draggable(c, scene, kit, {
          drop(p, point) {
            const zone = point ? area.zoneAt(point, ['dish0', 'dish1', 'dish2'], coin * 0.3) : null;
            if (zone) { p.zone = zone; p.order = ++orders; p.el.dataset.zone = zone; kit.sound.tap(); kit.log({ event: 'sorted', kind: p.kind, dish: +zone.slice(4) }); }
            else if (point) { const f = area.fraction(point, 'mat', p); Object.assign(p, { zone: 'mat', ...f }); p.el.dataset.zone = 'mat'; }
            layout();
          },
        });
        return c;
      });
      layout();
      kit.log({ event: 'sort-start', coins: sortCoins.length });
    }
    check.addEventListener('click', () => {
      kit.sound.unlock();
      if (stage_ === 'intro') {
        const groups = [big, ...beside].map((e, i) => ({ els: [e], n: worth[e.dataset.kind], label: `${worth[e.dataset.kind]}¢`, tone: i % 2, round: true }));
        const live = trade.filter(c => !c.gone);
        const pennies = live.filter(c => c.kind === 'penny');
        if (pennies.length) groups.push({ els: pennies.map(c => c.el), n: pennies.length, label: `${pennies.length}¢`, tone: 1 });
        live.filter(c => c.kind !== 'penny').forEach(c => groups.push({ els: [c.el], n: worth[c.kind], label: `${worth[c.kind]}¢`, tone: 0, round: true }));
        KM.reveal(scene, groups, kit);
        kit.log({ event: 'dime-check', row: live.map(c => c.kind) });
      } else {
        const inDish = i => sortCoins.filter(c => c.zone === `dish${i}`);
        const strays = [];
        [0, 1, 2].forEach(i => {
          const list = inDish(i);
          const counts = {};
          list.forEach(c => { counts[c.kind] = (counts[c.kind] || 0) + 1; });
          const most = Object.entries(counts).sort((a, b) => b[1] - a[1])[0]?.[0];
          list.filter(c => c.kind !== most).forEach(c => strays.push(c));
        });
        if (strays.length) KM.reveal(scene, strays.map(c => ({ els: [c.el], round: true, tone: 0 })), kit);
        else {
          // Each dish is ringed and labeled above, where the label stays clear of the Check button.
          const full = [0, 1, 2].filter(i => inDish(i).length);
          const layer = KM.reveal(scene, full.map(i => ({ els: [dishes[i]], tone: i % 2 })), kit);
          const sb = scene.getBoundingClientRect();
          full.forEach(i => {
            const b = dishes[i].getBoundingClientRect();
            const tag = document.createElement('div');
            tag.className = 'reveal-num';
            tag.textContent = `${worth[inDish(i)[0].kind]}¢`;
            const size = Math.max(40, Math.min(70, b.width * 0.3));
            tag.style.setProperty('--size', size + 'px');
            Object.assign(tag.style, { left: b.left - sb.left + b.width / 2 - size / 2 + 'px', top: Math.max(0, b.top - sb.top - size - 14) + 'px' });
            layer.append(tag);
          });
        }
        kit.log({ event: 'sort-check', strays: strays.length, dishes: [0, 1, 2].map(i => inDish(i).map(c => c.kind)) });
      }
      kit.sound.tap();
    });
    const observer = KM.watchSize(scene, layout);
    startIntro();
    const center = el => { const b = el.getBoundingClientRect(); return { x: b.left + b.width / 2, y: b.top + b.height / 2 }; };
    return {
      setAmount() {},
      again: startIntro,
      action(id) { if (id === 'flip') flip(); else if (id === 'trade') doTrade(); else if (id === 'sort') startSort(); },
      destroy() { observer.disconnect(); scene.remove(); },
      get stage() { return stage_; },
      get tails() { return tails; },
      get busy() { return busy; },
      get tradeRow() { return trade.filter(c => !c.gone).map(c => c.kind); },
      dishes: () => [0, 1, 2].map(i => sortCoins.filter(c => c.zone === `dish${i}`).map(c => c.kind)),
      coinPoint(kind, i = 0) { const c = sortCoins.filter(x => x.kind === kind && x.zone === 'mat')[i]; return c ? center(c.el) : null; },
      dishPoint(i) { const z = area.zones[`dish${i}`], sb = scene.getBoundingClientRect(); return { x: sb.left + z.x + z.w / 2, y: sb.top + z.y + z.h / 2 }; },
    };
  };

  // --- 19.4c A dime and some pennies, in a line ---
  KM.dimeChant = function dimeChant(stage, kit, { rounds }) {
    install();
    const scene = KM.makeScene(stage, 'dime-chant');
    const lineEl = document.createElement('div');
    lineEl.className = 'coin-line';
    scene.append(lineEl);
    const check = KM.checkButton();
    const row = KM.buttonRow(scene, [check]);
    let round = 0, coins = [], busy = false;
    const total = () => coins.reduce((s, c) => s + worth[c.dataset.kind], 0);
    const note = () => kit.roundNote(`In all: ${total()}¢`);
    function layout() {
      const w = scene.clientWidth, h = scene.clientHeight - row.offsetHeight - 14;
      KM.fit(lineEl, { x: 0, y: 0, w, h });
      const dimes = coins.filter(c => c.dataset.kind === 'dime'), pennies = coins.filter(c => c.dataset.kind === 'penny');
      const across = dimes.length * 1.2 + pennies.length * 1.14 + (dimes.length && pennies.length ? 0.5 : 0) + (pennies.length > 5 ? 0.35 : 0);
      const u = Math.max(24, Math.min(w * 0.94 / Math.max(2, across), h * 0.34, 120));
      let x = (w - across * u) / 2;
      const cy = h * 0.42;
      dimes.forEach(c => { if (!c.classList.contains('merging')) fitCoin(c, x + u * 0.6, cy, u); x += u * 1.2; });
      if (dimes.length && pennies.length) x += u * 0.5;
      pennies.forEach((c, i) => { if (i === 5) x += u * 0.35; if (!c.classList.contains('merging')) fitCoin(c, x + u * 0.57, cy, u); x += u * 1.14; });
    }
    function lay(d, p) {
      coins.forEach(c => c.remove());
      coins = [...Array(d).fill('dime'), ...Array(p).fill('penny')].map(kind => { const e = KM.coinEl(kind); lineEl.append(e); return e; });
    }
    function build(v) {
      round = v ?? 0;
      busy = false;
      KM.clearReveal(scene);
      const [d, p] = rounds[round];
      lay(d, p);
      layout();
      note();
      kit.log({ event: 'coins', round, dimes: d, pennies: p, cents: total() });
    }
    function addOne() {
      if (busy) return;
      const pennies = coins.filter(c => c.dataset.kind === 'penny');
      if (pennies.length >= 10) return;
      KM.clearReveal(scene);
      const e = KM.coinEl('penny', { className: 'arriving' });
      lineEl.append(e);
      coins.push(e);
      layout();
      note();
      kit.sound.tap();
      kit.log({ event: 'add-penny', cents: total() });
    }
    async function trade() {
      const pennies = coins.filter(c => c.dataset.kind === 'penny');
      if (busy || pennies.length < 10) return;
      busy = true;
      KM.clearReveal(scene);
      const sb = scene.getBoundingClientRect();
      const bs = pennies.map(c => c.getBoundingClientRect());
      const cx = bs.reduce((s, b) => s + b.left + b.width / 2, 0) / bs.length - sb.left, cy = bs[0].top + bs[0].height / 2 - sb.top;
      pennies.forEach(c => { c.classList.add('merging'); fitCoin(c, cx, cy, bs[0].width); });
      kit.sound.tap();
      await KM.wait(650 / kit.drawPace());
      pennies.forEach(c => c.remove());
      coins = coins.filter(c => !pennies.includes(c));
      const dime = KM.coinEl('dime', { className: 'arriving' });
      lineEl.append(dime);
      coins.push(dime);
      layout();
      note();
      kit.sound.tap();
      kit.log({ event: 'trade', cents: total(), coins: coins.map(c => c.dataset.kind) });
      busy = false;
    }
    check.addEventListener('click', () => {
      kit.sound.unlock();
      const dimes = coins.filter(c => c.dataset.kind === 'dime'), pennies = coins.filter(c => c.dataset.kind === 'penny');
      const groups = dimes.map(c => ({ els: [c], n: 10, label: '10¢', tone: 0, round: true }));
      if (pennies.length) groups.push({ els: pennies, n: pennies.length, label: `${pennies.length}¢`, tone: 1 });
      KM.reveal(scene, groups, kit);
      note();
      kit.sound.tap();
      kit.log({ event: 'coin-check', dimes: dimes.length, pennies: pennies.length, cents: total() });
    });
    const observer = KM.watchSize(scene, layout);
    return {
      setAmount: build,
      again() { build(round); },
      action(id) { if (id === 'add') addOne(); else if (id === 'trade') trade(); },
      destroy() { observer.disconnect(); scene.remove(); },
      get coins() { return coins.map(c => c.dataset.kind); },
      get total() { return total(); },
      get busy() { return busy; },
    };
  };

  // --- The new toys for the store (120 by 120, on a baseline at y = 108, as TKToys) ---
  const edge = 'stroke="#6b4a31" stroke-opacity="0.35" stroke-width="0.9"';
  const toyWrap = inner => `<svg viewBox="0 0 120 120" aria-hidden="true" focusable="false">
    <ellipse class="glow-ring" cx="60" cy="107" rx="58" ry="13" fill="url(#tk-glow)" opacity="0"/>
    <ellipse cx="60" cy="108.5" rx="40" ry="5.5" fill="url(#tk-shadow)"/><g filter="url(#tk-grain)">${inner}</g></svg>`;
  KM.shopToys = {
    ball: toyWrap(`<circle cx="60" cy="74" r="33" fill="url(#tk-rust)" ${edge}/>
      <path d="M27 74 Q60 90 93 74 Q60 58 27 74 Z" fill="url(#tk-cream)"/>
      <path d="M60 41 Q46 74 60 107 Q74 74 60 41 Z" fill="url(#tk-ochre)" fill-opacity="0.85"/>
      <ellipse cx="48" cy="58" rx="10" ry="6" fill="#fff" fill-opacity="0.28" transform="rotate(-30 48 58)"/>`),
    horse: toyWrap(`<rect x="26" y="88" width="70" height="7" rx="3" fill="url(#tk-walnut)"/>
      <circle cx="34" cy="98" r="9" fill="url(#tk-walnut)"/><circle cx="34" cy="98" r="3" fill="url(#tk-maple)"/>
      <circle cx="88" cy="98" r="9" fill="url(#tk-walnut)"/><circle cx="88" cy="98" r="3" fill="url(#tk-maple)"/>
      <path d="M36 89 L38 70 M48 89 L48 72 M74 89 L74 72 M86 89 L84 70" stroke="url(#tk-maple)" stroke-width="6" stroke-linecap="round"/>
      <path d="M32 72 Q30 56 44 54 L74 54 Q82 54 84 46 L82 30 Q82 22 90 22 Q100 24 104 36 L106 44 Q104 48 98 46 L92 44 L90 62 Q88 74 76 74 L42 74 Q32 76 32 72 Z" fill="url(#tk-maple)" ${edge}/>
      <path d="M84 24 Q78 30 78 44 Q74 50 72 54" stroke="url(#tk-walnut)" stroke-width="5" fill="none" stroke-linecap="round"/>
      <path d="M32 62 Q22 64 20 78" stroke="url(#tk-walnut)" stroke-width="5" fill="none" stroke-linecap="round"/>
      <circle cx="94" cy="32" r="1.8" fill="#3d2b20"/>`),
    pencil: toyWrap(`<g transform="rotate(-24 60 74)">
      <rect x="18" y="66" width="72" height="16" fill="url(#tk-ochre)" ${edge}/>
      <path d="M18 71 H90 M18 77 H90" stroke="#b8873a" stroke-opacity="0.5" stroke-width="1"/>
      <path d="M90 66 L108 74 L90 82 Z" fill="url(#tk-maple)" ${edge}/>
      <path d="M102 71.3 L108 74 L102 76.7 Z" fill="#3f3529"/>
      <rect x="10" y="66" width="9" height="16" fill="#b9bdb4"/>
      <rect x="2" y="66" width="9" height="16" rx="3" fill="#d98f8f"/></g>`),
    notebook: toyWrap(`<path d="M28 44 L92 40 L96 102 L32 106 Z" fill="url(#tk-slate)" ${edge}/>
      <path d="M33 48 L88 45 L91 98 L36 101 Z" fill="#fffdf6"/>
      <path d="M40 60 L84 57.5 M41 70 L85 67.5 M41.5 80 L85.5 77.5 M42 90 L86 87.5" stroke="#9fb3c4" stroke-opacity="0.7" stroke-width="1.4"/>
      ${[48, 58, 68, 78, 88, 98].map(y => `<circle cx="${30 + (y - 44) * 0.06}" cy="${y - 2}" r="2.6" fill="none" stroke="#7d807a" stroke-width="1.6"/>`).join('')}`),
  };

  // --- The store with dimes and pennies ---
  KM.coinShop = function coinShop(stage, kit, { toys, prices, coins: start = { dime: 3, penny: 20 }, extra = { nickel: 4 }, settings = {} }) {
    install();
    TKToys.install?.();
    const scene = KM.makeScene(stage, 'shop dime-shop');
    const area = KM.board(scene);
    const shelf = KM.surface(scene, 'shop-shelf', TKSmall.shopShelf());
    const counter = KM.surface(scene, 'shop-counter', TKSmall.shopCounter());
    const payMat = KM.surface(scene, 'coin-mat pay-mat');
    const dish = KM.surface(scene, 'coin-dish', TKSmall.coinDish());
    const paidCard = KM.surface(scene, 'price-card paid-card');
    const check = KM.checkButton();
    const row = KM.buttonRow(scene, [check]);
    let round = 0, wanted = null, coin = 40, orders = 0, withExtra = !!settings.nickels, pieces = [];
    let her = { x: 0, y: 0, w: 0 };
    const toyEls = toys.map((toy, i) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'toy shop-toy';
      b.dataset.i = i;
      b.innerHTML = toy.svg;
      b.addEventListener('click', () => {
        if (b.classList.contains('bought')) return;
        kit.sound.unlock();
        toyEls.forEach(t => t.classList.toggle('wanted', t === b));
        wanted = i;
        kit.sound.tap();
        kit.log({ event: 'want', toy: toy.name, price: prices[round][i] });
        settle();
      });
      scene.append(b);
      return b;
    });
    const tags = toys.map(() => KM.surface(scene, 'price-card'));
    const priceOf = i => prices[round][i];
    const onCounter = () => pieces.filter(p => p.zone === 'counter' && !p.away).sort((a, b) => (worth[b.kind] - worth[a.kind]) || (a.order - b.order));
    const paid = () => onCounter().reduce((s, p) => s + worth[p.kind], 0);
    function makeCoins() {
      area.clear();
      const counts = { ...start };
      if (withExtra) Object.entries(extra).forEach(([k, v]) => { counts[k] = (counts[k] || 0) + v; });
      const kinds = ['dime', 'nickel', 'penny'].flatMap(k => Array(counts[k] || 0).fill(k));
      pieces = kinds.map((kind, i) => {
        const p = { el: KM.coinEl(kind), kind, slot: i, zone: 'dish', fx: 0.5, fy: 0.5, order: 0, away: false,
          size: () => ({ w: coin * size[kind], h: coin * size[kind] }) };
        area.add(p);
        KM.draggable(p, scene, kit, {
          can: q => !q.away,
          pick: () => { KM.clearReveal(scene); paidCard.classList.remove('shown'); },
          drop(q, point, cancelled) {
            const zone = !cancelled && point ? area.zoneAt(point, ['counter'], coin * 0.4) : null;
            if (zone) { if (q.zone !== 'counter') q.order = ++orders; q.zone = 'counter'; kit.sound.tap(); kit.log({ event: 'pay', paid: paid() }); }
            else q.zone = 'dish';
            layout();
            settle();
          },
        });
        return p;
      });
    }
    // When the counter holds the chosen toy's price, the storekeeper takes the coins and the toy comes down.
    let settleTimer = null;
    function settle() {
      clearTimeout(settleTimer);
      if (wanted === null || paid() !== priceOf(wanted)) return;
      settleTimer = setTimeout(() => {
        if (wanted === null || paid() !== priceOf(wanted)) return;
        onCounter().forEach(p => { p.away = true; p.el.classList.add('away'); p.zone = 'till'; p.el.dataset.zone = 'till'; });
        const t = toyEls[wanted];
        t.classList.remove('wanted');
        t.classList.add('bought');
        t.dataset.order = toyEls.filter(x => x.classList.contains('bought')).length;
        kit.sound.tap();
        kit.log({ event: 'bought', toy: toys[wanted].name, price: priceOf(wanted) });
        wanted = null;
        KM.clearReveal(scene);
        paidCard.classList.remove('shown');
        layout();
      }, 650 / kit.drawPace());
    }
    function layout() {
      const W = scene.clientWidth, H = scene.clientHeight - row.offsetHeight - 14;
      const shopW = Math.min(W, H * 1.6);
      const left = (W - shopW) / 2;
      const shelfH = H * 0.34, counterH = H - shelfH;
      KM.fit(shelf, { x: left, y: 0, w: shopW, h: shelfH });
      KM.fit(counter, { x: left - 4, y: shelfH, w: shopW + 8, h: counterH });
      const slotW = shopW * 0.92 / toys.length;
      const toy = Math.min(slotW * 0.8, shelfH * 0.5);
      const tagW = Math.min(slotW * 0.68, toy * 0.86), tagH = tagW * 0.7;
      // Coins as large as the counter allows: the pay mat (two lines) above her dish (three lines).
      // The pay mat and her dish down the left, her side (the toys she has bought) down the right.
      // At least 26 px (a dime of 24 px on a phone), and 48 px on an iPad (a dime of 45 px).
      coin = Math.max(W > 520 ? 48 : 26, Math.min(shopW * 0.78 / 11, (counterH - 24) / 6.6, 64));
      const payH = coin * 2.3;
      const dishW = Math.min(shopW * 0.82, coin * 11), dishH = Math.min(counterH - payH - 16, coin * 4.3);
      const mat = { x: left + shopW * 0.02, y: shelfH + 6, w: dishW, h: payH };
      KM.fit(payMat, mat);
      // Coins on the mat's left four fifths, eight to a line; the cents card at its right end.
      area.zones.counter = { x: mat.x + coin * 0.15, y: mat.y + coin * 0.05, w: mat.w * 0.8 - coin * 0.15, h: mat.h - coin * 0.1 };
      const box = { x: left + shopW * 0.02, y: shelfH + payH + 12, w: dishW, h: dishH };
      KM.fit(dish, box);
      area.zones.dish = { x: box.x + dishW * 0.08, y: box.y + dishH * 0.1, w: dishW * 0.84, h: dishH * 0.76 };
      her = { x: box.x + dishW + shopW * 0.02, y: mat.y, w: left + shopW * 0.99 - (box.x + dishW + shopW * 0.02), h: box.y + dishH - mat.y };
      const herToy = Math.min(her.w * 0.5, her.h / 3, toy);
      toyEls.forEach((t, i) => {
        const x = left + shopW * 0.04 + slotW * (i + 0.5);
        if (t.classList.contains('bought')) {
          // Two to a line, from the bottom up.
          const k = +t.dataset.order - 1;
          Object.assign(t.style, { width: herToy + 'px', height: herToy + 'px', left: her.x + her.w / 2 + (k % 2 ? 0 : -herToy) + 'px', top: her.y + her.h - (Math.floor(k / 2) + 1) * herToy + 'px' });
        } else Object.assign(t.style, { width: toy + 'px', height: toy + 'px', left: x - toy / 2 + 'px', top: shelfH * 0.44 - toy * 0.86 + 'px' });
        KM.fit(tags[i], { x: x - tagW / 2, y: shelfH * 0.5, w: tagW, h: tagH });
      });
      const cw = Math.min(mat.w * 0.17, payH * 1.1, 120);
      KM.fit(paidCard, { x: mat.x + mat.w * 0.9 - cw / 2, y: mat.y + (payH - cw * 0.7) / 2, w: cw, h: cw * 0.7 });
      // Her dish: dimes and nickels on one line, pennies in two lines of ten.
      const bigs = pieces.filter(p => p.kind !== 'penny'), pens = pieces.filter(p => p.kind === 'penny');
      pieces.forEach(p => {
        if (p.zone !== 'dish') return;
        if (p.kind === 'penny') { const k = pens.indexOf(p); area.place(p, 'dish', ((k % 10) + 0.5) / 10, k < 10 ? 0.45 : 0.8); }
        else { const k = bigs.indexOf(p); area.place(p, 'dish', ((k % 10) + 0.5) / 10, 0.12); }
      });
      onCounter().forEach((p, i) => area.place(p, 'counter', ((i % 8) + 0.5) / 8, i < 8 ? 0.27 : 0.75));
      pieces.filter(p => p.away).forEach(p => area.place(p, 'counter', 0.5, 0.5));
    }
    function setPrices() {
      tags.forEach((t, i) => { t.innerHTML = `<svg viewBox="0 0 120 84" aria-hidden="true">${KMArt.centsCard(priceOf(i))}</svg>`; t.setAttribute('aria-label', `${priceOf(i)} cents`); });
      toyEls.forEach((t, i) => t.setAttribute('aria-label', `${toys[i].name}, ${priceOf(i)} cents`));
    }
    function giveBack() {
      clearTimeout(settleTimer);
      KM.clearReveal(scene);
      paidCard.classList.remove('shown');
      toyEls.forEach(t => { t.classList.remove('bought', 'wanted'); delete t.dataset.order; });
      wanted = null;
      makeCoins();
      setPrices();
      // New coins go straight to her dish, without sliding there.
      pieces.forEach(p => p.el.classList.add('placing'));
      layout();
      void scene.offsetWidth;
      pieces.forEach(p => p.el.classList.remove('placing'));
      kit.log({ event: 'give-back', round });
    }
    check.addEventListener('click', () => {
      kit.sound.unlock();
      const list = onCounter();
      const layer = KM.reveal(scene, [], kit);
      KM.coinValues(layer, list.map(p => p.el), scene);
      centsCard(paidCard, paid());
      paidCard.classList.add('shown');
      kit.sound.tap();
      kit.log({ event: 'paid', total: paid(), price: wanted === null ? null : priceOf(wanted) });
    });
    const observer = KM.watchSize(scene, layout);
    giveBack();
    const center = el => { const b = el.getBoundingClientRect(); return { x: b.left + b.width / 2, y: b.top + b.height / 2 }; };
    return {
      setAmount(v) { round = v ?? 0; giveBack(); },
      again: giveBack,
      action(id) { if (id === 'give-back') giveBack(); },
      setting(id, v) { if (id === 'nickels' && !!v !== withExtra) { withExtra = !!v; giveBack(); } },
      destroy() { clearTimeout(settleTimer); observer.disconnect(); scene.remove(); },
      get pieces() { return pieces.map(p => ({ kind: p.kind, zone: p.zone })); },
      get paid() { return paid(); },
      get bought() { return toyEls.filter(t => t.classList.contains('bought')).map(t => toys[+t.dataset.i].name); },
      get wanted() { return wanted; },
      get prices() { return prices[round].slice(); },
      toyPoint: i => center(toyEls[i]),
      counterPoint(i = 0) { const z = area.zones.counter, sb = scene.getBoundingClientRect(); return { x: sb.left + z.x + z.w * ((i % 8) + 0.5) / 8, y: sb.top + z.y + z.h * 0.3 }; },
      coinPoint(kind, i = 0) { const p = pieces.filter(q => q.kind === kind && q.zone === 'dish')[i]; return p ? center(p.el) : null; },
    };
  };

  // --- The Unit 6 parts ---
  const R = KM.registry;
  const PEEK_COINS = v => (v === 11 ? ['nickel', 'penny', 'penny', 'penny', 'penny', 'penny'] : KM.coinsFor(v));
  R['19.4a'] = {
    amounts: {
      label: 'Cents', min: 5, max: 11, values: [5, 6, 7, 8, 9, 10, 11],
      sequence: [7, ...KM.shuffle([5, 6, 8, 9, 10, 11], KM.seeded(194))],
      names: { 5: '5¢', 6: '6¢', 7: '7¢', 8: '8¢', 9: '9¢', 10: '10¢ (2 nickels)', 11: '10¢ (nickel, 5 pennies)' },
    },
    settings: [KM.peekSetting],
    actions: [{ id: 'peek', label: 'Peek' }],
    mount: (stage, kit, { settings }) => KM.coinPeek(stage, kit, {
      settings, reference: ['nickel', 'nickel', 'penny', 'penny', 'penny', 'penny', 'penny'], coinsOf: PEEK_COINS,
    }),
  };
  R['19.4b'] = {
    actions: [{ id: 'flip', label: 'Flip' }, { id: 'trade', label: 'Trade' }, { id: 'sort', label: 'Sort' }],
    mount: (stage, kit) => KM.dimeIntro(stage, kit),
  };
  const CHANT = [[1, 1], [1, 3], [1, 6], [1, 2], [1, 4], [0, 4], [1, 0], [1, 9], [0, 8], [2, 0], [1, 7]];
  R['19.4c'] = {
    amounts: { label: 'Coins', values: CHANT.map((_, i) => i), sequence: CHANT.map((_, i) => i), names: ['Chant', ...CHANT.slice(1).map(([d, p]) => `${10 * d + p}¢`)] },
    actions: [{ id: 'add', label: 'Add one' }, { id: 'trade', label: 'Trade' }],
    mount: (stage, kit) => KM.dimeChant(stage, kit, { rounds: CHANT }),
  };
  // 20.2a: a dime or none, and 0 to 9 pennies (amount dimes * 100 + pennies); a dime and 2 pennies first.
  const MIXES = [...Array.from({ length: 10 }, (_, p) => 100 + p).filter(v => v !== 102), ...Array.from({ length: 9 }, (_, p) => p + 1)];
  R['20.2a'] = {
    // The two-row picker leaves no room on an upright iPad for Peek length's row, so 20.2a keeps the
    // Peek length last chosen in 19.4a or another quick look (the setting is shared).
    amounts: { label: 'Dimes, pennies', pair: { a: [0, 1], b: [0, 9], join: 'and' }, sequence: [102, ...KM.shuffle(MIXES, KM.seeded(202))] },
    actions: [{ id: 'peek', label: 'Peek' }],
    mount: (stage, kit) => KM.coinPeek(stage, kit, {
      settings: { peek: kit.setting('peek', KM.peekSetting.value) }, reference: ['dime', 'penny', 'penny', 'penny', 'penny', 'penny'],
      coinsOf: v => [...Array(Math.floor(v / 100)).fill('dime'), ...Array(v % 100).fill('penny')],
    }),
  };
  const STORE_TOYS = [
    { name: 'ball', svg: KM.shopToys.ball }, { name: 'wooden car', svg: TKToys.svg(0) }, { name: 'wooden horse', svg: KM.shopToys.horse },
    { name: 'pencil', svg: KM.shopToys.pencil }, { name: 'notebook', svg: KM.shopToys.notebook },
  ];
  R['20.4c'] = {
    amounts: { label: 'Prices', values: [0, 1], sequence: [0, 1], names: ['11¢ to 15¢', '16¢ to 20¢'] },
    toggles: [{ id: 'nickels', label: 'Nickels', value: false }],
    actions: [{ id: 'give-back', label: 'Give back' }],
    mount: (stage, kit, { settings }) => KM.coinShop(stage, kit, {
      toys: STORE_TOYS, prices: [[11, 14, 12, 13, 15], [16, 18, 20, 17, 19]], coins: { dime: 3, penny: 20 }, extra: { nickel: 4 }, settings,
    }),
  };
})();

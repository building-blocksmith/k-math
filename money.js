/* Coins after Unit 1: How Many Cents? (5.4a) and Find the Coins (7.2a), open to dimes later.

   KM.coinRow: coins in a row on the mat for an amount, nickels first. Check writes the cents card
   under them. coinsFor(cents) chooses the coins: 6¢ to 9¢ as a nickel and pennies, 10¢ as two nickels.
   KM.payPrice: the toy shop's counter with one priced toy (its cents card) and her dish of coins. She
   drags coins to the counter. Check writes what her coins are worth under the price; when it matches,
   the toy comes down to her. Any set of coins worth the price is right. */
(() => {
  const worth = { penny: 1, nickel: 5, dime: 10 };
  const coinSvg = kind => (kind === 'nickel' ? TKCoins.nickel() : TKSmall.penny());
  KM.coinsFor = cents => {
    if (cents === 10) return ['nickel', 'nickel'];
    return cents >= 5 ? ['nickel', ...Array(cents - 5).fill('penny')] : Array(cents).fill('penny');
  };

  KM.coinRow = function coinRow(stage, kit) {
    TKSmall.install();
    const scene = KM.makeScene(stage, 'cents-row');
    const cardEl = KM.surface(scene, 'row-cents price-card');
    const check = KM.checkButton();
    const row = KM.buttonRow(scene, [check]);
    let coins = [];
    let cents = 7;
    function layout() {
      const w = scene.clientWidth, h = scene.clientHeight - row.offsetHeight - 14;
      const n = Math.max(1, coins.length);
      const size = Math.min(w * 0.8 / (n * 1.18), h * 0.3, 120);
      const total = coins.reduce((s, c) => s + (c.dataset.kind === 'nickel' ? 1.15 : 1) * size * 1.18, 0);
      let x = (w - total) / 2;
      const y = h * 0.36;
      coins.forEach(c => {
        const s = (c.dataset.kind === 'nickel' ? 1.15 : 1) * size;
        KM.fit(c, { x: x + size * 0.09, y: y - s / 2, w: s, h: s });
        x += s * 1.18;
      });
      const cw = Math.min(w * 0.4, size * 2.2, 220);
      KM.fit(cardEl, { x: (w - cw) / 2, y: y + size * 0.85, w: cw, h: cw * 0.7 });
    }
    function build(value) {
      cents = value ?? 7;
      coins.forEach(c => c.remove());
      KM.clearReveal(scene);
      cardEl.classList.remove('shown');
      cardEl.innerHTML = `<svg viewBox="0 0 120 84">${KMArt.centsCard(cents)}</svg>`;
      coins = KM.coinsFor(cents).map(kind => {
        const el = KM.svgPiece(coinSvg(kind), kind, `coin ${kind}`);
        el.dataset.kind = kind;
        scene.insertBefore(el, row);
        return el;
      });
      layout();
      kit.log({ event: 'coins', cents, coins: KM.coinsFor(cents) });
    }
    check.addEventListener('click', () => {
      kit.sound.unlock();
      cardEl.classList.add('shown');
      if (coins.length) KM.reveal(scene, [{ els: coins }], kit);
      kit.sound.tap();
      kit.log({ event: 'cents-card', cents });
    });
    const observer = KM.watchSize(scene, layout);
    return {
      setAmount: build,
      again() { build(cents); },
      destroy() { observer.disconnect(); scene.remove(); },
      get coins() { return coins.map(c => c.dataset.kind); },
    };
  };

  KM.payPrice = function payPrice(stage, kit, { coins: kinds = ['nickel', 'penny', 'penny', 'penny', 'penny', 'penny'], toy = 3 } = {}) {
    TKSmall.install();
    const scene = KM.makeScene(stage, 'pay-price');
    const area = KM.board(scene);
    const shelf = KM.surface(scene, 'shop-shelf', TKSmall.shopShelf());
    const counter = KM.surface(scene, 'shop-counter', TKSmall.shopCounter());
    const dish = KM.surface(scene, 'coin-dish', TKSmall.coinDish());
    const toyEl = KM.surface(scene, 'shop-toy priced-toy', TKToys.svg(toy));
    const tag = KM.surface(scene, 'price-card');
    const paidCard = KM.surface(scene, 'price-card paid-card');
    const check = KM.checkButton();
    const row = KM.buttonRow(scene, [check]);
    let price = 8;
    let coin = 50;
    let dishSpots = [];
    const pieces = kinds.map((kind, i) => {
      const s = kind === 'nickel' ? 1.15 : 1;
      const piece = { el: KM.svgPiece(coinSvg(kind), kind, `coin ${kind}`), kind, slot: i, zone: 'dish', fx: 0.5, fy: 0.5, order: 0,
        size: () => ({ w: coin * s, h: coin * s }) };
      area.add(piece);
      KM.draggable(piece, scene, kit, {
        pick: () => { KM.clearReveal(scene); paidCard.classList.remove('shown'); },
        drop(p, point, cancelled) {
          const zone = !cancelled && point ? area.zoneAt(point, ['counter'], coin * 0.4) : null;
          if (zone) {
            if (p.zone !== 'counter') p.order = ++orders;
            p.zone = 'counter';
            kit.sound.tap();
            kit.log({ event: 'pay', paid: paid() });
          } else p.zone = 'dish';
          layout();
        },
      });
      return piece;
    });
    let orders = 0;
    const onCounter = () => pieces.filter(p => p.zone === 'counter').sort((a, b) => (worth[b.kind] - worth[a.kind]) || (a.order - b.order));
    const paid = () => onCounter().reduce((s, p) => s + worth[p.kind], 0);
    function layout() {
      const W = scene.clientWidth, H = scene.clientHeight - row.offsetHeight - 14;
      const shopW = Math.min(W, H * 1.5);
      const left = (W - shopW) / 2;
      const shelfH = H * 0.42, counterH = H - shelfH;
      KM.fit(shelf, { x: left, y: 0, w: shopW, h: shelfH });
      KM.fit(counter, { x: left - 4, y: shelfH, w: shopW + 8, h: counterH });
      const t = Math.min(shelfH * 0.6, shopW * 0.22);
      if (!toyEl.classList.contains('bought')) KM.fit(toyEl, { x: left + shopW * 0.3 - t / 2, y: shelfH * 0.46 - t * 0.86, w: t, h: t });
      const tagW = Math.min(shopW * 0.2, t * 1.1);
      KM.fit(tag, { x: left + shopW * 0.3 - tagW / 2, y: shelfH * 0.5, w: tagW, h: tagW * 0.7 });
      KM.fit(paidCard, { x: left + shopW * 0.3 - tagW / 2, y: shelfH * 0.5 + tagW * 0.74, w: tagW, h: tagW * 0.7 });
      coin = Math.max(30, Math.min(shopW * 0.7 / 7.5, counterH / 3.4, 72));
      area.zones.counter = { x: left + shopW * 0.04, y: shelfH + 6, w: shopW * 0.6, h: coin * 1.3 };
      const dishW = coin * 5.2, dishH = coin * 2.5;
      const box = { x: left + shopW * 0.96 - dishW, y: shelfH + coin * 1.45 + 10, w: dishW, h: dishH };
      KM.fit(dish, box);
      area.zones.dish = { x: box.x + coin * 0.3, y: box.y, w: dishW - coin * 0.6, h: dishH * 0.9 };
      dishSpots = pieces.map((p, i) => (p.kind === 'nickel' ? { fx: 0.14, fy: 0.45 } : { fx: 0.4 + ((i - 1) % 3) * 0.25, fy: (i - 1) < 3 ? 0.28 : 0.72 }));
      pieces.forEach(p => { if (p.zone === 'dish') area.place(p, 'dish', dishSpots[p.slot].fx, dishSpots[p.slot].fy); });
      onCounter().forEach((p, i) => area.place(p, 'counter', (i + 0.5) / 7, 0.5));
      if (toyEl.classList.contains('bought')) KM.fit(toyEl, { x: left + shopW * 0.05, y: box.y, w: Math.min(t, dishH * 1.1), h: Math.min(t, dishH * 1.1) });
    }
    function build(value) {
      price = value ?? 8;
      pieces.forEach(p => { p.zone = 'dish'; });
      toyEl.classList.remove('bought');
      paidCard.classList.remove('shown');
      KM.clearReveal(scene);
      tag.innerHTML = `<svg viewBox="0 0 120 84">${KMArt.centsCard(price)}</svg>`;
      tag.setAttribute('aria-label', `${price} cents`);
      layout();
      kit.log({ event: 'price', price });
    }
    check.addEventListener('click', () => {
      kit.sound.unlock();
      const total = paid();
      paidCard.innerHTML = `<svg viewBox="0 0 120 84">${KMArt.centsCard(total)}</svg>`;
      paidCard.classList.add('shown');
      if (onCounter().length) KM.reveal(scene, [{ els: onCounter().map(p => p.el) }], kit);
      kit.sound.tap();
      kit.log({ event: 'paid', total, price, matches: total === price });
      if (total === price) {
        setTimeout(() => { toyEl.classList.add('bought'); layout(); }, 500 / kit.drawPace());
      }
    });
    const observer = KM.watchSize(scene, layout);
    return {
      setAmount: build,
      again() { build(price); },
      destroy() { observer.disconnect(); scene.remove(); },
      pieces,
      get paid() { return paid(); },
    };
  };
})();

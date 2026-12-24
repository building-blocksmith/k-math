/* How Many Cents? with a dime (25.3a; Unit 7's 21.4a and Unit 10's 31.1a). The coins to name lie out in the
   open first; then the coins for an amount wait under a paper cover for a quick look.

   KM.centsPeek({ sequence, peek, peeks, nickel, hide }) → a part definition (amounts, settings, actions, mount).
     sequence  the Next round order of amounts in cents; 0 is the first screen, the coins to name
     peek      the Peek length it starts at (ms); peeks the Peek length choices (ms)
     nickel    false (25.3a, 21.4a): a dime and a penny to name; 11¢ to 19¢ are a dime and pennies, 20¢ two dimes.
               true (31.1a): a dime, a nickel and a penny to name; 11¢ to 14¢ are a dime and pennies, and from
               15¢ a dime, a nickel and pennies (20¢ is a dime, a nickel and five pennies), as the Guide says.
     hide      true: a Hide action moves on from the coins to name to the first amount under the paper (31.1a)
   Pennies lie in a row; five of them sit close together as a group, with a gap before any others. A tap on the
   paper lifts it, and Check rings each coin and the pennies and shows the cents. The handle adds cents,
   lifted, peekMs and coins() for the test. */
(() => {
  const NAMES = { dime: 'a dime', nickel: 'a nickel', penny: 'a penny' };
  const WORTH = { dime: 10, nickel: 5, penny: 1 };
  const svg = kind => (kind === 'dime' ? KMArtU8.dime() : kind === 'nickel' ? TKCoins.nickel() : TKSmall.penny());
  // Each coin's size against a penny's.
  const SIZE = { dime: 1.08, nickel: 1.14, penny: 1 };
  // On the first screen, the coins to name, against a dime.
  const NAMING = { dime: 1, nickel: 1.06, penny: 0.85 };

  function coinsFor(cents, nickel) {
    if (!cents) return nickel ? ['dime', 'nickel', 'penny'] : ['dime', 'penny'];
    if (nickel && cents >= 15) return ['dime', 'nickel', ...Array(cents - 15).fill('penny')];
    const d = nickel ? 1 : Math.floor(cents / 10);
    return [...Array(d).fill('dime'), ...Array(cents - d * 10).fill('penny')];
  }

  KM.centsPeek = function centsPeek({ sequence, peek = 3000, peeks = [1000, 2000, 3000, 4000, 5000], nickel = false, hide = false }) {
    const first = nickel ? 'Dime, nickel and penny' : 'Dime and penny';
    return {
      amounts: { label: 'Cents', min: 0, max: 20, values: [0, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20], sequence, names: Array.from({ length: 21 }, (_, c) => (c ? `${c}¢` : first)) },
      settings: [{ id: 'peek', label: 'Peek length', choices: peeks.map(ms => [ms, `${ms / 1000} s`]), value: peek }],
      actions: [...(hide ? [{ id: 'hide', label: 'Hide' }] : []), { id: 'peek', label: 'Peek' }],
      mount(stage, kit, { settings }) {
        TKSmall.install?.();
        const scene = KM.makeScene(stage, 'flash cents-peek');
        const holder = document.createElement('div');
        holder.className = 'flash-holder coin-holder';
        scene.append(holder);
        const cover = KM.paper('flash-paper');
        scene.append(cover);
        const check = KM.checkButton();
        const row = KM.buttonRow(scene, [check]);
        let cents = 0, peekMs = +settings.peek || peek, timer = null, coins = [], box = null;
        const coin = (kind, i) => {
          const el = document.createElement('div');
          el.className = `piece cents-coin ${kind}`;
          el.setAttribute('role', 'img');
          el.setAttribute('aria-label', NAMES[kind]);
          el.innerHTML = svg(kind);
          el.dataset.i = i;
          holder.append(el);
          return { kind, el };
        };
        // The coins: dimes at the left, then a nickel, then the pennies in a row; from 15¢ on, five pennies close
        // together and the rest beside them.
        function arrange() {
          const w = holder.clientWidth, hh = holder.clientHeight;
          if (!w || !coins.length) return;
          if (cents === 0) {
            // The coins to name, large and side by side.
            const units = coins.reduce((s, c) => s + NAMING[c.kind], 0) + (coins.length - 1) * 0.15;
            const s = Math.min(w * 0.92 / units, hh * 0.8, 240);
            let x = (w - units * s) / 2;
            coins.forEach(c => {
              const cs = s * NAMING[c.kind];
              KM.fit(c.el, { x, y: (hh - cs) / 2, w: cs, h: cs });
              x += cs + s * 0.15;
            });
            return;
          }
          const pennies = coins.filter(c => c.kind === 'penny'), big = coins.filter(c => c.kind !== 'penny');
          const split = pennies.length >= 5 && pennies.length < 10 && cents >= 15;
          const units = big.reduce((s, c) => s + SIZE[c.kind] + 0.07, 0) + pennies.length * 0.95 + (split ? 0.5 : 0) + 0.3;
          const ps = Math.min(w / (units * 1.08), hh * 0.5, 130);
          let x = (w - units * ps) / 2 + ps * 0.15;
          const y = hh / 2;
          big.forEach(c => { const s = ps * SIZE[c.kind]; KM.fit(c.el, { x, y: y - s / 2, w: s, h: s }); x += s + ps * 0.08; });
          x += ps * 0.25;
          pennies.forEach((c, i) => {
            if (split && i === 5) x += ps * 0.45;
            KM.fit(c.el, { x, y: y - ps / 2, w: ps, h: ps });
            x += ps * (split && i < 5 ? 0.9 : 0.98);
          });
        }
        function layout() {
          const w = scene.clientWidth, h = scene.clientHeight - row.offsetHeight - 14;
          const bw = Math.min(w * 0.94, h * 1.9), bh = Math.min(h * 0.62, bw * 0.5);
          box = { x: (w - bw) / 2, y: (h - bh) / 2 - h * 0.04, w: bw, h: bh };
          KM.fit(holder, box);
          const pad = Math.min(bw, bh) * 0.06;
          KM.fit(cover, { x: box.x - pad, y: box.y - pad, w: box.w + pad * 2, h: box.h + pad * 2 });
          arrange();
        }
        function setLifted(on) { cover.classList.toggle('lifted', on); cover.setAttribute('aria-label', on ? 'paper, lifted' : 'paper'); }
        function build(v) {
          cents = v ?? 0;
          clearTimeout(timer);
          KM.clearReveal(scene);
          coins.forEach(c => c.el.remove());
          coins = coinsFor(cents, nickel).map(coin);
          // The first screen is out in the open; the others wait under the paper.
          cover.hidden = cents === 0;
          setLifted(false);
          layout();
          kit.log({ event: 'cents', cents });
        }
        function peekNow() {
          if (!cents) return;
          KM.clearReveal(scene);
          clearTimeout(timer);
          setLifted(true);
          kit.log({ event: 'peek-start', ms: peekMs, t: Math.round(performance.now()) });
          timer = setTimeout(() => { setLifted(false); kit.log({ event: 'peek-end', t: Math.round(performance.now()) }); }, peekMs);
        }
        check.addEventListener('click', () => {
          kit.sound.unlock();
          clearTimeout(timer);
          setLifted(true);
          kit.sound.tap();
          setTimeout(() => {
            if (!cents) {
              KM.reveal(scene, coins.map((c, i) => ({ els: [c.el], n: WORTH[c.kind], label: `${WORTH[c.kind]}¢`, tone: i % 2, round: true })), kit);
              return;
            }
            const pennies = coins.filter(c => c.kind === 'penny');
            const groups = coins.filter(c => c.kind !== 'penny').map(c => ({ els: [c.el], tone: 0, round: true }));
            const split = pennies.length >= 5 && pennies.length < 10 && cents >= 15;
            if (split) groups.push({ els: pennies.slice(0, 5).map(c => c.el), tone: 1 }, ...(pennies.length > 5 ? [{ els: pennies.slice(5).map(c => c.el), tone: 1 }] : []));
            else if (pennies.length) groups.push({ els: pennies.map(c => c.el), tone: 1 });
            const layer = KM.reveal(scene, groups, kit);
            const total = document.createElement('div');
            total.className = 'reveal-num cents-total';
            total.textContent = `${cents}¢`;
            const size = Math.max(52, Math.min(84, box.h * 0.36));
            total.style.setProperty('--size', size + 'px');
            Object.assign(total.style, { left: box.x + box.w / 2 - size + 'px', top: Math.min(scene.clientHeight - row.offsetHeight - size - 4, box.y + box.h + 12) + 'px' });
            layer.append(total);
            kit.log({ event: 'cents-check', cents });
          }, 280 / kit.drawPace());
        });
        cover.addEventListener('click', () => check.click());
        const observer = KM.watchSize(scene, layout);
        layout();
        build(0);
        return {
          setAmount: build, again() { build(cents); },
          action(id) {
            if (id === 'peek') peekNow();
            // Hide: from the coins to name to the first amount, under the paper.
            if (id === 'hide' && !cents) { const next = sequence.find(v => v); if (window.K?.setAmount) window.K.setAmount(next); else build(next); }
          },
          setting(id, value) { if (id === 'peek') peekMs = +value; },
          destroy() { clearTimeout(timer); observer.disconnect(); scene.remove(); },
          get cents() { return cents; }, get lifted() { return cover.classList.contains('lifted'); }, get peekMs() { return peekMs; },
          coins: () => coins.map(c => c.kind),
        };
      },
    };
  };
})();

/* Week 21, Length: Lessons 21.1 to 21.4. The warm-ups are earlier units' games: Least to Greatest and Greatest to
   Least (21.1a, 13.2c and 13.4c), Addition War (21.2a, 17.3b), Number Relay with cards 11 to 20 (21.3a, 20.1a's
   room) and the coin peek with a dime (21.4a, 25.3a). */
(() => {
  const R = KM.registry;
  const M = KMMeasure;
  const U = M.U;
  const n = v => +v.toFixed(1);

  // 21.1a: the card table of 13.2c and 13.4c; Game switches between the two games and deals again.
  R['21.1a'] = {
    rounds: true,
    settings: [{ id: 'game', label: 'Game', choices: [['up', 'Least to Greatest'], ['down', 'Greatest to Least']], value: 'up', store: false }],
    actions: [{ id: 'my-cards', label: 'My cards' }],
    mount(stage, kit, { settings = {} } = {}) {
      let direction = settings.game === 'down' ? 'down' : 'up';
      let game = KM.orderGame(stage, kit, { direction });
      const h = {
        setAmount() {},
        setting(id, value) {
          if (id !== 'game' || value === direction) return;
          direction = value;
          game.destroy();
          game = KM.orderGame(stage, kit, { direction });
          kit.log({ event: 'game', direction });
        },
        get direction() { return direction; },
        get game() { return game; },
      };
      ['again', 'nextRound', 'action', 'destroy', 'play', 'pass', 'show', 'playable'].forEach(name => { h[name] = (...args) => game[name](...args); });
      ['turn', 'over', 'hands', 'table'].forEach(name => Object.defineProperty(h, name, { get: () => game[name] }));
      return h;
    },
  };

  // 21.2a: Addition War, with a one-row helper ten-frame for each player (17.3b's game, as in 23.1a).
  R['21.2a'] = { rounds: true, mount: (stage, kit) => KM.additionWar(stage, kit, { helpers: 2, seed: 212 }) };

  // 21.4a: 25.3a's coin peek: a dime and a penny to name, then 14¢, then 11¢ to 19¢ in random order, then two
  // dimes. Peek length runs 2 to 5 seconds and starts at 4.
  // 21.3a Number Relay: cards 11 to 20 around the living room; fourteen is called first, then the rest. A tap
  // sends the card to the basket.
  const TEENS = [11, 12, 13, 14, 15, 16, 17, 18, 19, 20];
  R['21.3a'] = {
    rounds: true,
    mount: (stage, kit) => KM.relay(stage, kit, { values: TEENS, seed: 213, bring: true,
      called: deal => KM.guideOrder(14, TEENS.filter(v => v !== 14), 213 + deal * 13) }),
  };

  R['21.4a'] = KM.centsPeek({
    sequence: [0, 14, ...KM.shuffle([11, 12, 13, 15, 16, 17, 18, 19], KM.seeded(214)), 20],
    peek: 4000, peeks: [2000, 3000, 4000, 5000],
  });

  R['21.1c'] = KMPage.definition(81, '21.1');
  R['21.2c'] = KMPage.definition(82, '21.2');
  R['21.3c'] = KMPage.definition(83, '21.3');
  R['21.4c'] = KMPage.definition(84, '21.4');

  // Her cards from 21.1b, kept on this iPad for 21.2b (her own lines; nothing about her).
  const STORE = 'k-math-unit7';
  const store = {
    get(key) { try { return JSON.parse(localStorage.getItem(STORE) || '{}')[key]; } catch { return undefined; } },
    set(key, value) {
      try {
        const all = JSON.parse(localStorage.getItem(STORE) || '{}');
        all[key] = value;
        localStorage.setItem(STORE, JSON.stringify(all));
      } catch { /* Storage can be refused. */ }
    },
  };
  KMMeasure.store = store;

  const THINGS = ['toothpick', 'fork', 'comb', 'pencil', 'screwdriver'];
  const NAMES = { toothpick: 'toothpick', fork: 'fork', comb: 'comb', pencil: 'pencil', screwdriver: 'screwdriver' };
  const icons = {
    clip: `<g transform="translate(8 106) scale(0.5)">${M.draw('clip', 50)}</g>`,
    square: `<g transform="translate(14 106) scale(0.36)">${M.draw('square', 40)}</g>`,
  };

  // --- 21.1b and 21.2b: the table of five things, a column to order them in, and a measuring strip ---
  // unit: what she measures with. earlier: the 21.1b clip cards come along (21.2b).
  function measureTable({ unit, supply, word, earlier = false, other = false }) {
    return function mount(stage, kit, { settings }) {
      M.install();
      const d = KM.drawn(stage, kit, { className: 'measure-table', buttons: [KM.countButton(), KM.checkButton()] });
      const [countButton, checkButton] = d.row.children;
      const W = 16 * U, H = 15.4 * U;
      const COLUMN = 7.45 * U, STRIP = 11.8 * U;
      d.size(W, H);
      const bg = d.g('table-top');
      bg.innerHTML = `<rect x="0" y="0" width="${W}" height="${H}" rx="22" fill="url(#mz-table)"/>
        <rect x="6" y="6" width="${W - 12}" height="${COLUMN - 10}" rx="16" fill="#f6efe2" opacity="0.92"/>
        <rect x="6" y="${STRIP}" width="${W - 12}" height="${H - STRIP - 6}" rx="16" fill="#f6efe2" opacity="0.6"/>`;
      const rowY = r => 0.95 * U + r * 1.4 * U;
      const startX = 0.6 * U;
      const slots = d.g('slots');
      for (let r = 0; r < 5; r += 1) {
        d.el('rect', { x: startX, y: rowY(r) - 0.58 * U, width: 10.1 * U, height: 1.16 * U, rx: 8, class: 'order-slot' }, slots);
      }
      d.el('path', { d: `M${startX} ${0.25 * U} V${COLUMN - 0.3 * U}`, class: 'start-line' }, slots);
      const ghosts = d.g('order-ghosts');
      const lineY = 12.85 * U;
      const measureLayer = d.g('measure-layer');
      const otherLayer = d.g('other-clips');
      const thingLayer = d.g('things');
      const unitLayer = d.g('units');
      const cardLayer = d.g('cards');
      const tools = M.tools(d, kit, { unit, supply, layer: unitLayer });
      const strip = tools.addLine('strip', { start: { x: startX, y: lineY }, length: 0, parent: measureLayer });
      tools.dish(unit === 'clip' ? { x: 12.3 * U, y: 8.1 * U, w: 3.3 * U, h: 2.6 * U } : { x: 11.4 * U, y: 7.75 * U, w: 4.4 * U, h: 3.7 * U }, measureLayer);
      const cards = KM.writeCards(d, kit, { cards: 10 });
      const rand = KM.seeded(21);
      // Where each thing lies on the table at first: loose, a little turned, between the column and the strip.
      const LOOSE = { toothpick: [8.6, 8.35], fork: [6.9, 10.95], comb: [0.4, 10.95], pencil: [0.5, 8.35], screwdriver: [0.6, 9.65] };
      const things = THINGS.map((name, i) => {
        const len = M.art[name].len * U;
        const g = d.g('thing', thingLayer);
        g.dataset.thing = name;
        g.setAttribute('aria-label', NAMES[name]);
        const h = Math.max(1, M.art[name].h) * U;
        g.innerHTML = `<rect x="-6" y="${n(-h / 2 - 8)}" width="${n(len + 12)}" height="${n(h + 16)}" fill="transparent"/>${M.draw(name)}`;
        const spot = { x: LOOSE[name][0] * U + rand() * 0.3 * U, y: LOOSE[name][1] * U + (rand() - 0.5) * 0.2 * U, a: (rand() - 0.5) * 6 };
        const card = { mine: cards.make(`${name}`, { word, icon: icons[unit], answer: Math.round(len / tools.len) }) };
        cardLayer.append(card.mine);
        if (earlier) {
          card.clip = cards.make(`${name}-clip`, { word: 'paper clips', icon: icons.clip, answer: Math.round(len / (1.25 * U)), writable: false });
          cardLayer.append(card.clip);
        }
        return { name, len, g, spot, slot: null, onStrip: false, card, answer: Math.round(len / tools.len), measured: false };
      });
      // Her clip cards from 21.1b, or the right numbers if 21.1b was skipped.
      if (earlier) {
        const kept = store.get('clipCards') || {};
        things.forEach(t => {
          const id = `${t.name}-clip`;
          const saved = kept[t.name];
          if (saved && (saved.lines?.length || saved.card !== null && saved.card !== undefined || saved.written)) {
            cards.load(id, saved.lines || []);
            if (saved.written) cards.fill(id, saved.written);
            if (saved.card !== null && saved.card !== undefined) {
              cards.cards[id].g.querySelector('.wcard-placed').innerHTML = `<rect x="44" y="6" width="52" height="68" rx="6" class="card-face"/><text x="70" y="58" class="card-numeral" font-size="44">${saved.card}</text>`;
            }
          } else cards.fill(id, t.answer && Math.round(t.len / (1.25 * U)));
        });
      }
      let current = null;
      let otherState = 0;

      function cardAt(t, g, x, y, s) {
        g.style.display = '';
        g.setAttribute('transform', `translate(${n(x)} ${n(y)}) scale(${n(s)})`);
      }
      function place(t) {
        const { g } = t;
        let x, y, a = 0;
        if (t.onStrip) { x = startX; y = lineY - M.art[t.name].h * U / 2 - 5; } else if (t.slot !== null) { x = startX; y = rowY(t.slot); } else { ({ x, y, a } = t.spot); }
        g.setAttribute('transform', `translate(${n(x)} ${n(y)}) rotate(${n(a)})`);
        const small = 1.55 * U / 140;
        const showMine = t.measured || t.onStrip || cards.has(t.name);
        if (t.onStrip) {
          const big = 2.9 * U / 140;
          cardAt(t, t.card.mine, 12.75 * U, 12.0 * U, big);
          if (t.card.clip) cardAt(t, t.card.clip, 11.0 * U, 12.0 * U, small);
        } else {
          const cx = t.slot !== null ? 10.85 * U : Math.min(W - 1.7 * U, x + t.len * Math.cos(a * Math.PI / 180) + 0.25 * U);
          const cy = (t.slot !== null ? rowY(t.slot) : y + t.len * Math.sin(a * Math.PI / 180)) - 0.66 * U;
          if (t.card.clip) cardAt(t, t.card.clip, cx, cy, small);
          if (showMine) cardAt(t, t.card.mine, t.card.clip ? cx + 1.65 * U : cx, cy, small);
          else t.card.mine.style.display = 'none';
          if (t.card.clip && cx + 3.25 * U > W) {
            cardAt(t, t.card.clip, W - 3.3 * U, cy, small);
            if (showMine) cardAt(t, t.card.mine, W - 1.65 * U, cy, small);
          }
        }
        cards.writable(t.name, t.onStrip);
      }
      function placeAll() { things.forEach(place); }
      function toStrip(t) {
        if (current && current !== t) {
          current.onStrip = false;
          current.measured = true;
          strip.clear();
          if (current.slot === null) current.spot = { ...current.spot };
        }
        if (current === t) {
          t.onStrip = false;
          t.measured = true;
          strip.clear();
          current = null;
          strip.setLength(0);
        } else {
          t.onStrip = true;
          current = t;
          strip.setLength(t.len);
          cards.focus(t.name);
        }
        showOther(0);
        ghosts.replaceChildren();
        placeAll();
        kit.sound.tap();
        kit.log({ event: 'strip', thing: current?.name || null });
        save();
      }
      things.forEach(t => {
        d.drag(t.g, {
          start() { thingLayer.append(t.g); },
          move(p, p0) {
            const base = t.onStrip ? { x: startX, y: lineY } : t.slot !== null ? { x: startX, y: rowY(t.slot) } : t.spot;
            t.g.setAttribute('transform', `translate(${n(base.x + p.x - p0.x)} ${n(base.y + p.y - p0.y)}) rotate(0)`);
          },
          drop(p, p0) {
            const base = t.onStrip ? { x: startX, y: lineY } : t.slot !== null ? { x: startX, y: rowY(t.slot) } : t.spot;
            const left = base.x + p.x - p0.x;
            const y = base.y + p.y - p0.y;
            const r = Math.round((y - rowY(0)) / (1.4 * U));
            if (y < COLUMN && r >= 0 && r < 5 && left < 6 * U) {
              const there = things.find(o => o !== t && o.slot === r);
              if (there) { there.slot = t.slot; }
              if (t.onStrip) { t.onStrip = false; current = null; strip.clear(); }
              t.slot = r;
              kit.sound.tap();
              kit.log({ event: 'ordered', thing: t.name, slot: r, order: order() });
            } else if (y >= STRIP - 0.2 * U) {
              if (!t.onStrip) { toStrip(t); return; }
            } else {
              // Back on the table, loose, where she put it.
              if (t.onStrip) { t.onStrip = false; t.measured = true; current = null; strip.clear(); }
              t.slot = null;
              t.spot = { x: Math.max(0.2 * U, Math.min(W - t.len - 0.2 * U, left)), y: Math.max(COLUMN + 0.5 * U, Math.min(STRIP - 0.5 * U, y)), a: 0 };
            }
            ghosts.replaceChildren();
            placeAll();
            save();
          },
          tap() { toStrip(t); },
        });
      });
      // The things in the column, top to bottom.
      const order = () => [0, 1, 2, 3, 4].map(r => things.find(t => t.slot === r)?.name || null);

      // Other clips (21.2b): ten tiny clips, then one giant clip, along the comb.
      function showOther(state) {
        otherState = state;
        otherLayer.replaceChildren();
        unitLayer.style.opacity = state ? 0.25 : '';
        if (!state || !current) return;
        const y = lineY + 0.32 * U;
        if (state === 1) {
          for (let k = 0; k < 10; k += 1) d.el('g', { transform: `translate(${n(startX + k * 24.8)} ${n(y)}) scale(0.496)`, class: 'other-clip' }, otherLayer).innerHTML = M.draw('clip', 50);
        } else {
          d.el('g', { transform: `translate(${startX} ${n(y + 0.6 * U)}) scale(4.96)`, class: 'other-clip giant' }, otherLayer).innerHTML = M.draw('clip', 50);
        }
        kit.log({ event: 'other-clips', state: state === 1 ? 'tiny' : 'giant', on: current.name });
      }

      function save() {
        if (earlier) return;
        const kept = {};
        things.forEach(t => {
          const c = cards.cards[t.name];
          kept[t.name] = { lines: cards.lines(t.name), card: c.card, written: c.written || null };
        });
        store.set('clipCards', kept);
      }
      cards.onChange = save;

      countButton.addEventListener('click', () => {
        kit.sound.unlock();
        KM.clearReveal(d.scene);
        kit.countAlong(d.scene, strip.laid());
      });
      checkButton.addEventListener('click', () => {
        kit.sound.unlock();
        KM.clearReveal(d.scene);
        if (current) {
          strip.faint(true);
          KM.reveal(d.scene, [{ box: strip.faintBox(), n: strip.answer }], kit);
          kit.log({ event: 'check-length', thing: current.name, laid: strip.list.length, answer: strip.answer });
        } else {
          // The right order, faint, in the column.
          ghosts.replaceChildren();
          things.slice().sort((a, b) => a.len - b.len).forEach((t, r) => {
            d.el('g', { transform: `translate(${startX} ${n(rowY(r))})`, class: 'order-ghost' }, ghosts).innerHTML = M.draw(t.name);
          });
          KM.reveal(d.scene, [{ box: d.sceneBox(slots), n: null }], kit);
          kit.log({ event: 'check-order', order: order() });
        }
        kit.sound.tap();
      });
      tools.onLay(() => { strip.faint(false); });
      d.fit();
      placeAll();
      return {
        setAmount() {},
        setting(id, value) {
          if (id === 'faint') cards.faint(value);
          if (id === 'cards') cards.tray(value);
        },
        action(id) {
          if (id === 'write' && current) cards.write(current.name, current.answer);
          if (id === 'other') {
            const comb = things.find(t => t.name === 'comb');
            if (current !== comb) toStrip(comb);
            showOther((otherState + 1) % 3);
          }
        },
        again() {
          strip.clear();
          showOther(0);
          ghosts.replaceChildren();
          if (current) { current.onStrip = false; current = null; }
          things.forEach(t => { t.slot = null; t.measured = false; if (!earlier || true) cards.clear(t.name); });
          if (earlier) things.forEach(t => {
            const id = `${t.name}-clip`;
            if (!cards.has(id)) cards.fill(id, Math.round(t.len / (1.25 * U)));
          });
          placeAll();
          save();
        },
        destroy() { d.destroy(); },
        // For the browser test.
        things, strip, tools, cards, order, d,
        get current() { return current?.name || null; },
      };
    };
  }

  R['21.1b'] = {
    actions: [{ id: 'write', label: 'Write' }],
    toggles: [{ id: 'faint', label: 'Faint number', value: false }, { id: 'cards', label: 'Number cards', value: false }],
    mount: measureTable({ unit: 'clip', supply: 10, word: 'paper clips' }),
  };
  R['21.2b'] = {
    actions: [{ id: 'other', label: 'Other clips' }, { id: 'write', label: 'Write' }],
    toggles: [{ id: 'faint', label: 'Faint number', value: false }, { id: 'cards', label: 'Number cards', value: false }],
    mount: measureTable({ unit: 'square', supply: 12, word: 'inches', earlier: true, other: true }),
  };

  // --- Rooms as long side views, wall to wall (21.3b) and the floor for a jump (21.4b) ---
  function sideRoom(kind, x0, x1, floor, top) {
    const wall = kind === 'bedroom' ? '#e9dfd0' : '#efe4cf';
    let s = `<rect x="${n(x0)}" y="${n(top)}" width="${n(x1 - x0)}" height="${n(floor - top)}" fill="${wall}"/>
      <rect x="${n(x0)}" y="${n(floor - 0.28 * U)}" width="${n(x1 - x0)}" height="${n(0.28 * U)}" fill="#e2d3bb"/>
      <rect x="${n(x0 - 0.5 * U)}" y="${n(floor)}" width="${n(x1 - x0 + U)}" height="${n(0.7 * U)}" fill="#b98c5a"/>
      <path d="M${n(x0 - 0.5 * U)} ${n(floor + 0.2 * U)} H${n(x1 + 0.5 * U)} M${n(x0 - 0.5 * U)} ${n(floor + 0.45 * U)} H${n(x1 + 0.5 * U)}" stroke="#a37a4c" stroke-width="1.4" opacity="0.6"/>`;
    const w = x1 - x0, h = floor - top;
    const X = f => n(x0 + f * w), Y = f => n(floor - f * h);
    if (kind === 'bedroom') {
      s += `<rect x="${X(0.08)}" y="${Y(0.62)}" width="${n(w * 0.22)}" height="${n(h * 0.3)}" rx="6" fill="#cfe0e6" stroke="#a7b8be" stroke-width="3"/>
        <path d="M${X(0.08)} ${Y(0.47)} H${X(0.3)} M${X(0.19)} ${Y(0.62)} V${Y(0.32)}" stroke="#a7b8be" stroke-width="3"/>
        <rect x="${X(0.36)}" y="${Y(0.3)}" width="${n(w * 0.42)}" height="${n(h * 0.16)}" rx="8" fill="#c9b7d6"/>
        <rect x="${X(0.36)}" y="${Y(0.42)}" width="${n(w * 0.05)}" height="${n(h * 0.42)}" rx="4" fill="#a4774c"/>
        <rect x="${X(0.73)}" y="${Y(0.36)}" width="${n(w * 0.05)}" height="${n(h * 0.36)}" rx="4" fill="#a4774c"/>
        <rect x="${X(0.41)}" y="${Y(0.36)}" width="${n(w * 0.09)}" height="${n(h * 0.07)}" rx="8" fill="#fbf7ee"/>
        <rect x="${X(0.82)}" y="${Y(0.34)}" width="${n(w * 0.14)}" height="${n(h * 0.34)}" rx="4" fill="#b98a5e"/>
        <path d="M${X(0.83)} ${Y(0.23)} H${X(0.95)} M${X(0.83)} ${Y(0.12)} H${X(0.95)}" stroke="#8f6643" stroke-width="2.5"/>`;
    } else {
      s += `<rect x="${X(0.06)}" y="${Y(0.86)}" width="${n(w * 0.16)}" height="${n(h * 0.86)}" rx="3" fill="#b8875a"/>
        ${[0.2, 0.4, 0.6].map(f => `<rect x="${X(0.07)}" y="${Y(f + 0.18)}" width="${n(w * 0.14)}" height="${n(h * 0.15)}" fill="#8f6643"/>
          <rect x="${X(0.08)}" y="${Y(f + 0.16)}" width="${n(w * 0.02)}" height="${n(h * 0.13)}" fill="#c7553f"/><rect x="${X(0.105)}" y="${Y(f + 0.15)}" width="${n(w * 0.018)}" height="${n(h * 0.12)}" fill="#5d7f9e"/>`).join('')}
        <rect x="${X(0.3)}" y="${Y(0.38)}" width="${n(w * 0.4)}" height="${n(h * 0.24)}" rx="14" fill="#9db08a"/>
        <rect x="${X(0.28)}" y="${Y(0.3)}" width="${n(w * 0.05)}" height="${n(h * 0.22)}" rx="10" fill="#8aa077"/>
        <rect x="${X(0.67)}" y="${Y(0.3)}" width="${n(w * 0.05)}" height="${n(h * 0.22)}" rx="10" fill="#8aa077"/>
        <rect x="${X(0.43)}" y="${Y(0.7)}" width="${n(w * 0.14)}" height="${n(h * 0.2)}" rx="3" fill="#fbf7ee" stroke="#b8875a" stroke-width="4"/>
        <path d="M${X(0.84)} ${Y(0)} V${Y(0.5)}" stroke="#7c6a55" stroke-width="3"/><path d="M${X(0.8)} ${Y(0.5)} L${X(0.88)} ${Y(0.5)} L${X(0.86)} ${Y(0.64)} L${X(0.82)} ${Y(0.64)} Z" fill="#f0d79c"/>`;
    }
    s += `<rect x="${n(x0 - 0.55 * U)}" y="${n(top - 0.3 * U)}" width="${n(0.55 * U)}" height="${n(floor - top + 0.3 * U)}" fill="#d9c9ae"/>
      <rect x="${n(x1)}" y="${n(top - 0.3 * U)}" width="${n(0.55 * U)}" height="${n(floor - top + 0.3 * U)}" fill="#d9c9ae"/>`;
    return s;
  }

  // --- 21.3b Measure with Feet: the pencil in inches, then a room in feet ---
  R['21.3b'] = {
    settings: [{ id: 'room', label: 'Room', choices: [['living', 'Living room'], ['bedroom', 'Bedroom']], value: 'living' }],
    mount(stage, kit, { settings }) {
      M.install();
      const d = KM.drawn(stage, kit, { className: 'measure-room', buttons: [KM.countButton(), KM.checkButton()] });
      const [countButton, checkButton] = d.row.children;
      const W = 18 * U, H = 11.4 * U;
      d.size(W, H);
      const top = d.g('pencil-strip');
      top.innerHTML = `<rect x="0" y="0" width="${W}" height="${3.3 * U}" rx="18" fill="url(#mz-table)"/><rect x="6" y="6" width="${W - 12}" height="${3.3 * U - 12}" rx="14" fill="#f6efe2" opacity="0.9"/>`;
      const units = d.g('units');
      const tools = M.tools(d, kit, { unit: 'square', supply: 12, layer: units });
      const line = tools.addLine('pencil', { start: { x: 0.7 * U, y: 1.75 * U }, length: M.art.pencil.len * U, parent: top });
      top.insertAdjacentHTML('beforeend', M.thing('pencil', 0.7 * U, 1.75 * U - 0.16 * U - 5));
      tools.dish({ x: 9.1 * U, y: 0.35 * U, w: 7.4 * U, h: 2.6 * U }, top);
      const roomG = d.g('room');
      const foot = 1.25 * U;
      let room = settings.room || 'living';
      let walk = null;
      let mode = 'pencil';
      tools.onLay(() => { mode = 'pencil'; line.faint(false); });
      function build() {
        roomG.replaceChildren();
        const floor = 10.4 * U, topY = 4.1 * U;
        const x0 = 1.1 * U;
        const feet = room === 'bedroom' ? 10 + 4 / 12 : 12;
        const x1 = x0 + feet * foot;
        const back = d.g('room-art', roomG);
        back.innerHTML = sideRoom(room, x0, x1, floor, topY);
        // A tap anywhere in the room moves the ruler, so it is easy to reach.
        const hit = d.el('rect', { x: x0, y: topY, width: x1 - x0, height: floor - topY + 0.6 * U, fill: 'transparent', class: 'room-hit', 'aria-label': 'the room' }, roomG);
        walk = M.rulerWalk(d, kit, roomG, { start: x0, end: x1, foot, y: floor, label: 'foot ruler' });
        d.drag(hit, { tap: () => { mode = 'room'; walk.tap(); }, start() {}, move() {}, drop() { mode = 'room'; walk.tap(); } });
        walk.rulerEl.addEventListener('pointerdown', () => { mode = 'room'; }, true);
        mode = 'pencil';
        kit.log({ event: 'room', room, feet: walk.answer });
      }
      countButton.addEventListener('click', () => {
        kit.sound.unlock();
        KM.clearReveal(d.scene);
        kit.countAlong(d.scene, mode === 'room' ? walk.places() : line.laid());
      });
      checkButton.addEventListener('click', () => {
        kit.sound.unlock();
        KM.clearReveal(d.scene);
        if (mode === 'room') {
          walk.faint(true);
          KM.reveal(d.scene, [{ box: walk.faintBox(), n: walk.answer }], kit);
        } else {
          line.faint(true);
          KM.reveal(d.scene, [{ box: line.faintBox(), n: line.answer }], kit);
        }
        kit.sound.tap();
      });
      d.fit();
      build();
      return {
        setAmount() {},
        setting(id, value) { if (id === 'room' && value !== room) { room = value; KM.clearReveal(d.scene); build(); } },
        again() { KM.clearReveal(d.scene); line.clear(); build(); },
        destroy() { d.destroy(); },
        get walk() { return walk; }, tools, line,
        get mode() { return mode; },
      };
    },
  };

  // --- A drawn girl, standing, front view, her feet at (0, 0) and her height `h` ---
  function girl(h, { arms = 'down' } = {}) {
    const s = h / 200;
    const armPath = arms === 'up'
      ? 'M-22 -128 Q-40 -150 -46 -176 M22 -128 Q40 -150 46 -176'
      : 'M-22 -128 Q-34 -104 -36 -84 M22 -128 Q34 -104 36 -84';
    return `<g transform="scale(${n(s)})">
      <path d="M-13 -60 L-15 -4 L-3 -4 L-2 -60 Z M13 -60 L15 -4 L3 -4 L2 -60 Z" fill="#e9c2a0"/>
      <path d="M-19 -2 Q-19 -9 -10 -8 L-2 -7 L-2 0 L-19 0 Z M19 -2 Q19 -9 10 -8 L2 -7 L2 0 L19 0 Z" fill="#6f5a8a"/>
      <path d="${armPath}" stroke="#e9c2a0" stroke-width="11" stroke-linecap="round" fill="none"/>
      <path d="M-22 -136 Q0 -144 22 -136 L34 -58 Q0 -50 -34 -58 Z" fill="#8f7bb0"/>
      <path d="M-24 -98 Q0 -92 24 -98" stroke="#7a669b" stroke-width="3" fill="none"/>
      <rect x="-7" y="-150" width="14" height="14" fill="#e9c2a0"/>
      <circle cx="0" cy="-170" r="26" fill="#f0cdaa"/>
      <path d="M-28 -166 Q-30 -200 0 -199 Q30 -200 28 -166 Q26 -150 22 -148 Q24 -176 0 -180 Q-24 -176 -22 -148 Q-26 -150 -28 -166 Z" fill="#6b4a31"/>
      <circle cx="-9" cy="-168" r="2.6" fill="#3f3529"/><circle cx="9" cy="-168" r="2.6" fill="#3f3529"/>
      <path d="M-7 -158 Q0 -153 7 -158" stroke="#a8684f" stroke-width="2.4" fill="none" stroke-linecap="round"/></g>`;
  }
  KMMeasure.girl = girl;

  // Outlines on paper: a child's foot (heel at the left) and a spread hand (pinkie to thumb across).
  function footOutline(len) {
    const s = len / 240;
    return `<g transform="scale(${n(s)})"><path d="M8 0 C8 -24 30 -34 60 -32 C100 -30 130 -40 160 -40 C186 -40 204 -28 206 -12 C208 8 198 22 178 26 C140 32 100 26 60 30 C30 32 8 22 8 0 Z"
      fill="none" stroke="#7d746a" stroke-width="4" stroke-linejoin="round"/>
      <ellipse cx="224" cy="-1" rx="16" ry="12" fill="none" stroke="#7d746a" stroke-width="4"/>
      <circle cx="208" cy="-27" r="8" fill="none" stroke="#7d746a" stroke-width="3.5"/><circle cx="195" cy="-41" r="7" fill="none" stroke="#7d746a" stroke-width="3.5"/>
      <circle cx="180" cy="-50" r="6" fill="none" stroke="#7d746a" stroke-width="3.5"/><circle cx="165" cy="-55" r="5" fill="none" stroke="#7d746a" stroke-width="3.5"/></g>`;
  }
  function handOutline(width) {
    const s = width / 200;
    return `<g transform="scale(${n(s)})"><path d="M0 40 Q-4 0 14 -20 L12 -100 Q12 -112 24 -112 Q34 -112 36 -100 L42 -40 L52 -128 Q54 -140 66 -140 Q78 -140 78 -128 L80 -44 L92 -136 Q94 -148 106 -148 Q118 -148 118 -136 L116 -44 L132 -116 Q136 -128 148 -126 Q158 -122 156 -110 L146 -30 Q168 -64 186 -76 Q200 -82 200 -68 Q196 -50 170 0 Q150 50 120 80 Q90 104 50 96 Q10 84 0 40 Z"
      fill="none" stroke="#7d746a" stroke-width="4" stroke-linejoin="round"/></g>`;
  }

  // --- 21.4b Measure Your Child: four stations and an All About Me chart ---
  const STATIONS = [['foot', 'Foot'], ['hand', 'Hand'], ['height', 'Height'], ['jump', 'Jump']];
  // A drawn girl with typical sizes for a 4-year-old (the map's choices): nothing about her is kept.
  const SIZES = { foot: 6, hand: 5, height: [3, 4], jump: 3 };
  R['21.4b'] = {
    settings: [{ id: 'measure', label: 'Measure', choices: STATIONS, value: 'foot' }],
    actions: [{ id: 'write', label: 'Write' }, { id: 'jump', label: 'Jump' }],
    mount(stage, kit, { settings }) {
      M.install();
      const d = KM.drawn(stage, kit, { className: 'measure-me', buttons: [KM.countButton(), KM.checkButton()] });
      const [countButton, checkButton] = d.row.children;
      const W = 18.4 * U, H = 11.6 * U;
      d.size(W, H);
      d.g('').innerHTML = `<rect x="0" y="0" width="${12.4 * U}" height="${H}" rx="18" fill="#efe6d6"/>`;
      const stationG = d.g('station');
      const unitsG = d.g('units');
      // The chart: a sheet of paper with four rows, in the book's order.
      const chart = d.g('me-chart');
      const cx = 12.8 * U, cw = 5.5 * U;
      chart.innerHTML = `<rect x="${cx + 4}" y="${0.3 * U + 6}" width="${cw}" height="${H - 0.6 * U}" rx="4" fill="#5a432d" opacity="0.12"/>
        <rect x="${cx}" y="${0.3 * U}" width="${cw}" height="${H - 0.6 * U}" rx="4" fill="#fffdf6" stroke="#d8ccb6" stroke-width="2"/>
        <text x="${cx + cw / 2}" y="${1.25 * U}" text-anchor="middle" class="chart-title">All About Me</text>`;
      const rowsY = [2.2, 4.5, 6.8, 9.1].map(v => v * U);
      const chartIcons = {
        height: `<g transform="translate(${cx + 0.55 * U} ${rowsY[0] + 0.95 * U})">${girl(1.6 * U)}</g>`,
        foot: `<g transform="translate(${cx + 0.15 * U} ${rowsY[1] + 0.2 * U})">${footOutline(1.05 * U)}</g>`,
        hand: `<g transform="translate(${cx + 0.25 * U} ${rowsY[2] + 0.75 * U})">${handOutline(0.95 * U)}</g>`,
        jump: `<g transform="translate(${cx + 0.55 * U} ${rowsY[3] + 0.95 * U})">${girl(1.5 * U, { arms: 'up' })}</g>`,
      };
      const cells = {};
      ['height', 'foot', 'hand', 'jump'].forEach((key, i) => {
        chart.insertAdjacentHTML('beforeend', `<path d="M${cx + 0.25 * U} ${rowsY[i] + 1.4 * U} H${cx + cw - 0.25 * U}" stroke="#e6dccb" stroke-width="2"/>${chartIcons[key]}`);
        cells[key] = d.g(`chart-cell cell-${key}`, chart);
      });
      let station = settings.measure || 'foot';
      let tools = null, line = null, walk = null;
      const writtenCells = {};
      function writeCell(key) {
        const g = cells[key];
        g.replaceChildren();
        const i = ['height', 'foot', 'hand', 'jump'].indexOf(key);
        const y = rowsY[i] - 0.55 * U, h = 1.3 * U;
        const parts = key === 'height' ? [[SIZES.height[0], 'feet,'], [SIZES.height[1], 'inches']] : [[SIZES[key], key === 'jump' ? 'feet' : 'inches']];
        let x = cx + 1.25 * U;
        (async () => {
          for (const [num, word] of parts) {
            const box = { x, y, w: 0.6 * U, h };
            await KMTrace.writeInto(d.g('', g), num, box, kit);
            const t = d.el('text', { x: x + 0.62 * U, y: y + h * 0.66, class: 'chart-word' }, g);
            t.textContent = word;
            x += 0.62 * U + word.length * 0.3 * U + 0.15 * U;
          }
        })();
        writtenCells[key] = true;
        kit.log({ event: 'chart', cell: key });
      }
      const marker = { g: null, y0: 0, y1: 0 };
      function build() {
        stationG.replaceChildren();
        unitsG.replaceChildren();
        KM.clearReveal(d.scene);
        tools = line = walk = null;
        const paper = `<rect x="${0.8 * U + 4}" y="${0.7 * U + 6}" width="${10.8 * U}" height="${6.4 * U}" fill="#5a432d" opacity="0.1"/><rect x="${0.8 * U}" y="${0.7 * U}" width="${10.8 * U}" height="${6.4 * U}" fill="#fffdf8" stroke="#e2d6c2" stroke-width="2"/>`;
        if (station === 'foot' || station === 'hand') {
          stationG.innerHTML = paper;
          tools = M.tools(d, kit, { unit: 'square', supply: 12, layer: unitsG });
          const len = SIZES[station] * U;
          const x0 = (12.4 * U - len) / 2, y0 = 4.2 * U;
          stationG.insertAdjacentHTML('beforeend', station === 'foot'
            ? `<g transform="translate(${n(x0 - 8 * len / 232)} ${n(y0)})">${footOutline(len * 240 / 232)}</g>`
            : `<g transform="translate(${n(x0)} ${n(y0 + 0.4 * U)})">${handOutline(len)}</g>`);
          line = tools.addLine(station, { start: { x: x0, y: y0 }, length: len, parent: stationG });
          line.g.querySelector('.m-line-mark').classList.add('solid');
          tools.dish({ x: 2.5 * U, y: 7.9 * U, w: 7.4 * U, h: 2.6 * U }, stationG);
          tools.onLay(() => line.faint(false));
        } else if (station === 'height') {
          const footPx = 2.2 * U, floor = 10.9 * U;
          let s = `<rect x="0" y="0" width="${12.4 * U}" height="${floor}" rx="18" fill="#efe4cf"/><rect x="0" y="${floor}" width="${12.4 * U}" height="${H - floor}" fill="#b98c5a"/>`;
          const tx = 4.2 * U;
          s += `<rect x="${tx}" y="${n(floor - 4.3 * footPx)}" width="${0.75 * U}" height="${n(4.3 * footPx)}" fill="#f4e7b5" stroke="#c9b277" stroke-width="2"/>`;
          for (let inch = 1; inch < 52; inch += 1) {
            const y = floor - inch * footPx / 12;
            s += `<path d="M${tx} ${n(y)} h${inch % 12 === 0 ? 0.5 * U : inch % 6 === 0 ? 0.32 * U : 0.2 * U}" stroke="#6b5a3a" stroke-width="${inch % 12 === 0 ? 3 : 1.4}"/>`;
            if (inch % 12 === 0) s += `<text x="${tx + 0.6 * U}" y="${n(y + 0.2 * U)}" class="tape-number">${inch / 12}</text>`;
          }
          s += `<g transform="translate(${tx + 2.2 * U} ${floor})">${girl((SIZES.height[0] * 12 + SIZES.height[1]) / 12 * footPx)}</g>`;
          stationG.innerHTML = s;
          const headY = floor - (SIZES.height[0] * 12 + SIZES.height[1]) / 12 * footPx;
          marker.g = d.g('height-marker', stationG);
          marker.g.innerHTML = `<rect x="${tx - 0.1 * U}" y="-8" width="${3.6 * U}" height="16" rx="3" fill="#8a5a36"/><rect x="${tx - 0.1 * U}" y="-8" width="${3.6 * U}" height="5" rx="2" fill="#b07a4d"/>`;
          marker.y0 = 1.0 * U;
          marker.y1 = headY - 8;
          marker.g.style.transform = `translateY(${marker.y0}px)`;
          const tape = d.el('rect', { x: tx - 0.4 * U, y: floor - 4.3 * footPx, width: 1.6 * U, height: 4.3 * footPx, fill: 'transparent', class: 'tape-hit', role: 'button', 'aria-label': 'tape measure' }, stationG);
          d.drag(tape, {
            tap() { marker.g.style.transform = `translateY(${n(marker.y1)}px)`; kit.sound.tap(); kit.log({ event: 'marker-down', inches: SIZES.height[0] * 12 + SIZES.height[1] }); },
            start() {}, move() {}, drop() {},
          });
        } else {
          const footPx = 3 * U, floor = 8.6 * U, x0 = 1.0 * U;
          stationG.innerHTML = `<rect x="0" y="0" width="${12.4 * U}" height="${floor}" rx="18" fill="#efe4cf"/>
            <rect x="0" y="${floor}" width="${12.4 * U}" height="${H - floor}" fill="#c99d6a"/>
            <rect x="${x0 - 0.2 * U}" y="${floor}" width="${0.2 * U}" height="${0.9 * U}" fill="#5d7f9e"/>`;
          const kid = d.g('jumper', stationG);
          kid.innerHTML = girl(3.3 * U);
          kid.style.transform = `translate(${n(x0 - 0.9 * U)}px, ${n(floor)}px)`;
          const land = x0 + SIZES.jump * footPx;
          const slip = d.el('rect', { x: land - 0.05 * U, y: floor, width: 0.5 * U, height: 0.7 * U, fill: '#fffdf6', stroke: '#c9bba2', class: 'landing-slip' }, stationG);
          slip.style.opacity = 0;
          walk = M.rulerWalk(d, kit, stationG, { start: x0, end: land, foot: footPx, y: floor, label: 'foot ruler' });
          walk.g.style.opacity = 0;
          const hit = d.el('rect', { x: x0, y: 0.4 * U, width: 11 * U, height: floor, fill: 'transparent', class: 'floor-hit' }, stationG);
          d.drag(hit, { tap: () => { if (walk.g.style.opacity === '1') walk.tap(); }, start() {}, move() {}, drop() {} });
          stationG.append(walk.g);
          marker.jump = async () => {
            kit.sound.unlock();
            kid.innerHTML = girl(3.0 * U);
            await KM.wait(250 / kit.drawPace());
            kid.innerHTML = girl(3.3 * U, { arms: 'up' });
            kid.classList.add('jumping');
            kid.style.transform = `translate(${n((x0 + land) / 2 - 0.9 * U)}px, ${n(floor - 1.6 * U)}px)`;
            await KM.wait(380 / kit.drawPace());
            kid.style.transform = `translate(${n(land + 0.05 * U)}px, ${n(floor)}px)`;
            await KM.wait(380 / kit.drawPace());
            kid.innerHTML = girl(3.3 * U);
            slip.style.opacity = 1;
            walk.g.style.opacity = 1;
            kit.sound.tap();
            kit.log({ event: 'jumped', feet: SIZES.jump });
          };
        }
        kit.log({ event: 'station', station });
      }
      countButton.addEventListener('click', () => {
        kit.sound.unlock();
        KM.clearReveal(d.scene);
        if (line) kit.countAlong(d.scene, line.laid());
        else if (walk && walk.g.style.opacity === '1') kit.countAlong(d.scene, walk.places());
      });
      checkButton.addEventListener('click', () => {
        kit.sound.unlock();
        KM.clearReveal(d.scene);
        if (line) { line.faint(true); KM.reveal(d.scene, [{ box: line.faintBox(), n: line.answer }], kit); }
        else if (walk && walk.g.style.opacity === '1') { walk.faint(true); KM.reveal(d.scene, [{ box: walk.faintBox(), n: walk.answer }], kit); }
        else if (station === 'height') marker.g.style.transform = `translateY(${n(marker.y1)}px)`;
        kit.sound.tap();
      });
      d.fit();
      build();
      return {
        setAmount() {},
        setting(id, value) { if (id === 'measure' && value !== station) { station = value; build(); } },
        action(id) {
          if (id === 'write') writeCell(station);
          if (id === 'jump') { if (station !== 'jump') { station = 'jump'; build(); } marker.jump?.(); }
        },
        again() { build(); },
        destroy() { d.destroy(); },
        get line() { return line; }, get walk() { return walk; }, get tools() { return tools; }, get station() { return station; },
        writtenCells,
      };
    },
  };
})();

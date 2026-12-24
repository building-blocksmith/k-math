/* Add without Numbers (15.1b), and its mirror for taking away later (Unit 8): small everyday scenes where the
   adult's start is already there and she puts more in. No numbers anywhere.

   KM.addScenes(stage, kit, { scene }) → the part's handle. Scenes: pencils (into a cup), water (a pitcher
   poured while it is held over the cup; the cup never overflows), books (onto a stack), tower (blocks on top),
   clay (pinches off a lump stick where they are let go on the figure) and crackers (onto a plate, where they
   land). Each draws its container in a 300 by 300 box and its supply beside it.
   Check: a faint, smaller copy of how the scene started appears to the left of it, with no label.
   handle.setting('show', name) switches scenes; again() starts the scene over. For the test: state(),
   supplyPoint(), dropPoint() (page pixels), pour(ms). */
(() => {
  const n = v => +(+v).toFixed(1);
  const SCENES = ['pencils', 'water', 'books', 'tower', 'clay', 'crackers'];
  const PENCIL_COLORS = ['#e8b63a', '#d2473b', '#4f9a4a', '#3d6fc0', '#8a5bb0', '#e8892f', '#5fa3a0', '#c2577d', '#7a8a3a', '#b5651d'];
  const BOOK_COLORS = ['#a8553f', '#5a7f9a', '#7f8f4a', '#b98a3a', '#6d5a8a', '#4f7a6a', '#a2667a'];

  // A pencil standing, its point at (x, 0) and length L, or lying when drawn rotated by the caller.
  const pencil = (color, L = 150) => `<g><rect x="-7" y="${-L + 26}" width="14" height="${L - 40}" fill="${color}" stroke="#6b5a3a" stroke-opacity="0.5" stroke-width="1.5"/>
    <rect x="-7" y="${-14}" width="14" height="12" fill="#c9c4b8" stroke="#7d746a" stroke-width="1.2"/><rect x="-7" y="-4" width="14" height="6" rx="2" fill="#e58fb0"/>
    <path d="M-7 ${-L + 26} L0 ${-L} L7 ${-L + 26} Z" fill="#e9cfa2" stroke="#8a6a3a" stroke-width="1.2"/><path d="M-2.4 ${-L + 9} L0 ${-L} L2.4 ${-L + 9} Z" fill="#3a3632"/>
    <path d="M-2 ${-L + 30} L-2 -18" stroke="#fff" stroke-opacity="0.25" stroke-width="3"/></g>`;
  const book = (color, w = 150, h = 26) => `<rect x="${-w / 2}" y="${-h}" width="${w}" height="${h}" rx="3" fill="${color}" stroke="#3f3529" stroke-opacity="0.45" stroke-width="1.5"/>
    <rect x="${w / 2 - 10}" y="${-h + 3}" width="7" height="${h - 6}" fill="#f6f1e4"/><path d="M${-w / 2 + 14} ${-h / 2} L${w / 2 - 24} ${-h / 2}" stroke="#fff" stroke-opacity="0.35" stroke-width="2"/>`;
  const woodBlock = s => `<rect x="${-s / 2}" y="${-s}" width="${s}" height="${s}" rx="4" fill="url(#tk-maple)" stroke="#8a6a3a" stroke-opacity="0.6" stroke-width="1.5"/>
    <rect x="${-s / 2 + 4}" y="${-s + 4}" width="${s - 8}" height="${s * 0.25}" rx="2" fill="#fff" fill-opacity="0.18"/>`;
  const cracker = (r = 15) => `<g><rect x="${-r}" y="${-r}" width="${r * 2}" height="${r * 2}" rx="3" fill="#e2b56a" stroke="#a87b36" stroke-width="1.5"/>
    ${[[-0.5, -0.5], [0.5, -0.5], [0, 0], [-0.5, 0.5], [0.5, 0.5]].map(([a, b]) => `<circle cx="${n(a * r)}" cy="${n(b * r)}" r="1.6" fill="#a87b36"/>`).join('')}</g>`;
  const blob = (r, turn = 0) => `<path transform="rotate(${turn})" d="M${-r} 0 Q${-r} ${-r * 0.9} 0 ${-r * 0.95} Q${r * 1.05} ${-r} ${r} 0 Q${r * 0.9} ${r} 0 ${r * 0.9} Q${-r} ${r} ${-r} 0 Z" fill="#7fae9e" stroke="#4f7d6e" stroke-width="1.5"/>`;

  // --- Each scene: the start, its container drawn in a 300 by 300 box, the supply, and what a drop does ---
  const DEFS = {
    pencils: {
      start: () => ({ k: 3 }), max: 10,
      draw: s => {
        const slots = Array.from({ length: s.k }, (_, i) => {
          const x = 150 + (i - (s.k - 1) / 2) * Math.min(13, 70 / Math.max(1, s.k - 1)), turn = (i - (s.k - 1) / 2) * 3.4;
          return `<g transform="translate(${n(x)} 214) rotate(${n(turn)}) scale(1 -1)">${pencil(PENCIL_COLORS[i % 10], 168).replace('<g>', '<g transform="scale(1 -1)">')}</g>`;
        });
        return `<ellipse cx="150" cy="286" rx="74" ry="9" fill="#3b2a1c" fill-opacity="0.14"/>${slots.join('')}
          <path d="M84 172 L96 282 Q150 294 204 282 L216 172 Z" fill="#c9d9d0" stroke="#7d978a" stroke-width="3"/>
          <ellipse cx="150" cy="172" rx="66" ry="12" fill="#b4c8bd" stroke="#7d978a" stroke-width="3"/>
          <path d="M100 190 L108 270" stroke="#fff" stroke-opacity="0.4" stroke-width="7" stroke-linecap="round"/>`;
      },
      supply: s => Array.from({ length: 10 - s.k }, (_, i) => ({ id: i, html: `<g transform="translate(${60 + (i % 4) * 60} ${90 + Math.floor(i / 4) * 80}) rotate(${70 + (i * 17) % 30})">${pencil(PENCIL_COLORS[(s.k + i) % 10], 120)}</g>`, at: [60 + (i % 4) * 60 + 60 * Math.sin((70 + (i * 17) % 30) * Math.PI / 180), 90 + Math.floor(i / 4) * 80 - 60 * Math.cos((70 + (i * 17) % 30) * Math.PI / 180)] })),
      carry: () => `<g transform="rotate(20)">${pencil('#e8b63a', 120)}</g>`,
      accept: (s, p) => (p.x > 60 && p.x < 240 && p.y > 40 && p.y < 300 && s.k < 10 ? { k: s.k + 1 } : null),
    },
    books: {
      start: () => ({ k: 3 }), max: 7,
      draw: s => `<ellipse cx="150" cy="292" rx="96" ry="7" fill="#3b2a1c" fill-opacity="0.14"/>${Array.from({ length: s.k }, (_, i) => `<g transform="translate(${150 + ((i * 7) % 11) - 5} ${290 - i * 30})">${book(BOOK_COLORS[i % 7], 170 - (i % 3) * 12, 28)}</g>`).join('')}`,
      supply: s => Array.from({ length: 7 - s.k }, (_, i) => ({ id: i, html: `<g transform="translate(${80 + (i % 2) * 140} ${80 + Math.floor(i / 2) * 70}) rotate(${(i % 2 ? -1 : 1) * 8})">${book(BOOK_COLORS[(s.k + i) % 7], 120, 28)}</g>`, at: [80 + (i % 2) * 140, 66 + Math.floor(i / 2) * 70] })),
      carry: () => book('#a8553f', 130, 28),
      accept: (s, p) => (p.x > 30 && p.x < 270 && p.y < 300 && s.k < 7 ? { k: s.k + 1 } : null),
    },
    tower: {
      start: () => ({ k: 3 }), max: 9,
      draw: s => `<ellipse cx="150" cy="294" rx="60" ry="6" fill="#3b2a1c" fill-opacity="0.14"/>${Array.from({ length: s.k }, (_, i) => `<g transform="translate(150 ${292 - i * 30.5})">${woodBlock(30)}</g>`).join('')}`,
      supply: s => Array.from({ length: 9 - s.k }, (_, i) => ({ id: i, html: `<g transform="translate(${70 + (i % 3) * 80} ${110 + Math.floor(i / 3) * 80})">${woodBlock(56)}</g>`, at: [70 + (i % 3) * 80, 82 + Math.floor(i / 3) * 80] })),
      carry: () => `<g transform="translate(0 28)">${woodBlock(56)}</g>`,
      accept: (s, p) => (p.x > 70 && p.x < 230 && p.y < 300 && s.k < 9 ? { k: s.k + 1 } : null),
    },
    crackers: {
      start: () => ({ list: [[120, 210], [170, 196], [146, 236]] }), max: 12,
      draw: s => `<ellipse cx="150" cy="228" rx="132" ry="58" fill="#f4f1ea" stroke="#9fa3ab" stroke-width="3"/><ellipse cx="150" cy="226" rx="100" ry="40" fill="none" stroke="#c9ccd2" stroke-width="2"/>
        ${s.list.map(([x, y], i) => `<g transform="translate(${n(x)} ${n(y)}) rotate(${(i * 23) % 40 - 20})">${cracker(17)}</g>`).join('')}`,
      supply: () => [{ id: 0, endless: true, html: `<rect x="40" y="70" width="220" height="170" rx="10" fill="#d9b47a" stroke="#8a6a3a" stroke-width="3"/><rect x="40" y="70" width="220" height="40" rx="8" fill="#c99d5c"/>
        ${[0, 1, 2, 3, 4].map(i => `<g transform="translate(${80 + i * 35} ${92}) rotate(${i * 9 - 18})">${cracker(15)}</g>`).join('')}<path d="M70 150 Q150 130 230 150" stroke="#fff" stroke-opacity="0.35" stroke-width="12" fill="none" stroke-linecap="round"/>`, at: [150, 150] }],
      carry: () => cracker(17),
      accept: (s, p) => {
        const dx = (p.x - 150) / 120, dy = (p.y - 228) / 54;
        if (dx * dx + dy * dy > 1.8 || s.list.length >= 12) return null;
        const k = Math.min(1, 0.86 / Math.hypot(dx, dy || 0.0001));
        return { list: [...s.list, [150 + dx * k * 120, 228 + dy * k * 54]] };
      },
    },
    clay: {
      start: () => ({ blobs: [] }), max: 14,
      draw: s => `<ellipse cx="150" cy="290" rx="80" ry="8" fill="#3b2a1c" fill-opacity="0.14"/>
        <path d="M150 290 Q86 292 88 240 Q90 200 150 196 Q210 200 212 240 Q214 292 150 290 Z" fill="#7fae9e" stroke="#4f7d6e" stroke-width="3"/>
        <circle cx="150" cy="160" r="44" fill="#7fae9e" stroke="#4f7d6e" stroke-width="3"/>
        <circle cx="136" cy="152" r="4.5" fill="#2f4a40"/><circle cx="164" cy="152" r="4.5" fill="#2f4a40"/>
        <path d="M110 220 Q150 236 190 220" stroke="#4f7d6e" stroke-opacity="0.5" stroke-width="2" fill="none"/>
        ${s.blobs.map(([x, y, r, t]) => `<g transform="translate(${n(x)} ${n(y)})">${blob(r, t)}</g>`).join('')}`,
      supply: () => [{ id: 0, endless: true, html: `<g transform="translate(150 170)"><path d="M-96 30 Q-110 -40 -40 -60 Q20 -86 74 -50 Q118 -20 100 34 Q80 70 0 66 Q-80 66 -96 30 Z" fill="#7fae9e" stroke="#4f7d6e" stroke-width="3"/>
        <path d="M-60 -20 Q-20 -44 30 -34" stroke="#fff" stroke-opacity="0.28" stroke-width="10" fill="none" stroke-linecap="round"/></g>`, at: [150, 170] }],
      carry: () => blob(14),
      accept: (s, p) => {
        const onBody = Math.hypot((p.x - 150) / 70, (p.y - 245) / 56) < 1.25 || Math.hypot(p.x - 150, p.y - 160) < 62;
        if (!onBody || s.blobs.length >= 14) return null;
        const r = 10 + ((s.blobs.length * 7) % 6);
        return { blobs: [...s.blobs, [p.x, p.y, r, (s.blobs.length * 47) % 180]] };
      },
    },
    water: {
      start: () => ({ level: 0.33 }), max: 1,
      draw: s => {
        const top = 96, bottom = 284, h = (bottom - top) * Math.min(0.94, s.level);
        return `<ellipse cx="150" cy="290" rx="70" ry="7" fill="#3b2a1c" fill-opacity="0.14"/>
          <clipPath id="km-cup-clip"><path d="M92 ${top} L102 ${bottom} Q150 ${bottom + 8} 198 ${bottom} L208 ${top} Z"/></clipPath>
          <path d="M92 ${top} L102 ${bottom} Q150 ${bottom + 8} 198 ${bottom} L208 ${top} Z" fill="#eef5f7" fill-opacity="0.7"/>
          <g clip-path="url(#km-cup-clip)"><rect class="water-fill" x="80" y="${n(bottom + 6 - h)}" width="140" height="${n(h + 10)}" fill="#8cc3dc" fill-opacity="0.85"/>
            <ellipse cx="150" cy="${n(bottom + 6 - h)}" rx="60" ry="5" fill="#b8dcec"/></g>
          <path d="M92 ${top} L102 ${bottom} Q150 ${bottom + 8} 198 ${bottom} L208 ${top}" fill="none" stroke="#8aa4ad" stroke-width="3" stroke-linejoin="round"/>
          <ellipse cx="150" cy="${top}" rx="58" ry="7" fill="none" stroke="#8aa4ad" stroke-width="3"/>
          <path d="M106 120 L114 260" stroke="#fff" stroke-opacity="0.55" stroke-width="6" stroke-linecap="round"/>`;
      },
      supply: () => [],
    },
  };

  const pitcher = `<g><path d="M-46 -60 Q-52 -10 -40 40 Q-36 56 0 56 Q36 56 40 40 Q52 -10 46 -60 Z" fill="#e9eef0" fill-opacity="0.85" stroke="#8aa4ad" stroke-width="3"/>
    <path d="M-44 -30 Q-48 0 -38 38 Q-34 52 0 52 Q34 52 38 38 Q48 0 44 -30 Z" fill="#8cc3dc" fill-opacity="0.85"/>
    <path d="M-46 -60 L-66 -72 L-40 -56" fill="#e9eef0" stroke="#8aa4ad" stroke-width="3" stroke-linejoin="round"/>
    <path d="M46 -44 Q82 -40 76 0 Q72 26 44 24" fill="none" stroke="#8aa4ad" stroke-width="9" stroke-linecap="round"/>
    <path d="M-30 -40 L-24 30" stroke="#fff" stroke-opacity="0.5" stroke-width="6" stroke-linecap="round"/></g>`;

  KM.addScenes = function addScenes(stage, kit, { scene: first = 'pencils' } = {}) {
    const check = KM.checkButton();
    const d = KM.drawn(stage, kit, { className: 'add-scenes', buttons: [check] });
    const mat = d.g('add-mat');
    const ghostG = d.g('start-ghost');
    const mainG = d.g('add-main');
    const supplyG = d.g('add-supply');
    const carryG = d.g('add-carry');
    let name = SCENES.includes(first) ? first : 'pencils';
    let state = DEFS[name].start();
    let W = 1000, H = 600;
    let boxes = {};
    let pouring = null;
    const pitcherPos = { x: 0, y: 0 };

    d.onLayout((w, h) => {
      const wide = w / h > 1.15;
      W = wide ? 1000 : 640; H = wide ? 600 : 920;
      d.size(W, H);
      boxes = wide
        ? { ghost: { x: 20, y: 300, s: 0.6 }, main: { x: 230, y: 60, s: 1.6 }, supply: { x: 730, y: 130, s: 0.9 } }
        : { ghost: { x: 20, y: 20, s: 0.62 }, main: { x: 120, y: 160, s: 1.35 }, supply: { x: 140, y: 600, s: 1.2 } };
      draw();
    });
    const toLocal = (p, b) => ({ x: (p.x - b.x) / b.s, y: (p.y - b.y) / b.s });
    function draw() {
      const b = boxes.main;
      if (!b) return;
      mat.innerHTML = `<rect class="add-table" x="8" y="8" width="${W - 16}" height="${H - 16}" rx="18"/>`;
      mainG.setAttribute('transform', `translate(${b.x} ${b.y}) scale(${b.s})`);
      mainG.innerHTML = DEFS[name].draw(state);
      mainG.dataset.scene = name;
      supplyG.setAttribute('transform', `translate(${boxes.supply.x} ${boxes.supply.y}) scale(${boxes.supply.s})`);
      supplyG.replaceChildren();
      if (name === 'water') {
        const hold = pouring ? pitcherPos : home();
        const g = d.g('pitcher', supplyG);
        g.setAttribute('transform', `translate(${n(hold.x)} ${n(hold.y)}) rotate(${pouring?.over ? -48 : 0})`);
        g.innerHTML = pitcher;
        if (pouring?.over) g.insertAdjacentHTML('beforeend', '<path class="pour" d="M-66 -72 Q-80 -40 -86 40" stroke="#8cc3dc" stroke-width="8" fill="none" stroke-linecap="round"/>');
        d.drag(g, {
          start: () => { pouring = { over: false, t: performance.now() }; tick(); },
          move: p => { const q = toLocal(p, boxes.supply); pitcherPos.x = q.x; pitcherPos.y = q.y; pouring.over = overCup(p); draw(); },
          drop: () => { pouring = null; draw(); kit.log({ event: 'poured', level: +state.level.toFixed(2) }); },
        });
      } else {
        DEFS[name].supply(state).forEach(item => {
          const g = d.g('supply-item', supplyG);
          g.innerHTML = item.html;
          let carry = null;
          d.drag(g, {
            start: () => { carry = d.g('carried', carryG); carry.innerHTML = DEFS[name].carry(); if (!item.endless) g.setAttribute('opacity', '0.25'); },
            move: p => carry.setAttribute('transform', `translate(${n(p.x)} ${n(p.y)}) scale(${boxes.main.s})`),
            drop: p => { carry?.remove(); add(p); },
          });
        });
      }
      ghostG.setAttribute('transform', `translate(${boxes.ghost.x} ${boxes.ghost.y}) scale(${boxes.ghost.s})`);
    }
    const home = () => ({ x: 170, y: 170 });
    function overCup(p) {
      const q = toLocal(p, boxes.main);
      // The spout is up and left of the pitcher's middle; it pours when it is above the cup's mouth.
      const spout = { x: q.x - 60 * boxes.supply.s / boxes.main.s, y: q.y - 60 * boxes.supply.s / boxes.main.s };
      return spout.x > 70 && spout.x < 240 && spout.y > -40 && spout.y < 140;
    }
    function tick() {
      if (!pouring) return;
      const now = performance.now();
      if (pouring.over && state.level < 0.94) {
        state = { level: Math.min(0.94, state.level + (now - pouring.t) / 1000 * 0.12) };
        const fill = mainG.querySelector('.water-fill');
        if (fill) mainG.innerHTML = DEFS.water.draw(state);
        KM.clearReveal(d.scene);
        ghostG.replaceChildren();
      }
      pouring.t = now;
      requestAnimationFrame(tick);
    }
    function add(p) {
      const next = DEFS[name].accept(state, toLocal(p, boxes.main));
      if (next) {
        state = next;
        ghostG.replaceChildren();
        kit.sound.tap();
        kit.log({ event: 'add-more', scene: name, state });
      }
      draw();
    }
    check.addEventListener('click', () => {
      kit.sound.unlock();
      ghostG.innerHTML = `<rect x="-14" y="-14" width="328" height="328" rx="16" class="ghost-paper"/>${DEFS[name].draw(DEFS[name].start()).replace(/km-cup-clip/g, 'km-cup-clip-ghost')}`;
      kit.sound.tap();
      kit.log({ event: 'add-check', scene: name });
    });
    function choose(value) {
      name = SCENES.includes(value) ? value : 'pencils';
      state = DEFS[name].start();
      pouring = null;
      ghostG.replaceChildren();
      draw();
      kit.log({ event: 'add-scene', scene: name });
    }
    d.fit();
    choose(name);
    const page = (b, x, y) => { const m = d.svg.getScreenCTM(); const q = new DOMPoint(b.x + x * b.s, b.y + y * b.s).matrixTransform(m); return { x: q.x, y: q.y }; };
    return {
      setAmount() {},
      setting(id, value) { if (id === 'show') choose(value); },
      again() { choose(name); },
      destroy: d.destroy,
      get scene() { return name; },
      state: () => ({ ...state }),
      ghost: () => ghostG.childNodes.length > 0,
      // For the test: where a supply item is, and where the container takes a drop, in page pixels.
      supplyPoint(i = 0) {
        if (name === 'water') return page(boxes.supply, home().x, home().y);
        const item = DEFS[name].supply(state)[i];
        return item ? page(boxes.supply, ...item.at) : null;
      },
      dropPoint() {
        const spot = { pencils: [150, 150], books: [150, 180], tower: [150, 150], crackers: [190, 222], clay: [180, 250], water: [210, 40] }[name];
        return page(boxes.main, ...spot);
      },
    };
  };
  KM.addScenes.NAMES = SCENES;
})();
